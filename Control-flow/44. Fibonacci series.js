// function fib(n){
//     result = []
//     result[0] = 0
//     result[1] = 1

//     // console.log(result)
//     for(let i=2;i<=n;i++){
//         result[i] = result[i-1] + result[i-2]

//     }

//     return result
// }

// console.log(fib(6))



// second method

let n = 6
let a = 0
let b = 1
console.log(a)
console.log(b)
for(let i=2;i<=n;i++){
    let c=a+b;
    console.log(c)
    a = b
    b = c

}