let count = document.querySelector('p')
let add = document.getElementById('add')
let dec = document.getElementById('dec')
let reset = document.getElementById('reset')
let counts = 0
add.addEventListener('click',()=>{
    counts++
    count.textContent = counts
})
dec.addEventListener('click',()=>{
    if(counts>0){
       counts--
        count.textContent = counts
    }
})


reset.addEventListener('click',()=>{
    counts = 0
        count.textContent = counts
})