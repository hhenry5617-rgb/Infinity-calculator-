// The same questions, rewritten the ways people really rewrite them. Run: node tests/robust.test.js
// A rewrite may be answered correctly or refused honestly. It must never be answered wrongly.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'assets', 'index.html'), 'utf8');
(0, eval)(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);
const BASE = require('./robust.cases.json');

const SUP = s => s.replace(/m\/s\^2/g, 'm/s²').replace(/m\^3/g, 'm³').replace(/\^2\+/g, '²⁺').replace(/\bH2\b/g, 'H₂').replace(/\bO2\b/g, 'O₂').replace(/\bN2\b/g, 'N₂').replace(/CuSO4/g, 'CuSO₄');
const parts = q => { const m = /\n\s*Questions:\s*\n/.exec(q); return m ? [q.slice(0, m.index), q.slice(m.index + m[0].length).split(/\n(?=\s*\d\.)/)] : [q, []]; };
const join = (intro, list) => intro + '\nQuestions:\n' + list.map((p, i) => (i + 1) + '. ' + p.replace(/^\s*\d\.\s*/, '')).join('\n');
const MUTATE = {
  original: q => q,
  'no "Questions:" header': q => q.replace(/\n\s*Questions:\s*\n/, '\n\n'),
  'parts lettered': q => q.replace(/\n(\d)\. /g, (m, n) => '\n(' + 'abcdefgh'[n - 1] + ') '),
  'parts reversed': q => { const [i, l] = parts(q); return join(i, l.slice().reverse()); },
  'all on one line': q => q.replace(/\s*\n\s*/g, ' '),
  'pasted with a number in front': q => '1. ' + q,
  'superscripts and subscripts': SUP,
  'intro pasted twice': q => { const [i, l] = parts(q); return i + '\n' + join(i, l); },
  'units spelled out': q => q.replace(/(\d) m\b(?![\/^²³_])/g, '$1 metres').replace(/(\d) s\b(?![\/^])/g, '$1 seconds').replace(/(\d) A\b/g, '$1 amperes'),
  'extra spaces and Windows line ends': q => q.replace(/ /g, '  ').replace(/\n/g, '\r\n')
};

function run(q){
  const r = solvePipeline(q) || (t => ({lines: (t.pre || []).concat(t.lines)}))(solveTail(q, {}));
  return r.lines.filter(l => l.k !== 'svg').map(l => String(l.t)).join('\n');
}
const tally = {right: 0, refused: 0, WRONG: 0}, bad = [];
for(const c of BASE){
  for(const name in MUTATE){
    let out; try{ out = run(MUTATE[name](c.q)); }catch(e){ out = 'CRASH ' + e.message; }
    const missing = c.want.filter(w => !out.includes(w));
    const refused = /Unsupported|Not computed|could not|inconsistent/i.test(out);
    const wrong = c.never.filter(w => out.includes(w));
    const kind = wrong.length || /^CRASH/.test(out) || (missing.length && !refused) ? 'WRONG' : missing.length ? 'refused' : 'right';
    tally[kind]++; if(kind !== 'right') bad.push({kind, id: c.id, name, missing: missing.slice(0, 3), wrong, head: out.split('\n').slice(0, 2).join(' | ').slice(0, 120)});
  }
}
// reworded sentences: these may be refused, but must never be answered wrongly
const SW={car:[['initially traveling at','moving at'],['applies the brakes producing a constant deceleration of','brakes at'],['starts from rest','begins from rest'],['directly behind','behind'],['reaction time of','reaction delay of']],
gas:[['partial pressure of N2 is','N2 has a partial pressure of'],['steel cylinder','steel tank'],['releasing gas until','letting gas out until'],['drops to','falls to'],['The gas mixture is then heated to','The temperature is then raised to']],
fluid:[['water surface 12.0 m above','free surface 12.0 m above'],['The pipe rises by','The pipe climbs'],['discharges to atmospheric pressure','exits to the atmosphere'],['diameter is 0.160 m','diameter equals 0.160 m'],['large open reservoir','large open tank']],
alloy:[['mixture','alloy'],['which is in excess','an excess'],['collected over water','gathered over water'],['remain unreacted','are left over'],['1.50 M HCl','HCl of concentration 1.50 mol/L']],
electrolysis:[['A constant current of','A steady current of'],['is passed through the cell for','flows for'],['completely exhaust','use up'],['buffered at pH = 2.00','held at pH 2.00'],['inert electrodes','platinum electrodes']]};
const by = {}; BASE.forEach(c => by[c.id] = c);
for(const id in SW) for(const [from, to] of SW[id]){
  const c = by[id], out = run(c.q.split(from).join(to));
  const missing = c.want.filter(w => !out.includes(w));
  const silent = missing.length && !/Unsupported|Not computed|could not|inconsistent/i.test(out);
  if(silent || c.never.some(w => out.includes(w))){ tally.WRONG++; bad.push({kind: 'WRONG', id, name: to}); }
}
// a part nobody can solve must be named, not dropped
const extraPart = run(by.car.q + '\n5. Estimate the braking force on the first car.');
if(!/Not computed: .*braking force/.test(extraPart)){ tally.WRONG++; bad.push({kind: 'WRONG', id: 'car', name: 'unanswered part not reported'}); }
if(process.env.SHOW) bad.forEach(b => console.log(JSON.stringify(b)));
console.log(tally.right + ' right, ' + tally.refused + ' refused, ' + tally.WRONG + ' wrong, of ' + (tally.right + tally.refused + tally.WRONG));
process.exit(tally.WRONG || tally.refused ? 1 : 0);  // rewrites of layout alone must all be solved
