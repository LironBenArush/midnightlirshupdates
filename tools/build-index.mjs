// Builds index.json from games.json + posts/*.md (front matter).
// Run before every push:  node tools/build-index.mjs
// The website reads index.json (and the .md files) straight from GitHub.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { games, types } = JSON.parse(readFileSync(join(root, 'games.json'), 'utf8'));
const gameIds = new Set(games.map((g) => g.id));
const typeIds = new Set(types.map((t) => t.id));

const errors = [];
const posts = [];

for (const file of readdirSync(join(root, 'posts')).filter((f) => f.endsWith('.md')).sort()) {
  const slug = file.slice(0, -3);
  const text = readFileSync(join(root, 'posts', file), 'utf8').replace(/^﻿/, '');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) { errors.push(`${file}: missing front matter (--- ... ---)`); continue; }

  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const i = line.indexOf(':');
    if (i < 0) { errors.push(`${file}: bad front matter line "${line}"`); continue; }
    let v = line.slice(i + 1).trim();
    if (/^(["']).*\1$/.test(v)) v = v.slice(1, -1);
    meta[line.slice(0, i).trim()] = v;
  }

  if (!/^[a-z0-9-]+$/.test(slug)) errors.push(`${file}: file name may only use a-z, 0-9 and "-"`);
  for (const k of ['title', 'date', 'game', 'type', 'summary']) if (!meta[k]) errors.push(`${file}: missing "${k}"`);
  if (meta.date && !/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) errors.push(`${file}: date must be YYYY-MM-DD`);
  if (meta.game && !gameIds.has(meta.game)) errors.push(`${file}: unknown game "${meta.game}" (add it to games.json)`);
  if (meta.type && !typeIds.has(meta.type)) errors.push(`${file}: unknown type "${meta.type}" (add it to games.json)`);
  if (/[–—]/.test(text)) errors.push(`${file}: long dash found - use a short hyphen "-"`);
  if (meta.cover && !/^(https?:\/\/|\/)/.test(meta.cover) && !existsSync(join(root, meta.cover))) errors.push(`${file}: cover not found: ${meta.cover}`);
  for (const [, src] of m[2].matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)) {
    if (!/^(https?:\/\/|\/)/.test(src) && !existsSync(join(root, src))) errors.push(`${file}: image not found: ${src}`);
  }

  if (meta.draft === 'true') { console.log(`skip (draft): ${slug}`); continue; }
  posts.push({
    slug,
    title: meta.title,
    date: meta.date,
    game: meta.game,
    type: meta.type,
    summary: meta.summary,
    ...(meta.cover ? { cover: meta.cover } : {}),
  });
}

if (errors.length) {
  console.error('index.json NOT written:\n  ' + errors.join('\n  '));
  process.exit(1);
}

// Newest first. Same day: by file name, reversed (e.g. ...-11-25-ice-rink above ...-11-25-arcade).
posts.sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
writeFileSync(join(root, 'index.json'), JSON.stringify({ games, types, posts }, null, 2) + '\n');
console.log(`index.json: ${posts.length} post(s)`);
for (const p of posts) console.log(`  ${p.date}  ${p.game.padEnd(16)} ${p.type.padEnd(13)} ${p.slug}`);
