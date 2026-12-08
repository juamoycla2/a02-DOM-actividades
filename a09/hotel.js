const STANDARD_PRICE = 60
const SUPERIOR_PRICE = 90
const MINIMUM_AGE = 18
const LONG_STAY_NIGHTS = 7
const LONG_STAY_DISCOUNT = 0.1

const nameInput = document.getElementById("nameInput")
const roomSelect = document.getElementById("roomSelect")
const ageInput = document.getElementById("ageInput")
const nightsInput = document.getElementById("nightsInput")
const bookButton = document.getElementById("bookButton")
const result = document.getElementById("result")

bookButton.addEventListener("click", function () {
  const guestName = nameInput.value.trim() || "Cliente"
  const roomType = roomSelect.value
  const age = Number(ageInput.value)
  const nights = Number(nightsInput.value)

  if (ageInput.value === "" || !Number.isInteger(age) || age < 0) {
    result.textContent = "Edad no válida: introduce un número entero mayor o igual que 0."
    return
  }
  if (age < MINIMUM_AGE) {
    result.textContent = `Lo siento, ${guestName}: debes tener al menos ${MINIMUM_AGE} años.`
    return
  }
  if (nightsInput.value === "" || !Number.isInteger(nights) || nights < 1) {
    result.textContent = "Número de noches no válido: debe ser un entero mayor o igual que 1."
    return
  }

  let pricePerNight = STANDARD_PRICE
  if (roomType === "superior") {
    pricePerNight = SUPERIOR_PRICE
  }

  const initialPrice = pricePerNight * nights
  let discount = 0;
  if (nights >= LONG_STAY_NIGHTS) {
    discount = initialPrice * LONG_STAY_DISCOUNT
  }
  const finalPrice = initialPrice - discount

  result.textContent =
    `Reserva para ${guestName}: habitación ${roomType}, ${nights} noche(s)\n` +
    `Precio inicial: ${initialPrice.toFixed(2)} €\n` +
    `Descuento: ${discount.toFixed(2)} €\n` +
    `Precio final: ${finalPrice.toFixed(2)} €`
})
