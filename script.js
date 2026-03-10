// Smooth scrolling

document.querySelectorAll(".nav-links a").forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
});

});

});


// Scroll reveal animation

function reveal(){

const reveals = document.querySelectorAll(".reveal");

for(let i=0;i<reveals.length;i++){

const windowHeight = window.innerHeight;

const revealTop = reveals[i].getBoundingClientRect().top;

const revealPoint = 120;

if(revealTop < windowHeight - revealPoint){

reveals[i].classList.add("active");

}

}

}

window.addEventListener("scroll", reveal);


// Typing animation

const text = "Front-End Developer";

const typing = document.querySelector(".typing");

let index = 0;

function typeEffect(){

if(index < text.length){

typing.textContent += text.charAt(index);

index++;

setTimeout(typeEffect,80);

}

}

window.onload = typeEffect;