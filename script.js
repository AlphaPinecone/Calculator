const screen = document.querySelector(".screen");
const numberBtn = document.querySelectorAll(".numbers");
const signBtn = document.querySelectorAll(".signs");
const clearBtn = document.querySelector(".clear");
const backspaceBtn = document.querySelector(".backspace");
let storedNum = null;
let storedOp = null;
let newNum = null;
let total = null;

//numbers adding their value to the screen
numberBtn.forEach((button) => {
  button.addEventListener("click", () => {
    screen.textContent += button.textContent;
  });
});

//ce wipes screen
clearBtn.addEventListener("click", () => {
  screen.textContent = "";
});

//backspace button removes last
backspaceBtn.addEventListener("click", () => {
  screen.textContent = screen.textContent.slice(0, -1);
});

//store input and wipes screen when sign button pressed includes = function to perform operations
signBtn.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;
    if (value === "=") {
      if (storedOp === null) return;
      newNum = parseFloat(screen.textContent);
      if (storedOp === "+") {
        total = storedNum + newNum;
      } else if (storedOp === "-") {
        total = storedNum - newNum;
      } else if (storedOp === "*") {
        total = storedNum * newNum;
      } else if (storedOp === "/") {
        total = storedNum / newNum;
      }
      screen.textContent = total;
    } else {
      storedNum = parseFloat(screen.textContent);
      storedOp = value;
      screen.textContent = "";
    }
  });
});
