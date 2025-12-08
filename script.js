//declarations
const screen = document.querySelector(".screen");
const numberBtn = document.querySelectorAll(".numbers");
const signBtn = document.querySelectorAll(".signs");
const clearBtn = document.querySelector(".clear");
const backspaceBtn = document.querySelector(".backspace");
let storedNum = null;
let storedOp = null;
let newNum = null;
let total = null;
//reset flag
let shouldResetScreen = false;

//numbers adding their value to the screen
numberBtn.forEach((button) => {
  button.addEventListener("click", () => {
    //guard against error strings being parsed. clear flag trigger
    if (
      screen.textContent === "Really bro..." ||
      screen.textContent === "Stop that." ||
      screen.textContent === "Operator Error" ||
      shouldResetScreen
    ) {
      screen.textContent = "";
      shouldResetScreen = false;
    }
    //guard agaist multiple decimap points
    if (button.textContent === "." && screen.textContent.includes(".")) {
      return;
    }

    screen.textContent += button.textContent;
  });
});

//ce wipes screen and removes stored values. clear flag triggered
clearBtn.addEventListener("click", () => {
  screen.textContent = "";
  storedNum = null;
  storedOp = null;
  newNum = null;
  total = null;
  shouldResetScreen = false;
});

//backspace button removes last or removes error message completely. clear flag triggered
backspaceBtn.addEventListener("click", () => {
  if (
    screen.textContent === "Really bro..." ||
    screen.textContent === "Stop that." ||
    screen.textContent === "Operator Error" ||
    shouldResetScreen
  ) {
    screen.textContent = "";
    shouldResetScreen = false;
  } else {
    screen.textContent = screen.textContent.slice(0, -1);
  }
});

//store input and wipes screen when sign button pressed includes = function to perform operations
signBtn.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;
    //guard against error messages taken as input
    if (
      screen.textContent === "Really bro..." ||
      screen.textContent === "Stop that." ||
      screen.textContent === "Operator Error"
    ) {
      storedNum = null;
      storedOp = null;
      newNum = null;
      shouldResetScreen = true;
      return;
    }
    //guard against operator being stored when pressed first
    if (screen.textContent === "" && storedNum === null) {
      return;
    }
    //computation on = press
    if (value === "=") {
      //guard against no operation input and decimal points being used with operations
      if (storedOp === null) return;
      newNum = parseFloat(screen.textContent);
      if (Number.isNaN(newNum)) {
        return;
      }
      if (storedOp === "+") {
        //guard against 1+1 for fun
        if (storedNum === 1 && newNum === 1 && storedOp === "+") {
          screen.textContent = "Really bro...";
          return;
        }
        total = storedNum + newNum;
      } else if (storedOp === "-") {
        total = storedNum - newNum;
      } else if (storedOp === "*") {
        total = storedNum * newNum;
      } else if (storedOp === "/") {
        //guard against divind by 0
        if (storedOp === "/" && newNum === 0) {
          screen.textContent = "Stop that.";
          return;
        }
        total = storedNum / newNum;
      }
      //rounding to 6 decimal places
      if (typeof total === "number") {
        total = Math.round(total * 1e6) / 1e6;
      }
      //wiping screen when new number or operator after calculation. reset flag triggered
      screen.textContent = total;
      storedNum = total;
      storedOp = null;
      newNum = null;
      shouldResetScreen = true;
    } else {
      // ignore operator if pressed first with no number
      if (screen.textContent === "" && storedNum === null) {
        return;
      }

      // guard against two operators being pressed in succession. reset flag triggered
      if (screen.textContent === "" && storedNum !== null) {
        screen.textContent = "Operator Error";
        storedNum = null;
        storedOp = null;
        newNum = null;
        shouldResetScreen = true;
        return;
      }

      // parse the current number on screen
      const current = parseFloat(screen.textContent);
      if (Number.isNaN(current)) {
        return;
      }

      // if there is already a stored number and operator, perform an intermediate calculation
      if (storedNum !== null) {
        if (storedOp === "+") {
          // guard against 1+1 for fun
          if (storedNum === 1 && current === 1 && storedOp === "+") {
            screen.textContent = "Really bro...";
            storedNum = null;
            storedOp = null;
            newNum = null;
            shouldResetScreen = true;
            return;
          }
          storedNum = storedNum + current;
        } else if (storedOp === "-") {
          storedNum = storedNum - current;
        } else if (storedOp === "*") {
          storedNum = storedNum * current;
        } else if (storedOp === "/") {
          // guard against dividing by 0
          if (current === 0) {
            screen.textContent = "Stop that.";
            storedNum = null;
            storedOp = null;
            newNum = null;
            shouldResetScreen = true;
            return;
          }
          storedNum = storedNum / current;
        }

        // rounding to 6 decimal places
        if (typeof storedNum === "number") {
          storedNum = Math.round(storedNum * 1e6) / 1e6;
        }
      } else {
        // first operator: just store the current number
        storedNum = current;
      }

      // store the new operator and prepare for the next operand
      storedOp = value;
      screen.textContent = "";
      shouldResetScreen = false;
    }
  });
});

//keyboard input
document.addEventListener("keydown", (e) => {
  const key = e.key;
  //handles numbers
  if ((key >= "0" && key <= "9") || key === ".") {
    e.preventDefault();
    document.querySelector(`.numbers[data-key="${key}"]`)?.click();
    return;
  }
  //handles operations
  const opMap = {
    "+": "+",
    "-": "-",
    "*": "*",
    "/": "/",
  };
  if (opMap[key]) {
    e.preventDefault();
    document.querySelector(`.signs[data-key="${key}"]`)?.click();
    return;
  }
  //handles = (enter)
  if (key === "Enter") {
    e.preventDefault();
    document.querySelector(`.signs[data-key="="]`)?.click();
    return;
  }
  //handles backspace
  if (key === "Backspace") {
    e.preventDefault();
    backspaceBtn.click();
    return;
  }
  //handles escape and space clearing
  if (key === "Escape" || key === " ") {
    e.preventDefault();
    clearBtn.click();
    return;
  }
});
