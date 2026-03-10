function debounce(func, delay){
    let timerId ;
    return function(...args){
        clearTimeout(timerId)
        timerId = setTimeout(()=>{
            func.apply(this,args)
        },delay)
    }
}

function search(query){
    console.log("serach query",query)
}

let betterSerach = debounce(search,10)

betterSerach("hi")
betterSerach("hiiii")
betterSerach("heloooo")
betterSerach("hdbjdjw")
