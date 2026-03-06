// s = "hello world"
// r = s.split('').reverse().join('')
// console.log(r)







// ---------

function reverse_string(str){
    let r = ''
    for (let i = str.length-1 ; i>=0 ; i--){
        r+=str[i]
        
    }
    return r

}
let str = "hello world"
console.log(reverse_string(str))