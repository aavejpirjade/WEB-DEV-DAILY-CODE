const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let isSecondNumber = false;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    // Clear
    if (value === "C") {
      display.value = "";
      firstNumber = "";
      secondNumber = "";
      operator = "";
      isSecondNumber = false;
    }

    // Backspace
    else if (value === "⌫") {
      display.value = display.value.slice(0, -1);

      if (!isSecondNumber) {
        firstNumber = firstNumber.slice(0, -1);
      } else {
        secondNumber = secondNumber.slice(0, -1);
      }
    }

    // Operators
    else if (["+", "-", "*", "/"].includes(value)) {
      if (firstNumber === "") return;

      operator = value;
      isSecondNumber = true;
      display.value += value;
    }

    // Equal
    else if (value === "=") {
      let result;

      const num1 = Number(firstNumber);
      const num2 = Number(secondNumber);

      switch (operator) {
        case "+":
          result = num1 + num2;
          break;

        case "-":
          result = num1 - num2;
          break;

        case "*":
          result = num1 * num2;
          break;

        case "/":
          result = num2 !== 0 ? num1 / num2 : "Error";
          break;

        default:
          result = "";
      }

      display.value = result;

      firstNumber = result.toString();
      secondNumber = "";
      operator = "";
      isSecondNumber = false;
    }

    // Percentage
    else if (value === "%") {
      if (!isSecondNumber) {
        firstNumber = (Number(firstNumber) / 100).toString();
        display.value = firstNumber;
      } else {
        secondNumber = (Number(secondNumber) / 100).toString();

        display.value = firstNumber + operator + secondNumber;
      }
    }

    // Plus / Minus
    else if (value === "±") {
      if (!isSecondNumber) {
        firstNumber = (-Number(firstNumber)).toString();

        display.value = firstNumber;
      } else {
        secondNumber = (-Number(secondNumber)).toString();

        display.value = firstNumber + operator + secondNumber;
      }
    }

    // Numbers and Decimal
    else {
      if (!isSecondNumber) {
        firstNumber += value;
      } else {
        secondNumber += value;
      }

      display.value += value;
    }
  });
});
