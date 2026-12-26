

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("fluexCart")) || [];
  } catch {
    return [];
  }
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
      name: name,
      price: Number(price),
      image: image,
      quantity: 1
    });
  }

  saveCart(cart);
  updateCartCount();
  alert(name + " added to cart!");
}

function updateCartCount() {
  const count = getCart().reduce(
    (sum, item) => sum + item.quantity, 0
  );

  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = count;
  });
}

function removeFromCart(name) {
  saveCart(getCart().filter(item => item.name !== name));
  displayCart();
}

function changeQuantity(name, amount) {
  const cart = getCart();
  const item = cart.find(item => item.name === name);

  if (item) {
    item.quantity += amount;
  }

  saveCart(cart.filter(item => item.quantity > 0));
  displayCart();
}

function displayCart() {
  const container = document.getElementById("cart-items");
  const totalElement = document.getElementById("cart-total");

  if (!container || !totalElement) return;

  const cart = getCart();
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty. Start shopping!</p>";
  } else {
    container.innerHTML = cart.map(item => {
      const subtotal = item.price * item.quantity;
      total += subtotal;

      return `
        <div class="product-card">
          <img src="${item.image}" alt="${item.name}">
          <h3>${item.name}</h3>
          <p>Price: ₹${item.price}</p>
          <button onclick="changeQuantity('${item.name}', -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity('${item.name}', 1)">+</button>
          <p>Subtotal: ₹${subtotal}</p>
          <button onclick="removeFromCart('${item.name}')">Remove</button>
        </div>
      `;
    }).join("");
  }

  totalElement.textContent = "₹" + total;
  updateCartCount();
}

document.addEventListener("DOMContentLoaded", function() {
  updateCartCount();
  displayCart();
});
