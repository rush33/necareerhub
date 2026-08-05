/**
 * Safely splits an HTML string into multiple parts for ad insertion,
 * ensuring that splits do not break HTML structures like tables, lists, blockquotes, etc.
 * Splitting is only done after top-level (nesting level 0) closing </p> tags.
 */
export function splitHtmlSafely(html: string, maxSections = 4): string[] {
  const voidElements = new Set([
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
  ]);

  // Regex to match HTML tags:
  // - Group 1: optional '/' indicating closing tag
  // - Group 2: tag name
  // - Group 3: optional '/' indicating self-closing tag
  const tagRegex = /<(\/?)([a-zA-Z0-9:-]+)(?:\s+[^>]*?)?\s*(\/?)>/g;
  const safePoints: number[] = [];
  const tagStack: string[] = [];
  let match;

  while ((match = tagRegex.exec(html)) !== null) {
    const isClosing = match[1] === "/";
    const tagName = match[2].toLowerCase();
    const isSelfClosing = match[3] === "/" || voidElements.has(tagName);

    if (isSelfClosing) {
      // Void/self-closing elements do not affect the stack
    } else if (isClosing) {
      // Find matching tag in the stack
      const index = tagStack.lastIndexOf(tagName);

      if (index !== -1) {
        // Pop matching tag and any unclosed tags nested inside it
        tagStack.splice(index);
      }
    } else {
      // Opening tag
      tagStack.push(tagName);
    }

    // A split is safe if we just closed a paragraph tag AND we are at the root level (stack is empty)
    if (isClosing && tagName === "p" && tagStack.length === 0) {
      safePoints.push(tagRegex.lastIndex);
    }
  }

  // If we have enough safe points, we split into maxSections parts.
  // Matching original logic: if there are 8 or more paragraphs, split into 4 parts.
  const minRequiredParagraphs = 8;

  if (safePoints.length >= minRequiredParagraphs) {
    const total = safePoints.length;
    const split1 = safePoints[Math.floor(total * 0.25)];
    const split2 = safePoints[Math.floor(total * 0.5)];
    const split3 = safePoints[Math.floor(total * 0.75)];

    return [
      html.substring(0, split1),
      html.substring(split1, split2),
      html.substring(split2, split3),
      html.substring(split3),
    ];
  }

  // Otherwise, return the entire HTML as a single section
  return [html];
}

export function stripHtmlToText(html: string): string {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}
