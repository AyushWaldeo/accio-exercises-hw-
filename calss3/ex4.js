// **Task:**

// A support dashboard displays different priority levels. A new priority level called `"Critical"` needs to be inserted between `"High"` and `"Medium"`.

// **Requirements:**

// 1. Create a new `li` element.

const li=document.createElement('li');
console.log(li);
// 2. Set its text content to `"Critical"`.

li.textContent="Critical";
// 3. Assign it the class `priority critical`.

li.className="priority critical";
// 4. Insert it immediately before the `"Medium"` priority.
// 5. Use `insertBefore()`.
const priority=document.getElementById("priorityList");
const med=document.getElementById('medium');

priority.insertBefore(li ,med);

console.log(priority);

// 6. Do not recreate or remove the existing list items.

