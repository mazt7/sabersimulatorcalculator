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

    const strength = parseValue(getElement("currentStrength").value);
    const coin = parseValue(getElement("currentCoin").value);
    const crown = parseValue(getElement("currentCrown").value);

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

    setResult("targetStrength", formatResult(targetStrength));
    setResult("targetCoin", formatResult(targetCoin));
    setResult("targetCrown", formatResult(targetCrown));
  }

  calculateButton.addEventListener("click", calculatePet);
  setupEnterKey(calculatePet);
});
