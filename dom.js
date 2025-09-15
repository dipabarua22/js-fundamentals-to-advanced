// console.log("dom.js is connected!");


// let newHeading = document.createElement("h1");
// newHeading.innerHTML = "<i>hi. i am dipa</i>";
// newHeading.style.color = "red";
// newHeading.style.border = "2px solid blue";
// document.querySelector("body").prepend(newHeading);


// let par =document.querySelector("p");
// par.remove(); //for remove from html

// ----create a newbutton on js and print---
 let newBtn = document.createElement("button");
 newBtn.innerText = "click me!" ;

 newBtn.style.color ="black";
 newBtn.style.backgroundcolor ="red";

 document.querySelector("body").prepend(newBtn);
 //console.log(newBtn);

// let div = document.querySelector("div");
//  div.append(newBtn);  //div er last e button add korte chaile
//  div.prepend(newBtn);  //div work as node.so now btn will add of starting div
// div.before(newBtn); //add before div (outside of div)
// div.after(newBtn); //add after div.(outside of div)

// //p tag er bhitor add korte chaile
// // let p = document.querySelector("p");
// // p.after(newBtn);

