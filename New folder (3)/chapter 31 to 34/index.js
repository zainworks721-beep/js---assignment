
// =================== Task 1 =====================
// ====================== Function current date & time console mein print karta hai ===========
function task1_datePrint() {
    let date = new Date();  // Current date & time create kiya
    console.log("Current date & time:", date);
}
task1_datePrint();


// ================  Task 2 ===================
// =================== Function current month ko words mein alert karta hai ========================
function task2_currentMonth() {
    let months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    let monthIndex = new Date().getMonth();
    alert("Current month: " + months[monthIndex]);
}
task2_currentMonth();


// ======================== Task 3 =================
//  ======================= Function current day ke first 3 letters alert karta hai ==================
function task3_currentDayShort() {
    let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    let dayIndex = new Date().getDay(); // Week day index 0–6
    alert("Today is: " + days[dayIndex]); // Short form show
}
task3_currentDayShort();


// =================== Task 4 =====================
// ==================== Function check karta hai weekend hai ya nahi ==================

function task4_funDayCheck() {
    let day = new Date().getDay();
    if (day === 0 || day === 6) {
        alert("Its Fun day");
    }
}
task4_funDayCheck();


// ==================== Task 5 ===============================
// ======================= Function check karta hai month ke first 15 din hain ya last days =================

function task5_firstOrLastDays() {
    let todayDate = new Date().getDate();
    if (todayDate < 16) {
        alert("First fifteen days of the month");
    } else {
        alert("Last days of the month");
    }
}
task5_firstOrLastDays();


// ===================== Task 6 ======================
// ==================== Function Jan 1, 1970 se ab tak ke minutes calculate karta hai ======================

function task6_minutesSince1970() {
    let now = new Date();
    minutesSince1970 = Math.floor(now.getTime() / (1000 * 60)); // milliseconds → minutes
    console.log("Minutes since Jan 1, 1970:", minutesSince1970);
}
task6_minutesSince1970();


//==================== Task 7 ======================
// =========================== Function check karta hai AM hai ya PM ===============

function task7_amPmCheck() {
    let hour = new Date().getHours(); // 0–23
    if (hour < 12) {
        alert("Its AM");
    } else {
        alert("Its PM");
    }
}
task7_amPmCheck();


// ====================== Task 8 =====================
// ===================== Function last day of last month of 2020 ki date object banata hai ====================

function task8_laterDate2020() {
    let laterDate = new Date(2020, 11, 31);
    console.log("Later Date:", laterDate);
}
task8_laterDate2020();


// ===================== Task 9 ========================

// ===================  Function June 18, 2015 (1st Ramadan) se ab tak ke days calculate karta hai ==============

function task9_daysSinceRamadan() {
    let ramadanStart = new Date(2015, 5, 18); // June 18, 2015 (month 5 = June)
    let today = new Date();

    let diff = today - ramadanStart; // milliseconds difference
    let daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24)); // milliseconds → days

    alert(daysPassed + " days passed since 1st Ramadan");
}
task9_daysSinceRamadan();


// ======================== Task 10 ================
// ======================= Function Jan 1, 2015 aur Jan 1, 1970 ke beech seconds calculate karta hai ==============

function task10_secondsSince2015() {

    let refDate = new Date(1970, 0, 1);
    let start2015 = new Date(2015, 0, 1);

    let diff = start2015 - refDate; // milliseconds difference

    let seconds = Math.floor(diff / 1000); // milliseconds → seconds

    console.log("Seconds from 1970 to 2015:", seconds);
}
task10_secondsSince2015();




// ===================== task 11 =========================
// ==================== Function 1 hour aage set karta hai aur print karta hai ======================

function dateOBJ() {
    let today = new Date();
    let hour = today.getHours() + 1;
    today.setHours(hour);
    console.log(today);
}
dateOBJ();

// ====================== task 12 ===================
// ========================= Function date 100 years back set karta hai aur alert karta hai ==============
function year() {
    let today = new Date();
    let year = today.getFullYear();
    today.setFullYear(year - 100);
    alert("Date 100 years back: " + today);
}
year();

// ================ task 13 ===============
// ==================== Function birth year input lega aur age calculate karega ========================

function age() {
    let birth = prompt("Enter your birth year");
    alert(`Your birth year is: ${birth}`);

    let birthDate = new Date(birth);
    let today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    // ========= Month & day check for exact age ==========

    if (today.getMonth() < birthDate.getMonth() || (birthDate.getMonth() === today.getMonth() && birthDate.getDate() < today.getDate())) {
        age--;
    }
    alert(`Your age is: ${age}`);
}
age();

// ================== task 14 ====================
// =============== K-Electric Bill Example ==================

function bill() {
    let today = new Date();
    let units = 345;
    let charges = 16;
    let netAmount = units * charges;
    let latePaymentSurcharge = 350;
    let grossAmount = netAmount + latePaymentSurcharge;

    let months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    // HTML output using document.write

    document.write(`<h1> K-Electric Bill </h1>`);
    document.write(`<p>Customer Name : jonny <p/>`);
    document.write(`<p>Month :  ${months[today.getMonth()]} <p/>`);
    document.write(`<p>Number of units: ${units} </p>`);
    document.write(`<p>Charges per unit: ${charges} <span>PKR</span> </p>`);
    document.write(`<p>Net Amount Payable (within Due Date): ${netAmount.toFixed(2)} <span>PKR</span> </p>`);
    document.write(`<p>Late Payment Surcharge: ${latePaymentSurcharge} <span>PKR</span> </p>`);
    document.write(`<p>Gross Amount Payable (after Due Date): ${grossAmount.toFixed(2)} <span>PKR</span> </p>`);
}
bill();
