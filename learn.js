
//console.log("dipa");  //print on js
//----------vaiables(var,let,const)-------------

//let x = 5;
//let y = 2;
//let z = x + y;
//console.log(z);

// let cal = 5 + 2;
// console.log(cal);
// console.log(cal + 3);

//-----------error identify----------
//try {
   // const PI = 3.14159265389;
  //  PI=3.14;

//}
//catch (err) {
   // document.getElementById("demo").innerHTML = err;
//}

//-----------------------cartoperation---------------------------------
//camelcase------cart+Quality=cartQuality
//pascalcade-----CartQuality
//let cartQuality = 0;

//------------------comparison---------
//true
//false
//console.log(9 > 5);
//----value check kore .same hole true kore dae (==)
//console.log("3"==3);   //true
//---- & value and type check kore (===)
//console.log("3"===3);

//--------------if-else condition-------
// if(90 > 16){
//     console.log("eat")
// }
// else{
//     console.log("not eat")
// }

//------nested-if condition-----------
const age =15;
if (15>=16)
{
   console.log('eat');
}
else if(15>=14){
   console.log('almost eat');
}
else{
   console.log('not eat');
}
// //------------function------------
// function func(){
//     console.log("welcome");
//     console.log("welcome to mp");
// }
// func(); //function call

// function myFunc(msg)
// {
//     console.log(msg);
// }
// myFunc("js")

//----------2 number sum
function sum(x,y){ //parameter
     s = x+y;
    return s;
 }
 let val = sum(4,4); //arguement
 console.log(val);

 // -------------multiplication--------------
 function mul(a,b)
 {
     return a*b;
 }

//-------------inner/outer--------------
 let x = 5;
 function outer()
 {
     let x =10;

 function inner()
 {
     x = 15;
     let y = 20;
     console.log("Inner x:",x);
     console.log("Inner y:",y);
 }
 inner();
 console.log("Outer x :",x);
 }
 outer();
 console.log("Global x :",x);


