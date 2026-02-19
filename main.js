/* ════════════════════════════════════════
   BuahKu — script.js
   Fitur: Produk, Cart, Checkout, Simulasi Bayar
   ════════════════════════════════════════ */

/* ════════════════════════════════════════
   DATA PRODUK
   Tambah atau edit produk di sini!
   ════════════════════════════════════════ */
const PRODUCTS = [
  {
    id: 1,
    name: "Mangga Harum Manis",
    emoji: "🥭",
    price: 28000,
    unit: "kg",
    desc: "Manis legit khas mangga Indramayu. Dipetik saat matang sempurna.",
    stock: 45,
    category: "lokal",
    badges: ["organic", "hot"],
  },
  {
    id: 2,
    name: "Jeruk Mandarin",
    emoji: "🍊",
    price: 35000,
    unit: "kg",
    desc: "Segar, manis-asam seimbang. Kaya vitamin C untuk imunitas.",
    stock: 30,
    category: "impor",
    badges: ["import"],
  },
  {
    id: 3,
    name: "Semangka Merah",
    emoji: "🍉",
    price: 12000,
    unit: "kg",
    desc: "Segar, manis, berair. Sempurna untuk hari-hari panas.",
    stock: 60,
    category: "lokal",
    badges: ["organic"],
  },
  {
    id: 4,
    name: "Apel Fuji",
    emoji: "🍎",
    price: 42000,
    unit: "kg",
    desc: "Renyah dan manis. Diimpor langsung dari kebun pilihan.",
    stock: 20,
    category: "impor",
    badges: ["import", "hot"],
  },
  {
    id: 5,
    name: "Strawberry Lokal",
    emoji: "🍓",
    price: 55000,
    unit: "kg",
    desc: "Merah merona, segar, asam manis. Dari kebun Batu, Malang.",
    stock: 8,
    category: "berry",
    badges: ["organic"],
  },
  {
    id: 6,
    name: "Pisang Cavendish",
    emoji: "🍌",
    price: 18000,
    unit: "kg",
    desc: "Kuning sempurna, manis alami, kaya kalium dan energi.",
    stock: 90,
    category: "lokal",
    badges: ["organic"],
  },
  {
    id: 7,
    name: "Anggur Hijau",
    emoji: "🍇",
    price: 65000,
    unit: "kg",
    desc: "Manis tanpa biji. Impor berkualitas, cocok untuk cemilan.",
    stock: 15,
    category: "impor",
    badges: ["import"],
  },
  {
    id: 8,
    name: "Melon Madu",
    emoji: "🍈",
    price: 22000,
    unit: "kg",
    desc: "Daging oranye, super manis, harum menggoda selera.",
    stock: 25,
    category: "tropis",
    badges: ["organic", "hot"],
  },
  {
    id: 9,
    name: "Kiwi Hijau",
    emoji: "🥝",
    price: 75000,
    unit: "kg",
    desc: "Segar asam manis, tinggi vitamin C dan serat. Impor pilihan.",
    stock: 12,
    category: "impor",
    badges: ["import"],
  },
  {
    id: 10,
    name: "Rambutan Lokal",
    emoji: "🍒",
    price: 20000,
    unit: "kg",
    desc: "Manis segar, daging tebal. Langsung dari kebun Sumatera.",
    stock: 50,
    category: "tropis",
    badges: ["organic"],
  },
  {
    id: 11,
    name: "Blueberry",
    emoji: "🫐",
    price: 95000,
    unit: "kg",
    desc: "Superfood kaya antioksidan. Cocok untuk camilan sehat.",
    stock: 5,
    category: "berry",
    badges: ["import"],
  },
  {
    id: 12,
    name: "Pepaya California",
    emoji: "🍑",
    price: 15000,
    unit: "kg",
    desc: "Daging merah lembut, manis, kaya betakaroten dan serat.",
    stock: 40,
    category: "lokal",
    badges: ["organic"],
  },
];

/* ════════════════════════════════════════
   BANK CONFIG (Simulasi)
════════════════════════════════════════ */
const BANK_CONFIG = {
  BCA:     { rekening: "1234-5678-90", atas_nama: "PT BuahKu Indonesia" },
  BRI:     { rekening: "0987-6543-21", atas_nama: "PT BuahKu Indonesia" },
  Mandiri: { rekening: "1122-3344-55", atas_nama: "PT BuahKu Indonesia" },
  BNI:     { rekening: "5566-7788-99", atas_nama: "PT BuahKu Indonesia" },
};

const SHIPPING_FEE = 15000;

