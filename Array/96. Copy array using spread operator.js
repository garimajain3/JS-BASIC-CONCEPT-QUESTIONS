// shallow copy

// let a = ["gari",1 ,34 ,"ghi",true]
// let b = [...a]
// console.log(a)
// console.log(b)

// console.log("---------------")
// b[1]="garima"
// console.log(b)
// console.log(a)

// deepcopy : it will remain the whole data safe it will not chnage data in nested also
// let a = ["gari", [1, 2], { id: 101 }];

// // This creates a 100% independent deep copy
// let b = structuredClone(a);

// // Now, changing a nested item in B...
// b[1][0] = 99; 
// b[2].id = 202;

// console.log(a[1][0]); // Output: 1 (Original is safe!)
// console.log(a[2].id); // Output: 101 (Original is safe!)


// shallow copy : it will remain the whole data not safe , it will just help us to safe data only top of not nested
let a = ["gari", [1, 2], { id: 101 }];

// This creates a 100% independent deep copy
let b = [...a]

// Now, changing a nested item in B...
b[1][0] = 99; 
b[2].id = 202;
b[0] = "garima"


console.log(a[1][0]); // Output: 1 (Original is not safe!)
console.log(a[2].id); // Output: 101 (Original is  not safe!)
console.log(a[0]) //it will not change