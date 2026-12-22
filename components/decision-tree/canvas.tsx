'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
  type ReactNode,
} from 'react';
import type { MindMapEdge, MindMapNode } from './nodes';

type Camera = { x: number; y: number; zoom: number };
type Options = {
  duration?: number;
  padding?: number;
  maxZoom?: number;
  zoom?: number;
  nodes?: { id: string }[];
};
type API = {
  getNode: (id: string) => MindMapNode | undefined;
  getZoom: () => number;
  setCenter: (x: number, y: number, options?: Options) => void;
  fitView: (options?: Options) => void;
  zoomIn: (options?: Options) => void;
  zoomOut: (options?: Options) => void;
};
type ContextValue = {
  api: API;
  publishZoom: (zoom: number) => void;
  subscribeZoom: (listener: () => void) => () => void;
  getZoom: () => number;
};
const Context = createContext<ContextValue | null>(null);

export function MindMapProvider({ children }: { children: ReactNode }) {
  const api = useRef<API>({
    getNode: () => undefined,
    getZoom: () => 1,
    setCenter: () => {},
    fitView: () => {},
    zoomIn: () => {},
    zoomOut: () => {},
  });
  const zoom = useRef(1);
  const listeners = useRef(new Set<() => void>());
  const publishZoom = useCallback((next: number) => {
    if (Math.abs(zoom.current - next) < 0.001) return;
    zoom.current = next;
    listeners.current.forEach((listener) => listener());
  }, []);
  const subscribeZoom = useCallback((listener: () => void) => {
    listeners.current.add(listener);
    return () => listeners.current.delete(listener);
  }, []);
  const getZoom = useCallback(() => zoom.current, []);
  const value = useMemo(
    () => ({ api: api.current, publishZoom, subscribeZoom, getZoom }),
    [publishZoom, subscribeZoom, getZoom],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

function useMindMapContext() {
  const value = useContext(Context);
  if (!value) throw new Error('MindMap hooks must be used inside MindMapProvider');
  return value;
}
export function useMindMap() {
  return useMindMapContext().api;
}
export function useViewport() {
  const context = useMindMapContext();
  const zoom = useSyncExternalStore(context.subscribeZoom, context.getZoom, context.getZoom);
  return { zoom };
}

interface Props {
  nodes: MindMapNode[];
  edges: MindMapEdge[];
  selectedId: string | null;
  onNodeClick: (event: MouseEvent<HTMLButtonElement>, node: MindMapNode) => void;
  onNodeMouseEnter: (event: MouseEvent<HTMLButtonElement>, node: MindMapNode) => void;
  onNodeMouseLeave: () => void;
  onPaneClick: () => void;
}
interface Frame {
  node: MindMapNode;
  x: number;
  y: number;
  opacity: number;
}
const clamp = (value: number) => Math.min(1.9, Math.max(0.25, value));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
const easeInOut = (t: number) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

export function MindMapCanvas(props: Props) {
  const context = useMindMapContext();
  const host = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const elements = useRef(new Map<string, HTMLDivElement>());
  const paths = useRef(new Map<string, SVGPathElement>());
  const parents = useRef(new Map<string, string>());
  const edgeSources = useRef(new Map<string, string>());
  const frames = useRef(new Map<string, Frame>());
  const camera = useRef<Camera>({ x: 0, y: 0, zoom: 1 });
  const cameraTween = useRef<{ from: Camera; to: Camera; start: number; duration: number } | null>(null);
  const layoutTween = useRef<{ from: Map<string, Frame>; to: Map<string, Frame>; start: number } | null>(null);
  const animation = useRef(0);
  const tick = useRef<(time: number) => void>(() => {});
  const propsRef = useRef(props);
  propsRef.current = props;
  const [mounted, setMounted] = useState<Frame[]>([]);
  const initialized = useRef(false);
  const reduced = useRef(false);
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  edgeSources.current = new Map(props.edges.map((edge) => [edge.target, edge.source]));
  edgeSources.current.forEach((source, target) => parents.current.set(target, source));

  const wake = () => {
    if (!animation.current) {
      animation.current = requestAnimationFrame((time) => tick.current(time));
    }
  };

  const paint = () => {
    const currentCamera = camera.current;
    if (world.current) {
      world.current.style.transform =
        'translate(' + currentCamera.x + 'px, ' + currentCamera.y + 'px) scale(' + currentCamera.zoom + ')';
    }

    for (const [id, frame] of frames.current) {
      const element = elements.current.get(id);
      if (!element) continue;
      element.style.transform = 'translate(' + frame.x + 'px, ' + frame.y + 'px)';
      element.style.opacity = String(frame.opacity);
    }

    for (const [id, path] of paths.current) {
      const target = frames.current.get(id);
      if (!target) continue;
      const parentId = edgeSources.current.get(id) ?? parents.current.get(id) ?? path.dataset.source;
      const source = parentId ? frames.current.get(parentId) : undefined;
      if (!source) continue;
      const sourceX =
        source.x +
        (source.node.width || 160) +
        (source.node.data.kind === 'branch' ? 35 : 0);
      const sourceY = source.y + (source.node.height || 38) / 2;
      const targetX = target.x;
      const targetY = target.y + (target.node.height || 38) / 2;
      const curve = Math.max(20, (targetX - sourceX) / 2);
      path.setAttribute(
        'd',
        'M' + sourceX + ',' + sourceY +
          ' C' + (sourceX + curve) + ',' + sourceY +
          ' ' + (targetX - curve) + ',' + targetY +
          ' ' + targetX + ',' + targetY,
      );
      path.style.opacity = String(Math.min(source.opacity, target.opacity));
    }
  };

  tick.current = (time) => {
    animation.current = 0;
    const layout = layoutTween.current;
    if (layout) {
      const progress = reduced.current ? 1 : Math.min(1, (time - layout.start) / 280);
      const positionProgress = easeInOut(progress);
      const opacityProgress = easeOut(progress);
      const next = new Map<string, Frame>();
      for (const [id, end] of layout.to) {
        const start = layout.from.get(id) ?? end;
        next.set(id, {
          node: end.node,
          x: start.x + (end.x - start.x) * positionProgress,
          y: start.y + (end.y - start.y) * positionProgress,
          opacity: start.opacity + (end.opacity - start.opacity) * opacityProgress,
        });
      }
      frames.current = next;
      if (progress >= 1) {
        layoutTween.current = null;
        frames.current = new Map([...next].filter(([, frame]) => frame.opacity > 0.001));
        setMounted([...frames.current.values()]);
      }
    }

    const move = cameraTween.current;
    if (move) {
      const progress = reduced.current
        ? 1
        : Math.min(1, (time - move.start) / Math.max(1, move.duration));
      const eased = easeInOut(progress);
      camera.current = {
        x: move.from.x + (move.to.x - move.from.x) * eased,
        y: move.from.y + (move.to.y - move.from.y) * eased,
        zoom: move.from.zoom + (move.to.zoom - move.from.zoom) * eased,
      };
      context.publishZoom(camera.current.zoom);
      if (progress >= 1) cameraTween.current = null;
    }

    paint();
    if (layoutTween.current || cameraTween.current) wake();
  };

  const moveCamera = (target: Camera, duration = 280) => {
    cameraTween.current = {
      from: { ...camera.current },
      to: target,
      start: performance.now(),
      duration,
    };
    wake();
  };
  const getBounds = () => host.current?.getBoundingClientRect();

  const api = context.api;
  api.getNode = (id) => propsRef.current.nodes.find((node) => node.id === id);
  api.getZoom = () => camera.current.zoom;
  api.setCenter = (x, y, options = {}) => {
    const box = getBounds();
    if (!box) return;
    const zoom = clamp(options.zoom ?? camera.current.zoom);
    const drawerWidth = propsRef.current.selectedId ? Math.min(420, box.width - 24) : 0;
    moveCamera(
      {
        x: (box.width - drawerWidth) / 2 - x * zoom,
        y: box.height / 2 - y * zoom,
        zoom,
      },
      options.duration,
    );
  };
  api.fitView = (options = {}) => {
    const ids = options.nodes ? new Set(options.nodes.map((node) => node.id)) : null;
    const visible = propsRef.current.nodes.filter((node) => !ids || ids.has(node.id));
    const box = getBounds();
    if (!visible.length || !box) return;
    const left = Math.min(...visible.map((node) => node.position.x));
    const top = Math.min(...visible.map((node) => node.position.y));
    const right = Math.max(...visible.map((node) => node.position.x + node.width + 36));
    const bottom = Math.max(...visible.map((node) => node.position.y + node.height));
    const drawerWidth = propsRef.current.selectedId ? Math.min(420, box.width - 24) : 0;
    const availableWidth = Math.max(160, box.width - drawerWidth - 72);
    const availableHeight = Math.max(160, box.height - 72);
    const padding = 1 + (options.padding ?? 0.12) * 2;
    const zoom = clamp(
      Math.min(
        availableWidth / Math.max(1, (right - left) * padding),
        availableHeight / Math.max(1, (bottom - top) * padding),
        options.maxZoom ?? 1,
      ),
    );
    api.setCenter((left + right) / 2, (top + bottom) / 2, {
      zoom,
      duration: options.duration,
    });
  };

  const zoomAroundCenter = (factor: number, options?: Options) => {
    const box = getBounds();
    if (!box) return;
    const current = camera.current;
    const zoom = clamp(current.zoom * factor);
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    moveCamera(
      {
        x: centerX - (centerX - current.x) * (zoom / current.zoom),
        y: centerY - (centerY - current.y) * (zoom / current.zoom),
        zoom,
      },
      options?.duration,
    );
  };
  api.zoomIn = (options) => zoomAroundCenter(1.2, options);
  api.zoomOut = (options) => zoomAroundCenter(1 / 1.2, options);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateReducedMotion = () => {
      reduced.current = media.matches;
    };
    updateReducedMotion();
    media.addEventListener('change', updateReducedMotion);

    const element = host.current;
    if (!element) return;
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      cameraTween.current = null;
      const box = element.getBoundingClientRect();
      const current = camera.current;
      const zoom = clamp(current.zoom * Math.exp(-event.deltaY * 0.0015));
      const anchorX = event.clientX - box.left;
      const anchorY = event.clientY - box.top;
      camera.current = {
        x: anchorX - (anchorX - current.x) * (zoom / current.zoom),
        y: anchorY - (anchorY - current.y) * (zoom / current.zoom),
        zoom,
      };
      context.publishZoom(zoom);
      paint();
    };
    element.addEventListener('wheel', wheel, { passive: false });
    const observer = new ResizeObserver(() => {
      if (initialized.current) api.fitView({ duration: 0 });
    });
    observer.observe(element);

    return () => {
      cancelAnimationFrame(animation.current);
      animation.current = 0;
      element.removeEventListener('wheel', wheel);
      media.removeEventListener('change', updateReducedMotion);
      observer.disconnect();
    };
  }, []);

  const geometry =
    props.nodes
      .map((node) =>
        [node.id, node.position.x, node.position.y, node.width, node.height].join(':'),
      )
      .join('|') +
    '#' +
    props.edges.map((edge) => edge.source + '>' + edge.target).join('|');

  useEffect(() => {
    const next = new Map<string, Frame>(
      propsRef.current.nodes.map((node) => [
        node.id,
        { node, x: node.position.x, y: node.position.y, opacity: 1 },
      ]),
    );
    const previous = new Map(frames.current);

    for (const [id, end] of next) {
      if (previous.has(id)) continue;
      const parentId = edgeSources.current.get(id);
      // Parents are emitted before descendants by buildGraph. Read the
      // working map so a newly-added child can originate from a parent
      // that is itself being introduced in this same expansion.
      const parent = parentId ? previous.get(parentId) : undefined;
      previous.set(id, {
        ...end,
        x: parent ? parent.x + (parent.node.width || 160) + 20 : end.x,
        y: parent ? parent.y + (parent.node.height || 38) / 2 - (end.node.height || 38) / 2 : end.y,
        opacity: initialized.current ? 0 : 1,
      });
    }

    for (const [id, old] of previous) {
      if (next.has(id)) continue;
      const parentId = parents.current.get(id);
      // If the parent is also collapsing, use its own destination so nested
      // descendants fold toward the nearest surviving ancestor in one motion.
      const parent = parentId ? next.get(parentId) : undefined;
      next.set(id, {
        ...old,
        x: parent ? parent.x + parent.node.width + 20 : old.x,
        y: parent
          ? parent.y + parent.node.height / 2 - (old.node.height || 38) / 2
          : old.y,
        opacity: 0,
      });
    }

    frames.current = previous;
    setMounted([...next.values()]);
    layoutTween.current = {
      from: previous,
      to: next,
      start: performance.now(),
    };
    wake();

    if (!initialized.current) {
      initialized.current = true;
      api.fitView({ duration: 0 });
    }
  }, [geometry]);

  const currentNodes = new Map(props.nodes.map((node) => [node.id, node]));

  return (
    <div
      ref={host}
      className="dt-canvas"
      aria-label="交互式思维导图"
      onDoubleClick={(event) => {
        if (!(event.target as HTMLElement).closest('button')) api.fitView();
      }}
      onPointerDown={(event) => {
        if (event.button !== 0 || (event.target as HTMLElement).closest('button')) return;
        cameraTween.current = null;
        drag.current = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          moved: false,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const state = drag.current;
        if (!state || state.id !== event.pointerId) return;
        const dx = event.clientX - state.x;
        const dy = event.clientY - state.y;
        if (Math.abs(dx) + Math.abs(dy) > 2) state.moved = true;
        camera.current.x += dx;
        camera.current.y += dy;
        state.x = event.clientX;
        state.y = event.clientY;
        paint();
      }}
      onPointerUp={(event) => {
        suppressClick.current = Boolean(drag.current?.moved);
        drag.current = null;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      }}
      onPointerCancel={() => {
        drag.current = null;
        suppressClick.current = true;
      }}
      onClick={(event) => {
        if (!(event.target as HTMLElement).closest('button') && !suppressClick.current) {
          props.onPaneClick();
        }
        suppressClick.current = false;
      }}
    >
      <div ref={world} className="dt-world">
        <svg className="dt-connections" aria-hidden="true">
          {mounted
            .filter((frame) => frame.node.id !== 'root')
            .map((frame) => {
              const edge = props.edges.find((item) => item.target === frame.node.id);
              const source = edge?.source ?? parents.current.get(frame.node.id);
              return (
                <path
                  key={frame.node.id}
                  ref={(element) => {
                    if (element) paths.current.set(frame.node.id, element);
                    else paths.current.delete(frame.node.id);
                  }}
                  data-source={source}
                  className={edge?.data?.active ? 'dt-connection-active' : ''}
                />
              );
            })}
        </svg>

        {mounted.map((frame) => {
          const node = currentNodes.get(frame.node.id) ?? frame.node;
          const data = node.data;
          const rendered = frames.current.get(node.id) ?? frame;
          return (
            <div
              key={node.id}
              ref={(element) => {
                if (element) elements.current.set(node.id, element);
                else elements.current.delete(node.id);
              }}
              className={[
                'dt-map-node',
                'dt-map-' + data.kind,
                data.active ? 'dt-map-active' : '',
                data.dimmed ? 'dt-map-dimmed' : '',
              ].join(' ')}
              style={{
                width: node.width,
                height: node.height,
                transform: 'translate(' + rendered.x + 'px, ' + rendered.y + 'px)',
                opacity: rendered.opacity,
                pointerEvents: currentNodes.has(node.id) ? 'auto' : 'none',
              }}
            >
              <button
                type="button"
                className={[
                  'dt-map-card',
                  props.selectedId === node.id ? 'dt-map-selected' : '',
                  'dt-map-status-' + (data.status ?? 'pending'),
                ].join(' ')}
                aria-expanded={data.kind === 'branch' ? data.expanded : undefined}
                aria-label={data.kind === 'branch' ? data.title + ', ' + (data.expanded ? '已展开' : '已收起') : data.title}
                onMouseEnter={(event) => props.onNodeMouseEnter(event, node)}
                onMouseLeave={props.onNodeMouseLeave}
                onClick={(event) => props.onNodeClick(event, node)}
                title={data.subtitle}
              >
                {data.title}
                {data.status === 'hit' && <span className="dt-node-dot" />}
              </button>
              {data.kind === 'branch' && (
                <button
                  type="button"
                  className={'dt-map-toggle ' + (data.expanded ? 'dt-map-toggle-open' : '')}
                  aria-label={(data.expanded ? '收起' : '展开') + data.title}
                  aria-expanded={data.expanded}
                  onMouseEnter={(event) => props.onNodeMouseEnter(event, node)}
                  onMouseLeave={props.onNodeMouseLeave}
                  onClick={(event) => props.onNodeClick(event, node)}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="m4.5 2.5 3.5 3.5-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
