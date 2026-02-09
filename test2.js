
// Rest and Spread
// Rest operator (...) - collects things, Think: "gather the leftovers"

//const [first, second, third] = (10, 20, 30);

// function sum(...numbers) {
//     return numbers.reduce((a, b) => a + b, 0);
// }
// console.log(sum(1, 2, 3, 4, 5));  // 10


// function show(a, ...b)      // REST
// {
//     console.log(a)
//      console.log(b)
// }
// show(10, 20, 30)


// // SPREAD means expands combining 2 arrays
// const arr1 = [10, 20, 30]
// const arr2 = [40, 50, 60]

// const finalArr = [...arr1, ...arr2]
// console.log(finalArr)


// here bake cake function defined with call to another function myCallBack which is defined as
// anonymous function and will be called in callback in setTimeout

function bakeCake(myCallBack)
{
    console.log("1. Cake is in Oven");
    setTimeout(() => {
        console.log("2. Cake is baked.");
        myCallBack();
    }, 2000)
}
bakeCake(() => {
    console.log("3. Now I can eat the cake ")
})



// ----------------- Promises --------------------

// use of Promise using then and catch

function bakeCake() {
    return new Promise((myResolve, myReject) => {
        console.log("1. Baking Cake");
        setTimeout(() => {
            let flag = true;       // try this by changing value
            if(flag)
                myResolve("2. Cake is ready");
            else
                myReject("2. Cake is burnt");
        }, 2000)
    });
}

bakeCake().then((msg) => {
    console.log(msg);
    console.log("3. Lets eat Cake");
}).catch((error) => {
    console.log(error);
    console.log("3. Have Pizza instead");
})


// WAP in JavaScript to check whether you can go to Kashmir or not based on available petrol, if petrol > 100L then you can go (using Promise)

let petrol = 90;

let tripToKashmir = new Promise((resolve, reject) => {
    if (petrol > 100) {
        resolve("You can go to Kashmir 🏔️");
    } else {
        reject("Not enough petrol to go to Kashmir");
    }
});

tripToKashmir
    .then(msg => console.log(msg))
    .catch(err => console.log(err));
