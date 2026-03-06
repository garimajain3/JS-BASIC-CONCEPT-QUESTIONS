function multiplier(x){
    return function(y){
        return x*y
    }
}

let r = multiplier(5)
console.log(r(5))