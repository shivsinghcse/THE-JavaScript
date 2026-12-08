debugger;

function serveBeverage(drink, qty){
    console.log(`I want ${qty} ${drink}.`)
}

serveBeverage('coffee', 2)

function sayHi () {
    console.log("Hi")
}

sayHi()

// functions as expressions

const sayHiFromExpression = function (){
    console.log("Hi, I am a first class citizen")
    return sayHi();
}

sayHiFromExpression()


var a = 2; 
var b = 3;

function add(num1, num2){
    var answer = num1 + num2;
    return answer;
}

let add1 = add(a, b);
let add2= add(5, 6);

console.log(add1)
console.log(add2)

var n = 3;
function square(num) {
    var ans = num * num;
    return ans;
}

let square1 = square(n);
console.log(square1)



console.log(msg);
greet();
console.log(greet)

var msg = "hello";
function greet(){
    console.log("Hello world!")
}

console.log(msg);
greet();