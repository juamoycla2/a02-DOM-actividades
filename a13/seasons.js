const monthInput = document.getElementById("monthInput");
const seasonButton = document.getElementById("seasonButton");
const result = document.getElementById("result");

function getSeason(month) {
  switch (month) {
    case 12:
    case 1:
    case 2:
      return "Invierno";
    case 3:
    case 4:
    case 5:
      return "Primavera";
    case 6:
    case 7:
    case 8:
      return "Verano";
    case 9:
    case 10:
    case 11:
      return "Otoño";
    default:
      return "Mes no válido";
  }
}

seasonButton.addEventListener("click", function () {
  if (monthInput.value === "") {
    result.textContent = "Escribe un mes.";
    return;
  }
  result.textContent = getSeason(Number(monthInput.value));
});
