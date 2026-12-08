import { glob, file } from "astro/loaders"
import { defineCollection } from "astro:content"
import { z } from "astro/zod"

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.json" }),
  schema: ({ image }) =>
    z.object({
      img: z.preprocess(val => (val ? `@/img/projects/${val}` : ""), image()),
      name: z.string(),
      url: z.string().optional(),
      github: z.string().optional(),
      text: z.string(),
      domains: z.array(z.enum(["Web", "Mobile", "Desktop", "Game Dev", "Systems", "AI/ML"])),
      tags: z.array(z.string()),
      // shows on the home page
      featured: z.boolean().default(false),
      year: z.number().int().optional(),
      status: z.enum(["Active", "Completed", "Archived", "WIP"]).default("WIP"),
      // decides actual visibility
      visible: z.boolean().default(true),
    }),
})

const testimonials = defineCollection({
  loader: glob({ base: "./src/content/testimonials", pattern: "*.json" }),
  schema: ({ image }) =>
    z.object({
      img: z.preprocess(val => (val ? `@/img/testimonials/${val}` : ""), image()),
      name: z.string(),
      at: z.string(),
      position: z.string(),
      title: z.string(),
      text: z.string(),
      isPublished: z.boolean().default(false),
    }),
})

const experiences = defineCollection({
  loader: file("src/content/experiences.json"),
  schema: ({ image }) =>
    z.object({
      id: z.number().int().positive(),
      start: z.coerce.date(),
      end: z.coerce.date().or(z.literal("PRESENT")),
      role: z.string(),
      type: z.enum(["work", "education"]),
      level: z.number().int().positive(),
      at: z.string(),
      current: z.boolean().optional(),
      logo: z.preprocess(val => (val ? `@/img/work/${val}` : ""), image().optional()),
      link: z.string().optional(),
      location: z.string(),
      description: z.string(),
      points: z.array(z.string()),
    }),
})

const blogs = defineCollection({
  loader: glob({ base: "./src/content/blogs", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      isPublished: z.boolean().default(false),
      pubDate: z.date().optional(),
      description: z.string().max(160),
      author: z.string(),
      image: z.preprocess(val => (val ? `@/img/blogs/${val}` : ""), image().optional()),
      tags: z.array(z.string()),
      theme: z.enum(["green", "blue", "normal"]).optional().default("normal"),
      // visible blogs are listed, hidden blogs are not listed, but are accessible via direct URL
      // unpublished ones are not accessible anyhow
      isVisible: z.boolean().optional().default(true),
    }),
})

const milestones = defineCollection({
  loader: glob({ base: "./src/content/milestones", pattern: "*.json" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      thumbnail: z.preprocess(val => (val ? `@/img/milestones/${val}` : ""), image()),
      document: z.preprocess(
        val => (val ? `/milestones/${val}` : ""),
        z.string().optional().default(""),
      ),
      urls: z
        .array(
          z.object({
            name: z.string(),
            url: z.url(),
          }),
        )
        .max(5)
        .default([]),
      isPublished: z.boolean().default(false),
      description: z.string().max(150),
      theme: z.enum(["green", "blue", "normal"]).optional().default("normal"),
    }),
})

export const collections = { projects, testimonials, experiences, blogs, milestones }
