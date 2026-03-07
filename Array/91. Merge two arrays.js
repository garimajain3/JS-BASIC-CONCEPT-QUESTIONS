// using array

// let Array1 = [1, 2, 3]
// let Array2 = [4, 5, 6]
// let result = [...Array1,...Array2]
// console.log(result)

// using loop

// let Array1 = [1, 2, 3]
// let Array2 = [4, 5, 6]

// for(let i=0; i<Array2.length ;i++){
//     Array1.push(Array2[i])
// }

// console.log(Array1)


// ------------
// let Array1 = [1, 2, 3]
// let Array2 = [4, 5, 6]
// let result = Array1.concat(Array2);
// console.log(result)


// ------------

let Array1 = [1, 2, 3]
let Array2 = [4, 5, 6]

Array1.push(...Array2)
console.log(Array1)

