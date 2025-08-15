// arraymethod

// push()
// let arr = [1,2,3,4,5,6]
// console.log(arr);

// let ans=arr.push(7,"manya",true);
// console.log(arr);
// console.log(ans);

//pop()


// let ans = arr.pop();
// console.log(arr)
// console.log(ans)

// // splice
// arr.splice(2,4,"manya",true,8)
// console.log(arr)

//let 
// let a;
// a=10;

// // let a =20;//not possible
// a="manya"

// console.log(a);

//var

// var b;
// b=10;
// var b=20;
// b=true
// console.log(b);

// const

// const c=10;
// const c=20;
// c="manya"
// console.log(c)


//weekly type

// let a= 10;
// a="manya";
// a=true


//dynamically type


//synchronous

// single threaded


//hoisting

// console.log(a); 
// let a = 10;
// var b = 20;
// console.log(a);

//for-each() method

let arr=[2,4,6,8,10];
// rr.forEach(function(item,iandex){
//     console.log(item*2)
// })


// map() method
// let newarr=arr.map((item,index)=>{
//     console.log(item*2)
//     return(`${index}:${item*2}`)
// })
// console.log(arr)//orignal array
// console.log(newarr)//new array

//filter()method
 let newfilter=arr.filter((item,index)=>{
if(item>5){
    console.log(item)
;
return true;
}
return false;

})
console.log(newfilter);