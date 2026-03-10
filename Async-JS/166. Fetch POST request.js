async function fetchPost(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts",{

method:"POST",
body:JSON.stringify({
    userId:1,
    title:"foo",
    body:"bar"
}),
headers:{
    "Content-type":"application/json;charset=UTF-8"
}

        })

        const data = await response.json()
        console.log(data)
       


    } catch(error){
        console.log("error",error.message)
    }

}

fetchPost()