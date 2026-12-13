// Chiến đấu: điểm, sát thương, cắn, đàn con, kỹ năng, lao
function burst(x,y,c,n=8,s=140){for(let i=0;i<n;i++){const a=R(0,6.28),v=R(40,s);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:R(.3,.6),c})}}
function ftxt(x,y,s,c,big){txt.push({x,y,s,c,l:big?1.2:.8,big})}
function gain(n,x,y,isKill){
  if(isKill){P.combo=P.comboT>0?Math.min(5,P.combo+1):1;P.comboT=2.5;kills++;misProg('combo',P.combo)}if(evOn('night'))n=Math.round(n*1.5);
  const pts=Math.round(n*Math.max(1,P.combo)*10);score+=pts;P.xp+=n;ftxt(x,y,'+'+pts,isKill?'#ffd23f':'#fff8ea',isKill&&n>40);
  snd(620+Math.random()*240,.06,'square',.025);starCheck();
  while(P.xp>=need(P.lvl+1)){P.lvl++;P.hp=maxhp();const D=P.lvl+1;if(P.lvl<=9){const s=ST()[P.lvl],nt=tier(P.lvl)!==tier(P.lvl-1);toast(T('TIẾN HOÁ! ')+s[0],(nt?T('Khoác giáp ')+TIERS[tier(P.lvl)].n+'! ':'')+s[1]);if(nt)P.showT=2.2}else if(D%10===0){toast(T('VƯỢT BẬC! ')+stName(P.lvl),D===20?T('To hơn, giáp lấp lánh, đẻ đàn con và mở pháo trên đầu!'):T('To hơn, giáp lấp lánh hơn, thêm đàn con'));P.showT=2.4}else toast(T('Lên cấp ')+D,'');burst(P.x,P.y,'#ffe9a8',30,260);shake=6;[523,659,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,.18,'triangle',.06),i*90))}
}
function starCheck(){return;const st=Math.max(0,Math.floor((P.xp-NEED[9])/1500));if(st>P.star){P.star=st;P.hp=maxhp();toast('★ '+st+T(' sao!'),T('Thêm 6% máu và lực cắn mỗi sao'));burst(P.x,P.y,'#ffd23f',30,260)}}
function damage(c,n,col){if(c.dead)return;if(c.tired>0)n*=1.5;n=Math.round(n);c.hp-=n;c.hurt=.12;ftxt(c.x,c.y-c.r,'-'+n,col||'#fff');
  if(c.hp<=0){c.dead=true;misProg('kill',1,c.k);burst(c.x,c.y,c.prey?'#c9e27a':'#e0442f',c.chain?20:10,c.chain?240:140);if(c.segs)for(const s of c.segs)burst(s.x,s.y,'#7a2a14',2);gain(c.xp,c.x,c.y,true);
    if(c.boss){boss=null;bossT=150;P.hp=Math.min(maxhp(),P.hp+maxhp()*.5);toast(T('HẠ BOSS ')+c.name+'!',T('Hồi máu, rơi 3 vật phẩm'));shake=16;const ks=Object.keys(ITEMS);for(let i=0;i<3;i++)items.push({x:c.x+R(-70,70),y:c.y+R(-70,70),k:ks[Math.floor(Math.random()*ks.length)],bob:R(0,6)});[392,523,659,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,.2,'triangle',.07),i*110))}
    else if(c.k==='snake'||c.k==='cent'){toast(T('Hạ gục ')+NAMES[c.k]+'!','+'+c.xp+T(' tiến hoá'));shake=10}}}
