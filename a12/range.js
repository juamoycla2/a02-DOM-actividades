const limitInput = document.getElementById("limitInput");
const analyzeButton = document.getElementById("analyzeButton");
const result = document.getElementById("result");

analyzeButton.addEventListener("click", function () {
  const limit = Number(limitInput.value);

  if (limitInput.value === "" || !Number.isInteger(limit) || limit <= 0) {
    result.textContent = "Introduce un número entero mayor que 0.";
    return;
  }

  let text = "";
  let evenCount = 0;
  let oddCount = 0;
  let multiplesOfThreeSum = 0;

  for (let number = 1; number <= limit; number++) {
    if (number % 2 === 0) {
      text += `${number} es par\n`;
      evenCount++;
    } else {
      text += `${number} es impar\n`;
      oddCount++;
    }

    if (number % 3 === 0) {
      multiplesOfThreeSum += number;
    }
  }

  text += `\nPares: ${evenCount}\nImpares: ${oddCount}\nSuma de múltiplos de 3: ${multiplesOfThreeSum}`;
  result.textContent = text;
});
