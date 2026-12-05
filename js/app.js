const money = value =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);

const CART_KEY = "journey-aviation-demo-cart";

// Display one aircraft tile from the 80-image sheet
function productImage(p, extraClass = "") {
  const index = Number(p.imageIndex);

  if (!Number.isInteger(index) || index < 0 || index >= 80) {
    return `<img class="${extraClass}" src="${p.image}" alt="${p.name}" loading="lazy">`;
  }

  const column = index % 8;
  const row = Math.floor(index / 8);
  const x = (column / 7) * 100;
  const y = (row / 9) * 100;

  return `
    <div
      class="${extraClass} aircraft-sheet-image"
      role="img"
      aria-label="${p.name}"
      style="
        background-image: url('${p.image}');
        background-size: 800% 1000%;
        background-position: ${x}% ${y}%;
        background-repeat: no-repeat;
        width: 100%;
        aspect-ratio: 4 / 3;
      ">
    </div>
  `;
}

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
        ${productImage(p)}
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
function productCard(p) {
  return `
    <article class="product-card">
      <a class="product-image" href="product.html?id=${p.id}">
        ${productImage(p)}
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
});
