import { defineCollection, z } from 'astro:content';

/** Local picture for list cards. Omitted entries use the shared placeholder. */
const postSchema = ({ image }: { image: () => z.ZodTypeAny }) =>
  z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    image: image().optional(),
  });

const news = defineCollection({
  type: 'content',
  schema: postSchema,
});

const blog = defineCollection({
  type: 'content',
  schema: postSchema,
});

export const collections = { news, blog };
