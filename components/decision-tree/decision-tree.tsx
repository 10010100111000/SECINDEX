'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Edge, Node } from '@xyflow/react';
import { MindMapCanvas, MindMapProvider, useMindMap, useViewport } from './canvas';
import { Command } from 'cmdk';
import { Minus, Moon, Plus, Search, Sun, Target } from 'lucide-react';
import { SPECIALTIES, WEB_TREE, findLeaf } from './data';
import type { TreeNodeData } from './nodes';
import { DecisionDrawer } from './drawer';
import { fillVars, useDecisionTreeStore, type TargetVars } from './store';

type TreeFlowNode = Node<TreeNodeData>;

/** Rough text measure so text-only nodes hug their words (CJK ≈ 1em). */
function measure(text: string, px: number, mono = false): number {
  let width = 0;
  for (const ch of text) {
    if (/[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]/.test(ch)) {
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

const ROOT = { title: 'Web 渗透测试', subtitle: '决策树 · 按流程展开' };
const ROOT_W = Math.ceil(measure(ROOT.title, 15)) + 36;
const ROOT_H = 46;
const BRANCH_H = 40;
const LEAF_H = 38;
const LEAF_SLOT = 52;
const BLOCK_GAP = 26;

function branchWidth(title: string): number {
  return Math.ceil(measure(title, 14)) + 32; // label padding
}
function leafWidth(title: string): number {
  return Math.min(
    320,
    Math.ceil(measure(title, 13.5)) + 28,
  );
}

function buildGraph(
  expanded: string[],
  status: Record<string, 'pending' | 'hit' | 'clear'>,
  hoverId: string | null,
  selectedId: string | null,
): { nodes: TreeFlowNode[]; edges: Edge[] } {
  const focusId = hoverId ?? selectedId;
  // Ancestor chain only — never descendants. Hovering a branch must not
  // light up its leaves, and hovering the root lights up nothing but itself.
  const activeIds = new Set<string>();
  if (focusId) {
    activeIds.add(focusId);
    if (focusId !== 'root') {
      activeIds.add('root');
      const parent = WEB_TREE.find((branch) =>
        branch.leaves.some((leaf) => leaf.id === focusId),
      );
      if (parent) activeIds.add(parent.id);
    }
  }
  const dim = (id: string) => Boolean(hoverId) && !activeIds.has(id);
  const active = (id: string) => Boolean(focusId) && activeIds.has(id);

  // Manual tidy layout with breathing room — no rigid dagre grid.
  const branchX = ROOT_W + 124;
  const maxBranchW = Math.max(...WEB_TREE.map((b) => branchWidth(b.title)));
  const leafX = branchX + maxBranchW + 124;

  const blocks = WEB_TREE.map((branch) => {
    const isExpanded = expanded.includes(branch.id);
    const leavesH = isExpanded ? branch.leaves.length * LEAF_SLOT : 0;
    return { branch, isExpanded, height: Math.max(52, leavesH) };
  });
  const totalH =
    blocks.reduce((sum, block) => sum + block.height, 0) + BLOCK_GAP * (blocks.length - 1);

  const nodes: TreeFlowNode[] = [
    {
      id: 'root',
      type: 'tree',
      position: { x: 0, y: totalH / 2 - ROOT_H / 2 },
      width: ROOT_W,
      height: ROOT_H,
      data: {
        kind: 'root',
        title: ROOT.title,
        subtitle: ROOT.subtitle,
        dimmed: dim('root'),
        active: active('root'),
      },
    },
  ];
  const edges: Edge[] = [];

  let cursorY = 0;
  blocks.forEach(({ branch, isExpanded, height }, branchIndex) => {
    const centerY = cursorY + height / 2;
    nodes.push({
      id: branch.id,
      type: 'tree',
      position: { x: branchX, y: centerY - BRANCH_H / 2 },
      width: branchWidth(branch.title),
      height: BRANCH_H,
      data: {
        kind: 'branch',
        title: branch.title,
        subtitle: branch.subtitle,
        expanded: isExpanded,
        leafCount: branch.leaves.length,
        dimmed: dim(branch.id),
        active: active(branch.id),
      },
    });
    edges.push({
      id: `root-${branch.id}`,
      source: 'root',
      target: branch.id,
      type: 'flow',
      data: { level: 0, active: active(branch.id), dimmed: dim(branch.id), dy: (branchIndex - 3) * 2.4 },
    });
    if (isExpanded) {
      branch.leaves.forEach((leaf, leafIndex) => {
        const leafCenterY =
          centerY + (leafIndex - (branch.leaves.length - 1) / 2) * LEAF_SLOT;
        nodes.push({
          id: leaf.id,
          type: 'tree',
          position: { x: leafX, y: leafCenterY - LEAF_H / 2 },
          width: leafWidth(leaf.title),
          height: LEAF_H,
          selected: selectedId === leaf.id,
          data: {
            kind: 'leaf',
            title: leaf.title,
            subtitle: leaf.signal,
            status: status[leaf.id] ?? 'pending',
            dimmed: dim(leaf.id),
            active: active(leaf.id),
          },
        });
        edges.push({
          id: `${branch.id}-${leaf.id}`,
          source: branch.id,
          target: leaf.id,
          type: 'flow',
          data: { level: 1, active: active(leaf.id), dimmed: dim(leaf.id), dy: (leafIndex - (branch.leaves.length - 1) / 2) * 2 },
        });
      });
    }
    cursorY += height + BLOCK_GAP;
  });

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
  // Hover intent: brief delays both ways so sweeping across gaps between
  // nodes does not toggle the whole tree's dimming on/off (flicker).
  const setHoverId = useCallback((id: string | null, immediate = false) => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    if (immediate) {
      setHoverIdState(id);
      return;
    }
    hoverTimer.current = window.setTimeout(
      () => setHoverIdState(id),
      id ? 45 : 140,
    );
  }, []);
  useEffect(() => () => { if (hoverTimer.current) window.clearTimeout(hoverTimer.current); }, []);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [targetOpen, setTargetOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const flow = useMindMap();
  const pendingFit = useRef(false);
  const pendingFocus = useRef<string | null>(null);
  const graph = useMemo(() => buildGraph(expanded, status, hoverId, selectedId), [expanded, status, hoverId, selectedId]);
  const nodes = graph.nodes;

  const fitAll = useCallback(() => {
    flow.fitView({ duration: 280, padding: 0.08, maxZoom: 1.08 });
  }, [flow]);

  const focusNode = useCallback(
    (id: string, zoom = 1.1, xOffset = 0) => {
      const node = flow.getNode(id);
      if (!node) return;
      const width = node.measured?.width ?? node.width ?? 200;
      const height = node.measured?.height ?? node.height ?? 40;
      flow.setCenter(node.position.x + width / 2 + xOffset, node.position.y + height / 2, {
        zoom,
        duration: 280,
      });
    },
    [flow],
  );

  const openLeaf = useCallback(
    (leafId: string) => {
      const found = findLeaf(leafId);
      if (!found) return;
      expandBranch(found.branch.id);
      setHoverId(null, true);
      setSelectedId(leafId);
      pendingFocus.current = leafId;
    },
    [expandBranch],
  );

  useEffect(() => {
    const stored = window.localStorage.getItem('theme');
    const isDark = stored ? stored === 'dark' : true;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const typing = target.isContentEditable || ['INPUT', 'TEXTAREA', 'BUTTON'].includes(target.tagName);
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
      } else if (event.key === 'Enter' && hoverId && WEB_TREE.some((b) => b.id === hoverId)) {
        pendingFocus.current = hoverId;
        toggleBranch(hoverId);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flow, focusNode, hoverId, nodes, paletteOpen, proxy, selectedId, setStatus, toggleBranch, vars]);

  useEffect(() => {
    if (pendingFit.current) { pendingFit.current = false; fitAll(); }
    const id = pendingFocus.current;
    if (!id) return;
    pendingFocus.current = null;
    const branch = WEB_TREE.find(item => item.id === id);
    if (branch && expanded.includes(id)) {
      flow.fitView({ nodes: [id, ...branch.leaves.map(leaf => leaf.id)].map(id => ({ id })), duration: 280, padding: 0.18, maxZoom: 1.15 });
    } else if (branch) {
      fitAll();
    } else {
      focusNode(id, flow.getZoom());
    }
  }, [nodes, expanded, selectedId, flow, focusNode]);

  const selected = selectedId ? findLeaf(selectedId) : null;

  return (
    <div className={`dt-root ${dark ? 'dt-theme-dark' : ''} ${selected ? 'dt-has-drawer' : ''}`}>
      <MindMapCanvas
        nodes={nodes}
        edges={graph.edges}
        selectedId={selectedId}
        onNodeMouseEnter={(_, node) => setHoverId(node.id)}
        onNodeMouseLeave={() => setHoverId(null)}
        onNodeClick={(_, node) => {
          if (WEB_TREE.some(branch => branch.id === node.id)) {
            pendingFocus.current = node.id;
            const branch = WEB_TREE.find(item => item.id === node.id);
            if (branch?.leaves.some(leaf => leaf.id === selectedId)) setSelectedId(null);
            toggleBranch(node.id);
          } else if (node.id !== 'root') {
            setHoverId(null, true);
            setSelectedId(node.id);
            pendingFocus.current = node.id;
          }
        }}
        onPaneClick={() => { setSelectedId(null); setTargetOpen(false); }}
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
        <button type="button" aria-label="缩小" onClick={() => flow.zoomOut({ duration: 200 })}>
          <Minus size={14} />
        </button>
        <ZoomLabel />
        <button type="button" aria-label="放大" onClick={() => flow.zoomIn({ duration: 200 })}>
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
        <button
          type="button"
          onClick={() => {
            fitAll();
          }}
        >
          重置
        </button>
      </div>

      {selected && (
        <div onMouseEnter={() => setHoverId(null, true)}>
        <DecisionDrawer
          branch={selected.branch}
          leaf={selected.leaf}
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
          {WEB_TREE.map((branch) => (
            <Command.Group key={branch.id} heading={branch.title}>
              {branch.leaves.map((leaf) => (
                <Command.Item
                  key={leaf.id}
                  value={`${leaf.title} ${leaf.signal} ${leaf.aliases.join(' ')}`}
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
