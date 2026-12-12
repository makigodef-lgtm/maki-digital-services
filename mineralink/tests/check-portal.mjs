import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {Script} from 'node:vm';
import {join, dirname} from 'node:path';

const root = join(process.cwd(), 'mineralink');
const read = file => readFileSync(join(root, file), 'utf8');
const portal = read('espace-client.html');
const commercial = read('demande-service.html');
const crm = read('suivi-demandes.html');
const commissions = read('commissions.html');
const activation = read('activation.html');
const offers = read('offres.html');
const offersEn = read('offres-en.html');
const home = read('index.html');
const gettingStarted = read('commencer.html');
const privacy = read('confidentialite.html');
const terms = read('conditions-utilisation.html');
const installer = read('installer.html');
const campaign = read('campagne.html');
const buyerForm = read('demande-rfq.html');
const supplierForm = read('fournisseurs.html');
const worker = read('sw.js');
const manifest = JSON.parse(read('manifest.webmanifest'));
assert.ok(manifest.display === 'standalone', 'Installable PWA must use standalone display');
assert.ok(manifest.start_url === './' && manifest.scope === './', 'PWA scope should remain within MineraLink');
assert.ok(manifest.icons.some(x => x.sizes === '192x192'), 'Missing 192px app icon declaration');
assert.ok(manifest.icons.some(x => x.sizes === '512x512'), 'Missing 512px app icon declaration');
assert.ok(portal.includes('rel="manifest"'), 'Client portal missing install manifest');
assert.ok(commercial.includes('mineralink-request') && commercial.includes('consent') && commercial.includes('reference'), 'Direct commercial request capture is missing');
assert.ok(commercial.includes('mailto:') && offers.includes('demande-service.html') && offersEn.includes('demande-service.html'), 'Commercial enquiry path or fallback missing');
assert.ok(crm.includes("from('commercial_requests')") && crm.includes('verified_by_bank'), 'Private sales and verified payments workflow missing');
assert.ok(commissions.includes("from('commission_cases')") && commissions.includes('propose_commission_rate') && commissions.includes('respond_commission_proposal') && commissions.includes('record_verified_bank_credit'), 'Consensual commissions dashboard incomplete');
assert.ok(commissions.includes('Aucun transfert automatique') || commissions.includes('Aucun prélèvement bancaire'), 'Dashboard must not claim a real automatic bank transfer');
assert.ok(portal.includes('href="commissions.html"'), 'Supplier and buyer portal must link to commission dashboard');
assert.ok(privacy.includes('Suivi facultatif des commissions') && terms.includes('Commission d\'intermédiation et virement'), 'Commission privacy and terms disclosures missing');
assert.ok(privacy.includes('Demande commerciale directe'), 'Direct prospect data must be described in privacy notice');
assert.ok(portal.includes('id="signupConsent"'), 'New users must be informed about privacy and terms');
assert.ok(portal.includes('id="emailLink"') && portal.includes('db.auth.signInWithOtp'), 'Passwordless account enrollment missing');
assert.ok(portal.includes('id="setPasswordForm"') && portal.includes('db.auth.updateUser({password:p})'), 'Secure user-set password after first login missing');
assert.ok(activation.includes('db.auth.verifyOtp') && activation.includes('is_mineralink_commission_admin') && activation.includes("window.history.replaceState"), 'Safe one-use email confirmation path missing');
assert.ok(privacy.includes('Supabase Auth') && privacy.includes('demandes de devis'), 'Privacy notice must cover active client data');
assert.ok(terms.includes('MineraLink RDC'), 'Missing service conditions');
assert.ok(installer.includes('Windows, macOS ou Linux') && installer.includes('iPhone et iPad'), 'Device installation guides incomplete');
assert.ok(worker.includes("url.pathname.endsWith('/espace-client.html')") && worker.includes("url.pathname.endsWith('/suivi-demandes.html')") && worker.includes("url.pathname.endsWith('/commissions.html')") && worker.includes("url.pathname.endsWith('/activation.html')"), 'Private and activation pages must not be cached by service worker');
assert.ok(worker.includes('./campagne.html'), 'Offline campaign landing must be listed');
assert.ok(campaign.includes('id="whatsapp"') && campaign.includes('id="linkedin"') && campaign.includes('id="buyer"') && campaign.includes('id="supplier"'), 'Campaign social shares and funnels missing');
for (const [name, html] of [['demande-rfq',buyerForm],['fournisseurs',supplierForm]]) {
  assert.ok(html.includes('mineralink-request') && html.includes('consent') && html.includes('data.reference'), name + ': secure intake, consent or server reference missing');
  assert.ok(html.includes('Origine :') && html.includes('origine'), name + ': campaign attribution missing');
  assert.ok(html.includes('mailto:'), name + ': optional fallback missing');
  assert.ok(html.includes('espace-client.html'), name + ': client portal continuation missing');
  for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(m[1], {filename:name+'.inline.js'});
}
assert.ok(buyerForm.includes("id=\"saveOnline\"") && supplierForm.includes("id=\"submitSupplier\""), 'Direct submit controls missing');
assert.ok(campaign.includes('Aucune transaction') && campaign.includes('Aucune') && campaign.includes('commissions'), 'Pilot legal status missing from campaign');

