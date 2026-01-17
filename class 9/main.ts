let vegetable = ["moli","piyyaz","aloo","harimirchi","lalmirchi"];
console.log(vegetable)

// pop  => remove last element
vegetable.pop()
console.log (vegetable)

// shift  => remove start element
vegetable.shift()
console.log (vegetable)

// unshift  => add element in start
vegetable.unshift("arvi")
console.log(vegetable)

// push  => add element in last
vegetable.push("shimlamirch")
console.log(vegetable)

// splice remove mid
vegetable.splice(2,1)
console.log(vegetable)
// all delete after 2
//vegetable.splice(2)
// console.log(vegetable)
vegetable.splice(3,0,"palak") // add mid palak lekin kuch delete mat karo
console.log(vegetable)

// slice
let sliceArray = vegetable.slice(1,3) // end wala print nhi hoga
console.log(sliceArray)
// or ese bhi likh sakty hen par ye ksi andar store nhi hosakta
//console.log(vegetable.slice(1,3))

//indexOf()
console.log(vegetable[2],vegetable[3])


//    tuples  use fix length
let fullName : [string,string] = ["hadiqa","gohar"]
//let fullname : [string,string] = ["hadiqa","gohar", "wajiha"]   show error
let FullName : [string,Number] = ["hadiqa",6]
//let FUllName : [string,Number] = ["hadiqa","6"]   //error   

let vegetables = ["moli","piyyaz","aloo","harimirchi","lalmirchi"];
console.log(vegetables.slice(1,3))