const $ = (s) => document.querySelector(s);
const h = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
};
const title = (v) => `${v.brand} ${v.model} ${v.engine}`;
const fmt = (n) => n.toLocaleString('tr-TR') + ' ₺';
const cons = (k) => (v) => (v.consumption && v.consumption[k]) || 'Veri yok';
const SPECS = [
  ['Fiyat', (v) => fmt(v.price)], ['Motor', (v) => v.engine], ['Motor hacmi', (v) => (v.cc ? v.cc + ' cc' : '—')], ['Yıl', (v) => v.year], ['Yakıt', (v) => v.fuel],
  ['Güç', (v) => v.hp + ' hp'], ['Tüketim, şehir içi', cons('city')], ['Tüketim, şehir dışı', cons('highway')], ['Tüketim, karma', cons('combined')], ['Koltuk', (v) => v.seats]
];
const BEST = { Fiyat: { key: 'price', low: true }, 'Güç': { key: 'hp', low: false } };
let cars = [];

async function load(box) {
  box.textContent = 'Araçlar yükleniyor…';
  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error(res.status);
    cars = await res.json();
    box.textContent = '';
    renderTray();
    return true;
  } catch (err) {
    box.className += ' error';
    box.textContent = 'Araçlar yüklenemedi. Siteyi Live Server ile aç veya sayfayı yenile.'; fileModeNotice(box);
    return false;
  }
}

function toggle(key, id, max = 99) {
  let list = store.get(key, []);
  if (list.includes(id)) list = list.filter((x) => x !== id);
  else { list.push(id); if (list.length > max) list.shift(); }
  store.set(key, list);
  return list;
}

const painters = new Set();
const syncButtons = () => painters.forEach((p) => p());

function listButton(key, v, onText, offText, max, onChange) {
  const b = h('button', 'btn ghost');
  b.type = 'button';
  const paint = () => {
    const on = store.get(key, []).includes(v.id);
    b.textContent = on ? onText : offText;
    b.setAttribute('aria-pressed', on);
  };
  b.addEventListener('click', () => { toggle(key, v.id, max); syncButtons(); if (onChange) onChange(); });
  painters.add(paint);
  paint();
  return b;
}
const favBtn = (v, cb) => listButton('autohub-favs', v, 'Favorilerde', 'Favoriye ekle', 99, cb);
const cmpBtn = (v) => listButton('autohub-cmp', v, 'Karşılaştırmada', 'Karşılaştır', 2, () => renderTray());

function renderTray() {
  if (document.body.dataset.page === 'compare') return;
  let tray = $('#tray');
  const ids = store.get('autohub-cmp', []).filter((id) => cars.some((c) => c.id === id));
  if (!ids.length) {
    if (tray) tray.remove();
    document.body.classList.remove('has-tray');
    return;
  }
  if (!tray) {
    tray = h('aside', 'tray');
    tray.id = 'tray';
    tray.setAttribute('aria-label', 'Karşılaştırma şeridi');
    document.body.append(tray);
  }
  document.body.classList.add('has-tray');
  const slots = [0, 1].map((i) => {
    const v = cars.find((c) => c.id === ids[i]);
    if (!v) return h('span', 'slot empty', `${i + 1}. araç seçilmedi`);
    const slot = h('span', 'slot');
    const x = h('button', 'icon-btn', '×');
    x.type = 'button';
    x.setAttribute('aria-label', `${title(v)} aracını kaldır`);
    x.addEventListener('click', () => { toggle('autohub-cmp', v.id); syncButtons(); renderTray(); });
    slot.append(h('span', '', title(v)), x);
    return slot;
  });
  const ready = ids.length === 2;
  const go = h(ready ? 'a' : 'button', 'btn', 'Karşılaştır');
  if (ready) go.href = 'karsilastir.html';
  else go.disabled = true;
  const clear = h('button', 'btn ghost', 'Temizle');
  clear.type = 'button';
  clear.addEventListener('click', () => { store.set('autohub-cmp', []); syncButtons(); renderTray(); });
  tray.replaceChildren(h('strong', '', 'Karşılaştırma'), ...slots, go, clear);
}

