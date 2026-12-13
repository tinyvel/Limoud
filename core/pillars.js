/* Limoud – piliers : activation, accueil de choix, références valables pour tous les piliers */
function usePil(id){
  PIL=PILS[id]||PILS.talmud;jset(K('pil'),PIL.id);const me=PIL;
  parseCat(PIL.catDef);
  lexUse(PIL.lexFile);
  loadTxt(PIL.comFile,PIL.catDef).then(t=>{if(PIL!==me)return;parseCat(t);if(SCREEN==PIL.screen&&$('#bar'))$('#bar').innerHTML=PIL.bar()});
}
function enterPil(id){usePil(id);go(PIL.showEntry)}
/* Ordre et libellé d'une note, quel que soit le pilier auquel appartient sa référence */
function anyOrder(id){for(const k in PILS){const o=PILS[k].noteOrder(id);if(o)return o}return {b:99,p:0,v:0}}
function anyRefFr(id){for(const k in PILS){if(PILS[k].noteOrder(id))return PILS[k].refFr(id)}return id}
function anyPilName(id){for(const k in PILS){if(PILS[k].noteOrder(id))return PILS[k].name}return ''}
/* Titre complet d'une note : origine (Micra, Talmud, Michna Beroura) + référence */
function noteTitle(id){const p=anyPilName(id);return (p?p+' · ':'')+anyRefFr(id)}
function showHome(){
  scr('Version '+VERSION,'home');gc('accueil');
  const last=PIL&&PIL.id;
  $('#m').innerHTML='<div class="pils">'+Object.values(PILS).map(p=>'<button class="pilb'+(p.id==last?' last':'')+'" onclick="enterPil(\''+p.id+'\')"><img src="'+p.cover+'" alt=""><span><b>'+esc(p.name)+'</b><small>'+esc(p.tag)+'</small></span></button>').join('')+'</div>'
    +'<button class="spi" onclick="go(showNotes)">📝 Mes notes personnelles</button><button class="spi" onclick="go(showInfos)">ℹ️ Crédits, infos, réglages</button>';
}
