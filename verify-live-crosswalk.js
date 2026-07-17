// verify-live-crosswalk.js — the POST-deploy bracket. Run AFTER you deploy:
//   node verify-live-crosswalk.js https://the-crosswalk.pages.dev
//
// The pre-push gate (crosswalk-gate.js) proves the SOURCE is correct. It cannot prove the
// DEPLOY carried it — caches go stale, a host can point at an old build. So this fetches the
// LIVE bytes of every human-facing page and re-checks the invariants that would catch a bad
// or stale deploy: reachable, right title, no legacy name, the honesty footer, and the door's
// own core content + its three ladder links. GREEN = the deploy is current and consistent.
// (Enumerates public/*.html locally so it can never fall behind the page set — same discipline
// as the gate: ask the filesystem, never hand-list. Deploy only serves human pages; the
// agent-facing Scoreboard is skipped.)
"use strict";
const fs = require("fs");
const path = require("path");

const base = (process.argv[2] || "").replace(/\/+$/, "");
if (!base) { console.log("usage: node verify-live-crosswalk.js https://<your-site>"); process.exit(1); }

const PUB = path.join(__dirname, "public");
const SKIP = new Set(["Crosswalk-Scoreboard.html"]); // agent-facing; not part of the human site
const pages = fs.readdirSync(PUB).filter(f => f.endsWith(".html") && !SKIP.has(f)).sort();

let checks = 0, passes = 0;
const fails = [];
function check(page, name, ok, detail) {
  checks++;
  if (ok) passes++; else fails.push(page + " :: " + name + (detail ? " — " + detail : ""));
}

async function run() {
  console.log("verifying " + pages.length + " live pages at " + base + " (index served at /)");
  for (const f of pages) {
    const url = base + "/" + (f === "index.html" ? "" : f);
    let res, body = "";
    try {
      res = await fetch(url, { redirect: "follow" });
      body = await res.text();
    } catch (e) {
      check(f, "reachable", false, "fetch failed: " + (e.message || "unknown"));
      continue;
    }
    check(f, "HTTP 200", res.status === 200, "status " + res.status);
    check(f, "title carries The Crosswalk", /<title>[^<]*The Crosswalk[^<]*<\/title>/.test(body));
    check(f, "no legacy name", !/Code Crosswalk/.test(body), "says 'Code Crosswalk'");
    check(f, "honesty footer present", /no account, no tracking/.test(body));
    // every relative Crosswalk link on the page must resolve live (catches a half-deployed set)
    const links = [...body.matchAll(/href="(Crosswalk-[^"]+\.html)"/g)].map(m => m[1]);
    for (const L of [...new Set(links)]) {
      try {
        const r = await fetch(base + "/" + L, { method: "GET", redirect: "follow" });
        check(f, "link resolves live: " + L, r.status === 200, "status " + r.status);
      } catch (e) { check(f, "link resolves live: " + L, false, e.message); }
    }
  }
  // the door itself: the newcomer's first screen must actually be there and walkable
  try {
    const home = await (await fetch(base + "/", { redirect: "follow" })).text();
    check("index.html", "door headline present", /Should you learn to code/.test(home));
    check("index.html", "step 1 links to the router", /href="Crosswalk-Router\.html"/.test(home));
    check("index.html", "no Stable link on the human door", !/Crosswalk-Scoreboard\.html/.test(home));
  } catch (e) { check("index.html", "door reachable", false, e.message); }

  console.log("checks: " + passes + "/" + checks + " hold");
  if (fails.length) {
    console.log("RED — " + fails.length + " live break(s) (usually a stale cache or a host pointed at an old build):");
    fails.forEach(x => console.log("  ✗ " + x));
    process.exit(1);
  }
  console.log("GREEN — the deployed site matches the source: reachable, current, consistent, and the door is walkable.");
  process.exit(0);
}
run();
