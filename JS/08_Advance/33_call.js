function SetUsername(username){
    //complex DB calls
    this.username = username
    console.log("called");
}
// call() allows you to call a function and explicitly set the value of this inside that function.
function createUser(username, email, password){
    SetUsername.call(this, username)
   
    this.email = email
    this.password = password
}

const chai = new createUser("chai", "chai@fb.com", "123")
console.log(chai);