
/* ==============================
   CLASS CALCULATOR
============================== */

(function () {
  function getElement(id) {
    return document.getElementById(id);
  }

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
    if (element) element.textContent = value;
  }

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
  }

  function calculateClass() {
    const error = getElement("classError");
    hideError(error);

    const currentIndex = Number(getElement("currentClass").value);
    const targetIndex = Number(getElement("targetClass").value);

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
      getElement("currentClass").value === "" ||
      getElement("targetClass").value === ""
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

    // Sum all class prices between current and target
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

    // Coins still needed after owned coins
    let remaining = subtract(totalRequired, currentCoins);

    if (compare(remaining, { amount: 0, tier: 0 }) < 0) {
      remaining = { amount: 0, tier: 0 };
    }

    // Normal and event selling bonuses are multiplied
    const totalSellingMultiplier =
      (1 + sellingBonus / 100) *
      (1 + eventSellingBonus / 100);

    // Coins earned per swing
    let coinsPerSwing = multiply(power, coinMultiplier);

    coinsPerSwing = multiplyByNumber(
      coinsPerSwing,
      totalSellingMultiplier
    );

    // Required swings
    const swingValue = divide(remaining, coinsPerSwing);
    const swingNumber = getNumericValue(swingValue);

    const requiredSwings = Math.ceil(swingNumber);

    // Time estimation: 0.3 seconds per swing
    const fastSwing = document.getElementById("fastSwing").checked;
const swingInterval = fastSwing ? 0.3 : 0.6;

const estimatedTime = totalSwings * swingInterval;

    // Power required to buy immediately
    let powerNeeded = divide(remaining, coinMultiplier);

    powerNeeded = multiplyByNumber(
      powerNeeded,
      1 / totalSellingMultiplier
    );

    // Display results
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

  document.addEventListener("DOMContentLoaded", function () {
    initializeClassOptions();

    const button = getElement("calculateClass");

    if (button) {
      button.addEventListener("click", calculateClass);
    }

    setupEnterKey(calculateClass);
  });
})();
