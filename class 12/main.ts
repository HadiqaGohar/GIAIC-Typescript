// union |
let age : string | number ;
age = 18;
age = "hello world";
age = `true`
age = `true ${200}`
age = `true ${99+1}`
console.log(age);
// type
console.log(typeof age);

// narrowing
age = 18
age.toFixed(2)
console.log(age);

age ="18"
age.toUpperCase()
console.log(age);


console.log(Math.random());  //generate random number
console.log(Math.random() * 100);  //generate random number

// if ?    else :
let value = Math.random() > 0.6 ? "Hadiqa Gohar" : 18 ;
console.log(value);


// age = "number"
// if (typeof age == "number"){
//    console.log (age.toFixed(2))
// } else {
//    console.log (age.toUpperCase())
// }


type UserProfile = {
    firstName : string,
    middleName : null | string,
    lastName : string,
}
  let user : UserProfile = {
    firstName : "Hadiqa",
    middleName : null ,
    lastName : "Gohar" ,
  }
  console.log(user)

  // null is bug  
  let age1 : number | null = null;



  interface userProfile {
    googleId : string ;
  };

// like menu card
interface IDeal1 {
    food : string
};
interface IDeal2 {
    drink : string
    food : string
}
let farazOrder : IDeal2 = {
    food : "Biyani",
    drink : "ishting",
}
let umerOrder : IDeal1 = {
    food : "Burger",   //only see structure
};
// istall object
umerOrder = farazOrder
console.log(umerOrder);

// farazOrder = umerOrder // ishting khn h

