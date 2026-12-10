let arr1 = [1, 2, 3, 4, 5];

const updatedArr = [...arr1];
updatedArr.push(6);
console.log(arr1);
// console.log(updatedArr);

// Rest

let arr2 = [1, 2, 3, 4, 5, 6, 7, 8];

let [one, two, three, ...remaining] = arr2;
// console.log(one);
// console.log(remaining);

// Multi-Dimensional Arrays - Jab ek array ke andar doosre arrays hon, unhein multi-dimensional arrays kehte hain.

const syllabus = [
  ["Math", "English", "SST", "Urdu"],
  ["SCI", "ISL", "BIO", "PHY"],
  ["CHE", "DRAW", "GEO", "PST"],
  ["Math", "Arabic", "Computer", "Urdu"],
  ["Arabic", "PT", "ISL", "PST"],
  ["ZOO-LOGY", "COM-SCI", "BLACK-MAGIC", "WHITE-MAGIC"],
];

const [mon, tue, wed, thu, fri, ...remainingSyllabas] = syllabus;



