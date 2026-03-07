// let a = {
//     name:"Garima", 
//     age:25
// }

// Object.freeze(a)

// a.name = "Samyak"

// a.age = 23

// console.log(a)


// good example

// Creating an object constructor and assigning values to it 
const obj1 = { property1: 'initial_data' };

// Creating a second object which will freeze
// the properties of the first object
const obj2 = Object.freeze(obj1);

// Updating the properties of the frozen object
obj2.property1 = 'new_data';

// Displaying the properties of the  frozen object 
console.log(obj2.property1);