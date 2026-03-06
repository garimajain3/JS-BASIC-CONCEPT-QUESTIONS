function switch_cal(a,b,op){
    switch(op){
        case '+':
            console.log(a+b)
            break
        case '-':
            console.log(a-b)
            break
        case '*':
            console.log(a*b)
            break
        case '/':
            console.log(a/b)
            break
        case '%':
            console.log(a%b)
            break
        case '**':
            console.log(a**b)
            break
        default:
            console.log("operator is not valid")
        
    }
}

switch_cal(10,2,'**')