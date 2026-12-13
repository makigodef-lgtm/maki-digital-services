import {readFileSync} from 'node:fs';
async function verify(html,admin){
 const assert=(v,m)=>{if(!v)throw Error(m)}, script=html.split('<script>')[1].split('</script>')[0], as=admin.split('<script type="module">')[1].split('</script>')[0].replace(/^import .*;\s*$/m,'');new Function(script);new Function(as);
 let count=0;
 for(const lang of ['fr','en','zh-CN','es','pt','ar','de','sw']){
 const nodes=new Map(),sent=[];
 function el(){return {value:'',textContent:'',hidden:false,disabled:false,checked:false,style:{},children:[],handlers:{},append(x){this.children.push(x);if(this.children.length===1)this.value=x.value},replaceChildren(){this.children=[];this.value=''},after(){},setAttribute(){},focus(){},addEventListener(n,fn){this.handlers[n]=fn},reportValidity(){return get('consent').checked},reset(){for(const id of ['company','contact','email','phone','province','requirements','rfqQuantity','rfqDeadline','rfqBudget','website'])get(id).value='';get('consent').checked=false;get('role').value='buyer';}}}
 const get=id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id)};get('role').value='buyer';
 const doc={getElementById:get,createElement:el,querySelectorAll:()=>[],querySelector:()=>el(),documentElement:{}};
 const mockFetch=async(url,options)=>{sent.push(JSON.parse(options.body));return {status:201,json:async()=>({ok:true,reference:'00000000-0000-4000-8000-000000000000'})}};
 const loc={search:'?lang='+lang+'&role=buyer&origine=regression',href:'https://example.invalid/'};
 const Params=class{constructor(s){this.p=Object.fromEntries(s.slice(1).split('&').map(x=>x.split('=')))}get(k){return this.p[k]??null}};
 new Function('document','location','navigator','localStorage','history','fetch','window','URLSearchParams',script)(doc,loc,{languages:[lang]},{getItem:()=>''},{replaceState(){}},mockFetch,{},Params);
 assert(doc.documentElement.lang===lang,lang+' language');assert(doc.documentElement.dir===(lang==='ar'?'rtl':'ltr'),lang+' dir');assert(get('rfqLegend').textContent&&!get('rfqFields').hidden,lang+' RFQ');
 const fill=()=>{for(const [id,v] of Object.entries({company:'Synthetic QA',contact:'Synthetic QA',email:'qa@example.invalid',province:'Test only',requirements:'x'.repeat(get('requirements').maxLength),rfqQuantity:'q'.repeat(40),rfqDeadline:'d'.repeat(40),rfqBudget:'b'.repeat(60)}))get(id).value=v};
 const submit=()=>get('globalForm').handlers.submit({preventDefault(){},target:get('globalForm')});fill();await submit();assert(!sent.length,lang+' consent');get('consent').checked=true;await submit();assert(sent.length===1&&sent[0].requirements.includes('[RFQ details]')&&sent[0].requirements.length<=1800&&sent[0].role==='buyer'&&sent[0].consent,lang+' buyer payload');assert(get('status').textContent.includes('ML-00000000'),lang+' receipt');
 get('role').value='supplier';get('role').handlers.change();assert(get('rfqFields').hidden&&get('rfqQuantity').disabled,lang+' hidden');fill();get('consent').checked=true;await submit();assert(sent.length===2&&sent[1].role==='supplier'&&!sent[1].requirements.includes('[RFQ details]'),lang+' supplier payload');count+=8;
 }
 const m=new Function(as.slice(as.indexOf('function commissionMetrics('),as.indexOf('let tradeGeneration'))+'return commissionMetrics;')()([{currency:'USD',quote_amount:1000,estimated_fee:20,status:'proposed'},{currency:'USD',quote_amount:2000,estimated_fee:40,status:'bank_verified'},{currency:'CDF',quote_amount:3000,estimated_fee:60,status:'accepted'},{currency:'USD',quote_amount:500,estimated_fee:10,status:'declined'}]);assert(m.USD.quote===3500&&m.USD.proposed===20&&m.USD.accepted===40&&m.USD.verified===1&&m.CDF.accepted===60,'metrics');return {languages:8,assertions:count+1,syntax:'passed',network:'mocked'};
}
console.log(await verify(readFileSync(new URL('../global.html',import.meta.url),'utf8'),readFileSync(new URL('../suivi-demandes.html',import.meta.url),'utf8')));
