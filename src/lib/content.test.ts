import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { DOCS, POSTS } from '../content/posts.ts';
import { LANGS, pickLanguage, TRANSLATIONS } from '../i18n/config.ts';
import { en } from '../i18n/en.ts';
import { es } from '../i18n/es.ts';
import { fr } from '../i18n/fr.ts';
import { it } from '../i18n/it.ts';
import { pt } from '../i18n/pt.ts';
import { type Block, parseBlocks, parseFile } from './markup.ts';

const dicts = { en, es, fr, pt, it };
const files = [...DOCS.map((d) => `${d}.md`), ...POSTS.map((p) => `blog/${p.key}.md`)];
const load = (lang: string, file: string) => parseFile(readFileSync(`content/${lang}/${file}`, 'utf8'));

/** Links, values and emojis of a text, without their visible words. */
const marks = (s: string) => [
  ...[...s.matchAll(/\]\((.+?)\)/g)].map((m) => m[1]),
  ...[...s.matchAll(/\{(\w+)(?: (\S+))?/g)].map((m) => (m[1] === 'emoji' ? `${m[1]} ${m[2]}` : m[1])),
  `bold ${s.split('**').length}`,
].sort();

const shape = (b: Block): unknown => {
  switch (b.type) {
    case 'ul': case 'ol': return [b.type, b.items.map(marks)];
    case 'table': return [b.type, b.head.length, b.rows.map((r) => r.map(marks))];
    case 'question': return [b.type, marks(b.a)];
    case 'box': return [b.type, b.kind, b.id, b.blocks.map(shape)];
    case 'form': return [b.type];
    default: return [b.type, marks(b.text)];
  }
};

test('every language has the same files', () => {
  for (const lang of LANGS) {
    const found = readdirSync(`content/${lang}`, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\\/g, '/'));
    assert.deepEqual(found.sort(), [...files].sort(), lang);
  }
});

test('translations keep the structure, links and values of the English text', () => {
  for (const lang of TRANSLATIONS) {
    for (const file of files) {
      const [a, b] = [load('en', file), load(lang, file)];
      assert.deepEqual(Object.keys(b.fields), Object.keys(a.fields), `${lang}/${file}`);
      for (const [k, v] of Object.entries(b.fields)) assert.ok(v, `${lang}/${file}: ${k}`);
      const [x, y] = [a, b].map((t) => t.body.split('\n---\n').map((part) => parseBlocks(part).map(shape)));
      assert.deepEqual(y, x, `${lang}/${file}`);
    }
  }
});

test('article addresses are valid and unique in each language', () => {
  for (const lang of LANGS) {
    const slugs = POSTS.map((p) => load(lang, `blog/${p.key}.md`).fields.slug);
    for (const s of slugs) assert.match(s, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${lang}: ${s}`);
    assert.equal(new Set(slugs).size, slugs.length, lang);
  }
  for (const p of POSTS) assert.equal(load('en', `blog/${p.key}.md`).fields.slug, p.key);
});

test('short texts have the same keys and lists, and none is empty', () => {
  const paths = (o: object, at = ''): string[] => Object.entries(o).flatMap(([k, v]) => (typeof v === 'string' ? [`${at}.${k}`] : paths(v as object, `${at}.${k}`)));
  for (const lang of TRANSLATIONS) {
    assert.deepEqual(paths(dicts[lang]), paths(en), lang);
    const empty = (o: object): boolean => Object.values(o).some((v) => (typeof v === 'string' ? !v.trim() : empty(v as object)));
    assert.equal(empty(dicts[lang]), false, lang);
    assert.ok(dicts[lang].legal.law.includes('%s'), lang);
  }
});

test('picks the chosen language, then the phone’s, then English', () => {
  assert.equal(pickLanguage(null, ['es-AR', 'en'], LANGS), 'es');
  assert.equal(pickLanguage(null, ['pt-BR'], LANGS), 'pt');
  assert.equal(pickLanguage('en', ['es-AR'], LANGS), 'en');
  assert.equal(pickLanguage('xx', ['fr'], LANGS), 'fr');
  assert.equal(pickLanguage(null, ['de-DE', 'ja'], LANGS), 'en');
  assert.equal(pickLanguage(null, ['de-DE', 'it-IT'], LANGS), 'it');
});
