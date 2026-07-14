// Buttons
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const successScreen = document.getElementById("successScreen");
const nextPage = document.getElementById("nextPage");

// Funny messages
const messages = [
    "Oops! 😂",
    "Nice try 😜",
    "Nope! 💖",
    "You can't escape! 🐱",
    "Click YES 😎",
    "Wrong button 😂",
    "Hehe 🤭",
    "Still no? 🥺"
];

let count = 0;

// Initial position
noBtn.style.left = "220px";
noBtn.style.top = "20px";

// Move NO button
function moveButton() {

    const maxX = window.innerWidth - noBtn.offsetWidth - 40;
    const maxY = window.innerHeight - noBtn.offsetHeight - 40;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    noBtn.innerText = messages[count % messages.length];

    count++;
}

// Desktop
noBtn.addEventListener("mouseover", moveButton);

// Mobile
noBtn.addEventListener("touchstart", function(e){
    e.preventDefault();
    moveButton();
});

// YES button
yesBtn.addEventListener("click", () => {

    successScreen.classList.remove("hidden");

});

// Next page
nextPage.addEventListener("click", () => {

    window.location.href = "page4.html";

});

// Hearts Animation
const hearts = document.querySelector(".hearts");

setInterval(() => {

    const heart = document.createElement("span");

    heart.innerHTML = ["💖","💗","💕","💞","🌸","✨"][Math.floor(Math.random()*6)];

    heart.style.position = "fixed";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.top = "-30px";
    heart.style.fontSize = (20 + Math.random()*20) + "px";
    heart.style.pointerEvents = "none";
    heart.style.animation = "fall 6s linear forwards";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    },6000);

},400);

// Falling animation
const style = document.createElement("style");

style.innerHTML = `
@keyframes fall{
0%{
transform:translateY(-30px) rotate(0deg);
opacity:1;
}
100%{
transform:translateY(110vh) rotate(360deg);
opacity:0;
}
}
`;

document.head.appendChild(style);