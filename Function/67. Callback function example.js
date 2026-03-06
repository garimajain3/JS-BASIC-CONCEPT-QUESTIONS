// A callback function is a function passed as an argument into another function.

// A callback function is intended to be executed later.

// Asynchronous Callbacks
// Asynchronous callbacks are executed at a later time, allowing the main program to continue running without waiting.

// This is essential for preventing the application from freezing during long-running tasks like network requests.

// Synchronous Callbacks
// Synchronous Callbacks are executed immediately within the outer function, blocking further operations until completion.

// Array methods like map(), filter(), and forEach() use synchronous callbacks.


// function callback_eg(a,b,callback){
//     console.log(a+b)
//     callback()
// }

// function callback_function(){
//     console.log("completed")
// }

// callback_eg(4,5,callback_function)


// callback_eg(4,5,()=>console.log("task is done"))



// forEach

// .forEach() is designed to perform actions (side effects), not to return a new array.

// The Difference
// Think of it like this:

// .forEach(): "Hey, do this action for every single item." It doesn't keep track of the results; it just executes the code you give it.

let a = [1,2,3,4,5]
let result = a.map((num)=>{
    return num*2
})
console.log(result)


/* 
You use .forEach() when you don't need a new array, but you need to do something with every item in an existing one.

When to use .forEach()
Use it whenever you want to trigger an effect for every element, such as:

Logging data to the console.

Updating the DOM (e.g., adding HTML elements to a webpage).

Sending data to a server (API calls).

Updating a variable declared outside the loop (like a running total).

Example 1: Updating an external variable
If you want to sum up an array without using the .reduce() method, .forEach() is perfect:

JavaScript
let numbers = [1, 2, 3, 4, 5];
let sum = 0;

numbers.forEach((num) => {
    sum += num; // We are 'doing' something (updating sum), not returning a new array
});

console.log(sum); // Output: 15
*/