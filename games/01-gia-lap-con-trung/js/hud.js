// Thông báo, bản đồ nhỏ, giao diện chỉ số
let tt=0;function toast(a,b=''){const el=$('toast');el.firstChild.textContent=a;el.lastChild.textContent=b;el.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),2000)}
function drawMM(){const m=$('mm'),g=m.getContext('2d'),S=100/1800,X=x=>100+(x-P.x)*S,Y=y=>100+(y-P.y)*S;g.clearRect(0,0,200,200);g.save();g.beginPath();g.arc(100,100,99,0,7);g.clip();
  g.fillStyle='rgba(20,12,6,.8)';g.fillRect(0,0,200,200);g.fillStyle='rgba(120,80,45,.75)';g.fillRect(X(0),Y(0),W*S,H*S);
  g.fillStyle='rgba(90,160,60,.6)';for(const l of leaves){g.beginPath();g.arc(X(l.x),Y(l.y),Math.max(2,l.r*S),0,7);g.fill()}
  g.fillStyle='rgba(232,200,144,.7)';for(const q of mats)g.fillRect(X(q.x)-1,Y(q.y)-1,2,2);
  for(const it of items){g.fillStyle=ITEMS[it.k].c;g.fillRect(X(it.x)-2,Y(it.y)-2,4,4)}
  for(const c of cr){if(c.prey)continue;const bs=c.boss;g.fillStyle=bs?'#ff2020':c.raid?'#ff4a8a':c.k==='snake'||c.k==='cent'?'#ff7a3a':'rgba(255,200,170,.85)';const q=bs?7:c.k==='snake'||c.k==='cent'?4:2.6;g.beginPath();g.arc(X(c.x),Y(c.y),q,0,7);g.fill()}
  if(chest){g.fillStyle='#ffd23f';g.fillRect(X(chest.x)-5,Y(chest.y)-4,10,8)}
  if(NEST){const N=NEST,bl=N.alarm>0&&Math.floor(t*6)%2,nx=Math.max(14,Math.min(186,X(N.x))),ny=Math.max(14,Math.min(186,Y(N.y)));if(N.alarm>0){g.strokeStyle='rgba(255,40,20,.9)';g.lineWidth=3;g.beginPath();g.arc(nx,ny,9+((t*40)%26),0,7);g.stroke()}
    g.fillStyle=bl?'#ff2a1a':'#ffd23f';g.strokeStyle='#3a1a00';g.lineWidth=2;g.beginPath();g.moveTo(nx,ny-10);g.lineTo(nx+9,ny-2);g.lineTo(nx+6,ny-2);g.lineTo(nx+6,ny+7);g.lineTo(nx-6,ny+7);g.lineTo(nx-6,ny-2);g.lineTo(nx-9,ny-2);g.closePath();g.fill();g.stroke()}
  g.save();g.translate(100,100);g.rotate(P.ang);g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=1.5;g.beginPath();g.moveTo(9,0);g.lineTo(-6,-6);g.lineTo(-3,0);g.lineTo(-6,6);g.closePath();g.fill();g.stroke();g.restore();g.restore()}
function ui(){
  drawMM();
  const mh=maxhp();$('hp').style.width=Math.max(0,P.hp/mh*100)+'%';$('hpt').textContent=Math.max(0,Math.ceil(P.hp))+' / '+mh;
  $('stage').textContent=T('Cấp ')+(P.lvl+1)+(P.star?' ★'+P.star:'')+' · '+stName(P.lvl)+(tier(P.lvl)?T(' · giáp ')+TIERS[tier(P.lvl)].n:'');
  $('wv').textContent=(boss?T('Đang đánh Boss'):T('Đợt săn sau ')+Math.ceil(wave.tm)+'s')+T(' · nguy hiểm x')+thr().toFixed(1);
  $('boss').hidden=!boss;$('autob').hidden=P.lvl<19;$('autob').classList.toggle('on',AUTO);$('quest').classList.toggle('lo',!!boss);if(boss){$('bn').textContent=boss.name;$('bh').style.width=Math.max(0,boss.hp/boss.max*100)+'%'}
  const a=need(P.lvl),b=need(P.lvl+1);$('xp').style.width=Math.min(100,(P.xp-a)/(b-a)*100)+'%';
  $('sc').firstChild.textContent=score.toLocaleString(LOC);
  $('mis').innerHTML=MIS?'🎯 '+MIS.t+' · '+(MIS.k==='safe'?Math.floor(MIS.p)+'s':MIS.p)+'/'+MIS.n+'<i><b style="width:'+Math.min(100,MIS.p/MIS.n*100)+'%"></b></i>':'';
  $('ev').textContent=EV&&!EV.done?'✦ '+EVD[EV.k].n+' '+Math.ceil(EV.l)+'s':'';$('ev').style.color=EV&&!EV.done?EVD[EV.k].c:'';
  $('cb').textContent=P.combo>1?'COMBO x'+P.combo:'';
  $('fx').innerHTML=Object.keys(P.fx).filter(k=>P.fx[k]>0).map(k=>`<b style="background:${ITEMS[k].c}">${ITEMS[k].n} ${Math.ceil(P.fx[k])}s</b>`).join('')+(P.psn>0?T('<b style="background:#7be05a">Trúng độc</b>'):'')+(P.slowT>0?T('<b style="background:#ddd">Dính tơ</b>'):'')+(P.carry?T('<b style="background:#e8c890">Mang ')+P.carry+'/'+nestCap()+' '+ND().m+'</b>':'')+(P.spdB?T('<b style="background:#9fe8ff">Tốc độ +')+Math.round(P.spdB*100)+'%</b>':'');
  $('dcd').textContent=P.dcd>0?P.dcd.toFixed(1)+'s':'';$('scd').textContent=P.scd>0?Math.ceil(P.scd)+'s':(species==='scorp'?T('mưa nọc'):species==='mantis'?T('chém xoáy'):T('lăn càn'));$('skill').classList.toggle('cd',P.scd>0);$('guard').hidden=!petCount();$('gcd').textContent=P.guard>0?T('đang vây'):P.gcd>0?Math.ceil(P.gcd)+'s':T('đàn con');$('guard').classList.toggle('cd',P.gcd>0);$('dash').classList.toggle('cd',P.dcd>0);$('bite').classList.toggle('cd',P.bcd>0);
}
