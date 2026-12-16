'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

export type DomainIndexItem = {
  title: string;
  href: string;
  description?: string;
  aliases?: string[];
};

export type DomainIndexGroup = {
  title: string;
  items: DomainIndexItem[];
};

export function DomainIndexClient({
  groups,
  columns = 3,
}: {
  groups: DomainIndexGroup[];
  columns?: 2 | 3;
}) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const visibleGroups = useMemo(() => {
    if (!q) return groups;
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          [item.title, item.description ?? '', group.title, ...(item.aliases ?? [])].some((v) =>
            v.toLowerCase().includes(q),
          ),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [groups, q]);

  const totalCount = useMemo(
    () => visibleGroups.reduce((sum, group) => sum + group.items.length, 0),
    [visibleGroups],
  );

  const gridClass =
    columns === 2
      ? 'grid grid-cols-1 items-start gap-3 sm:grid-cols-2'
      : 'grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  return (
    <div className="not-prose space-y-4">
      <div className="flex items-center gap-3">
        <label className="relative flex-1">
          <span className="sr-only">筛选当前栏目专题</span>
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
            placeholder="筛选当前栏目专题…"
            className="h-9 w-full rounded-lg border border-fd-border bg-fd-background pl-9 pr-3 text-sm text-fd-foreground outline-none transition-colors placeholder:text-fd-muted-foreground focus:border-fd-primary"
          />
        </label>
        <span className="shrink-0 font-mono text-xs tabular-nums text-fd-muted-foreground">
          {totalCount} 项
        </span>
      </div>

      {visibleGroups.length === 0 ? (
        <div className="rounded-lg border border-fd-border bg-fd-card px-4 py-8 text-center text-sm text-fd-muted-foreground">
          {groups.length === 0 ? '该栏目专题内容建设中。' : '没有匹配的专题。'}
        </div>
      ) : (
        <div className={gridClass}>
          {visibleGroups.map((group) => (
            <section
              key={group.title}
              className="overflow-hidden rounded-lg border border-fd-border bg-fd-card"
            >
              <div className="flex items-center justify-between border-b border-fd-border bg-fd-muted/35 px-3 py-1.5">
                <h2 className="text-xs font-semibold text-fd-foreground">{group.title}</h2>
                <span className="font-mono text-xs tabular-nums text-fd-muted-foreground">
                  {group.items.length}
                </span>
              </div>
              <ul className="divide-y divide-fd-border/70">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-baseline justify-between gap-2.5 px-3 py-1.5 text-[13px] transition-colors hover:bg-fd-accent/60"
                    >
                      <span className="truncate font-medium text-fd-foreground transition-colors group-hover:text-fd-primary">
                        {item.title}
                      </span>
                      {item.description ? (
                        <span className="hidden max-w-[50%] truncate text-xs text-fd-muted-foreground sm:inline">
                          {item.description}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
