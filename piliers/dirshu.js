/* Limoud – pilier DIRSHU : étude quotidienne de la Michna Beroura (Daf HaYomi B'Halacha).
   Calendrier : dirshu/dirshu_manifest.json + un fichier par année (dirshu_mishnah_berurah_XXXX.json).
   Chaque jour d'étude porte un numéro n continu d'une année à l'autre : la progression de l'utilisateur est son dernier n lu,
   ce qui permet aux retardataires de poursuivre leur cycle à cheval sur deux années. */
const DDIR='dirshu/',D_SA='Shulchan Arukh, Orach Chayim',D_MB='Mishnah Berurah';
const D_TXT_SRC='<h3>Les textes</h3><p><b>Choulhan Aroukh, Orah ’Haïm</b> et <b>Michna Beroura</b> : <a href="https://www.sefaria.org" target="_blank" rel="noopener">Sefaria</a> (sefaria.org), selon les licences indiquées au bas de chaque page. Les paragraphes de la Michna Beroura affichés pour un jour sont ceux que Sefaria relie aux se’ifim du Choulhan Aroukh du programme.</p><h3>Calendrier</h3><p>Programme quotidien Dirshu (Daf HaYomi B’Halacha), calendrier de la diaspora : données de Hebcal établies d’après le luach Dirshu. Les vendredis et chabbatot (révision, « Chazarah ») ne comportent pas de nouveau passage.</p><h3>Traductions</h3><p>Anglais de Sefaria quand il existe ; français généré automatiquement à partir de l’anglais ou de l’hébreu, toujours signalé « à vérifier ».</p>';
const D_TXT_AVT='<p><b>Fidélité au texte</b> : l’appli n’enlève aucun signe du texte original.</p><p><b>Traductions automatiques</b> : elles peuvent comporter des erreurs ; elles sont signalées « à vérifier ».</p><p><b>Halakha</b> : l’étude quotidienne ne remplace ni un maître ni la consultation d’un rav pour une décision pratique.</p><p><b>Programme</b> : le découpage suit le calendrier Dirshu ; il peut différer de quelques lignes de la page de l’édition imprimée.</p>';
const D_OBJ_DEF='- Suivre l’étude quotidienne de la Michna Beroura selon le calendrier Dirshu\n- Retrouver à tout moment le passage du jour, ou celui où l’on en est resté\n- Permettre aux retardataires de poursuivre leur cycle, d’une année à l’autre\n- Enregistrer questions et réflexions personnelles\n- Rendre accessibles les textes par des traductions disponibles ou automatiques';
const D_ATO_DEF='- Le passage du jour (Choulhan Aroukh puis Michna Beroura), tiré de Sefaria\n- Retard / à jour affiché dès l’accueil du module\n- « ✔ Lu » : un appui enregistre votre progression et ouvre le jour suivant\n- Calendrier mois par mois pour rattraper ou revoir un jour\n- Notes personnelles sur chaque paragraphe, exportables avec les autres notes';
const D_RE_SA=/^Shulchan Arukh, Orach Chayim (\d+):(\d+)$/,D_RE_MB=/^Mishnah Berurah (\d+):(\d+)$/;
const dLbl=id=>{let m=id.match(D_RE_MB);if(m)return 'Michna Beroura '+m[1]+':'+m[2];m=id.match(D_RE_SA);return m?'Choulhan Aroukh, Orah ’Haïm '+m[1]+':'+m[2]:id};
PILS.dirshu={
  id:'dirshu',name:'Dirshu',title:'DIRSHU',tag:'Michna Beroura · étude quotidienne',cover:'img/dirshu_cover.svg',
  frn:{},catDef:'',defSel:[],seed:[],
  comFile:'commentateurs-dirshu.txt',lexFile:'lexique-dirshu.txt',objFile:'objectifs-dirshu.txt',atoFile:'atouts-dirshu.txt',
  src:D_TXT_SRC,avt:D_TXT_AVT,objDef:D_OBJ_DEF,atoDef:D_ATO_DEF,
  screen:'dirshu',bar:()=>dBar(),redraw:()=>dDraw(),showEntry:()=>showDirshuEntry(),
  refFr:dLbl,
  noteKey:n=>'n:'+((DS.ids||[])[n]||''),
  noteOrder:id=>{let m=id.match(D_RE_SA);if(m)return {b:100,p:+m[1],v:+m[2]};m=id.match(D_RE_MB);return m?{b:100,p:+m[1],v:1000+ +m[2]}:null}
};
/* ---------- État et calendrier ---------- */
let DDAYS=[],DYEARS=[],DMAN=null,DLOAD=null,DERR='',DS={e:null,ids:[],last:null},DTOK=0,DCALM='';
const dIso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dFrDate=(iso,o)=>new Date(iso+'T12:00:00').toLocaleDateString('fr-FR',o||{weekday:'long',day:'numeric',month:'long'});
const dRefFr=e=>(e.siman_debut!=e.siman_fin?'Simanim ':'Siman ')+e.ref;
const dLast=()=>jget(KP('last'),null);
/* Règle de conservation : on garde l'année précédente (retardataires), l'année en cours et la suivante ;
   l'année X est effacée le jour où commence l'année X+2. */
