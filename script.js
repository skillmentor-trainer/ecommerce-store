// ---------- Things you will want to edit ----------

const CURRENCY = 'Rs';

// Sample shoes. "from" and "to" are the EU sizes made; "soldOut" lists sizes with no stock.
// Each colour is [name, main colour, second colour].
const SHOES = [
  { name: 'Classic Runner', shape: 'runner', tags: ['Men', 'Women', 'Sports'], price: 9500, from: 38, to: 45, soldOut: [40, 45],
    colours: [['White and coral', '#fbfaf7', '#ff8a6b'], ['Teal and sand', '#0f4c4a', '#e3c9a8'], ['Black and grey', '#2b2b2d', '#8d9492']] },
  { name: 'Canvas High-top', shape: 'hightop', tags: ['Men', 'Women', 'Casual'], price: 6800, from: 36, to: 45, soldOut: [37, 43],
    colours: [['Teal', '#17706c', '#ffffff'], ['Coral', '#f0714f', '#ffffff'], ['Black', '#2b2b2d', '#ffffff']] },
  { name: 'Cap-toe Oxford', shape: 'oxford', tags: ['Men', 'Formal'], price: 14500, from: 40, to: 46, soldOut: [41],
    colours: [['Brown', '#7a3b1e', '#4a2110'], ['Black', '#2f2a2d', '#141113']] },
  { name: 'Ballet Flat', shape: 'flat', tags: ['Women', 'Formal'], price: 5900, from: 36, to: 41, soldOut: [36, 39],
    colours: [['Burgundy', '#8c2f3f', '#5e1b28'], ['Teal', '#17706c', '#0a3735'], ['Black', '#2f2a2d', '#141113']] },
  { name: 'Two-strap Sneaker', shape: 'strap', tags: ['Kids', 'Casual'], price: 4200, from: 28, to: 35, soldOut: [30],
    colours: [['Yellow and teal', '#f8c95a', '#17706c'], ['Pink and burgundy', '#f5b5b5', '#8c2f3f']] },
  { name: 'Chelsea Boot', shape: 'boot', tags: ['Men', 'Women', 'Casual'], price: 16900, from: 37, to: 46, soldOut: [38, 42, 44],
    colours: [['Tan', '#b8743a', '#5b3214'], ['Black', '#2f2a2d', '#5d5458']] },
  { name: 'Court Trainer', shape: 'runner', tags: ['Women', 'Sports'], price: 8700, from: 36, to: 42, soldOut: [38],
    colours: [['Pink and burgundy', '#f5b5b5', '#8c2f3f'], ['White and black', '#fbfaf7', '#2b2b2d']] },
  { name: 'Junior Runner', shape: 'runner', tags: ['Kids', 'Sports'], price: 4900, from: 29, to: 36, soldOut: [33],
    colours: [['Teal and yellow', '#17706c', '#f8c95a'], ['Coral and white', '#f0714f', '#ffffff']] },
];

const CATEGORIES = [
  { name: 'Men', shape: 'oxford', colours: ['#7a3b1e', '#4a2110'], back: 'var(--sand)', text: 'var(--ink)' },
  { name: 'Women', shape: 'flat', colours: ['#8c2f3f', '#5e1b28'], back: 'var(--peach)', text: 'var(--ink)' },
  { name: 'Kids', shape: 'strap', colours: ['#f8c95a', '#ff8a6b'], back: 'var(--main)', text: 'var(--white)' },
  { name: 'Sports', shape: 'runner', colours: ['#fbfaf7', '#0f4c4a'], back: 'var(--accent)', text: 'var(--ink)' },
  { name: 'Casual', shape: 'hightop', colours: ['#17706c', '#ffffff'], back: 'var(--soft)', text: 'var(--ink)' },
  { name: 'Formal', shape: 'oxford', colours: ['#3d3539', '#171315'], back: '#e4e2de', text: 'var(--ink)' },
];

const SIZES = { adult: [36, 46], kids: [28, 35] };

// ---------- Shoe drawings (side view, toe to the right) ----------

const shadow = '<ellipse cx="205" cy="197" rx="182" ry="8" fill="#000" opacity=".18"/>';
const lace = (lines, colour) => `<path d="${lines}" stroke="${colour}" stroke-width="7" stroke-linecap="round" fill="none"/>`;

