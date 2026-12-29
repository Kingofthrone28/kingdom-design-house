// Local-only functional checks. All inquiry APIs and reCAPTCHA are mocked.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
require('node:fs').mkdirSync('/tmp/kdh-performance', { recursive: true });
const base = process.env.PERF_URL || 'http://localhost:3100';
assert(['localhost', '127.0.0.1'].includes(new URL(base).hostname), 'Functional checks must use a local server');
const media = require('../data/media.json');
const build = require('../.next/build-manifest.json');
const initialFiles = new Set([...build.pages['/'], ...build.pages['/_app']]);
const loadables = require('../.next/react-loadable-manifest.json');
const chatFiles = Object.entries(loadables).filter(([key]) => key.includes('ChatInterface')).flatMap(([,v])=>v.files).filter(file=>!initialFiles.has(file));
(async () => {
 const browser = await chromium.launch({channel:'chrome',headless:true});
 const results = [];
 try {
 for (const scenario of ['mobile','reduced-motion','save-data','slow-connection','autoplay-blocked','desktop']) {
  console.log('Checking', scenario);
  const context = await browser.newContext({viewport: scenario==='mobile'?{width:390,height:844}:{width:1440,height:900},reducedMotion:scenario==='reduced-motion'?'reduce':'no-preference'});
  if (scenario==='save-data'||scenario==='slow-connection') await context.addInitScript(scenario=>{
    Object.defineProperty(navigator,'connection',{value:{saveData:scenario==='save-data',effectiveType:scenario==='slow-connection'?'3g':'4g',addEventListener(){},removeEventListener(){}}});
  },scenario);
  if (scenario==='autoplay-blocked') await context.addInitScript(() => { HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('Autoplay blocked', 'NotAllowedError')); });
  const page=await context.newPage();const requests=[];const errors=[];
  page.on('request',r=>requests.push(r.url()));page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/api/**',route=>route.abort());
  await page.goto(base,{waitUntil:'load'});await page.waitForTimeout(2500);
  assert.equal(requests.some(url=>url.includes('/videos/jarvis.mp4')),false,`${scenario}: demo eagerly downloaded`);
  assert.equal(requests.some(url=>chatFiles.some(file=>url.includes(file))),false,`${scenario}: chat chunk loaded eagerly`);
  assert.equal(requests.some(url=>url.includes('/recaptcha/')),false,`${scenario}: reCAPTCHA loaded eagerly`);
  assert.equal(requests.some(url=>url.includes(media['hero-background'])),['desktop','autoplay-blocked'].includes(scenario),`${scenario}: hero policy`);
  assert.equal(await page.locator('img[alt="Chat with Jarvis"]').last().evaluate(img=>img.currentSrc.includes('/_next/image')),true);
  if(scenario==='autoplay-blocked') assert.equal(await page.locator('video').first().evaluate(v=>v.style.opacity),'0','poster remains when autoplay is blocked');
  if(scenario==='desktop') {
   await page.waitForFunction(()=>document.querySelector('video')?.readyState>=2);
   await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));await page.waitForTimeout(500);
   assert.equal(await page.locator('video').first().evaluate(v=>v.paused),true,'offscreen hero must pause');
   await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(500);
   await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, value: true }); document.dispatchEvent(new Event('visibilitychange')); });
   assert.equal(await page.locator('video').first().evaluate(v=>v.paused),true,'hidden tab must pause');
   await page.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); });
   await page.screenshot({path:'/tmp/kdh-performance/desktop.png',fullPage:true});
  }
  if(scenario==='mobile') {
   await page.screenshot({path:'/tmp/kdh-performance/mobile.png',fullPage:true});
   const trigger=page.getByRole('button',{name:'Chat with Jarvis',exact:true}).last();await trigger.focus();await page.keyboard.press('Enter');
   await page.getByRole('dialog').waitFor();assert(await page.getByRole('dialog').isVisible());
   await page.keyboard.press('Escape');await page.waitForTimeout(100);
   await page.waitForFunction(() => document.activeElement?.getAttribute('aria-label') === 'Chat with Jarvis', null, { timeout: 3000 });
   await trigger.click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');
   await page.locator('#chat-jarvis video').scrollIntoViewIfNeeded();await page.waitForTimeout(500);
   assert.equal(requests.some(url=>url.includes('/videos/jarvis.mp4')),false,'demo downloaded on scroll');
   await page.locator('#chat-jarvis video').evaluate(v=>{v.play().catch(()=>{});});await page.waitForTimeout(500);
   assert(requests.some(url=>url.includes('/videos/jarvis.mp4')),'demo should play on demand');
  }
  assert.deepEqual(errors,[],`${scenario}: browser errors`);results.push(`${scenario}: passed`);await context.close();
 }
 // Verify the form does not remount while reCAPTCHA initializes, then exercise submission failures/success.
 console.log('Checking mocked form');
 const context=await browser.newContext({viewport:{width:390,height:844}});const page=await context.newPage();let submissions=0;let succeed=false;
 await page.route('**/api/**',async route=>{
  submissions++;assert(route.request().method()==='POST');
  const body=route.request().postDataJSON();assert.equal(body.recaptchaToken,'test-token');
  await route.fulfill({status:succeed?200:500,contentType:'application/json',body:JSON.stringify(succeed?{success:true,notificationDelivered:true,message:'Test inquiry received'}:{success:false,message:'Mock delivery failure'})});
 });
 await page.route('**/recaptcha/api.js*',async route=>{
  await new Promise(resolve=>setTimeout(resolve,800));
  await route.fulfill({contentType:'application/javascript',body:'window.grecaptcha={ready:cb=>cb(),execute:()=>Promise.resolve(window.__emptyToken ? "" : "test-token"),render:()=>1};'});
 });
 await page.goto(base,{waitUntil:'load'});
 const name=page.locator('#contact-name');await name.fill('Performance Test');await page.locator('#contact-email').fill('test@example.com');
 await page.locator('#contact-message').fill('This is a mocked inquiry for browser testing only.');
 const service=page.locator('#contact-service');await service.selectOption({index:1});
 const submit=page.locator('#contact-team button[type="submit"]');
 await page.waitForFunction(()=>!document.querySelector('#contact-team button[type="submit"]').disabled);
 assert.equal(await name.inputValue(),'Performance Test','verification must preserve entered values');
 await page.evaluate(()=>window.__emptyToken=true);await submit.click();await page.getByText('Your inquiry could not be confirmed.',{exact:false}).waitFor();assert.equal(submissions,0,'empty token must not submit');
 await page.evaluate(()=>window.__emptyToken=false);await submit.click();await page.waitForTimeout(700);assert.equal(submissions,1);assert.equal(await name.inputValue(),'Performance Test');
 succeed=true;await submit.click();await page.waitForTimeout(700);assert.equal(submissions,2);assert.equal(await name.inputValue(),'');
 results.push('form token readiness, preserved inputs, failed delivery and successful delivery: passed');await context.close();
 console.log('Checking headers');
 const response=await fetch(`${base}${media['hero-poster']}`);assert.match(response.headers.get('cache-control'),/immutable/);
 assert.equal((await fetch(`${base}/favicon.ico`)).status,200);
 const optimized=await fetch(`${base}/_next/image?url=%2Fimages%2FJarvis.png&w=128&q=75`,{headers:{Accept:'image/avif,image/webp'}});assert.equal(optimized.status,200);assert.match(optimized.headers.get('content-type'),/image\/(avif|webp)/);
 results.push('immutable versioned media, favicon and responsive image format: passed');
 console.log(results.join('\n'));
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exit(1)});
