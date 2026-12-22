import { readdirSync, readFileSync } from "node:fs";
const credits=readFileSync("docs/ASSET_CREDITS.md","utf8");
const files=readdirSync("public/images",{withFileTypes:true}).filter(e=>e.isFile()&&/\.(jpe?g|png|webp|avif)$/i.test(e.name)).map(e=>e.name);
const missing=files.filter(name=>!credits.includes(name));
if(missing.length){console.error("Missing image credits:",missing.join(", "));process.exit(1)}
console.log("Image credit check passed for "+files.length+" local photographs.");

