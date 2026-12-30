// Regression tests for word-problem routing. Run: node tests/wordproblems.test.js
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'assets', 'index.html'), 'utf8');
(0, eval)(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);

// each case: the question, then text the answer must contain ("!text" = must not contain)
const CASES = [
 ["Water flows from a large tank through a 35.0 m long pipe of diameter 0.0800 m. The water surface is 4.50 m above the pipe outlet. The Darcy friction factor is 0.020. Neglect minor losses. Take g = 9.81 m/s^2.\nHead loss & actual velocity:\n1. Find the actual velocity\n2. Find the head loss",
  "Theoretical velocity (no losses) = 9.396 m/s", "Actual velocity = 3.009 m/s", "Flow rate Q = 0.01513 m³/s", "Friction head loss h_f = 4.038 m", "!Unsupported"],
 ["Water flows at 0.0300 m^3/s through a pipe that reduces from 0.160 m to 0.0800 m in diameter. The pressure at section 1 is 200 kPa and section 2 is 4.50 m higher than section 1. The 0.0800 m diameter pipe is 35.0 m long with friction factor 0.018. Use Bernoulli and Darcy-Weisbach to find the head loss and the pressure at section 2.",
  "= 1.492 m/s", "= 5.968 m/s", "Friction head loss h_f = 14.3 m", "Pressure at section 2 = -1.099 kPa", "!Unsupported"],
 ["A horizontal pipe 50 m long with diameter 100 mm carries water at 2 m/s. The friction factor is 0.02. Find the Darcy-Weisbach head loss.",
  "h_f = 2.039 m", "ρ·g·h_f = 20 kPa"],
 ["Water flows through a pipe of diameter 0.10 m and length 20 m at 3 m/s. Find the head loss using Darcy-Weisbach.",
  "friction factor is not given"],
 ["A 5.00 g mixture of iron (Fe) and aluminium (Al) is treated with 250.0 mL of 1.50 M HCl(aq), which is in excess.\nAfter the reaction is complete, the total volume of H2(g) collected over water at 25.0 °C and a total atmospheric pressure of 755.0 mmHg is 4.62 L. (Assume the vapor pressure of water at 25.0 °C is 23.8 mmHg, and R = 0.082057 L*atm/(mol*K).)\n\nMolar masses: Fe = 55.845 g/mol, Al = 26.982 g/mol.\n\nQuestions:\n1. Moles of H2 produced: Calculate the moles of dry H2(g) collected.\n2. Alloy composition: Determine the mass and mass percentage of Fe and Al in the original 5.00 g mixture.\n3. Excess acid & back-titration: How many moles of HCl remain unreacted in the solution, and what volume (in mL) of 0.800 M NaOH would be required to neutralize the excess acid?\n4. Sequential yield: If the generated H2(g) is dried and passed over excess heated CuO(s) to produce metallic copper (CuO + H2 -> Cu + H2O) with an 88.5% yield, what mass of Cu(s) (M = 63.546 g/mol) is obtained?",
  "0.18168 mol", "mass of Al = 2.4452 g", "mass of Fe = 2.5548 g", "HCl left unreacted = 0.011636 mol", "to neutralise it = 14.545 mL", "Mass of Cu obtained = 10.217 g", "!Unsupported"],
 ["After the reaction is complete, the total volume of H2(g) collected over water at 25.0 °C and a total atmospheric pressure of 755.0 mmHg is 4.62 L. (Assume the vapor pressure of water at 25.0 °C is 23.8 mmHg, and R = 0.082057 L*atm/(mol*K).)\n\nMolar masses: Fe = 55.845 g/mol, Al = 26.982 g/mol.\n\nQuestions:\n1. Moles of H2 produced: Calculate the moles of dry H2(g) collected.\n2. Alloy composition: Determine the mass and mass percentage of Fe and Al in the original 5.00 g mixture.\n3. Excess acid & back-titration: How many moles of HCl remain unreacted in the solution, and what volume (in mL) of 0.800 M NaOH would be required to neutralize the excess acid?\n4. Sequential yield: If the generated H2(g) is dried and passed over excess heated CuO(s) to produce metallic copper (CuO + H2 -> Cu + H2O) with an 88.5% yield, what mass of Cu(s) (M = 63.546 g/mol) is obtained?",
  "mass of Al = 2.4452 g", "Not computed: the leftover acid", "Mass of Cu obtained = 10.217 g", "!Unsupported"],
 ["A 5.00 g mixture of Fe and Al is treated with excess HCl. The hydrogen gas is collected over water at 25.0 °C and occupies 4.62 L at a total pressure of 755.0 mmHg. The vapour pressure of water at 25.0 °C is 23.8 mmHg. Molar mass of Fe = 55.845 g/mol and Al = 26.982 g/mol.\nQuestions:\n1. Calculate the moles of H2 produced.\n2. Find the mass of Fe and Al in the mixture.",
  "731.2 mmHg", "0.18168 mol", "mass of Al = 2.4452 g", "mass of Fe = 2.5548 g", "atoms", "!molecules"],
 ["A mixture of Fe and Al (total mass 5.00 g) reacts with excess HCl. Wet H2 is collected over water (755.0 mmHg, 25.0 °C, 4.62 L).",
  "standard reference value", "mass of Al = 2.445"],
 ["A rigid 12.0 L cylinder contains N2 at 2.40 atm and O2 at 456 mmHg at 27.0 °C. The cylinder is heated to 127.0 °C and gas is vented until the total pressure is 2.50 atm. Molar mass of N2 = 28.014 g/mol and O2 = 31.998 g/mol. Calculate the mass of gas that escaped.",
  "0.54801 mol", "15.789 g", "!28.014 g = 1 mol"],
 ["Calcium carbonate (molar mass 100.09 g/mol) is heated. 25.0 g of CaCO3 gives 12.0 g of CaO (molar mass 56.08 g/mol). Calculate the percent yield.",
  "85.666 %", "!208"],
 ["A mixture of NaCl and KCl is dissolved and treated with excess AgNO3 acid solution, then back-titrated. Molar mass of NaCl = 58.44 g/mol. Find the composition.",
  "Unsupported", "!molecules"],
 ["How many atoms are in 5 g of Fe?", "atoms", "!molecules", "!weight force"],
 ["Convert 28.014 g of N2 to moles", "1 mol", "molecules"],
 ["A car accelerates uniformly from rest at 2.50 m/s^2 for 4.50 s. Find the distance covered.", "25.3125"],
 ["Car 1 is travelling at 20 m/s. The driver sees a stationary Car 2 that is 150 m ahead. After a reaction time of 0.8 s, Car 1 brakes with an acceleration of -4.5 m/s^2. At the same moment Car 2 accelerates from rest at 2.0 m/s^2. Determine whether they collide.",
  "No collision", "smallest gap = 103.2 m", "Gap when the first vehicle stops = 109.3 m", "Total stopping distance = 60.44 m", "!distance ≈ 150"],
 ["A driver travelling at 20 m/s has a reaction time of 0.8 s and then brakes with a deceleration of 4.5 m/s^2. Find the total stopping distance.", "60.44 m", "!Unsupported"],
 ["A car moving at 30 m/s sees an obstacle 50 m ahead. The reaction time is 0.7 s and it brakes at 5 m/s^2. Does it hit the obstacle?", "collide at t = 1.76 s"],
 ["Car A moves at 25 m/s. Car B is 40 m ahead moving at 10 m/s. After a reaction time of 1 s, Car A brakes at 3 m/s^2. Do they collide?", "collide at t = 3.113 s"],
 ["Two cars are on a road. The first car accelerates at 2 m/s^2 and the second car at 3 m/s^2 from rest. When are they 100 m apart?", "Unsupported"],
 ["A car starts from rest with an acceleration of 2 m/s^2 for 5 s.\n1. Find the final velocity\n2. Find the distance travelled", "v = 10 m/s", "s = 25 m"],
 ["A ball rolls off a table of height 1.25 m with a horizontal speed of 4.50 m/s. Take g = 9.81 m/s^2.\nQuestions:\n1. How long does the ball take to reach the floor?\n2. How far from the table does it land?",
  "Time of flight = 0.5048 s", "Horizontal distance = 2.272 m", "!Table of values", "!friction", "!Unknown symbol"],
 ["A stone is thrown horizontally at 15 m/s from a cliff 45 m high. Find the range.", "45.43 m"],
 ["Water flows from a large tank through a small orifice of diameter 0.0800 m located 35.0 m below the free surface. The coefficient of discharge is 0.62.\nHead loss & actual velocity:\n1. Theoretical velocity\n2. Actual velocity\n3. Head loss",
  "Theoretical velocity = 26.2 m/s", "Not computed: actual velocity", "Actual discharge", "!friction", "!Unknown symbol", "!unknowns"],
 ["An orifice of diameter 50 mm is under a head of 4 m. Cv = 0.97 and Cc = 0.64. Find the actual discharge.", "8.593 m/s", "Head loss", "Actual discharge"],
 ["Head loss & actual velocity:\nThe tank is large and open to the atmosphere. Water leaves through the orifice as a jet.\n1. \n2. \n3. ",
  "Unsupported multi-step", "!Unknown symbol", "!unknowns"],
 ["needed (not required for horizontal motion)\nv = 4.50\nt = 0.5", "v = 4.5", "!needed", "!unknowns"],
 ["Take g = 9.81 m/s^2, the length is 0.160 m and h = 35.0 m, find t", "g (g) = 9.81 m/s", "!= 81 ", "!= 160 "]
];

// the same order the app uses: domain solvers first, then the text solver
function run(q){
  const r = solvePipeline(q) || (t => ({lines: (t.pre || []).concat(t.lines)}))(solveTail(q, {}));
  return r.lines.map(l => String(l.t)).join('\n');
}
let pass = 0;
CASES.forEach(([q, ...want], i) => {
  const out = run(q);
  const bad = want.filter(w => w[0] === '!' ? out.includes(w.slice(1)) : !out.includes(w));
  if(!bad.length) pass++; else console.log('FAIL case ' + (i + 1) + ': ' + JSON.stringify(bad) + '\n' + out.slice(0, 500));
});
// measurements must not be cut at the decimal point
const split = scNormEq("Take g = 9.81 m/s^2, the length is 0.160 m and the width is 4.50 m, find t").text;
const splitOk = ['9.81', '0.160', '4.50'].every(n => split.includes(n));
if(!splitOk) console.log('FAIL decimal split: ' + split);
console.log((pass + (splitOk ? 1 : 0)) + ' of ' + (CASES.length + 1) + ' word-problem tests passed');
process.exit(pass === CASES.length && splitOk ? 0 : 1);
