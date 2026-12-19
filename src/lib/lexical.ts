/** Minimal Lexical rich-text builder for seed content (paragraphs only). */
export function lexical(paragraphs: string[]) {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: paragraphs.map((text) => ({
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        textFormat: 0,
        children: [{ type: 'text', format: 0, detail: 0, mode: 'normal', style: '', text, version: 1 }],
      })),
    },
  }
}
