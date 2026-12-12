// Tổ: vật liệu, nâng cấp tổ, con thợ kiếm ăn, quái kéo tới phá tổ
const NESTD={beetle:{n:T('Ụ đất'),m:T('cục đất'),mc:['#9a6a3a','#5a3818']},mantis:{n:T('Ổ trứng bọt'),m:T('cành khô'),mc:['#a07a48','#5a3a1a']},scorp:{n:T('Hang đá'),m:T('viên sỏi'),mc:['#c0bcb2','#6e6a62']}};
let NEST=null,mats=[],workers=[];
const ND=()=>NESTD[species],nestNeed=lv=>8+lv*6,nestR=()=>46+NEST.lv*6,nestBonus=()=>NEST?NEST.lv-1:0,nestCap=()=>4+NEST.lv*2;
function nestReset(){NEST={x:P.x-120,y:P.y+70,lv:1,mat:0,hp:300,max:300,food:0,raidT:110,alarm:0,warnT:0};mats=[];workers=[];P.carry=0;for(let i=0;i<90;i++)addMat()}
function addMat(){if(!NEST)return;const p=Math.random()<.4?ring(200,900):away(200);mats.push({x:p.x,y:p.y,a:R(0,6.28),bob:R(0,6)})}
function nestLvUp(){NEST.mat-=nestNeed(NEST.lv);NEST.lv++;NEST.max=300+(NEST.lv-1)*180;NEST.hp=NEST.max;P.hp=maxhp();
  toast(T('TỔ LÊN CẤP ')+NEST.lv+'!',T('Thêm máu tối đa, nở thêm con thợ đi kiếm ăn'));burst(NEST.x,NEST.y,'#ffd23f',30,260);snd(660,.2,'triangle',.06);snd(990,.3,'triangle',.05)}
function nestAdd(n){NEST.mat+=n;while(NEST.mat>=nestNeed(NEST.lv))nestLvUp()}
function nestStep(dt,r){if(!NEST)return;const N=NEST,nr=nestR(),cap=nestCap();
  for(let i=mats.length-1;i>=0;i--){const m=mats[i];if(P.carry<cap&&D(m,P)<r+14){P.carry++;m.gone=1;mats.splice(i,1);setTimeout(addMat,5000);snd(520,.06,'triangle',.04);ftxt(m.x,m.y,'+1 '+ND().m,'#e8c890')}}
  if(D(N,P)<nr+r){
    if(P.carry){ftxt(N.x,N.y-nr,'+'+P.carry+' '+ND().m,'#ffe9a8',true);nestAdd(P.carry);P.carry=0;snd(400,.12,'triangle',.05)}
    if(N.food>0&&P.hp<maxhp()){P.hp=Math.min(maxhp(),P.hp+maxhp()*.06*dt);N.food=Math.max(0,N.food-dt*.5)}
    if(N.hp<N.max)N.hp=Math.min(N.max,N.hp+N.max*.04*dt)}
  const nw=Math.min(8,N.lv);while(workers.length<nw){workers.push({x:N.x,y:N.y,a:R(0,6.28),walk:0,tg:null,c:0});if(workers.length>1)toast(T('Tổ nở thêm con thợ!'),T('Con thợ tự đi kiếm mồi và vật liệu mang về tổ'))}
  for(const w of workers){let tx,ty;
    if(w.c){tx=N.x;ty=N.y;if(D(w,N)<nr*.6){if(w.c===1){N.food+=1;gain(3+P.lvl,N.x,N.y)}else nestAdd(1);w.c=0}}
    else{if(w.tg&&w.tg.gone)w.tg=null;
      if(!w.tg){let bd=1e9;for(const f of food){if(f.cl)continue;const d=D(f,N);if(d<900&&d<bd){bd=d;w.tg=f}}for(const m of mats){if(m.cl)continue;const d=D(m,N)*.8;if(d<1100&&d<bd){bd=d;w.tg=m}}if(w.tg)w.tg.cl=1}
      if(w.tg){tx=w.tg.x;ty=w.tg.y;if(D(w,w.tg)<12){const fi=food.indexOf(w.tg),mi=mats.indexOf(w.tg);if(fi>=0){food.splice(fi,1);addFood();w.c=1}else if(mi>=0){mats.splice(mi,1);setTimeout(addMat,5000);w.c=2}w.tg.gone=1;w.tg=null}}
      else{tx=N.x+Math.cos(t*.3+w.a)*nr*1.5;ty=N.y+Math.sin(t*.3+w.a)*nr*1.5}}
    const d=Math.hypot(tx-w.x,ty-w.y);if(d>3){w.a=Math.atan2(ty-w.y,tx-w.x);const s=Math.min(d,170*dt);w.x+=Math.cos(w.a)*s;w.y+=Math.sin(w.a)*s;w.walk+=s*.15}}
  N.raidT-=dt;if(N.raidT<=0){N.raidT=R(70,100);raid()}
  N.alarm=Math.max(0,N.alarm-dt);N.warnT=Math.max(0,N.warnT-dt);
  if(N.hp<=0){const lost=N.lv>1;if(lost)N.lv--;N.max=300+(N.lv-1)*180;N.hp=N.max*.5;N.mat=0;N.food=0;while(workers.length>Math.min(8,N.lv))workers.pop();for(const c of cr)if(c.raid)c.raid=0;
    toast(T('TỔ BỊ PHÁ!'),lost?T('Tổ tụt xuống cấp ')+N.lv+T(', mất hết vật liệu'):T('Mất hết vật liệu, xây lại thôi'));snd(150,.6,'sawtooth',.07);shake=8}}
