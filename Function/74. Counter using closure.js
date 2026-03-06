function outerFunction(){
    let counter = 0
    return function(){
        counter++
        console.log(counter)
    }
}

let result = outerFunction()
result()
result()