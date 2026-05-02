// ===== PRODUCT DATA =====
const products = [
  { id: 1, name: "Royal Burgundy Anarkali", type: "anarkali", color: "burgundy", price: 1299, oldPrice: 1899, rating: 4.8, reviews: 142, emoji: "??", bg: "linear-gradient(135deg,#800020,#c0392b)", badge: "Bestseller" },
  { id: 2, name: "Royal Blue Silk Long Kurti", type: "long", color: "blue", price: 1499, oldPrice: 2199, rating: 4.9, reviews: 203, emoji: "??", bg: "linear-gradient(135deg,#1a3a6b,#1e88e5)", badge: "New" },
  { id: 3, name: "Wine Red Short Kurti", type: "short", color: "burgundy", price: 799, oldPrice: 1199, rating: 4.5, reviews: 98, emoji: "??", bg: "linear-gradient(135deg,#5c1a4a,#8e24aa)", badge: "Sale" },
  { id: 4, name: "Navy Blue Printed Kurti", type: "printed", color: "navy", price: 999, oldPrice: 1499, rating: 4.7, reviews: 176, emoji: "??", bg: "linear-gradient(135deg,#0d1b4a,#1565c0)", badge: "" },
  { id: 5, name: "Deep Maroon Embroidered", type: "embroidered", color: "maroon", price: 1799, oldPrice: 2599, rating: 4.9, reviews: 88, emoji: "??", bg: "linear-gradient(135deg,#880e4f,#c2185b)", badge: "Premium" },
  { id: 6, name: "Cobalt Blue Short Kurti", type: "short", color: "blue", price: 699, oldPrice: 999, rating: 4.4, reviews: 64, emoji: "??", bg: "linear-gradient(135deg,#1565c0,#42a5f5)", badge: "" },
  { id: 7, name: "Burgundy Printed Kurti", type: "printed", color: "burgundy", price: 1099, oldPrice: 1599, rating: 4.6, reviews: 117, emoji: "??", bg: "linear-gradient(135deg,#800020,#e53935)", badge: "Trending" },
  { id: 8, name: "Midnight Blue Anarkali", type: "anarkali", color: "navy", price: 1599, oldPrice: 2299, rating: 4.8, reviews: 134, emoji: "??", bg: "linear-gradient(135deg,#0d1b4a,#283593)", badge: "New" },
  { id: 9, name: "Crimson Long Kurti", type: "long", color: "red", price: 1199, oldPrice: 1799, rating: 4.5, reviews: 91, emoji: "??", bg: "linear-gradient(135deg,#c62828,#e53935)", badge: "" },
  { id: 10, name: "Steel Blue Embroidered", type: "embroidered", color: "blue", price: 2099, oldPrice: 2999, rating: 5.0, reviews: 55, emoji: "??", bg: "linear-gradient(135deg,#1a3a6b,#0288d1)", badge: "Premium" },
  { id: 11, name: "Plum Purple Kurti", type: "short", color: "purple", price: 849, oldPrice: 1299, rating: 4.3, reviews: 79, emoji: "??", bg: "linear-gradient(135deg,#6a1b9a,#ab47bc)", badge: "" },
  { id: 12, name: "Teal Printed Long Kurti", type: "long", color: "teal", price: 1349, oldPrice: 1999, rating: 4.7, reviews: 102, emoji: "??", bg: "linear-gradient(135deg,#00695c,#26a69a)", badge: "New" },
  { id: 13, name: "Ivory White Anarkali", type: "anarkali", color: "white", price: 1899, oldPrice: 2799, rating: 4.8, reviews: 67, emoji: "??", bg: "linear-gradient(135deg,#f5f5f5,#e0e0e0)", badge: "Bridal" },
  { id: 14, name: "Onyx Black Kurti", type: "short", color: "black", price: 899, oldPrice: 1299, rating: 4.6, reviews: 143, emoji: "??", bg: "linear-gradient(135deg,#111,#333)", badge: "" },
  { id: 15, name: "Hot Pink Printed Kurti", type: "printed", color: "pink", price: 949, oldPrice: 1399, rating: 4.5, reviews: 88, emoji: "??", bg: "linear-gradient(135deg,#e91e8c,#f06292)", badge: "Trending" },
  { id: 16, name: "Burgundy Mirror Work", type: "embroidered", color: "burgundy", price: 2299, oldPrice: 3199, rating: 4.9, reviews: 61, emoji: "??", bg: "linear-gradient(135deg,#800020,#b71c1c)", badge: "Premium" }
];

