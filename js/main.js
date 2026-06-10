let crawledData = null;
let activeType = 'playstore'; // HTML의 첫 번째 active 버튼과 일치

const PLATFORM_URLS = {
  playstore: keyword => `https://play.google.com/store/search?q=${encodeURIComponent(keyword)}&c=apps`,
  appstore:  keyword => `https://apps.apple.com/search?term=${encodeURIComponent(keyword)}`,
  youtube:   keyword => `https://www.youtube.com/results?search_query=${encodeURIComponent(keyword)}`,
};

document.getElementById('crawlBtn').addEventListener('click', handleCrawl);
document.getElementById('urlInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleCrawl();
});

document.querySelectorAll('.option-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeType = btn.dataset.type;
    if (crawledData) renderByType();
  });
});

async function handleCrawl() {
  const keyword = document.getElementById('urlInput').value.trim();
  if (!keyword) {
    showError('검색어를 입력해주세요.');
    return;
  }

  const targetUrl = PLATFORM_URLS[activeType](keyword);

  showLoading();
  const start = Date.now();

  try {
    const html = await fetchPage(targetUrl);
    const doc = parseHTML(html);

    crawledData = {
      words:  extractWords(doc),
      links:  extractLinks(doc, targetUrl),
      images: extractImages(doc, targetUrl),
      meta:   extractMeta(doc),
      time:   Date.now() - start,
    };

    showStats(crawledData);
    renderByType();
  } catch (err) {
    showError('크롤링 실패: ' + err.message);
    document.getElementById('stats').hidden = true;
  } finally {
    hideLoading();
  }
}

function renderByType() {
  // 플랫폼별로 가장 유용한 뷰를 기본 표시
  switch (activeType) {
    case 'playstore': renderWords(crawledData.words);   break;
    case 'appstore':  renderWords(crawledData.words);   break;
    case 'youtube':   renderWords(crawledData.words);   break;
  }
}
