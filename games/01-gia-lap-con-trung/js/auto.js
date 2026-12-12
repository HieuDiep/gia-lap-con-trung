// Tự động (từ cấp 20): tự đánh, tự kỹ năng, hộ vệ, tự chạy né
let AUTO=true;try{AUTO=localStorage.getItem('borung_auto')!=='0'}catch(e){}
function toggleAuto(){if(!P||P.lvl<19)return;AUTO=!AUTO;try{localStorage.setItem('borung_auto',AUTO?'1':'0')}catch(e){}toast(AUTO?T('Tự động: BẬT'):T('Tự động: TẮT'),AUTO?T('Tự đánh, tự dùng kỹ năng và hộ vệ'):T('Tự điều khiển đòn đánh'));ui()}
function autoStep(r){if(!AUTO||P.lvl<19||P.roll>0)return;const reach=r*SP().reach+14;let tg=null,bd=1e9,nn=0,bossNear=false;
  for(const c of cr){if(c.dead)continue;const dd=D(c,P)-c.r;if(!c.prey&&dd<reach*2.2+60){nn++;if(c.boss)bossNear=true}const w=dd*(c.prey?1.8:1);if(dd<reach*1.15&&w<bd){bd=w;tg=c}}
  if(tg&&P.bcd<=0&&P.biteT<=0){P.ang=A(P,tg);bite()}
  if(P.scd<=0&&(nn>=1||bossNear))skill();
  if(P.gcd<=0&&petCount()&&(P.hp<maxhp()*.6||bossNear||nn>=4))guard()}
function autoMove(r){if(!AUTO||P.lvl<19||joy.on)return null;const reach=r*SP().reach+14,low=P.hp<maxhp()*.35;let rx=0,ry=0,tg=null,bd=1e9,en=false;
  for(const c of cr){if(c.dead||c.parade)continue;const dx=P.x-c.x,dy=P.y-c.y,d=Math.hypot(dx,dy)||1,dd=d-c.r;
    if(!c.prey){const hot=c.wind>0||c.burst>0||c.stT>0||c.charge>0||c.strike>0||c.lunge>0,big=c.boss||c.r>r*1.3,rad=(hot?330:big||low?270:90)+c.r;
      if(dd<rad){const w=(1-dd/rad)*(hot?3.2:big||low?2:.5);rx+=dx/d*w;ry+=dy/d*w}
      if(!low&&!hot&&!big&&dd<650&&dd*1.1<bd){bd=dd*1.1;tg=c;en=true}}
    else if(dd<900&&dd<bd){bd=dd;tg=c;en=true}}
  for(const f of food){const dd=D(f,P)*1.2;if(dd<bd&&dd<900){bd=dd;tg=f;en=false}}
  for(const it of items){const dd=D(it,P)*.45;if(dd<bd&&dd<700){bd=dd;tg=it;en=false}}
  if(chest){const dd=D(chest,P)*.3;if(dd<bd){bd=dd;tg=chest;en=false}}
  for(const b of ebul){const dx=P.x-b.x,dy=P.y-b.y,d=Math.hypot(dx,dy)||1;if(d<180){const vl=Math.hypot(b.vx,b.vy)||1;if((b.vx*dx+b.vy*dy)/vl<0)continue;let px=-b.vy/vl,py=b.vx/vl;if(px*dx+py*dy<0){px=-px;py=-py}const w=(1-d/180)*2.6;rx+=px*w;ry+=py*w}}
  const M=260;if(P.x<M)rx+=(M-P.x)/M*2;if(P.y<M)ry+=(M-P.y)/M*2;if(P.x>W-M)rx-=(P.x-W+M)/M*2;if(P.y>H-M)ry-=(P.y-H+M)/M*2;
  let ax=0,ay=0;if(tg){const dx=tg.x-P.x,dy=tg.y-P.y,d=Math.hypot(dx,dy)||1;if(!(en&&!tg.prey&&d<reach*.75+tg.r)){ax=dx/d;ay=dy/d}}
  else{if(!P.wp||D(P.wp,P)<80||(P.wpT=(P.wpT||0)-1/60)<=0){P.wp={x:R(400,W-400),y:R(400,H-400)};P.wpT=8}const d=D(P.wp,P)||1;ax=(P.wp.x-P.x)/d;ay=(P.wp.y-P.y)/d}
  const dm=Math.hypot(rx,ry);if(dm>2.2&&P.dcd<=0)doDash();
  let ix=ax+rx*1.6,iy=ay+ry*1.6;const m=Math.hypot(ix,iy);if(m>1){ix/=m;iy/=m}return[ix,iy]}
