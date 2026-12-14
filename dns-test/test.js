const dns = require("dns").promises;

(async () => {
  try {
    const records = await dns.resolveSrv(
      "_mongodb._tcp.cluster0.o5ye5t9.mongodb.net"
    );
    console.log(records);
  } catch (e) {
    console.error(e);
  }
})();