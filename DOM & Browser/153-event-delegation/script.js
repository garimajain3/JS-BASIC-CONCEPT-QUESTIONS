let list = document.querySelector('.list')

list.addEventListener('click',(e)=>{
// console.log(e)
// console.log(e.target.value)
console.log(e.target.tagName)

if(e.target.tagName=='LI'){
    console.log(e.target.textContent)
}
})