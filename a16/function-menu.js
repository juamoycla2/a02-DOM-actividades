function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

const multiply = (a, b) => a * b;

function divide(a, b) {
  if (b === 0) {
    return "No se puede dividir entre cero";
  }
  return a / b;
}

function calculate(a, b, operation) {
  return operation(a, b);
}

const firstNumberInput = document.getElementById("firstNumberInput");
const secondNumberInput = document.getElementById("secondNumberInput");
const operationSelect = document.getElementById("operationSelect");
const calculateButton = document.getElementById("calculateButton");
const result = document.getElementById("result");

calculateButton.addEventListener("click", function () {
  if (firstNumberInput.value === "" || secondNumberInput.value === "") {
    result.textContent = "Escribe dos números válidos.";
    return;
  }

  const firstNumber = Number(firstNumberInput.value);
  const secondNumber = Number(secondNumberInput.value);
  const selectedOperation = operationSelect.value;

  let operation = add;
  if (selectedOperation === "subtract") {
    operation = subtract;
  } else if (selectedOperation === "multiply") {
    operation = multiply;
  } else if (selectedOperation === "divide") {
    operation = divide;
  }

  result.textContent = `Resultado: ${calculate(firstNumber, secondNumber, operation)}`;
});

console.log(calculate(6, 3, add)); // 9
console.log(calculate(6, 3, subtract)); // 3
console.log(calculate(6, 3, multiply)); // 18
console.log(calculate(6, 3, divide)); // 2
console.log(calculate(6, 0, divide)); // "No se puede dividir entre cero"
