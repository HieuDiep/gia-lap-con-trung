// Vòng cập nhật chính, đợt săn, boss
function step(dt){
  t+=dt;const r=pr(),fly=P.fx.wing>0;
  let ix=0,iy=0;
  if(joy.on){const dx=joy.x-joy.ox,dy=joy.y-joy.oy,m=Math.hypot(dx,dy);if(m>6){const k=Math.min(m,60)/60;ix=dx/m*k;iy=dy/m*k}}
  ix+=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);iy+=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
  const im=Math.hypot(ix,iy);if(im>1){ix/=im;iy/=im}
  const sp=(128+VL(P.lvl)*10+Math.max(0,P.lvl-9)*.6)*Math.pow(SZ(),.6)*SP().spd*(P.dash>0?2.3:1)*(fly?1.45:1)*(P.slowT>0?.55:1)*(1+(P.spdB||0));
  P.vx+=(ix*sp-P.vx)*Math.min(1,dt*9);P.vy+=(iy*sp-P.vy)*Math.min(1,dt*9);
  if(P.roll>0){let ra=P.ang;if(im>.2)ra=P.ang+Math.max(-4*dt,Math.min(4*dt,angDiff(P.ang,Math.atan2(iy,ix))));P.ang=ra;P.vx=Math.cos(ra)*440;P.vy=Math.sin(ra)*440;if(Math.random()<.7)parts.push({x:P.x-Math.cos(ra)*r,y:P.y-Math.sin(ra)*r,vx:R(-30,30),vy:R(-30,30),l:.4,c:'rgba(180,140,90,.7)'})}
  P.x=Math.max(r,Math.min(W-r,P.x+P.vx*dt));P.y=Math.max(r,Math.min(H-r,P.y+P.vy*dt));
  const v=Math.hypot(P.vx,P.vy);if(v>12&&P.biteT<=0){P.ang=Math.atan2(P.vy,P.vx);P.walk+=v*dt*.12}
  P.gt+=dt;evStep(dt,r);nestStep(dt,r);if(P.lvl>=19&&!P.autoU){P.autoU=1;toast(T('MỞ KHOÁ TỰ ĐỘNG!'),T('Từ cấp 20 tự đánh, tự dùng kỹ năng và hộ vệ. Bấm nút TỰ ĐỘNG để bật tắt'))}autoStep(r);
  if(!boss){wave.tm-=dt;if(wave.tm<=0){if(cr.filter(c=>c.hunt&&!c.dead&&!c.boss).length>5){wave.tm=8}else{wave.n++;wave.tm=50;spawnWave()}}}
  if(wave.live){const lv=cr.filter(c=>c.wv===wave.n&&!c.dead).length;if(!lv){wave.live=0;const b=60+P.lvl*20;gain(b,P.x,P.y);score+=200*wave.n;toast(T('Dẹp xong đợt săn ')+wave.n+'!',T('Thưởng tiến hoá, đợt sau sẽ mạnh hơn'));wave.tm=Math.min(wave.tm,20)}}
  for(const lv of [3,6,9])if(P.lvl>=lv&&!bossLv[lv]&&!boss){bossLv[lv]=1;spawnBoss()}
  if(P.lvl>=9&&!boss&&bossLv[9]){bossT-=dt;if(bossT<=0){bossT=150;spawnBoss()}}
  for(const k of ['dash','dcd','bcd','biteT','inv','auto','spit','comboT','slowT','showT','roll','spin','scd','guard','gcd','hcd'])P[k]=Math.max(0,P[k]-dt);
  if(P.comboT<=0)P.combo=0;
  for(const k in P.fx)P.fx[k]=Math.max(0,P.fx[k]-dt);
  P.hp=Math.min(maxhp(),P.hp+dt*DIFF[diff].regen*(P.psn>0?0:1));
  if(P.psn>0){P.psn-=dt;P.hp-=dt*(3+P.lvl*.8)*DIFF[diff].dmg;if(Math.random()<.2)parts.push({x:P.x+R(-r,r),y:P.y+R(-r,r),vx:0,vy:-30,l:.5,c:'#7be05a'});if(P.hp<=0&&running){over();return}}
  P.hid=!fly&&hiddenAt(P.x,P.y,r);
  if(P.dash>0&&Math.random()<.6)parts.push({x:P.x,y:P.y,vx:R(-20,20),vy:R(-20,20),l:.35,c:'rgba(255,240,200,.6)'});
  for(let i=food.length-1;i>=0;i--){const f=food[i];if(D(f,P)<r+f.r){gain(f.xp,f.x,f.y);burst(f.x,f.y,f.k==='berry'?'#d6336c':f.k==='honey'?'#ffc83a':'#9bd35a',5);food.splice(i,1);if(f.k!=='honey')addFood();misProg('eat',1)}}
  for(let i=items.length-1;i>=0;i--){const it=items[i];if(D(it,P)<r+16*IK()){const d=ITEMS[it.k];
    if(it.k==='nectar'){P.psn=0;const h=Math.round(maxhp()*.45);P.hp=Math.min(maxhp(),P.hp+h);ftxt(P.x,P.y-r,'+'+h+T(' máu'),'#9bd35a',true)}else P.fx[it.k]=d.t;
    P.spdB=Math.min(.45,(P.spdB||0)+.03);toast(d.n+'!',d.d+T(' · tốc độ +')+Math.round(P.spdB*100)+'%');misProg('item',1);
    burst(it.x,it.y,d.c,16,220);snd(880,.1,'triangle');snd(1320,.15,'triangle',.05);items.splice(i,1);setTimeout(addItem,3000)}}
  const near=(rng,o=P)=>{let b=null,bd=1e9;for(const c of cr){if(c.dead)continue;const d=D(c,o)*(c.prey?1.6:1);if(d<rng&&d<bd){bd=d;b=c}}return b};
  const L=P.lvl,wc=P.wcd;let crowd=0;for(const c of cr)if(!c.prey&&!c.dead&&D(c,P)<600)crowd++;P.crowd=crowd;const cm=1+Math.min(crowd,12)*.12;for(const k in wc)wc[k]-=dt*cm;
  const shoot=(k,a,s,dmg,o)=>bul.push(Object.assign({x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,k,dmg},o||{}));
  if(P.fx.gun>0&&!(wc.gun>0)){const ts=cr.filter(c=>!c.dead&&!c.prey&&D(c,P)<470).sort((a,b)=>D(a,P)-D(b,P)).slice(0,Math.min(10,2+crowd));for(const c of ts)shoot('spike',A(P,c),640,9+L*3,{l:.8});if(ts.length){wc.gun=.5;snd(820,.03,'square',.02)}}
  if(P.fx.poison>0&&!(wc.poison>0)){const b=near(320);if(b){shoot('poison',A(P,b),460,10+L*4);wc.poison=.38;snd(400,.05,'sine',.03)}}
  if(P.fx.spike>0&&!(wc.spike>0)){for(let i=-2;i<=2;i++)shoot('spike',P.ang+i*.22,560,8+L*3,{l:.6});wc.spike=.55;snd(700,.04,'square',.02)}
  if(P.fx.acid>0&&!(wc.acid>0)){const b=near(380);if(b){shoot('acid',A(P,b),330,18+L*5,{l:Math.min(1.1,D(b,P)/330)});wc.acid=1.1}}
  if(P.fx.web>0&&!(wc.web>0)){const b=near(340);if(b){shoot('web',A(P,b),420,4+L);wc.web=.7}}
  if(P.fx.homing>0&&!(wc.homing>0)){for(const sg of [-1,1])shoot('homing',P.ang+sg*1.2,300,12+L*4,{l:2});wc.homing=.7}
  if(P.fx.fire>0&&!(wc.fire>0)){for(let i=0;i<2;i++)shoot('fire',P.ang+R(-.32,.32),R(300,380),3+L*1.3,{l:R(.3,.42)+r*.004});wc.fire=.06;if(Math.random()<.15)snd(R(90,140),.08,'sawtooth',.02)}
  if(P.fx.zap>0&&!(wc.zap>0)){let c=near(270);if(c){wc.zap=.9;let fr={x:P.x,y:P.y};const hs=[];for(let j=0;j<5&&c;j++){hs.push(c);zaps.push({x1:fr.x,y1:fr.y,x2:c.x,y2:c.y,l:.18});damage(c,14+L*4,'#fff15a');fr=c;let nb=null,nd=150;for(const o of cr){if(o.dead||hs.includes(o))continue;const dd=D(o,fr);if(dd<nd){nd=dd;nb=o}}c=nb}snd(1200,.08,'sawtooth',.03)}}
  for(let i=bul.length-1;i>=0;i--){const b=bul[i];
    if(b.k==='homing'){const tg=near(400,b);if(tg){const a=Math.atan2(b.vy,b.vx),df=angDiff(a,A(b,tg)),na=a+Math.max(-6*dt,Math.min(6*dt,df));b.vx=Math.cos(na)*380;b.vy=Math.sin(na)*380}}
    b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;let hit=null;
    for(const c of cr){if(c.dead)continue;if([c,...(c.segs||[])].some(sg=>Math.hypot(sg.x-b.x,sg.y-b.y)<c.r+5)){hit=c;break}}
    if(hit||b.l<=0){
      if(b.k==='acid'){const R2=70+L*4;for(const c of cr){if(!c.dead&&D(c,b)<R2+c.r)damage(c,b.dmg,'#a8f03a')}burst(b.x,b.y,'#a8f03a',18,R2*3);booms.push({x:b.x,y:b.y,r:R2,l:.3});snd(160,.2,'square',.05)}
      else if(hit){damage(hit,b.dmg,bcol(b));if(b.k==='head')burst(b.x,b.y,HCOL(),8,180);if(b.k==='poison'){hit.slow=Math.max(hit.slow,1.6);hit.psn=Math.max(hit.psn||0,2)}if(b.k==='web'){hit.slow=Math.max(hit.slow,3.5);hit.web=3.5}if(b.k==='fire')hit.burn=2.2;burst(b.x,b.y,bcol(b),4)}
      bul.splice(i,1)}}
  if(P.fx.magnet>0){const MR=280+r*3;for(const a of [food,items])for(const f of a){const dd=D(f,P);if(dd<MR&&dd>1){const sp2=Math.min(dd,(260+r*2)*dt);f.x+=(P.x-f.x)/dd*sp2;f.y+=(P.y-f.y)/dd*sp2}}}
  if(P.fx.frost>0){P.fro=(P.fro||0)-dt;if(P.fro<=0){P.fro=.5;const FR=r*2.4+110;for(const c of cr){if(c.dead||c.prey)continue;if(D(c,P)<FR+c.r){c.slow=Math.max(c.slow,1);damage(c,4+L*2,'#9fe8ff')}}}}
  if(P.fx.orbit>0){P.orb+=dt*3.2;const R3=r*2.1+14;for(let j=0;j<3;j++){const a=P.orb+j*2.094,ox=P.x+Math.cos(a)*R3,oy=P.y+Math.sin(a)*R3;
    for(const c of cr){if(c.dead||(c.ocd||0)>t)continue;if([c,...(c.segs||[])].some(sg=>Math.hypot(sg.x-ox,sg.y-oy)<c.r+12)){damage(c,10+L*4,'#5fe0c0');c.ocd=t+.35}}
    for(let i=ebul.length-1;i>=0;i--){if(Math.hypot(ebul[i].x-ox,ebul[i].y-oy)<18){burst(ox,oy,'#5fe0c0',4);ebul.splice(i,1)}}}}
  for(let i=ebul.length-1;i>=0;i--){const b=ebul[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;
    if(!fly&&Math.hypot(b.x-P.x,b.y-P.y)<r+6){if(b.k==='web'&&!(P.fx.shield>0))P.slowT=1.6;hurt(b.dmg,null,b.k==='venom'?3:0);ebul.splice(i,1)}else if(b.l<=0)ebul.splice(i,1)}
  for(const a of [zaps,booms])for(let i=a.length-1;i>=0;i--){a[i].l-=dt;if(a[i].l<=0)a.splice(i,1)}
  for(const c of cr)if(!c.dead)upC(c,dt,r,fly);
  if(P.roll>0)for(const c of cr){if(c.dead||c.rid===P.rid)continue;if([c,...(c.segs||[])].some(q=>Math.hypot(q.x-P.x,q.y-P.y)<r*1.1+c.r)){c.rid=P.rid;damage(c,biteDmg()*2,'#ffd23f');if(!c.segs&&!c.boss&&!c.dead){const a=A(P,c);c.x+=Math.cos(a)*90;c.y+=Math.sin(a)*90}c.slow=Math.max(c.slow,1.2);shake=Math.max(shake,5);snd(90,.15,'square',.07)}}
  GLAM=ERA(P.lvl);petsStep(dt);
  if(P.spin>0){P.spinT-=dt;if(P.spinT<=0){P.spinT=.12;const reach=r*SP().reach+14;for(const c of cr){if(c.dead)continue;if([c,...(c.segs||[])].some(q=>Math.hypot(q.x-P.x,q.y-P.y)<reach+c.r*.6))damage(c,biteDmg()*.9,'#c8ffb0')}snd(700+R(0,200),.05,'triangle',.03)}}
  for(let i=clouds.length-1;i>=0;i--){const k=clouds[i];k.l-=dt;k.tk-=dt;if(k.tk<=0){k.tk=.4;for(const c of cr){if(!c.dead&&D(c,k)<k.r+c.r){damage(c,6+P.lvl*2.5,'#4adf8a');c.psn=Math.max(c.psn||0,2);c.slow=Math.max(c.slow,.6)}}}if(k.l<=0)clouds.splice(i,1)}
  cr=cr.filter(c=>!c.dead);
  popT-=dt;if(popT<=0){popT=1;populate(false);for(const c of cr){if(c.prey||c.boss||c.dead||D(c,P)<2600)continue;const q=ring(900,1900);c.x=q.x;c.y=q.y;c.hunt=0;c.wv=0;if(c.segs)for(const sg of c.segs){sg.x=q.x;sg.y=q.y}}}
  bird.tm-=dt;
  if(bird.st==='idle'&&bird.tm<=0){bird.st='shadow';bird.tm=3;bird.x=P.x+R(-200,200);bird.y=P.y+R(-200,200);toast(T('⚠ Chim!'),T('Chui xuống lá to để trốn'));snd(300,.4,'triangle',.06)}
  if(bird.st==='shadow'){bird.x+=(P.x-bird.x)*dt*1.6;bird.y+=(P.y-bird.y)*dt*1.6;
    if(bird.tm<=0){bird.st='strike';bird.tm=.35;shake=8;snd(90,.35,'sawtooth',.07);if(Math.hypot(P.x-bird.x,P.y-bird.y)<70+r&&!P.hid)hurt(22+P.lvl*4,bird)}}
  else if(bird.st==='strike'&&bird.tm<=0){bird.st='idle';bird.tm=R(Math.max(7,16-P.lvl),Math.max(11,22-P.lvl))*DIFF[diff].bird}
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.92;p.vy*=.92;if(p.l<=0)parts.splice(i,1)}
  for(let i=txt.length-1;i>=0;i--){const p=txt[i];p.l-=dt;p.y-=40*dt;if(p.l<=0)txt.splice(i,1)}
  shake=Math.max(0,shake-dt*40);
  uiT-=dt;if(uiT<=0){uiT=.1;ui()}
}
const BOSS=[{k:'spider',n:T('Nhện Chúa')},{k:'cent',n:T('Rết Chúa')},{k:'snake',n:T('Rắn Hổ Chúa')}];
function spawnWave(){const L=P.lvl,n=Math.min(3+Math.floor(wave.n/2),8)+DIFF[diff].more,wm=1+wave.n*.08,pool=['spider','spider','mantis','scorp'];if(L>=2)pool.push('cent');if(L>=4)pool.push('snake');
  for(let i=0;i<n;i++){const k=pool[Math.floor(Math.random()*pool.length)],c=mk(k,{big:1}),a=i/n*6.283+R(-.2,.2),dd=R(440,540);c.x=Math.max(40,Math.min(W-40,P.x+Math.cos(a)*dd));c.y=Math.max(40,Math.min(H-40,P.y+Math.sin(a)*dd));c.a=a+Math.PI;c.hunt=1;c.wv=wave.n;c.hp=c.max=Math.round(c.hp*wm);c.dmg*=Math.sqrt(wm);if(c.segs)for(const sg of c.segs){sg.x=c.x;sg.y=c.y}cr.push(c)}wave.live=1;{const ks=['gun','gun','spike','poison','acid','zap','homing','fire'];for(let j=0;j<(n>=6?2:1);j++){const q=ring(140,320);items.push({x:q.x,y:q.y,k:ks[Math.floor(Math.random()*ks.length)],bob:R(0,6)})}}
  toast(T('Đợt săn ')+wave.n+'!',n+T(' kẻ săn mồi đang bao vây, dẹp hết để nhận thưởng'));snd(200,.6,'sawtooth',.06)}
