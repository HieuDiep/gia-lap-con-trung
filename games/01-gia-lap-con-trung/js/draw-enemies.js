// Màu và hình vẽ quái, chim, vật phẩm
const PALS={spider:[['#2a2030','#c23b5a','#1d1620'],['#6b4a2a','#e0a040','#3a2614'],['#5e6a52','#d8c24a','#2c3228'],['#1f2a44','#5fb0e0','#121a2c']],
mantis:[['#7bbf4a','#8fd05a','#4f8a2a','#5fa634'],['#8a6a3e','#a8844e','#5a4226','#6e5230'],['#e090b8','#f0b4d0','#a0607e','#c07aa0']],
scorp:[['#3a2412','#c98a2e','#5a3a1a','#6a4520'],['#1a1a1e','#6a6a78','#2a2a30','#3a3a44'],['#5a1810','#e0603a','#7a2414','#8a3420']],
snake:[['#6b7f2e','#4f5e1c','#2e3810','#9db24a','#3e4a14'],['#7a5a32','#5a4022','#2e2010','#b08a52','#4a3418'],['#c0392b','#1c1c1c','#f0d040','#e06050','#601810']],
cent:[['#6a2010','#a8441f','#3d1208','#d9902a'],['#1a2240','#3a5aa0','#0e1428','#e05a2a'],['#2a2410','#d8b82a','#16120a','#e8c040']],
ant:[['#3a2420'],['#8a2a18'],['#c8901a']],fly:[['#333a3f'],['#2a6a3a'],['#2a3e7a']]};
function CPAL(c){const a=PALS[c.k];return a?a[(c.v||0)%a.length]:[]}
function hurtFX(c){if(!(c.hurt>0))return;const k=Math.min(1,c.hurt/.12),rr=c.r*1.25,g=cx.createRadialGradient(c.x,c.y,0,c.x,c.y,rr);g.addColorStop(0,'rgba(255,70,40,'+.38*k+')');g.addColorStop(1,'rgba(255,70,40,0)');cx.fillStyle=g;el(c.x,c.y,rr,rr)}
function drawC(c,r){const big=c.boss||c.r>r*.95,hit=c.hurt>0,pl=CPAL(c);if(c.boss){cx.fillStyle='rgba(255,40,40,'+(.16+.1*Math.sin(t*6))+')';el(c.x,c.y,c.r*1.7,c.r*1.7)}else if(c.hunt&&!c.prey){cx.strokeStyle='rgba(255,60,40,.5)';cx.lineWidth=2;cx.beginPath();cx.arc(c.x,c.y,c.r*1.25,0,7);cx.stroke()}
  if(c.segs){
    if(c.k==='worm'||c.k==='cater'){for(let i=c.segs.length-1;i>=0;i--){const s=c.segs[i],sr=c.r*(1-i/c.segs.length*.35);cx.fillStyle=c.k==='worm'?(i%2?'#e58a9a':'#d97888'):(i%2?'#7cc24a':'#5fa634');el(s.x,s.y,sr,sr);if(c.k==='cater'){cx.fillStyle='#2b3a12';el(s.x,s.y,sr*.25,sr*.25)}}
      cx.fillStyle=c.k==='worm'?'#e58a9a':'#8fd05a';el(c.x,c.y,c.r,c.r);if(c.k==='cater'){cx.fillStyle='#222';const ca=Math.cos(c.a),sa=Math.sin(c.a);el(c.x+ca*c.r*.4-sa*c.r*.35,c.y+sa*c.r*.4+ca*c.r*.35,2,2);el(c.x+ca*c.r*.4+sa*c.r*.35,c.y+sa*c.r*.4-ca*c.r*.35,2,2)}}
    else if(c.k==='cent'){for(let i=c.segs.length-1;i>=0;i--){const s=c.segs[i],p=i?c.segs[i-1]:c,a=A(s,p),sr=c.r*(1-i/c.segs.length*.3);
        cx.save();cx.translate(s.x,s.y);cx.rotate(a);legs(2,sr*2,0,c.walk+i,pl[3],Math.max(1.5,sr*.15));cx.fillStyle=pl[0];el(0,0,sr*.75,sr);cx.fillStyle=pl[1];el(-sr*.1,0,sr*.45,sr*.7);cx.restore()}
      cx.save();cx.translate(c.x,c.y);cx.rotate(c.a);cx.fillStyle=pl[2];el(0,0,c.r,c.r*.9);cx.strokeStyle='#ffb43a';cx.lineWidth=Math.max(2,c.r*.15);cx.beginPath();cx.moveTo(c.r*.7,-c.r*.4);cx.quadraticCurveTo(c.r*1.5,-c.r*.4,c.r*1.3,0);cx.moveTo(c.r*.7,c.r*.4);cx.quadraticCurveTo(c.r*1.5,c.r*.4,c.r*1.3,0);cx.stroke();
      cx.strokeStyle=pl[0];cx.lineWidth=2;cx.beginPath();cx.moveTo(c.r*.6,-c.r*.5);cx.quadraticCurveTo(c.r*1.8,-c.r*1.3,c.r*2.2,-c.r*.9);cx.moveTo(c.r*.6,c.r*.5);cx.quadraticCurveTo(c.r*1.8,c.r*1.3,c.r*2.2,c.r*.9);cx.stroke();cx.fillStyle='#ff4a2a';el(c.r*.5,-c.r*.35,c.r*.12,c.r*.12);el(c.r*.5,c.r*.35,c.r*.12,c.r*.12);cx.restore()}
    else{const n=c.segs.length;for(let i=n-1;i>=0;i--){const s=c.segs[i],sr=c.r*(1-i/n*.75);cx.fillStyle=i%3?pl[0]:pl[1];el(s.x,s.y,sr,sr);if(i%3===1){cx.fillStyle=pl[2];el(s.x,s.y,sr*.45,sr*.45)}}
      if(c.wind>0){const L2=c.spd*2.3*.5+c.r;cx.save();cx.translate(c.x,c.y);cx.rotate(c.a);cx.fillStyle='rgba(255,40,30,'+(.2+.15*Math.sin(t*30))+')';cx.beginPath();cx.moveTo(0,-c.r*.9);cx.lineTo(L2,-c.r*.5);cx.lineTo(L2+c.r*.6,0);cx.lineTo(L2,c.r*.5);cx.lineTo(0,c.r*.9);cx.closePath();cx.fill();cx.restore();cx.strokeStyle='rgba(255,60,40,'+(.6+.4*Math.sin(t*30))+')';cx.lineWidth=4;cx.beginPath();cx.arc(c.x,c.y,c.r*1.5,0,7);cx.stroke()}
      if(c.tired>0){cx.fillStyle='#ffd23f';for(let i=0;i<3;i++){const a=t*5+i*2.09;el(c.x+Math.cos(a)*c.r*.9,c.y-c.r*1.3+Math.sin(a)*c.r*.3,3.5,3.5)}cx.font='800 15px "Baloo 2",sans-serif';cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.6)';cx.strokeText(T('mệt! cắn ngay'),c.x,c.y-c.r*1.8);cx.fillText(T('mệt! cắn ngay'),c.x,c.y-c.r*1.8)}
      cx.save();cx.translate(c.x,c.y);cx.rotate(c.a);if(Math.sin(t*5+c.x)>.3){cx.strokeStyle='#d62a3a';cx.lineWidth=2;cx.beginPath();cx.moveTo(c.r*1.1,0);cx.lineTo(c.r*1.7,0);cx.lineTo(c.r*1.9,-c.r*.15);cx.moveTo(c.r*1.7,0);cx.lineTo(c.r*1.9,c.r*.15);cx.stroke()}
      const g=cx.createRadialGradient(-c.r*.2,-c.r*.3,2,0,0,c.r*1.3);g.addColorStop(0,pl[3]);g.addColorStop(1,pl[4]);cx.fillStyle=g;el(c.r*.2,0,c.r*1.15,c.r*.85);
      cx.fillStyle='#ffd23f';el(c.r*.6,-c.r*.5,c.r*.2,c.r*.16);el(c.r*.6,c.r*.5,c.r*.2,c.r*.16);cx.fillStyle='#000';el(c.r*.62,-c.r*.5,c.r*.05,c.r*.14);el(c.r*.62,c.r*.5,c.r*.05,c.r*.14);cx.restore()}
    hurtFX(c);hpbar(c);return}
  cx.save();cx.translate(c.x,c.y);cx.rotate(c.a);const q=c.r;
  if(c.k==='ant'){legs(6,9,4,c.walk,'#2a1a14',1.4);cx.fillStyle=pl[0];el(-6,0,4.2,4.2);el(0,0,2.8,2.8);el(5.5,0,3.2,3.2)}
  else if(c.k==='aphid'){legs(6,6,3,c.walk,'#3e6a1a',1);cx.fillStyle='#a7e05a';el(0,0,q,q*.75);cx.fillStyle='rgba(255,255,255,.5)';el(-1,-2,2,1)}
  else if(c.k==='fly'){cx.fillStyle='rgba(0,0,0,.2)';el(4,12,q,q*.7);cx.fillStyle='rgba(220,240,255,.55)';const f=Math.sin(t*50)*.4;el(-2,-q*.9,q*1.1,q*.45,-.6+f);el(-2,q*.9,q*1.1,q*.45,.6-f);cx.fillStyle=pl[0];el(0,0,q,q*.65);cx.fillStyle='#c0282a';el(q*.7,-q*.35,q*.3,q*.3);el(q*.7,q*.35,q*.3,q*.3)}
  else if(c.k==='spider'){cx.fillStyle='rgba(0,0,0,.25)';el(3,4,q*1.1,q*.9);legs(8,q*1.9,q*.4,c.walk,pl[2],Math.max(2,q*.12));cx.fillStyle=pl[0];el(-q*.35,0,q*.8,q*.7);cx.beginPath();cx.arc(q*.45,0,q*.45,0,7);cx.fill();
    cx.fillStyle=pl[1];cx.beginPath();cx.moveTo(-q*.7,0);cx.lineTo(-q*.35,-q*.3);cx.lineTo(0,0);cx.lineTo(-q*.35,q*.3);cx.fill();cx.fillStyle=big?'#ff5b5b':'#f0d070';for(const [ex,ey] of [[.7,-.15],[.7,.15],[.6,-.28],[.6,.28]]){cx.beginPath();cx.arc(ex*q,ey*q,q*.07,0,7);cx.fill()}}
  else if(c.k==='mantis'){const lu=c.lunge>0;cx.fillStyle='rgba(0,0,0,.2)';el(3,4,q*1.2,q*.45);cx.strokeStyle=pl[2];cx.lineWidth=Math.max(1.5,q*.07);
    for(const s of [-1,1]){cx.beginPath();cx.moveTo(-q*.2,0);cx.lineTo(-q*.3,s*q*.8);cx.lineTo(-q*.6,s*q*1.1);cx.moveTo(-q*.5,0);cx.lineTo(-q*.8,s*q*.7);cx.lineTo(-q*1.1,s*q*.9);cx.stroke()}
    cx.fillStyle=pl[0];el(-q*.6,0,q*.75,q*.32);el(q*.15,0,q*.5,q*.12);cx.fillStyle=pl[1];cx.beginPath();cx.moveTo(q*.65,-q*.3);cx.lineTo(q*.95,0);cx.lineTo(q*.65,q*.3);cx.fill();
    cx.fillStyle=big?'#ffdd55':'#c8f08a';el(q*.68,-q*.25,q*.1,q*.1);el(q*.68,q*.25,q*.1,q*.1);cx.strokeStyle=pl[3];cx.lineWidth=Math.max(2,q*.1);const ext=lu?q*.9:q*.35;
    for(const s of [-1,1]){cx.beginPath();cx.moveTo(q*.4,s*q*.1);cx.lineTo(q*.5+ext*.5,s*q*.35);cx.lineTo(q*.55+ext,s*q*.12);cx.stroke()}}
  else if(c.k==='scorp'){const st=c.stT>0,sk=c.strike>0,br='#5a3a1a';cx.fillStyle='rgba(0,0,0,.25)';el(2,4,q*1.2,q*.8);legs(8,q*1.5,q*.35,c.walk,'#2a1a0e',Math.max(2,q*.1));
    cx.strokeStyle=br;cx.lineWidth=Math.max(2,q*.14);for(const sg of [-1,1]){cx.beginPath();cx.moveTo(q*.5,sg*q*.3);cx.lineTo(q*1.1,sg*q*.62);cx.lineTo(q*1.45,sg*q*.45);cx.stroke();cx.fillStyle=br;el(q*1.55,sg*q*.42,q*.3,q*.18,sg*.4);cx.fillStyle='#2a1a0e';el(q*1.8,sg*q*.3,q*.15,q*.06,-sg*.3)}
    cx.fillStyle=pl[0];el(0,0,q*.95,q*.6);cx.fillStyle=pl[1];for(let i=0;i<3;i++)el(-q*.5+i*q*.4,0,q*.13,q*.45);
    const ext=sk?1.45:st?.55:1;let px=0,py=0;for(let i=0;i<7;i++){const u=i/6;px=-q*.9-Math.sin(u*Math.PI)*q*.9+u*q*1.6*ext;py=Math.sin(u*Math.PI)*q*.18;cx.fillStyle=i%2?pl[0]:pl[3];el(px,py,q*(.3-u*.12),q*(.3-u*.12))}
    cx.fillStyle=st||sk?'#ff3a2a':'#e8c24a';cx.beginPath();cx.moveTo(px+q*.1,py-q*.1);cx.lineTo(px+q*.5,py);cx.lineTo(px+q*.1,py+q*.12);cx.fill();if(st){cx.fillStyle='rgba(255,60,40,.35)';el(px,py,q*.5,q*.5)}
    cx.fillStyle=big?'#ff5b5b':'#f0d070';el(q*.6,-q*.12,q*.06,q*.06);el(q*.6,q*.12,q*.06,q*.06)}
  cx.restore();hurtFX(c);hpbar(c)}
