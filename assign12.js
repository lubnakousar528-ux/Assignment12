/* PART 1 – Arithmetic 
  E-commerce cart total price */

let item1 = 200;
let item2 = 150;
let item3 = 100;
let total = item1 + item2 + item3;
console.log("Total Price=", total);
// 10% discount calculate

let price = 1000;
let discount = price * 0.10;

let finalPrice = price - discount;

console.log("Final Price:", finalPrice);

// 18% tax add karna
let amount = 500;

let tax = amount * 0.18;

let totalBill = amount + tax;

console.log("Total Bill:", totalBill);

// BMI Calculator

let weight = 70;
let height = 1.7;

let bmi = weight / (height * height);

console.log("BMI:", bmi);
// Monthly salary after tax
let salary = 50000;

let stax = salary * 0.10;

let finalSalary = salary - stax;

console.log("Salary after tax:", finalSalary);

// Average rating (5 users)

let r1 = 4;
let r2 = 5;
let r3 = 3;
let r4 = 4;
let r5 = 5;

let average = (r1 + r2 + r3 + r4 + r5) / 5;

console.log("Average Rating:", average);

// Delivery charge calculator
let orderAmount = 800;
let delivery;

if (orderAmount > 1000) {
delivery = 0;
} else {
delivery = 100;
}

console.log("Delivery Charge:", delivery);
// Simple Interest calculator
let p = 10000;
let r = 5;
let t = 2;

let si = (p * r * t) / 100;

console.log("Simple Interest:", si);
// Remaining balance

let balance = 5000;
let withdraw = 2000;

let remaining = balance - withdraw;

console.log("Remaining Balance:", remaining);

// Minutes → Hours Converter
let minutes = 130;

let hours = Math.floor(minutes / 60);
let remainingMinutes = minutes % 60;

console.log(hours + " hours " + remainingMinutes + " minutes");

/*PART 2 – If Else
 1️⃣ Login System */

 let username = "admin";
let password = "1234";

if (username === "admin" && password === "1234") {
console.log("Login Successful");
} else {
console.log("Invalid Login");
}
// Age restriction
let age = 16;

if (age >= 18) {
console.log("Access Allowed");
} else {
console.log("Access Denied");
}
// Discount System
let order = 250;

if (order > 200) {
console.log("20% Discount");
}
else if (order > 100) {
console.log("10% Discount");
}
else {
console.log("No Discount");
}
// Student Grade
let marks = 75;

if (marks >= 80) {
console.log("Grade A");
}
else if (marks >= 60) {
console.log("Grade B");
}
else if (marks >= 40) {
console.log("Grade C");
}
else {
console.log("Fail");
}

// Weather advisory
let weather = "hot";

if (weather === "hot") {
console.log("Drink more water");
}
else if (weather === "cold") {
console.log("Wear warm clothes");
}
else if (weather === "rainy") {
console.log("Take an umbrella");
}












