// Dates

let myDate = new Date()
console.log(`.toString() : ${myDate.toString()}`); // Mon Jan 12 2026 23:50:23 GMT+0530 (India Standard Time)
console.log(`toDateString() : ${myDate.toDateString()}`); // Mon Jan 12 2026
console.log(`toLocaleString() ${myDate.toLocaleString()}`); // 1/12/2026, 11:50:23 PM
console.log(typeof myDate); // object

let myCreatedDate = new Date(2023, 0, 23)
// let myCreatedDate = new Date(2023, 0, 23, 5, 3)
// let myCreatedDate = new Date("2023-01-14")
// let myCreatedDate = new Date("01-14-2023")
console.log(myCreatedDate.toLocaleString()); // 1/23/2023, 12:00:00 AM

// let myTimeStamp = Date.now()

// console.log(myTimeStamp); // 1768242023105
// console.log(myCreatedDate.getTime()); // 1674412200000
// console.log(Math.floor(Date.now()/1000)); // 1768242023

let newDate = new Date()
console.log(newDate); // 2026-01-12T18:20:23.107Z
console.log(newDate.getMonth() + 1); // month
console.log(newDate.getDay()); // weekday
console.log(newDate.getDate()) // date
// `${newDate.getDay()} and the time `

// newDate.toLocaleString('default', {
//     weekday: "long",
    
// })