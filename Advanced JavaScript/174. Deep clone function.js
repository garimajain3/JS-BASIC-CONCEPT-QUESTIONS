// The most modern and reliable way to deep clone in JavaScript is by using the native structuredClone() global function. It creates a completely independent copy, including nested objects and most complex data types, ensuring that changes to the copy do not affect the original.


let deepCopy = {
    'name':'garima',
    'class':5,
    'age':27,
    'goals':{
        'want':'successful',
        'type':'rich'
    }
}

let deepCopyClone = structuredClone(deepCopy)

deepCopyClone.goals.want = "samyak"
console.log(deepCopy.goals.want)
console.log(deepCopyClone.goals.want)
