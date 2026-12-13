// Âm thanh: nhạc nền, bật tắt nhạc và hiệu ứng, màn hình ngang
let SFX=true,MUS=true;try{SFX=localStorage.getItem('borung_sfx')!=='0';MUS=localStorage.getItem('borung_mus')!=='0'}catch(e){}
let musG=null,musT=null,musStep=0,musNext=0,noiseB=null;
// Nhạc phiêu lưu La thứ, 112 BPM: Am - F - C - G, bass, rải hợp âm, trống, giai điệu
const CH=[[45,0,3,7],[41,0,4,7],[48,0,4,7],[43,0,4,7]],ARP=[0,1,2,3,2,1,2,3,0,1,2,3,2,3,1,2];
const MELA=[[0,69,3],[4,72,2],[6,76,4],[12,74,2],[14,72,2],[16,69,4],[22,65,2],[24,69,2],[26,72,6],[32,67,3],[36,72,2],[38,76,4],[44,79,2],[46,76,2],[48,74,4],[52,71,2],[54,67,2],[56,74,8]];
const MELB=[[0,76,2],[2,74,2],[4,72,2],[6,74,2],[8,76,6],[16,77,3],[20,76,2],[22,72,2],[24,69,6],[32,72,2],[34,74,2],[36,76,4],[40,79,4],[44,81,4],[48,79,3],[52,78,1],[53,79,1],[54,74,2],[56,71,8]];
const mf=m=>440*Math.pow(2,(m-69)/12);
function musStart(){if(!ac||musT)return;try{musG=ac.createGain();musG.gain.value=0;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4200;musG.connect(lp).connect(ac.destination);
  noiseB=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){return}
  musNext=ac.currentTime+.1;const SP16=60/112/4;
  musT=setInterval(()=>{if(!ac||!musG)return;if(musNext<ac.currentTime)musNext=ac.currentTime+.05;
    while(musNext<ac.currentTime+.5){const st=musStep++,i=st%64,bar=i>>4,b16=i%16,loop=Math.floor(st/64),tn=musNext,ch=CH[bar];
      const tone=(f,d,type,v,cut)=>{try{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,tn);g.gain.linearRampToValueAtTime(v,tn+.008);g.gain.exponentialRampToValueAtTime(.001,tn+d);
        if(cut){const f2=ac.createBiquadFilter();f2.type='lowpass';f2.frequency.value=cut;o.connect(f2).connect(g)}else o.connect(g);g.connect(musG);o.start(tn);o.stop(tn+d+.05)}catch(e){}};
      const noise=(d,v,hp)=>{try{const n=ac.createBufferSource(),f2=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noiseB;f2.type=hp?'highpass':'bandpass';f2.frequency.value=hp?7000:1800;g.gain.setValueAtTime(v,tn);g.gain.exponentialRampToValueAtTime(.001,tn+d);n.connect(f2).connect(g).connect(musG);n.start(tn);n.stop(tn+d+.02)}catch(e){}};
      const kick=()=>{try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(140,tn);o.frequency.exponentialRampToValueAtTime(45,tn+.12);g.gain.setValueAtTime(.9,tn);g.gain.exponentialRampToValueAtTime(.001,tn+.25);o.connect(g).connect(musG);o.start(tn);o.stop(tn+.3)}catch(e){}};
      const tones=ch.slice(1).concat([12]);
      if(loop>0||bar>=2)tone(mf(ch[0]+24+tones[ARP[b16]]),.16,'square',.07,2200);
      if([0,3,6,8,11,14].includes(b16))tone(mf(ch[0]),.24,'sawtooth',.32,500);
      if(loop>0){if(b16===0||b16===8||b16===10&&bar===3)kick();if(b16===4||b16===12)noise(.14,.35);if(b16%2===1)noise(.04,.12,1)}
      if(b16===0)for(const k of ch.slice(1))tone(mf(ch[0]+12+k),SP16*15,'triangle',.06);
      if(loop>0){const M=loop%2?MELA:MELB;for(const [s0,m,l] of M)if(s0===i){tone(mf(m),SP16*l*1.1,'triangle',.3);tone(mf(m+12),SP16*l*.8,'sine',.06)}}
      musNext+=SP16}},120)}
function musSync(){if(musG)musG.gain.value=MUS&&running&&!paused?.06:0}
function setUI(){$('tmus').textContent=T('Nhạc nền: ')+(MUS?T('BẬT'):T('TẮT'));$('tmus').setAttribute('aria-pressed',MUS);$('tsfx').textContent=T('Hiệu ứng âm thanh: ')+(SFX?T('BẬT'):T('TẮT'));$('tsfx').setAttribute('aria-pressed',SFX)}
let setWasPaused=false;
function openSet(){setWasPaused=paused;if(running&&!paused)togglePause();setUI();$('set').hidden=false}
$('setb').addEventListener('click',openSet);$('msetb').addEventListener('click',openSet);
$('tmus').addEventListener('click',()=>{MUS=!MUS;try{localStorage.setItem('borung_mus',MUS?'1':'0')}catch(e){}setUI()});
$('tsfx').addEventListener('click',()=>{SFX=!SFX;try{localStorage.setItem('borung_sfx',SFX?'1':'0')}catch(e){}setUI();if(SFX){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume()}catch(e){}snd(880,.1,'triangle')}});
$('setx').addEventListener('click',()=>{$('set').hidden=true;if(running&&paused&&!setWasPaused)togglePause()});
const isTouch=matchMedia('(pointer:coarse)').matches;
function rotCheck(){$('rot').hidden=true}
addEventListener('resize',()=>setTimeout(rotCheck,120));
function goLandscape(){try{const de=document.documentElement;if(isTouch&&de.requestFullscreen&&!document.fullscreenElement)de.requestFullscreen({navigationUI:'hide'}).then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}
