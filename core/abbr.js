/* ---------- Abréviations (ראשי תיבות) : lexique établi par Claude, à vérifier ; le texte affiché n'est jamais modifié ---------- */
const LEXTXT=`אע"פ|אף על פי::bien que
אע"ג|אף על גב::bien que
אעפ"כ|אף על פי כן::néanmoins
וכו'|וכולי::et ainsi de suite
כו'|כולי::et ainsi de suite
ד"ה|דיבור המתחיל::début du passage commenté (« commençant par les mots… »)
ק"ו|קל וחומר::raisonnement a fortiori
כ"ש|כל שכן::a fortiori
ג"ש|גזרה שוה::analogie par un mot identique (règle d'interprétation)
ס"ד|סלקא דעתך::on pourrait penser
ס"ל|סבירא ליה::selon lui (c'est son avis)
ה"ק|הכי קאמר::voici ce qu'il veut dire
ה"נ|הכי נמי::il en est bien ainsi
ה"ג|הכי גרסינן::c'est ainsi que nous lisons (version du texte)
ה"ד|היכי דמי::de quel cas s'agit-il ?
ה"ה|הוא הדין::il en est de même
ה"מ|הני מילי::cela s'applique lorsque…
ת"ש|תא שמע::viens écouter (une preuve est citée)
ת"ר|תנו רבנן::nos maîtres ont enseigné
ת"ק|תנא קמא::le premier Tanna (premier avis)
ת"ל|תלמוד לומר::le verset enseigne
מ"ט|מאי טעמא::quelle en est la raison ?
מ"ד|מאן דאמר::celui qui dit
מ"מ|מכל מקום::de toute façon
מ"ש|מאי שנא::en quoi est-ce différent ? / מה שכתוב::ce qui est écrit
ש"מ|שמע מינה::on en déduit
כ"ע|כולי עלמא::tout le monde (unanimité)
א"ל|אמר ליה::il lui dit
א"ר|אמר רבי::dit Rabbi / אמר רב::dit Rav
א"כ|אם כן::s'il en est ainsi
א"נ|אי נמי::ou bien
א"ה|אי הכי::s'il en est ainsi
א"ת|אם תאמר::si tu dis
י"ל|יש לומר::on peut dire
נ"ל|נראה לי::il me semble
נ"מ|נפקא מינה::quelle différence en pratique ?
צ"ל|צריך לומר::il faut dire (corriger le texte)
צ"ע|צריך עיון::à examiner
ל"ק|לא קשיא::ce n'est pas difficile (pas de contradiction)
ל"ל|למה לי::pourquoi est-ce nécessaire ?
ס"ס|סוף סוף::en fin de compte
ד"א|דבר אחר::autre explication
ע"כ|עד כאן::jusqu'ici
ע"י|על ידי::par l'intermédiaire de
ע"ש|עיין שם::voir ce passage / על שם::en référence à
ע"א|עמוד א::face a de la page
ע"ב|עמוד ב::face b de la page
ע"ז|עבודה זרה
ב"ד|בית דין::tribunal rabbinique
ב"ה|בית הלל::l'école de Hillel / ברוך השם::béni soit le Nom (grâce à Dieu)
ב"ש|בית שמאי::l'école de Shammaï
ב"ק|בבא קמא
ב"מ|בבא מציעא
ר"מ|רבי מאיר
ר"י|רבי יהודה / רבי יוסי / רבינו יצחק
ר"ש|רבי שמעון / רבינו שמואל
ר"א|רבי אליעזר / רבי אלעזר
ר"ע|רבי עקיבא
ר"ג|רבן גמליאל
ר"נ|רב נחמן
ר"ל|ריש לקיש / רוצה לומר::c'est-à-dire
ר"ח|רבינו חננאל / ראש חדש::nouvelle lune (début du mois) / רבי חייא
ר"ת|רבינו תם / ראשי תיבות::acronyme (initiales)
ר"ה|ראש השנה::Roch Hachana / רב הונא
רשב"ג|רבן שמעון בן גמליאל
רשב"י|רבי שמעון בן יוחאי
רשב"ם|רבי שמואל בן מאיר
רש"י|רבי שלמה יצחקי
תוס'|תוספות
רמב"ם|רבי משה בן מימון
רמב"ן|רבי משה בן נחמן
רשב"א|רבי שלמה בן אדרת
ריטב"א|רבי יום טוב בן אברהם אשבילי
הקב"ה|הקדוש ברוך הוא::le Saint, béni soit-Il
חז"ל|חכמינו זכרונם לברכה::nos Sages, de mémoire bénie
ז"ל|זכרונו לברכה::de mémoire bénie
ש"ס|שישה סדרים::les six ordres (le Talmud)
ש"ץ|שליח ציבור::officiant (celui qui dirige la prière)
ס"ת|ספר תורה::rouleau de la Torah
ת"ח|תלמיד חכם::érudit en Torah
ת"י|תרגום יונתן
א"י|ארץ ישראל::la terre d'Israël
חו"ל|חוץ לארץ::hors d'Israël (Diaspora)`;
/* Un sens = « développement » ou « développement :: sens français ». Plusieurs sens : séparés par « / » (avec espaces s'il y a des « :: »). */
function senseParse(v,ext){
  const sep=(ext&&!(/::/.test(v)||/\s\/\s/.test(v)))?'/':/\s+\/\s+/;
  return v.split(sep).map(x=>{const i=x.indexOf('::');return i<0?[x.trim(),'']:[x.slice(0,i).trim(),x.slice(i+2).trim()]}).filter(x=>x[0]);
}
const LEXB={},LEXBG={};
LEXTXT.split('\n').forEach(l=>{const i=l.indexOf('|'),k=l.slice(0,i),S=senseParse(l.slice(i+1),false);LEXB[k]=S.map(x=>x[0]);LEXBG[k]=S.map(x=>x[1])});
/* Lexique actif = lexique intégré + lexique propre au pilier (fichier texte modifiable, ex. lexique-micra.txt, lexique-talmud.txt, lexique-michna-beroura.txt).
   Format du fichier : une ligne « abréviation = développement :: sens français » (le « :: sens français » est facultatif ;
   plusieurs sens : séparés par « / ») ; lignes vides et lignes commençant par # ignorées.
   Une entrée du fichier complète le lexique intégré, ou le remplace si l'abréviation y figure déjà ;
   si elle ne donne pas de sens français pour un développement que le lexique intégré connaît déjà, le sens intégré est conservé. */
