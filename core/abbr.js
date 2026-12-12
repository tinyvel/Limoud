/* ---------- Abréviations (ראשי תיבות) : lexique établi par Claude, à vérifier ; le texte affiché n'est jamais modifié ---------- */
const LEXTXT=`אע"פ|אף על פי
אע"ג|אף על גב
אעפ"כ|אף על פי כן
וכו'|וכולי
כו'|כולי
ד"ה|דיבור המתחיל
ק"ו|קל וחומר
כ"ש|כל שכן
ג"ש|גזרה שוה
ס"ד|סלקא דעתך
ס"ל|סבירא ליה
ה"ק|הכי קאמר
ה"נ|הכי נמי
ה"ג|הכי גרסינן
ה"ד|היכי דמי
ה"ה|הוא הדין
ה"מ|הני מילי
ת"ש|תא שמע
ת"ר|תנו רבנן
ת"ק|תנא קמא
ת"ל|תלמוד לומר
מ"ט|מאי טעמא
מ"ד|מאן דאמר
מ"מ|מכל מקום
מ"ש|מאי שנא / מה שכתוב
ש"מ|שמע מינה
כ"ע|כולי עלמא
א"ל|אמר ליה
א"ר|אמר רבי / אמר רב
א"כ|אם כן
א"נ|אי נמי
א"ה|אי הכי
א"ת|אם תאמר
י"ל|יש לומר
נ"ל|נראה לי
נ"מ|נפקא מינה
צ"ל|צריך לומר
צ"ע|צריך עיון
ל"ק|לא קשיא
ל"ל|למה לי
ס"ס|סוף סוף
ד"א|דבר אחר
ע"כ|עד כאן
ע"י|על ידי
ע"ש|עיין שם / על שם
ע"א|עמוד א
ע"ב|עמוד ב
ע"ז|עבודה זרה
ב"ד|בית דין
ב"ה|בית הלל / ברוך השם
ב"ש|בית שמאי
ב"ק|בבא קמא
ב"מ|בבא מציעא
ר"מ|רבי מאיר
ר"י|רבי יהודה / רבי יוסי / רבינו יצחק
ר"ש|רבי שמעון / רבינו שמואל
ר"א|רבי אליעזר / רבי אלעזר
ר"ע|רבי עקיבא
ר"ג|רבן גמליאל
ר"נ|רב נחמן
ר"ל|ריש לקיש / רוצה לומר
ר"ח|רבינו חננאל / ראש חדש / רבי חייא
ר"ת|רבינו תם / ראשי תיבות
ר"ה|ראש השנה / רב הונא
רשב"ג|רבן שמעון בן גמליאל
רשב"י|רבי שמעון בן יוחאי
רשב"ם|רבי שמואל בן מאיר
רש"י|רבי שלמה יצחקי
תוס'|תוספות
רמב"ם|רבי משה בן מימון
רמב"ן|רבי משה בן נחמן
רשב"א|רבי שלמה בן אדרת
ריטב"א|רבי יום טוב בן אברהם אשבילי
הקב"ה|הקדוש ברוך הוא
חז"ל|חכמינו זכרונם לברכה
ז"ל|זכרונו לברכה
ש"ס|שישה סדרים
ש"ץ|שליח ציבור
ס"ת|ספר תורה
ת"ח|תלמיד חכם
ת"י|תרגום יונתן
א"י|ארץ ישראל
חו"ל|חוץ לארץ`;
const LEXB={};LEXTXT.split('\n').forEach(l=>{const i=l.indexOf('|');LEXB[l.slice(0,i)]=l.slice(i+1).split(' / ')});
/* Lexique actif = lexique intégré + lexique propre au pilier (fichier texte modifiable, ex. lexique-torah.txt).
   Format du fichier : une ligne « abréviation = développement » (plusieurs sens : séparés par « / ») ; lignes vides et lignes commençant par # ignorées.
   Une entrée du fichier complète le lexique intégré, ou le remplace si l'abréviation y figure déjà. */
let LEX=Object.assign({},LEXB),LEXRDY=Promise.resolve();
function lexParse(t){
  const M={};
  String(t||'').replace(/\r/g,'').split('\n').forEach(raw=>{
    const l=raw.trim();if(!l||l[0]=='#')return;
    const i=l.indexOf('=');if(i<1)return;
    const k=abNorm(l.slice(0,i).trim()),v=l.slice(i+1).split('/').map(x=>x.trim()).filter(Boolean);
    if(k&&v.length)M[k]=v;
  });
  return M;
}
function lexUse(file){
  const me=LEX={...LEXB};
  if(!file)return LEXRDY=Promise.resolve();
  return LEXRDY=loadTxt(file,'').then(t=>{if(LEX===me)LEX=Object.assign({},LEXB,lexParse(t))}).catch(()=>{});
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
function showAb(el){
  const k=el.dataset.k,p=el.dataset.p,L=LEX[k];if(!L)return;
  $('#abk').textContent=el.textContent;
  $('#abb').innerHTML=(L.length>1?'<div class="trl">Plusieurs sens possibles selon le contexte</div>':'')+(p?'<div class="trl">Préfixe : '+esc(p)+'</div>':'')
    +L.map((x,i)=>'<div class="abo"><div class="blk">'+esc(p+x)+'</div><div class="trl" id="abt'+i+'">…</div></div>').join('')
    +'<div class="trl">Lexique établi par Claude : à vérifier.</div>';
  $('#abd').style.display='flex';
  L.forEach(async(x,i)=>{
    try{const t=await tr(p+x,'iw',LANG);const e=$('#abt'+i);if(e)e.innerHTML=esc(t)+' <span style="opacity:.7">('+(LANG=='en'?'automatic translation – to be checked':'traduction automatique – à vérifier')+')</span>'}
    catch(err){const e=$('#abt'+i);if(e)e.textContent=''}
  });
}
