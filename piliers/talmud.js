/* Limoud – pilier TALMUD (Talmud de Babylone, Daf Yomi). Tout ce qui est propre au Talmud est ici ; le reste est dans core/. */
const TR=[['Berakhot','Berakhot',64,'a'],['Shabbat','Chabbat',157,'b'],['Eruvin','Erouvin',105,'a'],['Pesachim','Pessa’him',121,'b'],['Rosh Hashanah','Roch Hachana',35,'a'],['Yoma','Yoma',88,'a'],['Sukkah','Souccah',56,'b'],['Beitzah','Beitsa',40,'b'],['Taanit','Ta’anit',31,'a'],['Megillah','Meguila',32,'a'],['Moed Katan','Moed Katan',29,'a'],['Chagigah','’Haguiga',27,'a'],['Yevamot','Yevamot',122,'b'],['Ketubot','Ketoubot',112,'b'],['Nedarim','Nedarim',91,'b'],['Nazir','Nazir',66,'b'],['Sotah','Sota',49,'b'],['Gittin','Guittin',90,'b'],['Kiddushin','Kidouchin',82,'b'],['Bava Kamma','Bava Kama',119,'b'],['Bava Metzia','Bava Metsia',119,'a'],['Bava Batra','Bava Batra',176,'b'],['Sanhedrin','Sanhédrin',113,'b'],['Makkot','Makkot',24,'b'],['Shevuot','Chevouot',49,'b'],['Avodah Zarah','Avoda Zara',76,'b'],['Horayot','Horayot',14,'a'],['Zevachim','Zevahim',120,'b'],['Menachot','Menahot',110,'a'],['Chullin','’Houlin',142,'a'],['Bekhorot','Bekhorot',61,'a'],['Arakhin','Arakhin',34,'a'],['Temurah','Temoura',34,'a'],['Keritot','Keritot',28,'b'],['Meilah','Meïla',22,'a'],['Niddah','Nida',73,'a']];
const FRN={Rashi:'Rachi',Tosafot:'Tossafot',Maharsha:'Maharsha',Steinsaltz:'Steinsaltz',Rashbam:'Rachbam',Ritva:'Ritva',Rashba:'Rachba',Ran:'Ran',Meiri:'Meiri',Rosh:'Rosh',Rif:'Rif','Rabbeinu Chananel':'Rabbénou ’Hananel','Tosafot Yeshanim':'Tossafot Yéchanim','Tosafot Rid':'Tossafot Rid','Tosafot HaRosh':'Tossafot HaRosh','Yad Ramah':'Yad Ramah','Rabbeinu Gershom':'Rabbénou Guerchom','Rabbeinu Yonah':'Rabbénou Yona'};
const CAT_DEF=`Rashi | Rachi
Tosafot | Tossafot
Maharsha | Maharsha
Steinsaltz | Steinsaltz
Rashbam | Rachbam
Ritva | Ritva
Rashba | Rachba
Ran | Ran
Meiri | Meiri
Rosh | Rosh
Rif | Rif
Tosafot Rid | Tossafot Rid
Tosafot HaRosh | Tossafot HaRosh
Tosafot Yeshanim | Tossafot Yéchanim
Rabbeinu Chananel | Rabbénou ’Hananel
Rabbeinu Gershom | Rabbénou Guerchom
Yad Ramah | Yad Ramah
Nimukei Yosef | Nimouké Yossef
Shita Mekubetzet | Chita Mékoubetsèt
Maharam | Maharam`;
const taIdx=n=>TR.findIndex(x=>x[0]==n);
const trFr=n=>(TR[taIdx(n)]||[n,n])[1];
const refOf=c=>c.t+' '+c.n+c.s;
const refFr=id=>{const m=id.match(/^(.+?) (\d+[ab])(?::(\d+))?(?:\|(.+))?$/);return m?trFr(m[1])+' '+m[2]+(m[3]?' · §'+m[3]:'')+(m[4]?' · '+(FRN[m[4]]||m[4]):''):id};
const ATO_DEF=`- Une page à la fois, face à ses commentaires : commentateurs au choix (3 au maximum), dont les noms s’inscrivent dans le bandeau
- Daf Yomi du jour en un appui, ou n’importe quelle page de n’importe quel traité
- Traductions à la demande : un appui sur le numéro §, ou sur le nom d’un commentateur, affiche sa traduction ; 🇫🇷🇬🇧 change la langue
- Le gras de Sefaria (mots du texte original, par opposition aux explications) est repris dans la traduction française, de façon approximative
- Abréviations (ראשי תיבות) soulignées en bleu pointillé : un appui en donne le développement et sa traduction (lexique établi par Claude, à vérifier)
- Le bouton « Daf Yomi » s’allume quand la page du jour est affichée ; un appui ouvre la page du jour et propose de revenir à votre dernier marque-page Daf Yomi (Aller / Supprimer / Annuler)\n- 📌 Marque-pages sur les paragraphes et sur les commentaires : en mode Daf Yomi, le marque-page Daf Yomi (avec l’indication de votre retard) ; sinon un repère d’étude par traité\n- ✒️ Notes aussi sur les commentaires
- ✒️ Questions et réflexions personnelles, exportables en tout ou partie`;
const OBJ_DEF='- Faciliter l’étude du Talmud de Babylone, page par page (Daf Yomi ou page au choix)\n- Accès à Rachi, aux Tossafot et au Maharsha, face au texte\n- Enregistrer questions et réflexions personnelles qu’inspire l’étude de ces textes';
const TXT_SRC='<h3>Les textes</h3><p><b>Talmud de Babylone</b> (araméen et hébreu), les commentateurs proposés par Sefaria (par exemple <b>Rachi</b>, <b>Tossafot</b>, <b>Maharsha</b>, <b>Steinsaltz</b>) : <b>Sefaria</b> (sefaria.org). Chaque texte garde la licence indiquée sur Sefaria ; la version et la licence du texte affiché sont rappelées en bas de chaque page.</p><p><b>Steinsaltz</b> : commentaire du rabbin Adin Even-Israel Steinsaltz, tel que publié par Sefaria dans la « William Davidson Edition » (Koren Publishers, Milta), sous licence Creative Commons CC BY-NC (usage non commercial).</p><p><b>Anglais</b> : traduction de Sefaria quand elle existe ; sinon, traduction automatique de l’hébreu ou de l’araméen, signalée « à vérifier ».</p><p><b>Français</b> : traduction automatique de l’anglais de Sefaria (ou de l’hébreu s’il n’y a pas d’anglais), toujours signalée « à vérifier ». Service utilisé : Google Traduction, ou MyMemory en secours.</p><h3>Abréviations</h3><p>Lexique des ראשי תיבות établi par Claude à partir de l’usage courant des commentateurs : il peut contenir des erreurs ou ignorer un sens. Les abréviations à sens unique sont aussi développées avant l’envoi au traducteur automatique, sans jamais modifier le texte affiché.</p><h3>La’azim de Rachi</h3><p>Mots de vieux français dans Rachi : Moshe Catane, <i>Otzar La’azei Rashi</i>, mis à disposition par ses ayants droit sous licence CC BY-SA, d’après Sefaria. Le repérage dans le texte est automatique et peut se tromper ; la traduction française est automatique, à vérifier.</p><h3>Vocalisation</h3><p>Service <b>Nakdan</b> de Dicta (dicta.org.il), obtenue à la demande pour les textes non vocalisés : les voyelles sont générées automatiquement, à vérifier, et le texte d’origine est rétabli en un appui.</p><h3>Calendrier</h3><p>Daf Yomi : calendrier de Sefaria.</p><h3>Police</h3><p>Cardo, pour l’hébreu et l’araméen (le meteg est conservé).</p>';
const TXT_AVT='<p><b>Fidélité au texte</b> : l’appli n’enlève aucun signe du texte original (voyelles, cantillation, meteg…).</p><p><b>Précautions d’usage</b> : toute traduction automatique est signalée « à vérifier » et n’est fournie qu’à titre indicatif. L’étude du Talmud ne se fait pas sans maître ni sans les textes eux-mêmes.</p><p><b>Statistiques</b> : l’appli compte de façon anonyme (service GoatCounter, sans cookie) ses ouvertures et les écrans consultés, sans aucune donnée personnelle ni contenu de vos notes. Cette option se désactive dans Paramètres.</p>';
/* Description du pilier, lue par le socle (core/) */
const KPT=x=>'limoud-talmud-'+x;
PILS.talmud={
  id:'talmud',name:'Talmud',title:'Talmud',tag:'Daf Yomi · page au choix',cover:'img/talmud_cover.svg',
  frn:FRN,catDef:CAT_DEF,defSel:['Rashi'],seed:['Rashi','Tosafot','Maharsha','Steinsaltz'],
  comFile:'commentateurs-talmud.txt',lexFile:'lexique-talmud.txt',laazimDir:'laazim/',objFile:'objectifs-talmud.txt',atoFile:'atouts-talmud.txt',
  src:TXT_SRC,avt:TXT_AVT,objDef:OBJ_DEF,atoDef:ATO_DEF,
  screen:'daf',bar:()=>bar(),redraw:()=>drawDaf(),showEntry:()=>showSplash(),
  refFr:refFr,
  noteKey:n=>'n:'+refOf(CUR)+':'+n,
  noteOrder:id=>{const m=id.match(/^(.+?) (\d+)([ab]):(\d+)(?:\|.+)?$/);return m?{b:10+taIdx(m[1]),p:+m[2]*2+(m[3]=='b'?1:0),v:+m[4]}:null}
};
let CUR={t:'Berakhot',n:2,s:'a'},DY=null;
function setCur(t,n,s){CUR={t,n:+n,s};try{localStorage.setItem(KPT('cur'),JSON.stringify(CUR))}catch(e){}}
try{const c=JSON.parse(localStorage.getItem(KPT('cur'))||'null');if(c&&taIdx(c.t)>=0)CUR=c}catch(e){}
let BMSEG=0,DC=null,BMC='',DYMODE=false; /* DYMODE : on étudie « en Daf Yomi » (bouton allumé, ou en rattrapage depuis le marque-page Daf Yomi) */
const SPLASH='<img src="img/talmud_cover.svg" width="600" height="800" alt="Talmud">';
function showSplash(){
  scr('Version '+VERSION,'');gc('accueil');
  $('#m').innerHTML='<button class="spl" onclick="go(showDaf)" aria-label="Entrer">'+SPLASH+'</button><div class="spt">Touchez l’image pour entrer</div><button class="spi" onclick="go(taOrders)">📚 Talmud : les six ordres</button><button class="spi" onclick="go(showBMs)">📌 Marque-pages</button><button class="spi" onclick="go(showInfos)">ℹ️ Crédits, infos, réglages</button>';
}
/* ---------- Les six ordres (sedarim) et leurs traités (même logique que Micra > Houmach > livre) ---------- */
const TRHE={'Berakhot':'ברכות','Shabbat':'שבת','Eruvin':'עירובין','Pesachim':'פסחים','Rosh Hashanah':'ראש השנה','Yoma':'יומא','Sukkah':'סוכה','Beitzah':'ביצה','Taanit':'תענית','Megillah':'מגילה','Moed Katan':'מועד קטן','Chagigah':'חגיגה','Yevamot':'יבמות','Ketubot':'כתובות','Nedarim':'נדרים','Nazir':'נזיר','Sotah':'סוטה','Gittin':'גיטין','Kiddushin':'קידושין','Bava Kamma':'בבא קמא','Bava Metzia':'בבא מציעא','Bava Batra':'בבא בתרא','Sanhedrin':'סנהדרין','Makkot':'מכות','Shevuot':'שבועות','Avodah Zarah':'עבודה זרה','Horayot':'הוריות','Zevachim':'זבחים','Menachot':'מנחות','Chullin':'חולין','Bekhorot':'בכורות','Arakhin':'ערכין','Temurah':'תמורה','Keritot':'כריתות','Meilah':'מעילה','Niddah':'נדה'};
const ORDRES=[
 ['Zéraïm','זְרָעִים','Semences','lois agricoles, bénédictions et dîmes',['Berakhot']],
 ['Moed','מוֹעֵד','Temps fixés / Fêtes','chabbat, fêtes juives et jours de jeûne',['Shabbat','Eruvin','Pesachim','Rosh Hashanah','Yoma','Sukkah','Beitzah','Taanit','Megillah','Moed Katan','Chagigah']],
 ['Nachim','נָשִׁים','Femmes','mariage, divorce, contrats matrimoniaux et vœux',['Yevamot','Ketubot','Nedarim','Nazir','Sotah','Gittin','Kiddushin']],
 ['Nezikin','נְזִיקִין','Dommages','droit civil et pénal, responsabilité, tribunaux et éthique',['Bava Kamma','Bava Metzia','Bava Batra','Sanhedrin','Makkot','Shevuot','Avodah Zarah','Horayot']],
 ['Kodashim','קָדָשִׁים','Choses saintes','culte du Temple, sacrifices et règles d’abattage rituel',['Zevachim','Menachot','Chullin','Bekhorot','Arakhin','Temurah','Keritot','Meilah']],
 ['Tahorot','טָהֳרוֹת','Puretés','lois de pureté et d’impureté rituelle',['Niddah']]
];
function taOrders(){
  scr('Talmud de Babylone','taordres');gc('ordres');
  $('#m').innerHTML='<div style="margin-top:10px"></div>'+ORDRES.map((o,i)=>'<button class="spi pr" onclick="go(taOrder,'+i+')"><span class="pn"><span>'+esc(o[0])+'</span><span class="he">'+o[1]+'</span></span><small>'+esc(o[2])+' : '+esc(o[3])+'</small></button>').join('');
}
function taOrder(i){
  const o=ORDRES[i];scr(o[0]+' · '+o[2],'taorder');gc('ordre');
  $('#m').innerHTML='<div style="margin-top:10px"></div>'+o[4].map(n=>{const x=TR[taIdx(n)];return '<button class="spi pr" onclick="taOpenTr(\''+n+'\')"><span class="pn"><span>'+esc(x[1])+'</span><span class="he">'+(TRHE[n]||'')+'</span></span><small>2a → '+x[2]+x[3]+'</small></button>'}).join('');
}
/* Ouvre le traité : reprend là où l'on en était s'il s'agit du traité en cours, sinon première page (2a) */
function taOpenTr(n){DYMODE=false;if(CUR.t!=n)setCur(n,2,'a');BMSEG=0;BMC='';go(showDaf)}
async function showDaf(){
  scr('Version '+VERSION,'daf');
  $('#m').innerHTML='<div id="bar"></div><div id="dafc"></div><div id="foot"></div>';
  gc('etude');await drawDaf();
}
function bar(){
  const sel=getSel(),hid=getHid();
  return '<div class="br"><button class="nv" onclick="step(-1)" aria-label="Page précédente">◀</button><button id="ref" onclick="openPick()">'+esc(trFr(CUR.t))+' '+CUR.n+CUR.s+' ▾</button><button class="nv" onclick="step(1)" aria-label="Page suivante">▶</button>'
   +'<button id="dyb" class="'+dyCls()+'" onclick="goDY()">Daf Yomi</button><button onclick="go(showBMs)" aria-label="Marque-pages">📌</button><button onclick="go(showNotes)">📝</button><button onclick="go(showInfos)">ℹ️</button>'
   +'<button class=\"zb\" onclick=\"zoomToggle()\" aria-label=\"Taille du texte\"><img src=\"img/zoom.png\" width=\"26\" height=\"26\" alt=\"\"></button>'
   +'<button id="fl" onclick="toggleLang()" aria-label="Langue des traductions"><span class="'+(LANG=='fr'?'on':'')+'">🇫🇷</span><span class="'+(LANG=='en'?'on':'')+'">🇬🇧</span></button></div>'
   +'<div class="br" id="cmrow">'+sel.map((k,i)=>'<button class="cm'+(hid[k]?'':' on')+'" onclick="toggleCom('+i+')">'+esc(comFr(k))+'</button>').join('')+'<button class="cm ot" onclick="go(showComs)">Autre…</button></div>';
}
function maxIdx(t){const x=TR[taIdx(t)];return x[2]*2+(x[3]=='b'?1:0)}
function step(d){
  let i=CUR.n*2+(CUR.s=='b'?1:0)+d;
  if(i<4||i>maxIdx(CUR.t)){toast(i<4?'Début du traité':'Fin du traité');return}
  setCur(CUR.t,i>>1,i&1?'b':'a');BMSEG=0;drawDaf();
}
function openPick(){
  $('#pkt').innerHTML=TR.map(x=>'<option value="'+x[0]+'"'+(x[0]==CUR.t?' selected':'')+'>'+esc(x[1])+'</option>').join('');
  $('#pkn').value=CUR.n;$('#pks').value=CUR.s;$('#pk').style.display='flex';
}
function pickGo(){
  const t=$('#pkt').value,n=+$('#pkn').value,s=$('#pks').value,i=n*2+(s=='b'?1:0);
  if(!n||i<4||i>maxIdx(t)){toast('Page inexistante dans ce traité');return}
  $('#pk').style.display='none';DYMODE=false;setCur(t,n,s);BMSEG=0;BMC='';drawDaf();
}
async function dyomi(){
  const k=KPT('dy-'+new Date().toLocaleDateString('sv'));
  try{const c=localStorage.getItem(k);if(c)return JSON.parse(c)}catch(e){}
  try{
    let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
    const d=await j(API+'calendars'+(tz?'?timezone='+encodeURIComponent(tz):''));
    const ti=x=>typeof x.title=='string'?x.title:(x.title&&x.title.en)||'';
    const it=(d.calendar_items||[]).find(x=>ti(x)=='Daf Yomi');
    /* Sefaria donne « Arakhin 19 » (le daf entier) : on ouvre la face a ; « 19a » est aussi accepté */
    const m=it&&String(it.ref||'').match(/^(.+?) (\d+)([ab])?(?:\D.*)?$/);
    if(m&&(taIdx(m[1])>=0||CYC.some(x=>x[0]==m[1]))){const r={t:m[1],n:+m[2],s:m[3]||'a'};try{localStorage.setItem(k,JSON.stringify(r))}catch(e){}return r}
  }catch(e){}
  return null;
}
/* Le Daf Yomi du jour est mémorisé par dyomi() : on sait donc, sans attendre le réseau, si la page affichée est celle du jour */
function dyCached(){try{const c=localStorage.getItem(KPT('dy-'+new Date().toLocaleDateString('sv')));return c?JSON.parse(c):null}catch(e){return null}}
const dyIs=()=>{const r=dyCached();return !!r&&r.t==CUR.t&&r.n==CUR.n};
const dyCls=()=>dyIs()?'on':(DYMODE?'dm':'');
function dySync(){dyomi().then(()=>{const b=$('#dyb');if(b)b.className=dyCls()})}
async function goDY(){
  const r=await dyomi();
  if(!r){toast('Daf Yomi indisponible (connexion ?)');return}
  if(taIdx(r.t)<0){toast('Daf Yomi du jour : '+r.t+' '+r.n+' (traité pas encore pris en charge)');return}
  DYMODE=true;setCur(r.t,r.n,r.s);BMSEG=0;BMC='';
  const d=getBMs().find(b=>b.k=='d'),p=drawDaf();
  if(d)askDYBM(d,r);
  await p;
}
/* Fenêtre par-dessus la page du jour : revenir au dernier marque-page Daf Yomi ? */
function askDYBM(d,r){
  bmqOpen('Dernier marque-page Daf Yomi','<b>'+esc(trFr(d.t))+' '+d.n+d.s+' · §'+d.seg+(d.c?' · ['+esc(comFr(d.c))+']':'')+'</b><br>'+retardTxt(d,r),
    ()=>{DYMODE=true;setCur(d.t,d.n,d.s);BMSEG=d.seg;BMC=d.c||'';drawDaf()},
    ()=>{const st=store();st.bms=getBMs(st).filter(x=>x.id!=d.id);put(st);toast('Marque-page supprimé');drawDaf()});
}
function comName(l){
  if(l.category!='Commentary')return '';
  const ct=((l.collectiveTitle||{}).en)||'',rf=l.ref||'',all=ct+' '+rf+' '+(l.index_title||'');
  if(/steinsaltz/i.test(all))return 'Steinsaltz';
  if(/maharsha|chidushei (halachot|halakhot|agadot|aggadot)/i.test(all))return 'Maharsha';
  return ct;
}
async function drawDaf(){
  const ref=refOf(CUR);
  if($('#bar'))$('#bar').innerHTML=bar();
  dySync();
  const box=$('#dafc');if(!box)return;
  box.innerHTML='<div id="msg">Chargement de '+esc(trFr(CUR.t))+' '+CUR.n+CUR.s+'…</div>';
  let d,L=[];
  try{
    if(DC&&DC.ref==ref){d=DC.d;L=DC.L}
    else{
      [d,L]=await Promise.all([
        j(API+'texts/'+encodeURIComponent(ref)+'?context=0&commentary=0&pad=0'),
        j(API+'links/'+encodeURIComponent(ref)+'?with_text=1').catch(()=>[])
      ]);
      DC={ref,d,L};
    }
  }catch(e){DC=null;box.innerHTML='<div id="msg">Texte indisponible (connexion ?).<br><button class="spi" onclick="drawDaf()">Réessayer</button></div>';return}
  const he=[].concat(d.he||[]),en=[].concat(d.text||[]);
  const C={};
  (Array.isArray(L)?L:[]).forEach(l=>{
    const k=comName(l);if(!k)return;
    const m=(l.anchorRef||'').match(/ \d+[ab]:(\d+)/),seg=m?+m[1]:0;
    ((C[k]=C[k]||{})[seg]=(C[k][seg]||[])).push({he:l.he,en:l.text,ref:l.ref});
  });
  { /* la liste à cocher s'enrichit des commentateurs que Sefaria propose pour cette page */
    const seen=getSeen(),add=Object.keys(C).filter(k=>!seen.includes(k));
    if(add.length)jset(KPT('seen'),seen.concat(add));
  }
  const SEL=getSel(),HID=getHid(),s=store(),BM=getBMs(s).filter(b=>b.t==CUR.t&&b.n==CUR.n&&b.s==CUR.s);
  TRD={};OPEN={};CN={};
  const frag=document.createDocumentFragment();
  if(!he.length){box.innerHTML='<div id="msg">Aucun texte pour cette page.</div>';return}
  he.forEach((h,i)=>{
    const n=i+1,id=ref+':'+n,nk='n:'+id,v=document.createElement('div');
    const bd=BM.some(b=>b.k=='d'&&b.seg==n&&!b.c),bp=BM.some(b=>b.k=='p'&&b.seg==n&&!b.c);
    v.className='v'+(bd?' hl':'')+(bp?' hp':'');v.id='s'+n;
    let html='<div class="vh"><span><b class="tap" onclick="tgl(\'g\','+n+')">§'+n+'</b>'+(bd?'<span class="bmk d">Daf Yomi</span>':'')+(bp?'<span class="bmk p">Étude perso</span>':'')+'</span><span><button class="'+((bd||bp)?'on':'')+'" onclick="pinSeg('+n+')" aria-label="Marque-page">📌</button><button class="'+(s[nk]?'on':'')+'" onclick="toggleNote('+n+')" aria-label="Ma note">✒️</button><button class="vb" onclick="vocP(this,'+n+')" aria-label="Voyelles">אָ</button></span></div>';
    html+='<div class="blk he">'+clean(h)+'</div>';
    html+='<div class="tr" id="tr-g'+n+'"></div>';TRD['g'+n]=[{he:h,en:en[i]}];
    SEL.forEach((k,ci)=>{
      if(HID[k])return;const A=(C[k]||{})[n];if(!A)return;
      CN['c'+ci+'_'+n]=A.length;
      const ck=nk+'|'+k,pin=BM.some(b=>b.seg==n&&b.c==k);
      html+='<div class="cmt" data-k="'+esc(k)+'"><span class="lab tap" onclick="tglc('+ci+','+n+')">'+esc(comFr(k))+'</span>'
        +'<button class="vb pn'+(pin?' on':'')+'" onclick="pinSeg('+n+',\''+esc(k)+'\')" aria-label="Marque-page sur ce commentaire">📌</button>'
        +'<button class="vb pn'+(s[ck]?' on':'')+'" data-nk="'+esc(ck)+'" onclick="openNote(\''+esc(ck)+'\')" aria-label="Ma note sur ce commentaire">✒️</button>'
        +'<button class="vb" onclick="vocC(this)" aria-label="Voyelles">אָ</button>'
        +A.map((x,jx)=>{TRD['c'+ci+'_'+n+'_'+jx]=[{he:x.he,en:x.en}];return '<div class="blk">'+clean(x.he)+'</div><div class="tr" id="tr-c'+ci+'_'+n+'_'+jx+'"></div>'}).join('')+'</div>';
    });
    v.innerHTML=html;frag.append(v);
  });
  box.innerHTML='';box.append(frag);box.querySelectorAll('.blk').forEach(markAbbr);
  applyLaaz(CUR.t,CUR.n,CUR.s);
  const lic=[d.versionTitle?'Anglais : '+d.versionTitle+(d.license?' ('+d.license+')':''):'',d.heVersionTitle?'Texte : '+d.heVersionTitle+(d.heLicense?' ('+d.heLicense+')':''):''].filter(Boolean).join(' · ');
  const nf=SEL.filter(k=>!HID[k]&&!Object.keys(C[k]||{}).length).map(comFr);
  $('#foot').innerHTML='Source : Sefaria (sefaria.org). '+esc(lic)+'<br>Le texte est reproduit tel quel, sans suppression de signes.'+(nf.length?'<br>Rien trouvé sur cette page pour : '+nf.join(', ')+'.':'');
  gcPage(ref);
  if(BMSEG){const e=$('#s'+BMSEG);if(e){const cx=BMC&&[...e.querySelectorAll('.cmt')].find(z=>z.dataset.k==BMC);(cx||e).scrollIntoView({block:'center'})}BMSEG=0;BMC=''}else window.scrollTo(0,0);
}
/* ---------- Marque-pages : « d » = Daf Yomi (un seul), « p » = étude personnelle (un par traité) ---------- */
function getBMs(st){
  st=st||store();let a=st.bms||[];
  if(st.bm){a=a.concat([{id:Date.now(),k:'p',t:st.bm.t,n:st.bm.n,s:st.bm.s,seg:st.bm.seg||1}]);delete st.bm;st.bms=a;put(st)}
  return a;
}
/* Plus de fenêtre de choix : en mode Daf Yomi (bouton allumé) le marque-page est le marque-page Daf Yomi (il remplace le précédent) ;
   sur toute autre page il est enregistré comme repère d'étude, avec ses références (un par traité). Un second appui au même endroit le supprime. */
