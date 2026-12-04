//1
let studNums = [4, 5, 3, 5, 2, 4, 5, 3];
let numSum = studNums.reduce((acc,num) => acc + num, 0);
let ending = numSum / studNums.length;
console.log(Math.round(ending));

//2
let finders = studNums.filter((num) => num > 3);
for (let i = 0; i < finders.length; i++) {
  finders[i] = 5;
}
console.log(finders);

//3
let fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"];
fruits.sort();
console.log(fruits.join(", "));

//4
const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
let noMoreTen = products.filter((item) => item.price < 10000);
console.log(noMoreTen);
let onlyNames = noMoreTen.map((item) => item.name);
console.log(onlyNames);
let sumNums = products.reduce((acc, item) => acc + item.price, 0); // 10
console.log(sumNums);

//5
let ff = [12, 45, 7, 33, 18];

let skoa = ff.some(num => num > 40);
console.log(skoa);

let viago = ff.every(num => num > 5);
console.log(viago);