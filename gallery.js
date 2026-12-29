'use strict';

const $ = id => document.getElementById(id);
const icons = {
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16.4 7.6l-2.8 6-6 2.8 2.8-6Z',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 5 5',
  bookmark: 'M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.7L5 21Z',
  github: 'M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.25.8-.58v-2.27c-3.34.73-4.04-1.42-4.04-1.42-.55-1.38-1.34-1.75-1.34-1.75-1.1-.74.08-.73.08-.73 1.21.09 1.85 1.25 1.85 1.25 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.53.12-3.19 0 0 1.01-.32 3.3 1.23a11.42 11.42 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.19.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.63-5.49 5.93.43.38.82 1.11.82 2.24v3.31c0 .33.22.69.82.58A12 12 0 0 0 12 .5Z',
  spark: 'M10 2C11.4 9 13 10.6 20 12c-7 1.4-8.6 3-10 10C8.6 15 7 13.4 0 12 7 10.6 8.6 9 10 2ZM19 0q.8 4.2 5 5-4.2.8-5 5-.8-4.2-5-5 4.2-.8 5-5Z',
  play: 'M5 4a1.5 1.5 0 0 1 2.3-1.3l13 8a1.5 1.5 0 0 1 0 2.6l-13 8A1.5 1.5 0 0 1 5 20Z',
  terminal: 'm4 6 6 6-6 6m9 0h7',
  left: 'm15 6-6 6 6 6', right: 'm9 6 6 6-6 6', down:'m6 9 6 6 6-6',
  eye: 'M2 12S5.5 5 12 5s10 7 10 7-3.5 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
  sort: 'M7 4v16m-4-4 4 4 4-4m-1-11h11m-9 5h7m-4 5h3',
  tune: 'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  close: 'm6 6 12 12M18 6 6 18', copy: 'M9 9h12v12H9zM5 15H3V3h12v2',
  all: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  scene3d: 'M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5m-9 5v10',
  game: 'M8 6h8c3 0 4 2.4 5.6 10 .7 4.5-2.6 4.4-4.1 2l-1.8-2.5H8.3L6.5 18c-1.5 2.4-4.8 2.5-4.1-2C4 8.4 5 6 8 6ZM6 11h4M8 9v4m7-1h.2m2-2h.2',
  motion: 'm4 11 15-4M3 8l16-5 1 5-16 5ZM4 13v8h17V10M7 7l3 4m3-6 3 4',
  video: 'M9 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm0 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 8l13 12M8 16 21 4',
  ui: 'M3 4h18v16H3zM3 9h18M9 9v11',
  physics: 'M2 12q5-10 10 0t10 0M2 18q5-10 10 0t10 0M2 6q5-10 10 0t10 0',
  sim: 'M12 3 2 8l10 5 10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  mechanics: 'M9.5 2h5l.5 3 2 1 3-.5 2 4-2.2 2v2l2.2 2-2 4-3-.5-2 1-.5 2h-5L9 20l-2-1-3 .5-2-4 2.2-2v-2L2 9.5l2-4L7 6l2-1ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  svg: 'M3 3l13 4 3 9-3 3-9-3ZM3 3l7.5 7.5M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM19 15l3 3-4 4-3-3'
};
function node(tag, cls = '', label) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (label !== undefined) el.textContent = label;
  return el;
}
function icon(key) {
  const el = node('i');
  const solid = ['github','spark','play'].includes(key);
  el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path ' +
    (solid ? 'fill="currentColor" stroke="none" ' : '') + 'd="' + icons[key] + '"/></svg>';
  return el;
}
for (const root of [document, $('videoCard').content]) {
  root.querySelectorAll('[data-icon]').forEach(i => i.replaceWith(icon(i.dataset.icon)));
}

const categories = {all:'Tất cả', scene3d:'Cảnh 3D', game:'Game', motion:'Hoạt hình', video:'Dựng video',
  ui:'Giao diện', sim:'Mô phỏng', physics:'Vật lý', mechanics:'Cơ khí', svg:'Vector'};
const models = {claude:'Claude',gemini:'Gemini',gpt:'GPT-6.2 / GPT-6',deepseek:'DeepSeek',grok:'Grok',
  minimax:'MiniMax',kimi:'Kimi',qwen:'Qwen',muse:'Meta Muse'};
