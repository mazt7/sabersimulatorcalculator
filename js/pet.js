
/* ==============================
   PET XP CALCULATOR
============================== */

document.addEventListener("DOMContentLoaded", () => {
  const getElement = id => document.getElementById(id);

  const calculateButton = getElement("calculatePet");
  const error = getElement("petError");

  if (!calculateButton) return;


  /* ==============================
     XP REQUIREMENT
  ============================== */

  function getTotalXP(level) {
    return 25 * level * (level + 1) * (2 * level + 1) / 6;
  }


  /* ==============================
     FORMAT
  ============================== */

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


  /* ==============================
     PET STAT CALCULATION
  ============================== */

  function calculateStat(stat, currentLevel, targetLevel) {
    const currentMultiplier = 1 + currentLevel / 100;
    const targetMultiplier = 1 + targetLevel / 100;

    const baseStat = multiplyByNumber(
      stat,
      1 / currentMultiplier
    );

    return multiplyByNumber(baseStat, targetMultiplier);
  }


  /* ==============================
     CALCULATION
  ============================== */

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

    // Pet stats are optional
    const strengthInput = getElement("currentStrength").value.trim();
    const coinInput = getElement("currentCoin").value.trim();
    const crownInput = getElement("currentCrown").value.trim();

    const strength = strengthInput
      ? parseValue(strengthInput)
      : null;

    const coin = coinInput
      ? parseValue(coinInput)
      : null;

    const crown = crownInput
      ? parseValue(crownInput)
      : null;

    const fastSwing = getElement("fastSwing").checked;
    const swingInterval = fastSwing ? 0.3 : 0.6;


    /* ==============================
       VALIDATION
    ============================== */

    if (
      !Number.isSafeInteger(currentLevel) ||
      !Number.isSafeInteger(targetLevel) ||
      currentLevel < 0 ||
      targetLevel < currentLevel
    ) {
      showError(error, "Please enter valid pet levels.");
      return;
    }

    if (!ownedXP) {
      showError(error, "Please enter valid XP.");
      return;
    }

    if (
      !Number.isFinite(xpMultiplier) ||
      xpMultiplier <= 0
    ) {
      showError(error, "Please enter a valid XP multiplier.");
      return;
    }

    if (
      (strengthInput && !strength) ||
      (coinInput && !coin) ||
      (crownInput && !crown)
    ) {
      showError(error, "Please enter valid pet stats.");
      return;
    }


    /* ==============================
       XP CALCULATION
    ============================== */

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

    const totalTime = totalSwings * swingInterval;
    const remainingTime = remainingSwings * swingInterval;


    /* ==============================
       OPTIONAL STAT CALCULATION
    ============================== */

    const targetStrength = strength !== null
      ? calculateStat(strength, currentLevel, targetLevel)
      : null;

    const targetCoin = coin !== null
      ? calculateStat(coin, currentLevel, targetLevel)
      : null;

    const targetCrown = crown !== null
      ? calculateStat(crown, currentLevel, targetLevel)
      : null;


    /* ==============================
       DISPLAY RESULTS
    ============================== */

    setResult("totalPetXP", formatXP(totalRequiredXP));
    setResult("ownedPetXP", formatResult(ownedXP));
    setResult("remainingPetXP", formatXP(remainingXP));

    setResult("totalPetSwings", formatXP(totalSwings));
    setResult("remainingPetSwings", formatXP(remainingSwings));

    setResult("totalPetTime", formatTime(totalTime));
    setResult("remainingPetTime", formatTime(remainingTime));

    setResult(
      "targetStrength",
      targetStrength !== null ? formatResult(targetStrength) : "-"
    );

    setResult(
      "targetCoin",
      targetCoin !== null ? formatResult(targetCoin) : "-"
    );

    setResult(
      "targetCrown",
      targetCrown !== null ? formatResult(targetCrown) : "-"
    );
  }


  /* ==============================
     BUTTON EVENT
  ============================== */

  calculateButton.addEventListener("click", calculatePet);
  setupEnterKey(calculatePet);
});
