const products = [
  { id: "truffles", name: "Rose Pistachio Truffle Box", description: "24-piece chocolate assortment", cents: 3400, category: "chocolate", featured: true },
  { id: "delight", name: "Damask Rose Delight", description: "400g keepsake confection tin", cents: 1850, category: "candy", featured: true },
  { id: "tasbih", name: "Blush Pearl 99-Bead Tasbih", description: "Gold tassel and velvet gift box", cents: 2800, category: "gifts", featured: true },
  { id: "dates", name: "Ruby Chocolate Dates", description: "Stuffed Medjool dates and pistachios", cents: 2400, category: "chocolate", featured: true },
  { id: "pralines", name: "Hazelnut Praline Tin", description: "Assorted milk and caramel pralines", cents: 2900, category: "chocolate" },
  { id: "bakhoor", name: "Oud Bakhoor & Burner Set", description: "Ceramic mabkhara and rosewood oud", cents: 4200, category: "gifts" },
  { id: "bonbons", name: "Pastel Rosewater Bonbons", description: "350g hand-wrapped candy assortment", cents: 1600, category: "candy" },
  { id: "prayer-mat", name: "Velvet Prayer Mat Gift Set", description: "Padded sajadah and matching tasbih", cents: 4800, category: "gifts" },
];

const categoryNames = {
  featured: "Featured Favorites",
  all: "All Products",
  chocolate: "Chocolate Items",
  candy: "Candy & Confections",
  gifts: "Islamic Gifts",
};
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const storageKey = "thaibah-center-bag";
const productGrid = document.querySelector("#product-grid");
const productTemplate = document.querySelector("#product-template");
const filters = document.querySelectorAll(".filters button");
const storeStatus = document.querySelector("#store-status");
const bagDialog = document.querySelector("#bag");
const bagItems = document.querySelector("#bag-items");
const bag = readBag();

function readBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    const entries = products
      .map(({ id }) => [id, saved?.[id]])
      .filter(([, quantity]) => Number.isInteger(quantity) && quantity > 0 && quantity <= 99);
    return new Map(entries);
  } catch {
    return new Map();
  }
}

function showProducts(category) {
  document.querySelector("#products-title").textContent = categoryNames[category];
  for (const filter of filters) {
    filter.setAttribute("aria-pressed", String(filter.dataset.category === category));
  }

  const matches = products.filter((product) => {
    if (category === "featured") return product.featured;
    return category === "all" || product.category === category;
  });

  const cards = matches.map((product) => {
    const card = productTemplate.content.cloneNode(true);
    card.querySelector("img").src = `images/${product.id}.webp`;
    card.querySelector("h3").textContent = product.name;
    card.querySelector(".price").textContent = currency.format(product.cents / 100);
    card.querySelector("p").textContent = product.description;
    const button = card.querySelector("button");
    button.setAttribute("aria-label", `Add to Bag: ${product.name}`);
    button.addEventListener("click", () => changeQuantity(product, 1));
    return card;
  });
  productGrid.replaceChildren(...cards);
}

function changeQuantity(product, amount) {
  const current = bag.get(product.id) ?? 0;
  if (amount > 0 && current >= 99) {
    storeStatus.textContent = `Your bag already has 99 of ${product.name}.`;
    return;
  }
  const quantity = current + amount;
  if (quantity > 0) bag.set(product.id, quantity);
  else bag.delete(product.id);

  try {
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(bag)));
  } catch {
    // The bag remains usable for this page visit when storage is unavailable.
  }

  const focusedProduct = document.activeElement?.dataset.removeProduct;
  renderBag();
  if (focusedProduct) {
    const removeButtons = [...bagItems.querySelectorAll("button")];
    const nextFocus = removeButtons.find((button) => button.dataset.removeProduct === focusedProduct)
      ?? removeButtons[0]
      ?? bagDialog.querySelector("button");
    nextFocus.focus();
  }
  storeStatus.textContent = `${product.name}. Quantity in bag: ${quantity}.`;
}

function renderBag() {
  let count = 0;
  let subtotal = 0;
  const rows = [];

  for (const product of products) {
    const quantity = bag.get(product.id);
    if (!quantity) continue;
    count += quantity;
    subtotal += quantity * product.cents;

    const row = document.createElement("li");
    row.className = "bag-row";
    const details = document.createElement("span");
    details.textContent = `${product.name} × ${quantity} · ${currency.format(quantity * product.cents / 100)}`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "button secondary";
    remove.textContent = "Remove one";
    remove.dataset.removeProduct = product.id;
    remove.setAttribute("aria-label", `Remove one ${product.name}`);
    remove.addEventListener("click", () => changeQuantity(product, -1));
    row.append(details, remove);
    rows.push(row);
  }

  bagItems.replaceChildren(...rows);
  document.querySelector("#bag-empty").hidden = count > 0;
  document.querySelector("#bag-count").textContent = count;
  document.querySelector("#bag-total").textContent = currency.format(subtotal / 100);
}

for (const control of document.querySelectorAll("[data-category]")) {
  control.addEventListener("click", () => showProducts(control.dataset.category));
}

document.querySelector("#open-bag").addEventListener("click", () => bagDialog.showModal());
showProducts("featured");
renderBag();

// Read the pointer relative to the stationary wrapper so the tilt stays stable.
const heroStage = document.querySelector(".hero-stage");
const heroImage = heroStage.querySelector("img");
const canTilt = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

heroStage.addEventListener("pointermove", (event) => {
  if (!canTilt.matches || event.pointerType !== "mouse") return;
  const bounds = heroStage.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  heroImage.style.setProperty("--tilt-x", `${y * -12}deg`);
  heroImage.style.setProperty("--tilt-y", `${x * 12}deg`);
});

heroStage.addEventListener("pointerleave", () => {
  heroImage.style.removeProperty("--tilt-x");
  heroImage.style.removeProperty("--tilt-y");
});
