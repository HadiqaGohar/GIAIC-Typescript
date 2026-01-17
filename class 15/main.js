"use strict";
// class Animal {
//     name : string
//     constructor(myName : string) {
//     this.name = myName 
Object.defineProperty(exports, "__esModule", { value: true });
//     } 
//     makeSound (){
//         console.log("General Sound");
//     }
// }
// //.................. polymorphism....................
// class Dog extends Animal {   //extend link kary ga dog ko animal
// makeSound() {
//     console.log("Woof!!!!!");
// }
// }
// let dog1 = new Dog ("Tom")
// dog1.makeSound()  // like console.log
// let animal1 = new Animal("Tommy");
// animal1.makeSound()
// // class Cat {
// //       name : string;
// //       constructor (name : string){
// //       this.name = name
// //       }
// //     
// //     }
// //       walk (){
// //          console.log("Walking");
// //        }
// //      }
// //     let cat1 = new Cat ("Mano")
// //     cat1.walk()
// class Dress {
//     name : string
//     constructor (myDress : string) {
//         this.name = myDress
//     }
//     Fabric (){
//         console.log("Good Fabric");
//     }
//     Color (){
//         console.log("pink");
//     }
// }
// let dress = new Dress ("Excellent")
// dress.Fabric()
// class ShalwarKameez extends Dress {
//     Fabric() {
//       console.log("Nice");
//     }
// }
// let ShalwarKameez1 = new Dress ("pink")
// ShalwarKameez1.Color()
// class laptop {
//     name : string
//     constructor (myLaptop : string) {
//         this.name = myLaptop
//     }
//     window (){
//         console.log("Dell");
//     }
//     RAM (){
//         console.log("8 GB");
//     }
// }
// let l1 = new laptop ("Dell Laptop")
// l1.RAM()
//............... Encapsulation .....................
// public 
// private console nhi hoga
// protected nested class ke andar use hoga
class Person {
    name;
    age;
    constructor(name, age) {
        this.age = age;
        this.name = name;
        console.log(); // protected class ke andar console hoga
    }
}
let p1 = new Person("Hadiqa", 18);
console.log(p1.name);
// protected
class Teacher extends Person {
    getAge() {
        console.log(this.age);
    }
}
