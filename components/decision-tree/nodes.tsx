'use client';

import { memo } from 'react';
import { Handle, Position, type EdgeProps, type NodeProps } from '@xyflow/react';
import { motion } from 'framer-motion';
import { GradientColors } from '@/components/ui/pulse-beams';
import type { NodeStatus } from './store';

export interface TreeNodeData extends Record<string, unknown> {
  kind: 'root' | 'branch' | 'leaf';
  title: string;
  subtitle: string;
  expanded?: boolean;
  leafCount?: number;
  status?: NodeStatus;
  dimmed?: boolean;
  active?: boolean;
}

/**
 * Typographic node: text only, no card, no icon, no branch colour.
 * Hover/selection is a quiet pill + accent title — nothing else moves.
 */
export const TreeNode = memo(function TreeNode({ data, selected }: NodeProps) {
  const node = data as TreeNodeData;
  const handleTop = node.kind === 'leaf' ? 16 : node.kind === 'root' ? 18 : undefined;

  return (
    <div
      className={[
        'dt-node',
        `dt-node-${node.kind}`,
        selected ? 'dt-node-selected' : '',
        node.active ? 'dt-node-active' : '',
        node.dimmed ? 'dt-node-dimmed' : '',
        node.status === 'hit' ? 'dt-node-hit' : '',
        node.status === 'clear' ? 'dt-node-clear' : '',
      ].join(' ')}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="dt-handle"
        style={handleTop ? { top: handleTop } : undefined}
      />
      <span className="dt-node-text">
        <span className="dt-node-title">
          {node.title}
          {node.kind === 'leaf' && node.status === 'hit' && <span className="dt-node-dot" />}
        </span>
        {node.kind !== 'branch' && node.subtitle && (
          <span className="dt-node-subtitle">{node.subtitle}</span>
        )}
      </span>
      {node.kind === 'branch' && (
        <span className="dt-node-meta">
          <span className="dt-node-count">{node.leafCount}</span>
          <span
            className={`dt-node-toggle ${node.expanded ? 'dt-node-toggle-open' : ''}`}
            aria-hidden
          >
            +
          </span>
        </span>
      )}
      <Handle
        type="source"
        position={Position.Right}
        className="dt-handle"
        style={handleTop ? { top: handleTop } : undefined}
      />
    </div>
  );
});

export interface FlowEdgeData extends Record<string, unknown> {
  /** 0 = root→branch (thickest), 1 = branch→leaf */
  level: 0 | 1;
  active?: boolean;
  dimmed?: boolean;
  /** vertical spread at the source so sibling branches don't stack */
  dy?: number;
}

const TAPER: Record<number, [number, number]> = {
  0: [4.4, 1.9],
  1: [2.9, 1.25],
};

/** Width of the travelling gradient window, in flow units. */
const BEAM_WINDOW = 150;

/**
 * Tapered branch (MindNode-style): a filled shape that leaves the parent
 * thick and arrives at the child thin, always clearly visible at rest.
 *
 * The one memorable motion in the tree (frontend-design: spend boldness
 * in one place): on the hovered/selected chain only, a PulseBeams-style
 * gradient pulse travels parent → child. It is a framer-motion animated
 * linearGradient (userSpaceOnUse, x1/x2 swept across the edge) over a
 * plain centre line — no dash animation, no glow layer, no ambient
 * flow dots on idle edges, so a still tree is pixel-still.
 */
export const FlowEdge = memo(function FlowEdge(props: EdgeProps) {
  const { sourceX, targetX, targetY, data } = props;
  const sourceY = props.sourceY + ((data as FlowEdgeData | undefined)?.dy ?? 0);
  const edge = (data ?? { level: 1 }) as FlowEdgeData;
  const [wSource, wTarget] = TAPER[edge.level] ?? TAPER[1];
  const dx = Math.max(Math.abs(targetX - sourceX) * 0.5, 40);
  const gradientId = `dt-beam-${props.id.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const path = [
    `M ${sourceX} ${sourceY - wSource / 2}`,
    `C ${sourceX + dx} ${sourceY - wSource / 2}, ${targetX - dx} ${targetY - wTarget / 2}, ${targetX} ${targetY - wTarget / 2}`,
    `L ${targetX} ${targetY + wTarget / 2}`,
    `C ${targetX - dx} ${targetY + wTarget / 2}, ${sourceX + dx} ${sourceY + wSource / 2}, ${sourceX} ${sourceY + wSource / 2}`,
    'Z',
  ].join(' ');
  const centre = `M ${sourceX} ${sourceY} C ${sourceX + dx} ${sourceY}, ${targetX - dx} ${targetY}, ${targetX} ${targetY}`;

  return (
    <g
      className={[
        'dt-edge-group',
        edge.active ? 'dt-edge-group-active' : '',
        edge.dimmed ? 'dt-edge-group-dimmed' : '',
      ].join(' ')}
    >
      <path d={path} className="dt-edge" />
      {edge.active && (
        <>
          <defs>
            <motion.linearGradient
              id={gradientId}
              gradientUnits="userSpaceOnUse"
              initial={{
                x1: sourceX - BEAM_WINDOW,
                x2: sourceX,
                y1: sourceY,
                y2: sourceY,
              }}
              animate={{
                x1: [sourceX - BEAM_WINDOW, targetX],
                x2: [sourceX, targetX + BEAM_WINDOW],
                y1: [sourceY, targetY],
                y2: [sourceY, targetY],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                repeatDelay: 1.1,
                ease: 'easeInOut',
              }}
            >
              <GradientColors
                colors={{ start: '#18CCFC', middle: '#6344F5', end: '#AE48FF' }}
              />
            </motion.linearGradient>
          </defs>
          <path
            d={centre}
            className="dt-beam"
            stroke={`url(#${gradientId})`}
            strokeWidth={edge.level === 0 ? 2.6 : 2.2}
          />
        </>
      )}
    </g>
  );
});
