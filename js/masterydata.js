
/* ==============================
   MASTERY DATABASE
============================== */

const masteryData = {
  saberSwing: {
    name: "Saber Swing",
    coefficient: 144,
    levels: []
  },

  playtime: {
    name: "Playtime",
    coefficient: 64,
    levels: []
  }
};

/* ==============================
   GENERATE LEVEL DATA
============================== */

Object.values(masteryData).forEach(mastery => {

  for (let level = 0; level < 100; level++) {

    const requiredXP =
      mastery.coefficient * Math.pow(level + 1, 2);

    mastery.levels.push({
      level: level,
      requiredXP: requiredXP
    });

  }

});
