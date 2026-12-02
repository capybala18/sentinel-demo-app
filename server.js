// B10 Coolify trial demo app — minimal Node HTTP server, zero dependencies.
// VERSION is baked per commit so deploy-path proofs can assert which build
// is live. No secrets, no host access, no privileged operations.
const http = require("node:http");
const VERSION = "v6";
// B10-BROKEN deliberate crash for rollback proof
process.exit(1);
const PORT = Number(process.env.PORT || 3000);
const server = http.createServer((req, res) => {
  if (req.url === "/healthz") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ status: "ok", version: VERSION }));
    return;
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(`<!doctype html><title>Sentinel demo ${VERSION}</title>` +
    `<h1>Sentinel demo app ${VERSION}</h1>` +
    `<p>Deployed via Coolify on dmcenter — B10 deploy-path proof.</p>`);
});
server.listen(PORT, () => console.log(`demo ${VERSION} listening on ${PORT}`));
