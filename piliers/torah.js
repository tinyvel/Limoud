/* Limoud – pilier MICRA (Torah / Houmach ; identifiant interne : « torah ») : paracha de la semaine / Chnayim mikra, Rachi, Targoum Onkelos, commentateurs au choix.
   Tout ce qui est propre à la Torah est ici ; le reste (notes, traduction, vocalisation, commentateurs…) est dans core/. */
const KPO=x=>'limoud-torah-'+x;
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
const TCOM={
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
const TIMP=['Onkelos','Rashi'];
/* Commentaires longs : affichés dans une fenêtre (un bouton les ouvre sous le verset) */
const TWIN=['Or HaChaim'];
const TFRN={Onkelos:'Targoum Onkelos',Rashi:'Rachi','Or HaChaim':'Or HaChaïm','Ramban':'Ramban','Ibn Ezra':'Ibn Ezra','Sforno':'Sforno','Kli Yakar':'Kli Yakar','Rashbam':'Rachbam','Chizkuni':'Hizkouni','Baal HaTurim':'Baal HaTourim','Torah Temimah':'Torah Temimah','Rav Hirsch':'Rav Hirsch','Siftei Chakhamim':'Siftei Hakhamim','Gur Aryeh':'Gour Aryé','Mizrachi':'Mizra’hi','Maskil LeDavid':'Maskil LeDavid','Levush HaOrah':'Levouch HaOrah'};
const TCAT=Object.keys(TCOM).map(k=>k+' | '+TFRN[k]).join('\n');
const TXT_SRC_T='<h3>Les textes</h3><p><b>Torah</b> (hébreu), <b>Targoum Onkelos</b>, <b>Rachi</b> et les commentateurs proposés par <a href="https://www.sefaria.org" target="_blank" rel="noopener">Sefaria</a> (sefaria.org), selon les licences indiquées au bas de chaque page.</p><h3>Découpage et calendrier</h3><p>Parachiot et division en sept blocs (un par jour) : données de Sefaria ; calendrier de la diaspora ou d’Israël au choix dans les réglages.</p><h3>La’azim de Rachi</h3><p>Moshe Catane, <i>Otzar La’azei Rashi</i> (Jérusalem, 1988), via Sefaria ; traductions françaises établies à partir des gloses hébraïques de Catane : à vérifier.</p><h3>Traductions</h3><p>Anglais de Sefaria quand il existe ; français généré automatiquement à partir de l’anglais ou de l’hébreu, toujours signalé « à vérifier ».</p>';
const TXT_AVT_T='<p><b>Fidélité au texte</b> : l’appli n’enlève aucun signe du texte original (voyelles, cantillation, meteg).</p><p><b>Traductions automatiques</b> : elles peuvent comporter des erreurs ; elles sont signalées « à vérifier ».</p><p><b>Étude</b> : l’étude ne remplace pas un maître ni le texte lui-même.</p>';
const OBJ_DEF_T='- Faciliter l’étude du Houmach et de ses principaux commentaires\n- Chnayim mikra ve’ehad targoum : le bloc du jour de la paracha de la semaine\n- Enregistrer questions et réflexions personnelles qu’inspire l’étude\n- Copier versets et commentaires pour toute citation éventuelle\n- Rendre accessibles les textes par des traductions disponibles ou automatiques';
const ATO_DEF_T='- Rachi et le Targoum Onkelos toujours à portée, masquables d’un appui ; Or HaChaïm s’ouvre dans une fenêtre\n- Jusqu’à 3 commentateurs au choix, parmi ceux de la Torah\n- Développer aussi fidèlement que possible les abréviations (rachey tevot)\n- Saisir toute question ou réflexion sur un verset, au fil de l’étude\n- Exporter tout ou partie de ses notes';
const tLbl=id=>{const m=id.match(/^(.+) (\d+:\d+)(?:\|(.+))?$/);return m?(BOOKFR[m[1]]||m[1])+' '+m[2]+(m[3]?' · '+(TFRN[m[3]]||m[3]):''):id};
PILS.torah={
  id:'torah',name:'Micra',title:'MICRA',tag:'Paracha de la semaine · Houmach',cover:'img/torah_cover.webp',
  frn:TFRN,catDef:TCAT,defSel:['Or HaChaim','Ramban','Torah Temimah'],seed:Object.keys(TCOM),
  comFile:'commentateurs-torah.txt',lexFile:'lexique-torah.txt',objFile:'objectifs-torah.txt',atoFile:'atouts-torah.txt',
  src:TXT_SRC_T,avt:TXT_AVT_T,objDef:OBJ_DEF_T,atoDef:ATO_DEF_T,
  screen:'torah',bar:()=>tBar(),redraw:()=>tDraw(),showEntry:()=>showTorahEntry(),
  refFr:tLbl,
  noteKey:n=>'n:'+((TS.ids||[])[n]||''),
  noteOrder:id=>{const m=id.match(/^(Genesis|Exodus|Leviticus|Numbers|Deuteronomy) (\d+):(\d+)(?:\|.+)?$/);return m?{b:BOOKS.indexOf(m[1]),p:+m[2],v:+m[3]}:null},
  settings:()=>tSettings()
};
/* ---------- État ---------- */
let LZTP=null;
const laazT=()=>LZTP||(LZTP=fetch('laazim/Torah.json').then(r=>r.ok?r.json():{v:{}}).catch(()=>({v:{}})));
/* La'azim de Rachi : les mots en vieux français deviennent cliquables (même moteur que pour le Talmud) */
async function tLaaz(box,tok){
  try{
    if(getHid().Rashi)return;
    const D=await laazT();if(tok!=TTOK)return;
    box.querySelectorAll('.v').forEach(card=>{
      const E=(D.v||{})[card.dataset.id];if(!E||!E.length)return;
      const blocks=[...card.querySelectorAll('.cmt[data-k="Rashi"] > .blk')];if(!blocks.length)return;
      lzMatch(E.map(e=>({l:e.l||'',h:e.h||'',o:e.o,m:e.f,n:e.n,nf:1})),blocks);
    });
  }catch(err){}
}
let TS={book:'',ref:'',en:'',he:'',al:[],day:0,mode:'et',ids:[],jump:'',jumpC:''},TTOK=0,TBMN='',TNOAUTO=false,OHA={},TWEEK=null,TWEEKP=null,TWEEKERR='',TWEEKK='',TODAY=new Date().getDay();
const TXC={};
const tIsr=()=>{const v=localStorage.getItem(KPO('israel'));if(v==='1')return true;if(v==='0')return false;try{return /^Asia\/(Jerusalem|Tel_Aviv)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)}catch(e){return false}};
function tSettings(){
  const i=tIsr();
  return '<h3>🗓 Calendrier de la paracha</h3><p>Diaspora ou Israël (un décalage d’une semaine existe certaines années).</p><div class="tsel"><button class="'+(i?'':'on')+'" onclick="tSetIsr(0)">Diaspora</button><button class="'+(i?'on':'')+'" onclick="tSetIsr(1)">Israël</button></div>';
}
function tSetIsr(v){
  try{localStorage.setItem(KPO('israel'),v?'1':'0')}catch(e){}
  TWEEK=null;TWEEKP=null;TWEEKK='';tLoadWeek();toast(v?'Calendrier d’Israël':'Calendrier de la diaspora');
  if(SCREEN=='infos')showInfos();
}
/* ---------- Données Sefaria ---------- */
const tget=n=>TXC[n]||(TXC[n]=j(API+'texts/'+encodeURIComponent(n)+'?context=0&commentary=0&pad=0').then(d=>({he:[].concat(d.he||[]),en:[].concat(d.text||[]),v:d.versionTitle||'',hv:d.heVersionTitle||'',lic:d.license||'',hlic:d.heLicense||''})).catch(()=>{delete TXC[n];return {he:[],en:[],v:'',hv:'',lic:'',hlic:''}}));
const tcom=async(k,b,c)=>{let x=await tget(TCOM[k].t(b,c));if(!x.he.length&&TCOM[k].t2)x=await tget(TCOM[k].t2(b,c));return x};
const IDX={};
async function tBookNodes(book){
  if(IDX[book])return IDX[book];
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
  return IDX[book]=nodes;
}
const tWkStart=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()-d.getDay())};
const tWkKey=()=>{const s=tWkStart();return s.getFullYear()+'-'+(s.getMonth()+1)+'-'+s.getDate()};
function tLoadWeek(){
  if(TWEEKK&&TWEEKK!==tWkKey()){TWEEK=null;TWEEKP=null;TWEEKK=''}
  TODAY=new Date().getDay();
  return TWEEKP=TWEEKP||(async()=>{
    try{
      const s0=tWkStart(),k0=tWkKey();
      const r=await fetch(API+'calendars?diaspora='+(tIsr()?0:1)+'&year='+s0.getFullYear()+'&month='+(s0.getMonth()+1)+'&day='+s0.getDate(),{cache:'no-store'});
      if(!r.ok)throw new Error(r.status);
      const c=await r.json();TWEEKK=k0;
      const it=c.calendar_items.find(x=>(typeof x.title=='string'?x.title:(x.title&&x.title.en))==='Parashat Hashavua');
      let al=(it.extraDetails&&it.extraDetails.aliyot)||[];
      if(al.length<7){const b=it.ref.split(/ \d/)[0];const n=(await tBookNodes(b)).find(n=>n.ref===it.ref);al=n?n.aliyot:[]}
      if(al.length<7)throw new Error('Découpage en 7 blocs introuvable pour '+it.ref);
      TWEEK={item:it,aliyot:al.slice(0,7)};
    }catch(e){TWEEK=false;TWEEKERR=e.message;TWEEKP=null}
    tWkSub();return TWEEK;
  })();
}
function tRefresh(){
  TODAY=new Date().getDay();
  if(TWEEKK&&TWEEKK!==tWkKey()){TWEEK=null;TWEEKP=null;TWEEKK='';if(PIL&&PIL.id=='torah')tLoadWeek()}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tRefresh()});
