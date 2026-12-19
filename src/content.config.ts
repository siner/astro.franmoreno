import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { glob } from 'astro/loaders'

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string(),
      author: z.string().default('Fran Moreno'),
      pubDate: z
        .string()
        .or(z.date())
        .transform((val) => new Date(val)),
      modDate: z
        .string()
        .or(z.date())
        .optional()
        .transform((val) => (val ? new Date(val) : undefined)),
      heroImage: z.string(),
      altImage: z.string().optional(),
      tags: z.array(z.string()).default(['otros']),
      featured: z.boolean().optional(),
      draft: z.boolean().optional()
    })
})

// Ningún texto publicado puede contener huecos entre corchetes ([ROL], [URL]…).
const BRACKET_PLACEHOLDER = /\[[^\]]+\]/

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out))
  else if (value && typeof value === 'object')
    Object.values(value).forEach((v) => collectStrings(v, out))
  return out
}

const projectsCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        tagline: z.string(),
        kind: z.string(),
        status: z.enum(['produccion', 'en-desarrollo', 'uso-propio']),
        stack: z.array(z.string()).default([]),
        url: z.url().optional(),
        urlLabel: z.string().optional(),
        featured: z.boolean().default(false),
        order: z.number(),
        caseStudy: z.boolean().default(false),
        client: z.boolean().default(false),
        ficha: z
          .object({
            tipo: z.string().optional(),
            enUsoEn: z.string().optional(),
            arquitectura: z.string().optional(),
            stack: z.string().optional(),
            papel: z.string().optional()
          })
          .optional(),
        highlights: z
          .array(z.object({ title: z.string(), text: z.string() }))
          .max(3)
          .optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        draft: z.boolean().optional()
      })
      .superRefine((data, ctx) => {
        const hit = collectStrings(data).find((t) => BRACKET_PLACEHOLDER.test(t))
        if (hit) {
          ctx.addIssue({
            code: 'custom',
            message: `Hueco entre corchetes en el texto: "${hit}"`
          })
        }
      })
})

export const collections = {
  blog: blogCollection,
  projects: projectsCollection
}
