
---

# Prototype in JavaScript

## What is Prototype?

In JavaScript, **every object has a prototype**.

A **prototype** is another object from which the current object **inherits properties and methods**.

It is mainly used to **share methods and properties between multiple objects** without duplicating code.

---

# Why Prototypes are Used

Prototypes help to:

* Share methods between objects
* Save memory
* Implement inheritance in JavaScript
* Avoid duplicating functions in every object

---

# Prototype Chain

When we try to access a property in an object:

1. JavaScript first looks inside the object itself.
2. If not found, it looks in the object's **prototype**.
3. If still not found, it continues searching in the **prototype chain**.

Example:

```javascript
const person = {
  greet() {
    console.log("Hello");
  }
};

const student = {
  name: "Dhyey"
};

student.__proto__ = person;

student.greet(); // Hello
```

Here `student` inherits the `greet()` method from `person`.

---

# Prototype with Constructor Function

Constructor functions automatically create a prototype.

Example:

```javascript
function Car(brand) {
  this.brand = brand;
}

Car.prototype.start = function () {
  console.log(this.brand + " started");
};

const car1 = new Car("BMW");
const car2 = new Car("Audi");

car1.start();
car2.start();
```

Explanation:

* `start()` is stored in the **prototype**
* All objects share the same function

---

# Accessing Prototype

You can access the prototype of a constructor using `.prototype`.

Example:

```javascript
function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function () {
  console.log(this.name + " makes sound");
};

console.log(Animal.prototype);
```

---

# Checking Prototype

Use `instanceof` or `isPrototypeOf()` to check prototype relationships.

Example:

```javascript
function Person(name) {
  this.name = name;
}

const p1 = new Person("Dhyey");

console.log(p1 instanceof Person); // true
```

Example using `isPrototypeOf`:

```javascript
console.log(Person.prototype.isPrototypeOf(p1)); // true
```

---

# Prototype Inheritance

One constructor can inherit from another using prototypes.

Example:

```javascript
function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function () {
  console.log(this.name + " makes sound");
};

function Dog(name) {
  this.name = name;
}

Dog.prototype = Object.create(Animal.prototype);

const d1 = new Dog("Tommy");
d1.speak();
```

Here `Dog` inherits methods from `Animal`.

---

# Adding Methods to Prototype

Methods can be added later to the prototype.

Example:

```javascript
function User(name) {
  this.name = name;
}

User.prototype.sayHello = function () {
  console.log("Hello " + this.name);
};

const u1 = new User("Dhyey");
u1.sayHello();
```

---

# Prototype vs Object Method

Without prototype:

```javascript
function User(name) {
  this.name = name;
  this.sayHello = function () {
    console.log("Hello " + this.name);
  };
}
```

Problem:

Every object gets **its own copy of the function**.

With prototype:

```javascript
function User(name) {
  this.name = name;
}

User.prototype.sayHello = function () {
  console.log("Hello " + this.name);
};
```

Advantage:

All objects share **one method**, saving memory.

---

# Prototype in Classes

JavaScript classes internally use **prototypes**.

Example:

```javascript
class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log("Hello " + this.name);
  }
}

const p1 = new Person("Dhyey");
p1.greet();
```

Here `greet()` is stored in the **prototype of the class**.

---

# Key Points

* Every JavaScript object has a **prototype**
* Prototypes enable **inheritance**
* Methods defined in prototypes are **shared between objects**
* Classes in JavaScript are **syntactic sugar over prototypes**
