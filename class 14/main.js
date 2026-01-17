// objected orienteded programming
// kam ko asan karti he / class use hota he object banany k lye
// class is a blue print use to make object
// encapsulations , abstraction , polymorphism , inheritance , class ,object
// step 11 oop
// special function 
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = "Hadiqa";
        this.age = 18;
        this.name = name;
        this.age = age;
    }
    Person.prototype.Walk = function () {
        console.log(this.name, this.age, "Walking...");
    };
    return Person;
}());
// new object create
var p1 = new Person("Gohar", 18);
var p3 = new Person("Wajiha", 13);
var p4 = new Person("Noor", 4);
// p1.name = "Gohar"
console.log(p1.name, p1.Walk); // [function (anonymous)]
console.log(p3);
console.log(p4);
p1.Walk();
p3.Walk();
p4.Walk();
console.log("-----------------------------------------------------------------------------------");
// let p2 = new Person () ;
// console.log(p2);
// incapsulation
var Student = /** @class */ (function () {
    function Student(name, fatherName, rollNumber, age) {
        this.name = name;
        this.fatherName = fatherName;
        this.rollNumber = rollNumber;
        this.age = age;
    }
    return Student;
}());
var st = new Student("Hadiqa", "Ashraf", 224858, 18);
console.log("----------------------------------------------------------------------------------------");
// inheritance
// dog
// class Dog {
//   name : string;
//   constructor (name : string){
//   this.name = name
//   }
//   woof (){
//     console.log("woof woof!");
//   }
//   walk (){
//     console.log("Walking");
//   }
// }
// let dog1 = new Dog ("Tommy")
// dog1.woof()
console.log("----------------------------------------------------------------------------------------");
// cat
var Cat = /** @class */ (function () {
    function Cat(name) {
        this.name = name;
    }
    Cat.prototype.Miyaon = function () {
        console.log("Miyano!");
    };
    Cat.prototype.walk = function () {
        console.log("Walking");
    };
    return Cat;
}());
var cat1 = new Cat("Tommy");
cat1.Miyaon();
console.log("----------------------------------------------------------------------------------------");
// animal
var Animal = /** @class */ (function () {
    function Animal(name) {
        this.name = name;
    }
    // walk is a function
    Animal.prototype.walk = function () {
        console.log("Walking");
    };
    return Animal;
}());
var Dog = /** @class */ (function (_super) {
    __extends(Dog, _super);
    function Dog(name) {
        return _super.call(this, name) || this; //animal constructor
    }
    Dog.prototype.woof = function () {
        console.log("woooooof");
    };
    return Dog;
}(Animal));
var d1 = new Dog("Tommy");
d1.name;
