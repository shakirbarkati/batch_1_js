// sort() - Array ko sort karta hai aur original array modify karta hai.
const names = ["Zain", "Ali", "Ahmed", "Kamran"];

names.sort();

// console.log(names);

const numbers = [100, 5, 20, 3];

numbers.sort((a, b) => a - b);

// console.log(numbers);

// forEach - Array ke har element par function execute karta hai.

/* 
2 array hain ap ka pas.
users me teacher & students mix hain.
ap ne check kar na he jo student ha wo student name ka aik array me chala jaha 
or jo teacher ha wo teacher name ka array me aa jaha. 
phir wo aik aik kar ka ka apne title ka sath console par print hon ga. 
 */

// const orders = [
//   { id: 1, price: 1000 },
//   { id: 2, price: 2000 },
//   { id: 3, price: 3000 },
// ];

// orders.forEach(function (order) {
//   console.log("Order:", order.id);
// });

const users = ["Ali", "Sara", "Ahmed", "ibad", "uzair", "fatima", "khizar"];
const teacher = ["khizar", "Ahmed"];

// Array.forEach(() => {}); - syntax
const students = [];
users.forEach(function (student) {
  students.push(student);
  students.reverse();
});

console.log(students);
console.log(users);

// map() - Har element ko transform karke new array return karta hai

const medicalPrice = [100, 200, 300];

const marketPrice = medicalPrice.map(function (price) {
  return price + 50;
});

console.log(`product price list: ${marketPrice}`);
console.log(`Madina medical product price list: ${medicalPrice}`);
