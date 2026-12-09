/* Limoud – commentateurs : liste à cocher (3 au maximum), recherche prédictive, masquage ; propre à chaque pilier via PIL */
let COMF={},CATK=[];
function parseCat(t){
  CATK=[];COMF={};
  String(t).split(/\r?\n/).forEach(l=>{l=l.trim();if(!l||l[0]=='#')return;const i=l.indexOf('|'),k=(i<0?l:l.slice(0,i)).trim(),n=i<0?'':l.slice(i+1).trim();if(!k)return;CATK.push(k);if(n)COMF[k]=n});
}
const comFr=k=>COMF[k]||PIL.frn[k]||k;
function getSel(){
  let a=jget(KP('sel'),null);
  if(!Array.isArray(a)){a=PIL.defSel.slice(0,3);jset(KP('sel'),a)}
  return a.slice(0,3);
}
const getHid=()=>jget(KP('hid'),{});
const getSeen=()=>jget(KP('seen'),PIL.seed);
function toggleCom(i){const k=getSel()[i],h=getHid();if(!k)return;if(h[k])delete h[k];else h[k]=1;jset(KP('hid'),h);PIL.redraw()}
const plainS=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`-]/g,'').toLowerCase();
function comAll(){return [...new Set(CATK.concat(getSeen(),getSel()))]}
async function showComs(){
  scr('Commentateurs à suivre','coms');gc('commentateurs');
  $('#m').innerHTML='<div class="nth" style="margin-top:10px"><small>Choisissez 3 commentateurs au maximum : leurs noms apparaissent dans le bandeau.</small></div>'
    +'<div class="bmh">Ma sélection <span id="cs-n"></span></div><div class="chips" id="cs-sel"></div>'
    +'<input id="cs-q" type="search" placeholder="Chercher un commentateur…" autocomplete="off" autocapitalize="off" spellcheck="false">'
    +'<div id="cs-list"></div>';
  $('#cs-q').oninput=renderComs;
  renderComs();
  loadTxt(PIL.comFile,PIL.catDef).then(t=>{if(SCREEN=='coms'){parseCat(t);renderComs()}});
}
function renderComs(){
  const sel=getSel(),q=plainS(($('#cs-q')||{value:''}).value.trim());
  $('#cs-n').textContent='('+sel.length+'/3)';
  $('#cs-sel').innerHTML=sel.length?sel.map((k,i)=>'<button class="chip" onclick="rmCom('+i+')">'+esc(comFr(k))+' ✕</button>').join(''):'<span class="chip empty">Aucun commentateur choisi</span>';
  let L=comAll().map(k=>({k,f:comFr(k),a:plainS(comFr(k)),b:plainS(k)}));
  if(q)L=L.filter(x=>x.a.includes(q)||x.b.includes(q));
  L.sort((x,y)=>{const sx=q&&(x.a.startsWith(q)||x.b.startsWith(q))?0:1,sy=q&&(y.a.startsWith(q)||y.b.startsWith(q))?0:1;return sx-sy||x.f.localeCompare(y.f,'fr')});
  $('#cs-list').innerHTML=L.length?L.map(x=>'<button class="cli" data-k="'+esc(x.k)+'"><span>'+(sel.includes(x.k)?'<b>✓ </b>':'')+esc(x.f)+(x.f!=x.k?' <small>'+esc(x.k)+'</small>':'')+'</span></button>').join(''):'<div class="bme" style="padding:12px">Aucun résultat. Ajoutez le commentateur dans commentateurs.txt.</div>';
  document.querySelectorAll('#cs-list .cli').forEach(b=>b.onclick=()=>addCom(b.dataset.k));
}
function addCom(k){
  let cur=getSel();
  if(cur.includes(k))cur=cur.filter(x=>x!=k);
  else{if(cur.length>=3){toast('3 commentateurs au maximum : retirez-en un d’abord');return}cur=cur.concat([k])}
  jset(KP('sel'),cur);renderComs();
}
function rmCom(i){const cur=getSel();cur.splice(i,1);jset(KP('sel'),cur);renderComs()}