const highlights = new Map([
  ['2132062028676112460','Đua xe giữa phố\nCyberpunk'],
  ['2131553197080576035','Thế giới 3D trong\nmột tệp duy nhất'],
  ['2132064425373016086','Ngõ nhỏ Nhật Bản\nsau cơn mưa'],
  ['2131539183445446770','Bí ẩn trong\nthánh đường Gothic'],
  ['2133669351354147004','Trận chiến không gian\nvới WebGL 2']
]);
const picks = [
  '2131553197080576035','2134018037150023849','2131539183445446770','2132064425373016086',
  '2131468244158726622','2131710174582960467','2132331944327156138','2133669351354147004',
  '2132139799821820360','2132485780388073814','2131725052747931925','2133246066917347497',
  '2132261867829821913','2131470229683548483','2131676819099361417','2133817220274991531',
  '2132062028676112460'
];
const rank = new Map(picks.map((id,i) => [id,i]));
const format = new Intl.NumberFormat('vi-VN');
const short = new Intl.NumberFormat('vi-VN',{notation:'compact', maximumFractionDigits:1});
const date = value => new Date(value).toLocaleDateString('vi-VN');
const duration = sec => sec ? Math.floor(sec/60) + ':' + String(sec%60).padStart(2,'0') : 'GIF';
const plain = str => str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
const key = 'astra-videos:saved:v1';
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem(key) || '[]')); } catch {}
let catalog = [], featured = [], results = [], shown = 0, slide = 0, active = 'all', savedOnly = false;
const pressed = (el,value) => el.setAttribute('aria-pressed',String(value));
function external(url,label,cls) {
  const a = node('a',cls,label);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}
function imageFor(item, priority = false) {
  const img = new Image();
  img.alt = '';
  img.loading = priority ? 'eager' : 'lazy';
  img.fetchPriority = priority ? 'high' : 'auto';
  img.referrerPolicy = 'no-referrer';
  img.onerror = () => {
    const fallback = node('span','fallback');
    fallback.append(icon(item.category));
    img.replaceWith(fallback);
  };
  img.src = item.clip.thumbnail_url;
  return img;
}
function meta(item, mode) {
  const handle = node('span','','@' + item.creator.handle);
  const views = node('span','',short.format(item.views) + (mode === 'hero' ? ' lượt xem' : ''));
  views.title = format.format(item.views) + ' lượt xem';
  views.prepend(icon('eye'));
  const list = [handle,views];
  if (mode === 'hero') {
    const time = node('span','',duration(item.clip.duration_seconds));
    time.prepend(icon('clock'));
    list.push(time);
  }
  if (mode === 'details') list.push(node('span','',date(item.posted_at)));
  return list;
}
function setSlide(index) {
  slide = (index + featured.length) % featured.length;
  const item = featured[slide];
  $('cover').replaceChildren(imageFor(item,true));
  $('featureTitle').textContent = highlights.get(item.id);
  $('featureInfo').replaceChildren(...meta(item,'hero'));
  $('watch').href = item.original_post_url;
  $('prompt').href = item.prompt.page_url;
  [...$('dots').children].forEach((btn,i) => pressed(btn,i === slide));
}
$('prev').onclick = () => setSlide(slide-1);
$('next').onclick = () => setSlide(slide+1);

let noticeTimer;
function announce(text) {
  clearTimeout(noticeTimer);
  const notice = $('notice');
  ($('details').open ? $('details') : document.body).append(notice);
  notice.textContent = text;
  notice.hidden = false;
  noticeTimer = setTimeout(() => { notice.hidden = true; },2100);
}
function configureMark(button,item,withText = false) {
  const isSaved = saved.has(item.id);
  const label = isSaved ? 'Bỏ lưu' : 'Lưu';
  pressed(button,isSaved);
  button.setAttribute('aria-label',label + ' ' + item.title.en);
  button.title = label;
  if (withText) {
    button.replaceChildren(icon('bookmark'),isSaved ? 'Đã lưu' : 'Lưu');
    button.classList.toggle('saved-icon',isSaved);
  }
  button.onclick = () => {
    if (isSaved) saved.delete(item.id); else saved.add(item.id);
    let text = isSaved ? 'Đã bỏ lưu' : 'Đã lưu trên trình duyệt này';
    try { localStorage.setItem(key,JSON.stringify([...saved])); }
    catch { text = 'Trình duyệt chỉ lưu được thay đổi trong phiên này'; }
    configureMark(button,item,withText);
    if (savedOnly) refresh(true);
    else if (withText) {
      const mark = $('card-' + item.id)?.querySelector('.mark');
      if (mark) configureMark(mark,item);
    }
    announce(text);
  };
}
function card(item) {
  const el = $('videoCard').content.firstElementChild.cloneNode(true);
  el.id = 'card-' + item.id;
  const thumb = el.querySelector('.thumb');
  thumb.append(imageFor(item), node('span','time',duration(item.clip.duration_seconds)));
  if (item.prompt) {
    const badge = node('span','badge','Prompt');
    badge.prepend(icon('terminal'));
    thumb.append(badge);
  }
  el.querySelector('.name').textContent = item.title.en;
  el.querySelector('.inspect').onclick = () => openDetails(item);
  el.querySelector('.meta').append(...meta(item,'card'));
  configureMark(el.querySelector('.mark'),item);
  return el;
}

