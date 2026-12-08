/* Limoud – notes personnelles : saisie, liste, export (les références propres au pilier viennent de PIL) */
function toggleNote(n){const e=$('#nta'+n);e.style.display=e.style.display=='block'?'none':'block';if(e.style.display=='block')e.querySelector('textarea').focus()}
function saveNote(n,v){
  const s=store(),k=PIL.noteKey(n);s.nts=s.nts||{};
  if(v.trim()){s[k]=v;s.nts[k]=Date.now()}else{delete s[k];delete s.nts[k]}
  put(s);
}
/* ---------- Mes notes ---------- */
function allNotes(){
  const s=store(),ts=s.nts||{},out=[];
  Object.keys(s).forEach(k=>{
    if(k.slice(0,2)!='n:'||typeof s[k]!='string'||!s[k].trim())return;
    const id=k.slice(2),o=PIL.noteOrder(id);
    out.push({key:k,id,t:ts[k]||0,b:o.b,p:o.p,v:o.v,txt:s[k]});
  });
  return out.sort((a,b)=>a.b-b.b||a.p-b.p||a.v-b.v);
}
const fmtDate=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
function showNotes(){
  scr('Mes notes personnelles','notes');gc('notes');
  const L=allNotes();
  let h='<div class="nth" style="margin-top:10px"><small>Classées dans l’ordre de l’étude. Toute modification est enregistrée automatiquement. Cochez des notes pour n’exporter que celles-là.</small></div>';
  if(!L.length)h+='<div id="msg">Aucune note pour le moment.<br>Touchez ✒️ sur un paragraphe pour en écrire une.</div>';
  L.forEach(n=>{h+='<div class="nt" data-key="'+esc(n.key)+'"><div class="nth"><label><input type="checkbox" class="nsel"> <b>'+esc(PIL.refFr(n.id))+'</b></label><small>'+(n.t?fmtDate(n.t):'')+'</small></div><textarea>'+esc(n.txt)+'</textarea><div class="row"><button onclick="delNote(this)">Supprimer</button></div></div>'});
  $('#m').innerHTML=h+'<div id="bakx"></div>';
  document.querySelectorAll('.nt textarea').forEach(ta=>ta.oninput=()=>{const k=ta.closest('.nt').dataset.key,s=store();s.nts=s.nts||{};if(ta.value.trim()){s[k]=ta.value;s.nts[k]=Date.now()}else{delete s[k];delete s.nts[k]}put(s)});
  $('#bak').innerHTML='<button onclick="history.back()">← Retour</button><button onclick="exportNotes()">⬇ Exporter</button>';
}
function delNote(b){if(!confirm('Supprimer cette note ?'))return;const d=b.closest('.nt'),s=store();delete s[d.dataset.key];if(s.nts)delete s.nts[d.dataset.key];put(s);d.remove()}
function notesText(keys){
  const L=allNotes().filter(n=>!keys||keys.includes(n.key));
  return 'Mes notes personnelles – Limoud\n'+new Date().toLocaleDateString('fr-FR')+'\n\n'+L.map(n=>PIL.refFr(n.id)+(n.t?' ('+fmtDate(n.t)+')':'')+'\n'+n.txt).join('\n\n———\n\n')+'\n';
}
function exportNotes(){
  const all=allNotes();if(!all.length){toast('Aucune note à exporter');return}
  const sel=[...document.querySelectorAll('.nsel:checked')].map(c=>c.closest('.nt').dataset.key);
  if(!sel.length&&!confirm('Aucune note cochée : exporter les '+all.length+' notes ?'))return;
  const b=new Blob([notesText(sel.length?sel:null)],{type:'text/plain;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=sel.length?'notes-selection.txt':'notes-limoud.txt';a.click();
  toast((sel.length||all.length)+' note'+((sel.length||all.length)>1?'s exportées':' exportée'));
}
