import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { categories } from './data/categories'

import { z } from 'zod'
import { article, project } from './lib/schema'
export const collections = {
  translations: defineCollection({
    loader: glob({ pattern: '**/*.md', base: 'src/content/fa' }),
    schema: z.object({}),
  }),
  blog: defineCollection({
    loader: glob({ pattern: '*.md', base: 'src/content/blog' }),
    schema: article,
  }),
  projects: defineCollection({
    loader: glob({ pattern: '*.md', base: 'src/content/projects' }),
    schema: project(categories.map(c => c[0])),
  }),
}
