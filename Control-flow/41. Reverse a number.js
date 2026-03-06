// function reverse(num){
//     let n = String(num)
//     let result = ''
//     for(let i=n.length-1;i>=0;i--){
// result+=n[i]
//     }
// return result
// }

// console.log(reverse(1234))



// 2 method

// function reverse(num){
//     return String(num).split('').reverse().join('')
// }

// console.log(reverse(1234))


// 3 method 

let num = 36834
let rev = 0
while(num>0){
    digit = num%10
    rev = rev*10 + digit
    num = Math.floor(num/10)

}
console.log(rev)