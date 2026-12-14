const http = require("http");

const server = http.createServer((req, res) => {
    res.write("Hello Aavej! Welcome to my first Node.js server.");
    res.end();
});

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});