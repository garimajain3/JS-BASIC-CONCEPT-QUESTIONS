function pali(str){
    r = str.split('').reverse().join('')
    if(str==r){
        console.log("Palindrome")
    } else {
        console.log("Not Palindrome")
    }
}
str = "madam"
pali(str)

str = "hello"
pali(str)

// check number palindrome
function pali(str1){
    r = String(str1).split('').reverse().join('')
    if(String(str1)==r){
        console.log("Palindrome")
    } else {
        console.log("Not Palindrome")
    }
}
str1 = 121
pali(str1)
