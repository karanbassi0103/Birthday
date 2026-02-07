let music = new Audio("media/music.mp3");
music.loop = true;

function toggleMusic(){ 
  if(music.paused) music.play(); 
  else music.pause();
}

/* Heart trail on click */
function spawnHeart(e){
  const heart = document.createElement('div');
  heart.className='heart';
  heart.style.left = e.clientX+'px';
  heart.style.top = e.clientY+'px';
  heart.innerText='💖';
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),2000);
}

/* Confetti */
function createConfetti(num=100){
  for(let i=0;i<num;i++){
    const c=document.createElement('div');
    c.style.position='absolute';
    c.style.width='10px';
    c.style.height='10px';
    c.style.background=`hsl(${Math.random()*360},100%,50%)`;
    c.style.top=Math.random()*window.innerHeight+'px';
    c.style.left=Math.random()*window.innerWidth+'px';
    c.style.borderRadius='50%';
    c.style.opacity=0.7;
    document.body.appendChild(c);
    animateConfetti(c);
  }
}

function animateConfetti(c){
  let x = parseFloat(c.style.left);
  let y = parseFloat(c.style.top);
  const speedX=(Math.random()-0.5)*2;
  const speedY=1+Math.random()*3;
  function frame(){
    y+=speedY; x+=speedX;
    c.style.top=y+'px';
    c.style.left=x+'px';
    if(y>window.innerHeight){ y=-10; x=Math.random()*window.innerWidth;}
    requestAnimationFrame(frame);
  }
  frame();
}

/* Countdown */
function startCountdown(dateStr,id){
  const count = document.getElementById(id);
  const target = new Date(dateStr).getTime();
  function update(){
    const now = new Date().getTime();
    const diff = target-now;
    if(diff<=0){ count.innerText="Happy Birthday, Aditi! 🎉"; return;}
    const d=Math.floor(diff/(1000*60*60*24));
    const h=Math.floor((diff%(1000*60*60*24))/(1000*60*60));
    const m=Math.floor((diff%(1000*60*60))/(1000*60));
    const s=Math.floor((diff%(1000*60))/1000);
    count.innerText=`${d}d ${h}h ${m}m ${s}s`;
    setTimeout(update,1000);
  }
  update();
}

/* Messages rotation */
function startMessages(id,arr){
  let i=0;
  const el=document.getElementById(id);
  function rotate(){
    el.innerText=arr[i];
    i=(i+1)%arr.length;
    setTimeout(rotate,3000);
  }
  rotate();
}
