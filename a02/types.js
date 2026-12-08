const numberValue = 42
const bigintValue = 12345678901234567890n
const stringValue = "Hola"
const booleanValue = true
const nullValue = null
const undefinedValue = undefined
const symbolValue = Symbol("id")
const objectValue = { course: "DAW" }

const values = [numberValue, bigintValue, stringValue, booleanValue, nullValue, undefinedValue, symbolValue, objectValue]

const result = document.getElementById("result")

let text = ""
for (const value of values) {
  text += `${String(value)} → ${typeof value}\n`
}
text += `alert → ${typeof alert}`

result.textContent = text
