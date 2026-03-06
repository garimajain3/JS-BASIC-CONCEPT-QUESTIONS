function check_prime(n){
    let flag = false
    if(n<=1){
        console.log("number is not prime");
        return
    }
        for(let i=2;i<n;i++){
            if(n%i==0){
                flag = true
                // console.log("hi")
                break
            }
    }

    if(flag==false){
        console.log("number is prime")
    }
    else{
        console.log("number is mot prime")
    }
}

check_prime(7)