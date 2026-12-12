// Vẽ bọ ngựa, bọ cạp, hào quang, thanh máu
function mantisP(x,y,a,r,ph,alpha,L,fly,bt){
  const T=tier(L),bp=PAL_M[L],mp=T?TIERS[T].c:[bp[0],bp[1],bp[2]],dk=bp[2],e=bt>0?Math.min(1,bt/.1):0;
  cx.save();cx.translate(x,y);aura(r,L);cx.rotate(a);cx.scale(1.12,1.12);cx.globalAlpha=alpha;
  const lift=fly?r*.8:0;cx.fillStyle='rgba(0,0,0,'+(fly?.16:.24)+')';el(-r*.45+lift*.5,4+lift,r*1.55,r*.5);
  if(fly)cx.scale(1.12,1.12);
  cx.lineCap='round';cx.lineJoin='round';
  if(!fly){cx.strokeStyle=dk;cx.lineWidth=Math.max(1.4,r*.06);for(const [ax,ln,phs] of [[r*.12,1,0],[-r*.08,1.25,1.7]])for(const sg of [-1,1]){const sw=Math.sin(ph*1.4+phs+(sg>0?Math.PI:0))*.28;cx.beginPath();cx.moveTo(ax,sg*r*.06);cx.lineTo(ax+r*(.22+sw*.5)*ln,sg*r*.55*ln);cx.lineTo(ax-r*(.38-sw*.8)*ln,sg*r*1.0*ln);cx.stroke()}}
  // bụng
  const ga=cx.createLinearGradient(-r*1.8,0,r*.1,0);ga.addColorStop(0,bp[2]);ga.addColorStop(.4,bp[1]);ga.addColorStop(1,bp[0]);cx.fillStyle=ga;
  cx.beginPath();cx.moveTo(r*.12,0);cx.bezierCurveTo(r*.05,-r*.5,-r*1.2,-r*.55,-r*1.8,0);cx.bezierCurveTo(-r*1.2,r*.55,r*.05,r*.5,r*.12,0);cx.fill();
  if(T){const ab=()=>{cx.beginPath();cx.moveTo(r*.12,0);cx.bezierCurveTo(r*.05,-r*.5,-r*1.2,-r*.55,-r*1.8,0);cx.bezierCurveTo(-r*1.2,r*.55,r*.05,r*.5,r*.12,0);cx.closePath()};const c3=bp,gA=cx.createLinearGradient(-r*1.8,-r*.5,0,r*.5);gA.addColorStop(0,c3[2]);gA.addColorStop(.5,c3[1]);gA.addColorStop(1,c3[0]);cx.fillStyle=gA;ab();cx.fill();plate(r,T,ab,{lite:1,b:[-r*1.8,-r*.55,r*1.9,r*1.1],bands:[-1.22,-1.42,-1.6].map(x=>[x*r,-r*.42,x*r,r*.42,x*r-r*.1,0])})}
  cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=1.2;for(let i=0;i<3;i++){const u=-r*1.25-i*r*.15;cx.beginPath();cx.moveTo(u,-r*.25+i*r*.05);cx.quadraticCurveTo(u-r*.06,0,u,r*.25-i*r*.05);cx.stroke()}
  if(L>=3&&!fly){cx.fillStyle=bp[1];for(const sg of [-1,1])for(let i=0;i<3;i++){const u=-r*1.35+i*r*.36;cx.beginPath();cx.moveTo(u,sg*r*.26);cx.quadraticCurveTo(u+r*.12,sg*r*(.5+L*.015),u+r*.3,sg*r*.28);cx.fill()}}
  // cánh / giáp lưng
  if(fly){cx.fillStyle='rgba(230,250,255,.45)';const f=Math.sin(t*40)*.4;el(-r*.5,-r*.75,r*1.05,r*.4,-.6+f);el(-r*.5,r*.75,r*1.05,r*.4,.6-f)}
  else{const wp=sg=>{cx.beginPath();cx.moveTo(r*.14,sg*r*.03);cx.quadraticCurveTo(-r*.55,sg*r*.6,-r*1.6,sg*r*.05);cx.quadraticCurveTo(-r*.7,-sg*r*.06,r*.14,sg*r*.03);cx.closePath()};
    for(const sg of [1,-1]){const gw=cx.createLinearGradient(0,-r*.4,0,r*.4);gw.addColorStop(0,bp[0]);gw.addColorStop(.5,bp[1]);gw.addColorStop(1,bp[2]);cx.fillStyle=T?gw:'rgba(170,220,120,.85)';wp(sg);cx.fill();cx.strokeStyle='rgba(0,0,0,.3)';cx.lineWidth=1;cx.stroke();
      cx.beginPath();cx.moveTo(r*.05,sg*r*.08);cx.quadraticCurveTo(-r*.6,sg*r*.24,-r*1.35,sg*r*.07);cx.stroke();if(0)plate(r,T,()=>wp(sg),{b:[-r*1.6,sg>0?0:-r*.6,r*1.75,r*.6],bands:[-.35,-.8,-1.2].map(x=>[x*r+r*.08,sg*r*.05,x*r-r*.1,sg*r*.44,x*r+r*.02,sg*r*.3]),rv:[[r*0,sg*r*.08],[-r*.55,sg*r*.17],[-r*1.0,sg*r*.13]],eng:()=>{cx.beginPath();cx.arc(-r*.95,sg*r*.26,r*.08,0,5);cx.moveTo(-r*.2,sg*r*.2);cx.quadraticCurveTo(-r*.45,sg*r*.38,-r*.6,sg*r*.25);cx.stroke()}});seams(r,T,[[r*.1,sg*r*.1,-r*.6,sg*r*.46,-r*1.5,sg*r*.08]]);crystals(r,T,[[-r*.45,sg*r*.5,sg*1.75,r*.32],[-r*1.0,sg*r*.42,sg*2.1,r*.28]])}}
  // ngực
  const nk=()=>{cx.beginPath();cx.moveTo(r*.02,-r*.17);cx.lineTo(r*.58,-r*.1);cx.quadraticCurveTo(r*.72,-r*.22,r*.86,-r*.1);cx.lineTo(r*.86,r*.1);cx.quadraticCurveTo(r*.72,r*.22,r*.58,r*.1);cx.lineTo(r*.02,r*.17);cx.closePath()};
  const gn=cx.createLinearGradient(0,-r*.15,0,r*.15);gn.addColorStop(0,mp[0]);gn.addColorStop(1,mp[2]);cx.fillStyle=gn;nk();cx.fill();plate(r,T,nk,{b:[0,-r*.2,r*.9,r*.4],rv:[[r*.14,-r*.09],[r*.14,r*.09],[r*.44,0]],gem:[r*.68,0,r*.075]});seams(r,T,[[r*.05,0,r*.6,0]]);
  // đầu
  const hx=r*1.0;cx.fillStyle=bp[0];cx.beginPath();cx.moveTo(hx-r*.14,-r*.3);cx.quadraticCurveTo(hx+r*.05,-r*.16,hx+r*.24,0);cx.quadraticCurveTo(hx+r*.05,r*.16,hx-r*.14,r*.3);cx.quadraticCurveTo(hx-r*.26,0,hx-r*.14,-r*.3);cx.fill();
  if(T){const hh=()=>{cx.beginPath();cx.moveTo(hx-r*.24,-r*.17);cx.quadraticCurveTo(hx-r*.02,-r*.21,hx+r*.14,0);cx.quadraticCurveTo(hx-r*.02,r*.21,hx-r*.24,r*.17);cx.quadraticCurveTo(hx-r*.32,0,hx-r*.24,-r*.17);cx.closePath()};cx.fillStyle=TIERS[T].c[1];hh();cx.fill();plate(r,T,hh,{b:[hx-r*.3,-r*.21,r*.45,r*.42],gem:T>=4?[hx-r*.08,0,r*.06]:null});if(T>=3){cx.fillStyle=TRIM[T];cx.beginPath();cx.moveTo(hx-r*.24,-r*.05);cx.lineTo(hx-r*.5,0);cx.lineTo(hx-r*.24,r*.05);cx.fill()}}
  cx.fillStyle=L>=7?'#ff3b5c':'#e8f59a';el(hx-r*.1,-r*.27,r*.12,r*.11);el(hx-r*.1,r*.27,r*.12,r*.11);cx.fillStyle='rgba(0,0,0,.7)';el(hx-r*.06,-r*.27,r*.04,r*.04);el(hx-r*.06,r*.27,r*.04,r*.04);
  if(L>=8){cx.fillStyle='#ffd23f';for(const yy of [-.12,0,.12]){cx.beginPath();cx.moveTo(hx-r*.2,yy*r-r*.04);cx.lineTo(hx-r*.38,yy*r);cx.lineTo(hx-r*.2,yy*r+r*.04);cx.fill()}}
  cx.strokeStyle=dk;cx.lineWidth=1.2;cx.beginPath();cx.moveTo(hx+r*.05,-r*.06);cx.quadraticCurveTo(hx+r*.5,-r*.2,hx+r*.95,-r*.55);cx.moveTo(hx+r*.05,r*.06);cx.quadraticCurveTo(hx+r*.5,r*.2,hx+r*.95,r*.55);cx.stroke();
  // chân bắt mồi
  const fl=1+L*.05,lerp=(u,v)=>u+(v-u)*e;
  for(const sg of [-1,1]){const bx=r*.78,by=sg*r*.09,cxp=lerp(r*1.0,r*1.05),cyp=sg*lerp(r*.2,r*.22),fx=cxp+lerp(r*.45,r*.6)*fl,fy=sg*lerp(r*.36,r*.38),tx=fx+lerp(-r*.36,r*.75)*fl,ty=sg*lerp(r*.17,r*.12);
    cx.fillStyle=bp[1];limb(bx,by,cxp,cyp,r*.05,r*.06);cx.fill();
    const fw=r*(.11+L*.007),gf=cx.createLinearGradient(cxp,cyp,fx,fy);gf.addColorStop(0,bp[1]);gf.addColorStop(1,bp[0]);cx.fillStyle=gf;limb(cxp,cyp,fx,fy,fw,fw*.8);cx.fill();cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=1;cx.stroke();plate(r,T,()=>limb(cxp,cyp,fx,fy,fw,fw*.8),{b:[Math.min(cxp,fx),Math.min(cyp,fy)-fw,Math.abs(fx-cxp)+1,Math.abs(fy-cyp)+fw*2],rv:[[(cxp*2+fx)/3,(cyp*2+fy)/3]]});
    cx.fillStyle=L>=8?'#ffd23f':dk;const n=3+Math.min(4,L>>1),aa=Math.atan2(fy-cyp,fx-cxp);let nx=-Math.sin(aa),ny=Math.cos(aa);if(ny*sg>0){nx=-nx;ny=-ny}
    for(let i=1;i<=n;i++){const u=i/(n+1),px=cxp+(fx-cxp)*u+nx*fw*.8,py=cyp+(fy-cyp)*u+ny*fw*.8,ln=r*(.07+L*.006);cx.beginPath();cx.moveTo(px-Math.cos(aa)*2,py-Math.sin(aa)*2);cx.lineTo(px+nx*ln,py+ny*ln);cx.lineTo(px+Math.cos(aa)*2,py+Math.sin(aa)*2);cx.fill()}
    cx.fillStyle=mp[0];limb(fx,fy,tx,ty,fw*.6,fw*.3);cx.fill();cx.strokeStyle=dk;cx.lineWidth=Math.max(1.5,r*.04);cx.beginPath();const ta=Math.atan2(ty-fy,tx-fx);cx.moveTo(tx,ty);cx.quadraticCurveTo(tx+Math.cos(ta)*r*.12,ty+Math.sin(ta)*r*.12,tx+Math.cos(ta+sg*-1.6)*r*.1,ty+Math.sin(ta+sg*-1.6)*r*.1);cx.stroke()}
  shieldFX(r);cx.restore();cx.globalAlpha=1}
