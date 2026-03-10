function throttle(func , delay){
    let lastCall = 0
    return function(...args){
        let now = new Date().getTime()
        if(now-lastCall>=delay){
            func.apply(this,args)
        }
    }

}

function handleScroll(){
    console.log("garima jain")
}

let betterSearch = throttle(handleScroll,5000)
window.addEventListener("scroll",betterSearch)