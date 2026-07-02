const prompt = require("prompt-sync")();

function Print_Month(month_num) {
  switch (month_num) {
    case 1:
      console.log("Jan");
      break;
    case 2:
      console.log("Feb");
      break;
    case 3:
      console.log("March");
      break;
    case 4:
      console.log("April");
      break;
    case 5:
      console.log("May");
      break;
    case 6:
      console.log("June");
      break;
    default:
      console.log("Invalid Number");
  }
}

let num = Number(prompt("Enter a num: "));
Print_Month(num);