"use strict";
// union |
let age;
age = 18;
age = "hello world";
age = `true`;
age = `true ${200}`;
age = `true ${99 + 1}`;
console.log(age);
// type
console.log(typeof age);
// narrowing
age = 18;
age.toFixed(2);
console.log(age);
age = "18";
age.toUpperCase();
console.log(age);
console.log(Math.random()); //generate random number
console.log(Math.random() * 100); //generate random number
// if ?    else :
let value = Math.random() > 0.6 ? "Hadiqa Gohar" : 18;
console.log(value);
let user = {
    firstName: "Hadiqa",
    middleName: null,
    lastName: "Gohar",
};
console.log(user);
// null is bug  
let age1 = null;
;
;
let farazOrder = {
    food: "Biyani",
    drink: "ishting",
};
let umerOrder = {
    food: "Biryani",
};
umerOrder = farazOrder;
console.log(umerOrder);
// farazOrder = umerOrder // ishting khn h
