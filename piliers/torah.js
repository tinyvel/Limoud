/* Limoud – pilier TORAH (Houmach) : paracha de la semaine / Chnayim mikra, Rachi, Targoum Onkelos, commentateurs au choix.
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
const TFRN={Onkelos:'Targoum Onkelos',Rashi:'Rachi','Or HaChaim':'Or HaChaïm','Ramban':'Ramban','Ibn Ezra':'Ibn Ezra','Sforno':'Sforno','Kli Yakar':'Kli Yakar','Rashbam':'Rachbam','Chizkuni':'Hizkouni','Baal HaTurim':'Baal HaTourim','Torah Temimah':'Torah Temimah','Rav Hirsch':'Rav Hirsch','Siftei Chakhamim':'Siftei Hakhamim','Gur Aryeh':'Gour Aryé','Mizrachi':'Mizra’hi','Maskil LeDavid':'Maskil LeDavid','Levush HaOrah':'Levouch HaOrah'};
const TCAT=Object.keys(TCOM).map(k=>k+' | '+TFRN[k]).join('\n');
const TXT_SRC_T='<h3>Les textes</h3><p><b>Torah</b> (hébreu), <b>Targoum Onkelos</b>, <b>Rachi</b> et les commentateurs proposés par <a href="https://www.sefaria.org" target="_blank" rel="noopener">Sefaria</a> (sefaria.org), selon les licences indiquées au bas de chaque page.</p><h3>Découpage et calendrier</h3><p>Parachiot et division en sept blocs (un par jour) : données de Sefaria ; calendrier de la diaspora ou d’Israël au choix dans les réglages.</p><h3>Traductions</h3><p>Anglais de Sefaria quand il existe ; français généré automatiquement à partir de l’anglais ou de l’hébreu, toujours signalé « à vérifier ».</p>';
const TXT_AVT_T='<p><b>Fidélité au texte</b> : l’appli n’enlève aucun signe du texte original (voyelles, cantillation, meteg).</p><p><b>Traductions automatiques</b> : elles peuvent comporter des erreurs ; elles sont signalées « à vérifier ».</p><p><b>Étude</b> : l’étude ne remplace pas un maître ni le texte lui-même.</p>';
const OBJ_DEF_T='- Faciliter l’étude du Houmach et de ses principaux commentaires\n- Chnayim mikra ve’ehad targoum : le bloc du jour de la paracha de la semaine\n- Enregistrer questions et réflexions personnelles qu’inspire l’étude\n- Copier versets et commentaires pour toute citation éventuelle\n- Rendre accessibles les textes par des traductions disponibles ou automatiques';
const ATO_DEF_T='- Rachi et le Targoum Onkelos toujours à portée, masquables d’un appui\n- Jusqu’à 3 commentateurs au choix, parmi ceux de la Torah\n- Développer aussi fidèlement que possible les abréviations (rachey tevot)\n- Saisir toute question ou réflexion sur un verset, au fil de l’étude\n- Exporter tout ou partie de ses notes';
const tLbl=id=>{const m=id.match(/^(.+) (\d+:\d+)$/);return m?(BOOKFR[m[1]]||m[1])+' '+m[2]:id};
PILS.torah={
  id:'torah',name:'Torah',tag:'Paracha de la semaine · Houmach',cover:'img/torah_cover.webp',
  frn:TFRN,catDef:TCAT,defSel:['Or HaChaim','Ramban','Torah Temimah'],seed:Object.keys(TCOM),
  comFile:'commentateurs-torah.txt',objFile:'objectifs-torah.txt',atoFile:'atouts-torah.txt',
  src:TXT_SRC_T,avt:TXT_AVT_T,objDef:OBJ_DEF_T,atoDef:ATO_DEF_T,
  screen:'torah',bar:()=>tBar(),redraw:()=>tDraw(),showEntry:()=>showTorahEntry(),
  refFr:tLbl,
  noteKey:n=>'n:'+((TS.ids||[])[n]||''),
  noteOrder:id=>{const m=id.match(/^(Genesis|Exodus|Leviticus|Numbers|Deuteronomy) (\d+):(\d+)$/);return m?{b:BOOKS.indexOf(m[1]),p:+m[2],v:+m[3]}:null},
  settings:()=>tSettings()
};
/* ---------- État ---------- */
let TS={book:'',ref:'',en:'',he:'',al:[],day:0,week:false,ids:[],jump:''},TTOK=0,TBMN='',TWEEK=null,TWEEKP=null,TWEEKERR='',TWEEKK='',TODAY=new Date().getDay();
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
  const e=$('#twk');if(!e)return;
  e.textContent=TWEEK?parFr(TWEEK.item.displayValue.en)+' · '+(TWEEK.item.displayValue.he||''):(TWEEK===false?'Paracha indisponible – vérifiez la connexion':'Chargement…');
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
function showTorahEntry(){
  scr('Version '+VERSION,'');gc('torah');
  $('#m').innerHTML='<button class="spl" onclick="go(tOpenWeek)" aria-label="Entrer"><img src="img/torah_cover.webp" width="600" height="796" alt="Torah"></button><div class="spt">Touchez l’image : le bloc du jour</div><div class="spt" id="twk">Chargement…</div>'
    +'<button class="spi" onclick="go(tBooks)">📚 Houmach : les cinq livres</button><button class="spi" onclick="go(showTBMs)">📌 Marque-pages</button><button class="spi" onclick="go(showInfos)">ℹ️ Crédits, infos, réglages</button>';
  tLoadWeek().then(tWkSub);
}
/* ---------- Choix d'une paracha ---------- */
function tBooks(){
  scr('Houmach','tbooks');gc('livres');
  $('#m').innerHTML='<div style="margin-top:10px"></div>'+BOOKS.map(b=>'<button class="spi" onclick="go(tParashot,\''+b+'\')">'+BOOKFR[b]+' <span class="he">'+BOOKHE[b]+'</span></button>').join('');
}
let TBOOK='';
async function tParashot(book){
  TBOOK=book||TBOOK;book=TBOOK;scr(BOOKFR[book],'tplist');
  $('#m').innerHTML='<div id="msg">Chargement…</div>';
  try{
    const nodes=await tBookNodes(book);
    if(SCREEN!='tplist'||TBOOK!=book)return;
    $('#m').innerHTML='<div style="margin-top:10px"></div>'+nodes.map((n,i)=>'<button class="spi" onclick="go(tOpenList,\''+book+'\','+i+')">'+esc(parFr(n.en))+(n.he?' <span class="he">'+esc(n.he)+'</span>':'')+'<small>'+esc(tLbl(n.ref.replace(/-.*$/,'')))+'</small></button>').join('');
  }catch(e){$('#m').innerHTML='<div id="msg">Erreur : '+esc(e.message)+'<br>Vérifiez la connexion internet.</div>'}
}
async function tOpenList(book,i,day,jump){
  const n=(await tBookNodes(book))[i];if(!n)return;
  if(n.aliyot.length<7){scr(parFr(n.en),'torah');$('#m').innerHTML='<div id="msg">Découpage en 7 blocs indisponible pour cette parachat.</div>';return}
  tStart(n.en,n.he,n.ref,n.aliyot,day==null?0:day,false,jump);
}
async function tOpenWeek(){
  scr('Chnayim mikra','torah');
  $('#m').innerHTML='<div id="msg">Chargement…</div>';
  const w=await tLoadWeek();
  if(!w){$('#m').innerHTML='<div id="msg">Erreur : '+esc(TWEEKERR||'hors connexion')+'<br>Vérifiez la connexion internet.<br><br><button class="spi" onclick="TWEEKP=null;go(tOpenWeek)">Réessayer</button></div>';return}
  tStart(w.item.displayValue.en,w.item.displayValue.he,w.item.ref,w.aliyot,TODAY,true);
}
function tStart(en,he,ref,al,day,week,jump){
  TS={book:ref.split(/ \d/)[0],ref,en,he:he||'',al:al.slice(0,7),day,week:!!week,ids:[],jump:jump||''};
  jset(KP('cur'),{ref,en,he:TS.he,al:TS.al,day,week:TS.week});
  scr('Version '+VERSION,'torah');
  $('#m').innerHTML='<div id="bar"></div><div id="dafc"></div><div id="foot"></div>';
  gc('etude-torah');tDraw();
}
function tBar(){
  const sel=getSel(),hid=getHid(),d=jget(KPO('bms'),[]).find(b=>b.k=='d'),wk=TS.week;
  const names=TIMP.concat(sel);
  return '<div class="br"><button class="nv" onclick="tStep(-1)" aria-label="Bloc précédent">◀</button><button id="ref" onclick="go(tBooks)">'+esc(parFr(TS.en))+' · '+(TS.day+1)+'/7 ▾</button><button class="nv" onclick="tStep(1)" aria-label="Bloc suivant">▶</button>'
   +'<button onclick="go(showTBMs)" aria-label="Marque-pages">📌</button><button onclick="go(showNotes)">📝</button><button onclick="go(showInfos)">ℹ️</button>'
   +'<button id="fl" onclick="toggleLang()" aria-label="Langue des traductions"><span class="'+(LANG=='fr'?'on':'')+'">🇫🇷</span><span class="'+(LANG=='en'?'on':'')+'">🇬🇧</span></button></div>'
   +'<div class="br" id="days">'+JOURS.map((x,i)=>'<button class="cm'+(i==TS.day?' on':'')+(wk&&i==TODAY?' today':'')+'" onclick="tDay('+i+')">'+x.slice(0,3)+'.<br>'+(i+1)+'</button>').join('')+'</div>'
   +'<div class="br" id="cmrow">'+names.map((k,i)=>'<button class="cm'+(hid[k]?'':' on')+'" onclick="tToggle(\''+esc(k)+'\')">'+esc(TFRN[k]||k)+'</button>').join('')+'<button class="cm ot" onclick="go(showComs)">Autre…</button>'
   +(d&&TS.al.some(a=>tRefHas(a,d.ref))?'<button class="cm" onclick="tResume()">📌 Reprise '+esc(tLbl(d.ref))+'</button>':'')+'</div>';
}
function tToggle(k){const h=getHid();if(h[k])delete h[k];else h[k]=1;jset(KP('hid'),h);tDraw()}
function tDay(i){TS.day=i;TS.jump='';jset(KP('cur'),{ref:TS.ref,en:TS.en,he:TS.he,al:TS.al,day:i,week:TS.week});tDraw()}
async function tStep(d){
  const i=TS.day+d;
  if(i>=0&&i<=6){tDay(i);return}
  try{
    let book=TS.book,nodes=await tBookNodes(book),k=nodes.findIndex(n=>n.ref===TS.ref);
    if(k<0)k=nodes.findIndex(n=>n.aliyot[0]&&TS.ref.startsWith(n.aliyot[0].split('-')[0]));
    if(k<0){toast('Parachat introuvable');return}
    let nn=nodes[k+d];
    if(!nn){const bi=BOOKS.indexOf(book)+d;if(bi>=0&&bi<BOOKS.length){book=BOOKS[bi];const L=await tBookNodes(book);nn=d>0?L[0]:L[L.length-1]}}
    if(!nn){toast(d>0?'Dernière parachat du Houmach':'Première parachat du Houmach');return}
    if(nn.aliyot.length<7){toast('Découpage en 7 blocs indisponible pour '+parFr(nn.en));return}
    tStart(nn.en,nn.he,nn.ref,nn.aliyot,d>0?0:6,TWEEK&&TWEEK.item.ref===nn.ref);
  }catch(e){toast('Impossible : '+e.message)}
}
/* ---------- Affichage d'un bloc ---------- */
const tHeb=x=>/[\u05D0-\u05EA]/.test(x),tEn=x=>(x.match(/[A-Za-z]/g)||[]).length>(x.match(/[\u05D0-\u05EA]/g)||[]).length;
async function tDraw(){
  const tok=++TTOK,box=$('#dafc');if(!box)return;
  const ref=TS.al[TS.day];if($('#bar'))$('#bar').innerHTML=tBar();
  box.innerHTML='<div id="msg">Chargement du bloc…</div>';
  const mm=ref&&ref.match(/^(.+?) (\d+):(\d+)-(?:(\d+):)?(\d+)$/);
  if(!mm){box.innerHTML='<div id="msg">Bloc introuvable.</div>';return}
  const book=mm[1],c1=+mm[2],v1=+mm[3],c2=mm[4]?+mm[4]:c1,v2=+mm[5];
  const SEL=getSel(),HID=getHid(),NAMES=TIMP.concat(SEL),s=store();
  const BM=jget(KPO('bms'),[]);
  TRD={};OPEN={};CN={};TS.ids=[];
  const frag=document.createDocumentFragment();let N=0,lic='',hlic='',nf=[];
  try{
    for(let c=c1;c<=c2;c++){
      const [hr,ta,ra,...cm]=await Promise.all([tget(book+' '+c),tget('Onkelos '+book+' '+c),tget('Rashi on '+book+' '+c),...SEL.map(k=>HID[k]?{he:[],en:[]}:tcom(k,book,c))]);
      if(tok!=TTOK)return;
      if(!lic&&hr.v)lic='Anglais : '+hr.v+(hr.lic?' ('+hr.lic+')':'');
      if(!hlic&&hr.hv)hlic='Texte : '+hr.hv+(hr.hlic?' ('+hr.hlic+')':'');
      const he=hr.he,a=c==c1?v1:1,b=c==c2?v2:he.length,src={Onkelos:ta,Rashi:ra};
      SEL.forEach((k,i)=>src[k]=cm[i]);
      for(let v=a;v<=b;v++){
        N++;const n=N,id=book+' '+c+':'+v,nk='n:'+id;TS.ids[n]=id;
        const bd=BM.some(x=>x.k=='d'&&x.ref==id),bp=BM.some(x=>x.k=='p'&&x.ref==id);
        const card=document.createElement('div');card.className='v'+(bd?' hl':'')+(bp?' hp':'');card.id='s'+n;card.dataset.id=id;
        let h='<div class="vh"><span><b class="tap" onclick="tgl(\'g\','+n+')">'+c+':'+v+'</b>'+(bd?'<span class="bmk d">Reprise</span>':'')+(bp?'<span class="bmk p">Repère</span>':'')+'</span><span><button class="'+((bd||bp)?'on':'')+'" onclick="tOpenBM('+n+')" aria-label="Marque-page">📌</button><button class="'+(s[nk]?'on':'')+'" onclick="toggleNote('+n+')" aria-label="Ma note">✒️</button><button class="vb" onclick="vocP(this,'+n+')" aria-label="Voyelles">אָ</button></span></div>';
        h+='<div class="blk he">'+clean(he[v-1]||'')+'</div><div class="tr" id="tr-g'+n+'"></div>';
        TRD['g'+n]=[{he:he[v-1]||'',en:[].concat(hr.en[v-1]||[]).flat(9).join(' ')}];
        NAMES.forEach((k,ci)=>{
          if(HID[k])return;const x=src[k]||{he:[],en:[]};
          const H=[].concat(x.he[v-1]||[]).flat(9),E=[].concat(x.en[v-1]||[]).flat(9);
          let A;
          if(k=='Torah Temimah')A=H.filter(y=>y&&tHeb(y)).map(y=>({he:ttConv(y),en:''}));
          else A=H.map((y,q)=>({he:y||'',en:(()=>{const e=plain(E[q]||'');return tEn(e)?E[q]:''})()})).filter(y=>tHeb(y.he));
          if(!A.length)return;
          CN['c'+ci+'_'+n]=A.length;
          h+='<div class="cmt" data-k="'+esc(k)+'"><span class="lab tap" onclick="tglc('+ci+','+n+')">'+esc(TFRN[k]||k)+'</span><button class="vb" onclick="vocC(this)" aria-label="Voyelles">אָ</button>'
            +A.map((y,jx)=>{TRD['c'+ci+'_'+n+'_'+jx]=[{he:y.he,en:y.en}];return '<div class="blk">'+clean(y.he)+'</div><div class="tr" id="tr-c'+ci+'_'+n+'_'+jx+'"></div>'}).join('')+'</div>';
        });
        card.innerHTML=h;frag.append(card);
      }
    }
  }catch(e){box.innerHTML='<div id="msg">Texte indisponible (connexion ?).<br><button class="spi" onclick="tDraw()">Réessayer</button></div>';return}
  if(tok!=TTOK)return;
  box.innerHTML='';box.append(frag);box.querySelectorAll('.blk').forEach(markAbbr);
  $('#foot').innerHTML='Source : Sefaria (sefaria.org). '+esc([lic,hlic].filter(Boolean).join(' · '))+'<br>Le texte est reproduit tel quel, sans suppression de signes.';
  $('#sub').textContent=(TS.week?'Chnayim mikra · ':'')+JOURS[TS.day]+' — bloc '+(TS.day+1)+'/7 ('+NOMS[TS.day]+') · '+tLbl(ref.replace(/-.*$/,''));
  const j0=TS.jump;TS.jump='';
  if(j0){const e=[...box.querySelectorAll('.v')].find(x=>x.dataset.id==j0);if(e){e.scrollIntoView({block:'center'});return}}
  window.scrollTo(0,0);
}
/* ---------- Marque-pages : « d » = reprise de l'étude (un seul), « p » = repères libres ---------- */
function tOpenBM(n){
  TBMN=TS.ids[n];$('#tbmt').textContent=tLbl(TBMN);
  $('#tbmdel').style.display=jget(KPO('bms'),[]).some(b=>b.ref==TBMN)?'block':'none';
  $('#tbm').style.display='flex';
}
function tCloseBM(){$('#tbm').style.display='none'}
function tbmSet(k){
  let a=jget(KPO('bms'),[]);
  const old=k=='d'?a.find(b=>b.k=='d'):null;
  a=a.filter(b=>b!==old&&!(b.k==k&&b.ref==TBMN));
  a.push({id:Date.now(),k,ref:TBMN});jset(KPO('bms'),a);tCloseBM();
  toast(old?'📌 Reprise déplacée (avant : '+tLbl(old.ref)+')':'📌 Marque-page posé');
  const y=scrollY;tDraw().then(()=>scrollTo(0,y));
}
function tbmDel(){
  jset(KPO('bms'),jget(KPO('bms'),[]).filter(b=>b.ref!=TBMN));tCloseBM();toast('Marque-page supprimé');
  const y=scrollY;tDraw().then(()=>scrollTo(0,y));
}
function tbmLine(b){
  return '<div class="bmr"><button class="bmg" onclick="tGoRef(\''+b.ref+'\')"><b>'+esc(tLbl(b.ref))+'</b></button><button class="bmx" onclick="tDelB('+b.id+')" aria-label="Supprimer">🗑</button></div>';
}
function showTBMs(){
  scr('Marque-pages','tbms');gc('marques-torah');
  const a=jget(KPO('bms'),[]),d=a.filter(b=>b.k=='d'),p=a.filter(b=>b.k=='p').sort((x,y)=>PILS.torah.noteOrder(x.ref).b-PILS.torah.noteOrder(y.ref).b||PILS.torah.noteOrder(x.ref).p-PILS.torah.noteOrder(y.ref).p||PILS.torah.noteOrder(x.ref).v-PILS.torah.noteOrder(y.ref).v);
  $('#m').innerHTML='<div class="bmh">📌 Reprise<small>Où j’en suis dans l’étude (Chnayim mikra)</small></div>'
   +(d.length?d.map(tbmLine).join(''):'<div class="bme">Aucune. Touchez 📌 sur un verset, puis « Reprise ».</div>')
   +'<div class="bmh">📌 Repères<small>Mes repères de lecture</small></div>'
   +(p.length?p.map(tbmLine).join(''):'<div class="bme">Aucun. Touchez 📌 sur un verset, puis « Repère personnel ».</div>');
}
async function tGoRef(ref){
  const L=await tLocate(ref);if(!L){toast('Verset introuvable');return}
  go(()=>tOpenList(L.book,L.idx,L.day,ref));
}
function tDelB(id){
  const a=jget(KPO('bms'),[]),b=a.find(x=>x.id==id);if(!b||!confirm('Supprimer le marque-page '+tLbl(b.ref)+' ?'))return;
  jset(KPO('bms'),a.filter(x=>x.id!=id));showTBMs();
}
function tResume(){
  const d=jget(KPO('bms'),[]).find(b=>b.k=='d');if(!d)return;
  const k=TS.al.findIndex(a=>tRefHas(a,d.ref));if(k<0)return;
  TS.day=k;TS.jump=d.ref;tDraw();
}
