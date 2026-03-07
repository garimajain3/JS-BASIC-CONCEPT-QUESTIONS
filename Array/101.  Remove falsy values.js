// let false_values = false, 0, "", null, undefined, NaN


let a = [0, "hello", false, 42, "", null]

let result = []
for(let i of a){
    if(i){
        result.push(i)
    }
    else{
        continue
    }
}

console.log(result)


// other approch

// let arr = [0, "hello", false, 42, "", null];

// let result = arr.filter(Boolean);

// console.log(result);