const DRAW = {
  runner: (a, b) => `${shadow}
    <path d="M140 80 158 32C166 20 188 22 196 40L206 74Z" fill="${b}"/>
    <path d="M50 160C42 122 42 92 53 64 58 53 73 53 79 64 92 86 122 88 146 70 156 60 164 48 174 46 186 45 192 52 198 62 218 92 254 108 302 117 348 126 376 142 378 166Z" fill="${a}"/>
    <path d="M50 160C42 122 42 92 53 64 72 92 100 118 116 161Z" fill="${b}"/>
    <path d="M304 117C348 126 376 142 378 166L276 164C278 142 288 126 304 117Z" fill="${b}"/>
    <path d="M148 162 134 78 146 70 156 60 184 163ZM200 163 176 92 192 104 224 163Z" fill="${b}"/>
    <path d="M50 160 48 143C140 154 280 150 370 146 376 152 378 158 378 166Z" fill="#000" opacity=".12"/>
    ${lace('M200 60 180 76M216 82 196 98M238 98 220 115M264 109 250 127', b)}
    <path d="M36 172C32 152 42 148 62 150 170 162 300 152 370 154 386 158 390 176 376 186 368 194 352 196 330 196L72 196C48 196 38 188 36 172Z" fill="#fff"/>
    <path d="M36 176C120 188 300 184 385 174 384 180 381 184 376 187 368 194 352 196 330 196L72 196C48 196 38 190 36 176Z" fill="${b}"/>`,

  hightop: (a, b) => `${shadow}
    <path d="M150 40 164 6C176 0 190 4 194 16L214 90Z" fill="${a}"/><path d="M150 40 164 6C176 0 190 4 194 16L214 90Z" fill="#000" opacity=".25"/>
    <path d="M66 168C58 120 64 66 62 22 92 12 136 12 172 20 178 58 196 92 232 106 262 116 330 112 356 168Z" fill="${a}"/>
    <path d="M66 168C62 144 62 120 64 96 80 120 84 146 86 168Z" fill="#000" opacity=".2"/>
    <path d="M232 106C214 122 204 144 202 168" stroke="#fff" stroke-width="3" stroke-dasharray="7 5" fill="none" opacity=".75"/>
    <circle cx="112" cy="72" r="25" fill="${b}"/><circle cx="112" cy="72" r="14" fill="${a}"/>
    ${lace('M178 32 154 38M182 54 158 62M192 76 168 86M208 95 186 108M232 107 214 124', '#fff')}
    <path d="M284 113C326 116 350 138 358 170L272 170C270 146 272 126 284 113Z" fill="#fff"/>
    <path d="M284 113C326 116 350 138 358 170L330 170C326 144 310 124 284 113Z" fill="#000" opacity=".08"/>
    <path d="M54 164H362C370 166 372 192 358 196H62C48 194 48 168 54 164Z" fill="#fff"/>
    <path d="M51 178H367" stroke="${a}" stroke-width="5"/>`,

  oxford: (a, b) => `${shadow}
    <path d="M132 82 150 50C162 42 178 48 184 62L196 92Z" fill="${b}"/>
    <path d="M46 172C38 132 44 102 58 80 86 92 128 90 160 66 184 92 222 108 272 114 334 120 378 140 384 174Z" fill="${a}"/>
    <path d="M46 172C38 132 44 102 58 80 84 104 98 140 102 173Z" fill="${b}" opacity=".6"/>
    <path d="M160 66C184 92 206 102 232 108 214 126 206 148 204 173L118 173C120 130 132 92 160 66Z" fill="${b}" opacity=".45"/>
    <path d="M300 118C290 134 286 154 288 174" stroke="${b}" stroke-width="4" fill="none"/>
    <path d="M309 120C299 136 295 154 297 174M228 114C214 130 208 150 207 172" stroke="#fff" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round" fill="none" opacity=".7"/>
    <path d="M318 126C344 131 362 142 370 156" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".35"/>
    ${lace('M176 80 158 96M194 94 178 111M214 103 200 121', '#1f1014')}
    <path d="M42 170C160 174 280 172 388 170 392 180 384 186 364 186L142 184 136 198H46Z" fill="#241a1c"/>`,

  flat: (a, b) => `${shadow}
    <path d="M52 112C96 150 196 158 262 126L250 160 70 160Z" fill="${b}"/>
    <path d="M44 182C36 148 38 122 52 106 62 100 70 108 78 120 116 160 208 162 262 122 316 118 372 144 380 184Z" fill="${a}"/>
    <path d="M44 182 41 162C140 180 290 178 372 164 377 170 379 177 380 184Z" fill="#000" opacity=".14"/>
    <path d="M300 130C330 134 352 146 362 160" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".45"/>
    <path d="M264 124C246 98 226 104 232 122 234 134 250 134 264 126 282 142 302 138 300 124 298 106 278 106 264 124Z" fill="${b}"/>
    <circle cx="265" cy="125" r="7" fill="${a}"/>
    <path d="M42 180C160 186 280 186 382 181 386 190 376 196 356 196L120 194 114 199H46Z" fill="#241a1c"/>`,

  strap: (a, b) => `${shadow}
    <path d="M128 76 150 30C164 20 188 26 194 44L208 90Z" fill="${b}"/>
    <path d="M62 162C52 122 54 88 66 58 72 48 86 48 92 60 104 80 126 82 146 68 158 56 176 46 192 54 214 88 246 100 290 106 338 112 362 134 366 164Z" fill="${a}"/>
    <path d="M62 162C52 122 54 88 66 58 84 84 104 120 110 162Z" fill="${b}"/>
    <path d="M286 106C338 112 362 134 366 164L270 163C268 138 272 118 286 106Z" fill="#fff"/>
    <path d="M196 48 220 74 158 122C146 128 134 112 142 102ZM234 82 264 98 212 146C200 154 186 138 194 126Z" fill="${b}"/>
    <path d="M196 48 220 74 206 85 182 60ZM234 82 264 98 250 111 222 93Z" fill="#fff" opacity=".45"/>
    <path d="M62 160 59 144C150 156 270 152 362 146 365 152 366 158 366 166Z" fill="#000" opacity=".1"/>
    <path d="M50 158C140 162 290 162 372 156 384 166 384 188 368 196H66C46 194 44 168 50 158Z" fill="#fff"/>
    <path d="M48 176H380" stroke="${b}" stroke-width="7"/>`,

  boot: (a, b) => `${shadow}
    <path d="M74 14C70 2 88 0 92 10L94 26H76ZM168 14C166 2 182 0 186 10L188 26H170Z" fill="${b}"/>
    <path d="M70 172C62 124 72 70 68 18 104 10 152 10 192 18 188 60 196 88 226 102 284 116 362 122 372 174Z" fill="${a}"/>
    <path d="M108 14C126 12 146 12 164 14 162 56 156 88 138 112 116 88 108 56 108 14Z" fill="${b}"/>
    <path d="M119 18V80M130 16V98M142 16V98M153 18V78" stroke="#000" stroke-width="3" opacity=".25"/>
    <path d="M138 112C140 136 144 154 152 173" stroke="${b}" stroke-width="4" fill="none"/>
    <path d="M70 172 68 150C170 166 290 160 364 148 370 156 372 164 372 174Z" fill="#000" opacity=".14"/>
    <path d="M290 122C322 128 342 138 352 150" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".35"/>
    <path d="M64 168C170 172 280 172 376 168 384 178 378 186 356 186L166 184 160 199H68Z" fill="#241a1c"/>`,
};

