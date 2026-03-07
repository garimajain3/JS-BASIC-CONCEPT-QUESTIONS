// let a = { '0': 'a',
//      '1': 'b',
//       '2': 'c' ,
//       '3':{
//     'name':"garima"
// }}

// let b = {...a}

// b['0'] = 'z'
// b['3'].name = "jain"

// console.log(a['0'])
// console.log(a['3'].name)

// let b = structuredClone(a)

// b['0'] = 'z'
// b['3'].name = "jain"

// console.log(b['0'])
// console.log(b['3'].name)
// console.log(b)

// console.log(a['0'])
// console.log(a['3'].name)



// main question 


let arr = [1,2,3,4,5];

for (let i = arr.length - 1; i > 0; i--) {
    console.log("i",i)
    
  let j = Math.floor(Math.random() * (i + 1));
  [arr[i], arr[j]] = [arr[j], arr[i]];
}

console.log(arr);