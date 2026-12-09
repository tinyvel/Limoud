/* ---------- Zoom ---------- */
let ZB=1;try{ZB=parseFloat(localStorage.getItem(K('zoom')))||1}catch(e){}
function setZ(z){document.documentElement.style.setProperty('--z',z)}setZ(ZB);
function zset(v,save){
  v=+v;setZ(v/100);
  ['#zv2','#zv3'].forEach(i=>{const e=$(i);if(e)e.textContent=v+' %'});
  ['#zs2','#zs3'].forEach(i=>{const e=$(i);if(e&&+e.value!=v)e.value=v});
  if(save){ZB=v/100;try{localStorage.setItem(K('zoom'),ZB)}catch(e){}if(save===1||save===true)toast('Taille du texte enregistrée : '+v+' %')}
}
/* Fenêtre de zoom de la barre (pictogramme lunette) : le réglage est mémorisé tout de suite */
function zoomToggle(){const z=$('#zm');if(!z)return;if(z.style.display=='block'){z.style.display='none';return}zset(Math.round(ZB*100),0);z.style.display='block'}
function zoomClose(){const z=$('#zm');if(z)z.style.display='none'}
function zoomStep(d){const v=Math.max(70,Math.min(220,Math.round(ZB*100)+d));zset(v,2)}
/* ---------- Statistiques anonymes (GoatCounter) ---------- */
let GCL='';
function gc(p){
  try{
    if(store().nostat)return;p='/'+p;if(p===GCL)return;GCL=p;
    const send=n=>{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:p,title:p});else if(n<8)setTimeout(()=>send(n+1),800)};send(0);
  }catch(e){}
}
function gcPage(){} /* le détail des pages étudiées n'est volontairement pas transmis */
function setStat(off){const s=store();if(off)s.nostat=true;else delete s.nostat;put(s);toast(off?'Vos visites ne sont plus comptées':'Comptage anonyme activé')}
/* ---------- Crédits, infos, réglages ---------- */
function mdLite(t){
  const inl=x=>esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>');
  let out='',mode='',buf=[];
  const flush=()=>{if(!mode)return;out+=mode=='ul'?'<ul>'+buf.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'<p>'+buf.join('<br>')+'</p>';mode='';buf=[]};
  for(const raw of String(t).replace(/\r/g,'').split('\n')){
    const l=raw.trim();if(!l){flush();continue}
    if(/^## /.test(l)){flush();out+='<h3>'+inl(l.slice(3))+'</h3>';continue}
    if(/^[-•] /.test(l)){if(mode!='ul'){flush();mode='ul'}buf.push(inl(l.slice(2)));continue}
    if(mode!='p'){flush();mode='p'}buf.push(inl(l));
  }
  flush();return out;
}
async function loadTxt(name,def){try{const r=await fetch(name,{cache:'no-store'});if(!r.ok)throw 0;const t=await r.text();return t.trim()?t:def}catch(e){return def}}
function mailAuthor(){const a=['tinyvel.sellam','gmail.com'].join('@');location.href='mailto:'+a+'?subject='+encodeURIComponent('Limoud '+VERSION)}
const acc=(t,b,id)=>'<details><summary>'+t+'</summary><div'+(id?' id="'+id+'"':'')+'>'+b+'</div></details>';
function showInfos(){
  scr('Version '+VERSION,'infos');gc('infos');
  const AUT='<ul><li><b>Yvel</b> : conception, idées, tests et choix des fonctions</li><li><b>Claude</b> (Anthropic) : programmation et rédaction</li></ul><h3>Contact</h3><p>Suggestions, remarques, bugs :<br><a class="ct" onclick="mailAuthor()">✉️ Écrire au concepteur</a></p>';
  const SET=(PIL.settings?PIL.settings():'')+'<h3>📂 Stockage des données personnelles</h3><p>Un appui pour choisir le dossier dans lequel seront enregistrées les notes.</p><div id="fsui"></div><h3>🔍 Taille du texte par défaut</h3><p><input type="range" id="zs2" min="50" max="150" step="5" style="width:100%" oninput="zset(this.value,false)" onchange="zset(this.value,true)"></p><div id="zv2"></div><h3>📊 Statistiques anonymes</h3><p>L’appli compte seulement ses ouvertures et les écrans principaux (service GoatCounter, sans cookie, sans le contenu de vos notes).</p><label><input type="checkbox" id="nostat" onchange="setStat(this.checked)"> Ne pas compter mes visites</label>';
  $('#m').innerHTML='<div style="margin-top:10px">'+acc('Objectifs',mdLite(PIL.objDef),'pn-obj')+acc('Sources',PIL.src)+acc('Auteurs et Contact',AUT)+acc('Avertissement',PIL.avt)+acc('Les atouts',mdLite(PIL.atoDef),'pn-ato')+acc('Paramètres',SET)+'</div>';
  const z=$('#zs2');z.value=Math.round(ZB*100);$('#zv2').textContent=Math.round(ZB*100)+' %';$('#nostat').checked=!!store().nostat;renderFS();
  loadTxt(PIL.objFile,PIL.objDef).then(t=>{const el=$('#pn-obj');if(el&&SCREEN=='infos')el.innerHTML=mdLite(t)});
  loadTxt(PIL.atoFile,PIL.atoDef).then(t=>{const el=$('#pn-ato');if(el&&SCREEN=='infos')el.innerHTML=mdLite(t)});
}
