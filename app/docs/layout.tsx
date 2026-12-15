import type { ReactNode } from 'react';
import { source } from '@/lib/source';
import { DomainDocsLayout } from '@/components/domain-docs-layout';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DomainDocsLayout tree={source.getPageTree()}>
      {children}
    </DomainDocsLayout>
  );
}
