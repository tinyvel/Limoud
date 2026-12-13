/* Limoud – pilier MICRA (Torah / Houmach ; identifiant interne : « micra ») : paracha de la semaine / Chnayim mikra, Rachi, Targoum Onkelos, commentateurs au choix.
   Tout ce qui est propre à Micra est ici (préfixes : mi… / MI_…) ; le reste (notes, traduction, vocalisation, commentateurs…) est dans core/. */
const MI_KEY=x=>'limoud-micra-'+x;
const BOOKS=['Genesis','Exodus','Leviticus','Numbers','Deuteronomy'];
const BOOKFR={Genesis:'Genèse',Exodus:'Exode',Leviticus:'Lévitique',Numbers:'Nombres',Deuteronomy:'Deutéronome'};
const BOOKHE={Genesis:'בראשית',Exodus:'שמות',Leviticus:'ויקרא',Numbers:'במדבר',Deuteronomy:'דברים'};
const JOURS=['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Chabbat'];
const NOMS=['Rishon','Chéni','Chlichi','Révi’i','Hamichi','Chichi','Chévi’i'];
const PARFR={bereshit:'Béréchit',bereishit:'Béréchit',noach:'Noa’h',lechlecha:'Lekh Lekha',vayera:'Vayéra',chayeisarah:'’Hayé Sarah',chayeisara:'’Hayé Sarah',toldot:'Toledot',vayetzei:'Vayétsé',vayishlach:'Vayichla’h',vayeshev:'Vayéchev',miketz:'Mikets',vayigash:'Vayigach',vayechi:'Vaye’hi',
shemot:'Chemot',vaera:'Vaéra',bo:'Bo',beshalach:'Bechala’h',yitro:'Yitro',mishpatim:'Michpatim',terumah:'Teroumah',tetzaveh:'Tetsavé',kitisa:'Ki Tissa',vayakhel:'Vayakhel',pekudei:'Pekoudé',
vayikra:'Vayikra',tzav:'Tsav',shmini:'Chemini',tazria:'Tazria',metzora:'Metsora',achreimot:'A’haré Mot',kedoshim:'Kedochim',emor:'Emor',behar:'Behar',bechukotai:'Be’houkotaï',
bamidbar:'Bamidbar',nasso:'Nasso',behaalotcha:'Beha’alotekha',shlach:'Chela’h',korach:'Kora’h',chukat:'’Houkat',balak:'Balak',pinchas:'Pin’has',matot:'Matot',masei:'Massé',
devarim:'Devarim',vaetchanan:'Vaet’hanan',eikev:'Ekev',reeh:'Réé',shoftim:'Chofetim',kiteitzei:'Ki Tétsé',kitetzei:'Ki Tétsé',kitavo:'Ki Tavo',nitzavim:'Nitsavim',vayeilech:'Vayélekh',vayelech:'Vayélekh',haazinu:'Haazinou',vezotheberachah:'Vézot Haberakha',vzothaberakhah:'Vézot Haberakha',vezothaberakhah:'Vézot Haberakha'};
const parFr=en=>PARFR[(en||'').toLowerCase().replace(/[^a-z]/g,'')]||en||'';
/* Commentateurs au choix (3 au maximum) : nom Sefaria → titre du texte pour (livre, chapitre) */
const MI_COM={
 'Or HaChaim':{t:(b,c)=>'Or HaChaim on '+b+' '+c},
 'Ramban':{t:(b,c)=>'Ramban on '+b+' '+c},
 'Ibn Ezra':{t:(b,c)=>'Ibn Ezra on '+b+' '+c},
 'Sforno':{t:(b,c)=>'Sforno on '+b+' '+c},
 'Kli Yakar':{t:(b,c)=>'Kli Yakar on '+b+' '+c},
 'Rashbam':{t:(b,c)=>'Rashbam on '+b+' '+c},
 'Chizkuni':{t:(b,c)=>'Chizkuni, '+b+' '+c},
 'Baal HaTurim':{t:(b,c)=>'Baal HaTurim on '+b+' '+c},
 'Torah Temimah':{t:(b,c)=>'Torah Temimah on Torah, '+b+' '+c},
 'Rav Hirsch':{t:(b,c)=>'Rav Hirsch on Torah, '+b+' '+c,t2:(b,c)=>'Rav Hirsch on '+b+' '+c},
 'Siftei Chakhamim':{t:(b,c)=>'Siftei Chakhamim, '+b+' '+c},
 'Gur Aryeh':{t:(b,c)=>'Gur Aryeh on '+b+' '+c},
 'Mizrachi':{t:(b,c)=>'Mizrachi, '+b+' '+c,t2:(b,c)=>'Mizrachi on Rashi, '+b+' '+c},
 'Maskil LeDavid':{t:(b,c)=>'Maskil LeDavid, '+b+' '+c,t2:(b,c)=>'Maskil LeDavid on Rashi, '+b+' '+c},
 'Levush HaOrah':{t:(b,c)=>'Levush HaOrah, '+b+' '+c,t2:(b,c)=>'Levush HaOrah on '+b+' '+c}
};
/* Textes imposés (toujours chargés, masquables depuis le bandeau) */
const MI_IMP=['Onkelos','Rashi'];
/* Commentaires longs : affichés dans une fenêtre (un bouton les ouvre sous le verset) */
const MI_WIN=['Or HaChaim'];
const MI_FRN={Onkelos:'Targoum Onkelos',Rashi:'Rachi','Or HaChaim':'Or HaChaïm','Ramban':'Ramban','Ibn Ezra':'Ibn Ezra','Sforno':'Sforno','Kli Yakar':'Kli Yakar','Rashbam':'Rachbam','Chizkuni':'Hizkouni','Baal HaTurim':'Baal HaTourim','Torah Temimah':'Torah Temimah','Rav Hirsch':'Rav Hirsch','Siftei Chakhamim':'Siftei Hakhamim','Gur Aryeh':'Gour Aryé','Mizrachi':'Mizra’hi','Maskil LeDavid':'Maskil LeDavid','Levush HaOrah':'Levouch HaOrah'};
const MI_CAT=Object.keys(MI_COM).map(k=>k+' | '+MI_FRN[k]).join('\n');
const MI_TXT_SRC='<h3>Les textes</h3><p><b>Torah</b> (hébreu), <b>Targoum Onkelos</b>, <b>Rachi</b> et les commentateurs proposés par <a href="https://www.sefaria.org" target="_blank" rel="noopener">Sefaria</a> (sefaria.org), selon les licences indiquées au bas de chaque page.</p><h3>Découpage et calendrier</h3><p>Parachiot et division en sept blocs (un par jour) : données de Sefaria ; calendrier de la diaspora ou d’Israël au choix dans les réglages.</p><h3>La’azim de Rachi</h3><p>Moshe Catane, <i>Otzar La’azei Rashi</i> (Jérusalem, 1988), via Sefaria ; traductions françaises établies à partir des gloses hébraïques de Catane : à vérifier.</p><h3>Traductions</h3><p>Anglais de Sefaria quand il existe ; français généré automatiquement à partir de l’anglais ou de l’hébreu, toujours signalé « à vérifier ».</p>';
const MI_TXT_AVT='<p><b>Fidélité au texte</b> : l’appli n’enlève aucun signe du texte original (voyelles, cantillation, meteg).</p><p><b>Traductions automatiques</b> : elles peuvent comporter des erreurs ; elles sont signalées « à vérifier ».</p><p><b>Étude</b> : l’étude ne remplace pas un maître ni le texte lui-même.</p>';
const MI_OBJ_DEF='- Faciliter l’étude du Houmach et de ses principaux commentaires\n- Chnayim mikra ve’ehad targoum : le bloc du jour de la paracha de la semaine\n- Enregistrer questions et réflexions personnelles qu’inspire l’étude\n- Copier versets et commentaires pour toute citation éventuelle\n- Rendre accessibles les textes par des traductions disponibles ou automatiques';
const MI_ATO_DEF='- Rachi et le Targoum Onkelos toujours à portée, masquables d’un appui ; Or HaChaïm s’ouvre dans une fenêtre\n- Jusqu’à 3 commentateurs au choix, parmi ceux de la Torah\n- Développer aussi fidèlement que possible les abréviations (rachey tevot)\n- Saisir toute question ou réflexion sur un verset, au fil de l’étude\n- Exporter tout ou partie de ses notes';
const miLbl=id=>{const m=id.match(/^(.+) (\d+:\d+)(?:\|(.+))?$/);return m?(BOOKFR[m[1]]||m[1])+' '+m[2]+(m[3]?' · '+(MI_FRN[m[3]]||m[3]):''):id};
PILS.micra={
  id:'micra',name:'Micra',title:'MICRA',tag:'Paracha de la semaine · Houmach',cover:'img/micra_cover.webp',
  frn:MI_FRN,catDef:MI_CAT,defSel:['Or HaChaim','Ramban','Torah Temimah'],seed:Object.keys(MI_COM),
  comFile:'commentateurs-micra.txt',lexFile:'lexique-micra.txt',objFile:'objectifs-micra.txt',atoFile:'atouts-micra.txt',
  src:MI_TXT_SRC,avt:MI_TXT_AVT,objDef:MI_OBJ_DEF,atoDef:MI_ATO_DEF,
  screen:'micra',bar:()=>miBar(),redraw:()=>miDraw(),showEntry:()=>showMicraEntry(),
  refFr:miLbl,
  noteKey:n=>'n:'+((MI_TS.ids||[])[n]||''),
  noteOrder:id=>{const m=id.match(/^(Genesis|Exodus|Leviticus|Numbers|Deuteronomy) (\d+):(\d+)(?:\|.+)?$/);return m?{b:BOOKS.indexOf(m[1]),p:+m[2],v:+m[3]}:null},
  settings:()=>miSettings()
};
/* ---------- État ---------- */
let MI_LZ=null;
const laazMi=()=>MI_LZ||(MI_LZ=fetch('laazim/Torah.json').then(r=>r.ok?r.json():{v:{}}).catch(()=>({v:{}})));
/* La'azim de Rachi : les mots en vieux français deviennent cliquables (même moteur que pour le Talmud) */
async function miLaaz(box,tok){
  try{
    if(getHid().Rashi)return;
    const D=await laazMi();if(tok!=MI_TOK)return;
    box.querySelectorAll('.v').forEach(card=>{
      const E=(D.v||{})[card.dataset.id];if(!E||!E.length)return;
      const blocks=[...card.querySelectorAll('.cmt[data-k="Rashi"] > .blk')];if(!blocks.length)return;
      lzMatch(E.map(e=>({l:e.l||'',h:e.h||'',o:e.o,m:e.f,n:e.n,nf:1})),blocks);
    });
  }catch(err){}
}
let MI_TS={book:'',ref:'',en:'',he:'',al:[],day:0,mode:'et',ids:[],jump:'',jumpC:''},MI_TOK=0,MI_BMN='',MI_NOAUTO=false,OHA={},MI_WEEK=null,MI_WEEKP=null,MI_WEEKERR='',MI_WEEKK='',MI_ODAY=new Date().getDay();
const MI_XC={};
const miIsr=()=>{const v=localStorage.getItem(MI_KEY('israel'));if(v==='1')return true;if(v==='0')return false;try{return /^Asia\/(Jerusalem|Tel_Aviv)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)}catch(e){return false}};
function miSettings(){
  const i=miIsr();
  return '<h3>🗓 Calendrier de la paracha</h3><p>Diaspora ou Israël (un décalage d’une semaine existe certaines années).</p><div class="tsel"><button class="'+(i?'':'on')+'" onclick="miSetIsr(0)">Diaspora</button><button class="'+(i?'on':'')+'" onclick="miSetIsr(1)">Israël</button></div>';
}
function miSetIsr(v){
  try{localStorage.setItem(MI_KEY('israel'),v?'1':'0')}catch(e){}
  MI_WEEK=null;MI_WEEKP=null;MI_WEEKK='';miLoadWeek();toast(v?'Calendrier d’Israël':'Calendrier de la diaspora');
  if(SCREEN=='infos')showInfos();
}
/* ---------- Données Sefaria ---------- */
const miGet=n=>MI_XC[n]||(MI_XC[n]=j(API+'texts/'+encodeURIComponent(n)+'?context=0&commentary=0&pad=0').then(d=>({he:[].concat(d.he||[]),en:[].concat(d.text||[]),v:d.versionTitle||'',hv:d.heVersionTitle||'',lic:d.license||'',hlic:d.heLicense||''})).catch(()=>{delete MI_XC[n];return {he:[],en:[],v:'',hv:'',lic:'',hlic:''}}));
const miCom=async(k,b,c)=>{let x=await miGet(MI_COM[k].t(b,c));if(!x.he.length&&MI_COM[k].t2)x=await miGet(MI_COM[k].t2(b,c));return x};
const MI_IDX={};
async function miBookNodes(book){
  if(MI_IDX[book])return MI_IDX[book];
  let nodes=[];
  for(const u of ['v2/index/','v2/raw/index/']){
    try{
      const ix=await j(API+u+encodeURIComponent(book));
      const alts=ix.alts||ix.alt_structs||{};
      const P=alts.Parasha||Object.values(alts).find(a=>a&&a.nodes&&a.nodes[0]&&a.nodes[0].wholeRef)||{};
      nodes=(P.nodes||[]).map(n=>{
        const t=n.titles||[],pk=l=>(t.find(x=>x.lang==l&&x.primary)||t.find(x=>x.lang==l)||{}).text||'';
        return {en:n.title||pk('en')||n.sharedTitle||'',he:n.heTitle||pk('he')||'',ref:n.wholeRef||'',aliyot:n.refs||[]};
      }).filter(n=>n.ref);
      if(nodes.length)break;
    }catch(e){}
  }
  if(!nodes.length)throw new Error('Liste des parachiot introuvable');
  return MI_IDX[book]=nodes;
}
const miWkStart=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()-d.getDay())};
const miWkKey=()=>{const s=miWkStart();return s.getFullYear()+'-'+(s.getMonth()+1)+'-'+s.getDate()};
function miLoadWeek(){
  if(MI_WEEKK&&MI_WEEKK!==miWkKey()){MI_WEEK=null;MI_WEEKP=null;MI_WEEKK=''}
  MI_ODAY=new Date().getDay();
  return MI_WEEKP=MI_WEEKP||(async()=>{
    try{
      const s0=miWkStart(),k0=miWkKey();
      const r=await fetch(API+'calendars?diaspora='+(miIsr()?0:1)+'&year='+s0.getFullYear()+'&month='+(s0.getMonth()+1)+'&day='+s0.getDate(),{cache:'no-store'});
      if(!r.ok)throw new Error(r.status);
      const c=await r.json();MI_WEEKK=k0;
      const it=c.calendar_items.find(x=>(typeof x.title=='string'?x.title:(x.title&&x.title.en))==='Parashat Hashavua');
      let al=(it.extraDetails&&it.extraDetails.aliyot)||[];
      if(al.length<7){const b=it.ref.split(/ \d/)[0];const n=(await miBookNodes(b)).find(n=>n.ref===it.ref);al=n?n.aliyot:[]}
      if(al.length<7)throw new Error('Découpage en 7 blocs introuvable pour '+it.ref);
      MI_WEEK={item:it,aliyot:al.slice(0,7)};
    }catch(e){MI_WEEK=false;MI_WEEKERR=e.message;MI_WEEKP=null}
    miWkSub();return MI_WEEK;
  })();
}
function miRefresh(){
  MI_ODAY=new Date().getDay();
  if(MI_WEEKK&&MI_WEEKK!==miWkKey()){MI_WEEK=null;MI_WEEKP=null;MI_WEEKK='';if(PIL&&PIL.id=='micra')miLoadWeek()}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)miRefresh()});
