console.log("1.Calculate Area of Rectangle");

const cal_area = (length, breadth) => {
  return length * breadth;
};

const cal_area2 = (length, breadth) => length * breadth;

console.log("Area:", cal_area(5, 3));

console.log("\nUsing arrow funn");
console.log("Area:", cal_area2(5, 2));

console.log("\n2.Celsius to Fahrenheit\n");
function c2f(celsius) {
  return (celsius * 9) / 5 + 32;
}

console.log("25c to f", c2f(25));

console.log("7.Access array\n");

const colors = ["Red", "Green", "Blue", "Yellow", "Purple"];

console.log(colors[0]);
console.log(colors[2]);
console.log(colors[colors.length - 1]);

console.log("\n8.Add to cart funn");
function addtocart(cart, item) {
  cart.push(item);
  return cart;
}
const cart = ["mobile", "book"];
console.log(addtocart(cart, "Laptop"));

console.log("\n9.Filter Tepratures");
const temeps = [25, 45, 28, 39, 35];
const res = temeps.filter((temp) => temp > 30);
console.log("Temp more than 30", res);

console.log("\n10.Txt to Uppercase");
const strings = ["pen", "book", "cat", "dog"];
const upper = strings.map((string) => string.toUpperCase());
console.log("Upper:", upper);
console.log("Original:", strings);

console.log("\n11.Use of splice");
const array1 = ["A", "B", "C", "D"];
array1.splice(2, 1, "X", "Y");
console.log(array1);

console.log("\n12.Use of slice");
const array2 = ["A", "B", "C", "D", "E"];
const lst_3 = array2.slice(-3);
console.log(lst_3);
console.log(array2);

console.log("\n13.Filter and Map Orders");

const orders = [
  { id: 1, amount: 500, status: "delivered" },
  { id: 2, amount: 700, status: "pending" },
  { id: 3, amount: 300, status: "delivered" },
  { id: 4, amount: 900, status: "cancelled" },
];

const deleverdids = orders
  .filter((order) => order.status === "delivered")
  .map((order) => order.id);
console.log(deleverdids);
