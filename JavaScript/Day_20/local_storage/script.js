localStorage.setItem("name", "Aavej");
localStorage.setItem("City", "Solapur");
localStorage.setItem("age", 19);
localStorage.removeItem("City");
console.log(localStorage.getItem("name"));
console.log(localStorage.getItem("City"));
console.log(localStorage.getItem("age"));
console.log(typeof localStorage.age);

function saveData() {
  let name = document.getElementById("input").value; 
  localStorage.setItem("input", name );
  alert("Data Saved");
}

function showData(){
  let data = localStorage.getItem("input");
  let output = document.getElementById("output");
  output.innerText = "Hello " + data;
}