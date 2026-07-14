// Floating Hearts

const heartContainer = document.querySelector(".floating-hearts");

const emojis = [
"💖",
"💕",
"💗",
"💞",
"🌸",
"✨",
"🎀",
"🤍"
];

setInterval(() => {

const heart = document.createElement("div");

heart.className = "heart";

heart.innerHTML =
emojis[Math.floor(Math.random()*emojis.length)];

heart.style.left = Math.random()*100 + "vw";

heart.style.fontSize =
(18 + Math.random()*22) + "px";

heart.style.animationDuration =
(5 + Math.random()*4) + "s";

heartContainer.appendChild(heart);

setTimeout(() => {

heart.remove();

},9000);

},350);


// -----------------------------

// Surprise Button

const button =
document.getElementById("confettiBtn");

button.addEventListener("click",()=>{

button.innerHTML="YAYYY!! 💖";

confettiExplosion();

setTimeout(()=>{

function showPopup(){
    document.getElementById("birthdayPopup").style.display="flex";
}

function closePopup(){
    document.getElementById("birthdayPopup").style.display="none";
}

},900);

});


// -----------------------------

// Confetti

function confettiExplosion(){

const colors=[
"#ff5b93",
"#ff8db8",
"#ffc2d9",
"#ffffff",
"#ffe27a"
];

for(let i=0;i<180;i++){

const confetti=document.createElement("div");

confetti.style.position="fixed";
confetti.style.width="10px";
confetti.style.height="10px";
confetti.style.background=
colors[Math.floor(Math.random()*colors.length)];

confetti.style.left=
Math.random()*100+"vw";

confetti.style.top="-20px";

confetti.style.borderRadius=
Math.random()>0.5 ? "50%" : "2px";

confetti.style.pointerEvents="none";

confetti.style.zIndex="9999";

confetti.style.transform=
`rotate(${Math.random()*360}deg)`;

const duration=3+Math.random()*2;

confetti.animate(

[
{
transform:"translateY(0) rotate(0deg)",
opacity:1
},
{
transform:`translateY(${window.innerHeight+80}px)
rotate(${720+Math.random()*720}deg)`,
opacity:0
}
],

{
duration:duration*1000,
easing:"ease-out"
}

);

document.body.appendChild(confetti);

setTimeout(()=>{

confetti.remove();

},duration*1000);

}

}


// -----------------------------

// Photo Hover

const photos =
document.querySelectorAll(".photo");

photos.forEach(photo=>{

photo.addEventListener("click",()=>{

photo.animate(

[
{transform:"scale(1)"},
{transform:"scale(1.12)"},
{transform:"scale(1)"}
],

{
duration:500
}

);

});

});


// -----------------------------

// Teddy & Cat Bounce

const teddy=document.querySelector(".teddy");
const cat=document.querySelector(".cat");

setInterval(()=>{

teddy.animate(

[
{transform:"translateY(0px)"},
{transform:"translateY(-12px)"},
{transform:"translateY(0px)"}
],

{
duration:700
}

);

cat.animate(

[
{transform:"translateY(0px)"},
{transform:"translateY(-12px)"},
{transform:"translateY(0px)"}
],

{
duration:700
}

);

},2500);


// -----------------------------

// Welcome Animation

window.onload=()=>{

document.body.animate(

[
{
opacity:0,
transform:"scale(.98)"
},
{
opacity:1,
transform:"scale(1)"
}
],

{
duration:900,
fill:"forwards"
}

);

};