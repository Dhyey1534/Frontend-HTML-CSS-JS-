// A function is a reusable block of code that performs a specific task and runs only when it is called.

function add(num1, num2){
    return num1+num2
}

function print(name = "dhyey"){
    console.log(`${name} logged in`);
}

function print2(name){
    if(!name){
        console.log("Please login");
        return
    }
    return `${name} logged in`
}

// print()
// console.log(print2());


const obj={
    name : "Dhyey",
    "Full name" : "Dhyey Patel",
    age : 22,
    email : "dhyey@gmail.com",
    marks :[87,89,85]
}

function handleObj(object){
    return object.name
}

const arr = [100,200,300,400]

function second(a){
    return a[1]
}

console.log(handleObj(obj));
console.log(second(arr));



