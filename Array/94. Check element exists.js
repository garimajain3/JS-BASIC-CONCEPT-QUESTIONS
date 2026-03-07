let a = [5, 10, 15, 20]
let el = 150
let flag = false
for(let item of a){
    
    if(item==el){
        flag = true
    }
}

if(flag){
    console.log(true)
} else{
    console.log(false)
}