addEventListener('pageshow',tRefresh);addEventListener('focus',tRefresh);
(function nm(){const d=new Date();setTimeout(()=>{tRefresh();nm()},new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,0,0,3)-d+500)})();
function tWkSub(){
  const e=$('#twk');if(!e||jget(KP('cur'),null))return;
  e.textContent=TWEEK?'Paracha de la semaine : '+parFr(TWEEK.item.displayValue.en)+' · '+(TWEEK.item.displayValue.he||''):(TWEEK===false?'Paracha indisponible – vérifiez la connexion':'Chargement…');
}
function tRefHas(r,id){
  const q=r.match(/^(.+?) (\d+):(\d+)-(?:(\d+):)?(\d+)$/),m=id.match(/^(.+) (\d+):(\d+)$/);
  if(!q||!m||q[1]!=m[1])return false;
  const c=+m[2],v=+m[3],c1=+q[2],v1=+q[3],c2=q[4]?+q[4]:c1,v2=+q[5];
  return (c>c1||(c==c1&&v>=v1))&&(c<c2||(c==c2&&v<=v2));
}
async function tLocate(id){
  const m=id.match(/^(.+) (\d+):(\d+)$/);if(!m)return null;
  const nodes=await tBookNodes(m[1]);
  for(let i=0;i<nodes.length;i++){const al=nodes[i].aliyot;for(let d=0;d<al.length&&d<7;d++)if(tRefHas(al[d],id))return {book:m[1],idx:i,day:d}}
  return null;
}
function ttConv(h){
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
const tBM=()=>jget(KPO('bms'),[]),tSetBM=a=>jset(KPO('bms'),a);
function tSave(){jset(KP('cur'),{ref:TS.ref,en:TS.en,he:TS.he,al:TS.al,day:TS.day,mode:TS.mode})}
function tEntrySub(){
  const c=jget(KP('cur'),null);
  return c&&c.ref?'Reprendre : '+parFr(c.en)+' · '+JOURS[c.day]+(c.mode=='cm'?' · Chnayim mikra':''):'Paracha de la semaine';
}
function showTorahEntry(){
  scr('Version '+VERSION,'');gc('torah');
  $('#m').innerHTML='<button class="spl" onclick="go(tOpenLast)" aria-label="Entrer"><img src="img/torah_cover.webp" width="600" height="796" alt="Micra"></button><div class="spt">Touchez l’image pour entrer</div><div class="spt" id="twk">'+esc(tEntrySub())+'</div>'
    +'<button class="spi" onclick="go(tBooks)">📚 Houmach : les cinq livres</button><button class="spi" onclick="go(showTBMs)">📌 Marque-pages</button><button class="spi" onclick="go(showInfos)">ℹ️ Crédits, infos, réglages</button>';
  tLoadWeek().then(tWkSub);
}
/* ---------- Choix d'une paracha ---------- */
function tBooks(){
  scr('Houmach','tbooks');gc('livres');
  $('#m').innerHTML='<div style="margin-top:10px"></div>'+BOOKS.map(b=>'<button class="spi pr" onclick="go(tParashot,\''+b+'\')"><span class="pn"><span>'+BOOKFR[b]+'</span><span class="he">'+BOOKHE[b]+'</span></span></button>').join('');
}
let TBOOK='';
async function tParashot(book){
  TBOOK=book||TBOOK;book=TBOOK;scr(BOOKFR[book],'tplist');
  $('#m').innerHTML='<div id="msg">Chargement…</div>';
  try{
    const nodes=await tBookNodes(book);
    if(SCREEN!='tplist'||TBOOK!=book)return;
    $('#m').innerHTML='<div style="margin-top:10px"></div>'+nodes.map((n,i)=>'<button class="spi pr" onclick="go(tOpenList,\''+book+'\','+i+')"><span class="pn"><span>'+esc(parFr(n.en))+'</span>'+(n.he?'<span class="he">'+esc(n.he)+'</span>':'')+'</span><small>'+esc(tLbl(n.ref.replace(/-.*$/,'')))+'</small></button>').join('');
  }catch(e){$('#m').innerHTML='<div id="msg">Erreur : '+esc(e.message)+'<br>Vérifiez la connexion internet.</div>'}
}
/* ---------- Ouverture : mode « Étude » (toute paracha) ou « Chnayim mikra » (paracha de la semaine) ---------- */
function tFail(e){scr('Version '+VERSION,'torah');$('#m').innerHTML='<div id="msg">Erreur : '+esc(e&&e.message||'hors connexion')+'<br>Vérifiez la connexion internet.</div>'}
async function tOpenList(book,i,day,jump,jumpC){
  const n=(await tBookNodes(book))[i];if(!n)return;
  if(n.aliyot.length<7){scr(parFr(n.en),'torah');$('#m').innerHTML='<div id="msg">Découpage en 7 blocs indisponible pour cette parachat.</div>';return}
  tStart(n.en,n.he,n.ref,n.aliyot,day==null?0:day,'et',jump,jumpC);
}
async function tOpenCM(day,jump,ref){
  scr('Chnayim mikra','torah');$('#m').innerHTML='<div id="msg">Chargement…</div>';
  const w=await tLoadWeek();
  if(!w){tFail(new Error(TWEEKERR||'hors connexion'));return}
  const d=day!=null&&(!ref||ref===w.item.ref)?day:TODAY;
  tStart(w.item.displayValue.en,w.item.displayValue.he,w.item.ref,w.aliyot,d,'cm',jump);
}
/* Appui sur l'image : le dernier bloc consulté, sinon le bloc du jour de la paracha de la semaine */
async function tOpenLast(){
  const c=jget(KP('cur'),null);
  if(c&&c.ref&&c.al&&c.al.length==7){
    if(c.mode=='cm')return tOpenCM(c.day,'',c.ref);
    return tStart(c.en,c.he,c.ref,c.al,c.day,'et');
  }
  scr('Version '+VERSION,'torah');$('#m').innerHTML='<div id="msg">Chargement…</div>';
  const w=await tLoadWeek();
  if(!w){tFail(new Error(TWEEKERR||'hors connexion'));return}
  tStart(w.item.displayValue.en,w.item.displayValue.he,w.item.ref,w.aliyot,TODAY,'et');
}
/* Bouton « Chnayim mikra » : grisé = Étude ; actif = bloc du jour de la semaine + marque-page unique, Rachi et Targoum seuls */
async function tCM(){
  if(TS.mode=='cm'){
    const p=jget(KP('prev'),null);
    if(p&&p.ref&&p.al&&p.al.length==7)tStart(p.en,p.he,p.ref,p.al,p.day,'et');
    else tStart(TS.en,TS.he,TS.ref,TS.al,TS.day,'et');
    return;
  }
  jset(KP('prev'),{ref:TS.ref,en:TS.en,he:TS.he,al:TS.al,day:TS.day});
  const w=await tLoadWeek();
  if(!w){toast('Paracha de la semaine indisponible (connexion ?)');return}
  const d=tBM().find(b=>b.k=='d');
  TNOAUTO=true; /* on arrive au début du bloc du jour ; le retour au marque-page se décide dans la fenêtre */
  tStart(w.item.displayValue.en,w.item.displayValue.he,w.item.ref,w.aliyot,TODAY,'cm','');
  if(d)tAskCM(d);
}
/* Fenêtre par-dessus le bloc du jour : revenir au dernier marque-page Chnayim mikra ? */
function tAskCM(d){
  bmqOpen('Dernier marque-page Chnayim mikra','<b>'+esc(d.par?parFr(d.par):'…')+'</b> · '+esc(tLbl(d.ref))+'<br>'+(d.day!=null?'Bloc '+(d.day+1)+' ('+JOURS[d.day]+') · ':'')+'posé le '+esc(tFmtDT(d.id)),
    ()=>tGoCM(d),
    ()=>{tSetBM(tBM().filter(x=>x.id!=d.id));toast('Marque-page supprimé');tDraw()});
}
function tGoCM(d){
  const k=TS.al.findIndex(a=>tRefHas(a,d.ref));
  if(k>=0){TS.day=k;TS.jump=d.ref;tSave();tDraw();return}
  tGoBM(d.id);
}
function tShell(){
  scr('Version '+VERSION,'torah');
  $('#m').innerHTML='<div id="bar"></div><div id="dafc"></div><div id="foot"></div>';
}
/* Retour sur l'écran de lecture (depuis Notes, Infos…) : on réaffiche l'état courant, sans rien réinitialiser */
function tReturn(){tShell();tDraw()}
function tStart(en,he,ref,al,day,mode,jump,jumpC){
  TS={book:ref.split(/ \d/)[0],ref,en,he:he||'',al:al.slice(0,7),day,mode:mode||'et',ids:[],jump:jump||'',jumpC:jumpC||''};
  tSave();tShell();CURF=tReturn;gc(TS.mode=='cm'?'chnayim-mikra':'etude-torah');tDraw();
}
function tBar(){
  const cm=TS.mode=='cm',sel=cm?[]:getSel(),hid=getHid(),d=tBM().find(b=>b.k=='d');
  const wk=TWEEK&&TWEEK.item.ref===TS.ref,names=TIMP.concat(sel);
  const dk=d?TS.al.findIndex(a=>tRefHas(a,d.ref)):-1;
  return '<div class="br" id="prow"><button class="nv" onclick="tPar(-1)" aria-label="Paracha précédente"'+(cm?' disabled':'')+'>◀</button><button id="ref" onclick="go(tBooks)">'+esc(parFr(TS.en))+(TS.he?' · '+esc(TS.he):'')+'</button><button class="nv" onclick="tPar(1)" aria-label="Paracha suivante"'+(cm?' disabled':'')+'>▶</button></div>'
   +'<div class="br" id="days">'+JOURS.map((x,i)=>'<button class="cm'+(i==TS.day?' on':'')+(wk&&i==TODAY?' today':'')+'" onclick="tDay('+i+')">'+x.slice(0,3)+'.<br>'+(i+1)+'</button>').join('')+'</div>'
   +'<div class="br" id="trow"><button onclick="go(showTBMs)" aria-label="Marque-pages">📌</button><button onclick="go(showNotes)" aria-label="Mes notes">📝</button><button onclick="go(showInfos)" aria-label="Infos">ℹ️</button>'
   +'<button id="fl" onclick="toggleLang()" aria-label="Langue des traductions"><span class="'+(LANG=='fr'?'on':'')+'">🇫🇷</span><span class="'+(LANG=='en'?'on':'')+'">🇬🇧</span></button>'
   +'<button class="zb" onclick="zoomToggle()" aria-label="Taille du texte"><img src="img/zoom.png" width="26" height="26" alt=""></button>'
   +'<button id="cmb" class="'+(cm?'on':'')+'" onclick="tCM()">Chnayim mikra</button></div>'
   +'<div class="br" id="cmrow">'+names.map(k=>'<button class="cm'+(hid[k]?'':' on')+'" onclick="tToggle(\''+esc(k)+'\')">'+esc(TFRN[k]||k)+'</button>').join('')+(cm?'':'<button class="cm ot" onclick="go(showComs)">Autre…</button>')
   +(cm&&dk>=0&&dk!=TS.day?'<button class="cm" onclick="tResume()">📌 '+JOURS[dk].slice(0,3)+'. '+esc(d.ref.replace(/^.+ /,''))+'</button>':'')+'</div>';
}
function tToggle(k){const h=getHid();if(h[k])delete h[k];else h[k]=1;jset(KP('hid'),h);tDraw()}
function tDay(i){TS.day=i;TS.jump='';TS.jumpC='';tSave();tDraw()}
function tResume(){
  const d=tBM().find(b=>b.k=='d');if(!d)return;
  const k=TS.al.findIndex(a=>tRefHas(a,d.ref));if(k<0)return;
  TS.day=k;TS.jump=d.ref;tSave();tDraw();
}
/* Flèches ◀ ▶ du nom de la paracha : paracha précédente / suivante (mode Étude) */
async function tPar(d){
  if(TS.mode=='cm')return;
  try{
    let book=TS.book,nodes=await tBookNodes(book),k=nodes.findIndex(n=>n.ref===TS.ref);
    if(k<0)k=nodes.findIndex(n=>n.aliyot[0]&&TS.ref.startsWith(n.aliyot[0].split('-')[0]));
    if(k<0){toast('Parachat introuvable');return}
    let nn=nodes[k+d];
    if(!nn){const bi=BOOKS.indexOf(book)+d;if(bi>=0&&bi<BOOKS.length){book=BOOKS[bi];const L=await tBookNodes(book);nn=d>0?L[0]:L[L.length-1]}}
    if(!nn){toast(d>0?'Dernière parachat du Houmach':'Première parachat du Houmach');return}
    if(nn.aliyot.length<7){toast('Découpage en 7 blocs indisponible pour '+parFr(nn.en));return}
    tStart(nn.en,nn.he,nn.ref,nn.aliyot,0,'et');
  }catch(e){toast('Impossible : '+e.message)}
}
/* ---------- Affichage d'un bloc ---------- */
const tHeb=x=>/[\u05D0-\u05EA]/.test(x),tEn=x=>(x.match(/[A-Za-z]/g)||[]).length>(x.match(/[\u05D0-\u05EA]/g)||[]).length;
async function tDraw(){
  const tok=++TTOK,box=$('#dafc'),noauto=TNOAUTO;TNOAUTO=false;if(!box)return;
  const ref=TS.al[TS.day],cm=TS.mode=='cm';if($('#bar'))$('#bar').innerHTML=tBar();
  box.innerHTML='<div id="msg">Chargement du bloc…</div>';
  const mm=ref&&ref.match(/^(.+?) (\d+):(\d+)-(?:(\d+):)?(\d+)$/);
  if(!mm){box.innerHTML='<div id="msg">Bloc introuvable.</div>';return}
  const book=mm[1],c1=+mm[2],v1=+mm[3],c2=mm[4]?+mm[4]:c1,v2=+mm[5];
  const SEL=cm?[]:getSel(),HID=getHid(),NAMES=TIMP.concat(SEL),s=store(),BM=tBM();
  TRD={};OPEN={};CN={};OHA={};TS.ids=[];
  const frag=document.createDocumentFragment();let N=0,lic='',hlic='';
  try{
    for(let c=c1;c<=c2;c++){
      const [hr,ta,ra,...cmx]=await Promise.all([tget(book+' '+c),tget('Onkelos '+book+' '+c),tget('Rashi on '+book+' '+c),...SEL.map(k=>HID[k]?{he:[],en:[]}:tcom(k,book,c))]);
      if(tok!=TTOK)return;
      if(!lic&&hr.v)lic='Anglais : '+hr.v+(hr.lic?' ('+hr.lic+')':'');
      if(!hlic&&hr.hv)hlic='Texte : '+hr.hv+(hr.hlic?' ('+hr.hlic+')':'');
      const he=hr.he,a=c==c1?v1:1,b=c==c2?v2:he.length,src={Onkelos:ta,Rashi:ra};
      SEL.forEach((k,i)=>src[k]=cmx[i]);
      for(let v=a;v<=b;v++){
        N++;const n=N,id=book+' '+c+':'+v,nk='n:'+id;TS.ids[n]=id;
        const bd=cm&&BM.some(x=>x.k=='d'&&x.ref==id),bp=!cm&&BM.some(x=>x.k=='p'&&x.ref==id&&!x.c);
        const card=document.createElement('div');card.className='v'+(bd?' hl':'')+(bp?' hp':'');card.id='s'+n;card.dataset.id=id;
        let h='<div class="vh"><span><b class="tap" onclick="tgl(\'g\','+n+')">'+c+':'+v+'</b>'+(bd?'<span class="bmk d">Chnayim mikra</span>':'')+(bp?'<span class="bmk p">Repère</span>':'')+'</span><span><button class="'+((bd||bp)?'on':'')+'" onclick="tPin('+n+')" aria-label="Marque-page">📌</button><button class="'+(s[nk]?'on':'')+'" data-nk="'+esc(nk)+'" onclick="toggleNote('+n+')" aria-label="Ma note">✒️</button><button class="vb" onclick="vocP(this,'+n+')" aria-label="Voyelles">אָ</button></span></div>';
        h+='<div class="blk he">'+clean(he[v-1]||'')+'</div>'+(cm?'<div class="blk he dbl">'+clean(he[v-1]||'')+'</div>':'')+'<div class="tr" id="tr-g'+n+'"></div>';
        TRD['g'+n]=[{he:he[v-1]||'',en:[].concat(hr.en[v-1]||[]).flat(9).join(' ')}];
        NAMES.forEach((k,ci)=>{
          if(HID[k])return;const x=src[k]||{he:[],en:[]};
          const H=[].concat(x.he[v-1]||[]).flat(9),E=[].concat(x.en[v-1]||[]).flat(9);
          let A;
          if(k=='Torah Temimah')A=H.filter(y=>y&&tHeb(y)).map(y=>({he:ttConv(y),en:''}));
          else A=H.map((y,q)=>({he:y||'',en:(()=>{const e=plain(E[q]||'');return tEn(e)?E[q]:''})()})).filter(y=>tHeb(y.he));
          if(!A.length)return;
          CN['c'+ci+'_'+n]=A.length;
          const ck=nk+'|'+k,pin=!cm&&BM.some(y=>y.k=='p'&&y.ref==id&&y.c==k);
          const win=TWIN.includes(k);if(win){OHA['c'+ci+'_'+n]=A;A.forEach((y,jx)=>{TRD['c'+ci+'_'+n+'_'+jx]=[{he:y.he,en:y.en}]})}
          h+='<div class="cmt" data-k="'+esc(k)+'"><span class="lab tap" onclick="'+(win?'tOH':'tglc')+'('+ci+','+n+')">'+esc(TFRN[k]||k)+'</span>'
            +(cm?'':'<button class="vb pn'+(pin?' on':'')+'" onclick="tPin('+n+',\''+esc(k)+'\')" aria-label="Marque-page sur ce commentaire">📌</button>')
            +'<button class="vb pn'+(s[ck]?' on':'')+'" data-nk="'+esc(ck)+'" onclick="openNote(\''+esc(ck)+'\')" aria-label="Ma note sur ce commentaire">✒️</button>'+(win?'':'<button class="vb" onclick="vocC(this)" aria-label="Voyelles">אָ</button>')
            +(win?'<div><button class="ohb" onclick="tOH('+ci+','+n+')">📖 Ouvrir ('+A.length+' remarque'+(A.length>1?'s':'')+')</button></div>':A.map((y,jx)=>{TRD['c'+ci+'_'+n+'_'+jx]=[{he:y.he,en:y.en}];return '<div class="blk"'+(y.en?' data-en="'+esc(plain(y.en))+'"':'')+'>'+clean(y.he)+'</div><div class="tr" id="tr-c'+ci+'_'+n+'_'+jx+'"></div>'}).join(''))+'</div>';
        });
        card.innerHTML=h;frag.append(card);
      }
    }
  }catch(e){box.innerHTML='<div id="msg">Texte indisponible (connexion ?).<br><button class="spi" onclick="tDraw()">Réessayer</button></div>';return}
  await LEXRDY;
  if(tok!=TTOK)return;
  box.innerHTML='';box.append(frag);box.querySelectorAll('.blk').forEach(markAbbr);
  tLaaz(box,tok);
  $('#foot').innerHTML='Source : Sefaria (sefaria.org). '+esc([lic,hlic].filter(Boolean).join(' · '))+'<br>Le texte est reproduit tel quel, sans suppression de signes.';
  let j0=TS.jump;const jc=TS.jumpC;TS.jump='';TS.jumpC='';
  if(!j0&&cm&&!noauto){const d=BM.find(x=>x.k=='d');if(d&&tRefHas(ref,d.ref))j0=d.ref}
  if(j0){
    const e=[...box.querySelectorAll('.v')].find(x=>x.dataset.id==j0);
    if(e){const cx=jc&&[...e.querySelectorAll('.cmt')].find(z=>z.dataset.k==jc);(cx||e).scrollIntoView({block:'center'});return}
  }
  window.scrollTo(0,0);
}
/* ---------- Marque-pages ----------
   Mode Chnayim mikra : un seul marque-page (« d »), sur un verset précis.
   Mode Étude : autant de repères (« p ») que l'on veut, sur un verset ou sur un commentaire. */
function tPin(n,k){
  const id=TS.ids[n],cm=TS.mode=='cm';let a=tBM();
  if(cm){
    const old=a.find(b=>b.k=='d');
    a=a.filter(b=>b!==old);
    if(old&&old.ref==id)toast('Marque-page supprimé');
    else{a.push({id:Date.now(),k:'d',ref:id,day:TS.day,par:TS.en});toast(old?'📌 Marque-page déplacé (avant : '+tLbl(old.ref)+')':'📌 Marque-page posé')}
  }else{
    const c=k||'',ex=a.find(b=>b.k=='p'&&b.ref==id&&(b.c||'')==c);
    if(ex){a=a.filter(b=>b!==ex);toast('Marque-page supprimé')}
    else{const o={id:Date.now(),k:'p',ref:id,par:TS.en,day:TS.day};if(c)o.c=c;a.push(o);toast('📌 Marque-page posé'+(c?' sur '+(TFRN[c]||c):''))}
  }
  tSetBM(a);
  const y=scrollY;tDraw().then(()=>scrollTo(0,y));
}
const tFmtDT=ms=>new Date(ms).toLocaleString('fr-FR',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
function tbmLine(b){
  const st=store(),pre='n:'+b.ref;
  const hasN=Object.keys(st).some(k=>(k===pre||k.indexOf(pre+'|')===0)&&typeof st[k]=='string'&&st[k]);
  const vs=b.ref.replace(/^.+ /,'');
  return '<div class="bmr"><button class="bmg" onclick="tGoBM('+b.id+')"><b>'+esc(b.par?parFr(b.par):'…')+'</b> · '+esc(vs)+(b.c?' · ['+esc(TFRN[b.c]||b.c)+']':'')+(b.k=='d'?'<span class="bmk d">Chnayim mikra</span>':'')
    +'<small>'+(b.day!=null?'Bloc '+(b.day+1)+' ('+JOURS[b.day]+')':'Bloc …')+' · posé le '+esc(tFmtDT(b.id))+'</small></button>'
    +'<span class="bmn'+(hasN?' on':'')+'" title="'+(hasN?'Note rattachée':'Aucune note')+'">📝</span><button class="bmx" onclick="tDelB('+b.id+')" aria-label="Supprimer">🗑</button></div>';
}
function showTBMs(noFix){
  scr('Marque-pages','tbms');gc('marques-torah');
  const a=tBM(),o=x=>PILS.torah.noteOrder(x.ref)||{b:99,p:0,v:0};
  const L=a.filter(b=>b.k=='d').concat(a.filter(b=>b.k=='p').sort((x,y)=>o(x).b-o(y).b||o(x).p-o(y).p||o(x).v-o(y).v||String(x.c||'').localeCompare(String(y.c||''))));
  $('#m').innerHTML='<div class="bmh">📌 Tous mes marque-pages ('+L.length+')<small>Le marque-page Chnayim mikra est unique ; les autres sont des repères d’étude.</small></div>'
   +(L.length?L.map(tbmLine).join(''):'<div class="bme">Aucun. Touchez 📌 sur un verset ou, en mode Étude, sur un commentaire.</div>');
  if(!noFix&&a.some(b=>b.day==null||!b.par))tBmFix();
}
/* Anciens marque-pages sans paracha ni bloc : on les retrouve et on les complète */
async function tBmFix(){
  const a=tBM();let ch=false;
  for(const b of a){
    if(b.day!=null&&b.par)continue;
    try{const L=await tLocate(b.ref);if(L){const n=(await tBookNodes(L.book))[L.idx];b.day=L.day;b.par=n.en;ch=true}}catch(e){}
  }
  if(ch){tSetBM(a);if(SCREEN=='tbms')showTBMs(true)}
}
async function tGoBM(id){
  const b=tBM().find(x=>x.id==id);if(!b)return;
  const L=await tLocate(b.ref);if(!L){toast('Verset introuvable');return}
  if(b.k=='d'){
    await tLoadWeek();
    const nodes=await tBookNodes(L.book);
    if(TWEEK&&nodes[L.idx]&&nodes[L.idx].ref===TWEEK.item.ref){go(tOpenCM,L.day,b.ref,TWEEK.item.ref);return}
  }
  go(tOpenList,L.book,L.idx,L.day,b.ref,b.c);
}
function tDelB(id){
  const a=tBM(),b=a.find(x=>x.id==id);if(!b||!confirm('Supprimer le marque-page '+tLbl(b.ref)+(b.c?' ['+(TFRN[b.c]||b.c)+']':'')+' ?'))return;
  tSetBM(a.filter(x=>x.id!=id));showTBMs();
}

/* ---------- Commentaire long en fenêtre (Or HaChaïm) ---------- */
function tOH(ci,n){
  const base='c'+ci+'_'+n,A=OHA[base];if(!A)return;
  A.forEach((y,jx)=>delete OPEN[base+'_'+jx]);
  wdOpen('Or HaChaïm <small class="hb" style="direction:ltr">'+esc(tLbl(TS.ids[n]))+'</small>',
    '<div class="cmt" data-k="Or HaChaim"><span class="lab tap" onclick="tglc('+ci+','+n+')">Traduire / masquer la traduction</span><button class="vb" onclick="vocC(this)" aria-label="Voyelles">אָ</button>'
    +A.map((y,jx)=>'<div class="blk">'+clean(y.he)+'</div><div class="tr" id="tr-'+base+'_'+jx+'"></div>').join('')+'</div>');
  $('#wdb').querySelectorAll('.blk').forEach(markAbbr);
}
