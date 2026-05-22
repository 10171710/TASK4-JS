//Task 1 — Smart Attendance Checker
//Concept:
//if else
//logical operator
//function
//Scenario:
//A student can enter exam hall only if:
//attendance >= 75
//fees paid = true
//Expected:
//Allowed for Exam
//Otherwise:
//Not Allowed

function checkExamAttendance(attendance, feesPaid) {

    if (attendance >= 75 && feesPaid == true) {
        console.log("Allowed for Exam");
    } else {
        console.log("Not Allowed");
    }

}

// Function call
checkExamAttendance(80, true);

//Task 2 — Mobile Password Strength Checker
//Concept:
//string
//conditions
//Requirement:
//Check password:
//minimum 8 characters
//should contain number
//should contain uppercase
//Example:
//Abc12345
//Output:
//Strong Password

function checkPassword(password) {

    let hasNumber = /\d/.test(password);
    let hasUppercase = /[A-Z]/.test(password);

    if (password.length >= 8 && hasNumber && hasUppercase) {
        console.log("Strong Password");
    } else {
        console.log("Weak Password");
    }

}

// Function call
checkPassword("Abc12345");

//Task 3 — Find Second Largest Number
//Concept:
//loop
//conditions
//variables
//Input:
//[10,50,80,20,90,70]
//Output:
//80

let numbers = [10, 50, 80, 20, 90, 70];

let largest = 0;
let secondLargest = 0;

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] > largest) {
        secondLargest = largest;
        largest = numbers[i];
    } 
    else if (numbers[i] > secondLargest && numbers[i] < largest) {
        secondLargest = numbers[i];
    }

}

console.log(secondLargest);

//Task 4 — Bus Seat Booking System
//Concept:
//array
//loop
//conditions
//Requirement:
//Create 10 seats.
//If seat booked:
//Seat Already Booked
//Else:
//Seat Booked Successfully

let seats = new Array(10).fill(false);

// Function to book seat
function bookSeat(seatNumber) {

    if (seatNumber < 1 || seatNumber > 10) {
        console.log("Invalid Seat Number");
        return;
    }

    if (seats[seatNumber - 1] == true) {
        console.log("Seat Already Booked");
    } else {
        seats[seatNumber - 1] = true;
        console.log("Seat Booked Successfully");
    }
}

// Booking seats
bookSeat(3);
bookSeat(3);

//Task 5 — ATM Cash Withdraw Logic
//Concept:
//function
//return
//conditions
//Rules:
//balance = 10000
//user cannot withdraw more than balance
//minimum balance should maintain 1000
//Example:
//Withdraw:
//9500

let balance = 10000;

function withdraw(amount) {

    if (amount > balance) {
        return "Insufficient Balance";
    }

    if ((balance - amount) < 1000) {
        return "Insufficient Balance";
    }

    balance = balance - amount;

    return "Withdraw Successful. Remaining Balance: " + balance;
}

// Function call
console.log(withdraw(9500));

//Task 6 — Product Search Engine
//Concept:
//array
//for of
//string methods
//Requirement:
//Search product from array.
//Example:
//["iphone","samsung","realme","oppo"]
//Search:
//realme

let products = ["iphone", "samsung", "realme", "oppo"];

let search = "realme";
let found = false;

for (let product of products) {

    if (product.toLowerCase() === search.toLowerCase()) {
        console.log("Product Found: " + product);
        found = true;
        break;
    }

}

if (!found) {
    console.log("Product Not Found");
}


//Task 7 — Voting Eligibility System
//Concept:
//nested if
//logical operators
//Rules:
//Person can vote only if:
//age >= 18
//has voter id
//citizenship = Indian

function checkVoting(age, hasVoterId, citizenship) {

    if (age >= 18) {

        if (hasVoterId == true && citizenship == "Indian") {
            console.log("Eligible to Vote");
        } else {
            console.log("Not Eligible to Vote");
        }

    } else {
        console.log("Not Eligible to Vote");
    }

}

// Function call
checkVoting(20, true, "Indian");

//Task 8 — Online Food Order Bill
//Concept:
//function
//parameters
//arithmetic operators
//Requirement:
//Calculate:
//food price
//GST
//delivery charge
//discount

function calculateBill(foodPrice, gst, deliveryCharge, discount) {

    let gstAmount = (foodPrice * gst) / 100;

    let totalBill = foodPrice + gstAmount + deliveryCharge - discount;

    console.log("Food Price: " + foodPrice);
    console.log("GST: " + gstAmount);
    console.log("Delivery Charge: " + deliveryCharge);
    console.log("Discount: " + discount);
    console.log("Total Bill: " + totalBill);
}

// Function call
calculateBill(500, 5, 40, 50);

//Task 9 — Reverse Word Without reverse()
//Concept:
//loop
//string
//Input:
//javascript

let word = "javascript";
let reversed = "";

for (let i = word.length - 1; i >= 0; i--) {
    reversed = reversed + word[i];
}

console.log(reversed);

//Task 10 — Mini Instagram Like System
//Concept:
//variable
//function
//ternary operator
//Requirement:
//When user clicks like:
//Liked ❤️
//Else:
//Like 🤍
//Also maintain total likes count.

let isLiked = false;
let totalLikes = 0;

function toggleLike() {

    isLiked = !isLiked;

    isLiked ? totalLikes++ : totalLikes--;

    console.log(isLiked ? "Liked ❤️" : "Like 🤍");
    console.log("Total Likes: " + totalLikes);
}

// Function calls
toggleLike();
toggleLike();