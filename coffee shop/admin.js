document.addEventListener("DOMContentLoaded", () => {
  // Tab switching logic
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabs = document.querySelectorAll(".tab-content");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      tabs.forEach(tab => tab.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");

      if (btn.dataset.tab === "takeout") renderTakeoutMenu();
      if (btn.dataset.tab === "reservations") renderSeats();
    });
  });

  // --- Account Management ---
  const users = [
    { email: "alice@example.com", role: "user", status: "Pending" },
    { email: "barista@dailygrind.co", role: "staff", status: "Active" },
    { email: "olduser@example.com", role: "user", status: "Archived" }
  ];

  const tableBody = document.getElementById("accountTableBody");
  users.forEach(user => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${user.email}</td>
      <td>${user.role}</td>
      <td>${user.status}</td>
      <td>
        <button class="activate-btn">Activate</button>
        <button class="deactivate-btn">Deactivate</button>
        <button class="archive-btn">Archive</button>
        <button class="delete-btn">Delete</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
});

// --- Take-Out Menu Management ---
const takeoutMenu = [
  { name: "Iced Mocha", price: 120, image: "img/mocha.jpg" },
  { name: "Classic Latte", price: 105, image: "img/latte.jpg" },
  { name: "Tuna Sandwich", price: 95, image: "img/sandwich.jpg" }
];

function renderTakeoutMenu() {
  const tbody = document.getElementById("takeoutTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";
  takeoutMenu.forEach((item, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>
        <strong>${item.name}</strong><br/>
        ${item.image ? `<img src="${item.image}" alt="${item.name}" style="width: 60px; margin-top: 5px;" />` : ""}
      </td>
      <td>
        <input type="number" value="${item.price}" onchange="updatePrice(${index}, this.value)" />
      </td>
      <td>
        <button class="delete-btn" onclick="deleteProduct(${index})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function updatePrice(index, newPrice) {
  takeoutMenu[index].price = parseFloat(newPrice);
}

function deleteProduct(index) {
  if (confirm("Are you sure you want to delete this product?")) {
    takeoutMenu.splice(index, 1);
    renderTakeoutMenu();
  }
}

function addProduct() {
  const name = document.getElementById("newProductName").value.trim();
  const price = parseFloat(document.getElementById("newProductPrice").value);
  const image = document.getElementById("newProductImage")?.value.trim() || "";

  if (!name || isNaN(price)) {
    alert("Please enter valid product name and price.");
    return;
  }

  takeoutMenu.push({ name, price, image });
  clearForm();
  renderTakeoutMenu();
}

function clearForm() {
  document.getElementById("newProductName").value = "";
  document.getElementById("newProductPrice").value = "";
  const imgField = document.getElementById("newProductImage");
  if (imgField) imgField.value = "";
}

// --- Seat Reservation Management ---
const seats = [
  { number: "A1", image: "img/seat1.jpg", status: "available" },
  { number: "A2", image: "img/seat2.jpg", status: "reserved" },
  { number: "B1", image: "img/seat3.jpg", status: "fully-booked" }
];

function renderSeats() {
  const gallery = document.getElementById("seatGallery");
  if (!gallery) return;
  gallery.innerHTML = "";

  seats.forEach((seat, index) => {
    const card = document.createElement("div");
    card.className = "seat-card";
    card.innerHTML = `
      <img src="${seat.image}" alt="Seat ${seat.number}" />
      <input type="text" value="${seat.number}" onchange="editSeatNumber(${index}, this.value)" />

      <select onchange="updateSeatStatus(${index}, this.value)">
        <option value="available" ${seat.status === "available" ? "selected" : ""}>Available</option>
        <option value="reserved" ${seat.status === "reserved" ? "selected" : ""}>Reserved</option>
        <option value="fully-booked" ${seat.status === "fully-booked" ? "selected" : ""}>Fully Booked</option>
      </select>

      <div class="status-label status-${seat.status}">${seat.status.replace("-", " ")}</div>
    `;
    gallery.appendChild(card);
  });
}

function editSeatNumber(index, newNumber) {
  seats[index].number = newNumber;
}

function updateSeatStatus(index, newStatus) {
  seats[index].status = newStatus;
  renderSeats();
}

function addSeat() {
  const number = document.getElementById("seatNumber").value.trim();
  const image = document.getElementById("seatImage").value.trim();
  const status = document.getElementById("seatStatus").value;

  if (!number || !image) {
    alert("Please enter both seat number and image URL.");
    return;
  }

  seats.push({ number, image, status });
  clearSeatForm();
  renderSeats();
}

function clearSeatForm() {
  document.getElementById("seatNumber").value = "";
  document.getElementById("seatImage").value = "";
  document.getElementById("seatStatus").value = "available";
}
document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to log out?")) {
        window.location.href = "login.html"; // redirect to your login page
      }
    });
  }

  // Optional: Tab switching logic (in case it's not already present)
  document.querySelectorAll(".tab-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
      button.classList.add("active");
      const tabId = button.dataset.tab;
      document.getElementById(tabId).classList.add("active");
    });
  });
});