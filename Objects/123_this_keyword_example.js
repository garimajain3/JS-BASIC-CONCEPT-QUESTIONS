let a = {
    name:"garima",
    age:27,
    greet: function(){
        console.log("hi",this.name)
    }
}

a.greet()