/* Limoud – démarrage (exécuté en dernier : tout le reste est défini) */
document.addEventListener('click',e=>{if(!e.target.closest)return;if(String(getSelection()).trim())return;const z=e.target.closest('.lz');if(z){showLaaz(z);return}const r=e.target.closest('.bref');if(r){showRef(r);return}const a=e.target.closest('.ab');if(a)showAb(a)});
usePil(jget(K('pil'),'talmud'));
CURF=showHome;showHome();
if('serviceWorker' in navigator&&navigator.serviceWorker)navigator.serviceWorker.register('sw.js').catch(()=>{});
