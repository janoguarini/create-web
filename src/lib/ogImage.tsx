import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/** Social preview: the wordmark and a headline on the brand background. */
export async function ogImage(title: string) {
  const wordmark = await readFile(join(process.cwd(), 'public/create-wordmark.png'), 'base64');
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#FBF7F5', borderBottom: '28px solid #8F3E54' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${wordmark}`} width={330} height={70} alt="" />
        <div style={{ display: 'flex', fontSize: 72, lineHeight: 1.1, letterSpacing: -2, color: '#281E21' }}>{title}</div>
      </div>
    ),
    ogSize,
  );
}
