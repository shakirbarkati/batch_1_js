// concat - Do ya zyada arrays ko combine karta hai.
const frontend = ["HTML", "CSS"];
const backend = ["Node.js", "Express"];
const packages = ["Express", "mongoose", "dotenv"];

const skills = frontend.concat(backend, packages);

console.log(skills);

//indexOf - Kisi element ka index return karta hai. Agar element nahi mila to -1.

// const users = ["Ali", "Ahmed", "Sara"];
// // const userName = prompt("Write your name");
// const isAvailable = users.indexOf(userName.toLocaleLowerCase());

// if (!isAvailable) {
//   console.log(`Congratulations to you, ${userName} your are win`);
// } else {
//   console.log(`Try again`);
// }

// includes() - Check karta hai ke array mein value available hai ya nahi.

const permissions = ["read", "write", "delete"];

console.log(permissions.includes("write")); // true
console.log(permissions.includes("admin")); // false

// Array ke elements ko string mein convert karta hai.

// const languages = ["HTML", "CSS", "JavaScript"];
// html, css, javascript
// console.log(languages.join(", "));

// console.log(languages);

const fruits = [
  "Apple",
  "Banana",
  "Orange",
  "Mango",
  "Pineapple",
  "Strawberry",
  "Blueberry",
  "Raspberry",
  "Kiwi",
  "Grape",
  "Watermelon",
  "Peach",
  "Pear",
  "Plum",
  "Cherry",
  "Lemon",
  "Lime",
  "Apricot",
  "Papaya",
  "Coconut",
  "Avocado",
  "Pomegranate",
  "Dragonfruit",
  "Fig",
  "Date",
];
const fruitsStr = fruits.join(", ");

console.log(fruitsStr);

// reverse() - Array ka order reverse karta hai aur original array modify hota hai.

const numbers = [1, 2, 3, 4];

numbers.reverse();

console.log(numbers);

// sort() - Array ko sort karta hai aur original array modify karta hai.
const names = ["Zain", "Ali", "Bilal", "kamran", "Ahmed", "Ibrahim"];
const amount = [440, 200, 1039, 30, 10,1];
names.sort();
amount.sort((a, b) => a - b);
console.log(names);
console.log(amount);
