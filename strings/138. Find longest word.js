let s = "Python is very powerful language"
let l = s.split(' ')
count = 0
let result = ''
for(let i in l){
    if(l[i].length>count){
        result = l[i]
        count = l[i].length
    }
    
}
console.log(result)