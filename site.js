{
const S = window.SITE, root = document.documentElement;
const $ = id => document.getElementById(id);
const track = $('track'), bar = $('bar'), box = $('box');
const attr = s => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const isVideo = s => /\.(mp4|webm|mov)$/i.test(s);

/* 照片編號 → 網址 */
const CDN = 'https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/';
const url = (s, w) => s.includes('/') ? s
  : S.photos === 'local' && !/\.gif$/i.test(s) ? 'media/photos/' + s.replace(/\.\w+$/, '.jpg')
  : `${CDN}c_limit,fl_lossy,h_9000,w_${w},f_auto,q_auto/4427174/${s}`;

/* ---------- 產生內容 ---------- */
const pic = (s, w, alt, fit) => isVideo(s)
  ? `<span class="media"><video src="${attr(s)}" aria-label="${attr(alt)}" muted loop playsinline preload="metadata"></video></span>`
  : `<span class="media ${fit ? 'fit' : ''}"><img src="${attr(url(s, w))}" alt="${attr(alt)}" loading="lazy" decoding="async"></span>`;
const links = a => a?.length ? `<div class="links">${a.map(l => `<a href="${attr(l.url)}" target="_blank" rel="noopener">${l.label}</a>`).join('')}</div>` : '';
const me = s => S.me ? s.split(S.me).join(`<mark>${S.me}</mark>`) : s;
const zoom = (s, cap) => `<button data-zoom="${attr(s)}" data-cap="${attr(cap)}" aria-label="Enlarge: ${attr(cap)}">${pic(s, 720, cap, true)}</button>`;

const ICONS = {
  network: '<path d="M12 5 5 11l3 8h8l3-8zM5 11h14M12 5 8 19M12 5l4 14"/><g fill="currentColor"><circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="11" r="2.2"/><circle cx="19" cy="11" r="2.2"/><circle cx="8" cy="19" r="2.2"/><circle cx="16" cy="19" r="2.2"/></g>',
  chat: '<path d="M4 5h16v11h-8l-5 4v-4H4zM6.500 10.500h3l1.500-2.500 2 5 1.500-2.500h3"/>',
  scan: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  news: '<path d="M5 4h11v16H5zM16 9h3v11h-3M8 8h5M8 12h5M8 16h5"/>'
};
const icon = n => `<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICONS[n] || ''}</svg></span>`;
const paper = i => `<article class="paper">${zoom(i.image, i.title)}<div><p class="venue">${i.venue}</p><h4>${i.title}</h4><p class="by">${me(i.authors)}</p>${links(i.links)}</div></article>`;

const make = {
  hero: d => `<span class="media"><video src="${attr(d.background)}" poster="${attr(d.poster)}" muted loop playsinline aria-hidden="true"></video></span>
    <div class="words"><div class="who"><div class="face">${pic(d.portrait, 720, d.title)}</div><h1>${d.title}</h1>${d.lines.map(l => `<p>${l}</p>`).join('')}<p><a class="mail" href="mailto:${attr(d.email)}">${d.email}</a></p>${links(d.links)}</div>
    <div class="bio"><h2>${d.heading}</h2>${d.text.map(t => `<p>${t}</p>`).join('')}<blockquote>\u201c${d.quote}\u201d</blockquote><div class="logo">${pic(d.logo, 720, d.logoAlt, true)}</div></div></div>`,
  publications: d => `<h2>${d.title}</h2><div class="row"><div class="topic"><h3>${icon('news')}News</h3><ul class="news" tabindex="0" aria-label="Accepted papers">${d.news.map(n => `<li><time>${n[0]}</time>One paper accepted to <b>${n[1]}</b>${n[2] ? ` (${n[2]})` : ''}${n[3] ? ' <em>New</em>' : ''}</li>`).join('')}</ul></div>${d.topics.map(t => `<div class="topic"><h3>${icon(t.icon)}${t.title}</h3><div class="papers">${d.items.filter(p => p.topic === t.id).map(paper).join('')}</div></div>`).join('')}</div>`,
  list: d => `<h2>${d.title}</h2><div class="groups">${d.groups.map(g => `<div>${g.title ? `<h3>${g.title}</h3>` : ''}<ul>${g.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>`,
  conferences: d => `<h2>${d.title}</h2><div class="tiles">${d.events.map(e => `<a class="tile" href="#${e.id}"><span class="stage"></span><span class="cap"><b>${e.name}</b>${e.place}, ${e.photos.length} photos</span></a>`).join('')}</div>`,
  cards: d => `<h2>${d.title}</h2><div class="row">${d.items.map(i => `<article class="card plain">${zoom(i.image, i.title)}<h3>${i.title}</h3>${i.date ? `<p><b>${i.date}</b></p>` : ''}<p>${i.text}</p></article>`).join('')}</div>`
};
const cls = { publications: 'pubs' };
track.innerHTML = S.sections.map(d => `<section id="${d.id}" class="${cls[d.type] || d.type} ${d.tone || ''}" style="--w:${d.width || 480}px">${make[d.type](d)}</section>`).join('');
bar.innerHTML = S.sections.filter(d => d.nav).map(d => `<button class="sec" data-to="${d.id}">${d.nav}</button>`).join('') + '<button id="motion">Pause motion</button>';
const keys = S.sections.filter(d => d.nav).map(d => d.id), secs = keys.map($), tabs = [...bar.querySelectorAll('.sec')];
const lost = i => {
  const gif = i.src.match(/([\w]+)\.gif$/i);                 // GIF 讀不到時改用同名的靜態圖
  if (gif && !i.dataset.still) { i.dataset.still = 1; i.src = `media/photos/${gif[1]}.jpg`; return; }
  i.closest('.media,.slide')?.classList.add('missing');
};
addEventListener('error', e => { if (e.target.tagName === 'IMG') lost(e.target); }, true);

/* ---------- 會議照片輪播 ---------- */
const slideshow = (stage, photos, w, onChange) => {
  const slides = photos.map(() => { const s = document.createElement('span'); s.className = 'slide'; stage.append(s); return s; });
  const load = i => {
    const s = slides[i], p = photos[i]; if (s.firstChild) return;
    s.innerHTML = isVideo(p) ? `<video class="pic" src="${attr(p)}" muted loop playsinline></video>`
      : `<img class="blur" src="${attr(url(p, 480))}" alt=""><img class="pic" src="${attr(url(p, w))}" alt="">`;
  };
  const show = { stage, at: -1, on: false, t: 0, set(i) {
    show.at = (i + slides.length) % slides.length; show.t = 0;
    slides.forEach((s, k) => s.classList.toggle('on', k === show.at));
    load(show.at); load((show.at + 1) % slides.length);
    slides.forEach((s, k) => { const v = s.querySelector('video'); if (v) k === show.at && moving ? v.play().catch(() => {}) : v.pause(); });
    onChange?.(show.at);
  } };
  return show;
};
const events = S.sections.find(d => d.type === 'conferences')?.events || [];
const tiles = [...track.querySelectorAll('.tile')].map((el, i) => Object.assign(slideshow(el.querySelector('.stage'), events[i].photos, 720), { lag: i * .4 }));

/* ---------- 會議子網頁：#icml-2025 這類網址 ---------- */
const sub = $('sub');
let page = null;
function openSub(e) {
  const i = events.indexOf(e), prev = events[(i + events.length - 1) % events.length], next = events[(i + 1) % events.length];
  sub.innerHTML = `<header><a class="back" href="#conferences">Back to all conferences</a><h2 tabindex="-1">${e.title}</h2></header>
    <div class="view"><button class="stage" aria-label="Enlarge current photo"></button><div class="thumbs">${e.photos.map((p, k) => `<button aria-label="Photo ${k + 1} of ${e.photos.length}">${pic(p, 480, '')}</button>`).join('')}</div></div>
    <footer><a href="#${prev.id}">Previous: ${prev.name}</a><a href="#${next.id}">Next: ${next.name}</a></footer>`;
  const th = [...sub.querySelectorAll('.thumbs button')], stage = sub.querySelector('.stage');
  page = slideshow(stage, e.photos, 1200, at => th.forEach((b, k) => b.setAttribute('aria-pressed', k === at)));
  page.on = true; page.set(0);
  th.forEach((b, k) => b.addEventListener('click', () => page.set(k)));
  stage.addEventListener('click', () => enlarge(e.photos[page.at], e.title));
  root.classList.add('insub'); sub.hidden = false; sub.scrollTop = 0; if (!H) scrollTo(0, 0);
  tabs.forEach((t, k) => keys[k] === 'conferences' ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
  document.title = `${e.name} | ${S.me}`;
  sub.querySelector('h2').focus({ preventScroll: true });
}
function closeSub() {
  if (!page) return;
  page = null; sub.hidden = true; sub.innerHTML = ''; root.classList.remove('insub'); document.title = S.me;
}

/* ---------- 橫向／直向 ---------- */
const small = matchMedia('(max-width:820px),(max-height:520px)');
const calm = matchMedia('(prefers-reduced-motion:reduce)');
let H, picked = null;
const mode = () => { H = S.layout !== 'vertical' && !small.matches; root.classList.toggle('h', H); root.classList.toggle('v', !H); progress(); };

/* 捲動：滑鼠滾輪上下 → 畫面左右 */
let goal = 0, pos = 0, raf = 0;
const limit = () => track.scrollWidth - track.clientWidth;
const step = () => {
  pos += (goal - pos) * .16;
  if (Math.abs(goal - pos) < .6) { track.scrollLeft = pos = goal; raf = 0; return; }
  track.scrollLeft = pos; raf = requestAnimationFrame(step);
};
const glide = x => {
  if (!raf) pos = track.scrollLeft;
  goal = Math.max(0, Math.min(limit(), x));
  if (calm.matches) { track.scrollLeft = goal; return; }
  if (!raf) raf = requestAnimationFrame(step);
};
const stop = () => { cancelAnimationFrame(raf); raf = 0; };
track.addEventListener('wheel', e => {
  picked = null;
  if (!H || e.ctrlKey) return;
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { stop(); return; }
  for (let n = e.target; n && n !== track; n = n.parentElement) {      // 內容較長的區塊先上下捲
    if (n.scrollHeight > n.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(n).overflowY) &&
      (e.deltaY > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0)) return;
  }
  e.preventDefault();
  glide((raf ? goal : track.scrollLeft) + e.deltaY * (e.deltaMode === 1 ? 34 : 1.2));
}, { passive: false });
track.addEventListener('pointerdown', () => { picked = null; stop(); });
addEventListener('touchmove', () => { picked = null; }, { passive: true });
addEventListener('wheel', () => { picked = null; }, { passive: true });

const go = k => { const s = $(k); picked = k; progress(); if (H) glide(s.offsetLeft - track.offsetLeft); else s.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); };
const route = smooth => {
  const k = location.hash.slice(1), e = events.find(e => e.id === k);
  if (e) return openSub(e);
  const back = !!page; closeSub();
  if (!keys.includes(k)) return;
  if (back || !smooth) {                       // 從子網頁回來時直接定位，不滑動
    picked = k; stop();
    if (H) track.scrollLeft = $(k).offsetLeft - track.offsetLeft; else $(k).scrollIntoView();
    progress();
  } else go(k);
};
bar.addEventListener('click', e => {
  const k = e.target.dataset.to; if (!k) return;
  if (location.hash !== '#' + k) history.pushState(null, '', '#' + k);   // 不讓瀏覽器自己跳，才會平滑移動
  route(true);
});
addEventListener('hashchange', () => route(true));
addEventListener('keydown', e => {
  if (page && !box.open && e.key === 'Escape') { location.hash = 'conferences'; return; }
  if (page && !box.open && /^Arrow(Left|Right)$/.test(e.key)) { page.set(page.at + (e.key === 'ArrowRight' ? 1 : -1)); return; }
  if (!H || page || box.open || /INPUT|TEXTAREA/.test(e.target.tagName) || e.altKey || e.metaKey || e.ctrlKey) return;
  const w = track.clientWidth, d = { ArrowRight: w * .5, ArrowLeft: -w * .5, PageDown: w * .9, PageUp: -w * .9, Home: -1e6, End: 1e6 }[e.key];
  if (d) { e.preventDefault(); picked = null; glide((raf ? goal : track.scrollLeft) + d); }
});

/* 導覽列：目前位置 */
function progress() {
  if (page) return;
  const view = H ? track.clientWidth : innerHeight, max = H ? limit() : root.scrollHeight - innerHeight;
  const at = H ? track.scrollLeft : scrollY, mark = at >= max - 2 ? 1e9 : at + view * .35;
  let cur = 0;
  secs.forEach((s, i) => { if ((H ? s.offsetLeft - track.offsetLeft : s.offsetTop) <= mark) cur = i; });
  if (picked) cur = keys.indexOf(picked);   // 剛點過子標題時，標示那一個；自己捲動後改看位置
  bar.style.setProperty('--p', max > 0 ? at / max : 0);
  if (tabs[cur].hasAttribute('aria-current')) return;
  tabs.forEach((t, i) => i === cur ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
  if (!H) bar.scrollTo({ left: tabs[cur].offsetLeft - 60 });
}
track.addEventListener('scroll', progress, { passive: true });
addEventListener('scroll', progress, { passive: true });
addEventListener('resize', progress);

/* ---------- 只播放畫面內的動態 ---------- */
let moving = !calm.matches;
const seen = new Set(), vids = [...track.querySelectorAll('video')];
const sync = () => {
  for (const v of vids) moving && !box.open && seen.has(v) ? v.play().catch(() => {}) : v.pause();
  root.classList.toggle('still', !moving);
  $('motion').textContent = moving ? 'Pause motion' : 'Play motion';
};
const eye = new IntersectionObserver(es => { for (const e of es) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); sync(); });
vids.forEach(v => { v.muted = true; eye.observe(v); });
const eye2 = new IntersectionObserver(es => { for (const e of es) {
  const s = tiles.find(s => s.stage === e.target); s.on = e.isIntersecting;
  if (s.on && s.at < 0) { s.set(0); s.t = -s.lag; }        // 錯開換圖時間
} }, { rootMargin: '0px 20% 0px 20%' });
tiles.forEach(s => eye2.observe(s.stage));
setInterval(() => {
  if (!moving || box.open || document.hidden) return;
  for (const s of page ? [page] : tiles) if (s.on && (s.t += .4) >= (S.slideSeconds || 4)) s.set(s.at + 1);
}, 400);
$('motion').addEventListener('click', () => { moving = !moving; sync(); });

/* ---------- 點擊放大 ---------- */
function enlarge(s, cap) {
  $('boxmedia').innerHTML = isVideo(s) ? `<video src="${attr(s)}" muted loop playsinline controls autoplay></video>` : `<img src="${attr(url(s, 1920))}" alt="">`;
  $('boxcap').textContent = cap;
  box.showModal(); sync();
}
track.addEventListener('click', e => { const b = e.target.closest('[data-zoom]'); if (b) enlarge(b.dataset.zoom, b.dataset.cap); });
$('boxclose').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target === box) box.close(); });
box.addEventListener('close', () => { $('boxmedia').innerHTML = ''; sync(); });

small.addEventListener('change', mode);
mode();
requestAnimationFrame(() => route(false));
}
