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
  allPorts: number[];
};

export type ServiceFamilyGroup = {
  key: string;
  title: string;
  services: ServiceEntry[];
};

const MAX_VISIBLE_PORTS = 2;

function PortBadgeList({ ports, query }: { ports: number[]; query: string }) {
  const { visible, hiddenCount } = useMemo(() => {
    if (ports.length <= MAX_VISIBLE_PORTS) {
      return { visible: ports, hiddenCount: 0 };
    }

    const base = ports.slice(0, MAX_VISIBLE_PORTS);
    if (query) {
      const matchedHidden = ports
        .slice(MAX_VISIBLE_PORTS)
        .find((port) => String(port).includes(query));
      if (matchedHidden !== undefined) {
        return {
          visible: [base[0], matchedHidden],
          hiddenCount: ports.length - MAX_VISIBLE_PORTS,
        };
      }
    }

    return {
      visible: base,
      hiddenCount: ports.length - MAX_VISIBLE_PORTS,
    };
  }, [ports, query]);

  return (
    <span
      title={ports.join(', ')}
      className="ml-3 flex shrink-0 items-center gap-1.5 font-mono text-xs tabular-nums text-fd-muted-foreground"
    >
      <span className="transition-colors group-hover:text-fd-foreground">
        {visible.join(', ')}
      </span>
      {hiddenCount > 0 && (
        <span className="rounded bg-fd-muted px-1 py-0.5 text-[10px] leading-none text-fd-muted-foreground">
          +{hiddenCount}
        </span>
      )}
    </span>
  );
}

export function PortIndexClient({
  services,
  families,
}: {
  services: ServiceEntry[];
  families: ServiceFamilyGroup[];
}) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!q) return services;
    return services.filter((service) =>
      [service.title, ...service.aliases, ...service.allPorts.map(String)].some((value) =>
        value.toLowerCase().includes(q),
      ),
    );
  }, [services, q]);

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
    const colCount = filtered.length >= 6 ? 3 : filtered.length >= 3 ? 2 : 1;
    const perCol = Math.ceil(filtered.length / colCount);
    return Array.from({ length: colCount }, (_, index) =>
      filtered.slice(index * perCol, (index + 1) * perCol),
    ).filter((col) => col.length > 0);
  }, [filtered]);

  const colGridClass =
    portColumns.length === 3
      ? 'grid-cols-1 lg:grid-cols-3 lg:divide-x'
      : portColumns.length === 2
        ? 'grid-cols-1 sm:grid-cols-2 sm:divide-x'
        : 'grid-cols-1';

  return (
    <div className="not-prose space-y-8">
      <section aria-label="端口与服务快速索引" className="space-y-4">
        <div className="flex items-center gap-3">
          <label className="relative flex-1">
            <span className="sr-only">搜索端口、服务或别名</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-fd-muted-foreground"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="筛选端口 / 服务名称 / 别名…"
              className="h-9 w-full rounded-lg border border-fd-border bg-fd-background pl-9 pr-3 text-sm text-fd-foreground outline-none transition-colors placeholder:text-fd-muted-foreground focus:border-fd-primary"
            />
          </label>
          <span className="shrink-0 font-mono text-xs tabular-nums text-fd-muted-foreground">
            {filtered.length} 项
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-lg border border-fd-border bg-fd-card px-4 py-10 text-center text-sm text-fd-muted-foreground">
            没有匹配的服务，请检查端口号、服务名称或别名。
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-fd-border bg-fd-card">
            <div className={`grid divide-y divide-fd-border lg:divide-y-0 ${colGridClass}`}>
              {portColumns.map((column, colIndex) => (
                <ul key={colIndex} className="divide-y divide-fd-border/70">
                  {column.map((service) => (
                    <li key={service.href}>
                      <Link
                        href={service.href}
                        className="group flex items-center justify-between px-3.5 py-2.5 text-sm transition-colors hover:bg-fd-accent/60"
                      >
                        <span className="min-w-0 truncate font-medium text-fd-foreground transition-colors group-hover:text-fd-primary">
                          {service.title}
                        </span>
                        <PortBadgeList ports={service.allPorts} query={q} />
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        )}
      </section>

      {visibleFamilies.length > 0 && (
        <section aria-label="按服务类型查找" className="space-y-4 border-t border-fd-border pt-7">
          <div className="flex items-baseline justify-between">
            <h2 className="text-sm font-semibold text-fd-foreground">按服务类型</h2>
            <span className="font-mono text-xs tabular-nums text-fd-muted-foreground">
              {visibleFamilies.length} 类
            </span>
          </div>

          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleFamilies.map((family) => (
              <div
                key={family.key}
                className="overflow-hidden rounded-lg border border-fd-border bg-fd-card"
              >
                <div className="flex items-center justify-between border-b border-fd-border bg-fd-muted/35 px-3.5 py-2">
                  <h3 className="text-xs font-semibold text-fd-foreground">{family.title}</h3>
                  <span className="font-mono text-xs tabular-nums text-fd-muted-foreground">
                    {family.services.length}
                  </span>
                </div>
                <ul className="divide-y divide-fd-border/70">
                  {family.services.map((service) => (
                    <li key={service.href}>
                      <Link
                        href={service.href}
                        className="group flex items-center justify-between px-3.5 py-2 text-sm transition-colors hover:bg-fd-accent/60"
                      >
                        <span className="min-w-0 truncate font-medium text-fd-foreground transition-colors group-hover:text-fd-primary">
                          {service.title}
                        </span>
                        <PortBadgeList ports={service.allPorts} query={q} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