/* ════════════════════════════════════════
   STATE (data sementara di memori)
════════════════════════════════════════ */
let cart = [];                // Array item keranjang
let currentFilter = "all";   // Filter produk aktif
let selectedBank = null;     // Bank yang dipilih di checkout

/* ════════════════════════════════════════
   INISIALISASI
════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  loadCartFromStorage();   // Ambil cart dari localStorage
  renderProducts();        // Tampilkan semua produk
  updateCartUI();          // Update badge & tampilan cart
  initNavbarScroll();      // Efek navbar saat scroll
});

/* ════════════════════════════════════════
   NAVIGASI HALAMAN
════════════════════════════════════════ */

/**
 * Tampilkan halaman tertentu (home / about)
 * @param {string} pageName - nama halaman
 */
function showPage(pageName) {
  // Sembunyikan semua halaman
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  // Tampilkan halaman yang diminta
  const target = document.getElementById(`page-${pageName}`);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  // Tutup menu mobile jika terbuka
  closeMobileMenu();
}

/** Scroll ke section produk di halaman home */
function scrollToProducts() {
  const el = document.getElementById("products");
  if (el) {
    setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  }
}

/* ── Mobile Menu ── */
function toggleMobileMenu() {
  const links = document.getElementById("navLinks");
  const ham = document.getElementById("hamburger");
  links.classList.toggle("open");
  ham.classList.toggle("open");
}
function closeMobileMenu() {
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("hamburger").classList.remove("open");
}

/* ── Navbar scroll effect ── */
function initNavbarScroll() {
  window.addEventListener("scroll", () => {
    const nav = document.getElementById("navbar");
    nav.classList.toggle("scrolled", window.scrollY > 10);
  });
}

/* ════════════════════════════════════════
   RENDER PRODUK
════════════════════════════════════════ */

/**
 * Render semua produk ke grid, bisa difilter
 * @param {string} filter - kategori filter
 */
function renderProducts(filter = "all") {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  // Filter produk sesuai kategori
  const filtered = filter === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text-muted)">
      <div style="font-size:3rem;margin-bottom:1rem">🔍</div>
      <p>Tidak ada produk di kategori ini.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => buildProductCard(p, i)).join("");
}

/**
 * Buat HTML untuk satu card produk
 * @param {Object} p - data produk
 * @param {number} i - index (untuk animasi delay)
 * @returns {string} HTML string
 */
function buildProductCard(p, i) {
  // Hitung stok status
  const stockStatus = p.stock === 0 ? "empty" : p.stock <= 10 ? "low" : "";
  const stockText   = p.stock === 0 ? "Habis" : p.stock <= 10 ? `Stok: ${p.stock}` : `Stok: ${p.stock}`;

  // Buat badge HTML
  const badgeMap = {
    organic: `<span class="badge badge-organic">Organik</span>`,
    hot:     `<span class="badge badge-hot">🔥 Terlaris</span>`,
    import:  `<span class="badge badge-import">Impor</span>`,
  };
  const badges = (p.badges || []).map(b => badgeMap[b] || "").join("");
  const lowBadge = (p.stock > 0 && p.stock <= 10)
    ? `<span class="badge badge-low">⚡ Hampir Habis</span>`
    : "";

  const isDisabled = p.stock === 0 ? "disabled" : "";
  const btnText = p.stock === 0 ? "Stok Habis" : `+ Tambah ke Keranjang`;

  return `
    <div class="product-card" style="animation-delay:${i * 0.06}s">
      <div class="product-badge-wrap">${badges}${lowBadge}</div>
      <div class="product-img-wrap">
        <span class="product-img-emoji" role="img" aria-label="${p.name}">${p.emoji}</span>
      </div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-meta">
          <div class="product-price">
            ${formatRupiah(p.price)}
            <small> / ${p.unit}</small>
          </div>
          <div class="product-stock ${stockStatus}">${stockText}</div>
        </div>
        <button
          class="btn-addcart"
          onclick="addToCart(${p.id})"
          ${isDisabled}
          aria-label="Tambah ${p.name} ke keranjang"
        >
          ${btnText}
        </button>
      </div>
    </div>
  `;
}

/**
 * Filter produk berdasarkan kategori
 * @param {string} filter - kategori
 * @param {HTMLElement} btnEl - tombol yang diklik
 */
function filterProducts(filter, btnEl) {
  currentFilter = filter;
  // Update tombol aktif
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderProducts(filter);
}

/* ════════════════════════════════════════
   CART — TAMBAH ITEM
════════════════════════════════════════ */

