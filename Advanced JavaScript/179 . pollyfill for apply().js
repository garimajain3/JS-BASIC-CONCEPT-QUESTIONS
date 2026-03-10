
let Person1 = {
    name:'garima',
    
}

let Person2 = {
    name:'jain',
    
}

function sayHi(age){
    console.log(`${this.name} and age is ${age}`)
}
Function.prototype.myApply = function (obj = {},...args){

    if(typeof this!=='function'){
        throw new Error("not callable")
    }

    if(!Array.isArray(...args)){
        throw new Error("args is not array")

    }
    console.log(this)
    console.log(obj)
    console.log(args)

    obj.fn = this //obj.fn matlb obj ki key
    console.log(obj)
    obj.fn(args)

}

sayHi.myApply(Person1,[25,26])