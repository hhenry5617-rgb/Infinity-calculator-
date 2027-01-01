// Output filters: they move or round printed digits and must never change a value. Run: node tests/views.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'assets', 'index.html'), 'utf8');
(0, eval)(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);
let n = 0;
function eq(a, b){ n++; assert.deepStrictEqual(a, b); }
eq(ovRound('1.4142135623730950', 6), '1.41421');
eq(ovRound('9.9999999', 6), '10.0000');
eq(ovRound('0.000123456789', 6), '0.000123457');
eq(ovRound('104875', 6), '104875');
eq(ovSci('104875', false), '1.04875×10^5');
eq(ovSci('104875', true), '104.875×10^3');
eq(ovSci('0.000549', false), '5.49×10^-4');
eq(ovSci('0.000549', true), '549×10^-6');
eq(ovCompactText('= 121932631112635269'), '= 1.21933×10^17');
eq(ovCompactText('Total charge = 104875 C'), 'Total charge = 104875 C');
eq(ovNotationText('Charge = 0.5 × 2 × 96485 / 0.92 = 104875 C', false), 'Charge = 0.5 × 2 × 96485 / 0.92 = 1.04875×10^5 C');
const lines = [{k:'head', t:'H'}, {k:'step', t:'working'}, {k:'ans', t:'x = 2'}, {k:'note', t:'I used g = 9.81 m/s^2.'}, {k:'note', t:'Study hint.'}, {k:'err', t:'Not computed: y'}];
eq(ovView(lines, {answersOnly:true}).map(l => l.t), ['H', 'x = 2', 'I used g = 9.81 m/s^2.', 'Not computed: y', '2 lines of working hidden.']);
eq(ovView(lines, {}), lines.map(l => ({k:l.k, t:l.t})));
PREC = 100;
const r = solvePipeline('1/7'), ex = ovView(r.lines, {exact:true});
eq(ex.some(l => l.k === 'ans' && /1\/7/.test(l.t)), true);
eq(ex.some(l => l.k === 'ans' && /0\.1428571428/.test(l.t)), false);
eq(solvePipeline('sqrt(2)').lines.some(l => String(l.t).includes('1.41421356237309504880168872420969807856967187537694')), true);
console.log(n + ' of ' + n + ' output-view checks passed');
