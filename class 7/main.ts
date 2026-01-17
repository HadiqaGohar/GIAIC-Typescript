let greet = () => {
    "Hello world";        //arrow function or lambda function
}
let message = greet();
console.log(message)   //undefined





let greets = () => {
  return  "Hello world";        //arrow function
}
let messages = greets();
console.log(message)            // hello world


//block ke bahir jo cheze use na karsaken wo local variable kehlaty hen
// global variable ko kahen bhi use karsakty hen

 let car = {
    name : "rollsroyal",
    year : 2023
 }
console.log(car);