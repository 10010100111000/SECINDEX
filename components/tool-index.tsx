import { source } from '@/lib/source';
import type * as PageTree from 'fumadocs-core/page-tree';
import {
  ToolIndexClient,
  type ToolCategoryGroup,
  type ToolEntry,
} from '@/components/tool-index-client';

function matchesToolsFolder(node: PageTree.Node): node is PageTree.Folder {
  if (node.type !== 'folder') return false;
  if (node.index?.url === '/docs/tools') return true;
  const folderPath = node.$ref?.folder;
  if (folderPath === 'tools' || folderPath?.endsWith('/tools')) return true;
  return node.children.some(
    (child) =>
      (child.type === 'page' && child.url.startsWith('/docs/tools/')) ||
      (child.type === 'folder' &&
        child.children.some((g) => g.type === 'page' && g.url.startsWith('/docs/tools/'))),
  );
}

export function ToolIndex() {
  const tree = source.getPageTree();
  const folder = tree.children.find(matchesToolsFolder);
  const pagesByUrl = new Map(source.getPages().map((page) => [page.url, page]));

  const categories: ToolCategoryGroup[] = [];
  const allTools: ToolEntry[] = [];

  if (folder) {
    for (const child of folder.children) {
      if (child.type === 'folder') {
        const categoryName = String(child.name);
        const catTools: ToolEntry[] = [];
        for (const grand of child.children) {
          if (grand.type === 'page') {
            const page = pagesByUrl.get(grand.url);
            const entry: ToolEntry = {
              title: page?.data.title ?? String(grand.name),
              aliases: page?.data.aliases ?? [],
              category: categoryName,
              description: page?.data.description,
              href: grand.url,
            };
            catTools.push(entry);
            allTools.push(entry);
          }
        }
        if (catTools.length > 0) {
          categories.push({ title: categoryName, tools: catTools });
        }
      } else if (child.type === 'page' && child.url !== '/docs/tools') {
        const page = pagesByUrl.get(child.url);
        const entry: ToolEntry = {
          title: page?.data.title ?? String(child.name),
          aliases: page?.data.aliases ?? [],
          category: '通用',
          description: page?.data.description,
          href: child.url,
        };
        allTools.push(entry);
      }
    }
  }

  allTools.sort((a, b) => a.title.localeCompare(b.title));

  return <ToolIndexClient tools={allTools} categories={categories} />;
}
