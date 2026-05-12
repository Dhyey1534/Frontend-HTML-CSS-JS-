//global scope
let a=20
const b = 30
var c = 10

if(true){
    // Block scope
}

function one(){
    const name="Dhyey"
    function two(){
        const surname="Patel"
        console.log(name); // we can access name here.
        // because child function can access variables of parent function
    }

    console.log(surname); // we can not access surname here.
    // Because parent function can not access variable of child function
    // same in the if else also
}