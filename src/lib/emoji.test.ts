import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { emojiFile } from './emoji.ts';

const EMOJI = /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu;
const lines = readdirSync('src', { recursive: true, encoding: 'utf8' })
  .filter((f) => f.endsWith('.tsx'))
  .flatMap((f) => readFileSync(`src/${f}`, 'utf8').split('\n').map((text, i) => ({ text, where: `${f}:${i + 1}` })));

test('every emoji has its image', () => {
  let found = 0;
  for (const { text, where } of lines) {
    for (const [emoji] of text.matchAll(EMOJI)) {
      if (emoji === '©' || emoji === '▶') continue;
      found++;
      assert.ok(existsSync(`public/emoji/${emojiFile(emoji)}`), `${where}: add public/emoji/${emojiFile(emoji)}`);
    }
  }
  assert.ok(found > 10);
});

test('emojis are only shown through <Emoji>', () => {
  for (const { text, where } of lines) {
    const rest = text.replace(/<Emoji e="[^"]+"/g, '').replace(/emoji: '[^']+'/g, '').replace(/[©▶]/g, '');
    assert.doesNotMatch(rest, /\p{Extended_Pictographic}/u, `${where}: use <Emoji>`);
  }
});
