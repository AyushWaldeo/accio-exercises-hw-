// **Concept:** `createElement()` and `appendChild()`

// **Task:**

// Create a movie card dynamically and display it inside the movie container.

// **Requirements:**

// 1. Create a new `div` for the movie card.
const div=document.createElement('div');
console.log(div);

// 2. Assign it the class `movie-card`.

div.className="movie-card.";

// 3. Create an `h3` element containing `"Interstellar"`.

const h3=document.createElement('h3');
h3.textContent="Interstellar";
console.log(h3);
// 4. Create a paragraph containing `"Genre: Science Fiction"`.

const paragraph=document.createElement('p');
paragraph.textContent="Genre: Science Fiction";
console.log(paragraph);
// 5. Add both elements inside the movie card.

div.append(h3 ,paragraph);
// 6. Add the completed movie card to the movie container.

const movieContainer=document.getElementById('movieContainer');
movieContainer.append(div);
// 7. The movie card should appear on the webpage.

// done ;