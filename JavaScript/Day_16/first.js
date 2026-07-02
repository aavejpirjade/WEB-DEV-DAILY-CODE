const name = 9;
const age = 33;
const isIntern = true;
let course;
const skills = ["HTML", "CSS"];
skills.push("JS");

console.log("Skills", skills);
console.log(typeof name);
console.log(typeof age);
console.log(typeof course);

console.log("5" + 3);
console.log("5" == 5);
console.log("5" === 5);
console.log("Hello");

let mname = null;
let fname;
console.log(typeof fname);
console.log(typeof mname);
console.log(16 + 1);

const intern = {name : "Aavej", batch : 2026};
console.log(typeof intern, intern.name = "Ravi");
if (true) {
   leaked = "I am outside now";
}
console.log(leaked);
const a = "Sai";
const b = 2027;
console.log(`${a} passed 10th in ${b}`);