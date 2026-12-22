'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import type { TreeBranch, TreeLeaf } from './data';
import { fillVars, type NodeStatus, type TargetVars } from './store';

interface DrawerProps {
  branch: TreeBranch;
  leaf: TreeLeaf;
  path: string[];
  status: NodeStatus;
  clue: string;
  vars: TargetVars;
  proxy: boolean;
  onClose: () => void;
  onStatus: (status: NodeStatus) => void;
  onClue: (clue: string) => void;
}

const STATUS_OPTIONS: { value: NodeStatus; label: string }[] = [
  { value: 'pending', label: '待查' },
  { value: 'clear', label: '无果' },
  { value: 'hit', label: '命中' },
];

function CommandBlock({ label, cmd }: { label: string; cmd: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="dt-command">
      <div className="dt-command-head">
        <span>{label}</span>
        <button
          type="button"
          aria-label={`复制命令：${label}`}
          className={`dt-copy-btn ${copied ? 'dt-copy-done' : ''}`}
          onClick={async () => {
            await navigator.clipboard.writeText(cmd);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          }}
        >
          <span className="dt-copy-label">{copied ? '已复制' : '复制'}</span>
          {copied ? <Check size={14} className="dt-copy-ok" /> : <Copy size={14} />}
        </button>
      </div>
      <pre>{cmd}</pre>
    </div>
  );
}

export function DecisionDrawer({
  branch,
  leaf,
  path,
  status,
  clue,
  vars,
  proxy,
  onClose,
  onStatus,
  onClue,
}: DrawerProps) {
  return (
    <aside className="dt-drawer" aria-label={`${leaf.title} 详情`}>
      <div className="dt-drawer-head">
        <div className="dt-breadcrumb">
          Web 渗透测试{' '}
          {path.map((part, index) => (
            <span key={part + index}> / <strong>{part}</strong></span>
          ))}
        </div>
        <button type="button" aria-label="关闭详情" className="dt-icon-btn" onClick={onClose}>
          <X size={16} />
        </button>
      </div>

      <h2>{leaf.title}</h2>
      <p className="dt-drawer-signal">{leaf.signal}</p>
      <p className="dt-drawer-desc">{leaf.desc}</p>

      <div className="dt-segmented" role="tablist" aria-label="检查状态">
        <span
          className="dt-segmented-indicator"
          style={{
            transform: `translateX(${STATUS_OPTIONS.findIndex((o) => o.value === status) * 68}px)`,
          }}
          aria-hidden
        />
        {STATUS_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={status === option.value}
            className={status === option.value ? 'dt-segmented-active' : ''}
            onClick={() => onStatus(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <section>
        <h3>前置</h3>
        <p>{leaf.prereq}</p>
      </section>

      <section>
        <h3>命令</h3>
        <div className="dt-commands">
          {leaf.commands.map((command) => (
            <CommandBlock
              key={command.label}
              label={command.label}
              cmd={fillVars(command.cmd, vars, proxy)}
            />
          ))}
        </div>
      </section>

      <section>
        <h3>看什么</h3>
        <p>{leaf.look}</p>
      </section>
      <section>
        <h3>无果时</h3>
        <p>{leaf.fallback}</p>
      </section>
      <section>
        <h3>产出</h3>
        <p>{leaf.output}</p>
      </section>
      <section>
        <h3>风险</h3>
        <p>{leaf.risk}</p>
      </section>

      {status === 'hit' && (
        <section>
          <h3>线索沉淀</h3>
          <textarea
            value={clue}
            onChange={(event) => onClue(event.target.value)}
            placeholder="记录命中的凭据、路径、版本或下一步…"
            rows={3}
            className="dt-clue"
          />
        </section>
      )}

      {leaf.doc && (
        <Link href={leaf.doc} className="dt-doc-link">
          打开完整专题
          <ArrowUpRight size={15} />
        </Link>
      )}
    </aside>
  );
}
