'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MindMapCanvas, MindMapProvider, useMindMap, useViewport } from './canvas';
import type { MindMapEdge, MindMapNode, TreeNodeData } from './nodes';
import { Command } from 'cmdk';
import { Minus, Moon, Plus, Search, Sun, Target } from 'lucide-react';
import { SPECIALTIES, WEB_TREE, findLeaf, getTerminalLeaves } from './data';
import type { TreeBranch, TreeLeaf } from './data';
import { DecisionDrawer } from './drawer';
import { fillVars, useDecisionTreeStore, type TargetVars } from './store';

type LayoutItem = {
  id: string;
  title: string;
  subtitle: string;
  children: LayoutItem[];
  kind: 'branch' | 'leaf';
  leaf?: TreeLeaf;
};

const ROOT = { title: 'Web 渗透测试', subtitle: '决策树 · 按流程展开' };
const ROOT_H = 46;
const BRANCH_H = 40;
const LEAF_H = 42;
const COLUMN_GAP = 118;
const ROOT_GAP = 28;
const CHILD_GAP = 18;

function measure(text: string, px: number, mono = false): number {
  let width = 0;
  for (const ch of text) {
    if (/[\\u1100-\\u115f\\u2e80-\\ua4cf\\uac00-\\ud7a3\\uf900-\\ufaff\\ufe30-\\ufe4f\\uff00-\\uff60\\uffe0-\\uffe6]/.test(ch)) {
      width += px;
    } else if (ch === ' ') {
      width += px * 0.3;
    } else if (mono) {
      width += px * 0.68;
    } else if (/[A-Z]/.test(ch)) {
      width += px * 0.68;
    } else if (/[a-z0-9]/.test(ch)) {
      width += px * 0.54;
    } else {
      width += px * 0.36;
    }
  }
  return width;
}

function branchWidth(title: string): number {
  return Math.ceil(measure(title, 14)) + 62;
}
function leafWidth(title: string, signal: string): number {
  return Math.min(340, Math.ceil(Math.max(measure(title, 13.5), measure(signal, 10.5, true))) + 30);
}
function toLayoutLeaf(leaf: TreeLeaf): LayoutItem {
  const children = (leaf.children ?? []).map(toLayoutLeaf);
  return {
    id: leaf.id,
    title: leaf.title,
    subtitle: leaf.signal,
    children,
    kind: children.length ? 'branch' : 'leaf',
    leaf,
  };
}
function descendantsOf(id: string, edges: MindMapEdge[]): string[] {
  const children = new Map<string, string[]>();
  for (const edge of edges) {
    const list = children.get(edge.source) ?? [];
    list.push(edge.target);
    children.set(edge.source, list);
  }
  const result: string[] = [];
  const visit = (parent: string) => {
    for (const child of children.get(parent) ?? []) {
      result.push(child);
      visit(child);
    }
  };
  visit(id);
  return result;
}

