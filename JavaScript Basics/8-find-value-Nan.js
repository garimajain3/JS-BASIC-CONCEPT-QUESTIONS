// isNaN

// In JavaScript NaN is short for "Not-a-Number".

// The isNaN() method returns true if a value is NaN.

// The isNaN() method converts the value to a number before testing it.

// let a = '123ab'
// if(a==isNaN){
// console.log("true yes its Nan")
// }else{
//     console.log("its  not Nan")
// }

// let a = '123'
// if(a==isNaN){
// console.log("true yes its Nan")
// }else{
//     console.log("its  not Nan")
// }

console.log(isNaN('123'))


console.log(isNaN('123ab'))

console.log(isNaN('123.21'))

console.log(isNaN('10/20/2029'))