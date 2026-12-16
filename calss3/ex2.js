// **Concepts:** `firstElementChild`, `lastElementChild`, `nextElementSibling`, `previousElementSibling`

// Initially, the first song should be highlighted.

const playlist = document.getElementById('playlist');
const firstSong = playlist.firstElementChild;
firstSong.classList.add('active');
// 2. Create a First Song button:
//     - Use `firstElementChild` to select the first song.

let categories = document.getElementById('playlist');
let fsong = document.getElementById('first');
fsong.addEventListener('click', function (event) {
    categories.firstElementChild.classList.add('active');
    console.log(categories.firstElementChild);
});
// 3. Create a Last Song button:
//     - Use `lastElementChild` to select the last song.

let lsong = document.getElementById('last');
lsong.addEventListener('click', function (event) {
    categories.lastElementChild.classList.add('active');
    console.log(categories.lastElementChild);
});

// i want that when i click on the next button it should highlight the next song and remove the highlight from the previous song.

// 4. Create a Next button:
//     - Use `nextElementSibling` to navigate to the next song.

let nextSong = document.getElementById('next');
nextSong.addEventListener('click', function (event) {
    let activeSong = document.querySelector('.active');
    let nextSong = activeSong.nextElementSibling;
    if (nextSong) {
        activeSong.classList.remove('active');
        nextSong.classList.add('active');
    }
});

// 5. Create a Previous button:
//     - Use `previousElementSibling` to navigate to the previous song.
let prevSong = document.getElementById('previous');
prevSong.addEventListener('click', function (event) {
    let activeSong = document.querySelector('.active');
    let prevSong = activeSong.previousElementSibling;
    if (prevSong) {
        activeSong.classList.remove('active');
        prevSong.classList.add('active');
    }
});

// Remove the highlight from the previously selected song.
function deselectPrevious() {
    const activeSong = document.querySelector('.active');
    if (activeSong) {
        activeSong.classList.remove('active');
    }
}
