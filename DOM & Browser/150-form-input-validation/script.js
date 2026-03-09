let input = document.querySelector('input')
let btn = document.querySelector('button')
let form = document.querySelector('.form')

let p = document.createElement('p')
        
        form.appendChild(p)
btn.addEventListener('click',(e)=>{
    // e.preventDefault()
    if(!input.value){
        
p.textContent = "please enter a name"
        p.style.color = 'red'
    } else{
        p.textContent = "form is submitted"
        p.style.color = 'green'
input.value = ''

    }
    
})