import { defineCollection, z } from 'astro:content';

const pages = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string().optional(),
        description: z.string().optional(),
        publishDate: z.date().optional(),
        updatedDate: z.date().optional(),
    }),
});

export const collections = {
    pages,
};
