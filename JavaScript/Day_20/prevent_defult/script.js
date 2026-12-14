let form = document.getElementById("studentForm");
const msg = document.getElementById("message");

form.addEventListener("submit", function(){
  event.preventDefault();
  msg.textContent = "Success";
  console.log("Submitted");
})

const link = document.getElementById("link");
link.addEventListener("click", function(){
  event.preventDefault();
  alert("Navigaion Blocked");
});