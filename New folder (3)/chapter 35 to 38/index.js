// ===================== Task 15 =====================
// ===================== Function current date & time console mein print karta hai =====================

function task15_showDateTime() {
    let now = new Date();
    console.log("Current Date & Time:", now.toString());
}
task15_showDateTime();


// ===================== Task 16 =====================
// ===================== Function first & last name greet karta hai =====================

function task16_greeting(firstNam = "Hello", lastNam = "User") {
    alert(`${firstNam} ${lastNam}`);
}
task16_greeting("Zain", "Ul Abdin");


// ===================== Task 17 =====================
// ===================== Function do numbers ka sum return karta hai =====================

function task17_addNum() {
    let num1 = +prompt("Enter number 1");
    let num2 = +prompt("Enter number 2");
    return num1 + num2;
}

let result17 = task17_addNum();
console.log(`Sum of two numbers: ${result17}`);


// ===================== Task 18 =====================
// ===================== Function operator ke hisaab se calculation karta hai =====================

function task18_calculate(num1, num2, operator) {

    if (operator === "+") {
        return num1 + num2;
    } else if (operator === "-") {
        return num1 - num2;
    } else if (operator === "/") {
        return num1 / num2;
    } else if (operator === "*") {
        return num1 * num2;
    } else {
        return "Invalid operator";
    }
}

let result18 = task18_calculate(4, 34, "-");
console.log(result18);


// ===================== Task 19 =====================
// ===================== Function number ka square return karta hai =====================

function task19_squareNumber(num) {
    return num * num;
}

console.log(task19_squareNumber(5));


// ===================== Task 20 =====================
// ===================== Function start se end tak counting print karta hai =====================

function task20_counting(start, end) {
    for (let i = start; i <= end; i++) {
        console.log(i);
    }
}

task20_counting(1, 5);


// ===================== Task 21 =====================
// ===================== Function factorial calculate karta hai =====================

function task21_factorial(n) {

    if (n === 0 || n === 1) return 1;

    let result = 1;

    for (let i = n; i >= 1; i--) {
        result = result * i;
    }

    return result;
}

console.log(task21_factorial(5));


// ===================== Task 22 =====================
// ===================== Nested function hypotenuse calculate karta hai =====================

function task22_hypotenuse(a, b) {

    function square(n) {
        return n * n;
    }

    let sumSquare = square(a) + square(b);
    return Math.sqrt(sumSquare);
}

console.log(task22_hypotenuse(3, 4));


// ===================== Task 23 =====================
// ===================== Function rectangle ka area calculate karta hai =====================

function task23_calculateArea(width, height) {
    return width * height;
}

console.log(task23_calculateArea(8, 4));


// ===================== Task 24 =====================
// ===================== Function check karta hai string palindrome hai ya nahi =====================

function task24_checkPalindrome(str) {

    let reversed = str.split('').reverse().join("");

    if (str === reversed) {
        return "Palindrome";
    } else {
        return "Not a palindrome";
    }
}

console.log(task24_checkPalindrome("level"));


// ===================== Task 25 =====================
// ===================== Function har word ka first letter uppercase karta hai =====================

function task25_uppercase(str) {

    let words = str.split(" ");

    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }

    return words.join(" ");
}

console.log(task25_uppercase("hello my name is zain"));


// ===================== Task 26 =====================
// ===================== Function longest word find karta hai =====================

function task26_findLongest(str) {

    let words = str.split(" ");
    let bigWord = words[0];

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > bigWord.length) {
            bigWord = words[i];
        }
    }

    return bigWord;
}

console.log(task26_findLongest("the ahdsoev hello zain zainwdwfsf"));


// ===================== Task 27 =====================
// ===================== Function string mein specific letter count karta hai =====================

function task27_countLetter(str, letter) {

    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === letter) {
            count++;
        }
    }

    return count;
}

console.log(task27_countLetter("JSResourceS.com", "o"));




//  ========================== task 28 samjh nh arh th isliye chor diya ===============================
