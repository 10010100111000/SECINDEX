'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

export type ToolEntry = {
  title: string;
  aliases: string[];
  category: string;
  description?: string;
  href: string;
};

export type ToolCategoryGroup = {
  title: string;
  tools: ToolEntry[];
};

export function ToolIndexClient({
  tools,
  categories,
}: {
  tools: ToolEntry[];
  categories: ToolCategoryGroup[];
}) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!q) return tools;
    return tools.filter((tool) =>
      [tool.title, tool.category, tool.description ?? '', ...tool.aliases].some((value) =>
        value.toLowerCase().includes(q),
      ),
    );
  }, [tools, q]);

  const visibleCategories = useMemo(() => {
    const allowed = new Set(filtered.map((item) => item.href));
    return categories
      .map((cat) => ({
        ...cat,
        tools: cat.tools.filter((tool) => allowed.has(tool.href)),
      }))
      .filter((cat) => cat.tools.length > 0);
  }, [categories, filtered]);

  return (
    <div className="not-prose space-y-6">
      <section aria-label="工具快速索引" className="space-y-3">
        <div className="flex items-center gap-3">
          <label className="relative flex-1">
            <span className="sr-only">搜索工具名称、用途或别名</span>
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
              placeholder="筛选工具名称 / 用途 / 别名…"
              className="h-9 w-full rounded-lg border border-fd-border bg-fd-background pl-9 pr-3 text-sm text-fd-foreground outline-none transition-colors placeholder:text-fd-muted-foreground focus:border-fd-primary"
            />
          </label>
          <span className="shrink-0 font-mono text-xs tabular-nums text-fd-muted-foreground">
            {filtered.length} 项
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-lg border border-fd-border bg-fd-card px-4 py-8 text-center text-sm text-fd-muted-foreground">
            没有匹配的工具，请检查工具名称或用途。
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-fd-border bg-fd-card">
            <div className="-mb-px -mr-px grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {filtered.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  title={tool.description}
                  className="group flex min-w-0 items-center justify-between gap-2 border-b border-r border-fd-border/80 px-3 py-2 text-[13px] transition-colors hover:bg-fd-accent/60"
                >
                  <span className="min-w-0 truncate font-medium text-fd-foreground transition-colors group-hover:text-fd-primary">
                    {tool.title}
                  </span>
                  <span className="shrink-0 truncate text-xs text-fd-muted-foreground transition-colors group-hover:text-fd-foreground">
                    {tool.category}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {visibleCategories.length > 0 && (
        <section aria-label="按工具用途查找" className="space-y-3 border-t border-fd-border pt-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-sm font-semibold text-fd-foreground">按用途分类</h2>
            <span className="font-mono text-xs tabular-nums text-fd-muted-foreground">
              {visibleCategories.length} 类
            </span>
          </div>

          <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleCategories.map((cat) => (
              <div
                key={cat.title}
                className="overflow-hidden rounded-lg border border-fd-border bg-fd-card"
              >
                <div className="flex items-center justify-between border-b border-fd-border bg-fd-muted/35 px-3 py-1.5">
                  <h3 className="text-xs font-semibold text-fd-foreground">{cat.title}</h3>
                  <span className="font-mono text-xs tabular-nums text-fd-muted-foreground">
                    {cat.tools.length}
                  </span>
                </div>
                <ul className="divide-y divide-fd-border/70">
                  {cat.tools.map((tool) => (
                    <li key={tool.href}>
                      <Link
                        href={tool.href}
                        title={tool.description}
                        className="group flex items-center justify-between gap-2 px-3 py-1.5 text-[13px] transition-colors hover:bg-fd-accent/60"
                      >
                        <span className="min-w-0 truncate font-medium text-fd-foreground transition-colors group-hover:text-fd-primary">
                          {tool.title}
                        </span>
                        {tool.description ? (
                          <span className="hidden max-w-[55%] truncate text-xs text-fd-muted-foreground sm:inline">
                            {tool.description}
                          </span>
                        ) : null}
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
