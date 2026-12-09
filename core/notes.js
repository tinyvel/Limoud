/* Limoud – notes personnelles : fenêtre flottante de saisie (mise en forme simple), liste, export.
   Une note peut être du texte simple (anciennes notes) ou du texte enrichi, repéré par NOTE_MARK. */
const NOTE_MARK='<!--rt-->';
const NOK={B:1,STRONG:1,I:1,EM:1,U:1,S:1,STRIKE:1,BR:1,DIV:1,P:1,UL:1,OL:1,LI:1};
function noteClean(h){
  const t=document.createElement('template');t.innerHTML=String(h||'');
  (function walk(n){[...n.childNodes].forEach(c=>{
    if(c.nodeType==1){walk(c);if(!NOK[c.tagName])c.replaceWith(...c.childNodes);else[...c.attributes].forEach(a=>c.removeAttribute(a.name))}
    else if(c.nodeType!=3)c.remove()})})(t.content);
  return t.innerHTML;
}
const noteRich=v=>String(v).indexOf(NOTE_MARK)===0;
const noteHtml=v=>noteRich(v)?noteClean(String(v).slice(NOTE_MARK.length)):esc(v).replace(/\n/g,'<br>');
function noteText(v){
  if(!noteRich(v))return String(v);
  const t=document.createElement('template');t.innerHTML=noteHtml(v);let out='';
  (function w(n){n.childNodes.forEach(c=>{
    if(c.nodeType==3){out+=c.textContent;return}
    const tg=c.tagName;if(tg=='BR'){out+='\n';return}
    const blk=/^(DIV|P|LI|UL|OL)$/.test(tg);
    if(blk&&out&&!out.endsWith('\n'))out+='\n';
    if(tg=='LI')out+='- ';
    const m=(tg=='B'||tg=='STRONG')?'**':(tg=='I'||tg=='EM')?'*':'';
    out+=m;w(c);out+=m;
    if(blk&&!out.endsWith('\n'))out+='\n';
  })})(t.content);
  return out.replace(/\n{3,}/g,'\n\n').trim();
}
/* Enregistre (ou supprime si vide) la note de clé k à partir du HTML de l'éditeur */
function putNote(k,html){
  const s=store();s.nts=s.nts||{};
  const c=noteClean(html),tmp=document.createElement('template');tmp.innerHTML=c;
  if((tmp.content.textContent||'').trim()){s[k]=NOTE_MARK+c;s.nts[k]=Date.now()}else{delete s[k];delete s.nts[k]}
  put(s);penSync();
}
/* Les stylos ✒️ de la page affichée s'allument dès qu'une note existe */
function penSync(){
  const s=store();
  document.querySelectorAll('button[data-nk]').forEach(b=>b.classList.toggle('on',!!s[b.dataset.nk]));
  document.querySelectorAll('.v').forEach(v=>{
    const n=+v.id.slice(1),b=v.querySelector('button[aria-label="Ma note"]');
    if(b&&n&&!b.dataset.nk)b.className=s[PIL.noteKey(n)]?'on':'';
  });
}
/* ---------- Fenêtre flottante ---------- */
let NW=null,NWT=null,NWD=null;
function noteWin(){
  let w=$('#nw');if(w)return w;
  w=document.createElement('div');w.id='nw';
  w.innerHTML='<div id="nwh"><span id="nwt"></span><button onclick="closeNote()" aria-label="Fermer">✕</button></div>'
   +'<div id="nwb"><button data-c="bold" aria-label="Gras"><b>G</b></button><button data-c="italic" aria-label="Italique"><i>I</i></button><button data-c="underline" aria-label="Souligné"><u>S</u></button><button data-c="strikeThrough" aria-label="Barré"><s>B</s></button><button data-c="insertUnorderedList" aria-label="Liste">•</button><button data-c="undo" aria-label="Défaire">↶</button><button data-c="redo" aria-label="Refaire">↷</button></div>'
   +'<div id="nwe" contenteditable="true" dir="auto" spellcheck="true" role="textbox" aria-label="Ma note"></div>'
   +'<div id="nwf"><button onclick="noteRevert()">Annuler</button><button onclick="noteSaveBtn()">Enregistrer</button><button onclick="closeNote()">Fermer</button></div>';
  document.body.append(w);
  const e=$('#nwe'),h=$('#nwh');
  e.addEventListener('input',()=>{clearTimeout(NWT);NWT=setTimeout(noteAuto,400)});
  $('#nwb').querySelectorAll('button').forEach(b=>{
    b.addEventListener('pointerdown',ev=>ev.preventDefault());
    b.addEventListener('mousedown',ev=>ev.preventDefault());
    b.addEventListener('click',()=>{e.focus();try{document.execCommand(b.dataset.c,false,null)}catch(x){}noteAuto()});
  });
  h.addEventListener('pointerdown',ev=>{
    if(ev.target.closest('button'))return;
    const r=w.getBoundingClientRect();NWD={dx:ev.clientX-r.left,dy:ev.clientY-r.top};
    w.style.width=r.width+'px';w.style.right='auto';w.style.margin='0';w.style.left=r.left+'px';w.style.top=r.top+'px';
    try{h.setPointerCapture(ev.pointerId)}catch(x){}ev.preventDefault();
  });
  h.addEventListener('pointermove',ev=>{
    if(!NWD)return;const r=w.getBoundingClientRect();
    w.style.left=Math.max(0,Math.min(innerWidth-r.width,ev.clientX-NWD.dx))+'px';
    w.style.top=Math.max(0,Math.min(innerHeight-60,ev.clientY-NWD.dy))+'px';
  });
  ['pointerup','pointercancel'].forEach(t=>h.addEventListener(t,()=>{NWD=null}));
  return w;
}
function noteAuto(){if(NW)putNote(NW.key,$('#nwe').innerHTML)}
function openNote(key){
  if(NW&&NW.key!=key)closeNote(true);
  const w=noteWin(),raw=store()[key]||'';
  NW={key,init:raw};
  $('#nwt').textContent='✒️ '+anyRefFr(key.slice(2));
  $('#nwe').innerHTML=noteHtml(raw);
  w.style.display='block';
  const e=$('#nwe');e.focus();
  try{const r=document.createRange();r.selectNodeContents(e);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r)}catch(x){}
}
function noteRevert(){
  if(!NW)return;$('#nwe').innerHTML=noteHtml(NW.init);putNote(NW.key,$('#nwe').innerHTML);toast('Note rétablie telle qu’à l’ouverture');
}
function noteSaveBtn(){noteAuto();toast('Note enregistrée')}
function closeNote(quiet){
  if(!NW)return;clearTimeout(NWT);noteAuto();NW=null;
  const w=$('#nw');if(w)w.style.display='none';
  if(!quiet&&SCREEN=='notes')showNotes();
}
function toggleNote(n){openNote(PIL.noteKey(n))}
/* ---------- Mes notes ---------- */
function allNotes(){
  const s=store(),ts=s.nts||{},out=[];
  Object.keys(s).forEach(k=>{
    if(k.slice(0,2)!='n:'||typeof s[k]!='string')return;
    const txt=noteText(s[k]);if(!txt.trim())return;
    const id=k.slice(2),o=anyOrder(id);
    out.push({key:k,id,t:ts[k]||0,b:o.b,p:o.p,v:o.v,txt,raw:s[k]});
  });
  return out.sort((a,b)=>a.b-b.b||a.p-b.p||a.v-b.v);
}
const fmtDate=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
function showNotes(){
  scr('Mes notes personnelles','notes');gc('notes');
  const L=allNotes();
  let h='<div class="nth" style="margin-top:10px"><small>Classées dans l’ordre de l’étude. Touchez « Modifier » pour rouvrir une note ; les modifications sont enregistrées automatiquement. Cochez des notes pour n’exporter que celles-là.</small></div>';
  if(!L.length)h+='<div id="msg">Aucune note pour le moment.<br>Touchez ✒️ sur un paragraphe pour en écrire une.</div>';
  L.forEach(n=>{h+='<div class="nt" data-key="'+esc(n.key)+'"><div class="nth"><label><input type="checkbox" class="nsel"> <b>'+esc(anyRefFr(n.id))+'</b></label><small>'+(n.t?fmtDate(n.t):'')+'</small></div><div class="nbody" dir="auto">'+noteHtml(n.raw)+'</div><div class="row"><button onclick="editNote(this)">Modifier</button><button onclick="delNote(this)">Supprimer</button></div></div>'});
  $('#m').innerHTML=h+'<div id="bakx"></div>';
  $('#bak').innerHTML='<button onclick="history.back()">← Retour</button><button onclick="exportNotes()">⬇ Exporter</button>';
}
function editNote(b){openNote(b.closest('.nt').dataset.key)}
function delNote(b){if(!confirm('Supprimer cette note ?'))return;const d=b.closest('.nt'),s=store();delete s[d.dataset.key];if(s.nts)delete s.nts[d.dataset.key];put(s);d.remove();penSync()}
function notesText(keys){
  const L=allNotes().filter(n=>!keys||keys.includes(n.key));
  return 'Mes notes personnelles – Limoud\n'+new Date().toLocaleDateString('fr-FR')+'\n\n'+L.map(n=>anyRefFr(n.id)+(n.t?' ('+fmtDate(n.t)+')':'')+'\n'+n.txt).join('\n\n———\n\n')+'\n';
}
function exportNotes(){
  const all=allNotes();if(!all.length){toast('Aucune note à exporter');return}
  const sel=[...document.querySelectorAll('.nsel:checked')].map(c=>c.closest('.nt').dataset.key);
  if(!sel.length&&!confirm('Aucune note cochée : exporter les '+all.length+' notes ?'))return;
  const b=new Blob([notesText(sel.length?sel:null)],{type:'text/plain;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=sel.length?'notes-selection.txt':'notes-limoud.txt';a.click();
  toast((sel.length||all.length)+' note'+((sel.length||all.length)>1?'s exportées':' exportée'));
}
