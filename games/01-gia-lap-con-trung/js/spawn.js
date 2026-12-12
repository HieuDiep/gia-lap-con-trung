// Trạng thái ván, reset, sinh mồi/quái, chỉ số quái (mk)
let MIS=null,misN=0,misT=4,EV=null,evT=35,chest=null;
let wave={n:0,tm:60},boss=null,bossLv={},bossN=0,bossT=150;
let clouds=[],pets=[];
let P,food,cr,items,bul,ebul,zaps,booms,parts,txt,bird,score,kills,running=false,paused=false,shake=0,t=0,popT=0,uiT=0,seen={};
const thr=()=>1+Math.floor((P?P.gt:0)/60)*.2,STB=()=>1+(P.star||0)*.06;
const SZ=()=>Math.pow(1.18,ERA(P.lvl));
const pr=()=>(14+VL(P.lvl)*3.2)*SZ(),maxhp=()=>Math.round((60+P.lvl*22)*SP().hp*STB()*(1+nestBonus()*.06)),armor=()=>Math.min(.6,P.lvl*.04+tier(P.lvl)*.035)*SP().ar;
const biteDmg=()=>(10+P.lvl*6)*STB()*SP().dmg*(P.lvl>=4?1.5:1)*(P.fx.jaw>0?2.5:1);
function away(m){let p,n=0;do{p={x:R(60,W-60),y:R(60,H-60)}}while(P&&D(p,P)<m&&++n<50);return p}
function reset(){
  P={x:W/2,y:H/2,vx:0,vy:0,ang:0,lvl:0,xp:0,hp:Math.round(60*SP().hp),inv:0,dash:0,dcd:0,bcd:0,biteT:0,auto:0,spit:0,walk:0,hid:false,combo:0,comboT:0,fx:Object.fromEntries(Object.keys(ITEMS).filter(k=>k!=='nectar').map(k=>[k,0])),psn:0,slowT:0,wcd:{},orb:0,gt:0,star:0,showT:0,roll:0,spin:0,spinT:0,scd:0,rid:0,guard:0,gcd:0,hcd:0};
  MIS=null;misN=0;misT=4;EV=null;evT=35;chest=null;wave={n:0,tm:60};boss=null;bossLv={};bossN=0;bossT=150;
  food=[];cr=[];items=[];bul=[];clouds=[];pets=[];$('bite').firstChild.textContent=SP().atk;$('atkd').textContent=SP().atkd;$('skill').firstChild.textContent=SP().sk;ebul=[];zaps=[];booms=[];parts=[];txt=[];score=0;kills=0;seen={};popT=0;
  for(let i=0;i<620;i++)addFood();
  for(let i=0;i<70;i++)addItem();
  bird={st:'idle',tm:R(14,18),x:0,y:0};
  nestReset();populate(true);ui();
}
function addFood(){const p=away(110),r=Math.random();food.push(Object.assign(p,r<.6?{k:'crumb',r:5,xp:2}:r<.9?{k:'sprout',r:8,xp:4}:{k:'berry',r:9,xp:9},{bob:R(0,6)}))}
function addItem(){if(!P)return;const ks=Object.keys(ITEMS),p=away(250);items.push(Object.assign(p,{k:ks[Math.floor(Math.random()*ks.length)],bob:R(0,6)}))}
function target(k){const L=Math.min(P.lvl,14),d=DIFF[diff],v={ant:14,aphid:20,fly:7,worm:6,cater:L>=1?6:2,spider:5+(L>>1)+d.more*2,mantis:2+Math.floor(L/3)+d.more,scorp:L>=d.scor?2+Math.floor(L/3)+d.more:0,cent:L>=d.cent?1+Math.floor((L-d.cent)/3)+d.more:0,snake:L>=d.snake?1+Math.floor((L-d.snake)/3)+(d.more>=2?1:0):0}[k];return Math.round(v*(['ant','aphid','fly','worm','cater'].includes(k)?3:1.3))}
function ring(m,M){const a=R(0,6.28),d=R(m,M);return{x:Math.max(60,Math.min(W-60,P.x+Math.cos(a)*d)),y:Math.max(60,Math.min(H-60,P.y+Math.sin(a)*d))}}
function populate(all){for(const k of Object.keys(NAMES)){let n=cr.filter(c=>c.k===k).length;const tg=target(k);while(n<tg){cr.push(mk(k));n++;
  const WARN={cent:T('Rết đuổi dai, trốn dưới lá giúp mất dấu'),snake:T('Khi rắn nháy đỏ là sắp lao thẳng: né sang ngang, rồi cắn lúc nó mệt'),mantis:T('Bọ ngựa nấp im rồi vung càng lao tới'),scorp:T('Bọ cạp chích độc bằng đuôi, tránh xa khi đuôi đỏ')};
  if(WARN[k]&&!seen[k]){seen[k]=1;if(running){const nm=NAMES[k];toast('⚠ '+nm[0].toUpperCase()+nm.slice(1)+T(' xuất hiện!'),WARN[k]);snd(220,.5,'sawtooth',.05)}}
  if(!all)break}}}
