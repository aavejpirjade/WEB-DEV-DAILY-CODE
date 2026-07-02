console.log("Break and Continue in js");

// for(let i = 1; i <= 10; i++){
//     if(i == 5){
//     continue;
//   }
//   console.log(i); 
// }

const strings = ["apple", "banana", "mango", "orange"];
for (let i = 0; i <= 3; i++) {
  if(strings[i] == "apple"){
    console.log("Apple Removed");
    continue;
  }
  console.log(strings[i]);
}