function thumb(v, alt = `${v.brand} logosu`) {
  const box = h('div', 'thumb');
  const img = document.createElement('img');
  img.alt = alt;
  const slug = v.brand.toLowerCase().replace(/[^a-z]/g, '');
  const sources = [`img/logos/${slug}.png`, `img/logos/${slug}.svg`];
  let step = 0;
  const next = () => { if (step < sources.length) img.src = sources[step++]; };
  img.addEventListener('error', next);
  box.append(img);
  next();
  return box;
}

function card(v, onChange) {
  const c = h('article', 'card');
  const detail = h('a', 'btn', 'Detay');
  detail.href = `arac.html?id=${v.id}`;
  const actions = h('div', 'actions');
  actions.append(detail, favBtn(v, onChange), cmpBtn(v));
  c.append(thumb(v), h('h3', '', title(v)),
    h('p', 'meta', `${v.year}, ${v.fuel}, ${v.hp} hp`), h('p', 'price', fmt(v.price)), actions);
  return c;
}

function renderCards(grid, list, emptyText, onChange) {
  if (!list.length) {
    grid.replaceChildren(h('p', 'empty', emptyText));
    return;
  }
  grid.replaceChildren(...list.map((v) => card(v, onChange)));
}

function groupCars(list) {
  const map = new Map();
  list.forEach((v) => {
    const key = `${v.brand} ${v.model}`;
    if (!map.has(key)) map.set(key, { name: key, color: v.color, variants: [] });
    map.get(key).variants.push(v);
  });
  return [...map.values()];
}
const minPrice = (g) => Math.min(...g.variants.map((v) => v.price));
const maxPower = (g) => Math.max(...g.variants.map((v) => v.hp));

const sorters = {
  'price-asc': (a, b) => minPrice(a) - minPrice(b),
  'price-desc': (a, b) => minPrice(b) - minPrice(a),
  'hp-desc': (a, b) => maxPower(b) - maxPower(a)
};
const uniq = (a) => [...new Set(a)].sort();
const fillSelect = (sel, vals, label) => sel.replaceChildren(new Option(label, ''), ...vals.map((v) => new Option(v, v)));

function groupCard(g) {
  const c = h('article', 'card model-card');
  const first = g.variants[0];
  const fuels = uniq(g.variants.map((v) => v.fuel)).join(', ');
  const powers = `${Math.min(...g.variants.map((v) => v.hp))}-${maxPower(g)} hp`;
  const open = h('a', 'btn', 'Motorları gör');
  open.href = `arac.html?id=${first.id}`;
  const actions = h('div', 'actions');
  actions.append(open);
  c.append(h('h3', '', first.model), h('p', 'meta', `${g.variants.length} motor seçeneği, ${fuels}`),
    h('p', 'meta', powers), h('p', 'price', `${fmt(minPrice(g))} ve üzeri`), actions);
  return c;
}

function brandCard(name, list) {
  const c = h('article', 'card brand-card');
  const models = new Set(list.map((v) => v.model)).size;
  const url = `modeller.html?brand=${encodeURIComponent(name)}`;
  const open = h('a', 'btn', 'Modelleri gör');
  open.href = url;
  const actions = h('div', 'actions');
  actions.append(open);
  c.append(thumb(list[0]), h('h3', '', name), h('p', 'meta', `${models} model, ${list.length} motor seçeneği`), actions);
  c.addEventListener('click', (e) => { if (e.target !== open) location.href = url; });
  return c;
}

async function initList() {
  const grid = $('#grid');
  if (!(await load(grid))) return;
  const [q, fuel] = ['#q', '#fuel'].map($);
  fillSelect(fuel, uniq(cars.map((c) => c.fuel)), 'Tüm yakıtlar');
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    const list = cars.filter((c) => (!fuel.value || c.fuel === fuel.value) && c.brand.toLowerCase().includes(s));
    const names = uniq(list.map((c) => c.brand));
    grid.replaceChildren(...(names.length
      ? names.map((n) => brandCard(n, list.filter((c) => c.brand === n)))
      : [h('p', 'empty', 'Bu filtrelere uyan marka yok.')]));
    $('#count').textContent = `${names.length} marka bulundu`;
  };
  q.addEventListener('input', draw);
  fuel.addEventListener('change', draw);
  document.querySelector('.filters').addEventListener('submit', (e) => e.preventDefault());
  draw();
}