let LEX=Object.assign({},LEXB),LEXG=Object.assign({},LEXBG),LEXRDY=Promise.resolve();
function lexParse(t){
  const D={},F={};
  String(t||'').replace(/\r/g,'').split('\n').forEach(raw=>{
    const l=raw.trim();if(!l||l[0]=='#')return;
    const i=l.indexOf('=');if(i<1)return;
    const k=abNorm(l.slice(0,i).trim()),S=senseParse(l.slice(i+1),true);
    if(k&&S.length){D[k]=S.map(x=>x[0]);F[k]=S.map(x=>x[1])}
  });
  return {D,F};
}
function lexUse(file){
  const me=LEX={...LEXB};LEXG={...LEXBG};
  if(!file)return LEXRDY=Promise.resolve();
  return LEXRDY=loadTxt(file,'').then(t=>{
    if(LEX!==me)return;
    const P=lexParse(t);
    Object.keys(P.D).forEach(k=>{
      const od=LEXB[k]||[],og=LEXBG[k]||[];
      LEX[k]=P.D[k];
      LEXG[k]=P.D[k].map((dv,n)=>P.F[k][n]||og[od.indexOf(dv)]||'');
    });
  }).catch(()=>{});
}
const ABRE=/[\u05D0-\u05EA\u0591-\u05C7]+(?:["'\u05F4\u05F3\u2019][\u05D0-\u05EA\u0591-\u05C7]*)+/g;
const abNorm=t=>t.replace(/[\u0591-\u05C7]/g,'').replace(/[\u05F4\u201C\u201D]/g,'"').replace(/[\u05F3\u2019\u2018]/g,"'");
function abLookup(tok){
  const n=abNorm(tok);if(/^[ובכלמהש]*לע"ז$/.test(n))return null; /* « בלע"ז » = en vieux français : marqueur des la'azim, pas une abréviation */
  if(LEX[n])return {k:n,p:''};
  for(let i=1;i<=2&&n.length>i+2;i++){const pre=n.slice(0,i);if(/^[ובלמשהכד]+$/.test(pre)&&LEX[n.slice(i)])return {k:n.slice(i),p:pre}}
  return null;
}
function markAbbr(root){
  try{markRefs(root)}catch(e){}
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(n=>{
    const t=n.nodeValue;if(!/["'\u05F4\u05F3\u2019]/.test(t))return;
    if(n.parentNode.closest&&n.parentNode.closest('.bref'))return; /* « ירמיהו י"א » : י"א est un chapitre, pas une abréviation */
    let last=0,frag=null;
    t.replace(ABRE,(m,off)=>{
      const f=abLookup(m);if(!f)return m;
      frag=frag||document.createDocumentFragment();frag.append(t.slice(last,off));
      const sp=document.createElement('span');sp.className='ab';sp.textContent=m;sp.dataset.k=f.k;sp.dataset.p=f.p;frag.append(sp);last=off+m.length;return m;
    });
    if(frag){frag.append(t.slice(last));n.replaceWith(frag)}
  });
}
/* Avant traduction seulement : abréviations à sens unique développées (le sens multiple n'est pas deviné) */
function expandAb(s){
  let R=[];try{R=findRefs(s)}catch(e){} /* un folio (סנהדרין ס"ד) ou un chapitre ne sont pas des abréviations */
  return s.replace(ABRE,(m,off)=>{if(R.some(r=>off>=r.i&&off<r.j))return m;const f=abLookup(m);if(!f||LEX[f.k].length!=1)return m;return f.p+LEX[f.k][0]})}
/* Guillemets selon la langue des traductions */
const abQ=t=>LANG=='en'?'\u201C'+esc(t)+'\u201D':'\u00AB\u00A0'+esc(t)+'\u00A0\u00BB';
const abNote=(fr,en)=>' <span style="opacity:.7">('+(LANG=='en'?en:fr)+')</span>';
/* Sefaria : lexique (API words) ; on n'accepte qu'une entrée dont le mot-vedette est exactement le développement cherché */
const ABSEF={};
function abFirstDef(o){
  if(!o||typeof o!='object')return '';
  if(typeof o.definition=='string'&&o.definition.trim())return o.definition;
  for(const k in o){const r=abFirstDef(o[k]);if(r)return r}
  return '';
}
function abSefaria(w){
  const n=w.replace(/[\u0591-\u05C7]/g,'').trim();
  if(!n)return Promise.resolve(null);
  if(ABSEF[n])return ABSEF[n];
  return ABSEF[n]=Promise.race([j(API+'words/'+encodeURIComponent(n)),new Promise((_,r)=>setTimeout(()=>r(0),4000))]).then(d=>{
    for(const e of (Array.isArray(d)?d:[])){
      if(String(e.headword||'').replace(/[\u0591-\u05C7]/g,'').trim()!==n)continue;
      let t=plain(abFirstDef(e.content));if(!t)continue;
      if(t.length>180)t=t.slice(0,180).replace(/\s+\S*$/,'')+'…';
      return {t,lex:String(e.parent_lexicon||'Sefaria')};
    }
    delete ABSEF[n];return null;
  }).catch(()=>{delete ABSEF[n];return null});
}
/* Sens d'un développement : 1) lexique (sens français rédigé), 2) Sefaria, 3) traduction automatique */
async function abMean(full,x,g){
  if(g){
    if(LANG=='fr')return abQ(g)+abNote('sens du lexique','lexicon meaning');
    try{return abQ(await tr(g,'fr','en'))+abNote('','automatic translation of the lexicon meaning – to be checked')}catch(e){return abQ(g)}
  }
  try{
    const sf=await abSefaria(x);
    if(sf){
      try{const t=await tr(sf.t,'en',LANG);return abQ(t)+abNote('Sefaria, '+sf.lex+' – traduction automatique de la définition, à vérifier','Sefaria, '+sf.lex+' – automatic translation of the definition, to be checked')}
      catch(e){return abQ(sf.t)+abNote('Sefaria, '+sf.lex+' – définition en anglais, à vérifier','Sefaria, '+sf.lex+' – to be checked')}
    }
  }catch(e){}
  const t=await tr(full,'iw',LANG);
  return abQ(t)+abNote('traduction automatique – à vérifier','automatic translation – to be checked');
}
function showAb(el){
  const k=el.dataset.k,p=el.dataset.p,L=LEX[k];if(!L)return;
  const G=LEXG[k]||[];
  $('#abk').textContent=el.textContent;
  $('#abb').innerHTML=(L.length>1?'<div class="trl">Plusieurs sens possibles selon le contexte</div>':'')+(p?'<div class="trl">Préfixe : '+esc(p)+'</div>':'')
    +L.map((x,i)=>'<div class="abo"><div class="blk">'+esc(p+x)+'</div><div class="trl" id="abt'+i+'">…</div></div>').join('')
    +'<div class="trl">Lexique établi par Claude : à vérifier.</div>';
  $('#abd').style.display='flex';
  L.forEach(async(x,i)=>{
    let h='';
    try{h=await abMean(p+x,x,G[i]||'')}catch(err){h=''}
    const e=$('#abt'+i);if(e)e.innerHTML=h;
  });
}
