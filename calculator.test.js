// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const C = require('./calculator.js');

function press(...keys) {
  let s = C.createCalculator();
  for (const k of keys) {
    if (/^\d$/.test(k)) s = C.inputDigit(s, k);
    else if ('+-*/'.includes(k)) s = C.chooseOperator(s, k);
    else if (k === '.') s = C.inputDecimal(s);
    else if (k === '=') s = C.equals(s);
    else if (k === '±') s = C.toggleSign(s);
    else if (k === '%') s = C.percent(s);
    else if (k === '⌫') s = C.backspace(s);
  }
  return s.current;
}

test('adds', () => assert.strictEqual(press('2', '+', '3', '='), '5'));
test('chains operations left to right', () => assert.strictEqual(press('2', '+', '3', '*', '4', '='), '20'));
test('handles decimals without float noise', () => assert.strictEqual(press('0', '.', '1', '+', '0', '.', '2', '='), '0.3'));
test('divide by zero shows Error', () => assert.strictEqual(press('5', '/', '0', '='), 'Error'));
test('toggles sign', () => assert.strictEqual(press('7', '±'), '-7'));
test('percent', () => assert.strictEqual(press('5', '0', '%'), '0.5'));
test('backspace', () => assert.strictEqual(press('1', '2', '3', '⌫'), '12'));
test('only one decimal point', () => assert.strictEqual(press('1', '.', '.', '5'), '1.5'));
