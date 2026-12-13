import {chromium} from 'playwright';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const html=await readFile(new URL('../global.html',import.meta.url),'utf8');
const browser=await chromium.launch({headless:true});
try {
 for (const lang of ['fr','en','zh-CN','es','pt','ar','de','sw']) {
  const page=await browser.newPage({viewport:{width:360,height:800}});
  const submissions=[];
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async route=>{
   const url=new URL(route.request().url());
   if(url.hostname==='mineralink.test'&&url.pathname==='/global.html')return route.fulfill({status:200,contentType:'text/html',body:html});
   if(url.pathname.endsWith('/functions/v1/mineralink-request')){
    if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'content-type'}});
    submissions.push(route.request().postDataJSON());
    return route.fulfill({status:201,headers:{'Access-Control-Allow-Origin':'*'},contentType:'application/json',body:JSON.stringify({ok:true,reference:'00000000-0000-4000-8000-000000000000'})});
   }
   if(url.hostname==='mineralink.test'&&url.pathname.endsWith('.js'))return route.fulfill({status:200,contentType:'application/javascript',body:''});
   return route.abort();
  });
  await page.goto('https://mineralink.test/global.html?lang='+lang);
  await page.locator('#rfqLegend').waitFor({state:'visible'});
  assert.equal(await page.locator('html').getAttribute('lang'),lang);
  assert.equal(await page.locator('html').getAttribute('dir'),lang==='ar'?'rtl':'ltr');
  const fill=async()=>{for(const [id,value] of Object.entries({company:'Synthetic QA',contact:'Synthetic QA',email:'qa@example.invalid',province:'Test only',requirements:'Synthetic request for testing, no actual transaction'})) await page.locator('#'+id).fill(value);};
  await fill();
  await page.locator('#rfqQuantity').fill('100 units');
  await page.locator('#rfqDeadline').fill('30 days');
  await page.locator('#rfqBudget').fill('1000 USD');
  await page.locator('#submit').click();
  assert.equal(submissions.length,0);
  await page.locator('#consent').check();
  await page.locator('#submit').click();
  await page.locator('#status').filter({hasText:'ML-00000000'}).waitFor();
  assert.equal(submissions.length,1);
  assert.ok(submissions[0].requirements.includes('100 units'));
  assert.ok(submissions[0].requirements.length<=1800);
  await page.locator('#role').selectOption('supplier');
  assert.equal(await page.locator('#rfqFields').isVisible(),false);
  await fill();
  await page.locator('#consent').check();
  await page.locator('#submit').click();
  await page.locator('#status').filter({hasText:'ML-00000000'}).waitFor();
  assert.equal(submissions.length,2);
  assert.ok(!submissions[1].requirements.includes('[RFQ details]'));
  assert.equal(errors.length,0,errors.join('; '));
  await page.close();
  console.log('Browser RFQ checks passed:',lang);
 }
} finally { await browser.close(); }
