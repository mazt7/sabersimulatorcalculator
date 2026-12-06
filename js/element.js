
/* ==============================
   ELEMENT CALCULATOR
============================== */

const MAX_ELEMENT_LEVEL = 5000;


/* ==============================
   XP REQUIREMENT
============================== */

function getTotalRequiredXP(currentLevel, targetLevel) {
  const count = targetLevel - currentLevel;

  return (
    count * (3 * currentLevel + 1) +
    (3 * count * (count - 1)) / 2
  );
}


/* ==============================
   CYCLE TIME
============================== */

function getCycleTime(fastSwing, doubleSaber) {
  if (fastSwing && doubleSaber) {
    return 95;
  }

  if (fastSwing || doubleSaber) {
    return 140;
  }

  return 230;
}


/* ==============================
   CALCULATION
============================== */

function calculateElement({
  currentLevel,
  currentXP,
  targetLevel,
  miniXP,
  bossXP,
  fastSwing,
  doubleSaber
}) {
  currentLevel = Number(currentLevel);
  currentXP = Number(currentXP);
  targetLevel = Number(targetLevel);
  miniXP = Number(miniXP);
  bossXP = Number(bossXP);

  fastSwing = Boolean(fastSwing);
  doubleSaber = Boolean(doubleSaber);

  // Validate inputs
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
    bossXP <= 0
  ) {
    throw new Error("Invalid input values.");
  }

  // Calculate total XP required
  const totalXPRequired = Math.max(
    0,
    getTotalRequiredXP(currentLevel, targetLevel) - currentXP
  );

  // XP gained per complete cycle
  const cycleXP = miniXP * 3 + bossXP;

  if (
    !Number.isSafeInteger(cycleXP) ||
    !Number.isSafeInteger(totalXPRequired)
  ) {
    throw new Error("XP values are too large.");
  }

  // Find minimum number of complete cycles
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

  // XP gained before the final cycle
  const previousCycles = Math.max(0, requiredCycles - 1);

  let remainingNeed =
    totalXPRequired - previousCycles * cycleXP;

  let miniKills = previousCycles * 3;
  let bossKills = previousCycles;

  // Calculate kills in the final cycle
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

  // Calculate total XP gained
  const totalXPGained =
    miniKills * miniXP + bossKills * bossXP;

  // Calculate final level and remaining XP
  const totalXPNeeded =
    getTotalRequiredXP(currentLevel, targetLevel);

  const remainingXP =
    currentXP + totalXPGained - totalXPNeeded;

  const finalLevel = targetLevel;

  // Calculate estimated time
  const cycleTime = getCycleTime(fastSwing, doubleSaber);
  const estimatedSeconds = requiredCycles * cycleTime;

  // Validate calculation results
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
    finalLevel,
    remainingXP,
    miniKills,
    bossKills,
    totalKills,
    requiredCycles,
    cycleTime,
    estimatedSeconds
  };
}


/* ==============================
   FORMAT TIME
============================== */

function formatElementTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${remainingSeconds}s`;
  }

  if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s`;
  }

  return `${remainingSeconds}s`;
}


/* ==============================
   DISPLAY RESULTS
============================== */

function displayElementResults(result) {
  document.getElementById("totalElementXP").textContent =
    result.totalXPRequired.toLocaleString();

  document.getElementById("remainingElementXP").textContent =
    result.remainingXP.toLocaleString();

  document.getElementById("requiredElementCycles").textContent =
    result.requiredCycles.toLocaleString();

  document.getElementById("miniMonsterKills").textContent =
    result.miniKills.toLocaleString();

  document.getElementById("bossKills").textContent =
    result.bossKills.toLocaleString();

  document.getElementById("totalElementKills").textContent =
    result.totalKills.toLocaleString();

  document.getElementById("finalElementLevel").textContent =
    result.finalLevel.toLocaleString();

  document.getElementById("estimatedElementTime").textContent =
    formatElementTime(result.estimatedSeconds);
}


/* ==============================
   BUTTON EVENT
============================== */

document.addEventListener("DOMContentLoaded", () => {
  const calculateButton =
    document.getElementById("calculateElement");

  const errorElement =
    document.getElementById("elementError");

  if (!calculateButton) return;

  calculateButton.addEventListener("click", () => {
    errorElement.textContent = "";

    try {
      const result = calculateElement({
        currentLevel:
          document.getElementById("currentElementLevel").value,

        currentXP:
          document.getElementById("currentElementXP").value,

        targetLevel:
          document.getElementById("targetElementLevel").value,

        miniXP:
          document.getElementById("miniMonsterXP").value,

        bossXP:
          document.getElementById("bossXP").value,

        fastSwing:
          document.getElementById("fastSwing").checked,

        doubleSaber:
          document.getElementById("doubleSaber").checked
      });

      displayElementResults(result);

    } catch (error) {
      errorElement.textContent =
        "Invalid input. Please check your values and the maximum level of 5,000.";
    }
  });
});
