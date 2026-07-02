let mark = [85, 97, 37, 44, 76, 60];
  let sum = 0;

  for(let i = 0; i <= 5; i++) {
    console.log(mark[i]);
    sum = sum + mark[i];
  }

  console.log("The sum of all is ",sum);
  let avg;
   
  avg = sum / mark.length;
  console.log(`The Average Of All Is ${avg}`);