function spawnBoss(){const b=BOSS[bossN%3];bossN++;const c=mk(b.k,{big:1}),a=R(0,6.28),L=P.lvl,th=thr()*DIFF[diff].hpm;
  c.x=Math.max(80,Math.min(W-80,P.x+Math.cos(a)*620));c.y=Math.max(80,Math.min(H-80,P.y+Math.sin(a)*620));c.boss=1;c.hunt=1;c.name=b.n;c.r=pr()*(b.k==='spider'?2.1:1.5);
  c.hp=c.max=Math.round((500+L*220)*th*(1+(bossN-1)*.25));c.dmg=(22+L*4)*Math.pow(thr(),.8);c.xp=300+L*90;c.sense=3000;c.sk=3;c.cool=1;c.spd=(b.k==='spider'?125:b.k==='cent'?150:128)*DIFF[diff].spd*Math.min(1.45,1+(thr()-1)*.25);
  if(c.segs){c.chain=b.k==='cent'?22:26;c.gap=c.r*(b.k==='cent'?.9:.7);c.segs=[];for(let i=1;i<=c.chain;i++)c.segs.push({x:c.x,y:c.y})}
  cr.push(c);boss=c;toast('⚠ BOSS: '+b.n+'!',b.k==='spider'?T('Phun tơ và gọi nhện con'):b.k==='cent'?T('Thỉnh thoảng lao cực nhanh'):T('Phun nọc hình quạt'));shake=10;snd(70,.9,'sawtooth',.08);setTimeout(()=>snd(55,.9,'sawtooth',.08),300)}