function raid(){const N=NEST,n=Math.min(2+Math.floor(N.lv/2)+DIFF[diff].more,7),a0=R(0,6.28);
  for(let i=0;i<n;i++){const c=mk(Math.random()<.6?'spider':'scorp',{big:1}),a=a0+R(-.5,.5),d=R(900,1100);c.x=Math.max(40,Math.min(W-40,N.x+Math.cos(a)*d));c.y=Math.max(40,Math.min(H-40,N.y+Math.sin(a)*d));c.raid=1;cr.push(c)}
  toast(T('⚠ Quái kéo tới phá tổ!'),n+T(' con đang tiến về tổ, quay về giữ tổ'));snd(240,.5,'sawtooth',.06)}
function raidMove(c,dt,r){const N=NEST;if(!N||D(c,P)<380)return false;const d=D(c,N),nr=nestR();c.cool=Math.max(0,c.cool-dt);c.hurt=Math.max(0,c.hurt-dt);
  if(d>nr*.85){c.a=A(c,N);const s=c.spd*.8*dt;c.x+=Math.cos(c.a)*s;c.y+=Math.sin(c.a)*s;c.walk+=dt*10}
  else{c.walk+=dt*4;N.hp-=(c.dmg||10)*.6*dt;N.alarm=1.5;if(D(P,N)>600&&N.warnT<=0){N.warnT=12;toast(T('TỔ ĐANG BỊ PHÁ!'),T('Chấm đỏ nhấp nháy trên bản đồ là vị trí tổ'));snd(300,.3,'square',.05)}}
  return true}
