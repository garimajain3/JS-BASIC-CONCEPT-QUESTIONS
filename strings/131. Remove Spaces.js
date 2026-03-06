function removeSpace(str){
    let s = str.split(' ').join('')
    console.log(s)
    
}

function removeSpace1(str){
    let s = str.replaceAll(' ','')
    console.log(s)
    
}

let str = "programming garima jain "
removeSpace(str)

let str1 = "programming garima jain "
removeSpace1(str1)