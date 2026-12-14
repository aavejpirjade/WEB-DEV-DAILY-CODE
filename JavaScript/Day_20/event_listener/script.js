// ========================
// Button Click Event
// ========================

const btn = document.getElementById("btn");
const msg = document.getElementById("msg");

btn.addEventListener("click", (e) => {
    msg.innerText = "Button Clicked!";
    console.log("Btn Clicked");
});

const btn2 = document.getElementById("btn");
const msg2 = document.getElementById("msg");

btn2.addEventListener("click", function () {
    msg2.textContent = "Button Clicked!!";
    console.log("Btn Clicked");
});

// ========================
// Mouse Events
// ========================

btn.addEventListener("mouseover", function () {
    btn.style.backgroundColor = "green";
    btn.style.color = "white";
});

btn.addEventListener("mouseout", function () {
    btn.style.backgroundColor = "";
    btn.style.color = "";
});


// ========================
// Input Event
// ========================

const input = document.getElementById("name");
const output = document.getElementById("output");

input.addEventListener("input", function () {
    output.innerText = "Hello " + input.value;
});


// ========================
// Keyboard Event
// ========================

input.addEventListener("keydown", function (i) {
    console.log("Key Pressed :", i.key);
});

// ========================
// Search Event
// ========================

const search = document.getElementById("search");
const list = document.getElementById("list");

const fruits = [
    "Apple",
    "Banana",
    "Orange",
    "Mango",
    "Grapes"
];

search.addEventListener("input", function () {

    list.innerHTML = "";

    const keyword = search.value.toLowerCase();

    fruits.forEach(function (fruit) {

        if (fruit.toLowerCase().includes(keyword)) {

            list.innerHTML += `<li>${fruit}</li>`;

        }

    });

});