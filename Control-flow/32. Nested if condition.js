function nested_if(age){
    if(age>=18){
        if(age>=21){
            console.log("can vote and drink")
        } else {
            console.log("can vote but can't drink")
        }
        
    } else {
        console.log("can't vote and drink")
    }
}

nested_if(3)