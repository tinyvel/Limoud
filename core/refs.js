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
/* Cherche des références dans une chaîne : [{i,j,ref,fr}] (positions début/fin dans la chaîne) */
function findRefs(t){
  const out=[];BKRE.lastIndex=0;let m;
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
    let ref=title+' '+cn,lbl=fr+' '+cn,e=k+c[0].length;
    const v=after.match(RE_VS);
    if(v){
      const vn=gemNum(v[1]);
      if(vn&&vn<=176&&(hasMark(v[1])||/^\s*[)\]]/.test(after.slice(v[0].length)))){ref+=':'+vn;lbl+=':'+vn;e+=v[0].length}
    }
    out.push({i:ps,j:e,ref,fr:lbl});
    BKRE.lastIndex=Math.max(BKRE.lastIndex,e);
  }
  return out;
}
function markRefs(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(n=>{
    const t=n.nodeValue;if(!/[\u05D0-\u05EA]/.test(t)||(n.parentNode.closest&&n.parentNode.closest('.bref,.lz')))return;
    const R=findRefs(t);if(!R.length)return;
    const f=document.createDocumentFragment();let last=0;
    R.forEach(r=>{
      f.append(t.slice(last,r.i));
      const sp=document.createElement('span');sp.className='bref';sp.textContent=t.slice(r.i,r.j);sp.dataset.ref=r.ref;sp.dataset.fr=r.fr;f.append(sp);last=r.j;
    });
    f.append(t.slice(last));n.replaceWith(f);
  });
}
/* ---------- Fenêtre générique (références, Or HaChaïm…) ---------- */
function wdOpen(title,html){$('#wdt').innerHTML=title;$('#wdb').innerHTML=html;$('#wd').style.display='flex';$('#wdb').scrollTop=0}
function wdClose(){$('#wd').style.display='none';$('#wdb').innerHTML=''}
/* ---------- Lecture d'une référence ---------- */
async function showRef(el){
  const ref=el.dataset.ref,fr=el.dataset.fr;
  wdOpen('📖 '+esc(fr)+' <small class="hb">'+esc(el.textContent)+'</small>','<div id="msg">Chargement…</div>');
  try{
    const d=await j(API+'texts/'+encodeURIComponent(ref)+'?context=0&commentary=0&pad=0');
    if($('#wd').style.display!='flex'||$('#wdt').textContent.indexOf(fr)<0)return;
    const he=[].concat(d.he||[]).flat(9),en=[].concat(d.text||[]).flat(9);
    const m=ref.match(/:(\d+)$/),v0=m?+m[1]:1;
    if(!he.length){$('#wdb').innerHTML='<div id="msg">Texte introuvable pour cette référence.</div>';return}
    Object.keys(TRD).forEach(k=>{if(/^r\d+$/.test(k)){delete TRD[k];delete OPEN[k]}});
    $('#wdb').innerHTML=he.map((h,i)=>{
      const id='r'+i;TRD[id]=[{he:h,en:en[i]||''}];OPEN[id]=1;
      return '<div class="rv"><b class="vn">'+(v0+i)+'</b><div class="blk he">'+clean(h)+'</div><div class="tr on" id="tr-'+id+'"></div></div>';
    }).join('')+(m?'<button class="del" onclick="showRef({dataset:{ref:\''+ref.replace(/:\d+$/,'')+'\',fr:\''+fr.replace(/:\d+$/,'')+'\'},textContent:\'\'})">📖 Voir le chapitre entier</button>':'')
    +'<div class="trl" style="margin-top:8px">Texte et traduction : Sefaria (sefaria.org) ; traduction française automatique, à vérifier.</div>';
    $('#wdb').querySelectorAll('.blk').forEach(markAbbr);
    const ids=he.map((h,i)=>'r'+i);
    for(let q=0;q<ids.length;q+=4){await Promise.all(ids.slice(q,q+4).map(fillTr));if($('#wd').style.display!='flex')return}
  }catch(e){if($('#wd').style.display=='flex')$('#wdb').innerHTML='<div id="msg">Texte indisponible (connexion ?).</div>'}
}
