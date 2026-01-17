
let myName : string | null;
myName = null;  //narrowing
myName = "Hadiqa"
console.log(myName.toUpperCase());  // error


                                // string // number
let newAge = Math.random() > 0.6 ? "khan" : 60 ;
if (typeof newAge == "string"){
    newAge.toUpperCase();
}

if (newAge === "khan"){    // narrowing
    newAge.toUpperCase(); // can be called
}

// 22 == "22"     // compare type => true
// 22 === "22"   // condition/type => false



// type alias
type RawData = boolean | string | null | number | undefined | "Hadiqa"

let data : RawData = true;
data = "Hadiqa"


// sructural typing 
// typealisas & interface same work
interface Ball {
    diameter : number;
}
interface Sphere {
    diameter : number;
}

let ball : Ball = {diameter : 10}
let sphere : Sphere = {diameter : 10}
ball = sphere;