document.addEventListener("DOMContentLoaded", () => {
  // Sidebar toggle
  const toggleBtn = document.getElementById("navToggle");
  const sidebar = document.getElementById("sidebar");

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("show");
    });
  }

  // Tab button switching
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      tabContents.forEach(tab => tab.classList.add("hidden"));

      btn.classList.add("active");
      const targetTab = document.getElementById(btn.dataset.tab);
      if (targetTab) targetTab.classList.remove("hidden");
    });
  });

  // Feedback form submission
  const form = document.getElementById("feedbackForm");
  const list = document.getElementById("feedbackList");

  if (form && list) {
    form.addEventListener("submit", e => {
      e.preventDefault();

      const product = document.getElementById("productSelect").value;
      const rating = form.rating.value;
      const message = document.getElementById("message").value;

      if (!product || !rating || !message.trim()) {
        alert("Please complete all fields before submitting.");
        return;
      }

      const entry = document.createElement("div");
      entry.className = "feedback-entry";
      entry.innerHTML = `
        <p><strong>${product}</strong> – ${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}</p>
        <p>${message}</p>
        <hr/>
      `;
      list.prepend(entry);
      form.reset();
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logoutBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      // For now, just simulate logout
      alert("You’ve been logged out.");
      window.location.href = "Login.html"; // Redirect to homepage or login
    });
  }
});