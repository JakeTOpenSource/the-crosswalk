// crosswalk-gate.js — deterministic custody gate for The Crosswalk (the human pole).
// Enumerates public/*.html (never a hand-list) and checks PROPERTIES, not known-bad patterns.
// The agent pole (the Stable: suite, Rail, Versus Table, clamp, scoreboard) was split into its
// own repo 2026-07-16 and carries its own gate — ../The-Stable/stable-gate.js. The two share
// the method (State Delta: enumerate, check-the-property, fail-closed), not a codebase.
// Green contract (fuse-compatible): prints N/N and GREEN; any failure prints FAIL and exits 1.
// Override the dir for testing with CROSSWALK_DIR.
"use strict";
const fs = require("fs");
const path = require("path");

const DIR = process.env.CROSSWALK_DIR || __dirname;   // gate sits at repo root; no machine identity in the tree
const PUB = path.join(DIR, "public");

function lum(hex){ const c = hex.replace("#","").match(/../g).map(h=>parseInt(h,16)/255)
  .map(v=>v<=0.04045? v/12.92 : Math.pow((v+0.055)/1.055,2.4));
  return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]; }
function contrast(a,b){ const [l1,l2]=[lum(a),lum(b)].sort((x,y)=>y-x); return (l1+0.05)/(l2+0.05); }

const pages = fs.readdirSync(PUB).filter(f=>f.endsWith(".html")).sort();
console.log("enumerated pages: " + pages.length + " in " + PUB);

let checks = 0, passes = 0;
const fails = [];
function check(page, name, ok, detail){
  checks++;
  if (ok) { passes++; }
  else fails.push(page + " :: " + name + (detail ? " — " + detail : ""));
}

