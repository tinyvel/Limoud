/* ---------- Dossier de sauvegarde ---------- */
const FSA=typeof window.showDirectoryPicker=='function';
let DIR=null,FST=null,FSLAST=0,FSERR='';
try{FSLAST=+localStorage.getItem(K('fs-last'))||0}catch(e){}
function idb(){return new Promise((ok,ko)=>{const r=indexedDB.open('limoud-fs',1);r.onupgradeneeded=()=>r.result.createObjectStore('h');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)})}
async function idbGet(k){const d=await idb();return new Promise((ok,ko)=>{const q=d.transaction('h').objectStore('h').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ko(q.error)})}
async function idbSet(k,v){const d=await idb();return new Promise((ok,ko)=>{const t=d.transaction('h','readwrite');t.objectStore('h').put(v,k);t.oncomplete=()=>ok();t.onerror=()=>ko(t.error)})}
async function fsPerm(ask){if(!DIR)return false;try{let p=await DIR.queryPermission({mode:'readwrite'});if(p!=='granted'&&ask)p=await DIR.requestPermission({mode:'readwrite'});return p==='granted'}catch(e){return false}}
async function fsPut(name,text){const f=await DIR.getFileHandle(name,{create:true}),w=await f.createWritable();await w.write(text);await w.close()}
async function fsWrite(ask){
  if(!DIR)return false;
  if(!(await fsPerm(ask))){FSERR='perm';renderFS();return false}
  try{
    await fsPut('limoud-sauvegarde.json',JSON.stringify(store(),null,1));
    await fsPut('limoud-notes.txt',notesText());
    FSLAST=Date.now();FSERR='';try{localStorage.setItem(K('fs-last'),FSLAST)}catch(e){}
    if(ask)toast('Notes enregistrées dans le dossier');
  }catch(e){FSERR='io';renderFS();return false}
  renderFS();return true;
}
function fsSched(){if(!DIR)return;clearTimeout(FST);FST=setTimeout(()=>fsWrite(false),1500)}
async function fsChoose(){
  try{const h=await showDirectoryPicker({id:'limoud-notes',mode:'readwrite'});DIR=h;await idbSet('dir',h);FSERR='';if(!(await fsWrite(true)))renderFS()}
  catch(e){if(e.name!='AbortError'){FSERR='pick';renderFS()}}
}
async function renderFS(){
  const el=$('#fsui');if(!el)return;let h;
  if(!FSA)h='Ce navigateur ne permet pas de choisir un dossier. Vos notes restent dans la mémoire de l’appli ; « ⬇ Exporter » (dans Mes notes) les enregistre dans le dossier Téléchargements.';
  else if(!DIR)h='Aucun dossier choisi : vos notes restent dans la mémoire de l’appli.<br>Astuce : créez d’abord un dossier « Limoud » (par exemple dans Documents), puis choisissez-le.<br><button class="fsb" onclick="fsChoose()">📂 Choisir le dossier</button>';
  else{
    const ok=await fsPerm(false);
    h='Dossier : <b>'+esc(DIR.name)+'</b><br>'+(FSLAST?'Dernière sauvegarde : '+fmtDate(FSLAST)+'.':'Pas encore de sauvegarde.')
     +(ok?'':'<br>⚠ Appuyez sur « Sauvegarder maintenant » pour redonner l’autorisation d’écrire.')
     +(FSERR=='io'?'<br>⚠ Écriture impossible dans ce dossier : choisissez-en un autre.':'')
     +'<br><button class="fsb" onclick="fsWrite(true)">💾 Sauvegarder maintenant</button><button class="fsb" onclick="fsChoose()">📂 Changer de dossier</button>';
  }
  if(FSERR=='pick')h+='<br>⚠ Ce dossier n’a pas pu être choisi (Android refuse certains dossiers, comme Téléchargements) : choisissez un sous-dossier.';
  el.innerHTML=h;
}
if(FSA){(async()=>{try{DIR=await idbGet('dir')||null}catch(e){}renderFS()})()}
