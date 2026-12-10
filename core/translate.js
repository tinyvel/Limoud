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
/* ---------- Corrections de traduction : le texte corrigé par l'utilisateur remplace la traduction automatique de ce passage ---------- */
function corrKey(lg,src){let h=0;for(let i=0;i<src.length;i++)h=(h*31+src.charCodeAt(i))|0;return lg+'|'+h+'|'+src.length}
let CORRI={},CORRC=null;
function htmlTxt(h){const d=document.createElement('div');d.innerHTML=h;return (d.textContent||'').replace(/\s+/g,' ').trim()}
function corrOpen(id,ii){
  const it=CORRI[id+'#'+ii];if(!it)return;CORRC={id,ii,ck:it.ck};
  $('#tct').value=it.txt;$('#tcrs').style.display=it.cor?'block':'none';$('#tcd').style.display='flex';
  setTimeout(()=>{try{$('#tct').focus()}catch(e){}},50);
}
function corrClose(){$('#tcd').style.display='none';CORRC=null}
function corrSave(){
  if(!CORRC)return;const v=$('#tct').value.trim(),s=store();s.corr=s.corr||{};
  if(v)s.corr[CORRC.ck]=v;else delete s.corr[CORRC.ck];
  put(s);const id=CORRC.id;corrClose();toast(v?'Correction enregistrée':'Correction supprimée');if(OPEN[id])fillTr(id);
}
function corrReset(){
  if(!CORRC)return;const s=store();if(s.corr)delete s.corr[CORRC.ck];put(s);const id=CORRC.id;corrClose();toast('Traduction automatique rétablie');if(OPEN[id])fillTr(id);
}
async function fillTr(id){
  const p=$('#tr-'+id),it=TRD[id];if(!p||!it)return;
  const lg=LANG,stamp=p.dataset.st=String(Date.now()+Math.random()),CV=store().corr||{};
  p.className='tr on';p.innerHTML='<div class="trl">…</div>';
  let out='',auto=false,fail=false,hasB=false,cor=false;
  for(let ii=0;ii<it.length;ii++){
    const x=it[ii],enT=plain(x.en),heT=plain(x.he),ck=corrKey(lg,enT||heT),cv=CV[ck];
    const btn='<button class="tre" onclick="corrOpen(\''+id+'\','+ii+')" aria-label="'+(lg=='en'?'Correct the translation':'Corriger la traduction')+'">✏️</button>';
    if(cv!=null){cor=true;CORRI[id+'#'+ii]={ck,txt:cv,cor:true};out+='<div class="tri cor">'+esc(cv).replace(/\n/g,'<br>')+btn+'</div>';continue}
    try{
      let h,t;
      if(lg=='en'&&enT){h=clean(x.en);t=enT}
      else{
        auto=true;
        if(lg=='en')h=esc(await tr(heT,'iw','en'));
        else if(enT)h=await trBold(x.en);
        else h=esc(await tr(heT,'iw','fr'));
        if(/<b>/.test(h))hasB=true;t=htmlTxt(h);
      }
      CORRI[id+'#'+ii]={ck,txt:t,cor:false};
      out+='<div class="tri">'+h+btn+'</div>';
    }catch(e){fail=true}
  }
  if(p.dataset.st!==stamp||!OPEN[id])return;
  const L=[];
  if(auto)L.push(lg=='en'?'Automatic translation – to be checked':'Traduction automatique – à vérifier'+(hasB?' · gras : mots du texte original (repérage approximatif)':''));
  if(cor)L.push(lg=='en'?'Corrected by you':'Corrigée par vous');
  p.innerHTML=(L.length?'<div class="trl">'+L.join(' · ')+'</div>':'')+out+(fail?'<div class="trl">'+(lg=='en'?'Translation unavailable (connection?)':'Traduction indisponible (connexion ?)')+'</div>':'');
}