addEventListener('pageshow',miRefresh);addEventListener('focus',miRefresh);
(function nm(){const d=new Date();setTimeout(()=>{miRefresh();nm()},new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,0,0,3)-d+500)})();
function miWkSub(){
  const e=$('#twk');if(!e||jget(KP('cur'),null))return;
  e.textContent=MI_WEEK?'Paracha de la semaine : '+parFr(MI_WEEK.item.displayValue.en)+' · '+(MI_WEEK.item.displayValue.he||''):(MI_WEEK===false?'Paracha indisponible – vérifiez la connexion':'Chargement…');
}
function miRefHas(r,id){
  const q=r.match(/^(.+?) (\d+):(\d+)-(?:(\d+):)?(\d+)$/),m=id.match(/^(.+) (\d+):(\d+)$/);
  if(!q||!m||q[1]!=m[1])return false;
  const c=+m[2],v=+m[3],c1=+q[2],v1=+q[3],c2=q[4]?+q[4]:c1,v2=+q[5];
  return (c>c1||(c==c1&&v>=v1))&&(c<c2||(c==c2&&v<=v2));
}
async function miLocate(id){
  const m=id.match(/^(.+) (\d+):(\d+)$/);if(!m)return null;
  const nodes=await miBookNodes(m[1]);
  for(let i=0;i<nodes.length;i++){const al=nodes[i].aliyot;for(let d=0;d<al.length&&d<7;d++)if(miRefHas(al[d],id))return {book:m[1],idx:i,day:d}}
  return null;
}
function miTtConv(h){
  const b=new DOMParser().parseFromString('<body>'+h,'text/html').body,notes=[];
  b.querySelectorAll('sup.footnote-marker').forEach(m=>{
    const l=m.textContent.trim(),n=m.nextElementSibling;let t='';
    if(n&&n.matches('i.footnote')){t=n.innerHTML;n.remove()}
    m.replaceWith(' ['+l+'] ');notes.push([l,t]);
  });
  b.querySelectorAll('sup,script,style,img,iframe').forEach(e=>e.remove());
  b.querySelectorAll('i.footnote').forEach(e=>e.remove());
  let o=b.innerHTML;
  notes.forEach(([l,t])=>{o+='<br><br><b>['+l+']</b> '+t});
  return o;
}
/* ---------- Accueil du pilier ---------- */
const miBM=()=>jget(MI_KEY('bms'),[]),miSetBM=a=>jset(MI_KEY('bms'),a);
function miSave(){jset(KP('cur'),{ref:MI_TS.ref,en:MI_TS.en,he:MI_TS.he,al:MI_TS.al,day:MI_TS.day,mode:MI_TS.mode})}
function miEntrySub(){
  const c=jget(KP('cur'),null);
  return c&&c.ref?'Reprendre : '+parFr(c.en)+' · '+JOURS[c.day]+(c.mode=='cm'?' · Chnayim mikra':''):'Paracha de la semaine';
}
function showMicraEntry(){
  scr('Version '+VERSION,'');gc('micra');
  $('#m').innerHTML='<button class="spl" onclick="go(miOpenLast)" aria-label="Entrer"><img src="img/micra_cover.webp" width="600" height="796" alt="Micra"></button><div class="spt">Touchez l’image pour entrer</div><div class="spt" id="twk">'+esc(miEntrySub())+'</div>'
    +'<button class="spi" onclick="go(miBooks)">📚 Houmach : les cinq livres</button><button class="spi" onclick="go(showMiBMs)">📌 Marque-pages</button><button class="spi" onclick="go(showInfos)">ℹ️ Crédits, infos, réglages</button>';
  miLoadWeek().then(miWkSub);
}
/* ---------- Choix d'une paracha ---------- */
function miBooks(){
  scr('Houmach','mibooks');gc('livres');
  $('#m').innerHTML='<div style="margin-top:10px"></div>'+BOOKS.map(b=>'<button class="spi pr" onclick="go(miParashot,\''+b+'\')"><span class="pn"><span>'+BOOKFR[b]+'</span><span class="he">'+BOOKHE[b]+'</span></span></button>').join('');
}
let MI_BOOK='';
async function miParashot(book){
  MI_BOOK=book||MI_BOOK;book=MI_BOOK;scr(BOOKFR[book],'miplist');
  $('#m').innerHTML='<div id="msg">Chargement…</div>';
  try{
    const nodes=await miBookNodes(book);
    if(SCREEN!='miplist'||MI_BOOK!=book)return;
    $('#m').innerHTML='<div style="margin-top:10px"></div>'+nodes.map((n,i)=>'<button class="spi pr" onclick="go(miOpenList,\''+book+'\','+i+')"><span class="pn"><span>'+esc(parFr(n.en))+'</span>'+(n.he?'<span class="he">'+esc(n.he)+'</span>':'')+'</span><small>'+esc(miLbl(n.ref.replace(/-.*$/,'')))+'</small></button>').join('');
  }catch(e){$('#m').innerHTML='<div id="msg">Erreur : '+esc(e.message)+'<br>Vérifiez la connexion internet.</div>'}
}
/* ---------- Ouverture : mode « Étude » (toute paracha) ou « Chnayim mikra » (paracha de la semaine) ---------- */
function miFail(e){scr('Version '+VERSION,'micra');$('#m').innerHTML='<div id="msg">Erreur : '+esc(e&&e.message||'hors connexion')+'<br>Vérifiez la connexion internet.</div>'}
async function miOpenList(book,i,day,jump,jumpC){
  const n=(await miBookNodes(book))[i];if(!n)return;
  if(n.aliyot.length<7){scr(parFr(n.en),'micra');$('#m').innerHTML='<div id="msg">Découpage en 7 blocs indisponible pour cette parachat.</div>';return}
  miStart(n.en,n.he,n.ref,n.aliyot,day==null?0:day,'et',jump,jumpC);
}
async function miOpenCM(day,jump,ref){
  scr('Chnayim mikra','micra');$('#m').innerHTML='<div id="msg">Chargement…</div>';
  const w=await miLoadWeek();
  if(!w){miFail(new Error(MI_WEEKERR||'hors connexion'));return}
  const d=day!=null&&(!ref||ref===w.item.ref)?day:MI_ODAY;
  miStart(w.item.displayValue.en,w.item.displayValue.he,w.item.ref,w.aliyot,d,'cm',jump);
}
/* Appui sur l'image : le dernier bloc consulté, sinon le bloc du jour de la paracha de la semaine */
async function miOpenLast(){
  const c=jget(KP('cur'),null);
  if(c&&c.ref&&c.al&&c.al.length==7){
    if(c.mode=='cm')return miOpenCM(c.day,'',c.ref);
    return miStart(c.en,c.he,c.ref,c.al,c.day,'et');
  }
  scr('Version '+VERSION,'micra');$('#m').innerHTML='<div id="msg">Chargement…</div>';
  const w=await miLoadWeek();
  if(!w){miFail(new Error(MI_WEEKERR||'hors connexion'));return}
  miStart(w.item.displayValue.en,w.item.displayValue.he,w.item.ref,w.aliyot,MI_ODAY,'et');
}
/* Bouton « Chnayim mikra » : grisé = Étude ; actif = bloc du jour de la semaine + marque-page unique, Rachi et Targoum seuls */
async function miCM(){
  if(MI_TS.mode=='cm'){
    const p=jget(KP('prev'),null);
    if(p&&p.ref&&p.al&&p.al.length==7)miStart(p.en,p.he,p.ref,p.al,p.day,'et');
    else miStart(MI_TS.en,MI_TS.he,MI_TS.ref,MI_TS.al,MI_TS.day,'et');
    return;
  }
  jset(KP('prev'),{ref:MI_TS.ref,en:MI_TS.en,he:MI_TS.he,al:MI_TS.al,day:MI_TS.day});
  const w=await miLoadWeek();
  if(!w){toast('Paracha de la semaine indisponible (connexion ?)');return}
  const d=miBM().find(b=>b.k=='d');
  MI_NOAUTO=true; /* on arrive au début du bloc du jour ; le retour au marque-page se décide dans la fenêtre */
  miStart(w.item.displayValue.en,w.item.displayValue.he,w.item.ref,w.aliyot,MI_ODAY,'cm','');
  if(d)miAskCM(d);
}
/* Fenêtre par-dessus le bloc du jour : revenir au dernier marque-page Chnayim mikra ? */
function miAskCM(d){
  bmqOpen('Dernier marque-page Chnayim mikra','<b>'+esc(d.par?parFr(d.par):'…')+'</b> · '+esc(miLbl(d.ref))+'<br>'+(d.day!=null?'Bloc '+(d.day+1)+' ('+JOURS[d.day]+') · ':'')+'posé le '+esc(miFmtDT(d.id)),
    ()=>miGoCM(d),
    ()=>{miSetBM(miBM().filter(x=>x.id!=d.id));toast('Marque-page supprimé');miDraw()});
}
function miGoCM(d){
  const k=MI_TS.al.findIndex(a=>miRefHas(a,d.ref));
  if(k>=0){MI_TS.day=k;MI_TS.jump=d.ref;miSave();miDraw();return}
  miGoBM(d.id);
}
function miShell(){
  scr('Version '+VERSION,'micra');
  $('#m').innerHTML='<div id="bar"></div><div id="dafc"></div><div id="foot"></div>';
}
/* Retour sur l'écran de lecture (depuis Notes, Infos…) : on réaffiche l'état courant, sans rien réinitialiser */
function miReturn(){miShell();miDraw()}
function miStart(en,he,ref,al,day,mode,jump,jumpC){
  MI_TS={book:ref.split(/ \d/)[0],ref,en,he:he||'',al:al.slice(0,7),day,mode:mode||'et',ids:[],jump:jump||'',jumpC:jumpC||''};
  miSave();miShell();CURF=miReturn;gc(MI_TS.mode=='cm'?'chnayim-mikra':'etude-micra');miDraw();
}
function miBar(){
  const cm=MI_TS.mode=='cm',sel=cm?[]:getSel(),hid=getHid(),d=miBM().find(b=>b.k=='d');
  const wk=MI_WEEK&&MI_WEEK.item.ref===MI_TS.ref,names=MI_IMP.concat(sel);
  const dk=d?MI_TS.al.findIndex(a=>miRefHas(a,d.ref)):-1;
  return '<div class="br" id="prow"><button class="nv" onclick="miPar(-1)" aria-label="Paracha précédente"'+(cm?' disabled':'')+'>◀</button><button id="ref" onclick="go(miBooks)">'+esc(parFr(MI_TS.en))+(MI_TS.he?' · '+esc(MI_TS.he):'')+'</button><button class="nv" onclick="miPar(1)" aria-label="Paracha suivante"'+(cm?' disabled':'')+'>▶</button></div>'
   +'<div class="br" id="days">'+JOURS.map((x,i)=>'<button class="cm'+(i==MI_TS.day?' on':'')+(wk&&i==MI_ODAY?' today':'')+'" onclick="miDay('+i+')">'+x.slice(0,3)+'.<br>'+(i+1)+'</button>').join('')+'</div>'
   +'<div class="br" id="trow"><button onclick="go(showMiBMs)" aria-label="Marque-pages">📌</button><button onclick="go(showNotes)" aria-label="Mes notes">📝</button><button onclick="go(showInfos)" aria-label="Infos">ℹ️</button>'
   +'<button id="fl" onclick="toggleLang()" aria-label="Langue des traductions"><span class="'+(LANG=='fr'?'on':'')+'">🇫🇷</span><span class="'+(LANG=='en'?'on':'')+'">🇬🇧</span></button>'
   +'<button class="zb" onclick="zoomToggle()" aria-label="Taille du texte"><img src="img/zoom.png" width="26" height="26" alt=""></button>'
   +'<button id="cmb" class="'+(cm?'on':'')+'" onclick="miCM()">Chnayim mikra</button></div>'
   +'<div class="br" id="cmrow">'+names.map(k=>'<button class="cm'+(hid[k]?'':' on')+'" onclick="miToggle(\''+esc(k)+'\')">'+esc(MI_FRN[k]||k)+'</button>').join('')+(cm?'':'<button class="cm ot" onclick="go(showComs)">Autre…</button>')
   +(cm&&dk>=0&&dk!=MI_TS.day?'<button class="cm" onclick="miResume()">📌 '+JOURS[dk].slice(0,3)+'. '+esc(d.ref.replace(/^.+ /,''))+'</button>':'')+'</div>';
}
function miToggle(k){const h=getHid();if(h[k])delete h[k];else h[k]=1;jset(KP('hid'),h);miDraw()}
function miDay(i){MI_TS.day=i;MI_TS.jump='';MI_TS.jumpC='';miSave();miDraw()}
function miResume(){
  const d=miBM().find(b=>b.k=='d');if(!d)return;
  const k=MI_TS.al.findIndex(a=>miRefHas(a,d.ref));if(k<0)return;
  MI_TS.day=k;MI_TS.jump=d.ref;miSave();miDraw();
}
/* Flèches ◀ ▶ du nom de la paracha : paracha précédente / suivante (mode Étude) */
async function miPar(d){
  if(MI_TS.mode=='cm')return;
  try{
    let book=MI_TS.book,nodes=await miBookNodes(book),k=nodes.findIndex(n=>n.ref===MI_TS.ref);
    if(k<0)k=nodes.findIndex(n=>n.aliyot[0]&&MI_TS.ref.startsWith(n.aliyot[0].split('-')[0]));
    if(k<0){toast('Parachat introuvable');return}
    let nn=nodes[k+d];
    if(!nn){const bi=BOOKS.indexOf(book)+d;if(bi>=0&&bi<BOOKS.length){book=BOOKS[bi];const L=await miBookNodes(book);nn=d>0?L[0]:L[L.length-1]}}
    if(!nn){toast(d>0?'Dernière parachat du Houmach':'Première parachat du Houmach');return}
    if(nn.aliyot.length<7){toast('Découpage en 7 blocs indisponible pour '+parFr(nn.en));return}
    miStart(nn.en,nn.he,nn.ref,nn.aliyot,0,'et');
  }catch(e){toast('Impossible : '+e.message)}
}
/* ---------- Affichage d'un bloc ---------- */
const miHeb=x=>/[\u05D0-\u05EA]/.test(x),miEn=x=>(x.match(/[A-Za-z]/g)||[]).length>(x.match(/[\u05D0-\u05EA]/g)||[]).length;
async function miDraw(){
  const tok=++MI_TOK,box=$('#dafc'),noauto=MI_NOAUTO;MI_NOAUTO=false;if(!box)return;
  const ref=MI_TS.al[MI_TS.day],cm=MI_TS.mode=='cm';if($('#bar'))$('#bar').innerHTML=miBar();
  box.innerHTML='<div id="msg">Chargement du bloc…</div>';
  const mm=ref&&ref.match(/^(.+?) (\d+):(\d+)-(?:(\d+):)?(\d+)$/);
  if(!mm){box.innerHTML='<div id="msg">Bloc introuvable.</div>';return}
  const book=mm[1],c1=+mm[2],v1=+mm[3],c2=mm[4]?+mm[4]:c1,v2=+mm[5];
  const SEL=cm?[]:getSel(),HID=getHid(),NAMES=MI_IMP.concat(SEL),s=store(),BM=miBM();
  TRD={};OPEN={};CN={};OHA={};MI_TS.ids=[];
  const frag=document.createDocumentFragment();let N=0,lic='',hlic='';
  try{
    for(let c=c1;c<=c2;c++){
      const [hr,ta,ra,...cmx]=await Promise.all([miGet(book+' '+c),miGet('Onkelos '+book+' '+c),miGet('Rashi on '+book+' '+c),...SEL.map(k=>HID[k]?{he:[],en:[]}:miCom(k,book,c))]);
      if(tok!=MI_TOK)return;
      if(!lic&&hr.v)lic='Anglais : '+hr.v+(hr.lic?' ('+hr.lic+')':'');
      if(!hlic&&hr.hv)hlic='Texte : '+hr.hv+(hr.hlic?' ('+hr.hlic+')':'');
      const he=hr.he,a=c==c1?v1:1,b=c==c2?v2:he.length,src={Onkelos:ta,Rashi:ra};
      SEL.forEach((k,i)=>src[k]=cmx[i]);
      for(let v=a;v<=b;v++){
        N++;const n=N,id=book+' '+c+':'+v,nk='n:'+id;MI_TS.ids[n]=id;
        const bd=cm&&BM.some(x=>x.k=='d'&&x.ref==id),bp=!cm&&BM.some(x=>x.k=='p'&&x.ref==id&&!x.c);
        const card=document.createElement('div');card.className='v'+(bd?' hl':'')+(bp?' hp':'');card.id='s'+n;card.dataset.id=id;
        let h='<div class="vh"><span><b class="tap" onclick="tgl(\'g\','+n+')">'+c+':'+v+'</b>'+(bd?'<span class="bmk d">Chnayim mikra</span>':'')+(bp?'<span class="bmk p">Repère</span>':'')+'</span><span><button class="'+((bd||bp)?'on':'')+'" onclick="miPin('+n+')" aria-label="Marque-page">📌</button><button class="'+(s[nk]?'on':'')+'" data-nk="'+esc(nk)+'" onclick="toggleNote('+n+')" aria-label="Ma note">✒️</button><button class="vb" onclick="vocP(this,'+n+')" aria-label="Voyelles">אָ</button></span></div>';
        h+='<div class="blk he">'+clean(he[v-1]||'')+'</div>'+(cm?'<div class="blk he dbl">'+clean(he[v-1]||'')+'</div>':'')+'<div class="tr" id="tr-g'+n+'"></div>';
        TRD['g'+n]=[{he:he[v-1]||'',en:[].concat(hr.en[v-1]||[]).flat(9).join(' ')}];
        NAMES.forEach((k,ci)=>{
          if(HID[k])return;const x=src[k]||{he:[],en:[]};
          const H=[].concat(x.he[v-1]||[]).flat(9),E=[].concat(x.en[v-1]||[]).flat(9);
          let A;
          if(k=='Torah Temimah')A=H.filter(y=>y&&miHeb(y)).map(y=>({he:miTtConv(y),en:''}));
          else A=H.map((y,q)=>({he:y||'',en:(()=>{const e=plain(E[q]||'');return miEn(e)?E[q]:''})()})).filter(y=>miHeb(y.he));
          if(!A.length)return;
          CN['c'+ci+'_'+n]=A.length;
          const ck=nk+'|'+k,pin=!cm&&BM.some(y=>y.k=='p'&&y.ref==id&&y.c==k);
          const win=MI_WIN.includes(k);if(win){OHA['c'+ci+'_'+n]=A;A.forEach((y,jx)=>{TRD['c'+ci+'_'+n+'_'+jx]=[{he:y.he,en:y.en}]})}
          h+='<div class="cmt" data-k="'+esc(k)+'"><span class="lab tap" onclick="'+(win?'miOH':'tglc')+'('+ci+','+n+')">'+esc(MI_FRN[k]||k)+'</span>'
            +(cm?'':'<button class="vb pn'+(pin?' on':'')+'" onclick="miPin('+n+',\''+esc(k)+'\')" aria-label="Marque-page sur ce commentaire">📌</button>')
            +'<button class="vb pn'+(s[ck]?' on':'')+'" data-nk="'+esc(ck)+'" onclick="openNote(\''+esc(ck)+'\')" aria-label="Ma note sur ce commentaire">✒️</button>'+(win?'':'<button class="vb" onclick="vocC(this)" aria-label="Voyelles">אָ</button>')
            +(win?'<div><button class="ohb" onclick="miOH('+ci+','+n+')">📖 Ouvrir ('+A.length+' remarque'+(A.length>1?'s':'')+')</button></div>':A.map((y,jx)=>{TRD['c'+ci+'_'+n+'_'+jx]=[{he:y.he,en:y.en}];return '<div class="blk"'+(y.en?' data-en="'+esc(plain(y.en))+'"':'')+'>'+clean(y.he)+'</div><div class="tr" id="tr-c'+ci+'_'+n+'_'+jx+'"></div>'}).join(''))+'</div>';
        });
        card.innerHTML=h;frag.append(card);
      }
    }
  }catch(e){box.innerHTML='<div id="msg">Texte indisponible (connexion ?).<br><button class="spi" onclick="miDraw()">Réessayer</button></div>';return}
  await LEXRDY;
  if(tok!=MI_TOK)return;
  box.innerHTML='';box.append(frag);box.querySelectorAll('.blk').forEach(markAbbr);
  miLaaz(box,tok);
  $('#foot').innerHTML='Source : Sefaria (sefaria.org). '+esc([lic,hlic].filter(Boolean).join(' · '))+'<br>Le texte est reproduit tel quel, sans suppression de signes.';
  let j0=MI_TS.jump;const jc=MI_TS.jumpC;MI_TS.jump='';MI_TS.jumpC='';
  if(!j0&&cm&&!noauto){const d=BM.find(x=>x.k=='d');if(d&&miRefHas(ref,d.ref))j0=d.ref}
  if(j0){
    const e=[...box.querySelectorAll('.v')].find(x=>x.dataset.id==j0);
    if(e){const cx=jc&&[...e.querySelectorAll('.cmt')].find(z=>z.dataset.k==jc);(cx||e).scrollIntoView({block:'center'});return}
  }
  window.scrollTo(0,0);
}
/* ---------- Marque-pages ----------
   Mode Chnayim mikra : un seul marque-page (« d »), sur un verset précis.
   Mode Étude : autant de repères (« p ») que l'on veut, sur un verset ou sur un commentaire. */
