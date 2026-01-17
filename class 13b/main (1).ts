// synchronous // code run line by line
// asyncronous // wait and run

type Fn = () => void ;  // data type

function greet (cb : Fn) {
    console.log("I am first");
    cb ();                     // part of funtion
}
greet (() => {              // cb() function
    console.log("hello");
});

//---------------------------------------------------------------------------------
type Fun = () => void ;  // data type

function mechanic (callback : Fun) {
    console.log("Car Work");
    callback ();                     // part of funtion
};
greet (() => {console.log("Hello JavaScript")}); // function ke andar dosra function pass

//-----------------------------------------------------------------------------
function callback (){
    console.log("Hello World");
}
callback();

//--------------------------------------------------------------------------
// delay => loading
// setTimeout (() => {console} , 3000);
console.log("first");
// setTimeout ( () {()} )
setTimeout( () => {  // function => setTimeout
    console.log("GIAIC");
    
}, 3000);
console.log("Second");

//---------------------------------------------------------------------------


function cheakMarks (marks : number, celebratecb : any ){
    setTimeout (() => {
        if (marks >= 90){
            celebratecb()
        }
    }, 3000)  // print 3 sec baad 
    console.log("Function end");
    
}
function celebrate (){
    console.log("congrats");
    
}
cheakMarks (98,celebrate)

//--------------------------------------------------------------------------------

// PROMISE (()=>{})
// sir hamzah youtube channel 
function cheakMarksProm (marks : number){
  return  new Promise <void> ((pass, fail) => {
        setTimeout( () => {
            if (marks > 90) {
                pass ()
            } else {
                fail ()
            }
        }, 4000)
    });
}
cheakMarksProm(98).then (() => console.log("congratzzzz")
) .catch (() => console.log("Nalaik")
)

//-----------------------------------------------------------------------------
function cheakMarksProms (marks : number){
    return  new Promise((pass, fail) => {
          setTimeout( () => {
              if (marks > 90) {
                  pass ("congrats")
              } else {
                  fail ("nalaik")
              }
          }, 4000)
      });
  }
//   try {
//     let res = await cheakMarksProms(89)
//   } catch (err) {
//     console.log(err);
//   }

  //----------------------------------------------------------------------------