'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

type PortItem = {
  port: string;
  transport: 'TCP' | 'UDP' | 'TCP/UDP';
  name: string;
  href: string;
};

const ports: PortItem[] = [
  { port: '22', transport: 'TCP', name: 'SSH', href: '/docs/services/remote-access/ssh' },
  { port: '53', transport: 'TCP/UDP', name: 'DNS', href: '/docs/services/network-infrastructure/dns' },
  { port: '80', transport: 'TCP', name: 'HTTP', href: '/docs/services/web-protocols/http' },
  { port: '88', transport: 'TCP/UDP', name: 'Kerberos', href: '/docs/services/directory-auth/kerberos' },
  { port: '389', transport: 'TCP/UDP', name: 'LDAP', href: '/docs/services/directory-auth/ldap' },
  { port: '443', transport: 'TCP', name: 'HTTPS', href: '/docs/services/web-protocols/http' },
  { port: '445', transport: 'TCP', name: 'SMB', href: '/docs/services/file-sharing/smb' },
  { port: '636', transport: 'TCP', name: 'LDAPS', href: '/docs/services/directory-auth/ldap' },
  { port: '1433', transport: 'TCP', name: 'MSSQL', href: '/docs/services/databases/mssql' },
  { port: '3389', transport: 'TCP/UDP', name: 'RDP', href: '/docs/services/remote-access/rdp' },
];

type Filter = 'ALL' | 'TCP' | 'UDP';

export function PortIndex() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('ALL');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ports.filter((item) => {
      const matchesQuery = !q || [item.port, item.name, item.transport].some((v) => v.toLowerCase().includes(q));
      const matchesFilter = filter === 'ALL' || item.transport === filter || item.transport === 'TCP/UDP';
      return matchesQuery && matchesFilter;
    });
  }, [query, filter]);

  return (
    <section className="not-prose my-6 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className="min-w-52 flex-1">
          <span className="sr-only">搜索端口或服务</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索端口 / 服务 / 协议"
            className="h-10 w-full rounded-lg border bg-fd-background px-3 text-sm outline-none transition focus:border-fd-primary"
          />
        </label>
        <div className="flex h-10 items-center rounded-lg border p-1 text-xs">
          {(['ALL', 'TCP', 'UDP'] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`h-full rounded-md px-3 transition ${filter === value ? 'bg-fd-primary text-fd-primary-foreground' : 'text-fd-muted-foreground hover:bg-fd-accent'}`}
            >
              {value === 'ALL' ? '全部' : value}
            </button>
          ))}
        </div>
        <span className="text-xs tabular-nums text-fd-muted-foreground">{visible.length} / {ports.length}</span>
      </div>
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-fd-muted/50 text-left text-xs text-fd-muted-foreground">
            <tr>
              <th className="w-24 px-3 py-2 font-medium">端口</th>
              <th className="w-28 px-3 py-2 font-medium">协议</th>
              <th className="px-3 py-2 font-medium">服务</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={`${item.port}-${item.transport}`} className="border-t transition hover:bg-fd-accent/40">
                <td className="px-3 py-2 font-mono text-fd-muted-foreground">{item.port}</td>
                <td className="px-3 py-2 font-mono text-xs text-fd-muted-foreground">{item.transport}</td>
                <td className="px-3 py-2">
                  <Link className="font-medium text-fd-foreground hover:text-fd-primary hover:underline" href={item.href}>{item.name}</Link>
                </td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr><td colSpan={3} className="px-3 py-8 text-center text-sm text-fd-muted-foreground">没有匹配的端口或服务</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-fd-muted-foreground">端口是服务识别线索，不代表目标实际运行的服务。TCP/UDP 与非标准端口需要结合扫描结果判断。</p>
    </section>
  );
}
