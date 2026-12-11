// Start !

// Ex 1

let numberofuser = prompt("Введите число :");
if (numberofuser > 10) {
    console.log("Число больше 10");
}
else {
    console.log("Число меньше или равно 10");
}

// Ex 2

let confirmDelete = confirm("Хотите ли вы удалить файл ?");
if (confirmDelete) {
    console.log("Файл удален");
}
else {
    console.log("Удаление отменено");
}

// Ex 3

let ageofuser = prompt("Введите свой возраст :");
if (ageofuser < 18) {
    console.log("Вы еще подросток");
}
else if (ageofuser > 18 && ageofuser < 30) {
    console.log("Вы молодой взрослый");
}
else {
    console.log("Вы взрослый");
}

// Ex 4

let numbernum = prompt("Введите число :");
if (numbernum / 2) {
    console.log("Четное число");
}
else {
    console.log("Нечетное число");
}

// Ex 5

let day = prompt("Введите число от 1 до 7 :");
switch (day) {
    case "1":
        mess = "Monday";
        break;
    case "2":
        mess = "Tuesday";
        break;
    case "3":
        mess = "Wednesday";
        break;
    case "4":
        mess = "Thursday";
        break;
    case "5":
        mess = "Friday";
        break;
    case "6":
        mess = "Saturday";
        break;
    case "7":
        mess = "Sunday";
        break;
    default:
        mess = "Unknown day";
}
console.log(mess);

// Ex 6

let stword = prompt("Введите первое число из двух 1 / 2");
let ndword = prompt("Введите второе число из двух 2 / 2");
if (stword == ndword) {
    console.log("Числа равны");
} else if (stword > ndword) {
    console.log("Первое число больше");
} else {
    console.log("Второе число больше");
}

// Finish !