// Ex 1

let name = "Aliyar";
console.log(name); // Output : Aliyar
name = "Christmas!";
console.log(name); // Output : Christmas!

const year = 2026;
console.log(year); // Output : 2026
// year = 2027;
// console.log(year); // Output : Uncaught TypeError: Assignment to constant variable.

// Ex 2

// Команда var устаревшая потому что она менее надежная и предсказуймая чем let и const

// Ex 3

let nullNum = null;
console.log(String(nullNum));
console.log(Number(nullNum));

let undefinedNum = undefined;
console.log(String(undefinedNum));
console.log(Number(undefinedNum));

let NaNnum = NaN;
console.log(NaNnum);

let BooleanNum = Boolean(7);
console.log(BooleanNum);

// Ex 4

// 1 : строку в число

let num = "14.08";
console.log(Number(num));
console.log(parseInt(num));

// 2 : число в строку

let num2 = 14.08;
console.log(String(num2));
console.log(num2.toString());

// Ex 5

let float = 14.08;
console.log(String(float));

// Ex 6

let car = prompt("Write your name");
console.log(car);