/* ============================================================
   陈文相 · 学期作品集  |  交互逻辑
   ============================================================ */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const catById = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
let activeFilter = 'all';

/* ---------- 首屏背景视频（用寂陵秋雨的片段） ---------- */
(function initHero() {
  const bg = $('#heroBg');
  if (bg) {
    bg.src = M + 'videos/final_jileng.mp4';
    bg.play().catch(() => {});
  }
})();

/* ---------- 顶部导航 ---------- */
(function initNav() {
  const topbar = $('#topbar');
  const toggle = $('#navToggle');
  const links = $('#navLinks');
  window.addEventListener('scroll', () => {
    topbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
})();

/* ---------- 数据统计动画 ---------- */
(function initStats() {
  const nums = $$('.stat-num');
  const run = (el) => {
    const target = +el.dataset.count;
    let cur = 0;
    const step = Math.max(1, Math.round(target / 40));
    const timer = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(timer); }
      el.textContent = cur;
    }, 30);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && e.target.textContent === '0') { run(e.target); io.unobserve(e.target); }
    });
  }, { threshold: .5 });
  nums.forEach(n => io.observe(n));
})();

/* ---------- 精选作品 ---------- */
function renderFeatured() {
  const grid = $('#featuredGrid');
  const featured = WORKS.filter(w => w.featured);
  grid.innerHTML = featured.map(w => `
    <article class="fcard reveal" data-id="${w.id}">
      <img src="${w.cover}" alt="${w.title}" loading="lazy">
      <div class="fcard-shade"></div>
      <div class="fcard-tag">${catById[w.category].name}</div>
      ${w.video ? '<div class="fcard-play"></div>' : ''}
      <div class="fcard-info">
        <div class="fcard-title">${w.title}</div>
        <div class="fcard-sub">${w.subtitle}</div>
        <div class="fcard-meta">
          <span>${w.type}</span>
          <span>◷ ${w.duration}</span>
        </div>
      </div>
    </article>
  `).join('');
  $$('.fcard', grid).forEach(card =>
    card.addEventListener('click', () => openModal(card.dataset.id)));
}

/* ---------- 筛选标签 ---------- */
function renderFilterTabs() {
  const tabs = $('#filterTabs');
  tabs.innerHTML = CATEGORIES.map(c => `
    <button class="ftab ${c.id === activeFilter ? 'active' : ''}" data-cat="${c.id}">
      <span class="ftab-dot"></span>${c.name}
    </button>
  `).join('');
  $$('.ftab', tabs).forEach(btn => btn.addEventListener('click', () => {
    activeFilter = btn.dataset.cat;
    renderFilterTabs();
    renderWorks();
  }));
}

/* ---------- 全部作品 ---------- */
function renderWorks() {
  const grid = $('#worksGrid');
  const list = activeFilter === 'all' ? WORKS : WORKS.filter(w => w.category === activeFilter);
  $('#resultCount').textContent = String(list.length).padStart(2, '0');
  grid.innerHTML = list.map((w, i) => `
    <article class="wcard wcard-enter reveal" data-id="${w.id}" style="animation-delay:${i * 40}ms">
      <div class="wcard-cover">
        <img src="${w.cover}" alt="${w.title}" loading="lazy">
        <span class="wcard-cat" style="color:${catById[w.category].color}">${catById[w.category].name}</span>
        ${w.duration ? `<span class="wcard-dur">${w.duration}</span>` : ''}
      </div>
      <div class="wcard-body">
        <div class="wcard-title">${w.title}</div>
        <div class="wcard-sub">${w.subtitle}</div>
        <p class="wcard-sum">${w.summary}</p>
        <div class="wcard-foot">
          <div class="wcard-tags">${w.tags.slice(0, 3).map(t => `<span>${t}</span>`).join('')}</div>
          <span class="wcard-arrow">↗</span>
        </div>
      </div>
    </article>
  `).join('');
  $$('.wcard', grid).forEach(card =>
    card.addEventListener('click', () => openModal(card.dataset.id)));
  observeReveals();
}

/* ---------- 详情弹窗 ---------- */
const modal = $('#modal');
const modalBody = $('#modalBody');

