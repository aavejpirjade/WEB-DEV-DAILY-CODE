console.log("Functions In js");

console.log("1.Greet Funn\n");
function greetUser(name, role){
  console.log(`Hello ${name}, you are a ${role}`);
}

greetUser("Aavej","Web Dev");

console.log("Fun with no return\n");
function addnoret(a, b){
  return a + b;
}
const res =  addnoret(5, 4);
console.log(res);
