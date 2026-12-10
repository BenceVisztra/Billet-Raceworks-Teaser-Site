import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.enum(["board", "component"]).default("board"),
      eyebrow: z.string(),
      status: z.string(),
      tagline: z.string(),
      summary: z.string(),
      heroImage: image(),
      heroAlt: z.string(),
      heroCaption: z.string().optional(),
      highlights: z
        .array(
          z.object({
            value: z.string(),
            label: z.string(),
            note: z.string().optional(),
          }),
        )
        .min(1),
      notice: z
        .object({
          eyebrow: z.string().default("Development status"),
          title: z.string(),
          body: z.string(),
          items: z.array(z.string()).default([]),
        })
        .optional(),
      comparison: z
        .object({
          id: z.string().default("options"),
          eyebrow: z.string(),
          title: z.string(),
          body: z.string(),
          note: z.string().optional(),
          items: z
            .array(
              z.object({
                tag: z.string().optional(),
                name: z.string(),
                subtitle: z.string().optional(),
                image: image(),
                alt: z.string(),
                body: z.string(),
                features: z.array(z.string()).default([]),
              }),
            )
            .min(1),
        })
        .optional(),
      sections: z
        .array(
          z.object({
            id: z.string(),
            eyebrow: z.string(),
            title: z.string(),
            body: z.string(),
            features: z.array(z.string()).default([]),
            imageLayout: z.enum(["stack", "grid"]).default("stack"),
            images: z
              .array(
                z.object({
                  src: image(),
                  alt: z.string(),
                  caption: z.string().optional(),
                  wide: z.boolean().default(false),
                }),
              )
              .default([]),
          }),
        )
        .min(1),
      electronics: z
        .object({
          eyebrow: z.string(),
          title: z.string(),
          body: z.string(),
          note: z.string().optional(),
          setups: z
            .array(
              z.object({
                name: z.string(),
                subtitle: z.string().optional(),
                items: z.array(z.string()),
              }),
            )
            .min(1),
        })
        .optional(),
      timeline: z
        .object({
          id: z.string().default("timeline"),
          eyebrow: z.string(),
          title: z.string(),
          body: z.string(),
          note: z.string().optional(),
          items: z
            .array(
              z.object({
                date: z.string(),
                title: z.string(),
                body: z.string(),
              }),
            )
            .min(1),
          ctaText: z.string().optional(),
          ctaLabel: z.string().optional(),
        })
        .optional(),
      gallery: z
        .object({
          eyebrow: z.string().default("Gallery"),
          title: z.string(),
          body: z.string().optional(),
          items: z
            .array(
              z.object({
                src: image(),
                alt: z.string(),
                caption: z.string().optional(),
              }),
            )
            .min(1),
        })
        .optional(),
      developer: z
        .object({
          name: z.string(),
          bio: z.string(),
          image: image().optional(),
          imageAlt: z.string().optional(),
          imageCaption: z.string().optional(),
        })
        .optional(),
    }),
});

export const collections = { products };
