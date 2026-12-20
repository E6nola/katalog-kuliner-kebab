const MENU_ITEMS = [
  {
    id: 'kebab-roll-signature',
    name: 'Anatolia Beef Kebab Roll',
    category: 'Signatures',
    basePrice: 24000,
    spice: 'Medium',
    dietTag: 'Best Seller',
    image: 'gambar/kebab%20roll.jpeg',
    imageAlt: 'Anatolia Beef Kebab Roll dalam tortila panggang renyah',
    desc: 'Irisan daging sapi panggang vertikal berbumbu sumac dan jintan, dibalut tortila panggang renyah bersama selada, tomat, dan saus garlic toum.'
  },
  {
    id: 'kebab-roll-chicken-smoke',
    name: 'Smoked Chicken Shawarma Roll',
    category: 'Signatures',
    basePrice: 21000,
    spice: 'Mild',
    dietTag: 'High Protein',
    image: 'gambar/kebab%20roll.jpeg',
    imageAlt: 'Smoked Chicken Shawarma Roll dengan ayam panggang dan saus bawang putih',
    desc: 'Dada ayam marinasi yoghurt lemon yang dipanggang hingga harum, disajikan ringan dengan acar timun dan saus krim bawang putih.'
  },
  {
    id: 'kebab-roll-spicy-harissa',
    name: 'Fire Harissa Lamb Roll',
    category: 'Signatures',
    basePrice: 29000,
    spice: 'Spicy',
    dietTag: 'Extra Smokey',
    image: 'gambar/kebab%20roll.jpeg',
    imageAlt: 'Fire Harissa Lamb Roll dengan pasta cabai harissa dan bawang karamel',
    desc: 'Perpaduan daging panggang berempah dengan pasta cabai harissa panggang, bawang karamel, dan tortila tipis garing.'
  },
  {
    id: 'kebab-plate-royal',
    name: 'Royal Doner Kebab Plate',
    category: 'Platters',
    basePrice: 36000,
    spice: 'Medium',
    dietTag: 'Porsi Komplit',
    image: 'gambar/kebab%20plate.jpeg',
    imageAlt: 'Royal Doner Kebab Plate lengkap dengan roti pita dan salad',
    desc: 'Sajian piring lengkap: daging sapi iris melimpah, potongan roti pita hangat, salad kol ungu, kentang berbumbu, dan duo saus khas.'
  },
  {
    id: 'kebab-plate-mezze',
    name: 'Garden Falafel & Pita Platter',
    category: 'Platters',
    basePrice: 30000,
    spice: 'Mild',
    dietTag: 'Vegetarian',
    image: 'gambar/kebab%20plate.jpeg',
    imageAlt: 'Garden Falafel dan Pita Platter vegetarian dengan saus tahini lemon',
    desc: 'Bola kacang arab panggang renyah disajikan di atas piringan salad segar, roti pita hangat, dan saus tahini lemon tanpa daging.'
  },
  {
    id: 'sides-spice-fries',
    name: 'Sumac Crispy Fries & Toum',
    category: 'Sides & Drinks',
    basePrice: 15000,
    spice: 'Mild',
    dietTag: 'Vegetarian',
    svgType: 'fries',
    desc: 'Kentang goreng potongan tebal ditaburi garam laut, paprika asap, dan bubuk sumac segar dengan cocolan garlic toum.'
  },
  {
    id: 'drinks-turkish-ayran',
    name: 'Mint Yogurt Ayran & Iced Hibiscus',
    category: 'Sides & Drinks',
    basePrice: 13000,
    spice: 'Mild',
    dietTag: 'Vegetarian',
    svgType: 'drink',
    desc: 'Minuman tradisional yoghurt dingin kocok dengan daun mint segar atau pilihan teh bunga rosela dingin penyeimbang rasa rempah.'
  }
];

