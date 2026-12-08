// --- revising the execution context & hoisting

// console.log(a); // undefined
// var a = 10;
// function test(){
//     console.log("I am a test function.")
// }

// test() // I am a test function.


// console.log(a); // undefined
// test() // I am a test function.
// var a = 10;
// function test(){
//     console.log("I am a test function.")
// }

// var a = 20; // global variable
// function parent(){
//     console.log(a);
// }

// parent()

// --- Lexical scope

// function parent(){
//     var a = 20;
//     function child(){
//         console.log(a);
//     }
//     child();
// }

// parent()


// function parent(){
//     var a = 20;
//     function child(){
//         console.log(a);
//         function grandChild(){
//             console.log(a);
//         }
//         grandChild()
//     }
//     child();
// }

// parent()

// function parent(){
//     function child(){
//         console.log(a); // Reference Error: a is not defined
//         function grandChild(){
//             var a = 20;
//             console.log(a);
//         }
//         grandChild()
//     }
//     child();
// }

// parent()


// function parent(){
//     var a = 20;
//     function child(){
//         console.log(a);
//         function grandChild(){
//             console.log(a);
//             // parent() // RangeError: Maximum call stack size exceeded
//         }
//         grandChild()
//     }
//     child();
// }

// parent()


function greet(){
    var msg = "Happy holidays";
    sayHH()
    function sayHH(){
        console.log(`Inside HH ${msg}`)
    }
}

greet()

console.log(`Outer ${msg}`)

// sayHH is lexically inside the `greet` function
// Whenever EC is created , we also get access to the Lexical env of parent