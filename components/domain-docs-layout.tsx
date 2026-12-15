'use client';

import { usePathname } from 'next/navigation';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import type * as PageTree from 'fumadocs-core/page-tree';
import type { ReactNode } from 'react';
import { baseOptions } from '@/lib/layout.shared';
import { GlobalHeader } from '@/components/global-header';

const domains = [
  { prefix: '/docs/services', key: 'services' },
  { prefix: '/docs/web', key: 'web' },
  { prefix: '/docs/host', key: 'host' },
  { prefix: '/docs/active-directory', key: 'active-directory' },
  { prefix: '/docs/internal-network', key: 'internal-network' },
  { prefix: '/docs/tools', key: 'tools' },
  { prefix: '/docs/payloads', key: 'payloads' },
  { prefix: '/docs/decision-trees', key: 'decision-trees' },
];

function getDomainTree(tree: PageTree.Root, key: string): PageTree.Root {
  const folder = tree.children.find(
    (node): node is PageTree.Folder =>
      node.type === 'folder' && Boolean(node.$ref?.folder.endsWith(`/${key}`)),
  );

  if (!folder) {
    return { ...tree, children: [] };
  }

  // The domain folder itself is represented by the global top navigation.
  // Only its children belong in the local sidebar.
  return {
    ...tree,
    name: folder.name,
    description: folder.description,
    children: folder.children,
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
  const domain = domains.find(
    (item) => pathname === item.prefix || pathname.startsWith(`${item.prefix}/`),
  );

  const localTree = domain ? getDomainTree(tree, domain.key) : tree;

  if (pathname === '/docs/services') {
    return (
      <div className="min-h-screen bg-fd-background text-fd-foreground">
        <GlobalHeader />
        <main className="mx-auto w-full max-w-[1600px] px-6 py-5 lg:px-10">
          {children}
        </main>
      </div>
    );
  }

  return (
    <DocsLayout
      {...baseOptions()}
      tree={localTree}
      tabs={false}
      slots={{ header: GlobalHeader }}
      sidebar={{
        collapsible: true,
        defaultOpenLevel: 2,
      }}
    >
      {children}
    </DocsLayout>
  );
}
