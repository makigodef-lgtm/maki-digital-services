(()=>{'use strict';
const langCode=l=>l==='zh-CN'?'zh':l;
async function translate(text,source,target,onProgress,automatic=false){
 const input=String(text||'').trim();if(!input||source===target)return input;
 if(!('Translator' in self)||typeof self.Translator.create!=='function')throw new Error('unavailable');
 const options={sourceLanguage:langCode(source),targetLanguage:langCode(target)};
 if(typeof self.Translator.availability==='function'){const state=await self.Translator.availability(options);if(state==='unavailable')throw new Error('unavailable');if(automatic&&state!=='available')throw new Error('activation-required');}else if(automatic)throw new Error('activation-required');
 // Never download a language model automatically. No remote fallback.
 let translator;
 try{translator=await self.Translator.create({...options,monitor(m){m.addEventListener('downloadprogress',e=>onProgress?.(Math.round(e.loaded*100)))}});return await translator.translate(input);}
 finally{translator?.destroy?.();}
}
window.MLTranslate=Object.freeze({translate});
})();