/* Rebuild a PDF's structure as Markdown: headings from font size or bold lines,
   bullets and numbered lists, bold runs, and paragraphs joined across wrapped lines. */
const BOLD = /bold|black|heavy|semibold|demi/i;
const MARK = /^\s*([•●▪◦‣·∙■□➢►\-–—*]|\d{1,2}[.)]|[a-z][.)])\s+/;

export async function pdfToMarkdown(doc) {
  const lines = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    try { await page.getOperatorList(); } catch { }
    const tc = await page.getTextContent();
    let cur = null;
    for (const it of tc.items) {
      const str = (it.str || '').replace(/[\u200b\u200c\u200d\ufeff]/g, '');
      if (!str) continue;
      const y = it.transform[5], x = it.transform[4], size = Math.round(Math.abs(it.transform[3]) * 10) / 10 || 1;
      let font = ''; try { font = page.commonObjs.get(it.fontName)?.name || ''; } catch { }
      if (!font) font = tc.styles?.[it.fontName]?.fontFamily || '';
      if (!cur || Math.abs(cur.y - y) > Math.max(2, size * 0.3)) { cur = { page: n, y, x, size, segs: [] }; lines.push(cur); }
      cur.size = Math.max(cur.size, str.trim() ? size : 0);
      cur.x = Math.min(cur.x, x);
      cur.segs.push({ str, bold: BOLD.test(font) });
    }
  }
  if (!lines.length) return '';
  /* body size: the size carrying the most characters */
  const bySize = {};
  for (const l of lines) for (const s of l.segs) bySize[l.size] = (bySize[l.size] || 0) + s.str.length;
  const body = +Object.entries(bySize).sort((a, b) => b[1] - a[1])[0][0];
  /* usual distance between wrapped lines of body text */
  const gaps = {};
  for (let i = 1; i < lines.length; i++) { const a = lines[i - 1], b = lines[i]; if (a.page === b.page && a.size === body && b.size === body) { const g = Math.round(a.y - b.y); if (g > 0) gaps[g] = (gaps[g] || 0) + 1; } }
  const lead = +(Object.entries(gaps).sort((a, b) => b[1] - a[1])[0]?.[0] || body * 1.35);

  for (const l of lines) {
    l.plain = l.segs.map(s => s.str).join('').replace(/\s+/g, ' ').trim();
    const text = l.segs.filter(s => s.str);
    l.allBold = text.filter(s => s.str.trim()).every(s => s.bold);
    /* wrap bold runs in ** */
    let md = '', inB = false;
    for (const s of text) {
      if (!s.str.trim()) { md += s.str; continue; }
      if (s.bold !== inB) { if (inB) { const t = md.match(/\s*$/)[0]; md = md.slice(0, md.length - t.length) + '**' + t; } else { const t = s.str.match(/^\s*/)[0]; md += t + '**'; s.str = s.str.slice(t.length); } inB = s.bold; }
      md += s.str;
    }
    if (inB) md = md.replace(/\s*$/, '**');
    l.md = md.replace(/\*\*\s*\*\*/g, ' ').replace(/\s+/g, ' ').trim();
  }

  const out = [];
  let para = null, list = null, baseX = Math.min(...lines.map(l => l.x));
  const flush = () => { if (para) { out.push(para.text, ''); para = null; } };
  const endList = () => { if (list) { out.push(''); list = null; } };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i], prev = lines[i - 1], next = lines[i + 1];
    const gapBefore = prev && prev.page === l.page ? prev.y - l.y : (prev ? lead : 0);
    const brk = !prev || gapBefore > lead * 1.45;
    const big = l.size >= body * 1.2;
    const gapAfter = next && next.page === l.page ? l.y - next.y : lead * 2;
    const boldHead = !big && l.allBold && l.plain.length <= 90 && !/[.,;]$/.test(l.plain) && !MARK.test(l.plain) && (gapAfter > lead * 1.45 || brk);
    if (big || boldHead) {
      flush(); endList();
      const lvl = big ? (l.size >= body * 1.6 ? '#' : '##') : '###';
      if (out.length && out[out.length - 1] !== '') out.push('');
      out.push(lvl + ' ' + l.plain, '');
      continue;
    }
    const m = l.plain.match(MARK);
    if (m) {
      flush();
      const marker = /\d/.test(m[1]) ? m[1].replace(')', '.') : (/[a-z]/.test(m[1]) ? m[1].replace(')', '.') : '-');
      const depth = list && l.x > list.x0 + 12 ? 1 : 0;
      if (!list) list = { x0: l.x };
      const body = l.md.replace(/^\s*(\*\*)?\s*([•●▪◦‣·∙■□➢►\-–—*]|\d{1,2}[.)]|[a-z][.)])\s+/, '$1');
      out.push('  '.repeat(depth) + marker + ' ' + body.replace(/^\*\*\s*\*\*/, ''));
      list.lastX = l.x;
      continue;
    }
    if (list && !brk && l.x > list.lastX + 4) { out[out.length - 1] += ' ' + l.md; continue; }
    if (list) endList();
    if (para && !brk && l.allBold) { flush(); para = { text: l.md }; continue; }
    if (para && !brk && l.md.startsWith('**')) { para.text += '  \n' + l.md; continue; }
    if (para && !brk) { para.text += (para.text.endsWith('-') && !para.text.endsWith(' -') ? '' : ' ') + l.md; continue; }
    if (para && brk && prev && prev.page !== l.page && !/[.!?:]["')]?$/.test(para.text)) { para.text += ' ' + l.md; continue; }
    flush();
    para = { text: l.md };
  }
  flush();
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/* Pasted rich text (from Google Docs, Word, a web page) to Markdown */
export function htmlToMarkdown(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const isBold = el => { const fw = el.style?.fontWeight; return /^(b|strong)$/i.test(el.tagName) && fw !== 'normal' && fw !== '400' || +fw >= 600 || fw === 'bold'; };
  const inline = node => {
    let s = '';
    for (const c of node.childNodes) {
      if (c.nodeType === 3) { s += c.textContent.replace(/\s+/g, ' '); continue; }
      if (c.nodeType !== 1) continue;
      const t = c.tagName;
      if (t === 'BR') { s += '  \n'; continue; }
      let inner = inline(c);
      if (/^(UL|OL|TABLE)$/.test(t)) continue;
      if (isBold(c) && inner.trim()) { const m = inner.match(/^(\s*)(.*?)(\s*)$/s); inner = m[1] + '**' + m[2] + '**' + m[3]; }
      else if ((t === 'I' || t === 'EM' || c.style?.fontStyle === 'italic') && inner.trim()) { const m = inner.match(/^(\s*)(.*?)(\s*)$/s); inner = m[1] + '*' + m[2] + '*' + m[3]; }
      if (t === 'A' && /^https:\/\//.test(c.getAttribute('href') || '') && inner.trim()) inner = '[' + inner.trim() + '](' + c.getAttribute('href') + ')';
      s += inner;
    }
    return s.replace(/\*\*\s*\*\*/g, '');
  };
  const out = [];
  const block = (node, depth) => {
    for (const c of node.childNodes) {
      if (c.nodeType === 3) { const t = c.textContent.trim(); if (t) out.push(t, ''); continue; }
      if (c.nodeType !== 1) continue;
      const t = c.tagName;
      if (/^H[1-6]$/.test(t)) { const x = inline(c).replace(/\*\*/g, '').trim(); if (x) out.push('#'.repeat(+t[1]) + ' ' + x, ''); }
      else if (t === 'UL' || t === 'OL') {
        let n = 0;
        for (const li of c.children) {
          if (li.tagName !== 'LI') { block(li, depth); continue; }
          n++;
          const x = inline(li).trim();
          if (x) out.push('  '.repeat(depth) + (t === 'OL' ? n + '. ' : '- ') + x);
          for (const sub of li.querySelectorAll(':scope > ul, :scope > ol')) block({ childNodes: [sub] }, depth + 1);
        }
        if (!depth) out.push('');
      }
      else if (t === 'TABLE') {
        const rows = [...c.querySelectorAll('tr')].map(r => [...r.children].map(td => inline(td).replace(/\|/g, '\\|').trim()));
        if (rows.length) { const w = Math.max(...rows.map(r => r.length)); rows.forEach((r, i) => { while (r.length < w) r.push(''); out.push('| ' + r.join(' | ') + ' |'); if (!i) out.push('|' + ' --- |'.repeat(w)); }); out.push(''); }
      }
      else if (t === 'P' || t === 'LI') { const x = inline(c).trim(); if (x) out.push(x, ''); }
      else if (t === 'BR' || t === 'STYLE' || t === 'SCRIPT' || t === 'META') { }
      else if (c.querySelector('p,h1,h2,h3,h4,h5,h6,ul,ol,table,div')) block(c, depth);
      else { const x = inline(c).trim(); if (x) out.push(x, ''); }
    }
  };
  block(doc.body, 0);
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
