const MENU_ITEMS = [
  {
    id: 'kebab-roll-signature',
    name: 'Anatolia Beef Kebab Roll',
    category: 'Signatures',
    basePrice: 24000,
    spice: 'Medium',
    dietTag: 'Best Seller',
    image: 'gambar/kebab%20roll.jpeg',
    imageAlt: 'Anatolia Beef Kebab Roll',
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
    imageAlt: 'Smoked Chicken Shawarma Roll',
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
    imageAlt: 'Fire Harissa Lamb Roll',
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
    imageAlt: 'Royal Doner Kebab Plate',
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
    imageAlt: 'Garden Falafel & Pita Platter',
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
    desc: 'Kentang goreng potongan tebal ditaburi garam laut, paprika asap, dan bubuk sumac asam-segar dengan cocolan garlic toum.'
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
  fries: `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Sumac Fries">
    <rect width="400" height="250" fill="#f5ebdd"/>
    <ellipse cx="200" cy="196" rx="115" ry="22" fill="#e4d5c3"/>
    <rect x="135" y="95" width="130" height="92" rx="14" fill="#b43b1b"/>
    <g fill="#e5a93c" stroke="#8f2d13" stroke-width="1.5">
      <rect x="148" y="54" width="16" height="58" rx="4" transform="rotate(-8 148 54)"/>
      <rect x="174" y="42" width="16" height="68" rx="4"/>
      <rect x="200" y="38" width="16" height="72" rx="4"/>
      <rect x="226" y="48" width="16" height="64" rx="4" transform="rotate(7 226 48)"/>
    </g>
    <circle cx="305" cy="168" r="24" fill="#ffffff" stroke="#3c2a21" stroke-width="2"/>
    <circle cx="305" cy="168" r="14" fill="#fdf3d7"/>
  </svg>`,
  drink: `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Minuman Segar Timur Tengah">
    <rect width="400" height="250" fill="#f5ebdd"/>
    <path d="M150 62 H250 L236 196 H164 Z" fill="#ffffff" stroke="#3c2a21" stroke-width="2.5"/>
    <path d="M158 98 H242 L234 190 H166 Z" fill="#e7f0e4"/>
    <ellipse cx="200" cy="98" rx="42" ry="9" fill="#d2e4cd"/>
    <path d="M214 34 L198 122" stroke="#b43b1b" stroke-width="5" stroke-linecap="round"/>
    <circle cx="185" cy="84" r="10" fill="#3e6235"/>
    <circle cx="196" cy="78" r="8" fill="#527e46"/>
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
  cart: loadCart(),
  customizingItemId: null
};

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_CART);
    return raw ? JSON.parse(raw) : [];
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

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add('hidden'), 2500);
}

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
  const items = getFilteredMenu();

  if (items.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = items
    .map((item) => {
      const media = item.image
        ? `<img src="${item.image}" alt="${escapeHTML(item.imageAlt || item.name)}">`
        : SVG_SIDES[item.svgType] || SVG_SIDES.fries;
      return `
        <article class="menu-card">
          <div class="menu-card__media">
            ${media}
            <span class="menu-card__spice">${escapeHTML(item.spice)}</span>
          </div>
          <div class="menu-card__body">
            <div class="menu-card__cat">
              <span class="eyebrow">${escapeHTML(item.category)}</span>
              <span class="diet-tag">${escapeHTML(item.dietTag)}</span>
            </div>
            <h3 class="menu-card__title">${escapeHTML(item.name)}</h3>
            <p class="menu-card__desc">${escapeHTML(item.desc)}</p>
            <div class="menu-card__foot">
              <span class="menu-card__price">${formatRupiah(item.basePrice)}</span>
              <button type="button" class="btn btn--primary" data-customize-id="${item.id}">Racik &amp; Pesan</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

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

  document.getElementById('customCategory').textContent = item.category;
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
}

function closeCustomModal() {
  document.getElementById('customModal').classList.add('hidden');
  state.customizingItemId = null;
}

function renderCart() {
  const container = document.getElementById('cartItemsContainer');
  const totalQty = state.cart.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = state.cart.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);

  document.getElementById('cartCount').textContent = String(totalQty);
  document.getElementById('cartTriggerTotal').textContent = formatRupiah(subtotal);
  document.getElementById('cartSubtotal').textContent = formatRupiah(subtotal);

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <p>Keranjang belanja masih kosong.</p>
        <p style="font-size:0.85rem;">Pilih menu kebab favorit Anda lalu racik tingkat kepedasan dan topping.</p>
      </div>`;
    return;
  }

  container.innerHTML = state.cart
    .map(
      (entry, idx) => `
      <div class="cart-item">
        <div class="cart-item__top">
          <strong>${escapeHTML(entry.name)}</strong>
          <button type="button" class="remove-btn" data-remove-idx="${idx}">Hapus</button>
        </div>
        <div class="cart-item__meta">
          Porsi ${escapeHTML(entry.size)} · Pedas: ${escapeHTML(entry.spice)}
          ${entry.toppings.length ? `<br>+ ${escapeHTML(entry.toppings.join(', '))}` : ''}
        </div>
        <div class="cart-item__bottom">
          <div class="qty-box">
            <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="-1" aria-label="Kurangi jumlah">-</button>
            <span class="mono">${entry.qty}</span>
            <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="1" aria-label="Tambah jumlah">+</button>
          </div>
          <strong class="mono">${formatRupiah(entry.unitPrice * entry.qty)}</strong>
        </div>
      </div>`
    )
    .join('');
}

function buildWhatsAppMessage() {
  const name = document.getElementById('waCustomerName').value.trim() || 'Pelanggan';
  const mode = document.getElementById('waDeliveryMode').value;
  const notes = document.getElementById('waNotes').value.trim();

  const lines = [
    'Halo Kebab Turki Anatolia, saya ingin memesan:',
    ''
  ];

  if (state.cart.length === 0) {
    lines.push('1x Anatolia Beef Kebab Roll (Regular, Medium)');
  } else {
    state.cart.forEach((entry, idx) => {
      const tops = entry.toppings.length ? ` | Topping: ${entry.toppings.join(', ')}` : '';
      lines.push(
        `${idx + 1}. ${entry.qty}x ${entry.name} (${entry.size}, ${entry.spice}${tops}) — ${formatRupiah(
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

function initEvents() {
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

  document.addEventListener('click', (e) => {
    const customizeBtn = e.target.closest('[data-customize-id]');
    if (customizeBtn) {
      openCustomModal(customizeBtn.dataset.customizeId);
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
    }
  });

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
    closeCustomModal();
    showToast(`${item.name} ditambahkan ke keranjang.`);
  });

  document.getElementById('closeCustomBtn').addEventListener('click', closeCustomModal);
  document.getElementById('customModal').addEventListener('click', (e) => {
    if (e.target.id === 'customModal') closeCustomModal();
  });

  const cartDrawer = document.getElementById('cartDrawer');
  document.getElementById('openCartBtn').addEventListener('click', () => {
    cartDrawer.classList.remove('hidden');
  });
  document.getElementById('closeCartBtn').addEventListener('click', () => {
    cartDrawer.classList.add('hidden');
  });
  cartDrawer.addEventListener('click', (e) => {
    if (e.target === cartDrawer) cartDrawer.classList.add('hidden');
  });

  document.getElementById('clearCartBtn').addEventListener('click', () => {
    state.cart = [];
    saveCart();
    renderCart();
    showToast('Keranjang belanja dikosongkan.');
  });

  const waModal = document.getElementById('waModal');
  function openWaModal() {
    cartDrawer.classList.add('hidden');
    buildWhatsAppMessage();
    waModal.classList.remove('hidden');
  }

  document.getElementById('openWaModalBtn').addEventListener('click', openWaModal);
  document.getElementById('heroOrderBtn').addEventListener('click', openWaModal);
  document.getElementById('closeWaBtn').addEventListener('click', () => waModal.classList.add('hidden'));
  waModal.addEventListener('click', (e) => {
    if (e.target === waModal) waModal.classList.add('hidden');
  });

  ['waCustomerName', 'waDeliveryMode', 'waNotes'].forEach((id) => {
    document.getElementById(id).addEventListener('input', buildWhatsAppMessage);
    document.getElementById(id).addEventListener('change', buildWhatsAppMessage);
  });

  document.getElementById('copyWaBtn').addEventListener('click', async () => {
    const text = document.getElementById('waMessagePreview').value;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Format pesanan WhatsApp disalin!');
    } catch {
      document.getElementById('waMessagePreview').select();
      showToast('Teks dipilih, silakan tekan Ctrl+C.');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCustomModal();
      cartDrawer.classList.add('hidden');
      waModal.classList.add('hidden');
    }
  });
}

renderMenu();
renderCart();
initEvents();