let cart = [];
let wishlist = [];
let currentFilter = "all";
let currentColor = "all";
let currentSort = "default";
let visibleCount = 8;
let filteredProducts = [...products];

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const noResults = document.getElementById("noResults");
  const loadMoreWrap = document.getElementById("loadMoreWrap");
  let list = products.filter(p => {
    const typeMatch = currentFilter === "all" || p.type === currentFilter;
    const colorMatch = currentColor === "all" || p.color === currentColor;
    return typeMatch && colorMatch;
  });
  if (currentSort === "price-low") list.sort((a, b) => a.price - b.price);
  else if (currentSort === "price-high") list.sort((a, b) => b.price - a.price);
  else if (currentSort === "rating") list.sort((a, b) => b.rating - a.rating);
  filteredProducts = list;
  const label = document.getElementById("filterLabel");
  label.textContent = `Showing ${Math.min(visibleCount, list.length)} of ${list.length} kurtis`;
  if (list.length === 0) { noResults.style.display = "block"; grid.innerHTML = ""; loadMoreWrap.style.display = "none"; return; }
  noResults.style.display = "none";
  const show = list.slice(0, visibleCount);
  grid.innerHTML = show.map(p => `
    <div class="product-card" id="product-${p.id}">
      <div class="product-img" style="background:${p.bg}">
        <span class="product-emoji">${p.emoji}</span>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <button class="product-wishlist ${wishlist.includes(p.id) ? "active" : ""}" onclick="toggleWishlist(${p.id},event)">?</button>
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-type">${p.type.charAt(0).toUpperCase() + p.type.slice(1)} Kurti</div>
        <div class="product-rating">${"?".repeat(Math.round(p.rating))}${"?".repeat(5 - Math.round(p.rating))} <span>(${p.reviews})</span></div>
        <div class="price-row">
          <div>
            <span class="price">?${p.price}</span>
            ${p.oldPrice ? `<span class="price-old"> ?${p.oldPrice}</span>` : ""}
          </div>
          <button class="add-cart-btn" onclick="addToCart(${p.id},event)">+ Cart</button>
        </div>
      </div>
    </div>
  `).join("");
  grid.querySelectorAll(".product-card").forEach((card, i) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".add-cart-btn") || e.target.closest(".product-wishlist")) return;
      openModal(show[i]);
    });
  });
  loadMoreWrap.style.display = list.length > visibleCount ? "flex" : "none";
  loadMoreWrap.style.justifyContent = "center";
}

function loadMore() { visibleCount += 4; renderProducts(); }

function filterProducts(type) {
  currentFilter = type;
  visibleCount = 8;
  renderProducts();
  document.getElementById("filterLabel").textContent = `Filtered: ${type === "all" ? "All Kurtis" : type.charAt(0).toUpperCase() + type.slice(1)}`;
}

function filterByColor(color, btn) {
  currentColor = color;
  visibleCount = 8;
  document.querySelectorAll(".colour-chip").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts();
}

function sortProducts(type, btn) {
  currentSort = type;
  document.querySelectorAll(".sort-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts();
}

function searchProducts(query) {
  const q = query.toLowerCase();
  const grid = document.getElementById("productGrid");
  if (!q) { renderProducts(); return; }
  const list = products.filter(p => p.name.toLowerCase().includes(q) || p.type.toLowerCase().includes(q) || p.color.toLowerCase().includes(q));
  if (!list.length) { grid.innerHTML = "<p style='color:var(--muted);text-align:center;padding:40px;'>No results found.</p>"; return; }
  grid.innerHTML = list.map(p => `
    <div class="product-card" onclick="openModal(${JSON.stringify(p).replace(/"/g, "&quot;")})">
      <div class="product-img" style="background:${p.bg}"><span class="product-emoji">${p.emoji}</span></div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="price-row"><span class="price">?${p.price}</span><button class="add-cart-btn" onclick="event.stopPropagation();addToCart(${p.id},event)">+ Cart</button></div>
      </div>
    </div>
  `).join("");
}

// ===== WISHLIST =====
function toggleWishlist(id, e) {
  e.stopPropagation();
  if (wishlist.includes(id)) { wishlist = wishlist.filter(w => w !== id); showToast("Removed from wishlist"); }
  else { wishlist.push(id); showToast("Added to wishlist ?"); }
  renderProducts();
}

// ===== CART =====
function addToCart(id, e) {
  if (e) e.stopPropagation();
  const p = products.find(x => x.id === id);
  const existing = cart.find(x => x.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...p, qty: 1 });
  updateCart();
  showToast(`${p.name} added to cart!`);
}

