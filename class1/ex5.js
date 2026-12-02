// 1. Select the profile element using `querySelector()`.

const profile=document.querySelector("#userProfile");
console.log(profile);

// 2. Read and print its ID using the `.id` property.
console.log(profile.id);

// 3. Change its ID to `"premiumProfile"` using the `.id` property.
profile.id="premiumProfile";
console.log(profile.id);

// 4. Read and print its class name using `.className`.

console.log(profile.className);

// 5. Change its class name to `"profile premium"`.

profile.className="profile premium";
console.log(profile.className);

// 6. Replace its class name with `"profile dark"`.

profile.className = "profile dark";
console.log(profile.className);

// 7. Print the final ID and class name.

console.log("sinal id:",profile.id);
console.log("final classss:",profile.className);

// 8. add A custom attribute of your choice

profile.setAttribute("data-user", "Ayush");
console.log("Custom Attribute:", profile.getAttribute("data-user"));
