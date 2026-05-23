let currentInput = "0";
let previousInput = "";

const currentDisplay = document.getElementById("current-operand");
const previousDisplay = document.getElementById("previous-operand");

// Screen display update rules
function updateDisplay() {
    currentDisplay.innerText = currentInput;
    previousDisplay.innerText = previousInput;
}

// 1. Numbers click feedback
function appendNumber(number) {
    if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        // Dot check double entry block karne k liye
        if (number === "." && currentInput.includes(".")) return;
        currentInput += number;
    }
    updateDisplay();
}

// 2. Mathematical operator routing
function appendOperator(operator) {
    if (currentInput === "") return;
    
    // Agar pehle se operation chal rha ho to solve kr k agla lagaye
    if (previousInput !== "") {
        calculateResult();
    }
    
    previousInput = `${currentInput} ${operator}`;
    currentInput = "0";
    updateDisplay();
}

// 3. Clear Screen (AC)
function clearScreen() {
    currentInput = "0";
    previousInput = "";
    updateDisplay();
}

// 4. Delete last index character (DEL)
function deleteNumber() {
    if (currentInput.length === 1) {
        currentInput = "0";
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

// 5. Compute math operations string safely
function calculateResult() {
    if (previousInput === "") return;

    let result;
    // previous display string se numbers array parse krein
    const expression = `${previousInput} ${currentInput}`;
    
    try {
        // Safe evaluation pattern
        result = eval(expression);
        
        // Agar floating values lambi hon to fix decimals
        if (result.toString().includes('.')) {
            result = parseFloat(result.toFixed(4));
        }
    } catch (error) {
        result = "Error";
    }

    currentInput = result.toString();
    previousInput = "";
    updateDisplay();
}