const IK=()=>Math.max(1,pr()/24);
function drawBird(x,y,s,st,alp){cx.save();cx.globalAlpha=alp;cx.translate(x,y);cx.scale(s,s);const fl=st?-.5:Math.sin(t*14)*.25;
  for(const sg of [-1,1]){cx.save();cx.scale(sg,1);cx.rotate(fl*.6);const g=cx.createLinearGradient(0,0,95,0);g.addColorStop(0,'#6b4426');g.addColorStop(1,'#2e1c10');cx.fillStyle=g;cx.beginPath();cx.moveTo(8,-14);cx.quadraticCurveTo(50,-40,98,-22);cx.lineTo(88,-12);cx.lineTo(94,-4);cx.lineTo(80,0);cx.lineTo(86,8);cx.lineTo(68,8);cx.lineTo(70,16);cx.quadraticCurveTo(36,14,8,10);cx.closePath();cx.fill();cx.strokeStyle='rgba(255,230,190,.25)';cx.lineWidth=1.5;for(let i=0;i<5;i++){cx.beginPath();cx.moveTo(20+i*14,-6);cx.lineTo(30+i*15,8);cx.stroke()}cx.restore()}
  cx.fillStyle='#4a2e18';cx.beginPath();cx.moveTo(-14,20);cx.lineTo(0,52);cx.lineTo(14,20);cx.closePath();cx.fill();
  const bg=cx.createRadialGradient(-4,-10,2,0,0,26);bg.addColorStop(0,'#a8744a');bg.addColorStop(1,'#4a2e18');cx.fillStyle=bg;el(0,4,16,26);
  cx.fillStyle='#f2e6cf';el(0,-24,11,11);cx.fillStyle='#e8b020';cx.beginPath();cx.moveTo(-4,-32);cx.quadraticCurveTo(0,-46,6,-36);cx.quadraticCurveTo(2,-34,0,-31);cx.closePath();cx.fill();cx.fillStyle='#ffd23f';el(-5,-26,2.6,2.6);el(5,-26,2.6,2.6);cx.fillStyle='#000';el(-5,-26,1.2,1.4);el(5,-26,1.2,1.4);
  const ty=st?6:14,sp=st?1:.45;cx.strokeStyle='#e0a020';cx.lineWidth=5;cx.lineCap='round';for(const sg of [-1,1]){const fx=sg*(10+sp*10),fy=ty+22;cx.beginPath();cx.moveTo(sg*7,ty);cx.lineTo(fx,fy);cx.stroke();cx.strokeStyle='#e0a020';cx.lineWidth=5;
    cx.save();cx.translate(fx,fy);cx.strokeStyle='#111';cx.lineWidth=3;for(const a of [-1,-.35,.35,1]){const aa=Math.PI/2+a*(.5+sp*.5)*(a<0?1:1);cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(Math.cos(aa)*10+sg*2,Math.sin(aa)*10,Math.cos(aa)*14+Math.cos(aa+sg*1.6)*5,Math.sin(aa)*14+Math.sin(aa+sg*1.6)*5);cx.stroke()}cx.restore();cx.strokeStyle='#e0a020';cx.lineWidth=5}
  if(st){cx.strokeStyle='rgba(255,90,60,.8)';cx.lineWidth=3;for(const sg of [-1,1])for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(sg*(14+i*7),ty+30);cx.lineTo(sg*(10+i*7),ty+52);cx.stroke()}}
  cx.restore()}
