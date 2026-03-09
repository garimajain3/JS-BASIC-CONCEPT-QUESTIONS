let slider = document.querySelector('.slider')
let body = document.querySelector('body')
console.log(body)
let input_checked = document.getElementById('btnToggle')
input_checked.addEventListener('click',()=>{

    if(input_checked.checked){
        body.style.backgroundColor = "red"
    console.log("garima")
    } else {
        body.style.backgroundColor = "blue"
    console.log("jain")
    }
    
})

