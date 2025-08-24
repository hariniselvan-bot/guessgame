// Generate random number between 1 and 100
const secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const outputDiv = document.getElementById("output");

function logMessage(message, className) {
  const p = document.createElement("p");
  p.textContent = message;
  p.className = "log " + className;
  outputDiv.appendChild(p);
}

function makeGuess() {
  const guessInput = document.getElementById("guessInput");
  const guess = Number(guessInput.value);

  if (!guess || guess < 1 || guess > 100) {
    logMessage("⚠️ Please enter a number between 1 and 100!", "high");
    return;
  }

  attempts++;

  if (guess > secretNumber) {
    logMessage(`Attempt ${attempts}: ${guess} → Too high!`, "high");
  } else if (guess < secretNumber) {
    logMessage(`Attempt ${attempts}: ${guess} → Too low!`, "low");
  } else {
    logMessage(`🎉 Correct! The number was ${secretNumber}. Attempts: ${attempts}`, "correct");
    document.getElementById("guessInput").disabled = true; // stop further guesses
  }

  guessInput.value = ""; // clear box after guess
}
