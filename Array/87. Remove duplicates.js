// ------------- first method ---filter

// let a = [1, 2, 2, 3, 4, 4, 5]
// let result = a.filter((arr , index)=>{
//     if(a.indexOf(arr)===index){
//         return a
//     }
// })

// console.log(result)


// --------------using loop

// let a = [1, 2, 2, 3, 4, 4, 5]
// let result = []
// for(let i=0;i<a.length;i++){
//     if(!result.includes(a[i])){
//         result.push(a[i])
//     }
// }
// console.log(result)


// ------------using set
let a = [1, 2, 2, 3, 4, 4, 5]
let result = [...new Set(a)]
console.log(result)

