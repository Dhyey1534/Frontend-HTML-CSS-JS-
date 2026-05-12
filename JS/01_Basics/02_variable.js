const id=123
let email="dhyey@gmail.com"
var name="dhyey"
city = "valsad"
let state


/*
    datatypes :
    -> number    : -(2^53 -1) to (2^53 -1)
    -> bigint    : practically unlimited 
    -> string    : ""
    -> boolean   : true, false
    -> null      : empty value (typeof null -> object)
    -> undefined : value not defined
    -> symbol    : unique
    -> object    :
    -> console.log(typeof varName)
    -> console.log(typeof(varName))
    
*/ 

// name, value
console.table({
  id: id,
  email: email,
  name: name,
  city: city,
  state: state
});

// name, type
console.table({
  id: typeof id,
  email: typeof email,
  name: typeof name,
  city: typeof city,
  state: typeof state
});

// name, value, type all
console.table([
  { Name: "id",    Value: id,    Type: typeof id },
  { Name: "email", Value: email, Type: typeof email },
  { Name: "name",  Value: name,  Type: typeof name },
  { Name: "city",  Value: city,  Type: typeof city },
  { Name: "state", Value: state, Type: typeof state }
]);
