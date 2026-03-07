// let a = [1, [2, 3], [4, [5]]]
// console.log(a.flat(3))


// ---------------
// let a = [1, [2, 3], [4, [5]]]
// console.log(a.flat(Infinity))

// ------------------
// let a = [1, [2, 3], [4, [5]]]
// let result = [].concat(...a)
// console.log(result)
// not correcr because its only work for Note: It only works to flaten single level of nested array.


// 

function flattenArray(lst,result){
    for(let item of lst){
        if(Array.isArray(item)){
            flattenArray(item,result)
        }
        else{
            result.push(item)
        }
    }
    return result
}


let a = [1, [2, 3], [4, [5]]]
let r = new Array()
console.log(flattenArray(a,r))
// r.push(1)
// console.log(r)