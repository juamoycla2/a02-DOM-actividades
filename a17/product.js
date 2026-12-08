const product = {
  name: "Teclado mecánico",
  price: 59.99,
  stock: 10,
};

const productInfo = document.getElementById("productInfo");
const addCategoryButton = document.getElementById("addCategoryButton");
const deleteCategoryButton = document.getElementById("deleteCategoryButton");
const stockInput = document.getElementById("stockInput");
const stockButton = document.getElementById("stockButton");
const message = document.getElementById("message");

function showProduct() {
  let text = "";
  for (const key in product) {
    text += `${key}: ${product[key]}\n`;
  }
  text += `¿Tiene category? ${"category" in product}`;
  productInfo.textContent = text;
}

addCategoryButton.addEventListener("click", function () {
  product.category = "Periféricos";
  message.textContent = "Categoría añadida.";
  showProduct();
});

deleteCategoryButton.addEventListener("click", function () {
  delete product.category;
  message.textContent = "Categoría eliminada.";
  showProduct();
});

stockButton.addEventListener("click", function () {
  const newStock = Number(stockInput.value);

  if (stockInput.value === "" || !Number.isInteger(newStock) || newStock < 0) {
    message.textContent = "Stock no válido: debe ser un número entero mayor o igual que 0.";
    return;
  }

  product.stock = newStock;
  message.textContent = "Stock actualizado.";
  showProduct();
});

showProduct();
