const text = `Hey Bestie! 💕

Before we continue...

I just want to remind you that you are one of the sweetest people I've ever met.

Thank you for every laugh, every late-night chat, every memory, and for always being there.

Now let's continue to your little surprise... 🎁💖`;

const typingText = document.getElementById("typingText");
const nextBtn = document.getElementById("nextBtn");

let i = 0;

function typeWriter(){

if(i < text.length){

typingText.innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter,40);

}
else{

nextBtn.style.display="inline-block";

}

}

typeWriter();

nextBtn.addEventListener("click",()=>{

window.location.href="page3.html";

});