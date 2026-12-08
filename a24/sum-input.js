const numbers = [];

const numberInput = document.getElementById("numberInput");
const addButton = document.getElementById("addButton");
const result = document.getElementById("result");

function sumInput() {
  if (numberInput.value === "") {
    result.textContent = "Escribe un número válido.";
    return;
  }

  numbers.push(Number(numberInput.value));
  numberInput.value = "";

  let sum = 0;
  for (const number of numbers) {
    sum += number;
  }

  let average = 0;
  if (numbers.length > 0) {
    average = sum / numbers.length;
  }

  result.textContent =
    `Números: ${numbers.join(", ")}\n` +
    `Cantidad: ${numbers.length}\n` +
    `Suma: ${sum}\n` +
    `Media: ${average}`;
}

addButton.addEventListener("click", sumInput);
