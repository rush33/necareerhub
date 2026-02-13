export function extractText(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function generateExcerpt(html: string, length = 160) {
  const text = extractText(html);

  return text.slice(0, length) + (text.length > length ? "..." : "");
}
