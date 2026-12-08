const inventory = {
  monitor: 8,
  keyboard: 15,
  mouse: 20,
};

const inventoryCopy = { ...inventory };

const monitorInput = document.getElementById("monitorInput");
const changeButton = document.getElementById("changeButton");
const originalResult = document.getElementById("originalResult");
const copyResult = document.getElementById("copyResult");
const message = document.getElementById("message");

function countTotal(products) {
  let total = 0;
  for (const productName in products) {
    total += products[productName];
  }
  return total;
}

function describeInventory(title, products) {
  return `${title}: monitores ${products.monitor}, teclados ${products.keyboard}, ratones ${products.mouse} (total ${countTotal(products)})`;
}

function showInventories() {
  originalResult.textContent = describeInventory("Original", inventory);
  copyResult.textContent = describeInventory("Copia", inventoryCopy);
}

changeButton.addEventListener("click", function () {
  const monitors = Number(monitorInput.value);

  if (monitorInput.value === "" || !Number.isInteger(monitors) || monitors < 0) {
    message.textContent = "Introduce un número entero mayor o igual que 0.";
    return;
  }

  inventoryCopy.monitor = monitors;
  message.textContent = "Copia cambiada. El original no cambia.";
  showInventories();
});

showInventories();

