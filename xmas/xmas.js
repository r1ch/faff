/* Shared by every page under /xmas/: the rules (XMAS, and XM²AS for purists), the court's film rulings,
   and the furniture (bulbs, the light string, the hero tiles, snow). */
(() => {
"use strict";

// XMAS = the four basic tests. Purists also need the Man Himself, which counts the M twice: XM²AS.
// Key "2" is that second M.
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

// c = tests passed. Evidence per lit bulb: j = the threat (X), m = who says “Christmas” (M), a = when it is set (A),
// v = how it is saved (S), s = the Santa ruling (M²); f = why it is on the bench. Checked against plot summaries, 2026-12-21.
const FILMS = [
  // ---- XM²AS: all five ----
  { t: "Miracle on 34th Street", y: 1947, c: "XMAS2",
    j: "Kris Kringle is committed to Bellevue and a court has to decide whether he's sane.",
    v: "The Post Office delivers sacks of letters to “Santa Claus” at the courthouse. Case dismissed: he's real.",
    a: "From the Macy's Thanksgiving Day parade to Christmas Day.",
    m: "Susan tells Kris what she wants for Christmas: a house, from a magazine.",
    s: "Kris Kringle. The court has ruled on this, so this court won't argue." },
  { t: "Santa Claus Conquers the Martians", y: 1964, c: "XMAS2",
    j: "Martians kidnap Santa to cheer up their children, so nobody's delivering presents on Earth.",
    v: "Dropo is made Mars's Santa, and the Martian king sends the real one home.",
    a: "Christmas, at the North Pole and then on Mars.",
    m: "Christmas is the Martians' whole plan: their children have been watching Santa on Earth TV.",
    s: "Kidnapped, on Mars, and still jolly about it." },
  { t: "Ernest Saves Christmas", y: 1988, c: "XMAS2",
    j: "Santa has to hand over to a successor before Christmas Eve, and he's been arrested.",
    v: "Ernest flies the sleigh and the new Santa takes over just in time.",
    a: "The days up to Christmas Eve, in Orlando. It snows.",
    m: "Santa's deadline is 7pm on Christmas Eve, and the film counts down to it.",
    s: "Santa is the one in the cell." },
  { t: "The Nightmare Before Christmas", y: 1993, c: "XMAS2",
    j: "Jack Skellington kidnaps “Sandy Claws” and delivers shrunken heads in his place.",
    v: "Jack rescues Santa from Oogie Boogie; Santa puts things right and sends snow to Halloween Town.",
    a: "Halloween, then Christmas.",
    m: "Jack discovers Christmas Town, and the whole of Halloween Town tries to work out what Christmas is.",
    s: "Sandy Claws counts. The court isn't fussy about names." },
  { t: "The Santa Clause", y: 1994, c: "XMAS2",
    j: "Santa falls off Scott Calvin's roof on Christmas Eve with the night's deliveries still to do.",
    v: "Scott puts on the suit, finishes the round and becomes Santa.",
    a: "Christmas Eve, then the year up to the next one.",
    m: "Scott reads Charlie “The Night Before Christmas”, then a reindeer-sized interruption.",
    s: "Two Santas, one roof." },
  { t: "Miracle on 34th Street", y: 1994, c: "XMAS2",
    j: "Kris is framed and taken to court to prove he's Santa or be locked up.",
    v: "“In God We Trust”: the judge rules that Santa exists.",
    a: "From the Thanksgiving parade to Christmas morning.",
    m: "Susan tells Kris her Christmas wish: a dad, a house and a baby brother.",
    s: "Richard Attenborough, and he is real." },
  { t: "The Santa Clause 2", y: 2002, c: "XMAS2",
    j: "Scott has to marry by Christmas Eve or lose the job, and a plastic replacement Santa takes over the North Pole.",
    v: "The real Santa comes back, deposes Toy Santa and marries Carol.",
    a: "The run-up to Christmas Eve.",
    m: "At the faculty Christmas party, Scott gives everyone their childhood dream present.",
    s: "Also a toy Santa. The real one wins." },
  { t: "Elf", y: 2003, c: "XMAS2",
    j: "Santa's sleigh crashes in Central Park because there isn't enough Christmas spirit to fly it.",
    v: "New York sings and the sleigh takes off.",
    a: "Christmas in New York.",
    m: "“The best way to spread Christmas cheer is singing loud for all to hear.”",
    s: "Ed Asner. “SANTA! I know him!”" },
  { t: "The Polar Express", y: 2004, c: "XMAS2",
    j: "A boy is losing his belief. No belief, no bell, and no Christmas for him.",
    v: "He hears the bell, and keeps hearing it for the rest of his life.",
    a: "Christmas Eve, 1950s Michigan, to Christmas morning.",
    m: "Santa leaves wishing everyone a Merry Christmas.",
    s: "At the North Pole, with the first gift of Christmas." },
  { t: "Fred Claus", y: 2007, c: "XMAS2",
    j: "An efficiency expert has three strikes to shut down the North Pole, and Santa's put his back out.",
    v: "Fred makes the deliveries himself, and every child is on the nice list.",
    a: "The run-up to Christmas, at the North Pole.",
    m: "Fred argues every child deserves a gift on Christmas, naughty or not.",
    s: "Paul Giamatti is Santa. Vince Vaughn is his brother." },
  { t: "Arthur Christmas", y: 2011, c: "XMAS2",
    j: "One present, Gwen's bike, has been missed. Officially it's an acceptable error.",
    v: "Arthur gets it to her before she wakes, with the help of Grandsanta and an old sleigh.",
    a: "Christmas Eve into Christmas morning.",
    m: "Grandsanta grumbles that Christmas has gone too modern.",
    s: "Three generations of them." },
  { t: "Get Santa", y: 2014, c: "XMAS2",
    j: "Santa crash-lands in London and ends up in prison days before Christmas.",
    v: "He's broken out in time and the reindeer are rounded up.",
    a: "A few days before Christmas, in London.",
    m: "Santa takes off wishing everyone a Merry Christmas.",
    s: "Jim Broadbent, in prison, learning the ropes." },
  { t: "The Christmas Chronicles", y: 2018, c: "XMAS2",
    j: "Two kids crash Santa's sleigh on Christmas Eve, and he loses his hat, his bag and his reindeer.",
    v: "The elves fix the sleigh, Teddy drives, Kate throws the presents, and the last one lands just before sunrise.",
    a: "Christmas Eve, from Lowell to Chicago.",
    m: "Santa warns that if Christmas spirit keeps falling, the night will go wrong. It does.",
    s: "Kurt Russell, who also sings in a jail." },
  { t: "Klaus", y: 2019, c: "XMAS2",
    j: "Smeerensburg's feuding families try to wreck the toy deliveries, and Jesper's scheme comes out.",
    v: "The children get their toys, the feud ends and a legend starts.",
    a: "Christmas Eve in Smeerensburg.",
    m: "Jesper begs Klaus to make more toys in time for Christmas.",
    s: "Where he came from, and how he got there." },
  { t: "The Christmas Chronicles 2", y: 2020, c: "XMAS2",
    j: "Belsnickel steals the Christmas Star that powers Santa's village, and it gets smashed.",
    v: "Kate puts a new star on the tree and the village lights up again.",
    a: "Christmas, from Cancún to the North Pole.",
    m: "Kate does not want to spend Christmas in Cancún, and says so.",
    s: "Kurt Russell again, and Goldie Hawn as Mrs Claus." },
  { t: "Violent Night", y: 2022, c: "XMAS2",
    j: "Mercenaries take a family hostage on Christmas Eve while Santa is in the house.",
    v: "A lot of tinsel, a lot of naughty-listers. Trudy gets her Christmas.",
    a: "Christmas Eve in Greenwich, Connecticut.",
    m: "“Scrooge”, the mercenaries' leader, hates Christmas, and explains why.",
    s: "David Harbour. He fights with a sledgehammer, and gets his old Viking war hammer, Skullcrusher, back at the end." },
  { t: "Red One", y: 2024, c: "XMAS2",
    j: "Santa is kidnapped from the North Pole on Christmas Eve.",
    v: "Santa recovers, seals the witch Grýla in a snow globe, and does his Christmas Eve run.",
    a: "Christmas Eve.",
    m: "Callum, head of Santa's security, means this to be his last Christmas run.",
    s: "J.K. Simmons, in very good shape." },
  { t: "That Christmas", y: 2024, c: "XMAS2",
    j: "A blizzard on Christmas Eve: Danny's dad can't get there, the McNutts' parents are stuck in a car off a bridge, and little Evie goes missing.",
    v: "The town gets Farmer Yirrell to haul the car home, the lighthouse finds Evie, and Ms Trapper comes to Christmas dinner.",
    a: "Christmas Eve to Boxing Day, in snowed-in Wellington-on-Sea.",
    m: "Danny nearly misses his cue in the school Christmas play. He was looking at Sam.",
    s: "Brian Cox, with a talking reindeer. He leaves Charlie's stocking empty, then changes his mind." },

  // ---- XMAS: the four basics ----
  { t: "It's a Wonderful Life", y: 1946, c: "XMAS",
    j: "$8,000 is missing and George Bailey is on a bridge on Christmas Eve.",
    v: "Bedford Falls passes the hat. Every time a bell rings…",
    a: "Christmas Eve 1945, Bedford Falls.",
    m: "George runs through town shouting “Merry Christmas!” at everything, including the Building and Loan.",
    s: "No Santa. Clarence is an angel (second class)." },
  { t: "White Christmas", y: 1954, c: "XMAS",
    j: "The General's Vermont inn is empty, there's no snow and he's going under.",
    v: "The old division turns up on Christmas Eve, and so does the snow.",
    a: "Christmas Eve 1944, then Christmas at a Vermont inn.",
    m: "Everyone sings “White Christmas”. Twice.",
    s: "Lots of Santa suits in the finale. All costumes." },
  { t: "A Christmas Story", y: 1983, c: "XMAS",
    j: "The Bumpus hounds eat the turkey, and Ralphie will shoot his eye out.",
    v: "Chinese turkey, Fa-ra-ra-ra-ra, and the Red Ryder BB gun.",
    a: "The run-up to Christmas, 1940s Indiana.",
    m: "The narrator: “Christmas was on its way. Lovely, glorious, beautiful Christmas…”",
    s: "A department-store Santa kicks Ralphie down a slide. Not him." },
  { t: "Die Hard", y: 1988, c: "XMAS",
    j: "Hans Gruber takes over the Nakatomi Christmas party.",
    v: "John and Holly are reunited. Let It Snow plays over the credits.",
    a: "Christmas Eve, at the Nakatomi Christmas party.",
    m: "Hans: “It's Christmas, Theo. It's the time of miracles.”",
    s: "“Now I have a machine gun. Ho-ho-ho.” A dead terrorist in a Santa hat doesn't count." },
  { t: "Scrooged", y: 1988, c: "XMAS",
    j: "Frank Cross is ruining Christmas for his staff, his family and a live TV audience.",
    v: "He's redeemed live on air and everyone sings.",
    a: "23 December to Christmas Eve, with a live TV Christmas Carol.",
    m: "Frank's improvised Christmas Eve speech to viewers, live on air.",
    s: "There's a Santa in the opening film-within-a-film. It's under attack." },
  { t: "National Lampoon's Christmas Vacation", y: 1989, c: "XMAS",
    j: "No bonus, a squirrel in the tree, a burning tree and a kidnapped boss.",
    v: "Frank reinstates the bonuses, the SWAT team stays, and everyone sings the national anthem at a flaming sleigh.",
    a: "The run-up to Christmas, outside Chicago.",
    m: "Clark promises “the hap-hap-happiest Christmas since Bing Crosby tap-danced with Danny Kaye”.",
    s: "The kids think they see Santa. Clark says it's the Christmas Star. It's the sewage plant." },
  { t: "Home Alone", y: 1990, c: "XMAS",
    j: "Kevin is home alone on Christmas Eve and the Wet Bandits want the house.",
    v: "Mum gets home on Christmas morning. The family isn't far behind.",
    a: "The days before Christmas, to Christmas morning.",
    m: "Kevin asks a Santa to bring his family back for Christmas.",
    s: "Kevin talks to a Santa impersonator. That's different." },
  { t: "Die Hard 2", y: 1990, c: "XMAS",
    j: "Terrorists take over Dulles Airport in Christmas week, with Holly's plane circling overhead.",
    v: "McClane lights a fuel trail and the planes land by its light.",
    a: "Christmas week, Dulles Airport, in the snow.",
    m: "McClane wishes for one normal Christmas: eggnog, a tree, a little turkey.",
    s: "No Santa. Plenty of snow." },
  { t: "Home Alone 2: Lost in New York", y: 1992, c: "XMAS",
    j: "The Sticky Bandits plan to rob Duncan's Toy Chest of its Christmas Eve takings for the children's hospital.",
    v: "Kevin saves the money, and the pigeon lady gets her turtle dove.",
    a: "Christmas Eve in New York, to Christmas morning.",
    m: "Mr Duncan tells Kevin the store's Christmas takings go to the children's hospital.",
    s: "Not even a helper this time." },
  { t: "The Muppet Christmas Carol", y: 1992, c: "XMAS",
    j: "Scrooge's Christmas is ruining everybody's, and Tiny Tim's chair may soon be empty.",
    v: "Scrooge buys the biggest turkey, and Tiny Tim does not die.",
    a: "Christmas Eve and Christmas Day, Victorian London.",
    m: "Fred invites his uncle to Christmas dinner. Scrooge says no.",
    s: "The Ghost of Christmas Present has the beard. He's still not Santa." },
  { t: "Jingle All the Way", y: 1996, c: "XMAS",
    j: "Every Turbo-Man doll in the city has sold out on Christmas Eve.",
    v: "Dad ends up as Turbo-Man at the parade and saves Jamie, who gives the doll away: his dad is the real Turbo-Man.",
    a: "23 December and Christmas Eve, Minneapolis.",
    m: "Liz asks Howard what he got her for Christmas. He forgot.",
    s: "A whole warehouse of fake Santas, and they fight." },
  { t: "How the Grinch Stole Christmas", y: 2000, c: "XMAS",
    j: "The Grinch takes every present and decoration in Whoville.",
    v: "His heart grows three sizes and he carves the roast beast.",
    a: "Christmas in Whoville.",
    m: "Cindy Lou's dad reminds Whoville that Christmas isn't about presents.",
    s: "A Grinch in a Santa suit is still a Grinch." },
  { t: "Christmas with the Kranks", y: 2004, c: "XMAS",
    j: "The Kranks skip Christmas, then their daughter says she's coming home for it.",
    v: "The whole street throws together a Christmas Eve party for them.",
    a: "Thanksgiving to Christmas Eve.",
    m: "Luther's plan: “skip Christmas”.",
    s: "No Santa. One Frosty, briefly on the roof." },
  { t: "Nativity!", y: 2009, c: "XMAS",
    j: "Mr Maddens has told the town that Hollywood is coming to the school nativity. It isn't.",
    v: "The nativity is a triumph, and Hollywood turns up after all.",
    a: "The Christmas term, Coventry.",
    m: "Mr Maddens has hated Christmas since he was dumped at it, and makes that clear.",
    s: "No Santa. One baby Jesus." },
  { t: "Office Christmas Party", y: 2016, c: "XMAS",
    j: "Carol will shut the branch, and cancel the Christmas party, unless they land a $14 million client.",
    v: "The party wrecks the office and the city's internet, and Tracey's fix for the internet saves the branch.",
    a: "The office Christmas party, in a Chicago blizzard.",
    m: "Carol cancels the Christmas party. Clay throws it anyway.",
    s: "No Santa. Lots of eggnog." },
  { t: "The Grinch", y: 2018, c: "XMAS",
    j: "The Grinch steals Christmas from Whoville. (Fred the reindeer goes home to his family, so Max pulls the sleigh.)",
    v: "Cindy Lou's wish is for her mum, and the Grinch comes to dinner.",
    a: "Christmas in Whoville.",
    m: "The Whos sing “Welcome Christmas”.",
    s: "Same Grinch, same suit, same ruling." },

  // ---- The Bench ----
  { t: "Trading Places", y: 1983, c: "XMA", bench: true,
    j: "Louis hits rock bottom at Christmas, in a filthy Santa suit.",
    f: "Fails S. Christmas is where things go wrong. They get put right on New Year's Eve, which is a different holiday.",
    a: "Christmas in Philadelphia, then New Year's Eve.",
    m: "The Duke & Duke Christmas party, where Louis plants the drugs." },
  { t: "Gremlins", y: 1984, c: "XMA", bench: true,
    j: "Gremlins tear up Kingston Falls on Christmas Eve.",
    f: "Fails S. The town survives but Christmas doesn't. Kate's story about her dad and the chimney settles it.",
    a: "Christmas in Kingston Falls.",
    m: "Billy's dad goes looking for a Christmas present, and finds a mogwai." },
  { t: "Santa Claus: The Movie", y: 1985, c: "XMA2", bench: true,
    j: "Patch's flying lollipops upstage Santa's toys on Christmas Eve and leave him heartbroken, and B.Z. plans a “Christmas II” with candy canes that explode.",
    f: "Fails S. Christmas Eve belongs to B.Z.'s lollipops and Santa is left heartbroken. He saves the day in January, which is starting the New Year well, not saving Christmas.",
    a: "Centuries of Christmas Eves, then one more in New York.",
    m: "B.Z. plans “Christmas II”: a second Christmas in March, with candy canes.",
    s: "David Huddleston is Santa, and Dudley Moore is Patch the elf." },
  { t: "Lethal Weapon", y: 1987, c: "MA", bench: true,
    f: "Fails X and S. Jingle Bell Rock over the opening credits, but nobody's Christmas is ever at stake.",
    a: "Christmas in LA; it ends with Christmas dinner.",
    m: "“Jingle Bell Rock” over the opening credits, and Christmas dinner at the Murtaughs'." },
  { t: "Edward Scissorhands", y: 1990, c: "MA", bench: true,
    f: "Fails X and S. It makes the snow, and the danger is to Edward, not to Christmas. Heartbreaking all the same.",
    a: "Christmas in the suburbs, the year Edward makes it snow.",
    m: "The Boggses' Christmas party, where it all goes wrong." },
  { t: "Batman Returns", y: 1992, c: "XMA", bench: true,
    j: "The Penguin and Catwoman turn Gotham's Christmas-tree lighting into a kidnapping.",
    f: "Fails S. Gotham is saved, sort of. Christmas is mostly on fire.",
    a: "Christmas in Gotham.",
    m: "Max Shreck hosts Gotham's Christmas-tree lighting." },
  { t: "Love Actually", y: 2003, c: "MA", bench: true,
    f: "Fails X and S. Nobody's Christmas is in danger, just a few marriages and one doorstep.",
    a: "The five weeks before Christmas, in London.",
    m: "Billy Mack's “Christmas Is All Around”, the Christmas number one." },
  { t: "The Holiday", y: 2006, c: "MA", bench: true,
    f: "Fails X and S. Lovely, but the jeopardy is romantic and Christmas is never at risk.",
    a: "Christmas to New Year.",
    m: "Jasper's engagement is announced at the office Christmas party." },
  { t: "Rise of the Guardians", y: 2012, c: "XMS2", bench: true,
    j: "Pitch Black wants children to stop believing.",
    v: "Jamie keeps believing, the other children follow, and Pitch is dragged away by his own nightmares.",
    f: "Fails A. It has the best Santa in film, with NAUGHTY and NICE tattoos, but the climax is at Easter.",
    m: "North, the Guardian of Christmas, rallies the others.",
    s: "North is Santa: Russian accent, swords, and NAUGHTY and NICE tattooed on his arms." },
  { t: "Iron Man 3", y: 2013, c: "MA", bench: true,
    f: "Fails X and S. Christmas is set dressing, plus one giant inflatable rabbit.",
    a: "Christmas in Malibu and snowy Tennessee.",
    m: "Tony's Christmas present for Pepper: a giant stuffed rabbit." },
  { t: "Krampus", y: 2015, c: "XMA", bench: true,
    j: "Max stops believing and Krampus comes for the family.",
    f: "Fails S. Christmas is not saved. Watch the last shot.",
    a: "Three days before Christmas.",
    m: "Max yells that he hates his family, and Christmas." },
  { t: "The Holdovers", y: 2023, c: "MA", bench: true,
    f: "Fails X and S. A sad Christmas, a better New Year, and nobody saves it. Wonderful, though.",
    a: "Christmas 1970, at an emptied boarding school.",
    m: "Lydia invites them to her Christmas Eve party." },
];

// Little ears: someone in the film says (or shows) that Santa isn't real. A parent may want to know.
// back = the film wins the belief back by the end.
const LITTLE_EARS = {
  "Miracle on 34th Street|1947": { back: true, n: "Susan's mum has raised her not to believe in fairy tales, Santa included, and asks Kris to tell her “the truth”. The whole film changes their minds." },
  "Miracle on 34th Street|1994": { back: true, n: "Susan's mum has raised her not to believe in Santa. The court case, and Kris, put that right." },
  "The Santa Clause|1994": { back: true, n: "Charlie's mum and stepdad tell him Santa isn't real. They come round." },
  "The Santa Clause 2|2002": { back: true, n: "Carol tells Scott her parents made her stop believing, after other children told her Santa wasn't real. She believes by the end." },
  "National Lampoon's Christmas Vacation|1989": { back: true, n: "Cousin Eddie's kids, Rocky and Ruby Sue, say they doubt Santa exists. Clark quietly buys them presents, and they think they see him at the end." },
  "Elf|2003": { back: true, n: "Buddy loudly unmasks a shopping-centre Santa in front of a queue of children (“You sit on a throne of lies!”). The real one turns up later." },
  "The Polar Express|2004": { back: true, n: "It's about a boy who is starting to doubt Santa. He's won back, but the ending says his parents can't hear the bell, and his sister and friends stop hearing it as they grow up." },
  "The Christmas Chronicles|2018": { back: true, n: "Teddy, a teenager, has stopped believing and only humours his little sister's plan to catch Santa on camera. Santa proves him wrong." },
  "Klaus|2019": { back: true, n: "Shows the legend being started by a postman and a toymaker, which may prompt questions. The ending keeps the magic." },
  "Gremlins|1984": { back: false, n: "Kate explains how she found out there's no Santa Claus: her dad went missing on Christmas Eve and was found in the chimney, in a Santa suit. Not pulled back. At all." },
  "Rise of the Guardians|2012": { back: true, n: "The villain's plan is to make children stop believing, and for a while it works on all but one. Pulled back." },
  "Krampus|2015": { back: false, n: "Max's family mock his letter to Santa and he stops believing. It does not go well." },
};

// Anchor for each film: #die-hard-1988, #its-a-wonderful-life-1946 …
const slugify = (t, y) => t.toLowerCase().replace(/['’!.]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + y;

FILMS.forEach((f, i) => {
  f.id = i;
  f.slug = slugify(f.t, f.y);
  f.ears = LITTLE_EARS[`${f.t}|${f.y}`] || null;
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

// Any row of lights is always the four letters of XMAS. If the purists' rule applies, the one M sparkles (M²).
const word = (has, fail = () => "") =>
  BASE.map(k => k === "M" && has("2") ? bulb("2", true) : bulb(k, has(k), fail(k))).join("");

// The little-ears badge: a Santa hat with a question mark. Amber if the film wins the belief back, red if not.
const HAT = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 18.5C5 10 9.5 4.5 15.5 5c2.6.2 4 2.4 3.6 4.8-1.8-1.6-4.6-1.2-5.6 1.4L12 18.5z" fill="#e0414b"/><rect x="2" y="17" width="13" height="4.6" rx="2.3" fill="#f6efe1"/><circle cx="19.4" cy="10.6" r="2.3" fill="#f6efe1"/></svg>`;
const ears = (f, withText = false) => !f.ears ? "" :
  `<span class="ears ${f.ears.back ? "back" : "hard"}" title="Little ears: someone says Santa isn't real${f.ears.back ? ", but the film wins it back" : ", and it isn't pulled back"}">${HAT}<b>?</b>${withText ? `<em>Little ears</em>` : ""}</span>`;

/* ---- A sagging string of fairy lights: two XMASes, the second with the purists' sparkling M ---- */
const SPELL = ["X", "M", "A", "S", "X", "2", "A", "S"];
const WORDS = [[0, 4], [4, 8]];
function wire(host) {
  if (!host) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let chase = 0;
  const draw = () => {
    const w = host.clientWidth, h = 70;
    const n = w >= 8 * 34 ? 8 : 4;   // two whole words if they fit, else one
    const sag = 22;
    let html = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="M0 6 Q ${w / 2} ${6 + sag * 2} ${w} 6" fill="none" stroke="#2f3d39" stroke-width="2"/></svg>`;
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n, x = 16 + t * (w - 32), y = 6 + sag * 4 * t * (1 - t);
      html += `<span class="lamp" style="left:${x}px;top:${y - 2}px">${bulb(SPELL[i], true, Math.random() < .35 ? "twinkle" : "", `--d:${(Math.random() * 3.6).toFixed(2)}s`)}</span>`;
    }
    host.innerHTML = html;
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

/* ---- XMAS ⇄ XM²AS: the word never changes. For purists the M burns brighter and throws off a ² sparkle ---- */
function mnemonic(host, caption, { auto = true, period = 3600 } = {}) {
  if (!host) return null;
  host.innerHTML = BASE.map(k => `<div class="tile" data-k="${k}" aria-hidden="true"><span>${k}</span>${k === "M"
    ? '<em class="sq2">2</em><i class="gl g1">✦</i><i class="gl g2">✦</i><i class="gl g3">✦</i>' : ""}</div>`).join("");
  host.setAttribute("role", "button");
  host.setAttribute("tabindex", "0");
  let sq = false, timer = 0, visible = true;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  function render() {
    host.classList.toggle("sq", sq);
    if (caption) {
      caption.querySelector("[data-base]").hidden = sq;
      caption.querySelector("[data-sq]").hidden = !sq;
    }
    host.setAttribute("aria-label", sq
      ? "XMAS with the M burning brighter and a squared sparkle: XM squared AS, for purists. Press to show plain XMAS."
      : "XMAS: eXistential, Mentioned, At Christmas, Saved. Press to show the purists' version.");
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

window.XMAS = { CRIT, KEYS, BASE, FILMS, lists, VERDICT, label, $, esc, bulb, word, ears, HAT, wire, mnemonic, snow };
})();
