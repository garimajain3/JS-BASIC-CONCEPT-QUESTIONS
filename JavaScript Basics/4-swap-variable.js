// function swap(a,b){
//     let t = a
//     a = b
//     b = t
//     console.log(a,b)
// }
// swap(1,2)


// using destructuring
// function swap(a,b){
//     [a,b] = [b,a]
//     console.log(a,b)

// }
// swap(1,2)


// example of destucturing
//let creates new variables a and b ,Then destructuring assigns values
let a = [10,20,30]
let [a1,b1,c1] = a
console.log(a1,b1,c1)

let user = {
    name: "Garima",
    age: 25
};

let{name,age} = user
console.log(name,age)