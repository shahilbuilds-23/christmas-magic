const $ = (id) => document.getElementById(id);
const canvas = $("sky"), ctx = canvas.getContext("2d");
let w, h, stars = [], flakes = [], raf;
function resize(){
  w = canvas.width = innerWidth * devicePixelRatio;
  h = canvas.height = innerHeight * devicePixelRatio;
  canvas.style.width = innerWidth+"px"; canvas.style.height = innerHeight+"px";
  stars = Array.from({length:Math.min(180,Math.floor(innerWidth/5))},()=>({x:Math.random()*w,y:Math.random()*h*.78,r:Math.random()*1.5+.3,a:Math.random()*.7+.2,p:Math.random()*6}));
  flakes = Array.from({length:Math.min(150,Math.floor(innerWidth/7))},()=>({x:Math.random()*w,y:Math.random()*h,s:Math.random()*2.2+.5,v:Math.random()*1.1+.35,d:Math.random()*1.2}));
}
function draw(t=0){
  ctx.clearRect(0,0,w,h);
  for(const s of stars){ctx.globalAlpha=s.a*(.65+.35*Math.sin(t*.001+s.p));ctx.fillStyle="#fff5df";ctx.beginPath();ctx.arc(s.x,s.y,s.r*devicePixelRatio,0,Math.PI*2);ctx.fill()}
  ctx.globalAlpha=1;ctx.fillStyle="#edf6ff";
  for(const f of flakes){ctx.globalAlpha=.35+f.s/4;ctx.beginPath();ctx.arc(f.x,f.y,f.s*devicePixelRatio,0,Math.PI*2);ctx.fill();f.y+=f.v*devicePixelRatio;f.x+=Math.sin(t*.0005+f.d)*.35*devicePixelRatio;if(f.y>h+5){f.y=-5;f.x=Math.random()*w}}
  ctx.globalAlpha=1;raf=requestAnimationFrame(draw);
}
addEventListener("resize",resize);resize();draw();

let audioCtx, master, musicOn=false, musicTimer;
function startMusic(){
  if(musicOn)return;
  audioCtx = audioCtx || new (window.AudioContext||window.webkitAudioContext)();
  audioCtx.resume(); master=audioCtx.createGain();master.gain.value=.12;master.connect(audioCtx.destination);
  const notes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46];
  let i=0;
  const play=()=>{
    if(!musicOn)return;
    const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
    osc.type="sine";osc.frequency.value=notes[i++%notes.length];
    gain.gain.setValueAtTime(.0001,audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.18,audioCtx.currentTime+.08);
    gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+1.1);
    osc.connect(gain);gain.connect(master);osc.start();osc.stop(audioCtx.currentTime+1.15);
    musicTimer=setTimeout(play,620);
  };musicOn=true;play();
}
function stopMusic(){musicOn=false;clearTimeout(musicTimer);if(master)master.gain.setTargetAtTime(.0001,audioCtx.currentTime,.15)}
$("soundBtn").addEventListener("click",()=>{
  if(musicOn){stopMusic();$("soundBtn").querySelector("span").textContent="Sound off"}
  else{startMusic();$("soundBtn").querySelector("span").textContent="Sound on"}
});
const intro=$("intro"),flight=$("flight"),giftWrap=$("giftWrap"),gift=$("gift"),letter=$("letter");
$("beginBtn").addEventListener("click",()=>{
  startMusic();intro.style.opacity="0";intro.style.transform="translate(-50%,-18px)";
  setTimeout(()=>{intro.style.display="none";flight.classList.add("go")},700);
  setTimeout(()=>giftWrap.classList.add("show"),3600);
});
gift.addEventListener("click",()=>{
  gift.classList.add("open");
  setTimeout(()=>{giftWrap.classList.remove("show");letter.classList.add("show")},900);
});
$("secretBtn").addEventListener("click",()=>{
  $("secret").classList.toggle("reveal");
  $("secretBtn").innerHTML=$("secret").classList.contains("reveal")?"Keep this close to your heart <span>✦</span>":"There’s one more thing… <span>↓</span>";
});
$("replayBtn").addEventListener("click",()=>{
  letter.classList.remove("show");gift.classList.remove("open");giftWrap.classList.remove("show");
  intro.style.display="block";intro.style.opacity="1";intro.style.transform="translateX(-50%)";
  flight.classList.remove("go");void flight.offsetWidth;
});
