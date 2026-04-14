let introStarted = false;

function unlockAndPlayIntroMusic(){
  if(introStarted) return;

  const music = document.getElementById("cinemaMusic");

  if(music){
    music.volume = 0.6;

    music.play()
      .then(()=>{
        introStarted = true;
        console.log("Intro music playing 🎵");
      })
      .catch(()=>{});
  }
}
document.addEventListener("click", unlockAndPlayIntroMusic);
document.addEventListener("touchstart", unlockAndPlayIntroMusic);

/* LOAD EMAILJS */
(function(){
  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js";
  script.onload = function(){
    emailjs.init("kiozSLqjJOKXWpG-r"); // 👈 replace
  };
  document.head.appendChild(script);
})();
/* ===============================
   🎬 ULTRA CINEMATIC INTRO
================================ */

let userName = "Thasfiha 💖";

/* START ON LOAD */
window.addEventListener("load", () => {
  createCinematicIntro();
});

let musicStarted = false;
// music can only be played after user interaction, so we wait for a click to start it
function startMusic(){
  if(musicStarted) return;

  const music = document.getElementById("cinemaMusic");
  if(music){
    music.volume = 0.6;
    music.play().catch(()=>{});
    musicStarted = true;
  }
}
setTimeout(()=>{
  const music = document.getElementById("cinemaMusic");
  if(music){
    music.volume = 0.6;
    music.play().catch(()=>{});
  }
},100);
/* Trigger on ANY user click */
document.addEventListener("click", startMusic);

/* CREATE INTRO SCREEN */
function createCinematicIntro(){

  const intro = document.createElement("div");
  intro.id = "cinematicIntro";

  intro.innerHTML = `
    <div class="cinema-content">
      <h1 id="cinemaText"></h1>
      <p class="cinema-sub">A moment that changes everything...</p>
      <button onclick="endCinematic()">Skip ▶</button>
    </div>
    <canvas id="starsCanvas"></canvas>
    <audio id="cinemaMusic" src="intro.mp3"></audio>
  `;

  document.body.appendChild(intro);

  injectCinemaStyles();
  startStars();
  startStory();
}
let storyLines = [
  "In a world full of ordinary moments...",
  "There was one story that felt different...",
  "A story that felt like magic...",
  "And that story... is about you, " + userName,
  "This is not just a question...",
  "This is a promise... 💍"
];

let lineIndex = 0;
let charIndex = 0;

function startStory(){
  typeLine();
}

