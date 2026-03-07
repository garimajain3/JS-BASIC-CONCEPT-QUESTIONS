const prompt = require('prompt-sync')()
let a = Number(prompt("enter a number to check is that number is positive negative or zero "))

if(a<0){
    console.log("number is negative")
} else if(a>0){
    console.log("number is positive")
} else{
    console.log("number is zero")
}