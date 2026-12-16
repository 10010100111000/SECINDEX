'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

export type ServiceEntry = {
  title: string;
  aliases: string[];
  family: string;
  priority: 'core' | 'extended' | 'specialized';
  href: string;
  primaryPort: number;
  altPorts: number[];
  allPorts: number[];
};

export type ServiceFamilyGroup = {
  key: string;
  title: string;
  services: ServiceEntry[];
};

export function PortIndexClient({
  services,
  families,
}: {
  services: ServiceEntry[];
  families: ServiceFamilyGroup[];
}) {
  const [query, setQuery] = useState('');
  const [view, setView] = useState<'family' | 'port'>('family');

  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!q) return services;
    return services.filter((service) =>
      [
        service.title,
        ...service.aliases,
        ...service.allPorts.map(String),
      ].some((value) => value.toLowerCase().includes(q)),
    );
  }, [services, q]);

  const pinned = useMemo(
    () => services.filter((service) => service.priority === 'core').slice(0, 10),
    [services],
  );

  const visibleFamilies = useMemo(() => {
    const allowed = new Set(filtered.map((item) => item.href));
    return families
      .map((family) => ({
        ...family,
        services: family.services.filter((service) => allowed.has(service.href)),
      }))
      .filter((family) => family.services.length > 0);
  }, [families, filtered]);

  const portColumns = useMemo(() => {
    const colCount = 4;
    const perCol = Math.max(1, Math.ceil(filtered.length / colCount));
    return Array.from({ length: colCount }, (_, index) =>
      filtered.slice(index * perCol, (index + 1) * perCol),
    ).filter((col) => col.length > 0);
  }, [filtered]);

  return (
    <div className="not-prose space-y-3">
      {/* Compact single-row quick bar + inline filter + view mode switch */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border bg-fd-card px-3 py-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-medium text-fd-muted-foreground">高频</span>
          {pinned.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="inline-flex items-baseline gap-1.5 rounded-md border bg-fd-background px-2 py-0.5 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
            >
              <span className="font-mono tabular-nums text-fd-muted-foreground">{service.primaryPort}</span>
              <span>{service.title}</span>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-44 sm:w-52">
            <input
              aria-label="过滤端口、服务或别名"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="过滤端口 / 服务 / 别名…"
              className="h-8 w-full rounded-lg border bg-fd-background px-2.5 text-xs text-fd-foreground outline-none transition-colors placeholder:text-fd-muted-foreground focus:border-fd-primary"
            />
          </div>

          <div
            role="group"
            aria-label="视图切换"
            className="inline-flex items-center rounded-lg border bg-fd-background p-0.5 text-xs"
          >
            <button
              type="button"
              aria-pressed={view === 'family'}
              onClick={() => setView('family')}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                view === 'family'
                  ? 'bg-fd-primary text-fd-primary-foreground'
                  : 'text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              按分类
            </button>
            <button
              type="button"
              aria-pressed={view === 'port'}
              onClick={() => setView('port')}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                view === 'port'
                  ? 'bg-fd-primary text-fd-primary-foreground'
                  : 'text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              按端口
            </button>
          </div>
        </div>
      </div>

      {/* Main Fumadocs Hairline Directory Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border bg-fd-card px-4 py-10 text-center text-sm text-fd-muted-foreground">
          没有匹配的服务，请检查端口号、服务名称或别名。
        </div>
      ) : view === 'family' ? (
        <div className="overflow-hidden rounded-xl border bg-fd-border">
          <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3">
            {visibleFamilies.map((family) => (
              <section key={family.key} className="flex min-w-0 flex-col bg-fd-card px-4 py-3.5">
                <div className="mb-2 flex items-baseline justify-between gap-2 border-b pb-2">
                  <h2 className="text-xs font-semibold text-fd-foreground">{family.title}</h2>
                  <span className="font-mono text-xs tabular-nums text-fd-muted-foreground">
                    {family.services.length}
                  </span>
                </div>
                <ul className="flex flex-col">
                  {family.services.map((service) => (
                    <li key={service.href}>
                      <Link
                        href={service.href}
                        className="group -mx-1.5 grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-baseline gap-x-2 rounded-md px-1.5 py-1.5 text-sm transition-colors hover:bg-fd-accent"
                      >
                        <span className="text-right font-mono text-xs tabular-nums text-fd-muted-foreground group-hover:text-fd-foreground">
                          {service.primaryPort}
                        </span>
                        <span className="truncate font-medium text-fd-foreground">
                          {service.title}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-fd-muted-foreground">
                          {service.altPorts.length > 0 ? service.altPorts.join(', ') : ''}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border bg-fd-border">
          <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
            {portColumns.map((column, colIdx) => (
              <div key={colIdx} className="flex flex-col divide-y divide-fd-border/60 bg-fd-card">
                {column.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="group grid grid-cols-[2.85rem_minmax(0,1fr)_auto] items-baseline gap-x-2 px-3 py-2 text-sm transition-colors hover:bg-fd-accent"
                  >
                    <span className="text-right font-mono text-xs tabular-nums text-fd-muted-foreground group-hover:text-fd-foreground">
                      {service.primaryPort}
                    </span>
                    <span className="truncate font-medium text-fd-foreground">{service.title}</span>
                    <span className="font-mono text-xs tabular-nums text-fd-muted-foreground">
                      {service.altPorts.length > 0 ? service.altPorts.join(', ') : ''}
                    </span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
