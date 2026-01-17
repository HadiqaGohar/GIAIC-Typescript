"use strict";
//declaration means only data type
//data type
//object ki type me type alag defined karty hen aur value alag assign karty hen
let user1;
// object
user1 = {
    name: "Mansha",
    role: "father",
    age: 48
};
console.log(user1.age);
// object
let user2 = {
    name: "Mansha",
    role: "father",
    age: 44,
    // nested object
    children: {
        name: "Musfirah",
        age: 22,
        role: "daugther"
    }
};
console.log(user2.age);
console.log(user2.children.name);
console.log(`${user2.age} ${user2.children.age}`);
//litteral type // data type
// union litteral type means 
// | union
// "" litteral
let trafficLight = "red";
let drink = "tea";
console.log(trafficLight);
console.log(drink);
let student1 = {
    name: "Hasan",
    rollNumber: 1234
};
let teacher1 = {
    name: "hasseb",
    salary: 10000 //dollar
};
console.log(student1.name);
console.log(teacher1.salary);
// intersection   &
let both = {
    name: "Ayesha",
    rollNumber: 11245,
    salary: 5000
};
console.log(both.name);
