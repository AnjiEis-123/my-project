
/* 
setTimeout(()=>{
        console.log("hi hello")
},2000) */

// callback functions
/* function sum(a,b){
    console.log(a+b)

}
function calculate(a,b,calSum){
        calSum(a,b)
}

// calculate(2,3,sum)
// give setimeout to this call backfunction

setTimeout(calculate(2,3,sum),4000) */

function getData(dataId,getNextData){
    setTimeout(
    ()=>{console.log("data",dataId);
        if(getNextData){
        getNextData()

        };
    },3000)

}
getData(5,()=>{
    getData(10)
})

