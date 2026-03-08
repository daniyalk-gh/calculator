class Calculator {
    constructor() {
        this.displayElement = document.querySelector('.display');

        this.currentInput = '0';
        this.firstOperand = null;
        this.operator = null;
        this.waitingForSecond = false;

        this.updateDisplay();
        this.addEventListeners();
    }

    updateDisplay() {
        this.displayElement.textContent = this.currentInput;
    }

    addEventListeners() {
        document.querySelectorAll('.num-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.appendNumber(btn.textContent);
            });
        });

        document.querySelectorAll('.operator-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.handleOperator(btn.textContent);
            });
        });

        document.querySelectorAll('.func-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.handleFunction(btn.textContent);
            });
        });
    }

    appendNumber(number) {
        if (this.waitingForSecond) {
            this.currentInput = number;
            this.waitingForSecond = false;
        } else {
            if (number === '.' && this.currentInput.includes('.')) return;

            this.currentInput =
                this.currentInput === '0' && number !== '.'
                    ? number
                    : this.currentInput + number;
        }

        this.updateDisplay();
    }

    handleOperator(op) {
        if (op === '=') {
            this.calculate();
            return;
        }

        if (this.operator && !this.waitingForSecond) {
            this.calculate();
        }

        this.firstOperand = parseFloat(this.currentInput);
        this.operator = op;
        this.waitingForSecond = true;
    }

    calculate() {
        if (this.operator === null || this.waitingForSecond) return;

        const secondOperand = parseFloat(this.currentInput);
        let result;

        switch (this.operator) {
            case '+':
                result = this.firstOperand + secondOperand;
                break;
            case '-':
                result = this.firstOperand - secondOperand;
                break;
            case '*':
                result = this.firstOperand * secondOperand;
                break;
            case '/':
                result = secondOperand === 0 ? 'Undefined!' : this.firstOperand / secondOperand;
                break;
            default:
                return;
        }

        if (typeof result === 'number') {
            result = parseFloat(result.toPrecision(12));
        }

        this.currentInput = result.toString();
        this.operator = null;
        this.firstOperand = null;
        this.waitingForSecond = false;

        this.updateDisplay();
    }

    handleFunction(func) {
        switch (func) {
            case 'AC':
                this.clear();
                break;
            case 'Back':
                this.currentInput =
                    this.currentInput.length > 1
                        ? this.currentInput.slice(0, -1)
                        : '0';
                this.updateDisplay();
                break;
            case '+/-':
                this.currentInput = (
                    parseFloat(this.currentInput) * -1
                ).toString();
                this.updateDisplay();
                break;
        }
    }

    clear() {
        this.currentInput = '0';
        this.firstOperand = null;
        this.operator = null;
        this.waitingForSecond = false;
        this.updateDisplay();
    }
}

new Calculator();
