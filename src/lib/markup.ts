/**
 * The small subset of Markdown used in content/: headings, paragraphs, lists, tables, **bold**, links, and
 *   ":::callout" or ":::panel <id>" up to ":::"   a highlighted block
 *   "? Question" with its answer on the next line  a question that opens
 *   {operator} {email Subject} {emoji 🎯 label} {law} {form}   values filled in by the site
 */
export type Block =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'question'; q: string; a: string }
  | { type: 'form' }
  | { type: 'box'; kind: 'callout' | 'panel'; id?: string; blocks: Block[] };

export function parseFile(raw: string): { fields: Record<string, string>; body: string } {
  const text = raw.replace(/\r\n/g, '\n');
  const end = text.indexOf('\n\n');
  const fields = Object.fromEntries(text.slice(0, end).split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
  return { fields, body: text.slice(end + 2) };
}

const cells = (line: string) => line.slice(1, -1).split('|').map((c) => c.trim());

export function parseBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const while_ = (test: RegExp) => {
      const found = [line];
      while (test.test(lines[i + 1] ?? '')) found.push(lines[++i]);
      return found;
    };
    if (!line.trim()) continue;
    const box = line.match(/^:::(callout|panel)(?: (\w+))?$/);
    if (box) {
      const end = lines.indexOf(':::', i);
      if (end < 0) throw new Error(`Unclosed block: ${line}`);
      blocks.push({ type: 'box', kind: box[1] as 'callout' | 'panel', id: box[2], blocks: parseBlocks(lines.slice(i + 1, end).join('\n')) });
      i = end;
    } else if (line === '{form}') blocks.push({ type: 'form' });
    else if (line.startsWith('## ')) blocks.push({ type: 'h2', text: line.slice(3) });
    else if (line.startsWith('### ')) blocks.push({ type: 'h3', text: line.slice(4) });
    else if (line.startsWith('? ')) blocks.push({ type: 'question', q: line.slice(2), a: lines[++i] });
    else if (line.startsWith('- ')) blocks.push({ type: 'ul', items: while_(/^- /).map((l) => l.slice(2)) });
    else if (/^\d+\. /.test(line)) blocks.push({ type: 'ol', items: while_(/^\d+\. /).map((l) => l.replace(/^\d+\. /, '')) });
    else if (line.startsWith('|')) {
      const [head, ...rows] = while_(/^\|/).map(cells);
      blocks.push({ type: 'table', head, rows });
    } else blocks.push({ type: 'p', text: line });
  }
  return blocks;
}