/**
 * Tambah produk ke keranjang
 * @param {number} productId - ID produk
 */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product || product.stock === 0) return;

  // Cek apakah item sudah ada di cart
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    // Cek stok maksimal
    if (existing.qty >= product.stock) {
      showToast(`⚠️ Stok ${product.name} hanya ${product.stock} ${product.unit}!`);
      return;
    }
    existing.qty += 1;
  } else {
    // Tambah item baru ke cart
    cart.push({
      id:    product.id,
      name:  product.name,
      emoji: product.emoji,
      price: product.price,
      unit:  product.unit,
      qty:   1,
    });
  }

  saveCartToStorage();
  updateCartUI();
  showToast(`✅ ${product.name} ditambahkan ke keranjang!`);

  // Animasi badge
  const badge = document.getElementById("cartBadge");
  badge.classList.remove("pulse");
  void badge.offsetWidth; // reflow untuk restart animasi
  badge.classList.add("pulse");
  setTimeout(() => badge.classList.remove("pulse"), 400);
}

/* ════════════════════════════════════════
   CART — UPDATE QUANTITY
════════════════════════════════════════ */

/**
 * Update jumlah item di cart
 * @param {number} productId - ID produk
 * @param {number} delta - +1 atau -1
 */
function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  const product = PRODUCTS.find(p => p.id === productId);
  const newQty = item.qty + delta;

  if (newQty <= 0) {
    removeFromCart(productId);
    return;
  }
  if (product && newQty > product.stock) {
    showToast(`⚠️ Stok tersisa hanya ${product.stock} ${product.unit}!`);
    return;
  }

  item.qty = newQty;
  saveCartToStorage();
  updateCartUI();
}

/* ════════════════════════════════════════
   CART — HAPUS ITEM
════════════════════════════════════════ */

/**
 * Hapus item dari cart
 * @param {number} productId - ID produk
 */
function removeFromCart(productId) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  cart = cart.filter(i => i.id !== productId);
  saveCartToStorage();
  updateCartUI();
  showToast(`🗑️ ${item.name} dihapus dari keranjang`);
}

/** Kosongkan seluruh cart */
function clearCart() {
  if (cart.length === 0) return;
  if (!confirm("Yakin ingin mengosongkan keranjang?")) return;
  cart = [];
  saveCartToStorage();
  updateCartUI();
  showToast("🛒 Keranjang dikosongkan");
}

/* ════════════════════════════════════════
   CART — RENDER UI
════════════════════════════════════════ */

/** Update semua tampilan yang berkaitan dengan cart */
function updateCartUI() {
  updateCartBadge();
  renderCartItems();
  updateCartTotals();
}

/** Update badge jumlah item di icon keranjang */
function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  badge.textContent = total > 99 ? "99+" : total;
  badge.classList.toggle("hidden", total === 0);
}

/** Render daftar item di sidebar cart */
function renderCartItems() {
  const container = document.getElementById("cartItems");
  const footer = document.getElementById("cartFooter");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <h3>Keranjang Masih Kosong</h3>
        <p>Yuk, tambahkan buah segar pilihanmu!</p>
      </div>`;
    if (footer) footer.style.display = "none";
    return;
  }

  if (footer) footer.style.display = "block";

  container.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatRupiah(item.price)} / ${item.unit}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)" aria-label="Kurangi">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, +1)" aria-label="Tambah">+</button>
          <span class="cart-item-subtotal" style="margin-left:.4rem">${formatRupiah(item.price * item.qty)}</span>
        </div>
      </div>
      <button class="cart-item-delete" onclick="removeFromCart(${item.id})" aria-label="Hapus ${item.name}">✕</button>
    </div>
  `).join("");
}

/** Hitung dan tampilkan total harga di cart */
function updateCartTotals() {
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = cart.length > 0 ? SHIPPING_FEE : 0;
  // Gratis ongkir jika subtotal >= 100rb
  const finalShipping = subtotal >= 100000 ? 0 : shipping;
  const total = subtotal + finalShipping;

  const subEl      = document.getElementById("cartSubtotal");
  const shipEl     = document.getElementById("cartShipping");
  const totalEl    = document.getElementById("cartTotal");

  if (subEl)   subEl.textContent   = formatRupiah(subtotal);
  if (shipEl)  shipEl.textContent  = finalShipping === 0
    ? "Gratis! 🎉"
    : formatRupiah(finalShipping);
  if (totalEl) totalEl.textContent = formatRupiah(total);
}

