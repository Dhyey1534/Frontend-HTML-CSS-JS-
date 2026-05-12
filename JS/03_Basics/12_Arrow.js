// If we want to refer current context then we use this keyword
const obj ={
    name : "Dhyey",
    id : " LDINT1256",
    work : function(){
        console.log(`${this.name} To call students and get payments`);
    }
}

// if we use this outside and function or object then it will return empty object in node environment
// but if we use in console of browser then this will return window object

// Not recommend to use this keyword inside an function

// Arrow function

const add = (num1, num2) => {
    return num1+num2 // Explicit return
}

const add2 = (num1, num2) => num1 + num2; // implicit return
const add3 = (num1, num2) => (num1 + num2); // implicit return using braces
const add4 = (num1, num2) => ({name : "Dhyey"}); // implicit return for objects

// if we use this keyword inside the arrow function then it will return empty object



