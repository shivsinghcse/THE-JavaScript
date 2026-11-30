# Introduction to JavaScript

## What is JavaScript?
- JavaScript is a high-level, **interpreted** programming language.
- It is used to add **interactivity** to the webpage/web app.
- It is developed by **Brendan Eich** in just **10 days in 1995 at Netscape**.
- Brendan Eich later also co-founded **Mozilla** and created the **Brave browser**.
- Original name was **Mocha**, then **LiveScript**, and finally **JavaScript**.
- Initially it was introduced for browsers only.

## How/where to Run JS

### In browser console (dev tools)
- Right click on webpage click on `Inspect` or press `Ctrl + Shift + I`
- Go to `Console` tab
- Now you can run JS code here

### Internal JS
- We write JS code in our HTML file inside `<script>` tag
- We write `<script>` at the end of body tag.
- To reduce the perceived load time of page.
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Introduction to JavaScript</title>
</head>
<body>
    <h1>Introduction to JavaScript</h1>
    <script>
        console.log("Hi, I am inside script tag.")
        var a = 3;
        var b = 5;
        var sum = a + b;
        console.log(sum);
    </script>
</body>
</html>
```

### External JS
- We create a JS file with `.js` extension and link that file to our html file using `<script>` tag and `src` attribute.

- One file can have multiple scripts and the order of script matters. Because browser parses HTML file line by line from top to bottom.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Introduction to JavaScript</title>
</head>
<body>
    <h1>Introduction to JavaScript</h1>

    <!-- if we write js code outside of script tag in body browser will treat as plain text -->

    console.log("Hi, I am inside script tag.")
        var a = 3;
        var b = 5;
        var sum = a + b;
        console.log(sum);

    <!-- script tag is put at the end of the body tag  -->
    <script>
        console.log("Hi, I am inside script tag.")
        var a = 3;
        var b = 5;
        var sum = a + b;
        console.log(sum);
    </script>
    <script src="app.js"></script>
</body>
</html>
```

## What makes browser run JS code?
- JS engines that are associated with browsers are responsible for executing JS code.
- Example:
  - **Chrome**- V8 engine
  - **Edge** - V8 engine
  - **Firefox (Mozilla)** - SpiderMonkey
  - **Safari** - JavaScriptCore
  - Almost all Chromium-based browsers (Chrome, Edge, Opera, Brave) use V8. Only Firefox uses SpiderMonkey and Safari uses JavaScriptCore.


<mark>What is v8 engine ? learn about it.</mark>
<mark>Chromium-based browsers</mark>

## What is Node.js?
Node.js is an open-source JavaScript runtime environment developed by Ryan Dahl in 2009 and it helps to execute JS code outside of the browser. Behind the scenes it uses V8 engine.

### Application of Node.js
- Server Side development
- Web development (React, Angular)
- Electron.js (Desktop Application eg: VS Code)
- Mobile app development (React Native, Ionic)
- PWA
- AI (TensorFlow.js)
- Metaverse (AR/VR)

> JS is an interpreted language that means it executes the code line by line. It uses JIT compiler. It converts your code into byte code and interpreter executes line by line.

## Variables

- A named memory space in a system to store values. Values could be anything (number, string, boolean, etc.)
- In JS we use `var`, `let` and `const` keyword to declare a variable.
- JS does not care about data type initialisation for variable that is why it is called dynamically/Loosely typed language.

```js
var a = 5;
a = "Tom";
```
### var
- `var` has **function scope**
- `var` allows re-declaration of variable. This is the problem with `var`.
- `var` allows re-assignment.
- That's why in **ES6** `let` and `const` are introduced

```js
var a = true;
console.log(a); // true

var a = false;
console.log(a); // false
```

### let
- `let` has **block scope**
- `let` does not allows re-declaration, but allow re-assignment.
```js
let a = true;
console.log(a); // SyntaxError: identifier 'a' already has been declared, in this line it gives error because js code execute in 2 phases

let a = false;
console.log(a); // SyntaxError: identifier 'a' already has been declared
```

### const
- `const` has block scope.
- `const` does not allows re-declaration and re-assignment.
- If you are declaring variable using `const` you have to initialize value at the time of declaration otherwise it will give `SyntaxError: Missing initializer in const declaration`

```js

const a; // SyntaxError: Missing initializer in const declaration

const name = "Shiv";
console.log(name); // SyntaxError: Identifier 'name' has already been declared

const name = "Shiv";
console.log(name); //SyntaxError: Identifier 'name' has already been declared

name = "Ashutosh"; // TypeError: Assignment to constant variable.
console.log(name); 
```

> ES6 (EcmaScript6 set of rules defined for JS)

## Data Types
- Primitive Data Types:
  - Number
  - String
  - Boolean
  - undefined
  - null
  - Symbol
  - BigInt
- Reference Data Types:
  - Array
  - Object
  - Function

> we `typeof operator to find the datatype of any value and variable.

> When we perform any arithmetic operation between a number and string or 2 strings except `+` JS tries to convert the string to a number first. If the string is numeric, it will do the calculation. If the string is non-numeric, it will give `NaN` and `typeof(NaN)` is `number`.

```js
"5" - "2" // 3
"5" * 2   // 10
"5" / "2" // 2.5

"a" - 2   // NaN
"a" * "b" // NaN

typeof(NaN) // "number"
```
> And `+` is exception because it does string concatenation:

```js
"5" + 2 // "52"
"5" + "2" // "52"
```

## Template literal string interpolation
- Template Literal : 
  - Use backticks <mark>`</mark> instead of `' '` or `" "`.
