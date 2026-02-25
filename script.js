//task 1
let field1 = "Hello";
let field2 = "World";

if (field1 !== "" && field2 !== "") {
  console.log("Обидва поля заповнені");
} else {
  console.log("Не всі поля заповнені");
}

// task 2
let num1 = 7;
let num2 = 5;

let sum = num1 + num2;

if (sum > 10) {
  console.log("Сума більша за 10");
} else {
  console.log("Сума менша або дорівнює 10");
}

// task 3
let text = "Hello there";

if (text.includes("JavaScript")) {
  console.log("Текст містить слово JavaScript");
} else {
  console.log("Текст не містить слово JavaScript");
}

// task 4
let number = 11;

if (number > 10 && number < 20) {
  console.log("Число входить в діапазон від 10 до 20");
} else {
  console.log("Число не входить в діапазон від 10 до 20");
}

// task 5
let name = "Illya";
let email = "Illya@gmail.com";
let password = "656565";

if (
  name.length >= 3 &&
  email.includes("@") &&
  email.indexOf("@") < email.lastIndexOf(".") &&
  password.length >= 6
) {
  console.log("Перенаправлення на іншу сторінку");
} else {
  console.log("Помилка: неправильне заповнення");
}
