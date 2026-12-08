const numberInput = document.getElementById("numberInput");
const addButton = document.getElementById("addButton");
const message = document.getElementById("message");
const result = document.getElementById("result");

let total = 0;
let count = 0;

function readNumbers() {
  const text = numberInput.value.trim();

  if (text === "" || text.toUpperCase() === "STOP") {
    message.textContent = "Entrada terminada.";
    numberInput.disabled = true;
    addButton.disabled = true;
    return;
  }

  const number = Number(text);
  if (isNaN(number)) {
    message.textContent = `"${text}" no es un número. Prueba otra vez.`;
  } else {
    total += number;
    count++;
    message.textContent = `Añadido ${number}.`;
  }

  numberInput.value = "";
  result.textContent = `Números: ${count} | Suma: ${total}`;
}

addButton.addEventListener("click", readNumbers);
