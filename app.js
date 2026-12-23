const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rand = n => 'R' + String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const ILSE = '27820655738';
const intl = n => '27' + n.replace(/\s/g, '').slice(1);
const wa = (num, text) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
const openWa = text => window.open(wa(ILSE, text), '_blank', 'noopener');
const priceLabel = p => p.prices ? Object.values(p.prices).map(rand).join(' to ') : rand(p.price);

document.querySelectorAll('[data-m]').forEach(e => { e.src = MEDIA + e.dataset.m; });

// Hero rebounder: 36 bungee cords between the frame and the mat
const CORDS = Array.from({ length: 36 }, (_, i) => {
  const at = (r, d) => { const a = (i * 10 + d) * Math.PI / 180; return `${(300 + r * Math.cos(a)).toFixed(1)} ${(300 + r * Math.sin(a)).toFixed(1)}`; };
  return `<path d="M${at(220, -2.5)}L${at(284, 0)}L${at(220, 2.5)}"/>`;
}).join('');
$('#cords').innerHTML = CORDS;
const ring = $('#ring');
const bounce = () => { ring.classList.remove('go'); void ring.offsetWidth; ring.classList.add('go'); };
ring.onclick = bounce;
setTimeout(bounce, 600);

function chips(el, names, pick) {
  el.innerHTML = names.map((n, i) => `<button type="button" aria-pressed="${!i}">${n}</button>`).join('');
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    el.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    pick(b.textContent);
  };
}

// Studios
let area = 'All studios', showAll = false;
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function drawStudios() {
  const q = plain($('#q').value.trim());
  const hits = STUDIOS.filter(s => (area === 'All studios' || s.area.includes(area)) && plain([s.name, s.place, ...s.area, ...s.maps.flat()].join(' ')).includes(q));
  $('#found').textContent = hits.length ? `${hits.length} ${hits.length === 1 ? 'studio owner' : 'studio owners'}` : 'No studio matches that search. Try a nearby suburb, or message Ilse to ask about your area.';
  const short = !showAll && !q && area === 'All studios';
  $('#more').hidden = !short; $('#more').textContent = `Show all ${hits.length} studio owners`;
  $('#studioList').innerHTML = (short ? hits.slice(0, 12) : hits).map(s => `<li><button class="coach" type="button" data-s="${STUDIOS.indexOf(s)}"><img loading="lazy" src="${MEDIA + s.img}" alt="" width="367" height="367"><b>${esc(s.name)}</b><span>${esc(s.place)}</span></button></li>`).join('');
}
chips($('#areas'), ['All studios', 'East Rand', 'Johannesburg', 'Pretoria', 'Further afield'], n => { area = n; drawStudios(); });
$('#q').oninput = drawStudios;
$('#more').onclick = () => { showAll = true; drawStudios(); };
drawStudios();

// Shop
const CATS = { Everything: null, Apparel: 'apparel', Rebounders: 'rebounders', 'Pre and post-workout': 'supplements', Accessories: 'accessories' };
const card = p => `<article class="item"><button class="pic" type="button" data-p="${p.id}" aria-label="View ${esc(p.name)}"><img loading="lazy" src="${MEDIA + p.img}" alt="">${p.img2 ? `<img class="alt" loading="lazy" src="${MEDIA + p.img2}" alt="">` : ''}</button>
  <h3>${esc(p.name)}</h3><p class="price">${priceLabel(p)}</p>
  <button class="btn ghost" type="button" ${p.opts ? 'data-p' : 'data-add'}="${p.id}">${p.opts ? 'Choose options' : 'Add to cart'}</button></article>`;
const drawShop = cat => { $('#shopList').innerHTML = PRODUCTS.filter(p => cat ? p.cat === cat : p.cat !== 'online').map(card).join(''); };
chips($('#cats'), Object.keys(CATS), n => drawShop(CATS[n]));
drawShop(null);
$('#onlineList').innerHTML = PRODUCTS.filter(p => p.cat === 'online').map(card).join('');