function openDetails(item) {
  const preview = external(item.original_post_url,'','preview');
  preview.setAttribute('aria-label','Xem video gốc trên X');
  const play = node('span','circle');
  play.append(icon('play'));
  preview.append(imageFor(item,true),play);
  const body = node('div','detail-copy');
  const title = node('h2','',item.title.en);
  title.id = 'detailTitle';
  const info = node('div','meta');
  info.append(...meta(item,'details'));
  body.append(node('div','eyebrow',categories[item.category]),title,info);
  if (item.tools_reported.length) body.append(node('p','','Công cụ · ' + item.tools_reported.join(', ')));
  if (item.compared_with.length) body.append(node('p','','So sánh với ' + item.compared_with.map(k => models[k] || k).join(', ')));
  const actions = node('div','actions');
  const watch = external(item.original_post_url,'Xem trên X','btn hot');
  watch.prepend(icon('play'));
  actions.append(watch);
  if (item.prompt) {
    const prompt = external(item.prompt.page_url,'Xem prompt','btn subtle');
    prompt.prepend(icon('terminal'));
    actions.append(prompt);
  }
  const mark = node('button','btn subtle');
  configureMark(mark,item,true);
  actions.append(mark);
  body.append(actions);
  const sources = node('div','sources');
  if (item.prompt) {
    const copy = node('button','','Sao chép link prompt');
    copy.prepend(icon('copy'));
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(item.prompt.page_url);
        announce('Đã sao chép link prompt');
      } catch {
        window.prompt('Sao chép đường dẫn này',item.prompt.page_url);
      }
    };
    sources.append(node('span','',item.prompt.kind === 'full' ? 'Prompt đầy đủ' : 'Prompt ngắn'),copy);
    if (item.prompt.source_url) sources.append(external(item.prompt.source_url,'Nguồn prompt ↗'));
  }
  for (const url of item.resources) {
    if (/^https:\/\//i.test(url)) sources.append(external(url,'Tài nguyên từ tác giả ↗'));
  }
  if (sources.childElementCount) body.append(sources);
  $('detailBody').replaceChildren(preview,body);
  $('details').showModal();
  $('details').scrollTop = 0;
}
$('close').onclick = () => $('details').close();
$('details').onclick = e => { if (e.target === $('details')) $('details').close(); };

