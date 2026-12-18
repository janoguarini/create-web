import { emojiFile } from '@/lib/emoji';
import { basePath } from '@/lib/site';

/**
 * An emoji drawn the same on every device, as on iPhone. Decorative unless `label` is given.
 * Never write an emoji directly in a page: Windows and Android would draw their own.
 */
export function Emoji({ e, label = '' }: { e: string; label?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="emoji" src={`${basePath}/emoji/${emojiFile(e)}`} alt={label} width={160} height={160} decoding="async" />;
}
