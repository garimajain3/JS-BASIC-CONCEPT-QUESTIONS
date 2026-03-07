let a = [10, 45, 2, 99, 23]

let result = a.reduce((minimum,arr)=>{
    if(arr<minimum){
        minimum = arr
    }
    return minimum
},a[0])

console.log(result)