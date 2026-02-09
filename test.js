
// Object creation and simple this

const user = {
    name: "Aditi",
    age: 40,
    welcome: function()
    {
        console.log(`${this.name}, welcome to ES6`)
        console.log(this)
    }
};
user.welcome()
user.name = "Test"
user.welcome()
console.log(this.name)

const employee = {
    name: "Aditi",
    salary: 90000,
    date: 25-8-2025,
    display: function()
    {
        console.log(`${this.name}, An Employee of KIET`)
        console.log(this)
    }
};
employee.display()
employee.name = "Arushi"
employee.display()
console.log(this.name)


// -----------
function outer() {
    let x = 10;
    function inner() {
        console.log("inner ", x);
    }
    inner();
    console.log("outer ", x);
}
outer();


// inner() does not have x, JavaScript checks its lexical parent(outer),
// Finds x = 10 and prints it

function outer() {
    let x = 10;
    console.log("outer ", x);
}
function inner() {
    console.log("inner ", x);    //error
}
outer()
inner()


let a = 5;
function outer() {
    let b = 10;
    function inner() {
        let c = 15;
        console.log(a, b, c);
    }
    inner();
}
outer();


//Lexical this using normal function
// Lexical this works with arrow but here we have not used
// let abc = {
//     name: "Aditi",
//     outer: function()
//     {
//         console.log("Here in log", this.name),
//         function inner()
//         {
//             console.log("in inner", this.name)
//         }
//         inner();      // Error as this in normal function does not take the near by context value
//     }
// }
// abc.outer()


// ----------------IMPORTANT--------------------
// Lexical this using arrow
let abc = {
    name: "Aditi", 
    outer: function()
    {
        console.log("Here in log", this.name),
        inner = () =>
        {
            console.log("in inner", this.name);
        }
        inner();     // Will work as arror( => ) function has the near by context this
    }
}
abc.outer()


// ------------- Destructing of array ----------------

let numbers = [10, 20, 30];
//console.log("KIET", numbers[1]) 
let [k,b,c] = numbers;
console.log("k = ", k);
console.log(b);
console.log(c);

// Extra array values are ignored.
let values = [1,2,3];
let[x,y] = values;
console.log("x = ", x);
console.log("y = ", y);

// Swapping
let p = 5;
let q = 10;
[p,q] = [q,p];
console.log("p = ", p);
console.log("q = ", q);


const arr = [10, 20, 30]
const[m,n,o,d] = arr
const[x1,...y1] = arr 

console.log(m,n,o,d)
console.log(y1)



// ------------- Destructing of object ----------------
// Object clone == to learn about the changing values in object

let myObj = {
    name : "Aditi",
    age : 19,
    key : "xyz"
}

let duplicate = {...myObj, key : "abc"};      // Default values
// let duplicate = (({ name }) => ({ name, key: "abc" }))(myObj);    // ...myObj includes all, but if we want only name
// let duplicate = {...myObj.name};

duplicate['Address'] = "GZB"

console.log("myObj : " , myObj)
console.log("Duplicate : " , duplicate)


let myObj1 = {
    name: Aditi,
    age: 19,
    key: "xyz"
}
myObj1.name = "Aditi";
let {name, age: CurrentAge} = myObj1;
console.log(name)
console.log(CurrentAge)


function show({name, age})   // directly getting variable names from object passing
{
    console.log(name, age)
    console.log(`My name is ${name} and age is ${age}`);  // Template literals

    console.log(`My name is
        ${name}
        and age is ${age}`);
}
show(myObj)