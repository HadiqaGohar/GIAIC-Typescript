// enum use as a datatype
//is ki jaghan union or typelitterals bhi use karsakty hen
// enum use as compare
// enum {}
 
//EXAMPLE 1

enum Color {
    red,
    green=3,  //is ke bad sab ke index number change hojaengy
    yellow
}
console.log(Color.yellow) //4
console.log(Color.green)  //3
console.log(Color.red)  //show index number 0

// let trafficLight : Color = Color.red
// if (trafficLight == Color.red) {
//     console.log("Stop")
// } else if ()  //error

// EXAMPLE 2

enum Color1 {Red = 1 , Green , Blue} ;
console.log(Color1[2]) // green
console.log(Color1.Green)  //2

// EXAMPLE 3

enum Color2 {Red = 1 ,Green = 2 , Blue = 4}
console.log(Color2["Green"])