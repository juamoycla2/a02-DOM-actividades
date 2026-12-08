const account = {
  owner: "Marta",
  balance: 0,

  deposit(amount) {
    if (typeof amount !== "number" || isNaN(amount) || amount <= 0) {
      return "Ingreso rechazado: cantidad no válida";
    }
    this.balance += amount;
    return `Ingreso de ${amount.toFixed(2)} €`;
  },

  withdraw(amount) {
    if (typeof amount !== "number" || isNaN(amount) || amount <= 0) {
      return "Retirada rechazada: cantidad no válida";
    }
    if (amount > this.balance) {
      return "Retirada rechazada: saldo insuficiente";
    }
    this.balance -= amount;
    return `Retirada de ${amount.toFixed(2)} €`;
  },

  showBalance() {
    return `Saldo de ${this.owner}: ${this.balance.toFixed(2)} €`;
  },
};

const balance = document.getElementById("balance");
const amountInput = document.getElementById("amountInput");
const depositButton = document.getElementById("depositButton");
const withdrawButton = document.getElementById("withdrawButton");
const movementsList = document.getElementById("movementsList");

function addMovement(movementText) {
  movementsList.textContent += `${movementText} → ${account.balance.toFixed(2)} €\n`;
  balance.textContent = account.showBalance();
}

function readAmount() {
  if (amountInput.value === "") {
    return NaN;
  }
  return Number(amountInput.value);
}

depositButton.addEventListener("click", function () {
  addMovement(account.deposit(readAmount()));
  amountInput.value = "";
});

withdrawButton.addEventListener("click", function () {
  addMovement(account.withdraw(readAmount()));
  amountInput.value = "";
});

addMovement(account.deposit(100));
addMovement(account.withdraw(30));
addMovement(account.withdraw(200));
addMovement(account.deposit(-50));
addMovement(account.deposit("20"));
addMovement(account.deposit(25.5));