/* ════════════════════════════════════════
   CART — OPEN / CLOSE
════════════════════════════════════════ */
function openCart() {
  document.getElementById("cartSidebar").classList.add("open");
  document.getElementById("cartOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  document.getElementById("cartSidebar").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("active");
  document.body.style.overflow = "";
}

/* ════════════════════════════════════════
   CHECKOUT — STEP 1 (Form)
════════════════════════════════════════ */

/** Buka modal checkout */
function openCheckout() {
  if (cart.length === 0) {
    showToast("⚠️ Keranjangmu masih kosong!");
    return;
  }
  closeCart();
  // Reset ke step 1
  goToStep(1);
  // Tampilkan ringkasan order di form
  renderOrderSummaryMini();
  // Buka overlay
  document.getElementById("checkoutOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

/** Tutup modal checkout */
function closeCheckout() {
  document.getElementById("checkoutOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

/** Render ringkasan kecil di form checkout */
function renderOrderSummaryMini() {
  const subtotal     = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const finalShipping = subtotal >= 100000 ? 0 : SHIPPING_FEE;
  const total        = subtotal + finalShipping;
  const itemLines    = cart.map(i => `
    <div class="summary-row">
      <span>${i.emoji} ${i.name} ×${i.qty}</span>
      <span>${formatRupiah(i.price * i.qty)}</span>
    </div>
  `).join("");

  document.getElementById("orderSummaryMini").innerHTML = `
    ${itemLines}
    <div class="summary-row">
      <span>Ongkir</span>
      <span>${finalShipping === 0 ? "Gratis 🎉" : formatRupiah(finalShipping)}</span>
    </div>
    <div class="summary-row total-row">
      <span>Total Bayar</span>
      <span>${formatRupiah(total)}</span>
    </div>
  `;
}

/**
 * Pilih bank transfer
 * @param {HTMLElement} el - elemen bank yang diklik
 */
function selectBank(el) {
  document.querySelectorAll(".bank-opt").forEach(b => b.classList.remove("selected"));
  el.classList.add("selected");
  selectedBank = el.dataset.bank;
}

/* ════════════════════════════════════════
   CHECKOUT — STEP 2 (Payment)
════════════════════════════════════════ */

/** Validasi form dan lanjut ke halaman pembayaran */
function proceedToPayment() {
  const name    = document.getElementById("buyerName").value.trim();
  const phone   = document.getElementById("buyerPhone").value.trim();
  const address = document.getElementById("buyerAddress").value.trim();

  // Validasi input
  if (!name)    { shakeInput("buyerName");    showToast("⚠️ Nama harus diisi!"); return; }
  if (!phone)   { shakeInput("buyerPhone");   showToast("⚠️ No. HP harus diisi!"); return; }
  if (!address) { shakeInput("buyerAddress"); showToast("⚠️ Alamat harus diisi!"); return; }
  if (!selectedBank) { showToast("⚠️ Pilih bank terlebih dahulu!"); return; }

  // Hitung total
  const subtotal      = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const finalShipping = subtotal >= 100000 ? 0 : SHIPPING_FEE;
  const total         = subtotal + finalShipping;
  const bankInfo      = BANK_CONFIG[selectedBank];

  // Render info pembayaran
  document.getElementById("paymentInfo").innerHTML = `
    <div class="payment-info-row">
      <span>Bank Tujuan</span>
      <span><strong>${selectedBank}</strong></span>
    </div>
    <div class="payment-info-row">
      <span>No. Rekening</span>
      <span><strong>${bankInfo.rekening}</strong></span>
    </div>
    <div class="payment-info-row">
      <span>Atas Nama</span>
      <span>${bankInfo.atas_nama}</span>
    </div>
    <div class="payment-info-row">
      <span>Total Transfer</span>
      <span><strong style="font-size:1.25rem;color:var(--orange-dark)">${formatRupiah(total)}</strong></span>
    </div>
  `;

  // Render langkah m-banking
  document.getElementById("paymentSteps").innerHTML = `
    <li>Buka aplikasi m-banking <strong>${selectedBank}</strong> di HP kamu.</li>
    <li>Pilih menu <strong>"Transfer"</strong> atau <strong>"Bayar"</strong>.</li>
    <li>Masukkan nomor rekening: <strong>${bankInfo.rekening}</strong></li>
    <li>Masukkan nominal transfer tepat: <strong>${formatRupiah(total)}</strong></li>
    <li>Pastikan nama tujuan tertera: <strong>${bankInfo.atas_nama}</strong></li>
    <li>Konfirmasi dan selesaikan transfer, lalu klik tombol di bawah.</li>
  `;

  goToStep(2);
}

/** Kembali ke form dari halaman pembayaran */
function goBackToForm() {
  goToStep(1);
}

/* ════════════════════════════════════════
   CHECKOUT — STEP 3 (Sukses)
════════════════════════════════════════ */

/** Simulasi konfirmasi pembayaran */
function confirmPayment() {
  const name = document.getElementById("buyerName").value.trim();
  // Buat kode order unik
  const orderCode = "BK-" + Date.now().toString(36).toUpperCase();

  document.getElementById("successName").textContent = name;
  document.getElementById("orderCode").textContent   = orderCode;

  goToStep(3);
}

/** Selesai order, kembali ke beranda */
function finishOrder() {
  // Kosongkan cart setelah order selesai
  cart = [];
  saveCartToStorage();
  updateCartUI();

  // Tutup modal
  closeCheckout();

  // Reset form
  document.getElementById("buyerName").value    = "";
  document.getElementById("buyerPhone").value   = "";
  document.getElementById("buyerAddress").value = "";
  document.querySelectorAll(".bank-opt").forEach(b => b.classList.remove("selected"));
  selectedBank = null;

  showPage("home");
  showToast("🎉 Terima kasih sudah berbelanja di BuahKu!");
}

/* ════════════════════════════════════════
   STEP NAVIGATION
════════════════════════════════════════ */

/**
 * Pindah ke step checkout tertentu
 * @param {number} stepNum - nomor step (1, 2, 3)
 */
function goToStep(stepNum) {
  document.querySelectorAll(".checkout-step").forEach(s => s.classList.remove("active"));
  const target = document.getElementById(`checkoutStep${stepNum}`);
  if (target) {
    target.classList.add("active");
    // Scroll modal ke atas
    const modal = document.querySelector(".modal");
    if (modal) modal.scrollTop = 0;
  }
}

/* ════════════════════════════════════════
   LOCALSTORAGE
════════════════════════════════════════ */

/** Simpan cart ke localStorage */
function saveCartToStorage() {
  try {
    localStorage.setItem("buahku_cart", JSON.stringify(cart));
  } catch (e) {
    console.warn("Gagal menyimpan cart:", e);
  }
}

/** Ambil cart dari localStorage */
function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem("buahku_cart");
    if (saved) {
      cart = JSON.parse(saved);
    }
  } catch (e) {
    console.warn("Gagal memuat cart:", e);
    cart = [];
  }
}

/* ════════════════════════════════════════
   UTILITAS
════════════════════════════════════════ */

/**
 * Format angka ke format Rupiah
 * @param {number} num - angka
 * @returns {string} "Rp 12.000"
 */
function formatRupiah(num) {
  return "Rp " + num.toLocaleString("id-ID");
}

/**
 * Tampilkan toast notifikasi sementara
 * @param {string} message - pesan yang ditampilkan
 * @param {number} duration - durasi tampil dalam ms (default 2500)
 */
function showToast(message, duration = 2500) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), duration);
}

