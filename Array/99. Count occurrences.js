// let a = [1,2,3,2,4,2,5]
// let r = {}

// for(let i of a){
//     if(r[i] in r){
//         r[i]+=1
//     }
//     else{
//         r[i]=1
//     }
// }

// for(let key in Object.keys(r)){
//     if(key==2){
//         console.log(r[key])
//     }
// }
    


// second method 

let arr = [1,2,3,2,4,2,5];

let count = 0;

for (let num of arr) {
  if (num === 2) {
    count++;
  }
}

console.log(count);