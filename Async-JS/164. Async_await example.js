// Async/Await in JavaScript allows you to write asynchronous code in a clean, synchronous-like manner, making it easier to read, understand, and maintain while working with promises.

// async functions always return a Promise.
// await pauses execution until the Promise is resolved or rejected.
// Improves readability compared to .then() and .catch() chaining.
// Makes error handling simpler using try...catch.
// Ideal for managing complex asynchronous flows in a structured way.

// async function greet(){
//     let response = await fetch("https://jsonplaceholder.typicode.com/todos/")
//     let data = await response.json()
//     console.log(data)

// }


// greet()


// ------------

// Async Function
// Async functions let us write promise-based code in a synchronous-looking way, improving readability while keeping the execution non-blocking. An async function always returns a Promise—if it returns a non-promise value, JavaScript automatically wraps it in a resolved Promise.

// Makes asynchronous code easier to read and maintain
// Does not block the main execution thread
// Always returns a Promise
// Non-promise return values are auto-wrapped in Promise.resolve()
// Works seamlessly with await for handling promises


// let a = async function greet(){
// let data = await "hello"
// console.log(data)
// return data //here if we use return than async retirn promise so we have to use then
// }
// a()
// console.log(a())
// a().then(result => {
//     console.log(result); // "hello"
// });


// const getData = async () => {
//     let data = "Hello World";
//     return data;
// }

// getData().then(data => console.log(data));



// Await Keyword
// The await keyword pauses the execution of an async function until a Promise is resolved or rejected. It can only be used inside an async function, making asynchronous code easier to read and manage.

// Used to wait for a Promise to settle.
// Can only be used inside async functions.
// Prevents callback and .then() chaining.
// Makes asynchronous code cleaner and more readable.
// Supports error handling with try...catch.


// const getData = async () => {
//     let y = await "Hello World";
//     console.log(y);
// }

// console.log(1);
// getData();
// console.log(2);

async function run() {
  console.log("Waiting...");
  await new Promise(r => setTimeout(r, 2000));
  console.log("Done");
}

run();