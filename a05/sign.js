const numberInput = document.getElementById("numberInput")
const classifyButton = document.getElementById("classifyButton")
const result = document.getElementById("result")

function getSignWithIfElse(number) {
  if (number > 0) {
    return 1
  } else if (number < 0) {
    return -1
  } else {
    return 0
  }
}

function getSignWithTernary(number) {
  return number > 0 ? 1 : number < 0 ? -1 : 0
}

classifyButton.addEventListener("click", function () {
  if (numberInput.value === "") {
    result.textContent = "Escribe un número válido."
    return
  }

  const number = Number(numberInput.value)
  result.textContent = `Con if/else: ${getSignWithIfElse(number)}\nCon ternario: ${getSignWithTernary(number)}`
});
