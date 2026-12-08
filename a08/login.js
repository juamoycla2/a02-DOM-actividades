const VALID_USER = "admin"
const VALID_PASSWORD = "1234"
const isBlocked = false

const userInput = document.getElementById("userInput")
const passwordInput = document.getElementById("passwordInput")
const loginButton = document.getElementById("loginButton")
const result = document.getElementById("result")

loginButton.addEventListener("click", function () {
  const enteredUser = userInput.value.trim()
  const enteredPassword = passwordInput.value

  if (enteredUser === "" || enteredPassword === "") {
    result.textContent = "Debes introducir usuario y contraseña"
  } else if (enteredUser !== VALID_USER) {
    result.textContent = "Usuario incorrecto"
  } else if (enteredPassword !== VALID_PASSWORD) {
    result.textContent = "Contraseña incorrecta"
  } else if (isBlocked) {
    result.textContent = "Acceso denegado: cuenta bloqueada"
  } else {
    result.textContent = "Acceso concedido"
  }
})
