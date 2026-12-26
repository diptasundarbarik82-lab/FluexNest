
function getCart() {
  return JSON.parse(localStorage.getItem("fluexCart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("fluexCart", JSON.stringify(cart));
}

function addToCart(name, price, image) {
  const cart = getCart();
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      name,
      price: Number(price),
      image,
      quantity: 1
    });
  }

  saveCart(cart);
  alert(name + " added to cart!");
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = count;
  });
}

function removeFromCart(name) {
  const cart = getCart().filter(item => item.name !== name);
  saveCart(cart);
  displayCart();
}

function changeQuantity(name, amount) {
  const cart = getCart();
  const item = cart.find(item => item.name === name);

  if (item) {
    item.quantity += amount;
    if (item.quantity <= 0) {
      saveCart(cart.filter(i => i.name !== name));
    } else {
      saveCart(cart);
    }
  }

  displayCart();
}

function displayCart() {
  const container = document.getElementById("cart-items");
  if (!container) return;

  const cart = getCart();
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    container.innerHTML = cart.map(item => {
      total += item.price * item.quantity;

      return `
        <div class="product-card">
          <img src="${item.image}" alt="${item.name}">
          <h3>${item.name}</h3>
          <p>Price: ₹${item.price}</p>
          <button onclick="changeQuantity('${item.name}', -1)">-</button>
          ${item.quantity}
          <button onclick="changeQuantity('${item.name}', 1)">+</button>
          <p>Subtotal: ₹${item.price * item.quantity}</p>
          <button onclick="removeFromCart('${item.name}')">Remove</button>
        </div>
      `;
    }).join("");
  }

  document.getElementById("cart-total").textContent = "₹" + total;
  updateCartCount();
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  displayCart();
});
