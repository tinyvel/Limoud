/* Limoud – navigation entre écrans (historique du navigateur) */
let SCREEN='';
function scr(sub,back){SCREEN=back;const zm=$('#zm');if(zm)zm.style.display='none';const h1=document.querySelector('header h1');if(h1)h1.textContent=(back=='home'||!PIL)?'Limoud':PIL.title;$('#sub').innerHTML=sub;$('#bak').innerHTML='<button onclick="history.back()">← Retour</button>';$('#bak').style.display=back&&back!='daf'?'flex':'none';window.scrollTo(0,0)}
let CURF=null,NAV=[];
function go(f,...a){if(typeof NW!='undefined'&&NW)closeNote(true);NAV.push(CURF);history.pushState({},'');CURF=a.length?()=>f(...a):f;CURF()}
window.onpopstate=()=>{if(typeof NW!='undefined'&&NW)closeNote(true);CURF=NAV.length?NAV.pop():showHome;CURF()};
