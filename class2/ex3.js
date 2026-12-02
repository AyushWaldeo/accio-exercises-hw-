// 1. Attach an `input` event listener to the username field. 
// Display the current username inside the output paragraph as the user types.

const usernameInput=document.getElementById("username");
const output=document.getElementById("output");

usernameInput.addEventListener('input',function(){
    output.textContent=usernameInput.value;
});

// 2. Attach a `focus` event listener to the email field. Display `"Email field is active"`.
const emailInput=document.getElementById("email");
emailInput.addEventListener('focus',function(){
    output.textContent="Email field is active";
});

// 3. Attach a `blur` event listener to the email field. Display `"You left the email field"`.

emailInput.addEventListener('blur',function(){
    output.textContent="You left the email field";
});

// 4. Attach a `change` event listener to the country dropdown. Display the selected country.
const countrySelect=document.getElementById("country");
countrySelect.addEventListener('change',function(){
    output.textContent="Selected country: " + countrySelect.value;
});

// 5. Attach a `click` event listener to the Submit button. Display `"Registration submitted"`.

const submitBtn=document.getElementById("submitBtn");
submitBtn.addEventListener('click',function(){
    output.textContent="Registration submitted";
});