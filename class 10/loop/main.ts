// for (let i = 0 ; i <= 5 ; i++){
//     console.log("Hadiqa Gohar")
// }

// infinite loop jo roky ga nahi
// Hello...........unlimited  
// for (let print = 0 ; true ; print++) {
//     console.log("Hello")
// }

// ek dafa bhi nhi chaly ga
// for (let print = 0 ; false ; print++) {
//     console.log("Hello")
// }

// 1,2,3,4,5........unlimited
// for (let print = 0 ; true ; print++) {
//     console.log(print)
// }

// for (let print = 1 ; print <= 101 ; print++) {
//     console.log("Hello",print)  //1.......100
// }
// for (let print = 1 ; print <= 101 ; ++print) {
//     console.log("Hello",print)  //1.......101
// }

// for (let print = 1 ; print < 101 ; print++) {
//     console.log("Hello",print)  //1.......100
// }

// for (let print = 1 ; print < 100 ; print++) {
//     console.log("Hello",print)  //1.......99
// }



for (let print = 5 ; print > 0 ; --print) {
    console.log("Hello",print)  //5........1 reverse
}

let fruit = ["Apple","Mango","Banana","orange"]

// let i=3
// fruit[i]
// console.log(fruit[i])   //orange

for (let i = 0 ; i <= 3 ; i++){
   console.log( fruit[i])   //Apple Mango Banana orange
} 
for (let i = 0 ; i <= 3 ; i++){
    console.log( fruit[0])   //Apple 
 }  

 // error nhi ayga ksi sorat me bhi
 let num1 : any ;
 num1.abc.xyz
 num1 = true
 num1 = "Hadiqa"
 num1 = 1 


 // unknown
 let num : unknown ;
 //num.abc.xyz error kion ke hamne value nhi btai
 num = true
 num = "Hadiqa"
 num = 1

 //unknown = any
 let num3 : any = 3
 let num4 : unknown = 4
 num3=num4
 num4=num3

  //unknown = number
  let num5 : number = 3
  let num6 : unknown = 4
  num6=num5    
  num5=num6