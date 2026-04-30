// ==========================
// SHOPNOW - script.js
// ==========================

document.addEventListener("DOMContentLoaded", () => {
  // --------------------------
  // CART FUNCTIONALITY
  // --------------------------
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const cartIcon = document.querySelector(".fa-cart-shopping");
  const addToCartButtons = document.querySelectorAll(".product-card button");

  function updateCartCount() {
    cartIcon.setAttribute("data-count", cart.length);
  }

  updateCartCount();

  addToCartButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const product = {
        name: card.querySelector("h3").innerText,
        price: card.querySelector("p").innerText,
        image: card.querySelector("img").src,
      };

      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      alert(`${product.name} added to cart 🛒`);
    });
  });

  cartIcon.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    let message = "🛒 Your Cart:\n\n";
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} - ${item.price}\n`;
    });

    alert(message);
  });

  // --------------------------
  // SEARCH FUNCTIONALITY
  // --------------------------
  const searchInput = document.querySelector('input[type="search"]');
  const productCards = document.querySelectorAll(".product-card");

  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    productCards.forEach((card) => {
      const name = card.querySelector("h3").innerText.toLowerCase();
      card.style.display = name.includes(value) ? "block" : "none";
    });
  });

  // --------------------------
  // LOGIN BUTTON
  // --------------------------
  const loginBtn = document.querySelector(".login-btn");

  loginBtn.addEventListener("click", () => {
    alert("Login feature coming soon 🔐");
  });

  // --------------------------
  // NEWSLETTER SUBSCRIBE
  // --------------------------
  const newsletterForm = document.querySelector(".newsletter form");

  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector("input").value;

    if (email) {
      alert(`Thanks for subscribing 📧\n${email}`);
      newsletterForm.reset();
    }
  });

  // --------------------------
  // CATEGORY CLICK
  // --------------------------
  document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
      alert(`Showing products for: ${card.innerText}`);
    });
  });

  // --------------------------
  // SHOP NOW BUTTON SCROLL
  // --------------------------
  const shopNowBtn = document.querySelector(".home-section button");
  const productsSection = document.querySelector(".products");

  shopNowBtn.addEventListener("click", () => {
    productsSection.scrollIntoView({ behavior: "smooth" });
  });
});
