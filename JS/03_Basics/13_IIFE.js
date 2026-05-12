// Immediately Invoke Function Expression (IIFE)

(function chai(){
    console.log("DB Connected");
    
})(); // IIFE don't know when to stop the contxt that is why it is necessary to use ; at the end of IIFE

// First () is to declare function and second it to call the function
// Why to use IIFE ? => to remove the polution of global scope.
// Sometime global scope polution will be there

// call stack and execution


