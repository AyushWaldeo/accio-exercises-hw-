
const actionBtn = document.querySelector("#actionBtn");


const output = document.querySelector("#output");


actionBtn.addEventListener("click", function () {
    console.log("First listener executed");
});

actionBtn.addEventListener("click", function () {
    console.log("Second listener executed");
});

actionBtn.addEventListener("click", function () {
    output.textContent = "All actions executed!";
});