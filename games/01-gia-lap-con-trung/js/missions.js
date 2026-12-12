// Nhiệm vụ và sự kiện ngẫu nhiên
const MDEF=[{k:'spider',t:T('Hạ {n} nhện'),n:5},{k:'mantis',t:T('Hạ {n} bọ ngựa'),n:3},{k:'scorp',t:T('Hạ {n} bọ cạp'),n:3},{k:'cent',t:T('Hạ {n} con rết'),n:1,L:2},{k:'snake',t:T('Hạ {n} con rắn'),n:1,L:4},
{k:'kill',t:T('Hạ {n} con bất kỳ'),n:15},{k:'eat',t:T('Ăn {n} mồi'),n:30},{k:'item',t:T('Nhặt {n} vật phẩm'),n:3},{k:'combo',t:T('Đạt COMBO x{n}'),n:4},{k:'safe',t:T('Sống {n}s không trúng đòn'),n:40},{k:'skill',t:T('Dùng kỹ năng {n} lần'),n:3}];
function newMis(){const ok=MDEF.filter(m=>(m.L||0)<=P.lvl&&(!MIS||m.k!==MIS.k));const m=ok[Math.floor(Math.random()*ok.length)];let n=m.n;
  if(m.k==='combo')n=Math.min(5,4+Math.floor(misN/4));else if(m.k==='safe')n=Math.min(90,40+misN*5);else n=Math.max(n,Math.round(n*(1+misN*.15)));
  MIS={k:m.k,n,p:0,t:m.t.replace('{n}',n)}}
function misProg(k,a,ck){if(!MIS||!running)return;
  if(k==='kill'){if(MIS.k==='kill'||MIS.k===ck)MIS.p+=a}else if(k==='combo'){if(MIS.k==='combo')MIS.p=Math.max(MIS.p,a)}else if(MIS.k===k)MIS.p+=a;
  if(MIS.p>=MIS.n)misDone()}
function misDone(){const m=MIS;MIS=null;misN++;misT=3;const xp=40+P.lvl*20;score+=300*misN;
  const ks=Object.keys(ITEMS),a=R(0,6.28),d=pr()*2+40;items.push({x:Math.max(40,Math.min(W-40,P.x+Math.cos(a)*d)),y:Math.max(40,Math.min(H-40,P.y+Math.sin(a)*d)),k:ks[Math.floor(Math.random()*ks.length)],bob:R(0,6)});
  toast(T('HOÀN THÀNH NHIỆM VỤ!'),m.t+T(' · thưởng ')+xp+T(' tiến hoá, +')+(300*misN)+T(' điểm, 1 vật phẩm'));burst(P.x,P.y,'#ffd23f',36,300);[659,784,988,1318].forEach((f,i)=>setTimeout(()=>snd(f,.16,'triangle',.06),i*80));gain(xp,P.x,P.y)}
const EVD={rain:{n:T('Mưa rào'),d:T('Quái chậm lại, mồi mọc nhiều'),l:25,c:'#7fc4ff'},night:{n:T('Đêm xuống'),d:T('Tối om nhưng tiến hoá x1,5'),l:25,c:'#b9a8ff'},honey:{n:T('Mưa mật'),d:T('Giọt mật vàng rơi khắp nơi, ăn nhanh!'),l:20,c:'#ffc83a'},parade:{n:T('Kiến vàng diễu hành'),d:T('Đàn kiến béo đi ngang, chặn ăn hết!'),l:22,c:'#e8b040'},chest:{n:T('Rương báu'),d:T('Theo mũi tên vàng tìm rương!'),l:30,c:'#ffd23f'}};
function startEv(){const ks=Object.keys(EVD).filter(k=>!EV||k!==EV.last);const k=ks[Math.floor(Math.random()*ks.length)],e=EVD[k];EV={k,l:e.l};toast(T('SỰ KIỆN: ')+e.n,e.d);snd(440,.2,'triangle',.05);setTimeout(()=>snd(660,.25,'triangle',.05),150);
  const L=P.lvl,near=(m,M)=>{const a=R(0,6.28),d=R(m,M);return{x:Math.max(30,Math.min(W-30,P.x+Math.cos(a)*d)),y:Math.max(30,Math.min(H-30,P.y+Math.sin(a)*d))}};
  if(k==='rain')for(let i=0;i<50;i++)addFood();
  else if(k==='honey')for(let i=0;i<45;i++)food.push(Object.assign(near(60,650),{k:'honey',r:9,xp:14+L*3,bob:R(0,6)}));
  else if(k==='parade'){const a=R(0,6.28),bx=P.x-Math.cos(a)*520,by=P.y-Math.sin(a)*520,px=-Math.sin(a),py=Math.cos(a);for(let i=0;i<22;i++){const m=mk('ant'),row=i%2,col=Math.floor(i/2);m.x=Math.max(10,Math.min(W-10,bx-Math.cos(a)*col*26+px*(row?14:-14)));m.y=Math.max(10,Math.min(H-10,by-Math.sin(a)*col*26+py*(row?14:-14)));m.a=a;m.v=2;m.parade=1;m.xp=10+L*3;m.hp=m.max=10;cr.push(m)}}
  else if(k==='chest'){const p=near(450,800);chest={x:p.x,y:p.y}}}
function endEv(){if(!EV)return;if(EV.k==='honey')food=food.filter(f=>f.k!=='honey');if(EV.k==='chest'&&chest){toast(T('Rương báu biến mất'),T('Lần sau nhanh chân hơn nhé'));chest=null}EV={last:EV.k,done:1};evT=R(40,60)}
function evStep(dt,r){if(EV&&!EV.done){EV.l-=dt;if(chest&&D(chest,P)<r+24){const ks=Object.keys(ITEMS);for(let i=0;i<3;i++)items.push({x:chest.x+R(-60,60),y:chest.y+R(-60,60),k:ks[Math.floor(Math.random()*ks.length)],bob:R(0,6)});burst(chest.x,chest.y,'#ffd23f',40,320);toast(T('MỞ RƯƠNG BÁU!'),T('3 vật phẩm và nhiều tiến hoá'));chest=null;gain(60+P.lvl*25,P.x,P.y);EV.l=0}
    if(EV.l<=0)endEv()}
  else if(!boss){evT-=dt;if(evT<=0)startEv()}
  if(MIS){if(MIS.k==='safe'){MIS.p+=dt;if(MIS.p>=MIS.n)misDone()}}else{misT-=dt;if(misT<=0)newMis()}}
const evOn=k=>EV&&!EV.done&&EV.k===k;
