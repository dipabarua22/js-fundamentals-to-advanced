// 1-Display my name in the console
console.log("My Name is Dipa!");

//2-print the sum of two variables
let a = 33;
let b = 38;
let c = a+ b;
console.log ("sum of two variables", c );

//3- check the number even or odd
let number = 19;
if (number%2==0)
{
    console.log(number + " is even") ;
}
else{
    console.log(number + " is odd");
}

//4-Array of 3 colors and print

let colors = ["black","white","green"];
for (let i = 0; i < colors.length; i++)
    console.log(colors[i]);

//5- change text of and element
document.getElementById("demo").innerText = "welcome!";

//6- function greet to print hello
function greet(intro){
    console.log("hello," + intro);
}
greet("my name is Dipa");

//7- multiplication
for (let i = 1; i<=10;i++)
{
    console.log("5 * " + i + " = " + (5 * i));
}
//8- user input
// let age = prompt ("Enter the age");

// if(age >= 18)
// {
//     console.log("you are an Adult ");
// }
// else{
//     console.log("you are minor");
// }

// 9-three numbers and return the largest
// function largeNumber(a,b,c)
// {
//     return Math.max(a , b , c );
// }
// let a = 10;
// let b = 20;
// let c = 7;
// console.log("largest number is" ,largeNumber(a,b,c) );

// //10.loops 10 to 1
// for (i = 10 ; i >= 1 ; i--)
// {
//     console.log(i)
// }
// 11- take a string and return its length
// function length_of_string(str)
// {
// return str.length;
// }
// let string = prompt("enter a string");
// console.log( "length of ", length_of_string(string));

// 12-take an array and return large number
// function largeArray(arr)
// {
//     return Math.max(...arr);
// }
// const my_arr = [5,70,3,19,9,6];
// console.log("largest in array:", largeArray(my_arr));
// 13- sort an array of number in asc order
// function sortArr(arr)
// {
//     let x = [...arr];
//     for(let i = 0; i < x.length-1 ;i++)
//     {
//         for(let j = i+1 ; j <x.length ; j++)
//         {
//             if (x[i] > x[j])
//             {
//                 let temp = x[i];
//                 x[i]=x[j];
//                 x[j] =temp;
//             }
//         }
//     }
//     return x;
// }
// const array = [5,3,2,6,1,8,9];
// const sorted_array = sortArr(array);
// console.log(sorted_array);

//14-change the array to store the final price
// function price(arr,offer)