- **Interpolation** = Putting a variable / expression directly inside a string using `${ }`.
```js
let name = 'Shiv'
let marks = 85

console.log(`Hello ${name.toUpperCase()}`) // Hello SHIV
console.log(`Result: ${marks >= 33 ? 'Pass' : 'Fail'}`) // Result: Pass
console.log(`Next year age: ${28 + 1}`) // Next year age: 29
```
- **Multi-line Strings** : With normal quotes, you can't press Enter. With backticks, you can.


## undefined
- When a variable is declared but value is not initialized, then default value is `undefined` and type of `undefined` is `undefined`
```js
let course;
console.log(course, typeof course)
```
- You also get `undefined` in these 3 common cases:
  - Function with no return
  - Missing argument:
  ```js
      function greet(name){
        console.log(name)
      }
      greet() // undefined`
  ```
  -  Missing property in object:
  ```js
    let person = { name: 'Shiv' }
    console.log(person.age) // undefined
  ```

## null 
- When value for variable DO NOT EXISTS
- Nothing or empty
- You intentionally set it to empty / nothing.
- JavaScript never gives `null` by itself. YOU have to assign it.
- `typeof null` is `object` . it is a `bug`

```js
let finalMarks = null;
console.log(finalMarks);
```

- Always use `===` to check properly:
```js
console.log(null == undefined) // true - both mean "empty"
console.log(null === undefined) // false - different types

console.log(typeof null) // "object"
console.log(typeof undefined) // "undefined"
`

## functions
- A reusable block of code

### function declaration
```js
function functionName(parameter1, parameter2, ...){
  // logic
  // return statement
}

// example
function greet(userName){
    console.log(`Hello ${userName} Welcome!`)
}
```

### function invocation
```js
greet('Shiv')
greet('Ashutosh')
```

-  **parameter** - a placeholder, like an empty variable waiting for a value
- **arguments** - the actual values you pass in
- If you are not returning anything from your function it will return `undefined` 

### Default Parameter
- What if someone calls without an argument?
```js
function greet(userName = 'Guest'){
    return `Hello ${userName} Welcome!`
}

console.log(greet('Shiv')) // Hello Shiv Welcome!
console.log(greet()) // Hello Guest Welcome!
```


## Arrays

- An array is an ordered list. It can hold multiple values of different data types, and each value gets an index starting from 0

```js
let arr = [1, 2, 'Hi', true, {}, [4, 5, 6], function hello(){}];
console.log(arr)
console.log(arr[2])
```
- To find the length/no. of element of array we use `length` property.
```js
console.log(arr.length)
```
- We can add/update array element 
```js
arr[1] = 20
console.log(arr)
```

- If you try to access invalid index it will return `undefined`
```js
console.log(arr[-1]) // undefined
console.log(arr[7]) // undefined - because last index is 6
// JavaScript doesn't throw an error here, it just gives `undefined`.
```
- How to access nested array
```js
console.log(arr[5][1])
console.log(arr[5][3]) // undefined - [4, 5, 6] has no index 3
```
### Array methods

```js
let cars = ['BMW', 'Mercedes'];
```
- **push**: add an element at the end of the array and return the updated array length
  - you can pass multiple element at once
```js
let res = cars.push('Audi')
console.log(res)
console.log(cars)

cars.push('Fortuner', 'Alto')
console.log(cars)
```

- **pop**: removes last element of array
  - returns the deleted element

```js
let res2 = cars.pop()
console.log(res2)
console.log(cars)
```
- **shift**: removes first element of the array and return the deleted element

```js
let res3 = cars.shift()
console.log(res3);
console.log(cars)
```
- **unshift**: it add an element at the start of array and return updated array length, you can pass multiple element
```js
    console.log(cars.length)
    let res4 = cars.unshift('BMW', 'Ferrari')
    console.log(res4)
    console.log(cars)
```

## Objects
- An Object is just a collection of `key: value` pairs. The value can be anything - a string, number, boolean, another object, array, or even a function.

```js
const person = {
    name: 'Shiv Singh',
    age: 28,
    profession: 'Software Engineer',
    phone: '+91 9140520890',
    address: {
        landmark: 'Fun mall',
        city: {
            name: 'Lucknow',
            pincode: 261308
        },
        state: 'Uttar Pradesh',
        country: 'India', 
    },
    sayHi: function (){
        console.log(`Hey this is Shiv, How are you?`)
    },
    extrInfo: ''
}
```

###  Accessing values
- We can access any value of object using `. (dot notation)` and `[] bracket notation`

```js
// Dot notation - cleaner, use this most of the time:
console.log(person.name)
console.log(person.age)

// Bracket notation - useful when key has spaces, or is stored in a variable:
console.log(person['profession'])
let key = 'phone';
console.log(person[key]) // +91 9140520890
```
- Access nested value : just keep chaining
```js
console.log(person.address.city.name)
```

- We can also add/update any value to object using `. (dot notation)` and `[] bracket notation`
```js
person.isWorking = true;
person['organisation'] = 'Genpact'

// Update existing
person.age = 29;
console.log(person)
```

- We can delete any property using `delete` keyword. `delete` only removes the property from the object, it doesn't make the variable undefined.
```js
delete person.extrInfo
console.log(person)
```

- Calling a method
  - When a function lives inside an object, we call it a method.
```js
person.sayHi()
```
- **Pro tip**: Inside a method, you can use this to refer to the object itself:
```js
const person2 = {
    name: 'Shiv Singh',
    sayHi: function () {
        console.log(`Hey this is ${this.name}, How are you?`)
    }
}
person2.sayHi()
```

### Loop through an object:
- To iterate over object we use `for in loop`
```js
for(let key in person){
  console.log(key, ":", person[key])
}
```

### Get all keys / values
```js
console.log(Object.keys(person)) // return array of keys
console.log(Object.values(person)) // return array of values
```

<mark>The special `arguments` object inside a function</mark>