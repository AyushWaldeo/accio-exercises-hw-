// 1. Generate a random integer between `1` and `100`.
// 2. Store the generated number in a JavaScript variable.
// 3. When the button is clicked, generate a new random number.
// 4. Display the generated number inside the result paragraph.
// 5. Print the generated number in the console.

const randomNum=Math.floor(Math.random()*100);

const Btn=document.getElementById("generateBtn");
const display=document.getElementById("result");

Btn.addEventListener('click',function(){
    const randomNum=Math.floor(Math.random()*100);
    display.textContent=randomNum;
    console.log("Random Number: " + randomNum);
})


