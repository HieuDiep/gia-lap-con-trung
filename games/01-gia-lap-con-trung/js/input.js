// Điều khiển: cần gạt, phím, nút
const joy={on:false,id:null,ox:0,oy:0,x:0,y:0};
cv.addEventListener('pointerdown',e=>{if(joy.on)return;joy.on=true;joy.id=e.pointerId;joy.ox=joy.x=e.clientX;joy.oy=joy.y=e.clientY});
addEventListener('pointermove',e=>{if(joy.on&&e.pointerId===joy.id){joy.x=e.clientX;joy.y=e.clientY}});
const up=e=>{if(e.pointerId===joy.id){joy.on=false;joy.id=null}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
const keys={};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=1;if(k===' '||k==='j')bite();if(k==='k'||k==='shift')doDash();if(k==='l'||k==='e')skill();if(k==='g')guard();if(k==='escape'||k==='p')togglePause();if(k==='-'||k==='z')setZoom(1);if(k==='o')toggleAuto();if(k==='='||k==='+'||k==='x')setZoom(-1)});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});
$('bite').addEventListener('pointerdown',e=>{e.preventDefault();bite()});
$('guard').addEventListener('pointerdown',e=>{e.preventDefault();guard()});
$('skill').addEventListener('pointerdown',e=>{e.preventDefault();skill()});
$('dash').addEventListener('pointerdown',e=>{e.preventDefault();doDash()});
$('autob').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();toggleAuto()});$('zin').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();setZoom(-1)});$('zout').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();setZoom(1)});addEventListener('wheel',e=>{if(running)setZoom(e.deltaY>0?1:-1)},{passive:true});
function togglePause(){if(!running)return;paused=!paused;paused?Ads.stop():Ads.play();$('pz').textContent=paused?'▶':'II';if(!paused)last=performance.now()}
$('pz').addEventListener('click',togglePause);
$('go').addEventListener('click',()=>{if(Ads.busy())return;saveNick();try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume()}catch(e){}Ads.brk(()=>{musStart();reset();$('menu').hidden=true;running=true;paused=false;last=performance.now();toast(T('Ăn để tiến hoá!'),SP().hint);Ads.play()})});

