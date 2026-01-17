// class 14
// objected orienteded programming
// kam ko asan karti he / class use hota he object banany k lye
// class is a blue print use to make object
// encapsulations , abstraction , polymorphism , inheritance , class ,object
// step 11 oop
// special function 
 

class Person {
    name = "Hadiqa";
    age = 18;
    constructor (name : string , age : number){
    this.name = name;
    this.age = age;

    }

    Walk () {
        console.log(this.name,this.age,"Walking...");
        
    }
} 
// new object create

 let p1 = new Person ("Gohar",18) ;
let p3 = new Person ("Wajiha",13) ;
let p4 = new Person ("Noor",4) ;
// p1.name = "Gohar"
console.log(p1.name,p1.Walk); // [function (anonymous)]
console.log(p3);
console.log(p4);
p1.Walk()
p3.Walk()
p4.Walk()

console.log("-----------------------------------------------------------------------------------");


// let p2 = new Person () ;
// console.log(p2);

// incapsulation
class Student {
    // public
    public name:string;
    fatherName: string;
    // ye privite he . class ke bahar use nhi hogi
    private rollNumber: number;
    // readonly
    readonly age: number;
constructor(name:string, fatherName:string,rollNumber:number,age:number  ){
    this. name = name
    this.fatherName = fatherName
    this.rollNumber = rollNumber
    this.age = age
}
}
let st = new Student("Hadiqa","Ashraf",224858,18)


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

class Cat {
    name : string;
    constructor (name : string){
    this.name = name
    }
    Miyaon(){
      console.log("Miyano!");
      
    }
    walk (){
      console.log("Walking");
      
    }
  }
  let cat1 = new Cat ("Tommy")
  cat1.Miyaon()

  console.log("----------------------------------------------------------------------------------------");


  // animal
  class Animal {
    name : string;
    constructor (name : string){
        this.name = name
        
    }
// walk is a function
    walk (){
        console.log("Walking");
        
    }
  }

  class Dog extends Animal {
    
    constructor(name : string) {
        super (name) //animal constructor
    }
    woof(){
        console.log("woooooof");
        
    }

  }

  let d1 = new Dog("Tommy")
  d1.name