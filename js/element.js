
/* ==============================
   ELEMENT CALCULATOR
============================== */

const CYCLE_TIME = 95;


/* ==============================
   CALCULATION
============================== */

function calculateElement({
  currentLevel,
  currentXP,
  targetLevel,
  miniXP,
  bossXP
}) {
  currentLevel = Number(currentLevel);
  currentXP = Number(currentXP);
  targetLevel = Number(targetLevel);
  miniXP = Number(miniXP);
  bossXP = Number(bossXP);

  if (
    !Number.isInteger(currentLevel) ||
    !Number.isInteger(targetLevel) ||
    currentLevel < 0 ||
    targetLevel < currentLevel ||
    ![currentXP, miniXP, bossXP].every(Number.isFinite) ||
    currentXP < 0 ||
    miniXP <= 0 ||
    bossXP <= 0
  ) {
    throw new Error("Invalid input values.");
  }

  let level = currentLevel;
  let xp = currentXP;

  let miniKills = 0;
  let bossKills = 0;
  let totalKills = 0;

  let totalXPRequired = 0;

  // Calculate total XP required
  for (let i = currentLevel; i < targetLevel; i++) {
    totalXPRequired += i * 3 + 1;
  }

  totalXPRequired = Math.max(0, totalXPRequired - currentXP);

  // Calculate monster kills
  while (level < targetLevel) {
    const requiredXP = level * 3 + 1;

    if (xp >= requiredXP) {
      xp -= requiredXP;
      level++;
      continue;
    }

    // Hunting cycle:
    // Mini → Mini → Mini → Boss
    const position = totalKills % 4;

    if (position === 3) {
      xp += bossXP;
      bossKills++;
    } else {
      xp += miniXP;
      miniKills++;
    }

    totalKills++;
  }

  const requiredCycles = Math.ceil(totalKills / 4);
  const estimatedSeconds = requiredCycles * CYCLE_TIME;

  return {
    totalXPRequired,
    finalLevel: level,
    remainingXP: xp,
    miniKills,
    bossKills,
    totalKills,
    requiredCycles,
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
  const calculateButton = document.getElementById("calculateElement");
  const errorElement = document.getElementById("elementError");

  if (!calculateButton) return;

  calculateButton.addEventListener("click", () => {
    errorElement.textContent = "";

    try {
      const result = calculateElement({
        currentLevel: document.getElementById("currentElementLevel").value,
        currentXP: document.getElementById("currentElementXP").value,
        targetLevel: document.getElementById("targetElementLevel").value,
        miniXP: document.getElementById("miniMonsterXP").value,
        bossXP: document.getElementById("bossXP").value
      });

      displayElementResults(result);

    } catch (error) {
      errorElement.textContent =
        "Please check your input values.";
    }
  });
});
