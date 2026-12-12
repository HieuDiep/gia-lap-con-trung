// Vẽ giáp: đinh tán, đá quý, tấm giáp, hiệu ứng kim loại
const TRIM=[null,'#6d7883','#30353a','#f4f8ff','#ffd23f','#5af0ff','#e8ffff'];
function rivet(x,y,s,T){const c=TIERS[T].c;cx.fillStyle='rgba(0,0,0,.4)';el(x+s*.3,y+s*.3,s,s);cx.fillStyle=c[1];el(x,y,s,s);cx.fillStyle='rgba(255,255,255,.85)';el(x-s*.3,y-s*.3,s*.38,s*.38)}
function gem(x,y,s,T){const col=T===4?['#ffb0bc','#e0103a','#5a0012']:T===5?['#d8fdff','#22c8ff','#0a3a6a']:['#ffffff','#c8f8ff','#5ac8e8'];
  if(T>=5){cx.fillStyle='rgba(120,240,255,'+(.25+.2*Math.sin(t*5))+')';el(x,y,s*1.9,s*1.9)}
  const dm=k=>{cx.beginPath();cx.moveTo(x,y-s*k);cx.lineTo(x+s*.85*k,y);cx.lineTo(x,y+s*k);cx.lineTo(x-s*.85*k,y);cx.closePath()};
  cx.fillStyle=TRIM[T];dm(1.25);cx.fill();cx.fillStyle=col[2];dm(1);cx.fill();cx.fillStyle=col[1];dm(.68);cx.fill();cx.fillStyle=col[0];cx.beginPath();cx.moveTo(x-s*.12,y-s*.55);cx.lineTo(x+s*.22,y-s*.12);cx.lineTo(x-s*.28,y);cx.closePath();cx.fill()}
