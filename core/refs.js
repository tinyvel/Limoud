/* Limoud – références bibliques cliquables (ex. (ירמיהו י"א) = Jérémie 11) et fenêtre de lecture.
   Une référence = nom de livre hébreu + numéro de chapitre (+ verset). Les lettres qui suivent un nom de livre sont lues
   comme un numéro, jamais comme une abréviation (ex. י"א = 11 et non « yesh omrim »). */
/* [nom hébreu, titre Sefaria, nom français, nombre de chapitres, ordinal obligatoire (1/2) ou 0, ambigu avec un mot courant] */
const BKR=[
['בראשית','Genesis','Genèse',50,0,1],['שמות','Exodus','Exode',40,0,1],['ויקרא','Leviticus','Lévitique',27,0,1],['במדבר','Numbers','Nombres',36,0,1],['דברים','Deuteronomy','Deutéronome',34,0,1],
['יהושע','Joshua','Josué',24,0,0],['שופטים','Judges','Juges',21,0,1],['שמואל','Samuel','Samuel',31,1,0],['מלכים','Kings','Rois',25,1,0],
['ישעיה','Isaiah','Isaïe',66,0,0],['ישעיהו','Isaiah','Isaïe',66,0,0],['ירמיה','Jeremiah','Jérémie',52,0,0],['ירמיהו','Jeremiah','Jérémie',52,0,0],['יחזקאל','Ezekiel','Ézéchiel',48,0,0],
['הושע','Hosea','Osée',14,0,0],['יואל','Joel','Joël',4,0,0],['עמוס','Amos','Amos',9,0,0],['עובדיה','Obadiah','Abdias',1,0,0],['יונה','Jonah','Jonas',4,0,0],['מיכה','Micah','Michée',7,0,0],
['נחום','Nahum','Nahoum',3,0,0],['חבקוק','Habakkuk','Habacuc',3,0,0],['צפניה','Zephaniah','Sophonie',3,0,0],['חגי','Haggai','Aggée',2,0,0],['זכריה','Zechariah','Zacharie',14,0,0],['מלאכי','Malachi','Malachie',3,0,0],
['תהלים','Psalms','Psaumes',150,0,0],['תהילים','Psalms','Psaumes',150,0,0],['משלי','Proverbs','Proverbes',31,0,0],['איוב','Job','Job',42,0,0],['שיר השירים','Song of Songs','Cantique des cantiques',8,0,0],
['רות','Ruth','Ruth',4,0,0],['איכה','Lamentations','Lamentations',5,0,0],['קהלת','Ecclesiastes','Ecclésiaste',12,0,0],['אסתר','Esther','Esther',10,0,0],['דניאל','Daniel','Daniel',12,0,0],
['עזרא','Ezra','Esdras',10,0,0],['נחמיה','Nehemiah','Néhémie',13,0,0],['דברי הימים','Chronicles','Chroniques',29,1,0]
];
const BKCH={'Samuel':[31,24],'Kings':[22,25],'Chronicles':[29,36]};
const BKMAP={};BKR.forEach(b=>BKMAP[b[0]]=b);
const BKRE=new RegExp('(^|[^\\u05D0-\\u05EA])([ובכלמהש]{0,2})('+BKR.map(b=>b[0]).sort((a,b)=>b.length-a.length).join('|')+')(?![\\u05D0-\\u05EA])','g');
const NUMP='(?:[\\u05D0-\\u05EA]{1,2}["\\u05F4][\\u05D0-\\u05EA]|[\\u05D0-\\u05EA]{1,2}[\'\\u05F3]|[\\u05D0-\\u05EA]{1,3})';
const RE_ORD=/^\s+([אב])['\u05F3]?(?=\s)/,RE_CH=new RegExp('^(?:\\s+פרק)?\\s+('+NUMP+')'),RE_VS=new RegExp('^(?:\\s*,\\s*|\\s+)('+NUMP+')');
const GV={א:1,ב:2,ג:3,ד:4,ה:5,ו:6,ז:7,ח:8,ט:9,י:10,כ:20,ך:20,ל:30,מ:40,ם:40,נ:50,ן:50,ס:60,ע:70,פ:80,ף:80,צ:90,ץ:90,ק:100,ר:200,ש:300,ת:400};
function gemNum(s){
  const l=s.replace(/["'\u05F4\u05F3]/g,'');if(!l)return 0;let n=0;
  for(const c of l){if(!GV[c])return 0;n+=GV[c]}
  return n;
}
const hasMark=s=>/["'\u05F4\u05F3]/.test(s);
/* ---------- Références au Talmud : nom du traité + folio entre guillemets, ex. (סנהדרין ס"ד) = Sanhédrin 64.
   Le folio n'est jamais lu comme une abréviation (ס"ד ne signifie pas ici « סלקא דעתך »). ---------- */
const TLH=[['Berakhot','ברכות'],['Shabbat','שבת'],['Eruvin','עירובין'],['Pesachim','פסחים'],['Rosh Hashanah','ראש השנה'],['Yoma','יומא'],['Sukkah','סוכה'],['Beitzah','ביצה'],['Taanit','תענית'],['Megillah','מגילה'],['Megillah','מגלה'],['Moed Katan','מועד קטן'],['Chagigah','חגיגה'],['Yevamot','יבמות'],['Ketubot','כתובות'],['Nedarim','נדרים'],['Nazir','נזיר'],['Sotah','סוטה'],['Gittin','גיטין'],['Kiddushin','קידושין'],['Bava Kamma','בבא קמא'],['Bava Metzia','בבא מציעא'],['Bava Batra','בבא בתרא'],['Sanhedrin','סנהדרין'],['Makkot','מכות'],['Shevuot','שבועות'],['Avodah Zarah','עבודה זרה'],['Horayot','הוריות'],['Zevachim','זבחים'],['Menachot','מנחות'],['Chullin','חולין'],['Bekhorot','בכורות'],['Arakhin','ערכין'],['Temurah','תמורה'],['Keritot','כריתות'],['Meilah','מעילה'],['Niddah','נדה'],['Niddah','נידה']];
const TLMAP={};TLH.forEach(x=>TLMAP[x[1]]=x[0]);
const TLAMB={שבת:1,ביצה:1,סוכה:1,תמורה:1,מכות:1,נזיר:1,מנחות:1,חולין:1,יומא:1,תענית:1,נדרים:1,ערכין:1,מעילה:1,שבועות:1}; /* mots courants : seulement entre parenthèses */
const TLRE=new RegExp('(^|[^\\u05D0-\\u05EA])([ובכלמהש]{0,2})('+Object.keys(TLMAP).map(n=>n.replace(/ /g,'\\s+')).sort((a,b)=>b.length-a.length).join('|')+')(?![\\u05D0-\\u05EA])','g');
const RE_FOL=new RegExp('^\\s+(?:דף\\s+)?('+NUMP+')'),RE_SIDE=/^\s*(?:ע["\u05F4]|עמוד\s+)([אב])(?![\u05D0-\u05EA])/;
const tlMax=t=>{try{const x=TR[TR.findIndex(y=>y[0]==t)];return x?x[2]:300}catch(e){return 300}};
const tlFr=t=>{try{return trFr(t)}catch(e){return t}};
/* Positions dans le texte débarrassé des voyelles et signes de cantillation (U+0591–U+05C7), pour reconnaître « אֵיכָה » comme « איכה » */
function stripMap(t){let s='';const m=[];for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);if(c>=0x591&&c<=0x5C7&&c!==0x5BE)continue;s+=t[i];m.push(i)}m.push(t.length);return {s,m}}
/* Cherche des références dans une chaîne : [{i,j,ref,fr,k,...}] (positions début/fin dans la chaîne).
   ctx (facultatif) garde la dernière référence vue, pour « שם י"ב » (= dans le même livre, chapitre 12) */
function findRefs(t0,ctx){
  const sm=stripMap(t0),t=sm.s,out=[];
  /* A. Livres bibliques */
  BKRE.lastIndex=0;let m;
  while((m=BKRE.exec(t))){
    const pre=m[2],name=m[3],B=BKMAP[name],ps=m.index+m[1].length,end=m.index+m[0].length,pc=t[ps-1];
    if(B[5]&&(pre||(pc!=='('&&pc!=='[')))continue; /* mots courants (דברים, שמות, ויקרא…) : seulement entre parenthèses */
    let k=end,rest=t.slice(k),ord=0,title=B[1],fr=B[2],maxc=B[3];
    if(B[4]){
      const o=rest.match(RE_ORD);if(!o)continue;
      ord=o[1]=='א'?1:2;k+=o[0].length;rest=t.slice(k);
      title=(ord==1?'I ':'II ')+B[1];fr=(ord==1?'1 ':'2 ')+B[2];maxc=BKCH[B[1]][ord-1];
    }
    const c=rest.match(RE_CH);if(!c)continue;
    const cs=c[1],cn=gemNum(cs),after=rest.slice(c[0].length);
    if(!cn||cn>maxc)continue;
    if(!hasMark(cs)&&!/^\s*[)\]\.,;:]/.test(after))continue;
    let ref=title+' '+cn,lbl=fr+' '+cn,e=k+c[0].length,vv=0;
    const v=after.match(RE_VS);
    if(v){
      const vn=gemNum(v[1]);
      if(vn&&vn<=176&&(hasMark(v[1])||/^\s*[)\]]/.test(after.slice(v[0].length)))){ref+=':'+vn;lbl+=':'+vn;e+=v[0].length;vv=vn}
    }
    out.push({i:ps,j:e,ref,fr:lbl,k:'b',bt:title,fb:fr,c:cn,v:vv,mx:maxc});
    BKRE.lastIndex=Math.max(BKRE.lastIndex,e);
  }
  /* B. Talmud : traité + folio */
  TLRE.lastIndex=0;
  while((m=TLRE.exec(t))){
    const pre=m[2],ps=m.index+m[1].length,end=m.index+m[0].length,pc=t[ps-1],nm=m[3].replace(/\s+/g,' '),title=TLMAP[nm];
    if(!title)continue;
    if(TLAMB[nm]&&(pre||(pc!=='('&&pc!=='[')))continue;
    const rest=t.slice(end),f=rest.match(RE_FOL);if(!f)continue;
    const fs=f[1],fn=gemNum(fs);
    if(!hasMark(fs)||!fn||fn<2||fn>tlMax(title))continue;
    let e=end+f[0].length;const sd=t.slice(e).match(RE_SIDE);let side='';
    if(sd){side=sd[1]=='א'?'a':'b';e+=sd[0].length}
    out.push({i:ps,j:e,ref:title+' '+fn+(side||'a'),fr:tlFr(title)+' '+fn+(side||'a'),k:'t',sd:side?'1':'0'});
    TLRE.lastIndex=Math.max(TLRE.lastIndex,e);
  }
  out.sort((x,y)=>x.i-y.i);
  /* on écarte les chevauchements */
  const R=[];out.forEach(r=>{if(!R.length||r.i>=R[R.length-1].j)R.push(r)});
  /* C. « שם י"ב » = même livre, chapitre 12 (la référence biblique qui précède) */
  const sre=/(^|[^\u05D0-\u05EA])(שם)\s+(?:פרק\s+)?/g,add=[];let q;
  while((q=sre.exec(t))){
    const ps=q.index+q[1].length,k=q.index+q[0].length;
    if(R.some(r=>ps<r.j&&k>r.i))continue;
    let prev=null;R.forEach(r=>{if(r.j<=ps)prev=r});if(!prev)prev=ctx&&ctx.last;
    if(!prev||prev.k!='b')continue;
    const rest=t.slice(k),c=rest.match(new RegExp('^('+NUMP+')'));if(!c)continue;
    const cs=c[1],cn=gemNum(cs),after=rest.slice(c[0].length);
    if(!cn||cn>prev.mx||!hasMark(cs))continue;
    const pc=t.slice(0,ps).replace(/\s+$/,'').slice(-1);
    if(pc!=='('&&pc!=='['&&!/^\s*[)\]]/.test(after))continue;
    let ref=prev.bt+' '+cn,lbl=prev.fb+' '+cn,e=k+c[0].length,vv=0;
    const v=after.match(RE_VS);
    if(v){const vn=gemNum(v[1]);if(vn&&vn<=176&&(hasMark(v[1])||/^\s*[)\]]/.test(after.slice(v[0].length)))){ref+=':'+vn;lbl+=':'+vn;e+=v[0].length;vv=vn}}
    add.push({i:ps,j:e,ref,fr:lbl,k:'b',bt:prev.bt,fb:prev.fb,c:cn,v:vv,mx:prev.mx,sham:1});
    sre.lastIndex=Math.max(sre.lastIndex,e);
  }
  const ALL=R.concat(add).sort((x,y)=>x.i-y.i);
  /* retour aux positions du texte d'origine (voyelles comprises) */
  const M=sm.m;
  ALL.forEach(r=>{r.i=M[r.i];let j=M[r.j-1]+1;while(j<t0.length){const c=t0.charCodeAt(j);if(c>=0x591&&c<=0x5C7&&c!==0x5BE)j++;else break}r.j=j});
  if(ctx){for(let x=ALL.length-1;x>=0;x--){if(!ALL[x].sham||ALL[x].k=='b'){ctx.last=ALL[x];break}}}
  return ALL;
}
/* ---------- Précision du verset grâce à la traduction anglaise de Sefaria : « (איכה ה') » + « (Lamentations 5:10) » → Lamentations 5:10 ---------- */
const ENT={};BKR.forEach(b=>{ENT[b[1].toLowerCase()]=b[1]});
Object.assign(ENT,{'song of solomon':'Song of Songs','canticles':'Song of Songs','psalm':'Psalms','koheleth':'Ecclesiastes','qohelet':'Ecclesiastes'});
const ENRE=new RegExp('(?:\\b(I{1,2}|[12])\\s+)?\\b(ibid|'+Object.keys(ENT).sort((a,b)=>b.length-a.length).map(x=>x.replace(/ /g,'\\s+')).join('|')+')\\.?\\s+(\\d+)\\s*[:.]\\s*(\\d+)(?:\\s*[-\u2013\u2014]\\s*(\\d+))?','gi');
function enCites(en){
  const L=[];let last='',m;ENRE.lastIndex=0;
  while((m=ENRE.exec(en))){
    let nm=m[2].toLowerCase().replace(/\s+/g,' '),title;
    if(nm=='ibid')title=last;
    else{
      title=ENT[nm];if(!title)continue;
      if(BKCH[title]){if(!m[1])continue;title=(/^(I|1)$/i.test(m[1])?'I ':'II ')+title}
    }
    if(!title)continue;last=title;
    L.push({t:title,c:+m[3],v:+m[4],v2:m[5]?+m[5]:0,u:0});
  }
  return L;
}
function refineRef(r,cites){
  if(!cites||r.k!='b'||r.v)return;
  const x=cites.find(z=>!z.u&&z.t==r.bt&&z.c==r.c);if(!x)return;
  x.u=1;const vs=x.v+(x.v2&&x.v2>x.v?'-'+x.v2:'');
  r.ref=r.bt+' '+r.c+':'+vs;r.fr=r.fb+' '+r.c+':'+vs;
}
function markRefs(root){
  const cites=(root.dataset&&root.dataset.en)?enCites(root.dataset.en):null,ctx={last:null};
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(n=>{
    const t=n.nodeValue;if(!/[\u05D0-\u05EA]/.test(t)||(n.parentNode.closest&&n.parentNode.closest('.bref,.lz')))return;
    const R=findRefs(t,ctx);if(!R.length)return;
    const f=document.createDocumentFragment();let last=0;
    R.forEach(r=>{
      refineRef(r,cites);
      f.append(t.slice(last,r.i));
      const sp=document.createElement('span');sp.className='bref';sp.textContent=t.slice(r.i,r.j);sp.dataset.ref=r.ref;sp.dataset.fr=r.fr;sp.dataset.kind=r.k;if(r.sd)sp.dataset.sd=r.sd;f.append(sp);last=r.j;
    });
    f.append(t.slice(last));n.replaceWith(f);
  });
}
/* ---------- Fenêtre générique (références, Or HaChaïm…) ---------- */
function wdOpen(title,html){$('#wdt').innerHTML=title;$('#wdb').innerHTML=html;$('#wd').style.display='flex';$('#wdb').scrollTop=0}
function wdClose(){$('#wd').style.display='none';$('#wdb').innerHTML=''}
/* ---------- Lecture d'une référence ---------- */
let RFX=null; /* objet « référence » transmis aux boutons de la fenêtre (face a/b, chapitre entier) */
function refGo(){if(RFX)showRef(RFX)}
async function showRef(el){
  const ref=el.dataset.ref,fr=el.dataset.fr,tm=el.dataset.kind=='t'?ref.match(/^(.+) (\d+)([ab])$/):null;
  wdOpen('📖 '+esc(fr)+' <small class="hb">'+esc(el.textContent)+'</small>','<div id="msg">Chargement…</div>');
  try{
    const d=await j(API+'texts/'+encodeURIComponent(ref)+'?context=0&commentary=0&pad=0');
    if($('#wd').style.display!='flex'||$('#wdt').textContent.indexOf(fr)<0)return;
    const he=[].concat(d.he||[]).flat(9),en=[].concat(d.text||[]).flat(9);
    const m=tm?null:ref.match(/:(\d+)(?:-\d+)?$/),v0=m?+m[1]:1;
    if(!he.length){$('#wdb').innerHTML='<div id="msg">Texte introuvable pour cette référence.</div>';return}
    Object.keys(TRD).forEach(k=>{if(/^r\d+$/.test(k)){delete TRD[k];delete OPEN[k]}});
    let top='',bot='';
    if(tm){
      const o=tm[3]=='a'?'b':'a',nref=tm[1]+' '+tm[2]+o,nfr=fr.replace(/[ab]$/,o);
      RFX={dataset:{ref:nref,fr:nfr,kind:'t',sd:'1'},textContent:el.textContent};
      top=(el.dataset.sd=='0'?'<div class="trl">Rachi ne précise pas la face : face « '+tm[3]+' » affichée.</div>':'')
        +'<button class="del" onclick="refGo()">↔ Voir la face '+o+'</button>';
    }else if(m){
      RFX={dataset:{ref:ref.replace(/:\d+(?:-\d+)?$/,''),fr:fr.replace(/:\d+(?:-\d+)?$/,''),kind:'b'},textContent:''};
      bot='<button class="del" onclick="refGo()">📖 Voir le chapitre entier</button>';
    }
    $('#wdb').innerHTML=top+he.map((h,i)=>{
      const id='r'+i;TRD[id]=[{he:h,en:en[i]||''}];if(!tm)OPEN[id]=1;
      return '<div class="rv"><b class="vn"'+(tm?' onclick="tgl(\'r\','+i+')" style="cursor:pointer"':'')+'>'+(v0+i)+'</b><div class="blk he">'+clean(h)+'</div><div class="tr'+(tm?'':' on')+'" id="tr-'+id+'"></div></div>';
    }).join('')+bot
    +'<div class="trl" style="margin-top:8px">Texte et traduction : Sefaria (sefaria.org) ; traduction française automatique, à vérifier'+(tm?' (touchez un numéro de paragraphe pour la voir)':'')+'.</div>';
    $('#wdb').querySelectorAll('.blk').forEach(markAbbr);
    if(tm)return;
    const ids=he.map((h,i)=>'r'+i);
    for(let q=0;q<ids.length;q+=4){await Promise.all(ids.slice(q,q+4).map(fillTr));if($('#wd').style.display!='flex')return}
  }catch(e){if($('#wd').style.display=='flex')$('#wdb').innerHTML='<div id="msg">Texte indisponible (connexion ?).</div>'}
}
