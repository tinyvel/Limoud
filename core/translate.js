let TRD={},OPEN={},CN={};
/* ---------- Traductions (à la demande) ---------- */
let LANG='fr';try{LANG=localStorage.getItem(K('lang'))=='en'?'en':'fr'}catch(e){}
function toggleLang(){
  LANG=LANG=='fr'?'en':'fr';try{localStorage.setItem(K('lang'),LANG)}catch(e){}
  const f=$('#fl');if(f){f.children[0].className=LANG=='fr'?'on':'';f.children[1].className=LANG=='en'?'on':''}
  toast(LANG=='en'?'Translations in English':'Traductions en français');
  Object.keys(OPEN).forEach(fillTr);
}
function plain(h){
  const t=document.createElement('template');t.innerHTML=clean(h);
  t.content.querySelectorAll('.footnote-marker,i.footnote').forEach(e=>e.remove());
  return (t.content.textContent||'').replace(/\s+/g,' ').trim();
}
/* Les signes (voyelles, cantillation) ne sont retirés que du texte ENVOYÉ au traducteur, jamais de l'affichage */
const trIn=s=>expandAb(s.replace(/\u05BE/g,' ').replace(/[\u0591-\u05C7]/g,'').replace(/[ \t\r\f]+/g,' ').trim());
const TCACHE={};
async function tr1(s,sl,tl){
  try{
    const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl='+sl+'&tl='+tl+'&dt=t',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'q='+encodeURIComponent(s)});
    if(!r.ok)throw 0;const d=await r.json();return d[0].map(x=>x[0]).join('');
  }catch(e){
    const ch=[];let c='';
    for(const w of s.split(' ')){if((c+' '+w).length>450){ch.push(c);c=w}else c=c?c+' '+w:w}
    if(c)ch.push(c);
    const rs=await Promise.all(ch.map(async x=>(await j('https://api.mymemory.translated.net/get?langpair='+(sl=='iw'?'he':sl)+'|'+tl+'&q='+encodeURIComponent(x))).responseData.translatedText));
    return rs.join(' ');
  }
}
async function tr(s,sl,tl){
  s=sl=='iw'?trIn(s):s;const ck=sl+'|'+tl+'|'+s;if(TCACHE[ck])return TCACHE[ck];
  const parts=[];let c='';
  for(const w of s.split(' ')){if((c+' '+w).length>1200){parts.push(c);c=w}else c=c?c+' '+w:w}
  if(c)parts.push(c);
  return TCACHE[ck]=(await Promise.all(parts.map(x=>tr1(x,sl,tl)))).join(' ');
}
/* Gras de Sefaria (mots du texte original) : repris dans la traduction française */
function runs(h){
  const t=document.createElement('template');t.innerHTML=clean(h);
  t.content.querySelectorAll('.footnote-marker,i.footnote').forEach(e=>e.remove());
  const R=[],add=(b,x)=>{if(!x)return;if(R.length&&R[R.length-1].b===b)R[R.length-1].t+=x;else R.push({b,t:x})};
  (function w(n,b){n.childNodes.forEach(c=>{
    if(c.nodeType==3)add(b,c.textContent.replace(/\s+/g,' '));
    else if(c.nodeType==1){if(c.tagName=='BR')add(b,' ');else w(c,b||c.tagName=='B'||c.tagName=='STRONG')}
  })})(t.content,false);
  return R;
}
function fixBold(t,nb){
  t=t.replace(/<\s*(\/?)\s*b\s*>/gi,'<$1b>').replace(/<(?!\/?b>)[^>]*>/g,'');
  const o=(t.match(/<b>/g)||[]).length,c=(t.match(/<\/b>/g)||[]).length;
  let d=0,ok=true;t.replace(/<(\/?)b>/g,(m,sl)=>{d+=sl?-1:1;if(d<0||d>1)ok=false;return m});
  if(!ok||d!==0||o!==nb||c!==nb)return null;
  return t.split(/(<\/?b>)/).map(x=>/^<\/?b>$/.test(x)?x:esc(x)).join('');
}
async function trBold(h){
  const R=runs(h),nb=R.filter(r=>r.b&&r.t.trim()).length;
  if(!nb)return esc(await tr(R.map(r=>r.t).join('').replace(/\s+/g,' ').trim(),'en','fr'));
  const tagged=R.map(r=>{if(!r.b)return r.t;const m=r.t.match(/^(\s*)([\s\S]*?)(\s*)$/);return m[1]+(m[2]?'<b>'+m[2]+'</b>':'')+m[3]}).join('').replace(/\s+/g,' ').trim();
  const ok=fixBold(await tr(tagged,'en','fr'),nb);
  if(ok)return ok;
  /* repli : traduction morceau par morceau (repérage exact, mais phrase moins fluide) */
  const P=await Promise.all(R.map(async r=>{const x=r.t.trim();return {b:r.b,t:x?await tr(x,'en','fr'):''}}));
  return P.filter(q=>q.t).map(q=>q.b?'<b>'+esc(q.t)+'</b>':esc(q.t)).join(' ').replace(/ ([,.;:!?)»])/g,'$1');
}
function tgl(k,n){
  const id=k+n,p=$('#tr-'+id);if(!p)return;
  if(OPEN[id]){delete OPEN[id];p.className='tr';p.innerHTML='';return}
  OPEN[id]=1;fillTr(id);
}
function tglc(ci,n){
  const base='c'+ci+'_'+n,cnt=CN[base]||0,open=!!OPEN[base+'_0'];
  for(let q=0;q<cnt;q++){const id=base+'_'+q,p=$('#tr-'+id);if(!p)continue;if(open){delete OPEN[id];p.className='tr';p.innerHTML=''}else{OPEN[id]=1;fillTr(id)}}
}
async function fillTr(id){
  const p=$('#tr-'+id),it=TRD[id];if(!p||!it)return;
  const lg=LANG,stamp=p.dataset.st=String(Date.now()+Math.random());
  p.className='tr on';p.innerHTML='<div class="trl">…</div>';
  let out='',auto=false,fail=false,hasB=false;
  for(const x of it){
    const enT=plain(x.en),heT=plain(x.he);
    try{
      if(lg=='en'&&enT)out+='<div>'+clean(x.en)+'</div>';
      else{
        auto=true;
        let h;
        if(lg=='en')h=esc(await tr(heT,'iw','en'));
        else if(enT)h=await trBold(x.en);
        else h=esc(await tr(heT,'iw','fr'));
        if(/<b>/.test(h))hasB=true;
        out+='<div>'+h+'</div>';
      }
    }catch(e){fail=true}
  }
  if(p.dataset.st!==stamp||!OPEN[id])return;
  const lab=auto?(lg=='en'?'Automatic translation – to be checked':'Traduction automatique – à vérifier'+(hasB?' · gras : mots du texte original (repérage approximatif)':'')):'';
  p.innerHTML=(lab?'<div class="trl">'+lab+'</div>':'')+out+(fail?'<div class="trl">'+(lg=='en'?'Translation unavailable (connection?)':'Traduction indisponible (connexion ?)')+'</div>':'');
}
