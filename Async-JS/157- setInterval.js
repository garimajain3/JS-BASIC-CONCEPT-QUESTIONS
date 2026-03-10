// Runs repeatedly after fixed time.,Always clear interval to avoid memory leaks.

let count = 0
let a = setInterval(()=>{
count++
console.log(count)

if(count==3){
    clearInterval(a)
}
},5000)