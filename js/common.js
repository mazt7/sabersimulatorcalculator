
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


/* ==============================
   LAST UPDATED TIME (GITHUB API)
============================== */

async function loadLastUpdated() {
  const elements = document.querySelectorAll(
    ".last-updated[data-file]"
  );

  for (const element of elements) {
    const file = element.dataset.file;

    element.textContent = "Last updated: Loading...";

    try {
      const apiURL =
        `https://api.github.com/repos/mazt7/sabersimulatorcalculator/commits?path=${encodeURIComponent(file)}&per_page=1`;

      const response = await fetch(apiURL, {
        headers: {
          Accept: "application/vnd.github+json"
        },
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }

      const commits = await response.json();

      if (!commits.length) {
        element.textContent = "Last updated: No data";
        continue;
      }

      const date = new Date(
        commits[0].commit.committer.date
      );

      if (Number.isNaN(date.getTime())) {
        throw new Error("Invalid commit date");
      }

      const formattedDate = new Intl.DateTimeFormat("en-US", {
        timeZone: "Etc/GMT+5",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      }).format(date);

      element.textContent =
        `Last updated: ${formattedDate} EST`;

    } catch (error) {
      console.error(
        `Failed to load update time for ${file}:`,
        error
      );

      element.textContent = "Last updated: Unavailable";
    }
  }
}


/* ==============================
   INITIALIZATION
============================== */

document.addEventListener("DOMContentLoaded", () => {
  loadLastUpdated();
});


/* ==============================
   AUTO SAVE INPUT VALUES
============================== */

(function () {
  const STORAGE_KEY =
    "saberCalculator_" + window.location.pathname;

  function saveInputs() {
    const saved = {};

    document.querySelectorAll(
      "input[id], select[id], textarea[id]"
    ).forEach(element => {
      if (element.type === "checkbox") {
        saved[element.id] = element.checked;
      } else {
        saved[element.id] = element.value;
      }
    });

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(saved)
      );
    } catch (error) {
      console.error("Failed to save inputs:", error);
    }
  }

  function loadInputs() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
      );

      document.querySelectorAll(
        "input[id], select[id], textarea[id]"
      ).forEach(element => {
        if (!(element.id in saved)) return;

        if (element.type === "checkbox") {
          element.checked = saved[element.id];
        } else {
          element.value = saved[element.id];
        }
      });

    } catch (error) {
      console.error("Failed to load inputs:", error);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadInputs();

    document.querySelectorAll(
      "input[id], select[id], textarea[id]"
    ).forEach(element => {
      element.addEventListener("input", saveInputs);
      element.addEventListener("change", saveInputs);
    });
  });
})();

