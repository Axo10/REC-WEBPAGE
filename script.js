// ---------- Demo credentials ----------
const VALID_USERNAME = "admin";
const VALID_PASSWORD = "admin123";

// ---------- Login page logic ----------
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("errorMsg");

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      // Store the username for the details page and redirect
      sessionStorage.setItem("meridianUser", username);
      window.location.href = "details.html";
    } else {
      errorMsg.hidden = false;
    }
  });
}

// ---------- Details page logic ----------
const userGreeting = document.getElementById("userGreeting");
const logoutBtn = document.getElementById("logoutBtn");

if (userGreeting) {
  const storedUser = sessionStorage.getItem("meridianUser");

  // If no one is logged in, send them back to the login page
  if (!storedUser) {
    window.location.href = "index.html";
  } else {
    userGreeting.textContent = storedUser;
  }
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    sessionStorage.removeItem("meridianUser");
    window.location.href = "index.html";
  });
}
