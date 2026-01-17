// let date : Date ;
// function printMessage(message: string) {
//     console.log(message);
// }
// function printMessages(message) {
//     console.log(message);  // TypeScript infers 'message' as type 'string'
// }
var MyClass = /** @class */ (function () {
    function MyClass() {
    }
    MyClass.staticMethod = function () { };
    MyClass.prototype.instanceMethod = function () { };
    return MyClass;
}());
console.log(MyClass.staticMethod);
