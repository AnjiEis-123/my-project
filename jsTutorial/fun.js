// functions
// function my_function(name,n){
//     console.log(name);
//     console.log(n)
// }
// my_function('anji',5)

// function my_function(name,n){
//   return (name+n)
// }
// let nameCount=my_function('anji',5)
// console.log(nameCount)


// foreach method
// arr=['anji','yeshwant','rishwanth']
// arr.forEach((element,idx,arr) => {
//     console.log(element.toUpperCase(),arr)
// });

// map method: it will return the values as a new array
let nums=[3,4,76,8,6,56]
// const square=nums.map((num)=>{
//     return num*num
// })
// console.log(square)

// filter method: it create a new array  of elements that give true for the condition

// const eveval=nums.filter((num)=>{
//     return num%2===0
// })
// console.log(eveval)

// reduce method
// const output=nums.reduce((res,cur)=>{
//         return res+cur
// })
// console.log(output)

// .print the largest number using reduce 
const lgNum=nums.reduce((res,prev)=>{
    return prev>res?prev:res
})
console.log(lgNum)