// hof

// function a(b){
//     console.log("i am inside function a ")
//     b();

// }
// case1
// function b(){
//     console.log(" i am inside function b")
// }
// a(b)

//a(function b){
//     console.log(" i am inside function b")
//}

//cas2
function a(){
    console.log("i am function a");

    function b(){
        console.log("i am function b")
    }
    return b;
}
let ans=a();

console.log(ans())