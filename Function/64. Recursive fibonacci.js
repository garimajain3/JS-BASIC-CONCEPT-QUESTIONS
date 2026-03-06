// // 0, 1, 1, 2, 3, 5, 8, 13, 21, 34



// function fibonacci(n){
//     if(n==0){
// return 0
//     }
//     if(n==1){
// return 1
//     }

//     return fibonacci(n-1)+fibonacci(n-2)
// }

// console.log(fibonacci(6))



// here Professional developers avoid simple recursion for Fibonacci because of this re-calculation. Instead, they use a technique called Memoization (or Caching).

let memo = {}
function fibonacci(n){
    
    if(n in memo){
        return memo[n]
    }

    if(n<=1){
        return n
    }

    memo[n] = fibonacci(n-1) + fibonacci(n-2)

    return memo[n]
}

console.log(fibonacci(6))