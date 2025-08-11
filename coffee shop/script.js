document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("navToggle");
  const sidebar = document.getElementById("sidebar");

  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
  });
});


document.addEventListener("DOMContentLoaded", () => {
  // Your existing sidebar and slideshow stuff...

  const addBtn = document.getElementById("addProductBtn");
  const toast = document.getElementById("toast");

  if (addBtn) {
    addBtn.addEventListener("click", () => {
      // Store product in localStorage (optional)
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push({ name: "Signature Brew", qty: 1 });
      localStorage.setItem("cart", JSON.stringify(cart));

      // Show toast
      toast.style.display = "block";
      setTimeout(() => toast.style.display = "none", 2000);
    });
  }
});