function pinSeg(n,k){
  const st=store(),a=getBMs(st),kind=(dyIs()||DYMODE)?'d':'p',c=k||'';
  const ex=a.find(b=>b.k==kind&&b.t==CUR.t&&b.n==CUR.n&&b.s==CUR.s&&b.seg==n&&(b.c||'')==c);
  if(ex){st.bms=a.filter(b=>b!==ex);put(st);toast('Marque-page supprimé')}
  else{
    const old=a.find(b=>b.k==kind&&(kind=='d'||b.t==CUR.t)),rest=a.filter(b=>b!==old),o={id:Date.now(),k:kind,t:CUR.t,n:CUR.n,s:CUR.s,seg:n};
    if(c)o.c=c;rest.push(o);st.bms=rest;put(st);
    toast((old?'📌 Marque-page déplacé (avant : '+trFr(old.t)+' '+old.n+old.s+')':'📌 Marque-page posé')+(kind=='d'?' · Daf Yomi':' · étude'));
  }
  const y=scrollY;BMSEG=0;drawDaf().then(()=>scrollTo(0,y));
}
const taFmt=ms=>new Date(ms).toLocaleString('fr-FR',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
/* Ligne de la liste : même présentation que dans le module Micra (traité · page · § · commentateur, date et heure, icône de note) */
function bmLine(b,dyTop){
  const st=store(),pre='n:'+b.t+' '+b.n+b.s+':'+b.seg;
  const hasN=Object.keys(st).some(k=>(k===pre||k.indexOf(pre+'|')===0)&&typeof st[k]=='string'&&st[k]);
  const det=esc(trFr(b.t))+' '+b.n+b.s+' · §'+b.seg+(b.c?' · ['+esc(comFr(b.c))+']':'');
  return '<div class="bmr"><button class="bmg" onclick="goB('+b.id+')">'+(dyTop?'<b>Daf Yomi</b> · mon marque-page<small>'+det+'</small>':'<b>'+esc(trFr(b.t))+'</b> · '+b.n+b.s+' · §'+b.seg+(b.c?' · ['+esc(comFr(b.c))+']':'')+(b.k=='d'?'<span class="bmk d">Daf Yomi</span>':''))
    +'<small>posé le '+esc(taFmt(b.id))+'</small></button><span class="bmn'+(hasN?' on':'')+'" title="'+(hasN?'Note rattachée':'Aucune note')+'">📝</span><button class="bmx" onclick="delB('+b.id+')" aria-label="Supprimer">🗑</button></div>';
}
/* Cycle du Daf Yomi : traités dans l'ordre du calendrier, [nom Sefaria, nombre de dafim, 1re page] (total contrôlé : 2711 dafim) */
const CYC=[['Berakhot',63],['Shabbat',156],['Eruvin',104],['Pesachim',120],['Shekalim',21],['Yoma',87],['Sukkah',55],['Beitzah',39],['Rosh Hashanah',34],['Taanit',30],['Megillah',31],['Moed Katan',28],['Chagigah',26],['Yevamot',121],['Ketubot',111],['Nedarim',90],['Nazir',65],['Sotah',48],['Gittin',89],['Kiddushin',81],['Bava Kamma',118],['Bava Metzia',118],['Bava Batra',175],['Sanhedrin',112],['Makkot',23],['Shevuot',48],['Avodah Zarah',75],['Horayot',13],['Zevachim',119],['Menachot',109],['Chullin',141],['Bekhorot',60],['Arakhin',33],['Temurah',33],['Keritot',27],['Meilah',21],['Kinnim',3,23],['Tamid',8,26],['Middot',4,34],['Niddah',72]];
function cycPos(t,n){
  let p=0;
  for(const x of CYC){const st=x[2]||2;if(x[0]==t)return n>=st&&n<st+x[1]?p+n-st:null;p+=x[1]}
  return null;
}
function retardTxt(bm,r){
  const a=cycPos(r.t,r.n),b=cycPos(bm.t,bm.n);if(a==null||b==null)return '';
  const d=a-b,pl=x=>x+' daf'+(x>1?'im':'');
  return 'Daf Yomi du jour : <b>'+esc(trFr(r.t))+' '+r.n+'</b><br>'+(d>0?'Retard : <b>'+pl(d)+'</b>':d<0?'En avance de <b>'+pl(-d)+'</b>':'<b>À jour</b>');
}
function showBMs(){
  scr('Marque-pages','bms');gc('marques');
  const a=getBMs(),d=a.filter(b=>b.k=='d'),p=a.filter(b=>b.k=='p').sort((x,y)=>taIdx(x.t)-taIdx(y.t)||x.n-y.n||(x.s>y.s?1:-1)||x.seg-y.seg),dm=d[0];
  $('#m').innerHTML='<div class="bmh">📌 Marque-pages ('+(d.length+p.length)+')<small>Deux accès Daf Yomi en haut ; dessous, les repères d’étude (un par traité).</small></div>'
   +'<div class="bmr"><button class="bmg dyt" onclick="goDYJour()"><b>Daf Yomi</b> · celui du jour<small id="dyjs">…</small></button></div>'
   +(dm?bmLine(dm,1)+'<div class="bme" id="dyr"></div>'
       :'<div class="bmr"><button class="bmg" disabled style="opacity:.55"><b>Daf Yomi</b> · mon marque-page<small>Aucun marque-page Daf Yomi posé</small></button></div>')
   +(p.length?'<hr class="bmsep">'+p.map(x=>bmLine(x)).join(''):'')
   +((d.length+p.length)?'':'<div class="bme">Touchez 📌 sur un paragraphe ou sur un commentaire pour poser un marque-page.</div>');
  dyomi().then(r=>{const e=$('#dyjs');if(!e||SCREEN!='bms')return;e.textContent=r?(taIdx(r.t)>=0?trFr(r.t)+' '+r.n:r.t+' '+r.n+' (traité pas encore pris en charge)'):'Indisponible (connexion ?)'});
  dyRetard();
}
/* Depuis la liste des marque-pages : ouvre la page du Daf Yomi du jour (sans fenêtre de retour au marque-page : il est juste en dessous) */
async function goDYJour(){
  const r=await dyomi();
  if(!r){toast('Daf Yomi indisponible (connexion ?)');return}
  if(taIdx(r.t)<0){toast('Daf Yomi du jour : '+r.t+' '+r.n+' (traité pas encore pris en charge)');return}
  DYMODE=true;setCur(r.t,r.n,r.s);BMSEG=0;BMC='';go(showDaf);
}
function dyRetard(){
  const d=getBMs().find(b=>b.k=='d');if(!d)return;
  dyomi().then(r=>{const el=$('#dyr');if(!el||SCREEN!='bms'||!r)return;el.innerHTML=retardTxt(d,r)});
}
function goB(id){const b=getBMs().find(x=>x.id==id);if(!b)return;DYMODE=b.k=='d';setCur(b.t,b.n,b.s);BMSEG=b.seg;BMC=b.c||'';go(showDaf)}
function delB(id){
  const st=store(),a=getBMs(st),b=a.find(x=>x.id==id);if(!b||!confirm('Supprimer le marque-page '+trFr(b.t)+' '+b.n+b.s+' ?'))return;
  st.bms=a.filter(x=>x.id!=id);put(st);showBMs();
}
