const money = value =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);

const CART_KEY = "journey-aviation-demo-cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = count;
  });
}

function showToast(message) {
  let toast = document.querySelector(".toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const cart = getCart();
  const found = cart.find(item => item.id === id);

  if (found) found.qty += 1;
  else cart.push({ id, qty: 1 });

  saveCart(cart);
  showToast(`${product.name} added to your cart`);
}

function productCard(p) {
  return `
    <article class="product-card">
      <a class="product-image" href="product.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span>${p.tag}</span>
      </a>
      <div class="product-card-info">
        <p class="product-category">${p.category}</p>
        <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <div class="product-card-bottom">
          <strong>${money(p.price)}</strong>
          <button class="quick-add" data-add="${p.id}">+</button>
        </div>
        <small>Demonstration listing</small>
      </div>
    </article>
  `;
}

function bindAddButtons(root = document) {
  root.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => addToCart(btn.dataset.add));
  });
}
function renderFeatured() {
  const el = document.querySelector("#featured-products");
  if (!el) return;

  el.innerHTML = PRODUCTS.slice(0, 4).map(productCard).join("");
  bindAddButtons(el);
}

function renderShop() {
  const grid = document.querySelector("#shop-products");
  if (!grid) return;

  const category = document.querySelector("#category-filter");
  const sort = document.querySelector("#sort-filter");
  const search = document.querySelector("#search-products");
  const resultCount = document.querySelector("#result-count");

  if (!category || !sort || !search) {
    console.error("Shop filters missing");
    return;
  }

  const params = new URLSearchParams(location.search);

  if (params.has("category")) {
    category.value = params.get("category");
  }

  function update() {
    let list = [...PRODUCTS];

    if (category.value !== "all") {
      list = list.filter(p => p.category === category.value);
    }

    const q = search.value.trim().toLowerCase();

    if (q) {
      list = list.filter(p =>
        (p.name + " " + p.short + " " + p.category)
          .toLowerCase().includes(q)
      );
    }

    if (sort.value === "low") {
      list.sort((a, b) => a.price - b.price);
    }

    if (sort.value === "high") {
      list.sort((a, b) => b.price - a.price);
    }

    if (sort.value === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    grid.innerHTML = list.length
      ? list.map(productCard).join("")
      : '<div class="empty-state"><h3>No products found</h3></div>';

    if (resultCount) {
      resultCount.textContent = `${list.length} products`;
    }

    bindAddButtons(grid);
  }

  [category, sort, search].forEach(el => {
    el.addEventListener("input", update);
  });

  update();
}

function renderProduct() {
  const root = document.querySelector("#product-detail");
  if (!root) return;

  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];

  if (!p) {
    root.innerHTML = "<h2>Product not found</h2>";
    return;
  }

  document.title = `${p.name} | Journey Aviation LLC`;

  root.innerHTML = `
    <div class="detail-image">
      <img src="${p.image}" alt="${p.name}">
    </div>

    <div class="detail-info">
      <p class="eyebrow">${p.tag}</p>
      <p class="product-category">${p.category}</p>
      <h1>${p.name}</h1>
      <div class="detail-price">${money(p.price)}</div>
      <p class="detail-description">${p.description}</p>

      <div class="availability">
        <span></span>
        Demonstration product — availability not confirmed
      </div>

      <button class="btn btn-gold add-detail" data-add="${p.id}">
        Add to cart ↗
      </button>

      <p class="small-note">
        No payment is collected on this demonstration website.
      </p>

      <div class="spec-table">
        <h3>Product overview</h3>

        ${Object.entries(p.specs).map(([key, value]) => `
          <div>
            <span>${key}</span>
            <strong>${value}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  bindAddButtons(root);
}
function renderCart() {
  const root = document.querySelector("#cart-content");
  if (!root) return;

  const cart = getCart();

  if (!cart.length) {
    root.innerHTML = `
      <div class="empty-state">
        <h2>Your cart is waiting.</h2>
        <p>Explore our aviation collection.</p>
        <a class="btn btn-gold" href="shop.html">Explore the shop ↗</a>
      </div>
    `;
    return;
  }

  let total = 0;

  const rows = cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return "";

    total += p.price * item.qty;

    return `
      <div class="cart-row">
        <img src="${p.image}" alt="${p.name}">
        <div class="cart-product">
          <a href="product.html?id=${p.id}">${p.name}</a>
          <span>${money(p.price)}</span>
        </div>
        <div class="quantity">
          <button data-qty="${p.id}" data-change="-1">−</button>
          <span>${item.qty}</span>
          <button data-qty="${p.id}" data-change="1">+</button>
        </div>
        <strong>${money(p.price * item.qty)}</strong>
        <button data-remove="${p.id}">×</button>
      </div>
    `;
  }).join("");

  root.innerHTML = `
    <div class="cart-list">${rows}</div>
    <div class="cart-summary">
      <div>
        <span>Subtotal</span>
        <strong>${money(total)}</strong>
      </div>
      <p>Demonstration cart only. Checkout is not connected.</p>
      <button class="btn btn-gold checkout-demo">
        Proceed to checkout ↗
      </button>
    </div>
  `;

  root.querySelectorAll("[data-qty]").forEach(btn => {
    btn.addEventListener("click", () => {
      let c = getCart();
      const item = c.find(x => x.id === btn.dataset.qty);

      if (item) {
        item.qty += Number(btn.dataset.change);
        if (item.qty < 1) c = c.filter(x => x.id !== item.id);
        saveCart(c);
        renderCart();
      }
    });
  });

  root.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      saveCart(getCart().filter(x => x.id !== btn.dataset.remove));
      renderCart();
    });
  });

  root.querySelector(".checkout-demo").addEventListener("click", () => {
    showToast("Demo only — checkout is not connected.");
  });
}

function setupMenu() {
  const btn = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "×" : "☰";
    });
  }
}

function setupForms() {
  document.querySelectorAll(".newsletter-form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      showToast("Newsletter signup is a demo.");
      form.reset();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof PRODUCTS === "undefined") {
    console.error("Products data was not loaded.");
    return;
  }

  console.log("Products loaded:", PRODUCTS.length);

  updateCartCount();
  setupMenu();
  setupForms();
  renderFeatured();
  renderShop();
  renderProduct();
  renderCart();
});
