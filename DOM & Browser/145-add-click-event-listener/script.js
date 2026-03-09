let h1 = document.getElementById('select')
let btns = document.getElementById('btn')

btns.addEventListener('click',()=>{
    console.log("button clicked")

    h1.textContent = "I am changed"
})

