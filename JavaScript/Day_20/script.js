let txt = document.querySelectorAll("p");

txt.forEach(function(i){
  console.log(i.textContent);
});

const heading = document.getElementById("title");
console.log(heading.parentElement);
console.log(heading.nextElementSibling);

let txt1 = document.querySelector("#txt");
console.log(txt1.nextElementSibling);