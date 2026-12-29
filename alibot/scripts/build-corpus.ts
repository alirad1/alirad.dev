// turns the site into what alibot is allowed to know. run it with `npm run alibot:corpus`.
// it reads src/data/site.ts, src/data/alibot.ts and the readme of every project, and writes
// alibot/src/corpus.json, which is committed and bundled into the worker.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

import {
  projects, research, experience, involvement, photos, about, intro, chunkId, EMAIL, GITHUB, LINKEDIN,
  ALIBOT_README,
  type Entry, type Link,
} from '../../src/data/site.ts';
import { alibotSections } from '../../src/data/alibot.ts';
import type { Chunk, ChunkKind, Corpus } from '../src/corpus.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, '../src/corpus.json');

const SITE = 'https://alirad.dev';
const MAX_CHARS = 1500;
const MIN_CHARS = 80;

const ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&nbsp;': ' ',
  '&mdash;': ',',
  '&ndash;': '-',
};

// no tags, no entities, no line breaks
function plain(html: string): string {
  let out = html.replace(/<[^>]+>/g, '');
  for (const [entity, char] of Object.entries(ENTITIES)) {
    out = out.split(entity).join(char);
  }
  return out.replace(/\s+/g, ' ').trim();
}

function clamp(text: string, max = MAX_CHARS): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = cut.lastIndexOf('. ');
  return (stop > max * 0.6 ? cut.slice(0, stop + 1) : cut).trim();
}

function add(list: Chunk[], chunk: Chunk): void {
  if (chunk.text.length < MIN_CHARS) {
    console.warn(`  skipped ${chunk.id} (only ${chunk.text.length} chars)`);
    return;
  }
  list.push({ ...chunk, text: clamp(chunk.text) });
}

const urls = (links: Link[] = []) =>
  links.length ? ` Links: ${links.map((l) => `${l.label} (${l.href})`).join(', ')}.` : '';

// "what does ali use python for" needs one place that says so
const languages = ['Python', 'TypeScript', 'JavaScript', 'Java']
  .map((lang) => {
    const used = projects.filter((p) => p.stack.split(', ').includes(lang)).map((p) => p.title);
    return `Ali uses ${lang} for ${used.join(', ')}.`;
  })
  .join(' ');

function siteChunks(): Chunk[] {
  const out: Chunk[] = [];

  add(out, {
    id: 'about',
    kind: 'about',
    title: 'About Ali Rad',
    url: `${SITE}/`,
    onPage: true,
    text: plain(
      `${about} In Ali's words: ${intro.study} ${intro.body} ${intro.looking} ${languages}`,
    ),
  });

  for (const p of projects) {
    add(out, {
      id: chunkId('proj', p.slug),
      kind: 'project',
      title: p.title,
      url: `${SITE}/#projects`,
      onPage: true,
      text: plain(`${p.title} is a project by Ali Rad. In Ali's words: ${p.desc} Built with ${p.stack}.${urls(p.links)}`),
    });
  }

  const groups: [string, string, Entry[]][] = [
    ['research', 'research', research],
    ['experience', 'education, work and training', experience],
    ['involvement', 'clubs, organizations and leadership', involvement],
  ];
  for (const [section, topic, entries] of groups) {
    for (const e of entries) {
      add(out, {
        id: chunkId('exp', e.slug),
        kind: 'experience',
        title: `${e.org}: ${e.role}`,
        url: `${SITE}/#${section}`,
        onPage: true,
        // the reranker scores a chunk much lower if it never says ali's name
        text: plain(
          `Ali Rad, ${e.role} at ${e.org}. When: ${e.when}. This is part of Ali's ${topic}.` +
            `${e.desc ? ` In Ali's words: ${e.desc}` : ''}${urls(e.links)}`,
        ),
      });
    }
  }

  for (const p of photos) {
    add(out, {
      id: chunkId('moment', p.id),
      kind: 'moment',
      title: `Photo: ${p.label}`,
      url: `${SITE}/#photos`,
      onPage: true,
      text: plain(`A photo on Ali Rad's site. It shows this: ${p.alt}. Ali's caption: "${p.cap}"`),
    });
  }

  add(out, {
    id: 'contact',
    kind: 'contact',
    title: 'Contact Ali',
    url: `${SITE}/#contact`,
    onPage: true,
    text:
      `The best way to reach Ali is email: ${EMAIL}. Ali is looking for a summer 2027 internship. ` +
      `Ali's GitHub profile is ${GITHUB} and Ali's LinkedIn profile is ${LINKEDIN}.`,
  });

  for (const s of alibotSections) {
    add(out, {
      id: `alibot-${s.id}`,
      kind: 'alibot',
      title: `AliBot: ${s.title}`,
      url: ALIBOT_README,
      onPage: false,
      text: plain(s.body),
    });
  }

  return out;
}

