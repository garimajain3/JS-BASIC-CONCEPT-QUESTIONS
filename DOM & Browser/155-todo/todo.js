let input = document.getElementById('input')
let add = document.getElementById('add')
let todo_list = document.getElementById('todo-list')

let body = document.querySelector('body')
let h1 = document.querySelector('h1')

body.style.backgroundColor = 'lightblue'

// h1.style.textAlign = 'center'

add.addEventListener('click',()=>{

    let text = input.value
    if(!text) return
    input.value = ''

    let textSpan = document.createElement('span')
    textSpan.textContent = text

    let list_items = document.createElement('li')
    list_items.classList = 'list-items'
    
    

    let edit_button = document.createElement('button')
    edit_button.classList = 'edit-button'
    edit_button.textContent = 'EDIT'

    let delete_button = document.createElement('button')
    delete_button.classList = 'delete-button'
    delete_button.textContent = 'DELETE'

    list_items.append(textSpan,edit_button,delete_button)
    todo_list.append(list_items)
    // todo_list.style.listStyle = 'decimal'
    // list_items.style.display = 'flex'
    // list_items.style.gap = '10px'
    // list_items.style.position = 'relative'
    // list_items.style.gap = '10px'
    // list_items.style.right='250px'
    // list_items.style.top = '45px'


    // localStorage.setItem('data',list_items)
    

    delete_button.addEventListener('click',()=>{
        list_items.remove()
        // localStorage.removeItem('data')
    })

    edit_button.addEventListener('click',()=>{

        if(document.querySelector('.save-button')) return
        let save_button = document.createElement('button')
        save_button.classList = 'save-button'

        save_button.textContent = "SAVE"

        input.value = textSpan.textContent
        add.style.display = 'none'
        input.after(save_button)
        console.log(input.value)
        console.log(textSpan.textContent)

        save_button.addEventListener('click',()=>{
            textSpan.textContent = input.value
            input.value = ''
            save_button.remove()
            add.style.display = 'inline-block'
        })



    })

})