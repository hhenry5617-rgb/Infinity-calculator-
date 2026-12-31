/* New numbers and new wording for the Round 2 question types. Expected values are computed here, independently of the app. */
const fs = require("fs"), path = require("path");
(0, eval)(fs.readFileSync(path.join(__dirname, "..", "assets", "index.html"), "utf8").split('<script id="engine">')[1].split("</script>")[0]);
const PI = Math.PI, g = 9.81, R2D = PI / 180;
function proj(v, th, h, x0, vt){ const vx = v * Math.cos(th * R2D), vy = v * Math.sin(th * R2D), T = (vy + Math.sqrt(vy * vy + 2 * g * h)) / g; return {T, R: vx * T, H: h + vy * vy / (2 * g), gap: Math.abs(vx * T - (x0 + vt * T))}; }
function pipe(Q, segs, dz, dP){ let hl = 0; const v = segs.map(s => { const u = Q / (PI * s.D * s.D / 4); hl += (s.f * s.L / s.D + s.K) * u * u / (2 * g); return u; }); const hp = dz + dP / (1000 * g) + hl; return {v, hl, hp, P: 1000 * g * Q * hp / 1000}; }
const n4 = x => String(+x.toPrecision(4));
const V = [];
let p = proj(25, 40, 20, 80, -4);
V.push(["projectile, target approaching", "A ball is kicked from the roof of a building 20 m high at 25 m/s at an angle of 40 degrees above the horizontal. A truck 80 m away is driving towards the building at 4 m/s. Find the time of flight, the range, the maximum height and whether the ball hits the truck.", [n4(p.T), n4(p.R), n4(p.H), n4(p.gap)]]);
p = proj(30, 45, 0, 100, 0);
V.push(["projectile, ground, stationary target", "A projectile is fired at 30 m/s at 45° to the horizontal from level ground. A stationary target is 100 m away. Take g = 9.81 m/s^2. Does it hit the target?", [n4(p.T), n4(p.R), n4(p.gap)]]);
const P1 = 2 * 0.083145 * 300 / 10, b = 0.0427, a = 3.64, Pv = 2 * 0.083145 * 300 / (10 - 2 * b) - a * 4 / 100;
V.push(["van der Waals, compression", "2.00 moles of carbon dioxide occupy a volume of 10.0 L at a temperature of 300 K. Find the pressure from the van der Waals equation and compare it with the ideal gas value. Take a = 3.64 L^2 bar mol^-2, b = 0.0427 L mol^-1 and R = 0.083145 L bar K^-1 mol^-1. The gas is then compressed adiabatically and reversibly to 5.00 L (γ = 1.30). What are the new temperature and pressure?", [n4(P1), n4(Pv), n4(300 * Math.pow(2, 0.3)), n4(P1 * Math.pow(2, 1.3))]]);
const m = 20 * 0.9 / 97.47, na = 0.5 * 0.8;
V.push(["roasting, excess alkali", "20.0 g of zinc sulfide ore that is 90% ZnS by mass is roasted in excess oxygen according to 2ZnS + 3O2 → 2ZnO + 2SO2. The sulfur dioxide is bubbled through 500 cm3 of 0.800 mol/dm3 NaOH. The zinc oxide is treated with 250 cm3 of 2.00 M HCl. Molar masses: ZnS = 97.47 g/mol, Na2SO3 = 126.04 g/mol. Which is the limiting reagent, what mass of sodium sulfite forms, and how much HCl is left?", ["Limiting reagent = SO2", String(+(m * 126.04).toPrecision(5)), String(+(0.5 - 2 * m).toPrecision(3))]]);
let q = pipe(0.02, [{D: 0.1, L: 50, f: 0.02, K: 1.5}], 15, 0);
V.push(["pump, open reservoirs, total K", "A pump delivers 20 L/s of water from one open tank to another whose surface is 15 m higher. The pipe has a diameter of 100 mm, a length of 50 m and a friction factor of 0.02. The sum of the minor loss coefficients is 1.5. Determine the velocity, the head loss, the pump head and the power.", [n4(q.v[0]), n4(q.hl), n4(q.hp), n4(q.P)]]);
q = pipe(0.03, [{D: 0.15, L: 80, f: 0.022, K: 0.5}, {D: 0.1, L: 40, f: 0.025, K: 1.0}], 20, 0);
V.push(["pipes in series", "Water is pumped at Q = 0.0300 m^3/s from a lower reservoir (z_1 = 0.0 m) to an upper reservoir (z_2 = 20.0 m), both open to atmosphere, through two pipes in series.\nPipe 1: D = 0.150 m, L = 80.0 m, f = 0.022, entrance K = 0.50\nPipe 2: D = 0.100 m, L = 40.0 m, f = 0.025, exit K = 1.00\nFind the velocity in each pipe, the total head loss, the pump head and the hydraulic power.", [n4(q.v[0]), n4(q.v[1]), n4(q.hl), n4(q.hp), n4(q.P)]]);
/* missing or ambiguous data: these must give no number */
const NONE = [
  "Water is pumped at Q = 0.03 m^3/s from a lower reservoir to an upper reservoir 20 m higher through two pipes in series of diameter 0.15 m and 0.10 m, length 80 m, f = 0.022, K = 1.5. Find the pump head.",
  "Water is pumped at Q = 0.03 m^3/s from a lower reservoir (z_1 = 0 m) to an upper reservoir (z_2 = 20 m) through two pipes in series. The entrance K = 0.5.\nPipe 1: D = 0.15 m, L = 80 m, f = 0.022\nPipe 2: D = 0.10 m, L = 40 m, f = 0.025\nFind the pump head.",
  "A pump lifts water from one reservoir to another through a pipe of diameter 0.1 m and length 50 m with f = 0.02 and K = 1. Find the pump head.",
  "A 20 g sample of impure ZnS is roasted: 2ZnS + 3O2 -> 2ZnO + 2SO2. The SO2 is absorbed in 100 mL of 1.0 M NaOH. What mass of Na2SO3 forms?"
];
for(const text of NONE){ const r = solvePipeline(text) || solveTail(text, {}); if(r.lines.some(l => l.k === "ans")){ console.log("GUESSED:", text.slice(0, 90)); process.exitCode = 1; } }
let right = 0, refused = 0, wrong = 0;
for(const [name, text, want] of V){
  let r; try{ r = solvePipeline(text) || solveTail(text, {}); }catch(e){ r = {lines:[{k:"ans", t:"CRASH " + e.message}]}; }
  const out = r.lines.map(l => l.t).join("\n"), ans = r.lines.filter(l => l.k === "ans").map(l => l.t).join(" | "), nums = (out.match(/-?\d+(?:\.\d+)?/g) || []).map(Number), miss = want.filter(w => isNaN(+w) ? out.indexOf(w) < 0 : !nums.some(x => Math.abs(x - +w) <= Math.abs(+w) * 6e-4 + 1e-9));
  if(!miss.length) right++; else if(!ans) { refused++; console.log("refused:", name); } else { wrong++; console.log("WRONG:", name, "missing", miss, "\n   ", ans.slice(0, 300)); }
}
console.log(right + " right, " + refused + " refused, " + wrong + " wrong, of " + V.length);
process.exit(wrong || refused || process.exitCode ? 1 : 0);
