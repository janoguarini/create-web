/** Image of an emoji in public/emoji, named after its code points: 🎯 is 1f3af.webp. */
export function emojiFile(emoji: string): string {
  return `${[...emoji].map((c) => c.codePointAt(0)!.toString(16)).join('-')}.webp`;
}
