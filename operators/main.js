// CONDITIONAL TERNARY OPERATORS
// SYNATAX=expression ? statement for true : statement associated with false;
/* let age= prompt("enter you age: ")
age= Number(age)

let validage=age>=18? "validage" :"not a validage";
console.log(validage)
 */

// switch  statements
/* let time=prompt("what the time now:  ")

switch (time){
    case "6:30":
        console.log("Wake up");
        break;
    case "9:00":
        console.log("go to office ")
        break;
    case "12:00":
        console.log("lunch time")
        break;
    case "4:00":
        console.log("go to home")
        break;
    default:
        console.log("stay there where you are ")
} */

// loops
// while loops 
/* let i=1
while (i<=10){
    console.log(i);
    i++
}
 */
/* 
let someArray = ["Mike", "Antal", "Marc", "Emir", "Louiza", "Jacky"];
let notFound = true;
while(notFound && someArray.length > 0){
    if (someArray[0]==="Louiza"){
        console.log("found her")
         notFound = false;

    }
    else{
        a=someArray.shift()
    }
} */


// do while loop
/* 
let number;
do {
 number = prompt("Please enter a number between 0 and 100: ");
} while (!(number >= 0 && number < 100));
 */

// for loop 
/* let arr = [];
for (let i = 0; i < 10; i++) {
 arr.push(i);
}
console.log(arr) */

/* let arrOfArrays = [];
for (let i = 0; i < 3; i++){
 arrOfArrays.push([]);
 for (let j = 0; j < 7; j++) {
 arrOfArrays[i].push(j);
 }
}
console.log(arrOfArrays) */

// loops with arrays

/* let name=['anji', 'rishwanth','yeshwanth','satish',]
for (let i=0; i<name.length; i++){
    console.log(name[i])
} */

// for of loop
/* let car = {
 model: "Golf",
 make: "Volkswagen",
 year: 1999,
 color: "black",
};

for (let keys of Object.keys(car)){
    console.log(keys)
} */
// for in loop : best for objects
/* let car = {
 model: "Golf",
 make: "Volkswagen",
 year: 1999,
 color: "black",
};
for (let prop in car){
 console.log(car[prop]);
} */


//  functions
// basic functions
// function sayHello() {
//  let you = prompt("What's your name? ");
//  console.log("Hello", you + "!");
// }
// sayHello()

// spread operator 
/* function myfunction(para1,...para2){
    console.log(para1,para2)
}
myfunction("hi","m anji","anji")
 */
/* 
function doOuterFunctionStuff(nr) {
 console.log("Outer function");
 doInnerFunctionStuff(nr);
 function doInnerFunctionStuff(x) {
 console.log(x + 7);
 console.log("I can access outer variables:", nr);
 }
}
doOuterFunctionStuff(2); */

// callback funcions:which means passing a function inside another function as a argument
/* function myfunction(){
    console.log("this data from myfunction")
}

function callback(myfun){
    myfun()
    console.log("this is callback function")
}

callback(myfunction) */

let val = 10;
function tester(val){
 val += 10;
 if(val < 100){
 return tester(val);
 }
 return val;
}
tester(val);
console.log(val)