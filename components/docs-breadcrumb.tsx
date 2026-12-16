'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment, useMemo } from 'react';
import { useTreeContext, useTreePath } from 'fumadocs-ui/contexts/tree';
import { getBreadcrumbItemsFromPath } from 'fumadocs-core/breadcrumb';
import { TOP_DOMAINS } from '@/components/global-header';

type CrumbItem = {
  name: React.ReactNode;
  url?: string;
};

export function DocsBreadcrumb() {
  const pathname = usePathname();
  const path = useTreePath();
  const { root } = useTreeContext();

  const normalizedPath =
    pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;

  const domain = TOP_DOMAINS.find(
    (item) => normalizedPath === item.href || normalizedPath.startsWith(`${item.href}/`),
  );

  const items = useMemo<CrumbItem[]>(() => {
    const treeItems = getBreadcrumbItemsFromPath(root, path, {
      includePage: true,
      includeRoot: false,
      includeSeparator: false,
    });

    const list: CrumbItem[] = [];
    if (domain) {
      list.push({ name: domain.label, url: domain.href });
    }
    for (const item of treeItems) {
      if (domain && item.url === domain.href) continue;
      list.push({ name: item.name, url: item.url });
    }
    return list;
  }, [root, path, domain]);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="面包屑导航"
      className="flex items-center gap-1.5 text-sm text-fd-muted-foreground"
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <Fragment key={idx}>
            {idx > 0 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-3.5 shrink-0 text-fd-muted-foreground/70"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            )}
            {item.url && !isLast ? (
              <Link
                href={item.url}
                className="truncate transition-colors hover:text-fd-foreground"
              >
                {item.name}
              </Link>
            ) : (
              <span
                className={
                  isLast ? 'truncate font-medium text-fd-foreground' : 'truncate'
                }
              >
                {item.name}
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
