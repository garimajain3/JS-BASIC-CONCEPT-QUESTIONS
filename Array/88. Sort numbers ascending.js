// ---------using sort funtion

// let a = [5, 2, 9, 1, 3]
// a.sort()
// console.log(a)

// ----------using filter

// let a = [5, 2, 9, 1, 3]
// let result = []
// // let min = a[0]
// for(let i=0;i<a.length;i++){
//     for(let j=0;j<a.length-1;j++){
//         if(a[j]>a[j+1]){
//             temp = a[j]
//             a[j] = a[j+1]
//             a[j+1] = temp
//         }
//     }
//     
// }
// console.log(a)

// -------------
let a = [5, 2, 9, 1, 3]
a.sort((x,y)=>(x-y))
console.log(a)