function scorpP(x,y,a,r,ph,alpha,L,fly,bt){
  const T=tier(L),pal=['#e8b860','#b07a30','#4a2e10'],mp=T?TIERS[T].c:pal,dk='#2a1a0c',e=bt>0?Math.min(1,bt/.1):0,gl=false;
  cx.save();cx.translate(x,y);aura(r,L);cx.rotate(a);cx.globalAlpha=alpha;
  const lift=fly?r*.8:0;cx.fillStyle='rgba(0,0,0,'+(fly?.16:.25)+')';el(-r*.2+lift*.5,4+lift,r*1.35,r*.8);
  if(fly){cx.scale(1.12,1.12);cx.fillStyle='rgba(230,250,255,.45)';const f=Math.sin(t*40)*.4;el(-r*.2,-r*.8,r*.9,r*.35,-.5+f);el(-r*.2,r*.8,r*.9,r*.35,.5-f)}
  if(!fly){cx.save();cx.translate(-r*.15,0);legs(8,r*1.25,r*.26,ph,dk,Math.max(1.6,r*.08));cx.restore()}
  // càng
  const op=lerpN(.25,.85,e);
  for(const sg of [-1,1]){const ex1=r*.95,ey1=sg*r*.85,hx=r*(1.45+e*.2),hy=sg*r*.62,hw=r*(.34+L*.02),hh=r*(.22+L*.012);
    cx.strokeStyle=pal[2];cx.lineWidth=Math.max(3,r*.15);cx.beginPath();cx.moveTo(r*.55,sg*r*.3);cx.lineTo(ex1,ey1);cx.lineTo(hx-hw*.7,hy);cx.stroke();
    cx.fillStyle=pal[1];const fx0=hx+hw*.75,fl=r*(.5+L*.03);
    for(const k of [-1,1]){const ang=k*op*.5,tx=fx0+Math.cos(ang)*fl,ty=hy+Math.sin(ang)*fl;cx.beginPath();cx.moveTo(fx0-r*.05,hy-k*hh*.55);cx.quadraticCurveTo(fx0+fl*.5,hy+k*hh*.1+Math.sin(ang)*fl*.2-k*r*.12,tx,ty);cx.quadraticCurveTo(fx0+fl*.4,hy+Math.sin(ang)*fl*.4,fx0,hy);cx.closePath();cx.fill();cx.strokeStyle='rgba(0,0,0,.3)';cx.lineWidth=1;cx.stroke()}
    const gh=cx.createRadialGradient(hx-hw*.3,hy-hh*.4,1,hx,hy,hw*1.2);gh.addColorStop(0,pal[0]);gh.addColorStop(1,pal[2]);cx.fillStyle=gh;el(hx,hy,hw,hh,sg*.15);cx.strokeStyle='rgba(0,0,0,.3)';cx.stroke();plate(r,T,()=>{cx.beginPath();cx.ellipse(hx,hy,hw,hh,sg*.15,0,7)},{lite:1,b:[hx-hw,hy-hh,hw*2,hh*2],rv:[[hx-hw*.45,hy],[hx+hw*.1,hy-sg*hh*.45]],bands:[[hx-hw*.1,hy-hh,hx-hw*.1,hy+hh,hx+hw*.05,hy]]});if(T>=4){cx.fillStyle=TIERS[T].c[0];cx.strokeStyle=TRIM[T];cx.lineWidth=1;for(let i=0;i<3;i++){const px=hx-hw*.55+i*hw*.45;cx.beginPath();cx.moveTo(px-r*.05,hy+sg*hh*.85);cx.lineTo(px,hy+sg*(hh+r*.15));cx.lineTo(px+r*.05,hy+sg*hh*.85);cx.closePath();cx.fill();cx.stroke()}}crystals(r,T,[[hx,hy+sg*hh,sg*1.57,r*.3]]);
    if(gl){cx.strokeStyle='rgba(90,240,255,.75)';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(hx,hy,hw,hh,sg*.15,0,7);cx.stroke()}}
  // thân
  const bd=()=>{cx.beginPath();cx.moveTo(r*.25,-r*.5);cx.quadraticCurveTo(-r*.6,-r*.68,-r*1.15,-r*.22);cx.quadraticCurveTo(-r*1.25,0,-r*1.15,r*.22);cx.quadraticCurveTo(-r*.6,r*.68,r*.25,r*.5);cx.closePath()};
  const gb=cx.createLinearGradient(0,-r*.6,0,r*.6);gb.addColorStop(0,pal[0]);gb.addColorStop(.5,pal[1]);gb.addColorStop(1,pal[2]);cx.fillStyle=gb;bd();cx.fill();
  cx.save();bd();cx.clip();cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=1.4;for(let i=0;i<5;i++){const xi=r*.1-i*r*.25;cx.beginPath();cx.moveTo(xi,-r*.7);cx.quadraticCurveTo(xi-r*.08,0,xi,r*.7);cx.stroke()}cx.beginPath();cx.moveTo(r*.2,0);cx.lineTo(-r*1.2,0);cx.strokeStyle='rgba(0,0,0,.18)';cx.stroke();cx.restore();
  plate(r,T,bd,{lite:1,b:[-r*1.2,-r*.6,r*1.45,r*1.2],rv:[-1,1].flatMap(sg=>[0,-.25,-.5,-.75].map(x=>[x*r,sg*r*.44])),eng:()=>{cx.beginPath();cx.arc(-r*.5,0,r*.2,0,7);cx.moveTo(-r*.1,-r*.25);cx.quadraticCurveTo(-r*.5,-r*.05,-r*.9,-r*.25);cx.moveTo(-r*.1,r*.25);cx.quadraticCurveTo(-r*.5,r*.05,-r*.9,r*.25);cx.stroke()}});seams(r,T,[[r*.1,-r*.3,-r*.95,-r*.24],[r*.1,r*.3,-r*.95,r*.24]]);crystals(r,T,[-1,1].flatMap(sg=>[[-r*.15,sg*r*.56,sg*1.6,r*.3],[-r*.7,sg*r*.5,sg*1.95,r*.26]]));
  const cp=()=>{cx.beginPath();cx.moveTo(r*.2,-r*.46);cx.quadraticCurveTo(r*.85,-r*.42,r*.85,0);cx.quadraticCurveTo(r*.85,r*.42,r*.2,r*.46);cx.quadraticCurveTo(r*.1,0,r*.2,-r*.46)};
  const gc=cx.createLinearGradient(r*.2,-r*.4,r*.8,r*.4);gc.addColorStop(0,mp[0]);gc.addColorStop(1,mp[2]);cx.fillStyle=gc;cp();cx.fill();cx.strokeStyle='rgba(0,0,0,.3)';cx.lineWidth=1.2;cx.stroke();plate(r,T,cp,{b:[r*.1,-r*.46,r*.75,r*.92],rv:[[r*.27,-r*.32],[r*.27,r*.32]],gem:[r*.42,0,r*.1]});
  cx.fillStyle=gl?'#5af0ff':'#111';el(r*.62,-r*.08,r*.06,r*.06);el(r*.62,r*.08,r*.06,r*.06);
  if(gl){cx.strokeStyle='rgba(90,240,255,.6)';cx.lineWidth=1.5;bd();cx.stroke();cp();cx.stroke()}
  // đuôi
  const tl=1+L*.04,tp=u=>({x:-r*1.1-Math.sin(u*Math.PI*.9)*r*.8*tl+u*r*1.0*tl+e*u*u*r*2.2,y:Math.sin(u*Math.PI)*r*.12});
  const n=6;let q0=tp(0),qa=0;
  for(let i=1;i<=n;i++){const q1=tp(i/n),mx=(q0.x+q1.x)/2,my=(q0.y+q1.y)/2,ln=Math.hypot(q1.x-q0.x,q1.y-q0.y);qa=Math.atan2(q1.y-q0.y,q1.x-q0.x);const w=r*(.25-i*.02)*(1+L*.02);
    const g=cx.createLinearGradient(mx,my-w,mx,my+w);g.addColorStop(0,pal[0]);g.addColorStop(1,pal[2]);cx.fillStyle=g;el(mx,my,ln*.62+w*.3,w,qa);cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=1;cx.stroke();if(T)plate(r,T,()=>{cx.beginPath();cx.ellipse(mx,my,ln*.62+w*.3,w,qa,0,7)},{lite:1,b:[mx-w,my-w,w*2,w*2]});
    if(L>=5&&i<n){cx.fillStyle=pal[2];const nx=-Math.sin(qa),ny=Math.cos(qa);for(const sg of [-1,1]){cx.beginPath();cx.moveTo(mx-Math.cos(qa)*w*.3+nx*sg*w*.8,my-Math.sin(qa)*w*.3+ny*sg*w*.8);cx.lineTo(mx+nx*sg*(w+r*.13),my+ny*sg*(w+r*.13));cx.lineTo(mx+Math.cos(qa)*w*.3+nx*sg*w*.8,my+Math.sin(qa)*w*.3+ny*sg*w*.8);cx.fill()}}
    if(gl){cx.strokeStyle='rgba(90,240,255,.55)';cx.beginPath();cx.ellipse(mx,my,ln*.62+w*.3,w,qa,0,7);cx.stroke()}
    q0=q1}
  const vc=L>=4?'#4adf8a':'#e8c24a',cs=Math.cos(qa),sn=Math.sin(qa),bx=q0.x+cs*r*.12,by=q0.y+sn*r*.12;cx.fillStyle=vc;el(bx,by,r*.2,r*.15,qa);
  cx.beginPath();cx.moveTo(bx+cs*r*.12-sn*r*.08,by+sn*r*.12+cs*r*.08);cx.quadraticCurveTo(bx+cs*r*.45,by+sn*r*.45,bx+cs*r*.42+sn*r*.15,by+sn*r*.42-cs*r*.15);cx.quadraticCurveTo(bx+cs*r*.3,by+sn*r*.3,bx+cs*r*.12+sn*r*.08,by+sn*r*.12-cs*r*.08);cx.fill();
  if(e>0){cx.fillStyle='rgba(74,223,138,.35)';el(bx+cs*r*.4,by+sn*r*.4,r*.35,r*.35)}
  shieldFX(r);cx.restore();cx.globalAlpha=1}
