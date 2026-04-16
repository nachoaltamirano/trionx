const WHATSAPP_NUMBER = "5491159959076";
const CART_KEY = "trionx-cart";

const PRODUCTS = [
  {
    id: "trisuit-elite-pro",
    name: "Trisuit Elite Pro",
    category: "triatlon",
    typeLabel: "Competición",
    price: 89990,
    description:
      "Trisuit premium con compresión localizada, secado rápido y ajuste aerodinámico para media y larga distancia.",
    shortDescription: "Trisuit técnico de competición con ajuste aerodinámico.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro", "Blanco", "Naranja eléctrico"],
    image:
      "https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=80"
    ],
    featured: true
  },
  {
    id: "remera-aerodinamica-run",
    name: "Remera Aerodinámica Run",
    category: "running",
    typeLabel: "Running",
    price: 24990,
    description:
      "Liviana, respirable y de secado rápido, ideal para entrenamientos intensos y transiciones rápidas.",
    shortDescription: "Respirabilidad superior para entrenamientos y race day.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blanco", "Azul eléctrico", "Negro"],
    image:
      "https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80"
    ],
    featured: true
  },
  {
    id: "short-ciclismo-aero",
    name: "Short de Ciclismo Aero",
    category: "ciclismo",
    typeLabel: "Ciclismo",
    price: 34990,
    description:
      "Badana ergonómica, paneles de compresión y terminaciones siliconadas para máxima estabilidad sobre la bici.",
    shortDescription: "Compresión, soporte y confort en cada salida.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro", "Naranja eléctrico"],
    image:
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=900&q=80"
    ],
    featured: true
  },
  {
    id: "malla-natacion-comp",
    name: "Malla de Natación Comp",
    category: "natacion",
    typeLabel: "Natación",
    price: 19990,
    description:
      "Tejido resistente al cloro, corte anatómico y ajuste firme para sesiones de agua abiertas o pileta.",
    shortDescription: "Durabilidad y ajuste preciso dentro del agua.",
    sizes: ["S", "M", "L"],
    colors: ["Negro", "Azul eléctrico"],
    image:
      "https://images.unsplash.com/photo-1434596922112-19c563067271?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1434596922112-19c563067271?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?auto=format&fit=crop&w=900&q=80"
    ],
    featured: false
  },
  {
    id: "zapatillas-transicion",
    name: "Zapatillas de transición",
    category: "triatlon",
    typeLabel: "Triatlón",
    price: 64990,
    description:
      "Entrada rápida, ajuste firme y respuesta liviana para pasar de la bici al running sin perder segundos.",
    shortDescription: "Entrada veloz y respuesta explosiva para la transición.",
    sizes: ["39", "40", "41", "42", "43"],
    colors: ["Blanco", "Negro", "Azul eléctrico"],
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=900&q=80"
    ],
    featured: false
  },
  {
    id: "gorra-aero-race",
    name: "Gorra Aero Race",
    category: "accesorios",
    typeLabel: "Accesorios",
    price: 12990,
    description:
      "Visera curva, paneles livianos y ventilación estratégica para completar el kit de competencia.",
    shortDescription: "Accesorio liviano para entrenamiento y carrera.",
    sizes: ["Único"],
    colors: ["Negro", "Naranja eléctrico", "Blanco"],
    image:
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=900&q=80"
    ],
    featured: true
  }
];

const formatPrice = (value) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(value);

const getProductById = (id) => PRODUCTS.find((product) => product.id === id);

const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
};

const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

const getCartTotal = (cart) =>
  cart.reduce((total, item) => {
    const product = getProductById(item.id);
    return product ? total + product.price * item.quantity : total;
  }, 0);

const updateCartCount = () => {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    node.textContent = count;
  });
};