// Text that goes inside HTML is escaped, so names with & or < stay safe.
const esc = text => String(text).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const shoe = (shape, a, b, label) =>
  `<svg viewBox="20 0 380 208" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${DRAW[shape](a, b)}</svg>`;

const box = (x, y, w, h, front, lid, label) => `
  <rect x="${x}" y="${y + 26}" width="${w}" height="${h - 26}" fill="${front}"/>
  <path d="M${x + w * .8} ${y + 26}H${x + w}V${y + h}H${x + w * .72}Z" fill="#000" opacity=".1"/>
  <rect x="${x}" y="${y + 38}" width="${w}" height="9" fill="#000" opacity=".2"/>
  <rect x="${x - 9}" y="${y}" width="${w + 18}" height="40" fill="${lid}"/>
  <rect x="${x - 9}" y="${y}" width="${w + 18}" height="6" fill="#fff" opacity=".35"/>
  ${label}`;

const heroArt = `<svg viewBox="0 0 640 560" role="img" aria-label="A white and coral running shoe standing on two shoeboxes">
  <path d="M-2000 520H2640V562H-2000Z" fill="var(--main-deep)"/>
  <path d="M70 520H640L590 546H50Z" fill="var(--main-darkest)"/>
  ${box(70, 392, 480, 140, 'var(--accent)', '#ffa58c', `
    <g fill="var(--ink)" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="700">
      <text x="100" y="496" font-size="46">Shoe Store</text></g>`)}
  ${box(112, 258, 420, 134, 'var(--sand)', '#fbf5ec', `
    <rect x="142" y="312" width="222" height="66" fill="#fff"/>
    <g fill="var(--ink)" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="700">
      <text x="154" y="339" font-size="23">Classic Runner</text>
      <text x="154" y="365" font-size="19" font-weight="600">White and coral</text>
      <text x="352" y="339" font-size="17" text-anchor="end">EU</text>
      <text x="352" y="370" font-size="34" text-anchor="end" id="box-size">42</text></g>`)}
  <g transform="translate(36 -8) scale(1.36)">${DRAW.runner('#fbfaf7', '#ff8a6b')}</g>
</svg>`;

// ---------- Page behaviour ----------

const $ = id => document.getElementById(id);
const state = { range: 'adult', size: null, category: 'All' };

