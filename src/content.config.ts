import { defineCollection } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

const notes = defineCollection({
    loader: glob({
        base: "./src/content/notes",
        pattern: "**/*.md",
    }),
    schema: z.object({
        title: z.string(),
        date: z.coerce.date(),
        descripcion: z.string(),
        readtime: z.number(),
    }),
});

export const collections = { notes };