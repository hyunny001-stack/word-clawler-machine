function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showLoading() {
  document.getElementById('loadingOverlay').hidden = false;
}

function hideLoading() {
  document.getElementById('loadingOverlay').hidden = true;
}

function showStats({ words, links, images, time }) {
  document.getElementById('statWords').textContent = words.length;
  document.getElementById('statLinks').textContent = links.length;
  document.getElementById('statImages').textContent = images.length;
  document.getElementById('statTime').textContent = time + 'ms';
  document.getElementById('stats').hidden = false;
}

function showError(msg) {
  document.getElementById('resultsContent').innerHTML =
    `<div class="error-banner">⚠️ ${escapeHtml(msg)}</div>`;
}

function renderWords(words) {
  const max = words[0]?.count || 1;
  document.getElementById('resultsContent').innerHTML = `
    <h2 class="section-title">단어 빈도 분석 <small>(상위 ${words.length}개)</small></h2>
    <div class="word-grid">
      ${words.map(({ word, count }) => `
        <div class="word-card">
          <span class="word-text">${escapeHtml(word)}</span>
          <span class="word-count">${count}회 등장</span>
          <div class="word-bar">
            <div class="word-bar-fill" style="width:${(count / max * 100).toFixed(1)}%"></div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderLinks(links) {
  document.getElementById('resultsContent').innerHTML = `
    <h2 class="section-title">링크 추출 <small>(${links.length}개)</small></h2>
    <div class="link-list">
      ${links.map((url, i) => `
        <div class="link-item">
          <span class="link-num">${i + 1}</span>
          <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(url)}</a>
        </div>
      `).join('')}
    </div>
  `;
}

function renderImages(images) {
  document.getElementById('resultsContent').innerHTML = `
    <h2 class="section-title">이미지 <small>(${images.length}개)</small></h2>
    <div class="image-grid">
      ${images.map(({ src, alt }) => `
        <div class="image-card">
          <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy"
               onerror="this.parentElement.style.display='none'" />
          <div class="image-alt">${escapeHtml(alt) || '(alt 없음)'}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderMeta(metaList) {
  document.getElementById('resultsContent').innerHTML = `
    <h2 class="section-title">메타 태그 <small>(${metaList.length}개)</small></h2>
    <div class="meta-grid">
      ${metaList.map(({ key, value }) => `
        <div class="meta-card">
          <div class="meta-key">${escapeHtml(key)}</div>
          <div class="meta-value">${escapeHtml(value)}</div>
        </div>
      `).join('')}
    </div>
  `;
}