async function initModels() {
  const grid = $('#grid');
  if (!(await load(grid))) return;
  const brand = new URLSearchParams(location.search).get('brand');
  const mine = cars.filter((c) => c.brand === brand);
  if (!mine.length) { grid.className += ' error'; grid.textContent = 'Marka bulunamadı. Markalar sayfasına dön.'; return; }
  document.title = `${brand} modelleri - AutoHub`;
  $('#brandTitle').textContent = `${brand} modelleri`;
  const [q, model, fuel, sort] = ['#q', '#model', '#fuel', '#sort'].map($);
  fillSelect(model, uniq(mine.map((c) => c.model)), 'Tüm modeller');
  fillSelect(fuel, uniq(mine.map((c) => c.fuel)), 'Tüm yakıtlar');
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    const list = mine.filter((c) => (!model.value || c.model === model.value) && (!fuel.value || c.fuel === fuel.value)
      && title(c).toLowerCase().includes(s));
    const groups = groupCars(list);
    if (sorters[sort.value]) groups.sort(sorters[sort.value]);
    grid.replaceChildren(...(groups.length ? groups.map(groupCard) : [h('p', 'empty', 'Bu filtrelere uyan araç yok. Filtreleri değiştirmeyi dene.')]));
    $('#count').textContent = `${groups.length} model, ${list.length} motor seçeneği bulundu`;
  };
  [model, fuel, sort].forEach((x) => x.addEventListener('change', draw));
  q.addEventListener('input', draw);
  document.querySelector('.filters').addEventListener('submit', (e) => e.preventDefault());
  draw();
}

async function initDetail() {
  const box = $('#detail');
  if (!(await load(box))) return;
  const id = Number(new URLSearchParams(location.search).get('id'));
  const first = cars.find((c) => c.id === id);
  if (!first) { box.textContent = 'Araç bulunamadı. Listeye dönüp bir model seç.'; return; }
  const back = document.querySelector('.back');
  back.href = `modeller.html?brand=${encodeURIComponent(first.brand)}`;
  back.textContent = `${first.brand} modellerine dön`;
  const group = cars.filter((c) => c.brand === first.brand && c.model === first.model);
  const name = `${first.brand} ${first.model}`;
  const fuels = [...new Set(group.map((v) => v.fuel))];
  let fuelSel = '';
  let current = first;
  document.title = `${name} - AutoHub`;
  const fuelBar = h('div', 'chips');
  const engines = h('div', 'chips');
  const specs = h('div');
  const draw = () => {
    fuelBar.replaceChildren(...['Tümü', ...fuels].map((f) => {
      const val = f === 'Tümü' ? '' : f;
      const b = h('button', 'btn ghost', f);
      b.type = 'button';
      b.setAttribute('aria-pressed', val === fuelSel);
      b.addEventListener('click', () => {
        fuelSel = val;
        if (val && current.fuel !== val) current = group.find((v) => v.fuel === val);
        draw();
      });
      return b;
    }));
    const visible = group.filter((v) => !fuelSel || v.fuel === fuelSel);
    engines.replaceChildren(...visible.map((v) => {
      const b = h('button', 'btn ghost', `${v.engine}, ${v.hp} hp`);
      b.type = 'button';
      b.setAttribute('aria-pressed', v === current);
      b.addEventListener('click', () => { current = v; draw(); });
      return b;
    }));
    const dl = h('dl');
    SPECS.forEach(([k, fn]) => dl.append(h('dt', '', k), h('dd', '', fn(current))));
    const actions = h('div', 'actions');
    actions.style.margin = '1rem 0';
    actions.append(favBtn(current), cmpBtn(current));
    specs.replaceChildren(h('h2', '', title(current)), h('p', '', current.desc), dl, actions);
    history.replaceState(null, '', `arac.html?id=${current.id}`);
  };
  const info = h('div');
  info.append(h('h1', '', name), h('p', 'meta', 'Yakıt ve motor seç:'), fuelBar, engines, specs);
  const wrap = h('div', 'detail');
  wrap.append(thumb(first), info);
  box.replaceChildren(wrap);
  draw();
}

