import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Each work story is its own Markdown file in src/content/work/.
const work = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    proof: z.string(),
    link: z.string().url(),
    order: z.number(),
  }),
});

export const collections = { work };
