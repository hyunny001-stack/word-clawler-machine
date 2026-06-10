// CORS 우회 프록시 (스터디용)
const CORS_PROXY = 'https://api.allorigins.win/get?url=';

async function fetchPage(url) {
  const res = await fetch(CORS_PROXY + encodeURIComponent(url));
  if (!res.ok) throw new Error(`서버 응답 오류 (${res.status})`);
  const data = await res.json();
  if (!data.contents) throw new Error('페이지 내용을 가져올 수 없습니다');
  return data.contents;
}

function parseHTML(htmlString) {
  const parser = new DOMParser();
  return parser.parseFromString(htmlString, 'text/html');
}

function extractWords(doc) {
  const clone = doc.cloneNode(true);
  clone.querySelectorAll('script, style, noscript, svg').forEach(el => el.remove());

  const text = (clone.body?.textContent || '').toLowerCase();
  const words = text
    .replace(/[^\w\s가-힣]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 1);

  const freq = {};
  words.forEach(w => { freq[w] = (freq[w] || 0) + 1; });

  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 60)
    .map(([word, count]) => ({ word, count }));
}

function extractLinks(doc, baseUrl) {
  const seen = new Set();
  const links = [];
  doc.querySelectorAll('a[href]').forEach(a => {
    try {
      const href = new URL(a.getAttribute('href'), baseUrl).href;
      if (href.startsWith('http') && !seen.has(href)) {
        seen.add(href);
        links.push(href);
      }
    } catch {}
  });
  return links.slice(0, 50);
}

function extractImages(doc, baseUrl) {
  const seen = new Set();
  const images = [];
  doc.querySelectorAll('img[src]').forEach(img => {
    try {
      const src = new URL(img.getAttribute('src'), baseUrl).href;
      if (!seen.has(src)) {
        seen.add(src);
        images.push({ src, alt: img.getAttribute('alt') || '' });
      }
    } catch {}
  });
  return images.slice(0, 40);
}

function extractMeta(doc) {
  const result = [];
  const title = doc.querySelector('title');
  if (title?.textContent) result.push({ key: 'title', value: title.textContent.trim() });

  doc.querySelectorAll('meta').forEach(m => {
    const name = m.getAttribute('name') || m.getAttribute('property');
    const content = m.getAttribute('content');
    if (name && content) result.push({ key: name, value: content });
  });
  return result;
}
