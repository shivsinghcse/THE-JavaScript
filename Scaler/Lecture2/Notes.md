## Functions
- Function is nothing but a absract body, inside this some loggic is written. it accept some values and return something.

```js
//  Function Declaration

function serveBeverage(drink, qty){
    console.log(`I want ${qty} ${drink}.`)
}

serveBeverage('coffee', 2)
```

### Common ways to define function
- Function declaration
- Function Expression also called as functions as (**First Class Citizens**)
    - In JavaScript, functions are values, just like a number, string, or array. That’s what “first class citizen” means.
    - **First Class Citizens** : It is a computer programming paradigm , this basically means you can write functions inside variable itself.
    - pass and manipulate around
    - they are treated just like another value
        - Assigned to a variable
        - Pass as a parameter
        - Returned from another function

```js
//  Function Declaration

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
```

## Execution Context in JS
- Execution context is like a big box or environment where js engine executes the JS code.

- As soon as JS engine starts executing JS code first it creates execution context even though file is empty and this execution context is called as **Global Execution Context**. and it also represent the Global scope.

- Inside Global Execution Context whenever it invokes a function it create a new execution context which is called **Function Execution Context**. This represents functions local scope.

- JS engine executes JS code in 2 phases:
    - Memory allocation / Variable environment
    - Code Execution Phase / Thred of execution

### Memory allocation / Variable environment
- In Memory allocation phase browser/JS engine scans the JS code
- Every `variable` gets the space in memory and assigned `undefined`, existance is acknowladged value is not
- Every `function` gets the space in memory and assigned `function body`


### Code Execution Phase
- In this phase variable gets their actual values 
- In case of function invocation it create a new execution context and it is called `Function Execution context` and it repeats all the process and when function return the value or finish the execution the Function Execution context gets destroyed.

- When whole programm is done Global Execution context is destroyed.


## Call Stack:
- It uses the `stack` data structure behind the scenes.
- Order of execution is maintained via Call Stack.



### What is Execution Context?
- It provides the environment within which JavaScript code is executed.

## Hoisting
- Hoisting is the phinomina in JavaScript by which we can access the variables and functions before declarations.


## Temporal Dead Zone (TDZ)