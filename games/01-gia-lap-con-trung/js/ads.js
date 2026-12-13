// Quảng cáo theo cổng game. Mỗi bản nộp đặt window.PORTAL trong index.html: none (mặc định), crazy, gd, y8.
// Chỉ hiện quảng cáo khi bấm Bắt đầu/Chơi lại (ngoài lúc chơi), tạm tắt tiếng trong lúc quảng cáo, cách nhau ít nhất 60 giây.
const PORTAL=window.PORTAL||'none';
const Ads=(()=>{let ok=false,busy=false,plays=0,last=0,gdEnd=null,y8=null;
  const mute=on=>{try{if(typeof ac!=='undefined'&&ac)on?ac.suspend():ac.resume()}catch(e){}};
  function init(){try{
    if(PORTAL==='crazy'&&window.CrazyGames)CrazyGames.SDK.init().then(()=>{ok=true;try{CrazyGames.SDK.game.loadingStop()}catch(e){}}).catch(()=>{});
    if(PORTAL==='gd')ok=true;
    if(PORTAL==='y8'){const go=()=>{try{if(y8)return;y8=window.y8.sdk();const c=window.Y8_CFG||{};y8.init({appId:c.appId,autoLogin:false},{gameId:c.gameId,preloadAdBreaks:'on',sound:'on',onReady(){ok=true}})}catch(e){}};
      addEventListener('y8sdk.ready',go,{once:true});if(window.y8&&window.y8.emitReadyEvent)window.y8.emitReadyEvent();else if(window.y8&&window.y8.sdk)go()}
  }catch(e){}}
  const play=()=>{try{if(PORTAL==='crazy'&&ok)CrazyGames.SDK.game.gameplayStart()}catch(e){}};
  const stop=()=>{try{if(PORTAL==='crazy'&&ok)CrazyGames.SDK.game.gameplayStop()}catch(e){}};
  function brk(done){const first=plays++===0;
    if(PORTAL==='none'||!ok||Date.now()-last<60000||(PORTAL==='crazy'&&first))return done();
    busy=true;let fin=false;const end=()=>{if(fin)return;fin=true;busy=false;last=Date.now();gdEnd=null;mute(false);done()};
    setTimeout(end,90000);mute(true);
    try{
      if(PORTAL==='crazy')CrazyGames.SDK.ad.requestAd('midgame',{adStarted(){},adFinished:end,adError:end});
      else if(PORTAL==='gd'&&window.gdsdk&&typeof gdsdk.showAd==='function'){gdEnd=end;const p=gdsdk.showAd();if(p&&p.then)p.then(end,end)}
      else if(PORTAL==='y8'&&y8)y8.showAd({type:first?'start':'next',name:'play',beforeAd(){},afterAd:end,adBreakDone:end}).catch(end);
      else end();
    }catch(e){end()}}
  // GameDistribution gọi hàm này qua GD_OPTIONS.onEvent
  const gdEvent=e=>{if(!e)return;if(e.name==='SDK_GAME_PAUSE')mute(true);if(e.name==='SDK_GAME_START'&&gdEnd)gdEnd()};
  return {init,play,stop,brk,gdEvent,busy:()=>busy};
})();
Ads.init();
