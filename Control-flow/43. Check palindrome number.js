// function palindrom(num){
//     let n = String(num).split('').reverse().join('')

//     if(String(num)==n){
//         console.log("Plaindrome")
//     } else {
//         console.log("not")
//     }
// }

// palindrom(121)


let n = 123
let ori = n
let rev = 0

while(n>0){
    let digit = n%10
    rev = rev*10 + digit
    n = Math.floor(n/10)
}

if(rev === ori){
    console.log("palindrome")
} else {
    console.log("not")
}