#!/usr/bin/env node
// Writes xmas/f/<slug>/index.html for every film: a page with its own Open Graph tags (link previews
// can't see #anchors) that forwards people straight to /xmas/#<slug>. Run from anywhere:
//   node xmas/tools/build-share.js        (then xmas/tools/build-share.sh renders the card images)
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
global.window = {}; global.document = {}; global.matchMedia = () => ({ matches: false });
eval(fs.readFileSync(path.join(root, "xmas.js"), "utf8"));
const { FILMS } = window.XMAS;
const V = process.argv[2] || "1";   // cache-buster for the card images
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const verdict = f => f.bench ? "a sprout (maybe a Christmas tradition, not a Christmas film)" : f.sq ? "XM²AS (a purist's Christmas film)" : "XMAS (a Christmas film)";
const short = s => s.length > 190 ? s.slice(0, 187).replace(/\s+\S*$/, "") + "…" : s;

for (const f of FILMS) {
  const url = `https://faffi.ng/xmas/f/${f.slug}/`;
  const img = `https://faffi.ng/xmas/f/${f.slug}/card.jpg?v=${V}`;
  const title = `${f.t} (${f.y}): ${f.bench ? "a sprout" : f.sq ? "XM²AS" : "XMAS"}`;
  const desc = short(`The court rules ${f.t} ${verdict(f)}. ${f.bench ? f.f : f.j}`);
  const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Is it a Christmas film?</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#0b1a17">
<meta property="og:type" content="article">
<meta property="og:site_name" content="faffi.ng">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${img}">
<meta property="og:image:secure_url" content="${img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(`${f.t} (${f.y}): the court's ruling, ${f.bench ? "a sprout" : f.sq ? "XM²AS" : "XMAS"}`)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<link rel="icon" href="/xmas/favicon.svg?v=1" type="image/svg+xml">
<meta http-equiv="refresh" content="0; url=/xmas/#${f.slug}">
<script>location.replace("/xmas/#${f.slug}");</script>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1a17;color:#f6efe1;font:16px system-ui,sans-serif}a{color:#e3b95a}</style>
</head>
<body><p>Taking you to the ruling on <a href="/xmas/#${f.slug}">${esc(f.t)} (${f.y})</a>…</p></body>
</html>
`;
  const dir = path.join(root, "f", f.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
}
// remove pages for films that no longer exist
for (const d of fs.readdirSync(path.join(root, "f"))) if (!FILMS.some(f => f.slug === d)) fs.rmSync(path.join(root, "f", d), { recursive: true });
fs.writeFileSync(path.join(__dirname, "slugs.txt"), FILMS.map(f => f.slug).join("\n") + "\n");
console.log(`${FILMS.length} share pages written`);
