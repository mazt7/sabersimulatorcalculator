
const CYCLE_TIME = 95;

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
    targetLevel < 0 ||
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

    let gainedXP;

    if (position === 3) {
      gainedXP = bossXP;
      bossKills++;
    } else {
      gainedXP = miniXP;
      miniKills++;
    }

    xp += gainedXP;
    totalKills++;
  }

  const requiredCycles = Math.ceil(totalKills / 4);
  const estimatedSeconds = requiredCycles * CYCLE_TIME;

  return {
    finalLevel: level,
    remainingXP: xp,
    miniKills,
    bossKills,
    totalKills,
    requiredCycles,
    estimatedSeconds
  };
}

const test = calculateElement({
  currentLevel: 0,
  currentXP: 0,
  targetLevel: 100,
  miniXP: 7,
  bossXP: 182
});

console.log(test);
