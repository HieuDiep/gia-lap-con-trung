// Vẽ bọ cánh cứng
function legs(n,len,w,ph,col,lw){cx.strokeStyle=col;cx.lineWidth=lw;cx.lineCap='round';const rows=n/2;
  for(let i=0;i<n;i++){const side=i%2?1:-1,row=i>>1,o=row-(rows-1)/2,off=o*w,sw=Math.sin(ph+row*2+(side>0?Math.PI:0))*.35;
    cx.beginPath();cx.moveTo(off,0);const a=side*(Math.PI/2+o*.5+sw),mx=off+Math.cos(a)*len*.55,my=Math.sin(a)*len*.55;cx.lineTo(mx,my);cx.lineTo(mx+Math.cos(a+side*.5)*len*.5+o*len*.25,my+Math.sin(a+side*.5)*len*.5);cx.stroke()}}
function el(x,y,rx,ry,a=0){cx.beginPath();cx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),a,0,7);cx.fill()}
function beetle(x,y,a,r,ph,alpha,L,fly,bt){
  const T=tier(L),pal=PAL[VL(L)],mp=T?TIERS[T].c:pal,dk='#1f140c';
  cx.save();cx.translate(x,y);
  if(L>=8){const g=cx.createRadialGradient(0,0,r*.5,0,0,r*2.3);g.addColorStop(0,'rgba(255,220,90,'+(.35+.15*Math.sin(t*4))+')');g.addColorStop(1,'rgba(255,220,90,0)');cx.fillStyle=g;el(0,0,r*2.3,r*2.3)}
  cx.rotate(a);cx.globalAlpha=alpha;
  const lift=fly?r*.8:0;cx.fillStyle='rgba(0,0,0,'+(fly?.18:.28)+')';el(3+lift*.5,4+lift,r*1.15,r*.85);
  if(fly)cx.scale(1.12,1.12);
  if(!fly)legs(6,r*(1.05+L*.03),r*.55,ph,L>=5?pal[2]:dk,Math.max(2,r*(.12+L*.006)));
  if(fly){cx.fillStyle='rgba(220,245,255,.5)';const f=Math.sin(t*40)*.35;el(-r*.3,-r*.9,r*1.1,r*.38,-.5+f);el(-r*.3,r*.9,r*1.1,r*.38,.5-f)}
  cx.fillStyle=dk;el(r*.95,0,r*.42,r*.38);
  if(T){const hp=()=>{cx.beginPath();cx.moveTo(r*.6,-r*.36);cx.quadraticCurveTo(r*1.22,-r*.46,r*1.34,0);cx.quadraticCurveTo(r*1.22,r*.46,r*.6,r*.36);cx.quadraticCurveTo(r*.5,0,r*.6,-r*.36);cx.closePath()};const gH=cx.createLinearGradient(r*.6,-r*.4,r*1.3,r*.4);gH.addColorStop(0,mp[0]);gH.addColorStop(.5,mp[1]);gH.addColorStop(1,mp[2]);cx.fillStyle=gH;hp();cx.fill();
    plate(r,T,hp,{b:[r*.6,-r*.4,r*.75,r*.8],rv:[[r*.7,-r*.24],[r*.7,r*.24]],gem:T>=4?[r*.86,0,r*.09]:null});
    cx.fillStyle='rgba(10,10,14,.92)';cx.beginPath();cx.moveTo(r*1.1,-r*.31);cx.quadraticCurveTo(r*1.25,0,r*1.1,r*.31);cx.lineTo(r*1.03,r*.27);cx.quadraticCurveTo(r*1.16,0,r*1.03,-r*.27);cx.closePath();cx.fill();
    const ec=T>=5?'#5af0ff':T===4?'#ffb43a':'#e8f0ff';cx.fillStyle=ec;el(r*1.11,-r*.17,r*.035,r*.06);el(r*1.11,r*.17,r*.035,r*.06);
    if(T>=3){cx.strokeStyle=TRIM[T];cx.lineWidth=Math.max(1.5,r*.05);cx.beginPath();cx.moveTo(r*.58,0);cx.lineTo(r*.98,0);cx.stroke()}
    seams(r,T,[[r*.65,-r*.3,r*1.15,-r*.36],[r*.65,r*.3,r*1.15,r*.36]])}
  const op=bt>0?.5:0;
  if(L>=1){const m=r*(.28+.06*Math.min(L,6))*(L>=4?1.45:1);cx.strokeStyle=L>=8?'#ffd23f':dk;cx.lineWidth=Math.max(2,r*(.09+L*.006));cx.lineCap='round';
    for(const s of [-1,1]){cx.beginPath();cx.moveTo(r*1.2,s*r*.2);cx.quadraticCurveTo(r*1.25+m*.9,s*(r*.25+m*(.55+op)),r*1.25+m,s*(m*.1-op*m*.3));cx.stroke()}}
  else{cx.strokeStyle=dk;cx.lineWidth=Math.max(1.5,r*.08);cx.beginPath();cx.moveTo(r*1.2,-r*.15);cx.quadraticCurveTo(r*1.6,-r*.5,r*1.75,-r*.35);cx.moveTo(r*1.2,r*.15);cx.quadraticCurveTo(r*1.6,r*.5,r*1.75,r*.35);cx.stroke()}
  if(L>=2){const hl=r*(.4+(L-2)*.16),hw=r*(.16+L*.012);const g=cx.createLinearGradient(r,0,r*1.2+hl,0);g.addColorStop(0,pal[2]);g.addColorStop(1,L>=8?'#ffe680':pal[1]);cx.fillStyle=g;
    const hp2=()=>{cx.beginPath();cx.moveTo(r*.95,-hw);cx.quadraticCurveTo(r*1.2+hl*.6,-hw*.9,r*1.25+hl,-hw*.15);cx.lineTo(r*1.25+hl,hw*.15);cx.quadraticCurveTo(r*1.2+hl*.6,hw*.9,r*.95,hw);cx.closePath()};hp2();cx.fill();plate(r,T,hp2,{lite:1,b:[r*.95,-hw,hl+r*.3,hw*2],bands:T>=2?[[r*1.1+hl*.35,-hw,r*1.1+hl*.35,hw,r*1.15+hl*.35,0]]:null});crystals(r,T,[[r*1.1+hl*.5,-hw*.9,-1.2,r*.22],[r*1.1+hl*.5,hw*.9,1.2,r*.22]]);
    if(L>=5){cx.beginPath();cx.moveTo(r*1.25+hl*.85,-hw*.2);cx.lineTo(r*1.25+hl*.8,-hw*1.4);cx.lineTo(r*1.25+hl*.6,-hw*.4);cx.fill()}}
  if(L>=3){const g=cx.createRadialGradient(r*.35,-r*.2,r*.05,r*.45,0,r*.7);g.addColorStop(0,mp[0]);g.addColorStop(1,mp[2]);cx.fillStyle=g;el(r*.5,0,r*.36,r*.64);plate(r,T,()=>{cx.beginPath();cx.ellipse(r*.5,0,r*.36,r*.64,0,0,7)},{b:[r*.14,-r*.64,r*.72,r*1.28],rv:[[r*.3,-r*.45],[r*.3,r*.45],[r*.64,-r*.4],[r*.64,r*.4]],gem:[r*.45,0,r*.12],eng:()=>{cx.beginPath();cx.moveTo(r*.25,-r*.2);cx.quadraticCurveTo(r*.5,-r*.55,r*.74,-r*.15);cx.moveTo(r*.25,r*.2);cx.quadraticCurveTo(r*.5,r*.55,r*.74,r*.15);cx.stroke()}});seams(r,T,[[r*.2,0,r*.36,0],[r*.56,0,r*.8,0]]);
    if(0)for(const sg of [-1,1]){const pp=()=>{cx.beginPath();cx.moveTo(r*.22,sg*r*.5);cx.quadraticCurveTo(r*.45,sg*r*(.95+T*.05),r*.98,sg*r*(.82+T*.06));cx.quadraticCurveTo(r*.62,sg*r*.72,r*.72,sg*r*.46);cx.closePath()};const g2=cx.createLinearGradient(r*.3,0,r*.95,sg*r);g2.addColorStop(0,mp[2]);g2.addColorStop(.5,mp[1]);g2.addColorStop(1,mp[0]);cx.fillStyle=g2;pp();cx.fill();plate(r,T,pp,{b:[r*.22,sg>0?r*.45:-r*1.25,r*.8,r*.8],rv:[[r*.45,sg*r*.62]]})}}
  if(L>=6){const hl=r*(.7+(L-6)*.2);const th2=()=>{cx.beginPath();cx.moveTo(r*.3,-r*.2);cx.quadraticCurveTo(r*.9,-r*.3,r*.7+hl,-r*.05);cx.quadraticCurveTo(r*.9,r*.3,r*.3,r*.2);cx.closePath()};const gT=cx.createLinearGradient(r*.3,-r*.2,r*.7+hl,r*.2);gT.addColorStop(0,pal[2]);gT.addColorStop(.5,pal[1]);gT.addColorStop(1,pal[0]);cx.fillStyle=gT;th2();cx.fill();plate(r,T,th2,{lite:1,b:[r*.3,-r*.25,hl+r*.5,r*.5]});cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(r*.4,-r*.1);cx.lineTo(r*.6+hl,-r*.03);cx.stroke()}
  const ex=L>=3?-r*.42:-r*.1,erx=L>=3?r*.8:r;
  if(L>=5){cx.fillStyle=pal[2];const n=Math.min(3,1+((L-5)>>1));for(const s of [-1,1])for(let i=0;i<n;i++){const u=-r*.95+i*(r*1.5/n),wy=Math.sqrt(Math.max(0,1-((u-ex)/erx)**2))*r*.82;cx.beginPath();cx.moveTo(u-r*.12,s*wy*.92);cx.lineTo(u,s*(wy+r*(.22+L*.015)));cx.lineTo(u+r*.12,s*wy*.92);cx.fill()}}
  const g=cx.createRadialGradient(ex-r*.2,-r*.35,r*.1,ex,0,r*1.1);g.addColorStop(0,pal[0]);g.addColorStop(.5,pal[1]);g.addColorStop(1,pal[2]);cx.fillStyle=g;el(ex,0,erx,r*.82);
  plate(r,T,()=>{cx.beginPath();cx.ellipse(ex,0,erx,r*.82,0,0,7)},{lite:1,rv:[],b:[ex-erx,-r*.82,erx*2,r*1.64],bands:[-1,1].flatMap(sg=>[.5,.05,-.42].map(k=>[ex+erx*k,sg*r*.05,ex+erx*(k-.3),sg*r*.8,ex+erx*(k+.03),sg*r*.55])),rv:[-1,1].flatMap(sg=>[.66,.26,-.16,-.58].map(k=>[ex+erx*k,sg*r*.14])),eng:()=>{for(const sg of [-1,1]){cx.beginPath();cx.arc(ex-erx*.2,sg*r*.5,r*.12,0,5);cx.moveTo(ex+erx*.32,sg*r*.45);cx.bezierCurveTo(ex+erx*.15,sg*r*.68,ex-erx*.02,sg*r*.25,ex-erx*.18,sg*r*.48);cx.moveTo(ex-erx*.62,sg*r*.3);cx.quadraticCurveTo(ex-erx*.75,sg*r*.55,ex-erx*.55,sg*r*.62);cx.stroke()}},gem:T>=6?[ex+erx*.25,0,r*.17]:null});
  seams(r,T,[-1,1].map(sg=>[ex+erx*.75,sg*r*.34,ex+erx*.1,sg*r*.68,ex-erx*.6,sg*r*.52,ex-erx*.9,sg*r*.16]));
  crystals(r,T,[-1,1].flatMap(sg=>[[ex+erx*.35,sg*r*.78,sg*1.35,r*.34],[ex-erx*.25,sg*r*.8,sg*1.65,r*.42],[ex-erx*.82,sg*r*.48,sg*2.25,r*.3]]));
  cx.strokeStyle='rgba(0,0,0,.45)';cx.lineWidth=Math.max(1.5,r*.07);cx.beginPath();cx.moveTo(ex+erx*.95,0);cx.lineTo(ex-erx*1.05,0);cx.stroke();
  {cx.fillStyle=dk;for(const [sx,sy,sr] of [[.3,.38,.11],[-.35,.4,.13],[.3,-.38,.11],[-.35,-.4,.13],[-.75,.2,.08],[-.75,-.2,.08]]){cx.beginPath();cx.arc(sx*r+ex+r*.1,sy*r,sr*r,0,7);cx.fill()}}
  if(T>=3){cx.strokeStyle=TRIM[T];cx.lineWidth=Math.max(1.5,r*.05);cx.beginPath();cx.moveTo(ex+erx*.95,0);cx.lineTo(ex-erx*1.0,0);cx.stroke()}
  if(!T){cx.fillStyle='rgba(255,255,255,.5)';el(ex+r*.1,-r*.45,r*.35,r*.1,-.2);cx.fillStyle='#fff';cx.beginPath();cx.arc(r*1.1,-r*.2,r*.09,0,7);cx.arc(r*1.1,r*.2,r*.09,0,7);cx.fill()}
  if(P.fx.shield>0){cx.strokeStyle='rgba(143,180,255,'+(.6+.3*Math.sin(t*10))+')';cx.lineWidth=3;cx.fillStyle='rgba(143,180,255,.15)';cx.beginPath();cx.arc(r*.1,0,r*1.7,0,7);cx.fill();cx.stroke()}
  cx.restore();cx.globalAlpha=1}
