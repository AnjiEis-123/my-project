// creating an object
 /* const employee={
    caltax(){
        console.log("calculated amount is 10% high")
    },
    caltax1(){
        this.caltax()
    
    }
 }
employee.caltax1() */

// __proto__ keyword: it is a special proporty of java script obj that points to its prototype

/* const employee={
    caltax(){
        console.log("calculated amount is 10% high")
    }
   
 }
 const newEmp ={
    salary:50000,
    caltax(){
        console.log("calculated amount is 20% high")//if u give function in ur object then it will more prioratized than employee object    
    }
 }

 newEmp.__proto__=employee;

 newEmp.caltax() */

//  construtors: constructors are the special methods  where they will invoke at time of object creation for that we can pass arguments to the constructors so that we can print 
/* class mycar{
    constructor(model,mileage){
        console.log("creating a new object")
        this.carName=model
        this.carMileage=mileage
    }
    start(){
        console.log("start the car")
    }
    stop(){
        console.log("stop the car")
    }
}
let toyoto=new mycar("innova",33)
toyoto.stop()
let lexus=new mycar("RZ", 10) */

// Inheritance 
/* class person{
    constructor(){
        console.log("creating a object ")

    }
    eat(){
        console.log("eat")

    }
    walk(){
        console.log("walking")
    }
    work(){
        console.log('eat 5str do nothing')
    }
}
class engineer extends person{
    work(){
        console.log("coading, working on projects")
    }
}

class doctor extends person{
    work(){
        console.log("treats patiants")
    }
}


const anji=new engineer()
anji.eat()

const yeshwanth=new doctor()
yeshwanth.work() */

// super keyword

/* class person{
    constructor(){
        console.log("creating a object ")

    }
    eat(){
        console.log("eat")

    }
    walk(){
        console.log("walking")
    }
    work(){
        console.log('eat 5str do nothing')
    }
}
class engineer extends person{
    work(){
        console.log("coading, working on projects")
    }
}

class doctor extends person{
    work(){
        console.log("treats patiants")
    }
}


const anji=new engineer()
anji.eat()

const yeshwanth=new doctor()
yeshwanth.work() */


// asynchronous:due to synchronous programing some times important imp get blocked due to some previous instricutions 
// which causes delay in ui asynchronous code execution allows you to exicute next instrictions immiditly and doesnt block the flow

/* function myfunction(){
    console.log("hello")
}
setTimeout(myfunction,20004) */
/* 
let x = 1.23456;
let newX = x.toFixed(2);  */

let x = 1.23456;
let newX = x.toPrecision(2);    


let currentDateTime = new Date();
console.log(currentDateTime);