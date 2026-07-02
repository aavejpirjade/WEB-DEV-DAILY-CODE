console.log("FOR IN LOOP FOR OBJECTS\n");

const student = {
  name: "Aavej",
  roll: 10,
  city: "Pune",
};

for (let i in student) {
  console.log(i, ":", student[i]);
}

console.log("FOR OFF LOOP FOR ARRAY\n");

const names = ["Aavej", "Samarth", "Aklak"];

for (let i of names) {
  console.log(i);
}
