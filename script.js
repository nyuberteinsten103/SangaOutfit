const products = [
  { id: 1, name: "Terracotta Midi Dress", category: "Women", price: 55000, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=85" },
  { id: 2, name: "Classic Linen Shirt", category: "Men", price: 48000, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=85" },
  { id: 3, name: "Sunny Kids Set", category: "Children", price: 32000, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85" },
  { id: 4, name: "Everyday Denim Jacket", category: "Women", price: 69000, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=85" },
  { id: 5, name: "Relaxed Weekend Tee", category: "Men", price: 28000, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=85" },
  { id: 6, name: "Little Explorer Overalls", category: "Children", price: 38000, image: "https://images.unsplash.com/photo-1627225924766-552d49cfbc1d?auto=format&fit=crop&w=800&q=85" },
  { id: 7, name: "Soft Knit Sweater", category: "Women", price: 52000, image: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=800&q=85" },
  { id: 8, name: "Street Chino Trousers", category: "Men", price: 57000, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=85" },
  { id: 10, name: "Executive Official Suit", type: "Official Cloth", category: "Men", price: 145000, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=85" },
  { id: 12, name: "Soft Printed Scarf", type: "Scarf", category: "Women", price: 26000, image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=85" },
  { id: 13, name: "Warm Winter Gloves", type: "Gloves", category: "Unisex", price: 22000, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85" }
];

let cart = JSON.parse(localStorage.getItem("sangaCart") || "[]").filter(id => products.some(product => product.id === id));
let wishlist = JSON.parse(localStorage.getItem("sangaWishlist") || "[]").filter(id => products.some(product => product.id === id));
let selectedCategory = "All";

const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("search");

function money(value) {
  return `TZS ${value.toLocaleString("en-US")}`;
}

function saveState() {
  localStorage.setItem("sangaCart", JSON.stringify(cart));
  localStorage.setItem("sangaWishlist", JSON.stringify(wishlist));
}

function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const visible = products.filter(product =>
    (selectedCategory === "All" || product.category === selectedCategory || product.type === selectedCategory) &&
    `${product.name} ${product.category} ${product.type || ""}`.toLowerCase().includes(term)
  );

  grid.innerHTML = visible.map(product => `
    <article class="product-card" data-view="${product.id}">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <button class="wishlist-heart ${wishlist.includes(product.id) ? "active" : ""}" type="button"
          data-wishlist="${product.id}" aria-label="${wishlist.includes(product.id) ? "Remove from" : "Add to"} wishlist">
          ${wishlist.includes(product.id) ? "♥" : "♡"}
        </button>
      </div>
      <div class="product-info">
        <span class="product-meta">${product.type || product.category}</span>
        <h3>${product.name}</h3>
        <span class="price">${money(product.price)}</span>
        <button class="add-button" type="button" data-cart="${product.id}">Add to cart</button>
      </div>
    </article>
  `).join("");
  document.getElementById("no-results").hidden = visible.length !== 0;
}

function renderCart() {
  const container = document.getElementById("cart-items");
  document.getElementById("cart-count").textContent = cart.length;
  document.getElementById("total").textContent = money(cart.reduce((sum, id) => sum + products.find(p => p.id === id).price, 0));

  container.innerHTML = cart.length ? cart.map(id => {
    const product = products.find(item => item.id === id);
    return `<div class="cart-row">
      <img src="${product.image}" alt="">
      <div><div class="row-name">${product.name}</div><div class="row-price">${money(product.price)}</div></div>
      <button class="remove-button" type="button" data-remove-cart="${id}" aria-label="Remove ${product.name}">×</button>
    </div>`;
  }).join("") : `<p class="drawer-empty">Your cart is empty.</p>`;
}

function renderWishlist() {
  const container = document.getElementById("wishlist-items");
  document.getElementById("wishlist-count").textContent = wishlist.length;
  container.innerHTML = wishlist.length ? wishlist.map(id => {
    const product = products.find(item => item.id === id);
    return `<div class="wishlist-row">
      <img src="${product.image}" alt="">
      <div><div class="row-name">${product.name}</div><div class="row-price">${money(product.price)}</div></div>
      <button class="remove-button" type="button" data-remove-wishlist="${id}" aria-label="Remove ${product.name}">×</button>
    </div>`;
  }).join("") : `<p class="drawer-empty">Your wishlist is empty.</p>`;
}

function openDrawer(id) {
  document.querySelectorAll(".drawer").forEach(drawer => {
    drawer.classList.toggle("open", drawer.id === id);
    drawer.setAttribute("aria-hidden", drawer.id === id ? "false" : "true");
  });
  document.getElementById("overlay").hidden = false;
}

function closeDrawers() {
  document.querySelectorAll(".drawer").forEach(drawer => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  });
  document.getElementById("overlay").hidden = true;
}

function randomAgentNumber() {
  let number = "";
  for (let i = 0; i < 8; i++) {
    number += Math.floor(Math.random() * 10);
  }
  return number;
}

function renderPaymentMethods() {
  const methods = [
    { name: "M-Pesa", number: randomAgentNumber(), logo: "assets/m-pesa.png" },
    { name: "Airtel Money", number: randomAgentNumber(), logo: "assets/airtel-money.png" },
    { name: "Mixx by Yas", number: randomAgentNumber(), logo: "assets/mixx-by-yas.png" },
    { name: "HaloPesa", number: "12702833", logo: "assets/halopesa.png" }
  ];
  document.getElementById("payment-methods").innerHTML = methods.map(method => `
    <label class="payment-method">
      <input type="radio" name="payment-method">
      <img class="payment-logo" src="${method.logo}" alt="${method.name} logo">
      <strong>${method.number}</strong>
      <span class="payment-name">${method.name}</span>
    </label>
  `).join("");
}

grid.addEventListener("click", event => {
  const cartButton = event.target.closest("[data-cart]");
  const wishlistButton = event.target.closest("[data-wishlist]");
  if (!cartButton && !wishlistButton) {
    const card = event.target.closest("[data-view]");
    if (card) openProductModal(Number(card.dataset.view));
  }
  if (cartButton) {
    cart.push(Number(cartButton.dataset.cart));
    saveState();
    renderCart();
  }
  if (wishlistButton) {
    const id = Number(wishlistButton.dataset.wishlist);
    wishlist = wishlist.includes(id) ? wishlist.filter(item => item !== id) : [...wishlist, id];
    saveState();
    renderWishlist();
    renderProducts();
  }
});

document.getElementById("cart-items").addEventListener("click", event => {
  const button = event.target.closest("[data-remove-cart]");
  if (!button) return;
  cart = cart.filter(id => id !== Number(button.dataset.removeCart));
  saveState();
  renderCart();
});

document.getElementById("wishlist-items").addEventListener("click", event => {
  const button = event.target.closest("[data-remove-wishlist]");
  if (!button) return;
  wishlist = wishlist.filter(id => id !== Number(button.dataset.removeWishlist));
  saveState();
  renderWishlist();
  renderProducts();
});

document.getElementById("categories").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  document.querySelectorAll(".category").forEach(item => item.classList.toggle("active", item === button));
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
document.getElementById("cart-toggle").addEventListener("click", () => openDrawer("cart-drawer"));
document.getElementById("wishlist-toggle").addEventListener("click", () => openDrawer("wishlist-drawer"));
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", closeDrawers));
document.getElementById("overlay").addEventListener("click", closeDrawers);
document.getElementById("checkout-button").addEventListener("click", () => {
  document.getElementById("payment-panel").scrollIntoView({ behavior: "smooth", block: "start" });
});

let modalProductId = null;

function openProductModal(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  modalProductId = id;
  document.getElementById("modal-product-image").src = product.image;
  document.getElementById("modal-product-image").alt = product.name;
  document.getElementById("modal-product-category").textContent = product.type || product.category;
  document.getElementById("modal-product-name").textContent = product.name;
  document.getElementById("modal-product-price").textContent = money(product.price);
  document.getElementById("product-modal").classList.add("open");
  document.getElementById("product-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProductModal() {
  document.getElementById("product-modal").classList.remove("open");
  document.getElementById("product-modal").setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.getElementById("modal-close").addEventListener("click", closeProductModal);
document.getElementById("product-modal").addEventListener("click", event => {
  if (event.target === document.getElementById("product-modal")) closeProductModal();
});
document.getElementById("modal-add-cart").addEventListener("click", () => {
  if (modalProductId === null) return;
  cart.push(modalProductId);
  saveState();
  renderCart();
  closeProductModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeProductModal();
});

renderProducts();
renderCart();
renderWishlist();
renderPaymentMethods();

const publicWebsiteLink = "https://nyuberteinsten103.github.io/SangaOutfit/";
const linkInput = document.getElementById("website-link");
linkInput.value = publicWebsiteLink;

document.getElementById("copy-link").addEventListener("click", async () => {
  const status = document.getElementById("share-status");
  try {
    await navigator.clipboard.writeText(publicWebsiteLink);
    status.textContent = "Website link copied.";
  } catch {
    linkInput.select();
    document.execCommand("copy");
    status.textContent = "Website link copied.";
  }
});

document.getElementById("share-native").addEventListener("click", async () => {
  const status = document.getElementById("share-status");
  if (navigator.share) {
    try {
      await navigator.share({
        title: "SangaOutfit",
        text: "View SangaOutfit clothing and prices.",
        url: publicWebsiteLink
      });
      status.textContent = "Website shared.";
    } catch (error) {
      if (error.name !== "AbortError") status.textContent = "Sharing is unavailable.";
    }
  } else {
    status.textContent = "Use Copy link or a social option.";
  }
});

const shareText = encodeURIComponent("View SangaOutfit: ");
document.getElementById("share-whatsapp").href = `https://wa.me/?text=${shareText}${encodeURIComponent(publicWebsiteLink)}`;
document.getElementById("share-facebook").href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(publicWebsiteLink)}`;