const SVG_SIDES = {
  fries: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Sumac Crispy Fries dan saus garlic toum">
    <rect width="360" height="240" fill="#ECEEE9"/>
    <circle cx="88" cy="182" r="56" fill="none" stroke="#F8B828" stroke-width="18"/>
    <line x1="36" y1="196" x2="324" y2="196" stroke="#0A0A0A" stroke-width="1.25"/>
    <g fill="#F8D028" stroke="#0A0A0A" stroke-width="1.25">
      <rect x="118" y="64" width="16" height="72" transform="rotate(-7 118 64)"/>
      <rect x="144" y="50" width="16" height="84"/>
      <rect x="170" y="44" width="16" height="90"/>
      <rect x="196" y="54" width="16" height="80" transform="rotate(6 196 54)"/>
    </g>
    <polygon points="108,112 224,112 210,196 122,196" fill="#0A0A0A"/>
    <rect x="134" y="144" width="64" height="20" fill="#FFFFFF"/>
    <circle cx="272" cy="166" r="28" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.25"/>
    <circle cx="272" cy="166" r="14" fill="#F8D028"/>
  </svg>`,
  drink: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Mint Yogurt Ayran dan Iced Hibiscus">
    <rect width="360" height="240" fill="#ECEEE9"/>
    <circle cx="268" cy="74" r="46" fill="none" stroke="#F8B828" stroke-width="16"/>
    <line x1="36" y1="196" x2="324" y2="196" stroke="#0A0A0A" stroke-width="1.25"/>
    <polygon points="130,58 228,58 212,196 146,196" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
    <polygon points="136,104 222,104 211,192 147,192" fill="#F8D028"/>
    <line x1="136" y1="104" x2="222" y2="104" stroke="#0A0A0A" stroke-width="1.25"/>
    <line x1="202" y1="30" x2="180" y2="144" stroke="#0A0A0A" stroke-width="2.5"/>
    <circle cx="164" cy="84" r="10" fill="#0A0A0A"/>
    <circle cx="178" cy="78" r="6" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.25"/>
  </svg>`
};

const SIZE_OPTIONS = [
  { id: 'Regular', label: 'Regular', delta: 0 },
  { id: 'Large', label: 'Large (+Rp 6.000)', delta: 6000 },
  { id: 'Jumbo', label: 'Jumbo (+Rp 12.000)', delta: 12000 }
];

const SPICE_OPTIONS = ['Mild', 'Medium', 'Extra Pedas'];

const TOPPING_OPTIONS = [
  { id: 'cheddar', label: 'Extra Keju Cheddar (+Rp 5.000)', price: 5000 },
  { id: 'mozza', label: 'Mozzarella Melt (+Rp 8.000)', price: 8000 },
  { id: 'egg', label: 'Telur Dadar (+Rp 4.000)', price: 4000 },
  { id: 'toum', label: 'Ekstra Garlic Toum (+Rp 3.000)', price: 3000 }
];

const STORAGE_CART = 'anatolia_kebab_cart_v1';

const state = {
  category: 'All',
  spiceFilter: 'All',
  search: '',
  heroSize: 'Regular',
  heroSpice: 'Medium',
  cart: loadCart(),
  customizingItemId: null,
  lastFocusedEl: null
};

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_CART);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_CART, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota issues
  }
}

function formatRupiah(amount) {
  return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
}

function formatShortPrice(amount) {
  const num = Number(amount || 0);
  if (num >= 1000 && num % 1000 === 0) {
    return 'Rp ' + (num / 1000) + 'K';
  }
  return formatRupiah(num);
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function padTwo(n) {
  return String(n).padStart(2, '0');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function getSpiceDotClass(spice) {
  if (spice === 'Spicy' || spice === 'Extra Pedas') return 'status-dot--solar';
  if (spice === 'Medium') return 'status-dot--ink';
  return 'status-dot--ring';
}

function addItemToCart({ item, size, spice, toppings, unitPrice }) {
  const sig = `${item.id}|${size}|${spice}|${toppings.join(',')}`;
  const existing = state.cart.find((c) => c.sig === sig);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      sig,
      id: item.id,
      name: item.name,
      size,
      spice,
      toppings,
      unitPrice,
      qty: 1
    });
  }
  saveCart();
  renderCart();
  showToast(`${item.name} (${size}) masuk ke ringkasan pesanan.`);
}

