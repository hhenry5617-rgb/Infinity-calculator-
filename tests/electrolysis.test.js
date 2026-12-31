// Regression tests for Faraday's-law word problems. Run: node tests/electrolysis.test.js
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'assets', 'index.html'), 'utf8');
(0, eval)(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);

// each case: the question, then text the answer must contain ("!text" = must not contain)
const CASES = [
 [
  "An electrochemical cell contains 1.00 L of an aqueous solution initially 0.500 M in CuSO4 and buffered at pH = 2.00, operating at 298.15 K with inert electrodes. A constant current of 5.00 A is passed through the cell for 2.00 hours.\n\nAssume:\n- Faraday constant: F = 96485 C/mol\n- Molar mass of Cu: 63.546 g/mol\n- Standard reduction potentials:\n  * Cu^2+(aq) + 2e^- <=> Cu(s), E° = +0.340 V\n  * O2(g) + 4H^+(aq) + 4e^- <=> 2H2O(l), E° = +1.229 V\n- Cathode current efficiency for Cu deposition is 92.0% (ignore volume changes).\n- Partial pressure of O2 at the anode is 0.21 bar, and overpotentials are neglected.\n\nQuestions:\n1. Using the post-electrolysis [Cu^2+] = 0.3284 M, calculate E_cathode and E_anode via the Nernst equation, then find E_cell = E_cathode - E_anode.\n2. What total charge (in coulombs) is required to completely exhaust all initial Cu^2+ at 92.0% efficiency?\n3. Once Cu^2+ is exhausted in acidic solution, which cathode reaction becomes thermodynamically/kinetically dominant next?",
  "10.91 g",
  "33120 C",
  "36000 C",
  "0.3284 mol/dm³",
  "-0.775 V",
  "104875 C",
  "hydrogen evolution",
  "!at s.t.p",
  "!Not computed"
 ],
 [
  "An electrochemical cell contains 1.00 L of an aqueous solution initially 0.500 M in CuSO4 and buffered at pH = 2.00, operating at 298.15 K with inert electrodes. The final [Cu^2+] = 0.3284 M after electrolysis.\n\nAssume:\n- Faraday constant: F = 96485 C/mol\n- Molar mass of Cu: 63.546 g/mol\n- Standard reduction potentials:\n  * Cu^2+(aq) + 2e^- <=> Cu(s), E° = +0.340 V\n  * O2(g) + 4H^+(aq) + 4e^- <=> 2H2O(l), E° = +1.229 V\n- Cathode current efficiency for Cu deposition is 92.0% (ignore volume changes).\n- Partial pressure of O2 at the anode is 0.21 bar, and overpotentials are neglected.\n\nQuestions:\n1. Find E_cell using the Nernst equation.\n2. What charge is needed to completely exhaust all the initial Cu^2+ at 92.0% efficiency?",
  "-0.775 V",
  "104875 C",
  "as stated in the question",
  "!at s.t.p",
  "!Not computed"
 ],
 [
  "An electrochemical cell contains 1.00 L of an aqueous solution initially 0.500 M in CuSO4 and buffered at pH = 2.00, operating at 298.15 K with inert electrodes. A constant current of 5.00 A is passed through the cell for 2.00 hours.\n\nAssume:\n- Faraday constant: F = 96485 C/mol\n- Molar mass of Cu: 63.546 g/mol\n- Standard reduction potentials:\n  * Cu^2+(aq) + 2e^- <=> Cu(s), E° = +0.340 V\n  * O2(g) + 4H^+(aq) + 4e^- <=> 2H2O(l), E° = +1.229 V\n- Cathode current efficiency for Cu deposition is 92.0% (ignore volume changes).\n- Partial pressure of O2 at the anode is 0.21 bar, and overpotentials are neglected.\n\nQuestions:\n1. Calculate the cell potential after electrolysis using the Nernst equation.",
  "10.91 g",
  "-0.775 V",
  "!Total charge needed",
  "!at s.t.p",
  "!Not computed"
 ],
 [
  "An electrochemical cell contains 1.00 L of an aqueous solution initially 0.500 M in CuSO4 and buffered at pH = 2.00, operating at 298.15 K with inert electrodes. A constant current of 5.00 A is passed through the cell for 2.00 hours.\n\nAssume:\n- Faraday constant: F = 96485 C/mol\n- Molar mass of Cu: 63.546 g/mol\n- Standard reduction potentials:\n  * Cu^2+(aq) + 2e^- <=> Cu(s), E° = +0.340 V\n  * O2(g) + 4H^+(aq) + 4e^- <=> 2H2O(l), E° = +1.229 V\n- Cathode current efficiency for Cu deposition is 92.0% (ignore volume changes).\n- Partial pressure of O2 at the anode is 0.21 bar, and overpotentials are neglected.\n\nQuestions:\n1. What total charge is required to completely exhaust all initial Cu^2+?\n2. Which cathode reaction dominates next?",
  "10.91 g",
  "104875 C",
  "hydrogen evolution",
  "!Cell potential at the end",
  "!at s.t.p",
  "!Not computed"
 ],
 [
  "An electrochemical cell contains 1.00 L of an aqueous solution initially 0.500 M in CuSO4 and buffered at pH = 2.00, operating at 298.15 K with inert electrodes. A constant current of 5.00 A is passed through the cell for 2.00 hours.\n\nAssume:\n- Faraday constant: F = 96485 C/mol\n- Molar mass of Cu: 63.546 g/mol\n- Standard reduction potentials:\n  * Cu^2+(aq) + 2e^- <=> Cu(s), E° = +0.340 V\n  * O2(g) + 4H^+(aq) + 4e^- <=> 2H2O(l), E° = +1.229 V\n- Cathode current efficiency for Cu deposition is 92.0% (the remaining 8.0% goes to a non-depositing side reaction; ignore volume changes).\n- Partial pressure of O2 at the anode is 0.21 bar, and overpotentials are neglected.\n\nQuestions:\n1. Mass deposited: What mass of Cu(s) is deposited on the cathode?\n2. Final concentration: What is the final molarity [Cu^2+] after electrolysis?\n3. Thermodynamic cell potential: Using the Nernst equation with the post-electrolysis [Cu^2+], what is the reversible cell potential E_cell = E_cathode - E_anode (and thus the minimum theoretical decomposition voltage)?\n4. Bonus (limiting case): If the current were held constant until Cu^2+ was completely exhausted at 92.0% efficiency, what total charge (in coulombs) would be required, and which cathode process would dominate next?",
  "10.91 g",
  "0.3284 mol/dm³",
  "-0.775 V",
  "104875 C",
  "hydrogen evolution",
  "-0.1183 V",
  "!Not computed"
 ],
 [
  "A current of 5.00 A is passed through 1.00 L of 0.500 M CuSO4 solution using inert electrodes for t = 2.00 hours. The current efficiency is 92.0%.\nCathode: Cu^2+(aq) + 2e^- -> Cu(s)   E° = +0.34 V\nAnode: O2(g) + 4H^+(aq) + 4e^- <=> 2H2O(l)   E° = +1.23 V\nMolar mass of Cu: 63.546 g/mol, F = 96485 C/mol, T = 298 K, R = 8.314 J/(mol K)\n(a) What mass of copper is deposited?\n(b) Calculate the final [Cu^2+] in the solution.\n(c) Use the Nernst equation to calculate the cell potential at the end.",
  "t = 2.00 hours = 7200 s",
  "36000 C",
  "10.91 g",
  "!4 H",
  "!relative atomic",
  "Final [Cu²⁺] = 0.5 − 0.1716 = 0.3284 mol/dm³",
  "= -0.8768 V",
  "!Not computed"
 ],
 [
  "A current of 5.00 A is passed through 1.00 L of 0.500 M CuSO4 solution using inert electrodes for t = 2.00 hours. The current efficiency is 92.0%. Cathode: Cu^2+(aq) + 2e^- -> Cu(s)   E° = +0.34 V Anode: O2(g) + 4H^+(aq) + 4e^- <=> 2H2O(l)   E° = +1.23 V Molar mass of Cu: 63.546 g/mol, F = 96485 C/mol, T = 298 K, R = 8.314 J/(mol K) (a) What mass of copper is deposited? (b) Calculate the final [Cu^2+] in the solution. (c) Use the Nernst equation to calculate the cell potential at the end.",
  "7200 s",
  "36000 C",
  "10.91 g",
  "!4 H",
  "Final [Cu²⁺] = 0.5 − 0.1716 = 0.3284 mol/dm³",
  "= -0.8768 V",
  "!Not computed"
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
 ],
 [
  "0.250 dm^3 of 0.100 mol dm^-3 AgNO3 is electrolysed with platinum electrodes by 0.500 A for 30 minutes at 25 °C. Find the mass of silver deposited, the final concentration of Ag+ and the cell potential using the Nernst equation.",
  "1.007 g",
  "= 0.06269 mol/dm³",
  "= -0.4167 V",
  "!Not computed"
 ],
 [
  "500 cm^3 of 1.0 M CuSO4 is electrolysed with copper electrodes by 2 A for 1 hour. Calculate the mass of copper deposited and the final concentration of Cu2+.",
  "2.369 g",
  "with a copper anode",
  "!Final [Cu"
 ],
 [
  "A current of 10 A flows for 5 hours through 100 mL of 0.1 M CuSO4 with graphite electrodes. Find the mass of copper deposited and the final concentration.",
  "at most 0.635 g can deposit"
 ],
 [
  "A current of 2 A flows for 1 hour through CuSO4 with inert electrodes. Calculate the mass of copper deposited and the final concentration of Cu2+.",
  "2.369 g",
  "starting concentration is not given",
  "!Final [Cu"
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
