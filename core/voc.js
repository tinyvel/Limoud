/* ---------- Vocalisation à la demande (Dicta Nakdan), comme dans Micra : le texte d'origine est conservé et rétabli en un appui ---------- */
const DICTA=['https://nakdan-2-0.loadbalancer.dicta.org.il/api','https://nakdan-5-0.loadbalancer.dicta.org.il/api'];
function dictaParse(r){
  const a=Array.isArray(r)?r:(r&&r.data)||[];
  return a.map(it=>{
    if(typeof it=='string')return it;
    if(it.sep||!it.options||!it.options.length)return it.word||'';
    let o=it.options[0];if(Array.isArray(o))o=o[0];
    if(o&&typeof o=='object')o=o.w||o.word||o.text||'';
    return String(o).replace(/\|/g,'');
  }).join('');
}
async function dicta(text){
  let err=new Error('indisponible');
  for(const g of ['rabbinic','modern'])for(const u of DICTA){
    try{
      const r=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({task:'nakdan',genre:g,data:text,addmorph:true,keepmetagim:false,keepqq:false,matchpartial:true,nodageshdefmem:false,patachma:false})});
      if(!r.ok)throw new Error('HTTP '+r.status);
      const out=dictaParse(await r.json()).trim();
      if(out)return out.split(/\s+/);
    }catch(e){err=e}
  }
  throw err;
}
function wrapWords(el){
  if(el.dataset.ww)return;el.dataset.ww=1;
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);
  ns.forEach(n=>{
    const t=n.nodeValue;if(!/\S/.test(t))return;
    if(n.parentNode.closest&&n.parentNode.closest('.mbk'))return;
    const f=document.createDocumentFragment();
    t.split(/(\s+)/).forEach(x=>{if(!x)return;if(/^\s+$/.test(x))f.append(x);else{const sp=document.createElement('span');sp.className='w';sp.textContent=x;f.append(sp)}});
    n.replaceWith(f);
  });
}
async function vocEls(els,btn){
  if(btn.dataset.busy||!els.length)return;
  els.forEach(wrapWords);
  const ws=els.flatMap(e=>[...e.querySelectorAll('.w')]);if(!ws.length)return;
  if(btn.classList.contains('on')){
    ws.forEach(w=>{if(w.dataset.o!=null)w.textContent=w.dataset.o});
    btn.classList.remove('on');if(btn._note){btn._note.remove();btn._note=null}return;
  }
  btn.dataset.busy=1;toast('Vocalisation en cours…');
  try{
    ws.forEach(w=>{if(w.dataset.o==null)w.dataset.o=w.textContent});
    for(const e of els){
      const L=[...e.querySelectorAll('.w')];
      for(let i=0;i<L.length;i+=120){
        const part=L.slice(i,i+120);if(part.every(w=>w.dataset.v!=null))continue;
        const out=await dicta(part.map(w=>w.dataset.o).join(' '));
        if(out.length!=part.length)throw new Error('mots non alignés');
        part.forEach((w,k)=>w.dataset.v=out[k]);
      }
    }
    ws.forEach(w=>{w.textContent=w.dataset.v||w.dataset.o});
    btn.classList.add('on');
    const nt=document.createElement('div');nt.className='trl';nt.textContent='Voyelles générées automatiquement par Dicta – à vérifier.';
    els[els.length-1].after(nt);btn._note=nt;
  }catch(e){toast('Vocalisation indisponible ('+e.message+')')}
  finally{delete btn.dataset.busy}
}
function vocP(btn,n){const e=[...document.querySelectorAll('#s'+n+' > .blk.he')];if(e.length)vocEls(e,btn)}
function vocC(btn){const c=btn.closest('.cmt');if(c)vocEls([...c.querySelectorAll(':scope > .blk')],btn)}
