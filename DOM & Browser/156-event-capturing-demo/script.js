let gp = document.querySelector('.grandparent')
let p = document.querySelector('.parent')
let c = document.querySelector('.child')


c.addEventListener('click',(e)=>{
// e.stopPropagation()
console.log("child")
},true)

p.addEventListener('click',(e)=>{
// e.stopPropagation()
console.log("parent")
},true)

gp.addEventListener('click',(e)=>{
// e.stopPropagation()
console.log("Grand parent")
},true)