function miPin(n,k){
  const id=MI_TS.ids[n],cm=MI_TS.mode=='cm';let a=miBM();
  if(cm){
    const old=a.find(b=>b.k=='d');
    a=a.filter(b=>b!==old);
    if(old&&old.ref==id)toast('Marque-page supprimé');
    else{a.push({id:Date.now(),k:'d',ref:id,day:MI_TS.day,par:MI_TS.en});toast(old?'📌 Marque-page déplacé (avant : '+miLbl(old.ref)+')':'📌 Marque-page posé')}
  }else{
    const c=k||'',ex=a.find(b=>b.k=='p'&&b.ref==id&&(b.c||'')==c);
    if(ex){a=a.filter(b=>b!==ex);toast('Marque-page supprimé')}
    else{const o={id:Date.now(),k:'p',ref:id,par:MI_TS.en,day:MI_TS.day};if(c)o.c=c;a.push(o);toast('📌 Marque-page posé'+(c?' sur '+(MI_FRN[c]||c):''))}
  }
  miSetBM(a);
  const y=scrollY;miDraw().then(()=>scrollTo(0,y));
}
const miFmtDT=ms=>new Date(ms).toLocaleString('fr-FR',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
function miBmLine(b){
  const st=store(),pre='n:'+b.ref;
  const hasN=Object.keys(st).some(k=>(k===pre||k.indexOf(pre+'|')===0)&&typeof st[k]=='string'&&st[k]);
  const vs=b.ref.replace(/^.+ /,'');
  return '<div class="bmr"><button class="bmg" onclick="miGoBM('+b.id+')"><b>'+esc(b.par?parFr(b.par):'…')+'</b> · '+esc(vs)+(b.c?' · ['+esc(MI_FRN[b.c]||b.c)+']':'')+(b.k=='d'?'<span class="bmk d">Chnayim mikra</span>':'')
    +'<small>'+(b.day!=null?'Bloc '+(b.day+1)+' ('+JOURS[b.day]+')':'Bloc …')+' · posé le '+esc(miFmtDT(b.id))+'</small></button>'
    +'<span class="bmn'+(hasN?' on':'')+'" title="'+(hasN?'Note rattachée':'Aucune note')+'">📝</span><button class="bmx" onclick="miDelB('+b.id+')" aria-label="Supprimer">🗑</button></div>';
}
function showMiBMs(noFix){
  scr('Marque-pages','mibms');gc('marques-micra');
  const a=miBM(),o=x=>PILS.micra.noteOrder(x.ref)||{b:99,p:0,v:0};
  const L=a.filter(b=>b.k=='d').concat(a.filter(b=>b.k=='p').sort((x,y)=>o(x).b-o(y).b||o(x).p-o(y).p||o(x).v-o(y).v||String(x.c||'').localeCompare(String(y.c||''))));
  $('#m').innerHTML='<div class="bmh">📌 Tous mes marque-pages ('+L.length+')<small>Le marque-page Chnayim mikra est unique ; les autres sont des repères d’étude.</small></div>'
   +(L.length?L.map(miBmLine).join(''):'<div class="bme">Aucun. Touchez 📌 sur un verset ou, en mode Étude, sur un commentaire.</div>');
  if(!noFix&&a.some(b=>b.day==null||!b.par))miBmFix();
}
/* Anciens marque-pages sans paracha ni bloc : on les retrouve et on les complète */
async function miBmFix(){
  const a=miBM();let ch=false;
  for(const b of a){
    if(b.day!=null&&b.par)continue;
    try{const L=await miLocate(b.ref);if(L){const n=(await miBookNodes(L.book))[L.idx];b.day=L.day;b.par=n.en;ch=true}}catch(e){}
  }
  if(ch){miSetBM(a);if(SCREEN=='mibms')showMiBMs(true)}
}
async function miGoBM(id){
  const b=miBM().find(x=>x.id==id);if(!b)return;
  const L=await miLocate(b.ref);if(!L){toast('Verset introuvable');return}
  if(b.k=='d'){
    await miLoadWeek();
    const nodes=await miBookNodes(L.book);
    if(MI_WEEK&&nodes[L.idx]&&nodes[L.idx].ref===MI_WEEK.item.ref){go(miOpenCM,L.day,b.ref,MI_WEEK.item.ref);return}
  }
  go(miOpenList,L.book,L.idx,L.day,b.ref,b.c);
}
function miDelB(id){
  const a=miBM(),b=a.find(x=>x.id==id);if(!b||!confirm('Supprimer le marque-page '+miLbl(b.ref)+(b.c?' ['+(MI_FRN[b.c]||b.c)+']':'')+' ?'))return;
  miSetBM(a.filter(x=>x.id!=id));showMiBMs();
}

/* ---------- Commentaire long en fenêtre (Or HaChaïm) ---------- */
function miOH(ci,n){
  const base='c'+ci+'_'+n,A=OHA[base];if(!A)return;
  A.forEach((y,jx)=>delete OPEN[base+'_'+jx]);
  wdOpen('Or HaChaïm <small class="hb" style="direction:ltr">'+esc(miLbl(MI_TS.ids[n]))+'</small>',
    '<div class="cmt" data-k="Or HaChaim"><span class="lab tap" onclick="tglc('+ci+','+n+')">Traduire / masquer la traduction</span><button class="vb" onclick="vocC(this)" aria-label="Voyelles">אָ</button>'
    +A.map((y,jx)=>'<div class="blk">'+clean(y.he)+'</div><div class="tr" id="tr-'+base+'_'+jx+'"></div>').join('')+'</div>');
  $('#wdb').querySelectorAll('.blk').forEach(markAbbr);
}
