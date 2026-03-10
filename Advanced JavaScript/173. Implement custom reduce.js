Array.prototype.myReduce = function(callback,initialValue){
    let accumlator = initialValue
    let arr = this
    let index = 0
    if(accumlator==undefined){
        if(arr.length==0){
            throw new TypeError("Reduce of empty array with no initial value");
        }
        accumlator = arr[0]
        index = 1
        
    }
    for(let i=index;i<arr.length;i++){
        accumlator = callback(accumlator,arr[i],i,arr)
    }
    
    return accumlator
    
}

let a = [2,4,5,8]
let r = a.myReduce((accumlator,curr)=>{
    return accumlator+curr
},0)
console.log(r)
