// ForEach - Array ke har element par function execute karta hai.
// Array.forEach(()=>{})
const users = ["Ali", "Ahmed", "Sara"];

const forEachArr = users.forEach(function (user) {
  console.log(user);
});
console.log(forEachArr);

// map - Har element ko transform karke new array return karta hai.
const prices = [100, 200, 300];

const updatedPrices = prices.map(function (price) {
  return price + 50;
});

console.log(updatedPrices);

// filter() - Condition ke according elements select karta hai aur new array return karta hai.

const amounts = [
  100,
  500,
  1000,
  2000,
  "309",
  "ahmed",
  "kamran",
  undefined,
  "4392",
];

const result = amounts.filter(function (amount) {
  let isNumber = isNaN(amount);
  return !isNumber;
});

console.log(result);

// reduce() - Array ke elements ko process karke ek single result produce karta hai.

const cartPrice = [100, 200, 300, 400];

const total = cartPrice.reduce(function (sum, price) {
  return sum + price;
}, 10);

const numbers = [1, 2, 3];
const doubled = numbers.map((n) => n * 2);

console.log(doubled); // Output: [2, 4, 6]
