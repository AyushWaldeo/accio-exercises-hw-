// 1. Select the heading and change its text to `"Alex Johnson"` using `textContent`.

const heading=document.getElementById("name");
heading.textContent="Alex Jhonson";



// 2. Select the description paragraph and change its text to `"I am a Full Stack Developer."`.
const description = document.getElementById("description");
description.textContent = "I am a Full Stack Developer.";

//Select the element with ID details.

const details=document.getElementById("details");

// 4. Add the following HTML inside it using `innerHTML`:

// ```
// <p>Skills: JavaScript, React, Node.js</p>
// <span class="badge">Verified Developer</span>
// ```

details.textContent=`<p>Skills: JavaScript, React, Node.js</p><span class="badge">Verified Developer</span>`

// Now try adding the following string using textContent instead of innerHTML:
details.textContent = "<strong>Hello Students!</strong>";
