'use client';

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import type { Edge, Node } from '@xyflow/react';
import type { TreeNodeData } from './nodes';

type Tree = Node<TreeNodeData>;
type Camera = { x: number; y: number; zoom: number };
type Options = { duration?: number; padding?: number; maxZoom?: number; zoom?: number; nodes?: { id: string }[] };
type API = {
  getNode: (id: string) => Tree | undefined;
  getZoom: () => number;
  setCenter: (x: number, y: number, options?: Options) => void;
  fitView: (options?: Options) => void;
  zoomIn: (options?: Options) => void;
  zoomOut: (options?: Options) => void;
};
const Context = createContext<{ api: API; zoom: number; setZoom: (zoom: number) => void } | null>(null);
export function MindMapProvider({ children }: { children: ReactNode }) {
  const [zoom, setZoom] = useState(1);
  const api = useMemo<API>(() => ({ getNode: () => undefined, getZoom: () => 1, setCenter: () => {}, fitView: () => {}, zoomIn: () => {}, zoomOut: () => {} }), []);
  return <Context.Provider value={{ api, zoom, setZoom }}>{children}</Context.Provider>;
}
export function useMindMap() { return useContext(Context)!.api; }
export function useViewport() { return { zoom: useContext(Context)!.zoom }; }

interface Props {
  nodes: Tree[];
  edges: Edge[];
  selectedId: string | null;
  onNodeClick: (event: MouseEvent, node: Tree) => void;
  onNodeMouseEnter: (event: MouseEvent, node: Tree) => void;
  onNodeMouseLeave: () => void;
  onPaneClick: () => void;
}
interface Frame { node: Tree; x: number; y: number; opacity: number }
const clamp = (n: number) => Math.min(1.9, Math.max(0.25, n));
const ease = (t: number) => 1 - Math.pow(1 - t, 4);

