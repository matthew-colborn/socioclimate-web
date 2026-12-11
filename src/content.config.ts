import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Every word on the site lives in src/content/. Components read these files,
 * so changing copy never means opening a .astro file.
 *
 * Headings may carry one *lit* word, written in Markdown emphasis. It renders as
 * the glowing cyan glyph (brand/socioclimate-rebrand/docs/02-aesthetic.md). One
 * per heading.
 *
 * [VERIFY] and [MATTHEW] are allowed anywhere a string is. They render as
 * visible placeholders and are listed in the rebrand PR, never hidden.
 */

const item = z.object({
  n: z.string().optional(),
  /** Short label, e.g. a chip on a liquid glass card. */
  chip: z.string().optional(),
  title: z.string(),
  body: z.string().optional(),
  href: z.string().optional(),
});

const section = z.object({
  /** Stable key the page component looks the section up by. */
  key: z.string(),
  label: z.string().optional(),
  title: z.string().optional(),
  lead: z.string().optional(),
  items: z.array(item).default([]),
  /** A closing line, link text, or disclosure for the section. */
  note: z.string().optional(),
  link: z.string().optional(),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.mdx' }),
  schema: z.object({
    /** The <title> and og:title, exactly as it should read. */
    title: z.string(),
    description: z.string(),
    /** "00 · SocioClimate". The number is rendered in cyan. */
    eyebrow: z.string(),
    heading: z.string(),
    lead: z.string(),
    /** Small print under the lead (the research disclosure, the honesty line). */
    aside: z.string().optional(),
    primary: z.object({ label: z.string(), href: z.string() }).optional(),
    secondary: z.object({ label: z.string(), href: z.string() }).optional(),
    sections: z.array(section).default([]),
    /** Home only: the argument rotator, kept from the live site. */
    beats: z
      .array(
        z.object({
          n: z.string(),
          headline: z.string(),
          line: z.string(),
          readouts: z.array(z.object({ label: z.string(), value: z.string() })).max(3).default([]),
        })
      )
      .optional(),
  }),
});

const research = defineCollection({
  loader: glob({ base: './src/content/research', pattern: '**/*.mdx' }),
  schema: z.object({
    code: z.string().regex(/^RS-\d{2}$/),
    title: z.string(),
    kind: z.enum(['working-paper', 'operating-paper', 'note', 'log']),
    status: z.enum(['draft', 'working', 'published', 'opening']),
    date: z.string().optional(),
    version: z.string().optional(),
    abstract: z.string().optional(),
    /** false: the row shows in the register as a draft and no page exists. */
    publish: z.boolean().default(false),
    notes: z.array(z.string()).default([]),
  }),
});

export const collections = { pages, research };
