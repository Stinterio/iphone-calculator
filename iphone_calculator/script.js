class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
    }

    delete() {
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }
        
        if (number === '.' && this.currentOperand.includes('.')) return;
        
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand += number;
        }
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '−':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                computation = prev / current;
                break;
            default:
                return;
        }
        
        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldResetScreen = true;
    }

    plusMinus() {
        if (this.currentOperand === '' || this.currentOperand === '0') return;
        
        if (this.currentOperand.startsWith('-')) {
            this.currentOperand = this.currentOperand.substring(1);
        } else {
            this.currentOperand = '-' + this.currentOperand;
        }
    }

    percentage() {
        if (this.currentOperand === '') return;
        
        const current = parseFloat(this.currentOperand);
        this.currentOperand = (current / 100).toString();
        this.shouldResetScreen = true;
    }

    updateDisplay() {
        this.currentOperandElement.innerText = this.currentOperand;
        
        if (this.operation != null) {
            this.previousOperandElement.innerText = 
                `${this.previousOperand} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = this.previousOperand;
        }
    }
}


// Получаем элементы DOM
const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-action]');
const equalsButton = document.querySelector('[data-action="equals"]');
const clearButton = document.querySelector('[data-action="clear"]');
const plusMinusButton = document.querySelector('[data-action="plus-minus"]');
const percentButton = document.querySelector('[data-action="percent"]');
const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');


const calculator = new Calculator(previousOperandElement, currentOperandElement);

// Добавляем обработчики для цифр
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.getAttribute('data-number'));
        calculator.updateDisplay();
        button.classList.add('active');
        setTimeout(() => button.classList.remove('active'), 150);
    });
});

// Добавляем обработчики для операций
operationButtons.forEach(button => {
    const action = button.getAttribute('data-action');
    
    if (['add', 'subtract', 'multiply', 'divide'].includes(action)) {
        button.addEventListener('click', () => {
            let operation;
            switch(action) {
                case 'add': operation = '+'; break;
                case 'subtract': operation = '−'; break;
                case 'multiply': operation = '×'; break;
                case 'divide': operation = '÷'; break;
            }
            calculator.chooseOperation(operation);
            calculator.updateDisplay();
            button.classList.add('active');
            setTimeout(() => button.classList.remove('active'), 150);
        });
    }
});

// спешл кнопки
equalsButton.addEventListener('click', () => {
    calculator.compute();
    calculator.updateDisplay();
    equalsButton.classList.add('active');
    setTimeout(() => equalsButton.classList.remove('active'), 150);
});

clearButton.addEventListener('click', () => {
    calculator.clear();
    calculator.updateDisplay();
    clearButton.classList.add('active');
    setTimeout(() => clearButton.classList.remove('active'), 150);
});

plusMinusButton.addEventListener('click', () => {
    calculator.plusMinus();
    calculator.updateDisplay();
    plusMinusButton.classList.add('active');
    setTimeout(() => plusMinusButton.classList.remove('active'), 150);
});

percentButton.addEventListener('click', () => {
    calculator.percentage();
    calculator.updateDisplay();
    percentButton.classList.add('active');
    setTimeout(() => percentButton.classList.remove('active'), 150);
});

// клава
document.addEventListener('keydown', event => {
    if (event.key >= 0 && event.key <= 9) {
        calculator.appendNumber(event.key);
        calculator.updateDisplay();
    }
    
    if (event.key === '.') {
        calculator.appendNumber('.');
        calculator.updateDisplay();
    }
    
    if (event.key === '+' || event.key === '-') {
        calculator.chooseOperation(event.key === '+' ? '+' : '-');
        calculator.updateDisplay();
    }
    
    if (event.key === '*' || event.key === 'x') {
        calculator.chooseOperation('×');
        calculator.updateDisplay();
    }
    
    if (event.key === '/') {
        calculator.chooseOperation('÷');
        calculator.updateDisplay();
    }
    
    if (event.key === 'Enter' || event.key === '=') {
        calculator.compute();
        calculator.updateDisplay();
    }
    
    if (event.key === 'Escape' || event.key === 'Delete') {
        calculator.clear();
        calculator.updateDisplay();
    }
    
    if (event.key === '%') {
        calculator.percentage();
        calculator.updateDisplay();
    }
});

calculator.updateDisplay();

