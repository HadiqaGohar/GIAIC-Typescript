// class Animal {
//     name : string
//     constructor(myName : string) {
//     this.name = myName 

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
    public name : string
    protected age : number
   
    constructor (name : string , age : number ){
        this.age = age
        this.name = name 
        console.log(this.age);  // protected class ke andar console hoga
        
    }
}
let p1 = new Person ("Hadiqa",18);
console.log(p1.name);


// protected
class Teacher extends Person {
    getAge(){
       console.log(this.age);
        
    }
}
//.................implements.................
// interface type banany ke lye use hota he /  is me ham (type) ka function bhi use karsakty hen
interface Shape {
    draw () : void;

} 
//.........draw a circle..........
class Circle implements Shape {
    draw() : void {
        console.log("Drawing a Circle");
        
    }
}
let c1 = new Circle ()
c1.draw()
//..............draaw square........
class Square implements Shape {
    draw() : void {
        console.log("Drawing a Circle");
        
    }
}
let s1 = new Circle ()
s1.draw()

//.......static members.......
// ...OOP...
// quiz.asharib.xyz