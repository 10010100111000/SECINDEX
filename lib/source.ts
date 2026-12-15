import { loader } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';
import { pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema.extend({
      aliases: z.array(z.string()).default([]),
      ports: z.array(z.object({
        number: z.number().int().min(1).max(65535),
        transport: z.enum(['tcp', 'udp']),
        status: z.enum([
          'registered',
          'default',
          'common-alternate',
          'product-specific',
          'dynamic',
          'unverified',
        ]).default('unverified'),
        label: z.string().optional(),
      })).default([]),
      family: z.string().optional(),
      priority: z.enum(['core', 'extended', 'specialized']).optional(),
    }),
  },
});

export const source = loader(docs.toFumadocsSource(), {
  baseUrl: '/docs',
});
