console.log("SCRIPT WORKING");

const btn = document.getElementById("showDeerBtn");
const deerContainer = document.getElementById("deerContainer");

console.log(btn);
console.log(deerContainer);

btn.addEventListener("click", () => {

    console.log("BUTTON CLICKED");

    deerContainer.style.display = "block";

});