function dKeep(man,today){
  const A=man.annees.slice().sort((a,b)=>a.debut<b.debut?-1:1);
  let cur=-1;A.forEach((y,i)=>{if(y.debut<=today)cur=i});if(cur<0)cur=0;
  const keep=[],purge=[];
  A.forEach((y,i)=>{
    const y2=A[i+2],gone=(y2&&y2.debut<=today)||(y.purge_a_partir_du&&y.purge_a_partir_du<=today);
    if(gone)purge.push(y);else if(i<=cur+1)keep.push(y);
  });
  return {keep,purge};
}
async function dPurge(ys){
  try{const c=await caches.open('limoud-v1');for(const y of ys){for(const k of await c.keys())if(k.url.indexOf('/'+DDIR+y.fichier)>=0)await c.delete(k)}}catch(e){}
}
function dLoad(){
  if(DLOAD)return DLOAD;
  return DLOAD=(async()=>{
    DERR='';DDAYS=[];
    try{
      DMAN=await j(DDIR+'dirshu_manifest.json');
      const {keep,purge}=dKeep(DMAN,dIso(new Date()));
      if(purge.length)dPurge(purge);
      const Y=await Promise.all(keep.map(y=>j(DDIR+y.fichier).then(d=>({y,d}))));
      DYEARS=Y.map(x=>x.y);
      Y.forEach(x=>x.d.jours.forEach(e=>{e.an=x.y.id;DDAYS.push(e)}));
      DDAYS.sort((a,b)=>a.n-b.n);
      if(!DDAYS.length)throw new Error('calendrier vide');
    }catch(e){DERR=e&&e.message||'calendrier indisponible';DLOAD=null}
  })();
}
/* Jour d'étude correspondant à aujourd'hui (le dernier passé si aujourd'hui est un jour de révision) */
function dTodayE(){
  const t=dIso(new Date());let r=null;
  for(const e of DDAYS){if(e.date===t)return {e,exact:true};if(e.date<t)r=e}
  return r?{e:r,exact:false}:{e:DDAYS[0],exact:false,before:true};
}
/* Où reprendre : le jour qui suit le dernier lu ; sans historique, le passage du jour */
function dNext(){
  const L=dLast(),td=dTodayE();
  if(!DDAYS.length)return {e:null,why:'none'};
  if(!L)return {e:td.e,why:'start'};
  const e=DDAYS.find(x=>x.n===L.n+1);
  if(e)return {e,why:'next'};
  if(L.n>=DDAYS[DDAYS.length-1].n)return {e:DDAYS[DDAYS.length-1],why:'end'};
  return {e:DDAYS[0],why:'purged'};
}
function dStatus(){
  const L=dLast(),tn=dTodayE().e.n;
  if(!L)return {t:'Pas encore commencé · passage du jour : '+dRefFr(dTodayE().e),late:0};
  if(L.n>=tn)return {t:'✔ À jour (dernier lu : '+L.ref+')',late:0};
  const k=tn-L.n;return {t:'⏳ Retard de '+k+' jour'+(k>1?'s':'')+' d’étude · dernier lu : '+L.ref,late:k};
}
/* ---------- Écran d'accueil du pilier ---------- */
function dEntrySub(){
  if(DERR)return 'Calendrier indisponible (connexion ?)';
  if(!DDAYS.length)return 'Chargement du calendrier…';
  const n=dNext(),s=dStatus();
  if(n.why=='purged')return 'Votre dernier passage n’est plus dans le calendrier conservé';
  return s.t;
}
function showDirshuEntry(){
  scr('Version '+VERSION,'');gc('dirshu');
  $('#m').innerHTML='<button class="spl" onclick="go(dOpenNext)" aria-label="Entrer"><img src="img/dirshu_cover.svg" width="600" height="800" alt="Dirshu"></button><div class="spt">Touchez l’image pour entrer</div><div class="spt" id="dwk">'+esc(dEntrySub())+'</div>'
    +'<button class="spi" onclick="go(dOpenToday)">📖 Passage du jour</button><button class="spi" onclick="go(dCalendar)">📅 Calendrier</button><button class="spi" onclick="go(showInfos)">ℹ️ Crédits, infos, réglages</button>';
  dLoad().then(()=>{const w=$('#dwk');if(w&&SCREEN==='')w.textContent=dEntrySub()});
}
/* ---------- Lecture ---------- */
function dShell(){scr('Version '+VERSION,'dirshu');$('#m').innerHTML='<div id="bar"></div><div id="dafc"></div><div id="foot"></div>'}
function dReturn(){dShell();dDraw()}
async function dOpenWith(pick){
  scr('Version '+VERSION,'dirshu');$('#m').innerHTML='<div id="msg">Chargement du calendrier…</div>';
  await dLoad();
  if(DERR){$('#m').innerHTML='<div id="msg">Calendrier indisponible : '+esc(DERR)+'<br>Vérifiez la connexion internet.<br><button class="spi" onclick="dRetry()">Réessayer</button></div>';return}
  const r=pick();dStart(r.e,r.why);
}
function dRetry(){DLOAD=null;dOpenWith(dNext)}
const dOpenNext=()=>dOpenWith(dNext);
const dOpenToday=()=>dOpenWith(()=>({e:dTodayE().e,why:'today'}));
const dOpenN=n=>dOpenWith(()=>({e:DDAYS.find(x=>x.n===n)||DDAYS[0],why:'pick'}));
function dStart(e,why){
  DS={e,ids:[],last:dLast()};dShell();CURF=dReturn;gc('etude-dirshu');
  if(why=='purged')toast('Votre dernier passage n’est plus conservé : reprise au début du calendrier');
  if(why=='end')toast('Vous avez terminé le calendrier disponible');
  dDraw();
}
function dStep(d){
  const i=DDAYS.indexOf(DS.e),e=DDAYS[i+d];if(!e)return;DS.e=e;dDraw();
}
function dBar(){
  const e=DS.e;if(!e)return '';
  const L=dLast(),read=L&&e.n<=L.n,i=DDAYS.indexOf(e),td=dTodayE();
  const sub=dFrDate(e.date,{weekday:'long',day:'numeric',month:'long'})+' · '+esc(e.hebreu)+' · Daf '+e.daf+e.cote+(td.exact&&td.e===e?' · aujourd’hui':'');
  return '<div class="br" id="prow"><button class="nv" onclick="dStep(-1)" aria-label="Jour précédent"'+(i<=0?' disabled':'')+'>◀</button><button id="ref" onclick="go(dCalendar)">'+esc(dRefFr(e))+'</button><button class="nv" onclick="dStep(1)" aria-label="Jour suivant"'+(i<0||i>=DDAYS.length-1?' disabled':'')+'>▶</button></div>'
   +'<div class="dsub">'+sub+'</div>'
   +'<div class="br" id="trow"><button onclick="go(dCalendar)" aria-label="Calendrier">📅</button><button onclick="go(showNotes)" aria-label="Mes notes">📝</button><button onclick="go(showInfos)" aria-label="Infos">ℹ️</button>'
   +'<button id="fl" onclick="toggleLang()" aria-label="Langue des traductions"><span class="'+(LANG=='fr'?'on':'')+'">🇫🇷</span><span class="'+(LANG=='en'?'on':'')+'">🇬🇧</span></button>'
   +'<button class="zb" onclick="zoomToggle()" aria-label="Taille du texte"><img src="img/zoom.png" width="26" height="26" alt=""></button>'
   +'<button id="dlu" class="'+(read?'on':'')+'" onclick="dRead(true)">'+(read?'✔ Lu':'Marquer lu')+'</button></div>';
}
const dFlat=x=>[].concat(x||[]).flat(9).join(' ');
const dXC={};
const dget=n=>dXC[n]||(dXC[n]=j(API+'texts/'+encodeURIComponent(n)+'?context=0&commentary=0&pad=0').then(d=>({he:[].concat(d.he||[]),en:[].concat(d.text||[]),v:d.versionTitle||'',hv:d.heVersionTitle||'',lic:d.license||'',hlic:d.heLicense||''})).catch(x=>{delete dXC[n];throw x}));
const dLinks=r=>j(API+'links/'+encodeURIComponent(r)+'?with_text=0');
const dPC={};
/* Le passage d'un jour : se’ifim du Choulhan Aroukh, puis paragraphes de la Michna Beroura que Sefaria relie à ces se’ifim */
async function dPassage(e){
  if(dPC[e.n])return dPC[e.n];
  const P={parts:[],lic:'',hlic:''};
  for(let s=e.siman_debut;s<=e.siman_fin;s++){
    const whole=await dget(D_SA+' '+s),len=Math.max(whole.he.length,whole.en.length);
    const a=s==e.siman_debut?(e.seif_debut||1):1,b=s==e.siman_fin?(e.seif_fin||len):len;
    if(!P.lic&&whole.v)P.lic='Anglais : '+whole.v+(whole.lic?' ('+whole.lic+')':'');
    if(!P.hlic&&whole.hv)P.hlic='Texte : '+whole.hv+(whole.hlic?' ('+whole.hlic+')':'');
    const sa=[];for(let k=a;k<=b;k++)sa.push({id:D_SA+' '+s+':'+k,lab:s+':'+k,he:dFlat(whole.he[k-1]),en:dFlat(whole.en[k-1])});
    let mb=[],mbErr=false;
    try{
      const L=await dLinks(D_SA+' '+s+':'+(a==b?a:a+'-'+b));let lo=1e9,hi=0;
      (Array.isArray(L)?L:[]).forEach(l=>{const m=String(l.ref||'').match(/^Mishnah Berurah (\d+):(\d+)(?:-(\d+))?$/);if(m&&+m[1]==s){lo=Math.min(lo,+m[2]);hi=Math.max(hi,+(m[3]||m[2]))}});
      if(hi){
        const t=await dget(D_MB+' '+s+':'+lo+(hi>lo?'-'+hi:''));
        if(!P.hlic&&t.hv)P.hlic='Texte : '+t.hv+(t.hlic?' ('+t.hlic+')':'');
        const N=Math.max(t.he.length,t.en.length);
        for(let q=0;q<N;q++)mb.push({id:D_MB+' '+s+':'+(lo+q),lab:s+':'+(lo+q),he:dFlat(t.he[q]),en:dFlat(t.en[q])});
      }
    }catch(x){mbErr=true}
    P.parts.push({s,sa,mb,mbErr});
  }
  return dPC[e.n]=P;
}
async function dDraw(){
  const tok=++DTOK,box=$('#dafc');if(!box)return;
  if($('#bar'))$('#bar').innerHTML=dBar();
  const e=DS.e;if(!e){box.innerHTML='<div id="msg">Aucun passage.</div>';return}
  dSaveCur();
  box.innerHTML='<div id="msg">Chargement du passage…</div>';
  TRD={};OPEN={};CN={};DS.ids=[];
  let P;
  try{P=await dPassage(e)}catch(x){if(tok!=DTOK)return;box.innerHTML='<div id="msg">Texte indisponible (connexion ?).<br><button class="spi" onclick="dDraw()">Réessayer</button></div>';return}
  if(tok!=DTOK)return;
  const s=store(),frag=document.createDocumentFragment();let N=0;
  const card=o=>{
    N++;const n=N;DS.ids[n]=o.id;const nk='n:'+o.id;
    TRD['g'+n]=[{he:o.he,en:o.en}];
    const c=document.createElement('div');c.className='v';c.id='s'+n;c.dataset.id=o.id;
    c.innerHTML='<div class="vh"><span><b class="tap" onclick="tgl(\'g\','+n+')">'+esc(o.lab)+'</b></span><span><button class="'+(s[nk]?'on':'')+'" data-nk="'+esc(nk)+'" onclick="toggleNote('+n+')" aria-label="Ma note">✒️</button><button class="vb" onclick="vocP(this,'+n+')" aria-label="Voyelles">אָ</button></span></div>'
      +'<div class="blk he">'+clean(o.he)+'</div><div class="tr" id="tr-g'+n+'"></div>';
    return c;
  };
  const sec=t=>{const d=document.createElement('div');d.className='dsec';d.textContent=t;return d};
  P.parts.forEach(p=>{
    frag.append(sec('Choulhan Aroukh, Orah ’Haïm — siman '+p.s));p.sa.forEach(o=>frag.append(card(o)));
    frag.append(sec('Michna Beroura — siman '+p.s));
    if(p.mb.length)p.mb.forEach(o=>frag.append(card(o)));
    else{const m=document.createElement('div');m.className='trl';m.style.textAlign='center';m.textContent=p.mbErr?'Michna Beroura indisponible pour le moment (connexion ?).':'Aucun paragraphe de la Michna Beroura relié à ce passage dans Sefaria.';frag.append(m)}
  });
  await LEXRDY;if(tok!=DTOK)return;
  box.innerHTML='';box.append(frag);box.querySelectorAll('.blk').forEach(markAbbr);
  const L=dLast(),read=L&&e.n<=L.n,i=DDAYS.indexOf(e),last=i>=DDAYS.length-1;
  const end=document.createElement('div');end.id='dend';
  end.innerHTML=(read?'<div class="trl" style="text-align:center">✔ Déjà lu</div><button class="spi" onclick="dUnread()">↩ Reprendre ma progression à ce jour</button>':'<button class="spi" onclick="dRead(false)">✔ Lu</button><button class="spi" onclick="dRead(true)">✔ Lu et passer au jour suivant</button>')
    +(read&&!last?'<button class="spi" onclick="dStep(1)">Jour suivant ▶</button>':'');
  box.append(end);
  $('#foot').innerHTML='Source : Sefaria (sefaria.org). '+esc([P.lic,P.hlic].filter(Boolean).join(' · '))+'<br>Le texte est reproduit tel quel, sans suppression de signes. Découpage : calendrier Dirshu.';
  window.scrollTo(0,0);
}
function dSaveCur(){if(DS.e)jset(KP('cur'),{n:DS.e.n})}
function dRead(adv){
  const e=DS.e;if(!e)return;const L=dLast();
  if(L&&L.n>=e.n){toast('Déjà lu');if(adv)dStep(1);return}
  jset(KP('last'),{n:e.n,d:dIso(new Date()),ref:e.ref});DS.last=dLast();
  toast('✔ Lu : '+dRefFr(e));
  const i=DDAYS.indexOf(e);
  if(adv&&i<DDAYS.length-1){DS.e=DDAYS[i+1];dDraw()}else dDraw();
}
function dUnread(){
  const e=DS.e;if(!e)return;const p=DDAYS.find(x=>x.n===e.n-1);
  if(p)jset(KP('last'),{n:p.n,d:dIso(new Date()),ref:p.ref});else localStorage.removeItem(KP('last'));
  toast('Progression ramenée avant ce jour');dDraw();
}
/* ---------- Calendrier ---------- */
function dCalendar(){
  scr('Calendrier DIRSHU','dcal');gc('dirshu-calendrier');
  $('#m').innerHTML='<div id="msg">Chargement du calendrier…</div>';
  dLoad().then(()=>{
    if(SCREEN!=='dcal')return;
    if(DERR){$('#m').innerHTML='<div id="msg">Calendrier indisponible : '+esc(DERR)+'<br><button class="spi" onclick="DLOAD=null;dCalendar()">Réessayer</button></div>';return}
    const months=[...new Set(DDAYS.map(e=>e.date.slice(0,7)))],td=dTodayE();
    if(!DCALM||!months.includes(DCALM))DCALM=months.includes(td.e.date.slice(0,7))?td.e.date.slice(0,7):months[0];
    $('#m').innerHTML='<div class="nth" style="margin-top:10px"><small>'+esc(dStatus().t)+'</small></div>'
      +'<select id="dmo" onchange="DCALM=this.value;dCalList()" style="width:100%;margin:8px 0;padding:8px;font-size:1rem">'+months.map(m=>'<option value="'+m+'"'+(m==DCALM?' selected':'')+'>'+esc(dFrDate(m+'-01',{month:'long',year:'numeric'}))+'</option>').join('')+'</select><div id="dlist"></div>'
      +'<div id="dfoot" class="trl" style="text-align:center;margin:10px 0">Années conservées : '+esc(DYEARS.map(y=>y.id).join(', '))+' · les vendredis et chabbatot sont des jours de révision (pas de nouveau passage).</div>';
    dCalList();
  });
}
function dCalList(){
  const L=dLast(),td=dTodayE(),t=dIso(new Date());
  $('#dlist').innerHTML=DDAYS.filter(e=>e.date.slice(0,7)==DCALM).map(e=>{
    const rd=L&&e.n<=L.n,isT=td.exact&&td.e===e;
    return '<button class="spi dr'+(rd?' rd':'')+(isT?' td':'')+'" onclick="go(dOpenN,'+e.n+')"><span>'+esc(dFrDate(e.date,{weekday:'short',day:'numeric'}))+' <small>'+esc(e.hebreu)+'</small></span><span>'+(rd?'✔ ':'')+esc(e.ref)+'</span></button>';
  }).join('');
}
