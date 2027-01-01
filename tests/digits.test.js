// Scroll-for-more digits and vanishing differences. Run: node tests/digits.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'assets', 'index.html'), 'utf8');
(0, eval)(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);
let n = 0;
function ok(a){ n++; assert.ok(a); }
const C = () => ({ans:ZERO, mem:ZERO, vars:{}});
PREC = 50; ANGLE = 'RAD';
const d = digitsOf('√(2)', C(), 200);
ok(d.digits === 200 && d.text.startsWith('1.41421356237309504880168872420969807856967187537694807317667973799'));
ok(digitsOf('π', C(), 100).text.startsWith('3.14159265358979323846264338327950288419716939937510582097494459230781640628620899862803482534211706'));
ok(digitsOf('1÷7', C(), 100).text === '0.' + '142857'.repeat(17).slice(0, 100));
ok(PREC === 50);
['atan(1)×4−π', '√(2)^2−2', 'sin(π)'].forEach(e => { const v = evaluate(e, C()); ok(isZ(v) || vanishes(e, C(), v)); });
['10^(−80)', 'ℯ^(−200)', '√(10^(−200))'].forEach(e => { const v = evaluate(e, C()); ok(!vanishes(e, C(), v)); });
console.log(n + ' of ' + n + ' digit checks passed');