const lerpN=(a,b,u)=>a+(b-a)*u;
function ball(x,y,r,L){const T=tier(L),pal=T?TIERS[T].c:PAL[L];cx.save();cx.translate(x,y);cx.fillStyle='rgba(0,0,0,.3)';el(4,6,r*1.05,r*.9);
  const g=cx.createRadialGradient(-r*.35,-r*.35,r*.1,0,0,r*1.1);g.addColorStop(0,pal[0]);g.addColorStop(.5,pal[1]);g.addColorStop(1,pal[2]);cx.fillStyle=g;el(0,0,r,r);
  cx.save();cx.beginPath();cx.arc(0,0,r,0,7);cx.clip();cx.rotate(P.ang);const sh=(P.walk*6)%(r*.9);cx.strokeStyle='rgba(0,0,0,.4)';cx.lineWidth=Math.max(2,r*.09);
  for(let i=-3;i<=3;i++){const xx=i*r*.45-sh;const w=Math.sqrt(Math.max(0,1-(xx/r)**2));cx.beginPath();cx.moveTo(xx,-r);cx.quadraticCurveTo(xx-r*.25*w,0,xx,r);cx.stroke()}cx.restore();
  if(T){cx.fillStyle=pal[0];for(let i=0;i<6;i++){const a=i*1.047+P.walk*.5;rivet(Math.cos(a)*r*.75,Math.sin(a)*r*.75,Math.max(1.5,r*.06),T)}}
  cx.strokeStyle=T>=3?TRIM[T]:'rgba(0,0,0,.5)';cx.lineWidth=Math.max(2,r*.07);cx.beginPath();cx.arc(0,0,r,0,7);cx.stroke();cx.fillStyle='rgba(255,255,255,.55)';el(-r*.35,-r*.42,r*.3,r*.14,-.6);
  shieldFX(r);cx.restore()}