const sorts = {
  picked:(a,b) => (rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity) || b.views - a.views,
  views:(a,b) => b.views - a.views,
  likes:(a,b) => b.likes - a.likes,
  latest:(a,b) => b.posted_at.localeCompare(a.posted_at)
};
function addBatch(size = 24) {
  const next = results.slice(shown,shown+size);
  $('grid').append(...next.map(card));
  shown += next.length;
  $('more').hidden = shown >= results.length;
}
function refresh(keepBatch = false) {
  if (!catalog.length) return;
  const search = plain($('search').value.trim());
  const terms = Object.values(categories).some(label => plain(label) === search) ? [search] : search.split(/\s+/);
  const kind = $('kind').value, rival = $('rival').value;
  const needsPrompt = $('withPrompt').checked;
  results = catalog.filter(item => (!savedOnly || saved.has(item.id)) &&
    (active === 'all' || item.category === active) &&
    (!needsPrompt || item.prompt) && (!kind || item.prompt?.kind === kind) &&
    (!rival || (rival === 'any' ? item.compared_with.length : item.compared_with.includes(rival))) &&
    terms.every(term => item.search.includes(term))
  ).sort(sorts[$('order').value]);
  $('hero').hidden = savedOnly || !!search || !featured.length || active !== 'all' || !!kind || !!rival || needsPrompt;
  $('heading').textContent = savedOnly ? 'Video đã lưu' : search ? 'Kết quả tìm kiếm' : 'Thư viện video';
  $('count').textContent = format.format(results.length);
  $('count').setAttribute('aria-label',format.format(results.length) + ' video');
  document.querySelector('.open-filter').classList.toggle('active',!!(rival || kind));
  for (const btn of $('tags').children) pressed(btn,btn.dataset.key === active);
  pressed($('explore'),!savedOnly);
  pressed($('saved'),savedOnly);
  $('grid').replaceChildren();
  const size = keepBatch ? Math.max(shown,24) : 24;
  shown = 0;
  addBatch(size);
  if ($('filters').matches(':popover-open')) positionFilters();
  $('grid').setAttribute('aria-busy','false');
  $('state').hidden = !!results.length;
  if (!results.length) {
    const empty = savedOnly && !saved.size;
    $('message').textContent = empty ? 'Nhấn biểu tượng đánh dấu trên video để lưu vào trình duyệt này.' : 'Không có video phù hợp với tìm kiếm và bộ lọc hiện tại.';
    $('reset').hidden = false;
    $('reset').textContent = empty ? 'Khám phá video' : 'Xóa tìm kiếm và bộ lọc';
    $('reset').onclick = () => reset(!empty && savedOnly);
  }
}
function reset(toSaved) {
  savedOnly = toSaved;
  active = 'all';
  $('search').value = $('kind').value = $('rival').value = '';
  $('withPrompt').checked = false;
  $('order').value = 'picked';
  $('tags').scrollLeft = 0;
  refresh();
  window.scrollTo(0,0);
}
for (const [id,title] of Object.entries(categories)) {
  const btn = node('button','',title);
  btn.dataset.key = id;
  btn.prepend(icon(id));
  btn.onclick = () => {
    active = id;
    refresh();
    btn.scrollIntoView({block:'nearest',inline:'nearest'});
  };
  $('tags').append(btn);
}
for (const [key,name] of Object.entries(models)) $('rival').add(new Option(name,key));
$('more').onclick = () => {
  const first = shown;
  addBatch();
  $('grid').children[first]?.querySelector('.inspect').focus({preventScroll:true});
};
$('explore').onclick = () => reset(false);
$('saved').onclick = () => reset(true);
$('search').oninput = () => refresh();
$('order').onchange = $('rival').onchange = () => refresh();
$('withPrompt').onchange = () => {
  if (!$('withPrompt').checked) $('kind').value = '';
  refresh();
};
$('kind').onchange = () => {
  $('withPrompt').checked = !!$('kind').value;
  refresh();
};
$('clearAdvanced').onclick = () => {
  if ($('kind').value) $('withPrompt').checked = false;
  $('kind').value = $('rival').value = '';
  refresh();
};
function positionFilters() {
  const rect = document.querySelector('.open-filter').getBoundingClientRect();
  const filter = $('filters');
  filter.style.right = Math.max(4,innerWidth-rect.right) + 'px';
  filter.style.top = Math.max(6,Math.min(rect.bottom+8,innerHeight-filter.offsetHeight-10)) + 'px';
}
$('filters').addEventListener('toggle', () => {
  if ($('filters').matches(':popover-open')) positionFilters();
});
window.addEventListener('resize',positionFilters);
document.addEventListener('keydown',e => {
  if (e.key === '/' && !e.ctrlKey && !e.altKey && !e.metaKey && !$('details').open && e.target !== $('search')) {
    e.preventDefault();
    $('search').focus();
  }
});

async function load() {
  const response = await fetch('./cases.json');
  if (!response.ok) throw Error('HTTP ' + response.status);
  const data = await response.json();
  catalog = data.cases.map(item => {
    const clip = item.media.find(m => m.type === 'video' || m.type === 'gif');
    if (!clip || !Object.hasOwn(categories,item.category) || !item.original_post_url.startsWith('https://x.com/')) return null;
    if (item.prompt && !item.prompt.page_url?.startsWith('https://jasonzhu.ai/')) item.prompt = null;
    if (item.prompt?.source_url && !item.prompt.source_url.startsWith('https://')) item.prompt.source_url = null;
    const search = plain([item.title.en,item.title.zh,'@'+item.creator.handle,item.creator.name,item.id,
      categories[item.category],highlights.get(item.id),...item.tools_reported,...item.compared_with].join(' '));
    return {...item,clip,search};
  }).filter(Boolean);
  if (!catalog.length) throw Error('Empty collection');
  featured = [...highlights.keys()].map(id => catalog.find(x => x.id === id && x.prompt)).filter(Boolean);
  featured.forEach((item,index) => {
    const dot = node('button');
    dot.setAttribute('aria-label',item.title.en);
    dot.onclick = () => setSlide(index);
    $('dots').append(dot);
  });
  if (featured.length) setSlide(0);
  $('date').textContent = ' · ' + date(data.updated_at);
  refresh();
}
load().catch(error => {
  console.error(error);
  $('grid').setAttribute('aria-busy','false');
  $('message').textContent = 'Chưa tải được thư viện. Vui lòng kiểm tra kết nối.';
  $('reset').hidden = false;
  $('reset').textContent = 'Thử lại';
  $('reset').onclick = () => location.reload();
});
