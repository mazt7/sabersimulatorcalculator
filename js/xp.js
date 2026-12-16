
/* ==============================
   XP CALCULATOR
============================== */

document.addEventListener("DOMContentLoaded", () => {

  const getElement = id => document.getElementById(id);

  const formatNumber = value =>
    Math.round(value).toLocaleString("en-US");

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

  function setError(id, message) {
    getElement(id).textContent = message;
  }


  /* ==============================
     XP TAB NAVIGATION
  ============================== */

  document.querySelectorAll("[data-xp-tab]").forEach(button => {
    button.addEventListener("click", () => {

      const tab = button.dataset.xpTab;

      document.querySelectorAll(".xp-tab").forEach(item => {
        item.classList.remove("active");
      });

      document.querySelectorAll(".xp-content").forEach(item => {
        item.classList.remove("active");
        item.hidden = true;
      });

      button.classList.add("active");

      const content = getElement(`${tab}Content`);

      content.classList.add("active");
      content.hidden = false;
    });
  });


  /* ==============================
     MASTERY XP REQUIREMENT
  ============================== */

  function getMasteryXP(coefficient, level) {
    return coefficient * Math.pow(level + 1, 2);
  }

  function getMasteryTotalXP(coefficient, currentLevel, targetLevel) {
    const sumOfSquares = n =>
      n * (n + 1) * (2 * n + 1) / 6;

    return coefficient * (
      sumOfSquares(targetLevel) -
      sumOfSquares(currentLevel)
    );
  }

  function calculateMastery({
    currentLevel,
    currentXP,
    targetLevel,
    coefficient,
    xpMultiplier
  }) {

    currentLevel = Number(currentLevel);
    currentXP = Number(currentXP);
    targetLevel = Number(targetLevel);

    if (
      !Number.isSafeInteger(currentLevel) ||
      !Number.isSafeInteger(targetLevel) ||
      !Number.isSafeInteger(currentXP) ||
      currentLevel < 0 ||
      currentLevel > 100 ||
      targetLevel < currentLevel ||
      targetLevel > 100 ||
      currentXP < 0
    ) {
      throw new Error("Please enter valid Mastery levels and XP.");
    }

    const currentLevelRequirement =
      getMasteryXP(coefficient, currentLevel);

    if (currentLevel < 100 && currentXP >= currentLevelRequirement) {
      throw new Error("Current XP must be lower than the XP required for the next level.");
    }

    if (currentLevel === 100 && currentXP !== 0) {
      throw new Error("Level 100 does not have any remaining progress.");
    }

    const totalXPRequired = getMasteryTotalXP(
      coefficient,
      currentLevel,
      targetLevel
    );

    const remainingXP = Math.max(
      0,
      totalXPRequired - currentXP
    );

    const requiredActions = Math.ceil(
      remainingXP / xpMultiplier
    );

    return {
      totalXPRequired,
      remainingXP,
      requiredActions
    };
  }


  /* ==============================
     SABER SWING MASTERY
  ============================== */

  getElement("calculateSwing").addEventListener("click", () => {

    setError("swingError", "");

    try {
      const doubleMastery =
        getElement("swingDoubleMastery").checked;

      const doubleSaber =
        getElement("swingDoubleSaber").checked;

      const xpMultiplier =
        (doubleMastery ? 2 : 1) *
        (doubleSaber ? 2 : 1);

      const fastSwing = getElement("swingFastSwing").checked;
      const swingInterval = fastSwing ? 0.3 : 0.6;

      const result = calculateMastery({
        currentLevel: getElement("swingCurrentLevel").value,
        currentXP: getElement("swingCurrentXP").value,
        targetLevel: getElement("swingTargetLevel").value,
        coefficient: 144,
        xpMultiplier
      });

      setResult("swingTotalXP", formatNumber(result.totalXPRequired));
      setResult("swingRemainingXP", formatNumber(result.remainingXP));
      setResult("swingXPPerAction", `${xpMultiplier} XP`);
      setResult("swingRequiredActions", formatNumber(result.requiredActions));

      setResult(
        "swingEstimatedTime",
        formatTime(result.requiredActions * swingInterval)
      );

      setResult("swingFinalLevel", getElement("swingTargetLevel").value);

    } catch (error) {
      setError("swingError", error.message);
    }
  });


  /* ==============================
     PLAYTIME MASTERY
  ============================== */

  getElement("calculatePlaytime").addEventListener("click", () => {

    setError("playError", "");

    try {
      const doubleMastery =
        getElement("playDoubleMastery").checked;

      const xpMultiplier = doubleMastery ? 2 : 1;

      const result = calculateMastery({
        currentLevel: getElement("playCurrentLevel").value,
        currentXP: getElement("playCurrentXP").value,
        targetLevel: getElement("playTargetLevel").value,
        coefficient: 64,
        xpMultiplier
      });

      setResult("playTotalXP", formatNumber(result.totalXPRequired));
      setResult("playRemainingXP", formatNumber(result.remainingXP));
      setResult("playXPPerSecond", `${xpMultiplier} XP`);
      setResult("playRequiredTime", formatTime(result.requiredActions));
      setResult("playFinalLevel", getElement("playTargetLevel").value);

    } catch (error) {
      setError("playError", error.message);
    }
  });


  /* ==============================
     PET XP CALCULATOR
  ============================== */

  function getTotalPetXP(level) {
    return 25 * level * (level + 1) * (2 * level + 1) / 6;
  }

  function calculatePetStat(stat, currentLevel, targetLevel) {
    const currentMultiplier = 1 + currentLevel / 100;
    const targetMultiplier = 1 + targetLevel / 100;

    const baseStat = multiplyByNumber(
      stat,
      1 / currentMultiplier
    );

    return multiplyByNumber(baseStat, targetMultiplier);
  }

  getElement("calculatePet").addEventListener("click", () => {

    hideError(getElement("petError"));

    try {
      const currentLevel = Number(getElement("currentPetLevel").value);
      const targetLevel = Number(getElement("targetPetLevel").value);

      const ownedXP = parseValue(
        getElement("currentPetXP").value,
        true
      );

      const xpMultiplier = Number(
        getElement("petXPMultiplier").value
      );

      const strengthInput = getElement("currentStrength").value.trim();
      const coinInput = getElement("currentCoin").value.trim();
      const crownInput = getElement("currentCrown").value.trim();

      const strength = strengthInput ? parseValue(strengthInput) : null;
      const coin = coinInput ? parseValue(coinInput) : null;
      const crown = crownInput ? parseValue(crownInput) : null;

      const fastSwing = getElement("petFastSwing").checked;
      const swingInterval = fastSwing ? 0.3 : 0.6;

      if (
        !Number.isSafeInteger(currentLevel) ||
        !Number.isSafeInteger(targetLevel) ||
        currentLevel < 0 ||
        targetLevel < currentLevel
      ) {
        throw new Error("Please enter valid pet levels.");
      }

      if (!ownedXP) {
        throw new Error("Please enter valid XP.");
      }

      if (!Number.isFinite(xpMultiplier) || xpMultiplier <= 0) {
        throw new Error("Please enter a valid XP multiplier.");
      }

      if (
        (strengthInput && !strength) ||
        (coinInput && !coin) ||
        (crownInput && !crown)
      ) {
        throw new Error("Please enter valid pet stats.");
      }

      const totalRequiredXP =
        getTotalPetXP(targetLevel) - getTotalPetXP(currentLevel);

      const ownedXPNumber =
        ownedXP.amount * Math.pow(1000, ownedXP.tier);

      if (
        !Number.isFinite(totalRequiredXP) ||
        !Number.isFinite(ownedXPNumber)
      ) {
        throw new Error("Values are too large to calculate.");
      }

      const remainingXP = Math.max(
        0,
        totalRequiredXP - ownedXPNumber
      );

      const totalSwings = Math.ceil(totalRequiredXP / xpMultiplier);
      const remainingSwings = Math.ceil(remainingXP / xpMultiplier);

      const targetStrength = strength !== null
        ? calculatePetStat(strength, currentLevel, targetLevel)
        : null;

      const targetCoin = coin !== null
        ? calculatePetStat(coin, currentLevel, targetLevel)
        : null;

      const targetCrown = crown !== null
        ? calculatePetStat(crown, currentLevel, targetLevel)
        : null;

      setResult("totalPetXP", formatNumber(totalRequiredXP));
      setResult("ownedPetXP", formatResult(ownedXP));
      setResult("remainingPetXP", formatNumber(remainingXP));

      setResult("totalPetSwings", formatNumber(totalSwings));
      setResult("remainingPetSwings", formatNumber(remainingSwings));

      setResult("totalPetTime", formatTime(totalSwings * swingInterval));
      setResult("remainingPetTime", formatTime(remainingSwings * swingInterval));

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

    } catch (error) {
      showError(getElement("petError"), error.message);
    }
  });


  /* ==============================
     ELEMENT CALCULATOR
  ============================== */

  const MAX_ELEMENT_LEVEL = 5000;

  const ELEMENT_CYCLE_TIMES = {
    100: {
      bothOn: 93,
      oneOn: 135,
      bothOff: 220
    },
    500: {
      bothOn: 130,
      oneOn: 190,
      bothOff: 305
    }
  };

  function getElementRequiredXP(currentLevel, targetLevel) {
    const count = targetLevel - currentLevel;

    return (
      count * (3 * currentLevel + 1) +
      (3 * count * (count - 1)) / 2
    );
  }

  function getElementCycleTime(zone, fastSwing, doubleSaber) {
    const times = ELEMENT_CYCLE_TIMES[zone];

    if (!times) {
      throw new Error("Please select a valid Zone.");
    }

    if (fastSwing && doubleSaber) return times.bothOn;
    if (fastSwing || doubleSaber) return times.oneOn;

    return times.bothOff;
  }

  function calculateElement({
    currentLevel,
    currentXP,
    targetLevel,
    miniXP,
    bossXP,
    zone,
    fastSwing,
    doubleSaber
  }) {

    currentLevel = Number(currentLevel);
    currentXP = Number(currentXP);
    targetLevel = Number(targetLevel);
    miniXP = Number(miniXP);
    bossXP = Number(bossXP);
    zone = Number(zone);

    if (
      !Number.isSafeInteger(currentLevel) ||
      !Number.isSafeInteger(targetLevel) ||
      currentLevel < 0 ||
      targetLevel < currentLevel ||
      targetLevel > MAX_ELEMENT_LEVEL ||
      !Number.isSafeInteger(currentXP) ||
      !Number.isSafeInteger(miniXP) ||
      !Number.isSafeInteger(bossXP) ||
      currentXP < 0 ||
      miniXP <= 0 ||
      bossXP <= 0 ||
      !ELEMENT_CYCLE_TIMES[zone]
    ) {
      throw new Error("Invalid input values.");
    }

    const totalXPRequired = Math.max(
      0,
      getElementRequiredXP(currentLevel, targetLevel) - currentXP
    );

    const cycleXP = miniXP * 3 + bossXP;

    if (
      !Number.isSafeInteger(cycleXP) ||
      !Number.isSafeInteger(totalXPRequired)
    ) {
      throw new Error("XP values are too large.");
    }

    let low = 0;
    let high = Math.ceil(
      totalXPRequired / Math.min(miniXP, bossXP)
    ) + 1;

    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      const gainedXP = mid * cycleXP;

      if (gainedXP >= totalXPRequired) {
        high = mid;
      } else {
        low = mid + 1;
      }
    }

    const requiredCycles = low;
    const previousCycles = Math.max(0, requiredCycles - 1);

    let remainingNeed =
      totalXPRequired - previousCycles * cycleXP;

    let miniKills = previousCycles * 3;
    let bossKills = previousCycles;

    for (let i = 0; i < 4 && remainingNeed > 0; i++) {
      if (i === 3) {
        remainingNeed -= bossXP;
        bossKills++;
      } else {
        remainingNeed -= miniXP;
        miniKills++;
      }
    }

    const totalKills = miniKills + bossKills;

    const totalXPGained =
      miniKills * miniXP + bossKills * bossXP;

    const totalXPNeeded =
      getElementRequiredXP(currentLevel, targetLevel);

    const remainingXP =
      currentXP + totalXPGained - totalXPNeeded;

    const cycleTime = getElementCycleTime(
      zone,
      fastSwing,
      doubleSaber
    );

    const estimatedSeconds = requiredCycles * cycleTime;

    if (
      !Number.isSafeInteger(totalXPGained) ||
      !Number.isSafeInteger(remainingXP) ||
      !Number.isSafeInteger(totalKills) ||
      !Number.isSafeInteger(estimatedSeconds)
    ) {
      throw new Error("Calculation result is too large.");
    }

    return {
      totalXPRequired,
      remainingXP,
      miniKills,
      bossKills,
      totalKills,
      requiredCycles,
      finalLevel: targetLevel,
      cycleTime,
      estimatedSeconds
    };
  }

  getElement("calculateElement").addEventListener("click", () => {

    setError("elementError", "");

    try {
      const result = calculateElement({
        currentLevel: getElement("currentElementLevel").value,
        currentXP: getElement("currentElementXP").value,
        targetLevel: getElement("targetElementLevel").value,
        miniXP: getElement("miniMonsterXP").value,
        bossXP: getElement("bossXP").value,
        zone: getElement("elementZone").value,
        fastSwing: getElement("elementFastSwing").checked,
        doubleSaber: getElement("doubleSaber").checked
      });

      setResult("totalElementXP", formatNumber(result.totalXPRequired));
      setResult("remainingElementXP", formatNumber(result.remainingXP));

      setResult("requiredElementCycles", formatNumber(result.requiredCycles));
      setResult("miniMonsterKills", formatNumber(result.miniKills));
      setResult("bossKills", formatNumber(result.bossKills));
      setResult("totalElementKills", formatNumber(result.totalKills));

      setResult("finalElementLevel", formatNumber(result.finalLevel));
      setResult("estimatedElementTime", formatTime(result.estimatedSeconds));

    } catch (error) {
      setError(
        "elementError",
        error.message || "Invalid input. Please check your values and the maximum level of 5,000."
      );
    }
  });

});