function updateCart() {
  const count = cart.reduce((s, x) => s + x.qty, 0);
  document.getElementById("cartCount").textContent = count;
  const cartItems = document.getElementById("cartItems");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartFooter = document.getElementById("cartFooter");
  if (!cart.length) { cartEmpty.style.display = "block"; cartFooter.style.display = "none"; cartItems.innerHTML = ""; cartItems.appendChild(cartEmpty); return; }
  cartEmpty.style.display = "none";
  cartFooter.style.display = "block";
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img" style="background:${item.bg}">${item.emoji}</div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>?${item.price} � ${item.qty}</p>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">?</button>
    </div>
  `).join("");
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  document.getElementById("cartTotal").textContent = `?${total}`;
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCart();
  showToast("Item removed from cart");
}

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("open");
  document.getElementById("cartOverlay").classList.toggle("open");
}

function checkout() {
  showToast("?? Order placed! Thank you for shopping with KurtiKraft!");
  cart = [];
  updateCart();
  toggleCart();
}

// ===== MODAL =====
function openModal(p) {
  const body = document.getElementById("modalBody");
  body.innerHTML = `
    <div class="modal-product-img" style="background:${p.bg}">${p.emoji}</div>
    <div class="modal-product-name">${p.name}</div>
    <div class="modal-product-type">${p.type.charAt(0).toUpperCase() + p.type.slice(1)} Kurti � ${p.color.charAt(0).toUpperCase() + p.color.slice(1)}</div>
    <div class="modal-stars">${"?".repeat(Math.round(p.rating))} ${p.rating} (${p.reviews} reviews)</div>
    <div class="modal-price">?${p.price}</div>
    ${p.oldPrice ? `<div class="modal-old-price">MRP ?${p.oldPrice} (${Math.round((1 - p.price / p.oldPrice) * 100)}% off)</div>` : ""}
    <div class="size-label">Select Size:</div>
    <div class="size-options">
      ${["XS", "S", "M", "L", "XL", "2XL", "3XL"].map(s => `<button class="size-btn" onclick="selectSize(this)">${s}</button>`).join("")}
    </div>
    <button class="btn-primary full-width" onclick="addToCart(${p.id}); closeModal();">Add to Cart ??</button>
  `;
  document.getElementById("modalOverlay").classList.add("open");
  document.getElementById("productModal").classList.add("open");
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.getElementById("productModal").classList.remove("open");
}

function selectSize(btn) {
  document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

// ===== NAVBAR & SCROLL =====
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}
function closeMenu() {
  document.getElementById("navLinks").classList.remove("open");
}
function toggleSearch() {
  document.getElementById("searchBar").classList.toggle("open");
  if (document.getElementById("searchBar").classList.contains("open")) document.getElementById("searchInput").focus();
  else { document.getElementById("searchInput").value = ""; renderProducts(); }
}
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  if (window.scrollY > 60) nav.style.padding = "10px 5%";
  else nav.style.padding = "14px 5%";
  const btn = document.getElementById("backToTop");
  if (window.scrollY > 400) btn.classList.add("visible");
  else btn.classList.remove("visible");
});

// ===== TESTIMONIAL SLIDER =====
let currentSlide = 0;
const totalSlides = 5;
function initTestimonials() {
  const dots = document.getElementById("testimonialDots");
  dots.innerHTML = Array.from({ length: totalSlides }, (_, i) => `<div class="dot ${i === 0 ? "active" : ""}" onclick="goSlide(${i})"></div>`).join("");
  autoSlide();
}
function goSlide(n) {
  currentSlide = n;
  const track = document.getElementById("testimonialTrack");
  track.style.transform = `translateX(-${n * 344}px)`;
  document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === n));
}
function autoSlide() {
  setInterval(() => { currentSlide = (currentSlide + 1) % totalSlides; goSlide(currentSlide); }, 4000);
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3000);
}

// ===== CONTACT FORM =====
function submitForm(e) {
  e.preventDefault();
  document.getElementById("formSuccess").style.display = "block";
  document.getElementById("contactForm").reset();
  setTimeout(() => document.getElementById("formSuccess").style.display = "none", 4000);
}

// ===== NEWSLETTER =====
function subscribeNewsletter() {
  const email = document.getElementById("newsletterEmail").value;
  if (!email) return;
  document.getElementById("newsletterMsg").style.display = "block";
  document.getElementById("newsletterEmail").value = "";
  setTimeout(() => document.getElementById("newsletterMsg").style.display = "none", 4000);
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  initTestimonials();
  updateCart();
});
