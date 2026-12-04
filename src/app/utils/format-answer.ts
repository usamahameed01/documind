/**
 * Turns the model's plain/markdown-ish answer into safe HTML: paragraphs,
 * bullet and numbered lists, **bold**, *italic* and `code`.
 * Input is HTML-escaped first, so only the tags produced here can appear.
 */
export function formatAnswer(text: string): string {
  const lines = escapeHtml(text.trim()).split(/\r?\n/);
  const out: string[] = [];
  let para: string[] = [];
  let list: { tag: 'ul' | 'ol'; items: string[] } | null = null;

  const flushPara = () => {
    if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`);
    para = [];
  };
  const flushList = () => {
    if (list) out.push(`<${list.tag}>${list.items.map(i => `<li>${inline(i)}</li>`).join('')}</${list.tag}>`);
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    const numbered = line.match(/^\d+[.)]\s+(.*)$/);

    if (bullet || numbered) {
      flushPara();
      const tag = bullet ? 'ul' : 'ol';
      if (list && list.tag !== tag) flushList();
      list ??= { tag, items: [] };
      list.items.push((bullet ?? numbered)![1]);
    } else if (!line) {
      flushPara();
      flushList();
    } else if (list && /^\s{2,}/.test(raw)) {
      // indented continuation of the previous list item
      list.items[list.items.length - 1] += ' ' + line;
    } else {
      flushList();
      para.push(line.replace(/^#{1,6}\s+/, ''));
    }
  }
  flushPara();
  flushList();
  return out.join('');
}

/** True when the answer says the document doesn't cover the question. */
export function isNotCovered(text: string): boolean {
  return /(do(es)?n['’]?t|do(es)? not) (contain|mention|include|provide|cover|have)|not (mentioned|covered|provided|found|available) in|no information (about|on|regarding)|(cannot|can['’]?t) find|I don['’]?t know/i
    .test(text);
}

function inline(s: string): string {
  return s
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
