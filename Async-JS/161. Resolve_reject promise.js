let check = new Promise((resolve,reject)=>{
    let success = true
    if(success){
        resolve("its successfull")

    } else{
        reject("not")
    }
})

check.then((msg)=>console.log(msg)).catch((fail)=>console.log(fail))