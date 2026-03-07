function find_index(arr,el){
    for(let i of arr){
        if(i==el){
            console.log(arr.indexOf(i))
        }
    }
}


let a = [1, 2, 3, 4]
let el = 3
find_index(a,el)
