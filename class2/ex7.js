let count = 0;
let incrementBtn = document.getElementById("increment");
let decrementBtn = document.getElementById("decrement");
let resetBtn = document.getElementById("reset");
let countDisplay = document.getElementById("count");

incrementBtn.addEventListener("click", function() {
    count++;
    countDisplay.textContent = count;
});

decrementBtn.addEventListener("click", function() {
    count--;
    countDisplay.textContent = count;
});

resetBtn.addEventListener("click", function() {
    count = 0;
    countDisplay.textContent = count;
});