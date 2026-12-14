/* Limoud – navigation entre écrans (historique du navigateur) */
let SCREEN='';
function scr(sub,back){SCREEN=back;const zm=$('#zm');if(zm)zm.style.display='none';const sd=$('#mbsd');if(sd)sd.style.display='none';const h1=document.querySelector('header h1');if(h1)h1.textContent=(back=='home'||back=='notes'||!PIL)?'Limoud':PIL.title;$('#sub').innerHTML=sub;$('#bak').innerHTML='<button onclick="history.back()">← Retour</button>';$('#bak').style.display=back&&back!='daf'?'flex':'none';window.scrollTo(0,0)}
let CURF=null,NAV=[];
function go(f,...a){if(typeof NW!='undefined'&&NW)closeNote(true);NAV.push(CURF);history.pushState({},'');CURF=a.length?()=>f(...a):f;CURF()}
window.onpopstate=()=>{if(typeof NW!='undefined'&&NW)closeNote(true);CURF=NAV.length?NAV.pop():showHome;CURF()};
/* Fenêtre « dernier marque-page » : Aller / Supprimer / Annuler (Daf Yomi, Chnayim mikra) */
let BMQ=null;
function bmqOpen(title,html,onGo,onDel){BMQ={go:onGo,del:onDel};$('#bmqt').textContent=title;$('#bmqb').innerHTML=html;$('#bmq').style.display='flex'}
function bmqDo(a){const q=BMQ;$('#bmq').style.display='none';BMQ=null;if(!q)return;if(a=='go')q.go();else if(a=='del')q.del()}