let BIRDV=null;
function itemGlyph(it){const k0=IK();cx.save();cx.translate(it.x,it.y);cx.scale(k0,k0);cx.translate(-it.x,-it.y);itemG(it);cx.restore()}
function itemG(it){const d=ITEMS[it.k],b=Math.sin(t*3+it.bob)*3,x=it.x,y=it.y+b;
  const g=cx.createRadialGradient(x,y,2,x,y,24);g.addColorStop(0,d.c);g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;el(x,y,24,24);
  cx.fillStyle='#fff';cx.strokeStyle='#fff';cx.lineWidth=2.5;cx.lineCap='round';cx.lineJoin='round';const k=it.k,sh=()=>{cx.beginPath();cx.moveTo(x,y-9);cx.lineTo(x+8,y-5);cx.quadraticCurveTo(x+7,y+5,x,y+9);cx.quadraticCurveTo(x-7,y+5,x-8,y-5);cx.closePath()};
  if(k==='poison'){cx.beginPath();cx.moveTo(x,y-9);cx.quadraticCurveTo(x+8,y+2,x,y+7);cx.quadraticCurveTo(x-8,y+2,x,y-9);cx.fill()}
  else if(k==='spike'){for(const a of [-.5,0,.5]){cx.beginPath();cx.moveTo(x-6,y+6);cx.lineTo(x-6+Math.sin(a)*14,y+6-Math.cos(a)*14);cx.stroke()}}
  else if(k==='acid'){el(x,y+1,7,7);cx.fillStyle=d.c;el(x-2,y-1,2.5,2.5);el(x+3,y+2,2,2)}
  else if(k==='fire'){cx.fillStyle='#fff3b0';cx.beginPath();cx.moveTo(x,y-10);cx.quadraticCurveTo(x+9,y,x+5,y+7);cx.quadraticCurveTo(x,y+10,x-5,y+7);cx.quadraticCurveTo(x-9,y,x,y-10);cx.fill();cx.fillStyle='#ff6a2a';el(x,y+3,3.5,4.5)}
  else if(k==='zap'){cx.beginPath();cx.moveTo(x+2,y-10);cx.lineTo(x-5,y+1);cx.lineTo(x,y+1);cx.lineTo(x-2,y+10);cx.lineTo(x+5,y-1);cx.lineTo(x,y-1);cx.closePath();cx.fill()}
  else if(k==='web'){cx.lineWidth=1.6;for(let a=0;a<3.14;a+=.785){cx.beginPath();cx.moveTo(x-Math.cos(a)*9,y-Math.sin(a)*9);cx.lineTo(x+Math.cos(a)*9,y+Math.sin(a)*9);cx.stroke()}cx.beginPath();cx.arc(x,y,5,0,7);cx.stroke()}
  else if(k==='homing'){cx.beginPath();cx.moveTo(x+9,y);cx.lineTo(x-5,y-6);cx.lineTo(x-2,y);cx.lineTo(x-5,y+6);cx.closePath();cx.fill()}
  else if(k==='wing'){cx.fillStyle='rgba(255,255,255,.9)';el(x-5,y,7,3.5,-.5);el(x+5,y,7,3.5,.5)}
  else if(k==='jaw'){cx.beginPath();cx.arc(x-3,y,7,-1.2,1.2);cx.stroke();cx.beginPath();cx.arc(x+3,y,7,Math.PI-1.2,Math.PI+1.2);cx.stroke()}
  else if(k==='shield'){sh();cx.fill()}
  else if(k==='thorn'){sh();cx.fill();cx.fillStyle=d.c;for(const [a,bq] of [[-9,0],[9,0],[0,-12]]){cx.beginPath();cx.moveTo(x+a*.6,y+bq*.6-2);cx.lineTo(x+a*1.2,y+bq*1.1);cx.lineTo(x+a*.6+2,y+bq*.6+2);cx.fill()}}
  else if(k==='magnet'){cx.lineWidth=4;cx.beginPath();cx.arc(x,y-1,6,Math.PI,0);cx.stroke();cx.beginPath();cx.moveTo(x-6,y-1);cx.lineTo(x-6,y+7);cx.moveTo(x+6,y-1);cx.lineTo(x+6,y+7);cx.stroke();cx.fillStyle='#ddd';cx.fillRect(x-8,y+5,4,4);cx.fillRect(x+4,y+5,4,4)}
  else if(k==='frost'){cx.lineWidth=2;for(let a=0;a<3.14;a+=1.047){const ca=Math.cos(a)*9,sa=Math.sin(a)*9;cx.beginPath();cx.moveTo(x-ca,y-sa);cx.lineTo(x+ca,y+sa);cx.stroke()}el(x,y,2.5,2.5)}
  else if(k==='orbit'){cx.beginPath();cx.arc(x,y,7,0,7);cx.stroke();for(let i=0;i<3;i++){const a=t*3+i*2.094;el(x+Math.cos(a)*7,y+Math.sin(a)*7,3,3)}}
  else{for(let i=0;i<5;i++){const a=i*1.2566+t;el(x+Math.cos(a)*5,y+Math.sin(a)*5,4,4)}cx.fillStyle='#e0a52f';el(x,y,3.5,3.5)}}
