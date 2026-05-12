// An object represents a real-world entity and contains:
// Properties → data (variables)
// Methods → actions (functions)
// Object can be created in two ways
// 1. Object.create : constructor method that creates singleton
    // const obj = new Object() : this also creates singleton
// 2. const obj={} : using literals

const sym = Symbol("key1")
// console.log(typeof sym);


const obj={
    name : "Dhyey",
    "Full name" : "Dhyey Patel",
    age : 22,
    email : "dhyey@gmail.com",
    [sym] :"hello" , // use [] to use symbol inside the object
    marks :[87,89,85]
}

console.log(obj.name)
console.log(obj["name"])
console.log(obj["Full name"]);
Object.keys(obj).forEach(key => {
  console.log(key, obj[key]);
});
console.log(obj);

// Object.freeze(obj) // after freezing it will not allow to modify the object.

Object.defineProperties(obj, {
    len : {
        get(){
            return Object.keys(this).length
        },
        enumerable : true
    }
})
obj.surname = "Patel"
console.log(obj.len);

obj.greeting = function(){
    console.log("Hello");
}

obj.greeting2 = function(){
    console.log(`Hello ${this.name}`);
}

console.log(obj.greeting); // [Function (anonymous)]
obj.greeting();
obj.greeting2();



