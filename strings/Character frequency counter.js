s = "hello"
d = {}
for(let i=0 ; i<s.length ; i++){
    let char = s[i]
    if(d[char]){
        d[char]+=1
        
    }
    else{
        d[char]=1
    }
    
}
console.log(d)





