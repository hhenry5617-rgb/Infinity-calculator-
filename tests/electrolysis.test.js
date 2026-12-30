// Regression tests for Faraday's-law word problems. Run: node tests/electrolysis.test.js
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'assets', 'index.html'), 'utf8');
(0, eval)(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);

// each case: the question, then text the answer must contain ("!text" = must not contain)
const CASES = [
 [
  "A current of 5.00 A is passed through 1.00 L of 0.500 M CuSO4 solution using inert electrodes for t = 2.00 hours. The current efficiency is 92.0%.\nCathode: Cu^2+(aq) + 2e^- -> Cu(s)   E° = +0.34 V\nAnode: O2(g) + 4H^+(aq) + 4e^- <=> 2H2O(l)   E° = +1.23 V\nMolar mass of Cu: 63.546 g/mol, F = 96485 C/mol, T = 298 K, R = 8.314 J/(mol K)\n(a) What mass of copper is deposited?\n(b) Calculate the final [Cu^2+] in the solution.\n(c) Use the Nernst equation to calculate the cell potential at the end.",
  "t = 2.00 hours = 7200 s",
  "36000 C",
  "10.91 g",
  "Not computed",
  "!4 H",
  "!relative atomic"
 ],
 [
  "A current of 5.00 A is passed through 1.00 L of 0.500 M CuSO4 solution using inert electrodes for t = 2.00 hours. The current efficiency is 92.0%. Cathode: Cu^2+(aq) + 2e^- -> Cu(s)   E° = +0.34 V Anode: O2(g) + 4H^+(aq) + 4e^- <=> 2H2O(l)   E° = +1.23 V Molar mass of Cu: 63.546 g/mol, F = 96485 C/mol, T = 298 K, R = 8.314 J/(mol K) (a) What mass of copper is deposited? (b) Calculate the final [Cu^2+] in the solution. (c) Use the Nernst equation to calculate the cell potential at the end.",
  "7200 s",
  "36000 C",
  "10.91 g",
  "Not computed",
  "!4 H"
 ],
 [
  "A current of 0.45 A passed for 25 minutes deposits 0.222 g of a divalent metal. Calculate its relative atomic mass.",
  "63.5"
 ],
 [
  "Calculate the mass of gold deposited by 5 A in 2 hours 15 minutes (Au = 197).",
  "27.56 g"
 ],
 [
  "Volume of gas at the anode when 1.25 A passes through dilute H2SO4 for 40 minutes",
  "0.1741 dm"
 ],
 [
  "A current of 2 A flows for 3 h through AgNO3. Calculate the mass of silver deposited.",
  "24.17 g"
 ],
 [
  "What mass of copper is deposited by 10 A for 1 HR if the current efficiency is 80%? Cu = 63.5",
  "9.476 g"
 ],
 [
  "How long will a current of 2 A take to deposit 5 g of copper at 90% current efficiency?",
  "8443 s"
 ],
 [
  "Calculate the mass of copper deposited when 3 A passes for 1930 s. 4H^+ + O2 + 4e^- -> 2H2O. Molar mass of copper = 63.5 g/mol",
  "5790 C",
  "1.905 g",
  "!relative atomic"
 ]
];
let failed = 0;
for (const [q, ...want] of CASES) {
  const r = solvePipeline(q);
  const out = r ? r.lines.filter(l => l.k !== 'svg').map(l => l.t).join(' | ') : '';
  const bad = want.filter(w => w[0] === '!' ? out.includes(w.slice(1)) : !out.includes(w));
  if (bad.length) { failed++; console.log('FAIL', q.slice(0, 80), '\n     problem with', bad, '\n     got', out.slice(0, 500)); }
}
console.log(`${CASES.length - failed} of ${CASES.length} electrolysis tests passed`);
process.exit(failed ? 1 : 0);
