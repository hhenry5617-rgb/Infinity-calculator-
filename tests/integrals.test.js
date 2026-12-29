// Regression tests for integration. Run: node tests/integrals.test.js  (no packages needed)
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'assets', 'index.html'), 'utf8');
(0, eval)(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);

const value = v => 'value = ' + v;
const CASES = [
  ['integrate(ln(1 + x) / (1 + x^2), x, 0, 1)', value('0.272198261288')],
  ['integrate(ln(x) / sqrt(x)) from 0 to 1', value('-4') /* printed with a true minus sign */],
  // exact: (10 - e^-10 (sin 100 + 10 cos 100)) / 101 = 0.099006252443586
  ['integrate(sin(10 * x) * exp(-x)) from 0 to 10', value('0.099006252444')],
  ['integrate(sin(200*x)*exp(-x)) from 0 to 10', value('0.004999957359')],
  ['integrate((x - 1) / ln(x)) from 0 to 1', value('0.693147180560')],
  ['integrate(x^3 / (exp(x) - 1)) from 0 to inf', value('6.493939402267'), 'π⁴/15'],
  ['integrate(exp(-x^2)) from -infinity to infinity', value('1.772453850906'), '√π'],
  ['integrate(1 / (1 + x^2)) from -infinity to infinity', value('3.141592653590'), 'π'],
  ['integrate(1 / (x^2 + 0.0001)) from -1 to 1', value('312.159332021646')],
  ['integrate(exp(-((x-0.3)*1000)^2)) from 0 to 1', value('0.001772453851')],
  ['integrate(x^2, x, 0, 3)', value('9.000000000000')],
  ['integrate(t^2, t, 0, 3)', value('9.000000000000')],
  ['integrate(exp(-x), x, 0, +inf)', value('1.000000000000')],
  ['integrate(exp(-x^2), x, -∞, ∞)', value('1.772453850906')],
  ['integrate(sin(x)/x) from 0 to inf', value('1.570796326795'), 'π/2'],
  ['integrate(x^2 / (1 + x^4))', 'atan', '+ C'],
  ['integrate(1/(x^4+1))', 'atan', '+ C'],
  // divergent integrals must not produce a number
  ['integrate(1/x) from 0 to 1', 'did not converge'],
  ['integrate(1/x) from 1 to inf', 'did not converge'],
  ['integrate(1/x^2) from -1 to 1', 'did not converge']
];
let failed = 0;
for (const [q, ...want] of CASES) {
  const r = solvePipeline(q);
  const out = (r ? r.lines.filter(l => l.k === 'ans' || l.k === 'err').map(l => l.t).join(' | ') : '').replace(/−/g, '-');
  const missing = want.filter(w => !out.includes(w));
  if (missing.length) { failed++; console.log('FAIL', q, '\n     wanted', missing, '\n     got   ', out.slice(0, 300)); }
}
console.log(`${CASES.length - failed} of ${CASES.length} integration tests passed`);
process.exit(failed ? 1 : 0);
