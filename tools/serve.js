// Local preview server for the Automation Path pages (http://localhost:5178/).
// Serves only .html files from the Desktop, e.g. /CLAUDE%20CODE/automation-path/index.html
const http = require("http"), fs = require("fs"), path = require("path");
const root = "C:/Users/HP/Desktop";
http.createServer((q, r) => {
  const p = path.join(root, decodeURIComponent(q.url.split("?")[0]));
  if (!p.startsWith(path.normalize(root)) || !/\.html$/.test(p)) { r.writeHead(404); return r.end(); }
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
    r.end(d);
  });
}).listen(5178);
