let a = ["gari",1 ,34 ,"ghi",true]

let slices = a.slice(1,3)  //slice creates a new array it will not original array
console.log(slices)
console.log(a)

let splices = a.splice(2,0,"d")  //splice changes is exsiting array only and also its provides us removed aaray from given array || first paramter show start Index , remove data count , add values
console.log(splices)
console.log(a)
let spli = a.splice(2,1)
console.log(spli)
console.log(a)

let spl = a.splice(0,1)
console.log(spl)
console.log(a)
