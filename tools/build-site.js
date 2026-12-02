// Builds the GitHub Pages index.html from the claude.ai artifact file.
// Usage: node tools/build-site.js "<path to Automation Path.html>" "<repo folder>"
const fs = require("fs"), path = require("path");
const [src, outDir] = process.argv.slice(2);
const s = fs.readFileSync(src, "utf8");
const [headPart, bodyPart] = s.split("<body>");
const reset = headPart.match(/<style>([\s\S]*?)<\/style>/)[1];
let body = bodyPart.replace(/<\/body><\/html>\s*$/, "");
const take = re => { const m = body.match(re); if (!m) throw new Error("missing " + re); body = body.replace(m[0], ""); return m[0]; };
const title = take(/<title>[\s\S]*?<\/title>/);
take(/<meta name="claude:viewport-fit-sides"[^>]*>/);
const fonts = take(/<link rel="stylesheet"[^>]*>/);
const style = take(/<style>[\s\S]*?<\/style>/);
const html = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
  + '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
  + title + '\n<meta name="description" content="Self-paced study tracker: PLC, embedded, industrial IoT and AI.">\n'
  + '<style>' + reset + '</style>\n' + fonts + '\n' + style + '\n</head>\n<body>\n' + body.trim() + '\n</body>\n</html>\n';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "index.html"), html);
if (!fs.existsSync(path.join(outDir, ".nojekyll"))) fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
console.log("index.html", html.length, "bytes");