const GEAR = [['Round Rebounder', '2022/09/9.png'], ['Cup Holder', '2022/09/8.png'], ['Foldable Rebounder', '2023/04/7-copy.png'], ['Travel Bag', '2022/09/6.png']];
$('#gear').innerHTML = GEAR.map(([n, i]) => `<li><img loading="lazy" src="${MEDIA + i}" alt="" width="500" height="500"><b>${n}</b><br><a target="_blank" rel="noopener" aria-label="Enquire about ${n}" href="${wa(ILSE, `Hi Ilse, please send me more information about the ${n}.`)}">Enquire</a></li>`).join('');

// Pop-out frame: flies out of whatever was clicked, tilts with the mouse, and drops back on close
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const pop = $('#pop');
let popFrom;
function flight() {
  const a = popFrom.getBoundingClientRect(), b = pop.firstElementChild.getBoundingClientRect();
  return `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${Math.max(.12, a.width / b.width)})`;
}
function openPop(from, cls, html) {
  popFrom = from.closest('.item')?.querySelector('.pic') || from.querySelector('img') || from;
  pop.innerHTML = `<div class="pop ${cls}"><button class="x" type="button" data-close aria-label="Close">×</button>${html}</div>`;
  pop.showModal(); pop.scrollTop = 0;
  if (calm.matches) return;
  pop.firstElementChild.animate([
    { transform: flight() + ' rotateY(-75deg)', opacity: .3 },
    { transform: 'scale(1.05) rotateX(5deg) rotateY(13deg)', opacity: 1, offset: .62 },
    { transform: 'rotateY(-4deg)', offset: .84 },
    { transform: 'none' }], { duration: 720, easing: 'cubic-bezier(.25,.7,.3,1)' });
}
function closePop() {
  if (!pop.open || pop.dataset.closing) return;
  if (calm.matches || !popFrom.isConnected) return pop.close();
  pop.dataset.closing = 1;
  const done = () => { delete pop.dataset.closing; pop.close(); };
  pop.firstElementChild.animate([{ transform: 'none', opacity: 1 }, { transform: flight() + ' rotateY(-60deg)', opacity: 0 }], { duration: 260, easing: 'ease-in', fill: 'forwards' }).finished.then(done, done);
}
pop.addEventListener('cancel', e => { e.preventDefault(); closePop(); });
if (matchMedia('(hover: hover) and (pointer: fine)').matches) pop.addEventListener('pointermove', e => {
  if (calm.matches) return;
  const s = pop.firstElementChild.style;
  s.setProperty('--ry', ((e.clientX / innerWidth - .5) * 12).toFixed(2) + 'deg');
  s.setProperty('--rx', ((.5 - e.clientY / innerHeight) * 9).toFixed(2) + 'deg');
});

