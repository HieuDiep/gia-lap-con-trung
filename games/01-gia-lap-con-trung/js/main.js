// Khởi động, bảng chiến tích
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(running&&!paused)step(dt);else if(!running)t+=dt;musSync();draw();requestAnimationFrame(loop)}
reset();requestAnimationFrame(loop);rotCheck();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running&&!paused)togglePause()});
const nickEl=$('nick');try{nickEl.value=localStorage.getItem('borung_nick')||''}catch(e){}
function saveNick(){try{localStorage.setItem('borung_nick',nickEl.value.trim())}catch(e){}}
nickEl.addEventListener('change',saveNick);
const myNick=()=>nickEl.value.trim()||T('Người chơi');
function getLocal(){try{const a=JSON.parse(localStorage.getItem('borung_top')||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
function addLocal(){const a=getLocal();a.push({n:myNick(),s:score,sp:species,d:diff,l:P.lvl});a.sort((x,y)=>y.s-x.s);try{localStorage.setItem('borung_top',JSON.stringify(a.slice(0,5)))}catch(e){}renderLB()}
let gdb=null,gid=null,gTop=null;
function renderLB(){const list=gTop||getLocal();$('lbt').textContent=gTop?T('Bảng chiến tích · mọi người'):T('Bảng chiến tích · máy này');
  const ol=$('lb');ol.textContent='';
  if(!list.length){const li=document.createElement('li');li.style.display='block';li.textContent=T('Chưa có ai. Chơi một ván để ghi tên!');ol.append(li)}
  list.slice(0,5).forEach((e,i)=>{const li=document.createElement('li'),b=document.createElement('b'),nm=document.createElement('span'),sc=document.createElement('span'),sub=document.createElement('i');
    b.textContent=['🥇','🥈','🥉','4','5'][i];nm.textContent=String(e.n||T('Người chơi')).slice(0,16);sub.textContent=(SPEC[e.sp]?SPEC[e.sp].n:'')+' · '+(DIFN[e.d]||'')+T(' · cấp ')+((+e.l||0)+1);nm.append(sub);sc.textContent=(+e.s||0).toLocaleString(LOC);li.append(b,nm,sc);ol.append(li)});
  $('lbn').textContent=gTop?T('Điểm cao nhất của mỗi người, lưu chung cho ai mở game này.'):T('Lưu trên máy này. Khi mở game trong Claude, bảng sẽ lưu chung cho mọi người.')}
async function loadGlobal(){try{if(!gdb)return;const snap=await gdb.collection('scores').orderBy('s','desc').limit(5).get();gTop=snap.docs.map(d=>d.data());renderLB()}catch(e){}}
async function pushGlobal(){try{if(!gdb||!gid)return;const ref=gdb.doc('scores/'+gid),cur=await ref.get(),old=cur.exists?(+cur.data().s||0):0;if(score>old){await ref.set({n:myNick(),s:score,sp:species,d:diff,l:P.lvl,at:Date.now()})}loadGlobal()}catch(e){}}
renderLB();
(async()=>{try{if(!window.claude||!window.claude.use)return;const [d,u]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);if(!d||!u)return;gdb=d;gid=await u.id();loadGlobal()}catch(e){}})();
window.__dbg={step,draw,get P(){return P},get cr(){return cr},setLvl(l){P.xp=need(l);P.lvl=l;P.hp=maxhp()}};
