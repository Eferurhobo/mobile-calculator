// Connects the buttons and keyboard to the calculator logic.
let state = Calculator.createCalculator();
const resultEl = document.getElementById('result');
const exprEl = document.getElementById('expression');

function render() {
  resultEl.textContent = state.current;
  exprEl.textContent = state.expression;
  document.querySelectorAll('.op').forEach(b =>
    b.classList.toggle('active', state.overwrite && b.dataset.op === state.operator));
}

function handle(action, value) {
  switch (action) {
    case 'digit': state = Calculator.inputDigit(state, value); break;
    case 'op': state = Calculator.chooseOperator(state, value); break;
    case 'decimal': state = Calculator.inputDecimal(state); break;
    case 'equals': state = Calculator.equals(state); break;
    case 'sign': state = Calculator.toggleSign(state); break;
    case 'percent': state = Calculator.percent(state); break;
    case 'backspace': state = Calculator.backspace(state); break;
    case 'clear': state = Calculator.createCalculator(); break;
  }
  render();
}

document.querySelector('.keys').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.digit) handle('digit', b.dataset.digit);
  else if (b.dataset.op) handle('op', b.dataset.op);
  else handle(b.dataset.action);
});

document.addEventListener('keydown', e => {
  if (/^\d$/.test(e.key)) handle('digit', e.key);
  else if ('+-*/'.includes(e.key)) handle('op', e.key);
  else if (e.key === '.') handle('decimal');
  else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); handle('equals'); }
  else if (e.key === 'Backspace') handle('backspace');
  else if (e.key === 'Escape') handle('clear');
  else if (e.key === '%') handle('percent');
});

render();
