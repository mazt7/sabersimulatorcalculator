
/* ==============================
   UPDATE LOG
============================== */

// Add new updates at the TOP of this list.

const updates = [
   {
    version: "v3.1.4",
    date: "2027-01-02",
    title: "Winter Event Pt.5",
    features: ["Happy new year guys!"],
    improvements: ["Added New classes database. (Blizzard Wolf & Midnight Regent)"],
    fixes: []
  },
   {
    version: "v3.1.3",
    date: "2026-12-27",
    title: "Winter Event Pt.4",
    features: [],
    improvements: ["Added New classes database. (Snow Goddess & Frost Dragon)"],
    fixes: ["Fixed last updated date showing incorrect."]
  },
   {
    version: "v3.1.2",
    date: "2026-12-19",
    title: "Winter Event Pt.3",
    features: [],
    improvements: ["Added New classes database. (Peppermint Golem & Master Elf)"],
    fixes: ["[FIXING] Currently last updated date showing incorrect."]
  },
   {
    version: "v3.1.1",
    date: "2026-12-17",
    title: "Where's Update log?",
    features: [],
    improvements: [],
    fixes: ["Fixed Update log failed to show."]
  },
    {
    version: "v3.1.0",
    date: "2026-12-16",
    title: "Element XP Improvements",
    features: [],
    improvements: ["Separated the Element XP Calculator into Zone 100 and Zone 500. also reminder that estimated time might be accurate.",
                  "Added New classes database. (Nutcracker & Frozen Knight)"],
    fixes: []
  },
   {
    version: "v3.0.0",
    date: "2026-12-09",
    title: "Major Website Redesign & Mastery Calculator",
    features: ["Redesigned the entire website with a new Soft Purple theme.",
               "Added a new Dashboard as the main page.",
               "Reorganized the navigation into separate categories.",
               "Combined Pet XP and Element calculators into a single XP Calculator page.",
               "Added Mastery XP Data to Database page.",
               "Added Saber Swing and Playtime Mastery calculators. You can check this in the XP Calculator page."
              ],
    improvements: ["Improved the overall UI and layout.",
                  "Updated calculator and database page designs.",
                  "Improved navigation between pages."],
    fixes: ["Applied various minor fixes and adjustments."]
  },
   {
    version: "v2.1.4",
    date: "2026-12-06",
    title: "Emergency Bugfix",
    features: [],
    improvements: [],
    fixes: ["Fixed Class Calculator not working."]
  },
   {
    version: "v2.1.3",
    date: "2026-12-06",
    title: "Class Quality of Life",
    features: [],
    improvements: ["Class is now searchable."],
    fixes: ["Fixed Checkbox being weird."]
  },
   {
    version: "v2.1.2",
    date: "2026-12-06",
    title: "Element Level Limit and Bugfixes",
    features: [],
    improvements: ["Added Level limit to Element Calculator (Max 5,000). to prevent lag."],
    fixes: ["I forgot to add Fast Swing and Double Saber option in Element Calculator and Fast Swing in Pet XP Calculator."]
  },
   {
    version: "v2.1.1",
    date: "2026-12-06",
    title: "Element Calculator",
    features: ["Added Element Calculator."],
    improvements: ["Added Future Class Prices (to 220)."],
    fixes: []
  },
  {
    version: "v2.0.1",
    date: "2026-12-05",
    title: "Fixed Issues with Multiple API Requests",
    features: [],
    improvements: [],
    fixes: [
      "Fixed Last Updated display issues during page navigation."
    ]
  },
  {
    version: "v2.0.0",
    date: "2026-12-05",
    title: "Major Calculator Update",
    features: [
      "Added Pet XP Calculator.",
      "Added Class Price Database."
    ],
    improvements: [
      "Added Coins from Selling [EVENT].",
      "Added Estimated Time Calculations. Let me know if the Swing Cooldown is incorrect!",
      "Added Last Updated timestamps to each page."
    ],
    fixes: [
      "Some class prices may be inaccurate. Please let me know if you find any incorrect prices!"
    ]
  },
  {
    version: "v1.1.1",
    date: "2026-12-01",
    title: "Bug Fixes and Class Calculator",
    features: [
      "Added Class Calculator."
    ],
    improvements: [],
    fixes: [
      "Fixed an issue where Coins from Selling was not working."
    ]
  },
  {
    version: "v1.0.0",
    date: "2026-11-30",
    title: "Initial Release",
    features: [
      "Released Saber Simulator Calculator."
    ],
    improvements: [],
    fixes: []
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const updateList = document.getElementById("updateLogList");
  const pagination = document.getElementById("updatePagination");

  if (!updateList || !pagination) return;

  const ITEMS_PER_PAGE = 10;
  let currentPage = 1;

  function createUpdateElement(update) {
    const article = document.createElement("article");
    article.className = "update-entry";

    const heading = document.createElement("div");
    heading.className = "update-heading";

    const version = document.createElement("h3");
    version.textContent = update.version;

    const date = document.createElement("span");
    date.textContent = update.date;

    heading.append(version, date);
    article.appendChild(heading);

    const title = document.createElement("h4");
    title.textContent = update.title;
    article.appendChild(title);

    addSection(article, "New Features", update.features);
    addSection(article, "Improvements", update.improvements);
    addSection(article, "Bug Fixes", update.fixes);

    return article;
  }

  function addSection(parent, headingText, items) {
    if (!items || items.length === 0) return;

    const section = document.createElement("div");
    section.className = "update-section";

    const heading = document.createElement("h4");
    heading.textContent = headingText;

    const list = document.createElement("ul");

    items.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    section.append(heading, list);
    parent.appendChild(section);
  }

  function renderUpdates() {
    updateList.innerHTML = "";
    pagination.innerHTML = "";

    if (updates.length === 0) {
      updateList.textContent = "No updates available yet.";
      return;
    }

    const totalPages = Math.ceil(updates.length / ITEMS_PER_PAGE);

    currentPage = Math.min(currentPage, totalPages);

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;

    updates.slice(start, end).forEach(update => {
      updateList.appendChild(createUpdateElement(update));
    });

    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    if (totalPages <= 1) return;

    const previousButton = document.createElement("button");
    previousButton.className = "tab";
    previousButton.textContent = "Previous";
    previousButton.disabled = currentPage === 1;

    previousButton.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        renderUpdates();
      }
    });

    const pageInfo = document.createElement("span");
    pageInfo.textContent = `Page ${currentPage} / ${totalPages}`;

    const nextButton = document.createElement("button");
    nextButton.className = "tab";
    nextButton.textContent = "Next";
    nextButton.disabled = currentPage === totalPages;

    nextButton.addEventListener("click", () => {
      if (currentPage < totalPages) {
        currentPage++;
        renderUpdates();
      }
    });

    pagination.append(
      previousButton,
      pageInfo,
      nextButton
    );
  }

  renderUpdates();
});
