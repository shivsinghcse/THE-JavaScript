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