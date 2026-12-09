/* ---------- La'azim de Rachi (vieux français) : Moshe Catane, Otzar La'azei Rashi, via Sefaria (fichiers laazim/<Traité>.json) ---------- */
const LZD={},LZX=[];
function laazData(t){
  const f=PIL.laazimDir+t.replace(/ /g,'_')+'.json';
  return LZD[t]||(LZD[t]=fetch(f).then(r=>r.ok?r.json():{v:[]}).catch(()=>({v:[]})));
}
const lzNorm=s=>s.replace(/[\u0591-\u05C7]/g,'').replace(/[\u05F4\u201C\u201D]/g,'"').replace(/^[(\[\s]+|[)\].,:;!?\s]+$/g,'');
const lzSk=s=>s.replace(/"/g,'').replace(/[ךםןףץ]/g,c=>({'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'}[c])).replace(/[אויה]/g,'');
function lzDist(a,b){const m=a.length,n=b.length,d=[];for(let i=0;i<=m;i++)d[i]=[i];for(let j=1;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1));return d[m][n]}
const LZ_MARK=/^[ובכלמהש]*לע"?ז$/,LZ_SHAPE=/^[\u05D0-\u05EA]+"[\u05D0-\u05EA]+$/;
async function applyLaaz(t,n,s){
  try{
    if(!getSel().includes('Rashi')||getHid().Rashi)return;
    const D=await laazData(t);if(CUR.t!=t||CUR.n!=n||CUR.s!=s)return;
    const E=(D.v||[]).filter(e=>e.d==n&&e.s==s);if(!E.length)return;
    const blocks=[...document.querySelectorAll('#dafc .cmt[data-k="Rashi"] > .blk')];if(!blocks.length)return;
    lzMatch(E,blocks);
  }catch(err){}
}
/* Repère dans des blocs de Rachi les mots correspondant aux entrées E ({l,h,o,m,n}) et les rend cliquables */
function lzMatch(E,blocks){
  blocks.forEach(wrapWords);
  const P=blocks.map(b=>{
    const bd=b.querySelector('b'),dh=(bd?lzNorm(bd.textContent.replace(/\u05BE/g,' ')):'').split(/\s+/).filter(Boolean);
    const ts=[...b.querySelectorAll('.w')].map(w=>{const x=lzNorm(w.dataset.o!=null?w.dataset.o:w.textContent);
      return {w,t:x,mark:LZ_MARK.test(x),cand:!w.classList.contains('lz')&&LZ_SHAPE.test(x)&&x.replace(/"/g,'').length>=3&&!LZ_MARK.test(x)}});
    return {dh,ts};
  });
  for(const e of E){
    const words=lzNorm(e.h).split(/\s+/).filter(Boolean),k=words.length;if(!k)continue;
    const sk=words.map(lzSk),lens=sk.reduce((a,x)=>a+x.length,0),thr=lens<=3?1:lens<=7?2:3;
    const lw=lzNorm(e.l||'').replace(/[()\[\]]/g,' ').split(/\s+/).map(lzNorm).filter(x=>x.length>=2);
    let best=null;
    for(const p of P){
      const lem=p.dh.some(d=>lw.some(l=>d.includes(l)||(d.length>=3&&l.includes(d))));
      for(let i=0;i+k<=p.ts.length;i++){
        const win=p.ts.slice(i,i+k);if(!win.every(x=>x.cand))continue;
        const dist=win.reduce((a,x,j)=>a+lzDist(lzSk(x.t),sk[j]),0);
        const mk=p.ts.slice(Math.max(0,i-4),i).some(x=>x.mark)||p.ts.slice(i+k,i+k+2).some(x=>x.mark);
        const ok=(dist<=thr&&(lens>3||mk||lem))||(mk&&lem);if(!ok)continue;
        const sc=dist-(mk?1.5:0)-(lem?2:0);if(!best||sc<best.sc)best={sc,win};
      }
    }
    if(!best)continue;
    const ix=LZX.push({e,ws:best.win.map(x=>x.w)})-1;
    best.win.forEach(x=>{x.cand=false;x.w.classList.add('lz');x.w.dataset.lz=ix});
  }
}
function showLaaz(el){
  const g=LZX[+el.dataset.lz];if(!g)return;const e=g.e;
  $('#abk').textContent=g.ws.map(w=>lzNorm(w.textContent)).join(' ');
  let h='<div class="abo"><div class="trl">Vieux français</div><div style="direction:ltr;font-style:italic;font-size:1.35rem">'+esc(e.o||'—')+'</div></div>';
  if(e.l)h+='<div class="abo"><div class="trl">Mot commenté</div><div class="blk">'+esc(e.l)+'</div></div>';
  h+='<div class="abo"><div class="trl">Sens</div>'+(e.m?'<div class="blk" style="font-size:1.15rem">'+esc(e.m)+'</div>':'')+'<div id="lzt">…</div></div>';
  if(e.n)h+='<div class="abo"><div class="trl">Note de M. Catane (hébreu)</div><div class="blk" style="font-size:1rem;line-height:1.6">'+esc(e.n)+'</div></div>';
  if(e.nf)h+='<div class="abo"><div class="trl">Traduction française à vérifier (établie à partir des gloses hébraïques de M. Catane).</div></div>';
  $('#abb').innerHTML=h;$('#abd').style.display='flex';
  if(!e.e){$('#lzt').textContent='';return}
  if(LANG=='en'){$('#lzt').innerHTML=esc(e.e);return}
  tr(e.e,'en','fr').then(t=>{const x=$('#lzt');if(x)x.innerHTML=esc(t)+' <span class="trl">(traduction automatique de l’anglais de Sefaria – à vérifier)</span>'}).catch(()=>{const x=$('#lzt');if(x)x.textContent=e.e});
}
