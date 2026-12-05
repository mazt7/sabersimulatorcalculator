
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>Class Calculator - Saber Simulator Calculator</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="css/style.css">
</head>

<body>

  <div class="container">

    <header>
      <h1>Saber Simulator Calculator</h1>
      <p>Class Calculator</p>

      <span class="last-updated" data-file="class.html">
        Last updated: Loading...
      </span>
    </header>

    <nav class="tabs">
      <button class="tab" data-page="index.html">Coin</button>
      <button class="tab active" data-page="class.html">Class</button>
      <button class="tab" data-page="database.html">Database</button>
      <button class="tab" data-page="pet.html">Pet XP</button>
    </nav>

    <main>
      <section class="panel">

        <h2>Class Calculator</h2>

        <div class="input-group">
          <label for="currentClass">Current Class</label>
          <select id="currentClass">
            <option value="">Select current class</option>
          </select>
        </div>

        <div class="input-group">
          <label for="targetClass">Target Class</label>
          <select id="targetClass">
            <option value="">Select target class</option>
          </select>
        </div>

        <div class="input-group">
          <label for="currentCoins">Current Coins</label>
          <input
            type="text"
            id="currentCoins"
            placeholder="e.g. 500B"
          >
        </div>

        <div class="input-group">
          <label for="powerPerSwing">Power Per Swing</label>
          <input
            type="text"
            id="powerPerSwing"
            placeholder="e.g. 100M"
          >
        </div>

        <div class="input-group">
          <label for="coinMultiplier">Total Coin Multiplier</label>
          <input
            type="text"
            id="coinMultiplier"
            placeholder="e.g. 27.15St"
          >
        </div>

        <div class="input-group">
          <label for="sellingBonus">Coins From Selling (%)</label>
          <input
            type="number"
            id="sellingBonus"
            value="12"
            min="0"
            placeholder="e.g. 12"
          >
        </div>

        <button id="calculateClass" class="calculate-btn">
          Calculate
        </button>

        <p id="classError" class="error" style="display:none;"></p>

        <div class="result-box">
          <div class="result-label">
            <span>💰</span>
            <span>Total Coins Required</span>
          </div>
          <strong id="totalCoinsRequired">-</strong>
        </div>

        <div class="result-box">
          <div class="result-label">
            <span>💵</span>
            <span>Remaining Coins</span>
          </div>
          <strong id="remainingCoins">-</strong>
        </div>

        <div class="result-box">
          <div class="result-label">
            <span>⚔️</span>
            <span>Required Swings</span>
          </div>
          <strong id="requiredSwings">-</strong>
        </div>

        <div class="result-box">
          <div class="result-label">
            <span>⚡</span>
            <span>Power Needed To Buy Immediately</span>
          </div>
          <strong id="powerNeeded">-</strong>
        </div>

        <div class="result-box">
          <div class="result-label">
            <span>⏱️</span>
            <span>Estimated Time</span>
          </div>
          <strong id="estimatedTime">-</strong>
          <p>Based on 0.3 seconds per swing</p>
        </div>

      </section>
    </main>

    <footer>
      <p>Saber Simulator Calculator</p>
    </footer>

  </div>

  <script src="js/numbers.js"></script>
  <script src="js/common.js"></script>
  <script src="js/classes.js"></script>
  <script src="js/class.js"></script>

</body>
</html>

