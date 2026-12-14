console.log("1.Creating and accessing object\n");

let book = {
  title: "Js Basics",
  author: "CWH",
  price: "1299rs",

  getSummary: function () {
    console.log(this.title, "by", this.author);
  },
};

book.getSummary();
console.log(book.author);
console.log(book.price);

console.log("\n2.Added fun to 1st question");

console.log("\n3.Accessing object by 2 ways\n");

let student = {
  "full name": "Thomas Edison Barboza",
};
// console.log(student."full name"); cannot access properties
console.log(student["full name"]); // correct way to access

console.log(
  "\n4.fun that returns the value of any property using bracket notation.",
);

let students = {
  name: "Aavej",
  roll: 250,
  dept: "CO",
};

function getProperty(obj, key) {
  return obj[key];
}
console.log(getProperty(students, "name"));

console.log("\n5.Nested Objects\n");

let student2 = {
  name: "Aavej",
  dept: "Civil",
  roll: 250,

  address: {
    city: "Solapur",
    state: "Bid",
  },
};

console.log(student2.address.city);
console.log(student2["address"]["state"]);

console.log("\n6.Text to JSON and vice versa");
let text = {
  string1: "Hello",
  string2: "Brother",
};
console.log(typeof text);
console.log(text);
let res = JSON.stringify(text);
console.log(typeof res);
console.log(res);
let obj_text = JSON.parse(res);
console.log(obj_text);

let json_data = '{ "string1": "Hello", "string2": "Brother" }';
let obj1 = JSON.parse(json_data);
console.log(obj1);

console.log("\n9.Dom Demo and changing content");
// let box1 = document.getElementById("app");
// console.log(box1);

// let box2 = document.querySelector("#app");
// console.log(box2);

console.log("\n10.The use of textContent and innerHTML");
let message = document.getElementById("msg");
console.log(message.textContent);
message.textContent = "Hello World";

let box_c = document.getElementById("container");
box_c.innerHTML = `
  <h1>Hello Bro</h1>
  <p> Learing php for simple backend</p>
`;

console.log("\n12.EventListner in js");
let button = document.getElementById("btn");
button.addEventListener("click", function () {
  console.log("Button Clicked");
});

let c_btn = document.getElementById("btn_color");
c_btn.addEventListener("click", function () {
  document.body.style.backgroundColor = "red";
  document.body.style.color = "white";
});

console.log("\n14. Toggle Btn in js");
let btn_t = document.getElementById("btn_toggle");

btn_t.addEventListener("click", function () {
  if (document.body.style.backgroundColor === "black") {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    btn_t.textContent = "Dark Mode";
  } else {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
    btn_t.textContent = "Light Mode";
  }
});

console.log("\n15. Alert in js");
// let alert_btn = document.getElementById("a_btn");
let alert_btn = document.querySelector("#a_btn");

alert_btn.addEventListener("click", function () {
  alert("Submitted Successfully.");
});
