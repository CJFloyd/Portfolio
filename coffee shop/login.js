document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");

  form.addEventListener("submit", e => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const role = document.getElementById("role").value;

    if (!email || !password || !role) {
      alert("Please complete all fields.");
      return;
    }

    alert(`Welcome to Daily Grind & Co., ${role.toUpperCase()}!\nLogged in as: ${email}`);

    switch (role) {
      case "admin":
        window.location.href = "admin-dashboard.html";
        break;
      case "staff":
        window.location.href = "staff-dashboard.html";
        break;
      case "user":
        window.location.href = "My account.html";
        break;
      default:
        alert("Unknown role selected.");
    }
  });
});

function handleSignup() {
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const role = document.getElementById("signupRole").value;

  if (!email || !password || !role) {
    alert("Please fill out all fields.");
    return;
  }

  alert(`✅ Account registered:\nEmail: ${email}\nRole: ${role}`);

  document.getElementById("signupEmail").value = "";
  document.getElementById("signupPassword").value = "";
  document.getElementById("signupRole").value = "";

  toggleForms(); // Return to login
}

function toggleForms() {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  loginForm.style.display = loginForm.style.display === "none" ? "block" : "none";
  signupForm.style.display = signupForm.style.display === "block" ? "none" : "block";
}