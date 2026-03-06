// An anonymous function is a function without a name, mainly used for specific or short-term tasks, and is often assigned to variables or passed as arguments where reuse is not required.

// It omits the function name and is defined using the function keyword or arrow syntax.
// It is commonly used as callbacks or for one-time execution within a limited scope.



// let a = function(){
//     console.log("garima")
// }
// a()


// let a = function(a,b){
//     return a+b
// }
// console.log(a(5,5))

let s = (a,b) =>{
    return a+b
}
console.log(s(5,6))