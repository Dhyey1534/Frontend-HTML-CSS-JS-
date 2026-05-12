// If else Conditional statement

let marks = 100

if(marks > 70){
    console.log("Good Job!!");
}

if(marks > 33){
    console.log("Pass");
} else {
    console.log("Fail");
}


if( marks < 70){
    console.log("Average marks");
} else if( marks < 90){
    console.log("Good Job");
} else {
    console.log("Excellent");
    
}


// Truthy & Falsy values
// We assume that value is true or not
const userMail ="a@gmail.com"

if(userMail){
    console.log("Can Login");
} else {
    console.log("can not login");
}

// Falsy values : false, 0, -0, "", BigInt 0n, null, undefined, NaN
// Everything else is truthy value

// Example of trythu values that shock you : "0", 'false', " ", [], {}, function(){}

// to check array for truthy values
let a =[1,2,3,4]

if (a.length === 0) {
    
}

let obj ={}

if (Object.keys(obj).length === 0) {
    
}