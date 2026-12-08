/* Limoud – démarrage (exécuté en dernier : tout le reste est défini) */
document.addEventListener('click',e=>{if(!e.target.closest)return;if(String(getSelection()).trim())return;const z=e.target.closest('.lz');if(z){showLaaz(z);return}const a=e.target.closest('.ab');if(a)showAb(a)});
parseCat(PIL.catDef);
loadTxt(PIL.comFile,PIL.catDef).then(t=>{parseCat(t);if(SCREEN=='daf'&&$('#bar'))$('#bar').innerHTML=bar()});
CURF=showSplash;showSplash();
if('serviceWorker' in navigator&&navigator.serviceWorker)navigator.serviceWorker.register('sw.js').catch(()=>{});
