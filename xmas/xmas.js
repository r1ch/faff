/* Shared by /xmas/ and /xmas/test/: the rules (XMAS, XM²AS), the films, and the furniture. */
(() => {
"use strict";

// XMAS = the four basic tests. Light M a second time (the Man Himself) and it's XMAS squared: XM²AS.
// Key "2" is the squared M.
const CRIT = {
  X: { w: "eXistential", t: "Christmas is threatened", d: "An existential threat: jeopardy that could ruin Christmas, for one person or for everyone." },
  M: { w: "Mentioned", t: "Someone says “Christmas”", d: "Mentioned out loud, by name. Not “the holidays”. Not “Yuletide”. Christmas." },
  A: { w: "At Christmas", t: "Set at Christmas", d: "It happens at or around Christmas, and the season matters to it." },
  S: { w: "Saved", t: "Christmas is saved", d: "Actually saved. The threat passes and Christmas goes ahead. Ideally with snow." },
  2: { w: "The Man Himself", t: "Santa is in it (purists only)", d: "For the purists. The real Santa, on screen. Not a bloke in a suit. (Yes, “man”. We tried every other M. Apologies to Mrs Claus.)", purist: true },
};
const KEYS = ["X", "M", "A", "S", "2"];
const BASE = ["X", "M", "A", "S"];
const label = k => k === "2" ? "M²" : k;

// c = tests passed. j = the threat (X), v = how it's saved (S), s = the Santa ruling (M²), f = why it's on the bench.
const FILMS = [
  // ---- XM²AS: all five ----
  { t: "Miracle on 34th Street", y: 1947, c: "XMAS2",
    j: "Kris Kringle is committed to Bellevue and a court has to decide whether he's sane.",
    v: "The Post Office delivers sacks of letters to “Santa Claus” at the courthouse. Case dismissed: he's real.",
    s: "Kris Kringle. The court has ruled on this, so this court won't argue." },
  { t: "Santa Claus Conquers the Martians", y: 1964, c: "XMAS2",
    j: "Martians kidnap Santa to cheer up their children, so nobody's delivering presents on Earth.",
    v: "Santa escapes, gets home in time, and Dropo stays behind as Mars's Santa.",
    s: "Kidnapped, on Mars, and still jolly about it." },
  { t: "Santa Claus: The Movie", y: 1985, c: "XMAS2",
    j: "Patch the elf leaves the North Pole and teams up with B.Z.'s toy company, whose toys are dangerous.",
    v: "Santa flies to the rescue, saves the children and brings Patch home.",
    s: "Dudley Moore plays the elf. David Huddleston is Santa." },
  { t: "Ernest Saves Christmas", y: 1988, c: "XMAS2",
    j: "Santa has to hand over to a successor before Christmas Eve, and he's been arrested.",
    v: "Ernest flies the sleigh and the new Santa takes over just in time.",
    s: "Santa is the one in the cell." },
  { t: "The Nightmare Before Christmas", y: 1993, c: "XMAS2",
    j: "Jack Skellington kidnaps “Sandy Claws” and delivers shrunken heads in his place.",
    v: "Santa escapes Oogie Boogie, puts things right and sends snow to Halloween Town.",
    s: "Sandy Claws counts. The court isn't fussy about names." },
  { t: "The Santa Clause", y: 1994, c: "XMAS2",
    j: "Santa falls off Scott Calvin's roof on Christmas Eve with the night's deliveries still to do.",
    v: "Scott puts on the suit, finishes the round and becomes Santa.",
    s: "Two Santas, one roof." },
  { t: "Miracle on 34th Street", y: 1994, c: "XMAS2",
    j: "Kris is framed and taken to court to prove he's Santa or be locked up.",
    v: "“In God We Trust”: the judge rules that Santa exists.",
    s: "Richard Attenborough, and he is real." },
  { t: "The Santa Clause 2", y: 2002, c: "XMAS2",
    j: "Scott has to marry by Christmas Eve or lose the job, and a plastic replacement Santa takes over the North Pole.",
    v: "The real Santa comes back, deposes Toy Santa and marries Carol.",
    s: "Also a toy Santa. The real one wins." },
  { t: "Elf", y: 2003, c: "XMAS2",
    j: "Santa's sleigh crashes in Central Park because there isn't enough Christmas spirit to fly it.",
    v: "New York sings and the sleigh takes off.",
    s: "Ed Asner. “SANTA! I know him!”" },
  { t: "The Polar Express", y: 2004, c: "XMAS2",
    j: "A boy is losing his belief. No belief, no bell, and no Christmas for him.",
    v: "He hears the bell, and keeps hearing it for the rest of his life.",
    s: "At the North Pole, with the first gift of Christmas." },
  { t: "Fred Claus", y: 2007, c: "XMAS2",
    j: "An efficiency expert has three strikes to shut down the North Pole.",
    v: "Fred makes the deliveries himself, and every child is on the nice list.",
    s: "Paul Giamatti is Santa. Vince Vaughn is his brother." },
  { t: "Arthur Christmas", y: 2011, c: "XMAS2",
    j: "One present, Gwen's bike, has been missed. Officially it's an acceptable error.",
    v: "Arthur gets it to her before she wakes, with the help of Grandsanta and an old sleigh.",
    s: "Three generations of them." },
  { t: "Get Santa", y: 2014, c: "XMAS2",
    j: "Santa crash-lands in London and ends up in prison days before Christmas.",
    v: "He's broken out in time and the reindeer are rounded up.",
    s: "Jim Broadbent, in prison, learning the ropes." },
  { t: "The Christmas Chronicles", y: 2018, c: "XMAS2",
    j: "Two kids crash Santa's sleigh on Christmas Eve, and he loses his hat, his bag and his reindeer.",
    v: "The Christmas spirit gets the sleigh into the air and the round is finished.",
    s: "Kurt Russell, who also sings in a jail." },
  { t: "Klaus", y: 2019, c: "XMAS2",
    j: "Smeerensburg's feuding families try to wreck the toy deliveries, and Jesper's scheme comes out.",
    v: "The children get their toys, the feud ends and a legend starts.",
    s: "Where he came from, and how he got there." },
  { t: "The Christmas Chronicles 2", y: 2020, c: "XMAS2",
    j: "Belsnickel goes after the Star of Bethlehem crystal that powers the North Pole.",
    v: "The star is restored and Christmas goes ahead.",
    s: "Kurt Russell again, and Goldie Hawn as Mrs Claus." },
  { t: "Violent Night", y: 2022, c: "XMAS2",
    j: "Mercenaries take a family hostage on Christmas Eve while Santa is in the house.",
    v: "A lot of tinsel, a lot of naughty-listers. Trudy gets her Christmas.",
    s: "David Harbour, with a sledgehammer called Skull-Crusher." },
  { t: "Red One", y: 2024, c: "XMAS2",
    j: "Santa, code name Red One, is kidnapped from the North Pole just before Christmas Eve.",
    v: "He's rescued and the presents go out on time.",
    s: "J.K. Simmons, in very good shape." },

  // ---- XMAS: the four basics ----
  { t: "It's a Wonderful Life", y: 1946, c: "XMAS",
    j: "$8,000 is missing and George Bailey is on a bridge on Christmas Eve.",
    v: "Bedford Falls passes the hat. Every time a bell rings…",
    s: "No Santa. Clarence is an angel (second class)." },
  { t: "White Christmas", y: 1954, c: "XMAS",
    j: "The General's Vermont inn is empty, there's no snow and he's going under.",
    v: "The old division turns up on Christmas Eve, and so does the snow.",
    s: "Lots of Santa suits in the finale. All costumes." },
  { t: "A Christmas Story", y: 1983, c: "XMAS",
    j: "The Bumpus hounds eat the turkey, and Ralphie will shoot his eye out.",
    v: "Chinese turkey, Fa-ra-ra-ra-ra, and the Red Ryder BB gun.",
    s: "A shopping-centre Santa kicks Ralphie down a slide. Not him." },
  { t: "Die Hard", y: 1988, c: "XMAS",
    j: "Hans Gruber takes over the Nakatomi Christmas party.",
    v: "John and Holly are reunited. Let It Snow plays over the credits.",
    s: "“Now I have a machine gun. Ho-ho-ho.” A dead terrorist in a Santa hat doesn't count." },
  { t: "Scrooged", y: 1988, c: "XMAS",
    j: "Frank Cross is ruining Christmas for his staff, his family and a live TV audience.",
    v: "He's redeemed live on air and everyone sings.",
    s: "There's a Santa in the opening film-within-a-film. It's under attack." },
  { t: "National Lampoon's Christmas Vacation", y: 1989, c: "XMAS",
    j: "No bonus, a squirrel in the tree, a burning tree and a kidnapped boss.",
    v: "The bonus is reinstated and the SWAT team stays for carols.",
    s: "Just a plastic sleigh, launched into orbit." },
  { t: "Home Alone", y: 1990, c: "XMAS",
    j: "Kevin is home alone on Christmas Eve and the Wet Bandits want the house.",
    v: "Mum gets home on Christmas morning. The family isn't far behind.",
    s: "Kevin talks to a Santa's helper. That's different." },
  { t: "Die Hard 2", y: 1990, c: "XMAS",
    j: "Terrorists seize Dulles Airport on Christmas Eve with Holly's plane circling overhead.",
    v: "McClane lights a fuel trail and the planes land by its light.",
    s: "No Santa. Plenty of snow." },
  { t: "Home Alone 2: Lost in New York", y: 1992, c: "XMAS",
    j: "The Sticky Bandits plan to rob Duncan's Toy Chest of its Christmas Eve takings for the children's hospital.",
    v: "Kevin saves the money, and the pigeon lady gets her turtle dove.",
    s: "Not even a helper this time." },
  { t: "The Muppet Christmas Carol", y: 1992, c: "XMAS",
    j: "Scrooge's Christmas is ruining everybody's, and Tiny Tim's chair may soon be empty.",
    v: "Scrooge buys the biggest turkey, and Tiny Tim does not die.",
    s: "The Ghost of Christmas Present has the beard. He's still not Santa." },
  { t: "Jingle All the Way", y: 1996, c: "XMAS",
    j: "Every Turbo-Man doll in the city has sold out on Christmas Eve.",
    v: "Dad becomes Turbo-Man at the parade and Jamie gets the doll.",
    s: "A whole warehouse of fake Santas, and they fight." },
  { t: "How the Grinch Stole Christmas", y: 2000, c: "XMAS",
    j: "The Grinch takes every present and decoration in Whoville.",
    v: "His heart grows three sizes and he carves the roast beast.",
    s: "A Grinch in a Santa suit is still a Grinch." },
  { t: "Christmas with the Kranks", y: 2004, c: "XMAS",
    j: "The Kranks skip Christmas, then their daughter says she's coming home for it.",
    v: "The whole street throws together a Christmas Eve party for them.",
    s: "There's a man with an umbrella who might be. The court needs more than “might”." },
  { t: "Nativity!", y: 2009, c: "XMAS",
    j: "Mr Maddens has told the town that Hollywood is coming to the school nativity. It isn't.",
    v: "The nativity is a triumph, and Hollywood turns up after all.",
    s: "No Santa. One baby Jesus." },
  { t: "Office Christmas Party", y: 2016, c: "XMAS",
    j: "The branch will close by Christmas unless they land one big client.",
    v: "The party gets out of hand and the branch survives.",
    s: "No Santa. Lots of eggnog." },
  { t: "The Grinch", y: 2018, c: "XMAS",
    j: "The Grinch steals Christmas from Whoville, again, with a reindeer called Fred.",
    v: "Cindy Lou's wish is for her mum, and the Grinch comes to dinner.",
    s: "Same Grinch, same suit, same ruling." },

  // ---- The Bench ----
  { t: "Trading Places", y: 1983, c: "XMA", bench: true,
    j: "Louis hits rock bottom at Christmas, in a filthy Santa suit.",
    f: "Fails S. Christmas is where things go wrong. They get put right on New Year's Eve, which is a different holiday." },
  { t: "Gremlins", y: 1984, c: "XMA", bench: true,
    j: "Gremlins tear up Kingston Falls on Christmas Eve.",
    f: "Fails S. The town survives but Christmas doesn't. Kate's story about her dad and the chimney settles it." },
  { t: "Lethal Weapon", y: 1987, c: "MA", bench: true,
    f: "Fails X and S. Jingle Bell Rock over the opening credits, but nobody's Christmas is ever at stake." },
  { t: "Edward Scissorhands", y: 1990, c: "MA", bench: true,
    f: "Fails X and S. It makes the snow, and the danger is to Edward, not to Christmas. Heartbreaking all the same." },
  { t: "Batman Returns", y: 1992, c: "XMA", bench: true,
    j: "The Penguin crashes the Gotham tree lighting.",
    f: "Fails S. Gotham is saved, sort of. Christmas is mostly on fire." },
  { t: "Love Actually", y: 2003, c: "MA", bench: true,
    f: "Fails X and S. Nobody's Christmas is in danger, just a few marriages and one doorstep." },
  { t: "The Holiday", y: 2006, c: "MA", bench: true,
    f: "Fails X and S. Lovely, but the jeopardy is romantic and Christmas is never at risk." },
  { t: "Rise of the Guardians", y: 2012, c: "XMS2", bench: true,
    j: "Pitch Black wants children to stop believing.",
    f: "Fails A. It has the best Santa in film, with NAUGHTY and NICE tattoos, but the climax is at Easter." },
  { t: "Iron Man 3", y: 2013, c: "MA", bench: true,
    f: "Fails X and S. Christmas is set dressing, plus one giant inflatable rabbit." },
  { t: "Krampus", y: 2015, c: "XMA", bench: true,
    j: "Max stops believing and Krampus comes for the family.",
    f: "Fails S. Christmas is not saved. Watch the last shot." },
  { t: "The Holdovers", y: 2023, c: "MA", bench: true,
    f: "Fails X and S. A sad Christmas, a better New Year, and nobody saves it. Wonderful, though." },
];

FILMS.forEach((f, i) => {
  f.id = i;
  f.has = k => f.c.includes(k);
  f.xmas = !f.bench && BASE.every(k => f.has(k));
  f.sq = f.xmas && f.has("2");
  f.verdict = f.bench ? "bench" : f.sq ? "sq" : "xmas";
});
const lists = {
  xmas: FILMS.filter(f => f.xmas),
  sq: FILMS.filter(f => f.sq),
  bench: FILMS.filter(f => f.bench),
};
const VERDICT = { xmas: "XMAS", sq: "XM²AS", bench: "Bench" };

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
// The purists' M² light is drawn as a plain M that sparkles brighter than the rest.
const bulb = (k, on, extra = "", style = "") =>
  `<span class="bulb ${on ? "on" : "off"} ${extra}" data-k="${k}"${style ? ` style="${style}"` : ""} title="${label(k)}: ${esc(CRIT[k].w)}${k === "2" ? " (purists only)" : ""}${on ? "" : " (no)"}"><i></i><b>${k === "2" ? "M" : k}</b></span>`;

/* ---- A sagging string of fairy lights spelling XMAS XM²AS XMAS XM²AS ---- */
const SPELL = ["X", "M", "A", "S", "X", "2", "A", "S", "X", "M", "A", "S", "X", "2", "A", "S"];
const WORDS = [[0, 4], [4, 8], [8, 12], [12, 16]];
function wire(host) {
  if (!host) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let chase = 0;
  const draw = () => {
    const w = host.clientWidth, h = 70;
    const n = [4, 8, 12, 16].filter(e => e * 34 <= w).pop() || 4;   // always stop on a whole word
    const sag = 22;
    let html = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="M0 6 Q ${w / 2} ${6 + sag * 2} ${w} 6" fill="none" stroke="#2f3d39" stroke-width="2"/></svg>`;
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n, x = 16 + t * (w - 32), y = 6 + sag * 4 * t * (1 - t);
      html += `<span class="lamp" style="left:${x}px;top:${y - 2}px">${bulb(SPELL[i], true, Math.random() < .35 ? "twinkle" : "", `--d:${(Math.random() * 3.6).toFixed(2)}s`)}</span>`;
    }
    host.innerHTML = html;
    host.setAttribute("aria-label", SPELL.slice(0, n).map(label).join(""));
    const lamps = [...host.querySelectorAll(".bulb")];
    const words = WORDS.filter(([, e]) => e <= n);
    clearInterval(chase);
    if (reduce.matches) return;
    let wi = 0;
    const step = () => {          // a glow runs along the string, one word at a time
      const [a, b] = words[wi++ % words.length];
      lamps.forEach((l, i) => l.classList.toggle("hl", i >= a && i < b));
    };
    step();
    chase = setInterval(step, 1500);
  };
  draw();
  let tm, lastW = innerWidth;
  addEventListener("resize", () => { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(tm); tm = setTimeout(draw, 120); });
}

/* ---- XMAS ⇄ XM²AS: the M copies itself, shrinks, and flies up to become the exponent ---- */
function mnemonic(host, caption, { auto = true, period = 3600 } = {}) {
  if (!host) return null;
  const POS = {
    base: { X: [.2, 0], M: [1.2, 0], A: [2.2, 0], S: [3.2, 0], 2: [1.2, 0] },
    sq:   { X: [0, 0], M: [1, 0], A: [2.4, 0], S: [3.4, 0], 2: [1.62, -.34] },
  };
  host.innerHTML = BASE.map(k => `<div class="tile" data-k="${k}" aria-hidden="true"><span>${k}</span></div>`).join("") +
    `<div class="tile sup" data-k="2" aria-hidden="true"><span>2</span></div>`;
  host.setAttribute("role", "button");
  host.setAttribute("tabindex", "0");
  const tiles = Object.fromEntries([...host.querySelectorAll(".tile")].map(t => [t.dataset.k, t]));
  let sq = false, timer = 0, visible = true;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  function render() {
    host.classList.toggle("sq", sq);
    const P = POS[sq ? "sq" : "base"];
    for (const k of KEYS) {
      const s = tiles[k].style, [x, y] = P[k];
      s.setProperty("--x", x);
      s.setProperty("--y", `calc(var(--t) * ${y})`);
      if (k === "2") {
        s.setProperty("--s", sq ? .5 : 1);
        s.opacity = sq ? 1 : 0;
        s.setProperty("--dl", sq ? ".25s" : "0s");
      } else s.setProperty("--dl", sq ? (k === "A" || k === "S" ? "0s" : ".05s") : (k === "A" || k === "S" ? ".35s" : ".3s"));
    }
    if (caption) {
      caption.querySelector("[data-base]").hidden = sq;
      caption.querySelector("[data-sq]").hidden = !sq;
    }
    host.setAttribute("aria-label", sq
      ? "XM squared AS: eXistential, Mentioned, At Christmas, Saved, and M again for the Man Himself. Press to show XMAS."
      : "XMAS: eXistential, Mentioned, At Christmas, Saved. Press to square the M.");
  }
  const set = v => { sq = v; render(); };
  const loop = () => {
    clearInterval(timer);
    if (auto && !reduce.matches && visible) timer = setInterval(() => set(!sq), period);
  };
  host.addEventListener("click", () => { set(!sq); loop(); });
  host.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); set(!sq); loop(); } });
  if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => { visible = en.isIntersecting; loop(); }).observe(host);
  render();
  if (auto && !reduce.matches) setTimeout(() => { set(true); loop(); }, 1600);
  return { set, get sq() { return sq; } };
}

/* ---- Snow ---- */
function snow() {
  const cv = $("#snow");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let W, H, dpr, flakes = [], raf = 0, last = 0;
  const mk = any => {
    const z = Math.random();
    return { x: Math.random() * W, y: any ? Math.random() * H : -10, r: .6 + z * 2.4, v: 12 + z * 42, a: .25 + z * .6, p: Math.random() * 6.28, w: .4 + Math.random() * 1.2 };
  };
  // Mobile browsers fire resize whenever the URL bar shows/hides on scroll. Only rebuild when the
  // canvas's real size changes, and keep the existing flakes, so the snow never jumps.
  function size() {
    const r = cv.getBoundingClientRect();
    const w = Math.round(r.width), h = Math.round(r.height), d = Math.min(2, devicePixelRatio || 1);
    if (w === W && h === H && d === dpr) return false;
    const first = !flakes.length;
    W = w; H = h; dpr = d;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(160, W * H / 9000));
    if (first) flakes = Array.from({ length: n }, () => mk(true));
    else {
      flakes.forEach(f => { if (f.x > W) f.x = Math.random() * W; });
      while (flakes.length < n) flakes.push(mk(true));
      flakes.length = n;
    }
    return true;
  }
  function paint(f, x, y, a) { ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(x, y, f.r, 0, 6.283); ctx.fillStyle = "#fff"; ctx.fill(); }
  function frame(t) {
    const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.v * dt; f.p += f.w * dt;
      if (f.y > H + 10) Object.assign(f, mk(false));
      paint(f, f.x + Math.sin(f.p) * 14 * f.r, f.y, f.a);
    }
    raf = requestAnimationFrame(frame);
  }
  function still() { ctx.clearRect(0, 0, W, H); for (const f of flakes) paint(f, f.x, f.y, f.a * .7); }
  function go() { cancelAnimationFrame(raf); if (reduce.matches) still(); else { last = performance.now(); raf = requestAnimationFrame(frame); } }
  size(); go();
  addEventListener("resize", () => { if (size() && reduce.matches) still(); });
  reduce.addEventListener?.("change", go);
  document.addEventListener("visibilitychange", () => document.hidden ? cancelAnimationFrame(raf) : go());
}

window.XMAS = { CRIT, KEYS, BASE, FILMS, lists, VERDICT, label, $, esc, bulb, wire, mnemonic, snow };
})();
