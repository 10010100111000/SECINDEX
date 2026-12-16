'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

export type DomainSectionLink = {
  title: string;
  url: string;
};

export type DomainIndexItem = {
  title: string;
  href: string;
  description?: string;
  aliases?: string[];
  sections: DomainSectionLink[];
};

export type DomainIndexGroup = {
  title: string;
  items: DomainIndexItem[];
};

function SectionChips({
  href,
  sections,
  query,
}: {
  href: string;
  sections: DomainSectionLink[];
  query: string;
}) {
  if (sections.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 pt-2">
      {sections.map((section) => {
        const matched = Boolean(query && section.title.toLowerCase().includes(query));
        return (
          <Link
            key={section.url}
            href={`${href}${section.url}`}
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs transition-colors ${
              matched
                ? 'border-fd-primary/50 bg-fd-primary/10 font-medium text-fd-primary'
                : 'border-fd-border/80 bg-fd-muted/40 text-fd-muted-foreground hover:border-fd-foreground/30 hover:bg-fd-accent hover:text-fd-foreground'
            }`}
          >
            {section.title}
          </Link>
        );
      })}
    </div>
  );
}

export function DomainIndexClient({
  groups,
  layout = 'matrix',
}: {
  groups: DomainIndexGroup[];
  layout?: 'split' | 'matrix';
}) {
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<string>('all');
  const q = query.trim().toLowerCase();

  const visibleGroups = useMemo(() => {
    return groups
      .filter((group) => activeGroup === 'all' || group.title === activeGroup)
      .map((group) => ({
        ...group,
        items: !q
          ? group.items
          : group.items.filter((item) =>
              [
                item.title,
                item.description ?? '',
                group.title,
                ...(item.aliases ?? []),
                ...item.sections.map((s) => s.title),
              ].some((value) => value.toLowerCase().includes(q)),
            ),
      }))
      .filter((group) => group.items.length > 0);
  }, [groups, activeGroup, q]);

  const flatItems = useMemo(
    () =>
      visibleGroups.flatMap((group) =>
        group.items.map((item) => ({
          ...item,
          groupTitle: group.title,
        })),
      ),
    [visibleGroups],
  );

  const totalTopics = flatItems.length;
  const totalSections = useMemo(
    () => flatItems.reduce((sum, item) => sum + item.sections.length, 0),
    [flatItems],
  );

  return (
    <div className="not-prose space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-56 flex-1">
          <span className="sr-only">筛选专题或章节</span>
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
            placeholder="筛选专题、技术点或小节…"
            className="h-9 w-full rounded-lg border border-fd-border bg-fd-background pl-9 pr-3 text-sm text-fd-foreground outline-none transition-colors placeholder:text-fd-muted-foreground focus:border-fd-primary"
          />
        </label>

        {layout === 'matrix' && groups.length > 1 && (
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="按分类筛选">
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === 'all'}
              onClick={() => setActiveGroup('all')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                activeGroup === 'all'
                  ? 'bg-fd-primary text-fd-primary-foreground'
                  : 'text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-foreground'
              }`}
            >
              全部
            </button>
            {groups.map((group) => (
              <button
                key={group.title}
                type="button"
                role="tab"
                aria-selected={activeGroup === group.title}
                onClick={() => setActiveGroup(group.title)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  activeGroup === group.title
                    ? 'bg-fd-primary text-fd-primary-foreground'
                    : 'text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-foreground'
                }`}
              >
                {group.title}
              </button>
            ))}
          </div>
        )}

        <span className="shrink-0 font-mono text-xs tabular-nums text-fd-muted-foreground">
          {totalTopics} 专题 · {totalSections} 节
        </span>
      </div>

      {totalTopics === 0 ? (
        <div className="rounded-lg border border-fd-border bg-fd-card px-4 py-10 text-center text-sm text-fd-muted-foreground">
          {groups.length === 0 ? '该栏目专题内容建设中。' : '没有匹配的专题或章节。'}
        </div>
      ) : layout === 'split' ? (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          {visibleGroups.map((group) => (
            <section
              key={group.title}
              className="overflow-hidden rounded-lg border border-fd-border bg-fd-card"
            >
              <div className="flex items-center justify-between border-b border-fd-border bg-fd-muted/35 px-4 py-2.5">
                <h2 className="text-sm font-semibold text-fd-foreground">{group.title}</h2>
                <span className="font-mono text-xs tabular-nums text-fd-muted-foreground">
                  {group.items.length} 专题
                </span>
              </div>
              <ol className="divide-y divide-fd-border/70">
                {group.items.map((item, idx) => (
                  <li key={item.href} className="px-4 py-3.5 transition-colors hover:bg-fd-accent/30">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs tabular-nums text-fd-muted-foreground">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <Link
                        href={item.href}
                        className="text-sm font-semibold text-fd-foreground transition-colors hover:text-fd-primary"
                      >
                        {item.title}
                      </Link>
                    </div>
                    {item.description ? (
                      <p className="mt-1 pl-6 text-xs leading-relaxed text-fd-muted-foreground">
                        {item.description}
                      </p>
                    ) : null}
                    <div className="pl-6">
                      <SectionChips href={item.href} sections={item.sections} query={q} />
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {flatItems.map((item) => (
            <article
              key={item.href}
              className="flex flex-col justify-between rounded-lg border border-fd-border bg-fd-card p-4 transition-colors hover:border-fd-foreground/25"
            >
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-fd-muted-foreground">
                    {item.groupTitle}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-fd-muted-foreground/75">
                    {item.sections.length > 0 ? `${item.sections.length} 节` : ''}
                  </span>
                </div>
                <Link
                  href={item.href}
                  className="block text-[15px] font-semibold text-fd-foreground transition-colors hover:text-fd-primary"
                >
                  {item.title}
                </Link>
                {item.description ? (
                  <p className="mt-1 text-xs leading-relaxed text-fd-muted-foreground">
                    {item.description}
                  </p>
                ) : null}
              </div>

              {item.sections.length > 0 && (
                <div className="mt-3 border-t border-fd-border/60 pt-1">
                  <SectionChips href={item.href} sections={item.sections} query={q} />
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
