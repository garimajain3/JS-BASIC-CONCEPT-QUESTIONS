let a = {
 name:"Garima",
 address:{
    city:"Delhi"
}
}

// let b = structuredClone(a)
let b = {...a}
b.name = "jain"
b.address.city = "mumbai"

console.log(a.address.city)
console.log(a.name)