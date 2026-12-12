// Vẽ khung hình
function draw(){
  const r=pr(),z=Math.max(.72,1.5-VL(P.lvl)*.08)/Math.pow(SZ(),.25)*Math.min(1.25,Math.max(.85,Math.min(vw,vh)/420))*ZM;CAM.z=z;
  let camx=P.x-vw/2/z,camy=P.y-vh/2/z;camx=Math.max(0,Math.min(W-vw/z,camx));camy=Math.max(0,Math.min(H-vh/z,camy));CAM.x=camx;CAM.y=camy;
  cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle='#2e1c0f';cx.fillRect(0,0,vw,vh);
  cx.setTransform(dpr*z,0,0,dpr*z,(-camx*z+R(-shake,shake))*dpr,(-camy*z+R(-shake,shake))*dpr);
  const g=cx.createRadialGradient(W/2,H/2,200,W/2,H/2,W*.75);g.addColorStop(0,'#8a5a34');g.addColorStop(1,'#5b3a22');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  const x0=camx-120,x1=camx+vw/z+120,y0=camy-120,y1=camy+vh/z+120,vis=o=>o.x>x0&&o.x<x1&&o.y>y0&&o.y<y1;
  for(const d of deco){if(!vis(d))continue;
    if(d.k==='peb'){cx.fillStyle=['#9c7a5a','#7d6248','#b09272'][d.c];el(d.x,d.y,d.r,d.r*.7,d.a);cx.fillStyle='rgba(255,255,255,.18)';el(d.x-d.r*.25,d.y-d.r*.2,d.r*.4,d.r*.2,d.a)}
    else if(d.k==='grass'){cx.strokeStyle=['#6c9a3e','#4f8a3a','#87ad4d'][d.c];cx.lineWidth=2.5;cx.lineCap='round';for(let j=-2;j<=2;j++){cx.beginPath();cx.moveTo(d.x,d.y);cx.quadraticCurveTo(d.x+j*4,d.y-d.r,d.x+j*7+Math.sin(t*1.5+d.a)*2,d.y-d.r*1.8);cx.stroke()}}
    else{cx.strokeStyle='#4a2e18';cx.lineWidth=4;cx.beginPath();cx.moveTo(d.x-Math.cos(d.a)*d.r*3,d.y-Math.sin(d.a)*d.r*3);cx.lineTo(d.x+Math.cos(d.a)*d.r*3,d.y+Math.sin(d.a)*d.r*3);cx.stroke()}}
  for(const f of food){if(!vis(f))continue;const b=Math.sin(t*3+f.bob)*1.2;
    if(f.k==='crumb'){cx.fillStyle='#f3d35b';el(f.x,f.y+b,f.r*1.1,f.r*.8,f.bob)}
    else if(f.k==='sprout'){cx.fillStyle='#9bd35a';el(f.x-4,f.y+b,f.r*.8,f.r*.4,-.6);el(f.x+4,f.y+b,f.r*.8,f.r*.4,.6)}
    else if(f.k==='honey'){const g2=cx.createRadialGradient(f.x,f.y+b,0,f.x,f.y+b,16);g2.addColorStop(0,'rgba(255,210,60,.55)');g2.addColorStop(1,'rgba(255,210,60,0)');cx.fillStyle=g2;el(f.x,f.y+b,16,16);cx.fillStyle='#ffb820';cx.beginPath();cx.moveTo(f.x,f.y+b-10);cx.quadraticCurveTo(f.x+8,f.y+b+2,f.x,f.y+b+7);cx.quadraticCurveTo(f.x-8,f.y+b+2,f.x,f.y+b-10);cx.fill();cx.fillStyle='rgba(255,250,210,.8)';el(f.x-2,f.y+b,2,3)}
    else{cx.fillStyle='#d6336c';el(f.x-3,f.y+b,5,5);el(f.x+3,f.y+b+1,5,5);el(f.x,f.y+b-4,5,5)}}
  if(chest){const x=chest.x,y=chest.y+Math.sin(t*3)*2,g2=cx.createRadialGradient(x,y,0,x,y,48);g2.addColorStop(0,'rgba(255,215,80,'+(.5+.2*Math.sin(t*5))+')');g2.addColorStop(1,'rgba(255,215,80,0)');cx.fillStyle=g2;el(x,y,48,48);cx.fillStyle='#7a4a1c';cx.fillRect(x-18,y-6,36,20);cx.fillStyle='#9a5e24';cx.beginPath();cx.moveTo(x-18,y-6);cx.quadraticCurveTo(x,y-22,x+18,y-6);cx.fill();cx.fillStyle='#ffd23f';cx.fillRect(x-18,y-7,36,4);cx.fillRect(x-3,y-10,6,24);cx.fillRect(x-18,y+10,36,3);cx.fillStyle='#fff6c0';el(x,y-2,2.5,3)}
  for(const it of items)if(vis(it))itemGlyph(it);
  for(const c of cr)if(vis(c)||(c.segs&&c.segs.some(vis)))drawC(c,r);
  for(const b of bul){if(b.k==='head'){const c2=HCOL(),a=Math.atan2(b.vy,b.vx);cx.save();cx.translate(b.x,b.y);cx.rotate(a);const g=cx.createRadialGradient(0,0,0,0,0,16);g.addColorStop(0,'#fff');g.addColorStop(.35,c2);g.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=g;el(-6,0,18,8);cx.restore();continue}if(b.k==='fire'){const u=Math.min(1,Math.max(0,b.l)/.42),rr=6+(1-u)*14;const g=cx.createRadialGradient(b.x,b.y,0,b.x,b.y,rr);g.addColorStop(0,'rgba(255,250,200,'+(.9*u+.1)+')');g.addColorStop(.4,'rgba(255,140,30,'+(.8*u+.1)+')');g.addColorStop(1,'rgba(200,30,0,0)');cx.fillStyle=g;el(b.x,b.y,rr,rr);continue}cx.fillStyle=bcol(b);if(b.k==='spike'){cx.save();cx.translate(b.x,b.y);cx.rotate(Math.atan2(b.vy,b.vx));cx.beginPath();cx.moveTo(9,0);cx.lineTo(-6,-3);cx.lineTo(-6,3);cx.fill();cx.restore()}else{const z2=b.k==='acid'?7:b.k==='homing'?4:5;el(b.x,b.y,z2,z2)}}
  for(const b of ebul){cx.fillStyle=b.k==='web'?'rgba(240,240,255,.95)':'#7be05a';el(b.x,b.y,6,6);cx.strokeStyle='rgba(0,0,0,.45)';cx.lineWidth=1.5;cx.stroke()}
  for(const z of zaps){cx.strokeStyle='rgba(255,245,120,'+Math.min(1,z.l*6)+')';cx.lineWidth=3;cx.beginPath();cx.moveTo(z.x1,z.y1);for(let i=1;i<5;i++)cx.lineTo(z.x1+(z.x2-z.x1)*i/5+R(-8,8),z.y1+(z.y2-z.y1)*i/5+R(-8,8));cx.lineTo(z.x2,z.y2);cx.stroke()}
  for(const o of booms){cx.fillStyle='rgba(168,240,58,'+Math.min(1,o.l*1.6)+')';el(o.x,o.y,o.r*(1.3-o.l),o.r*(1.3-o.l))}
  drawNest(vis);
  const pa=P.inv>0&&Math.floor(t*14)%2?.4:P.hid?.55:1;
  for(const k of clouds){const g=cx.createRadialGradient(k.x,k.y,0,k.x,k.y,k.r);g.addColorStop(0,'rgba(74,223,138,'+.4*Math.min(1,k.l)+')');g.addColorStop(1,'rgba(74,223,138,0)');cx.fillStyle=g;el(k.x,k.y,k.r,k.r);cx.fillStyle='rgba(200,255,210,'+.5*Math.min(1,k.l)+')';for(let i=0;i<6;i++){const a=i*1.05+t*.8,rr=k.r*(.3+.4*((i*.37+t*.3)%1));el(k.x+Math.cos(a)*rr,k.y+Math.sin(a)*rr,3,3)}}
  {const pr2=r*.42,f=({beetle,mantis:mantisP,scorp:scorpP})[species];
    if(P.guard>0){cx.strokeStyle='rgba(200,184,255,'+(.5+.3*Math.sin(t*8))+')';cx.lineWidth=4;cx.setLineDash([12,10]);cx.beginPath();cx.arc(P.x,P.y,r*1.9,0,7);cx.stroke();cx.setLineDash([]);cx.fillStyle='rgba(200,184,255,.1)';el(P.x,P.y,r*1.9,r*1.9)}
    for(const q of pets){if(q.ko>0)continue;f(q.x,q.y,q.a,pr2,q.walk,1,VL(P.lvl),false,q.bt||0);if(q.hp<1){cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(q.x-pr2,q.y-pr2-10,pr2*2,4);cx.fillStyle='#c8b8ff';cx.fillRect(q.x-pr2,q.y-pr2-10,pr2*2*Math.max(0,q.hp),4)}}}
  if(P.roll>0)ball(P.x,P.y,r,VL(P.lvl));
  else if(P.fx.wing<=0)({beetle,mantis:mantisP,scorp:scorpP})[species](P.x,P.y,P.spin>0?t*18:P.ang,r,P.walk,pa,VL(P.lvl),false,P.biteT);glam(P.x,P.y,r,P.lvl);
  for(const l of leaves){if(!vis(l))continue;cx.save();cx.translate(l.x,l.y);cx.rotate(l.a);
    cx.fillStyle='rgba(0,0,0,.22)';el(8,10,l.r,l.r*.55);
    const lg=cx.createLinearGradient(0,-l.r*.5,0,l.r*.5);lg.addColorStop(0,'#6fae49');lg.addColorStop(1,'#3d7a2c');
    cx.globalAlpha=Math.hypot(P.x-l.x,P.y-l.y)<l.r?.7:.96;cx.fillStyle=lg;cx.beginPath();cx.moveTo(-l.r,0);cx.quadraticCurveTo(0,-l.r*.75,l.r,0);cx.quadraticCurveTo(0,l.r*.75,-l.r,0);cx.fill();
    cx.strokeStyle='rgba(210,240,160,.55)';cx.lineWidth=2;cx.beginPath();cx.moveTo(-l.r*.95,0);cx.lineTo(l.r*.95,0);for(let k=-2;k<=2;k++){cx.moveTo(k*l.r*.3,0);cx.lineTo(k*l.r*.3+l.r*.18,-l.r*.28);cx.moveTo(k*l.r*.3,0);cx.lineTo(k*l.r*.3+l.r*.18,l.r*.28)}cx.stroke();cx.restore();cx.globalAlpha=1}
  if(P.fx.wing>0&&!(P.roll>0))({beetle,mantis:mantisP,scorp:scorpP})[species](P.x,P.y,P.spin>0?t*18:P.ang,r,P.walk,pa,VL(P.lvl),true,P.biteT);glam(P.x,P.y,r,P.lvl);
  if(P.lvl>=19){const hy=P.y-r*1.35,c2=HCOL(),pu=1+.15*Math.sin(t*8),g=cx.createRadialGradient(P.x,hy,0,P.x,hy,r*.45*pu);g.addColorStop(0,'#fff');g.addColorStop(.4,c2);g.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=g;el(P.x,hy,r*.45*pu,r*.45*pu);cx.strokeStyle=c2;cx.lineWidth=2;cx.beginPath();cx.arc(P.x,hy,r*.22,t*4,t*4+4.5);cx.stroke()}
  if(P.fx.orbit>0){const R3=r*2.1+14;for(let j=0;j<3;j++){const a=P.orb+j*2.094,ox=P.x+Math.cos(a)*R3,oy=P.y+Math.sin(a)*R3;cx.save();cx.translate(ox,oy);cx.rotate(a+1.57);cx.fillStyle='#5fe0c0';cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(0,-11);cx.lineTo(9,-6);cx.quadraticCurveTo(8,6,0,11);cx.quadraticCurveTo(-8,6,-9,-6);cx.closePath();cx.fill();cx.stroke();cx.restore()}}
  if(P.fx.frost>0){const FR=r*2.4+110;const g4=cx.createRadialGradient(P.x,P.y,FR*.5,P.x,P.y,FR);g4.addColorStop(0,'rgba(160,230,255,0)');g4.addColorStop(1,'rgba(160,230,255,.22)');cx.fillStyle=g4;el(P.x,P.y,FR,FR);cx.strokeStyle='rgba(200,245,255,.6)';cx.lineWidth=2;cx.setLineDash([4,10]);cx.beginPath();cx.arc(P.x,P.y,FR,t*.5,t*.5+6.28);cx.stroke();cx.setLineDash([])}
  if(P.fx.thorn>0){cx.fillStyle='rgba(255,138,58,.85)';for(let i=0;i<10;i++){const a=i*.628+t,R4=r*1.45;cx.beginPath();cx.moveTo(P.x+Math.cos(a-.12)*R4,P.y+Math.sin(a-.12)*R4);cx.lineTo(P.x+Math.cos(a)*(R4+10),P.y+Math.sin(a)*(R4+10));cx.lineTo(P.x+Math.cos(a+.12)*R4,P.y+Math.sin(a+.12)*R4);cx.fill()}}
  if(P.biteT>0){const k=Math.min(1,P.biteT*4),ca=Math.cos(P.ang),sa=Math.sin(P.ang);
    if(species==='mantis'){cx.lineCap='round';for(const o of [0,.3]){cx.strokeStyle='rgba(235,255,215,'+k*(1-o)+')';cx.lineWidth=6-o*8;cx.beginPath();cx.arc(P.x,P.y,r*SP().reach+8-o*22,P.ang-1.35+o,P.ang+1.35-o);cx.stroke()}}
    else if(species==='scorp'){const L3=r*SP().reach+16;cx.strokeStyle='rgba(120,255,160,'+k+')';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(P.x+ca*r,P.y+sa*r);cx.lineTo(P.x+ca*L3,P.y+sa*L3);cx.stroke();cx.fillStyle='rgba(120,255,160,'+k*.5+')';el(P.x+ca*L3,P.y+sa*L3,12,12)}
    else{cx.strokeStyle='rgba(255,230,150,'+k+')';cx.lineWidth=5;for(const o of [0,14]){cx.beginPath();cx.arc(P.x+ca*o,P.y+sa*o,r*SP().reach+4,P.ang-.9,P.ang+.9);cx.stroke()}}}
  if(P.spin>0){cx.strokeStyle='rgba(230,255,210,.85)';cx.lineWidth=5;cx.lineCap='round';const R6=r*SP().reach+10;for(let j=0;j<3;j++){const a=t*18+j*2.094;cx.beginPath();cx.arc(P.x,P.y,R6,a,a+1.2);cx.stroke()}cx.fillStyle='rgba(230,255,210,.12)';el(P.x,P.y,R6,R6)}
  for(const p of parts){cx.globalAlpha=Math.max(0,Math.min(1,p.l*2));cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,3,0,7);cx.fill()}cx.globalAlpha=1;
  if(bird.st!=='idle'){const k=bird.st==='strike'?1:1-bird.tm/3,br=70+r;BIRDV={k,br};
    cx.fillStyle=`rgba(10,5,0,${.15+k*.4})`;el(bird.x,bird.y,br*(1.6-k*.6),br*(1.1-k*.4));
    cx.strokeStyle=`rgba(255,90,60,${.4+.4*Math.sin(t*14)})`;cx.lineWidth=3;cx.setLineDash([10,8]);cx.beginPath();cx.arc(bird.x,bird.y,br,0,7);cx.stroke();cx.setLineDash([]);
    const st=bird.st==='strike',al=st?0:Math.max(0,Math.min(1,bird.tm/1.6)),sc=br/55*(st?1.15:.55+.6*(1-al)),bx=bird.x,by=bird.y-al*420-(st?br*.15:0);if(st||bird.tm<1.6)drawBird(bx,by,sc,st,1-al*.6)}
  cx.textAlign='center';for(const p of txt){cx.globalAlpha=Math.min(1,p.l*2);cx.font=`800 ${p.big?22:15}px "Baloo 2",sans-serif`;cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.6)';cx.strokeText(p.s,p.x,p.y);cx.fillStyle=p.c;cx.fillText(p.s,p.x,p.y)}cx.globalAlpha=1;
  cx.setTransform(dpr,0,0,dpr,0,0);
  if(running&&EV&&!EV.done){const sx=(P.x-camx)*z,sy=(P.y-camy)*z,fa=Math.min(1,EV.l,(EVD[EV.k].l-EV.l));
    if(EV.k==='night'){const R7=r*z*2.2+110,g3=cx.createRadialGradient(sx,sy,R7*.55,sx,sy,R7*2.2);g3.addColorStop(0,'rgba(6,6,30,0)');g3.addColorStop(1,'rgba(6,6,30,'+.82*fa+')');cx.fillStyle=g3;cx.fillRect(0,0,vw,vh);cx.fillStyle='rgba(255,250,180,'+.7*fa+')';for(let i=0;i<14;i++){const ph=t*.7+i*1.7,x=(i*137%vw)+Math.sin(ph)*30,y=(i*251%vh)+Math.cos(ph*1.3)*20;if(Math.sin(t*3+i)>0)el(x,y,2,2)}}
    else if(EV.k==='rain'){cx.fillStyle='rgba(40,70,120,'+.18*fa+')';cx.fillRect(0,0,vw,vh);cx.strokeStyle='rgba(190,220,255,'+.45*fa+')';cx.lineWidth=1.5;cx.beginPath();for(let i=0;i<70;i++){const x=((i*97+t*120)%(vw+60))-30,y=((i*173+t*900)%(vh+40))-20;cx.moveTo(x,y);cx.lineTo(x-5,y+16)}cx.stroke()}
    else if(EV.k==='honey'){cx.fillStyle='rgba(255,190,40,'+.08*fa+')';cx.fillRect(0,0,vw,vh)}
    if(chest){const cx2=(chest.x-camx)*z,cy2=(chest.y-camy)*z;if(cx2<0||cx2>vw||cy2<0||cy2>vh){const a=Math.atan2(cy2-vh/2,cx2-vw/2),m=30,ex=Math.max(m,Math.min(vw-m,vw/2+Math.cos(a)*vw)),ey=Math.max(m+90,Math.min(vh-m-120,vh/2+Math.sin(a)*vh));cx.save();cx.translate(ex,ey);cx.rotate(a);const pu=1.3+.2*Math.sin(t*8);cx.scale(pu,pu);cx.fillStyle='#ffd23f';cx.strokeStyle='#6a4010';cx.lineWidth=2;cx.beginPath();cx.moveTo(15,0);cx.lineTo(-8,-11);cx.lineTo(-8,11);cx.closePath();cx.fill();cx.stroke();cx.restore()}}}
  if(running){for(const c of cr){if(c.k!=='cent'&&c.k!=='snake'&&!c.boss)continue;const sx=(c.x-camx)*z,sy=(c.y-camy)*z;if(sx>0&&sx<vw&&sy>0&&sy<vh)continue;if(D(c,P)>1100)continue;
      const a=Math.atan2(sy-vh/2,sx-vw/2),m=26,ex=Math.max(m,Math.min(vw-m,vw/2+Math.cos(a)*vw)),ey=Math.max(m+90,Math.min(vh-m-120,vh/2+Math.sin(a)*vh));
      cx.save();cx.translate(ex,ey);cx.rotate(a);cx.fillStyle=c.boss?'rgba(255,20,20,1)':c.k==='snake'?'rgba(255,60,40,.9)':'rgba(255,150,40,.9)';if(c.boss)cx.scale(1.6,1.6);cx.beginPath();cx.moveTo(14,0);cx.lineTo(-8,-10);cx.lineTo(-8,10);cx.fill();cx.restore()}}
  if(running&&P.showT>0){const al=Math.max(0,Math.min(1,P.showT*1.5,(2.2-P.showT)*4));cx.save();cx.globalAlpha=al*.55;cx.fillStyle='#000';cx.fillRect(0,0,vw,vh);cx.restore();const R5=Math.min(vw,vh)*.15;({beetle,mantis:mantisP,scorp:scorpP})[species](vw/2,vh*.46,-Math.PI/2,R5,t*3,al,VL(P.lvl),false,0);glam(vw/2,vh*.46,R5,P.lvl);cx.globalAlpha=1}
  if(P.hid&&running){cx.fillStyle='rgba(155,211,90,.95)';cx.font='700 16px "Baloo 2",sans-serif';cx.textAlign='center';cx.fillText(T('Đang trốn dưới lá'),vw/2,vh-140)}
  if(joy.on&&running){cx.strokeStyle='rgba(255,248,234,.35)';cx.lineWidth=3;cx.beginPath();cx.arc(joy.ox,joy.oy,60,0,7);cx.stroke();
    const dx=joy.x-joy.ox,dy=joy.y-joy.oy,m=Math.min(60,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);cx.fillStyle='rgba(255,248,234,.45)';cx.beginPath();cx.arc(joy.ox+Math.cos(a)*m,joy.oy+Math.sin(a)*m,24,0,7);cx.fill()}
}
