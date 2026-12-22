/* Shared by every page under /xmas/: the rules (XMAS, and XM²AS for purists), the court's film rulings,
   and the furniture (bulbs, the light string, the hero tiles, snow). */
(() => {
"use strict";

// XMAS = the four basic tests. Purists also need the Man Himself, which counts the M twice: XM²AS.
// Key "2" is that second M.
const CRIT = {
  X: { w: "eXistential", t: "Christmas is threatened", d: "Real jeopardy: something could ruin Christmas, for one child or the whole planet. A burnt sprout does not count." },
  M: { w: "Mentioned", t: "Someone says “Christmas”", d: "Someone says “Christmas” out loud, by name. Hanukkah and Kwanzaa are great too; they just need their own court." },
  A: { w: "At Christmas", t: "Set at Christmas", d: "It happens at or around Christmas, and the big finish does too. A tree in the corner of one scene is not enough." },
  S: { w: "Saved", t: "Christmas is saved", d: "Actually saved. The threat is beaten and Christmas goes ahead. Snow optional, but strongly recommended." },
  2: { w: "The Man Himself", t: "Santa is in it (purists only)", d: "For the purists. The real Santa, on screen. Not a bloke in a suit. (Yes, “man”. We tried every other M. Apologies to Mrs Claus.)", purist: true },
};
const KEYS = ["X", "M", "A", "S", "2"];
const BASE = ["X", "M", "A", "S"];
const label = k => k === "2" ? "M²" : k;

// c = tests passed. Evidence per lit bulb: j = the threat (X), m = who says “Christmas” (M), a = when it is set (A),
// v = how it is saved (S), s = the Santa ruling (M²); f = why it is a sprout. Checked against plot summaries, 2026-12-21.
const FILMS = [
  // ---- XM²AS: all five ----
  { t: "Miracle on 34th Street", y: 1947, c: "XMAS2",
    j: "Kris Kringle is locked up in Bellevue for the crime of saying he's Santa, and a court has to decide if he's mad.",
    v: "The Post Office delivers sacks of letters addressed to “Santa Claus” to the courthouse. The Post Office is never wrong. Case dismissed.",
    a: "From the Macy's Thanksgiving parade to Christmas Day. Thanksgiving is the warm-up act.",
    m: "Susan tells Kris what she wants for Christmas: a house, out of a magazine. Modest.",
    s: "Kris Kringle. A court has ruled on this, and this court doesn't overrule other courts. Professional courtesy." },
  { t: "Santa Claus Conquers the Martians", y: 1964, c: "XMAS2",
    j: "Martians kidnap Santa because their children watch too much Earth TV. So nobody on Earth gets any presents.",
    v: "Dropo, the Martian nobody listens to, becomes Mars's Santa, and the real one is sent home. Everybody wins, especially the props budget.",
    a: "Christmas, at the North Pole and then on Mars, which looks a lot like a film set.",
    m: "Christmas is the Martians' entire plan. It's not a good plan.",
    s: "Kidnapped, flown to Mars, and still laughing. Nothing gets to this man." },
  { t: "Ernest Saves Christmas", y: 1988, c: "XMAS2",
    j: "Santa has to hand the job over before Christmas Eve, and he's been arrested. In Florida.",
    v: "Ernest flies the sleigh, badly, and the new Santa takes over just in time. Ernest is not asked to fly it again.",
    a: "The days up to Christmas Eve, in Orlando. It snows in Orlando. That's how strong Christmas magic is.",
    m: "Santa's deadline is 7pm on Christmas Eve, and the whole film counts down to it. Tick tock, Ernest.",
    s: "Santa is the one in the cell. Not his finest week." },
  { t: "The Nightmare Before Christmas", y: 1993, c: "XMAS2",
    j: "Jack Skellington kidnaps “Sandy Claws” and delivers shrunken heads in his place. The children of the world: not thrilled.",
    v: "Jack rescues Santa from Oogie Boogie, Santa tidies up, and Halloween Town gets snow as a thank-you.",
    a: "Halloween, then Christmas. It's both. Argue about that one at your own house.",
    m: "Jack discovers Christmas Town and spends a whole song asking “What's this?”. It's Christmas, Jack.",
    s: "Sandy Claws counts. The court isn't fussy about names, only about the beard." },
  { t: "The Santa Clause", y: 1994, c: "XMAS2",
    j: "Santa falls off Scott Calvin's roof on Christmas Eve with the night's deliveries still to do. Scott did shout at him.",
    v: "Scott puts on the suit, finishes the round and becomes Santa. Always read the small print.",
    a: "Christmas Eve, then a year of very fast beard growth up to the next one.",
    m: "Scott reads Charlie “The Night Before Christmas”, shortly before the reindeer-sized interruption.",
    s: "Two Santas, one roof. Only one of them used the ladder." },
  { t: "Miracle on 34th Street", y: 1994, c: "XMAS2",
    j: "Kris is framed and taken to court: prove he's Santa or get locked up. No pressure.",
    v: "“In God We Trust”, says the dollar bill, so the judge rules that Santa exists. Legally binding. Show this to anyone who argues.",
    a: "From the Thanksgiving parade to Christmas morning.",
    m: "Susan's Christmas wish: a dad, a house and a baby brother. Kris goes for all three. Overachiever.",
    s: "Richard Attenborough, and a judge says he's real. See above: legally binding." },
  { t: "The Santa Clause 2", y: 2002, c: "XMAS2",
    j: "Scott has to get married by Christmas Eve or lose the job, and a plastic Santa takes over the North Pole. Two terrible ideas at once.",
    v: "The real Santa comes back, deposes Toy Santa and marries Carol. Plastic never wins.",
    a: "The run-up to Christmas Eve. Tight schedule for a wedding.",
    m: "At the staff Christmas party, Scott gives everyone the present they wanted as a child. Best Secret Santa ever.",
    s: "Also a toy Santa. The real one wins." },
  { t: "Elf", y: 2003, c: "XMAS2",
    j: "Santa's sleigh crashes in Central Park because New York hasn't got enough Christmas spirit. New York, honestly.",
    v: "New York sings, and the sleigh takes off. Peer pressure, but festive.",
    a: "Christmas in New York.",
    m: "“The best way to spread Christmas cheer is singing loud for all to hear.” Please don't try this at bedtime.",
    s: "Ed Asner. “SANTA! I know him!”" },
  { t: "The Polar Express", y: 2004, c: "XMAS2",
    j: "A boy is losing his belief. No belief, no bell, no Christmas for him. That's a lot riding on one bell.",
    v: "He hears the bell, and keeps hearing it for the rest of his life. Lucky him.",
    a: "Christmas Eve, 1950s Michigan, to Christmas morning.",
    m: "Santa leaves wishing everyone a Merry Christmas. It's literally his job.",
    s: "At the North Pole, handing out the first gift of Christmas to a very large crowd of elves." },
  { t: "Fred Claus", y: 2007, c: "XMAS2",
    j: "An efficiency expert can shut the North Pole down after three strikes, and Santa has put his back out. Management consultants: the real villains.",
    v: "Fred does the deliveries himself, and every child goes on the nice list. Every child. Even that one.",
    a: "The run-up to Christmas, at the North Pole.",
    m: "Fred argues that every child deserves a present at Christmas, naughty or not. Children everywhere agree.",
    s: "Paul Giamatti is Santa. Vince Vaughn is his brother. Families are complicated." },
  { t: "Arthur Christmas", y: 2011, c: "XMAS2",
    j: "One present has been missed: Gwen's bike. Officially an “acceptable error”. Not acceptable to Gwen.",
    v: "Arthur gets it to her before she wakes, with Grandsanta and a sleigh that belongs in a museum.",
    a: "Christmas Eve into Christmas morning.",
    m: "Grandsanta grumbles that Christmas has gone too modern. Grandpas, eh.",
    s: "Three generations of them. One of them won't stop mentioning the old days." },
  { t: "Get Santa", y: 2014, c: "XMAS2",
    j: "Santa crash-lands in London and ends up in prison days before Christmas. London does that to people.",
    v: "He's broken out in time and the reindeer are rounded up. Christmas, back on schedule.",
    a: "A few days before Christmas, in London.",
    m: "Santa takes off wishing everyone a Merry Christmas. Prison hasn't changed him.",
    s: "Jim Broadbent, in prison, learning the ropes." },
  { t: "The Christmas Chronicles", y: 2018, c: "XMAS2",
    j: "Two kids crash Santa's sleigh on Christmas Eve, and he loses his hat, his bag and his reindeer. Kids, eh.",
    v: "The elves fix the sleigh, Teddy drives, Kate throws the presents, and the last one lands just before sunrise. Cutting it fine.",
    a: "Christmas Eve, from Lowell to Chicago.",
    m: "Santa warns that if Christmas spirit keeps falling, the night will go wrong. It does. Immediately.",
    s: "Kurt Russell, who also sings a song in a jail cell. As you do." },
  { t: "Klaus", y: 2019, c: "XMAS2",
    j: "Smeerensburg's feuding families try to wreck the toy deliveries, and Jesper's scheme comes out. (He was only in it for the letters.)",
    v: "The children get their toys, the feud ends and a legend starts. Nice work, postie.",
    a: "Christmas Eve in Smeerensburg, the grumpiest town in fiction.",
    m: "Jesper begs Klaus to make more toys in time for Christmas. Klaus is not keen on deadlines.",
    s: "Where he came from, and how he got there. Even Santa has an origin story now." },
  { t: "The Christmas Chronicles 2", y: 2020, c: "XMAS2",
    j: "Belsnickel steals the Christmas Star that powers Santa's village, and it gets smashed. Nobody likes a Belsnickel.",
    v: "Kate puts a new star on the tree and the village lights up again. Turning it off and on again: works every time.",
    a: "Christmas, from Cancún to the North Pole. Some of it on a beach, which feels wrong.",
    m: "Kate does not want to spend Christmas in Cancún, and says so. Loudly.",
    s: "Kurt Russell again, and Goldie Hawn as Mrs Claus. Still no third M." },
  { t: "A Boy Called Christmas", y: 2021, c: "XMAS2",
    j: "Christmas hasn't been invented yet, and the boy who's going to invent it has been sentenced to be eaten by a troll.",
    v: "Nikolas escapes, the elves make toys, and on Christmas Eve he and the King leave presents at every house. The first time ever. No pressure.",
    a: "Christmas Eve, twice: Aunt Ruth tells the story on one, and the story ends on one.",
    m: "On Christmas Eve, Aunt Ruth sits three children down and tells them a Christmas story. They interrupt. A lot.",
    s: "Nikolas, the boy who becomes Father Christmas. The children work it out before the end. So will yours." },
  { t: "Violent Night", y: 2022, c: "XMAS2",
    j: "Mercenaries take a family hostage on Christmas Eve, not knowing Santa is already in the house. Big mistake.",
    v: "The naughty list gets a lot shorter, very fast. Trudy gets her Christmas. (Rated 15. This one is for the grown-ups.)",
    a: "Christmas Eve in Greenwich, Connecticut, in a very big house.",
    m: "Their leader calls himself “Scrooge” because he hates Christmas, and explains why at length.",
    s: "David Harbour, with a sledgehammer, and he gets his old Viking war hammer, Skullcrusher, back at the end. Santa has a past." },
  { t: "Red One", y: 2024, c: "XMAS2",
    j: "Santa is kidnapped from the North Pole on Christmas Eve. His security team has some explaining to do.",
    v: "Santa recovers, seals the witch Grýla in a snow globe, and does his Christmas Eve run anyway. Shake well.",
    a: "Christmas Eve.",
    m: "Callum, head of Santa's security, means this to be his last Christmas run. Some last week.",
    s: "J.K. Simmons, who does a lot of push-ups. Santa is in very good shape." },
  { t: "That Christmas", y: 2024, c: "XMAS2",
    j: "A blizzard on Christmas Eve: Danny's dad can't get there, the McNutts' parents end up in a car off a bridge, and little Evie goes missing. Bit much, weather.",
    v: "The town gets Farmer Yirrell to haul the car home, the lighthouse finds Evie (hiding with turkeys, at Christmas, brave), and Ms Trapper comes to Christmas dinner.",
    a: "Christmas Eve to Boxing Day, in snowed-in Wellington-on-Sea.",
    m: "Danny nearly misses his cue in the school Christmas play. He was looking at Sam. We've all been there.",
    s: "Brian Cox, with a talking reindeer. He leaves Charlie's stocking empty, then changes his mind. Even Santa gets it wrong sometimes." },

  // ---- XMAS: the four basics ----
  { t: "It's a Wonderful Life", y: 1946, c: "XMAS",
    j: "$8,000 is missing and George Bailey is on a bridge on Christmas Eve. Much darker than the title lets on.",
    v: "Bedford Falls passes the hat. Every time a bell rings…",
    a: "Christmas Eve 1945, Bedford Falls.",
    m: "George runs through town shouting “Merry Christmas!” at everything, including the Building and Loan. He's had a day.",
    s: "No Santa. Clarence is an angel (second class). Wings pending." },
  { t: "White Christmas", y: 1954, c: "XMAS",
    j: "The General's Vermont inn is empty, there's no snow, and he's going under. Also, no snow. Did we mention the snow?",
    v: "The old division turns up on Christmas Eve, and so does the snow. Right on cue. Showbiz.",
    a: "Christmas Eve 1944, then Christmas at a Vermont inn.",
    m: "Everyone sings “White Christmas”. Twice. It's the title, they had to.",
    s: "Lots of Santa suits in the finale. All costumes. The court checked." },
  { t: "A Christmas Story", y: 1983, c: "XMAS",
    j: "The neighbours' dogs eat the turkey, and Ralphie will shoot his eye out. Everyone keeps telling him.",
    v: "Christmas dinner at a Chinese restaurant, and the Red Ryder BB gun. His eye survives. Just.",
    a: "The run-up to Christmas, 1940s Indiana.",
    m: "The narrator: “Christmas was on its way. Lovely, glorious, beautiful Christmas…” He's quite keen.",
    s: "A department-store Santa boots Ralphie down a slide. Not him. The real one would never." },
  { t: "Die Hard", y: 1988, c: "XMAS",
    j: "Hans Gruber takes over the Nakatomi Christmas party. Worst office party ever, and that includes yours.",
    v: "John and Holly are reunited and “Let It Snow” plays over the credits. Case closed. Yes, Die Hard is a Christmas film. Show them this page.",
    a: "Christmas Eve, at the Nakatomi Christmas party.",
    m: "Hans: “It's Christmas, Theo. It's the time of miracles.” Even the baddie knows.",
    s: "“Now I have a machine gun. Ho-ho-ho.” A dead terrorist in a Santa hat doesn't count. Nice try." },
  { t: "Scrooged", y: 1988, c: "XMAS",
    j: "Frank Cross is ruining Christmas for his staff, his family and a live TV audience. Impressive range.",
    v: "He's redeemed live on air and everyone sings. The ratings must have been huge.",
    a: "23 December to Christmas Eve, with a live TV Christmas Carol.",
    m: "Frank's improvised Christmas Eve speech to viewers, live on air. Nobody approved this.",
    s: "There's a Santa in the opening film-within-a-film. Terrorists attack his workshop. TV, eh." },
  { t: "National Lampoon's Christmas Vacation", y: 1989, c: "XMAS",
    j: "No bonus, a squirrel in the tree, a burning tree and a kidnapped boss. A normal family Christmas.",
    v: "The boss brings the bonuses back, the SWAT team stays, and everyone sings the national anthem at a flaming sleigh.",
    a: "The run-up to Christmas, outside Chicago.",
    m: "Clark promises “the hap-hap-happiest Christmas since Bing Crosby tap-danced with Danny Kaye”. Bold.",
    s: "The kids think they see Santa. Clark says it's the Christmas Star. It's the sewage works. Magical." },
  { t: "Home Alone", y: 1990, c: "XMAS",
    j: "Kevin is home alone at Christmas and the Wet Bandits want the house. His family noticed. Eventually. On a plane.",
    v: "Mum gets home on Christmas morning, and the rest of the family aren't far behind. Kevin pretends he wasn't worried.",
    a: "The days before Christmas, to Christmas morning.",
    m: "Kevin asks a Santa to bring his family back for Christmas. Then he goes home and booby-traps the house.",
    s: "Kevin talks to a Santa impersonator. Completely different thing." },
  { t: "Die Hard 2", y: 1990, c: "XMAS",
    j: "Terrorists take over Dulles Airport in Christmas week, with Holly's plane circling overhead. Same guy, same wife, same time of year. What are the odds?",
    v: "McClane lights a trail of fuel and the planes land by its light. Do not try this at home, or at an airport.",
    a: "Christmas week, Dulles Airport, in the snow.",
    m: "McClane wishes for one normal Christmas: eggnog, a tree, a little turkey. He does not get one.",
    s: "No Santa. Plenty of snow. Plenty of everything." },
  { t: "Home Alone 2: Lost in New York", y: 1992, c: "XMAS",
    j: "The same two burglars (they never learn) plan to rob Duncan's Toy Chest of its Christmas Eve takings, meant for the children's hospital.",
    v: "Kevin saves the money, the pigeon lady gets her turtle dove, and the burglars get a lot of bricks.",
    a: "Christmas Eve in New York, to Christmas morning.",
    m: "Mr Duncan tells Kevin the shop's Christmas takings go to the children's hospital. Kevin has a plan. Kevin always has a plan.",
    s: "Not even a bloke in a suit this time." },
  { t: "The Muppet Christmas Carol", y: 1992, c: "XMAS",
    j: "Scrooge's Christmas is ruining everybody else's, and Tiny Tim's chair may soon be empty. Tissues ready.",
    v: "Scrooge buys the biggest turkey in London, and Tiny Tim does not die. Phew.",
    a: "Christmas Eve and Christmas Day, Victorian London.",
    m: "Fred invites his uncle to Christmas dinner. Scrooge says no, and humbug.",
    s: "The Ghost of Christmas Present has the beard and the laugh. Still not Santa. Narrated by Gonzo, which is better." },
  { t: "Jingle All the Way", y: 1996, c: "XMAS",
    j: "Every Turbo-Man doll in the city has sold out, it's Christmas Eve, and Dad promised. Classic Dad.",
    v: "Dad ends up as Turbo-Man at the parade and saves Jamie, who gives the doll away: his dad's the real Turbo-Man. Aww.",
    a: "23 December and Christmas Eve, Minneapolis.",
    m: "Liz asks Howard what he got her for Christmas. He forgot. Classic Dad again.",
    s: "A whole warehouse of fake Santas, and they have a fight. Not one of them is real." },
  { t: "How the Grinch Stole Christmas", y: 2000, c: "XMAS",
    j: "The Grinch takes every present and decoration in Whoville. And the roast beast.",
    v: "His heart grows three sizes and he carves the roast beast. Medically worrying, festively correct.",
    a: "Christmas in Whoville.",
    m: "Cindy Lou's dad reminds Whoville that Christmas isn't about presents. Nobody wants to hear that in December.",
    s: "A Grinch in a Santa suit is still a Grinch. Green is not the new red." },
  { t: "Christmas with the Kranks", y: 2004, c: "XMAS",
    j: "The Kranks skip Christmas for a cruise, then their daughter says she's coming home for it. Tomorrow.",
    v: "The whole street, who they've been avoiding all month, throws together a Christmas Eve party for them anyway.",
    a: "Thanksgiving to Christmas Eve.",
    m: "Luther's plan, out loud: “skip Christmas”. Bold. Wrong, but bold.",
    s: "No Santa. One Frosty, briefly, on the roof." },
  { t: "Nativity!", y: 2009, c: "XMAS",
    j: "Mr Maddens has told the whole town that Hollywood is coming to the school nativity. It isn't. Never fib to Coventry.",
    v: "The nativity is a triumph, and Hollywood turns up after all. Fibbing rewarded. Don't tell the children.",
    a: "The Christmas term, Coventry.",
    m: "Mr Maddens has hated Christmas since he was dumped at it, and makes sure everyone knows.",
    s: "No Santa. One baby Jesus, played by a doll." },
  { t: "Office Christmas Party", y: 2016, c: "XMAS",
    j: "Carol will shut the branch, and cancel the Christmas party, unless they land a $14 million client. Ruthless.",
    v: "The party wrecks the office and the city's internet, and Tracey's fix for the internet saves the branch. Rated 15, for reasons.",
    a: "The office Christmas party, in a Chicago blizzard.",
    m: "Carol cancels the Christmas party. Clay throws it anyway. Bigger.",
    s: "No Santa. Lots of eggnog." },
  { t: "The Grinch", y: 2018, c: "XMAS",
    j: "The Grinch steals Christmas from Whoville. (Fred the reindeer has a family to get home to, so Max the dog pulls the sleigh. Give Max a medal.)",
    v: "Cindy Lou's wish is for her mum, and the Grinch comes to dinner. He brings everything back first. Manners.",
    a: "Christmas in Whoville.",
    m: "The Whos sing “Welcome Christmas”. Quite a lot.",
    s: "Same Grinch, same suit, same ruling. Still green." },

  // ---- Sprouts (bench: true): maybe a Christmas tradition, not a Christmas film ----
  { t: "The Great Escape", y: 1963, c: "", bench: true,
    f: "Fails all four. It's on telly every Christmas, which makes it a tradition, not a Christmas film. The only party is the Fourth of July." },
  { t: "Trading Places", y: 1983, c: "XMA", bench: true,
    j: "Louis hits rock bottom at Christmas, in a filthy Santa suit, eating salmon through the beard.",
    f: "Fails S. Christmas is where everything goes wrong. It gets put right on New Year's Eve, which is a different holiday. Check a calendar.",
    a: "Christmas in Philadelphia, then New Year's Eve.",
    m: "The Duke & Duke Christmas party, where Louis plants the drugs." },
  { t: "Gremlins", y: 1984, c: "XMA", bench: true,
    j: "Gremlins tear up Kingston Falls on Christmas Eve. There were three rules. Three.",
    f: "Fails S. The town survives but Christmas doesn't. Kate's story about her dad and the chimney settles it, and ruins it for everyone.",
    a: "Christmas in Kingston Falls.",
    m: "Billy's dad goes looking for a Christmas present and comes home with a mogwai. Should have got socks." },
  { t: "Santa Claus: The Movie", y: 1985, c: "XMA2", bench: true,
    j: "Patch's flying lollipops upstage Santa's toys on Christmas Eve and leave him heartbroken, and B.Z. plans a “Christmas II” with candy canes that explode.",
    f: "Fails S. Christmas Eve belongs to B.Z.'s lollipops and Santa is left heartbroken. He saves the day in January, which is starting the New Year well, not saving Christmas. So close, Santa.",
    a: "Centuries of Christmas Eves, then one more in New York.",
    m: "B.Z. plans “Christmas II”: a second Christmas in March. The sequel nobody asked for.",
    s: "David Huddleston is Santa, and Dudley Moore is Patch the elf." },
  { t: "Lethal Weapon", y: 1987, c: "MA", bench: true,
    f: "Fails X and S. Jingle Bell Rock over the opening credits, but nobody's Christmas is ever at stake. Tinsel isn't a plot.",
    a: "Christmas in LA; it ends with Christmas dinner.",
    m: "“Jingle Bell Rock” over the opening credits, and Christmas dinner at the Murtaughs'." },
  { t: "Edward Scissorhands", y: 1990, c: "MA", bench: true,
    f: "Fails X and S. He makes it snow, which is lovely, but the danger is to Edward, not to Christmas. Heartbreaking. Still not Christmas.",
    a: "Christmas in the suburbs, the year Edward makes it snow.",
    m: "The Boggses' Christmas party, where it all goes wrong." },
  { t: "Batman Returns", y: 1992, c: "XMA", bench: true,
    j: "The Penguin and Catwoman turn Gotham's Christmas-tree lighting into a kidnapping.",
    f: "Fails S. Gotham is saved, sort of. Christmas is mostly on fire. Batman doesn't do Christmas.",
    a: "Christmas in Gotham.",
    m: "Max Shreck hosts Gotham's Christmas-tree lighting. It goes about as well as you'd expect." },
  { t: "Harry Potter and the Philosopher's Stone", y: 2001, c: "M", bench: true,
    f: "Fails X, A and S. A lovely Christmas in the middle, but nothing threatens it, and the big finish comes at the end of the school year. That's a school year, not a Christmas. Nice cloak, though.",
    m: "Harry and Ron spend Christmas at Hogwarts, and Harry wakes up to presents, including an invisibility cloak. Best Christmas present in the whole court record." },
  { t: "Love Actually", y: 2003, c: "MA", bench: true,
    f: "Fails X and S. Nobody's Christmas is in danger, just a few marriages and one doorstep. Cue cards are not a threat to Christmas.",
    a: "The five weeks before Christmas, in London.",
    m: "Billy Mack's “Christmas Is All Around”, the Christmas number one. It's terrible. On purpose." },
  { t: "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe", y: 2005, c: "XMS2", bench: true,
    j: "The White Witch has made Narnia always winter and never Christmas. All of the cold, none of the presents. The worst deal in fiction.",
    f: "Fails A. The real Father Christmas turns up and Christmas comes back, but the big finish is a battle long after it. The climax decides. So close. Have some Turkish delight.",
    m: "Always winter, never Christmas: that's the Witch's whole thing, and everyone in Narnia knows it.",
    v: "Father Christmas gets through, which means the Witch's magic is slipping, and the thaw is coming.",
    s: "Father Christmas, sleigh and all. Hands out a sword, a bow and a dagger. Not the usual stocking fillers." },
  { t: "The Holiday", y: 2006, c: "MA", bench: true,
    f: "Fails X and S. Lovely, but the jeopardy is romantic and Christmas is never at risk. Swapping houses is not a threat to Christmas.",
    a: "Christmas to New Year.",
    m: "Jasper's engagement is announced at the office Christmas party. Ouch." },
  { t: "Rise of the Guardians", y: 2012, c: "XMS2", bench: true,
    j: "Pitch Black wants children to stop believing.",
    v: "Jamie keeps believing, the other children follow, and Pitch is dragged away by his own nightmares.",
    f: "Fails A. It has the best Santa in film, with NAUGHTY and NICE tattoos, but the climax is at Easter. The Easter Bunny wins this round.",
    m: "North, the Guardian of Christmas, rallies the others.",
    s: "North is Santa: Russian accent, swords, and NAUGHTY and NICE tattooed on his arms." },
  { t: "Frozen", y: 2013, c: "", bench: true,
    f: "Fails all four. Christmas isn't threatened, mentioned, celebrated or saved. It's just cold. Cold is not Christmas. Let it go." },
  { t: "Iron Man 3", y: 2013, c: "MA", bench: true,
    f: "Fails X and S. Christmas is set dressing, plus one giant inflatable rabbit. Tony is in danger. Christmas is fine.",
    a: "Christmas in Malibu and snowy Tennessee.",
    m: "Tony's Christmas present for Pepper: a giant stuffed rabbit. She did not ask for a giant stuffed rabbit." },
  { t: "Krampus", y: 2015, c: "XMA", bench: true,
    j: "Max stops believing and Krampus comes for the family.",
    f: "Fails S. Christmas is not saved. Watch the last shot. Actually, maybe don't.",
    a: "Three days before Christmas.",
    m: "Max yells that he hates his family, and Christmas. Krampus was listening." },
  { t: "The Star", y: 2017, c: "XAS", bench: true,
    j: "Herod sends a hunter and his dogs after the baby. If they get to him, there's no first Christmas and no Christmases ever.",
    f: "Fails M. Nobody says “Christmas”, because it hasn't been invented yet. Technically the most Christmassy film ever made, and the court still can't let it in. Rules are rules.",
    a: "The first Christmas. You can't get more at Christmas than that.",
    v: "Bo the donkey saves the day, the baby is born in the stable, and everybody comes to see him. Christmas will follow in due course." },
  { t: "Spirited", y: 2022, c: "MA", bench: true,
    f: "Fails X and S. Ghosts, big songs and one man who needs fixing, but Christmas itself is never in danger. One man's soul is not Christmas. Ask Scrooge.",
    a: "The run-up to Christmas, now. The ghosts work to a deadline.",
    m: "The songs alone: “That Christmas Morning Feelin'”, “Bringin' Back Christmas”. Fine. It's mentioned." },
  { t: "The Holdovers", y: 2023, c: "MA", bench: true,
    f: "Fails X and S. A sad Christmas, a better New Year, and nobody saves anything. Wonderful film. Not a Christmas film.",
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
const VERDICT = { xmas: "XMAS", sq: "XM²AS", bench: "Sprout" };
// A sprout's stamp gives off a whiff. Three wavy lines rising from it (CSS .miasma in xmas.css).
const MIASMA = '<span class="miasma" aria-hidden="true"><i></i><i></i><i></i></span>';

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

/* ---- A sagging string of fairy lights: XMASXMAS, both Ms flipping between plain M and the purists' sparkling M² ---- */
const SPELL = ["X", "M", "A", "S", "X", "M", "A", "S"];
const WORDS = [[0, 4], [4, 8]];
function wire(host) {
  if (!host) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let chase = 0, flip = 0;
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
    clearInterval(flip);
    const ms = lamps.filter(l => l.dataset.k === "M");
    const square = on => ms.forEach(l => {
      l.dataset.k = on ? "2" : "M";
      l.title = `${label(l.dataset.k)}: ${CRIT[l.dataset.k].w}${on ? " (purists only)" : ""}`;
    });
    if (reduce.matches) { square(false); return; }
    let sq = false;
    flip = setInterval(() => square(sq = !sq), 3000);   // XMAS ⇄ XM²AS, both Ms together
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
      const base = caption.querySelector("[data-base]");
      if (!base.hasAttribute("data-keep")) base.hidden = sq;   // data-keep: the base line stays and the purists' line joins it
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
    const n = Math.round(Math.min(90, W * H / 16000));   // a dusting, not a blizzard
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

window.XMAS = { CRIT, KEYS, BASE, FILMS, lists, VERDICT, MIASMA, label, $, esc, bulb, word, ears, HAT, wire, mnemonic, snow };
})();
