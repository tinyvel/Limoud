/* Limoud – pilier MICHNA BEROURA (identifiant interne : « michna-beroura » ; préfixes : mb… / MB_…).
   Pour l'instant : le programme d'étude quotidien Dirshu (Daf HaYomi B'Halacha) ; la navigation libre (volume, siman, se'if) viendra ensuite.
   Calendrier : dirshu/dirshu_manifest.json + un fichier par année (dirshu_mishnah_berurah_XXXX.json).
   Chaque jour d'étude porte un numéro n continu d'une année à l'autre : la progression de l'utilisateur est son dernier n lu,
   ce qui permet aux retardataires de poursuivre leur cycle à cheval sur deux années. */
const MB_DIR='dirshu/',MB_SA='Shulchan Arukh, Orach Chayim',MB_MB='Mishnah Berurah';
const MB_TXT_SRC='<h3>Les textes</h3><p><b>Choulhan Aroukh, Orah ’Haïm</b> et <b>Michna Beroura</b> : <a href="https://www.sefaria.org" target="_blank" rel="noopener">Sefaria</a> (sefaria.org), selon les licences indiquées au bas de chaque page. Les paragraphes de la Michna Beroura affichés pour un jour sont ceux que Sefaria relie aux se’ifim du Choulhan Aroukh du programme.</p><h3>Calendrier</h3><p>Programme quotidien Dirshu (Daf HaYomi B’Halacha), calendrier de la diaspora : données de Hebcal établies d’après le luach Dirshu. Les vendredis et chabbatot (révision, « Chazarah ») ne comportent pas de nouveau passage.</p><h3>Traductions</h3><p>Anglais de Sefaria quand il existe ; français généré automatiquement à partir de l’anglais ou de l’hébreu, toujours signalé « à vérifier ».</p>';
const MB_TXT_AVT='<p><b>Fidélité au texte</b> : l’appli n’enlève aucun signe du texte original.</p><p><b>Traductions automatiques</b> : elles peuvent comporter des erreurs ; elles sont signalées « à vérifier ».</p><p><b>Halakha</b> : l’étude quotidienne ne remplace ni un maître ni la consultation d’un rav pour une décision pratique.</p><p><b>Programme</b> : le découpage suit le calendrier Dirshu ; il peut différer de quelques lignes de la page de l’édition imprimée.</p>';
const MB_OBJ_DEF='- Suivre l’étude quotidienne de la Michna Beroura selon le calendrier Dirshu\n- Retrouver à tout moment le passage du jour, ou celui où l’on en est resté\n- Permettre aux retardataires de poursuivre leur cycle, d’une année à l’autre\n- Enregistrer questions et réflexions personnelles\n- Rendre accessibles les textes par des traductions disponibles ou automatiques';
const MB_ATO_DEF='- Le passage du jour (Choulhan Aroukh puis Michna Beroura), tiré de Sefaria\n- Retard / à jour affiché dès l’accueil du module\n- « ✔ Lu » : un appui enregistre votre progression et ouvre le jour suivant\n- Calendrier mois par mois pour rattraper ou revoir un jour\n- Notes personnelles sur chaque paragraphe, exportables avec les autres notes';
const MB_RE_SA=/^Shulchan Arukh, Orach Chayim (\d+):(\d+)$/,MB_RE_MB=/^Mishnah Berurah (\d+):(\d+)$/;
const mbLbl=id=>{let m=id.match(MB_RE_MB);if(m)return 'Michna Beroura '+m[1]+':'+m[2];m=id.match(MB_RE_SA);return m?'Choulhan Aroukh, Orah ’Haïm '+m[1]+':'+m[2]:id};
PILS['michna-beroura']={
  id:'michna-beroura',name:'Michna Beroura',title:'MICHNA BEROURA',tag:'Programme Dirshu · étude quotidienne',cover:'img/michna-beroura_cover.svg',
  frn:{},catDef:'',defSel:[],seed:[],
  comFile:'commentateurs-michna-beroura.txt',lexFile:'lexique-michna-beroura.txt',objFile:'objectifs-michna-beroura.txt',atoFile:'atouts-michna-beroura.txt',
  src:MB_TXT_SRC,avt:MB_TXT_AVT,objDef:MB_OBJ_DEF,atoDef:MB_ATO_DEF,
  screen:'michna-beroura',bar:()=>mbBar(),redraw:()=>mbDraw(),showEntry:()=>showMbEntry(),
  refFr:mbLbl,
  noteKey:n=>'n:'+((MB_S.ids||[])[n]||''),
  noteOrder:id=>{let m=id.match(MB_RE_SA);if(m)return {b:100,p:+m[1],v:+m[2]};m=id.match(MB_RE_MB);return m?{b:100,p:+m[1],v:1000+ +m[2]}:null}
};
/* ---------- État et calendrier ---------- */
let MB_DAYS=[],MB_YEARS=[],MB_MAN=null,MB_LOAD=null,MB_ERR='',MB_S={e:null,ids:[],last:null},MB_TOK=0,MB_CALM='';
const mbIso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const mbFrDate=(iso,o)=>new Date(iso+'T12:00:00').toLocaleDateString('fr-FR',o||{weekday:'long',day:'numeric',month:'long'});
const mbRefFr=e=>(e.siman_debut!=e.siman_fin?'Simanim ':'Siman ')+e.ref;
const mbLast=()=>jget(KP('last'),null);
/* Règle de conservation : on garde l'année précédente (retardataires), l'année en cours et la suivante ;
   l'année X est effacée le jour où commence l'année X+2. */
