const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".nums");

let expression = "";

// ---------- Utility Functions ----------
function updateDisplay(value) {
  display.innerText = value || "0";
}

function isOperator(char) {
  return ["+", "-", "*", "/"].includes(char);
}

// ---------- Calculation Logic (No eval) ----------
function calculate(expr) {
  const tokens = expr.match(/(\d+\.?\d*|\+|\-|\*|\/)/g);
  if (!tokens) return "";

  const stack = [];
  let currentOp = "+";

  for (let token of tokens) {
    if (isOperator(token)) {
      currentOp = token;
    } else {
      let num = parseFloat(token);
      if (currentOp === "+") stack.push(num);
      if (currentOp === "-") stack.push(-num);
      if (currentOp === "*") stack.push(stack.pop() * num);
      if (currentOp === "/") {
        if (num === 0) throw Error("Divide by zero");
        stack.push(stack.pop() / num);
      }
    }
  }

  return stack.reduce((a, b) => a + b, 0);
}

// ---------- Button Click ----------
buttons.forEach((btn) => {
  btn.addEventListener("click", () => handleInput(btn.innerText));
});

// ---------- Keyboard Input ----------
document.addEventListener("keydown", (e) => {
  if ("0123456789+-*/.".includes(e.key)) {
    handleInput(e.key);
  }
  if (e.key === "Enter") handleInput("=");
  if (e.key === "Backspace") handleBackspace();
  if (e.key === "Escape") handleClear();
});

// ---------- Input Handler ----------
function handleInput(value) {
  const lastChar = expression.slice(-1);

  // Clear
  if (value === "C") {
    handleClear();
    return;
  }

  // Equal
  if (value === "=") {
    try {
      expression = calculate(expression).toString();
      updateDisplay(expression);
    } catch {
      expression = "";
      updateDisplay("Error");
    }
    return;
  }

  // Operator validation
  if (isOperator(value)) {
    if (expression === "" || isOperator(lastChar)) return;
  }

  // Decimal validation
  if (value === ".") {
    const parts = expression.split(/[\+\-\*\/]/);
    if (parts[parts.length - 1].includes(".")) return;
  }

  expression += value;
  updateDisplay(expression);
}

// ---------- Helpers ----------
function handleClear() {
  expression = "";
  updateDisplay("");
}

function handleBackspace() {
  expression = expression.slice(0, -1);
  updateDisplay(expression);
}

// ---------- Initial ----------
updateDisplay("");
