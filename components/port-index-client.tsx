'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

type Port = {
  number: number;
  transport: 'tcp' | 'udp';
  status: string;
  label?: string;
};

type Service = {
  title: string;
  aliases: string[];
  family: string;
  priority: 'core' | 'extended' | 'specialized';
  href: string;
  ports: Port[];
};

type Family = {
  key: string;
  title: string;
  services: Service[];
};

export function PortIndexClient({ services, families }: { services: Service[]; families: Family[] }) {
  const [query, setQuery] = useState('');
  const [transport, setTransport] = useState<'all' | 'tcp' | 'udp'>('all');
  const [showExtended, setShowExtended] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.flatMap((service) =>
      service.ports
        .filter(() => showExtended || service.priority === 'core' || q.length > 0)
        .filter((port) => transport === 'all' || port.transport === transport)
        .filter((port) => !q || [
          String(port.number), port.transport, service.title, ...service.aliases, port.label ?? '',
        ].some((value) => value.toLowerCase().includes(q)))
        .map((port) => ({ ...port, service })),
    );
  }, [services, query, transport, showExtended]);

  return (
    <div className="not-prose space-y-8 py-2">
      <section aria-label="端口与服务快速索引" className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <label className="min-w-56 flex-1">
            <span className="sr-only">搜索端口、服务或别名</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="端口 / 服务名称 / 别名" className="h-9 w-full rounded-md border bg-fd-background px-3 text-sm outline-none focus:border-fd-primary" />
          </label>
          <div className="flex h-9 items-center gap-1 text-xs">
            {(['all', 'tcp', 'udp'] as const).map((value) => (
              <button key={value} type="button" aria-pressed={transport === value} onClick={() => setTransport(value)} className={`rounded px-2.5 py-1.5 transition-colors ${transport === value ? 'bg-fd-accent font-medium text-fd-foreground' : 'text-fd-muted-foreground hover:text-fd-foreground'}`}>
                {value.toUpperCase()}
              </button>
            ))}
          </div>
          <span className="text-xs tabular-nums text-fd-muted-foreground">{visible.length} 项</span>
        </div>

        <div className="grid grid-cols-2 gap-x-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {visible.map((item) => (
            <Link key={`${item.number}-${item.transport}-${item.service.title}-${item.label ?? ''}`} href={item.service.href} className="group flex min-w-0 items-baseline gap-2 border-b border-fd-border/60 py-2 text-sm hover:text-fd-primary">
              <span className="w-11 shrink-0 font-mono text-xs tabular-nums text-fd-muted-foreground group-hover:text-fd-primary">{item.number}</span>
              <span className="min-w-0 truncate font-medium">{item.label ?? item.service.title}</span>
              <span className="ml-auto shrink-0 text-[10px] uppercase text-fd-muted-foreground">{item.transport}</span>
            </Link>
          ))}
          {visible.length === 0 && <p className="col-span-full py-8 text-center text-sm text-fd-muted-foreground">没有匹配的服务。请检查端口、协议或别名。</p>}
        </div>

        {!query.trim() && (
          <button type="button" onClick={() => setShowExtended((value) => !value)} className="text-xs text-fd-muted-foreground underline decoration-fd-border underline-offset-4 hover:text-fd-foreground">
            {showExtended ? '收起扩展服务' : '显示扩展与专业服务'}
          </button>
        )}
      </section>

      <section aria-label="按服务类型查找" className="space-y-3">
        <div className="border-b pb-2 text-sm font-semibold">按服务类型查找</div>
        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {families.map((family) => (
            <div key={family.key} className="min-w-0 space-y-2">
              <h2 className="text-sm font-semibold">{family.title}</h2>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                {family.services.map((service) => (
                  <Link key={service.href} href={service.href} className="text-sm text-fd-muted-foreground hover:text-fd-primary hover:underline">{service.title}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
