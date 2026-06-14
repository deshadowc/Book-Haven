# Book Haven Final Site Paste Pack

## index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Book Haven Bookstore | Home</title>
  <link rel="stylesheet" href="styles.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header class="site-header">
    <div class="header-wrap">
      <div class="brand">
        <img src="assets/Client3_Notebook.png" alt="Book Haven Bookstore logo">
        <div class="brand-text">
          <h1>Book Haven Bookstore</h1>
          <p>Celebrating the written word and literary discovery.</p>
        </div>
      </div>
      <nav class="site-nav" aria-label="Primary">
        <a href="index.html">Home</a>
        <a href="gallery.html">Gallery</a>
        <a href="about.html">About Us</a>
        <a href="staff-picks.html">Staff Picks</a>
      </nav>
    </div>
  </header>

  <main class="main-wrap">
    <section class="hero">
      <div class="hero-copy">
        <h2>Discover Your Next Read</h2>
        <p>Book Haven Bookstore is a local treasure for readers, students, and knowledge seekers. The store offers books, magazines, journals, and office supplies in a warm and welcoming setting that supports literary discovery and intellectual growth.</p>
        <div class="btn-row">
          <a class="btn" href="gallery.html">Browse Collection</a>
          <a class="btn btn-secondary" href="staff-picks.html">View Staff Picks</a>
        </div>
      </div>
      <div>
        <img src="assets/Client3_ToteBag.png" alt="Book-themed tote bag reading 'All I do is read'">
      </div>
    </section>

    <section>
      <h2 class="section-title">Featured Titles</h2>
      <div id="featured-books" class="card-grid three-up"></div>
    </section>

    <section>
      <h2 class="section-title">Why Shop Here</h2>
      <div class="card-grid two-up">
        <article class="card">
          <h3>Bookstore Experience</h3>
          <ul class="list-clean">
            <li>Diverse selection of books, magazines, journals, and office supplies</li>
            <li>Welcoming space for students, avid readers, and local visitors</li>
            <li>Curated recommendations that encourage literary discovery</li>
          </ul>
        </article>
        <article class="card">
          <h3>Reader-Friendly Categories</h3>
          <table class="simple-table">
            <tr><td>Fiction</td><td>Fantasy</td><td>Travel</td></tr>
            <tr><td>Food & Lifestyle</td><td>Journals</td><td>Office Supplies</td></tr>
          </table>
        </article>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-wrap">
      <form class="subscribe-form" aria-label="Newsletter Subscription Form">
        <label class="sr-only" for="home-subscribe-email">Subscribe to our newsletter</label>
        <input type="email" id="home-subscribe-email" placeholder="Enter your email" required>
        <button type="submit">Subscribe</button>
      </form>
      <div class="footer-links">
        <a href="index.html">Home</a>
        <a href="gallery.html">Gallery</a>
        <a href="about.html">About Us</a>
        <a href="staff-picks.html">Staff Picks</a>
      </div>
    </div>
  </footer>
</body>
</html>

```

## gallery.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Book Haven Bookstore | Gallery</title>
  <link rel="stylesheet" href="styles.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header class="site-header">
    <div class="header-wrap">
      <div class="brand">
        <img src="assets/Client3_Notebook.png" alt="Book Haven Bookstore logo">
        <div class="brand-text">
          <h1>Gallery</h1>
          <p>Browse books, magazines, and bookstore accessories.</p>
        </div>
      </div>
      <nav class="site-nav" aria-label="Primary">
        <a href="index.html">Home</a>
        <a href="gallery.html">Gallery</a>
        <a href="about.html">About Us</a>
        <a href="staff-picks.html">Staff Picks</a>
      </nav>
    </div>
  </header>

  <main class="main-wrap">
    <section>
      <div class="gallery-actions">
        <div>
          <h2 class="section-title">Browse Our Collection</h2>
          <p>The Gallery page displays the bookstore items and allows visitors to add items to the shopping cart.</p>
        </div>
        <div class="btn-row">
          <button id="view-cart-btn" class="btn" type="button">View Cart (<span id="cart-count">0</span>)</button>
        </div>
      </div>
      <div id="gallery-grid" class="gallery-grid"></div>
    </section>
  </main>

  <div id="cart-modal" class="modal" aria-hidden="true">
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div class="modal-header">
        <h2 id="cart-title">Shopping Cart</h2>
        <button id="close-cart-btn" class="modal-close" type="button" aria-label="Close cart">×</button>
      </div>
      <p id="cart-empty-state">Your cart is currently empty.</p>
      <div id="cart-items"></div>
      <div class="btn-row" style="margin-top:16px;">
        <button id="clear-cart-btn" class="btn btn-secondary" type="button">Clear Cart</button>
        <button id="process-order-btn" class="btn" type="button">Process Order</button>
      </div>
    </div>
  </div>

  <footer class="site-footer">
    <div class="footer-wrap">
      <form class="subscribe-form" aria-label="Newsletter Subscription Form">
        <label class="sr-only" for="gallery-subscribe-email">Subscribe to our newsletter</label>
        <input type="email" id="gallery-subscribe-email" placeholder="Enter your email" required>
        <button type="submit">Subscribe</button>
      </form>
      <div class="footer-links">
        <a href="index.html">Home</a>
        <a href="gallery.html">Gallery</a>
        <a href="about.html">About Us</a>
        <a href="staff-picks.html">Staff Picks</a>
      </div>
    </div>
  </footer>
</body>
</html>

```