/**
 * Animasi goyang pada input yang invalid
 * @param {string} inputId - ID elemen input
 */
function shakeInput(inputId) {
  const el = document.getElementById(inputId);
  if (!el) return;
  el.style.borderColor = "#ef4444";
  el.style.animation = "shake .35s ease";
  setTimeout(() => {
    el.style.animation = "";
    el.style.borderColor = "";
  }, 400);
}

/* ── Tambahkan keyframe shake ke dokumen ── */
const shakeStyle = document.createElement("style");
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-6px); }
    40% { transform: translateX(6px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(4px); }
  }
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.4); }
    100% { transform: scale(1); }
  }
  .cart-badge.pulse { animation: pulse .3s ease; }
`;
document.head.appendChild(shakeStyle);

/* ════════════════════════════════════════
   KEYBOARD ACCESSIBILITY
════════════════════════════════════════ */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    // Tutup modal/sidebar yang terbuka
    if (document.getElementById("checkoutOverlay").classList.contains("open")) {
      closeCheckout();
    } else if (document.getElementById("cartSidebar").classList.contains("open")) {
      closeCart();
    }
  }
});

/* ════════════════════════════════════════
   SMOOTH SCROLL untuk anchor link
════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    const href = this.getAttribute("href");
    if (href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ════════════════════════════════════════
   INTERSECTION OBSERVER (Fade-in on scroll)
   Membuat elemen muncul saat di-scroll ke
════════════════════════════════════════ */
const observerOptions = {
  root: null,
  threshold: 0.1,
  rootMargin: "0px 0px -40px 0px",
};
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elemen-elemen yang perlu fade-in
document.querySelectorAll(".about-card, .feature-item, .about-story").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(24px)";
  el.style.transition = "opacity .5s ease, transform .5s ease";
  observer.observe(el);
});