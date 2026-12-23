/**
 * Minimal, safe Markdown → HTML for blog posts written in the admin dashboard.
 *
 * Shared by the React app and scripts/prerender.js (plain JS so Node can
 * import it without a build step). All raw HTML in the input is escaped, so
 * a post can never inject scripts or markup — only the syntax below renders.
 *
 *   ## Heading / ### Subheading     (a single # also becomes ##: the page title is the H1)
 *   **bold**  *italic*  [link text](https://… or /path)
 *   - bullet / * bullet             1. numbered
 *   > quote                         ![alt text](https://image-url)
 *   Blank line = new paragraph.
 */

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Only allow web, site-relative, mail and phone links. */
function safeUrl(url) {
  const u = String(url).trim();
  if (/^(https?:\/\/|\/(?!\/)|mailto:|tel:|#)/i.test(u)) return u;
  return '';
}

function inline(text) {
  let s = escapeHtml(text);
  // Links: [text](url)
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => {
    const href = safeUrl(url.replace(/&amp;/g, '&'));
    if (!href) return label;
    const external = /^https?:\/\//i.test(href) && !/(elightkittenempire|royalmainecoonkiten)\.com/i.test(href);
    return `<a href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return s;
}

export function markdownToHtml(md) {
  const lines = String(md || '').replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let para = [];
  let list = null; // { type: 'ul' | 'ol', items: [] }

  const flushPara = () => {
    if (para.length) out.push(`<p>${para.map(inline).join('<br />')}</p>`);
    para = [];
  };
  const flushList = () => {
    if (list) out.push(`<${list.type}>${list.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${list.type}>`);
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    let m;
    if (!line) {
      flushPara();
      flushList();
    } else if ((m = line.match(/^#{1,2}\s+(.+)$/))) {
      flushPara(); flushList();
      out.push(`<h2>${inline(m[1])}</h2>`);
    } else if ((m = line.match(/^#{3,6}\s+(.+)$/))) {
      flushPara(); flushList();
      out.push(`<h3>${inline(m[1])}</h3>`);
    } else if ((m = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
      flushPara(); flushList();
      const src = safeUrl(m[2]);
      if (src) out.push(`<img src="${escapeHtml(src)}" alt="${escapeHtml(m[1])}" loading="lazy" />`);
    } else if ((m = line.match(/^[-*]\s+(.+)$/))) {
      flushPara();
      if (!list || list.type !== 'ul') { flushList(); list = { type: 'ul', items: [] }; }
      list.items.push(m[1]);
    } else if ((m = line.match(/^\d+[.)]\s+(.+)$/))) {
      flushPara();
      if (!list || list.type !== 'ol') { flushList(); list = { type: 'ol', items: [] }; }
      list.items.push(m[1]);
    } else if ((m = line.match(/^>\s?(.*)$/))) {
      flushPara(); flushList();
      out.push(`<blockquote><p>${inline(m[1])}</p></blockquote>`);
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();
  return out.join('\n');
}

/** Plain text (for word counts and descriptions). */
export function markdownToText(md) {
  return String(md || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
