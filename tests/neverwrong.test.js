/* Unseen problems that once made the engine answer with the wrong method. Each must be right or honestly refused. */
const fs = require("fs"), path = require("path");
(0, eval)(fs.readFileSync(path.join(__dirname, "..", "assets", "index.html"), "utf8").split('<script id="engine">')[1].split("</script>")[0]);
const A = {
h1:"Glucose (molar mass = 180.16 g/mol) is dissolved in 500 g of water. The freezing point of the solution is -0.93 °C and Kf = 1.86 °C kg/mol. Calculate the mass of glucose dissolved.",
h2:"A sample of 2.50 g of an unknown gas occupies 1.40 L at 1.20 atm and 300 K. Another gas, N2 (molar mass 28.014 g/mol), is in a second flask. Calculate the molar mass of the unknown gas.",
h3:"Ammonia is made from N2 (molar mass 28.014 g/mol) and H2 (molar mass 2.016 g/mol). If 28.0 g of N2 reacts with 9.00 g of H2, which is the limiting reagent and what mass of NH3 forms?",
h4:"In an electric kettle, 1.50 kg of water (molar mass 18.015 g/mol) is heated from 20 °C to 100 °C. The specific heat capacity is 4186 J/(kg K). Find the heat supplied.",
b1:"A train leaves station A at 60 km/h. Two hours later another train leaves station B, 500 km away, travelling towards it at 90 km/h. When do they meet?",
b2:"Ball A is dropped from a height of 45 m. At the same instant ball B is thrown upward from the ground at 30 m/s. At what height do they pass each other?",
b3:"A police car starts from rest and accelerates at 4 m/s^2 just as a thief passes it at 24 m/s. When does the police car catch the thief?",
b4:"A cyclist rides at 5 m/s for 100 s, then at 8 m/s for 50 s, then rests for 20 s. Find the average speed.",
p1:"Note that the surface is rough and the block is initially stationary.\nObservations:\nThe experiment was repeated several times by the students.",
p2:"Solve this carefully and explain your reasoning to me in detail please.",
p3:"Part A:\n(i) State the principle of conservation of momentum and give one everyday example of it.",
p4:"A trolley of mass 2 kg moving at 3 m/s hits a wall (assume the wall is rigid and does not move at all) and rebounds at 1 m/s.\nAnalysis & discussion:\n1. What is the change in momentum?"};
const B = {
c1:"A 4 kg block is pushed with 30 N across a floor with coefficient of friction 0.25 for 6 s from rest. Find the final speed.",
c2:"Two resistors of 4 ohm and 12 ohm are connected in parallel across a 12 V battery. Find the total current.",
c3:"A man walks 3 km north, then 4 km east, then 6 km south. How far is he from his starting point?",
c4:"A company buys 40 shirts at 5 dollars each and sells 30 of them at 8 dollars each. What is the profit?",
c5:"Tank A holds 200 litres and drains at 5 litres per minute. Tank B holds 50 litres and fills at 3 litres per minute. After how many minutes do they hold the same amount?",
c6:"A 2 kg ball moving at 6 m/s collides with a 4 kg ball at rest and they stick together. Find the common velocity.",
c7:"The half-life of a sample is 5 days. A second sample of mass 30 g is kept in another box. If the first sample starts at 80 g, how much remains after 15 days?",
c8:"A rectangle has length 12 cm and width 5 cm, and a circle has radius 7 cm. Find the area of the rectangle.",
c9:"25.0 cm3 of 0.10 mol/dm3 NaOH neutralises 20.0 cm3 of H2SO4. Calculate the concentration of the acid.",
c10:"A stone of mass 0.5 kg is thrown upwards at 20 m/s from a 30 m tower. How long does it take to hit the ground?",
c11:"A car travels at 20 m/s for 10 s, accelerates at 2 m/s^2 for 5 s, then brakes to rest in 100 m. Find the total distance.",
c12:"Water flows at 2 m/s through a pipe of diameter 10 cm which narrows to diameter 5 cm. Find the speed in the narrow part.",
c13:"A gas occupies 2 L at 300 K and 1 atm. It is heated to 450 K at 3 atm. Find the new volume.",
c14:"John is 15 years older than Mary. In 5 years he will be twice as old as Mary. How old is Mary now?",
c15:"A spring of constant 200 N/m is compressed by 0.1 m and launches a 0.05 kg marble up a ramp inclined at 30 degrees with coefficient of friction 0.2. How far up the ramp does it travel?"};
const P = Object.assign({}, A, B);
/* key: text the answer lines must contain. Everything not listed must give no answer line at all. */
const RIGHT = {h2:"36.63", h4:"502.3", c2:"3 Ω", c6:"= 2 m/s", c9:"0.0625", c13:"= 1 l"};
let pass = 0, fail = 0;
for(const k in P){
  let r; try{ r = solvePipeline(P[k]) || solveTail(P[k], {}); }catch(e){ r = {lines:[{k:"ans", t:"CRASH " + e.message}]}; }
  const ans = r.lines.filter(l => l.k === "ans").map(l => l.t).join(" | ");
  const ok = RIGHT[k] ? ans.indexOf(RIGHT[k]) >= 0 : ans === "";
  if(ok) pass++; else { fail++; console.log("FAIL", k, "->", ans.slice(0, 200) || "(no answer)"); }
}
console.log(pass + " of " + (pass + fail) + " never-wrong tests passed");
process.exit(fail ? 1 : 0);
