const student = {name: "Aavej", roll: 150, skills: ["HTML", "CSS", "JS"]};
console.log(typeof student);
const jsontxt = JSON.stringify(student);
console.log(typeof jsontxt);

console.log(JSON.stringify(student, null, 2));

