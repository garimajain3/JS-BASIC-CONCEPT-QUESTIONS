// A callback function is a function that is passed as an argument to another function and executed later.

// A function can accept another function as a parameter.
// Callbacks allow one function to call another at a later time.
// A callback function can execute after another function has finished.


// 1 example
// function garima(name,hello){
//     console.log("garima")
//     console.log(name)
//     setTimeout(()=>{
//         console.log("jain")
//     },5000)
//     hello()

// }

// function hi(){
//     console.log("I just passed in garima function as parameter")
// }

// garima("gari",hi)


// 2 exapmle

function fetchData(callback){
    fetch("https://jsonplaceholder.typicode.com/todos/1").then(response=>response.json()).then(data=>callback(data)).catch(error=>console.log("error",error))


}
function handle(data){
    console.log("Dtaa",data)
}

fetchData(handle)