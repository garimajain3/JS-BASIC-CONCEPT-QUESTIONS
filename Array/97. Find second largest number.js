let a = [10, 5, 8, 20, 15]
let first_max = -Infinity;
let second_max = -Infinity;

for(let i=0;i<a.length;i++){
    if(a[i]>first_max){
        first_max = a[i]
    }
    
}
for(let i=0;i<a.length;i++){
    if(a[i]!=first_max){
        console.log("hi")
        if(a[i]>second_max){
            console.log("hello")
            second_max = a[i]
        }
    }
    
}

console.log(second_max)