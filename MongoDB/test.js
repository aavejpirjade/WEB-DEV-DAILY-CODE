const dns = require("dns");

dns.resolveSrv("_mongodb._tcp.cluster0.o5ye5t9.mongodb.net", (err, records) => {
  if (err) {
    console.error(err);
  } else {
    console.log(records);
  }
});