for (const f of pages){
  const raw = fs.readFileSync(path.join(PUB,f), "utf8");
  const noComments = raw.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

  // 1. Boilerplate custody
  check(f, "doctype", /^<!doctype html>/i.test(raw.trim()));
  check(f, "lang=en", /<html lang="en">/.test(raw));
  check(f, "charset", /<meta charset="utf-8">/.test(raw));
  check(f, "viewport", /<meta name="viewport"/.test(raw));
  check(f, "title carries site name", /<title>[^<]*The Crosswalk[^<]*<\/title>/.test(raw));
  check(f, "eyebrow present", /The Crosswalk ·/.test(raw));
  check(f, "live region (aria)", /aria-live="polite"|role="status"/.test(raw) || !/addEventListener/.test(noComments), "interactive page needs a live region");
  check(f, "footer honesty line", /no account, no tracking/.test(raw));

  // 2. Name custody: the old project name must not appear anywhere
  check(f, "no legacy name", !/Code Crosswalk/.test(raw), "says 'Code Crosswalk' (renamed to 'The Crosswalk' 2026-07-13)");

  // 3. Token semantics: parse :root, compute contrast for every declared color token (property, not blacklist)
  const rootM = raw.match(/:root\{([^}]*)\}/);
  check(f, ":root tokens present", !!rootM);
  if (rootM){
    const tok = {};
    for (const m of rootM[1].matchAll(/--([a-z2]+)\s*:\s*(#[0-9a-fA-F]{6})/g)) tok[m[1]] = m[2];
    const grounds = ["bg","panel","panel2"].filter(g=>tok[g]);
    check(f, "grounds declared", grounds.length === 3, "needs --bg, --panel, --panel2");
    const textTokens = Object.keys(tok).filter(k=>!["bg","panel","panel2","line"].includes(k));
    for (const t of textTokens){
      // every non-ground, non-border token is text-bearing somewhere: must hold 4.5:1 on panel grounds
      const worst = Math.min(...["panel","panel2"].filter(g=>tok[g]).map(g=>contrast(tok[t], tok[g])));
      check(f, "text token --"+t+" >=4.5:1 on panels", worst >= 4.5, worst.toFixed(2)+":1");
    }
    if (tok.line){
      const worstLine = Math.min(...grounds.map(g=>contrast(tok.line, tok[g])));
      check(f, "border token --line >=3:1 (WCAG 1.4.11)", worstLine >= 3, worstLine.toFixed(2)+":1");
    }
  }

  // 4. Determinism custody: no runtime nondeterminism in shipped pages
  check(f, "no Math.random", !/Math\.random\s*\(/.test(noComments));
  check(f, "no Date.now / new Date", !/Date\.now\s*\(|new Date\s*\(/.test(noComments));

  // 5. Dual-audience custody: any page that listens to the user must expose a documented fixture API
  if (/addEventListener/.test(noComments)){
    check(f, "fixture API doc comment", /Fixture API/.test(raw), "interactive page without an agent-facing API");
    check(f, "fixture API exposed on window", /window\.[A-Z]+\s*=/.test(noComments));
  }

  // 6. Link custody: every relative Crosswalk link resolves to a real file in public/
  // (matches both plain href="..." and href=\"...\" inside JS strings — the escaped form hid a dead link once)
  for (const m of raw.matchAll(/href=\\?"(Crosswalk-[^"\\]+\.html)\\?"/g)){
    check(f, "link resolves: " + m[1], fs.existsSync(path.join(PUB, m[1])), "dead link");
  }
}

// 7. Data custody (project root) — the human pole's sourced data
try {
  const cards = JSON.parse(fs.readFileSync(path.join(DIR,"cards-v0.1-draft.json"),"utf8"));
  check("cards-v0.1-draft.json","parses",true);
  for (const c of cards.cards){
    check("cards-v0.1-draft.json","card "+c.id+" status SHIP", c._status==="SHIP", c._status);
    check("cards-v0.1-draft.json","card "+c.id+" learn-time sourced", !!(c.learn_time && c.learn_time.source_url));
    check("cards-v0.1-draft.json","card "+c.id+" example sourced", !!(c.example && c.example.source_url));
  }
} catch(e){ check("cards-v0.1-draft.json","parses",false,e.message); }
try {
  const ev = JSON.parse(fs.readFileSync(path.join(DIR,"route-evidence-v0.json"),"utf8"));
  check("route-evidence-v0.json","parses",true);
  let n=0, fetched=0;
  for (const s of ev.sweeps) for (const fd of s.findings){ n++; if (fd.fetched===true) fetched++; }
  check("route-evidence-v0.json","all findings fetched ("+fetched+"/"+n+")", fetched===n);
} catch(e){ check("route-evidence-v0.json","parses",false,e.message); }

// --- publication hygiene: no local-machine identity in the publishable tree ---------------
// Semantic classes, not a blacklist (2026-07-17 privacy sweep): absolute filesystem paths,
// user directories, e-mail addresses. Regexes are assembled from fragments so this gate
// file itself contains no matchable literal. Scope: every git-tracked file.
try {
  const { execSync } = require("child_process");
  const tracked = execSync("git ls-files", { cwd: DIR, stdio: ["ignore","pipe","pipe"] })
    .toString().trim().split(/\r?\n/).filter(Boolean);
  const BS = "\\" + "\\";
  const HYG = [
    { name: "absolute drive path to a user directory",
      re: new RegExp("[A-Za-z]:(" + BS + "|/)+" + "(Us" + "ers|ho" + "me)", "i") },
    { name: "posix user-directory path",
      re: new RegExp("(/Us" + "ers/|/ho" + "me/|App" + "Da" + "ta)") },
    { name: "e-mail address",
      re: new RegExp("[a-z0-9._%+-]+" + "@" + "[a-z0-9.-]+" + "\\.[a-z]{2,}", "i") },
  ];
  for (const h of HYG){
    const offenders = tracked.filter(f => {
      try { return h.re.test(fs.readFileSync(path.join(DIR, f), "utf8")); } catch(e){ return false; }
    });
    check("hygiene", "no " + h.name + " in any of " + tracked.length + " tracked files",
          offenders.length === 0, offenders.join(", "));
  }
} catch(e){ check("hygiene", "publication sweep ran", false, e.message || "failed"); }

console.log("checks: " + passes + "/" + checks + " hold");
if (fails.length){
  console.log("FAIL — " + fails.length + " custody break(s):");
  for (const x of fails) console.log("  ✗ " + x);
  process.exit(1);
}
console.log("GREEN — chain of custody holds across every human page and data file.");
process.exit(0);