/* ==========================================================================
   Hero Plate B Flagship Configurator
   ========================================================================== */
function syncHeroConfigurator() {
  const flagship = MENU_ITEMS[0];
  const sizeObj = SIZE_OPTIONS.find((s) => s.id === state.heroSize) || SIZE_OPTIONS[0];
  const total = flagship.basePrice + sizeObj.delta;

  const priceEl = document.getElementById('heroLivePrice');
  const metaEl = document.getElementById('heroSelectionMeta');
  if (priceEl) priceEl.textContent = formatShortPrice(total);
  if (metaEl) metaEl.textContent = `${state.heroSize} · ${state.heroSpice}`;

  document.querySelectorAll('[data-hero-size]').forEach((btn) => {
    const active = btn.dataset.heroSize === state.heroSize;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('[data-hero-spice]').forEach((btn) => {
    const active = btn.dataset.heroSpice === state.heroSpice;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

/* ==========================================================================
   Catalog Filtering & Rendering
   ========================================================================== */
function getFilteredMenu() {
  const q = state.search.trim().toLowerCase();
  return MENU_ITEMS.filter((item) => {
    const matchCat = state.category === 'All' || item.category === state.category;
    const matchSpice =
      state.spiceFilter === 'All' ||
      (state.spiceFilter === 'Vegetarian'
        ? item.dietTag === 'Vegetarian'
        : item.spice === state.spiceFilter);
    const matchSearch =
      !q || `${item.name} ${item.desc} ${item.category} ${item.dietTag}`.toLowerCase().includes(q);
    return matchCat && matchSpice && matchSearch;
  });
}

function renderMenu() {
  const grid = document.getElementById('menuGrid');
  const empty = document.getElementById('emptyMenu');
  const countLabel = document.getElementById('menuCountLabel');
  const items = getFilteredMenu();

  if (countLabel) {
    countLabel.textContent = `${padTwo(items.length)} Hidangan`;
  }

  if (items.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  const showFeatured = state.category === 'All' && state.spiceFilter === 'All' && !state.search.trim();

  grid.innerHTML = items
    .map((item, idx) => {
      const media = item.image
        ? `<img src="${item.image}" alt="${escapeHTML(item.imageAlt || item.name)}" width="275" height="183" decoding="async">`
        : SVG_SIDES[item.svgType] || SVG_SIDES.fries;
      const featuredClass = showFeatured && idx === 0 ? ' menu-card--featured' : '';

      return `
        <article class="menu-card${featuredClass}">
          <div class="menu-card__media">
            ${media}
            <span class="edge-price-tag sn-vertical-rl tabular">${formatShortPrice(item.basePrice)}</span>
          </div>
          <div class="menu-card__body">
            <div class="menu-card__meta-row">
              <span class="menu-card__index tabular">${padTwo(idx + 1)}</span>
              <span class="spice-indicator">
                <span class="status-dot ${getSpiceDotClass(item.spice)}" aria-hidden="true"></span>
                <span>${escapeHTML(item.spice)}</span>
              </span>
            </div>
            <h3 class="menu-card__title">${escapeHTML(item.name)}</h3>
            <p class="menu-card__subtag">${escapeHTML(item.category)} · ${escapeHTML(item.dietTag)}</p>
            <p class="menu-card__desc">${escapeHTML(item.desc)}</p>
            <div class="menu-card__foot">
              <span class="menu-card__price tabular">${formatRupiah(item.basePrice)}</span>
              <div class="menu-card__actions">
                <button type="button" class="btn btn--outline-ink btn--compact" data-customize-id="${item.id}">Racik</button>
                <button type="button" class="hairline-plus-btn" data-quick-add-id="${item.id}" aria-label="Tambah cepat ${escapeHTML(item.name)}">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="square" aria-hidden="true">
                    <line x1="12" y1="4" x2="12" y2="20"></line>
                    <line x1="4" y1="12" x2="20" y2="12"></line>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   Customize Item Modal
   ========================================================================== */
function computeCustomUnitPrice() {
  const item = MENU_ITEMS.find((i) => i.id === state.customizingItemId);
  if (!item) return 0;
  const selectedSize = document.querySelector('input[name="sizeChoice"]:checked')?.value || 'Regular';
  const sizeDelta = SIZE_OPTIONS.find((s) => s.id === selectedSize)?.delta || 0;
  const toppingsTotal = Array.from(document.querySelectorAll('input[name="toppingChoice"]:checked')).reduce(
    (sum, input) => sum + Number(input.dataset.price || 0),
    0
  );
  return item.basePrice + sizeDelta + toppingsTotal;
}

function openCustomModal(itemId) {
  const item = MENU_ITEMS.find((i) => i.id === itemId);
  if (!item) return;
  state.customizingItemId = itemId;
  state.lastFocusedEl = document.activeElement;

  document.getElementById('customCategory').textContent = `${item.category} · ${item.dietTag}`;
  document.getElementById('customTitle').textContent = item.name;
  document.getElementById('customDesc').textContent = item.desc;

  document.getElementById('sizeOptions').innerHTML = SIZE_OPTIONS.map(
    (s, idx) => `
      <label class="choice-pill">
        <input type="radio" name="sizeChoice" value="${s.id}" ${idx === 0 ? 'checked' : ''}>
        <span>${escapeHTML(s.label)}</span>
      </label>`
  ).join('');

  document.getElementById('spiceOptions').innerHTML = SPICE_OPTIONS.map((sp) => {
    const isDefault = sp === item.spice || (item.spice === 'Spicy' && sp === 'Extra Pedas');
    return `
      <label class="choice-pill">
        <input type="radio" name="spiceChoice" value="${sp}" ${isDefault ? 'checked' : ''}>
        <span>${escapeHTML(sp)}</span>
      </label>`;
  }).join('');

  document.getElementById('toppingOptions').innerHTML = TOPPING_OPTIONS.map(
    (tp) => `
      <label class="topping-item">
        <input type="checkbox" name="toppingChoice" value="${tp.id}" data-price="${tp.price}" data-label="${escapeHTML(tp.label)}">
        <span>${escapeHTML(tp.label)}</span>
      </label>`
  ).join('');

  document.getElementById('customUnitPrice').textContent = formatRupiah(computeCustomUnitPrice());
  document.getElementById('customModal').classList.remove('hidden');
  document.getElementById('closeCustomBtn').focus();
}

function closeCustomModal() {
  const modal = document.getElementById('customModal');
  if (modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  state.customizingItemId = null;
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
    state.lastFocusedEl.focus();
  }
}

/* ==========================================================================
   Canonical Plate C Tri-Band Order Bag (Desktop + Mobile Unified Renderer)
   ========================================================================== */
function buildCartListHTML() {
  if (state.cart.length === 0) {
    return `
      <div class="triband__empty">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="12" stroke="#F8B828" stroke-width="6"></circle>
        </svg>
        <p>Belum ada hidangan dipilih. Klik tombol <strong>+</strong> atau <strong>Racik</strong> pada katalog untuk mulai menyusun pesanan.</p>
      </div>`;
  }

  return state.cart
    .map((entry, idx) => {
      const refItem = MENU_ITEMS.find((m) => m.id === entry.id);
      const thumbMedia = refItem && refItem.image
        ? `<img src="${refItem.image}" alt="${escapeHTML(entry.name)}" width="76" height="76">`
        : SVG_SIDES[(refItem && refItem.svgType) || 'fries'];

      return `
        <div class="bag-item">
          <div class="bag-item__thumb">
            ${thumbMedia}
            <span class="bag-item__strip sn-vertical-rl tabular">${formatShortPrice(entry.unitPrice)}</span>
          </div>
          <div class="bag-item__info">
            <h3 class="bag-item__name">${escapeHTML(entry.name)}</h3>
            <div class="bag-item__meta">${escapeHTML(entry.size)} · ${escapeHTML(entry.spice)}</div>
            ${
              entry.toppings && entry.toppings.length
                ? `<div class="bag-item__toppings">+ ${escapeHTML(entry.toppings.join(', '))}</div>`
                : ''
            }
            <div class="bag-item__line-row">
              <strong class="bag-item__subtotal tabular">${formatRupiah(entry.unitPrice * entry.qty)}</strong>
              <button type="button" class="bag-item__remove" data-remove-idx="${idx}">Hapus</button>
            </div>
          </div>
          <div class="hairline-stepper" aria-label="Atur jumlah ${escapeHTML(entry.name)}">
            <button type="button" class="stepper-btn" data-qty-idx="${idx}" data-delta="1" aria-label="Tambah jumlah ${escapeHTML(entry.name)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </button>
            <span class="stepper-val tabular">${padTwo(entry.qty)}</span>
            <button type="button" class="stepper-btn" data-qty-idx="${idx}" data-delta="-1" aria-label="Kurangi jumlah ${escapeHTML(entry.name)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </button>
          </div>
        </div>`;
    })
    .join('');
}

function getSpiceSummary() {
  if (state.cart.length === 0) return 'Belum dipilih';
  const unique = [...new Set(state.cart.map((e) => e.spice))];
  return unique.join(', ');
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = state.cart.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);
  const spiceSummary = getSpiceSummary();
  const listHTML = buildCartListHTML();

  const desktopList = document.getElementById('desktopCartItems');
  const drawerList = document.getElementById('cartItemsContainer');
  if (desktopList) desktopList.innerHTML = listHTML;
  if (drawerList) drawerList.innerHTML = listHTML;

  document.getElementById('cartCount').textContent = String(totalQty);
  document.getElementById('cartTriggerTotal').textContent = formatRupiah(subtotal);
  document.getElementById('bagCountBadge').textContent = String(totalQty);
  document.getElementById('drawerCountBadge').textContent = String(totalQty);

  document.getElementById('desktopCartQty').textContent = `${totalQty} Porsi`;
  document.getElementById('desktopCartSpice').textContent = spiceSummary;
  document.getElementById('desktopCartSubtotal').textContent = formatRupiah(subtotal);
  document.getElementById('desktopCartTotal').textContent = formatRupiah(subtotal);

  document.getElementById('drawerCartSpice').textContent = spiceSummary;
  document.getElementById('cartSubtotal').textContent = formatRupiah(subtotal);
  document.getElementById('drawerCartTotal').textContent = formatRupiah(subtotal);

  document.getElementById('mobileBagCount').textContent = `${totalQty} Porsi`;
  document.getElementById('mobileBagTotal').textContent = formatRupiah(subtotal);

  const clearBtn = document.getElementById('clearCartBtn');
  if (clearBtn) {
    clearBtn.classList.toggle('hidden', state.cart.length === 0);
  }
}

/* ==========================================================================
   WhatsApp Order Generator & Accessible Validation
   ========================================================================== */
function clearWaAlert() {
  const alertEl = document.getElementById('waFormAlert');
  if (!alertEl) return;
  alertEl.textContent = '';
  alertEl.classList.add('hidden');
}

function showWaAlert(msg) {
  const alertEl = document.getElementById('waFormAlert');
  if (!alertEl) return;
  alertEl.textContent = msg;
  alertEl.classList.remove('hidden');
  alertEl.focus();
}

function buildWhatsAppMessage() {
  const name = document.getElementById('waCustomerName').value.trim() || 'Pelanggan';
  const mode = document.getElementById('waDeliveryMode').value;
  const notes = document.getElementById('waNotes').value.trim();

  const lines = [
    'Halo Anatolia Kebab, saya ingin memesan:',
    ''
  ];

  if (state.cart.length === 0) {
    lines.push('1. 1x Anatolia Beef Kebab Roll (Regular, Medium) : Rp 24.000');
  } else {
    state.cart.forEach((entry, idx) => {
      const tops = entry.toppings && entry.toppings.length ? ` | Topping: ${entry.toppings.join(', ')}` : '';
      lines.push(
        `${idx + 1}. ${entry.qty}x ${entry.name} (${entry.size}, ${entry.spice}${tops}) : ${formatRupiah(
          entry.unitPrice * entry.qty
        )}`
      );
    });
  }

  const subtotal = state.cart.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);
  lines.push('');
  lines.push(`Subtotal: ${formatRupiah(subtotal || 24000)}`);
  lines.push(`Nama: ${name}`);
  lines.push(`Metode: ${mode}`);
  if (notes) lines.push(`Catatan: ${notes}`);

  const message = lines.join('\n');
  document.getElementById('waMessagePreview').value = message;
  document.getElementById('openWaLinkBtn').href = `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function openCartDrawer() {
  state.lastFocusedEl = document.activeElement;
  document.getElementById('cartDrawer').classList.remove('hidden');
  document.getElementById('closeCartBtn').focus();
}

function closeCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  if (drawer.classList.contains('hidden')) return;
  drawer.classList.add('hidden');
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
    state.lastFocusedEl.focus();
  }
}

function openWaModal() {
  document.getElementById('cartDrawer').classList.add('hidden');
  state.lastFocusedEl = document.activeElement;
  clearWaAlert();
  buildWhatsAppMessage();
  document.getElementById('waModal').classList.remove('hidden');
  document.getElementById('waCustomerName').focus();
}

function closeWaModal() {
  const modal = document.getElementById('waModal');
  if (modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  clearWaAlert();
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
    state.lastFocusedEl.focus();
  }
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
function initEvents() {
  // Hero Plate B Flagship Size & Spice Discs
  document.querySelectorAll('[data-hero-size]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.heroSize = btn.dataset.heroSize;
      syncHeroConfigurator();
    });
  });

  document.querySelectorAll('[data-hero-spice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.heroSpice = btn.dataset.heroSpice;
      syncHeroConfigurator();
    });
  });

  document.getElementById('heroQuickAddBtn').addEventListener('click', () => {
    const flagship = MENU_ITEMS[0];
    const sizeObj = SIZE_OPTIONS.find((s) => s.id === state.heroSize) || SIZE_OPTIONS[0];
    addItemToCart({
      item: flagship,
      size: state.heroSize,
      spice: state.heroSpice,
      toppings: [],
      unitPrice: flagship.basePrice + sizeObj.delta
    });
  });

  // Category Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      state.category = btn.dataset.category;
      renderMenu();
    });
  });

  // Spice Filter & Search
  document.getElementById('spiceFilter').addEventListener('change', (e) => {
    state.spiceFilter = e.target.value;
    renderMenu();
  });

  document.getElementById('menuSearch').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderMenu();
  });

  document.getElementById('resetMenuFilterBtn').addEventListener('click', () => {
    state.category = 'All';
    state.spiceFilter = 'All';
    state.search = '';
    document.getElementById('spiceFilter').value = 'All';
    document.getElementById('menuSearch').value = '';
    document.querySelectorAll('.tab-btn').forEach((b) => {
      const active = b.dataset.category === 'All';
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderMenu();
  });

  // Delegated Catalog & Cart Actions
  document.addEventListener('click', (e) => {
    const customizeBtn = e.target.closest('[data-customize-id]');
    if (customizeBtn) {
      openCustomModal(customizeBtn.dataset.customizeId);
      return;
    }

    const quickAddBtn = e.target.closest('[data-quick-add-id]');
    if (quickAddBtn) {
      const item = MENU_ITEMS.find((m) => m.id === quickAddBtn.dataset.quickAddId);
      if (item) {
        const defaultSpice = item.spice === 'Spicy' ? 'Extra Pedas' : item.spice;
        addItemToCart({
          item,
          size: 'Regular',
          spice: defaultSpice,
          toppings: [],
          unitPrice: item.basePrice
        });
      }
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-idx]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.qtyIdx);
      const delta = Number(qtyBtn.dataset.delta);
      if (state.cart[idx]) {
        state.cart[idx].qty += delta;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
        saveCart();
        renderCart();
      }
      return;
    }

    const removeBtn = e.target.closest('[data-remove-idx]');
    if (removeBtn) {
      const idx = Number(removeBtn.dataset.removeIdx);
      state.cart.splice(idx, 1);
      saveCart();
      renderCart();
      showToast('Item dihapus dari ringkasan pesanan.');
    }
  });

  // Customize Form
  const customForm = document.getElementById('customForm');
  customForm.addEventListener('change', () => {
    document.getElementById('customUnitPrice').textContent = formatRupiah(computeCustomUnitPrice());
  });

  customForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const item = MENU_ITEMS.find((i) => i.id === state.customizingItemId);
    if (!item) return;

    const size = document.querySelector('input[name="sizeChoice"]:checked')?.value || 'Regular';
    const spice = document.querySelector('input[name="spiceChoice"]:checked')?.value || 'Medium';
    const toppings = Array.from(document.querySelectorAll('input[name="toppingChoice"]:checked')).map((el) =>
      el.dataset.label.replace(/\s*\(\+Rp.*\)/, '')
    );
    const unitPrice = computeCustomUnitPrice();

    addItemToCart({ item, size, spice, toppings, unitPrice });
    closeCustomModal();
  });

  document.getElementById('closeCustomBtn').addEventListener('click', closeCustomModal);
  document.getElementById('customModal').addEventListener('click', (e) => {
    if (e.target.id === 'customModal') closeCustomModal();
  });

  // Header Bag Button: scroll to live Tri-Band Bag on desktop, open drawer on mobile
  document.getElementById('openCartBtn').addEventListener('click', () => {
    if (window.innerWidth > 1080) {
      const bagEl = document.getElementById('orderBag');
      if (bagEl) {
        bagEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      openCartDrawer();
    }
  });

  document.getElementById('mobileOpenBagBtn').addEventListener('click', openCartDrawer);
  document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
  document.getElementById('cartDrawer').addEventListener('click', (e) => {
    if (e.target.id === 'cartDrawer') closeCartDrawer();
  });

  document.getElementById('clearCartBtn').addEventListener('click', () => {
    state.cart = [];
    saveCart();
    renderCart();
    showToast('Ringkasan pesanan dikosongkan.');
  });

  // Checkout / WhatsApp Triggers
  document.getElementById('openWaModalBtn').addEventListener('click', openWaModal);
  document.getElementById('drawerCheckoutBtn').addEventListener('click', openWaModal);
  document.getElementById('mobileCheckoutBtn').addEventListener('click', openWaModal);
  document.getElementById('heroOrderBtn').addEventListener('click', openWaModal);
  document.getElementById('closeWaBtn').addEventListener('click', closeWaModal);
  document.getElementById('waModal').addEventListener('click', (e) => {
    if (e.target.id === 'waModal') closeWaModal();
  });

  ['waCustomerName', 'waDeliveryMode', 'waNotes'].forEach((id) => {
    document.getElementById(id).addEventListener('input', () => {
      clearWaAlert();
      buildWhatsAppMessage();
    });
    document.getElementById(id).addEventListener('change', () => {
      clearWaAlert();
      buildWhatsAppMessage();
    });
  });

  document.getElementById('openWaLinkBtn').addEventListener('click', (e) => {
    const mode = document.getElementById('waDeliveryMode').value;
    const notes = document.getElementById('waNotes').value.trim();
    if (mode.includes('Delivery') && !notes) {
      e.preventDefault();
      showWaAlert('Lengkapi alamat pengantaran pada kolom Catatan Tambahan sebelum mengirim pesanan delivery.');
    }
  });

  document.getElementById('copyWaBtn').addEventListener('click', async () => {
    const text = document.getElementById('waMessagePreview').value;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Format pesanan WhatsApp berhasil disalin.');
    } catch {
      document.getElementById('waMessagePreview').select();
      showToast('Teks dipilih. Tekan Ctrl+C untuk menyalin.');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCustomModal();
      closeCartDrawer();
      closeWaModal();
    }
  });
}

syncHeroConfigurator();
renderMenu();
renderCart();
initEvents();
