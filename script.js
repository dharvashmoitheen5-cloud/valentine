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
