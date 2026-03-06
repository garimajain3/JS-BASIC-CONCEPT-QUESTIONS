let n = 10
let isPrime = false
for(let i=2;i<n;i++){
    if(n%i==0){
        isPrime=true
        break
    }
}
if(isPrime){
    console.log("not prime")
} else{
    console.log("yes prime")
}