function seams(r,T,pts){if(T!==5)return;cx.save();cx.strokeStyle='rgba(90,240,255,'+(.55+.35*Math.sin(t*4))+')';cx.shadowColor='#5af0ff';cx.shadowBlur=8;cx.lineWidth=Math.max(1.5,r*.04);cx.beginPath();for(const p of pts){cx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)cx.lineTo(p[i],p[i+1])}cx.stroke();cx.restore()}
function crystals(r,T,pts){return;for(const [x,y,a,s] of pts){cx.save();cx.translate(x,y);cx.rotate(a);const g=cx.createLinearGradient(0,-s*.3,s,s*.3);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#a8f4ff');g.addColorStop(1,'#3aa8d8');cx.fillStyle=g;cx.beginPath();cx.moveTo(0,-s*.28);cx.lineTo(s,0);cx.lineTo(0,s*.28);cx.closePath();cx.fill();cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1;cx.stroke();cx.beginPath();cx.moveTo(0,0);cx.lineTo(s,0);cx.strokeStyle='rgba(58,168,216,.6)';cx.stroke();cx.restore()}}
function plate(r,T,path,o){if(!T)return;o=o||{};if(o.lite){cx.lineWidth=Math.max(1.6,r*.05);cx.strokeStyle=TRIM[T];path();cx.stroke();if(o.rv)for(const [x,y] of o.rv)rivet(x,y,Math.max(1.4,r*.04),T);return}const b=o.b||[-r,-r,2*r,2*r];
  cx.save();path();cx.clip();const lw=Math.max(2,r*.09);cx.lineWidth=lw;
  cx.translate(-lw*.35,-lw*.35);cx.strokeStyle='rgba(255,255,255,'+(T===2?.2:.32)+')';path();cx.stroke();
  cx.translate(lw*.7,lw*.7);cx.strokeStyle='rgba(0,0,0,.38)';path();cx.stroke();cx.translate(-lw*.35,-lw*.35);
  if(o.bands)for(const q of o.bands){cx.lineWidth=Math.max(1.6,r*.05);cx.strokeStyle='rgba(0,0,0,.42)';cx.beginPath();cx.moveTo(q[0],q[1]);cx.quadraticCurveTo(q[4],q[5],q[2],q[3]);cx.stroke();cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=Math.max(1,r*.025);cx.beginPath();cx.moveTo(q[0]+lw*.45,q[1]);cx.quadraticCurveTo(q[4]+lw*.45,q[5],q[2]+lw*.45,q[3]);cx.stroke()}
  if(o.eng&&(T===3||T===4)){cx.strokeStyle=T===4?'rgba(130,70,0,.6)':'rgba(70,90,120,.45)';cx.lineWidth=Math.max(1,r*.025);o.eng()}
  if(T===2){cx.strokeStyle='rgba(255,255,255,.2)';cx.lineWidth=.8;for(let i=0;i<5;i++){const sx=b[0]+b[2]*((i*37+13)%100)/100,sy=b[1]+b[3]*((i*53+29)%100)/100;cx.beginPath();cx.moveTo(sx,sy);cx.lineTo(sx+b[2]*.18,sy+b[3]*.06);cx.stroke()}}
  cx.restore();metalFX(r,T,path);
  if(T>=3){cx.lineWidth=Math.max(1.6,r*.05);cx.strokeStyle=TRIM[T];if(T===5){cx.save();cx.shadowColor='#5af0ff';cx.shadowBlur=6;path();cx.stroke();cx.restore()}else{path();cx.stroke()}}
  else{cx.lineWidth=1.2;cx.strokeStyle='rgba(0,0,0,.55)';path();cx.stroke()}
  if(o.rv)for(const [x,y] of o.rv)rivet(x,y,Math.max(1.4,r*.045),T);
  if(o.gem&&T>=4)gem(o.gem[0],o.gem[1],o.gem[2]||r*.12,T)}
function metalFX(r,T,path){if(!T)return;cx.save();path();cx.clip();
  if(0){cx.globalAlpha=Math.min(.35,.12*GLAM);const gr=cx.createLinearGradient(-r*2,-r,r*2,r);for(let i=0;i<5;i++)gr.addColorStop(i/4,'hsl('+((i*72+t*90)%360)+',100%,70%)');cx.fillStyle=gr;cx.fillRect(-r*3,-r*3,r*6,r*6);cx.globalAlpha=1}
  const sx=((t*.45)%2.4-1.2)*r*2.2,g=cx.createLinearGradient(sx-r*.45,-r,sx+r*.45,r);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,'+(T>=3?.4:.25)+')');g.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=g;cx.fillRect(-r*3,-r*3,r*6,r*6);
  if(T===2){cx.strokeStyle='rgba(0,0,0,.18)';cx.lineWidth=1;cx.beginPath();for(let i=-6;i<=6;i++){cx.moveTo(-r*3,i*r*.16);cx.lineTo(r*3,i*r*.16+r*.05)}cx.stroke()}
  if(0){const g2=cx.createLinearGradient(-r*2,-r,r*2,r);['#ff7ad0','#7ad0ff','#a0ff9a','#ffd27a'].forEach((c,i)=>g2.addColorStop(i/3,c));cx.fillStyle=g2;cx.fillRect(-r*3,-r*3,r*6,r*6);cx.globalAlpha=1}
  if(T===6){cx.strokeStyle='rgba(255,255,255,.6)';cx.lineWidth=1.1;cx.beginPath();for(let i=-4;i<=4;i++){cx.moveTo(i*r*.32,-r*1.6);cx.lineTo(i*r*.32+r*.8,r*1.6);cx.moveTo(i*r*.32,-r*1.6);cx.lineTo(i*r*.32-r*.8,r*1.6)}cx.stroke();
    cx.fillStyle='#fff';for(let k=0;k<2;k++)if(Math.random()<.2){const px=R(-r,r),py=R(-r*.6,r*.6),q=R(2,4);cx.beginPath();cx.moveTo(px,py-q*2);cx.lineTo(px+q*.4,py);cx.lineTo(px,py+q*2);cx.lineTo(px-q*.4,py);cx.closePath();cx.moveTo(px-q*2,py);cx.lineTo(px,py+q*.4);cx.lineTo(px+q*2,py);cx.lineTo(px,py-q*.4);cx.fill()}}
  cx.restore()}
function limb(x1,y1,x2,y2,w1,w2){const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a),ny=Math.cos(a);cx.beginPath();cx.moveTo(x1+nx*w1,y1+ny*w1);cx.lineTo(x2+nx*w2,y2+ny*w2);cx.lineTo(x2-nx*w2,y2-ny*w2);cx.lineTo(x1-nx*w1,y1-ny*w1);cx.closePath()}
function aura(r,L){if(L<8)return;const g=cx.createRadialGradient(0,0,r*.5,0,0,r*2.4);g.addColorStop(0,'rgba(255,220,90,'+(.35+.15*Math.sin(t*4))+')');g.addColorStop(1,'rgba(255,220,90,0)');cx.fillStyle=g;el(0,0,r*2.4,r*2.4)}
function shieldFX(r){if(P.fx.shield>0){cx.strokeStyle='rgba(143,180,255,'+(.6+.3*Math.sin(t*10))+')';cx.lineWidth=3;cx.fillStyle='rgba(143,180,255,.15)';cx.beginPath();cx.arc(0,0,r*1.8,0,7);cx.fill();cx.stroke()}}
