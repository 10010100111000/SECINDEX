'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import type * as PageTree from 'fumadocs-core/page-tree';
import type { ReactNode } from 'react';
import { baseOptions } from '@/lib/layout.shared';
import { GlobalHeader, TOP_DOMAINS } from '@/components/global-header';

function matchesDomainFolder(node: PageTree.Node, key: string): node is PageTree.Folder {
  if (node.type !== 'folder') return false;
  const prefix = `/docs/${key}`;
  if (node.index?.url === prefix) return true;
  const folderPath = node.$ref?.folder;
  if (folderPath === key || folderPath?.endsWith(`/${key}`)) return true;
  return node.children.some(
    (child) =>
      (child.type === 'page' && (child.url === prefix || child.url.startsWith(`${prefix}/`))) ||
      (child.type === 'folder' &&
        (child.index?.url.startsWith(`${prefix}/`) ||
          child.children.some((g) => g.type === 'page' && g.url.startsWith(`${prefix}/`)))),
  );
}

function getDomainTree(tree: PageTree.Root, key: string): PageTree.Root {
  const folder = tree.children.find((node) => matchesDomainFolder(node, key));

  if (!folder) {
    return { ...tree, children: [] };
  }

  const rootUrl = `/docs/${key}`;
  return {
    ...tree,
    name: folder.name,
    description: folder.description,
    children: folder.children.filter(
      (child) => !(child.type === 'page' && child.url === rootUrl),
    ),
  };
}

export function DomainDocsLayout({
  tree,
  children,
}: {
  tree: PageTree.Root;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const normalizedPath = pathname.endsWith('/') && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;

  const domain = TOP_DOMAINS.find(
    (item) => normalizedPath === item.href || normalizedPath.startsWith(`${item.href}/`),
  );

  const isDomainIndex = Boolean(domain && normalizedPath === domain.href);

  if (isDomainIndex) {
    return (
      <div className="min-h-screen bg-fd-background text-fd-foreground">
        <GlobalHeader />
        <main className="mx-auto w-full max-w-[1280px] px-4 py-4 md:px-6 md:py-5">
          {children}
        </main>
      </div>
    );
  }

  const localTree = domain ? getDomainTree(tree, domain.key) : tree;

  return (
    <DocsLayout
      {...baseOptions()}
      tree={localTree}
      tabs={false}
      nav={{ mode: 'top' }}
      searchToggle={{ enabled: false }}
      themeSwitch={{ enabled: false }}
      slots={{ header: GlobalHeader }}
      sidebar={{
        collapsible: true,
        defaultOpenLevel: 2,
        banner: domain ? (
          <Link
            href={domain.href}
            className="flex items-center gap-1.5 rounded-lg border bg-fd-secondary/50 px-2.5 py-1.5 text-xs font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
          >
            <span aria-hidden>←</span>
            <span>返回「{domain.label}」总览</span>
          </Link>
        ) : undefined,
      }}
    >
      {children}
    </DocsLayout>
  );
}
