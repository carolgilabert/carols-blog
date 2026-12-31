import { defineCollection, reference, z } from "astro:content";

const posts = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string(),
    date: z.coerce.date(),
    readingTime: z.string(),
    tags: z.array(z.string()),
    lang: z.enum(["en", "es"]),
    color: z.enum(["blue", "yellow", "green", "purple"]),
    // The same post in the other language, if there is one.
    translation: reference("posts").optional(),
  }),
});

const talks = defineCollection({
  type: "data",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    event: z.string(),
    description: z.string(),
    links: z
      .object({
        slides: z.string(),
        video: z.string(),
        post: z.string(),
      })
      .partial(),
  }),
});

export const collections = { posts, talks };
