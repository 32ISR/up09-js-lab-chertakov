
// 1;;; <- обожает точки с запятой;
console.log(""); // пропуск;
let sentence = "  javascript — это просто!  ";

const cleanSent = sentence.trim();
console.log(cleanSent[0].toUpperCase() + cleanSent.slice(1));

// 2;;;;
let studentName = "Иванов Иван";
let studentGroup = "ИСР-31";
let studentNum = 4.75;

console.log(
    "Студент: " + studentName + ", " +
    "Группа: " + studentGroup + ", " +
    "Средний балл: " + studentNum
)

// 3;
let distDate = "2025-03-15";
let splitDate = distDate.split("-");
console.log(splitDate[2] + "." + splitDate[1] + "." + splitDate[0]);

//4
let str = "Node.js разработчик";

console.log(str.startsWith("Node"));
console.log(str.endsWith("разработчик"));

//5
let numfo = '42';
console.log(numfo.padStart(8, '0'));