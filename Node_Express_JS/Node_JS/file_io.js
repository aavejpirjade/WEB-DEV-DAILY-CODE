const fs = require("fs");

fs.writeFileSync("notes.txt", "Day 36: Node.js basics");
console.log("Sync write done");

fs.writeFile("notes.txt", "Day 36: Node.js basics", (err) => {
    if (err) throw err;
    console.log("Async (callback) write done");
});

const fsPromises = require("fs").promises;

async function saveNote() {
    await fsPromises.writeFile("notes.txt", "Day 36: Node.js basics");
    console.log("Promise-based write done");
}

saveNote();