function buildGraph(
  expanded: string[],
  status: Record<string, 'pending' | 'hit' | 'clear'>,
  hoverId: string | null,
  selectedId: string | null,
): { nodes: MindMapNode[]; edges: MindMapEdge[] } {
  const expandedSet = new Set(expanded);
  const roots: LayoutItem[] = WEB_TREE.map((branch) => ({
    id: branch.id,
    title: branch.title,
    subtitle: branch.subtitle,
    children: branch.leaves.map(toLayoutLeaf),
    kind: 'branch',
  }));

  const parentById = new Map<string, string>();
  const register = (items: LayoutItem[], parentId: string) => {
    for (const item of items) {
      parentById.set(item.id, parentId);
      register(item.children, item.id);
    }
  };
  register(roots, 'root');

  const focusId = hoverId ?? selectedId;
  const activeIds = new Set<string>();
  if (focusId) {
    let current: string | undefined = focusId;
    while (current) {
      activeIds.add(current);
      current = parentById.get(current);
    }
    activeIds.add('root');
  }
  const dim = (id: string) => Boolean(hoverId) && !activeIds.has(id);
  const active = (id: string) => Boolean(focusId) && activeIds.has(id);

  const widthOf = (item: LayoutItem) =>
    item.kind === 'branch' ? branchWidth(item.title) : leafWidth(item.title, item.subtitle);
  const depthWidths = new Map<number, number>([[0, Math.ceil(measure(ROOT.title, 15)) + 36]]);
  const collectWidths = (items: LayoutItem[], depth: number) => {
    for (const item of items) {
      depthWidths.set(depth, Math.max(depthWidths.get(depth) ?? 0, widthOf(item)));
      if (item.children.length && expandedSet.has(item.id)) collectWidths(item.children, depth + 1);
    }
  };
  collectWidths(roots, 1);
  const xByDepth = new Map<number, number>([[0, 0]]);
  const maxDepth = Math.max(...depthWidths.keys());
  for (let depth = 1; depth <= maxDepth; depth += 1) {
    xByDepth.set(depth, (xByDepth.get(depth - 1) ?? 0) + (depthWidths.get(depth - 1) ?? 0) + COLUMN_GAP);
  }

  const heightCache = new Map<string, number>();
  const subtreeHeight = (item: LayoutItem): number => {
    const cached = heightCache.get(item.id);
    if (cached !== undefined) return cached;
    const own = item.kind === 'branch' ? BRANCH_H : LEAF_H;
    if (!item.children.length || !expandedSet.has(item.id)) {
      heightCache.set(item.id, own);
      return own;
    }
    const childrenHeight =
      item.children.reduce((sum, child) => sum + subtreeHeight(child), 0) +
      CHILD_GAP * (item.children.length - 1);
    const result = Math.max(own, childrenHeight);
    heightCache.set(item.id, result);
    return result;
  };

  const totalHeight =
    roots.reduce((sum, item) => sum + subtreeHeight(item), 0) +
    ROOT_GAP * Math.max(0, roots.length - 1);
  const rootWidth = depthWidths.get(0) ?? 140;
  const nodes: MindMapNode[] = [
    {
      id: 'root',
      position: { x: 0, y: totalHeight / 2 - ROOT_H / 2 },
      width: rootWidth,
      height: ROOT_H,
      data: {
        kind: 'root',
        title: ROOT.title,
        subtitle: ROOT.subtitle,
        active: active('root'),
        dimmed: dim('root'),
        depth: 0,
      },
    },
  ];
  const edges: MindMapEdge[] = [];

  const place = (item: LayoutItem, depth: number, top: number, parentId: string) => {
    const ownHeight = item.kind === 'branch' ? BRANCH_H : LEAF_H;
    const height = subtreeHeight(item);
    const y = top + (height - ownHeight) / 2;
    const node: MindMapNode = {
      id: item.id,
      position: { x: xByDepth.get(depth) ?? depth * COLUMN_GAP, y },
      width: widthOf(item),
      height: ownHeight,
      data: {
        kind: item.kind,
        title: item.title,
        subtitle: item.subtitle,
        expanded: item.kind === 'branch' ? expandedSet.has(item.id) : undefined,
        leafCount: item.kind === 'branch' ? item.children.length : undefined,
        status: item.kind === 'leaf' ? status[item.id] ?? 'pending' : undefined,
        active: active(item.id),
        dimmed: dim(item.id),
        depth,
      },
    };
    nodes.push(node);
    edges.push({
      id: parentId + '-' + item.id,
      source: parentId,
      target: item.id,
      data: { active: active(item.id), dimmed: dim(item.id), level: depth },
    });

    if (!item.children.length || !expandedSet.has(item.id)) return;
    const childrenHeight =
      item.children.reduce((sum, child) => sum + subtreeHeight(child), 0) +
      CHILD_GAP * (item.children.length - 1);
    let childTop = top + (height - childrenHeight) / 2;
    for (const child of item.children) {
      place(child, depth + 1, childTop, item.id);
      childTop += subtreeHeight(child) + CHILD_GAP;
    }
  };

  let cursor = 0;
  for (const item of roots) {
    place(item, 1, cursor, 'root');
    cursor += subtreeHeight(item) + ROOT_GAP;
  }
  return { nodes, edges };
}

