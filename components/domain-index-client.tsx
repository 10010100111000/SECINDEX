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

  const gridClass =
    columns === 2
      ? 'grid grid-cols-1 gap-px sm:grid-cols-2'
      : 'grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="not-prose space-y-3">
      <div className="flex items-center justify-end">
        <div className="relative w-full max-w-xs">
          <input
            aria-label="过滤当前栏目专题"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="过滤当前栏目专题…"
            className="h-8 w-full rounded-lg border bg-fd-card px-2.5 text-xs text-fd-foreground outline-none transition-colors placeholder:text-fd-muted-foreground focus:border-fd-primary"
          />
        </div>
      </div>

      {visibleGroups.length === 0 ? (
        <div className="rounded-xl border bg-fd-card px-4 py-10 text-center text-sm text-fd-muted-foreground">
          {groups.length === 0 ? '该栏目专题内容建设中。' : '没有匹配的专题。'}
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border bg-fd-border">
          <div className={gridClass}>
            {visibleGroups.map((group) => (
              <section key={group.title} className="flex min-w-0 flex-col bg-fd-card px-4 py-3.5">
                <div className="mb-2 flex items-baseline justify-between gap-2 border-b pb-2">
                  <h2 className="text-xs font-semibold text-fd-foreground">{group.title}</h2>
                  <span className="font-mono text-xs tabular-nums text-fd-muted-foreground">
                    {group.items.length}
                  </span>
                </div>
                <ul className="flex flex-col">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="-mx-1.5 flex items-baseline justify-between gap-3 rounded-md px-1.5 py-1.5 text-sm transition-colors hover:bg-fd-accent"
                      >
                        <span className="truncate font-medium text-fd-foreground">{item.title}</span>
                        {item.description ? (
                          <span className="hidden max-w-[52%] truncate text-xs text-fd-muted-foreground sm:inline">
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
        </div>
      )}
    </div>
  );
}
