const http = require("http");
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "public");
const types = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml"};
http.createServer((req,res)=>{
  let pathname = decodeURIComponent((req.url || "/").split("?")[0]);
  let file = path.join(root, pathname === "/" ? "index.html" : pathname);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(file,(err,data)=>{
    if(err){ fs.readFile(path.join(root,"index.html"),(e,d)=>{res.writeHead(e?404:200,{"Content-Type":"text/html; charset=utf-8"});res.end(e?"Not found":d);}); return; }
    res.writeHead(200,{"Content-Type":types[path.extname(file)] || "application/octet-stream","Cache-Control":"no-cache"});
    res.end(data);
  });
}).listen(process.env.PORT || 3000,()=>console.log("FOG ABOUT running on port "+(process.env.PORT || 3000)));
