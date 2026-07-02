console.log("Operations on Array\n");

let fruits = ["Apple", "Banana", "Mango", "Grapes"];
console.log("Original Array");
console.log(fruits);

console.log("\n1.push - Adds new element at last");
fruits.push("Kela");
console.log(fruits);

console.log("\n2.pop - Removes last element");
fruits.pop()
console.log(fruits);

console.log("\n3.shift - Removes first element");
fruits.shift();
console.log(fruits);

console.log("\n4.unshift - Adds new element at begining");
fruits.unshift("Apple");
console.log(fruits);

console.log("\n5.length - Returns the len of array");
console.log("Len = ",fruits.length);

console.log(fruits.includes("Apple"));

console.log(fruits.indexOf("Banana"));

let rolls = [10, 20, 30, 40, 50];
console.log(rolls.reverse());