function showProduct(p, from) {
  openPop(from, '', `<div class="pop-pic"><img src="${MEDIA + p.img}" alt="${esc(p.name)}"></div><div class="pop-body">
    <h2 id="pName">${esc(p.name)}</h2><p class="price">${priceLabel(p)}</p>${p.text ? `<p>${esc(p.text)}</p>` : ''}${p.list ? `<ul>${p.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    <form>${Object.entries(p.opts || {}).map(([k, v]) => `<label>${k}<select name="${k}" required><option value="">Choose</option>${v.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`).join('')}
    <button class="btn">Add to cart</button></form></div>`);
  const f = pop.querySelector('form');
  f.onchange = e => {
    if (p.prices) pop.querySelector('.price').textContent = p.prices[e.target.value] ? rand(p.prices[e.target.value]) : priceLabel(p);
    if (p.imgs) pop.querySelector('.pop-pic img').src = MEDIA + (p.imgs[e.target.value] || p.img);
  };
  f.onsubmit = e => { e.preventDefault(); add(p, Object.values(Object.fromEntries(new FormData(f)))); closePop(); };
}

function showCoach(s, from) {
  openPop(from, 'who', `<div class="pop-pic"><svg viewBox="0 0 600 600" aria-hidden="true"><circle class="frame side" cx="306" cy="311" r="286"/><circle class="frame side" cx="303" cy="306" r="286"/>${CORDS}<circle class="frame" cx="300" cy="300" r="286"/></svg><img src="${MEDIA + s.img}" alt="${esc(s.name)}"></div><div class="pop-body">
    <h2 id="pName">${esc(s.name)}</h2><p class="price">${esc(s.place)}</p>
    ${s.phones.map(([n, who]) => `${who ? `<h4>${who}</h4>` : ''}<div class="call"><a class="btn" target="_blank" rel="noopener" href="${wa(intl(n), `Hi ${who || s.name}, I would like to book a rebounding class.`)}">Book on WhatsApp</a><a class="btn ghost" href="tel:+${intl(n)}">${n}</a></div>`).join('')}
    <h4>Get directions</h4><div class="maps">${s.maps.map(([l, u]) => `<a target="_blank" rel="noopener" href="${esc(u)}">${l || esc(s.place)}</a>`).join('')}</div></div>`);
}

// Cart, remembered on this device
const KEY = 'ja_demo_cart';
let cart = [];
try { cart = (JSON.parse(localStorage.getItem(KEY)) || []).filter(l => PRODUCTS.some(p => p.id === l.id)); } catch (e) {}
const prod = l => PRODUCTS.find(p => p.id === l.id);
const cost = l => { const p = prod(l); return p.prices ? p.prices[l.pick[0]] : p.price; };
function saveCart() {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
  const n = cart.reduce((t, l) => t + l.qty, 0);
  $('#count').textContent = n; $('#count').hidden = !n;
}
function add(p, pick = []) {
  const l = cart.find(x => x.id === p.id && x.pick.join() === pick.join());
  if (l) l.qty++; else cart.push({ id: p.id, pick, qty: 1 });
  saveCart(); toast(`${p.name} added to cart`);
}
const label = l => prod(l).name + (l.pick.length ? ` (${l.pick.join(', ')})` : '');
const total = () => cart.reduce((t, l) => t + cost(l) * l.qty, 0);
function drawCart() {
  $('#cart').innerHTML = `<div class="cartin"><button class="x" type="button" data-close aria-label="Close cart">×</button><h2 id="cName">Your cart</h2>` + (cart.length ? `<ul>${cart.map((l, i) => `<li class="line"><img src="${MEDIA + prod(l).img}" alt="" width="68" height="68"><div><p><b>${esc(prod(l).name)}</b></p>${l.pick.length ? `<p class="mute">${esc(l.pick.join(', '))}</p>` : ''}
    <div class="qty"><button type="button" data-q="${i},-1" aria-label="One less">−</button><b>${l.qty}</b><button type="button" data-q="${i},1" aria-label="One more">+</button></div></div><b>${rand(cost(l) * l.qty)}</b></li>`).join('')}</ul>
    <p class="total"><span>Total</span><span>${rand(total())}</span></p><button class="btn" type="button" data-order>Send order on WhatsApp</button>
    <small>Collect your order, or arrange your own courier. Jump-Aholics does not deliver.</small></div>`
    : `<p style="margin-top:1.5rem">Your cart is empty. Add a rebounder, some gear or an online class and it will show here.</p></div>`);
}

const shut = d => d === pop ? closePop() : d.close();
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (t) {
    const d = t.dataset;
    if (d.p) showProduct(PRODUCTS.find(p => p.id === d.p), t);
    if (d.s) showCoach(STUDIOS[d.s], t);
    if ('menu' in d) $('#menu').showModal();
    if (d.add) add(PRODUCTS.find(p => p.id === d.add));
    if ('cart' in d) { drawCart(); $('#cart').showModal(); }
    if ('close' in d) shut(t.closest('dialog'));
    if (d.q) { const [i, n] = d.q.split(',').map(Number); cart[i].qty += n; if (cart[i].qty < 1) cart.splice(i, 1); saveCart(); drawCart(); }
    if ('order' in d) openWa(`Hi Ilse, I would like to order:\n${cart.map(l => `${l.qty} x ${label(l)}: ${rand(cost(l) * l.qty)}`).join('\n')}\nTotal: ${rand(total())}`);
  } else if (e.target.tagName === 'DIALOG') shut(e.target);
});
let timer;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(timer); timer = setTimeout(() => t.classList.remove('show'), 2200); }
saveCart();

// Contact form opens WhatsApp or the visitor's email app
$('#form').onsubmit = e => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(e.target));
  const text = [v.msg, '', v.name, v.email, v.cell].filter((x, i) => x || i === 1).join('\n');
  if (e.submitter && e.submitter.value === 'mail') location.href = `mailto:info@jumpaholics.co.za?subject=${encodeURIComponent('Website enquiry from ' + v.name)}&body=${encodeURIComponent(text)}`;
  else openWa(text);
};

// Pages: one shows at a time, and moving between them flips the slide over in 3D
const PAGES = [...document.querySelectorAll('.page')];
const main = $('#main');
$('#menu').innerHTML = `<div class="cartin"><button class="x" type="button" data-close aria-label="Close menu">×</button><h2>All pages</h2><nav style="margin-top:1rem">${PAGES.map(p => `<a href="#${p.id}">${p.dataset.title}</a>`).join('')}</nav></div>`;
$('#menu').onclick = e => { if (e.target.closest('a')) $('#menu').close(); };
PAGES.forEach((p, i) => {
  const link = (q, word) => q ? `<a class="${word.toLowerCase()}" href="#${q.id}"><small>${word}</small>${q.dataset.title}</a>` : '';
  p.insertAdjacentHTML('beforeend', `<nav class="pager wrap" aria-label="Previous and next page">${link(PAGES[i - 1], 'Previous')}${link(PAGES[i + 1], 'Next')}</nav>`);
});
const navs = document.querySelectorAll('.links a,.tabs a,#menu a');
let page, settle;
function go(next, first) {
  if (settle) settle();
  if (next === page) return scrollTo(0, 0);
  const prev = page, y = scrollY; page = next;
  navs.forEach(a => { const on = a.hash === '#' + next.id; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  document.title = (next.id === 'home' ? 'Rebounding classes, studios and gear' : next.dataset.title) + ' | Jump-Aholics SA';
  next.classList.add('on');
  if (prev) prev.querySelectorAll('video').forEach(v => v.pause());
  const land = () => { if (prev) prev.classList.remove('on'); scrollTo(0, 0); if (!first) { const h = next.querySelector('h1,h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); } };
  if (!prev || calm.matches) return land();
  main.style.setProperty('--top', $('.top').offsetHeight + 'px');
  main.classList.add('flip');
  prev.scrollTop = y; next.scrollTop = 0;
  const way = PAGES.indexOf(next) > PAGES.indexOf(prev) ? 1 : -1;
  const turn = (el, from, to) => el.animate([0, .5, 1].map(t => ({ transform: `scale(${t === .5 ? .78 : 1}) rotateY(${from + (to - from) * t}deg)`, filter: `brightness(${t === .5 ? .55 : 1})` })), { duration: 850, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'both' });
  const runs = [turn(prev, 0, -180 * way), turn(next, 180 * way, 0)];
  settle = () => { settle = null; runs.forEach(r => r.cancel()); main.classList.remove('flip'); prev.scrollTop = 0; land(); };
  const mine = settle;
  runs[1].onfinish = () => { if (settle === mine) settle(); };
}
const route = first => { const p = PAGES.find(x => '#' + x.id === location.hash); if (p || first) go(p || PAGES[0], first); };
history.scrollRestoration = 'manual';
addEventListener('hashchange', () => { if (pop.open) pop.close(); route(); });
route(true);
