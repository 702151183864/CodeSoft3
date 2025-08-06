let expression = "";
let history = [];

function press(val) {
  if (expression === "0") expression = "";
  expression += val;
  updateDisplay(expression);
}

function updateDisplay(val) {
  document.getElementById("display").value = val;
}

function calculate() {
  try {
    let result = eval(expression);
    updateDisplay(result);
    addToHistory(expression + " = " + result);
    expression = result.toString();
  } catch {
    updateDisplay("Error");
    expression = "";
  }
}

function clearDisplay() {
  expression = "";
  updateDisplay("0");
}

function backspace() {
  expression = expression.slice(0, -1);
  updateDisplay(expression || "0");
}

function addToHistory(entry) {
  history.unshift(entry);
  let historyList = document.getElementById("historyList");
  historyList.innerHTML = history.map(item => "<li>" + item + "</li>").join("");
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

function copyToClipboard() {
  const display = document.getElementById("display");
  navigator.clipboard.writeText(display.value);
  alert("Copied: " + display.value);
}

document.addEventListener("keydown", function(e) {
  const key = e.key;
  if (!isNaN(key) || "+-*/.%".includes(key)) {
    press(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearDisplay();
  }
});
