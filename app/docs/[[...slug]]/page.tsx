import { source } from '@/lib/source';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/notebook/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getMDXComponents } from '@/components/mdx';
import { DocsBreadcrumb } from '@/components/docs-breadcrumb';

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();

  // Top-level domain index routes render full-width without duplicated H1 or article TOC.
  const isDomainIndex = page.slugs.length === 1;

  if (isDomainIndex) {
    return (
      <div className="w-full">
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </div>
    );
  }

  return (
    <DocsPage
      toc={toc}
      full={page.data.full}
      breadcrumb={{ component: <DocsBreadcrumb /> }}
      tableOfContent={{ style: 'block' }}
      tableOfContentPopover={{ style: 'block' }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      {page.data.description ? <DocsDescription>{page.data.description}</DocsDescription> : null}
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
