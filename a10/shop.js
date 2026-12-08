const nameInput = document.getElementById("nameInput");
const priceInput = document.getElementById("priceInput");
const quantityInput = document.getElementById("quantityInput");
const codeInput = document.getElementById("codeInput");
const buyButton = document.getElementById("buyButton");
const result = document.getElementById("result");

function formatEuros(amount) {
  return amount.toFixed(2).replace(".", ",") + " €";
}

function getDiscountPercentage(code) {
  const cleanCode = code.trim().toUpperCase();
  if (cleanCode === "JS10") {
    return 10;
  }
  if (cleanCode === "JS20") {
    return 20;
  }
  return 0;
}

buyButton.addEventListener("click", function () {
  const customerName = nameInput.value.trim() || "Invitado";
  const price = Number(priceInput.value);
  const quantity = Number(quantityInput.value);

  if (priceInput.value === "" || price <= 0) {
    result.textContent = "Precio no válido: debe ser mayor que 0.";
    return;
  }
  if (quantityInput.value === "" || !Number.isInteger(quantity) || quantity < 1) {
    result.textContent = "Cantidad no válida: debe ser un número entero mayor o igual que 1.";
    return;
  }

  const discountPercentage = getDiscountPercentage(codeInput.value);
  const subtotal = price * quantity;
  const savings = subtotal * discountPercentage / 100;
  const total = subtotal - savings;

  result.textContent =
    `Cliente: ${customerName}\n` +
    `Precio: ${formatEuros(price)}\n` +
    `Cantidad: ${quantity}\n` +
    `Subtotal: ${formatEuros(subtotal)}\n` +
    `Descuento: ${discountPercentage} %\n` +
    `Ahorro: ${formatEuros(savings)}\n` +
    `TOTAL: ${formatEuros(total)}`;
});
