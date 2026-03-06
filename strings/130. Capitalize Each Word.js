function first_letter_captial(str){
    let words = str.split(' ')
    
    let captialWord = words.map((word)=>word.charAt(0).toUpperCase() + word.slice(1))
    
    let result = captialWord.join(' ')
    
    console.log(result)
    
}

str = "programming garima"
first_letter_captial(str)