---
---
# History

- 1995 -> Netscape Navigator browser
- `Brendan Eich` -> 10 days -> Named Mocha -> LiveScript -> JavaScript (publicity)
- 1996 -> Internet Explorer -> old + new features -> JScript
- Problem -> Website works well in either of the browser -> best viewed
- ECMA (standarizes lang) -> Named ECMAScript
- ES1 - 1997
  ES2
  ....
  ES6 - 2015
- TC39 (Technical Community 39) now decides JS Release

---

# Strict Mode

- Is a way to opt in to a restricted variant of JS. `Use it to avoid mistakes`.
- There are some things like ;, which JS ignores but should be taken care by programmer so use this mode. It will remind of such mistakes
- The "use strict" directive was `new in ECMAScript version 5`. It is not a statement, but a literal expression, ignored by earlier versions of JavaScript.
- Strict mode makes it easier to write "secure" JavaScript, changes previously accepted "bad syntax" into real errors.
- In strict mode, any assignment to a non-writable property, a getter-only property, a non-existing property, a non-existing variable, or a non-existing object, will throw an error.

```js
"use strict";
let x;
```

---

# Naming Variables

- letters + $ + \_ + number
- Can't start with number
- Can use underscore or `dollar $` symbol
- Can't use spaces
  first_name - Snake Case,
  firstName - Camel Case (convention)

---

# Let vs Const vs Var

- let

1. Simple initialization
2. Simple declaration
3. `Can't be redeclared`
4. Can be reinitialized

- const

1. Initialization is must with declaration
2. `Can't be redeclared`
3. `Can't be reinitialized`

- var

1. Everything is simple

---

- Initilization - Declaration - Redeclaration - Reinitialization

```js
1101;
let firstName;
let firstName = "ashi";
let firstName = "ayushi";
Error; // can't declare again
firstName = "jain"; // can reinitialize
```

```js
1*1*00
const firstName; Error // can't just declare, have to initialize
const firstName = "ashi";
const firstName = "ayushi"; Error // can't declare again
firstName = "jain"; Error // can't reinitialize
```

```js
1111;
var firstName;
var firstName = "ashi";
var firstName = "ayushi"; // can declare again
firstName = "jain"; // can reinitialize
```

---

# String

- Indexing
- Length
- Common Methods - trim(), toUpperCase(), toLowerCase(), slice()

```js
let firstName = "ayushi";
console.log(firstName[0]); /// a
console.log(firstName.length); /// 6

console.log(firstName[firstName.length - 2]); /// h // Indexing + length
firstName = firstName.trim(); ///"ayushi" //"  ayushi  " len=10 -> "ayushi" len=6
firstName = firstName.toUpperCase(); ///AYUSHI
firstName = firstName.toLowerCase(); ///ayushi
let newString = firstName.slice(1, 4); /// yu // [1,4)
```

---

# Data Types (Primitive)

- string
- number
- booleans
- undefined
- null
- BigInt
- Symbol

# Falsy Values

- False, "", null, undefined, 0

---

# typeof Operator

- `Bug in Javascript` typeof Null = Object

```js
let myVariable = null;
console.log(typeof myVariable); /// Object //exception
```

For rest primitive datatypes its same as type

# BigInt

```js
console.log(Number.MAX_SAFE_INTEGER); /// 9007199254740991 // largest int
// Creating BigInt
// 1
let x = BigInt(2); //it can be a very small number
// 2
let y = 3n;
//Operations
console.log(x + y); ///5n
```

---

# Conversion Trick

Convert String to Number

```js
// 1
let age = +"18";
console.log(typeof myStr); ///Number //18
// 2
age = Number(age);
console.log(typeof age); ///Number //18
```

Convert Number to String

```js
// 1
let age = 22;
age = age + "";
console.log(typeof age); ///String //"22"
// 2
age = String(age);
console.log(typeof age); ///String
```

---

# null vs undefined

- null is a variable that is `defined` but is `missing a value`.
  undefined is a variable that refers to something that `doesn't exist`, and the variable `isn't defined` to be anything.
- null - can be initialized later
  undefined - has not been initialized
- undefined == null ///true
  undefined === null ///false // type is different

```js
let firstName;
console.log(typeof firstName); /// undefined
firstName = "Ayushi";
console.log(typeof firstName, firstName); /// String Ayushi

let myVariable = null;
console.log(myVariable); ///null
myVariable = "Ayushi";
console.log(typeof myVariable, myVariable); /// String Ayushi
console.log(typeof null); /// Object //exception
```

---

# Switch Statement

```js
let day = 9;

switch (day) {
  case 0:
    console.log("Sunday");
    break;
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  default:
    console.log("Invalid Day");
}
```

---

# Break and Continue

- Break - Comes out of the inner loop - Terminates
- Continue - `Goes to next iteration -> incremental vali step par` - Skips

```js
for (let i = 1; i <= 10; i++) {
  if (i === 4) {
    break;
  }
  console.log(i);
} /// 1 2 3

for (let i = 1; i <= 10; i++) {
  if (i === 4) {
    continue;
  }
  console.log(i);
} /// 1 2 3 5 6 7 8 9 10
```

---

# For , While, Do - While Loop

```js
// for
for (let i = 0; i <= 9; i++) {
  console.log(i);
} /// 0 1 2 3 4 5 6 7 8 9

// while
let i = 0;
while (i <= 9) {
  console.log(i);
  i++;
} /// 0 1 2 3 4 5 6 7 8 9

// do while
let i = 10;
do {
  console.log(i); /// 10
  i++;
} while (i <= 9);
console.log("value of i is ", i); /// 11
```

---

# Array

```js
let mixed = [1, 2, 2.3, "string", null, undefined];
// Type of
console.log(typeof mixed); /// Object
// Check if its really array
console.log(Array.isArray(mixed)); ///True
// Indexing
console.log(mixed[1]); ///2
```

- `Values inside const array can be changed`
- Value of const primitive type can not be changed - address is not changed

```js
const pi = 3.14;
pi = 3; /// Error //address changed
const mixed = [1, 2, 2.3, "string", null, undefined];
mixed[1] = "hey";
console.log(mixed); /// [1,"hey",2.3, "string", null, undefined] // Adress didn't change
const mixed = ["a", "b"]; /// Error // Address got changed
```

---

# Array Insert- Delete Operations

### Can change original array

- Push - Inserts element at the end
- Pop - Removes element from the end and `also returns it`
- Unshift - Inserts element at the beginning
- Shift - Removes element from the beginning and `also returns it`

### Push - Pop are faster than Shift-Unshift

- (Coz in shift unshift, all the array elements have to be shifted for addition/removal in the starting so rearrangement of elements take time)

---

```js
let fruits = ["apple", "mango", "grapes"];
```

```js
// push
fruits.push("banana");
console.log(fruits); /// ["apple", "mango", "grapes", "banana"]
```

```js
// pop
let poppedFruit = fruits.pop(); // returns too
console.log(fruits); ///["apple", "mango"]
console.log("popped fruit is", poppedFruit); /// Popped fruit is grapes
```

```js
// unshift
fruits.unshift("banana");
fruits.unshift("myfruit");
console.log(fruits); /// ["myfruit","banana","apple", "mango", "grapes" ]
```

```js
// shift
let removedFruit = fruits.shift(); // returns too
console.log(fruits); /// ["mango", "grapes"];
console.log("removed fruits is ", removedFruit); /// Removed fruit is apple
```

---

# Primitive vs Reference data types

```js
// Primitive type - number -> Stack -> Different memory location -> Values are independent
let num1 = 6;
let num2 = num1;
console.log("value is num1 is", num1); /// 6
console.log("value is num2 is", num2); /// 6
num1++;
console.log("after incrementing num1");
console.log("value is num1 is", num1); /// 7
console.log("value is num2 is", num2); /// 6
```

```js
// Reference type - array -> Heap -> Share same adress -> Values are dependent
let array1 = ["item1", "item2"];
let array2 = array1;
console.log("array1", array1); /// ["item1", "item2"]
console.log("array2", array2); /// ["item1", "item2"]
array1.push("item3");
console.log("after pushing element to array 1");
console.log("array1", array1); /// ["item1", "item2", "item3"]
console.log("array2", array2); /// ["item1", "item2", "item3"]
```

---

# Cloning array

- 1 - Copying - Not correct for large arrays
  let array2 = ["item1", "item2"];
- 2 - Slicing
  let array2 = array1.slice(0);
- 3 - Concatenation
  let array2 = [].concat(array1);
- 4- Spread Operator
  let array2 = [...array1];

```js
// 1 - Copying - Not correct for large arrays
let array1 = ["item1", "item2"];
let array2 = ["item1", "item2"];
array1.push("item3");
console.log(array1 === array2); /// False
```

---

```js
// 2 - Slicing
let array1 = ["item1", "item2"];
let array2 = array1.slice(0);
array1.push("item3");
console.log(array1 === array2); /// False
```

```js
// 3 - Concatenation
let array1 = ["item1", "item2"];
let array2 = [].concat(array1); // array1.concat(array2)
array1.push("item3");
console.log(array1 === array2); /// False
```

```js
// 4- Spread Operator
let array1 = ["item1", "item2"];
let array2 = [...array1];
array1.push("item3");
console.log(array1 === array2); /// False
```

---

# Concatenaton

array 1 + "item3" + "item4"

```js
let array1 = ["item1", "item2"];
// 1 - Slicing + Concatenation
let array2 = array1.slice(0).concat(["item3", "item4"]);
// 2 - Concatenation
let array2 = [].concat(array1, ["item3", "item4"]);
// 3 - Spread Operator
let array2 = [...array1, "item3", "item4"];
// ...arr = elements of arr => a,b,c
// arr = array => [a,b,c]
```

---

# Array Destructuring

```js
const myArray = ["value1", "value2", "value3", "value4"];

// 1 - Getting 2 values
let [myvar1, myvar2] = myArray;
console.log("value of myvar1", myvar1); /// value1
console.log("value of myvar2", myvar2); /// value2

// 2 - Getting 2 values and rest in other variable
let [myvar1, myvar2, ...myNewArray] = myArray;
console.log("value of myvar1", myvar1); /// value1
console.log("value of myvar2", myvar2); /// value2
console.log(myNewArray); /// [ "value3","value4"]

// 3 - Skipping values
let [myvar1, , myvar3] = myArray;
console.log("value of myvar1", myvar1); /// value1
console.log("value of myvar3", myvar3); /// value3

// 4 - Destructing values more than array contains
const myArray = ["value1"];
let [myvar1, myvar2, myvar3] = myArray;
console.log("value of myvar1", myvar1); /// value1
console.log("value of myvar2", myvar2); // Undefined
console.log("value of myvar3", myvar3); // Undefined
```

---

# Loop in Array

```js
let fruits = ["apple", "mango", "grapes"];

// 1 - Normal loop
let fruits2 = [];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]); /// each element
  fruits2.push(fruits[i].toUpperCase());
}
console.log(fruits2); /// ["APPLE", "MANGO", "GRAPES"]
```

```js
// 2 - While loop
const fruits2 = [];
let i = 0;
while (i < fruits.length) {
  fruits2.push(fruits[i].toUpperCase());
  i++;
}
console.log(fruits2); /// ["APPLE", "MANGO", "GRAPES"]
```

---

# 3 - for of loop - Element

```js
for (let fruit of fruits) {
  console.log(fruit);
}
/// apple mango grapes
```

# 4 - for in loop - Index

```js
for (let index in fruits) {
  console.log(index);
  console.log(fruits[index]);
}
/// 0 1 2
/// apple mango grapes
```

---

# Array Methods

### forEach Method : `array.forEach(callback function)`

- Calls callback function for each of its element
- Default params of callback are `(element, its index)` - index is in our hand we want to use/not

```js
const num = [4, 2, 5, 8];
function myFunc(number, index) {
  console.log(`index is ${index} number is ${number}`);
}
// 1 - Using for loop
for (let i = 0; i < num.length; i++) {
  myFunc(num[i], i);
}
// 2 - Using forEach()
num.forEach(myFunc);
// 3 - Using forEach() - anonymous callback
num.forEach(function (number, index) {
  console.log(`index is ${index} number is ${number}`);
});
```

---

# Practical example of forEach

```js
const users = [
    {firstName: "ayushi", age: 23},
    {firstName: "ishu", age: 21},
    {firstName: "yash", age: 22},
    {firstName: "krish", age: 20},
]
// For of loop
for(let user of users){
    console.log(user.firstName);
}
// forEach()
users.forEach(function(user) or users.forEach((user) =>{
    console.log(user.firstName);
});
```

---

# Map Methods

### Map Method : `array.map(callback function)`

