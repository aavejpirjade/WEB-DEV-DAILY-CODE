const count = document.getElementById("count");

const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");

let value = 0;

function updateCounter() {
  count.textContent = value;

  count.classList.remove("positive", "negative", "zero");

  if (value > 0) {
    count.classList.add("positive");
  } else if (value < 0) {
    count.classList.add("negative");
  } else {
    count.classList.add("zero");
  }
}

increase.addEventListener("click", () => {
  value++;
  updateCounter();
});

decrease.addEventListener("click", () => {
  value--;
  updateCounter();
});

reset.addEventListener("click", () => {
  value = 0;
  updateCounter();
});

updateCounter();
