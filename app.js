const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rand = n => 'R' + String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const ILSE = '27820655738';
const intl = n => '27' + n.replace(/\s/g, '').slice(1);
const wa = (num, text) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
const openWa = text => window.open(wa(ILSE, text), '_blank', 'noopener');
const priceLabel = p => p.prices ? Object.values(p.prices).map(rand).join(' to ') : rand(p.price);

document.querySelectorAll('[data-m]').forEach(e => { e.src = MEDIA + e.dataset.m; });
document.querySelectorAll('[data-wa]').forEach(b => b.onclick = () => openWa(b.dataset.wa));

// Hero rebounder: 36 bungee cords between the frame and the mat
$('#cords').innerHTML = Array.from({ length: 36 }, (_, i) => {
  const at = (r, d) => { const a = (i * 10 + d) * Math.PI / 180; return `${(300 + r * Math.cos(a)).toFixed(1)} ${(300 + r * Math.sin(a)).toFixed(1)}`; };
  return `<path d="M${at(220, -2.5)}L${at(284, 0)}L${at(220, 2.5)}"/>`;
}).join('');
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
  $('#studioList').innerHTML = (short ? hits.slice(0, 9) : hits).map(s => `<li><img loading="lazy" src="${MEDIA + s.img}" alt="${esc(s.name)}" width="104" height="104"><div>
    <h3>${esc(s.name)}</h3><p>${esc(s.place)}</p>
    ${s.phones.map(([n, who]) => `<div class="row"><a href="tel:+${intl(n)}">${n}</a><a class="wa" target="_blank" rel="noopener" href="${wa(intl(n), `Hi ${who || s.name}, I would like to book a rebounding class.`)}">WhatsApp${who ? ' ' + who : ''}</a></div>`).join('')}
    <div class="row">${s.maps.map(([l, u]) => `<a target="_blank" rel="noopener" href="${esc(u)}">${l ? 'Map: ' + l : 'Directions'}</a>`).join('')}</div></div></li>`).join('');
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
$('#gear').innerHTML = GEAR.map(([n, i]) => `<li><img loading="lazy" src="${MEDIA + i}" alt="" width="500" height="500"><b>${n}</b><br><button type="button" data-gear="${n}" aria-label="Enquire about ${n}">Enquire</button></li>`).join('');

function showProduct(p) {
  const d = $('#product');
  d.innerHTML = `<button class="x" type="button" data-close aria-label="Close">×</button><form class="pd"><img src="${MEDIA + p.img}" alt="${esc(p.name)}"><div>
    <h2 id="pName">${esc(p.name)}</h2><p class="price">${priceLabel(p)}</p>${p.text ? `<p>${esc(p.text)}</p>` : ''}${p.list ? `<ul>${p.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    ${Object.entries(p.opts || {}).map(([k, v]) => `<label>${k}<select name="${k}" required><option value="">Choose</option>${v.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`).join('')}
    <button class="btn">Add to cart</button></div></form>`;
  const f = d.querySelector('form');
  f.onchange = e => {
    if (p.prices) f.querySelector('.price').textContent = p.prices[e.target.value] ? rand(p.prices[e.target.value]) : priceLabel(p);
    if (p.imgs) f.querySelector('img').src = MEDIA + (p.imgs[e.target.value] || p.img);
  };
  f.onsubmit = e => { e.preventDefault(); add(p, Object.values(Object.fromEntries(new FormData(f)))); d.close(); };
  d.showModal();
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

document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (t) {
    const d = t.dataset;
    if (d.p) showProduct(PRODUCTS.find(p => p.id === d.p));
    if (d.add) add(PRODUCTS.find(p => p.id === d.add));
    if (d.gear) openWa(`Hi Ilse, please send me more information about the ${d.gear}.`);
    if ('cart' in d) { drawCart(); $('#cart').showModal(); }
    if ('close' in d) t.closest('dialog').close();
    if (d.q) { const [i, n] = d.q.split(',').map(Number); cart[i].qty += n; if (cart[i].qty < 1) cart.splice(i, 1); saveCart(); drawCart(); }
    if ('order' in d) openWa(`Hi Ilse, I would like to order:\n${cart.map(l => `${l.qty} x ${label(l)}: ${rand(cost(l) * l.qty)}`).join('\n')}\nTotal: ${rand(total())}`);
  } else if (e.target.tagName === 'DIALOG') e.target.close();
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

// Highlight the section in view
const navs = [...document.querySelectorAll('.links a,.tabs a')];
const seen = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) navs.forEach(a => a.classList.toggle('on', a.hash === '#' + x.target.id)); }), { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('main>section').forEach(s => seen.observe(s));