function mk(k,o){o=o||{};const pd=['ant','aphid','fly','worm','cater'].includes(k),p=pd||!P?away(430):ring(k==='snake'||k==='cent'?800:480,1900),L=P.lvl,R0=pr(),sp=DIFF[diff].spd;
  const c={k,x:p.x,y:p.y,a:R(0,6.28),tm:0,walk:0,cool:0,slow:0,hurt:0,v:Math.floor(Math.random()*12)};
  const S={ant:{r:7,hp:8,xp:6,spd:75,prey:1},aphid:{r:5,hp:4,xp:3,spd:25,prey:1},fly:{r:6,hp:6,xp:12,spd:150,prey:1},worm:{r:7,hp:18,xp:12,spd:38,prey:1,chain:6,gap:7},cater:{r:9,hp:28,xp:18,spd:32,prey:1,chain:5,gap:9}};
  if(S[k])Object.assign(c,S[k]);
  else if(k==='spider'){const r=R0*(o.big?R(1.05,1.4):R(.6,1.5));Object.assign(c,{r,hp:r*2.2,xp:Math.round(r*1.3),dmg:8+r*.35,spd:115*sp,sense:320})}
  else if(k==='mantis'){const r=R0*R(1,1.5);Object.assign(c,{r,hp:r*3,xp:Math.round(r*2),dmg:14+r*.45,spd:30,sense:185,lunge:0})}
  else if(k==='scorp'){const r=R0*(o.big?R(1.05,1.4):R(.95,1.4))*(DIFF[diff].more?1.1:1);Object.assign(c,{r,hp:r*4,xp:Math.round(r*2.6),dmg:12+r*.5,spd:108*sp,sense:400,stT:0,strike:0})}
  else if(k==='cent'){const r=12+L*1.7;Object.assign(c,{r,hp:90+L*28,xp:80+L*14,dmg:16+L*2.2,spd:(138+L*3)*sp,sense:650,chain:14,gap:r*.95,turn:3.2})}
  else{const r=20+L*1.8;Object.assign(c,{r,hp:220+L*45,xp:220+L*25,dmg:20+L*2.5,spd:(100+L*4)*sp,sense:850,chain:20,gap:r*.7,turn:2.1,burst:0,btm:R(3,5)})}
  if(!c.prey){const th=thr();c.hp*=DIFF[diff].hpm*th;c.dmg*=Math.pow(th,.8);c.spd*=Math.min(1.45,1+(th-1)*.25)}c.hp=c.max=Math.round(c.hp);c.sh=R(1,3);
  if(c.chain){c.segs=[];for(let i=1;i<=c.chain;i++)c.segs.push({x:c.x-Math.cos(c.a)*c.gap*i,y:c.y-Math.sin(c.a)*c.gap*i})}
  return c}