function openModal(id) {
  const w = WORKS.find(x => x.id === id);
  if (!w) return;
  const videos = w.videos || (w.video ? [{ label: w.title, file: w.video }] : []);
  const groupGalleries = w.galleryGroups || [];
  const plainGallery = w.gallery || [];

  modalBody.innerHTML = `
    <div class="md-hero">
      ${videos.length
        ? `<video id="mdVideo" controls playsinline preload="metadata" poster="${w.cover}"><source src="${videos[0].file}" type="video/mp4"></video>`
        : `<img src="${w.cover}" alt="${w.title}">`}
      ${videos.length > 1
        ? `<div class="md-video-tabs">${videos.map((v, i) =>
            `<button class="md-vtab ${i === 0 ? 'active' : ''}" data-file="${v.file}">${v.label}</button>`).join('')}</div>`
        : ''}
    </div>
    <div class="md-content">
      <div class="md-kicker">${catById[w.category].en} · ${w.year}</div>
      <h2 class="md-title">${w.title}</h2>
      <div class="md-sub">${w.subtitle}</div>
      <div class="md-tags">${w.tags.map(t => `<span>${t}</span>`).join('')}</div>
      <div class="md-summary">${w.summary}</div>
      <div class="md-facts">
        ${fact('作品类型', w.type)}
        ${fact('时长 / 规模', w.duration)}
        ${fact('创作角色', w.role)}
        ${fact('团队 / 署名', w.team)}
        ${w.award ? fact('奖项 / 说明', w.award) : ''}
      </div>
      ${w.detail && w.detail.length ? `
        <div class="md-section-title">创作阐述</div>
        <div class="md-detail">${w.detail.map(p => `<p>${p}</p>`).join('')}</div>
      ` : ''}
      ${(groupGalleries.length || plainGallery.length) ? `
        <div class="md-section-title">作品图集</div>
        ${groupGalleries.map(g => `
          <div class="md-gallery-group">
            <div class="md-gallery-group-label">${g.label}</div>
            <div class="md-gallery">${g.files.map(src => `<img src="${src}" loading="lazy">`).join('')}</div>
          </div>
        `).join('')}
        ${plainGallery.length ? `<div class="md-gallery">${plainGallery.map(src => `<img src="${src}" loading="lazy">`).join('')}</div>` : ''}
      ` : ''}
      ${w.docs && w.docs.length ? `
        <div class="md-section-title">相关文档</div>
        <div class="md-docs">${w.docs.map(d => {
          const ext = (d.file.split('.').pop() || '').toUpperCase();
          return `<a class="md-doc" href="${d.file}" download>
            <span class="md-doc-icon">${ext}</span>
            <span class="md-doc-name">${d.name}</span>
            <span class="md-doc-ext">${ext} 文件</span>
            <span class="md-doc-arrow">↓</span>
          </a>`;
        }).join('')}</div>
      ` : ''}
    </div>
  `;

  // 视频切换
  if (videos.length > 1) {
    const video = $('#mdVideo', modalBody);
    $$('.md-vtab', modalBody).forEach(tab => tab.addEventListener('click', () => {
      $$('.md-vtab', modalBody).forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      video.src = tab.dataset.file;
      video.load();
      video.play().catch(() => {});
    }));
  }
  // 图集灯箱（把分组和普通图集合并）
  const allImgs = [...groupGalleries.flatMap(g => g.files), ...plainGallery];
  $$('.md-gallery img', modalBody).forEach(img => {
    img.addEventListener('click', () => openLightbox(allImgs.indexOf(img.src)));
  });

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  $('.modal-panel', modal).scrollTop = 0;
}

function fact(k, v) {
  return v ? `<div class="md-fact"><div class="md-fact-k">${k}</div><div class="md-fact-v">${v}</div></div>` : '';
}

function closeModal() {
  const video = $('#mdVideo', modalBody);
  if (video) { video.pause(); }
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

$$('[data-close]', modal).forEach(el => el.addEventListener('click', closeModal));

/* ---------- 灯箱 ---------- */
const lightbox = $('#lightbox');
const lbImg = $('#lbImg');
const lbCap = $('#lbCap');
let lbList = [];
let lbIndex = 0;

function openLightbox(index) {
  lbList = [...$$('.md-gallery img', modalBody)].map(i => i.src);
  lbIndex = index < 0 ? 0 : index;
  showLb();
  lightbox.classList.add('open');
}
function showLb() {
  if (!lbList.length) return;
  lbImg.src = lbList[lbIndex];
  lbCap.textContent = `${lbIndex + 1} / ${lbList.length}`;
}
function closeLb() { lightbox.classList.remove('open'); }
$('[data-lb-close]').addEventListener('click', closeLb);
$('[data-lb-prev]').addEventListener('click', () => { lbIndex = (lbIndex - 1 + lbList.length) % lbList.length; showLb(); });
$('[data-lb-next]').addEventListener('click', () => { lbIndex = (lbIndex + 1) % lbList.length; showLb(); });

/* ---------- 键盘 ---------- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (lightbox.classList.contains('open')) closeLb();
    else closeModal();
  }
  if (lightbox.classList.contains('open')) {
    if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + lbList.length) % lbList.length; showLb(); }
    if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % lbList.length; showLb(); }
  }
});

/* ---------- 滚动出现 ---------- */
let revealIO;
function observeReveals() {
  if (!revealIO) {
    revealIO = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); revealIO.unobserve(e.target); } });
    }, { threshold: .1 });
  }
  $$('.reveal:not(.show)').forEach(el => revealIO.observe(el));
}

/* ---------- 启动 ---------- */
renderFeatured();
renderFilterTabs();
renderWorks();
observeReveals();
