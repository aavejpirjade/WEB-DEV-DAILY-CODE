console.log("1.Map method\n");

const nums = [2, 4, 6, 8, 10];
const double = nums.map(num => num * 2);
console.log("Double: ",double);
console.log("Original:", nums);

const names = ["aavej", "ak", "dk"];
const upper = names.map(name => name.toUpperCase());
console.log(upper);

console.log("\n2.Filter Method\n");

const numbers = [10, 20, 30, 40, 50];

const result = numbers.filter(num => num > 25);

console.log(result);

console.log("Example of all\n");

const students = [
    { name: "Aavez", marks: 85 },
    { name: "Samarth", marks: 60 },
    { name: "Aklak", marks: 40 }
];

students.forEach(student => {
    console.log(student.name);
});

const bonus = students.map(student => ({
    name: student.name,
    marks: student.marks + 5
}));

console.log(bonus);

const  passed = students.filter(student => student.marks >= 50);
console.log(passed);
