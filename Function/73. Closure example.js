// A closure in JavaScript is a function that remembers and accesses variables from its outer scope even after the outer function has finished executing.

// glitch 

/* 
You have hit on one of the most classic "traps" in JavaScript! It is called Shadowing.

Don't feel bad—this is a standard "rite of passage" for almost every JavaScript developer.

The "Why"
When you wrote let counter = 0 inside your add() function, you created a new variable that lives only inside that function.

Every time you call add():

JavaScript creates a fresh, local counter starting at 0.

It adds 1 to that local variable (making it 1).

It prints 1.

The function ends, and that local variable is destroyed.

It effectively "shadows" (hides) the global counter variable, so the code inside the function never touches the global one. That's why it resets to 1 every single time.
*/

// let counter = 0;

// Function to increment counter
// function add() {
//   let counter = 0; 
//   counter += 1;
//   console.log(counter)
// }

// // Call add() 3 times
// add();
// add();
// add();



// solved above one like this 

// let counter = 0; 

// function add() {
//   counter += 1; // No 'let' here, so it looks for the global one
//   console.log(counter);
// }

// add(); // 1
// add(); // 2
// add(); // 3




// wth clousre

function createAdder() {
  let counter = 0; // This is safe and private
  return function() {
    counter += 1;
    console.log(counter);
  };
}

const add = createAdder(); // 'add' now remembers the 'counter' variable

add(); // 1
add(); // 2
add(); // 3