function ZoomLabel() {
  const { zoom } = useViewport();
  return <span className="dt-zoom-label">{Math.round(zoom * 100)}%</span>;
}

function DecisionTreeCanvas() {
  const expanded = useDecisionTreeStore((state) => state.expanded);
  const status = useDecisionTreeStore((state) => state.status);
  const clues = useDecisionTreeStore((state) => state.clues);
  const vars = useDecisionTreeStore((state) => state.vars);
  const proxy = useDecisionTreeStore((state) => state.proxy);
  const toggleBranch = useDecisionTreeStore((state) => state.toggleBranch);
  const expandBranch = useDecisionTreeStore((state) => state.expandBranch);
  const expandAll = useDecisionTreeStore((state) => state.expandAll);
  const collapseAll = useDecisionTreeStore((state) => state.collapseAll);
  const setStatus = useDecisionTreeStore((state) => state.setStatus);
  const setClue = useDecisionTreeStore((state) => state.setClue);
  const setVar = useDecisionTreeStore((state) => state.setVar);
  const setProxy = useDecisionTreeStore((state) => state.setProxy);

  const [hoverId, setHoverIdState] = useState<string | null>(null);
  const hoverTimer = useRef<number | null>(null);
  const setHoverId = useCallback((id: string | null, immediate = false) => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    if (immediate) {
      setHoverIdState(id);
      return;
    }
    hoverTimer.current = window.setTimeout(() => setHoverIdState(id), id ? 45 : 140);
  }, []);
  useEffect(() => () => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
  }, []);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [targetOpen, setTargetOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const flow = useMindMap();
  const pendingFit = useRef(false);
  const pendingFocus = useRef<string | null>(null);

  const graph = useMemo(
    () => buildGraph(expanded, status, hoverId, selectedId),
    [expanded, status, hoverId, selectedId],
  );
  const nodes = graph.nodes;

  const fitAll = useCallback(() => {
    flow.fitView({ duration: 280, padding: 0.08, maxZoom: 1.08 });
  }, [flow]);

  const focusNode = useCallback(
    (id: string, zoom = 1.1, xOffset = 0) => {
      const node = flow.getNode(id);
      if (!node) return;
      flow.setCenter(
        node.position.x + node.width / 2 + xOffset,
        node.position.y + node.height / 2,
        { zoom, duration: 280 },
      );
    },
    [flow],
  );

  const openLeaf = useCallback((leafId: string) => {
    const found = findLeaf(leafId);
    if (!found) return;
    found.ancestorIds.forEach((id) => expandBranch(id));
    setHoverId(null, true);
    setSelectedId(leafId);
    pendingFocus.current = leafId;
  }, [expandBranch, setHoverId]);

  useEffect(() => {
    const stored = window.localStorage.getItem('theme');
    const isDark = stored ? stored === 'dark' : true;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const typing =
        target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'BUTTON'].includes(target.tagName);
      if (paletteOpen && event.key !== 'Escape' && !event.metaKey && !event.ctrlKey) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }
      if (typing) return;
      if (event.key === '/' && !paletteOpen) {
        event.preventDefault();
        setPaletteOpen(true);
      } else if (event.key === 'Escape') {
        setPaletteOpen(false);
        setTargetOpen(false);
        setSelectedId(null);
      } else if (selectedId && event.key.toLowerCase() === 'x') {
        setStatus(selectedId, 'clear');
      } else if (selectedId && event.key.toLowerCase() === 'f') {
        setStatus(selectedId, 'hit');
      } else if (selectedId && event.key.toLowerCase() === 'c') {
        const found = findLeaf(selectedId);
        if (found) {
          void navigator.clipboard.writeText(fillVars(found.leaf.commands[0].cmd, vars, proxy));
        }
      } else if (event.key.startsWith('Arrow')) {
        event.preventDefault();
        const visible = nodes.map((node) => node.id);
        const current = selectedId ? visible.indexOf(selectedId) : -1;
        const delta = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
        const next = visible[(current + delta + visible.length) % visible.length];
        if (findLeaf(next)) setSelectedId(next);
        focusNode(next, Math.max(flow.getZoom(), 0.95));
      } else if (event.key === 'Enter' && hoverId && nodes.some((node) => node.id === hoverId && node.data.kind === 'branch')) {
        pendingFocus.current = hoverId;
        toggleBranch(hoverId);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flow, focusNode, hoverId, nodes, paletteOpen, proxy, selectedId, setStatus, toggleBranch, vars]);

  useEffect(() => {
    if (pendingFit.current) {
      pendingFit.current = false;
      fitAll();
    }
    const id = pendingFocus.current;
    if (!id) return;
    pendingFocus.current = null;
    const node = nodes.find((item) => item.id === id);
    if (!node) return;
    if (node.data.kind === 'branch' && node.data.expanded) {
      flow.fitView({
        nodes: [id, ...descendantsOf(id, graph.edges)].map((nodeId) => ({ id: nodeId })),
        duration: 280,
        padding: 0.18,
        maxZoom: 1.15,
      });
    } else {
      focusNode(id, Math.max(flow.getZoom(), 0.95));
    }
  }, [nodes, graph.edges, expanded, flow, focusNode, fitAll]);

  const selected = selectedId ? findLeaf(selectedId) : null;
  const terminalLeaves = useMemo(
    () => WEB_TREE.map((branch) => ({ branch, leaves: getTerminalLeaves(branch.leaves) })),
    [],
  );

  return (
    <div className={'dt-root ' + (dark ? 'dt-theme-dark' : '') + (selected ? ' dt-has-drawer' : '')}>
      <MindMapCanvas
        nodes={nodes}
        edges={graph.edges}
        selectedId={selectedId}
        onNodeMouseEnter={(_, node) => setHoverId(node.id)}
        onNodeMouseLeave={() => setHoverId(null)}
        onNodeClick={(_, node) => {
          if (node.data.kind === 'branch') {
            pendingFocus.current = node.id;
            if (selected?.ancestorIds.includes(node.id)) setSelectedId(null);
            toggleBranch(node.id);
          } else if (node.data.kind === 'leaf') {
            setHoverId(null, true);
            setSelectedId(node.id);
            pendingFocus.current = node.id;
          }
        }}
        onPaneClick={() => {
          setSelectedId(null);
          setTargetOpen(false);
        }}
      />

      <header className="dt-topbar" onMouseEnter={() => setHoverId(null, true)}>
        <div className="dt-brand">
          <a href="/docs/services">SECINDEX</a>
          <span className="dt-brand-sep">/</span>
          <span className="dt-brand-current">决策树</span>
        </div>

        <nav className="dt-specialties" aria-label="专业方向">
          {SPECIALTIES.map((specialty) => (
            <button
              key={specialty.id}
              type="button"
              disabled={!specialty.enabled}
              aria-current={specialty.enabled ? 'page' : undefined}
              className={specialty.enabled ? 'dt-specialty-active' : ''}
              title={specialty.enabled ? undefined : '尚未制作'}
            >
              {specialty.label}
            </button>
          ))}
        </nav>

        <div className="dt-actions">
          <button type="button" className="dt-action" onClick={() => setPaletteOpen(true)}>
            <Search size={14} />
            <span>搜索特征</span>
            <kbd>⌘K</kbd>
          </button>
          <button
            type="button"
            className="dt-action-icon"
            aria-label="目标变量"
            onClick={() => setTargetOpen((open) => !open)}
          >
            <Target size={15} />
          </button>
          <button
            type="button"
            className="dt-action-icon"
            aria-label={dark ? '切换浅色' : '切换深色'}
            onClick={() => {
              const next = !dark;
              setDark(next);
              document.documentElement.classList.toggle('dark', next);
              window.localStorage.setItem('theme', next ? 'dark' : 'light');
            }}
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </header>

      {targetOpen && (
        <div className="dt-target">
          <h3>目标变量</h3>
          {(Object.keys(vars) as (keyof TargetVars)[]).map((key) => (
            <label key={key}>
              <span>{key}</span>
              <input
                value={vars[key]}
                onChange={(event) => setVar(key, event.target.value)}
                placeholder={key === 'TARGET' ? 'https://10.10.10.5' : key}
                spellCheck={false}
              />
            </label>
          ))}
          <label className="dt-proxy">
            <span>代理前缀 proxychains4</span>
            <input
              type="checkbox"
              checked={proxy}
              onChange={(event) => setProxy(event.target.checked)}
            />
          </label>
        </div>
      )}

      <div className="dt-controls" onMouseEnter={() => setHoverId(null, true)}>
        <button type="button" aria-label="缩小" onClick={() => flow.zoomOut({ duration: 180 })}>
          <Minus size={14} />
        </button>
        <ZoomLabel />
        <button type="button" aria-label="放大" onClick={() => flow.zoomIn({ duration: 180 })}>
          <Plus size={14} />
        </button>
        <span className="dt-controls-sep" />
        <button type="button" onClick={fitAll}>适应</button>
        <button
          type="button"
          onClick={() => {
            pendingFit.current = true;
            expandAll();
          }}
        >
          展开
        </button>
        <button
          type="button"
          onClick={() => {
            pendingFit.current = true;
            collapseAll();
            setSelectedId(null);
          }}
        >
          收起
        </button>
        <button type="button" onClick={fitAll}>重置</button>
      </div>

      {selected && (
        <div onMouseEnter={() => setHoverId(null, true)}>
          <DecisionDrawer
            branch={selected.branch}
            leaf={selected.leaf}
            path={selected.path}
            status={status[selected.leaf.id] ?? 'pending'}
            clue={clues[selected.leaf.id] ?? ''}
            vars={vars}
            proxy={proxy}
            onClose={() => setSelectedId(null)}
            onStatus={(value) => setStatus(selected.leaf.id, value)}
            onClue={(value) => setClue(selected.leaf.id, value)}
          />
        </div>
      )}

      <Command.Dialog
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        label="搜索决策树"
        className="dt-palette"
        overlayClassName="dt-palette-overlay"
        contentClassName="dt-palette-content"
        filter={(value, search) =>
          value.toLowerCase().includes(search.toLowerCase().trim()) ? 1 : 0
        }
      >
        <Command.Input placeholder="搜技巧、特征或别名，如 sqli、403、JWT…" autoFocus />
        <Command.List>
          <Command.Empty>没有匹配的检查项</Command.Empty>
          {terminalLeaves.map(({ branch, leaves }) => (
            <Command.Group key={branch.id} heading={branch.title}>
              {leaves.map((leaf) => (
                <Command.Item
                  key={leaf.id}
                  value={leaf.title + ' ' + leaf.signal + ' ' + leaf.aliases.join(' ')}
                  onSelect={() => {
                    setPaletteOpen(false);
                    openLeaf(leaf.id);
                  }}
                >
                  <span>{leaf.title}</span>
                  <span className="dt-palette-signal">{leaf.signal}</span>
                </Command.Item>
              ))}
            </Command.Group>
          ))}
        </Command.List>
      </Command.Dialog>
    </div>
  );
}

export function DecisionTree() {
  return (
    <MindMapProvider>
      <DecisionTreeCanvas />
    </MindMapProvider>
  );
}