const inStock = (item, size) => size >= item.from && size <= item.to && !item.soldOut.includes(size);
const plural = n => `${n} ${n === 1 ? 'shoe' : 'shoes'}`;
const list = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const press = (box, test) => box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', test(b)));

function card(item) {
  const sizes = list(item.from, item.to).map(s => inStock(item, s)
    ? `<li${s === state.size ? ' class="mine"' : ''}>${s}</li>`
    : `<li class="out">${s}<span class="hidden"> sold out</span></li>`).join('');
  const swatches = item.colours.map(([name, main], i) =>
    `<button type="button" data-colour="${i}" aria-pressed="${i === 0}" aria-label="${esc(name)}"><i style="background:${main}"></i></button>`).join('');
  const [name, a, b] = item.colours[0];
  return `<li data-shoe="${SHOES.indexOf(item)}">
    <div class="photo">${shoe(item.shape, a, b, `${item.name}, ${name}`)}</div>
    <h3>${esc(item.name)}</h3>
    <p class="meta">${item.tags.join(', ')}</p>
    <p class="price">${CURRENCY} ${item.price.toLocaleString('en')}</p>
    <div class="swatches" role="group" aria-label="Colour">${swatches}</div>
    <ul class="stock" aria-label="EU sizes">${sizes}</ul></li>`;
}

function render() {
  const { range, size, category } = state;
  const fits = SHOES.filter(s => !size || inStock(s, size));
  const shown = fits.filter(s => category === 'All' || s.tags.includes(category));

  press($('range-buttons'), b => b.dataset.range === range);
  $('size-buttons').innerHTML = list(...SIZES[range]).map(s =>
    `<button type="button" data-size="${s}" aria-pressed="${s === size}">${s}</button>`).join('');
  $('hero-cta').textContent = size ? `See ${plural(fits.length)} in size ${size}` : 'See all shoes';
  $('box-size').textContent = size || 42;

  press($('category-buttons'), b => b.dataset.category === category);
  $('clear-size').hidden = !size;
  $('clear-size').textContent = `Size ${size}: show all sizes`;
  $('count').textContent = plural(shown.length) + (size ? ` in stock in size ${size}` : '');
  $('grid').innerHTML = shown.map(card).join('') ||
    `<li class="empty">Nothing in this category is in stock in size ${size}. Try another category, or show all sizes.</li>`;
}

function setSize(size) {
  state.size = size;
  if (size) state.range = size < SIZES.adult[0] ? 'kids' : 'adult';
  render();
}

function setCategory(name) {
  state.category = name;
  render();
}

$('hero-art').innerHTML = heroArt;
$('tiles').innerHTML = CATEGORIES.map(c =>
  `<a class="tile" href="#shoes" data-category="${c.name}" style="background:${c.back};color:${c.text}"><h3>${c.name}</h3>${shoe(c.shape, ...c.colours)}</a>`).join('');
$('category-buttons').innerHTML = ['All', ...CATEGORIES.map(c => c.name)].map(c =>
  `<button type="button" data-category="${c}">${c}</button>`).join('');

$('range-buttons').addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button || button.dataset.range === state.range) return;
  state.range = button.dataset.range;
  state.size = null;
  render();
});

$('size-buttons').addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  const size = Number(button.dataset.size);
  setSize(size === state.size ? null : size); // click again to unselect
  $('size-buttons').querySelector(`[data-size="${size}"]`).focus(); // buttons were redrawn
});

for (const id of ['tiles', 'category-buttons']) {
  $(id).addEventListener('click', e => {
    const target = e.target.closest('[data-category]');
    if (target) setCategory(target.dataset.category);
  });
}

$('clear-size').addEventListener('click', () => {
  setSize(null);
  $('category-buttons').querySelector('[aria-pressed=true]').focus();
});

$('grid').addEventListener('click', e => {
  const button = e.target.closest('[data-colour]');
  if (!button) return;
  const holder = button.closest('[data-shoe]');
  const item = SHOES[holder.dataset.shoe];
  const [name, a, b] = item.colours[button.dataset.colour];
  holder.querySelector('.photo').innerHTML = shoe(item.shape, a, b, `${item.name}, ${name}`);
  press(holder.querySelector('.swatches'), x => x === button);
});

// EU size is about 1.5 x (foot length in cm + 1.5 cm of toe room).
const footSize = () => Math.round((Number($('foot').value) + 1.5) * 1.5);
function renderFoot() {
  $('foot-value').textContent = `${Number($('foot').value).toFixed(1)} cm`;
  $('foot-size').textContent = footSize();
  $('use-size').textContent = `See shoes in size ${footSize()}`;
}
$('foot').addEventListener('input', renderFoot);
$('use-size').addEventListener('click', () => {
  setSize(footSize());
  setCategory('All');
  $('shoes').scrollIntoView();
});

render();
renderFoot();
