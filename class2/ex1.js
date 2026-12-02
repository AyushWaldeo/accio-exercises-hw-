// Select the password input and the button.
const passwordInput=document.getElementById("password");
const showBtn=document.getElementById("showBtn");
console.log(passwordInput);
console.log(showBtn);

// 2. Attach a click event listener to the button.
// 3. When clicked, change the input's `type` attribute from `"password"` to `"text"`.
// 4. When clicked again, change it back to `"password"`.
// 5. Update the button text accordingly:
//     - `"Show Password"` when the password is hidden.
//     - `"Hide Password"` when the password is visible.

showBtn.addEventListener('click',function(){
    if (passwordInput.type === "password") {   
        passwordInput.type = "text";
        showBtn.textContent = "Hide Password";
    } else {
        passwordInput.type = "password";
        showBtn.textContent = "Show Password";
    }
})


