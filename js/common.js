
/* ==============================
   COMMON SETTINGS
============================== */

const SWING_INTERVAL = 0.3;

/* ==============================
   PAGE NAVIGATION
============================== */

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    const page = button.dataset.page;

    if (page) {
      window.location.href = page;
    }
  });
});

/* ==============================
   ENTER KEY SUPPORT
============================== */

function setupEnterKey(callback) {
  document.querySelectorAll("input").forEach(input => {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        callback();
      }
    });
  });
}

/* ==============================
   ERROR MESSAGE
============================== */

function showError(element, message) {
  element.textContent = message;
  element.style.display = "block";
}

function hideError(element) {
  element.textContent = "";
  element.style.display = "none";
}
