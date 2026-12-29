// Usage: node scripts/measure-performance.cjs [URL] [output.json]
// Chrome installed locally; 10 Mbps down, 5 Mbps up, 40 ms latency, 4x CPU throttle.
const {chromium}=require('playwright');
const fs=require('fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const results=[];
 try {
 for(const viewport of [{width:390,height:844},{width:1440,height:900}])for(let run=1;run<=3;run++){
  const context=await browser.newContext({viewport,deviceScaleFactor:1});
  const page=await context.newPage(); const cdp=await context.newCDPSession(page);
  await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:40,downloadThroughput:1250000,uploadThroughput:625000});await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  await context.addInitScript(()=>{window.perf={lcp:0,lcpElement:'',cls:0,blocking:0,shifts:[]};new PerformanceObserver(l=>{for(const e of l.getEntries()){window.perf.lcp=e.startTime;window.perf.lcpElement=e.element?.outerHTML?.slice(0,240)}}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput){window.perf.cls+=e.value;window.perf.shifts.push({value:e.value,sources:e.sources?.map(s=>({html:s.node?.outerHTML?.slice(0,120),from:s.previousRect,to:s.currentRect}))})}}).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())window.perf.blocking+=Math.max(0,e.duration-50)}).observe({type:'longtask',buffered:true});});
  for(const cache of ['cold','warm']){
   const requests=new Map();const starts=new Map();const failures=[];
   const sent=e=>starts.set(e.requestId,{url:e.request.url,start:e.timestamp});
   const response=e=>requests.set(e.requestId,{url:e.response.url,type:e.type,status:e.response.status,bytes:0,cached:e.response.fromDiskCache||false,start:starts.get(e.requestId)?.start,response:e.timestamp});
   const received=e=>{if(requests.has(e.requestId))requests.get(e.requestId).bytes+=e.encodedDataLength};
   const finished=e=>{if(requests.has(e.requestId)){requests.get(e.requestId).bytes=e.encodedDataLength;requests.get(e.requestId).end=e.timestamp}};
   const failed=e=>failures.push({url:starts.get(e.requestId)?.url,error:e.errorText});
   cdp.on('Network.requestWillBeSent',sent);cdp.on('Network.responseReceived',response);cdp.on('Network.dataReceived',received);cdp.on('Network.loadingFinished',finished);cdp.on('Network.loadingFailed',failed);
   await page.goto(process.argv[2]||'http://localhost:3100/',{waitUntil:'load',timeout:90000});await page.waitForTimeout(5000);
   const initial=await page.evaluate(()=>({...window.perf,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime}));
   const initialRequests=Array.from(requests.values(), value => ({...value}));
   for(let y=0;y<await page.evaluate(()=>document.body.scrollHeight);y+=700){await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await page.waitForTimeout(180)}await page.waitForTimeout(3000);
   results.push({viewport,run,cache,initial,initialRequests,fullRequests:Array.from(requests.values()),imagesComplete:await page.evaluate(()=>[...document.images].every(img=>img.complete && img.naturalWidth>0)),failures});
   console.log(viewport.width,run,cache,initial,initialRequests.reduce((n,r)=>n+r.bytes,0));
   cdp.off('Network.requestWillBeSent',sent);cdp.off('Network.responseReceived',response);cdp.off('Network.dataReceived',received);cdp.off('Network.loadingFinished',finished);cdp.off('Network.loadingFailed',failed);
  }
  await context.close();fs.writeFileSync(process.argv[3]||'/tmp/kdh-performance.json',JSON.stringify(results,null,2));
 }
 } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exit(1)});
