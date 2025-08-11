document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("navToggle");
  const sidebar = document.getElementById("sidebar");
  const coffeeGrid = document.getElementById("coffeeGrid");
  const cartList = document.getElementById("cartList");
  const modal = document.getElementById("customModal");
  const closeModal = document.querySelector(".close");
  const modalTitle = document.getElementById("modalTitle");
  const customForm = document.getElementById("customForm");
  const placeOrderBtn = document.getElementById("placeOrder");
  const historyList = document.getElementById("historyList");
  const cartTotal = document.getElementById("cartTotal");

  let cart = [];
  let selectedDrink = "";

  const drinks = [
    { name: "Caramel Latte", img: "LOGO.png", rating: 4.5, price: 140 },
    { name: "Espresso", img: "LOGO.png", rating: 4.2, price: 100 },
    { name: "Mocha", img: "LOGO.png", rating: 3.7, price: 130 },
    { name: "Cold Brew", img: "LOGO.png", rating: 4.9, price: 125 }
  ];

  // Sidebar toggle
  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
  });

  // Render drinks
  drinks.forEach(drink => {
    const card = document.createElement("div");
    card.className = "coffee-card";
    card.innerHTML = `
      <img src="${drink.img}" alt="${drink.name}">
      <h3>${drink.name}</h3>
      <div class="stars">${generateStars(drink.rating)}</div>
      <p class="price">₱${drink.price.toFixed(2)}</p>
      <button class="customizeBtn">Customize</button>
    `;
    card.querySelector(".customizeBtn").addEventListener("click", () => {
      selectedDrink = drink.name;
      modalTitle.textContent = `Customize ${drink.name}`;
      modal.style.display = "flex";
    });
    coffeeGrid.appendChild(card);
  });

  // Modal close
  closeModal.onclick = () => modal.style.display = "none";
  window.onclick = e => {
    if (e.target === modal) modal.style.display = "none";
  };

  // Submit form
  customForm.addEventListener("submit", e => {
    e.preventDefault();
    const sugar = document.getElementById("sugar").value;
    const size = document.getElementById("size").value;
    const qty = parseInt(document.getElementById("quantity").value);
    const notes = document.getElementById("notes").value;
    const customer = document.getElementById("customerName")?.value || "Customer";

    const selectedDrinkData = drinks.find(d => d.name === selectedDrink);
    const price = selectedDrinkData ? selectedDrinkData.price : 0;

    cart.push({ name: selectedDrink, customer, sugar, size, qty, notes, price, timestamp: new Date() });
    updateCart();
    modal.style.display = "none";
    customForm.reset();
  });

  // Update cart
  function updateCart() {
    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
      const cancelWindow = new Date(item.timestamp.getTime() + 5 * 60000);
      const canCancel = new Date() < cancelWindow;
      const subtotal = item.qty * item.price;
      total += subtotal;

      const itemEl = document.createElement("div");
      itemEl.className = "cart-item";
      itemEl.innerHTML = `
        <p><strong>${item.customer}</strong> - ${item.name} (${item.size}) x${item.qty}</p>
        <p>Sugar: ${item.sugar}</p>
        ${item.notes ? `<p>Note: ${item.notes}</p>` : ""}
        <p>₱${item.price.toFixed(2)} each — Subtotal: ₱${subtotal.toFixed(2)}</p>
        <label>Qty:</label>
        <input type="number" min="1" value="${item.qty}" onchange="updateQty(${index}, this.value)">
        <button class="cancel-btn" ${canCancel ? "" : "disabled"} onclick="removeItem(${index})">Cancel</button>
      `;
      cartList.appendChild(itemEl);
    });

    cartTotal.textContent = `Total: ₱${total.toFixed(2)}`;
    placeOrderBtn.style.display = cart.length ? "block" : "none";
  }

  // Quantity change
  window.updateQty = (index, value) => {
    cart[index].qty = parseInt(value);
    updateCart();
  };

  window.removeItem = index => {
    cart.splice(index, 1);
    updateCart();
  };

  // Place order
  placeOrderBtn.addEventListener("click", () => {
    cart.forEach(item => addToHistory(item));
    cart = [];
    updateCart();
    alert("Your order has been placed! ☕");
  });

  // History
  function addToHistory(item) {
    const entry = document.createElement("div");
    entry.className = "history-item";
    const expiry = new Date(item.timestamp.getTime() + 5 * 60000);
    const subtotal = item.qty * item.price;

    entry.innerHTML = `
      <p><strong>${item.customer}</strong> - ${item.name} (${item.size}) x${item.qty}</p>
      <p>Sugar: ${item.sugar}</p>
      ${item.notes ? `<p>Note: ${item.notes}</p>` : ""}
      <p>₱${item.price.toFixed(2)} each — Subtotal: ₱${subtotal.toFixed(2)}</p>
      <button class="cancel-btn">Cancel Order</button>
    `;

    const cancelBtn = entry.querySelector(".cancel-btn");
    cancelBtn.addEventListener("click", () => {
      if (new Date() < expiry) {
        entry.remove();
        alert("Order canceled!");
      } else {
        cancelBtn.disabled = true;
        alert("Cancellation window has expired.");
      }
    });

    historyList.appendChild(entry);
  }

  function generateStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
  }
});