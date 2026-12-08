// find() - Condition match karne wala first element return karta hai.

const numbers = [5, 8, 12, 15, 20];

const result = numbers.find(function (number) {
  return number >= 15;
});

console.log(result);

// Find the first even number.

const numbers1 = [3, 5, 7, 8, 10];

const result1 = numbers1.find(function (number) {
  return number % 2 === 1;
});

console.log(result1); // 8

// findIndex() - Matching element ka index return karta hai.

const users = ["Ali", "Ahmed", "Sara", "S"];

const index = users.findIndex(function (user) {
  return user === "S";
});

console.log(index);

// some() - Check karta hai ke kam az kam ek element condition satisfy karta hai ya nahi.

const marks = [30, 45, 80, 90];

const result3 = marks.some(function (mark) {
  return mark >= 80;
});

console.log(result3);

// every() - Check karta hai ke saare elements condition satisfy karte hain ya nahi.

const everyArr = [110, 500, 80, 90];

const everyResult = everyArr.every(function (mark) {
  return mark >= 80;
});

console.log(everyResult);

// Array Destructuring - Destructuring ka matlab array ke elements ko separate variables mein extract karna.

const user = ["Ali", "25", "Male", "Karachi"];

// const name = user[0];
// const age = user[1];
// const city = user[2];
const [name, age, gender, city] = user;
console.log(age, name);

// skip
const colors = ["Arman", "arman@gmail.com", "arman123"];

const [userName, email] = colors;

console.log(userName);
console.log(email);

// Spread and Rest with Arrays - Dono mein ... operator use hota hai, lekin context ke according behavior change hota hai.

const oldTeachers = ["Armanee", "Kamran", "Ali"];

const teacherArr = [...oldTeachers, "Kamrani"];
let newTeacher = "Ahmed";
teacherArr.push(newTeacher);
console.log(teacherArr);



const newNumbers = [10, 20, 30, 40, 50];

const [first, second, ...remaining] = newNumbers;

console.log(first);
console.log(second);
console.log(remaining);