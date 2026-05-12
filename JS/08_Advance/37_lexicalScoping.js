// closure is a function that remembers and accesses variables from its outer scope even after the outer function has finished execution.
// Lexical scoping means a function can access variables from its parent scope based on where it is defined.
function init() {
        let name = "Mozilla"; 
        function displayName() {
            console.log(name); 
        }
        displayName();
    }
    init();

    function outer(){
        let username = "hitesh"
        console.log("OUTER", secret);
        function inner(){
            let secret = "my123"
            console.log("inner", username);
        }
        function innerTwo(){
            console.log("innerTwo", username);
            console.log(secret);
        }
        inner()
        innerTwo()

    }
    outer()
    console.log("TOO OUTER", username);


    function makeFunc() {
        const name = "Mozilla";
        function displayName() {
            console.log(name);
        }
        return displayName;
    }

    const myFunc = makeFunc();
    myFunc();