function hurt(n,from,psn){if(P.inv>0||!running)return;
  if(P.fx.shield>0){ftxt(P.x,P.y-pr(),T('CHẶN!'),'#8fb4ff');P.inv=.4;snd(900,.08,'triangle');return}
  let d=n*DIFF[diff].dmg*(1-armor());if(P.roll>0)d*=.3;if(P.guard>0)d*=.5;if(P.fx.thorn>0){d*=.5;if(from&&from.max)damage(from,n*1.5,'#ff8a3a')}if(psn)P.psn=Math.max(P.psn,psn);P.hp-=d;if(MIS&&MIS.k==='safe')MIS.p=0;P.inv=.7;shake=Math.min(14,5+d/3);snd(140,.3,'sawtooth',.08);ftxt(P.x,P.y-pr(),'-'+Math.round(d),'#ff6b55',true);
  if(from&&!(P.roll>0)){const a=A(from,P);P.vx+=Math.cos(a)*380;P.vy+=Math.sin(a)*380}
  P.combo=0;P.comboT=0;burst(P.x,P.y,'#e0442f',10);if(P.hp<=0)over()}
function over(){running=false;Ads.stop();const b=getBest();addLocal();pushGlobal();if(score>b){try{localStorage.setItem('borung_best_'+diff+SUF(),score)}catch(e){}}
  setTimeout(()=>{$('mt').textContent=T('Bị hạ rồi!');$('mp').textContent=score.toLocaleString(LOC)+T(' điểm · hạ ')+kills+T(' con · đạt "')+stName(P.lvl)+'"'+(score>b?T(' · KỶ LỤC MỚI!'):'');$('rules').hidden=true;$('go').textContent=T('Chơi lại');menuDiff();$('menu').hidden=false},800)}
const hiddenAt=(x,y,r)=>leaves.some(l=>Math.hypot(l.x-x,l.y-y)<l.r-r*.4);
function bite(){if(!running||paused||P.bcd>0)return;P.bcd=.45;P.biteT=.22;P.vx+=Math.cos(P.ang)*SP().lunge;P.vy+=Math.sin(P.ang)*SP().lunge;snd(240,.1,'square',.06);
  const r=pr(),reach=r*SP().reach+14,arc=SP().arc;let hit=0;
  for(const c of cr){if(c.dead)continue;for(const pt of [c,...(c.segs||[])]){const d=D(pt,P);if(d<reach+c.r*.6&&(Math.abs(angDiff(P.ang,A(P,pt)))<arc||d<r+c.r)){damage(c,biteDmg()*1.6,'#ffd23f');if(species==='scorp')c.psn=3+P.lvl*.2;if(species==='beetle'&&!c.segs&&!c.boss&&!c.dead){const ka=A(P,c);c.x+=Math.cos(ka)*70;c.y+=Math.sin(ka)*70;c.slow=Math.max(c.slow,.8)}hit=1;break}}}
  if(hit){shake=Math.max(shake,4);snd(110,.12,'square',.06)}}
