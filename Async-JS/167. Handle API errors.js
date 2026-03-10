async function greet(){
    try{
        let response = await fetch("https://jsonplaceholder.typicode.com/todos/")
        if(!response.ok){
throw new Error("api failed")
        }

        let data = await response.json()
        // console.log(data)
        return data
        

    }
    catch(error){
        console.log("error I am etting",error.message)
    }
}

greet().then(data=>console.log(data)).catch(error=>console.log(error))