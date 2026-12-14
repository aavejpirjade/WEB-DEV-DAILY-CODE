const dns = require("dns");

console.log("Servers:", dns.getServers());

dns.resolve4("google.com", (e, r) => {
  console.log("resolve4:", e || r);
});

dns.resolveSrv("_mongodb._tcp.cluster0.o5ye5t9.mongodb.net", (e, r) => {
  console.log("resolveSrv:", e || r);
});