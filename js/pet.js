
/* ==============================
   PET XP CALCULATOR
============================== */

document.addEventListener("DOMContentLoaded", () => {
  const getElement = id => document.getElementById(id);

  const calculateButton = getElement("calculatePet");
  const error = getElement("petError");

  if (!calculateButton) return;

  function getTotalXP(level) {
    return 25 * level * (level + 1) * (2 * level + 1) / 6;
  }

  function formatXP(value) {
    return Math.round(value).toLocaleString("en-US");
  }

  function formatTime(seconds) {
    seconds = Math.ceil(seconds);

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
      return `${hours.toLocaleString("en-US")}h ${minutes}m ${remainingSeconds}s`;
    }

    if (minutes > 0) {
      return `${minutes}m ${remainingSeconds}s`;
    }

    return `${remainingSeconds}s`;
  }

  function setResult(id, value) {
    getElement(id).textContent = value;
  }

  function calculateStat(stat, currentLevel, targetLevel) {
    const currentMultiplier = 1 + currentLevel / 100;
    const targetMultiplier = 1 + targetLevel / 100;

    const baseStat = multiplyByNumber(
      stat,
      1 / currentMultiplier
    );

    return multiplyByNumber(baseStat, targetMultiplier);
  }

  function calculatePet() {
    hideError(error);

    const currentLevel = Number(getElement("currentPetLevel").value);
    const targetLevel = Number(getElement("targetPetLevel").value);

    const ownedXP = parseValue(
      getElement("currentPetXP").value,
      true
    );

    const xpMultiplier = Number(
      getElement("petXPMultiplier").value
    );

    const strength = parseValue(getElement("currentStrength").value);
    const coin = parseValue(getElement("currentCoin").value);
    const crown = parseValue(getElement("currentCrown").value);

    // Fast Swing
    const fastSwing = getElement("fastSwing").checked;
    const swingInterval = fastSwing ? 0.3 : 0.6;

    if (
      !Number.isSafeInteger(currentLevel) ||
      !Number.isSafeInteger(targetLevel) ||
      currentLevel < 0 ||
      targetLevel < currentLevel
    ) {
      showError(error, "Please enter valid pet levels.");
      return;
    }

    if (!ownedXP || !strength || !coin || !crown) {
      showError(error, "Please enter valid XP and all three pet stats.");
      return;
    }

    if (
      !Number.isFinite(xpMultiplier) ||
      xpMultiplier <= 0
    ) {
      showError(error, "Please enter a valid XP multiplier.");
      return;
    }

    const totalRequiredXP =
      getTotalXP(targetLevel) - getTotalXP(currentLevel);

    const ownedXPNumber =
      ownedXP.amount * Math.pow(1000, ownedXP.tier);

    if (
      !Number.isFinite(totalRequiredXP) ||
      !Number.isFinite(ownedXPNumber)
    ) {
      showError(error, "Values are too large to calculate.");
      return;
    }

    const remainingXP = Math.max(
      0,
      totalRequiredXP - ownedXPNumber
    );

    const totalSwings = Math.ceil(
      totalRequiredXP / xpMultiplier
    );

    const remainingSwings = Math.ceil(
      remainingXP / xpMultiplier
    );

    // Time calculation
    const totalTime = totalSwings * swingInterval;
    const remainingTime = remainingSwings * swingInterval;

    const targetStrength = calculateStat(
      strength, currentLevel, targetLevel
    );

    const targetCoin = calculateStat(
      coin, currentLevel, targetLevel
    );

    const targetCrown = calculateStat(
      crown, currentLevel, targetLevel
    );

    setResult("totalPetXP", formatXP(totalRequiredXP));
    setResult("ownedPetXP", formatResult(ownedXP));
    setResult("remainingPetXP", formatXP(remainingXP));

    setResult("totalPetSwings", formatXP(totalSwings));
    setResult("remainingPetSwings", formatXP(remainingSwings));

    setResult("totalPetTime", formatTime(totalTime));
    setResult("remainingPetTime", formatTime(remainingTime));

    setResult("targetStrength", formatResult(targetStrength));
    setResult("targetCoin", formatResult(targetCoin));
    setResult("targetCrown", formatResult(targetCrown));
  }

  calculateButton.addEventListener("click", calculatePet);
  setupEnterKey(calculatePet);
});
