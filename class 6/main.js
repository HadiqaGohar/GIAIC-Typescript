// let isHungry = true;
// let snake = isHungry ? "apple" : "water"
// console.log (`You should have some ${snake} .`);
// let age = 18;
// let message = age >= 18 ? "you are allowed" : "you are not allowed"
// console.log (message)
function halfFryEgg() {
    var cocked = 1 + 1.5 + 2;
    //EGG + BUTTER +SALT
    console.log(cocked);
}
halfFryEgg();
function greet() {
    return "hadiqa";
}
var myMessage = greet();
console.log(myMessage);
function sun() {
    return 2 + 2;
}
var result = sun();
console.log(result);
function sum(num1, num2) {
    return num1 + num2;
}
var results = sum(18, 16);
console.log(results);
function num(num1, num2) {
    return num1 - num2;
}
var res = num(18, 16);
console.log(res);
function halfEgg(egg, butter, salt) {
    if (egg === void 0) { egg = 1; }
    if (butter === void 0) { butter = 2; }
    if (salt === void 0) { salt = 3; }
    return egg - butter - salt;
}
var response = halfEgg();
console.log(response);
