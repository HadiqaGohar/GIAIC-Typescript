
// sting methods
let firstName = "Hadiqa"
console.log(firstName.toUpperCase())
console.log(firstName.toLocaleUpperCase())
console.log(firstName.toLowerCase())
console.log(firstName.toLocaleLowerCase())
console.log(firstName.charAt(0).toUpperCase());  //H

//decimals
let num = 2
console.log(num.toFixed(4));  //2.0000
// unknown type length
// DATA TYPE // explict casting steo 06

let nameFull : unknown= "gohar"
console.log((nameFull as string).length) //5
console.log((<string>nameFull).length)  //5
// as   undefined
let num1 : number = 3
console.log((num1 as unknown as string).length)  //ye use nhi hotA

// void
function greet () : string {
    return "Hello World"
}
console.log(greet())

function greets () : number {
    let age = 2
    return age;
}
console.log(greets())

// undefined
function greetss () : void {
    let age = 18;
}
console.log(greetss())

function join (...arr : string[]) {
    console.log (arr.join("|"))
}
join("ali","arham","osama")


function sum (num2 : number , num3 : number) : any {
  console.log(num2+num3)
}
sum(4,7);

//overload
// function add (num1 : number, num2 : number) : void;
// function add (num1 : number, num2 : string) : void;
// function add (num1 : string, num2 : string) : void;
// function add (num1 : number, num2 : number) : void {
//     return num1+num2
// }
// add (6,7)


function login (email : string): void ;
function login (email : any , password : string) : void
function login (email : any , password? : any ){
    console.log("login")  //print
}
login("email","password")