## about.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Book Haven Bookstore | About Us</title>
  <link rel="stylesheet" href="styles.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header class="site-header">
    <div class="header-wrap">
      <div class="brand">
        <img src="assets/Client3_Notebook.png" alt="Book Haven Bookstore logo">
        <div class="brand-text">
          <h1>About Us</h1>
          <p>Learn about the bookstore and get in touch.</p>
        </div>
      </div>
      <nav class="site-nav" aria-label="Primary">
        <a href="index.html">Home</a>
        <a href="gallery.html">Gallery</a>
        <a href="about.html">About Us</a>
        <a href="staff-picks.html">Staff Picks</a>
      </nav>
    </div>
  </header>

  <main class="main-wrap">
    <section class="about-layout">
      <div>
        <article class="card">
          <h2 class="section-title">About Book Haven Bookstore</h2>
          <p>Book Haven Bookstore serves a broad audience of avid readers, students, and individuals searching for high-quality reading materials and office essentials. The website theme celebrates the written word, creates an inviting digital space that encourages literary discovery, and supports intellectual growth.</p>
        </article>

        <article class="card" style="margin-top:18px;">
          <h2 class="section-title">Business Hours</h2>
          <table class="simple-table">
            <tr><th>Day</th><th>Hours</th></tr>
            <tr><td>Monday - Friday</td><td>9:00 a.m. - 8:00 p.m.</td></tr>
            <tr><td>Saturday</td><td>10:00 a.m. - 6:00 p.m.</td></tr>
            <tr><td>Sunday</td><td>11:00 a.m. - 5:00 p.m.</td></tr>
          </table>
        </article>
      </div>

      <div class="form-card">
        <h2 class="section-title">Contact Us</h2>
        <form id="contact-form">
          <label for="name">Name:</label>
          <input type="text" id="name" name="name" required>

          <label for="email">Email Address:</label>
          <input type="email" id="email" name="email" required>

          <label for="phone">Phone Number:</label>
          <input type="tel" id="phone" name="phone">

          <label for="feedback">Feedback/Custom Order Information:</label>
          <textarea id="feedback" name="feedback" rows="6" required></textarea>

          <div class="checkbox-row">
            <input type="checkbox" id="custom-order" name="custom-order">
            <label for="custom-order" style="margin:0;">Custom Order</label>
          </div>

          <div class="btn-row">
            <button class="btn" type="submit">Submit</button>
            <button class="btn btn-secondary" type="reset">Clear Form</button>
          </div>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-wrap">
      <form class="subscribe-form" aria-label="Newsletter Subscription Form">
        <label class="sr-only" for="about-subscribe-email">Subscribe to our newsletter</label>
        <input type="email" id="about-subscribe-email" placeholder="Enter your email" required>
        <button type="submit">Subscribe</button>
      </form>
      <div class="footer-links">
        <a href="index.html">Home</a>
        <a href="gallery.html">Gallery</a>
        <a href="about.html">About Us</a>
        <a href="staff-picks.html">Staff Picks</a>
      </div>
    </div>
  </footer>
</body>
</html>

