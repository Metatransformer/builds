const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [f,w,h] of [['intro',1600,900],['devices',1600,900],['banner',1500,500],['avatar',400,400]]){
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});await p.goto('file://'+__dirname+'/'+f+'.html');await p.waitForTimeout(300);await p.screenshot({path:'kz-'+f+'.png'});}
await b.close()})()
