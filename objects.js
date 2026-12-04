//1
const book = {
    title: "Мастер и Маргарита",
    author: "Булгаков М.А.",
    year: "1967",
    pages: "480",
    available: true,
    info() {
        return `«${this.title}», ${this.author}, ${this.year} г., ${this.author} стр.`;
    }
};
console.log(book.info());

//2
const { title, author, rating = 0 } = book;

console.log(title);
console.log(author);
console.log(rating);

//3
const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false },
]
console.log(students.filter((item) => item.passed == true));
console.log(students.map((item) => item.passed == true));

//4
let u1 = { name: "Иван", age: 20, city: "Казань" };
let u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" };

function splitUsers(user1, user2){
  return {...user1,...user2};
}

console.log(splitUsers(u1, u2));

//5
function countByField(arr, field) {
  const counti = {};

  for (let i = 0; i < arr.length; i++) {
    const value = arr[i][field];

    if (counti[value]) {
      counti[value] += 1;
    } else {
      counti[value] = 1;
    }
  }
  return counti;
}

console.log(countByField(students, 'passed'));