```

## staff-picks.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Book Haven Bookstore | Staff Picks</title>
  <link rel="stylesheet" href="styles.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header class="site-header">
    <div class="header-wrap">
      <div class="brand">
        <img src="assets/Client3_Notebook.png" alt="Book Haven Bookstore logo">
        <div class="brand-text">
          <h1>Staff Picks</h1>
          <p>Curated recommendations and community highlights.</p>
        </div>
      </div>
      <nav class="site-nav" aria-label="Primary">
        <a href="index.html">Home</a>
        <a href="gallery.html">Gallery</a>
        <a href="about.html">About Us</a>
        <a href="staff-picks.html">Staff Picks</a>
      </nav>
    </div>
  </header>

  <main class="main-wrap">
    <section>
      <h2 class="section-title">Recommended by the Store Team</h2>
      <p>This custom page highlights titles and items the bookstore team wants to feature for readers who are looking for ideas, gifts, or a starting point for browsing.</p>
      <div id="staff-picks-grid" class="card-grid"></div>
    </section>

    <section>
      <h2 class="section-title">Reader Spotlights</h2>
      <div id="spotlight-grid" class="card-grid three-up"></div>
    </section>

    <section>
      <div class="card-grid two-up">
        <div>
          <h2 class="section-title">Community Involvement</h2>
          <div id="community-involvement" class="card-grid"></div>
        </div>
        <div>
          <h2 class="section-title">Events and Collaborations</h2>
          <div id="community-events" class="card-grid"></div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-wrap">
      <form class="subscribe-form" aria-label="Newsletter Subscription Form">
        <label class="sr-only" for="staff-subscribe-email">Subscribe to our newsletter</label>
        <input type="email" id="staff-subscribe-email" placeholder="Enter your email" required>
        <button type="submit">Subscribe</button>
      </form>
      <div class="footer-links">
        <a href="index.html">Home</a>
        <a href="gallery.html">Gallery</a>
        <a href="about.html">About Us</a>
        <a href="staff-picks.html">Staff Picks</a>
      </div>
    </div>
  </footer>
</body>
</html>

```

