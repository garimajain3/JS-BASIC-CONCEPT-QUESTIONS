let a = {
    name:"Garima", 
    age:25
}

console.log(Object.keys(a))
console.log(Object.values(a))

for(let [key,val] of Object.entries(a)){
    console.log(key,val)
}