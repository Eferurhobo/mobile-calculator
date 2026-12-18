// Pure calculator logic, no DOM. Works in the browser and in Node (for tests).
const SYMBOLS = { '+': '+', '-': '−', '*': '×', '/': '÷' };

function createCalculator() {
  return { current: '0', previous: null, operator: null, overwrite: true, expression: '' };
}

function compute(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? NaN : a / b;
  }
  return b;
}

function format(n) {
  if (!Number.isFinite(n)) return 'Error';
  return String(parseFloat(n.toPrecision(12)));
}

function inputDigit(s, d) {
  if (s.current === 'Error' || s.overwrite) return { ...s, current: d, overwrite: false };
  if (s.current.replace(/[-.]/g, '').length >= 12) return s;
  return { ...s, current: s.current === '0' ? d : s.current + d };
}

function inputDecimal(s) {
  if (s.current === 'Error' || s.overwrite) return { ...s, current: '0.', overwrite: false };
  if (s.current.includes('.')) return s;
  return { ...s, current: s.current + '.' };
}

function chooseOperator(s, op) {
  if (s.current === 'Error') return s;
  let value = parseFloat(s.current);
  if (s.operator && !s.overwrite) {
    value = parseFloat(format(compute(parseFloat(s.previous), value, s.operator)));
  }
  const shown = format(value);
  return { ...s, previous: shown, current: shown, operator: op, overwrite: true,
           expression: `${shown} ${SYMBOLS[op]}` };
}

function equals(s) {
  if (!s.operator || s.current === 'Error') return s;
  const result = format(compute(parseFloat(s.previous), parseFloat(s.current), s.operator));
  return { current: result, previous: null, operator: null, overwrite: true,
           expression: `${s.previous} ${SYMBOLS[s.operator]} ${s.current} =` };
}

function toggleSign(s) {
  if (s.current === 'Error' || s.current === '0') return s;
  return { ...s, current: s.current.startsWith('-') ? s.current.slice(1) : '-' + s.current };
}

function percent(s) {
  if (s.current === 'Error') return s;
  return { ...s, current: format(parseFloat(s.current) / 100), overwrite: true };
}

function backspace(s) {
  if (s.current === 'Error' || s.overwrite) return { ...s, current: '0', overwrite: true };
  const next = s.current.slice(0, -1);
  return { ...s, current: next === '' || next === '-' ? '0' : next };
}

const Calculator = { createCalculator, inputDigit, inputDecimal, chooseOperator, equals,
                     toggleSign, percent, backspace, format };
if (typeof module !== 'undefined') module.exports = Calculator;
