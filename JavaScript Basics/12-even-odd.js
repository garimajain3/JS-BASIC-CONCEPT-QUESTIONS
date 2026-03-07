// prompt() is part of the Web Browser API. It belongs to the window object. Node.js is a server-side environment and does not have a "window" or a graphical user interface to pop up a text box.

// let a = Number(prompt("enter a number to check is that number is even or odd"))

// --------------------------------------

// You have to use a different way to get user input since the terminal doesn't support pop-up boxes. The easiest way is using the readline module or a package like prompt-sync.

// Example using prompt-sync (easiest for beginners):
// First, run npm install prompt-sync in your terminal,


const prompt = require('prompt-sync')();

let a = Number(prompt("enter a number to check is that number is even or odd"))
if(a%2==0){
    console.log("Number is even")
} else {
    console.log("Number is odd")
}