// function multiple_value(a,b){
//     return {
//         sums : a+b,
//         muls : a*b
//     }
// }

// let res = multiple_value(3,4)
// console.log("sum",res.sums)
// console.log("product",res.muls)



// destrcture

function multiple_value(a,b){
    return {
        sums : a+b,
        muls : a*b
    }
}

let {sums,muls} = multiple_value(3,4)
console.log("sum",sums)
console.log("products",muls)