## styles.css
```css

:root {
  --inkwell-blue: #2E4057;
  --aged-gold: #C7B65E;
  --parchment-white: #FFF7EE;
  --dusty-rose: #F7B3CC;
  --intensity-indigo: #EE583F;
  --bookish-black: #131C26;
  --border: #d7d0c8;
  --muted: #6e6a66;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  color: var(--bookish-black);
  background: var(--parchment-white);
  line-height: 1.5;
}

a {
  color: inherit;
}

img {
  max-width: 100%;
  display: block;
}

.site-header {
  background: var(--inkwell-blue);
  color: #fff;
  border-bottom: 4px solid var(--aged-gold);
}

.header-wrap,
.footer-wrap,
.main-wrap {
  max-width: 1180px;
  margin: 0 auto;
  padding-left: 24px;
  padding-right: 24px;
}

.header-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 18px;
  padding-bottom: 18px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 14px;
}

.brand img {
  width: 84px;
  background: #fff;
  padding: 5px;
  border-radius: 8px;
}

.brand-text h1 {
  margin: 0;
  font-size: 2rem;
}

.brand-text p {
  margin: 2px 0 0;
  font-size: 0.95rem;
}

.site-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.site-nav a {
  text-decoration: none;
  color: #fff;
  font-weight: 700;
  padding: 6px 8px;
  border-radius: 6px;
}

.site-nav a:hover,
.site-nav a:focus-visible {
  background: rgba(255,255,255,0.12);
  outline: none;
}

.main-wrap {
  padding-top: 28px;
  padding-bottom: 40px;
}

section {
  margin-bottom: 28px;
}

.section-title {
  margin: 0 0 12px;
  color: var(--inkwell-blue);
  border-bottom: 2px solid var(--aged-gold);
  padding-bottom: 6px;
  font-size: 1.5rem;
}

.hero {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 20px;
  align-items: center;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 22px;
}

.hero-copy h2 {
  margin-top: 0;
  color: var(--inkwell-blue);
  font-size: 2rem;
}

.card-grid {
  display: grid;
  gap: 18px;
}

.three-up {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.two-up {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 0 rgba(0,0,0,0.04);
}

.card h3 {
  margin: 10px 0 8px;
  color: var(--inkwell-blue);
}

.card p,
.card li {
  color: var(--bookish-black);
}

.meta {
  color: var(--muted);
  font-size: 0.92rem;
}

.price {
  font-weight: 700;
  color: var(--inkwell-blue);
}

.btn,
button,
input[type=submit],
input[type=reset] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid #8f8245;
  border-radius: 8px;
  background: var(--aged-gold);
  color: var(--bookish-black);
  font: inherit;
  font-weight: 700;
  padding: 10px 14px;
  cursor: pointer;
  text-decoration: none;
}

.btn-secondary {
  background: var(--dusty-rose);
  border-color: #c38aa3;
}

.btn-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.list-clean {
  margin: 0;
  padding-left: 18px;
}

.simple-table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
}

.simple-table th,
.simple-table td {
  border: 1px solid var(--border);
  padding: 10px;
  text-align: left;
}

.about-layout {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 20px;
}

.form-card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 18px;
}

.form-card label {
  display: block;
  font-weight: 700;
  margin-bottom: 4px;
}

.form-card input,
.form-card textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #c9c1b9;
  border-radius: 8px;
  margin-bottom: 12px;
  font: inherit;
}

.checkbox-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.checkbox-row input {
  width: auto;
  margin: 0;
}

.gallery-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.gallery-card {
  display: flex;
  flex-direction: column;
}

.gallery-card .btn {
  margin-top: auto;
}

.tag {
  display: inline-block;
  font-size: 0.85rem;
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(46,64,87,0.08);
  color: var(--inkwell-blue);
  font-weight: 700;
}

.modal {
  position: fixed;
  inset: 0;
  display: none;
  align-items: center;
  justify-content: center;
  background: rgba(19, 28, 38, 0.55);
  padding: 16px;
  z-index: 1000;
}

.modal.open {
  display: flex;
}

.modal-card {
  width: min(760px, 100%);
  background: #fff;
  border-radius: 14px;
  border: 1px solid var(--border);
  padding: 18px;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.modal-close {
  background: transparent;
  border: none;
  font-size: 1.4rem;
  line-height: 1;
  padding: 2px 6px;
}

.cart-item {
  display: grid;
  grid-template-columns: 72px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid var(--border);
}

.cart-item:last-child {
  border-bottom: none;
}

.cart-item img {
  width: 72px;
  border-radius: 8px;
}

.site-footer {
  background: var(--inkwell-blue);
  color: #fff;
  border-top: 4px solid var(--aged-gold);
}

.footer-wrap {
  padding-top: 18px;
  padding-bottom: 22px;
}

.subscribe-form {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.subscribe-form input {
  flex: 1 1 260px;
  padding: 10px;
  border: none;
  border-radius: 8px;
}

.footer-links {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.footer-links a {
  color: #fff;
  text-decoration: none;
}

.footer-links a:hover,
.footer-links a:focus-visible {
  text-decoration: underline;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

@media (max-width: 900px) {
  .hero,
  .about-layout,
  .three-up,
  .two-up,
  .gallery-grid {
    grid-template-columns: 1fr;
  }

  .header-wrap {
    flex-direction: column;
    align-items: flex-start;
  }

  .brand-text h1 {
    font-size: 1.6rem;
  }

  .gallery-actions {
    align-items: flex-start;
  }
}

```

## script.js
```javascript

const CART_KEY = 'bookHavenCart';
const CONTACT_KEY = 'bookHavenContactEntries';

let productsCache = [];
let communityCache = null;

async function loadProducts() {
  if (productsCache.length) return productsCache;
  const response = await fetch('products.json');
  productsCache = await response.json();
  return productsCache;
}

async function loadCommunity() {
  if (communityCache) return communityCache;
  const response = await fetch('community.json');
  communityCache = await response.json();
  return communityCache;
}

function getCart() {
  try {
    return JSON.parse(sessionStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function attachSubscribeHandlers() {
  document.querySelectorAll('.subscribe-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      alert('Thank you for subscribing.');
      form.reset();
    });
  });
}

function createProductCard(product, buttonLabel = 'Add to Cart') {
  const article = document.createElement('article');
  article.className = 'card gallery-card';
  article.innerHTML = `
    <img src="${product.image}" alt="${product.alt}">
    <span class="tag">${product.category}</span>
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <p class="price">${product.priceLabel}</p>
  `;

  const button = document.createElement('button');
  button.className = 'btn add-to-cart';
  button.type = 'button';
  button.textContent = buttonLabel;
  button.dataset.productId = product.id;
  article.appendChild(button);
  return article;
}

async function renderHomePage() {
  const featuredMount = document.getElementById('featured-books');
  if (!featuredMount) return;
  const products = await loadProducts();
  products.filter((item) => item.featured).slice(0, 3).forEach((product) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.alt}">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p class="price">${product.priceLabel}</p>
      <button class="btn" type="button">View Details</button>
    `;
    featuredMount.appendChild(card);
  });
}

