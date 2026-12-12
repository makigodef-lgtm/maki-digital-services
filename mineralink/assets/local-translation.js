(()=>{'use strict';
const langCode=l=>l==='zh-CN'?'zh':l;
async function translate(text,source,target,onProgress){
 const input=String(text||'').trim();if(!input||source===target)return input;
 if(!('Translator' in self)||typeof self.Translator.create!=='function')throw new Error('unavailable');
 const options={sourceLanguage:langCode(source),targetLanguage:langCode(target)};
 // Creation is initiated by the user's click. No remote translation fallback.
 let translator;
 try{translator=await self.Translator.create({...options,monitor(m){m.addEventListener('downloadprogress',e=>onProgress?.(Math.round(e.loaded*100)))}});return await translator.translate(input);}
 finally{translator?.destroy?.();}
}
window.MLTranslate=Object.freeze({translate});
})();