/** One clock owns node transforms, edge geometry and camera motion. */
export function MindMapCanvas(props: Props) {
  const context = useContext(Context)!;
  const host = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const elements = useRef(new Map<string, HTMLDivElement>());
  const paths = useRef(new Map<string, SVGPathElement>());
  const parents = useRef(new Map<string, string>());
  const frames = useRef(new Map<string, Frame>());
  const camera = useRef<Camera>({ x: 0, y: 0, zoom: 1 });
  const cameraTween = useRef<{ from: Camera; to: Camera; start: number; duration: number } | null>(null);
  const animation = useRef(0);
  const tick = useRef<(time: number) => void>(() => {});
  const propsRef = useRef(props);
  propsRef.current = props;
  for (const edge of props.edges) parents.current.set(edge.target, edge.source);
  const layoutTween = useRef<{ from: Map<string, Frame>; to: Map<string, Frame>; start: number } | null>(null);
  const initialized = useRef(false);
  const reduced = useRef(false);
  const [mounted, setMounted] = useState<Frame[]>([]);
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const wake = () => { if (!animation.current) animation.current = requestAnimationFrame((t) => tick.current(t)); };
  const paint = () => {
    const c = camera.current;
    if (world.current) world.current.style.transform = `translate(${c.x}px, ${c.y}px) scale(${c.zoom})`;
    for (const [id, f] of frames.current) {
      const el = elements.current.get(id);
      if (el) { el.style.transform = `translate(${f.x}px, ${f.y}px)`; el.style.opacity = String(f.opacity); }
    }
    for (const [id, path] of paths.current) {
      const target = frames.current.get(id);
      const sourceId = propsRef.current.edges.find(e => e.target === id)?.source;
      // Exiting leaves still connect to their original parent while folding away.
      const parent = sourceId ?? path.dataset.source;
      const source = parent ? frames.current.get(parent) : undefined;
      if (!source || !target) continue;
      const sx = source.x + (source.node.width ?? 160) + (source.node.data.kind === 'branch' ? 35 : 0);
      const sy = source.y + (source.node.height ?? 38) / 2;
      const tx = target.x;
      const ty = target.y + (target.node.height ?? 38) / 2;
      const dx = Math.max(20, (tx - sx) / 2);
      path.setAttribute('d', `M${sx},${sy} C${sx + dx},${sy} ${tx - dx},${ty} ${tx},${ty}`);
      path.style.opacity = String(Math.min(source.opacity, target.opacity));
    }
  };
  tick.current = time => {
    animation.current = 0;
    const layout = layoutTween.current;
    if (layout) {
      const t = reduced.current ? 1 : Math.min(1, (time - layout.start) / 280);
      const k = ease(t);
      const next = new Map<string, Frame>();
      for (const [id, end] of layout.to) {
        const start = layout.from.get(id) ?? end;
        next.set(id, { node: end.node, x: start.x + (end.x - start.x) * k, y: start.y + (end.y - start.y) * k, opacity: start.opacity + (end.opacity - start.opacity) * k });
      }
      frames.current = next;
      if (t === 1) {
        layoutTween.current = null;
        frames.current = new Map([...next].filter(([, f]) => f.opacity > 0));
        setMounted([...frames.current.values()]);
      }
    }
    const move = cameraTween.current;
    if (move) {
      const t = reduced.current ? 1 : Math.min(1, (time - move.start) / Math.max(1, move.duration));
      const k = ease(t);
      camera.current = { x: move.from.x + (move.to.x - move.from.x) * k, y: move.from.y + (move.to.y - move.from.y) * k, zoom: move.from.zoom + (move.to.zoom - move.from.zoom) * k };
      if (t === 1) { cameraTween.current = null; context.setZoom(camera.current.zoom); }
    }
    paint();
    if (layoutTween.current || cameraTween.current) wake();
  };
  const moveCamera = (to: Camera, duration = 280) => {
    cameraTween.current = { from: { ...camera.current }, to, start: performance.now(), duration };
    wake();
  };
  const bounds = () => host.current!.getBoundingClientRect();
  const api = context.api;
  api.getNode = id => propsRef.current.nodes.find(n => n.id === id);
  api.getZoom = () => camera.current.zoom;
  api.setCenter = (x, y, options = {}) => {
    const box = bounds();
    const zoom = clamp(options.zoom ?? camera.current.zoom);
    const drawer = propsRef.current.selectedId ? Math.min(420, box.width - 24) : 0;
    moveCamera({ x: (box.width - drawer) / 2 - x * zoom, y: box.height / 2 - y * zoom, zoom }, options.duration);
  };
  api.fitView = (options = {}) => {
    const ids = options.nodes && new Set(options.nodes.map(n => n.id));
    const nodes = propsRef.current.nodes.filter(n => !ids || ids.has(n.id));
    if (!nodes.length || !host.current) return;
    const x = Math.min(...nodes.map(n => n.position.x));
    const y = Math.min(...nodes.map(n => n.position.y));
    const right = Math.max(...nodes.map(n => n.position.x + (n.width ?? 160) + 36));
    const bottom = Math.max(...nodes.map(n => n.position.y + (n.height ?? 38)));
    const box = bounds();
    const pad = 1 + (options.padding ?? 0.12) * 2;
    const zoom = clamp(Math.min((box.width - (propsRef.current.selectedId ? 420 : 0) - 64) / ((right - x) * pad), (box.height - 96) / ((bottom - y) * pad), options.maxZoom ?? 1));
    api.setCenter((x + right) / 2, (y + bottom) / 2, { zoom, duration: options.duration });
  };
  const zoomCenter = (factor: number, options?: Options) => {
    const box = bounds();
    const c = camera.current;
    const zoom = clamp(c.zoom * factor);
    moveCamera({ x: box.width / 2 - (box.width / 2 - c.x) * zoom / c.zoom, y: box.height / 2 - (box.height / 2 - c.y) * zoom / c.zoom, zoom }, options?.duration);
  };
  api.zoomIn = options => zoomCenter(1.2, options);
  api.zoomOut = options => zoomCenter(1 / 1.2, options);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { reduced.current = query.matches; };
    update(); query.addEventListener('change', update);
    const el = host.current!;
    const wheel = (event: WheelEvent) => {
      event.preventDefault(); cameraTween.current = null;
      const box = el.getBoundingClientRect();
      const c = camera.current;
      const zoom = clamp(c.zoom * Math.exp(-event.deltaY * 0.0015));
      const x = event.clientX - box.left, y = event.clientY - box.top;
      camera.current = { x: x - (x - c.x) * zoom / c.zoom, y: y - (y - c.y) * zoom / c.zoom, zoom };
      context.setZoom(zoom); paint();
    };
    el.addEventListener('wheel', wheel, { passive: false });
    const observer = new ResizeObserver(() => { if (initialized.current) api.fitView({ duration: 0 }); });
    observer.observe(el);
    return () => { cancelAnimationFrame(animation.current); animation.current = 0; el.removeEventListener('wheel', wheel); query.removeEventListener('change', update); observer.disconnect(); };
  }, []);

  // Hover and status updates change presentation without restarting layout.
  const geometry = props.nodes.map(n => `${n.id}:${n.position.x}:${n.position.y}`).join('|');
  useEffect(() => {
    const next = new Map(propsRef.current.nodes.map(node => [node.id, { node, ...node.position, opacity: 1 }]));
    const previous = new Map(frames.current);
    for (const [id, end] of next) {
      if (previous.has(id)) continue;
      const parentId = propsRef.current.edges.find(e => e.target === id)?.source;
      const parent = parentId ? frames.current.get(parentId) : undefined;
      previous.set(id, { ...end, x: parent ? parent.x + (parent.node.width ?? 160) : end.x, y: parent?.y ?? end.y, opacity: initialized.current ? 0 : 1 });
    }
    for (const [id, old] of previous) {
      if (next.has(id)) continue;
      const parent = propsRef.current.nodes.find(n => n.id === parents.current.get(id));
      next.set(id, { ...old, x: parent ? parent.position.x + (parent.width ?? 160) : old.x, y: parent?.position.y ?? old.y, opacity: 0 });
    }
    setMounted([...next.values()]);
    frames.current = previous;
    layoutTween.current = { from: previous, to: next, start: performance.now() };
    wake();
    if (!initialized.current) { initialized.current = true; api.fitView({ duration: 0 }); }
  }, [geometry]);

  const current = new Map(props.nodes.map(n => [n.id, n]));
  return <div ref={host} className="dt-canvas" aria-label="交互式思维导图"
    onDoubleClick={event => { if (!(event.target as HTMLElement).closest('button')) api.fitView(); }}
    onPointerDown={event => {
      if (event.button !== 0 || (event.target as HTMLElement).closest('button')) return;
      cameraTween.current = null;
      drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
      event.currentTarget.setPointerCapture(event.pointerId);
    }}
    onPointerMove={event => {
      const d = drag.current;
      if (!d) return;
      const dx = event.clientX - d.x, dy = event.clientY - d.y;
      if (Math.abs(dx) + Math.abs(dy) > 2) d.moved = true;
      camera.current.x += dx; camera.current.y += dy; d.x = event.clientX; d.y = event.clientY; paint();
    }}
    onPointerUp={event => { suppressClick.current = Boolean(drag.current?.moved); drag.current = null; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); }}
    onPointerCancel={() => { drag.current = null; suppressClick.current = true; }}
    onClick={event => { if (!(event.target as HTMLElement).closest('button') && !suppressClick.current) props.onPaneClick(); suppressClick.current = false; }}>
    <div ref={world} className="dt-world">
      <svg className="dt-connections" aria-hidden="true">{mounted.filter(f => f.node.id !== 'root').map(f => {
        const edge = props.edges.find(e => e.target === f.node.id);
        const old = paths.current.get(f.node.id)?.dataset.source;
        return <path key={f.node.id} ref={el => { if (el) paths.current.set(f.node.id, el); else paths.current.delete(f.node.id); }} data-source={edge?.source ?? old} className={edge?.data?.active ? 'dt-connection-active' : ''} />;
      })}</svg>
      {mounted.map(frame => {
        const node = current.get(frame.node.id) ?? frame.node;
        const data = node.data;
        return <div key={node.id} ref={el => { if (el) elements.current.set(node.id, el); else elements.current.delete(node.id); }} className={`dt-map-node dt-map-${data.kind} ${data.active ? 'dt-map-active' : ''} ${data.dimmed ? 'dt-map-dimmed' : ''}`} style={{ width: node.width, height: node.height, transform: `translate(${(frames.current.get(node.id) ?? frame).x}px, ${(frames.current.get(node.id) ?? frame).y}px)`, opacity: (frames.current.get(node.id) ?? frame).opacity, pointerEvents: current.has(node.id) ? 'auto' : 'none' }}>
          <button type="button" className={`dt-map-card ${props.selectedId === node.id ? 'dt-map-selected' : ''} dt-map-status-${data.status ?? 'pending'}`} aria-expanded={data.kind === 'branch' ? data.expanded : undefined} onMouseEnter={e => props.onNodeMouseEnter(e, node)} onMouseLeave={props.onNodeMouseLeave} onClick={e => props.onNodeClick(e, node)} title={data.subtitle}>
            {data.title}{data.status === 'hit' && <span className="dt-node-dot" />}
          </button>
          {data.kind === 'branch' && <button type="button" className={`dt-map-toggle ${data.expanded ? 'dt-map-toggle-open' : ''}`} aria-label={`${data.expanded ? '收起' : '展开'}${data.title}`} aria-expanded={data.expanded} onClick={e => props.onNodeClick(e, node)}><svg width="12" height="12" viewBox="0 0 12 12"><path d="m4.5 2.5 3.5 3.5-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button>}
        </div>;
      })}
    </div>
  </div>;
}