const petCount=()=>P&&P.lvl>=19?Math.min(6,2+Math.floor((P.lvl-19)/10)):0;
const HCOL=()=>species==='mantis'?'#b8ff8a':species==='scorp'?'#6affb0':'#ffe680';
const bcol=b=>b.k==='head'?HCOL():ITEMS[b.k].c;
function guard(){if(!running||paused||P.gcd>0||!pets.some(q=>!(q.ko>0)))return;P.guard=5;P.gcd=15;toast(T('ĐÀN CON HỘ VỆ!'),T('Đàn con vây quanh chặn đạn, chủ nhận nửa sát thương'));snd(660,.2,'triangle',.06);snd(990,.25,'triangle',.05)}
function petsStep(dt){const r=pr(),pr2=r*.42,n=petCount();while(pets.length<n){pets.push({x:P.x+R(-30,30),y:P.y+R(-30,30),a:0,hp:1,ko:0,cd:0,bt:0,walk:0,i:pets.length});if(pets.length===1)toast(T('Đẻ đàn con!'),T('Đàn con chạy theo và đánh giúp'))}
  if(P.guard<=0&&P.gcd<=0&&P.hp<maxhp()*.3&&pets.some(q=>!(q.ko>0)))guard();
  for(const p of pets){if(p.ko>0){p.ko-=dt;if(p.ko<=0){p.hp=1;p.x=P.x;p.y=P.y}continue}
    p.cd-=dt;if(p.bt>0)p.bt-=dt;let tx,ty;
    if(P.guard>0){const a=t*2.4+p.i*6.283/pets.length;tx=P.x+Math.cos(a)*r*1.9;ty=P.y+Math.sin(a)*r*1.9}
    else{let tg=null,bd=280+r;for(const c of cr){if(c.dead||c.prey)continue;const d=D(c,P);if(d<bd){bd=d;tg=c}}
      if(tg){tx=tg.x;ty=tg.y}else{const a=P.ang+Math.PI+(p.i-(pets.length-1)/2)*.55;tx=P.x+Math.cos(a)*r*2.2;ty=P.y+Math.sin(a)*r*2.2}}
    const dx=tx-p.x,dy=ty-p.y,dd=Math.hypot(dx,dy),spd=Math.min(dd*6,(P.guard>0?520:300)*Math.pow(SZ(),.6));
    if(dd>2){p.a=Math.atan2(dy,dx);p.x+=dx/dd*spd*dt;p.y+=dy/dd*spd*dt;p.walk+=spd*dt*.12}
    if(p.cd<=0)for(const c of cr){if(c.dead)continue;if([c,...(c.segs||[])].some(q=>Math.hypot(q.x-p.x,q.y-p.y)<pr2+c.r+4)){damage(c,biteDmg()*(P.guard>0?.5:.35),'#c8b8ff');p.cd=.45;p.bt=.15;if(species==='scorp')c.psn=Math.max(c.psn||0,2);break}}
    for(const c of cr){if(c.dead||c.prey||(c.pcd||0)>t)continue;if(Math.hypot(c.x-p.x,c.y-p.y)<pr2+c.r*.8){c.pcd=t+1;p.hp-=(c.dmg||10)/(maxhp()*.35)*(P.guard>0?.4:1);if(p.hp<=0){p.ko=8;burst(p.x,p.y,'#fff',12)}}}
    if(P.guard>0)for(let i=ebul.length-1;i>=0;i--)if(Math.hypot(ebul[i].x-p.x,ebul[i].y-p.y)<pr2+10){ebul.splice(i,1);burst(p.x,p.y,'#c8b8ff',4)}}
  if(P.lvl>=19&&P.hcd<=0){let tg=null,bd=(520+r)*1;for(const c of cr){if(c.dead)continue;const d=D(c,P)*(c.prey?2:1);if(d<bd){bd=d;tg=c}}
    if(tg){const hx=P.x,hy=P.y-r*1.35,a=Math.atan2(tg.y-hy,tg.x-hx);bul.push({x:hx,y:hy,vx:Math.cos(a)*620,vy:Math.sin(a)*620,l:1.3,k:'head',dmg:biteDmg()*.8});P.hcd=Math.max(.35,.8-(ERA(P.lvl)-1)*.08);snd(1100,.06,'square',.03)}}}
function skill(){if(!running||paused||P.scd>0)return;P.scd=SP().skcd;const r=pr();misProg('skill',1);
  if(species==='beetle'){P.roll=.9;P.rid++;snd(200,.3,'sawtooth',.06);snd(120,.4,'triangle',.05)}
  else if(species==='mantis'){P.spin=1.1;P.spinT=0;snd(900,.2,'triangle',.05)}
  else{for(let i=0;i<12;i++){const a=i*.5236;bul.push({x:P.x,y:P.y,vx:Math.cos(a)*420,vy:Math.sin(a)*420,l:.7,k:'poison',dmg:12+P.lvl*4})}clouds.push({x:P.x,y:P.y,r:r*2.6+70,l:3,tk:0});snd(300,.3,'sine',.06);burst(P.x,P.y,'#4adf8a',24,260)}}
function doDash(){if(!running||paused||P.dcd>0)return;P.dash=.35;P.dcd=2.5;snd(520,.15,'triangle');snd(780,.12,'triangle',.05)}

