// Hằng số: loài, giai đoạn, màu, độ khó, vật phẩm, thu phóng, âm thanh, trang trí bản đồ
const cv=document.getElementById('c'),cx=cv.getContext('2d');
const $=id=>document.getElementById(id);
const W=6000,H=6000;
const STAGES=[['Bọ con','Mai mỏng, chỉ biết gặm'],['Bọ non','Mọc hàm nhỏ'],['Bọ sừng nhú','Nhú sừng trên đầu'],['Bọ giáp dày','Giáp dày, chịu đòn tốt hơn'],['Bọ hàm kìm','Hàm kìm to, cắn đau gấp rưỡi'],['Bọ gai','Mọc gai nhọn quanh mai'],['Bọ sừng đôi','Mọc thêm sừng thứ hai'],['Bọ chiến giáp','Mắt sáng xanh, giáp bóng loáng'],['Bọ chiến thần','Sừng khổng lồ, hào quang vàng'],['Bọ Hoàng Kim','Vua của khu rừng!']];
const STAGES_M=[['Bọ ngựa con','Nhỏ, nhanh, lưỡi hái mềm'],['Bọ ngựa non','Lưỡi hái cứng lại'],['Bọ ngựa lưỡi hái','Lưỡi hái dài, chém rộng hơn'],['Bọ ngựa lá','Mọc thuỳ lá trên bụng'],['Bọ ngựa gai','Lưỡi hái mọc răng cưa'],['Bọ ngựa hoa','Thân hồng như hoa lan'],['Bọ ngựa cánh','Mọc đôi cánh lớn'],['Bọ ngựa sát thủ','Mắt đỏ, giáp tím'],['Bọ ngựa chiến thần','Lưỡi hái khổng lồ, hào quang'],['Bọ Ngựa Hoàng Kim','Sát thủ số một khu rừng!']];
const PAL_M=[['#a8e06a','#6fae3a','#2f5a18','rgba(200,255,170,.4)'],['#b4e86e','#78b83e','#2f5a18','rgba(200,255,170,.4)'],['#9ad65a','#5e9e2e','#284a12','rgba(200,255,170,.4)'],['#d2dc66','#8a9a2e','#3e4a12','rgba(230,240,170,.4)'],['#7ac060','#3e7a2e','#1a3a12','rgba(190,240,170,.4)'],['#c8b078','#8a6e3a','#3a2a12','rgba(240,220,170,.4)'],['#8ad06a','#3e8a2a','#16380e','rgba(190,240,170,.45)'],['#a8c860','#5e7e22','#26380a','rgba(220,240,160,.45)'],['#6ac888','#1e7a46','#0a3018','rgba(170,240,200,.45)'],['#b8e070','#5a9a28','#1e3c0a','rgba(220,255,170,.5)']];
const STAGES_S=[['Bọ cạp con','Càng nhỏ, đuôi ngắn'],['Bọ cạp non','Đuôi dài ra'],['Bọ cạp càng to','Càng kẹp to khoẻ'],['Bọ cạp đá','Vỏ cứng như đá'],['Bọ cạp nọc xanh','Nọc độc mạnh gấp đôi'],['Bọ cạp gai','Gai mọc dọc đuôi'],['Bọ cạp càng kìm','Càng kẹp như kìm'],['Bọ cạp đêm','Phát sáng trong bóng tối'],['Bọ cạp chiến thần','Đuôi khổng lồ, hào quang'],['Bọ Cạp Hoàng Kim','Bá chủ đất rừng!']];
const SPEC={beetle:{n:'Bọ cánh cứng',hp:1,ar:1,dmg:1,spd:1,reach:1.9,arc:1.2,lunge:260,atk:'HÚC',atkd:'húc văng',sk:'LĂN',skcd:6,hint:'HÚC văng quái, LĂN càn qua mọi thứ'},mantis:{n:'Bọ ngựa',hp:.8,ar:.6,dmg:1.15,spd:1.12,reach:2.4,arc:1.5,lunge:360,atk:'CHÉM',atkd:'chém rộng',sk:'XOÁY',skcd:6,hint:'CHÉM xa và rộng, XOÁY chém vòng tròn'},scorp:{n:'Bọ cạp',hp:1.2,ar:1.15,dmg:1,spd:.92,reach:2.1,arc:1.1,lunge:220,atk:'CHÍCH',atkd:'chích độc',sk:'NỌC',skcd:7,hint:'CHÍCH làm quái trúng độc, MƯA NỌC phun độc tứ phía'}};
let species='beetle';try{species=localStorage.getItem('borung_sp')||'beetle'}catch(e){}if(!SPEC[species])species='beetle';
const MT=()=>species==='mantis',SP=()=>SPEC[species],ST=()=>species==='mantis'?STAGES_M:species==='scorp'?STAGES_S:STAGES,SUF=()=>species==='beetle'?'':species==='mantis'?'_m':'_s';
const TIERS=[null,{n:'nhôm',c:['#eef3f8','#aeb9c4','#5d6873']},{n:'sắt',c:['#a4aab0','#5c6268','#25292d']},{n:'bạc',c:['#ffffff','#cdd6e0','#7a8694']},{n:'vàng',c:['#fff6b0','#f0c030','#8a5a08']},{n:'titan',c:['#e0d8ff','#7f7cd0','#2e2a5a']},{n:'kim cương',c:['#ffffff','#a8f4ff','#3aa8d8']}];
const TL=[0,1,1,2,2,3,4,5,5,6],tier=L=>TL[Math.min(L,9)];
const DIFN={de:'Dễ',th:'Thường',kho:'Khó',hell:'Địa ngục'};
const NEED=[0,70,200,400,700,1100,1650,2350,3250,4400];
const need=l=>l<=9?NEED[l]:4400+(l-9)*1600+(l-9)*(l-9)*110;
const VL=l=>Math.min(l,9),ERA=l=>Math.max(0,Math.floor((l+1)/10)-1);let GLAM=0;
function stName(L){const b=ST()[VL(L)][0];return L+1>=20?b+' bậc '+Math.floor((L+1)/10):b}
const PAL=[['#ff8a6a','#e0442f','#8e2316'],['#ff7d5a','#d63a26','#7a1d12'],['#ee8a44','#c0521e','#5e220c'],['#e2ac66','#a86c2c','#4e2e10'],['#cf9452','#8f5524','#3e220c'],['#86aac2','#3e6680','#1a2e3e'],['#72d6ad','#1f7a5c','#0c3328'],['#a3acbe','#4a5263','#15181f'],['#e27a7a','#7a1f30','#1f0810'],['#6ad898','#1f8a4c','#0a3a20']];
const DIFF={de:{dmg:.65,cent:5,snake:7,scor:4,spd:.88,more:0,hpm:1,regen:2,bird:1,spit:0,note:'Quái hiền, bọ cạp từ cấp 5, rết từ cấp 6, rắn từ cấp 8'},th:{dmg:1,cent:3,snake:5,scor:2,spd:1,more:0,hpm:1,regen:1.5,bird:1,spit:0,note:'Bọ cạp từ cấp 3, rết từ cấp 4, rắn từ cấp 6'},kho:{dmg:1.75,cent:0,snake:1,scor:0,spd:1.2,more:2,hpm:1.5,regen:.4,bird:.7,spit:1,note:'Rết, bọ cạp săn từ đầu, rắn từ cấp 2, nhện phun tơ, bọ cạp phun nọc, gần như không hồi máu'},hell:{dmg:2.4,cent:0,snake:0,scor:0,spd:1.32,more:3,hpm:2,regen:0,bird:.5,spit:1,note:'Rắn săn ngay từ đầu, quái cực đông và trâu, không tự hồi máu'}};
const ITEMS={poison:{c:'#b57cff',n:'Phun độc',t:24,d:'Tự phun độc vào quái gần nhất'},spike:{c:'#f0d9a0',n:'Gai bắn',t:24,d:'Bắn 5 gai hình quạt phía trước'},acid:{c:'#a8f03a',n:'Bom axit',t:24,d:'Ném bom axit nổ lan'},zap:{c:'#fff15a',n:'Sét',t:20,d:'Phóng sét lan qua nhiều quái'},web:{c:'#e8e8ff',n:'Tơ dính',t:24,d:'Bắn tơ làm quái chậm hẳn'},homing:{c:'#ff6a9a',n:'Nọc đuổi',t:24,d:'Bắn nọc tự bay theo quái'},fire:{c:'#ff6a2a',n:'Phun lửa',t:20,d:'Phun lửa thiêu cháy quái phía trước'},shield:{c:'#7fa8ff',n:'Khiên',t:8,d:'Miễn mọi sát thương'},thorn:{c:'#ff8a3a',n:'Khiên gai',t:14,d:'Giảm nửa sát thương, phản đòn kẻ cắn'},orbit:{c:'#5fe0c0',n:'Khiên xoay',t:14,d:'3 khiên xoay quanh, chặn đạn và đánh quái'},wing:{c:'#5fdcff',n:'Cánh',t:8,d:'Bay qua đầu quái'},jaw:{c:'#ffa04a',n:'Hàm thép',t:12,d:'Cắn mạnh gấp 2,5 lần'},magnet:{c:'#ff5a7a',n:'Nam châm',t:20,d:'Hút mồi và vật phẩm lại gần'},frost:{c:'#9fe8ff',n:'Hơi băng',t:16,d:'Vòng băng làm quái quanh mình chậm và mất máu'},gun:{c:'#ffb02e',n:'Liên thanh',t:20,d:'Tự bắn mọi quái quanh mình, quái càng đông bắn càng nhiều'},nectar:{c:'#ffd23f',n:'Mật hoa',t:0,d:'Hồi máu, giải độc'}};
const NAMES={ant:'kiến',aphid:'rệp',fly:'ruồi',worm:'giun',cater:'sâu',spider:'nhện',mantis:'bọ ngựa',scorp:'bọ cạp',cent:'rết',snake:'rắn'};
let vw,vh,dpr;const ZS=[1.4,1.2,1,.85,.7,.55,.45,.35,.27];let zi=+(localStorage.getItem('borung_zoom')??2);if(!(zi>=0&&zi<ZS.length))zi=2;let ZM=ZS[zi];const CAM={x:0,y:0,z:1};
function setZoom(d){zi=Math.max(0,Math.min(ZS.length-1,zi+d));ZM=ZS[zi];try{localStorage.setItem('borung_zoom',zi)}catch(e){}ftxtZ()}
function ftxtZ(){const e=document.getElementById('zl');if(e){e.textContent=Math.round(ZM*100)+'%';e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),900)}}
function resize(){dpr=Math.min(devicePixelRatio||1,2);vw=innerWidth;vh=innerHeight;cv.width=vw*dpr;cv.height=vh*dpr}
addEventListener('resize',resize);resize();
const R=(a,b)=>a+Math.random()*(b-a),D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),A=(f,t)=>Math.atan2(t.y-f.y,t.x-f.x);
const angDiff=(a,b)=>{let d=b-a;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return d};
let diff='th';try{diff=localStorage.getItem('borung_diff')||'th'}catch(e){}
if(!DIFF[diff])diff='th';
const getBest=()=>{try{return +localStorage.getItem('borung_best_'+diff+SUF())||0}catch(e){return 0}};
function menuDiff(){for(const b of $('spc').children)b.setAttribute('aria-pressed',b.dataset.s===species);for(const b of $('diff').children)b.setAttribute('aria-pressed',b.dataset.d===diff);$('dnote').textContent=DIFF[diff].note;const b=getBest();$('best').textContent=b?'Kỷ lục ('+$('diff').querySelector('[aria-pressed=true]').textContent+'): '+b.toLocaleString('vi-VN')+' điểm':''}
$('spc').addEventListener('click',e=>{const v=e.target.dataset.s;if(!v)return;species=v;try{localStorage.setItem('borung_sp',v)}catch(e){}menuDiff();if(!running){reset()}});
$('diff').addEventListener('click',e=>{const d=e.target.dataset.d;if(!d)return;diff=d;try{localStorage.setItem('borung_diff',d)}catch(e){}menuDiff()});menuDiff();

let ac=null;
function snd(f,t=.08,type='sine',v=.07){if(!ac||!SFX)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+t)}catch(e){}}

const deco=[];for(let i=0;i<2240;i++)deco.push({x:R(0,W),y:R(0,H),k:Math.random()<.55?'peb':Math.random()<.6?'grass':'twig',r:R(4,14),a:R(0,6.28),c:Math.floor(R(0,3))});
const leaves=[{x:W/2+170,y:H/2-120,r:72,a:.5}];for(let i=0;i<120;i++)leaves.push({x:R(150,W-150),y:R(150,H-150),r:R(58,90),a:R(0,6.28)});

