// Runs code after delay, but JS does NOT wait.

function setTimeoutExample(){
    let a = 1
    console.log(a)
    setTimeout(()=>{
        console.log(a+1)
    },5000)
    console.log(4)
}

console.log(setTimeoutExample())