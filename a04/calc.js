const firstNumberInput = document.getElementById("firstNumberInput")
const secondNumberInput = document.getElementById("secondNumberInput")
const calculateButton = document.getElementById("calculateButton")
const result = document.getElementById("result")

function describeParity(number) {
  if (!Number.isInteger(number)) {
    return `${number} no es entero, no se puede decir si es par o impar`
  }
  if (number % 2 === 0) {
    return `${number} es par`
  }
  return `${number} es impar`
}

calculateButton.addEventListener("click", function () {
  if (firstNumberInput.value === "" || secondNumberInput.value === "") {
    result.textContent = "Escribe dos números válidos."
    return
  }

  const firstNumber = Number(firstNumberInput.value)
  const secondNumber = Number(secondNumberInput.value)

  let text = `Suma: ${firstNumber + secondNumber}\n`
  text += `Resta: ${firstNumber - secondNumber}\n`
  text += `Producto: ${firstNumber * secondNumber}\n`

  if (secondNumber === 0) {
    text += "Cociente y resto: no se puede dividir entre cero\n"
  } else {
    text += `Cociente: ${firstNumber / secondNumber}\n`
    text += `Resto: ${firstNumber % secondNumber}\n`
  }

  if (firstNumber > secondNumber) {
    text += `El mayor es ${firstNumber}\n`
  } else if (secondNumber > firstNumber) {
    text += `El mayor es ${secondNumber}\n`
  } else {
    text += "Los dos números son iguales\n"
  }

  text += describeParity(firstNumber) + "\n" + describeParity(secondNumber)

  result.textContent = text
})
