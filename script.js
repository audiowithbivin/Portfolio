(function(){
/* Signal chain explorer (about page only) */
var D=[["Source","Microphones, consoles and playback feeds. Clean gain and good mic technique come first, in the studio and on stage."],
["Network","Dante and AV-over-IP carry audio between devices. I commission and troubleshoot networked systems on Dante and Tesira."],
["DSP","Symetrix Composer, Tesira and Lake processing: routing, EQ, delay and dynamics, configured to cut on-site commissioning time."],
["Loudspeakers","CODA Audio and Renkus-Heinz systems, optimised and aligned so coverage is even and speech stays intelligible."],
["Room","Acoustic tuning for corporate, commercial and worship venues, so every seat hears the same clear sound."]];
var btns=document.querySelectorAll('.nodes button'),det=document.getElementById('detail'),bar=document.getElementById('bar');
if(btns.length&&det&&bar){
function show(i){btns.forEach(function(b,k){b.setAttribute('aria-pressed',k==i)});
det.innerHTML='<h3></h3><p></p>';det.firstChild.textContent=D[i][0];det.lastChild.textContent=D[i][1];bar.style.width=((i+1)*20)+'%'}
btns.forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.i)})});show(0);
}

/* Pointer-reactive wave (home page only) */
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var cv=document.getElementById('wave');
if(cv){
var c=cv.getContext('2d'),W,H,my=.5,t=0,dpr=Math.min(devicePixelRatio||1,2);
function rs(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0)}
rs();addEventListener('resize',rs);
cv.parentNode.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();my=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))});
var L=[['#ffb27a',1,.9,.0],['#5fd3c6',1.7,.55,1.3],['#7ea6d6',2.6,.35,2.4]];
function draw(){c.clearRect(0,0,W,H);var amp=(.25+(1-my)*.9)*H*.11;
L.forEach(function(l,k){c.beginPath();c.strokeStyle=l[0];c.globalAlpha=k?.5:.85;c.lineWidth=k?1.5:2.2;
for(var x=0;x<=W;x+=4){var u=x/W,env=Math.sin(Math.PI*u),y=H*.72+Math.sin(u*Math.PI*2*l[1]*3+t*l[1]+l[3])*amp*l[2]*(.3+env)+Math.sin(u*40+t*2)*amp*.08;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()});
c.globalAlpha=1;t+=.03;if(!rm)requestAnimationFrame(draw)}
draw();
}

/* Animated counters (home page only) */
var stats=document.getElementById('stats');
if(stats){
var done=false;function count(){if(done)return;done=true;document.querySelectorAll('[data-n]').forEach(function(el){var n=+el.dataset.n,s=el.dataset.s,st=null;
if(rm){el.textContent=n+s;return}
function f(ts){st=st||ts;var p=Math.min((ts-st)/1100,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)})}
try{new IntersectionObserver(function(e){if(e[0].isIntersecting)count()}).observe(stats)}catch(x){count()}
}

/* Twinkling star overlay inside dark sections (headers and CTA card) */
try{document.querySelectorAll('.hero,.page-head,.cta').forEach(function(s){if(s.querySelector('.stars-tw'))return;var d=document.createElement('div');d.className='stars-tw';d.setAttribute('aria-hidden','true');s.appendChild(d)})}catch(x){}
})();
