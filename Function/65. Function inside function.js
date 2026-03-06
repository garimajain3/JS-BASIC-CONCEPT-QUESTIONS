function outerFunction(){
    let name = "garima jain"
    function innerFunction(a,b){
        console.log(name)
        return a+b
    }
    console.log(innerFunction(5,5))
}

outerFunction()