// Nine questions, each reworded nine different ways. Run: node tests/wording.test.js
// Set 2 was written without seeing the code; it scored 21 of 36 before the readers were widened.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'assets', 'index.html'), 'utf8');
(0, eval)(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);
const cases = require('./wording.cases.json');
let good = 0;
cases.forEach((c, i) => {
  let out;
  try{ const r = solvePipeline(c.q) || solveTail(c.q, {}); out = r.lines.map(l => String(l.t)).join('\n'); }catch(e){ out = 'CRASH ' + e.message; }
  const missing = c.want.filter(w => !out.includes(w));
  if(missing.length) console.log('FAIL', i, c.id, 'set ' + c.set, JSON.stringify(missing)); else good++;
});
console.log(good + ' of ' + cases.length + ' reworded questions passed');
process.exit(good === cases.length ? 0 : 1);
