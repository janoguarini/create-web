import Link from 'next/link';
import type { ReactNode } from 'react';
import { Emoji } from '@/components/Emoji';
import { Operator, SupportEmail } from '@/components/ui';
import { getDict } from '@/i18n';
import type { Lang } from '@/i18n/config';
import { localHref } from '@/lib/content';
import { type Block, parseBlocks } from '@/lib/markup';
import { site } from '@/lib/site';

/** Shows a text of content/. `form` replaces {form}; without it, the panel that holds it is left out. */
export function Markup({ lang, text, form }: { lang: Lang; text: string; form?: ReactNode }) {
  return <Blocks lang={lang} blocks={parseBlocks(text)} form={form} />;
}

function Blocks({ lang, blocks, form }: { lang: Lang; blocks: Block[]; form?: ReactNode }) {
  return blocks.map((b, i) => {
    switch (b.type) {
      case 'h2': return <h2 key={i}><Inline lang={lang} text={b.text} /></h2>;
      case 'h3': return <h3 key={i}><Inline lang={lang} text={b.text} /></h3>;
      case 'p': return <p key={i}><Inline lang={lang} text={b.text} /></p>;
      case 'ul':
      case 'ol': {
        const List = b.type;
        return <List key={i}>{b.items.map((t) => <li key={t}><Inline lang={lang} text={t} /></li>)}</List>;
      }
      case 'table':
        return (
          <div key={i} className="scroll">
            <table>
              <thead><tr>{b.head.map((c, j) => <th key={j}><Inline lang={lang} text={c} /></th>)}</tr></thead>
              <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}><Inline lang={lang} text={c} /></td>)}</tr>)}</tbody>
            </table>
          </div>
        );
      case 'question': return <details key={i}><summary><Inline lang={lang} text={b.q} /></summary><p><Inline lang={lang} text={b.a} /></p></details>;
      case 'form': return <div key={i}>{form}</div>;
      case 'box':
        if (!form && b.blocks.some((x) => x.type === 'form')) return null;
        return <div key={i} id={b.id} className={b.kind}><Blocks lang={lang} blocks={b.blocks} form={form} /></div>;
    }
  });
}

const TOKEN = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)|\{(\w+)(?: (.+?))?\}/g;

export function Inline({ lang, text }: { lang: Lang; text: string }): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    out.push(text.slice(last, m.index));
    last = m.index + m[0].length;
    const key = m.index;
    if (m[1]) out.push(<strong key={key}><Inline lang={lang} text={m[1]} /></strong>);
    else if (m[2]) {
      const href = localHref(lang, m[3]);
      out.push(href.startsWith('/') ? <Link key={key} href={href}>{m[2]}</Link> : <a key={key} href={href}>{m[2]}</a>);
    } else out.push(<Value key={key} lang={lang} name={m[4]} arg={m[5]} />);
  }
  out.push(text.slice(last));
  return out;
}

function Value({ lang, name, arg }: { lang: Lang; name: string; arg?: string }) {
  switch (name) {
    case 'operator': return <Operator />;
    case 'email': return <SupportEmail subject={arg} />;
    case 'law': return site.governingLaw ? getDict(lang).legal.law.replace('%s', site.governingLaw) : null;
    case 'emoji': {
      const [e, ...label] = arg!.split(' ');
      return <Emoji e={e} label={label.join(' ')} />;
    }
    default: throw new Error(`Unknown value in a text: {${name}}`);
  }
}
