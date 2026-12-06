
/* ==============================
   DATABASE
============================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ==============================
     ELEMENTS
  ============================== */

  const classTab = document.getElementById("classTab");
  const masteryTab = document.getElementById("masteryTab");

  const classDatabase = document.getElementById("classDatabase");
  const masteryDatabase = document.getElementById("masteryDatabase");

  /* ==============================
     DATABASE TAB SWITCHING
  ============================== */

  if (
    classTab &&
    masteryTab &&
    classDatabase &&
    masteryDatabase
  ) {

    function showTab(type) {

      const showClass = type === "class";

      classDatabase.hidden = !showClass;
      masteryDatabase.hidden = showClass;

      classTab.classList.toggle("active", showClass);
      masteryTab.classList.toggle("active", !showClass);

    }

    classTab.addEventListener("click", () => {
      showTab("class");
    });

    masteryTab.addEventListener("click", () => {
      showTab("mastery");
    });

  }


  /* ==============================
     CLASS DATABASE
  ============================== */

  const tableBody = document.getElementById("classTableBody");
  const classCount = document.getElementById("classCount");
  const pageInfo = document.getElementById("pageInfo");
  const prevButton = document.getElementById("prevPage");
  const nextButton = document.getElementById("nextPage");

  if (
    !tableBody ||
    !classCount ||
    !pageInfo ||
    !prevButton ||
    !nextButton
  ) {
    return;
  }

  if (typeof classes === "undefined" || !Array.isArray(classes)) {
    classCount.textContent = "Failed to load class database.";
    return;
  }

  const ITEMS_PER_PAGE = 20;

  let currentPage = 1;

  const totalPages = Math.ceil(
    classes.length / ITEMS_PER_PAGE
  );

  function renderPage() {

    const startIndex =
      (currentPage - 1) * ITEMS_PER_PAGE;

    const endIndex = Math.min(
      startIndex + ITEMS_PER_PAGE,
      classes.length
    );

    const pageClasses = classes.slice(
      startIndex,
      endIndex
    );

    tableBody.innerHTML = "";

    pageClasses.forEach(item => {

      const row = document.createElement("tr");

      const numberCell = document.createElement("td");
      const nameCell = document.createElement("td");
      const priceCell = document.createElement("td");

      numberCell.textContent = item.number;
      nameCell.textContent = item.name;
      priceCell.textContent = formatResult(item.price);

      row.appendChild(numberCell);
      row.appendChild(nameCell);
      row.appendChild(priceCell);

      tableBody.appendChild(row);

    });

    const displayedStart =
      classes.length === 0 ? 0 : startIndex + 1;

    classCount.textContent =
      `Showing ${displayedStart}-${endIndex} of ${classes.length} classes`;

    pageInfo.textContent =
      `${currentPage} / ${totalPages}`;

    prevButton.disabled =
      currentPage === 1;

    nextButton.disabled =
      currentPage === totalPages;

  }

  prevButton.addEventListener("click", () => {

    if (currentPage > 1) {
      currentPage--;
      renderPage();
    }

  });

  nextButton.addEventListener("click", () => {

    if (currentPage < totalPages) {
      currentPage++;
      renderPage();
    }

  });

  renderPage();

});
