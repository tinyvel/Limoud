/* Limoud – navigation entre écrans (historique du navigateur) */
let SCREEN='';
function scr(sub,back){SCREEN=back;$('#sub').innerHTML=sub;$('#bak').innerHTML='<button onclick="history.back()">← Retour</button>';$('#bak').style.display=back&&back!='daf'?'flex':'none';window.scrollTo(0,0)}
let CURF=null,NAV=[];
function go(f){NAV.push(CURF);history.pushState({},'');CURF=f;f()}
window.onpopstate=()=>{CURF=NAV.length?NAV.pop():showSplash;CURF()};
