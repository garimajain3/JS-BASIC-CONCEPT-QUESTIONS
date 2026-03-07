let a = [1,2,3,4,5,6]

let result = {
    even:[],
    odd:[]
}

for(let i of a){
    if(i%2==0){
        result.even.push(i)
    }
    else{
        result.odd.push(i)
    }
}

console.log(result)