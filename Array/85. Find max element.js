let a = [10, 45, 2, 99, 23]

let result = a.reduce((maximum,arr)=>{
    if(arr>maximum){
        maximum = arr
    }
    return maximum
},0)

console.log(result)