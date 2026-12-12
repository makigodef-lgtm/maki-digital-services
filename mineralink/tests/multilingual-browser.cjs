const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base='http://127.0.0.1:8765/mineralink/';
const locales=['fr','en','zh-CN','es','pt','ar','de','sw'];
const api='https://wzxollkidilsomrjqjja.supabase.co/functions/v1/mineralink-request';
(async()=>{const browser=await chromium.launch({headless:true});try{
for(const lang of locales){const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});try{
let sent=[],mode='success';await ctx.route(api,async route=>{if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type'}});sent.push(route.request().postDataJSON());if(mode==='error')return route.fulfill({status:503,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"ok":false}'});if(mode==='fake')return route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"ok":true,"reference":"12345678-1234-4123-8123-123456789012"}'});return route.fulfill({status:201,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({ok:true,reference:'12345678-1234-4123-8123-123456789012'})})});
const p=await ctx.newPage();await p.goto(base+'global.html?lang='+lang+'&role=supplier&service=supplier_month');
assert.equal(await p.locator('html').getAttribute('lang'),lang);assert.equal(await p.locator('html').getAttribute('dir'),lang==='ar'?'rtl':'ltr');
assert.equal(await p.locator('#service').inputValue(),'supplier_month');
for(const [id,value] of Object.entries({company:'QA only',contact:'QA user',email:'test@example.invalid',province:'Kolwezi',requirements:'QA only — not a real commercial request'}))await p.fill('#'+id,value);
await p.click('#submit');assert.equal(sent.length,0,'consent required '+lang);
await p.check('#consent');await p.click('#submit');await p.waitForFunction(()=>document.querySelector('#status').textContent.includes('ML-12345678'));assert.equal(sent.length,1);assert.equal(sent[0].service,'supplier_month');assert.ok(sent[0].requirements.includes('language: '+lang));
await p.goto(base+'global.html?lang='+lang+'&role=buyer&service=buyer_month');assert.equal(await p.locator('#service').inputValue(),'buyer_month');
for(const [id,value] of Object.entries({company:'QA only',contact:'QA user',email:'test@example.invalid',province:'Kolwezi',requirements:'QA only — not a real commercial request'}))await p.fill('#'+id,value);
await p.check('#consent');await p.click('#submit');await p.waitForFunction(()=>document.querySelector('#status').textContent.includes('ML-12345678'));assert.equal(sent.length,2);assert.equal(sent[1].service,'buyer_month');
await p.goto(base+'global.html?lang='+lang+'&role=supplier&service=supplier_month');
for(const [id,value] of Object.entries({company:'QA only',contact:'QA user',email:'test@example.invalid',province:'Kolwezi',requirements:'QA failure test — never a real commercial request'}))await p.fill('#'+id,value);
await p.check('#consent');mode='error';await p.click('#submit');await p.locator('#status.error').waitFor({state:'visible'});assert.equal(await p.locator('#company').inputValue(),'QA only','Input must be preserved after failure');assert.ok(!(await p.locator('#status').textContent()).includes('ML-12345678'));
mode='fake';await p.click('#submit');await p.waitForFunction(()=>!document.querySelector('#submit').disabled);assert.ok(await p.locator('#status.error').isVisible(),'Unexpected 200 must not be shown as success');assert.equal(await p.locator('#company').inputValue(),'QA only');
mode='success';await p.click('#submit');await p.waitForFunction(()=>document.querySelector('#status').textContent.includes('ML-12345678'));
await p.goto(base+'index.html');assert.equal(await p.locator('#ml-language').inputValue(),lang);
console.log('PASS '+lang+' buyer and supplier simulated submissions, consent, recovery after failure, false success rejection, locale persistence');
}finally{await ctx.close()}}
const auto=await browser.newContext({locale:'es-ES',serviceWorkers:'block'});try{const p=await auto.newPage();await p.addInitScript(()=>{Object.defineProperty(window,'Translator',{configurable:true,value:{create:async()=>({translate:async s=>'FR: '+s,destroy(){}})}})});await p.goto(base+'global.html');assert.equal(await p.locator('html').getAttribute('lang'),'es');await p.fill('#requirements','Una solicitud comercial de prueba');await p.click('#ml-translate-preview');await p.waitForFunction(()=>document.querySelector('#ml-translation-output').textContent.startsWith('FR: '));assert.equal(await p.locator('#requirements').inputValue(),'Una solicitud comercial de prueba');assert.ok((await p.locator('#ml-google-help').getAttribute('href')).startsWith('https://support.google.com/chrome/'));console.log('PASS browser language auto-selection, local translation mock and unchanged original');}finally{await auto.close()}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