function drawNest(vis){if(!NEST)return;const N=NEST,s=nestR();
  for(const m of mats)if(vis(m))drawMat(m);
  cx.save();cx.translate(N.x,N.y);cx.fillStyle='rgba(0,0,0,.25)';el(4,6,s*1.15,s*.85);
  if(species==='beetle'){const g=cx.createRadialGradient(-s*.3,-s*.3,s*.1,0,0,s*1.1);g.addColorStop(0,'#a8784a');g.addColorStop(1,'#5a3818');cx.fillStyle=g;el(0,0,s,s*.85);
    cx.fillStyle='rgba(0,0,0,.22)';for(let i=0;i<10;i++){const a=i*.628;el(Math.cos(a)*s*.62,Math.sin(a)*s*.52,s*.08,s*.05,a)}cx.fillStyle='#24140a';el(0,0,s*.3,s*.24);
    for(let i=0;i<Math.min(9,N.lv+1);i++){const a=i*2.4+.5,x=Math.cos(a)*s*1.05,y=Math.sin(a)*s*.9,g2=cx.createRadialGradient(x-3,y-3,1,x,y,s*.18);g2.addColorStop(0,'#9a6a3a');g2.addColorStop(1,'#4a2a10');cx.fillStyle=g2;el(x,y,s*.17,s*.17)}}
  else if(species==='mantis'){cx.strokeStyle='#5a3a1a';cx.lineWidth=s*.12;cx.lineCap='round';cx.beginPath();cx.moveTo(-s*1.3,s*.45);cx.lineTo(s*1.3,-s*.45);cx.moveTo(s*.4,-s*.14);cx.lineTo(s*.9,-s*.8);cx.stroke();
    const n=Math.min(5,1+Math.floor(N.lv/2));for(let k=0;k<n;k++){cx.save();cx.translate(-s*.6+k*s*.4,s*.2-k*s*.14);cx.rotate(-.33);const g=cx.createLinearGradient(0,-s*.3,0,s*.3);g.addColorStop(0,'#f4e2b8');g.addColorStop(1,'#b8956a');cx.fillStyle=g;el(0,0,s*.34,s*.22);
      cx.strokeStyle='rgba(120,90,50,.6)';cx.lineWidth=1.5;for(let i=-3;i<=3;i++){cx.beginPath();cx.moveTo(i*s*.075,-s*.19);cx.quadraticCurveTo(i*s*.075+s*.03,0,i*s*.075,s*.19);cx.stroke()}cx.restore()}}
  else{for(const [x,y,q] of [[-.6,-.3,.42],[.5,-.45,.38],[.7,.3,.34],[-.2,.55,.3],[-.75,.35,.26],[.1,-.7,.24]]){const g=cx.createRadialGradient(x*s-q*s*.3,y*s-q*s*.3,1,x*s,y*s,q*s);g.addColorStop(0,'#c8c4ba');g.addColorStop(1,'#66625a');cx.fillStyle=g;el(x*s,y*s,q*s,q*s*.8)}
    cx.fillStyle='#1a1410';cx.beginPath();cx.ellipse(0,0,s*.38,s*.24,-.2,0,7);cx.fill()}
  if(N.alarm>0){cx.strokeStyle='rgba(255,50,30,'+(.5+.4*Math.sin(t*12))+')';cx.lineWidth=4;cx.beginPath();cx.arc(0,0,s*1.35,0,7);cx.stroke()}
  if(N.hp<N.max){const w=s*1.6;cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(-w/2,-s*1.3,w,6);cx.fillStyle='#ffb43a';cx.fillRect(-w/2,-s*1.3,w*Math.max(0,N.hp/N.max),6)}
  cx.font='700 15px "Baloo 2",sans-serif';cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.65)';cx.fillStyle='#ffe9a8';const lb=ND().n+T(' cấp ')+N.lv+' · '+N.mat+'/'+nestNeed(N.lv)+' '+ND().m;cx.strokeText(lb,0,s*1.2+16);cx.fillText(lb,0,s*1.2+16);
  cx.restore();
  const f=({beetle,mantis:mantisP,scorp:scorpP})[species],wr=pr()*.3;for(const w of workers){if(!vis(w))continue;f(w.x,w.y,w.a,wr,w.walk,1,0,false,0);if(w.c){cx.fillStyle=w.c===1?'#f3d35b':ND().mc[0];el(w.x+Math.cos(w.a)*wr*1.5,w.y+Math.sin(w.a)*wr*1.5,wr*.45,wr*.45)}}}
function drawMat(m){const b=Math.sin(t*3+m.bob)*1.2,[c1,c2]=ND().mc;cx.save();cx.translate(m.x,m.y+b);cx.rotate(m.a);
  if(species==='mantis'){cx.strokeStyle=c2;cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.moveTo(-11,0);cx.lineTo(11,0);cx.moveTo(3,0);cx.lineTo(8,-6);cx.stroke();cx.strokeStyle=c1;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(-10,-1);cx.lineTo(10,-1);cx.stroke()}
  else{const g=cx.createRadialGradient(-2,-2,1,0,0,8);g.addColorStop(0,c1);g.addColorStop(1,c2);cx.fillStyle=g;el(0,0,8,species==='scorp'?5.5:6.5)}
  cx.restore()}
