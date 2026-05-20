// memory
let currentNumber = '';
let previousNumber = '';
let operator = '';
let shouldResetScreen = false;

// grab elements
const screen = document.querySelector('.screen');
const calculator = document.querySelector('.calculator');

// update screen after every click
function updateScreen() {
    screen.textContent = currentNumber || '0';
}

// number pressed
function inputNumber(num) {
    if (shouldResetScreen) {
        currentNumber = '';
        shouldResetScreen = false;
    }
    currentNumber += num;
}

// decimal pressed
function inputDecimal() {
    if (shouldResetScreen) {
        currentNumber = '0';
        shouldResetScreen = false;
    }
    if (currentNumber.includes('.')) return;
    currentNumber += '.';
}

// operator pressed
function inputOperator(op) {
    if (currentNumber === '') return;
    previousNumber = currentNumber;
    operator = op;
    shouldResetScreen = true;
}

// equals pressed
function calculate() {
    const a = parseFloat(previousNumber);
    const b = parseFloat(currentNumber);

    if (isNaN(a) || isNaN(b)) return;

    let result;
    if (operator === '+') result = a + b;
    if (operator === '-') result = a - b;
    if (operator === 'x') result = a * b;
    if (operator === '/') {
        if (b === 0) { currentNumber = 'Error'; updateScreen(); return; }
        result = a / b;
    }
    if (operator === '%') result = a % b;

    currentNumber = String(parseFloat(result.toPrecision(10)));
    operator = '';
    previousNumber = '';
    shouldResetScreen = true;
}

// AC pressed
function clearAll() {
    currentNumber = '';
    previousNumber = '';
    operator = '';
    shouldResetScreen = false;
}

// DEL pressed
function deleteLast() {
    currentNumber = currentNumber.slice(0, -1);
}

// connect buttons
calculator.addEventListener('click', function(e) {
    const btn = e.target;
    if (!btn.classList.contains('btn')) return;

    if (btn.classList.contains('btn-res'))   clearAll();
    if (btn.classList.contains('btn-del'))   deleteLast();
    if (btn.classList.contains('btn-eql'))   calculate();
    if (btn.classList.contains('btn-dot'))   inputDecimal();

    if (btn.classList.contains('btn-one'))   inputNumber('1');
    if (btn.classList.contains('btn-two'))   inputNumber('2');
    if (btn.classList.contains('btn-three')) inputNumber('3');
    if (btn.classList.contains('btn-four'))  inputNumber('4');
    if (btn.classList.contains('btn-five'))  inputNumber('5');
    if (btn.classList.contains('btn-six'))   inputNumber('6');
    if (btn.classList.contains('btn-sev'))   inputNumber('7');
    if (btn.classList.contains('btn-eight')) inputNumber('8');
    if (btn.classList.contains('btn-nine'))  inputNumber('9');
    if (btn.classList.contains('btn-zero'))  inputNumber('0');

    if (btn.classList.contains('btn-plus'))  inputOperator('+');
    if (btn.classList.contains('btn-minus')) inputOperator('-');
    if (btn.classList.contains('btn-mul'))   inputOperator('x');
    if (btn.classList.contains('btn-div'))   inputOperator('/');
    if (btn.classList.contains('btn-mod'))   inputOperator('%');

    updateScreen();
});