const catalog = {
  store: "TechShop",
  settings: {
    currency: "EUR",
    showStock: true,
  },
  featured: {
    name: "Monitor",
    price: 199.99,
  },
};

const shallowCopy = { ...catalog };
const deepCopy = structuredClone(catalog);

shallowCopy.store = "TechShop Outlet";
shallowCopy.settings.showStock = false;

deepCopy.store = "TechShop Online";
deepCopy.settings.currency = "USD";

function updateFeatured(catalogToUpdate, newName, newPrice) {
  catalogToUpdate.featured.name = newName;
  catalogToUpdate.featured.price = newPrice;
}

const featuredNameInput = document.getElementById("featuredNameInput");
const featuredPriceInput = document.getElementById("featuredPriceInput");
const updateButton = document.getElementById("updateButton");
const message = document.getElementById("message");
const originalResult = document.getElementById("originalResult");
const shallowResult = document.getElementById("shallowResult");
const deepResult = document.getElementById("deepResult");

function showCatalogs() {
  originalResult.textContent = JSON.stringify(catalog, null, 2);
  shallowResult.textContent = JSON.stringify(shallowCopy, null, 2);
  deepResult.textContent = JSON.stringify(deepCopy, null, 2);
}

updateButton.addEventListener("click", function () {
  const newName = featuredNameInput.value.trim();
  const newPrice = Number(featuredPriceInput.value);

  if (newName === "" || featuredPriceInput.value === "" || newPrice <= 0) {
    message.textContent = "Escribe un nombre y un precio mayor que 0.";
    return;
  }

  updateFeatured(deepCopy, newName, newPrice);
  message.textContent = "Copia profunda actualizada. El original no cambia.";
  showCatalogs();
});

showCatalogs();
