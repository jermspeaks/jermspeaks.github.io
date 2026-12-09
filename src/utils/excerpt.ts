/**
 * Make a plain-text excerpt from a Markdown/MDX body, for use as a fallback
 * meta description when a post has none.
 */
export function excerpt(markdown: string | undefined, maxLength = 160): string {
  if (!markdown) return "";

  const text = markdown
    .replace(/```[\s\S]*?```/g, " ") // fenced code
    .replace(/^\s*(import|export)\s.*$/gm, " ") // MDX imports/exports
    .replace(/<[^>]+>/g, " ") // HTML / JSX tags
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links -> link text
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "") // headings, quotes, list markers
    .replace(/^:::.*$/gm, " ") // aside directives
    .replace(/[*_`~]+/g, "") // emphasis and inline code markers
    .replace(/\s+/g, " ")
    .trim();

  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : cut.length)}…`;
}
