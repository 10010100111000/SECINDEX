import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { PortIndex } from '@/components/port-index';
import { ToolIndex } from '@/components/tool-index';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    PortIndex,
    ToolIndex,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
