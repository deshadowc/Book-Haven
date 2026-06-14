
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
