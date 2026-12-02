// 1. Select all student elements using `querySelectorAll()`.
const students = document.querySelectorAll(".student");
console.log(students);

// Print the complete NodeList in the console.
const nodeList = document.querySelectorAll(".student");
console.log(nodeList);

// Find the total number of students using .length.
const totalStudents = nodeList.length;
console.log("Total number of students:", totalStudents);

// Print the first student using index 0.
const firstStudent = nodeList[0];
console.log("First student:", firstStudent);

// Print the third student using index 2.
const thirdStudent = nodeList[2];
console.log("Third student:", thirdStudent);

// Select the main heading using querySelector().
const mainHeading = document.querySelector("h1");
console.log(mainHeading.textContent);

// Print the heading and the total student count.
const heading = document.querySelector("h1");
heading.textContent = "Student List";

console.log("Heading:", heading.textContent);