function glam(x,y,r,L){const e=ERA(L);if(e<1)return;cx.save();cx.translate(x,y);
  if(0){cx.save();cx.rotate(t*.5);for(let i=0;i<8;i++){cx.rotate(.785);const g=cx.createLinearGradient(0,0,r*2.7,0);g.addColorStop(0,'rgba(255,240,180,.35)');g.addColorStop(1,'rgba(255,240,180,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(r*.8,-r*.13);cx.lineTo(r*2.7,0);cx.lineTo(r*.8,r*.13);cx.fill()}cx.restore()}
  if(0){const h=(t*60)%360;cx.strokeStyle='hsla('+h+',100%,70%,.6)';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,r*1.6,0,7);cx.stroke();cx.strokeStyle='hsla('+((h+120)%360)+',100%,75%,.35)';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,r*1.72,0,7);cx.stroke()}
  if(0){const n=3+e;for(let i=0;i<n;i++){const a=t*1.6+i*6.283/n,px=Math.cos(a)*r*1.45,py=Math.sin(a)*r*1.45,q=4+e*.6;cx.fillStyle='hsl('+((i*50+t*80)%360)+',90%,75%)';cx.beginPath();cx.moveTo(px,py-q*1.8);cx.lineTo(px+q,py);cx.lineTo(px,py+q*1.8);cx.lineTo(px-q,py);cx.closePath();cx.fill();cx.strokeStyle='#fff';cx.lineWidth=1;cx.stroke()}}
  const n=2+e;cx.fillStyle='rgba(255,250,220,.8)';for(let i=0;i<n;i++){const ph=(t*1.3+i*.618)%1,a=i*2.4,rr=r*(.4+((i*.37)%1)*.9),px=Math.cos(a)*rr,py=Math.sin(a)*rr,q=(1-Math.abs(ph*2-1))*(3+e*.7);if(q<.4)continue;cx.beginPath();cx.moveTo(px,py-q*2);cx.lineTo(px+q*.4,py);cx.lineTo(px,py+q*2);cx.lineTo(px-q*.4,py);cx.closePath();cx.moveTo(px-q*2,py);cx.lineTo(px,py+q*.4);cx.lineTo(px+q*2,py);cx.lineTo(px,py-q*.4);cx.closePath();cx.fill()}
  if(e>=5){cx.strokeStyle='rgba(255,215,80,.95)';cx.lineWidth=3;cx.beginPath();cx.ellipse(0,-r*1.35,r*.5,r*.16,0,0,7);cx.stroke()}
  cx.restore()}
function hpbar(c){if(c.hp>=c.max)return;const w=Math.max(22,Math.min(70,c.r*1.8));cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(c.x-w/2,c.y-c.r-14,w,5);cx.fillStyle=c.prey?'#9bd35a':'#ff5b45';cx.fillRect(c.x-w/2,c.y-c.r-14,w*Math.max(0,c.hp/c.max),5)}
