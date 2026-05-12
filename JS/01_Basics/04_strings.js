// using single qoute
let str1 = 'Hello JavaScript'; 

// using double qoute
let str2 = "Hello JavaScript";

// using backticks with placeholder
let name = "Dhyey";
let str3 = `Hello ${name}`;


// using backticks for multiline
let msg = `Hello
Welcome
JavaScript`;


/*
    String interpolation uses backticks (` `)
    It allows embedding variables and expressions using ${}
    => Backticks (` `) are called Template Literals
    => ${} is called a placeholder
    => Placeholders can contain variables, expressions, or function calls
*/

const name2 = new String("Dhyey")

console.log(name2[0]); // D 
console.log(name2.length); // 5
console.log(name2.charAt(3)); // e
console.log(name2.toUpperCase()); // DHYEY
console.log(name2.indexOf('h')); // 1
console.log(name2.substring(0,4)); // Dhye
console.log(name2.slice(-4,3)); // dhye
console.log(name2.trim()); // remove spaces from start as well as from end
console.log(name2.replace('%20', '-')) 
console.log(name2.includes('sundar')) // returns boolean
console.log(name2.split('y')); // ['dh', 'e', '']




