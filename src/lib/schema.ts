import { z } from 'zod'
const text = z.string().trim().min(1)
const pair = z.tuple([text, z.string().optional()])
export const link = z.url().refine((value) => {
  const u = new URL(value)
  return u.protocol === 'https:' && !u.username && !u.password
}, 'Use a public HTTPS URL without credentials')
const media = z.object({ src: text, alt: pair, caption: pair.optional() })
const base = z.object({
  uid: z
    .string()
    .regex(/^[\w-]+$/)
    .optional(),
  title: pair,
  description: pair,
  published: z.boolean().default(false),
  order: z.number().default(100),
  cover: media.optional(),
  seo: z.object({ title: pair.optional(), description: pair.optional() }).optional(),
})
export const article = base.extend({
  date: z.coerce.date(),
  categories: z.array(text).default([]),
  tags: z.array(text).default([]),
})
export const project = (keys: string[]) =>
  base.extend({
    categories: z.array(z.enum(keys as [string, ...string[]])).min(1),
    technologies: z.array(text).default([]),
    featured: z.boolean().default(false),
    projectType: z.enum(['concept', 'demo', 'personal', 'verified']).optional(),
    status: z.enum(['development', 'completed', 'maintenance', 'planned']),
    completed: z.coerce.date().optional(),
    gallery: z.array(media).default([]),
    role: pair.optional(),
    problem: pair.optional(),
    solution: pair.optional(),
    architecture: pair.optional(),
    challenges: pair.optional(),
    results: pair.optional(),
    metrics: pair.optional(),
    client: pair.optional(),
    openSource: z.boolean().default(false),
    github: link.refine((v) => new URL(v).hostname === 'github.com').optional(),
    demo: link.optional(),
    docs: link.optional(),
    video: link.optional(),
    preview: text.optional(),
    website: link.optional(),
    apiDocs: link.optional(),
    desktop: media.optional(),
    mobile: media.optional(),
    localVideo: z
      .string()
      .regex(/^\/media\/[\w-]+\.mp4$/)
      .optional(),
  })
