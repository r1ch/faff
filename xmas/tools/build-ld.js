#!/usr/bin/env node
// Rewrites the JSON-LD film lists in xmas/index.html (between <!--LD--> markers) from FILMS. Run after changing FILMS.
process.chdir(require("path").resolve(__dirname, ".."));
const fs=require("fs");global.window={};global.document={};global.matchMedia=()=>({matches:false});
eval(fs.readFileSync("xmas.js","utf8"));const {FILMS}=window.XMAS;
let s=fs.readFileSync("index.html","utf8");
const tag='<!--LD--><script type="application/ld+json">';
const a=s.indexOf(tag)+tag.length, b=s.indexOf("</script><!--/LD-->");
const ld=JSON.parse(s.slice(a,b));
const items=fl=>fl.slice().sort((x,y)=>x.y-y.y).map((f,i)=>({"@type":"ListItem",position:i+1,item:{"@type":"Movie",name:f.t,dateCreated:String(f.y)}}));
const ml=ld["@graph"][1].mainEntity;
for(const [L,fl] of [[ml[0],FILMS.filter(f=>f.xmas)],[ml[1],FILMS.filter(f=>f.sq)]]){L.itemListElement=items(fl);L.numberOfItems=fl.length;}
fs.writeFileSync("index.html",s.slice(0,a)+JSON.stringify(ld)+s.slice(b));
console.log(ml[0].numberOfItems,ml[1].numberOfItems,FILMS.filter(f=>f.bench).length);
