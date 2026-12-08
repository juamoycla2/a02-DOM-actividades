const limitInput = document.getElementById("limitInput");
const primesButton = document.getElementById("primesButton");
const result = document.getElementById("result");

function isPrime(number) {
  if (number < 2) {
    return false;
  }
  for (let divisor = 2; divisor * divisor <= number; divisor++) {
    if (number % divisor === 0) {
      return false;
    }
  }
  return true;
}

function showPrimes(limit) {
  if (!Number.isInteger(limit) || limit < 2) {
    return "El límite debe ser un número entero mayor o igual que 2.";
  }

  let text = `Primos hasta ${limit}:`;
  for (let number = 2; number <= limit; number++) {
    if (isPrime(number)) {
      text += " " + number;
    }
  }
  return text;
}

primesButton.addEventListener("click", function () {
  if (limitInput.value === "") {
    result.textContent = "Escribe un límite.";
    return;
  }
  result.textContent = showPrimes(Number(limitInput.value));
});
