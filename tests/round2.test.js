/* The four Round 2 questions, with layout and wording changes. A rewrite may be refused but never answered wrongly. */
const fs = require("fs"), path = require("path");
(0, eval)(fs.readFileSync(path.join(__dirname, "..", "assets", "index.html"), "utf8").split('<script id="engine">')[1].split("</script>")[0]);
const C = JSON.parse(fs.readFileSync(path.join(__dirname, "round2.cases.json"), "utf8"));
const LAYOUT = {
  exact: q => q, oneLine: q => q.replace(/\n+/g, " "), crlf: q => q.replace(/\n/g, "\r\n"), spaces: q => q.replace(/ /g, "  "),
  noHeader: q => q.replace(/\nQuestions:/, ""), noNumbers: q => q.replace(/^\d\. /gm, ""), blankLines: q => q.replace(/\n/g, "\n\n"),
  arrows: q => q.replace(/->/g, "→"), spelled: q => q.replace(/(\d) m\/s\b/g, "$1 metres per second").replace(/(\d) m\b(?![\/^])/g, "$1 metres")
};
const WORDS = [
  [0, [["A 12.5 g sample of impure ZnS", "A 12.5 g portion of impure ZnS"], ["is roasted completely", "is completely roasted"], ["is absorbed into", "is passed into"], ["is dissolved in", "reacts with"], ["oxidizes to SO3", "is oxidised to SO3"]]],
  [1, [["is launched from", "is fired from"], ["a rover 195.0 m downrange", "a rover that is 195.0 m away"], ["moves away from the cliff", "is driving away"], ["cliff 45.0 m above level ground", "45.0 m high cliff"]]],
  [2, [["is confined in", "is held in"], ["expands reversibly and adiabatically to", "undergoes a reversible adiabatic expansion to"], ["gamma = 1.30", "γ = 1.30"]]],
  [3, [["is pumped at Q = 0.0300 m^3/s", "is pumped at a rate of 30.0 L/s"], ["Darcy friction factor f = 0.022", "friction factor of 0.022"], ["three 90° elbows", "3 elbows"], ["pressurized at 50.0 kPa gauge", "held at a gauge pressure of 50.0 kPa"]]]
];
let right = 0, refused = 0, wrong = 0;
function run(q){ let r; try{ r = solvePipeline(q) || solveTail(q, {}); }catch(e){ return "CRASH " + e.message; } return r.lines.map(l => l.t).join("\n"); }
function score(id, name, out, want, partsAsked){
  const miss = want.filter(w => !out.includes(w));
  if(!miss.length) right++;
  else if(/Unsupported|could not|Not computed/i.test(out) && !/ans:/.test(out)) { refused++; console.log("refused", id + 2, name); }
  else { wrong++; console.log("WRONG", id + 2, name, miss, out.slice(0, 200)); }
}
C.forEach((c, i) => { for(const k in LAYOUT) score(i, k, run(LAYOUT[k](c.q)), c.want); });
WORDS.forEach(([i, list]) => list.forEach(([a, b]) => { if(C[i].q.indexOf(a) < 0) throw new Error("rewording not found: " + a); score(i, b, run(C[i].q.replace(a, b)), C[i].want); }));
console.log(right + " right, " + refused + " refused, " + wrong + " wrong, of " + (right + refused + wrong));
process.exit(wrong ? 1 : 0);
