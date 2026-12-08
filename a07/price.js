const priceInput = document.getElementById("priceInput")
const vatInput = document.getElementById("vatInput")
const calculateButton = document.getElementById("calculateButton")
const result = document.getElementById("result")

calculateButton.addEventListener("click", function () {
  const basePrice = Number(priceInput.value)
  const vatPercentage = Number(vatInput.value)

  if (priceInput.value === "" || basePrice < 0) {
    result.textContent = "Precio no válido: debe ser un número mayor o igual que 0."
    return
  }
  if (vatInput.value === "" || vatPercentage < 0 || vatPercentage > 100) {
    result.textContent = "IVA no válido: debe ser un número entre 0 y 100."
    return
  }

  const vatAmount = basePrice * vatPercentage / 100
  const finalPrice = basePrice + vatAmount

  result.textContent =
    `Precio base: ${basePrice.toFixed(2)} €\n` +
    `IVA (${vatPercentage} %): ${vatAmount.toFixed(2)} €\n` +
    `Precio final: ${finalPrice.toFixed(2)} €`
})
