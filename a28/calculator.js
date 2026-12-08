function Calculator() {
  this.methods = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
  };

  this.calculate = function (expression) {
    const parts = expression.trim().split(" ");

    if (parts.length !== 3) {
      return "Expresión no válida: usa NÚMERO operador NÚMERO";
    }

    const a = Number(parts[0]);
    const operator = parts[1];
    const b = Number(parts[2]);

    if (parts[0] === "" || parts[2] === "" || isNaN(a) || isNaN(b)) {
      return "Expresión no válida: los operandos deben ser números";
    }
    if (this.methods[operator] === undefined) {
      return `Operador no soportado: ${operator}`;
    }
    if (operator === "/" && b === 0) {
      return "No se puede dividir entre cero";
    }

    return this.methods[operator](a, b);
  };

  this.addMethod = function (name, operation) {
    this.methods[name] = operation;
  };
}

const calculator = new Calculator();
calculator.addMethod("*", (a, b) => a * b);
calculator.addMethod("/", (a, b) => a / b);
calculator.addMethod("**", (a, b) => a ** b);

const expressionInput = document.getElementById("expressionInput");
const calculateButton = document.getElementById("calculateButton");
const result = document.getElementById("result");

calculateButton.addEventListener("click", function () {
  result.textContent = calculator.calculate(expressionInput.value);
});

// Casos de prueba (se ven en la consola):
console.log(calculator.calculate("3 + 7")); // 10
console.log(calculator.calculate("10 - 4")); // 6
console.log(calculator.calculate("6 * 7")); // 42
console.log(calculator.calculate("20 / 4")); // 5
console.log(calculator.calculate("2 ** 10")); // 1024
console.log(calculator.calculate("5 / 0")); // "No se puede dividir entre cero"

// Entradas erróneas:
console.log(calculator.calculate("3 +"));
console.log(calculator.calculate("dos + 2"));
