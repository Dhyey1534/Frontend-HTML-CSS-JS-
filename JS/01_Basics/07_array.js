// Array : Collection of multiple item storing in a single variable
// Arrays in javascript are resizable, elements can be of different types
// JS array copy operation create shallow copy (Shallow copy of an object whose properties share the same references).
// Deep copy : an object whose properties does not share the same references

const myArr = [ 1, 2, 3, 4, 5]
const myArr2 = new Array(1, 2, 3, 4, 5)

myArr.push(6)
myArr.pop()
myArr.unshift(10) // add 10 at 0th indext and shift all the values
myArr.shift() // remove first element and shift to left

console.log(myArr.includes(1)); // true
console.log(myArr.indexOf(2)); // 1

const newArr = myArr.join() //adds all the element of array into a string seperated by comma
console.log(newArr); // string

// slice, splice

console.log("A ", myArr);

const myn1 = myArr.slice(1, 3) // Does not include 3 & does not affect on original array 

console.log(myn1); // 1, 2 
console.log("B ", myArr);


const myn2 = myArr.splice(1, 3) // include 3 but original array will be manipulated
console.log("C ", myArr);
console.log(myn2); 

const a = [ 1, 2, 3, 4, 5]
const b = [ 6, 7, 8, 9, 10]

a.push(b) // it will add array b in array a like [ 1, 2, 3, 4, 5,[ 6, 7, 8, 9, 10]]
const c = a.concat(b) // it will push all the elements of b in array a like  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Concat : Combines two or more arrays. This method returns a new array without modifying any existing arrays. 
// Push : Appends new elements to the end of an array, and returns the new length of the array.

// using spread operator
// The spread operator (...) is used to expand elements of an array, object, or iterable into individual elements.
// The rest operator (...) is used to collect multiple elements into a single array.
const d =[ ...a, ...b]
console.log(d)

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array.flat(Infinity)
console.log(real_another_array);

console.log(Array.isArray("Hitesh"))
console.log(Array.from("Hitesh"))
console.log(Array.from({name: "hitesh"})) // interesting

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));