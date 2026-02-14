const message = `Happy Valentine's Day, My Dearest Ara 🤍

You know, I couldn't sleep last night because I kept thinking about what I wanted to say to you—but first, thank you for being in my life. It means so much to me. You've truly put my messy life back together. I'm grateful to have met you, my dear.

I may not be as romantic as others—but I'll try to express how I feel when I'm with you. I'm truly grateful to have you. Thank you for being with me, thank you for always listening to my lame jokes, thank you for always being gentle with me, and thank you for always keeping me company when I'm out at night.

One part of my life I never expected was meeting you, Ra—but it was also a stroke of luck I'll never forget. I'll always be lucky that fate brought me together with you.

In essence, thank you for still being alive and present in my life. You mean so much to me, Ra. ❤️`;

let i = 0;

function openEnvelope(){
    document.querySelector(".envelope").style.display="none";
    document.getElementById("letterBox").style.display="block";
    typeEffect();
}

function typeEffect(){
    if(i < message.length){
        document.getElementById("text").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeEffect, 12);
    }
}

/* FLOATING HEARTS */
const heartsContainer = document.querySelector(".hearts");

setInterval(()=>{
    const heart = document.createElement("span");
    heart.innerHTML="♥";
    heart.style.left=Math.random()*100+"vw";
    heart.style.animationDuration=(4+Math.random()*3)+"s";
    heartsContainer.appendChild(heart);
    setTimeout(()=>heart.remove(),7000);
},400);

/* SPARKLES */
const sparkles=document.querySelector(".sparkles");

setInterval(()=>{
    const star=document.createElement("span");
    star.style.left=Math.random()*100+"vw";
    star.style.animationDuration=(6+Math.random()*5)+"s";
    sparkles.appendChild(star);
    setTimeout(()=>star.remove(),10000);
},500);