const seatList = [
  { number: "A1", status: "available" },
  { number: "A2", status: "reserved" },
  { number: "B1", status: "fully-booked" }
];

const orderList = [
  { id: "ORD001", items: "2x Latte, 1x Muffin", status: "Preparing" },
  { id: "ORD002", items: "Iced Americano", status: "Ready" }
];

// Load seat data
function loadSeats() {
  const tbody = document.getElementById("seatTableBody");
  tbody.innerHTML = "";
  seatList.forEach(seat => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><input value="${seat.number}" /></td>
      <td>
        <select>
          <option${seat.status === "available" ? " selected" : ""}>available</option>
          <option${seat.status === "reserved" ? " selected" : ""}>reserved</option>
          <option${seat.status === "fully-booked" ? " selected" : ""}>fully-booked</option>
        </select>
      </td>
      <td><button class="Reservebtn" onclick="alert('Seat updated!')">Update</button></td>
    `;
    tbody.appendChild(row);
  });
}

// Load takeout orders with editable status
function loadOrders() {
  const tbody = document.getElementById("orderTableBody");
  tbody.innerHTML = "";
  orderList.forEach(order => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${order.id}</td>
      <td>${order.items}</td>
      <td>
        <select id="status-${order.id}">
          <option${order.status === "Preparing" ? " selected" : ""}>Preparing</option>
          <option${order.status === "Ready" ? " selected" : ""}>Ready</option>
          <option${order.status === "Picked Up" ? " selected" : ""}>Picked Up</option>
        </select>
      </td>
      <td>
        <button class="Reservebtn" onclick="updateOrderStatus('${order.id}')">Update</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Update order status logic
function updateOrderStatus(orderId) {
  const select = document.getElementById(`status-${orderId}`);
  const newStatus = select.value;

  const order = orderList.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    alert(`✅ Order ${order.id} updated to "${newStatus}"`);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadSeats();
  loadOrders();

  // Tab switching
  document.querySelectorAll(".tab-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
      button.classList.add("active");
      const tabId = button.dataset.tab;
      document.getElementById(tabId).classList.add("active");
    });
  });

  // Logout handling
  document.getElementById("logoutBtn").addEventListener("click", () => {
    if (confirm("Are you sure you want to log out?")) {
      window.location.href = "login.html";
    }
  });
});