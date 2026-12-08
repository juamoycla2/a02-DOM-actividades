const LAUNCH_MESSAGE = "¡Despegue!";

const startInput = document.getElementById("startInput");
const startButton = document.getElementById("startButton");
const whileResult = document.getElementById("whileResult");
const forResult = document.getElementById("forResult");

function countdownWithWhile(startNumber) {
  let text = "";
  let currentNumber = startNumber;
  while (currentNumber >= 0) {
    text += currentNumber + "\n";
    currentNumber--;
  }
  return text + LAUNCH_MESSAGE;
}

function countdownWithFor(startNumber) {
  let text = "";
  for (let currentNumber = startNumber; currentNumber >= 0; currentNumber--) {
    text += currentNumber + "\n";
  }
  return text + LAUNCH_MESSAGE;
}

startButton.addEventListener("click", function () {
  const startNumber = Number(startInput.value);

  if (startInput.value === "" || !Number.isInteger(startNumber) || startNumber <= 0) {
    whileResult.textContent = "Introduce un número entero mayor que 0.";
    forResult.textContent = "";
    return;
  }

  whileResult.textContent = countdownWithWhile(startNumber);
  forResult.textContent = countdownWithFor(startNumber);
});


