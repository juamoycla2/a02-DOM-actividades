const userName = "Juan"

const greetButton = document.getElementById("greetButton")
const messages = document.getElementById("messages")

greetButton.addEventListener("click", function () {
  messages.textContent = "¡Hola!\n" + `Me llamo ${userName}\n` + `typeof alert devuelve: ${typeof alert}`
})

console.log(`Bienvenido a la unidad 2 de JavaScript, ${userName}`)
