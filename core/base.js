/* Limoud – socle commun : outils de base (stockage local, nettoyage HTML, notifications) */
const API='https://www.sefaria.org/api/';
/* Clés de stockage : K = communes à tous les piliers ; KP = propres au pilier actif (PIL, défini dans piliers/*.js) */
const K=x=>'limoud-'+x,KP=x=>'limoud-'+PIL.id+'-'+x;
const KEY=K('data');
/* Piliers d'étude (Talmud, Micra, Michna Beroura) : chacun s'enregistre dans PILS ; PIL = pilier actif */
const PILS={};let PIL=null;
/* Reprise unique des données de l'ancienne appli Talmud (même domaine) */
(function(){try{
  if(localStorage.getItem('limoud-migre'))return;
  const M={'talmud-data':'limoud-data','talmud-sel':'limoud-talmud-sel','talmud-hid':'limoud-talmud-hid','talmud-seen':'limoud-talmud-seen','talmud-cur':'limoud-talmud-cur','talmud-lang':'limoud-lang','talmud-zoom':'limoud-zoom'};
  for(const o in M){const v=localStorage.getItem(o);if(v!==null&&localStorage.getItem(M[o])===null)localStorage.setItem(M[o],v)}
  localStorage.setItem('limoud-migre','1');
}catch(e){}})();
const $=s=>document.querySelector(s);
const jget=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const store=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
const put=o=>{try{localStorage.setItem(KEY,JSON.stringify(o));try{fsSched()}catch(e){}return true}catch(e){alert('Enregistrement impossible dans ce navigateur.');return false}};
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2200)}
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function j(u){const r=await fetch(u);if(!r.ok)throw new Error(r.status);return r.json()}
function clean(h){
  if(Array.isArray(h))h=h.join(' ');
  const t=document.createElement('template');t.innerHTML=String(h||'');
  const OK={B:1,I:1,STRONG:1,EM:1,BR:1,SMALL:1,BIG:1,SUP:1};
  (function walk(n){
    [...n.childNodes].forEach(c=>{
      if(c.nodeType==1){
        walk(c);
        if(!OK[c.tagName]){c.replaceWith(...c.childNodes)}
        else{const cl=c.getAttribute('class');[...c.attributes].forEach(a=>c.removeAttribute(a.name));if(cl&&/footnote/.test(cl))c.setAttribute('class',cl)}
      }else if(c.nodeType!=3)c.remove();
    });
  })(t.content);
  return t.innerHTML;
}
