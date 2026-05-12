const obj1 = { a:"1", b:"2"}
const obj2 = { c:"1", d:"2"}
const obj3 = { e:"1", f:"2"}
const obj4 = { g:"1", h:"2"}

// there are multiple ways to assign entries of object to another object.
// 1.
const obj5 = {obj1, obj2, obj3, obj4} 
// it will create an object and all the objects will be added in the object as object type only.


// 2.
const obj = Object.assign({}/*Target*/, /*Source*/ obj1, obj2, obj3, obj4)
// first value will be target in which all the entries will be stored in object type.
// all the other values will be it's source

// 3. 
const obj6 = {...obj1, ...obj2, ...obj3, ...obj4}

// console.log(obj6);

//The spread operator in JavaScript is written as ...
// It’s used to expand (spread out) elements of an array, object, or iterable into individual values.
// Think of it as: “open this thing and take everything out.”

//object de-structuring
const {a : name1} = obj1

console.log(name1);

// API just like a menu of hotel : order whatever we want and do not worry about how chef will make it.
// JSON
// If we call API of getch that will return us JSON like this and sometimes give us array of objects.
// {
//     "name" : "Dhyey",
//     "Full name" : "Dhyey Patel",
//     "age" : 22,
//     "email" : "dhyey@gmail.com",
//     [sym] :"hello" , // use [] to use symbol inside the object
//     "marks" :[87,89,85]
// }


