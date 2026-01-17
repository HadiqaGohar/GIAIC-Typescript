// function parentFunction (func : () => void){
//     console.log("I am parent Function");
//     func()
// }

// function childFunction (){
//     console.log("I am Child Function");
    
// }
// parentFunction(childFunction)


// // acheive concurrency

// console.log("One");

// function greet(){
//     console.log("hello");
    
// }
// setTimeout(function () {
//     console.log("Hello World!");
    
// }, 2000)  //2 sec * 1000 = 2000
// console.log("Two");




// function washing(callback){  // : () => void
//     console.log("washing Started...");
//     setTimeout(() => {
//         console.log("Washing process done!");
//         callback();
//     }, 5000)
// }
// function soaking(callback){
//     console.log("Soaking started...");
//     setTimeout(() => {
//         console.log("Soaking done!");
//         callback()
//     }, 3000)
// }
// function drying (){
//     console.log("drying start");
//     setTimeout(() => {
//         console.log("drying done!");
        
//     }, 2000)
// }
// console.log("foalding laundry");

// washing(() => {
//     soaking(() => {
//         drying () ;   // drying me kuch h hi nhi
//     })
// })
// console.log("biryani");



//................................promises .......................................................

const promise = new Promise((resolve , reject) => {
    resolve("success")
    //reject("Error");
})
console.log(promise);

promise.then((value) => {
    console.log(value);
    
})
const returns = new Promise((resolve,reject) => {
    setTimeout(() => {
        resolve("Money return")
    }, 3000)
})


returns
.then((value) => {    //true
    console.log(value);
    console.log('thanks for returning money');
    
})
.catch ((value) => {     //false
    console.log(value);
    console.log("sorrt im are unable to return money");
    
})
