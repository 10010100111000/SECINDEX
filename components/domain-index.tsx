import { source } from '@/lib/source';
import type * as PageTree from 'fumadocs-core/page-tree';
import {
  DomainIndexClient,
  type DomainIndexGroup,
  type DomainSectionLink,
} from '@/components/domain-index-client';

const IGNORED_HEADINGS = new Set([
  '关联专题',
  '相关专题',
  '相关检查',
  '相关服务',
  '相关工具',
  '进一步阅读',
  '工具参考',
  '边界',
  '注意事项',
  '注意',
]);

function extractPlainText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractPlainText).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    const props = (node as { props?: { children?: React.ReactNode } }).props;
    return extractPlainText(props?.children);
  }
  return '';
}

function collectFolderGroups(folder: PageTree.Folder): DomainIndexGroup[] {
  const groups: DomainIndexGroup[] = [];
  const rootItems: DomainIndexGroup['items'] = [];

  for (const child of folder.children) {
    if (child.type === 'page') {
      const segments = child.url.replace(/^\/docs\//, '').split('/').filter(Boolean);
      if (segments.length <= 1) continue;
      rootItems.push({
        title: String(child.name),
        href: child.url,
        description: child.description ? String(child.description) : undefined,
        sections: [],
      });
    } else if (child.type === 'folder') {
      const items: DomainIndexGroup['items'] = [];
      for (const grand of child.children) {
        if (grand.type === 'page') {
          items.push({
            title: String(grand.name),
            href: grand.url,
            description: grand.description ? String(grand.description) : undefined,
            sections: [],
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
      title: '通用与基础',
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

export async function DomainIndex({
  domain,
  columns = 3,
  layout,
}: {
  domain: string;
  columns?: 2 | 3;
  layout?: 'split' | 'matrix';
}) {
  const tree = source.getPageTree();
  const folder = tree.children.find((node) => matchesDomainFolder(node, domain));

  const groups = folder ? collectFolderGroups(folder) : [];
  const pagesByUrl = new Map(source.getPages().map((page) => [page.url, page]));

  const enriched: DomainIndexGroup[] = await Promise.all(
    groups.map(async (group) => ({
      ...group,
      items: await Promise.all(
        group.items.map(async (item) => {
          const page = pagesByUrl.get(item.href);
          let sections: DomainSectionLink[] = [];
          if (page) {
            try {
              const loaded = await page.data.load();
              sections = (loaded.toc ?? [])
                .filter((heading) => heading.depth === 2)
                .map((heading) => ({
                  title: extractPlainText(heading.title).trim(),
                  url: heading.url,
                }))
                .filter((s) => s.title.length > 0 && !IGNORED_HEADINGS.has(s.title));
            } catch {
              sections = [];
            }
          }

          return {
            ...item,
            aliases: page?.data.aliases ?? [],
            description: page?.data.description ?? item.description,
            sections,
          };
        }),
      ),
    })),
  );

  const resolvedLayout =
    layout ?? (domain === 'host' || (columns === 2 && enriched.length === 2) ? 'split' : 'matrix');

  return <DomainIndexClient groups={enriched} layout={resolvedLayout} />;
}
