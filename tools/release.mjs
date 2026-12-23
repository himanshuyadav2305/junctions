// Runs on GitHub Actions. Decrypts the bank with the BANK_KEY secret and writes <out>/days.json
// containing only puzzles whose date has arrived in India (plus a 12-hour head start so they are
// live by midnight IST even when GitHub starts timed runs hours late), and the NAME and ROUTE of the next train for the "tomorrow" teaser.
// Usage: BANK_KEY="$(cat private.pem)" node tools/release.mjs _site
import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {privateDecrypt,createDecipheriv,constants} from "node:crypto";
const outDir=process.argv[2]||"_site";
const pem=process.env.BANK_KEY;
if(!pem){console.error("BANK_KEY secret is missing");process.exit(1)}
const enc=JSON.parse(readFileSync(new URL("bank.enc.json",import.meta.url)));
const key=privateDecrypt({key:pem,padding:constants.RSA_PKCS1_OAEP_PADDING,oaepHash:"sha256"},Buffer.from(enc.key,"base64"));
const d=createDecipheriv("aes-256-gcm",key,Buffer.from(enc.iv,"base64"));
d.setAuthTag(Buffer.from(enc.tag,"base64"));
const bank=JSON.parse(Buffer.concat([d.update(Buffer.from(enc.data,"base64")),d.final()]).toString("utf8"));
const IST=5.5*3600e3,HEAD=12*3600e3;
const ymd=ms=>new Date(ms).toISOString().slice(0,10);
const target=process.env.RELEASE_DATE||ymd(Date.now()+IST+HEAD);
const dayIdx=Math.round((Date.parse(target)-Date.parse(bank.start))/864e5); // 0 = first day
const n=Math.max(0,Math.min(bank.puzzles.length,dayIdx+1));
const days=bank.puzzles.slice(0,n);
const nx=bank.puzzles[n];
const payload={start:bank.start,days,next:nx?{t:nx.t,r:nx.r,...(nx.hi?{hi:{t:nx.hi.t,r:nx.hi.r}}:{})}:null};
// light encoding so released puzzles are not readable at a glance in the browser
const encoded=Buffer.from(JSON.stringify(payload).split("").reverse().join(""),"utf8").toString("base64");
mkdirSync(outDir,{recursive:true});
writeFileSync(`${outDir}/days.json`,JSON.stringify({v:1,d:encoded}));
console.log(`Released ${n} of ${bank.puzzles.length} puzzles up to ${target}. Next: ${nx?nx.t:"none (add a new batch!)"}`);
if(bank.puzzles.length-n<7)console.log("::warning::Fewer than 7 puzzles left in the bank. Add a new batch.");
