var x = 10;
var x = 20;    // RE - DECLARATION allowed... FUNCTION SCOPE
x = 30;        // RE - ASSIGNMENT allowed
console.log(x);


let y = 10;
// let y = 20;   // RE - DECLARATION NOT allowed... BLOCK SCOPE
y = 30;          // RE - ASSIGNMENT allowed
console.log(y);


const pi = 3.14;
//pi = 3.14159;      // This will cause an error.... RE - ASSIGNMENT TO CONSTANT VARIABLE... BLOCK SCOPE
console.log(pi);

const arr = [10, 20, 30];
arr.push(40);
arr[4] = 50;
console.log(arr);


var user = "John Doe";
function showUser() {
    console.log("User is displayed", user);
}

showUser();

//Anonymous and arrow functions
//IIFE - Immediately Invoked Function Expression
(function() {
    var msg = "Test";
    console.log(msg);
    // var user = "Jane Smith";
    // showUser();
})
();

(() => {
    const msg = "Test";
    console.log(msg);
    // var user = "Jane Smith";
    // showUser();
})
();


// Sloppy and strict mode meaning


// Anonymous Function
let show1 = function() {
    console.log("Anonymous function")
}

// single line anonymous function
let show2 = () => console.log("Single line arrow function")
let add = (a, b) => a + b;
// let y2 = add(10, 20);
// console.log(y2);

// multiple line anonymous function
let sum = (a, b = 50) => {
    let result = 0;
}

show1();
show2();
console.log(add(10, 20));
console.log(add(30, 70));
console.log(sum(10));

// // Object functions
// let person = () => ({Name: "Test"})
// console.log(person());

// Create a Student class with attributes and find the 4th highest marks (to deliberately use var, let, const, anonymous function, arrow function, IIFE, strict mode etc)
class Student {
    constructor(name, marks) { 
        this.name = name;
        this.marks = marks;
    }   
}

const s1 = new Student("Alice", 85);
const s2 = new Student("Bob", 92);
const s3 = new Student("Charlie", 78);
const s4 = new Student("David", 88);
const s5 = new Student("Eve", 95);
const s6 = new Student("Frank", 80);

let students = [s1, s2, s3, s4, s5, s6];

students.sort((a, b) => b.marks - a.marks);

let fourthHighest = students[3];

console.log(fourthHighest.name, fourthHighest.marks);


//                                           Find odd and even
// --- WITH ARROW FUNCTION ---
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
numbers.forEach(num => {
    if (num % 2 === 0) {
        console.log(num + " is even");
    }
    else {
        console.log(num + " is odd");
    }
});

// --- WITH ANONYMOUS FUNCTION ---
let number = [1,2,3,4,5,6,7,8,9,10];

number.forEach(function(num) {
    if (num % 2 === 0) {
        console.log(num + " is even");
    } 
    else {
        console.log(num + " is odd");
    }
});


//                          Greatest between two numbers
let greaterTwo = function(a, b) {
    return (a > b) ? a : b;
};

console.log(greaterTwo(10, 25));

//                          Greatest between three numbers
let greaterThree = function(a, b, c) {
    return (a > b && a > c) ? a : (b > c) ? b : c;
};

console.log(greaterTwo(10, 25, 65));

                            // calculator using switch