/* ---------- Nouvelle version : l'appli ouverte depuis la mémoire du téléphone peut afficher une ancienne page ---------- */
async function checkUpdate(){
  try{
    const r=await fetch('index.html?chk='+Date.now(),{cache:'no-store'});if(!r.ok)return;
    const m=(await r.text()).match(/const VERSION='([^']+)'/);
    if(!m||m[1]===VERSION)return;
    if(SCREEN===''){location.reload();return}
    if($('#upd'))return;
    const b=document.createElement('div');b.id='upd';b.textContent='🔄 Version '+m[1]+' disponible : toucher pour actualiser';b.onclick=()=>location.reload();document.body.append(b);
  }catch(e){}
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible')checkUpdate()});
window.addEventListener('pageshow',e=>{if(e.persisted)checkUpdate()});
window.addEventListener('online',checkUpdate);
setTimeout(checkUpdate,1500);