async function initCompare() {
  const status = $('#cmpStatus');
  if (!(await load(status))) return;
  const sels = [$('#c1'), $('#c2')];
  const saved = store.get('autohub-cmp', []);
  sels.forEach((s, i) => {
    s.replaceChildren(new Option('Araç seç', ''), ...cars.map((c) => new Option(title(c), c.id)));
    s.value = saved[i] || '';
    s.addEventListener('change', draw);
  });
  function draw() {
    const picked = sels.map((s) => cars.find((c) => c.id === Number(s.value)));
    store.set('autohub-cmp', picked.filter(Boolean).map((c) => c.id));
    const table = $('#cmpTable');
    if (picked.some((p) => !p)) {
      table.replaceChildren();
      status.textContent = 'Karşılaştırmak için iki araç seç.';
      return;
    }
    status.textContent = '✓ işareti, o satırda avantajlı olan değeri gösterir (düşük fiyat, yüksek güç).';
    const head = h('tr');
    head.append(h('th'), ...picked.map((v) => h('th', '', title(v))));
    const rows = SPECS.map(([k, fn]) => {
      const tr = h('tr');
      const rule = BEST[k];
      let win = -1;
      if (rule) {
        const [a, b] = picked.map((v) => v[rule.key]);
        if (a !== b) win = (a < b) === rule.low ? 0 : 1;
      }
      tr.append(h('th', '', k), ...picked.map((v, i) => h('td', i === win ? 'best' : '', (i === win ? '✓ ' : '') + fn(v))));
      return tr;
    });
    table.replaceChildren(head, ...rows);
  }
  draw();
}

async function initFavs() {
  const grid = $('#grid');
  if (!(await load(grid))) return;
  const draw = () => {
    const ids = store.get('autohub-favs', []);
    renderCards(grid, cars.filter((c) => ids.includes(c.id)), 'Henüz favori aracın yok. Araç listesinden birini ekle.', draw);
  };
  draw();
}

function initContact() {
  const form = $('#form');
  const rules = {
    name: (v) => (v.trim().length < 2 ? 'Ad soyad en az 2 karakter olmalı.' : ''),
    email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? '' : 'Geçerli bir e-posta adresi yaz.'),
    msg: (v) => (v.trim().length < 10 ? 'Mesaj en az 10 karakter olmalı.' : '')
  };
  const draft = store.get('autohub-draft', {});
  Object.keys(rules).forEach((id) => {
    const input = $('#' + id);
    input.value = draft[id] || '';
    input.addEventListener('input', () => {
      store.set('autohub-draft', Object.fromEntries(Object.keys(rules).map((k) => [k, $('#' + k).value])));
    });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    Object.entries(rules).forEach(([id, check]) => {
      const msg = check($('#' + id).value);
      $('#e-' + id).textContent = msg;
      $('#' + id).classList.toggle('invalid', Boolean(msg));
      if (msg) ok = false;
    });
    if (!ok) return;
    $('#ok').textContent = `Teşekkürler ${$('#name').value.trim()}, mesajın alındı.`;
    form.reset();
    localStorage.removeItem('autohub-draft');
  });
}

function initShell() {
  const nav = $('#nav');
  const menuBtn = $('#menuBtn');
  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', nav.classList.contains('open'));
  });
  const themeBtn = $('#themeBtn');
  const applyTheme = (t) => {
    document.documentElement.dataset.theme = t;
    themeBtn.textContent = t === 'dark' ? 'Açık mod' : 'Koyu mod';
  };
  applyTheme(store.get('autohub-theme', 'light'));
  themeBtn.addEventListener('click', () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    store.set('autohub-theme', t);
    applyTheme(t);
  });
  const here = location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('a').forEach((a) => {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });
}

initShell();
const pages = { list: initList, models: initModels, detail: initDetail, compare: initCompare, favs: initFavs, contact: initContact };
pages[document.body.dataset.page]();

// Sayfa zip içinden çift tıklanarak (file://) açıldığında canlı site adresini gösterir.
function fileModeNotice(box) {
  if (location.protocol !== 'file:') return;
  const liveUrl = 'https://emrekaraosmanoglu.github.io/autohub/';
  box.textContent = 'Bu sayfa dosya olarak açıldığı için araç verisi yüklenemiyor. Siteyi canlı adresten açın: ';
  const link = h('a', '', liveUrl);
  link.href = liveUrl;
  box.append(link);
}
