// using built in function

// let a = [1, 2, 3, 4]
// a.reverse()
// console.log(a)

let a = [1, 2, 3, 4]
let result = []
for(let i=a.length-1;i>=0;i--){
    result.push(a[i])
}

console.log(result)