"use strict";
// synchronous // code run line by line
// asyncronous // wait and run
function greet(cb) {
    console.log("I am first");
    cb(); // part of funtion
}
greet(() => {
    console.log("hello");
});
function mechanic(callback) {
    console.log("Car Work");
    callback(); // part of funtion
}
;
greet(() => { console.log("Hello JavaScript"); }); // function ke andar dosra function pass
//-----------------------------------------------------------------------------
function callback() {
    console.log("Hello World");
}
callback();
//--------------------------------------------------------------------------
// delay => loading
// setTimeout (() => {console} , 3000);
console.log("first");
// setTimeout ( () {()} )
setTimeout(() => {
    console.log("GIAIC");
}, 3000);
console.log("Second");
//---------------------------------------------------------------------------
function cheakMarks(marks, celebratecb) {
    setTimeout(() => {
        if (marks >= 90) {
            celebratecb();
        }
    }, 3000); // print 3 sec baad 
    console.log("Function end");
}
function celebrate() {
    console.log("congrats");
}
cheakMarks(98, celebrate);
//--------------------------------------------------------------------------------
// PROMISE (()=>{})
// sir hamzah youtube channel 
function cheakMarksProm(marks) {
    return new Promise((pass, fail) => {
        setTimeout(() => {
            if (marks > 90) {
                pass();
            }
            else {
                fail();
            }
        }, 4000);
    });
}
cheakMarksProm(98).then(() => console.log("congratzzzz")).catch(() => console.log("Nalaik"));
//-----------------------------------------------------------------------------
function cheakMarksProms(marks) {
    return new Promise((pass, fail) => {
        setTimeout(() => {
            if (marks > 90) {
                pass("congrats");
            }
            else {
                fail("nalaik");
            }
        }, 4000);
    });
}
//   try {
//     let res = await cheakMarksProms(89)
//   } catch (err) {
//     console.log(err);
//   }
//----------------------------------------------------------------------------
