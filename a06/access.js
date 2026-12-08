const ADULT_AGE = 18
const DEFAULT_NAME = "Anónimo"

const nameInput = document.getElementById("nameInput")
const ageInput = document.getElementById("ageInput")
const accessButton = document.getElementById("accessButton")
const result = document.getElementById("result")
const operatorsResult = document.getElementById("operatorsResult")

operatorsResult.textContent =
  `"" || "Anónimo" → "${"" || DEFAULT_NAME}"\n` +
  `"" ?? "Anónimo" → "${"" ?? DEFAULT_NAME}"\n` +
  `null ?? "Anónimo" → "${null ?? DEFAULT_NAME}"`

accessButton.addEventListener("click", function () {
  const rawName = nameInput.value
  const rawAge = ageInput.value

  let text = `Antes de convertir: nombre ${typeof rawName}, edad ${typeof rawAge}\n`

  const userName = rawName.trim() || DEFAULT_NAME
  const age = Number(rawAge)

  text += `Después de convertir: nombre ${typeof userName}, edad ${typeof age}\n`

  if (rawAge === "" || age < 0) {
    text += "Edad no válida: introduce un número mayor o igual que 0."
  } else if (age >= ADULT_AGE) {
    text += `Bienvenido/a, ${userName}. Puedes acceder.`
  } else {
    text += `Lo siento, ${userName}. Debes tener al menos ${ADULT_AGE} años.`
  }

  result.textContent = text
})