- Calls callback function for each of its element
- `Callback func always returns something`
- `map() forms a new array` (stores undefined if callback doesn't return)
- Default params of callback are (element, its index (optional))

```js
const numbers = [3, 4, 6, 1, 8];

const square = function (number) {
  return number * number;
};
const squareNumber = numbers.map(square);
// or
const squareNumber = numbers.map((number, index) => {
  return number * number;
});
console.log(squareNumber); /// [9,16,36,1,64]
```

---

# Practical example of map()

```js
const users = [
  { firstName: "harshit", age: 23 },
  { firstName: "mohit", age: 21 },
  { firstName: "nitish", age: 22 },
  { firstName: "garima", age: 20 },
];
const userNames = users.map((user) => {
  return user.firstName;
}); // forms an array
console.log(userNames); ///[harshit,mohit..]
```

---

# Filter() :` array.filter(callback)`

- For each element callback `returns true/false`
- Forms an array with elements returning true

```js
const numbers = [1, 3, 2, 6, 4, 8];
const evenNumbers = numbers.filter((number) => {
  return number % 2 === 0;
}); // 2,4,6,8 returns true
console.log(evenNumbers); ///[2,4,6,8]
```

---

# Reduce()

### `array.reduce((accumulator, current value) => {}, initial value)`

- returns single value
- (accumulator and current value are like in fibonacci)

```js
// 1. Without initial value -> aim : sum of all the numbers in array
const numbers = [1, 2, 3, 4, 5, 10];
const sum = numbers.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
});
console.log(sum); /// 25

// accumulator          currentValue            return
// 1 (first element)    2(second element)       3
// 3 (return)           3(third element)        6
// 6                    4                       10
// 10                   5                       15
// 15                   10                      25
```

---

```js
// 2. With initial value -> aim : sum of all the numbers in array
const numbers = [1, 2, 3, 4, 5, 10];
const sum = numbers.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 100);
console.log(sum); /// 125

// accumulator          currentValue            return
// 100 (initial value)  1(first element)        101
// 101 (return)         2(secons element)       103
// 103                  3                       106
// 106                  4                       110
// 110                  5                       115
// 115                  10                      125
```

---

# Practical example of reduce

```js
const userCart = [
  { productId: 1, productName: "mobile", price: 12000 },
  { productId: 2, productName: "laptop", price: 22000 },
  { productId: 3, productName: "tv", price: 15000 },
];
const totalAmount = userCart.reduce((totalPrice, currentProduct) => {
  return totalPrice + currentProduct.price;
}, 0);
console.log(totalAmount);

// total price      currentValue         return
// 0                12000                12000
// 12000            22000                34000
// 34000            15000                49000
```

---

# Sort()

- `Changes original array`
- `Sorts everything thinking as array`
- `Capital letters sorts first then small letters`
- Solution :- array.sort(callback(a, b) { return a-b/ b-a} )
- Descending : b-a, Ascending : a-b

### ASCII Values

- char : ascii value
- '0' : 48..........'9' : 57
- 'A' : 65..........'Z' : 90
- 'a' : 97..........'z' : 122

---

- Problem

```js
const num = [5, 9, 1210, 410, 3000]; // -> ["5", "9", "1210", "410", "3000"];//interpret as string
num.sort();
console.log(num); /// [1210, 3000, 410, 5, 9]
// Working 1 -> 3 -> 4 -> 5 -> 9 and  5, 9, 410, 1200, 3000 (expected)

// Sorts capital first
const userNames = [
  "harshit",
  "abcd",
  "mohit",
  "nitish",
  "aabc",
  "ABC",
  "Harshit",
];
userNames.sort();
console.log(userNames); //[ABC, Harshit, aabc, abcd, harshit, mohit, nitish]
```

- Solution

```js
const numbers = [5, 9, 1200, 410, 3000];
numbers.sort((a, b) => {
  return b - a;
});
// numbers.sort((a,b)=>a-b);
console.log(numbers); /// [5, 9, 400, 1200, 3000]
// Working - ex : 1200,410 ->  a-b ---> 790
// a-b ---> postive (greater than 0) ---> b, a => 410 , 1200 => order change
// 5, 9 ---> -4
// a-b ---> negative ----> a,b => 5, 9 => order same
```

---

# Practical example of sort()

```js
// Sort price High to Low or vice-versa
const products = [
  { productId: 1, produceName: "p1", price: 300 },
  { productId: 2, produceName: "p2", price: 3000 },
  { productId: 3, produceName: "p3", price: 200 },
  { productId: 4, produceName: "p4", price: 8000 },
  { productId: 5, produceName: "p5", price: 500 },
];
// lowToHigh
const lowToHigh = products.slice(0).sort((a, b) => {
  // using slice(0) to clone new array
  return a.price - b.price;
});
// highToLow
const highToLow = products.slice(0).sort((a, b) => {
  return b.price - a.price;
});

// Example 2
const users = [
  { firstName: "harshit", age: 23 },
  { firstName: "mohit", age: 21 },
  { firstName: "nitish", age: 22 },
  { firstName: "garima", age: 20 },
];
users.sort((a, b) => {
  if (a.firstName > b.firstName) {
    return 1;
  } else {
    return -1;
  }
});
console.log(users);
```

---

# Find()

- Callback func iterates for every element
- `arr.find(callback{return...})`
- `Returns first occurence`

```js
const myArray = ["Hello", "cat", "dog", "lion"];
// Callback func alag se
function isLength3(string) {
  return string.length === 3;
}
const ans = myArray.find(isLength3);
or;
const ans = myArray.find((string) => {
  return string.length === 3;
});
console.log(ans); ///cat
```

---

# Practical example of find()

```js
const users = [
  { userId: 1, userName: "harshit" },
  { userId: 2, userName: "harsh" },
  { userId: 3, userName: "nitish" },
  { userId: 4, userName: "mohit" },
  { userId: 5, userName: "aaditya" },
];

const myUser = users.find((user) => user.userId === 3);
console.log(myUser); /// {userId : 3, userName: "nitish"}
```

---

# every()

- Callback `returns true/false`
- Every() returns true/false -> true if all elements follow callback condition
  -> callback should be true for every element -> then every will return true

```js
const numbers = [2,4,6,8,10];
const ans = numbers.every((number)=>number%2===0);
console.log(ans); /// True

# Practical example
const userCart = [
    {productId: 1, productName: "mobile", price: 12000},
    {productId: 2, productName: "laptop", price: 22000},
    {productId: 3, productName: "tv", price: 35000},
]
const ans = userCart.every((cartItem)=>cartItem.price < 30000);
console.log(ans); /// False
```

---

# Some()

- Callback `returns true/false`
- some() returns true/false -> true if any one elements follow callback condition
- if atleast one follows callback condition

```js
const numbers = [3,5,11,9];
const ans = numbers.some((number)=>number%2===0);
console.log(ans); // False

const userCart = [
    {productId: 1, productName: "mobile", price: 12000},
    {productId: 2, productName: "laptop", price: 22000},
    {productId: 3, productName: "tv", price: 35000},
    {productId: 3, productName: "macbook", price: 250000},
]
const ans = userCart.some((cartItem)=>cartItem.price > 100000;
console.log(ans); /// True
```

---

# fill()

- used to fill array with something
- `arr.fill(value) or (value , start , end(excluding end))`

```js
// 1 - create array of some length, filled with something
const myArray = new Array(10).fill(0); // 10 - length of array, fill with 0
console.log(myArray); ///[0,0,0,0,0,0,0,0,0,0]

// 2 - fill something in between of already made array

const myArray = [1, 2, 3, 4, 5, 6, 7, 8];
myArray.fill(0, 2, 5);
console.log(myArray); ///[1,2,0,0,0,6,7,8]
```

---

# splice()

- `arr.splice(start index , # delete items , insert items)`
- returns array of deleted items
- `Changes original array`

```js
let myArray = ["item1", "item2", "item3"];
// 1 - delete
const deletedItem = myArray.splice(1, 2); //starting with index 1, delete 2 items
console.log("deleted item", deletedItem); ///['item2', 'item3']

// 2 - insert
const insertedItem = myArray.splice(1, 0, "inserted item");
// insert at index 1, insert 'inserted item'
console.log("inserted item", insertedItem); /// [] // since no delete

// 3 - insert and delete
const Item = myArray.splice(1, 2, "inserted item1", "inserted item2");
console.log("item", Item); /// ['item2']

myArray.splice(1, 2, "inserted item1", "inserted item2"); // Changes original array check
console.log(myArray); /// ['item1', 'inserted item1', 'inserted item2']
```

---

# Summary

- forEach() - do something for each element
- map() - returns something for each element - forms new array with returned values
- filter() - returns in T/F - forms new array with elements which returned T
- reduce() - stats - return single value
- find() - returns first occurence
- every() - returns in T/F
- some() - returns in T/F

- sort()
- fill()
- splice()

---

# Iterables

- Jispe hum `for of` loop laga sakein
- `Iterables - string , array, map, sets `
- `object is not iterable`
- ` Array like object - String` - jinke pas length property hoti hai aur jinko hum index se access kar sakte hai

```js
const firstName = "Ayushi";
for (let char of firstName) {
  console.log(char); /// A y u s h i
}
const items = ["item1", "item2", "item3"];
for (let item of items) {
  console.log(item); /// 'item1', 'item2', 'item3'
}
// Array like object - string
const firstName = "ayushi";
console.log(firstName.length); /// 6
console.log(firstName[2]); /// u
```

---

# Objects

- Arrays are good but not sufficient for real world data.
- Objects store key value pairs.
- Objects don't have index.
- Creating object using {}
- `keys are always string`

# Object Creation

```js
const person = {
  name: "ayushi",
  age: 22,
  hobbies: ["guitar", "sleeping", "listening music"],
};
console.log(person); /// {name: "ayushi",age: 22,hobbies: ["guitar", "sleeping", "listening music"]}
console.log(typeof person); /// Object
```

---

# Accessing data from objects

```js
console.log(person["age"]); ///22 //key should be ""
console.log(person.hobbies); /// ["guitar", "sleeping", "listening music"]
```

# How to add key values ?

```js
// 1
person["gender"] = "male";
console.log(person);
// 2
person.gender = "male";
console.log(person);
```

---

# When to use which `. or [" "]` ?

```js
// 1 : When keys are of two or more words ex - person hobbies : Use [""]
const person = {
    person hobbies: ["guitar", "sleeping", "listening music"] // Error
    "person hobbies": ["guitar", "sleeping", "listening music"]
}
console.log(person.person hobbies); // Error // 1
console.log(person["person hobbies"]); // 2
```

```js
// 2 : When key is a variable : Use [""]
const key = "email";
const person = {..........}
// 1
person.key = "ayushi@gmail.com";
console.log(person);
/// const person = {key:"ayushi@gmail.com",name: "harshit",age: 22,"person hobbies"} //key became key
// 2
person[key] = "ayushi@gmail.com";
console.log(person);
/// const person = {email:"ayushi@gmail.com",name: "harshit",age: 22,"person hobbies":}
// email became key
// Its person[key] not person["key"] because key is variable
```

---

# Loop in Objects

### For in loop : obj

```js
for (let key in person) {
  console.log(key, " : ", person[key]);
} /// name : ayushi... // i = key, obj[i] = value
```

### Object.keys

```js
console.log(Object.keys(person)); /// [name, age, hobbies]
// Object.key(obj) returns array of keys with obj's keys as elements
console.log(typeof Object.keys(person)); /// Object
const val = Array.isArray(Object.keys(person)); /// True
```

### For of loop : Object.keys(obj)

```js
for (let key of Object.keys(person)) {
  console.log(key); // name age hobbies
  console.log(person[key]);
} // ayushi 22 []
```

---

# Computed Properties

```js
const key1 = "objkey1";
const key2 = "objkey2";

const value1 = "myvalue1";
const value2 = "myvalue2";

// Task : const obj = {
//        objkey1 : "myvalue1",
//        objkey2 : "myvalue2",}

// 1
const obj = {
  [key1]: value1,
  [key2]: value2,
}; // For key - [variable], For value - use directly

// 2
const obj = {};
obj[key1] = value1;
obj[key2] = value2;
```

---

# Spread Operator

```js
// spread operator in Array
const array1 = [1, 2, 3];
const array2 = [5, 6, 7];
const newArray = [...array1, 89, ...array2, 69]; /// [1 2 3 89 5 6 7 69]
```

```js
// spread operator in String
const newArray = [..."123456789"];
console.log(newArray); /// 1 2 3 4 5 6 7 8 9
```

---

```js
// spread operator in Objects
const obj1 = {
  key1: "value1",
  key2: "value2",
};
const obj2 = {
  key1: "valueUnique",
  key3: "value3",
  key4: "value4",
};
// Key1 won't be two, keys are unique. In case of duplicacy baad vale ki value use hoti
console.log(obj1); /// {key1: "value1",key2: "value2"}
console.log(obj2); /// {key1: "valueUnique",key3: "value3",key4: "value4"}
console.log(...obj1, ...obj2);
/// {key1: "valueUnique",key2: "value2",key3: "value3",key4: "value4"}
console.log(...obj2, ...obj1);
/// {key1: "value1",key3: "value3",key4: "value4",key2: "value2"}
const newObject = { ...obj2, ...obj1, key69: "value69" };
/// {key1: "value1",key3: "value3",key4: "value4",key2: "value2", key69: "value69" }
```

- Creating obj from iterables

```js
const newobj = { ..."abc" }; /// {0:"a", 1:"b", 2:"c"}
const newObject = { ...["item1", "item2"] }; /// {0:"item1", 1:"item2"}
```

---

# Object Destructuring

```js
const band = {
  bandName: "led zeppelin",
  famousSong: "stairway to heaven",
  year: 1968,
  anotherFamousSong: "kashmir",
};
let { bandName, famousSong, ...restProps } = band;
console.log(bandName); /// led zeppelin
console.log(restProps); /// {year: 1968, anotherFamousSong: "kashmir"}

// Changing variable name after destructuring
let { bandName: var1, famousSong: var2 } = band;
console.log(var1); /// led zeppelin
console.log(bandName); /// Error // name is var1 now
```

---

# Practical Example

```js
// objects inside array
const users = [
  { userId: 1, firstName: "ayushi", gender: "female" },
  { userId: 2, firstName: "ashi", gender: "female" },
  { userId: 3, firstName: "ishu", gender: "female" },
];
for (let user of users) {
  console.log(user.firstName); /// ayushi ashi ishu
}

// Destructuring
const [{ firstName: user1firstName, userId }, , { gender: user3gender }] =
  users;
// user 1 ka userId, firstName aur user3 ka gender -> for user3.gender => {gender}
console.log(user1firstName); /// ayushi
console.log(userId); /// 1
console.log(user3gender); /// female
```

---

# Cloning Objects

```js
// 1 : Normal cloning : Both object gets changed
const obj1 = {
  key1: "value1",
  key2: "value2",
};
const obj2 = obj1;
obj1.key3 = "value3";
console.log(obj1); /// {key1: "value1", key2: "value2", key3: "value3"}
console.log(obj2); /// {key1: "value1", key2: "value2", key3: "value3"}

// 2 : Spread operator : Different
const obj2 = { ...obj1 };

// 3 : Using Object.assign() : Different
// 1
const obj2 = Object.assign({}, obj1);
// 2
const obj2 = Object.assign({ key69: "value69" }, obj1);
```

---

# Map

- map is an iterable
- stores data in ordered fashion
- store key value pair (like object)
- `duplicate keys are not allowed` like objects
- `Each pair in map is array`

---

# Difference between maps and objects

- Objects can only have string or symbol as key
- In maps you can use anything like array, number, string as key

```js
// object literal
// key -> string / symbol
const person = {
  firstName: "ayushi",
  age: 7,
  1: "one",
};
console.log(person.firstName); /// ayushi
console.log(person["firstName"]); /// ayushi
console.log(person["1"]); /// one
~console.log(person[1]); /// one // js converts it into string and then interpret

for (let key in person) {
  console.log(typeof key);
} /// string
```

---

- Creating map

```js
// 1 - new Map(); => .set=(.. , ...)
const person = new Map();

person.set("firstName", "Ayushi"); // String as key
person.set("age", 7); // String as key
person.set(1, "one"); // Number as key
person.set([1, 2, 3], "onetwothree"); // Array as key
person.set({ 1: "one" }, "onetwothree"); // Object as key

console.log(person);
/// {'firstName' : 'Ayushi', 'age', 7 .... {1: 'one'}:'onetwothree' }

// 2 - new Map( [[..] , [...]] )
const person = new Map([
  ["name", "ayushi"],
  ["age", 22],
]);
// key-values are added in array inside array
console.log(person); /// {'name' =>'ayushi', 'age' => 22}
```

---

- Accessing elements

```js
console.log(person.get(1)); /// 'one'
console.log(person.keys()); // Array of keys
for (let key of person.keys()) {
  console.log(key, typeof key); ///firstName string, 1 number, [1,2,3] object
}
```

- Each pair in map is an array!

```js
for (let key of person) {
  console.log(Array.isArray(key)); /// True
}
for (let [key, value] of person) {
  // destructurig each element
  console.log(key, value);
}
```

---

# Practical example of Map

```js
const person1 = {
  id: 1,
  firstName: "ayushi",
};
const person2 = {
  id: 2,
  firstName: "ayush",
};

const extraInfo = new Map();
extraInfo.set(person1, { age: 8, gender: "female" });
extraInfo.set(person2, { age: 9, gender: "male" });
console.log(extraInfo);
/// {id: 1, firstName: "harshit"} => {age: 8, gender: "male"}....

console.log(person1.id); ///1
console.log(extraInfo.get(person1).gender); /// Female
// extrainfo -> person1 -> id firstname -> gender => male
console.log(extraInfo.get(person2).gender); /// Male
```

---

# Function

- 1 - Normal Function - Hoisting Yes

```js
function isEven(number) {
  return number % 2 === 0;
}
```

- 2 - Function Expression - Hoisting No

```js
const isEven = function (number) {
  return number % 2 === 0;
};
```

- 3 - Arrow Function - Hoisting No

```js
const isEven = (number) => {
  return number % 2 === 0;
};
// In case of single return and one parameter - skip {}, (), return
const isEven = (number) => number % 2 === 0;
```

---

# Hoisting

- Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top of their scope before code execution. Inevitably, this means that no matter where functions and variables are declared, they are moved to the top of their scope regardless of whether their scope is global or local.
- In case of var :
  Variables - undefined , function - function definition
- In case of let, const & class :
  variables declared with let, const, and class are hoisted but remain `uninitialized`

```js
console.log(x); /// undefined
console.log(y); /// Uncaught ReferenceError: y is not defined // y is hoisted but uninitialized
console.log(func1(5)); //Uncaught ReferenceError: Cannot access 'func2' before initialization
console.log(func2(5)); /// ƒ func1() {console.log("")}
var x = 3.14;
const y = "hi";
var func1 = (z) => z;
let func2 = function (z) {
  return z;
};
console.log(x); /// 3.14
console.log(func1(5)); /// 5
```

---

# Lexical Scoping

Lexical scope means that in a nested group of functions, the inner functions have access to the variables and other resources of their parent scope. This means that the child's functions are lexically bounded to the execution context of their parents.
`Lexical environment` = Local memory + lexical environment of its parent

```js
const myVar = "value1";
function myApp(){
    function myFunc(){ // const myVar = "value59";
        const myFunc2 = () =>{
            console.log("inside myFunc", myVar);
            // gets from parent func -> myapp -> if notfound myapp's parent }
        myFunc2();}
    console.log(myVar); // gets from parent -> global func
    myFunc();}
myApp();
// With comment
value1 inside myFunc value1
// Without Comment
value1 inside myFunc value59
```

---

# Scoping

- var is Function scoped

```js
{
  var name = "ayushi";
}
console.log(name); /// ayushi
```

- let and const are Block scoped

```js
{
    const/let name = "ayushi";
}
console.log(name); /// Reference error : name is not defined
```

---

```js
function myApp() {
  if (true) {
    var firstName = "ayushi";
    console.log(1, firstName);
  }

  if (true) {
    console.log(2, firstName);
  }
  console.log(3, firstName);
}
myApp();
// With var
1, ayushi; // same block
2, ayushi; // function scoped so accessible in other block too
3, ayushi; // function scoped

// With let/const
1, ayushi; // same block
2, Error; // Uncaught ReferenceError: firstName is not defined -> block scoped
3, Error; // Uncaught ReferenceError: firstName is not defined -> block scoped
```

---

# Default parameters

```js
// Earlier approach
function addTwo(a, b) {
  if (typeof b === "undefined") {
    b = 0;
  }
  return a + b;
}
addTwo(4); ///4

// Now
function addTwo(a, b = 0) {
  return a + b;
} // b will be 0 if not given, "if given - take that value"
addTwo(4); ///4
const ans = addTwo(4, 8);
console.log(ans); /// 12
```

---

# Rest parameter

```js
function myFunc(a, b, ...c) {
  console.log(`a is ${a}`); /// 3
  console.log(`b is ${b}`); /// 4
  console.log(`c is`, c); /// [5,6,7,8,9] //array
}
// if ... in left its rest parameter "RL"
myFunc(3, 4, 5, 6, 7, 8, 9);
```

- Practical use

```js
function addAll(...numbers) {
  let total = 0;
  for (let number of numbers) {
    total = total + number;
  }
  return total;
}
const ans = addAll(4, 5, 4, 2, 10);
console.log(ans); /// 25
```

---

# param destructuring

```js
const person = {
  firstName: "ayushi",
  gender: "female",
};
// 1 - Directly use obj
function printDetails(obj) {
  console.log(obj.firstName); /// ayushi
  console.log(obj.gender); /// female
}
// 2 - Do destructuring
function printDetails({ firstName, gender, age }) {
  console.log(firstName); /// ayushi
  console.log(gender); /// female
  console.log(age); /// undefined
}
printDetails(person);
```

---

# Callback function : Function calling another function

```js
function myFunc2(name) {
  console.log(name);
}
function myFunc(callback) {
  callback("ayushi");
}
myFunc(myFunc2); // myfunc -> myfunc2 -> ayushi
```

# Function returning Function - Higher order function

```js
function myFunc() {
  function hello() {
    return "hello world";
  }
  return hello;
}
const ans = myFunc();
console.log(ans()); // ans() -> myfunc()() -> hello()
```

---

# Sets

- Sets - iterable
- store data
- sets also have its own methods
- `No index-based access` - gives undefined if try to access
- `Order is not guaranteed`
- Unique items only (`No duplicates allowed`)
- `Doesn't have length property` : set.length - undefined

---

```js
// Creating set with iterable
// 1
const num = new Set([1, 2, 3, 3]);
console.log(num); ///{1,2,3} /// No duplicacy
console.log(num[2]); /// undefined // can't access
// 2
const num = new Set("abc");
console.log(num); ///{'a', 'b', 'c'}

// Creating empty set and then adding
const items = ["item1", "item2", "item3"];
const numbers = new Set();
numbers.add(1);
numbers.add(2);
numbers.add(3);
numbers.add(["item1"]);
numbers.add(items);
numbers.add(["item1", "item2", "item3"]);
// ye bhi add ho jaayega though its same as items kyuki alag array hai address wise
console.log(numbers);
/// {1,2,3,['item1'],['item1', 'item2', 'item3'], ['item1', 'item2', 'item3']}
```

---

- has(ele) - Checking element is present or not - returns True/False

```js
if (numbers.has(1)) {
  console.log("1 is present");
} else {
  console.log("1 is not present");
}
```

- for of loop in set

```js
for (let number of numbers) {
  console.log(number); /// 1 2 3 [] [] []
}
```

- When to use set - Strictly no duplicacy

```js
const myArray = [1, 2, 4, 4, 5, 6, 5, 6];
const uniqueElements = new Set(myArray); /// {1,2,4,5,6}
let length = 0;
for (let element of uniqueElements) {
  length++;
}
console.log(length); /// 5
```

---

# Optional Chaining

- To access property which is currently unavailable, but will be available later
- Avoids error -> Gives undefined
- x?.y?.z -> If x exists -> Give y -> If y exists -> Give z

```js
const user = {
  firstName: "ayushi",
  // address: {houseNumber: '1234'}
};
console.log(user.firstName); /// ayushi
console.log(user?.firstName); /// ayushi
console.log(user.address.houseNumber); /// Error // Can't access houseNumber from undefined
// -> user.address = undefined -> user.address.houseNumber = undefined. houseNumber => Error
console.log(user?.address?.houseNumber); /// Undefined
```

---

# Object Oriented : Methods & this

- Method - Function inside Object

```js
function personInfo() {
  console.log(`Person name is ${this.firstName} and age is ${this.age}`);
}

const person1 = {
  firstName: "ashi",
  age: 1,
  about: personInfo,
};
const person2 = {
  firstName: "ishu",
  age: 2,
  about: personInfo,
};
const person3 = {
  firstName: "ayushi",
  age: 3,
  about: personInfo,
};

person1.about(); /// Person name is ashi and age is 1
person2.about(); /// Person name is ishu and age is 2
person3.about(); /// Person name is ayushi and age is 3
```

---

# Window

- window - global object
- `this!=window in strict mode`
- `myFunc() ~ window.myFunc()`

```js
console.log(this); /// Window{.......}
console.log(window); /// Window{.......}
console.log(this === window); /// True

// "use strict";
function myFunc() {
  console.log(this); /// Window{.......}
}
myFunc(); // ~ window.myFunc()

("use strict"); // this!=window in strict mode
function myFunc() {
  console.log(this); /// Undefined
}
myFunc();
```

---

# Call

- `func() ~ func.call()`
- `user1.about.call(user2) => user1.about jab call ho - usme user2 as 'this' kaam kare`

```js
const user1 = {
  firstName: "ayushi",
  age: 8,
  about: function () {
    console.log(this.firstName, this.age);
  },
};
const user2 = {
  firstName: "mohit",
  age: 9,
};
// User1 wants to call about - direct kyuki usme hi hai
user1.about(); /// ayushi 8
// User 2 wants to call about - uses call
user1.about.call(user2); /// mohit 9
// user1.about jab call ho -> usme user2 as this kaam kare
```

---

- `call() is not applicable for arrow` function
- Call with extra parameters

```js
// function is outside the object - but used object specifically
function about(hobby, favMusician) {
  console.log(this.firstName, this.age, hobby, favMusician);
}
const user1 = {
  firstName: "ayushi",
  age: 8,
};
const user2 = {
  firstName: "mohit",
  age: 9,
};
about.call(user1, "guitar", "mozart"); /// ayushi 8 guitar mozart
```

---

# Apply

- Same as call - `args are passed as array`

```js
function about(hobby, favMusician) {
  console.log(this.firstName, this.age, hobby, favMusician);
}
const user1 = {
  firstName: "ayushi",
  age: 8,
};
const user2 = {
  firstName: "mohit",
  age: 9,
};
about.apply(user2, ["guitar", "mozart"]); /// ayushi 8 guitar mozart
```

---

# Bind

- `returns function` - makes function specific to object

```js
function about(hobby, favMusician) {
  console.log(this.firstName, this.age, hobby, favMusician);
}
const user1 = {
  firstName: "ayushi",
  age: 8,
};
const user2 = {
  firstName: "mohit",
  age: 9,
};
const func2 = about.bind(user2, "guitar", "mozart");
func2(); // This func2 is specific about function for user2
```

---

# Mistake to avoid - Rescue with bind()

- When called later - binding with object is not done

```js
const user1 = {
  firstName: "ayushi",
  age: 8,
  about: function () {
    console.log(this.firstName, this.age);
  },
};
// Problem
const myFunc = user1.about;
myFunc(); /// undefined undefined
// because user1.about means that function definition
// - toh this toh window obj hi hua na - object ka to role hi nhi hua kuch

// const myFunc = user1.about;
// ~
// const myFunc = function(){
//         console.log(this.firstName, this.age);}

// Solution
const myFunc = user1.about.bind(user1);
myFunc(); /// ayushi 8
```

---

# Arrow function & this

- `Arrow function doesn't have this` - `it takes from surrounding`
- You `can't change object with call` - user1.about.call(user2) not allowed - can't change this
- ek level upar se this leta check

```js
const user1 = {
  firstName: "harshit",
  age: 8,
  about: () => {
    console.log(this.firstName, this.age);
  },
};
user1.about(); /// undefined undefined
// arrow func takes this from surrounding ->
user1.about.call(user2); /// undefined undefined
// You can't change object with call - can't change this
// normally this kya hota user2 -> go level up-> window
```

---

# Short syntax for method

- `about : function(){} ~ about(){}`

```js
const user1 = {
    firstName : "ayushi",
    age: 8,
    about: function(){
        console.log(this.firstName, this.age);
    }
}
~
const user1 = {
    firstName : "ayushi",
    age: 8,
    about(){
        console.log(this.firstName, this.age);
    }
}
user1.about();
```

---

# 1. Function creating & returning object

- creates object - 1. by taking object properties as arg in a function -> 2. creates empty obj -> 3. adds key - value pair -> 4. returns object

```js
function createUser(firstName, lastName, email, age, address) {
  // 1
  const user = {}; // 2
  user.firstName = firstName; // 3
  user.lastName = lastName;
  user.email = email;
  user.age = age;
  user.address = address;
  user.about = function () {
    return `${this.firstName} is ${this.age} years old.`;
  };
  user.is18 = function () {
    return this.age >= 18;
  };
  return user;
} // 4

const user1 = createUser(
  "ayushi",
  "jain",
  "ayushi@gmail.com",
  19,
  "my address"
);
console.log(user1); /// { about: f(), is18 : f(), firstname : ayushi ......}
const about = user1.about(); /// ayusi is 19 years old.
```

---

# 2. Problems with creating object

- Problen : For multiple objects - multiple methods are created - memory fills - however method definition is always same
- Solution : `Create seperate obj for these methods` and use their ref while creating obj
- Har baar create nhi honge bas ek baar ho gye, yaha address store ho jaayeha -> jab call karenge in method ko to us reference par jaakar call ho jaayenge

```js
const userMethods = {
  about: function () {
    return `${this.firstName} is ${this.age} years old.`;
  },
  is18: function () {
    return this.age >= 18;
  },
};
```

---

```js
function createUser(firstName, lastName, email, age, address) {
  const user = {};
  user.firstName = firstName;
  user.lastName = lastName;
  user.email = email;
  user.age = age;
  user.address = address;
  user.about = userMethods.about; // change
  user.is18 = userMethods.is18;
  return user;
}

const user1 = createUser("ayushi", "jain", "ayushi@gmail.com", 9, "my address");
const user2 = createUser("ashi", "jain", "ashi@gmail.com", 19, "my address");
const user3 = createUser("ishu", "jain", "ishu@gmail.com", 17, "my address");
console.log(user1.about()); /// ayusi is 9 years old
console.log(user3.about()); /// ishu is 17 years old
```

---

# ** proto** or [[prototype]]

```js
const obj1 = {
  key1: "value1",
  key2: "value2",
};
const obj2 = {
  key3: "value3",
};
console.log(obj2.key3); /// value3
// Requirement - Obj2 should access key1
console.log(obj2.key1); /// Undefined
// Solution - What we want agar obj2 ke paas nhi i.e. key1 toh automatically obj1 se jaake le le
//Naive way to create empty object and add key value :-
const obj2 = {};
console.log(obj2); /// {}
obj2.key4 = "value4";
console.log(obj2.key4); /// value4
console.log(obj2.key1); /// Undefined // Problem
```

```js
// Another way to create empty obj with added properties
const obj2 = Object.create(obj1); // obj1's properties get stored as prototype in obj2
console.log(obj2); /// {}
obj2.key4 = "value4";
console.log(obj2.key4); /// value4
console.log(obj2.key1); /// value1 // Solved
// key1 is searched in obj2 -> Not found -> searches in its prototype - obj1 -> Found
```

---

# How proto works?

- `obj2.__proto__ = Dunder` => obj1 is dunder
- `const user2 = Object.create(user1)` => user2 will have everything of user1 as proto
- So no need to make those things again just use someone else's - by creating user obj with Object.create & take advantage of this bond

```js
const obj2 = Object.create(obj1); //obj1 - Called dunder
obj2.key4 = "value4";
console.log(obj2); /// {key4 : "value4", __proto__ : Object key1 key2}
console.log(obj2.__proto__); ///{key1:value1, key2:value2}
```

---

# 3. Problem with creating seperate obj for methods

- Problem : When we want add new function - we add in seperate method obj, but we have to add key value of it in every subsequent object - If there are 1000s of obj then adding new func in all is very tedious.
- Solution : `Inplace of creating empty obj - Use proto` - Form empty obj as - const user = Object.create(userMethods) - to bind methods as proto

```js
const userMethods = {
  about: function () {},
  is18: function () {},
  sing: function () {
    return "te amo";
  },
};
function createUser(firstName, lastName, email, age, address) {
  const user = Object.create(userMethods); // {}
  user.firstName = firstName;
  user.address = address;
  return user;
}
const user3 = createUser("ishu", "jain", "ishu@gmail.com", 17, "my address");
console.log(user3.sing()); /// te amo
```

---

# Prototype

- Js function = function + object
- `Prototype : Empty object in function` - like free space
- `Only functions provide prototype property`

```js
// Proof
function hello() {
  console.log("hello world");
}
// 1 - Access properties of function
console.log(hello.name); /// hello

// 2 - Add your own properties
hello.myOwnProperty = "very unique value";
console.log(hello.myOwnProperty);

// 3 - prototype property of function
console.log(hello.prototype); /// {} // This is like free space - empty object in function

// Add properties in prototype
hello.prototype.abc = "abc";
hello.prototype.sing = function () {
  return "lalalla";
};
console.log(hello.prototype.abc); /// "abc"
console.log(hello.prototype.sing()); /// lalalla
```

---

# 4. Creating object final form

- Use prototype inplace of seperate obj for methods - use the free space
- Create empty user like : Object.create(usermethods) -> Object.create(createUser.prototype) -> na mile to prototype me dhundo

```js
function createUser(firstName, lastName, email, age, address) {
  const user = Object.create(createUser.prototype); // {}
  user.firstName = firstName;
  user.address = address;
  return user;
}
createUser.prototype.about = function () {
  return `${this.firstName} is ${this.age} years old.`;
};
createUser.prototype.is18 = function () {
  return this.age >= 18;
};
createUser.prototype.sing = function () {
  return "te amo ";
};

const user1 = createUser("ayushi", "jain", "ayushi@gmail.com", 9, "my address");
const user2 = createUser("ashi", "jain", "ashi@gmail.com", 19, "my address");
console.log(user1.is18()); /// False
```

---

# New keyword - Finalist Form

1. creates empty object -> this = {} (adds all the properties)
2. Return object i.e this
3. Creates bond with prototype automatically -> const user = Object.create(createUser.prototype);

```js
// Constructor function - starts with capital - jo baad me new lagake banay jaayega
function CreateUser(firstName, lastName, email, age, address){
    // const user = Object.create(createUser.prototype);// Not required now
    // user.firstName = firstName; // Not required now
    this.firstName = firstName;
    this.address = address;
    // return user;} // Not required now
CreateUser.prototype.about = function(){
    return `${this.firstName} is ${this.age} years old.`;};
CreateUser.prototype.is18 = function (){ return this.age >= 18; }
createUser.prototype.sing = function (){return "te amo ";}

const user1 = new createUser('ayushi', 'jain', 'ayushi@gmail.com', 9, "my address");
console.log(user1.is18()); /// False
```

---

# hasOwnProperty()

- Generally key means -> own key + prototype's key
- `We want only object's key and not from prototype` - use hasOwnProperty()
- hasOwnProperty(key) - returns T/F

```js
const user1 = new createUser(
  "ayushi",
  "jain",
  "ayushi@gmail.com",
  9,
  "my address"
);
const user2 = new createUser(
  "ashi",
  "jain",
  "ashi@gmail.com",
  19,
  "my address"
);
const user3 = new createUser(
  "ishu",
  "jain",
  "ishu@gmail.com",
  17,
  "my address"
);

for (let key in user1) {
  console.log(key); /// firstname last... is18 sing // own key + prototype's key
  if (user1.hasOwnProperty(key)) {
    console.log(key);
  }
}
```

---

- 1 - prototype construction function / function ka hota hai
- 2 - Array is a function, to uske prototype me saare functions hai array ke
- `Object.getPrototypeOf(ele)` shows prototype of this element

```js
// Array.prototype -> array
let numbers = new Array(1, 2, 3); // ~ [1,2,3]
console.log(Array.prototype); ///[constructor : f, fill, find....] // array

// Object.getPrototypeOf(numbers) -> array
let numbers = [1, 2, 3];
console.log(Object.getPrototypeOf(numbers)); ///[constructor : f, fill, find....]
// array lekin prototype to object hote - its bcoz array are also obj
console.log(numbers); // [1,2,3]

// Function's prototype -> object
function hello() {
  console.log("hello");
}
console.log(hello.prototype); /// {constructor:f} // object

// We can change prototype
hello.prototype = []; // obj se array bana diya
hello.prototype.push("4");
console.log(hello.prototype); /// ["4"]
```

---

# Class - Next finalist

- `Class are fake` - because internally function ke form me hi ho rha hoga
- Problem -

```js
class CreateUser {
  constructor(firstName, lastName, email, age, address) {
    this.firstName = firstName;
    this.address = address;
  }
  about() {
    return `${this.firstName} is ${this.age} years old.`;
  }
  is18() {
    return this.age >= 18;
  }
}
const user1 = new createUser(
  "ayushi",
  "jain",
  "ayushi@gmail.com",
  9,
  "my address"
);
const user2 = new createUser(
  "ashi",
  "jain",
  "ashi@gmail.com",
  19,
  "my address"
);
const user3 = new createUser(
  "ishu",
  "jain",
  "ishu@gmail.com",
  17,
  "my address"
);
console.log(Object.getPrototypeOf(user1)); /// {constructor about, is18, sing}
```

---

- \_ _ proto _ \_ ~ [[prototype]]

# Journey of function by now

1. Empty obj, add variables and functions, return obj
2. Seperate obj for functions, Empty obj, add variables and functions from that obj, return obj
3. Empty obj using `Object.create(userMethods)`, add variables, return obj
4. Empty obj using `Object.create(createUser.prototype)`, add variables, add functions using `createUser.prototype.func`, return obj
5. Create obj using new, add variables using this, add functions using `createUser.prototype.func`
6. Create obj using new, Make class, function as constructor, add variables and functions using this

---

# Inheritence - extends

- Create Animal class - 2 properties : name, age - 3 methods

```js
class Animal {
    constructor(name, age){
        this.name = name;
        this.age = age;}
    eat(){
        return `${this.name} is eating`;}
    isSuperCute(){
        return this.age <= 1;}
    isCute(){
        return true;}
}
const ani1= new Animal("tom", 2);
console.log(ani1.eat()) /// tom is eating

class Dog extends Animal{
    bark(){
        return `${this.name} barks`;}}
}

const tommy = new Dog("tommy", 3);
// constructor of Animal class called bcoz there is no constructor of dog class
console.log(tommy); // gets everything of animal + own /// name, age  .... cute, bark
console.log(tommy.bark()); /// tommy barks
```

---

# Subclass

```js
class Dog extends Animal {
  constructor(name, age, speed) {
    super(); // to use name, age from parent class
    this.speed = speed;
  }
  run() {
    return `${this.name} runs at ${this.speed}kmph`;
  }
  // Change parent's method
  eat() {
    return `${this.name} loves bone`;
  }
}

const tommy = new Dog("tommy", 3, 45);
console.log(tommy.run()); /// tommy runs at 45 kmph // Own method

// when eat() not there in child
console.log(tommy.eat()); /// tommy is eating // Parent's method
// when eat() there in child
console.log(tommy.eat()); /// tommy loves bone // Own method
```

---

# Getters and Setters

- Making method - a property => use get ahead
- Changing properties by changing one property => use set

```js
class Person {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }
  get fullName() {
    // fullname is property not method
    return `${this.firstName} ${this.lastName}`;
  }
  set fullName(fullName) {
    const [firstName, lastName] = fullName.split(" ");
    this.firstName = firstName;
    this.lastName = lastName;
  }
}

const person1 = new Person("Ayushi", "Jain", 5);
// console.log(person1.fullName()); /// Ayushi Jain //but aise func ke form me nhi use karna
console.log(person1.fullName); /// Ayushi Jain // since not a method no need to use ()
person1.fullName = "Aditi Jain"; // not changing first, last name -  but directly fullname
console.log(person1.firstName); /// Aditi
```

---

# Static methods and properties

- Works from class, no need to create obj to use them

```js
// static methods and properties
class Person{
    constructor(firstName, lastName, age){
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }
    static classInfo(){
        return 'this is person class';
    }
    static desc = "static property";
    get fullName(){...}
    set fullName(fullName){...}
    eat(){...}
    isSuperCute(){...}
    isCute(){...}
}

const person1 = new Person("Ayushi", "Jain", 8);
console.log(person1.eat()); /// Ayushi is eating
const info = person1.classInfo(); /// Error // since related to class not object
const info = Person.classInfo(); /// this is person class
console.log(info); // Static Method
console.log(person.desc); // Static Property /// static property
```

---

# Video 2

---

# How javascript works?

- JS is first compiled. Compilation means 3 things -
  1 Tokenization (breaking into chunks)
  2 Parsing (Making Abstract Syntax Tree AST)
  3 Code Generation (Creating executable code)

1. Compilation is done for 2 things -
   1 Early Error Checking (execution se pehle hi error check hoti)
   2 Determining Appropriate Scope of Variables

2. Code Execution Phase - After compilation code is executed inside execution context. First context is Global Execution Context

- Global Execution Context has 2 phases -
  1 Creation Phase (Memory is alloted to variables and functions) - key:value format
  2 Code Execution Phase (Code is run one by one)

---

- Creation Phase
  1 Window : {} - global object created by browser
  2 this : window - this is assigned same as window
  3 var : undefined
  4 let/const : uninitialized
  5 function(){} : f - whole definition

- JS Features -
  1 Synchronous - sequential - executes line one by one.
  2 Single threaded - Executes line 1 completely then only moves to line 2

- Being synchronous helps in asynchronous execution

- Execution context is stored in call stack - 1st is Global EC then function EC enters and function EC leaves stack as function ends

---

- Hoisting
  1 Using variables/functions even before they are declared.
  2 JavaScript Hoisting refers to the process whereby the interpreter appears to move the declaration of functions, variables or classes to the top of their scope, prior to execution of the code. Hoisting allows functions to be safely used in code before they are declared.
  3 var - gives undefined when used used before declaration
  4 let/const - gives Reference Error - used before initialization. Let/const are hoisted no doubt(declaration to upar pahucha di jaati - memory me to allot kiya jaata) but couldn't be used
  5 function(){} - gives whole definition
  6 function expressions - acts like variables
  7 Arrow function acts like variables

---

- Functions have arguments property which has args i.e. array like object - indexing+length

```js
1 let foo = "foo";
2 console.log(foo); /// foo
3 function getFullName(firstName, lastName){
    1 console.log(arguments); /// [ayushi, jain]
    2 let myVar = "var inside func";
    3 console.log(myVar); ///var inside func
    4 const fullName = firstName + " " + lastName;
    5 return fullName;}
4 const personName = getFullName("ayushi", "jain"); // const personName = fullName = ayushi jain
```

1. Memory creation - foo : ui, getFullName : f{}, personName : ui in global memory
2. Global execution context - 1,2 chali
3. Function execution context - created
   -> arguments [... , ...], firstname:ayushi, lastname:jain, myVar: ui, fullName: ui - local memory me bane
   -> fullName return hua
4. 4 line chali

---

# Lexical Scoping

Kisme code likha hai
A lexical scope in JavaScript means that a variable defined outside a function can be accessible inside another function defined after the variable declaration.
But the opposite is not true; the variables defined inside a function will not be accessible outside that function.

# Scope Chain

Searching in lexical environments when not found in current scope.
Whenever our code tries to access a variable during the function call, it starts the searching from local variables. And if the variable is not found, it'll continue searching in its outer scope or parent functions' scope until it reaches the global scope and completes searching for the variable there.

---

Example

```js
const lastName = "jain";

const printName = function () {
  const firstName = "ayushi";
  function myFunction() {
    console.log(firstName); /// ayushi
    console.log(lastName); /// jain // not found->searched in lexical scope->global scope->found->jain
  }
  myFunction();
};
printName();
```

function me last name nhi tha - so it searched in its parent's lexical scope - found - used

---

# Closure

- A closure is a function having access to the parent scope, even after the parent function has closed.
- Function can return functions
- Returned Function = Function + lexical env of parent

```js
function myFunction(power) {
  return function (number) {
    return number ** power;
  };
}
const square = myFunction(2);
const ans = square(3);
console.log(ans);
```

---

1. Memory creation phase - window:{}, this:window, myfunc:f, square:ui, ans:ui
2. Global EC - 1 line chali, 2 line par naya function chala
3. Function EC created
   1 memory - arguments:[2], power:2, function:f
   2 function returns
   3 function + power goes in global memory
4. square = function returned
5. returned function called this has definition + power:2
   1 memory - arguments:[3], number:3
   2 has power too power:2 from previous thing
   3 number\*\*power
6. done prog

---

# Real time Example of Closure

```js
function func() {
  let counter = 0;
  return function () {
    if (counter < 1) {
      console.log("Hi You Called me");
      counter++;
    } else {
      console.log("Mai already ek bar call ho chuka hoon!");
    }
  };
}
const myFunc = func();
myFunc(); /// Hi You Called me
myFunc(); /// Mai already ek bar call ho chuka hoon!
const myFunc2 = func();
myFunc2(); /// Hi You Called me
myFunc2(); /// Mai already ek bar call ho chuka hoon!
```

Jab function return hua toh return + counter:1 bhi saath gya - isiliye dusri baar me counter>1 mila
Dono variable myfunc, myfunc2 alag alag hai isliye first first time me alag set of function call hoga - Jab pehli baar myfunc2 chalega toh counter=0 se shuru hoga

---

# Linking JS files with HTML

- Script line in HTML file in head tag
  `<script src="./1.js"></script>`
  When browser loads HTML file -> It stops parsing at script line -> Stops reading HTML bcoz JS file load karna start -> JS file is then executed -> `div, header ye sab to milega hi nhi` -> Error -> kyuki pehle hi stop ho chuka tha execution
  HTML -> JS

- Script line in HTML file in body tag in the end
  `<script src="./1.js"></script>`
  When browser loads HTML file -> It stops parsing at script line -> Stops reading HTML bcoz JS file load karna start -> JS file is then executed -> Problem is Again HTML is parsed to bring changes as per JS -> `Double time lag rha`
  HTML -> JS

---

- Script line in HTML file in head tag + async
  `<script src="./1.js" async ></script>`
  When browser loads HTML file -> It stops parsing at script line -> Continues reading HTML due to async with JS file load karna start -> JS file is then executed -> Jaise hi JS load hui poori -> parsing also stops -> toh `aadhi hi HTML parse hui`
  HTML + JS together

- Script line in HTML file in head tag + async
  `<script src="./1.js" defer ></script>`
  When browser loads HTML file -> It stops parsing at script line -> Continues reading HTML due to async with JS file load karna start -> JS file is then executed -> Jaise hi JS load hui poori -> but `parsing continues`
  HTML + JS together

---

# Document Object Model DOM

- Browser creates an object of the entire file (web page) called document.
- Document - Object which is in window global object - has info in key:value pair

```js
console.log(window.document);

or;

console.log(document); ///!DOCTYPE <html>....</html>
console.dir(document); /// #document{....}
```

---

# 1. Selecting Elements

# getElementById

- `document.getElementById("id")`
- only 1 element can have one id

```html
<h1 id="main">Manage your tasks</h1>
```

```js
console.log(document.getElementById("main"));
/// <h1 id="main"> Manage your tasks </h1>
console.dir(document.getElementById("main"));
/// {.....} // returns object - html element in the form of object
console.log(typeof document.getElementById("main")); /// Object
```

---

# querySelector

- `document.querySelector("#id")` or `document.querySelector(".class")` or `document.querySelector(" div p.class")`
- accessed by . and #
- In case of multiple classes -> it gives first element

```html
<h1 id="main">Manage your tasks</h1>
<div>
  <p class="header">This is para</p>
  <h2 class="header">This is heading</h2>
</div>
```

- can access id, class, element

```js
console.log(document.querySelector("#main")); //id
console.log(document.querySelector(".header")); //class
console.log(document.querySelector(" div p.header")); //element
```

---

# querySelectorAll

- `document.querySelectorAll(".class")`
- In case of multiple classes -> it gives all elements

```js
console.log(document.querySelectorAll(".header"));
```

---

# textContent

- `document.getElementById("id").textContent`
- can change text
- can show hidden content too

```html
<h1 id="main">Manage your tasks<span style="display: none"> Hello </span></h1>
```

```js
const mainHeading = document.getElementById("main");

console.log(mainHeading.textContent); /// Manage your tasks Hello
mainHeading.textContent = "This is something else";
console.log(mainHeading.textContent); /// This is something else
```

---

# innerText

- `document.getElementById("id").innerText`
- can change text
- Hidden part nhi dikhayega - shows only what is visible
- Same as textContent except for hidden part thing

```html
<h1 id="main">Manage your tasks<span style="display: none"> Hello </span></h1>
```

```js
const mainHeading = document.getElementById("main");
console.log(mainHeading.innerText); /// Manage your tasks // Hello nhi dikhaya
```

---

# 2. Changing styles of Elements

- `document.querySelector("div.headline h2").style.csspropety`
- `use camelcase for style name`

```html
<div class="headline">
  <h2 style="backgroundColor:white">Hello</h2>
</div>
```

```js
const mainHeading = document.querySelector("div.headline h2");
console.log(mainHeading.style); /// {...}
mainHeading.style.backgroundColor = "blue"; //background-color nhi -> use camelcase
mainHeading.style.border = "20px solid green";
```

---

# 3. Get and Set Attributes

```html
<li><a href="#home">Home</a></li>
```

# getAttribute

- `document.querySelector("tag").getAttribute("attribute")`

```js
const link = document.querySelector("a");
console.log(link.getAttribute("href")); /// #Home //link.getAttribute("href").slice(1) -> home
```

# setAttribute

- `document.querySelector("tag").setAttribute("attribute", "new value")`

```js
link.setAttribute("href", "https://codprog.com");
console.log(link.getAttribute("href")); /// https://codprog.com
```

---

# 4. Get multiple elements

# getElementsByClassName

- `document.getElementsByClassName("class")`
- Gives `HTML Collection` - array like object - indexing,length are there. But map-reduce etc. nhi use kar sakte
- We `can't use forEach` method to iterate through HTMLCollection
- We can use "for of and simple for loop" to iterate through HTMLCollection

```js
const navItems = document.getElementsByClassName("nav-item");
console.log(navItems); ///HTMLCollection(3)[li , li, li]
console.log(navItems[2]); /// li // third nav item
console.log(Array.isArray(navItems)); /// False
```

---

# getElementsByTagName

- `document.getElementsByTagName("")`
- Gives `HTML Collection` - array -indexing,length
- We `can't use forEach` method to iterate through HTMLCollection
- We can use "for of and simple for loop" to iterate through HTMLCollection

```js
const navItems = document.getElementsByTagName("nav-item");
console.log(navItems); ///HTMLCollection(3)[li , li, li]
console.log(navItems[2]); /// li
console.log(Array.isArray(navItems)); /// True
```

---

# Simple, for of loop in getElementsByClassName & getElementsByTagName

```js
const navItems = document.getElementsByTagName("nav-item");

for (let i = 0; i < navItems.length; i++) {
  const navItem = navItems[i];
  navItem.style.backgroundColor = "#fff";
  navItem.style.color = "green";
  navItem.style.fontWeight = "bold";
}

for (let navItem of navItems) {
  navItem.style.backgroundColor = "#fff";
  navItem.style.color = "green";
  navItem.style.fontWeight = "bold";
}
```

---

# Convert HTML Collections into array

- Use Array.from(document.getElementsByTagName("tag"))

```js
navItems = Array.from(navItems);
console.log(Array.isArray(navItems)); /// True
```

- Now forEach method can be used

```js
navItems.forEach((navItem) => {
  navItem.style.backgroundColor = "#fff";
  navItem.style.color = "green";
  navItem.style.fontWeight = "bold";
});
```

---

# querySelectorAll

- `document.querySelectorAll(".class")`
- Gives `Node List` - array
- Loops used - simple loop, for of, forEach

```js
const navItems = document.querySelectorAll(".nav-item"); // NodeList(3)[li , li, li]
console.log(navItems[2]); /// li
console.log(Array.isArray(navItems)); /// False
```

- `Can change Node List into Array`

```js
let navItems = document.querySelectorAll("a");
navItems = Array.from(navItems);
console.log(Array.isArray(navItems)); /// True
```

---

# innerHTML

- `document.querySelector(".class").innerHTML`
- Anything inside a tag is innerHTML

```html
<div class="headline">
  <h2 id="main-heading">
    Manage your tasks <span style="display: none">Hello</span>
  </h2>
  <button class="btn btn-headline">Learn More</button>
</div>
```

```js
const headline = document.querySelector(".headline");
console.log(headline.innerHTML); /// <h2>..</h2> <button>...</button>
headline.innerHTML = "<h1>Inner html changed </h1>";
headline.innerHTML += '<button class= "btn"> Learn More </button>'; // " -> \"
console.log(headline.innerHTML);
/// <h1>Inner html changed </h1> <button class= "btn"> Learn More </button>
```

---

# 5. DOM Tree

```html
<html>
  <head>
    <title>Dom Traversing</title>
    <script src="./1.js" defer></script>
  </head>
  <body>
    <div class="container"></div>
  </body>
</html>
```

1. Document - Root Node - JS Object
2. HTML - Root Element - Child node of document
3. Head - Child node of HTML
   1 /n--- - Text node
   2 Title -> Dom Traversing
   3 /n--- - Text node

---

4 Script
5 /n--- - Text node 4. /n--- - Text node 5. Body - Child node of HTML

- New line+space (/n---) - act as Text Node
- After HTML - By default Head and Body comes - therefore /n--- is not considered here
- We can traverse from one node to another

# Get Root Node

`document.getRootNode()`

```js
const rootNode = document.getRootNode();
console.log(rootNode); /// #document
```

---

# Get Child of Root Node

`.childNodes`

```js
const rootNode = document.getRootNode();
console.log(rootNode.childNodes); /// NodeList [html] // 1 child
```

# Get HTML Node

```js
const rootNode = document.getRootNode();
const htmlElementNode = rootNode.childNodes[0];
console.log(htmlElementNode); /// <html>....</html>
```

---

# Get child of HTML

```js
const rootNode = document.getRootNode();
const htmlElementNode = rootNode.childNodes[0];
console.log(htmlElementNode.childNodes); ///NodeList(3) [head, text, body]

// Get Head, Text, Body
const headElementNode = htmlElementNode.childNodes[0]; ///
const textNode1 = htmlElementNode.childNodes[1];
const bodyElementNode = htmlElementNode.childNodes[2];
```

# Get Parent of Head node

`.parentNodes`

```js
const rootNode = document.getRootNode();
const htmlElementNode = rootNode.childNodes[0];
const headElementNode = htmlElementNode.childNodes[0];
console.log(headElementNode.parentNode); /// <html>...</html>
```

---

# Get next sibling of Head node

`.nextSibling`

```js
const rootNode = document.getRootNode();
const htmlElementNode = rootNode.childNodes[0];
const headElementNode = htmlElementNode.childNodes[0];
console.log(headElementNode.nextSibling); /// text

console.log(headElementNode.nextSibling.nextSibling); /// <body>...</body>
```

# Get next sibling of Head node `ignoring text node`

`.nextElementSibling`

```js
const rootNode = document.getRootNode();
const htmlElementNode = rootNode.childNodes[0];
const headElementNode = htmlElementNode.childNodes[0];
console.log(headElementNode.nextElementSibling); /// <body>...</body>
```

---

# Get Text content of next sibling of Head node

`.textContent`

```js
const rootNode = document.getRootNode();
const htmlElementNode = rootNode.childNodes[0];
const headElementNode = htmlElementNode.childNodes[0];
console.log(headElementNode.nextSibling.textContent); /// ______ => /n_ _ _
```

# Why are empty spaces element not shown in webpage

- Bcoz browser by default sets `while-space:normal`
- If we do `while-space:pre` spaces will start showing

```html
* { white-space : normal; }
```

---

# Check childs of Head node

```js
const rootNode = document.getRootNode();
const htmlElementNode = rootNode.childNodes[0];
const headElementNode = htmlElementNode.childNodes[0];
console.log(headElementNode.childNodes);
/// NodeList(5) [text, title, text, script, text]
```

# Task

- Go to heading h1 -> Go to its parent -> change bg and color of its parent

```html
<body>
  <div class="container">
    <h1>My Heading</h1>
    <p>Some useful info</p>
  </div>
</body>
```

---

```js
const h1 = document.querySelector("h1");
const div = h1.parentNode;
div.style.color = "#efefef";
div.style.backgroundColor = "#333";
```

- Reach one node from another :-

# Reach body from h1

```js
const h1 = document.querySelector("h1");
const body = h1.parentNode.parentNode;
```

# Reach body from document

```js
const body = document.body;
```

---

# Reach title from head

`Can do querySelector inside Head` -> searches everything inside head

```js
const head = document.querySelector("head");
const title = head.querySelector("title");
```

# Get child ignoring text nodes

`childNodes V/S children`
`.children`

```js
const container = document.querySelector(".container");
console.log(container); /// <div class="container">...</div>

console.log(container.children); /// HTMLCollection(2) [h1, p]

console.log(container.childNodes); /// NodeList(5) [text, h1, text, p, text]
```

---

```html
<section class="section-todo container">
  <h2>Your plan for today ?</h2>
  <!-- todo form  -->
  <form class="form-todo">
    <input type="text" name="" id="" placeholder="Add Todo" />
    <input type="submit" value="Add Todo" class="btn" />
  </form>
</section>
```

- Play with class :-

# Get classes in any tag

`.classList`

```js
const sectionTodo = document.querySelector(".section-todo");
console.log(sectionTodo.classList);
/// DOMTokenList(2) ["section-todo", "container", value : "section-todo container"]
```

---

# Add Class through JavaScript

`.classList.add('class')`

```js
const sectionTodo = document.querySelector(".section-todo");
sectionTodo.classList.add("bg-dark");
```

# Remove Class through JavaScript

`.classList.remove('class')`

```js
const sectionTodo = document.querySelector(".section-todo");
sectionTodo.classList.remove("bg-dark");
```

---

# Check if Class Exists! through JavaScript

`.classList.contains('class')`

```js
const sectionTodo = document.querySelector(".section-todo");
sectionTodo.classList.contains("bg-dark"); /// True
```

# Remove if Class already Exists! or Add if doesn't!

`.classList.toggle('class')`

```js
const sectionTodo = document.querySelector(".section-todo");
sectionTodo.classList.toggle("bg-dark"); // adds if doesn't exist, else remove
```

---

```html
<ul class="todo-list">
  <li class="first-todo">Todo 1</li>
</ul>
```

# Add HTML Element using JS

`.innerHTML`

- Way 1 : Performance Issue

* Not to use because for adding new element, all the old will have to be re-rendered always. Can be used when instead of adding, innerHTML has to be changed

```js
const todoList = document.querySelector(".todo-list");
todoList.innerHTML += "<li>Todo 2</li>";
todoList.innerHTML += "<li>Todo 3</li>";
```

---

- Way 2
  `.createElement("tag")` `.createTextNode("text")` `.append`

```js
const newTodoItem = document.createElement("li"); // create tag
const newTodoItemText = document.createTextNode("Todo 2"); // create text
newTodoItem.append(newTodoItemText); // add text in tag

const todoList = document.querySelector(".todo-list"); // get list
todoList.append(newTodoItem); // append new item in the list
```

- Way 3
  `.createElement("tag")` `.textContent`

```js
const newTodoItem = document.createElement("li"); // create tag
newTodoItem.textContent = "Todo 2"; // create text // change is here

const todoList = document.querySelector(".todo-list"); // get list
todoList.append(newTodoItem); // append new item in the list
```

---

# Remove HTML element using JS

`.remove`

```js
const todo1 = document.querySelector(".todo-list li"); // first li
todo1.remove();
```

- `.prepend` - adds in starting
- append, prepend - adds inside ul
- after, before - adds outside ul

---

# Insert before ul

```js
const newTodoItem = document.createElement("li");
newTodoItem.textContent = "Todo 2";
const todoList = document.querySelector(".todo-list");
todoList.before(newTodoItem);
```

# Insert after ul

```js
const newTodoItem = document.createElement("li");
newTodoItem.textContent = "Todo 2";
const todoList = document.querySelector(".todo-list");
todoList.after(newTodoItem);
```

---

# Insert adjacent elements

`element.insertAdjacentHTML (where, html)`

- beforebegin ~ before
- afterbegin ~ prepend
- beforeend ~ append
- afterend ~ after

```js
const todoList = document.querySelector(".todo-list");
todoList.insertAdjacentHTML("beforeend", "<li>Todo 2</li>");
```

---

# Clone nodes

`element.cloneNode(true);`

- To append as well as prepend
- Generally dono likhe to jo baad me likha vahi override karke kaam me aayega - solution is clone node and use
- true means - deep cloning - child node (text node) bhi clone ho

```js
const ul = document.querySelector(".todo-list");
const li = document.createElement("li");
li.textContent = "New Todo";

const li2 = li.cloneNode(true);

ul.append(li);
ul.prepend(li2);
```

---

# Old methods to support poor IE

- appendChild;
- insertBefore;
- replaceChild;
- removeChild

```js
const ul = document.querySelector(".todo-list");

// new element
const li = document.createElement("li");
li.textContent = "New Todo";
// reference element
const referenceNode = document.querySelector(".first-todo");

ul.appendChild(li);
ul.insertBefore(li, referenceNode); /// li // (kisko insert, kisse pehle insert)
ul.replaceChild(referenceNode, li); /// reference node// (new, old)
ul.removeChild(referenceNode);
```

---

# Static List v/s Live List

- Static List - querySelector -> generally used bcoz jo tha initially vahi rakhti extra nhi
- Live List - getElementsBySomething

```html
<ul class="todo-list">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 5</li>
</ul>
```

```js
const ul = document.querySelector(".todo-list");
const listItems1 = ul.querySelectorAll("li"); /// NodeList(5) [li,li,li,li,li] // static list
const listItems2 = ul.getElementsByTagName("li"); /// NodeList(5) [li,li,li,li,li] // live list

const 6thLi = document.createElement("li");
6thLi.textContent = "item 6";
ul.append(6thLi);

console.log(listItems1);
/// NodeList(5) [li,li,li,li,li] // 6 li's on webpage but not in list
console.log(listItems2);
/// HTMLCollections(6) [li,li,li,li,li, li] // 6 li's on webpage b and in list
```

---

# How to get the dimension of element?

`.getBoundingClientRect()`

- Get height & width

```js
const sectionTodo = document.querySelector(".section-todo");

// Get complete info
const info = sectionTodo.getBoundingClientRect();
console.log(info); /// {bottom,height,left,right,top,width,X,V}

// Get specific info
const heightInfo = sectionTodo.getBoundingClientRect().height; /// 433.547684648
```

---

# Events

- Something happenning - click, button press, hover

# 3 ways to add event - Event Fire

- Way 1 - HTML - `onclick="JS Code"`

```html
<button class="btn btn-headline" onclick="console.log('Clicked')"></button>
```

- Way 2 - JS - function on property -`ele.onclick = function(){}`

```js
const btn = document.querySelector(".btn-headline");
console.dir(btn); /// {onclick: null, onblur:, onchange:.......}
btn.onclick = function () {
  console.log("Clicked");
};
console.dir(btn); /// {onclick: f() {..}, onblur:, onchange:.......}
```

---

- Way 3 - JS - method - `ele.addEventListener("property", function(){}`

```js
const btn = document.querySelector(".btn-headline");
// 1 - Function alag se
function clickMe() {
  console.log("Clicked");
}
// 2 - normal function in addEventListener
btn.addEventListener("click", function () {
  console.log("Clicked");
});

// 3 -arrow function in addEventListener
btn.addEventListener("click", () => {
  console.log("Clicked");
});
```

---

# This keyword in addEventListener

```js
const btn = document.querySelector(".btn-headline");

// 1 - Function alag se - button - kaun call kar rha
function clickMe() {
  console.log("Clicked");
}
console.log(this); /// <button class=""> </button>

// 2 - normal function - button - kaun call kar rha
btn.addEventListener("click", function () {
  console.log("Clicked");
  console.log(this); /// <button class=""> </button> // kaun call kar rha
});

// 3 -arrow function - window - one level up btn-> window(one level up line)
btn.addEventListener("click", () => {
  console.log("Clicked");
});
console.log(this); /// Window {......}
```

---

# Click Event on Multiple Button

```html
<div class="my-buttons button">
  <button>My Button 1</button>
  <button>My Button 2</button>
  <button>My Button 3</button>
</div>
```

```js
const allButtons = document.querySelectorAll(".my-buttons button");
// Normal loop
for (let i = 0; i < allButtons.length; i++) {
  allButtons[i].addEventListener("click", function () {
    console.log(this);
  });
} /// <button> My Button 1 </button> // this of whichever btn we click

// For of loop
for (let button of allButtons) {
  button.addEventListener("click", function () {
    console.log(this); /// <button> My Button 1 </button> // this of whichever btn we click
    console.log(this.textContent);
  });
} /// My Button 1

// forEach()
allButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    console.log(this);
  });
}); /// <button> My Button 1 </button> // this of whichever btn we click
```

---

# Event Object

```js
const firstButton = document.querySelector("#one"); //firstButton is element
firstButton.addEventListener("click", function (event) {
  console.log(event); /// MouseEvent {......} // event is returned Object
});
// function(event) ~ func((firstKey:"value1", secondKey:"value2"))
```

- When event listener is added in any element :-

1. Js Engine --- line by line execute karta hai
2. Browser ---- JS Engine + Extra features
3. Browser ----- JS Engine + WebAPI

- When browser gets to know user performed event, it listens it! and do 2 works :-

1. Gives callback function to JS Engine
2. Browser gives information of Event alongwith Callback function -> in the form of Object

---

# Properties in returned Event object

- Target - Element which triggered event
- currentTarget - Element, eventListener is attached to

```js
const allButtons = document.querySelectorAll(".my-buttons button");

for (let button of allButtons) {
  button.addEventListener("click", (e) => {
    console.log(e.currentTarget); // jispar click karenge vo aayega
  });
}
```

---

# Events - Behind the Scene

```js
console.log("Script start"); // 1
const allButtons = document.querySelectorAll(".my-buttons button"); // 2

allButtons.forEach((button) => {
  // 3,4,5
  button.addEventListener("click", (e) => {
    let num = 0;
    for (let i = 0; i <= 1000000000; i++) {
      num += i;
    }
    console.log(e.currentTarget.textContent, num);
  });
});

let outerVar = 0; // 6
for (let i = 0; i <= 100000000; i++) {
  outerVar += i;
}
console.log("Value of outer variable is ", outerVar); // 7
console.log("Script end !!!!!"); // 8
```

---

output

```js
Script start // 1
Value of outer variable is 50000005000000 // 7
Script end // 8
My Button 1 50000006710900000 // 3
My Button 2 50000006710900000 // 4
My Button 3 50000006710900000 // 5
```

Working

- `Global execution Context` gets created in the `call stack` by `JS engine`
- allButtons and outerVar are hoisted

1. console prints Script start
2. allButtons gets initialized

---

3. 3,4,5 -> JS engine can't sit and see when event is triggered -> So it give this work to `browser` that pls check when button is clicked/not -> and when it is clicked/ `event listener is triggered` -> browser returns the `callback function`, then JS carries ahead.

- These callbacks are stored in a `Callback Queue` after btn is clicked -> `Event loop` checks the queue and call stack, so when call stack is empty -> callbacks are pushed and carried on

6. outerVar is initialized
7. Prints on console
8. Prints Script end

- Call stack is now empty

3. 3,4,5 -> One by one callbacks are entered and carry on the printing thing

---

# Practice Click Event 1

Make Background yellow and Color grey, when button is clicked.

```js
const allButtons = document.querySelectorAll(".my-buttons button");
// console.log(allButtons.length); /// 3

allButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    // console.log(e.target); /// <button>Button 1</>
    e.target.style.backgroundColor = "yellow";
    e.target.style.color = "#333";
  });
});
```

---

# Practice Click Event 2

- On btn click, change background of body with random color

```html
<main>
  <div class="container">
    <h1>
      Current Color : <span class="current-color">rgb(255,255,255) </span>
    </h1>
    <button>Change Background Color</button>
  </div>
</main>
```

```css
* {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}
body {
  font-family: arial, sans-serif;
}
main {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}
h1 {
  padding: 1rem 2rem;
  background-color: #333;
  color: #efefef;
  border-radius: 1rem;
}
button {
  font-size: 1.4rem;
  border-radius: 1rem;
  cursor: pointer;
  padding: 1rem 2rem;
  margin-top: 1rem;
  border: none;
  outline: none;
  transition: background 0.4s;
}
button:hover {
  background: rgb(214, 214, 214);
}
```

---

```js
const mainButton = document.querySelector("button");
const body = document.body;
const currentColor = document.querySelector(".current-color"); /// (255,255,255)
function randomColorGenerator() {
  const red = Math.floor(Math.random() * 256); // [0,255]
  const green = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);
  const randomColor = `rgb(${red}, ${green}, ${blue})`;
  return randomColor;
}

mainButton.addEventListener("click", () => {
  const randomColor = randomColorGenerator();
  body.style.backgroundColor = randomColor;
  currentColor.textContent = randomColor;
});
```

---

# Keypress Event

`keypress`

```js
const body = document.body;

body.addEventListener("keypress", (e) => {
  console.log(e); /// KeyboardEvent {........} // obj
  console.log(e.key); // Key which is pressed
});
```

---

# Mouse Events

`mouseover`

```js
const mainButton = document.querySelector(".btn-headline");
console.log(mainButton);
mainButton.addEventListener("mouseover", () => {
  console.log("Mouseover event ocurred!!!");
});
```

`mouseleave`

```js
mainButton.addEventListener("mouseleave", () => {
  console.log("Mouseleave event ocurred!!!");
});
```

---

```html
<main>
  <div class="grandparent box">
    Grandparent
    <div class="parent box">
      Parent
      <div class="child box">Child</div>
    </div>
  </div>
</main>
```

```css
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}
body {
  font-family: arial, sans-serif;
}
main {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
.box {
  min-width: 100px;
  min-height: 100px;
  padding: 5rem;
  color: white;
  font-weight: bold;
  font-size: 2rem;
  cursor: pointer;
}
.grandparent {
  background: #b1d4e0;
  color: black;
}
.parent {
  background: #145da0;
}
.child {
  background: #0c2d48;
}
```

```js
const grandparent = document.querySelector(".grandparent");
const parent = document.querySelector(".parent");
const child = document.querySelector(".child");
```

---

# Event Bubbling / Even Propagation

- Event bubbling is a method of event propagation in the HTML DOM API when an event is in an element inside another element, and both elements have registered a handle to that event. It is a process that starts with the element that triggered the event and then bubbles up to the containing elements in the hierarchy.

- `click -> parent of click -> parent of parent of click`

- what is clicked -> parent of what is clicked -> parent of parent of what is clicked

```js
child.addEventListener("click", () => {
  console.log("You clicked on child");
});
parent.addEventListener("click", () => {
  console.log("You clicked on parent");
});
grandparent.addEventListener("click", () => {
  console.log("You clicked on grandparent");
});
document.body.addEventListener("click", () => {
  console.log("You clicked on document.body");
});
```

---

Output - click on child

- Click on child, child->parent->grand parent->body 's same event is also clicked

```js
You clicked on child
You clicked on parent
You clicked on grandparent
You clicked on body
```

Output - click on parent

- Click on parent, parent->grand parent->body 's same event is also clicked

```js
You clicked on parent
You clicked on grandparent
You clicked on body
```

---

# Event Capturing

`Capturing events`
`outermost parent of click -> parent of parent of click -> parent of click -> click`

- 3rd arg of addEventListener -> `true` - allow capturing
- Outermost parent of what is clicked to what is clicked -> Then bubbling

```js
child.addEventListener(
  "click",
  () => {
    console.log("capture !!!! child");
  },
  true
);
parent.addEventListener(
  "click",
  () => {
    console.log("capture !!!! parent");
  },
  true
);
grandparent.addEventListener(
  "click",
  () => {
    console.log("capture !!!! grandparent");
  },
  true
);
document.body.addEventListener(
  "click",
  () => {
    console.log("capture !!!! document.body");
  },
  true
);
```

---

- Thus, Event capturing is the event starts from top element to the target element. It is the opposite of Event bubbling, which starts from target element to the top element.

- `Not Capturing events`
- 3rd arg of addEventListener -> `false` - not allowing capturing

```js
child.addEventListener("click", () => {
  console.log("You clicked on child");
});
parent.addEventListener("click", () => {
  console.log("You clicked on parent");
});
grandparent.addEventListener("click", () => {
  console.log("You clicked on grandparent");
});
document.body.addEventListener("click", () => {
  console.log("You clicked on document.body");
});
```

---

`Capture -> Bubbling`
Output - click on child

```js
// capture - parent to click
capture !!!! body
capture !!!! grandparent
capture !!!! parent
capture !!!! child
// not capture ~ bubbling - click to parent
You clicked on child
You clicked on parent
You clicked on grandparent
You clicked on body
```

---

# Practice Capturing and bubbling

```js
grandparent.addEventListener(
  "click",
  () => {
    console.log("capture !!!! grandparent");
  },
  true
);
document.body.addEventListener(
  "click",
  () => {
    console.log("capture !!!! document.body");
  },
  true
);

child.addEventListener("click", () => {
  console.log("You clicked on child");
});
parent.addEventListener("click", () => {
  console.log("You clicked on parent");
});
// grandparent.addEventListener("click",() => {
//     console.log("You clicked on grandparent");});
// document.body.addEventListener("click",() => {
//     console.log("You clicked on document.body");});
```

---

`Capture -> Bubbling`
Output - click on child

```js
// capture - parent to click
capture !!!! body
capture !!!! grandparent
// not capture ~ bubbling - click to parent
You clicked on child
You clicked on parent
```

---

# Event Delegation

```js
grandparent.addEventListener("click", (e) => {
  console.log("Clicked");
});
```

Output - click on grandparent

```js
Clicked;
```

Output - click on child -> child par to event bhi nhi

```js
Clicked;
```

- Capture -> Parent
- Click on child => true-grandparent -> true-parent -> true-child -> child -> parent -> grandparent(print)
  ` No need to add different EventListener for child and parent`

---

# Event object - Delegation

- Event Delegation is basically a pattern to handle events efficiently. Instead of adding an event listener to each and every similar element, we can add an event listener to a parent element and call an event on a particular target using the .target property of the event object.

- Make one Event listener for child, parent, grandparent -> event's target will get which one is clicked!
- `e.target will have jo click hoga vahi`
- When Child is clicked -> callback of grandparent run

```js
grandparent.addEventListener("click", (e) => {
  console.log(e); /// MouseEvent{target : div.child.box}
  console.log(e.target); /// <div>"Child"</div>
  console.log(e.target.textContent);
}); /// Child
```

---

- When parent is clicked -> callback of grandparent run

```js
grandparent.addEventListener("click", (e) => {
  console.log(e); /// MouseEvent{target : div.parent.box}
  console.log(e.target); /// <div>"Parent"</div>
  console.log(e.target.textContent);
}); /// Parent Child *** // parent ke andar hi child hai
```

# Todo Form - Done & Remove

```html
<h2>Your plan for today ?</h2>
<!-- todo form  -->
<form class="form-todo">
  <input type="text" name="" id="" placeholder="Add Todo" />
  <input type="submit" value="Add Todo" class="btn" />
</form>

<ul class="todo-list">
  <li>
    <span class="text">Do this do that</span>
    <div class="todo-buttons">
      <button class="todo-btn done">Done</button>
      <button class="todo-btn remove">Remove</button>
    </div>
  </li>
</ul>
```

---

```js
const todoForm = document.querySelector(".form-todo");
const todoInput = document.querySelector(".form-todo input[type='text']");
const todoList = document.querySelector(".todo-list");

// What should happen on submit
todoForm.addEventListener("submit", (e) => {
  e.preventDefault(); // To prevent refresh
  const newTodoText = todoInput.value;
  const newLi = document.createElement("li");
  const newLiInnerHtml = `
        <span class="text">${newTodoText}</span>
        <div class="todo-buttons">
            <button class="todo-btn done">Done</button>
            <button class="todo-btn remove">Remove</button>
        </div>`;
  newLi.innerHTML = newLiInnerHtml;
  todoList.append(newLi);
  todoInput.value = "";
}); // Input box should be empty after submit
```

---

```js
todoList.addEventListener("click", (e) => {
  // check if user clicked on done button
  if (e.target.classList.contains("remove")) {
    const targetedLi = e.target.parentNode.parentNode;
    targetedLi.remove();
  }

  // check if user clicked on done button
  if (e.target.classList.contains("done")) {
    const liSpan = e.target.parentNode.previousElementSibling;
    liSpan.style.textDecoration = "line-through";
  }
});
```

- `e.preventDefault()` => Prevents referesh
  (When form is submitted / Submit button is entered)

---

# Video 3

---

# Synchronous Programming

- JS is synchronous programming language.
- Synchronous means executing code line by line.

```js
console.log("script start");
for (let i = 1; i < 10000; i++) {
  console.log("inside for loop");
}
console.log("script end");
```

Output

```js
script start
9999 inside for loop
script end
```

---

# How Asynchronous works in JS

- Doesn't follow line by line- Can run some code after other, which should have been executed before.

1. Global Execution Context is created in Call Stack.
2. When some code like setTimeout - which is provided by browser -> it is sent to the browser.
3. It contains JS code - so JS asks browser to give callback func back to JS after given time interval.
4. By that time JS continues running its further code.
5. As that time passes, JS puts that code as callback in Callback Queue.
6. Event loop checks if there is any code running by JS via call stack.
7. As it finds Call stack empty, it sends this callback in Call stack by creating execution context.

---

# setTimeout

- `setTimeout(callback(), time interval)`
- `returns an id` - ID of setTimeout

```js
1. console.log("script start");
2. setTimeout(() => {
  console.log("inside setTimeout");
}, 1000);
3. for (let i = 1; i < 100; i++) {
  console.log("....");
}
4. console.log("Script end");
```

Output

```js
1. script start
3. .... * 99
4. Script end
2. inside setTimeout // chala jab call stack khali hua
```

---

# clearTimeout

- It uses id returned by setTimeout which can be used by clearTimeout to prevent callback of setTimeout to run.

```js
1. console.log("script start");
2. const id = setTimeout(() => {
  console.log("inside setTimeout");
}, 1000);
3. console.log("settimeout id is ", id);
4. console.log("clearing time out");
5. clearTimeout(id);
6. console.log("Script end");
```

Output

```js
1. script start
// 2. didn't run
3. settimeout id is 1
4. clearing time out
6. Script end
```

---

# setInterval

- ~ setTimeout but `repeatedly calls callback after given time interval`

```js
1. console.log("script start");
2. setInterval(() => {
  console.log(Math.random());
}, 2000);
3. console.log("script end");
```

Output

```js
1. script start
3. script end
2. 0.2222 (after 2 sec)
   0.4555 (after 2 sec)
   0.5666 (after 2 sec)....
```

- Contradictory is `clearInterval`

---

# Task to change bg every sec & stops on btn click

```js
const body = document.body; // get body
const button = document.querySelector("button"); // get button which will stop
const intervalId = setInterval(() => {
  // red blue green codes are generated after every sec
  const red = Math.floor(Math.random() * 256); // gives values 0-255
  const green = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);
  const rgb = `rgb(${red},${green}, ${blue})`;
  // after every sec - new color code is ready
  body.style.background = rgb;
  // new code is applied as bg color after every sec
}, 1000);

button.addEventListener("click", () => {
  clearInterval(intervalId);
  button.textContent = body.style.background; // on btn click - btn content is changed to color code
});
```

---

# Callback

- Function passed as argument in another function

### Example 1 - How simple callback is!

```js
function myFunc1(callback) {
  console.log("Function is doing task 1 ");
  callback();
}

myFunc2(() => {
  console.log("function is doing task 2");
});

myFun1(myFunc2); // myFunc2 is callback
```

Output

```js
function is doing task 1
function is doing task 2
```

---

### Example 2 - Callback prog in diff ways

- Way 1

```js
function getTwoNumbersAndAdd(number1, number2, onSuccess, onFailure) {
  if (typeof number1 === "number" && typeof number2 === "number") {
    onSuccess(number1, number2);
  } else {
    onFailure();
  }
}

function addTwoNumbers(num1, num2) {
  console.log(num1 + num2);
}

function onFail() {
  console.log("Wrong data type");
  console.log("please pass numbers only");
}
// Using already made functions while calling
getTwoNumbersAndAdd(4, 4, addTwoNumbers, onFail);
```

---

- Way 2

```js
function getTwoNumbersAndAdd(number1, number2, onSuccess, onFailure) {
  if (typeof number1 === "number" && typeof number2 === "number") {
    onSuccess(number1, number2);
  } else {
    onFailure();
  }
}

// Directly writing func defination while calling
getTwoNumbersAndAdd(
  4,
  4,
  (num1, num2) => {
    console.log(num1 + num2);
  },
  () => {
    console.log("Wrong data type");
    console.log("please pass numbers only");
  }
);
```

---

# Callback Hell

### Task

- Text Delay Color
  one 1s Violet
  two 2s purple
  three 2s red
  four 1s Pink
  five 2s green
  six 3s blue
  seven 1s brown
  (heading 1 ke 1sec baad heading change ho, so everytime reference is previous heading - order is imp)

---

```js
const heading1 = document.querySelector(".heading1");
.
.
const heading5 = document.querySelector(".heading5");

setTimeout(()=>{
    heading1.textContent = "one";
    heading1.style.color = "violet";
        setTimeout(()=>{
            heading2.textContent = "two";
            heading2.style.color = "purple";
                setTimeout(()=>{
                    heading3.textContent = "three";
                    heading3.style.color = "red";
                        setTimeout(()=>{
                            heading4.textContent = "four";
                            heading4.style.color = "pink";
                                setTimeout(()=>{
                                    heading5.textContent = "five";
                                    heading5.style.color = "green";
                                },2000)
                        },1000)
                },2000)
        },2000)
},1000)
```

---

# Pyramid of Doom

```js
function changeText(
  element,
  text,
  color,
  time,
  onSuccessCallback,
  onFailureCallback
) {
  setTimeout(() => {
    if (element) {
      element.textContent = text;
      element.style.color = color;
      if (onSuccessCallback) {
        onSuccessCallback();
      }
    } else {
      if (onFailureCallback) {
        onFailureCallback();
      }
    }
  }, time);
}
```

---

- Pyramid of Doom

```js
changeText(
  heading1,
  "one",
  "violet",
  1000,
  () => {
    changeText(
      heading2,
      "two",
      "purple",
      2000,
      () => {
        changeText(
          heading3,
          "three",
          "red",
          1000,
          () => {
            changeText(
              heading4,
              "four",
              "pink",
              1000,
              () => {
                changeText(
                  heading5,
                  "five",
                  "green",
                  2000,
                  () => {
                    changeText(
                      heading6,
                      "six",
                      "blue",
                      1000,
                      () => {
                        changeText(
                          heading7,
                          "seven",
                          "brown",
                          1000,
                          () => {
                            changeText(
                              heading8,
                              "eight",
                              "cyan",
                              1000,
                              () => {
                                changeText(
                                  heading9,
                                  "nine",
                                  "#cda562",
                                  1000,
                                  () => {
                                    changeText(
                                      heading10,
                                      "ten",
                                      "dca652",
                                      1000,
                                      () => {},
                                      () => {
                                        console.log("Heading10 does not exist");
                                      }
                                    );
                                  },
                                  () => {
                                    console.log("Heading9 does not exist");
                                  }
                                );
                              },
                              () => {
                                console.log("Heading8 does not exist");
                              }
                            );
                          },
                          () => {
                            console.log("Heading7 does not exist");
                          }
                        );
                      },
                      () => {
                        console.log("Heading6 does not exist");
                      }
                    );
                  },
                  () => {
                    console.log("Heading5 does not exist");
                  }
                );
              },
              () => {
                console.log("Heading4 does not exist");
              }
            );
          },
          () => {
            console.log("Heading3 does not exist");
          }
        );
      },
      () => {
        console.log("Heading2 does not exist");
      }
    );
  },
  () => {
    console.log("Heading1 does not exist");
  }
);
```

---

# Promise

```js
const bucket = ["coffee", "chips", "vegetables", "salt", "rice"];

// Produce Promise
const friedRicePromise = new Promise((resolve, reject) => {
  if (
    bucket.includes("vegetables") &&
    bucket.includes("salt") &&
    bucket.includes("rice")
  ) {
    resolve({ value: "friedrice" });
  } else {
    reject("could not do it");
  }
});

// Consume Promise
friedRicePromise
  .then(
    // jab promise resolve hoga
    (myfriedRice) => {
      console.log("lets eat ", myfriedRice);
    }
  )
  .catch(
    // jab promise reject hoga
    (error) => {
      console.log(error);
    }
  );
```

---

# Simplify Promise Code

### Produce Promise

```js
const promiseName = new Promise((resolve, reject) =>{
    if(...){
        resolve(pass something)
    }else{
        reject(pass error)}
})
```

### Consume Promise

```js
promiseName
.then((passed thing)=>{....})
.catch((error)=>{....})
```

---

# Working of Promise with setTimeout and sync code

```js
// Promise
1. console.log("script start");
2. const bucket = ['coffee', 'chips','vegetables','salt','rice'];
3. const friedRicePromise = new Promise((resolve,reject)=>{...............})
4. friedRicePromise
   .then()
   .catch()
5. setTimeout(()=>{
    console.log("hello from settimeout")},0)
6. for(let i = 0; i <=100; i++){
    console.log(Math.random(), i);}
7. console.log("script end!!!!")
```

Output

```js
script start
100 0.55638752853
script end
promise code
setTimeout code
```

---

1. script start prints
2. variable stored in memory of Global Execution Context
3. Promise produced as Promise object in memory of GEC
4. `Promise is consumed by Browser` -> Promise code goes to browser, it goes in -> `Microtask Queue`-> then/ catch
5. `setTimeout also goes to browser` -> after that time interval, it goes in -> `Callback Queue`
6. 100 Random numbers are printed
7. script end prints -> GEC is cleared
8. promise code prints
9. setTimeout code prints

### Priority of Promise > SetTimeout

### Priority of Microtask Queue > Callback Queue

---

# Function returning Promise

```js
function ricePromise() {
  const bucket = ["coffee", "chips", "vegetables", "salts", "rice"];

  return new Promise((resolve, reject) => {
    if (
      bucket.includes("vegetables") &&
      bucket.includes("salt") &&
      bucket.includes("rice")
    ) {
      resolve({ value: "friedrice" });
    } else {
      reject("could not do it");
    }
  });
}
```

- Use Promise

```js
ricePromise() //promise name nhi function calling
  .then((myfriedRice) => {
    console.log("lets eat ", myfriedRice);
  })
  .catch((error) => {
    console.log(error);
  });
```

---

- Resolve/ Reject Promise after 2 seconds

```js
function myPromise() {
  return new Promise((resolve, reject) => {
    const value = true;
    setTimeout(() => {
      if (value) {
        resolve();
      } else {
        reject();
      }
    }, 2000);
  });
}

myPromise()
  .then(() => {
    console.log("resolved");
  })
  .catch(() => {
    console.log("rejected");
  });
```

---

# Promise.resolve

- It `takes value`
- `Returns a promise that resolves with that value`

```js
const myPromise = Promise.resolve(5); //Returns promise that resolves with value 5
myPromise.then((value) => {
  // value = 5
  console.log(value); /// 5
});
```

- `return value` ~ `return Promise.resolve(value)` -> value is a promise

# then()

- `Always returns a promise`
- Therefore, we can create Promise Chaining
- If we den't return -> `return undefined;` happens internally

---

# Promise Chaining

```js
// create promise function
function myPromise() {
  return new Promise((resolve, reject) => {
    resolve("foo");
  });
}

myPromise()
  .then((value) => {
    // value is the value given when promise resolved
    console.log(value); /// foo
    value += "bar";
    return value; // value is a promise*** ~ return Promise.resolve(value)
  })
  .then((value) => {
    console.log(value); /// foobar
    value += " store";
    return value; // value is a promise***
  })
  .then((value) => {
    console.log(value); /// foobar store
  });
```

---

# Callback hell to Flat Code-> Using Promise

```js
const heading1 = document.querySelector(".heading1");
const heading10 = document.querySelector(".heading10");

function changeText(element, text, color, time) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (element) {
        element.textContent = text;
        element.style.color = color;
        resolve();
      } else {
        reject("element not found");
      }
    }, time);
  });
}
changeText(heading1, "one", "red", 1000)
  .then(() => {
    return changeText(heading2, "two", "purple", 1000);
  }) // returned for next then
  .then(() => {
    return changeText(heading3, "three", "green", 1000);
  })
  .catch((error) => {
    alert(error);
  });
// or
changeText(heading1, "one", "red", 1000)
  .then(() => changeText(heading2, "two", "purple", 1000))
  .then(() => changeText(heading3, "three", "green", 1000))
  .then(() => changeText(heading10, "ten", "orange", 1000))
  .catch((error) => {
    alert(error);
  });
```

---

# AJAX

- AJAX : asynchronous javascript and XML.
- Used for `HTTP request`(API request)- communication between Client and Server.
- AJAX is a set of "web development techniques" using many web technologies on the "client-side" to create `asynchronous web applications`.
- With Ajax, web applications can send and retrieve data from a server asynchronously (in the background) without interfering with the display and behaviour of the existing page.
- Browser does this for us!
- We don't use data in XML format anymore, we use JSON now.
- We have 3 most common ways to create and send request to server
  1.) xmlHTTPRequest (old way of doing)
  2.) fetch API (new way of doing)
  3.) axios (this is third party library)

