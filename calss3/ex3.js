// **ask:**

// Create a message board where two new messages are dynamically added. One message should appear at the beginning and another at the end.

// **Requirements:**

const para=document.querySelector("#messageBoard");
console.log(para);

// 1. Create a paragraph element for each message.
// 2. The first message should contain `"New batch starts Monday!"`.
// 3. The second message should contain `"Registration closes this Friday."`.


const firstpara=document.createElement('p');
firstpara.textContent="New batch starts Monday!";


const secondpara=document.createElement('p');
secondpara.textContent="Registration closes this Friday.";

// 4. Give both messages the class `message`.

firstpara.className="message";
secondpara.className="message";
// 5. Add the first message at the beginning using `prepend()`.

para.prepend(firstpara);
console.log(firstpara);
// 6. Add the second message at the end using `append()`.
para.append(secondpara);
console.log(secondpara);
// 7. Existing messages must remain unchanged.