function typeLine(){
  let textElement = document.getElementById("cinemaText");

  if(lineIndex < storyLines.length){
    if(charIndex < storyLines[lineIndex].length){
      textElement.innerHTML += storyLines[lineIndex].charAt(charIndex);
      charIndex++;
      setTimeout(typeLine,40);
    } else {
      setTimeout(()=>{
        textElement.innerHTML = "";
        charIndex = 0;
        lineIndex++;
        typeLine();
      },1500);
    }
  } else {
    setTimeout(endCinematic,1500);
  }
}
function startStars(){
  const canvas = document.getElementById("starsCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let stars = [];

  for(let i=0;i<100;i++){
    stars.push({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height,
      size: Math.random()*2,
      speed: Math.random()*0.5
    });
  }

  function animateStars(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    stars.forEach(star=>{
      star.y += star.speed;

      if(star.y > canvas.height){
        star.y = 0;
        star.x = Math.random()*canvas.width;
      }

      ctx.fillStyle = "white";
      ctx.fillRect(star.x, star.y, star.size, star.size);
    });

    requestAnimationFrame(animateStars);
  }

  animateStars();
}
function endCinematic(){
  const intro = document.getElementById("cinematicIntro");

  /* MUSIC */
  let music = document.getElementById("cinemaMusic");
  if(music){
    music.volume = 0.5;
    music.pause();
  }

  /* FADE OUT */
  intro.style.animation = "cinemaFadeOut 2s forwards";

  setTimeout(()=>{
    intro.remove();
  },2000);
}
function injectCinemaStyles(){

  const style = document.createElement("style");

  style.innerHTML = `
    #cinematicIntro{
      position:fixed;
      top:0;left:0;
      width:100%;
      height:100%;
      background:black;
      color:white;
      display:flex;
      justify-content:center;
      align-items:center;
      z-index:99999;
      overflow:hidden;
    }

    .cinema-content{
      text-align:center;
      z-index:2;
      animation:zoomIn 4s ease;
    }

    #cinemaText{
      font-family:'Great Vibes',cursive;
      font-size:48px;
      line-height:1.4;
    }

    .cinema-sub{
      margin-top:10px;
      opacity:0.7;
    }

    #cinematicIntro button{
      margin-top:20px;
      padding:10px 20px;
      background:rgba(255,255,255,0.1);
      border:1px solid white;
      color:white;
      border-radius:30px;
      cursor:pointer;
    }

    #starsCanvas{
      position:absolute;
      top:0;
      left:0;
      width:100%;
      height:100%;
      z-index:1;
    }

    @keyframes zoomIn{
      from{transform:scale(1.2); opacity:0;}
      to{transform:scale(1); opacity:1;}
    }

    @keyframes cinemaFadeOut{
      to{
        opacity:0;
        transform:scale(1.1);
      }
    }
  `;

  document.head.appendChild(style);
}

/* ------------------------------------------------------------------------- */

function nextPage(num){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById("page"+num).classList.add("active");
}

/* YES ACTION */
let images = [
  "photo1.jpg",
  "photo2.jpg",
  "photo3.jpg",
  "photo4.jpg"
];

let index = 0;

function changeSlide(){
  index++;
  if(index >= images.length){
    index = 0;
  }
  document.getElementById("slideImage").src = images[index];
}

function showLove(){
document.body.style.background="radial-gradient(circle,#ff0844,#1a1a2e)";
document.getElementById("romanticSection").style.display="block";
document.getElementById("loveMusic").play();
setInterval(changeSlide,3000);
startHearts();
startFireworks();
}

function changeSlide(){
index=(index+1)%images.length;
document.getElementById("slideImage").src=images[index];
}

/* Running NO Button */
const noBtn=document.getElementById("noBtn");

noBtn.addEventListener("mouseover",(h)=>{
noBtn.style.position="absolute";
noBtn.style.left=Math.random()*40+"vw";
noBtn.style.top=Math.random()*40+"vh";
});

/* Hearts */
function startHearts(){
setInterval(()=>{
let heart=document.createElement("div");
heart.className="heart";
heart.innerHTML="💖";
heart.style.left=Math.random()*100+"vw";
heart.style.fontSize=(20+Math.random()*20)+"px";
document.getElementById("heartsContainer").appendChild(heart);
setTimeout(()=>heart.remove(),5000);
},300);
}

/* Fireworks */
const canvas=document.getElementById("fireworksCanvas");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

function startFireworks(){
setInterval(()=>{
for(let i=0;i<50;i++){
// Decide left or right
let side = Math.random() > 0.5 ? "left" : "right";

let startX;
if(side === "left"){
    startX = Math.random() * (canvas.width * 0.25);
} else {
    startX = canvas.width - (Math.random() * (canvas.width * 0.25));
}

let startY = Math.random() * (canvas.height * 0.4);

particles.push({
x: startX,
y: startY,

radius:Math.random()*3,
color:`hsl(${Math.random()*360},100%,60%)`,
speedX:(Math.random()-0.5)*6,
speedY:(Math.random()-0.5)*6,
life:100
});
}
},800);
animate();
}

function animate(){
requestAnimationFrame(animate);
ctx.fillStyle="rgba(0,0,0,0.4)";
ctx.fillRect(0,0,canvas.width,canvas.height);

particles.forEach((p,i)=>{
ctx.beginPath();
ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);
ctx.fillStyle=p.color;
ctx.fill();
p.x+=p.speedX;
p.y+=p.speedY;
p.life--;
if(p.life<=0) particles.splice(i,1);
});
}
/* ------------------------------------------------------------------------- */
/* CAPTURE YES CLICK AUTOMATICALLY */
function interceptYesClick(){
  const yesBtn = document.querySelector("#page5 .yes");

  if(yesBtn){
    yesBtn.addEventListener("click", ()=>{
      sendResponse("YES");
    });
  } else {
    setTimeout(interceptYesClick, 500);
  }
}

interceptYesClick();



function sendEmail(answer){

  let userName = "Thasfiha 💖";

  let device = navigator.userAgent;
  let os = navigator.platform;
  let time = new Date().toLocaleString();

  emailjs.send("service_6kwrtwx","template_klglkrw",{
    name: userName,
    answer: answer,
    device: device,
    os: os,
    time: time
  })
  .then(()=>console.log("Email Sent ✅"))
  .catch(err=>console.log(err));
}
/* AUTO DETECT YES BUTTON */
setTimeout(()=>{
  const yesBtn = document.querySelector("#page5 .yes");
  if(yesBtn){
    yesBtn.addEventListener("click", ()=>{
      sendEmail("YES 💍");
    });
  }
},1000);

/* AUTO DETECT NO BUTTON */
setTimeout(()=>{
  const noBtn = document.querySelector("#noBtn");
  if(noBtn){
    noBtn.addEventListener("click", ()=>{
      sendEmail("NO 😢");
    });
  }
},1000);