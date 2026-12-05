
/* ==============================
   COIN CALCULATOR
============================== */

function calculateCoin() {
  const power = parseValue(
    document.getElementById("power").value
  );

  const multiplier = parseValue(
    document.getElementById("multiplier").value
  );

  const bonus = Number(
    document.getElementById("bonus").value
  );

  const error = document.getElementById("coinError");
  const result = document.getElementById("coinResult");

  hideError(error);

  if (!power || !multiplier) {
    showError(
      error,
      "Please enter valid Power and Multiplier values."
    );
    return;
  }

  if (!Number.isFinite(bonus) || bonus < 0) {
    showError(
      error,
      "Please enter a valid selling bonus."
    );
    return;
  }

  let amount = multiply(power, multiplier);

  amount = multiplyByNumber(
    amount,
    1 + bonus / 100
  );

  result.textContent = formatResult(amount);
}

/* ==============================
   INITIALIZATION
============================== */

document.addEventListener("DOMContentLoaded", () => {
  const calculateButton = document.getElementById("calculate");

  if (calculateButton) {
    calculateButton.addEventListener(
      "click",
      calculateCoin
    );
  }

  setupEnterKey(calculateCoin);
});

