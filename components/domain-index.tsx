import { source } from '@/lib/source';
import type * as PageTree from 'fumadocs-core/page-tree';
import { DomainIndexClient, type DomainIndexGroup } from '@/components/domain-index-client';

function collectFolderGroups(folder: PageTree.Folder): DomainIndexGroup[] {
  const groups: DomainIndexGroup[] = [];
  const rootItems: DomainIndexGroup['items'] = [];

  for (const child of folder.children) {
    if (child.type === 'page') {
      // Skip the domain's own index page itself
      const segments = child.url.replace(/^\/docs\//, '').split('/').filter(Boolean);
      if (segments.length <= 1) continue;
      rootItems.push({
        title: String(child.name),
        href: child.url,
        description: child.description ? String(child.description) : undefined,
      });
    } else if (child.type === 'folder') {
      const items: DomainIndexGroup['items'] = [];
      for (const grand of child.children) {
        if (grand.type === 'page') {
          items.push({
            title: String(grand.name),
            href: grand.url,
            description: grand.description ? String(grand.description) : undefined,
          });
        }
      }
      if (items.length > 0) {
        groups.push({
          title: String(child.name),
          items,
        });
      }
    }
  }

  if (rootItems.length > 0) {
    groups.push({
      title: '其他专题',
      items: rootItems,
    });
  }

  return groups;
}

function matchesDomainFolder(node: PageTree.Node, domain: string): node is PageTree.Folder {
  if (node.type !== 'folder') return false;
  const prefix = `/docs/${domain}`;
  if (node.index?.url === prefix) return true;
  const folderPath = node.$ref?.folder;
  if (folderPath === domain || folderPath?.endsWith(`/${domain}`)) return true;
  return node.children.some(
    (child) =>
      (child.type === 'page' && (child.url === prefix || child.url.startsWith(`${prefix}/`))) ||
      (child.type === 'folder' &&
        (child.index?.url.startsWith(`${prefix}/`) ||
          child.children.some((g) => g.type === 'page' && g.url.startsWith(`${prefix}/`)))),
  );
}

export function DomainIndex({
  domain,
  columns = 3,
}: {
  domain: string;
  columns?: 2 | 3;
}) {
  const tree = source.getPageTree();
  const folder = tree.children.find((node) => matchesDomainFolder(node, domain));

  const groups = folder ? collectFolderGroups(folder) : [];
  const pagesByUrl = new Map(source.getPages().map((page) => [page.url, page]));

  const enriched: DomainIndexGroup[] = groups.map((group) => ({
    ...group,
    items: group.items.map((item) => {
      const page = pagesByUrl.get(item.href);
      return {
        ...item,
        aliases: page?.data.aliases ?? [],
        description: page?.data.description ?? item.description,
      };
    }),
  }));

  return <DomainIndexClient groups={enriched} columns={columns} />;
}
