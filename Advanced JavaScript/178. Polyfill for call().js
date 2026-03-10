// normal call

// let Person1 = {
//     name:'garima',
    
// }

// let Person2 = {
//     name:'jain',
    
// }

// function sayHi(age){
//     console.log(`${this.name} and age is ${age}`)
// }

// sayHi.call(Person2,25)

// polyfill for call


let Person1 = {
    name:'garima',
    
}

let Person2 = {
    name:'jain',
    
}

function sayHi(age){
    console.log(`${this.name} and age is ${age}`)
}
Function.prototype.myCall = function (obj = {},...args){

    if(typeof this!=='function'){
        throw new Error("not callable")
    }
    console.log(this)
    console.log(obj)
    console.log(args)

    obj.fn = this //obj.fn matlb obj ki key
    console.log(obj)
    obj.fn(args)

}

sayHi.myCall(Person1,25,26)