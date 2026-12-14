const parent = document.getElementById("parent");

const child = document.getElementById("child");

parent.addEventListener("click", function () {

    console.log("Parent Clicked");

});

child.addEventListener("click", function () {
    event.stopPropagation();
    console.log("Button Clicked");

});