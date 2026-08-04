// ==========================
// HEADER SCROLL
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

if(window.scrollY > 50){

header.style.background="rgba(5,10,20,.95)";
header.style.padding="15px 8%";
header.style.boxShadow="0 10px 30px rgba(0,0,0,.35)";

}

else{

header.style.background="rgba(8,19,31,.75)";
header.style.padding="20px 8%";
header.style.boxShadow="none";

}

});

// ==========================
// HERO BACKGROUND SLIDER
// ==========================

const hero=document.querySelector(".hero");

const images=[

"images/hero/hero1.jpg",
"images/hero/hero2.jpg",
"images/hero/hero3.jpg",
"images/hero/hero4.jpg",
"images/hero/hero5.jpg"

];

let current=0;

setInterval(()=>{

current++;

if(current>=images.length){

current=0;

}

hero.style.backgroundImage=`url(${images[current]})`;

},5000);

// ==========================
// SCROLL ANIMATION
// ==========================

const cards=document.querySelectorAll(

".serviceCard,.hotelCard,.tourCard,.packageCard,.transferCard,.reviewCard,.whyCard,.statBox"

);

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(70px)";
card.style.transition=".7s";

observer.observe(card);

});

// ==========================
// COUNTER
// ==========================

const numbers=document.querySelectorAll(".statBox h2");

numbers.forEach(number=>{

const target=number.innerText;

const final=parseInt(target);

if(isNaN(final)) return;

let count=0;

const timer=setInterval(()=>{

count++;

number.innerText=count+"+";

if(count>=final){

number.innerText=target;

clearInterval(timer);

}

},25);

});

// ==========================
// SCROLL TO TOP BUTTON
// ==========================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="30px";
topBtn.style.bottom="110px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.background="#D4AF37";
topBtn.style.color="#111";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.zIndex="99999";
topBtn.style.transition=".3s";

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// ==========================
// CONSOLE
// ==========================

console.log("Nexora Travel Loaded Successfully");
window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").classList.add("hide");

},1200);

});
const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link => {

const href = link.getAttribute("href");

if(href === currentPage){

link.classList.add("active");

}

});

const reveals=document.querySelectorAll(".reveal");




