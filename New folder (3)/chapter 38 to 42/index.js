// ===================== Task 28 =====================
// ===================== Function power calculate karta hai (a^b) using loop =====================

function task28_power(a, b) {

    let result = 1;

    for (let i = 0; i < b; i++) {
        result = result * a;
    }

    return result;
}

console.log(task28_power(2, 4));


// ===================== Task 29 =====================
// ===================== Function check karta hai year leap year hai ya nahi =====================

function task29_checkLeapYear(year) {

    if (year % 4 === 0) {
        return "Haan, Leap Year hai!";
    } else {
        return "Nahi hai bhai!";
    }
}

console.log(task29_checkLeapYear(2032));


// ===================== Task 30 =====================
// ===================== Functions average aur percentage calculate karte hain =====================

function task30_Average(m1, m2, m3) {
    let avg = (m1 + m2 + m3) / 3;
    return avg;
}

function task30_Percentage(m1, m2, m3) {
    let totalObtained = m1 + m2 + m3;
    let percent = (totalObtained / 300) * 100;
    return percent;
}

function task30_mainFunction(s1, s2, s3) {

    let average = task30_Average(s1, s2, s3);
    let percentage = task30_Percentage(s1, s2, s3);

    console.log("Average Marks: " + average.toFixed(2));
    console.log("Total Percentage: " + percentage.toFixed(2) + "%");
}

task30_mainFunction(80, 75, 90);


// ===================== Task 31 =====================
// ===================== Custom function indexOf jaisa kaam karta hai =====================

function task31_myIndexOf(str, letter) {

    for (let i = 0; i < str.length; i++) {
        if (str[i] === letter) {
            return i;
        }
    }

    return -1;
}

console.log(task31_myIndexOf("hello", "e"));


// ===================== Task 32 =====================
// ===================== Function string se vowels remove karta hai =====================

function task32_remove(str) {

    let result = '';

    for (let i = 0; i < str.length; i++) {

        let char = str[i].toLowerCase();

        if (char !== "a" &&
            char !== "e" &&
            char !== "i" &&
            char !== "o" &&
            char !== "u") {

            result += str[i];
        }
    }

    return result;
}

console.log(task32_remove("zainadjsiwockdlyaa"));


// ===================== Task 33 =====================
// ===================== Function do vowels ek sath aane par count karta hai =====================

function task33_countDoubleVowels(text) {

    let count = 0;
    text = text.toLowerCase();

    for (let i = 0; i < text.length - 1; i++) {

        switch (text[i]) {

            case 'a':
            case 'e':
            case 'i':
            case 'o':
            case 'u':

                switch (text[i + 1]) {

                    case 'a':
                    case 'e':
                    case 'i':
                    case 'o':
                    case 'u':
                        count++;
                        break;
                }
        }
    }

    return count;
}

console.log(task33_countDoubleVowels("Pleases read this application and give me gratuity"));


// ===================== Task 34 =====================
// ===================== Distance conversion functions (km se different units mein) =====================

let distance = +prompt("Enter distance in kilometers:");

function task34_toMeters(km) {
    return km * 1000;
}

function task34_toCentimeters(km) {
    return km * 100000;
}

function task34_toFeet(km) {
    return km * 3280.84;
}

function task34_toInches(km) {
    return km * 39370.1;
}

console.log("Meters:", task34_toMeters(distance));
console.log("Centimeters:", task34_toCentimeters(distance));
console.log("Feet:", task34_toFeet(distance));
console.log("Inches:", task34_toInches(distance));


// ===================== Task 35 =====================
// ===================== Function overtime pay calculate karta hai =====================

let hoursWorked = +prompt("Enter total hours worked by employee:");

function task35_calculateOvertime(hours) {

    let overtimePay = 0;

    if (hours > 40) {
        let overtimeHours = hours - 40;
        overtimePay = overtimeHours * 12;
    }

    return overtimePay;
}

let pay = task35_calculateOvertime(hoursWorked);
console.log("Overtime pay: Rs.", pay);


// ===================== Task 36 =====================
// ===================== Function currency notes calculate karta hai (100, 50, 10) =====================

function task36_bank() {

    let amount = +prompt("Enter amount to withdraw (in Rs):");

    let notes100 = 0, notes50 = 0, notes10 = 0;

    notes100 = Math.floor(amount / 100);
    amount = amount % 100;

    notes50 = Math.floor(amount / 50);
    amount = amount % 50;

    notes10 = Math.floor(amount / 10);
    amount = amount % 10;

    console.log("Currency notes to give:");
    console.log("100 Rs notes:", notes100);
    console.log("50 Rs notes:", notes50);
    console.log("10 Rs notes:", notes10);
}

task36_bank();
