// Comparison signs and the fraction key. Run: node tests/symbols.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'assets', 'index.html'), 'utf8');
(0, eval)(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);
let n = 0;
function eq(a, b){ n++; assert.deepStrictEqual(a, b); }
const pad = e => cmpKeypad(e, {ans:ZERO, mem:ZERO, vars:{}});
eq(pad('3<5'), 'True'); eq(pad('3>5'), 'False'); eq(pad('2^10>10^3'), 'True'); eq(pad('5≥5'), 'True'); eq(pad('5>5'), 'False');
eq(pad('(1)/(3)<0.3333333333'), 'False'); eq(pad('0.1+0.2≤0.3'), 'True'); eq(pad('1<2<3'), 'True'); eq(pad('1<3<2'), 'False');
eq(pad('7×8'), null);
const ans = e => (solvePipeline(e) || solveTail(e, {})).lines.filter(l => l.k === 'ans').map(l => l.t).join(' | ');
eq(/^True/.test(ans('3<5')), true); eq(/^False/.test(ans('3>5')), true);
eq(ans('2x+3>7'), 'x ∈ (2, ∞)'); eq(ans('x^2<4'), 'x ∈ (−2, 2)');
const f = (str, at) => fracInsert(str, at);
eq(f('', 0), {s:'(()/())', c:2});
let r = f('3', 1); eq(r.s, '((3)/())'); eq(r.s.slice(r.c - 1, r.c + 1), '()');
r = f('1+12.5', 6); eq(r.s, '1+((12.5)/())');
r = f('((1)/())', 3); eq(r.s, '((1)/())'); eq(r.s.charAt(r.c - 1), '(');
eq(ans('((3)/(4))+((1)/(4))'), '= 1');
console.log(n + ' of ' + n + ' symbol checks passed');