const requiredIds = [
  'authForm','signup','orgForm','rfqForm','inviteForm',
  'inviteRfq','supplierId','quoteForm','rfqList','orgList','msg','directoryForm','directoryOrg','directorySearch','directoryList','directoryConsent'
];
for (const id of requiredIds) assert.ok(portal.includes('id="' + id + '"'), 'Missing UI control: ' + id);
for (const op of [
  "db.auth.signUp", "db.auth.signInWithPassword", "register_organization",
  "submit_rfq", "invite_supplier", "from('quotes').insert", "from('quotes').select"
]) assert.ok(portal.includes(op), 'Missing flow operation: ' + op);
assert.ok(portal.includes('options:{emailRedirectTo:'), 'Email confirmation redirect is not in signUp options');
assert.ok(portal.includes("from('quote_selections')") && portal.includes("select_supplier_quote") && portal.includes("respond_supplier_selection"), 'Buyer quote-selection and supplier acknowledgement workflow missing');
assert.ok(portal.includes('id="invitationInbox"') && portal.includes("const pending=invites.filter") && portal.includes("window.setInterval"), 'Supplier inbox and periodic checks missing');
assert.ok(portal.includes('sb_publishable_'), 'Missing browser-safe publishable key');
assert.ok(!portal.includes('sb_secret_'), 'Secret API key must not be in public HTML');

const scriptMatch = portal.match(/<script type="module">([\s\S]*?)<\/script>/);
assert.ok(scriptMatch, 'Missing module script');
const moduleWithoutImport = scriptMatch[1].replace(/^\s*import\s+\{createClient\}[^;]*;\s*/, '');
new Script(moduleWithoutImport, {filename: 'espace-client.inline.js'});
assert.ok(portal.includes('id="matchList"') && portal.includes('rankSupplierMatches'), 'Automatic RFQ supplier suggestions missing');
const pureMatch=portal.match(/const matchingStopWords=[\s\S]*?(?=function renderMatches\(\))/);
assert.ok(pureMatch, 'Missing supplier matching algorithm');
const vmMatch=new Script(pureMatch[0]+"\nrankSupplierMatches({title:'Réparation de pompes',description:'Réparation de pompes centrifuges pour usine industrielle',delivery_location:'Kolwezi, Lualaba'},[{organization_id:'a',display_name:'Pompes Katanga',specialization:'Maintenance et réparation de pompes centrifuges',province:'Lualaba'},{organization_id:'b',display_name:'EPI Kinshasa',specialization:'Casques EPI et chaussures',province:'Kinshasa'}]).map(x=>x.organization_id)",{filename:'supplier-matching.test.js'}).runInNewContext();
assert.equal(vmMatch.length,1,'Unrelated suppliers must not be automatically suggested');
assert.equal(vmMatch[0],'a','Relevant supplier must appear');

