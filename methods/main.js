// math methods

/* console.log("hi")

let lst=(2,4,5,7,8,4,4,4,43)
max_val=Math.max(lst)
console.log(max_val) */

/* let lst=(2,4,5,7,8,4,4,4,43)
min_val=Math.min(lst)
console.log(min_val) */

// finding square root
/* 
    let result=Math.sqrt(42)
    console.log(result) */

// finding power of two numbers
/* let result=Math.pow(5,2)
console.log(result) */

// Turning decimals into integers using math methods

/* let decNum1=13.85958
let decNum2=3.234424
console.log(Math.round(decNum1))
console.log(Math.round(decNum2)) */

// so ceil will give you next number if we have even 1 after point
/* let decNum1=13.85958
let decNum2=3.234424
console.log(Math.ceil(decNum1))
console.log(Math.ceil(decNum2)) */

// floor method :it will totally oposite to ceil method it will remove numbers after decimal point
/* 
let decNum1=13.85958
let decNum2=3.234424
console.log(Math.floor(decNum1))
console.log(Math.floor(decNum2)) */

// DATE METHODS

// Creating dates

/* let nowdate=Date.now()
console.log(nowdate) */

let d = new Date();
console.log("Day of week:", d.getDay());
console.log("Day of month:", d.getDate());
console.log("Month:", d.getMonth());
console.log("Year:", d.getFullYear());
console.log("Seconds:", d.getSeconds());
console.log("Milliseconds:", d.getMilliseconds());
console.log("Time:", d.getTime());

console.log(d.toDateString());

