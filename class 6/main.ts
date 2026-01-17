// // let isHungry = true;
// // let snake = isHungry ? "apple" : "water"
// // console.log (`You should have some ${snake} .`);

// // let age = 18;
// // let message = age >= 18 ? "you are allowed" : "you are not allowed"
// // console.log (message)

//  function halfFryEgg() {
//     let cocked = 1 + 1.5 + 2
//     //EGG + BUTTER +SALT
//     console.log (cocked)
//  }
//  halfFryEgg()

//  function greet () {
//     return "hadiqa"
//  }
//  let myMessage = greet();
//  console.log (myMessage)


//  function sun () {
//     return 2+2
//  }
//  let result = sun()
//  console.log (result)



//  function sum (num1 : number, num2 : number) {    //parameters  ""
//     return num1+num2
//  }
//  let results = sum(18,16)
//  console.log (results)



//  function num (num1 : number, num2 : number) {    //parameters  ""
//     return num1-num2
//  }
//  let res = num(18,16)
//  console.log (res)



 function halfEgg (egg : number = 1 , butter : number = 2, salt : number = 3) {
    return egg - butter - salt ;
 }
 let response : number = halfEgg ()
 console.log (response)