const README_NAMES = ['README.md', 'readme.md', 'README.MD'];
const THIS_REPO = 'alirad1/alirad.dev';

async function fetchReadme(repo: string): Promise<string | null> {
  // github only has whatever was pushed last, so read this repo's own from disk
  if (repo === THIS_REPO) return readFileSync(resolve(HERE, '../README.md'), 'utf8');
  for (const name of README_NAMES) {
    const url = `https://raw.githubusercontent.com/${repo}/HEAD/${name}`;
    try {
      const res = await fetch(url);
      if (res.ok) return await res.text();
    } catch (err) {
      console.warn(`  ${repo}: ${String(err)}`);
    }
  }
  return null;
}

// markdown to plain text. drops badges, images, link markup and long code blocks
function cleanMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, (block) => (block.split('\n').length > 10 ? '' : block.replace(/```/g, '')))
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/^[ \t]*[-*=]{3,}[ \t]*$/gm, '')
    .replace(/[*_`>|]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// one chunk per heading, split again on blank lines if it's still too long
function splitReadme(md: string): { heading: string; body: string }[] {
  const out: { heading: string; body: string }[] = [];
  const sections = md.split(/^#{1,6}\s+/m);

  for (const [i, section] of sections.entries()) {
    const lines = section.split('\n');
    const heading = i === 0 ? 'Overview' : (lines.shift() ?? '').trim();
    const body = lines.join('\n').trim();
    if (!body) continue;

    if (body.length <= MAX_CHARS) {
      out.push({ heading, body });
      continue;
    }

    let buffer = '';
    for (const para of body.split(/\n\s*\n/)) {
      if (buffer && buffer.length + para.length > MAX_CHARS) {
        out.push({ heading, body: buffer.trim() });
        buffer = '';
      }
      buffer += para + '\n\n';
    }
    if (buffer.trim()) out.push({ heading, body: buffer.trim() });
  }

  return out;
}

async function readmeChunks(): Promise<Chunk[]> {
  const out: Chunk[] = [];
  const fetched = new Set<string>();

  for (const p of projects) {
    if (!p.repo || fetched.has(p.repo)) continue;
    fetched.add(p.repo);

    const raw = await fetchReadme(p.repo);
    if (!raw) {
      console.warn(`  no README found for ${p.repo}`);
      continue;
    }

    const sections = splitReadme(cleanMarkdown(raw));
    let n = 0;
    for (const { heading, body } of sections) {
      const text = plain(`${p.title} README, ${heading}. ${body}`);
      if (text.length < MIN_CHARS) continue;
      n += 1;
      out.push({
        id: `readme-${p.slug}-${n}`,
        kind: 'readme' satisfies ChunkKind,
        title: `${p.title} README: ${heading}`,
        text: clamp(text),
        url: `https://github.com/${p.repo}#readme`,
        onPage: false,
      });
    }
    console.log(`  ${p.repo}: ${n} chunk(s)`);
  }

  return out;
}

const site = siteChunks();
console.log(`site: ${site.length} chunk(s)`);
console.log('readmes:');
const readmes = await readmeChunks();

const chunks = [...site, ...readmes];

const seen = new Set<string>();
for (const c of chunks) {
  if (seen.has(c.id)) throw new Error(`duplicate chunk id: ${c.id}`);
  seen.add(c.id);
}

const corpus: Corpus = { builtAt: new Date().toISOString(), chunks };
writeFileSync(OUT, JSON.stringify(corpus, null, 2) + '\n', 'utf8');

const byKind = new Map<string, number>();
for (const c of chunks) byKind.set(c.kind, (byKind.get(c.kind) ?? 0) + 1);

console.log(`\nwrote ${chunks.length} chunks to src/corpus.json`);
for (const [kind, count] of [...byKind].sort()) console.log(`  ${kind.padEnd(11)} ${count}`);
const words = chunks.reduce((sum, c) => sum + c.text.split(' ').length, 0);
console.log(`  ~${Math.round(words / 0.75 / 1000)}k tokens total`);
