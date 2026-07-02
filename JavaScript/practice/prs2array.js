let price = [250, 645, 300, 900, 50];
  let offer = 0;
  let i = 0;
  let sum =0;
  for(let i = 0; i <= 4; i++) {
    offer = price[i] / 10;
    price[i] = price[i] - offer;
    console.log(price[i]);
    sum = sum + price[i];
  }

  console.log(`The sum of price after offer is ${sum}`);