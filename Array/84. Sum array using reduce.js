let a = [1, 2, 3, 4]
let result = a.reduce((acc,currentValue)=>{
    acc = acc+currentValue
    return acc
},0)

console.log(result)