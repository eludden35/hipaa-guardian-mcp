import { readFileSync } from 'node:fs';
import { z } from 'zod';

/** Appended to every answer so an agent never relays guidance as legal advice. */
export const NOTICE =
  'This is general guidance for developers, not legal advice. Confirm anything you rely on with qualified counsel.';

const SourceSchema = z.object({
  label: z.string().min(1),
  url: z.url().optional(),
});

const TopicMetaSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'must be lowercase words joined by hyphens'),
  title: z.string().min(1),
  summary: z.string().min(1),
  /** ISO date of the last check against primary sources, or null if never checked. */
  lastReviewed: z.iso.date().nullable(),
  sources: z.array(SourceSchema).min(1),
});

const ManifestSchema = z.object({
  topics: z.array(TopicMetaSchema).min(1),
});

export type TopicMeta = z.infer<typeof TopicMetaSchema>;

export interface Topic extends TopicMeta {
  /** The topic's Markdown, without the footer. */
  body: string;
}

export interface Section {
  topicId: string;
  topicTitle: string;
  heading: string;
  /** The section's Markdown, including its heading line. */
  text: string;
}

export interface SearchHit extends Section {
  score: number;
}

/** Thrown when the content directory is missing, malformed or incomplete. */
export class ContentError extends Error {
  override name = 'ContentError';
}

/**
 * The content directory sits beside `src/` in a checkout and beside `dist/` in
 * the published package, so it is resolved from this module, never from the
 * working directory.
 */
export const DEFAULT_CONTENT_DIR = new URL('../content/', import.meta.url);

function readText(url: URL, what: string): string {
  try {
    return readFileSync(url, 'utf-8');
  } catch (cause) {
    throw new ContentError(`Could not read ${what} at ${url.pathname}`, { cause });
  }
}

/** Loads and validates every topic. Throws a ContentError describing the first problem. */
export function loadContent(dir: URL = DEFAULT_CONTENT_DIR): Topic[] {
  const manifestText = readText(new URL('topics.json', dir), 'the topic manifest');

  let manifestJson: unknown;
  try {
    manifestJson = JSON.parse(manifestText);
  } catch (cause) {
    throw new ContentError('topics.json is not valid JSON', { cause });
  }

  const parsed = ManifestSchema.safeParse(manifestJson);
  if (!parsed.success) {
    throw new ContentError(`topics.json is invalid:\n${z.prettifyError(parsed.error)}`);
  }

  const seen = new Set<string>();
  return parsed.data.topics.map((meta) => {
    if (seen.has(meta.id)) {
      throw new ContentError(`topics.json lists "${meta.id}" more than once`);
    }
    seen.add(meta.id);

    const body = readText(new URL(`${meta.id}.md`, dir), `topic "${meta.id}"`).trim();
    if (body === '') {
      throw new ContentError(`Topic file ${meta.id}.md is empty`);
    }
    return { ...meta, body };
  });
}

function reviewLine(topic: TopicMeta): string {
  return topic.lastReviewed === null
    ? 'Review status: not yet checked against primary sources. It may contain errors or outdated figures.'
    : `Last checked against the sources above: ${topic.lastReviewed}.`;
}

function footer(topic: TopicMeta): string {
  const sources = topic.sources
    .map((source) => (source.url ? `- ${source.label}: ${source.url}` : `- ${source.label}`))
    .join('\n');
  return ['---', `Sources:\n${sources}`, reviewLine(topic), NOTICE].join('\n\n');
}

/** A topic as returned to clients: its Markdown followed by sources, review status and the notice. */
export function renderTopic(topic: Topic): string {
  return `${topic.body}\n\n${footer(topic)}`;
}

export function reviewStatus(topic: TopicMeta): string {
  return topic.lastReviewed === null ? 'not yet checked against sources' : `checked against sources ${topic.lastReviewed}`;
}

const HEADING = /^#{1,6}\s+(.*)$/;

/** Splits a topic at its Markdown headings. Headings with nothing under them are dropped. */
export function splitSections(topic: Topic): Section[] {
  const sections: Section[] = [];
  let heading = topic.title;
  let lines: string[] = [];

  const flush = () => {
    const bodyLines = lines.filter((line) => !HEADING.test(line));
    if (bodyLines.some((line) => line.trim() !== '')) {
      sections.push({
        topicId: topic.id,
        topicTitle: topic.title,
        heading,
        text: lines.join('\n').trim(),
      });
    }
  };

  for (const line of topic.body.split('\n')) {
    const match = HEADING.exec(line);
    if (match) {
      flush();
      heading = (match[1] ?? '').trim();
      lines = [line];
    } else {
      lines.push(line);
    }
  }
  flush();
  return sections;
}

const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'can', 'do', 'does', 'for', 'from', 'how',
  'i', 'if', 'in', 'is', 'it', 'my', 'of', 'on', 'or', 'our', 'should', 'the', 'to', 'we',
  'what', 'when', 'which', 'with',
]);

function tokenize(query: string): string[] {
  const words = query.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 1);
  const meaningful = words.filter((word) => !STOPWORDS.has(word));
  return [...new Set(meaningful.length > 0 ? meaningful : words)];
}

function countOccurrences(haystack: string, needle: string): number {
  let count = 0;
  for (let at = haystack.indexOf(needle); at !== -1; at = haystack.indexOf(needle, at + needle.length)) {
    count += 1;
  }
  return count;
}

/**
 * Keyword search over topic sections. Sections matching more of the query's
 * distinct words rank first; heading and title matches outweigh body matches.
 */
export function searchSections(topics: Topic[], query: string, limit: number): SearchHit[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  const hits: (SearchHit & { matched: number })[] = [];
  for (const topic of topics) {
    const title = `${topic.title} ${topic.id}`.toLowerCase();
    for (const section of splitSections(topic)) {
      const heading = section.heading.toLowerCase();
      const text = section.text.toLowerCase();
      let matched = 0;
      let score = 0;
      for (const token of tokens) {
        const inText = countOccurrences(text, token);
        const inTitle = title.includes(token);
        if (inText === 0 && !inTitle) continue;
        matched += 1;
        score += Math.min(inText, 5) + (heading.includes(token) ? 3 : 0) + (inTitle ? 2 : 0);
      }
      if (matched > 0) hits.push({ ...section, score, matched });
    }
  }

  return hits
    .sort((a, b) => b.matched - a.matched || b.score - a.score)
    .slice(0, limit)
    .map(({ matched: _matched, ...hit }) => hit);
}
