/* Limoud – pilier MICHNA BEROURA (identifiant interne : « michna-beroura » ; préfixes : mb… / MB_…).
   Deux modes : le programme d'étude quotidien Dirshu (Daf HaYomi B'Halacha) et, depuis la v0.16, la navigation libre (volume → siman → se'if ; fonctions mbVolumes, mbVolume, mbFreeOpen… en fin de fichier).
   Calendrier : dirshu/dirshu_manifest.json + un fichier par année (dirshu_mishnah_berurah_XXXX.json).
   Chaque jour d'étude porte un numéro n continu d'une année à l'autre : la progression de l'utilisateur est son dernier n lu,
   ce qui permet aux retardataires de poursuivre leur cycle à cheval sur deux années. */
const MB_DIR='dirshu/',MB_SA='Shulchan Arukh, Orach Chayim',MB_MB='Mishnah Berurah';
const MB_TXT_SRC='<h3>Les textes</h3><p><b>Choulhan Aroukh, Orah ’Haïm</b> et <b>Michna Beroura</b> : <a href="https://www.sefaria.org" target="_blank" rel="noopener">Sefaria</a> (sefaria.org), selon les licences indiquées au bas de chaque page. Les paragraphes de la Michna Beroura affichés pour un jour sont ceux que Sefaria relie aux se’ifim du Choulhan Aroukh du programme.</p><h3>Navigation libre</h3><p>Les six volumes suivent la répartition classique de l’œuvre (indicative : elle peut varier de quelques simanim selon l’édition). Dans chaque siman, les paragraphes de la Michna Beroura sont placés sous le se’if du Choulhan Aroukh auquel Sefaria les relie ; ceux qu’elle ne rattache à aucun se’if figurent en fin de siman. Les repères (א) (ב)… visibles dans le texte du Choulhan Aroukh sont ceux que Sefaria y a placés : un appui renvoie au se’if katan correspondant (numérotation continue sur tout le siman).</p><h3>Calendrier</h3><p>Programme quotidien Dirshu (Daf HaYomi B’Halacha), calendrier de la diaspora : données de Hebcal établies d’après le luach Dirshu. Les vendredis et chabbatot (révision, « Chazarah ») ne comportent pas de nouveau passage.</p><h3>Traductions</h3><p>Anglais de Sefaria quand il existe ; français généré automatiquement à partir de l’anglais ou de l’hébreu, toujours signalé « à vérifier ».</p>';
const MB_TXT_AVT='<p><b>Fidélité au texte</b> : l’appli n’enlève aucun signe du texte original.</p><p><b>Traductions automatiques</b> : elles peuvent comporter des erreurs ; elles sont signalées « à vérifier ».</p><p><b>Halakha</b> : l’étude quotidienne ne remplace ni un maître ni la consultation d’un rav pour une décision pratique.</p><p><b>Navigation libre</b> : le rattachement des se’ifim ketanim aux se’ifim (repères (א) (ב)… et liens) est celui de Sefaria ; il peut être imparfait ou absent sur certains simanim.</p><p><b>Programme</b> : le découpage suit le calendrier Dirshu ; il peut différer de quelques lignes de la page de l’édition imprimée.</p>';
const MB_OBJ_DEF='- Suivre l’étude quotidienne de la Michna Beroura selon le calendrier Dirshu\n- Parcourir librement l’œuvre : volume, siman, se’if\n- Retrouver à tout moment le passage du jour, ou celui où l’on en est resté\n- Permettre aux retardataires de poursuivre leur cycle, d’une année à l’autre\n- Enregistrer questions et réflexions personnelles\n- Rendre accessibles les textes par des traductions disponibles ou automatiques';
const MB_ATO_DEF='- Le passage du jour (Choulhan Aroukh puis Michna Beroura), tiré de Sefaria\n- Navigation libre : six volumes, les 697 simanim, saut direct à un se’if, reprise là où l’on s’est arrêté\n- Retard / à jour affiché dès l’accueil du module\n- « ✔ Lu » : un appui enregistre votre progression et ouvre le jour suivant\n- Calendrier mois par mois pour rattraper ou revoir un jour\n- Notes personnelles sur chaque paragraphe, exportables avec les autres notes';
const MB_RE_SA=/^Shulchan Arukh, Orach Chayim (\d+):(\d+)$/,MB_RE_MB=/^Mishnah Berurah (\d+):(\d+)$/;
const mbLbl=id=>{let m=id.match(MB_RE_MB);if(m)return 'Michna Beroura '+m[1]+':'+m[2];m=id.match(MB_RE_SA);return m?'Choulhan Aroukh, Orah ’Haïm '+m[1]+':'+m[2]:id};
PILS['michna-beroura']={
  id:'michna-beroura',name:'Michna Beroura',title:'MICHNA BEROURA',tag:'Étude libre · programme Dirshu',cover:'img/michna-beroura_cover.svg',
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
    +'<button class="spi" onclick="go(mbOpenToday)">📖 Passage du jour</button><button class="spi" onclick="go(mbVolumes)">📚 Navigation libre</button><button class="spi" onclick="go(mbCalendar)">📅 Calendrier</button><button class="spi" onclick="go(showInfos)">ℹ️ Crédits, infos, réglages</button>';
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
  if(MB_S.free)return mbFreeBar();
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
/* Une carte de paragraphe (texte hébreu, ✒️ note, voyelles, traduction à la demande) ; extra = classe CSS facultative */
function mbMakeCard(){
  const s=store();let N=0;
  return (o,extra)=>{
    N++;const n=N;MB_S.ids[n]=o.id;const nk='n:'+o.id;
    TRD['g'+n]=[{he:String(o.he||'').replace(MB_KRE,''),en:o.en}];
    const c=document.createElement('div');c.className='v'+(extra?' '+extra:'');c.id='s'+n;c.dataset.id=o.id;
    c.innerHTML='<div class="vh"><span><b class="tap" onclick="tgl(\'g\','+n+')">'+esc(o.lab)+'</b></span><span>'+(o.back?'<button class="vb" onclick="mbKBack('+o.back+')" aria-label="Revenir au se’if '+o.back+'">↑ '+o.back+'</button>':'')+'<button class="'+(s[nk]?'on':'')+'" data-nk="'+esc(nk)+'" onclick="toggleNote('+n+')" aria-label="Ma note">✒️</button><button class="vb" onclick="vocP(this,'+n+')" aria-label="Voyelles">אָ</button></span></div>'
      +'<div class="blk he">'+mbKTok(clean(o.he))+'</div><div class="tr" id="tr-g'+n+'"></div>';
    return c;
  };
}
async function mbDraw(){
  if(MB_S.free)return mbFreeDraw();
  const tok=++MB_TOK,box=$('#dafc');if(!box)return;
  if($('#bar'))$('#bar').innerHTML=mbBar();
  const e=MB_S.e;if(!e){box.innerHTML='<div id="msg">Aucun passage.</div>';return}
  mbSaveCur();
  box.innerHTML='<div id="msg">Chargement du passage…</div>';
  TRD={};OPEN={};CN={};MB_S.ids=[];
  let P;
  try{P=await mbPassage(e)}catch(x){if(tok!=MB_TOK)return;box.innerHTML='<div id="msg">Texte indisponible (connexion ?).<br><button class="spi" onclick="mbDraw()">Réessayer</button></div>';return}
  if(tok!=MB_TOK)return;
  const frag=document.createDocumentFragment(),card=mbMakeCard();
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

/* ---------- Navigation libre : volume → siman → se'if (v0.16) ---------- */
const MB_MAXS=697;
/* Répartition classique en six volumes (indicative : elle peut varier de quelques simanim selon l'édition) */
const MB_VOLS=[
  {n:1,a:1,b:127,he:'חלק א',th:'Lever du matin, tsitsit, tefilin, bénédictions du matin, Chema, Amida'},
  {n:2,a:128,b:241,he:'חלק ב',th:'Birkat cohanim, lecture de la Torah, fin de l’office, synagogue, repas, Min’ha, Arvit'},
  {n:3,a:242,b:344,he:'חלק ג',th:'Chabbat'},
  {n:4,a:345,b:428,he:'חלק ד',th:'Érouvin, déplacements, Roch Hodech'},
  {n:5,a:429,b:529,he:'חלק ה',th:'Pessah, Omer, Chavouot, Yom Tov'},
  {n:6,a:530,b:697,he:'חלק ו',th:'Hol Hamoed, Tich’a BeAv, jeûnes, Roch Hachana, Kippour, Soukkot, Hanouka, Pourim'}
];
const mbVolOf=s=>MB_VOLS.find(v=>s>=v.a&&s<=v.b)||MB_VOLS[0];
function heNum(n){
  n=+n;if(!(n>0))return '';
  let s='';while(n>=400){s+='ת';n-=400}
  [[300,'ש'],[200,'ר'],[100,'ק']].forEach(([v,l])=>{if(n>=v){s+=l;n-=v}});
  if(n==15){s+='טו';n=0}else if(n==16){s+='טז';n=0}
  [[90,'צ'],[80,'פ'],[70,'ע'],[60,'ס'],[50,'נ'],[40,'מ'],[30,'ל'],[20,'כ'],[10,'י'],[9,'ט'],[8,'ח'],[7,'ז'],[6,'ו'],[5,'ה'],[4,'ד'],[3,'ג'],[2,'ב'],[1,'א']].forEach(([v,l])=>{if(n>=v){s+=l;n-=v}});
  return s.length==1?s+'׳':s.slice(0,-1)+'״'+s.slice(-1);
}
/* Écran 1 : les six volumes (+ accès direct à un siman) */
function mbVolumes(){
  scr('Navigation libre','mbvol');gc('michna-beroura-libre');
  const fr=jget(KP('free'),null);
  $('#m').innerHTML=(fr&&fr.s?'<button class="spi" onclick="go(mbFreeOpen,'+(+fr.s)+')">↩ Reprendre : siman '+(+fr.s)+'</button>':'')
    +'<div class="mbgo"><input id="mbgi" type="number" inputmode="numeric" min="1" max="'+MB_MAXS+'" placeholder="Aller au siman (1–'+MB_MAXS+')" onkeydown="if(event.key==\'Enter\')mbGoInput()"><button class="spi" onclick="mbGoInput()">Aller</button></div>'
    +MB_VOLS.map(v=>'<button class="spi pr" onclick="go(mbVolume,'+v.n+')"><span class="pn"><b>Volume '+v.n+'</b><span class="blk">'+v.he+'</span></span><small>Simanim '+v.a+'–'+v.b+' · '+esc(v.th)+'</small></button>').join('')
    +'<div class="trl" style="text-align:center;margin:12px 0">Répartition classique en six volumes ; elle peut différer de quelques simanim selon l’édition.</div>';
}
function mbGoInput(){
  const v=parseInt(($('#mbgi')||{}).value,10);
  if(!(v>=1&&v<=MB_MAXS)){toast('Indiquez un siman entre 1 et '+MB_MAXS);return}
  go(mbFreeOpen,v);
}
/* Écran 2 : les simanim d'un volume */
function mbVolume(n){
  const v=MB_VOLS.find(x=>x.n===+n)||MB_VOLS[0],fr=jget(KP('free'),null),cur=fr&&fr.s,b=[];
  scr('Volume '+v.n+' · simanim '+v.a+'–'+v.b,'mbvs');gc('michna-beroura-libre');
  for(let s=v.a;s<=v.b;s++)b.push('<button'+(s===cur?' class="on"':'')+' onclick="go(mbFreeOpen,'+s+')"><b>'+s+'</b><small class="blk">'+heNum(s)+'</small></button>');
  $('#m').innerHTML='<div class="trl" style="text-align:center;margin:10px 0"><span class="blk" style="font-size:1.1rem">'+v.he+'</span> · '+esc(v.th)+'</div><div class="mbg">'+b.join('')+'</div>';
}
/* Écran 3 : un siman (se'ifim du Choulhan Aroukh, chacun suivi des paragraphes de la Michna Beroura qui s'y rattachent) */
function mbFreeOpen(s){
  s=Math.max(1,Math.min(MB_MAXS,parseInt(s,10)||1));
  MB_S={e:null,free:{s,sc:0},ids:[],last:mbLast()};
  mbShell();CURF=mbReturn;gc('etude-libre-michna-beroura');mbDraw();
}
function mbFreeStep(d){
  const f=MB_S.free;if(!f)return;const s=f.s+d;if(s<1||s>MB_MAXS)return;
  MB_S.free={s,sc:0};mbDraw();
}
function mbFreeBar(){
  const f=MB_S.free;if(!f)return '';const s=f.s,v=mbVolOf(s);
  return '<div class="br" id="prow"><button class="nv" onclick="mbFreeStep(-1)" aria-label="Siman précédent"'+(s<=1?' disabled':'')+'>◀</button><button id="ref" onclick="go(mbVolume,'+v.n+')">Siman '+s+' · '+heNum(s)+'</button><button class="nv" onclick="mbFreeStep(1)" aria-label="Siman suivant"'+(s>=MB_MAXS?' disabled':'')+'>▶</button></div>'
   +'<div class="dsub">Volume '+v.n+' · '+v.he+(f.sc?' · '+f.sc+' se’if'+(f.sc>1?'im':''):'')+'</div>'
   +(f.title&&f.title.he?'<div class="mbt"><b class="blk tap" onclick="tgl(\'t\',0)" aria-label="Traduire le titre">🌐 '+clean(f.title.he)+'</b><div class="tr" id="tr-t0"></div></div>':'')
   +'<div class="br" id="trow"><button onclick="go(mbVolumes)" aria-label="Volumes">📚</button><button id="cmb" onclick="mbSeifPick()"'+(f.sc?'':' disabled')+'>Se’if ▾</button><button onclick="go(showNotes)" aria-label="Mes notes">📝</button><button onclick="go(showInfos)" aria-label="Infos">ℹ️</button>'
   +'<button id="fl" onclick="toggleLang()" aria-label="Langue des traductions"><span class="'+(LANG=='fr'?'on':'')+'">🇫🇷</span><span class="'+(LANG=='en'?'on':'')+'">🇬🇧</span></button>'
   +'<button class="zb" onclick="zoomToggle()" aria-label="Taille du texte"><img src="img/zoom.png" width="26" height="26" alt=""></button></div>';
}
/* Texte d'un siman : Choulhan Aroukh (se'ifim) + Michna Beroura (paragraphes), rattachés grâce aux liens de Sefaria */
const mbFC={};
function mbSiman(s){return mbFC[s]||(mbFC[s]=mbSimanLoad(s).catch(x=>{delete mbFC[s];throw x}))}
/* Repères (א) (ב)… : Sefaria place dans le texte du Choulhan Aroukh des balises invisibles <i data-commentator="Mishnah Berurah" data-label="א">.
   On les transforme en repères visibles et cliquables ; chaque lettre = numéro du se'if katan (la numérotation continue sur tout le siman). */
const MB_KRE=/\uE000(\d+):([^\uE001]*)\uE001/g;
const MB_GV={'א':1,'ב':2,'ג':3,'ד':4,'ה':5,'ו':6,'ז':7,'ח':8,'ט':9,'י':10,'כ':20,'ך':20,'ל':30,'מ':40,'ם':40,'נ':50,'ן':50,'ס':60,'ע':70,'פ':80,'ף':80,'צ':90,'ץ':90,'ק':100,'ר':200,'ש':300,'ת':400};
const heVal=t=>{let n=0;for(const c of String(t))n+=MB_GV[c]||0;return n};
const mbKTok=h=>String(h).replace(MB_KRE,(m,q,l)=>'<span class="mbk" onclick="mbKJump('+q+')">('+esc(l)+')</span>');
function mbSeifParse(raw,first){
  let h=String(raw||''),title='';
  if(first){const m=h.match(/^\s*<b>([\s\S]*?)<\/b>\s*(?:<br\s*\/?>\s*)*/i);if(m&&/סעיפ/.test(m[1])){title=m[1];h=h.slice(m[0].length)}}
  const t=document.createElement('template');t.innerHTML=h;const ks=[];
  t.content.querySelectorAll('i[data-commentator]').forEach(i=>{
    if(i.getAttribute('data-commentator')==='Mishnah Berurah'){
      const lb=(i.getAttribute('data-label')||'').replace(/[^\u05D0-\u05EA]/g,''),q=heVal(lb);
      if(q>0){ks.push(q);i.replaceWith(document.createTextNode('\uE000'+q+':'+lb+'\uE001'));return}
    }
    i.remove();
  });
  return {he:t.innerHTML,ks,title};
}
function mbEnTitle(h){
  h=String(h||'');const m=h.match(/^\s*<b>([\s\S]*?)<\/b>\s*(?:<br\s*\/?>\s*)*/i);
  return m&&/Se.?if|Containing/i.test(m[1])?{t:m[1],rest:h.slice(m[0].length)}:{t:'',rest:h};
}
/* Texte hébreu du siman via l'API v3 de Sefaria (elle conserve les balises-repères) ; null si indisponible */
async function mbV3(s){
  const go=async()=>{
    for(const v of ['primary','hebrew','he']){
      try{
        const d=await j(API+'v3/texts/'+encodeURIComponent(MB_SA+' '+s)+'?version='+v+'&return_format=default');
        const t=((d.versions||[])[0]||{}).text;
        if(Array.isArray(t)&&t.length)return t.map(x=>mbFlat(x));
      }catch(e){}
    }
    return null;
  };
  return Promise.race([go(),new Promise(r=>setTimeout(()=>r(null),7000))]);
}
async function mbSimanLoad(s){
  const [sa,mbT,L,v3]=await Promise.all([dget(MB_SA+' '+s),dget(MB_MB+' '+s).catch(()=>null),mbLinks(MB_SA+' '+s).catch(()=>null),mbV3(s).catch(()=>null)]);
  const len=Math.max(sa.he.length,sa.en.length);
  if(!len)throw new Error('siman vide');
  const P={s,lic:'',hlic:'',ses:[],extra:[],mbErr:!mbT,mbNone:false,title:null,marks:false};
  if(sa.v)P.lic='Anglais : '+sa.v+(sa.lic?' ('+sa.lic+')':'');
  if(sa.hv)P.hlic='Texte : '+sa.hv+(sa.hlic?' ('+sa.hlic+')':'');
  if(mbT&&!P.hlic&&mbT.hv)P.hlic='Texte : '+mbT.hv+(mbT.hlic?' ('+mbT.hlic+')':'');
  const mbN=mbT?Math.max(mbT.he.length,mbT.en.length):0,map={};
  (Array.isArray(L)?L:[]).forEach(l=>{
    const m=String(l.ref||'').match(/^Mishnah Berurah (\d+):(\d+)(?:-(\d+))?$/),a=String(l.anchorRef||'').match(/^Shulchan Arukh, Orach Chayim (\d+):(\d+)/);
    if(!m||!a||+m[1]!=s||+a[1]!=s)return;
    const k=+a[2],lo=+m[2],hi=+(m[3]||m[2]),st=map[k]||(map[k]=new Set());
    for(let q=lo;q<=hi&&q<=mbN;q++)st.add(q);
  });
  /* se'ifim parsés : texte hébreu (v3 si elle a le même nombre de se'ifim que l'API habituelle, sinon texte habituel) + repères */
  const heSrc=(v3&&v3.length===sa.he.length)?v3:sa.he.map(mbFlat);
  const parsed=[];
  for(let k=1;k<=len;k++)parsed.push(mbSeifParse(heSrc[k-1],k==1));
  P.marks=parsed.some(z=>z.ks.length>0);
  const mark=new Set();parsed.forEach(z=>z.ks.forEach(q=>mark.add(q)));
  let enTi='';
  const enSeifs=[];
  for(let k=1;k<=len;k++){let e=mbFlat(sa.en[k-1]);if(k==1){const r=mbEnTitle(e);enTi=r.t;e=r.rest}enSeifs.push(e)}
  if(parsed[0]&&parsed[0].title||enTi)P.title={he:(parsed[0]&&parsed[0].title)||'',en:enTi};
  const mbItem=(q,k)=>({id:MB_MB+' '+s+':'+q,lab:'Se’if katan ('+heNum(q).replace(/[׳״]/g,'')+') · '+s+':'+q,he:mbFlat(mbT.he[q-1]),en:mbFlat(mbT.en[q-1]),q,back:k});
  const has=o=>(o.he+o.en).trim().length>0,used=new Set();
  for(let k=1;k<=len;k++){
    const set=new Set(parsed[k-1].ks.filter(q=>q>=1&&q<=mbN));
    /* repli : paragraphes que Sefaria relie à ce se'if (liens), sauf ceux qu'un repère attribue ailleurs */
    (map[k]?[...map[k]]:[]).forEach(q=>{if(!mark.has(q))set.add(q)});
    const qs=[...set].sort((x,y)=>x-y).filter(q=>!used.has(q));qs.forEach(q=>used.add(q));
    P.ses.push({k,sa:{id:MB_SA+' '+s+':'+k,lab:s+':'+k,he:parsed[k-1].he,en:enSeifs[k-1]},mb:qs.map(q=>mbItem(q,k)).filter(has)});
  }
  /* Paragraphes que Sefaria ne rattache à aucun se'if : jamais perdus, placés en fin de siman */
  for(let q=1;q<=mbN;q++)if(!used.has(q)){const o=mbItem(q,0);if(has(o)){o.back=0;P.extra.push(o)}}
  P.mbNone=!!mbT&&!P.ses.some(z=>z.mb.length)&&!P.extra.length;
  return P;
}
async function mbFreeDraw(){
  const tok=++MB_TOK,box=$('#dafc'),f=MB_S.free;if(!box||!f)return;
  const s=f.s;
  if($('#bar'))$('#bar').innerHTML=mbFreeBar();
  jset(KP('free'),{s});
  box.innerHTML='<div id="msg">Chargement du siman '+s+'…</div>';
  TRD={};OPEN={};CN={};MB_S.ids=[];
  let P;
  try{P=await mbSiman(s)}catch(x){if(tok!=MB_TOK)return;box.innerHTML='<div id="msg">Siman '+s+' indisponible (connexion ?).<br><button class="spi" onclick="mbDraw()">Réessayer</button></div>';return}
  if(tok!=MB_TOK)return;
  f.sc=P.ses.length;f.title=P.title;
  if(P.title)TRD['t0']=[{he:P.title.he,en:P.title.en}];
  if($('#bar'))$('#bar').innerHTML=mbFreeBar();
  const frag=document.createDocumentFragment(),card=mbMakeCard();
  const sec=(t,id)=>{const d=document.createElement('div');d.className='dsec';d.textContent=t;if(id)d.id=id;return d};
  P.ses.forEach(z=>{
    const w=document.createElement('div');w.className='mbse';w.id='mbse-'+z.k;
    w.append(sec('Se’if '+z.k+' · '+heNum(z.k)));w.append(card(z.sa));
    z.mb.forEach(o=>{const c=card(o,'mbm');c.dataset.mbk=o.q;w.append(c)});
    frag.append(w);
  });
  if(P.extra.length){frag.append(sec('Michna Beroura — autres paragraphes du siman '+s));P.extra.forEach(o=>{const c=card(o,'mbm');c.dataset.mbk=o.q;frag.append(c)})}
  if(P.mbErr||P.mbNone){const m=document.createElement('div');m.className='trl';m.style.textAlign='center';m.textContent=P.mbErr?'Michna Beroura indisponible pour le moment (connexion ?).':'Aucun paragraphe de la Michna Beroura n’est disponible dans Sefaria pour ce siman.';frag.append(m)}
  await LEXRDY;if(tok!=MB_TOK)return;
  box.innerHTML='';box.append(frag);box.querySelectorAll('.blk').forEach(markAbbr);
  const end=document.createElement('div');end.id='dend';
  end.innerHTML=(s>1?'<button class="spi" onclick="mbFreeStep(-1)">◀ Siman '+(s-1)+'</button>':'')+(s<MB_MAXS?'<button class="spi" onclick="mbFreeStep(1)">Siman '+(s+1)+' ▶</button>':'');
  box.append(end);
  $('#foot').innerHTML='Source : Sefaria (sefaria.org). '+esc([P.lic,P.hlic].filter(Boolean).join(' · '))+'<br>Le texte est reproduit tel quel, sans suppression de signes. Les repères (א) (ב)… du Choulhan Aroukh renvoient au se’if katan de la Michna Beroura qui porte la même lettre.';
  window.scrollTo(0,0);
}
/* Sélecteur de se'if : saut direct dans le siman affiché */
function mbSeifPick(){
  const f=MB_S.free;if(!f||!f.sc)return;
  $('#mbsdt').textContent='Siman '+f.s+' · aller au se’if';
  $('#mbsdb').innerHTML=Array.from({length:f.sc},(_,i)=>'<button onclick="mbSeifGo('+(i+1)+')"><b>'+(i+1)+'</b><small class="blk">'+heNum(i+1)+'</small></button>').join('');
  $('#mbsd').style.display='flex';
}
function mbScrollTo(e){const b=$('#bar');e.style.scrollMarginTop=((b?b.offsetHeight:140)+8)+'px';e.scrollIntoView({behavior:'smooth',block:'start'})}
/* Clic sur un repère (א) du Choulhan Aroukh : saut au se'if katan portant la même lettre */
function mbKJump(q){
  const e=document.querySelector('[data-mbk="'+q+'"]');if(!e){toast('Se’if katan introuvable');return}
  mbScrollTo(e);e.classList.remove('mbhl');void e.offsetWidth;e.classList.add('mbhl');
}
function mbKBack(k){const e=k?$('#mbse-'+k):$('#dafc');if(e)mbScrollTo(e)}
function mbSeifGo(k){
  $('#mbsd').style.display='none';
  const e=$('#mbse-'+k);if(!e)return;
  const b=$('#bar');e.style.scrollMarginTop=((b?b.offsetHeight:140)+6)+'px';
  e.scrollIntoView({behavior:'smooth',block:'start'});
}
