# Tạo bản nộp cho từng cổng game từ thư mục game gốc.
import os,shutil,sys,zipfile
SRC=sys.argv[1];OUT=sys.argv[2];ids=dict(a.split('=',1) for a in sys.argv[3:])
HEAD={
 'itch':'',
 'crazy':'<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>\n<script>window.PORTAL="crazy"</script>\n',
 'gd':'<script>window.PORTAL="gd";window.GD_OPTIONS={gameId:"%s",onEvent:function(e){if(typeof Ads!=="undefined")Ads.gdEvent(e)}};</script>\n<script src="https://html5.api.gamedistribution.com/main.min.js"></script>\n'%ids.get('gd','GD_GAME_ID'),
 'y8':'<script>window.PORTAL="y8";window.Y8_CFG={appId:"%s",gameId:"%s"};</script>\n<script async src="https://cdn.y8.com/minimal-sdk/2-0/y8.min.js"></script>\n'%(ids.get('y8app','Y8_APP_ID'),ids.get('y8game','Y8_GAME_ID')),
}
html=open(os.path.join(SRC,'index.html'),encoding='utf8').read()
os.makedirs(OUT,exist_ok=True)
for p,h in HEAD.items():
  zp=os.path.join(OUT,'bug-life-%s.zip'%p)
  with zipfile.ZipFile(zp,'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('index.html',html.replace('</title>','</title>\n'+h,1))
    for f in sorted(os.listdir(os.path.join(SRC,'js'))):z.write(os.path.join(SRC,'js',f),'js/'+f)
  print(zp)
