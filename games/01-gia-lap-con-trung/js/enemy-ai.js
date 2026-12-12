// Hành vi quái
function upC(c,dt,r,fly){if(evOn('rain'))dt*=.7;
  if(c.parade){c.x+=Math.cos(c.a)*70*dt;c.y+=Math.sin(c.a)*70*dt;c.walk+=dt*10;if(c.x<5||c.y<5||c.x>W-5||c.y>H-5)c.dead=true;return}
  if(c.raid&&raidMove(c,dt,r))return;
  const d=D(c,P),big=c.boss||c.r>r*.95,agg=c.k==='cent'||c.k==='snake'||c.k==='scorp';
  c.cool=Math.max(0,c.cool-dt);c.slow=Math.max(0,c.slow-dt);c.web=Math.max(0,(c.web||0)-dt);if(c.burn>0){c.burn-=dt;c.bacc=(c.bacc||0)+dt*(6+P.lvl*2);if(c.bacc>=3){damage(c,c.bacc,'#ff8a3a');c.bacc=0;if(c.dead)return}if(Math.random()<.3)parts.push({x:c.x+R(-c.r,c.r)*.6,y:c.y+R(-c.r,c.r)*.6,vx:0,vy:-40,l:.35,c:Math.random()<.5?'#ff6a2a':'#ffd23f'})}
  if(c.boss){c.sk-=dt;if(c.charge>0)c.charge-=dt;if(c.sk<=0){c.sk=c.k==='spider'?3.2:c.k==='snake'?3.4:4.5;
    if(c.k==='spider'){for(let i=-2;i<=2;i++){const a=A(c,P)+i*.22;ebul.push({x:c.x,y:c.y,vx:Math.cos(a)*280,vy:Math.sin(a)*280,l:2,k:'web',dmg:6})}if(cr.length<150)for(let i=0;i<2;i++){const m=mk('spider',{big:1});m.x=c.x+R(-40,40);m.y=c.y+R(-40,40);m.r=pr()*R(.7,.95);m.hp=m.max=Math.round(m.r*2.2*thr());m.hunt=1;cr.push(m)}}
    else if(c.k==='snake'){for(let i=-3;i<=3;i++){const a=A(c,P)+i*.16;ebul.push({x:c.x,y:c.y,vx:Math.cos(a)*320,vy:Math.sin(a)*320,l:1.8,k:'venom',dmg:10})}}
    else{c.charge=1.1;snd(120,.5,'sawtooth',.06)}}}
  if(c.psn>0){c.psn-=dt;c.pacc=(c.pacc||0)+dt*(5+P.lvl*2.5)*(P.lvl>=4?2:1);if(c.pacc>=3){damage(c,c.pacc,'#4adf8a');c.pacc=0;if(c.dead)return}if(Math.random()<.12)parts.push({x:c.x,y:c.y,vx:0,vy:-25,l:.4,c:'#4adf8a'})}if(c.strike>0)c.strike-=dt;c.hurt=Math.max(0,c.hurt-dt);c.tm-=dt;
  let spd=c.spd,steer=null;
  if(c.prey){if(d<(c.k==='fly'?140:170)){steer=A(P,c);spd*=1.5}}
  else if(c.k==='scorp'){if(c.stT>0){c.stT-=dt;spd=0;if(c.stT<=0){c.cool=1.5;c.strike=.25;if(!fly&&d<r+c.r*2.6)hurt(c.dmg*1.3,c,4);snd(180,.12,'square',.05)}}
    else{if(!fly&&(!P.hid||c.hunt)&&d<c.sense+(c.hunt?400:0))steer=A(c,P);else spd*=.45;if(!fly&&d<r+c.r*2.3&&c.cool<=0){c.stT=.45;c.a=A(c,P)}}}
  else if(agg){const sense=c.sense*(P.hid&&c.k==='cent'&&!c.boss?.35:1)+(c.hunt?500:0);if(!fly&&d<sense)steer=A(c,P);else spd*=.45;if(c.charge>0)spd*=2.4;
    if(c.k==='snake'){c.btm-=dt;
      if(c.wind>0){c.wind-=dt;spd*=.15;steer=null;c.a+=Math.max(-3*dt,Math.min(3*dt,angDiff(c.a,A(c,P))));if(c.wind<=0){c.burst=.5;c.la=c.a;snd(150,.25,'sawtooth',.06)}}
      else if(c.burst>0){c.burst-=dt;spd*=2.3;steer=null;c.a=c.la;if(c.burst<=0)c.tired=1.3}
      else if(c.tired>0){c.tired-=dt;spd*=.3;steer=null}
      else if(c.btm<=0&&d<450&&!fly){c.wind=.75;c.btm=R(4,6);snd(500,.15,'square',.04)}}}
  else if(c.k==='mantis'){
    if(c.lunge>0){c.lunge-=dt;spd=440}
    else if(big&&!fly&&!P.hid&&d<c.sense+r&&c.cool<=0){c.a=A(c,P);c.lunge=.3;c.cool=1.7;spd=440}
    else if(c.hunt&&!fly&&d>c.sense*.8){steer=A(c,P);spd=110}
    else if(!big&&d<200){steer=A(P,c);spd=95}}
  else{if(big||c.hunt){if(!fly&&(!P.hid||c.boss)&&d<c.sense+(c.hunt||c.boss?600:0))steer=A(c,P);else spd*=.45}else if(d<230){steer=A(P,c);spd*=1.05}else spd*=.45}
  if(steer!==null){if(c.turn){const df=angDiff(c.a,steer);c.a+=Math.max(-c.turn*dt,Math.min(c.turn*dt,df))}else c.a=steer}
  else if(c.tm<=0&&!(c.lunge>0||c.wind>0||c.burst>0||c.tired>0)){c.a+=R(-1.3,1.3);c.tm=R(.6,2)}
  if(c.k==='fly')c.a+=Math.sin(t*9+c.x)*.1;
  if(DIFF[diff].spit&&!fly&&!P.hid&&d<340&&d>90&&((c.k==='spider'&&big)||c.k==='scorp')){c.sh-=dt;if(c.sh<=0){c.sh=c.k==='spider'?R(2.5,4):R(3.5,5);const a=A(c,P);ebul.push({x:c.x,y:c.y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,l:1.4,k:c.k==='spider'?'web':'venom',dmg:c.k==='spider'?5:9})}}
  if(c.slow>0)spd*=c.web>0?.25:.5;
  c.x+=Math.cos(c.a)*spd*dt;c.y+=Math.sin(c.a)*spd*dt;c.walk+=spd*dt*.12;
  if(c.x<c.r||c.x>W-c.r||c.y<c.r||c.y>H-c.r){c.a+=Math.PI;c.x=Math.max(c.r,Math.min(W-c.r,c.x));c.y=Math.max(c.r,Math.min(H-c.r,c.y))}
  if(c.segs){let p=c;for(const s of c.segs){const dd=Math.hypot(p.x-s.x,p.y-s.y);if(dd>c.gap){const k=(dd-c.gap)/dd;s.x+=(p.x-s.x)*k;s.y+=(p.y-s.y)*k}p=s}}
  if(fly&&c.k!=='fly')return;
  const touch=d<r+c.r*.85;
  if(!c.prey&&touch&&(big||agg||c.lunge>0||c.hunt)&&c.cool<=0&&!(c.stT>0)){hurt(c.dmg*(c.lunge>0?1.5:1),c);c.cool=Math.max(c.cool,c.k==='snake'?1.5:1)}
  if(c.k==='snake')for(const s of c.segs){const dd=Math.hypot(P.x-s.x,P.y-s.y),m=r+c.r*.7;if(dd<m&&dd>0){P.x+=(P.x-s.x)/dd*(m-dd);P.y+=(P.y-s.y)/dd*(m-dd)}}
  if(P.auto<=0&&(c.prey||!big)){const tc=touch||(c.segs&&c.prey&&c.segs.some(s=>Math.hypot(P.x-s.x,P.y-s.y)<r+c.r*.8));if(tc){damage(c,biteDmg());P.auto=.28;P.biteT=Math.max(P.biteT,.12)}}
}

