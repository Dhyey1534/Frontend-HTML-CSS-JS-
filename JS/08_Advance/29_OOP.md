
# JavaScript and Classes

## OOP (Object Oriented Programming)

**Object Oriented Programming (OOP)** is a programming style where we organize code using **objects and classes**.
It helps make code **reusable, modular, and easier to maintain**.


# Object

An **Object** in JavaScript is a **collection of properties (data) and methods (functions)**.

Example:

```javascript
const user = {
  name: "Dhyey",
  age: 21,
  greet() {
    console.log("Hello " + this.name);
  }
};

user.greet(); // Hello Dhyey
```

Example of built-in object method:

```javascript
const str = "HELLO";
console.log(str.toLowerCase()); // hello
```

Here `toLowerCase()` is a **method of the String object**.

---

# Why Use OOP

OOP helps to:

* Organize complex code
* Reuse code
* Improve readability
* Make applications scalable
* Separate logic into objects

Example:

```javascript
class Car {
  start() {
    console.log("Car started");
  }
}

const car1 = new Car();
car1.start();
```

---

# Parts of OOP in JavaScript

## 1. Object Literal

An **object literal** is the simplest way to create an object.

```javascript
const student = {
  name: "Rahul",
  age: 22,
  greet() {
    console.log("Hello " + this.name);
  }
};

student.greet();
```

---

## 2. Constructor Function

A **constructor function** is used to create multiple objects with the same structure.

```javascript
function Student(name, age) {
  this.name = name;
  this.age = age;
}

const s1 = new Student("Dhyey", 21);
const s2 = new Student("Rahul", 22);

console.log(s1.name);
```

---

## 3. Prototypes

**Prototypes** allow methods to be shared across all objects created by a constructor.

```javascript
function Car(brand) {
  this.brand = brand;
}

Car.prototype.drive = function() {
  console.log(this.brand + " is driving");
};

const c1 = new Car("BMW");
c1.drive();
```

---

## 4. Classes

JavaScript **classes** are a cleaner way to create objects using OOP.

```javascript
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(this.name + " makes a sound");
  }
}

const dog = new Animal("Dog");
dog.speak();
```

---

## 5. Instances (new, this)

* **new** → creates a new object from a class or constructor
* **this** → refers to the current object

Example:

```javascript
class Person {
  constructor(name) {
    this.name = name;
  }

  sayHello() {
    console.log("Hello " + this.name);
  }
}

const p1 = new Person("Dhyey"); // instance
p1.sayHello();
```

---

# 4 Pillars of OOP

## 1. Abstraction

**Abstraction** means hiding complex implementation details and showing only essential features.

Example:

```javascript
class CoffeeMachine {
  start() {
    this.boilWater();
    console.log("Making coffee...");
  }

  boilWater() {
    console.log("Boiling water...");
  }
}

const machine = new CoffeeMachine();
machine.start();
```

User only calls `start()` without knowing internal steps.

---

## 2. Encapsulation

**Encapsulation** means restricting direct access to data and controlling it through methods.

Example:

```javascript
class BankAccount {
  #balance = 0;

  deposit(amount) {
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount();
account.deposit(500);

console.log(account.getBalance());
```

Here `#balance` is **private**.

---

## 3. Inheritance

**Inheritance** allows one class to use properties and methods of another class.

Example:

```javascript
class Animal {
  speak() {
    console.log("Animal makes sound");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Dog barks");
  }
}

const d = new Dog();
d.speak();
d.bark();
```

---

## 4. Polymorphism

**Polymorphism** means the same method behaves differently depending on the object.

Example:

```javascript
class Animal {
  speak() {
    console.log("Animal makes sound");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Dog barks");
  }
}

class Cat extends Animal {
  speak() {
    console.log("Cat meows");
  }
}

const animals = [new Dog(), new Cat()];

animals.forEach(a => a.speak());
```

Output changes based on the object.
