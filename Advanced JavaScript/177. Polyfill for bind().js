
let Person1 = {
    name:'garima',
    
}

let Person2 = {
    name:'jain',
    
}

function sayHi(age){
    console.log(`${this.name} and age is ${age}`)
}
Function.prototype.myBind = function (obj = {},...args1){

    if(typeof this!=='function'){
        throw new Error("not callable")
    }

    // if(!Array.isArray(...args)){
    //     throw new Error("args is not array")

    // }
    // console.log(this)
    // console.log(obj)
    // console.log(args)

    obj.fn = this //obj.fn matlb obj ki key

    return function(...args2){
obj.fn(...args1,...args2)
    }
    

}

let b = sayHi.myBind(Person1,[25,26])
b([27,28])