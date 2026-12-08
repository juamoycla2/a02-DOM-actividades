const products = [
  { id: 1, name: "Monitor", price: 180, stock: 4 },
  { id: 2, name: "Keyboard", price: 35, stock: 0 },
  { id: 3, name: "Mouse", price: 20, stock: 12 },
  { id: 4, name: "Webcam", price: 55, stock: 3 },
];

const productWithIdThree = products.find((product) => product.id === 3);
const productsInStock = products.filter((product) => product.stock > 0);
const productNames = products.map((product) => product.name);
const hasExpensiveProduct = products.some((product) => product.price > 150);
const allPricesPositive = products.every((product) => product.price > 0);

const inStockNames = productsInStock.map((product) => product.name);

const result = document.getElementById("result");
result.textContent =
  `Producto con id 3: ${productWithIdThree.name}\n` +
  `Con stock: ${inStockNames.join(", ")}\n` +
  `Nombres: ${productNames.join(", ")}\n` +
  `¿Alguno cuesta más de 150 €? ${hasExpensiveProduct}\n` +
  `¿Todos los precios son positivos? ${allPricesPositive}`;

const idInput = document.getElementById("idInput");
const searchButton = document.getElementById("searchButton");
const searchResult = document.getElementById("searchResult");

searchButton.addEventListener("click", function () {
  const searchedId = Number(idInput.value);
  const foundProduct = products.find((product) => product.id === searchedId);

  if (foundProduct === undefined) {
    searchResult.textContent = "No existe ningún producto con ese id.";
  } else {
    searchResult.textContent = `${foundProduct.name}: ${foundProduct.price} €, stock ${foundProduct.stock}`;
  }
});