async function renderGalleryPage() {
  const galleryMount = document.getElementById('gallery-grid');
  if (!galleryMount) return;
  const products = await loadProducts();
  products.forEach((product) => {
    galleryMount.appendChild(createProductCard(product));
  });

  galleryMount.addEventListener('click', (event) => {
    const button = event.target.closest('.add-to-cart');
    if (!button) return;
    const productId = button.dataset.productId;
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    const cart = getCart();
    cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      image: product.image,
      priceLabel: product.priceLabel
    });
    saveCart(cart);
    alert('Item added to the cart.');
    updateCartCount();
  });

  setupCartModal();
}

function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (!countEl) return;
  countEl.textContent = String(getCart().length);
}

function setupCartModal() {
  const modal = document.getElementById('cart-modal');
  if (!modal) return;
  const openBtn = document.getElementById('view-cart-btn');
  const closeBtn = document.getElementById('close-cart-btn');
  const clearBtn = document.getElementById('clear-cart-btn');
  const processBtn = document.getElementById('process-order-btn');
  const cartItemsMount = document.getElementById('cart-items');
  const cartEmptyState = document.getElementById('cart-empty-state');

  function renderCart() {
    const cart = getCart();
    cartItemsMount.innerHTML = '';
    if (!cart.length) {
      cartEmptyState.hidden = false;
      return;
    }
    cartEmptyState.hidden = true;

    cart.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <div class="meta">${item.category}</div>
        </div>
        <div class="price">${item.priceLabel}</div>
      `;
      cartItemsMount.appendChild(row);
    });
  }

  function openModal() {
    renderCart();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  clearBtn.addEventListener('click', () => {
    sessionStorage.removeItem(CART_KEY);
    renderCart();
    updateCartCount();
    alert('Cart cleared.');
  });

  processBtn.addEventListener('click', () => {
    sessionStorage.removeItem(CART_KEY);
    renderCart();
    updateCartCount();
    alert('Thank you for your order.');
  });

  updateCartCount();
}

function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const entry = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      feedback: document.getElementById('feedback').value.trim(),
      customOrder: document.getElementById('custom-order').checked,
      submittedAt: new Date().toISOString()
    };

    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(CONTACT_KEY)) || [];
    } catch (error) {
      saved = [];
    }
    saved.push(entry);
    localStorage.setItem(CONTACT_KEY, JSON.stringify(saved));

    alert('Thank you for your message.');
    form.reset();
  });
}

async function renderCustomPage() {
  const picksMount = document.getElementById('staff-picks-grid');
  const spotlightMount = document.getElementById('spotlight-grid');
  const involvementMount = document.getElementById('community-involvement');
  const eventsMount = document.getElementById('community-events');
  if (!picksMount || !spotlightMount || !involvementMount || !eventsMount) return;

  const [products, community] = await Promise.all([loadProducts(), loadCommunity()]);

  products.filter((item) => item.staffPick).forEach((product) => {
    const article = document.createElement('article');
    article.className = 'card';
    article.innerHTML = `
      <div class="about-layout">
        <div><img src="${product.image}" alt="${product.alt}"></div>
        <div>
          <span class="tag">Staff Pick</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <p class="price">${product.priceLabel}</p>
        </div>
      </div>
    `;
    picksMount.appendChild(article);
  });

  community.spotlights.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `<h3>${item.name}</h3><p>${item.quote}</p>`;
    spotlightMount.appendChild(card);
  });

  community.involvement.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `<h3>${item.title}</h3><p>${item.description}</p>`;
    involvementMount.appendChild(card);
  });

  community.events.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `<h3>${item.title}</h3><p>${item.description}</p>`;
    eventsMount.appendChild(card);
  });
}

async function init() {
  attachSubscribeHandlers();
  await Promise.all([
    renderHomePage(),
    renderGalleryPage(),
    renderCustomPage()
  ]);
  setupContactForm();
}

document.addEventListener('DOMContentLoaded', init);

```

## products.json
```json
[
  {
    "id": "book1",
    "name": "Brie Mine 4Ever",
    "category": "Book",
    "description": "A playful fiction title for readers who enjoy lighter contemporary stories.",
    "image": "assets/Client3_Book1.png",
    "alt": "Book cover for Brie Mine 4Ever",
    "featured": false,
    "staffPick": false,
    "priceLabel": "$14.99"
  },
  {
    "id": "book2",
    "name": "Glory Riders",
    "category": "Book",
    "description": "An action-focused title that adds energy and momentum to the collection.",
    "image": "assets/Client3_Book2.png",
    "alt": "Book cover for Glory Riders",
    "featured": true,
    "staffPick": true,
    "priceLabel": "$18.99"
  },
  {
    "id": "book3",
    "name": "Sorcerer's Shadowed Chronicles",
    "category": "Book",
    "description": "A fantasy title for readers who enjoy immersive worlds and magic.",
    "image": "assets/Client3_Book3.png",
    "alt": "Book cover for Sorcerer's Shadowed Chronicles",
    "featured": true,
    "staffPick": true,
    "priceLabel": "$19.99"
  },
  {
    "id": "mag1",
    "name": "Ball",
    "category": "Magazine",
    "description": "A magazine focused on pickleball and active hobbies.",
    "image": "assets/Client3_Magazine1.png",
    "alt": "Magazine cover about pickleball",
    "featured": false,
    "staffPick": false,
    "priceLabel": "$7.99"
  },
  {
    "id": "mag2",
    "name": "Travel",
    "category": "Magazine",
    "description": "A magazine for readers interested in destinations and exploration.",
    "image": "assets/Client3_Magazine2.png",
    "alt": "Travel magazine cover",
    "featured": true,
    "staffPick": true,
    "priceLabel": "$8.99"
  },
  {
    "id": "mag3",
    "name": "Eat.",
    "category": "Magazine",
    "description": "A magazine for food enthusiasts and lifestyle readers.",
    "image": "assets/Client3_Magazine3.png",
    "alt": "Food magazine cover",
    "featured": false,
    "staffPick": false,
    "priceLabel": "$8.99"
  },
  {
    "id": "tote1",
    "name": "Reading Tote Bag",
    "category": "Accessory",
    "description": "A bookstore accessory for readers on the go.",
    "image": "assets/Client3_ToteBag.png",
    "alt": "Book-themed tote bag",
    "featured": false,
    "staffPick": false,
    "priceLabel": "$16.99"
  },
  {
    "id": "note1",
    "name": "Book Haven Notebook",
    "category": "Office Supply",
    "description": "A branded notebook for journaling, study notes, and reading lists.",
    "image": "assets/Client3_Notebook.png",
    "alt": "Book Haven notebook",
    "featured": true,
    "staffPick": false,
    "priceLabel": "$9.99"
  },
  {
    "id": "sticker1",
    "name": "Sticker Set",
    "category": "Accessory",
    "description": "A bookstore sticker pack that promotes reading and literary fun.",
    "image": "assets/Client3_Stickers.png",
    "alt": "Book Haven sticker set",
    "featured": false,
    "staffPick": false,
    "priceLabel": "$5.99"
  }
]
```

## community.json
```json
{
  "spotlights": [
    {
      "name": "Local Reader Spotlight",
      "quote": "Book Haven is one of my favorite places to find a new weekend read and a thoughtful gift."
    },
    {
      "name": "Student Spotlight",
      "quote": "The bookstore's mix of journals, magazines, and study supplies makes it easy to find what I need."
    },
    {
      "name": "Book Club Spotlight",
      "quote": "The staff picks page gives our group new ideas every month and helps us discover titles we might miss."
    }
  ],
  "involvement": [
    {
      "title": "Community Reading Support",
      "description": "Book Haven highlights reading-friendly products and curated recommendations to encourage discovery and lifelong learning."
    },
    {
      "title": "Local Connection",
      "description": "The website includes space for event highlights, bookstore favorites, and recommendations that strengthen the bookstore's local identity."
    }
  ],
  "events": [
    {
      "title": "Seasonal Staff Picks",
      "description": "A rotating list of recommended books and magazines featured by the bookstore team."
    },
    {
      "title": "Reader Recommendation Corner",
      "description": "A section dedicated to sharing customer favorites and ideas for future reading lists."
    }
  ]
}
```
