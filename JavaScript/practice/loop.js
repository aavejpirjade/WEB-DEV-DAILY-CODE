// for loop in JS

for (let count = 1; count <= 23; count++) {
  console.log("Aavej Pirjade ");
}


// while loop in JS
let a = 1;
while (a < 10) {
  console.log("While count ", a);
  a++;
}

// do-while loop in JS

let i = 1;

do {
  console.log("Do while count ", i);
  i++;
} while (i <= 10);


// for loop in JS

let j = 1;
for (j = 1; j <= 10; j++) {
  console.log("For loop count ", j);
}


// for-of loop in JS

let val;
let len = 0;
let str = "HelloWorld";
for (let val of str) {
  console.log("Val = ", val);
  len++;
}
console.log("Lenth of str is ", len);

// for-in loop i  JS

let student = {
  name: "Aavej Pirjade",
  age: 17,
  cgpa: 8.7,
  ispass: true
};

for (let key in student) {
  console.log("Key = ", key);
  console.log("Value = ", student[key]);
}