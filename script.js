let box=document.querySelector(".box")
let btn=document.querySelector("button")
let h1=document.querySelector("h1")
btn.addEventListener("click",(first) => {
let red=Math.floor(Math.random()*255);
let green=Math.floor(Math.random()*255);
let blue=Math.floor(Math.random()*255);
box.style.backgroundColor=`rgb(${red},${green},${blue})`
h1.innerHTML=`rgb(${red},${green},${blue})`


 })