const renderCart = () => {
  const cart = getCart();
  const container = document.querySelector("[data-cart-items]");
  const totalNode = document.querySelector("[data-cart-total]");
  if (!container || !totalNode) return;

  if (!cart.length) {
    container.innerHTML = '<div class="empty-state">Tu carrito está vacío.</div>';
    totalNode.textContent = formatPrice(0);
    updateCartCount();
    return;
  }

  container.innerHTML = cart
    .map((item) => {
      const product = getProductById(item.id);
      if (!product) return "";
      return `
        <article class="cart-item">
          <img src="${product.image}" alt="${product.name}" />
          <div>
            <h4 class="cart-item-title">${product.name}</h4>
            <div class="cart-item-meta">
              <div>Talle: ${item.size}</div>
              <div>Color: ${item.color}</div>
              <div>${formatPrice(product.price)} c/u</div>
            </div>
            <div class="cart-item-actions">
              <button type="button" data-cart-action="decrease" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">-</button>
              <button type="button" disabled>${item.quantity}</button>
              <button type="button" data-cart-action="increase" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">+</button>
              <button type="button" data-cart-action="remove" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">Eliminar</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  totalNode.textContent = formatPrice(getCartTotal(cart));
  updateCartCount();
};

const addToCart = ({ id, size, color, quantity = 1 }) => {
  const cart = getCart();
  const existing = cart.find(
    (item) => item.id === id && item.size === size && item.color === color
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id, size, color, quantity });
  }

  saveCart(cart);
  renderCart();
  openCart();
};

const updateCartItem = (id, size, color, action) => {
  const cart = getCart();
  const item = cart.find(
    (entry) => entry.id === id && entry.size === size && entry.color === color
  );

  if (!item) return;

  if (action === "increase") item.quantity += 1;
  if (action === "decrease") item.quantity -= 1;

  const nextCart =
    action === "remove"
      ? cart.filter(
          (entry) =>
            !(entry.id === id && entry.size === size && entry.color === color)
        )
      : cart.filter((entry) => entry.quantity > 0);

  saveCart(nextCart);
  renderCart();
  renderCheckoutSummary();
};

const openCart = () => {
  const drawer = document.querySelector("[data-cart-drawer]");
  if (!drawer) return;
  drawer.classList.add("is-open");
  document.body.classList.add("cart-open");
};

const closeCart = () => {
  const drawer = document.querySelector("[data-cart-drawer]");
  if (!drawer) return;
  drawer.classList.remove("is-open");
  document.body.classList.remove("cart-open");
};

const createProductCard = (product, featured = false) => `
  <article class="${featured ? "feature-card" : "product-card"} reveal">
    <img src="${product.image}" alt="${product.name}" />
    <div class="${featured ? "feature-content" : "product-content"}">
      <p class="eyebrow">${product.typeLabel}</p>
      <h3>${product.name}</h3>
      <p>${product.shortDescription}</p>
      <p class="product-price">${formatPrice(product.price)}</p>
      <div class="${featured ? "feature-actions" : "product-actions"}">
        <a class="button secondary" href="producto.html?id=${product.id}">Más información</a>
        <button
          class="button primary"
          type="button"
          data-add-product="${product.id}"
          data-default-size="${product.sizes[0]}"
          data-default-color="${product.colors[0]}"
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  </article>
`;

const renderFeaturedProducts = () => {
  const container = document.querySelector("[data-featured-products]");
  if (!container) return;
  container.innerHTML = PRODUCTS.filter((product) => product.featured)
    .map((product) => createProductCard(product, true))
    .join("");
};

const populateShopFilters = () => {
  const categorySelect = document.querySelector("[data-filter-category]");
  const sizeSelect = document.querySelector("[data-filter-size]");
  if (!categorySelect || !sizeSelect) return;

  [...new Set(PRODUCTS.map((product) => product.category))].forEach((category) => {
    categorySelect.insertAdjacentHTML(
      "beforeend",
      `<option value="${category}">${capitalize(category)}</option>`
    );
  });

  [...new Set(PRODUCTS.flatMap((product) => product.sizes))].forEach((size) => {
    sizeSelect.insertAdjacentHTML("beforeend", `<option value="${size}">${size}</option>`);
  });
};

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);

const filterProducts = () => {
  const category = document.querySelector("[data-filter-category]")?.value || "all";
  const size = document.querySelector("[data-filter-size]")?.value || "all";
  const price = document.querySelector("[data-filter-price]")?.value || "all";

  let filtered = [...PRODUCTS];
  if (category !== "all") filtered = filtered.filter((product) => product.category === category);
  if (size !== "all") filtered = filtered.filter((product) => product.sizes.includes(size));
  if (price !== "all") {
    const [min, max] = price.split("-").map(Number);
    filtered = filtered.filter((product) => product.price >= min && product.price <= max);
  }

  const grid = document.querySelector("[data-product-grid]");
  const results = document.querySelector("[data-results-count]");
  if (!grid || !results) return;

  grid.innerHTML = filtered.length
    ? filtered.map((product) => createProductCard(product)).join("")
    : '<div class="empty-state">No hay productos que coincidan con esos filtros.</div>';
  results.textContent = `${filtered.length} productos`;
  initReveal();
};

const applyQueryCategory = () => {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  const categorySelect = document.querySelector("[data-filter-category]");
  if (category && categorySelect) categorySelect.value = category;
};

const renderProductDetail = () => {
  const wrapper = document.querySelector("[data-product-detail]");
  if (!wrapper) return;

  const params = new URLSearchParams(window.location.search);
  const product = getProductById(params.get("id")) || PRODUCTS[0];

  wrapper.innerHTML = `
    <div class="product-gallery reveal">
      <div class="product-gallery-main">
        <img src="${product.gallery[0]}" alt="${product.name}" data-main-product-image />
      </div>
      <div class="product-gallery-thumbs">
        ${product.gallery
          .map(
            (image) =>
              `<button class="thumb-button" type="button" data-gallery-image="${image}">
                <img src="${image}" alt="${product.name}" />
              </button>`
          )
          .join("")}
      </div>
    </div>
    <div class="product-info-card reveal">
      <p class="eyebrow">${product.typeLabel}</p>
      <h1>${product.name}</h1>
      <p class="product-description">${product.description}</p>
      <p class="product-price">${formatPrice(product.price)}</p>
      <div class="product-options">
        <div>
          <strong>Talles disponibles</strong>
          <div class="option-group" data-product-sizes>
            ${product.sizes
              .map(
                (size, index) =>
                  `<button class="option-chip ${index === 0 ? "is-selected" : ""}" type="button" data-option-size="${size}">${size}</button>`
              )
              .join("")}
          </div>
        </div>
        <div>
          <strong>Colores</strong>
          <div class="option-group" data-product-colors>
            ${product.colors
              .map(
                (color, index) =>
                  `<button class="option-chip ${index === 0 ? "is-selected" : ""}" type="button" data-option-color="${color}">${color}</button>`
              )
              .join("")}
          </div>
        </div>
      </div>
      <div class="feature-actions">
        <button class="button primary" type="button" data-product-add="${product.id}">Agregar al carrito</button>
        <a class="button secondary" href="tienda.html">Volver a la tienda</a>
      </div>
    </div>
  `;

  document.querySelectorAll("[data-gallery-image]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.querySelector("[data-main-product-image]");
      target.src = button.dataset.galleryImage;
    });
  });

  setupSelectableOptions("[data-option-size]");
  setupSelectableOptions("[data-option-color]");
};

const setupSelectableOptions = (selector) => {
  document.querySelectorAll(selector).forEach((button) => {
    button.addEventListener("click", () => {
      button.parentElement
        .querySelectorAll(selector)
        .forEach((node) => node.classList.remove("is-selected"));
      button.classList.add("is-selected");
    });
  });
};

const getSelectedProductOptions = () => ({
  size:
    document.querySelector("[data-option-size].is-selected")?.dataset.optionSize || "Único",
  color:
    document.querySelector("[data-option-color].is-selected")?.dataset.optionColor || "Único"
});

const renderCheckoutSummary = () => {
  const container = document.querySelector("[data-checkout-items]");
  const totalNode = document.querySelector("[data-checkout-total]");
  if (!container || !totalNode) return;

  const cart = getCart();
  if (!cart.length) {
    container.innerHTML =
      '<div class="empty-state">No hay productos en el carrito. Sumá productos desde la tienda.</div>';
    totalNode.textContent = formatPrice(0);
    return;
  }

  container.innerHTML = cart
    .map((item) => {
      const product = getProductById(item.id);
      if (!product) return "";
      return `
        <article class="checkout-item">
          <div>
            <strong>${item.quantity} x ${product.name}</strong>
            <div class="cart-item-meta">${item.size} | ${item.color}</div>
          </div>
          <strong>${formatPrice(product.price * item.quantity)}</strong>
        </article>
      `;
    })
    .join("");

  totalNode.textContent = formatPrice(getCartTotal(cart));
};

const buildWhatsAppMessage = (formData) => {
  const cart = getCart();
  const productLines = cart
    .map((item) => {
      const product = getProductById(item.id);
      return `${item.quantity} x ${product.name} - ${item.size} - ${item.color} - ${formatPrice(
        product.price
      )}`;
    })
    .join("\n");

  return `🏊‍♂️ *Nuevo pedido TRIONX* 🚴‍♀️🏃

👤 *Datos del cliente:*
- Nombre: ${formData.fullName}
- DNI: ${formData.dni}
- Email: ${formData.email}
- Teléfono: ${formData.phone}

📦 *Productos:*
${productLines}

💰 *Total: ${formatPrice(getCartTotal(cart))}*

🚚 *Envío a:*
${formData.province}, ${formData.city}
${formData.address}, CP ${formData.postalCode}
${formData.reference || "-"}

Confirmo mi pedido y quedo a la espera de instrucciones de pago. ¡Gracias!`;
};

const setupCheckoutForm = () => {
  const form = document.querySelector("[data-checkout-form]");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const cart = getCart();
    if (!cart.length) {
      alert("Tu carrito está vacío.");
      return;
    }

    const formData = Object.fromEntries(new FormData(form).entries());
    const message = buildWhatsAppMessage(formData);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  });
};

const bindGlobalEvents = () => {
  document.querySelectorAll("[data-open-cart]").forEach((button) => {
    button.addEventListener("click", openCart);
  });

  document.querySelectorAll("[data-close-cart]").forEach((button) => {
    button.addEventListener("click", closeCart);
  });

  document.querySelector("[data-cart-drawer]")?.addEventListener("click", (event) => {
    if (event.target.matches("[data-cart-drawer]")) closeCart();
  });

  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-product]");
    if (addButton) {
      addToCart({
        id: addButton.dataset.addProduct,
        size: addButton.dataset.defaultSize,
        color: addButton.dataset.defaultColor
      });
    }

    const detailAddButton = event.target.closest("[data-product-add]");
    if (detailAddButton) {
      const options = getSelectedProductOptions();
      addToCart({
        id: detailAddButton.dataset.productAdd,
        size: options.size,
        color: options.color
      });
    }

    const cartAction = event.target.closest("[data-cart-action]");
    if (cartAction) {
      updateCartItem(
        cartAction.dataset.id,
        cartAction.dataset.size,
        cartAction.dataset.color,
        cartAction.dataset.cartAction
      );
    }
  });
};

const initReveal = () => {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((item) => observer.observe(item));
};

const initPage = () => {
  renderFeaturedProducts();
  populateShopFilters();
  applyQueryCategory();
  filterProducts();
  renderProductDetail();
  renderCheckoutSummary();
  setupCheckoutForm();
  bindGlobalEvents();
  renderCart();
  updateCartCount();
  initReveal();

  document
    .querySelectorAll("[data-filter-category], [data-filter-size], [data-filter-price]")
    .forEach((select) => {
      select.addEventListener("change", filterProducts);
    });
};

document.addEventListener("DOMContentLoaded", initPage);
