// Change the main heading to "My Interactive Dashboard".

const mainHeading=document.getElementById("heading");
mainHeading.textContent="My Interactive Dashboard";


let count = 0;
let incrementBtn = document.getElementById("increaseBtn");
let decrementBtn = document.getElementById("decreaseBtn");
let resetBtn = document.getElementById("resetBtn");
let countDisplay = document.getElementById("counter");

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

// next 
const randomNum=Math.floor(Math.random()*50);

const Btn=document.getElementById("randomBtn");
const display=document.getElementById("randomResult");

Btn.addEventListener('click',function(){
    const randomNum=Math.floor(Math.random()*50);
    display.textContent=randomNum;
    console.log("Random Number: " + randomNum);
})

// next 

const getInput=document.getElementById("username");
const textP=document.getElementById("preview");

getInput.addEventListener('input',function(){
	textP.textContent=getInput.value;
})
// Attach a focus event listener to the
// username field and change the preview text to "Typing your name...".

getInput.addEventListener('focus',function(){
	textP.textContent="Typing your name..."
})

getInput.addEventListener("blur",function(){
	textP.textContent="blur"
})


