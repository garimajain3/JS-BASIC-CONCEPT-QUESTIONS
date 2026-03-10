// Array.prototype.myMap = function(callback){
//     let result = []
//     for(let i=0;i<this.length;i++){
//         result.push(callback(this[i],i,this)) //this here is array
//     }
//     return result
// }

// let a = [1,2,3,4]
// let r = a.myMap(num=>num*2)
// console.log(r)



// second example


Array.prototype.myMap = function(callback){
    let result = []
    for(let i=0;i<this.length;i++){
        result.push(callback(this[i],i,this)) //this here is array
    }
    return result
}

let a = [1,2,3,4]
let r = a.myMap((num,index)=>{
    return num+index
})
console.log(r)