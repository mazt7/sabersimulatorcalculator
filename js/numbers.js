
const units = [
  "K", "M", "B", "t", "q", "Q", "s", "S", "o", "n",
  "d", "U", "D", "T", "Qt", "Qd", "Sd", "St", "O", "N",
  "v", "c"
];

function suffixNumber(suffix) {
  let value = 0;

  for (const char of suffix) {
    const digit = char.charCodeAt(0) - 64;
    if (digit < 1 || digit > 26) return null;
    value = value * 26 + digit;
  }

  return value;
}

function getTier(unit) {
  const simpleIndex = units.indexOf(unit);
  if (simpleIndex !== -1) return simpleIndex + 1;

  if (!unit.startsWith("k")) return null;

  const suffix = unit.slice(1);
  if (!/^[A-Z]+$/.test(suffix)) return null;

  const number = suffixNumber(suffix);
  if (number === null) return null;

  return 22 + number;
}

function normalize(value) {
  let amount = value.amount;
  let tier = value.tier;

  if (amount === 0) return { amount: 0, tier: 0 };

  while (amount >= 1000) {
    amount /= 1000;
    tier++;
  }

  while (amount < 1 && tier > 0) {
    amount *= 1000;
    tier--;
  }

  return { amount, tier };
}

function parseValue(input, allowZero = false) {
  const match = String(input).trim().match(
    /^(\d+(?:\.\d+)?)\s*([A-Za-z]+)?$/
  );

  if (!match) return null;

  const amount = Number(match[1]);
  const unit = match[2] || "";

  if (!Number.isFinite(amount)) return null;
  if (allowZero ? amount < 0 : amount <= 0) return null;

  const tier = unit === "" ? 0 : getTier(unit);
  if (tier === null) return null;

  return normalize({ amount, tier });
}

function getUnit(tier) {
  if (tier === 0) return "";
  if (tier <= 22) return units[tier - 1];

  let n = tier - 22;
  let suffix = "";

  while (n > 0) {
    n--;
    suffix = String.fromCharCode(65 + n % 26) + suffix;
    n = Math.floor(n / 26);
  }

  return "k" + suffix;
}

function formatResult(value) {
  const normalized = normalize(value);

  // 소수점 둘째 자리에서 반올림한 뒤 다시 정규화
  const rounded = normalize({
    amount: Math.round(normalized.amount * 100) / 100,
    tier: normalized.tier
  });

  const amount = rounded.amount
    .toFixed(2)
    .replace(/\.?0+$/, "");

  return amount +
    (getUnit(rounded.tier)
      ? " " + getUnit(rounded.tier)
      : "");
}

function multiply(a, b) {
  return normalize({
    amount: a.amount * b.amount,
    tier: a.tier + b.tier
  });
}

function multiplyByNumber(a, number) {
  return normalize({
    amount: a.amount * number,
    tier: a.tier
  });
}

function add(a, b) {
  if (a.amount === 0) return { ...b };
  if (b.amount === 0) return { ...a };

  if (a.tier < b.tier) return add(b, a);

  const difference = a.tier - b.tier;

  if (difference > 100) return { ...a };

  return normalize({
    amount: a.amount + b.amount / Math.pow(1000, difference),
    tier: a.tier
  });
}

function subtract(a, b) {
  if (a.amount === 0) return { amount: 0, tier: 0 };

  if (compare(a, b) <= 0) {
    return { amount: 0, tier: 0 };
  }

  const difference = a.tier - b.tier;

  if (difference > 100) return { ...a };

  return normalize({
    amount: a.amount - b.amount / Math.pow(1000, difference),
    tier: a.tier
  });
}

function compare(a, b) {
  if (a.amount === 0 && b.amount === 0) return 0;
  if (a.amount === 0) return -1;
  if (b.amount === 0) return 1;

  const x = normalize(a);
  const y = normalize(b);

  if (x.tier !== y.tier) return x.tier > y.tier ? 1 : -1;
  if (x.amount === y.amount) return 0;

  return x.amount > y.amount ? 1 : -1;
}

function divide(a, b) {
  if (b.amount === 0) return Infinity;

  return {
    amount: a.amount / b.amount,
    tier: a.tier - b.tier
  };
}

