import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { GROUPS } from "./lib/groups";

/** One Markdown file is one guide. `order` sets its place, and `words` adds terms the search should find it by. */
const docs = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/docs" }),
  schema: z.object({ title: z.string(), summary: z.string(), group: z.enum(GROUPS), order: z.number(), look: z.string(), words: z.string().default("") }),
});
export const collections = { docs };
