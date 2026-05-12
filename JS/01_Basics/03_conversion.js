// normal number
let b = "33"
// console.log(typeof(b)); //string

let n = Number(b)
// console.log(typeof b) // number

/*
    "33" => 33
    "33abc" => NaN
    "dhyey" => NaN
    null => 0
    undefined => NaN
    true => 1
    false => 0
*/

let loggedIn = 1
let booleanLoggedIn = Boolean(loggedIn)
// console.log(booleanLoggedIn);


/*
    1 => true
    0 => false
    "" => false
    "dhyey" => true
*/

let booleanStr = true
let str = String(booleanStr)
console.log(str);
console.log(typeof str);

/*
    1+"2" => 12
    "1"+2 => 12
    "1"+2+2 => 122
    1+2+"2" => 32
    +true => 1
    +"" => 0
*/


/*
    1. Comparison operators: <, >, <=, >=
    2. Logical operators : &&, ||, !
    3. Nullish coalesing Operator (??) : null undefined
        The Nullish Coalescing Operator (??) is used to provide a default value when a variable is:
            null
            undefined
            👉 It only checks for null or undefined (called nullish values).
    
    4. Ternary Operator : condition ? true : false;

    5. Equality operators:
        ==  → loose equality (type conversion happens)
        === → strict equality (no type conversion, checks value + type)

    Important behavior:

    => During comparison (<, >, <=, >=), JavaScript converts `null` to number 0
    => `undefined` becomes NaN during numeric comparison
*/

/*
    JavaScript has two categories of data types based on how data is stored and accessed in memory.

    1. Primitive Data Types (Call by Value) :

    => Primitive data types store actual values.
    => When assigned or passed, a COPY of the value is used.
    => Primitive Types: String, Number, Boolean, null, undefined, BigInt, Symbol

    2. Non-Primitive (Reference) Data Types :

    => These store a REFERENCE (memory address) to the value.
    => Reference Types: Array, Object, Function


    => JavaScript is a dynamically typed language
    => Variable type is determined at runtime
    => No need to declare data type explicitly

*/


/*
    STACK MEMORY:
        - Used by Primitive data types
        - Stores actual values
        - When accessed, a COPY of the value is created
        - Changes do NOT affect original value

        Example:
        let a = 10;
        let b = a;
        b = 20;
        // a remains 10


    HEAP MEMORY:
        - Used by Non-Primitive (Reference) data types
        - Stores objects and arrays
        - Variables store a REFERENCE to the same memory location
        - Changes affect the original value

        Example:
        let obj1 = { name: "JS" };
        let obj2 = obj1;
        obj2.name = "JavaScript";
        // obj1.name also becomes "JavaScript"
*/

