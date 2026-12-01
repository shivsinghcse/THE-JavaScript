## Functions
- Function is nothing but a absract body, inside this some loggic is written. accept some value and return something.

```js
function serveBeverage(drink, qty){
    console.log(`I want ${qty} ${drink}.`)
}

serveBeverage('coffee', 2)
```

### Common ways to define function
- Function declaration
- Function Expression also called as functions as (**First Class Citizens**)
    - **First Class Citizens** : It is a computer programming paradigm , this basically means you can write functions inside variable itself.
    - pass and manipulate around
    - they are treated just like another value
        - Assigned to a variable
        - Pass as a parameter
        - Returned from another function

```js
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
