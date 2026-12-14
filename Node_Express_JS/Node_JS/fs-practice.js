const fs = require("fs");

// Create diary.txt
fs.writeFile("diary.txt", "20 July 2026", (err) => {
  if (err) throw err;

  console.log("File created!");


  fs.appendFile(
    "diary.txt",
    "\nI am Aavej Pirjade and Today I learning Node.js File System.",
    (err) => {
      if (err) throw err;

      console.log("Second line added!");

      // read the file
      fs.readFile("diary.txt", "utf8", (err, data) => {
        if (err) throw err;

        console.log("\nFinal File Content:");
        console.log(data);
      });
    },
  );
});