---

- Imp `methods of xhr object` - onload, onerror, onreadystatechange (on state change of the HTTP request), status, readyState, response
- `HTTP Methods` - GET(read data), POST(create data), PUT(change data/override), PATCH(change small data), DELETE(delete data)
- Inspect -> Network -> ALL -> Requests -> Header(Request url, Request method, Status code, Response headers, Request headers) - Response(array of objects - JSON
- JSON - JavaScript Object Notation - `All keys should be in ""` - `keys can be string, array, object, null, integer` - `can't be method`.
- `xhr Ready State` - 0 (Unsent), 1 (Opened), 2 (Headers received), 3 (Loading), 4 (Done). `We get response at State 4`
- `Status Code` - 1xx (Informational response), 2xx (Successful), 3xx (Redirection), 4xx (Client Error), 5xx (Server Error)

---

# xmlHTTPRequest - XHR

```js
// 1. xhr requests on this URL
const URL = "https://jsonplaceholder.typicode.com/posts";

// 2. Create Object of XHR
const xhr = new XMLHttpRequest();

// 3. Configure request using xhr
// console.log(xhr.readyState); /// 0
xhr.open("GET", URL);
// console.log(xhr.readyState); /// 1

// 4. Function which continuously checks state of HTTP req - Seen by browser
xhr.onreadystatechange = function () {
  // console.log(xhr.readyState); /// 2 3 4
  if (xhr.readyState === 4) {
    // Get response now
    console.log(xhr); // xhr object
    const response = xhr.response; // response in form of string
    const data = JSON.parse(response); // parse string response into JSON
    console.log(typeof data); /// object // response in JSON
  }
};

// 5. Send request
xhr.send();
```

---

```js
// 1. xhr requests on this URL
const URL = "https://jsonplaceholder.typicode.com/posts";

// 2. Create Object of XHR
const xhr = new XMLHttpRequest();

// 3. Configure request using xhr
xhr.open("GET", URL);

// 4. Getting response when state reaches 4
xhr.onload = function () {
  const response = xhr.response;
  const data = JSON.parse(response);
  console.log(data);
};

// 5. Send request
xhr.send();
```

---

# Error Handling in AJAX

```js
const URL = "https://jsonplaceholder.typicode.com/posts";
const xhr = new XMLHttpRequest();
xhr.open("GET", URL);
xhr.onload = () => {
    if(xhr.status >= 200 && xhr.status < 300) {
        const data = JSON.parse(xhr.response);

// Get another response of object 4 only
        const id = data[3].id; // Get id of object 4
        const xhr2 = new XMLHttpRequest(); //1
        const URL2 = `${URL}/${id}` //2.
        console.log(URL2); /// https/template.com/posts/4
        xhr2.open("GET", URL2); //3.
        xhr2.onload = () => { //4.
            const data2 = JSON.parse(xhr2.response); // data of object 4
        xhr2.send();} // 5
        .
    // On getting error
    else{console.log("something went wrong");}
}
// 5. On getting error due to network failure
xhr.onerror = () => {
    console.log("Network error");
}
xhr.send();
```

---

# XHR Using Promise

```js
const URL = "https://jsonplaceholder.typicode.com/posts"; // 1.

function sendRequest(method, url) {
  return new Promise(function (resolve, reject) {
    const xhr = new XMLHttpRequest(); // 2.
    xhr.open(method, url); // 3.
    xhr.onload = function () {
      // 4.
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(xhr.response);
      } else {
        reject(new Error("Something Went wrong"));
      }
    };

    xhr.onerror = function () {
      // 5.
      reject(new Error("Something went wrong"));
    };

    xhr.send(); // 6.
  });
}
```

---

```js
sendRequest("GET", URL)
  .then((response) => {
    const data = JSON.parse(response);
    // console.log(data)
    return data; /// Response in JSON
  })
  .then((data) => {
    const id = data[3].id;
    return id;
  })
  .then((id) => {
    const url = `${URL}/${id}`;
    return sendRequest("GET", url);
  })
  .then((newResponse) => {
    const newData = JSON.parse(newResponse);
    console.log(newData);
  })
  .catch((error) => {
    console.log(error);
  });
```

---

# Fetch API

- `fetch` does everything here.
- It takes URL, it returns promise which resolves to give response -> response has json() function -> which also gives promise -> this resolves to gives json response.
- It only `rejects when there is network failure only`
- When to run catch -> check if response.ok = false -> throw error -> catch will work

---

# GET Method

```js
const URL = "https://jsonplaceholder.typicode.com/posts";

fetch(URL)
  .then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      throw new Error("Something went wrong!!!");
    }
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });
```

---

# POST Method

```js
const URL = "https://jsonplaceholder.typicode.com/postssss";
// copied from somewhere
fetch(URL, {
  method: "POST",
  body: JSON.stringify({
    title: "foo",
    body: "bar",
    userId: 1,
  }),
  headers: {
    "Content-type": "application/json; charset=UTF-8",
  },
})
  .then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      throw new Error("Something went wrong!!!");
    }
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log("inside catch");
    console.log(error);
  });
```

---

# Async - Await

- Function headed with async always give promise.
- await is used in place of then -> it waits until promise is resolved
- jo bhi promise return karega -> use await ahead of it

```js
// const getposts = async () => {}
async function getPosts() {
  const response = await fetch(URL);
  // if(!response.ok){
  //     throw new Error("Something went wrong")
  // }
  const data = await response.json();
  return data;
}

getPosts()
  .then((myData) => {
    console.log(myData);
  }) // response in json
  .catch((error) => {
    console.log(error);
  });
```

---

# Modules

- index.html

```html
<script src="./app.js" type="module" > // defer ki jarurat nhi - it already sets
```

- info.js

```js
// 1 way to export
export default const fname = "john";

export class Person{
    constructor(fname, lname, age){
        this.fname=fname;
        this.lname=lname;
        this.age=age;}
    info(){
        console.log(this.fname, this.lname, this.age)}
}
```

---

```js
// 2 way to export
export const age = 22;
const marks = 93;

// 3 way to export
export { marks };
```

- app.js

```js
// 1 way to import
import fname, { Person } from "info.js";
// 2 way to import
import { age } from "age.js";
// 3 way to import
import { marks as score } from "age.js"; // aliasing

console.log(fname, age, score);
const person = new Person("john", "doe", 22);
person.info;
```

- age.js

---

# Bye All The Best !!!

# Please remember everything that's written !

# Value the efforts !!!
