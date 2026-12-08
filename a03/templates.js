const name = "Ilya";

const firstMessage = `Hola ${1}`

const secondMessage = `Hola ${"name"}`

const thirdMessage = `Hola ${name}`

const productName = "Teclado"
const unitPrice = 25
const units = 3
const myMessage = `Has comprado ${units} x ${productName} por un total de ${unitPrice * units} €`

const result = document.getElementById("result")
result.textContent = firstMessage + "\n" + secondMessage + "\n" + thirdMessage + "\n" + myMessage
