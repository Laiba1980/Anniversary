var music=new Audio('song.mp4');
music.loop=true;
music.volume=0.6;
// ✏️ Yahan photos, quotes aur naam badlein
var IMGS=["images/1.jpg","images/2.jpg","images/3.jpg","images/4.jpg","images/5.jpg","images/6.jpg","images/7.jpg"];
var CFG={
  quotes:[
    ["The moment I saw you, my heart already knew.","FIRST GLANCE"],
    ["In your eyes, I found my forever.","WHERE IT BEGAN"],
    ["You are the reason behind my brightest smile.","MY HAPPINESS"],
    ["Under a sky full of lights, you are still my brightest star.","MY STAR"],
    ["Your smile is my favorite place to call home.","MY HOME"],
    ["Hand in hand, heart to heart, forever.","FOREVER"]
  ],
  title:"Happy Anniversary, My Love 💍",
  msg:"Thank you for every smile, every memory, and every moment. I would choose you today, tomorrow, and always. ❤️",
  sign:"Forever yours"
};

var app=document.getElementById('app'),
    dots=document.getElementById('dots'),
    cur=0, html='';

// har lafz ko alag span mein (animation ke liye)
function words(t){
  return t.split(' ').map(function(w,i){
    return '<span class="w" style="animation-delay:'+(.5+i*.14)+'s">'+w+'</span>';
  }).join('');
}

// PAGE 1: envelope
html+='<section class="pg on"><h1>A special letter for you 💌</h1><p class="hint">Tap the envelope</p><div class="env" id="env"><div class="back"></div><div class="paper">💖</div><div class="pocket"></div><div class="flap"></div><div class="heart">❤️</div></div></section>';

// PAGES 2-7: photo + quote
CFG.quotes.forEach(function(q,i){
  html+='<section class="pg ph"><img class="im" src="'+IMGS[i]+'" alt=""><div class="sh"></div><div class="tx"><div class="q">“'+words(q[0])+'”</div><span class="cap">'+q[1]+'</span></div><button class="nx">Next 💕</button></section>';
});

// LAST PAGE
html+='<section class="pg ph end"><img class="im" src="'+IMGS[6]+'" alt=""><div class="sh"></div><div class="tx"><h2>'+CFG.title+'</h2><p>'+CFG.msg+'</p><p style="color:var(--acc);font-style:italic;font-size:1.2rem">'+CFG.sign+'</p><button class="nx" id="re">Watch again 🔁</button></div></section>';

app.innerHTML=html;
var pgs=app.querySelectorAll('.pg');
for(var i=0;i<pgs.length;i++) dots.appendChild(document.createElement('i'));

// hearts / sparkles
function sparks(n,set){
  for(var i=0;i<n;i++){
    var h=document.createElement('div');
    h.className='fl';
    h.textContent=set[i%set.length];
    h.style.left=Math.random()*95+'%';
    h.style.animationDuration=(3+Math.random()*4)+'s';
    h.style.animationDelay=Math.random()*1.2+'s';
    document.body.appendChild(h);
    setTimeout(function(x){x.remove()},8500,h);
  }
}

// page badalna
function go(n){
  if(n<0||n>=pgs.length) return;
  pgs[cur].classList.remove('on');
  cur=n;
  pgs[cur].classList.add('on');
  dots.hidden=(cur===0);
  [].forEach.call(dots.children,function(d,i){d.className=(i===cur)?'a':''});
  sparks(8,['✨','💛','✨']);
  if(cur===pgs.length-1) sparks(28,['❤️','✨','💖','🌹']);
}

// envelope click
document.getElementById('env').onclick=function(){
  if(this.classList.contains('open')) return;
  this.classList.add('open');
  music.play();
mb.style.display='block';
  sparks(16,['❤️','✨','💖']);
  setTimeout(function(){go(1)},1700);
};

// Next button
app.addEventListener('click',function(e){
  if(e.target.classList.contains('nx') && e.target.id!=='re') go(cur+1);
});

// Watch again
document.getElementById('re').onclick=function(){
  document.getElementById('env').classList.remove('open');
  go(0);
};

// swipe (phone)
var sx=0;
document.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
document.addEventListener('touchend',function(e){
  var d=e.changedTouches[0].clientX-sx;
  if(cur>0 && Math.abs(d)>70) go(d<0?cur+1:cur-1);
},{passive:true});
var mb=document.createElement('button');
mb.id='mute';mb.textContent='🔊';mb.style.display='none';
document.body.appendChild(mb);
mb.onclick=function(){
  music.muted=!music.muted;
  mb.textContent=music.muted?'🔇':'🔊';
};