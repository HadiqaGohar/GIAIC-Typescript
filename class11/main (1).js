"use strict";
// sting methods
let firstName = "Hadiqa";
console.log(firstName.toUpperCase());
console.log(firstName.toLocaleUpperCase());
console.log(firstName.toLowerCase());
console.log(firstName.toLocaleLowerCase());
console.log(firstName.charAt(0).toUpperCase()); //H
//decimals
let num = 2;
console.log(num.toFixed(4)); //2.0000
// unknown type length
// DATA TYPE // explict casting steo 06
let nameFull = "gohar";
console.log(nameFull.length); //5
console.log(nameFull.length); //5
// as   undefined
let num1 = 3;
console.log(num1.length); //ye use nhi hotA
// void
function greet() {
    return "Hello World";
}
console.log(greet());
function greets() {
    let age = 2;
    return age;
}
console.log(greets());
// undefined
function greetss() {
    let age = 18;
}
console.log(greetss());
function join(...arr) {
    console.log(arr.join("|"));
}
join("ali", "arham", "osama");
function sum(num2, num3) {
    console.log(num2 + num3);
}
sum(4, 7);
function login(email, password) {
    console.log("login");
}
login("email", "password");
