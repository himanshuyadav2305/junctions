// Encrypts the puzzle bank with the PUBLIC key, so the repository never holds readable puzzles.
// Usage: node tools/encrypt-bank.mjs <plain-bank.json>   (writes tools/bank.enc.json)
// plain-bank.json = {"start":"YYYY-MM-DD","puzzles":[{"t":train,"r":[5 stations],"g":[[category,[4 words]] x4]}, ...]}
import {readFileSync,writeFileSync} from "node:fs";
import {publicEncrypt,randomBytes,createCipheriv,constants} from "node:crypto";
const dir=new URL(".",import.meta.url);
const plain=readFileSync(process.argv[2]);
const pub=readFileSync(new URL("bank.pub.pem",dir));
const key=randomBytes(32),iv=randomBytes(12);
const c=createCipheriv("aes-256-gcm",key,iv);
const data=Buffer.concat([c.update(plain),c.final()]);
const out={v:1,key:publicEncrypt({key:pub,padding:constants.RSA_PKCS1_OAEP_PADDING,oaepHash:"sha256"},key).toString("base64"),iv:iv.toString("base64"),tag:c.getAuthTag().toString("base64"),data:data.toString("base64")};
writeFileSync(new URL("bank.enc.json",dir),JSON.stringify(out));
console.log("Encrypted",plain.length,"bytes into tools/bank.enc.json");
