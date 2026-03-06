// function sum_using_array(arr){
//     let sums = 0
//     for(let i=0;i<arr.length;i++){
//         sums+=arr[i]
//     }
//     return sums
// }

// let a = [1,2,3,4,5]
// console.log(sum_using_array(a))



let a = [1,2,3,4,5]
let result = a.reduce((acc,a)=>{
    acc = acc+a
    return acc
},0)
console.log(result)