for (const [filename, html] of [['demande-service',commercial],['suivi-demandes',crm],['commissions',commissions],['activation',activation]]) {
  const m=html.match(/<script(?: type="module")?>([\s\S]*?)<\/script>/);
  assert.ok(m, 'Missing JS for '+filename);
  const withoutImport=m[1].replace(/^\s*import\s+\{createClient\}[^;]*;\s*/, '');
  new Script(withoutImport, {filename: filename+'.inline.js'});
}

for (const [name, html] of [['index.html', home], ['demande-service.html', commercial], ['suivi-demandes.html', crm], ['commissions.html', commissions], ['activation.html', activation], ['offres.html', offers], ['offres-en.html', offersEn], ['campagne.html', campaign], ['commencer.html', gettingStarted], ['espace-client.html', portal], ['installer.html', installer], ['confidentialite.html', privacy], ['conditions-utilisation.html', terms]]) {
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (!href || /^(?:https?:|mailto:|tel:|#)/.test(href)) continue;
    const pagePath = href.split(/[?#]/)[0];
    if (['assets/icon-192.png','assets/icon-512.png'].includes(pagePath)) {
      assert.ok(existsSync(join(root, 'generate_icons.py')), 'PWA PNG icon generator missing');
      continue;
    }
    assert.ok(existsSync(join(root, dirname(name), pagePath)), name + ' links to missing page: ' + pagePath);
  }
}
assert.ok(home.includes('href="espace-client.html"'), 'Homepage must link to portal');
assert.ok(home.includes('href="campagne.html"'), 'Homepage campaign navigation missing');
assert.ok(gettingStarted.includes('href="espace-client.html"'), 'Getting-started page must link to portal');
console.log('MineraLink smoke checks passed: PWA, client JS, workflow, privacy, terms, installability, internal links.');


const globalPage=read('global.html');
const dictionary=globalPage.match(/const translations=(.*?);\nconst \$/s);
assert.ok(dictionary,'Missing multilingual dictionary');
const locales=JSON.parse(dictionary[1]);
assert.deepEqual(Object.keys(locales).sort(),['ar','de','en','es','fr','pt','sw','zh-CN']);
for(const [lang,words] of Object.entries(locales)){
 assert.equal(words.length,24,'Incomplete translation: '+lang);
 assert.ok(words.every(x=>typeof x==='string'&&x.trim()),'Empty translation: '+lang);
 assert.ok(home.includes('global.html?lang='+lang),'Missing homepage language link: '+lang);
}
for(const m of globalPage.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(m[1],{filename:'global.inline.js'});
assert.ok(globalPage.includes("lang==='ar'?'rtl':'ltr'"),'Arabic direction missing');
assert.ok(globalPage.includes('mineralink-request')&&globalPage.includes("consent:$('consent').checked")&&globalPage.includes('d.reference.slice'),'Global intake, consent or server reference missing');
console.log('Global sourcing: eight language dictionaries, Arabic RTL, homepage links, JavaScript syntax and intake checks passed.');

const navigation=read('assets/global-navigation.js');
new Script(navigation,{filename:'global-navigation.js'});
const navigationDictionary=JSON.parse(navigation.match(/const words=(.*?);\nconst names=/s)[1]);
assert.deepEqual(Object.keys(navigationDictionary).sort(),['ar','de','en','es','fr','pt','sw','zh-CN']);
for(const labels of Object.values(navigationDictionary)){assert.equal(labels.length,15);assert.ok(labels.every(x=>typeof x==='string'&&x.trim()));}
for(const page of ["activation","campagne","commencer","commissions","comparateur","conditions-utilisation","confidentialite","demande-rfq","demande-service","devis-demo","espace-client","fournisseurs","global","index","installer","offres-en","offres","opportunites","prequalification","suivi-commercial","suivi-demandes"])assert.ok(read(page+'.html').includes('src="assets/global-navigation.js"'),page+' missing shared navigation');
assert.ok(worker.includes('./assets/global-navigation.js')&&worker.includes('./global.html'));
console.log('Shared multilingual navigation: 21 pages, eight languages, offline assets and syntax checks passed.');

const uiLexicon=JSON.parse(navigation.match(/const uiLexicon=(.*?);\nconst staticNodes=/s)[1]);
assert.ok(uiLexicon.length>=50,'Core UI lexicon incomplete');
assert.equal(new Set(uiLexicon.map(x=>x[0])).size,uiLexicon.length,'Duplicate French source label');
for(const labels of uiLexicon)assert.ok(labels.length===8&&labels.every(x=>typeof x==='string'&&x.trim()));
console.log('Core static UI lexicon: '+uiLexicon.length+' labels × eight locales.');

const serviceDictionary=JSON.parse(globalPage.match(/const serviceWords=(.*?);\nconst serviceCodes=/s)[1]);
assert.deepEqual(Object.keys(serviceDictionary).sort(),Object.keys(locales).sort());
for(const labels of Object.values(serviceDictionary))assert.ok(labels.length===7&&labels.every(x=>typeof x==='string'&&x.trim()));
assert.ok(globalPage.includes("service:$('service').value")&&globalPage.includes("id=\"service\" required"));
for(const [need,desc] of [["泵维修","水泵和备件"],["مضخات","مضخات صناعية"],["Bombas industriales","Bombas para minería"],["Bombas industriais","Bombas de água"],["Pumpen","Pumpen für Industrie"],["Pampu","Pampu za viwandani"]]){
 const result=new Script(pureMatch[0]+'\nrankSupplierMatches('+JSON.stringify({title:need,description:desc,delivery_location:'Kolwezi'})+','+JSON.stringify([{organization_id:'a',display_name:'Pump specialist',specialization:'Pompes centrifuges',province:'Lualaba'},{organization_id:'b',display_name:'Unrelated',specialization:'Casques et chaussures EPI',province:'Kinshasa'}])+').map(x=>x.organization_id)').runInNewContext();
 assert.equal(result[0],'a','Cross-language supplier matching failed: '+need);assert.equal(result.includes('b'),false,'Unrelated supplier matched: '+need);
}
console.log('International service options and cross-language matching passed.');

for(const lang of ["fr","en","zh-CN","es","pt","ar","de","sw"]){const p=read('international-'+lang+'.html');assert.ok(p.includes('lang="'+lang+'"'));assert.ok(p.includes('service=supplier_month')&&p.includes('service=buyer_month'));assert.ok(p.includes('hreflang="x-default"')&&p.includes('og:title'));assert.ok(read('sitemap.xml').includes('international-'+lang+'.html'));}
assert.ok(globalPage.includes('[Source: '));
console.log('International campaign pages and attribution: eight languages passed.');

const contractContext={window:{}};new Script(read('assets/contract-drafts.js')).runInNewContext(contractContext);const contract=contractContext.window.MLContracts;assert.equal(contract.supported.length,8);for(const lang of contract.supported){const d=contract.draft({reference:'ML-QA',company:'QA test',contact:'QA',amount:50,original:'Original QA 中文',service:'QA service'},lang);assert.ok(d.includes('ML-QA')&&d.includes('50.00 USD')&&d.includes('Original QA 中文'));assert.ok(d.includes('__________________'));}assert.throws(()=>contract.draft({reference:'ML-QA',company:'QA',amount:0},'en'));assert.ok(crm.includes('assets/contract-drafts.js')&&crm.includes('Générer un projet de contrat bilingue'));console.log('Eight contract draft locales: original request, price, unsigned placeholders and invalid amount checked.');

assert.ok(crm.includes('id="acceptedValue"')&&crm.includes('id="conversionRate"')&&crm.includes('id="pendingCount"'));assert.ok(crm.includes('!payRef.value.trim()')&&crm.includes("payment_reference:p.value")&&crm.includes(".select('id').single()"));console.log('Conversion metrics, explicit bank evidence and verified row update checks passed.');
