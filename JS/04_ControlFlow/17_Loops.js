// Loops or Iterators

// for loop : initialization, condition check, updation

// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
    
// }

// while loop
let i = 0
while (i< 10) {
    i++
}

// do while : Loop will run atleast 1 time even if condition is false because condition it checkedat the end of loop.

do {
    i++
} while (i<10);

// break : immediately stops the loop and exits it completely.
// continue : skips the current iteration and moves to the next iteration of the loop.

// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
//     if(index == 5) break; // i=5 then exit the loop immediately
//     if(index == 3) continue; // i=3 will be skipped
// }

// array specific loops 
const number = [1,2,3,4,5]

for (const num of number) {
    // console.log(num);   
}

const map = new Map()

map.set("IN", "India")
map.set("USA", "United States of America")
map.set("UN", "United Nation")

// for of on map 
// map is not iterable

for (const [key,value] of map) {
    // console.log(`${key} := ${value}`);
}

// we can not use for of to iterate over object
// that is why for in exists (Not specifically for object)

// for in
const myObj = {
    js : "JavaScript",
    cpp : "C++",
    rb : "Ruby"
}

for (const key in myObj) {
    // console.log(key); // output : js, cpp, ruby
    // console.log(myObj[key]); // output: "JavaScript", "C++", "Ruby"
}

// there is key in arrays that is by default numbers starting from 0
const myArr = ["h","e","l","l","o"]

for (const key in myArr) {
    // console.log(key); // output : 0,1,2,3,4
}

// for each loop : it will not return anything, if we want or not
// call back function does not have any name

myArr.forEach(function (ele) {
    // console.log(ele); 
});

myArr.forEach(element => {
    
});

myArr.forEach(printMe)
function printMe(item){
    // console.log(item);
    
}

myArr.forEach((item, index, arr) => {
    console.log(item, index, arr);
    
});