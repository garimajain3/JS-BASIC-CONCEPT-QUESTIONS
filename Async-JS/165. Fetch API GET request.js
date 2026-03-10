async function greet(){
    try{
        let response = await fetch("https://jsonplaceholder.typicode.com/todos/")
        let data = await response.json()
        // console.log(data)
        return data

    }
    catch(error){
        console.log(error)
    }
}

greet().then(data=>console.log(data)).catch(error=>console.log(error))