Array.prototype.myFilter = function(callback){
    let result = []
    for(let i=0;i<this.length;i++){
        if(callback(this[i],i,this)){
            result.push(this[i])
        }
    }

    return result
}

let a = [1,2,3,4,5]
let r = a.myFilter(num=>num%2==0)
console.log(r)

let re = a.myFilter((num)=>{
return num>4
})
console.log(re)