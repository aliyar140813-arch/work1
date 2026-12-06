let a = 10;
let b = 5;
let c = 2;

let sumofall = a + b + c;
console.log(sumofall);

let sumoftwo = (a + c) - b;
console.log(sumoftwo);

let abc = (a * b) / c;
console.log(abc);

let ostatok = a % b;
console.log(ostatok);

let x = 7;

let incriment = x;
++incriment;
console.log(incriment);

let decriment = x;
--decriment;
console.log(decriment);

let text = "The result is: " + (4 + 5);
console.log(text);

let isBothTrue = a > 0 && b > 0;
console.log(isBothTrue); //true

let checkC = c > 10 && c == 2;
console.log(checkC); //false

let dividing = a / c != 5;
console.log(dividing); //false

one = '10';
two = "10";

let checking = one == two;
let checking2 = one === two;
console.log(checking); // true , Потому что == проверяет равность чисел .
console.log(checking2); // true , Потому что === проверяет равность чисел и учитывает это число или строка .

let x2 = 12;
let lastex = (x2 % 2 == 0 && x2 % 3 == 0) || x2 % 6 != 0;
console.log(lastex);

let y2 = 15;
console.log(y2 > 10 && y2 < 5);