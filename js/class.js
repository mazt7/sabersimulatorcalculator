
/* ==============================
   CLASS CALCULATOR
============================== */

(function () {

  function getElement(id) {
    return document.getElementById(id);
  }


  /* ==============================
     FORMAT
  ============================== */

  function getNumericValue(value) {
    if (!value || !Number.isFinite(value.amount)) {
      return NaN;
    }

    return value.amount * Math.pow(1000, value.tier);
  }

  function formatSwings(value) {
    if (!Number.isFinite(value)) {
      return "Too large to calculate";
    }

    return Math.ceil(value).toLocaleString("en-US");
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) {
      return "Too long to calculate";
    }

    if (seconds <= 0) return "0 seconds";

    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.ceil(seconds % 60);

    const parts = [];

    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    if (remainingSeconds > 0) parts.push(`${remainingSeconds}s`);

    return parts.join(" ") || "0 seconds";
  }

  function setResult(id, value) {
    const element = getElement(id);

    if (element) {
      element.textContent = value;
    }
  }


  /* ==============================
     CLASS OPTIONS
  ============================== */

  function initializeClassOptions() {
    const currentSelect = getElement("currentClass");
    const targetSelect = getElement("targetClass");

    if (!currentSelect || !targetSelect) return;

    if (typeof classes === "undefined" || !Array.isArray(classes)) {
      showError(
        getElement("classError"),
        "Class database could not be loaded."
      );
      return;
    }

    classes.forEach((item, index) => {
      const option1 = document.createElement("option");
      const option2 = document.createElement("option");

      option1.value = index;
      option2.value = index;

      option1.textContent = `${item.number}. ${item.name}`;
      option2.textContent = `${item.number}. ${item.name}`;

      currentSelect.appendChild(option1);
      targetSelect.appendChild(option2);
    });

    setupClassSearch("currentClassSearch", currentSelect);
    setupClassSearch("targetClassSearch", targetSelect);
  }


  /* ==============================
     CLASS SEARCH
  ============================== */

  function setupClassSearch(searchId, select) {
    const searchInput = getElement(searchId);

    if (!searchInput || !select) return;

    const originalOptions = Array.from(select.options).map(option => ({
      value: option.value,
      text: option.textContent
    }));

    function updateOptions() {
      const query = searchInput.value.trim().toLowerCase();
      const selectedValue = select.value;

      select.innerHTML = "";

      originalOptions.forEach(option => {
        if (
          option.value === "" ||
          option.text.toLowerCase().includes(query)
        ) {
          const newOption = document.createElement("option");

          newOption.value = option.value;
          newOption.textContent = option.text;

          select.appendChild(newOption);
        }
      });

      if (
        selectedValue &&
        Array.from(select.options).some(
          option => option.value === selectedValue
        )
      ) {
        select.value = selectedValue;
      } else {
        select.value = "";
      }
    }

    searchInput.addEventListener("input", updateOptions);

    select.addEventListener("change", () => {
      const selectedOption = select.options[select.selectedIndex];

      if (selectedOption && selectedOption.value !== "") {
        searchInput.value = selectedOption.textContent;
      }
    });
  }


  /* ==============================
     CALCULATION
  ============================== */

  function calculateClass() {
    const error = getElement("classError");
    hideError(error);

    const currentSelect = getElement("currentClass");
    const targetSelect = getElement("targetClass");

    const currentIndex = Number(currentSelect.value);
    const targetIndex = Number(targetSelect.value);

    const currentCoins = parseValue(
      getElement("currentCoins").value,
      true
    );

    const power = parseValue(
      getElement("powerPerSwing").value
    );

    const coinMultiplier = parseValue(
      getElement("coinMultiplier").value
    );

    const sellingBonus = Number(
      getElement("sellingBonus").value
    );

    const eventSellingBonus = Number(
      getElement("eventSellingBonus").value
    );

    if (
      currentSelect.value === "" ||
      targetSelect.value === ""
    ) {
      showError(error, "Please select your current and target classes.");
      return;
    }

    if (targetIndex < currentIndex) {
      showError(error, "Target class must be higher than current class.");
      return;
    }

    if (!currentCoins || !power || !coinMultiplier) {
      showError(error, "Please enter valid Coins, Power and Multiplier.");
      return;
    }

    if (
      !Number.isFinite(sellingBonus) ||
      sellingBonus < 0 ||
      !Number.isFinite(eventSellingBonus) ||
      eventSellingBonus < 0
    ) {
      showError(error, "Please enter valid selling bonus values.");
      return;
    }


    /* ==============================
       TOTAL CLASS PRICE
    ============================== */

    let totalRequired = {
      amount: 0,
      tier: 0
    };

    for (
      let i = currentIndex + 1;
      i <= targetIndex;
      i++
    ) {
      totalRequired = add(totalRequired, classes[i].price);
    }


    /* ==============================
       REMAINING COINS
    ============================== */

    let remaining = subtract(totalRequired, currentCoins);

    if (compare(remaining, { amount: 0, tier: 0 }) < 0) {
      remaining = { amount: 0, tier: 0 };
    }


    /* ==============================
       SELLING BONUS
    ============================== */

    const totalSellingMultiplier =
      (1 + sellingBonus / 100) *
      (1 + eventSellingBonus / 100);


    /* ==============================
       COINS PER SWING
    ============================== */

    let coinsPerSwing = multiply(power, coinMultiplier);

    coinsPerSwing = multiplyByNumber(
      coinsPerSwing,
      totalSellingMultiplier
    );


    /* ==============================
       REQUIRED SWINGS
    ============================== */

    const swingValue = divide(remaining, coinsPerSwing);
    const swingNumber = getNumericValue(swingValue);

    const requiredSwings = Math.ceil(swingNumber);

    if (!Number.isFinite(requiredSwings)) {
      showError(error, "Values are too large to calculate.");
      return;
    }


    /* ==============================
       ESTIMATED TIME
    ============================== */

    const fastSwing = getElement("fastSwing").checked;

    const swingInterval = fastSwing ? 0.3 : 0.6;

    const estimatedSeconds = requiredSwings * swingInterval;


    /* ==============================
       POWER NEEDED
    ============================== */

    let powerNeeded = divide(remaining, coinMultiplier);

    powerNeeded = multiplyByNumber(
      powerNeeded,
      1 / totalSellingMultiplier
    );


    /* ==============================
       DISPLAY RESULTS
    ============================== */

    setResult(
      "totalCoinsRequired",
      formatResult(totalRequired)
    );

    setResult(
      "remainingCoins",
      formatResult(remaining)
    );

    setResult(
      "requiredSwings",
      formatSwings(swingNumber)
    );

    setResult(
      "powerNeeded",
      formatResult(powerNeeded)
    );

    setResult(
      "estimatedTime",
      formatTime(estimatedSeconds)
    );
  }


  /* ==============================
     INITIALIZATION
  ============================== */

  document.addEventListener("DOMContentLoaded", function () {

    initializeClassOptions();

    const button = getElement("calculateClass");

    if (button) {
      button.addEventListener("click", calculateClass);
    }

    setupEnterKey(calculateClass);

  });

})();
