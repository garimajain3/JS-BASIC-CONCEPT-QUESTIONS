let a = { 
    name:"Garima" 
}

console.log("name" in a)
console.log(a.hasOwnProperty("name"))
console.log(Object.hasOwn(a, "name"));  