function mbKeep(man,today){
  const A=man.annees.slice().sort((a,b)=>a.debut<b.debut?-1:1);
  let cur=-1;A.forEach((y,i)=>{if(y.debut<=today)cur=i});if(cur<0)cur=0;
  const keep=[],purge=[];
  A.forEach((y,i)=>{
    const y2=A[i+2],gone=(y2&&y2.debut<=today)||(y.purge_a_partir_du&&y.purge_a_partir_du<=today);
    if(gone)purge.push(y);else if(i<=cur+1)keep.push(y);
  });
  return {keep,purge};
}
async function mbPurge(ys){
  try{const c=await caches.open('limoud-v1');for(const y of ys){for(const k of await c.keys())if(k.url.indexOf('/'+MB_DIR+y.fichier)>=0)await c.delete(k)}}catch(e){}
}
function mbLoad(){
  if(MB_LOAD)return MB_LOAD;
  return MB_LOAD=(async()=>{
    MB_ERR='';MB_DAYS=[];
    try{
      MB_MAN=await j(MB_DIR+'dirshu_manifest.json');
      const {keep,purge}=mbKeep(MB_MAN,mbIso(new Date()));
      if(purge.length)mbPurge(purge);
      const Y=await Promise.all(keep.map(y=>j(MB_DIR+y.fichier).then(d=>({y,d}))));
      MB_YEARS=Y.map(x=>x.y);
      Y.forEach(x=>x.d.jours.forEach(e=>{e.an=x.y.id;MB_DAYS.push(e)}));
      MB_DAYS.sort((a,b)=>a.n-b.n);
      if(!MB_DAYS.length)throw new Error('calendrier vide');
    }catch(e){MB_ERR=e&&e.message||'calendrier indisponible';MB_LOAD=null}
  })();
}
/* Jour d'étude correspondant à aujourd'hui (le dernier passé si aujourd'hui est un jour de révision) */
function mbTodayE(){
  const t=mbIso(new Date());let r=null;
  for(const e of MB_DAYS){if(e.date===t)return {e,exact:true};if(e.date<t)r=e}
  return r?{e:r,exact:false}:{e:MB_DAYS[0],exact:false,before:true};
}
/* Où reprendre : le jour qui suit le dernier lu ; sans historique, le passage du jour */
function mbNext(){
  const L=mbLast(),td=mbTodayE();
  if(!MB_DAYS.length)return {e:null,why:'none'};
  if(!L)return {e:td.e,why:'start'};
  const e=MB_DAYS.find(x=>x.n===L.n+1);
  if(e)return {e,why:'next'};
  if(L.n>=MB_DAYS[MB_DAYS.length-1].n)return {e:MB_DAYS[MB_DAYS.length-1],why:'end'};
  return {e:MB_DAYS[0],why:'purged'};
}
function mbStatus(){
  const L=mbLast(),tn=mbTodayE().e.n;
  if(!L)return {t:'Pas encore commencé · passage du jour : '+mbRefFr(mbTodayE().e),late:0};
  if(L.n>=tn)return {t:'✔ À jour (dernier lu : '+L.ref+')',late:0};
  const k=tn-L.n;return {t:'⏳ Retard de '+k+' jour'+(k>1?'s':'')+' d’étude · dernier lu : '+L.ref,late:k};
}
/* ---------- Écran d'accueil du pilier ---------- */
function mbEntrySub(){
  if(MB_ERR)return 'Calendrier indisponible (connexion ?)';
  if(!MB_DAYS.length)return 'Chargement du calendrier…';
  const n=mbNext(),s=mbStatus();
  if(n.why=='purged')return 'Votre dernier passage n’est plus dans le calendrier conservé';
  return s.t;
}
function showMbEntry(){
  scr('Version '+VERSION,'');gc('michna-beroura');
  $('#m').innerHTML='<button class="spl" onclick="go(mbOpenNext)" aria-label="Entrer"><img src="img/michna-beroura_cover.svg" width="600" height="800" alt="Michna Beroura"></button><div class="spt">Touchez l’image pour entrer</div><div class="spt" id="dwk">'+esc(mbEntrySub())+'</div>'
    +'<button class="spi" onclick="go(mbOpenToday)">📖 Passage du jour</button><button class="spi" onclick="go(mbCalendar)">📅 Calendrier</button><button class="spi" onclick="go(showInfos)">ℹ️ Crédits, infos, réglages</button>';
  mbLoad().then(()=>{const w=$('#dwk');if(w&&SCREEN==='')w.textContent=mbEntrySub()});
}
/* ---------- Lecture ---------- */
function mbShell(){scr('Version '+VERSION,'michna-beroura');$('#m').innerHTML='<div id="bar"></div><div id="dafc"></div><div id="foot"></div>'}
function mbReturn(){mbShell();mbDraw()}
async function mbOpenWith(pick){
  scr('Version '+VERSION,'michna-beroura');$('#m').innerHTML='<div id="msg">Chargement du calendrier…</div>';
  await mbLoad();
  if(MB_ERR){$('#m').innerHTML='<div id="msg">Calendrier indisponible : '+esc(MB_ERR)+'<br>Vérifiez la connexion internet.<br><button class="spi" onclick="mbRetry()">Réessayer</button></div>';return}
  const r=pick();mbStart(r.e,r.why);
}
function mbRetry(){MB_LOAD=null;mbOpenWith(mbNext)}
const mbOpenNext=()=>mbOpenWith(mbNext);
const mbOpenToday=()=>mbOpenWith(()=>({e:mbTodayE().e,why:'today'}));
const mbOpenN=n=>mbOpenWith(()=>({e:MB_DAYS.find(x=>x.n===n)||MB_DAYS[0],why:'pick'}));
function mbStart(e,why){
  MB_S={e,ids:[],last:mbLast()};mbShell();CURF=mbReturn;gc('etude-michna-beroura');
  if(why=='purged')toast('Votre dernier passage n’est plus conservé : reprise au début du calendrier');
  if(why=='end')toast('Vous avez terminé le calendrier disponible');
  mbDraw();
}
function mbStep(d){
  const i=MB_DAYS.indexOf(MB_S.e),e=MB_DAYS[i+d];if(!e)return;MB_S.e=e;mbDraw();
}
function mbBar(){
  const e=MB_S.e;if(!e)return '';
  const L=mbLast(),read=L&&e.n<=L.n,i=MB_DAYS.indexOf(e),td=mbTodayE();
  const sub=mbFrDate(e.date,{weekday:'long',day:'numeric',month:'long'})+' · '+esc(e.hebreu)+' · Daf '+e.daf+e.cote+(td.exact&&td.e===e?' · aujourd’hui':'');
  return '<div class="br" id="prow"><button class="nv" onclick="mbStep(-1)" aria-label="Jour précédent"'+(i<=0?' disabled':'')+'>◀</button><button id="ref" onclick="go(mbCalendar)">'+esc(mbRefFr(e))+'</button><button class="nv" onclick="mbStep(1)" aria-label="Jour suivant"'+(i<0||i>=MB_DAYS.length-1?' disabled':'')+'>▶</button></div>'
   +'<div class="dsub">'+sub+'</div>'
   +'<div class="br" id="trow"><button onclick="go(mbCalendar)" aria-label="Calendrier">📅</button><button onclick="go(showNotes)" aria-label="Mes notes">📝</button><button onclick="go(showInfos)" aria-label="Infos">ℹ️</button>'
   +'<button id="fl" onclick="toggleLang()" aria-label="Langue des traductions"><span class="'+(LANG=='fr'?'on':'')+'">🇫🇷</span><span class="'+(LANG=='en'?'on':'')+'">🇬🇧</span></button>'
   +'<button class="zb" onclick="zoomToggle()" aria-label="Taille du texte"><img src="img/zoom.png" width="26" height="26" alt=""></button>'
   +'<button id="dlu" class="'+(read?'on':'')+'" onclick="mbRead(true)">'+(read?'✔ Lu':'Marquer lu')+'</button></div>';
}
const mbFlat=x=>[].concat(x||[]).flat(9).join(' ');
const mbXC={};
const dget=n=>mbXC[n]||(mbXC[n]=j(API+'texts/'+encodeURIComponent(n)+'?context=0&commentary=0&pad=0').then(d=>({he:[].concat(d.he||[]),en:[].concat(d.text||[]),v:d.versionTitle||'',hv:d.heVersionTitle||'',lic:d.license||'',hlic:d.heLicense||''})).catch(x=>{delete mbXC[n];throw x}));
const mbLinks=r=>j(API+'links/'+encodeURIComponent(r)+'?with_text=0');
const mbPC={};
/* Le passage d'un jour : se’ifim du Choulhan Aroukh, puis paragraphes de la Michna Beroura que Sefaria relie à ces se’ifim */
async function mbPassage(e){
  if(mbPC[e.n])return mbPC[e.n];
  const P={parts:[],lic:'',hlic:''};
  for(let s=e.siman_debut;s<=e.siman_fin;s++){
    const whole=await dget(MB_SA+' '+s),len=Math.max(whole.he.length,whole.en.length);
    const a=s==e.siman_debut?(e.seif_debut||1):1,b=s==e.siman_fin?(e.seif_fin||len):len;
    if(!P.lic&&whole.v)P.lic='Anglais : '+whole.v+(whole.lic?' ('+whole.lic+')':'');
    if(!P.hlic&&whole.hv)P.hlic='Texte : '+whole.hv+(whole.hlic?' ('+whole.hlic+')':'');
    const sa=[];for(let k=a;k<=b;k++)sa.push({id:MB_SA+' '+s+':'+k,lab:s+':'+k,he:mbFlat(whole.he[k-1]),en:mbFlat(whole.en[k-1])});
    let mb=[],mbErr=false;
    try{
      const L=await mbLinks(MB_SA+' '+s+':'+(a==b?a:a+'-'+b));let lo=1e9,hi=0;
      (Array.isArray(L)?L:[]).forEach(l=>{const m=String(l.ref||'').match(/^Mishnah Berurah (\d+):(\d+)(?:-(\d+))?$/);if(m&&+m[1]==s){lo=Math.min(lo,+m[2]);hi=Math.max(hi,+(m[3]||m[2]))}});
      if(hi){
        const t=await dget(MB_MB+' '+s+':'+lo+(hi>lo?'-'+hi:''));
        if(!P.hlic&&t.hv)P.hlic='Texte : '+t.hv+(t.hlic?' ('+t.hlic+')':'');
        const N=Math.max(t.he.length,t.en.length);
        for(let q=0;q<N;q++)mb.push({id:MB_MB+' '+s+':'+(lo+q),lab:s+':'+(lo+q),he:mbFlat(t.he[q]),en:mbFlat(t.en[q])});
      }
    }catch(x){mbErr=true}
    P.parts.push({s,sa,mb,mbErr});
  }
  return mbPC[e.n]=P;
}
async function mbDraw(){
  const tok=++MB_TOK,box=$('#dafc');if(!box)return;
  if($('#bar'))$('#bar').innerHTML=mbBar();
  const e=MB_S.e;if(!e){box.innerHTML='<div id="msg">Aucun passage.</div>';return}
  mbSaveCur();
  box.innerHTML='<div id="msg">Chargement du passage…</div>';
  TRD={};OPEN={};CN={};MB_S.ids=[];
  let P;
  try{P=await mbPassage(e)}catch(x){if(tok!=MB_TOK)return;box.innerHTML='<div id="msg">Texte indisponible (connexion ?).<br><button class="spi" onclick="mbDraw()">Réessayer</button></div>';return}
  if(tok!=MB_TOK)return;
  const s=store(),frag=document.createDocumentFragment();let N=0;
  const card=o=>{
    N++;const n=N;MB_S.ids[n]=o.id;const nk='n:'+o.id;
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
  await LEXRDY;if(tok!=MB_TOK)return;
  box.innerHTML='';box.append(frag);box.querySelectorAll('.blk').forEach(markAbbr);
  const L=mbLast(),read=L&&e.n<=L.n,i=MB_DAYS.indexOf(e),last=i>=MB_DAYS.length-1;
  const end=document.createElement('div');end.id='dend';
  end.innerHTML=(read?'<div class="trl" style="text-align:center">✔ Déjà lu</div><button class="spi" onclick="mbUnread()">↩ Reprendre ma progression à ce jour</button>':'<button class="spi" onclick="mbRead(false)">✔ Lu</button><button class="spi" onclick="mbRead(true)">✔ Lu et passer au jour suivant</button>')
    +(read&&!last?'<button class="spi" onclick="mbStep(1)">Jour suivant ▶</button>':'');
  box.append(end);
  $('#foot').innerHTML='Source : Sefaria (sefaria.org). '+esc([P.lic,P.hlic].filter(Boolean).join(' · '))+'<br>Le texte est reproduit tel quel, sans suppression de signes. Découpage : calendrier Dirshu.';
  window.scrollTo(0,0);
}
function mbSaveCur(){if(MB_S.e)jset(KP('cur'),{n:MB_S.e.n})}
function mbRead(adv){
  const e=MB_S.e;if(!e)return;const L=mbLast();
  if(L&&L.n>=e.n){toast('Déjà lu');if(adv)mbStep(1);return}
  jset(KP('last'),{n:e.n,d:mbIso(new Date()),ref:e.ref});MB_S.last=mbLast();
  toast('✔ Lu : '+mbRefFr(e));
  const i=MB_DAYS.indexOf(e);
  if(adv&&i<MB_DAYS.length-1){MB_S.e=MB_DAYS[i+1];mbDraw()}else mbDraw();
}
function mbUnread(){
  const e=MB_S.e;if(!e)return;const p=MB_DAYS.find(x=>x.n===e.n-1);
  if(p)jset(KP('last'),{n:p.n,d:mbIso(new Date()),ref:p.ref});else localStorage.removeItem(KP('last'));
  toast('Progression ramenée avant ce jour');mbDraw();
}
/* ---------- Calendrier ---------- */
function mbCalendar(){
  scr('Calendrier DIRSHU','mbcal');gc('dirshu-calendrier');
  $('#m').innerHTML='<div id="msg">Chargement du calendrier…</div>';
  mbLoad().then(()=>{
    if(SCREEN!=='mbcal')return;
    if(MB_ERR){$('#m').innerHTML='<div id="msg">Calendrier indisponible : '+esc(MB_ERR)+'<br><button class="spi" onclick="MB_LOAD=null;mbCalendar()">Réessayer</button></div>';return}
    const months=[...new Set(MB_DAYS.map(e=>e.date.slice(0,7)))],td=mbTodayE();
    if(!MB_CALM||!months.includes(MB_CALM))MB_CALM=months.includes(td.e.date.slice(0,7))?td.e.date.slice(0,7):months[0];
    $('#m').innerHTML='<div class="nth" style="margin-top:10px"><small>'+esc(mbStatus().t)+'</small></div>'
      +'<select id="dmo" onchange="MB_CALM=this.value;mbCalList()" style="width:100%;margin:8px 0;padding:8px;font-size:1rem">'+months.map(m=>'<option value="'+m+'"'+(m==MB_CALM?' selected':'')+'>'+esc(mbFrDate(m+'-01',{month:'long',year:'numeric'}))+'</option>').join('')+'</select><div id="dlist"></div>'
      +'<div id="dfoot" class="trl" style="text-align:center;margin:10px 0">Années conservées : '+esc(MB_YEARS.map(y=>y.id).join(', '))+' · les vendredis et chabbatot sont des jours de révision (pas de nouveau passage).</div>';
    mbCalList();
  });
}
function mbCalList(){
  const L=mbLast(),td=mbTodayE(),t=mbIso(new Date());
  $('#dlist').innerHTML=MB_DAYS.filter(e=>e.date.slice(0,7)==MB_CALM).map(e=>{
    const rd=L&&e.n<=L.n,isT=td.exact&&td.e===e;
    return '<button class="spi dr'+(rd?' rd':'')+(isT?' td':'')+'" onclick="go(mbOpenN,'+e.n+')"><span>'+esc(mbFrDate(e.date,{weekday:'short',day:'numeric'}))+' <small>'+esc(e.hebreu)+'</small></span><span>'+(rd?'✔ ':'')+esc(e.ref)+'</span></button>';
  }).join('');
}
