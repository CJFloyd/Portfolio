document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("navToggle");
  const sidebar = document.getElementById("sidebar");
  const seats = document.querySelectorAll(".seat");
  const reserveBtn = document.getElementById("reserveBtn");
  const modal = document.getElementById("reservationModal");
  const closeModal = document.querySelector(".close");
  const seatLabel = document.getElementById("seatLabel");
  const selectedSeatInput = document.getElementById("selectedSeatInput");
  const reservationForm = document.getElementById("reservationForm");
  const outputCode = document.getElementById("outputCode");

  let selectedSeat = null;

  // Sidebar toggle
  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
  });

  // Seat selection
  seats.forEach(seat => {
    seat.addEventListener("click", () => {
      seats.forEach(s => s.classList.remove("selected"));
      seat.classList.add("selected");
      selectedSeat = seat.dataset.seat;
      seatLabel.textContent = selectedSeat;
      selectedSeatInput.value = selectedSeat;
      reserveBtn.disabled = false;
    });
  });

  // Show modal
  reserveBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  // Close modal
  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", e => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  function generateCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    return Array.from({ length: 6 }, () =>
      chars[Math.floor(Math.random() * chars.length)]
    ).join("");
  }

  function addToHistory(seat, date, time, name, contact, code) {
    const historyList = document.getElementById("historyList");
    const item = document.createElement("div");
    item.className = "history-item";

    const createdAt = new Date();
    const expiresAt = new Date(createdAt.getTime() + 10 * 60000);

    item.innerHTML = `
      <p><strong>${seat}</strong> - ${date} at ${time}</p>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Contact:</strong> ${contact}</p>
      <p><strong>Code:</strong> ${code}</p>
      <button class="cancel-btn">Cancel</button>
    `;

    const cancelBtn = item.querySelector(".cancel-btn");
    cancelBtn.addEventListener("click", () => {
      if (new Date() < expiresAt) {
        item.remove();
        alert("Reservation canceled!");
      } else {
        cancelBtn.disabled = true;
        alert("Cancellation window expired!");
      }
    });

    historyList.appendChild(item);
  }

  // Reservation form submit
  reservationForm.addEventListener("submit", e => {
    e.preventDefault();

    const seat = selectedSeatInput.value;
    const date = document.getElementById("resDate").value;
    const time = document.getElementById("resTime").value;
    const name = document.getElementById("name").value;
    const contact = document.getElementById("contact").value;
    const code = generateCode();

    outputCode.textContent = code;
    modal.style.display = "none";

    addToHistory(seat, date, time, name, contact, code);

    // Optional: Reset form fields
    reservationForm.reset();
    reserveBtn.disabled = true;
    selectedSeat = null;
    seats.forEach(seat => seat.classList.remove("selected"));
  });
});