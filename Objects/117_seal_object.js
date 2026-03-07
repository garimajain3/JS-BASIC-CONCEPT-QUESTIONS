
/* 
JavaScript Object.seal() method is used to seal an object. Sealing an object does not allow new properties to be added and marks all existing properties as non-configurable. Although values of present properties can be changed as long as they are writable. The object to be sealed is passed as an argument and the method returns the object which has been sealed.
*/


let a = {
    name:"Garima", 
    age:25
}

Object.seal(a)

a.name = "Samyak"

a.age = 23

a.city = "gbp"
console.log(a)