console.log("Hi from external js file.")

// --- variable declaration using var
// var isLoggedIn = true;
// console.log(isLoggedIn);

// var isLoggedIn = false;
// console.log(isLoggedIn);

// --- variable declaration using let

// let city = "Lucknow";
// console.log(x);

// let city = "Gurugram";
// console.log(x);

// let isLoggedIn = true;
// console.log(isLoggedIn);


// -- variable declaration using const

// const y; 

// const name = "Shiv";
// console.log(name);

// const name = "Shiv";
// console.log(name);

// name = "Ashutosh";
// console.log(name);


// --- Datatypes in JS

    // --- number

/*
let a = 1; 
let b = 0.1256;
let c = -128.9;
let d = 2/0;
let special = 'hello' / 2;

console.log(a, typeof a);
console.log(b, typeof b);
console.log(c, typeof c);
console.log(d, typeof d);
console.log(special, typeof special);
*/

    // --- string

    /*
    let str = 'JS';
    let str2 = 'Hello';
    let str3 = `I am a teplate literal.`;

    console.log(str, typeof str);
    console.log(str2, typeof str2);
    console.log(str3, typeof str3);

    console.log(str + str2)
    console.log(str - str2)
    console.log(str * str2)
    console.log(str / str2)
    */

    // 50 crore views online.

    let userCount = '50 Crores';
    let message = 'There are ' + userCount + ' users online.';

    let message2 = `There are ${userCount} users online.`;

    console.log(message);
    console.log(message2);


// --- boolean 
let isEven = true;
let isOdd = false;
console.log(isEven)
console.log(isOdd)

// --- undefined
    // When a variable is declared but value is not initialized, then default value is `undefined` and type of `undefined` is `undefined`

let course;
console.log(course, typeof course)

// --- null 
    // When value for variable DO NOT EXISTS
    // nothing or empty

let finalMarks = null;
console.log(finalMarks);

// --- functions
    // A reusable block of code

    // function declaration
function greet(userName){
    console.log(`Hello ${userName} Welcome!`)
}
    // function invocation
greet('Shiv')
greet('Ashutosh')

// --- Arrays
    // used to store multiple values of multiple datatypes
    // saves element in indexed manner
    // array indexes starts from 0

let arr = [1, 2, 'Hi', true, {}, [4, 5, 6], function hello(){}];
console.log(arr)
console.log(arr[2])
    // to find the length/no. of element of array we use `length` property.
console.log(arr.length)
    // we can update array element 
arr[1] = 20
console.log(arr)

    // if you try to access invalid index it will return `undefined`
console.log(arr[-1])
console.log(arr[7])

    // how to access nested array
console.log(arr[5][1])
console.log(arr[5][3])

// --- array methods

let cars = ['BMW', 'Mercedes'];
    // push: add an element at the end of the array and return the updated array length
    // you can pass multiple element at once
let res = cars.push('Audi')
console.log(res)
console.log(cars)

cars.push('Fortuner', 'Alto')
console.log(cars)
    // pop: removes last element of array
    // returns the deleted element

let res2 = cars.pop()
console.log(res2)
console.log(cars)

    // shift: removes first element of the array and return the deleted element

let res3 = cars.shift()
console.log(res3);
console.log(cars)
    // unshit: it add an element at the start of array and return updated array length, you can pass multiple element

    console.log(cars.length)
    let res4 = cars.unshift('BMW', 'Ferrari')
    console.log(res4)
    console.log(cars)


// --- Objects

    // objects store the values in key:value pair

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
        State: 'Uttar Pradesh',
        country: 'India', 
    },
    sayHi: function (){
        console.log(`Hey this is ${this.name}, How are you?`)
    },
    extrInfo: ''
}

// We can access any value of object using `. (dot notation)` and `[] bracket notation`
console.log(person.name)
console.log(person['profession'])

// access nested value
console.log(person.address.city.name)
// We can also add any value to object using `. (dot notation)` and `[] bracket notation`
person.isWorking = true;
person['organisation'] = 'Genpact'
console.log(person)
// We can delete any property using `delete` keyword
delete person.extrInfo
console.log(person)
// invoking function from object
person.sayHi()

// iterating over object

for(let key in person){
    console.log(key, ":", person[key])
}

console.log(Object.keys(person))
console.log(Object.values(person))