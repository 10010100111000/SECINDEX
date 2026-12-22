import type { NodeStatus } from './store';

export interface TreeNodeData {
  kind: 'root' | 'branch' | 'leaf';
  title: string;
  subtitle: string;
  expanded?: boolean;
  leafCount?: number;
  status?: NodeStatus;
  dimmed?: boolean;
  active?: boolean;
  depth?: number;
}

export interface MindMapNode {
  id: string;
  position: { x: number; y: number };
  width: number;
  height: number;
  data: TreeNodeData;
}

export interface MindMapEdge {
  id: string;
  source: string;
  target: string;
  data?: { active?: boolean; dimmed?: boolean; level?: number };
}
