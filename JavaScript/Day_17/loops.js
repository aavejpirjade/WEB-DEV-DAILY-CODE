console.log("LOOPS IN JS");
console.log("\n1.FOR LOOP\n");

for (let i = 0; i < 5; i++) {
  console.log(`Iteration ${i}`);
}

function table(num) {
  for(let i = 1; i <= 10; i++){
    console.log(`${num} X ${i} = ${num * i}`);
  }
}
console.log("\nTable using loop");
table(5);

console.log("Bank Transactions");

let bal = 5000;
const withdrawAmount = 1500;
console.log("Balance: ",bal);
while (bal > withdrawAmount){
  bal -= withdrawAmount;
  console.log(`Withdrew: ${withdrawAmount}. Remainnig: ${bal}`);
}
console.log("Insufficient Balance");

console.log("DO WHILE LOOP\n");
let a = 1;
do {
  console.log(a);
  a++;
} while (a <= 10);