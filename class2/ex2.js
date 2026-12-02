
const button=document.getElementById("notifyBtn");

// 1. Attach three separate click event listeners to the same button.

// 2. The first listener should print `"Notification requested"` in the console.
button.addEventListener('click',function(){
    console.log("Notification requested");
});


// 3. The second listener should print `"Preparing notification"` in the console.

button.addEventListener('click',function(){
    console.log("Preparing notification");
});
// 4. The third listener should display `"You have a new notification!"` inside the output element.

button.addEventListener('click',function(){
    console.log("You have a new notification!");
});

// now try all this using onclick attribute
button.onclick=function(){
    console.log("Notification requested");
}

button.onclick=function(){
    console.log("Preparing notification");
}

button.onclick=function(){
    console.log("You have a new notification!");
}