// -----------------using hash

// function removeDuplicate(s){
//     let r = new Map()
//     let result = ''
//     for(i=0;i<s.length;i++){
//         if(!r.has(s[i])){
//             result+=s[i]
//             r.set(s[i],1)
//         }
//     }
//     console.log(result)
//     console.log(r)
// }

// let s = "programming"
// console.log(removeDuplicate(s))


// -------- using set -----------------

let s = "programming"
let char = s.split('')

let result = [...new Set(char)]
r = result.join('')
console.log(r)


