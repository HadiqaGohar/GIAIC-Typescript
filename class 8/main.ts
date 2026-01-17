 //declaration means only data type
//data type
//object ki type me type alag defined karty hen aur value alag assign karty hen
let user1 :  {    
    name : string   // , ; kuch bhi lga sakty hen data type me aur na lagaen to masla nhi kary ga
    age : number;
    role : string,
} ; 
// object
user1 = {
    name : "Mansha",
    role : "father",
    age : 48
};
console.log (user1.age)

//data type => string number boolean null unknown undefined 
// data type like a shadow of human
// type alias 
type User =  {    
    name : string   // , ; kuch bhi lga sakty hen data type me aur na lagaen to masla nhi kary ga
    age : number;
    role : string,
    children : {
        name : string,
        age : number,
        role : string,
    }
    
} ; 
// object
let user2 : User = {
    name : "Mansha",
    role : "father",
    age : 44,
    // nested object
    children : {
        name : "Musfirah",
        age : 22,
        role : "daugther"
    }
};
console.log (user2.age)
console.log(user2.children.name)
console.log(`${user2.age} ${user2.children.age}`)


//litteral type // data type
// union litteral type means 
// | union
// "" litteral
let trafficLight : "red" | "green" | "yellow" = "red";

let drink : "tea" | "cold drink" = "tea"

console.log (trafficLight)
console.log (drink)





type Student = {
    name : string,
    rollNumber : number,
}
type Teacher = {
    name : string,
    salary : number,
}
let student1 : Student = {
    name : "Hasan",
    rollNumber : 1234
}
let teacher1 : Teacher = {
    name : "hasseb",
    salary : 10000 //dollar
}
console.log (student1.name)
console.log (teacher1.salary)



// intersection   &
let both : Student & Teacher = {
    name : "Ayesha",
    rollNumber : 11245,
    salary : 5000
}
console.log (both.name)