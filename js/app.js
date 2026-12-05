const money = value =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(Number(value) || 0);

const CART_KEY = "journey-aviation-demo-cart";

const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
};

const saveCart = cart =>
  localStorage.setItem(CART_KEY, JSON.stringify(cart));

const getProduct = id =>
  PRODUCTS.find(p => String(p.id) === String(id));

function updateCartCount() {
  const count = getCart().reduce(
    (total, item) => total + Number(item.quantity || 0), 0
  );

  document.querySelectorAll(".cart-count, [data-cart-count]")
    .forEach(el => el.textContent = count);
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

  setTimeout(() => toast.classList.remove("show"), 2500);
}

function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(
    item => String(item.id) === String(id)
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  saveCart(cart);
  updateCartCount();
  showToast("Added to your cart!");
}

function productImage(product) {
  const images = [
    "01-boeing.jpg",
    "02-airbus-a320.jpg",
    "03-lufthansa.jpg",
    "04-emirates.jpg",
    "05-air-france.jpg",
    "06-qatar.jpg",
    "07-british-airways.jpg",
    "08-turkish-airlines.jpg",
    "09-singapore-airlines.jpg",
    "10-delta.jpg",
    "11-klm.jpg",
    "12-united.jpg",
    "13-fedex.jpg",
    "14-dhl.jpg",
    "15-fighter-jet.jpg",
    "16-military-helicopter.jpg"
  ];

  const index = Math.abs(
    Number(product.imageIndex) || 0
  ) % images.length;

  return `
    <img
      src="images/aircraft/${images[index]}"
      alt="${product.name}"
      class="aircraft-image"
      loading="lazy"
      style="
        width:100%;
        aspect-ratio:1/1;
        object-fit:contain;
        display:block;
        background:#fff;
      "
    >
  `;
}
function productCard(product) {
  return `
    <article class="product-card">
      <a class="product-image"
         href="product.html?id=${encodeURIComponent(product.id)}">
        ${productImage(product)}
      </a>

      <div class="product-info">
        <span class="product-tag">
          ${product.tag || "Aircraft model"}
        </span>

        <h3>${product.name}</h3>
        <p>${product.short || ""}</p>

        <div class="product-bottom">
          <strong>${money(product.price)}</strong>
          <button class="add-to-cart" data-add="${product.id}">
            Add to cart
          </button>
        </div>
      </div>
    </article>
  `;
}

function bindAddButtons() {
  document.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.add);
    });
  });
}

function renderFeatured() {
  const container = document.querySelector("#featured-products");
  if (!container) return;

  container.innerHTML = PRODUCTS
    .slice(0, 8)
    .map(productCard)
    .join("");

  bindAddButtons();
}

function renderShop() {
  const container = document.querySelector("#shop-products");
  if (!container) return;

  const category = document.querySelector("#category-filter");
  const sort = document.querySelector("#sort-filter");
  const search = document.querySelector("#search-products");
  const count = document.querySelector("#result-count");

  function update() {
    let products = [...PRODUCTS];

    const selectedCategory = category?.value || "all";
    const searchText = (search?.value || "").toLowerCase().trim();
    const sortValue = sort?.value || "featured";

    if (selectedCategory !== "all") {
      products = products.filter(
        p => p.category === selectedCategory
      );
    }

    if (searchText) {
      products = products.filter(p =>
        `${p.name} ${p.short || ""}`
          .toLowerCase()
          .includes(searchText)
      );
    }

    if (sortValue === "low") {
      products.sort((a, b) => a.price - b.price);
    } else if (sortValue === "high") {
      products.sort((a, b) => b.price - a.price);
    } else if (sortValue === "name") {
      products.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (count) {
      count.textContent = `${products.length} Products`;
    }

    container.innerHTML = products.length
      ? products.map(productCard).join("")
      : "<p>No aircraft found.</p>";

    bindAddButtons();
  }

  const params = new URLSearchParams(window.location.search);
  const requestedCategory = params.get("category");

  if (
    category &&
    requestedCategory &&
    [...category.options].some(o => o.value === requestedCategory)
  ) {
    category.value = requestedCategory;
  }

  [category, sort, search]
    .filter(Boolean)
    .forEach(element => {
      element.addEventListener("input", update);
      element.addEventListener("change", update);
    });

  update();
}
function renderProduct() {
  const container = document.querySelector("#product-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const product = getProduct(params.get("id"));

  if (!product) {
    container.innerHTML = "<p>Aircraft not found.</p>";
    return;
  }

  container.innerHTML = `
    <div class="product-detail-image">
      ${productImage(product)}
    </div>

    <div class="product-detail-info">
      <span>${product.tag || "Aircraft model"}</span>
      <h1>${product.name}</h1>
      <h2>${money(product.price)}</h2>
      <p>${product.description || product.short || ""}</p>

      <button class="add-to-cart" data-add="${product.id}">
        Add to cart
      </button>

      <h3>Specifications</h3>
      <ul>
        ${Object.entries(product.specs || {})
          .map(([key, value]) =>
            `<li><strong>${key}:</strong> ${value}</li>`
          ).join("")}
      </ul>
    </div>
  `;

  bindAddButtons();
}

function renderCart() {
  const container = document.querySelector("#cart-items");
  if (!container) return;

  const cart = getCart();

  if (!cart.length) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    updateCartCount();
    return;
  }

  let total = 0;

  container.innerHTML = cart.map(item => {
    const product = getProduct(item.id);
    if (!product) return "";

    const subtotal = product.price * item.quantity;
    total += subtotal;

    return `
      <div class="cart-item">
        <div class="cart-item-image">
          ${productImage(product)}
        </div>
        <div>
          <h3>${product.name}</h3>
          <p>${money(product.price)} × ${item.quantity}</p>
          <strong>${money(subtotal)}</strong>
          <button data-remove="${product.id}">Remove</button>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML += `
    <div class="cart-total">
      <h2>Total: ${money(total)}</h2>
    </div>
  `;

  container.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", () => {
      const updated = getCart().filter(
        item => String(item.id) !== button.dataset.remove
      );

      saveCart(updated);
      renderCart();
      updateCartCount();
    });
  });

  updateCartCount();
}

function setupMenu() {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  if (!menuButton || !navigation) return;

  menuButton.addEventListener("click", () => {
    const opened = navigation.classList.toggle("active");
    menuButton.setAttribute("aria-expanded", String(opened));
  });
}

function setupForms() {
  document.querySelectorAll("form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      showToast("Thank you!");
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
