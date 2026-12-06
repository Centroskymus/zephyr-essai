(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const ZR="modulepreload",eB=function(e,t){return new URL(e,t).href},m5={},ev=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=eB(f,o),f in m5)return;m5[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":ZR,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},l0=[];function tB(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function nB(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function Lr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&nB(i.target)?!1:e(i),priority:n};return l0.push(s),l0.sort((i,a)=>a.priority-i.priority),()=>{const i=l0.indexOf(s);i>=0&&l0.splice(i,1)}}let g5=!1;function oB(){g5||(g5=!0,document.addEventListener("keydown",e=>{for(const t of l0)if(!(t.section!==null&&!tB(t.section))&&t.handler(e)===!0)return},!0))}function ur(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Mm(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let _l=null,E1=null;const df=new Map;function tv(e){_l=e,df.clear(),E1=e===null?null:ur(Mm(`${e}:depart`))}function y5(){return _l!==null}function Ki(e){if(_l===null)return;const t=df.get(e)??0;df.set(e,t+1),E1=ur(Mm(`${_l}:${e}:${t}`))}function S1(e){if(_l===null)return Math.random;const t=df.get(e)??0;return df.set(e,t+1),ur(Mm(`${_l}:${e}:${t}`))}function qe(){return E1?E1():Math.random()}const sC="zephyr:",iC=new Map;function wu(e){try{return localStorage.getItem(sC+e)}catch{return iC.get(e)??null}}function Au(e,t){try{localStorage.setItem(sC+e,t)}catch{iC.set(e,t)}}function R0(e){const t=wu(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function Q2(e,t){const n=Math.max(0,Math.floor(t));return n<=R0(e)?!1:(Au(`best:${e}`,String(n)),!0)}function aC(e){const t=wu(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function rB(){return aC("reussis")}function sB(e){Au("reussis",JSON.stringify(e))}function iB(){return wu("reussis")!==null}function aB(){return aC("bandes")}function cB(e){const t=wu(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function lB(e,t){Au(`vus:${e}`,JSON.stringify(t))}function uB(){const e=wu("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function fB(e){Au("carnet",JSON.stringify(e))}function dB(){const e=wu("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function b5(e){Au("jour",JSON.stringify(e))}function hB(e){Au("modeTube",e)}const ql=["pixele","memoire","carte","code","compte","parfait","pansophie"];function fd(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const pB=.2,Nt=3;function cC(e,t){const n=Math.max(0,Nt-Math.max(0,Math.floor(t)));return Math.round(e*n/Nt)}const Zi=Nt;function gc(e,t=Zi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function yc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function Cs(e){return e.length>=Zi}function Cu(e){return Cs(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let _u=null;const Kg=new Set;function j2(e,t=null){if(de.active)for(const n of Kg)n({signal:e,cible:t})}const el=new Map;function x5(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!ql.includes(n)||o-t<1||el.set(n,fd(o-t))}iB()?x5(rB(),0):x5(aB(),1);function v5(){sB(Object.fromEntries(el))}let G2=!1;const K={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return el.get(e)??0},jour(e){G2=e},get duJour(){return G2},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<Nt},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&_u?.verdict(e),j2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min(Nt,de.erreurs+Math.max(1,Math.floor(n))),_u?.entame(de.erreurs)),j2(e,t)},ecouter(e){return Kg.add(e),()=>Kg.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!G2&&de.level>(el.get(de.game)??0)&&(el.set(de.game,de.level),v5()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){el.clear(),v5()},setPresenter(e){_u=e},showDiamonds(e){de.active&&_u?.diamonds(e)},showTime(e){if(!de.active)return;_u?.time(e),e<=0&&(de.ecoule=!0);const t=e<=pB;t!==de.chronoBas&&(de.chronoBas=t,j2(t?"chrono-bas":"chrono-repris"))}},lC=["pixele","carte"],mB=5,Zg=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),ey=()=>Array.from({length:mB},Zg),os=new Map,tl=new Map,pa={pixele:[],carte:[]};let gs=null,di={n:0,nuls:0},sa=null;function Xn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function M5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function gB(e){if(!Array.isArray(e))return Zg();const t=Xn(e[0]);if(t===0)return Zg();const n=Xn(e[2]),o=n>0?M5(e[3]):0;return{joues:t,gagnes:Math.min(t,Xn(e[1])),n,somme:o,meilleur:n>0?Math.min(M5(e[4]),o/n):0}}function yB(){const e=uB(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!ql.includes(i)||!Array.isArray(a))continue;const c=Xn(a[0]);c!==0&&os.set(i,{ramassees:c,gagnees:Math.min(c,Xn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!ql.includes(i)||!Array.isArray(a))continue;const c=ey().map((l,f)=>gB(a[f]));c.some(l=>l.joues>0)&&tl.set(i,c)}const o=e.vol;Array.isArray(o)&&(gs={duree:Xn(o[0]),score:Xn(o[1]),distance:Xn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Xn(r[0]);di={n:i,nuls:Math.min(i,Xn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of lC){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");pa[i]=[...new Set(c)].slice(-600)}}yB();function Tc(){fB({reliques:Object.fromEntries([...os].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...tl].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...gs?{vol:[gs.duree,gs.score,gs.distance]}:{},...di.n>0?{vols:[di.n,di.nuls]}:{},reconnus:pa})}const kt={ramasser(e,t=1){const n=os.get(e)??{ramassees:0,gagnees:0};n.ramassees++,os.set(e,n);let o=null;if(!K.duJour){const r=tl.get(e)??ey();tl.set(e,r),o=r[fd(t)-1]??null,o&&o.joues++}sa={jeu:e,cumul:o},Tc()},clore(e){const t=sa;if(sa=null,!t||!e)return;const n=os.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),Tc()},mesurer(e,t){const n=sa?.jeu===e?sa.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,Tc())},reconnaitre(e,t){sa?.jeu!==e||pa[e].includes(t)||(pa[e]=[...pa[e],t].slice(-600),Tc())},compte(e){return os.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(tl.get(e)??ey()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(os.get(e)?.ramassees??0)>0},noterVol(e){gs={duree:Xn(e.duree),score:Xn(e.score),distance:Xn(e.distance)},di.n++,gs.score===0&&di.nuls++,Tc()},get vols(){return{...di}},get dernierVol(){return gs},get ramassees(){let e=0;for(const t of os.values())e+=t.ramassees;return e},reconnus(e){return pa[e]},oublier(){os.clear(),tl.clear(),gs=null,di={n:0,nuls:0};for(const e of lC)pa[e]=[];sa=null,Tc()}};function L(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function xr(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function uo(e,t=document){return Array.from(t.querySelectorAll(e))}function Ja(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function nv(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ae(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function w5(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function bB(e){return Mm(`zephyr:${e}`)}function A5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function z2(e){const t=dB();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:A5(t.meilleur),essais:A5(t.essais)}}let ts=null;const Ci={get actif(){return ts!==null},armer(e=new Date){ts=w5(e)},quitter(){ts=null},commencer(){if(ts===null)return null;const e=z2(ts);return b5({...e,essais:e.essais+1}),bB(ts)},finir(e){if(ts===null)return!1;const t=z2(ts),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(b5({...t,meilleur:n}),!0)},resultat(e=new Date){return z2(ts??w5(e))}},xB=.5;function vB(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*xB));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function MB(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function P1(e,t,n,o=qe){const r=cB(e),s=vB(t,n,y5()?C5(e):r,o);return y5()&&C5(e).push(n(s)),lB(e,MB(r,n(s))),s}const ty=new Map;function C5(e){let t=ty.get(e);return t||ty.set(e,t=[]),t}function wB(){ty.clear()}const AB=520,CB=460;function ov(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||AB,d=e.clientHeight||CB,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let uC=null;function dle(e){uC=e}function fC(){return uC}const fo=60,nl=1e3/fo,k5=5,kB=600,L5=.01,LB=1e-6;function EB(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function SB(e){const t=EB(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=nl/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<L5*i)return nl/i;const a=r/nl,c=Math.round(a);return c>=2&&Math.abs(a-c)<L5*c?nl*c:r}function ea(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=kB;)s-=r.shift();const h=SB(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/nl+LB);g>k5?(g=k5,o=0):o=Math.max(0,o-g*nl);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function PB(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const ny=new Set;let E5=!1;function S5(){for(const e of ny)e()}function rv(e){return ny.add(e),TB(),()=>ny.delete(e)}function TB(){E5||(E5=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&S5()}),window.addEventListener("blur",S5))}const Be=7,Bt=4,ge=36,gn=0,ki=3,dC=.7,hf={largeur:655,hauteur:323,min:.85,max:1.5},Aa={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},sv={reaction:12,allure:.8},oy={garde:40},ot={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},T1={attente:300,descente:800,lecture:700},ut={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},hC=58,iv=460,yn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},P5={pas:30,devant:40},T5=.35,DB=1.6,RB=6,Nh=70,BB=55,FB=1.4,sh={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},pC=6,kn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},re={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},on={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},ia={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ne={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},ry=5,$B=1500,IB=2400,_B=1e3,qB=1300,OB=1.2,UB=.82,NB=1200,mC=1200,QB=60,jB=60,GB=8,zB=80,vn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},gC=26,D1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],yC={devant:.55,teinte:.87},Xe={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},xt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},bC="500",VB=46,JB=.78,xC="0.022em",H="#16160F",Ye="#FBFBF9",WB="#0F6435",av="#962F11",HB="#006467",qi="#9468BF",Oi="#12649A",ku="#008A8E",Wa="#44A766",Ha="#BB8D0C",wm=1.9,Zr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},Qr={...Zr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Lu="#AF484D",Li={large:.9,encre:.25,opacite:.6},Am={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},D5=14.4,YB=240,XB=2700,sy={jusqua:25,ecart:.15,voisins:2},KB=25,pn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},Fr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},R1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},oo={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},hi={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},De={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},V2={bouffees:3,ecart:6},et={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},zt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},cv=22,eo={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},nt="#9A9A90",lv=360,B0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},ZB=1800,eF=2700,Ht={dur:lv,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},tt={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},ke={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ht={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},io={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},tF={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},nF={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},$t={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},Sn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Yt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},It={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},Cn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},xs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},se={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},bt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},vC={a:360,garde:40},St={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},Te={attente:.3,recul:2.5,monde:5,dernierNoir:.15,noirRestant:.02,fermeture:.4,naissances:.3,ricochets:{duree:1.7,hauteurs:[.2,.12,.075,.045,.025,.012],arrivee:.1,longueur:.75,petite:.35,nait:.12,choc:.24,chocDuree:.12},mue:.8,repit:90,duree:10,piece:.25,lisere:.3,parait:.6},Ya={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},ks={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},oF={irregulier:.45,lent:1.6},ze={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},F0={bouchee:.35,pouls:.012,poulsMax:1.2},zo={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Ne={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Ue={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Wr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Qh={braise:.25,fil:3,grainMin:1.5,grainMax:6},ft={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Wr.reforme*Wr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},I={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,lisere:.22,paroi:{joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:0,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.3,filets:7,morsures:{nombre:3,profondeur:.22,points:16},cristal:[240,248,255],cristalForce:.6,brumeTeinte:[232,238,244]},fn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},rF=42,Ro={evenements:3,pentes:.4,douceur:11,droit:rF,courbe:1.8,glisse:0,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},Ao={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},Ui={pas:.16,fond:.08,brille:.08},Oo={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,souffle:18,courbe:12,pas:.12,fuite:.6,eclat:{r:.95,halo:1.2,force:.1},etoile:{r:.7,force:.7}},Ls={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},B1={fondu:.4,etiquette:{vient:.25,tenue:1.5,part:.6,nuage:{large:1.5,haut:2.6,bas:.4,eteint:.45},roule:{de:.4,duree:.5}}},sF={r:{min:.85,max:1.25,courbe:1.5},a:{min:.72,max:1,courbe:1},scint:{lent:1.5,vite:5,min:.08,max:.22}},Ae={rassemble:{de:5,en:.7,eparpille:3,portee:.6},fin:8.8,trace:{pas:6,inegal:.45,hors:1.6},rond:{etoiles:96,pale:.5},change:{de:.15,en:2.4,fond:.35},tour:{morceaux:20,departs:4,mele:1.2},question:{morceaux:10,cadre:12,mele:3},brille:.25,valider:{morceaux:3,cadre:6,mele:2},cartes:{rentrent:1,marques:.67},carte:{de:1.7,en:1.1},balle:{de:5,eclat:{avant:.05,haut:.03,apres:.8}},verre:{en:2},trait:.4,fond:.5},ua=2,sn={avant:2.2,etoilesAvant:4,envol:.6,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:6,max:480,allume:.2,entre:.4,long:.7,defait:.9,tenue:.35,vol:1.9,r:.6,vif:.55,calme:.4,joints:{etale:1.2,pres:3}},carte:{pose:1.3+ua,etoiles:{pas:5,arrivee:.9+ua,vol:1.2,volMin:.45,vif:.85,r:.9,ciel:80,attend:.4,eparpille:3,portee:.5,rassemble:.7},trait:{de:.95+ua,en:.35},eclat:{de:1.3+ua,haut:1.38+ua,en:2.8+ua,halo:12,rais:14,force:.55}}}},oe={prime:240,parait:1.3+ua,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},depart:{corps:11,ecart:6,garde:5,force:.8},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,bord:.9,bordPris:.95},couleurs:{trait:"#F5F2E8",juste:"#5FC98C",faux:"#E8795A"},eclatFaux:{monte:.12,tient:.12,descend:.4},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},Re={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function dd(e,t=qe){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function nn(e){return dd(e.slice())}function iF(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[qe()*e.length|0]}function Vo(e,t){return e+(qe()*(t-e+1)|0)}function ao(e,t){return e+qe()*(t-e)}const aF=Math.PI*2,MC=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],F1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function wC(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function AC(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return wC();const o=F1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function CC(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function cF(e){const t=F1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=F1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=MC(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function Cm(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function km(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=MC(r,s);return[i[0]/I.boule,i[1]/I.boule,i[2]/I.boule]}function iy(e,t,n,o=0){CC(AC(t,n),e,e),o%60===0&&cF(e)}function lF(e,t,n){const o=new Float64Array(9);return CC(AC(t,-n),e,o),o}function R5(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const J2=(()=>{const e=fn.couture.forme,t=1-e,n=[];for(let o=0;o<fn.points;o++){const r=o/fn.points*aF;n.push(F1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function uF(e){return e<.25?0:e<.55?1:2}function fF(e,t){const n=[[],[],[]],o=J2.length;let r=R5(e,J2[o-1]);for(let s=0;s<o;s++){const i=R5(e,J2[s]);i[2]>0&&r[2]>0&&n[uF(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function V(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const vl=sn,Xa=vl.depart.etoiles,hd=1/60,kC=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function LC(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function dF(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function uv(e,t){return Math.max(0,Math.ceil((t-vl.avant-e.s0)/(e.v0*hd)-1e-9))}function EC(e){return dF(e,e.pas*hd).s-I.profondeur}function fv(e,t=!1){if(e<0)return{verre:1};const n=e*hd,{verre:o,efface:r}=vl.depart;if(t)return{verre:1-kC((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function dv(e){return Math.round(e.fin*997)+31*e.iVrai}const B5=Xa.allume+Xa.joints.etale;function $0(e,t){const n=V(12,e,21,t);let o=0;for(let r=0;r<I.paroi.lignes.n;r++){if(r===e)continue;const s=V(12,r,21,t);(s<n||s===n&&r<e)&&o++}return Math.max(B5,B5+Xa.entre*(o+(V(12,e,22,t)-.5)*.6))}function hF(e,t,n,o,r=!1){return r?fv(t,!0).verre:e<0?1:1-kC((e*hd-$0(n,o))/Xa.defait)}const SC=Math.max(vl.depart.efface.de+vl.depart.efface.en,vl.depart.verre);function pF(e,t){const n=Math.max(0,Math.min(1,(t-e)*I.longueur/I.loin));return Xa.allume+Xa.joints.etale*(1-n)}function PC(e,t,n,o,r=!1){return r||e<0?"la":n>t?"jamais":e*hd>=pF(n,t)||o<Xa.joints.pres?"parti":"la"}function ol(e,t,n,o){if(o<=0||o>=1)return 0;const r=I.morsures,s=n?60:61,i=1+Math.floor($r(e,t,s,0)*r.nombre),a=1/i;let c=0;for(let l=0;l<i;l++){const f=a/2*(.6+.4*$r(e,t,s,3*l+1)),d=a*(l+.5)+(a/2-f)*(2*$r(e,t,s,3*l+2)-1),h=(o-d)/f;if(h<=-1||h>=1)continue;const p=r.profondeur*(.45+.55*$r(e,t,s,3*l+3));c=Math.max(c,p*Math.sqrt(1-h*h))}return c}function mF(e){return e<3?I.morsures.points:e<7?Math.ceil(I.morsures.points/2):1}const F5=2;function $r(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const gF=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],TC=(e,t)=>(e%t+t)%t;function yF(e,t,n,o,r){return n===0?[0,-1,ol(e,t,!0,o)]:n===1?[0,1,ol(e+1,t,!0,1-o)]:n===2?[-1,0,ol(e,t,!1,1-o)]:[1,0,ol(e,TC(t+1,r),!1,o)]}function bF(e,t,n,o){const r=t.length,s=[],i=(a,c)=>{const l=a<0?n:a>0?o:t;return!!l&&l[TC(c,r)]===1};for(let a=0;a<r;a++)t[a]===1&&gF.forEach(([c,l,f,d,h,p],m)=>{if(i(h,a+p))return;const g=b=>a+c+(f-c)*b,y=b=>l+(d-l)*b;for(let b=0;b<F5;b++){const M=(b+$r(e,a,m+30,b))/F5,[x,A,w]=yF(e,a,m,M,r),C=g(M)+x*w,E=y(M)+A*w,k=a+.5-C,P=.5-E,S=Math.hypot(k,P)||1,T=($r(e,a,m+40,b)-.5)*1.1,$=Math.cos(T),B=Math.sin(T),_=(k*$-P*B)/S,F=(k*B+P*$)/S,R=.06+.12*$r(e,a,m+50,b);s.push(C,E,C+_*R,E+F*R);for(const U of[.4,.7]){const O=C+_*R*U,W=E+F*R*U;for(const j of[-.7,.7]){const Y=Math.cos(j),ee=Math.sin(j);s.push(O,W,O+(_*Y-F*ee)*R*.35,W+(_*ee+F*Y)*R*.35)}}}});return s.length?{cristaux:Float32Array.from(s)}:null}const hv=Math.PI/2,pv=Math.PI/4,DC=e=>Ro.douceur*Math.abs(e)/hv;function xF(e){return e.k==="g"?DC(e.a):e.a>0?Ao.bosseLong:Ao.plongeLong}function RC(e){return(e.a>0?Ao.bosse+Ao.fond:-8)*Math.PI/180}const ih=12;function BC(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*oe.droit/Ro.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=DC(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=oe.relief,a=(t?i.long:xF(s))/ih,c=t?Math.sign(s.a)*i.angle*Math.PI/180:RC(s);for(let l=0;l<ih;l++){const f=c*(Math.sin(Math.PI*(l+1)/ih)-Math.sin(Math.PI*l/ih));n.push({len:a,dth:0,dps:f/a})}}}return n}function vF(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:l,dth:f,dps:d}of BC(e,o)){const h=Math.max(1,Math.ceil(l/t)),p=l/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function mv(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return vF(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function FC(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const MF=()=>[pv,hv];function $C(e){const t=MF();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function IC(e){const t={k:"p",a:e()<Ao.bosses?1:-1};return t.a=RC(t),t}const _C=e=>e()<Ro.pentes?IC(e):$C(e);function wF(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function $5(e,t,n){const o=t?.evenements??Ro.evenements,r=i=>t&&i>0?t.droit:Ro.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(_C(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=IC(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=$C(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!FC(mv(s,.5,!0)))return s}return wF(s),s}const ay=e=>e.k==="g"?`g${Math.round(e.a/pv)}`:e.a>0?"m":"d";function I5(e){return e.v.map(ay).join(",")}const qu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),jh=(e,t)=>e[Math.floor(t()*e.length)];function W2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function _5(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const q5=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function AF(e,t,n){switch(e){case"miroir":{const o=qu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>ay(t.v[s])!==ay(t.v[s+1]));if(!o.length)return null;const r=jh(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(W2(t,Math.floor(n()*t.v.length)),t);case"plus":return _5(t,Math.floor(n()*(t.v.length+1)),_C(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=qu(t,"g");if(!o.length)return null;const r=t.v[jh(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?pv:hv),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=qu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=qu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())W2(t,r);return t}case"deplacee":{const o=qu(t,"p");if(!o.length||t.v.length<2)return null;const r=jh(o,n),s=t.v[r];W2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return _5(t,i,s),t}}}const CF=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function kF(e,t){const n=new Set([I5(e)]),o=[],r=dd([...q5],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:jh(q5,t),a=AF(i,CF(e),t);if(!a)continue;const c=I5(a);n.has(c)||FC(mv(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const ah=.05;function LF(e){const t=BC(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/ah)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*ah<=a+f;i++){const p=Math.max(0,i*ah-a);r[i]=c+d*p,s[i]=l+h*p}a+=f,c+=d*f,l+=h*f}for(;i<o;i++)r[i]=c,s[i]=l;return{caps:r,pentes:s,ds:ah,longueur:n}}function qC(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function cy(e,t){return qC(e.caps,e.ds,t)}function $1(e,t){return qC(e.pentes,e.ds,t)}const OC=Math.PI/180,H2=.05;function EF(e,t){return $1(e,t)-Ao.fond*OC}function SF(e,t){const n=I.vitesse,o=Ao.allureFond*n,r=Ao.gravite*Math.sin(Ao.fond*OC)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=Ao.plancher*n,a=Ao.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function PF(e,t,n){const o=t-I.profondeur,r=Math.max(2,Math.ceil(o/H2)+2),s=new Float64Array(r);let i=0,a=I.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+SF(a,EF(e,f+I.profondeur-I.entree))*n);for(;c+1<r&&(c+1)*H2<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:H2,pas:l}}function Ka(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const q=1/60,I1=Math.PI*2,vs=(e,t)=>(e%t+t)%t,Lm=(e,t,n)=>Math.max(t,Math.min(n,e)),TF=.02,DF=.05;function RF(e,t){const n=t-sn.avant;for(let o=I.entree;o<n;o+=TF)if(o+Ka(e,o-I.profondeur)*sn.etoilesAvant>=n)return o-DF;return n}function BF(e=I.vitesse){const t=e/I.longueur;return I.rotation*I.cases/t*I.marge}function O5(e,t=!1,n=0,o=null){const r=o?$5(e,Ro.retenir,o):$5(e),s=kF(r,e).map(p=>p.chemin),i=dd([r,...s],e),a=LF(r),c=I.entree+a.longueur,l=PF(a,c,q);let f=I.sansTrou;for(let p=Math.round(n/q);p>0;p--)f+=Ka(l,f-I.sansTrou)*q;const d=RF(l,c),h={avance:0,vitesse:I.vitesse,tour:0,vitesseTour:0,roulis:0,balle:wC(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,eclat:-1,jointsAvant:1/0,sansTrou:f,finDesTrous:d,elan:null,attend:!1,retenue:1,sansTrous:!1};return h.sure=h.sureCible=Math.floor(UC(h)),pd(h),h}function jr(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function Dc(e,t,n){const o=jr(e,t);return!!o&&o.trous[vs(Math.floor(n),I.cases)]===1}function UC(e){return vs(-Math.PI/2+e.roulis-e.tour,I1)/(I1/I.cases)}function NC(e){return(e.avance+I.profondeur)/I.longueur}function QC(e){return e.avance+I.profondeur-I.entree}function FF(e,t){const n=I.densite,o=qF(n),r=_F(n),s=NF(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<I.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<I.parts.epars+I.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=U5(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max(I.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:U5(e,l)*f});const d=IF(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const $F=.7;function IF(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function _F(e){return(.08+.22*e)*I.epars}function qF(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function OF(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||UF(n))return;const o=I.cases,r=Math.floor(o/2),s=1+I.ecart,i=Math.round(e.sure),a=vs(i-t+r,o)-r,c=vs(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function U5(e,t){const n=e.ouvertes[0],o=I.cases,r=Math.floor(o/2),s=n?vs(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function UF(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function NF(e){return Lm(Math.round(1.6-1.2*(e-.5)),0,3)}function QF(e,t){const n=I.cases,o=new Uint8Array(n),r=t*I.longueur;if(e.sansTrous||r<Math.max(I.entree,e.sansTrou)||r>e.fin-Ro.finSansTrou||r+I.longueur>e.finDesTrous)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=Ka(e.allure,r-I.profondeur),i=BF(s);e.motifs.length||FF(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<I.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=I.immobile-I.prevenance&&OF(e,l.c);const f=a.motif.type==="epars"?i*$F:i;if(e.sure+=Lm(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=vs(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=I.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[vs(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=vs(c+b,n);e.ouvertes.some(x=>x.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=I.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function jC(e,t){const n=jr(e,t);n&&(n.givre=bF(t,n.trous,jr(e,t-1)?.trous??null,jr(e,t+1)?.trous??null))}function pd(e){const t=I.longueur;for(;e.suivante*t<e.avance+I.loin+t;)e.rangees.push(QF(e,e.suivante)),e.suivante++,jC(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+I.proche;)e.rangees.shift(),e.base++}function jF(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),Em(t,e.avance)}function gv(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function Em(e,t){t>e.avance&&(e.avance=t,pd(e))}function GF(e,t=I.roulis){return Math.max(-.5,Math.min(I.roulisMax,e*t))}const Ir=1-I.boule,zF=Math.round(Wr.duree/q),VF=e=>{const t=Lm(e,0,1);return t*t*(3-2*t)};function JF(e,t){const n=-Math.PI/2+t*q;e.elan={x:Ir*Math.cos(n),y:Ir*Math.sin(n),vx:t*Ir*Math.sin(n),vy:-t*Ir*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function ly(e){const t=Wr,n=VF((e.pas*q-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-Ir-e.y)*n}}function WF(e,t){const n=Wr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<Ir)return;const r=e.x/o,s=e.y/o;e.x=r*Ir,e.y=s*Ir;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const HF=.03;function YF(e,t){const n=ly(t),o=Math.max(1,Math.round(q/Wr.pas));for(let i=0;i<o;i++)WF(t,q/o);t.pas++;const r=ly(t),s=Math.hypot(r.x,r.y);if(e.roulis=vs(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,I1)-Math.PI,s>Ir-HF){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/q;t.w=km(e.vitesse,-i,e.roulis)}t.pas>=zF&&(e.elan=null,e.roulis=0)}function XF(e){if(!e.elan)return Ir;const t=ly(e.elan);return Math.hypot(t.x,t.y)}function yv(e){return e.elan?e.elan.w:km(e.vitesse,e.vitesseTour,e.roulis)}function KF(e,t){t.pas++,e.avance=Math.max(e.avance,EC(t)),pd(e),e.vitesse=t.v0;const n=1-Math.exp(-q/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*q,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,iy(e.balle,km(t.v0,e.vitesseTour,e.roulis),q,e.age),e.sortie=Math.max(-1,t.pas-1-uv(t,e.fin)),e.eclat<0?GC(e):e.eclat++}function GC(e){e.eclat=0,e.jointsAvant=Math.ceil((e.avance+I.loin)/I.longueur)}function ZF(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-sn.avant-I.profondeur;const o=Math.round(t/q);for(let r=0;r<o;r++)n-=Ka(e.allure,n)*q;gv(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.eclat=-1,e.jointsAvant=1/0,e.age=Math.max(e.age,Math.round(n/I.vitesse/q)),Em(e,n),e.vitesse=Ka(e.allure,e.avance)}function e$(e){if(e.sortie>=0)return;const t=Math.max(e.fin-sn.avant,e.avance+I.profondeur);e.arret??=LC(t,Ka(e.allure,t-I.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,EC(e.arret)),pd(e),e.eclat<0&&(e.jointsAvant=-1/0),e.eclat=Math.max(e.eclat,Math.round(sn.etoilesAvant/q))}const N5=Math.ceil(I.grace*I.vitesse*Ao.plafond*q/I.longueur)+2;function t$(e,t){for(let n=t-1;n<=t+N5;n++)jr(e,n)?.trous.fill(0);for(let n=t-2;n<=t+N5+1;n++)jC(e,n)}function Q5(e,t){const n=Lm(t,-1,1);if(e.age++,e.arret){KF(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?Ls.arret:Ls.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-q/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=Ka(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*q,pd(e),e.eclat>=0?e.eclat++:!e.elan&&e.avance+I.profondeur+e.vitesse*sn.etoilesAvant>=e.fin-sn.avant&&GC(e),!e.elan&&(e.eclat>=0&&e.eclat*q>=sn.envol||e.avance+I.profondeur>=e.fin-sn.avant)){e.arret=LC(e.avance+I.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*I.rotation*I1,i=1-Math.exp(-q/I.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*q,r?(iy(e.balle,r.w,q,e.age),YF(e,r)):(e.roulis+=(GF(e.vitesseTour)-e.roulis)*(1-Math.exp(-q/.15)),iy(e.balle,km(e.vitesse,e.vitesseTour,e.roulis),q,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=NC(e),c=Math.floor(a),l=a-c,f=UC(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=I.peur;y++)if(Dc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-q/.12)),e.elan)return;if(e.chute>=0){++e.chute>=I.chute&&(t$(e,c),e.chute=-1,e.grace=I.grace);return}if(e.grace>0||!Dc(e,c,d))return;const m=I.tolerance;h<m&&!Dc(e,c,d-1)||h>1-m&&!Dc(e,c,d+1)||l<m&&!Dc(e,c-1,d)||l>1-m&&!Dc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=I.eclair,e.grace=I.graceImmortel):e.chute=0)}function bv(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:_1(Ne.fils.bleue),rouge:_1(Ne.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function _1(e){return Math.round(e*se.montee/q)}const q1=_1(1)-1;function zC(e){return Math.min(q1,_1(e))}function n$(e){const t=Ne.eclats,n=[];for(let o=0;o<t.n;o++)n.push(zC(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function o$(e,t,n,o,r){const s=Ne.bandeau,i=[],a=c=>{i.push({c,t:zC(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function VC(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const r$=["tn","dl","sv"];function xv(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function O1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-vC.garde*fo}function vv(e){return xv(e)||O1(e)}function s$(e,t){const n=r$.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function i$(e,t=!1){const[n,o]=t?[sh.premierMin,sh.premierMax]:[sh.ecartMin,sh.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function md(e,t,n=qe){Ki("evenement");const o=s$(t,n),r=i$(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const gd="(hover: none) and (pointer: coarse)";let Y2=null;function Eu(){return Y2===null&&(Y2=typeof matchMedia=="function"&&matchMedia(gd).matches),Y2}function uy(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(hf.max,Math.max(hf.min,n)):1}function JC(e){return Eu()?dC*uy(e,hf.largeur):1}function a$(e,t){return Eu()?dC*uy(e,hf.largeur)*uy(t,hf.hauteur):1}function c$(){return Eu()?qB:_B}function l$(e){return Eu()?1+2*e/ki:1}const ko=3,Mv=4,u=WC();function WC(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:ko,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:NB,motesRejetees:[],ondes:[],braise:null,braiseTimer:$B,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:vC.a*fo,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:bv(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return md(e,null),e}function Sm(){u.birdX=u.width/3,u.birdY=u.height*.5}function u$(){const{width:e,height:t}=u;Object.assign(u,WC()),u.width=e,u.height=t,Sm(),u.currentSpeed=u.targetSpeed=2.4*JC(e)}function J(e,t,n){return e<t?t:e>n?n:e}function U1(e,t,n,o,r,s,i){const a=J(e,o,o+s),c=J(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function fy(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function wv(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ge)/2:e.x}function Av(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function HC(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function Ba(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ge;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function Os(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ge,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,gn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-gn]}),s}function yd(e,t){return Os(e,t).map(n=>n.rect)}function YC(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const XC={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function pf(){return u.flightFrames/fo}function KC(e){return u.flightFrames>=XC[e]*fo}const N1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},hle=Math.max(...Object.values(XC),...N1.paliers.map(e=>e.a+N1.montee))*fo;function f$(e){let t=1;for(const n of N1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/N1.montee);t+=(n.vitesse-t)*o}return t}const Qo=e=>e*Math.PI/180,dy=[[Qo(-60),0,Qo(60)],[0,Qo(120),Qo(240)],[Qo(90),Qo(180),Qo(270)],[0,Qo(75),Qo(165)],[0,Qo(100),Qo(195)]],d$=Math.PI*(3-Math.sqrt(5)),h$=7,j5=4;function Q1(e){const t=u.fuseTurn++,n=dy[t%dy.length],o=t%h$*d$,r=KC(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%j5===j5-1}}function hy(e){return e.dirs??dy[0]}function p$(e,t){const n=t-e;return Math.abs(n)<B0.seuil?t:e+n*(n<0?B0.entree:B0.sortie)}function G5(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const m$=1.4;function g$(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-m$*Math.max(-1,Math.min(1,n)),ouv:Math.min(G5(e%197),G5(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function y$(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const Pm=.4;function z5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function b$(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(ry-2));return hi.premier+(hi.plafond-hi.premier)*t}function V5(e,t,n){const o=b$(n),r=o>=e?hi.montee:hi.retour;return(e+(o-e)*(r<=0?1:z5(t/r)))*(1-z5((t-hi.tenue)/hi.effacement))}function x$(){return u.mult!==u.traineeMult?(u.traineeDe=V5(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,V5(u.traineeDe,u.traineeAge,u.traineeMult)}const ZC=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),v$=ZC(nt),M$=ZC(qi);function w$(e){return e<=0?nt:`rgb(${Cv(e).join(",")})`}function Cv(e){const t=Math.max(0,Math.min(1,e));return v$.map((n,o)=>Math.round(n+((M$[o]??n)-n)*t))}function ek(e,t){return`rgba(${Cv(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function tk(e,t){return e*(1+(hi.encre/Pm-1)*Math.max(0,Math.min(1,t)))}function A$(e=0){return[-11,.75*e]}const C$={haut:[-3,-10],bas:[-3,10]};function Tm(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function k$(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function bd(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ye,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ye,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function L$(e){e.strokeStyle=Ye,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const nk=800,E$=1.3,S$=8,P$=46,ok=54,rk=36;function J5(e){const t=J(e,0,1);return t*t*(3-2*t)}function X2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function Z(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function T$(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=ne.dur-u.bouT-ne.ondeImplo,t=J5(e/ne.vitIn),n=J5((u.bouT-(ne.endWin-ne.vitOut))/ne.vitOut);return 1+(ne.vit-1)*t*n}function kv(e,t){u.bouChocs.push({an:e,t:0,f:J(t,0,1)}),u.bouChocs.length>S$&&u.bouChocs.shift()}function D$(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=X2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=X2(e,i+l),h=X2(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function I0(e,t,n,o,r,s,i){u.bouParts.length>=nk||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function mf(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);I0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;I0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;I0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function W5(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;I0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function R$(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ne.r*(1+Math.random()*.15);I0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function sk(){return ne.dur-u.bouT}function ik(){const e=sk(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return J(.5+.5*t,0,1)}function Lv(){const e=sk(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ne.penteMin+(ne.penteMax-ne.penteMin)*J(.5+.5*t,0,1)}function B$(){if(u.bouOnde>=0&&u.bouOnde<ne.ondeImplo)return;const e=ik(),t=J((u.bouVit-1)/(ne.vit-1),0,1),n=ne.pluie*E$*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=Lv(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=nk)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function F$(){const e=u.currentSpeed*u.slowMul,t=Lv();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function Ev(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=ne.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:ne.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:ok})}}function $$(){return u.bouTroph.filter(e=>!e.lache)}function Sv(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=ok}}function I$(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function _$(){const e=T$();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(R$(),B$()),F$(),I$();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<P$);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>ne.ondeImplo+ne.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>rk&&(u.bouPop=-1)}function q$(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const O$=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Ol=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function Ei(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Pv=e=>Math.max(0,Math.min(1,e)),j1=(e,t)=>(e%t+t)%t,G1=[228,233,246],U$=[174,185,224],N$=[185,166,204],Es=375,Q$=[.05,.15],py={retard:30,duree:300},Za={alea:ur(It.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function j$(e){return Ei((e-.3)/.6)}function xd(){return Za.presence*It.charge}function G$(e,t){return e<0?0:e<t.monte?Ei((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Gh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*G$(e.age-o.d,o));return n}function Dm(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function H5(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),Dm(e)}function z$(e,t){const n=Es*.27,o=Es*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const x=e()<.5?-1:1,A=(l?25:45)+e()*(l?40:110);s(h,p,m+x*(.45+e()*.6),l+1,A,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function V$(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:Es*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=z$(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*It.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return Dm(s)}function J$(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:Es*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return Dm(o)}function W$(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*It.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return Dm({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:Es*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function H$(e,t,n,o=!1){const r=Za;r.presence=j$(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<py.retard+py.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=Z(),c=i(),l=i(),f=i();if(!o&&c<It.lointains/3600*s){const d=J$(i,t,n);r.eclairs.push(a?H5(d):d)}if(!o&&r.calme>It.ecart&&l<It.eclairs/3600*s*s*1.6){const d=V$(i,t,f<It.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(H5(d));else{r.eclairs.push(d);const h=Math.round(It.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(W$(i,d,t))}}}function Y$(){let e=0;for(const t of Za.traits){const n=(t-py.retard)/60;n>0&&(e+=.6*Ei(n/.8)*(1-Ei((n-1.5)/3.5)))}return It.pluie*(.8*Za.presence+Math.min(1,e))}function X$(){return Za.eclairs.length>0}function K$(e,t){const n=[];if(e<=0)return n;for(const o of Za.eclairs){const r=Gh(o)*It.force*e;if(r<.002)continue;const s=o.x+o.dx*t*Ei(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function Z$(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Tv=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function eI(e){return 1-Tv.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const rl=3;function tI(e,t,n){const o=ur(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(Es/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Pv(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=j1(h,r),x=j1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function K2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([tI(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return Pv((l/i-.5)*2.4+.5)}}function nI(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=Es*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=Ei(a)*Math.min(1,.45+.75*r),l=1-Ei((i-o)/120),f=Ei(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function oI(e){return{corps:K2(e.graine,e.periode,260,5),detail:K2(e.graine+7,e.periode,70,4),bord:K2(e.graine+13,e.periode,340,3)}}let ch=null,Y5=!1;function rI(){if(ch||Y5)return ch;const e=[];for(const t of Tv){const n=Math.ceil(Es*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/rl),r=Math.ceil(n/rl),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return Y5=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=oI(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=nI(t,f,h*rl,d*rl),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return ch=e,ch}let Rc=null;function ak(e,t){if(Rc&&Rc.W===e&&Rc.H===t)return Rc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/rl),a.height=Math.ceil(t/rl);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(Rc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},Rc)}function ck(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function lk(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let X5=[];function sI(e,t,n){const o=Ol(n),r=X5[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),fk(i,t.width,t.height,n),X5[e]={cle:o,toile:s},s):null}let K5=null,Ou=null,lh=0;const iI=.5/255;function my(e,t,n,o,r,s){if(!o.length)return;const i=ak(t,n);if(i){if(K5!==o){K5=o,Ou=null,lh=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?N$:U$;lh=Math.min(1,lh+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);Ou=ck(Ou,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,Ol(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Ou&&lh*s>=iI&&lk(e,i.c,t,n,Ou,s)}}function aI(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),uk(e,t,n,o,r,s,i,a)}function uk(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-j1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function fk(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Ol(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function cI(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=rI(),l=ak(t,n);if(!c||!l)return;const f=n/Es,d=-(1-Za.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,C=y.r*f;h=ck(h,{x0:M-C,y0:w-C,x1:M+C,y1:w+C});const E=p.createRadialGradient(M,w,0,M,w,C);for(let k=0;k<=6;k++)E.addColorStop(k/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-k/6,1.6))})`);p.fillStyle=E,p.fillRect(M-C,w-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),Tv.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=sI(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-j1(A,x);E<t;E+=x)e.drawImage(w,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,uk(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),aI(l.bx,t,n,M.clair,x,M.haut*f,A,d);const C=l.bx;C.globalCompositeOperation="source-in",C.drawImage(l.a,0,0),fk(C,l.b.width,l.b.height,G1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&lk(e,l.d,t,n,h)}function lI(e){const t=Gh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Gh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Gh(e,n=>!!n.premier)+3*t),avance:e.age<0?Pv((e.age+5)/5):1}}const dk=[[9,.05],[4,.13],[1.5,.9]];function hk(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of dk)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Ol(r,0)),d.addColorStop(1,Ol(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let Z5=new WeakMap;function e4(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=dk[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),hk(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function pk(e,t,n,o,r,s,i){const a=Math.min(1,It.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=lI(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?O$(G1,r,.25):G1;if(e.save(),e.translate(f.x-(s-f.defile0)*Q$[o],0),e.scale(n,n),d.avance<1||!(l>0)){const b=m.y0+(m.y1-m.y0)*d.avance;hk(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=l*n,M=`${Ol(y)}|${b}|${g}`;let x=Z5.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:e4(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:e4(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},Z5.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,C]of[[x.branches,p],[x.tronc,h]])!w||C<.01||(e.globalAlpha=C,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const z1={actif:!1};function mk(){return z1.actif&&u.lives<=1}const Uu=.17,Z2=.43,Js=.83,_0=e=>Math.max(0,Math.min(1,e)),At=e=>{const t=_0(e);return t*t*(3-2*t)},t4=e=>{const t=_0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function gk(e){const t=At(e/Uu),n=_0((e-Uu)/(Js-Uu)),o=.8*At((e-Uu)/(Z2-Uu))+.2*At((e-Js)/((1-Js)*.7)),r=1-At((e-Js)/((1-Js)*.6)),s=_0((e-Z2)/(Js-Z2)),i=_0((e-Js)/(1-Js)),c=-.3*t*(1-t4(n*3))+3*Math.PI*t4(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function Dv(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function yk(e,t,n,o,r,s){if(r<=0||r>=1||Z())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*At(r);e.save(),e.strokeStyle=nt,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const G=Fr,Jo=26,tn=Jo,ys=G.detache+G.elan,sl=G.hisse+G.coups*G.coup,Ni=sl+G.pose,bk=Ni+G.formation,vr=bk+G.tient,xk=vr+G.retrait,Ml=xk,ma=Ml+G.fane,pi={mue:Ni,mueFin:bk,lache:vr,retraitFin:xk,vol:vr+G.reprise,feuille:ma,fin:ma+G.feuille},uI=(()=>{const e=Array.from({length:G.coups},(o,r)=>r===0?.55:r===G.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),ye=(e,t)=>e[t];function fI(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function vk(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*G.vaEtVient*n;return{dx:G.balance*Math.sin(r)*o,dy:G.chute*Math.pow(n,1.3),rot:G.incline*Math.cos(r)*o,a:n<.5?1:1-At((n-.5)/.5),u:n}}const dI=e=>At((e-Ni)/G.efface);function hI(e){return e<vr||e>=pi.vol?0:-3*Math.sin(Math.PI*(e-vr)/G.reprise)}function n4(e,t,n,o,r,s){return{t:G.detache-1,e:s/G.cadreRef,x0:e,y0:t,large0:n,xBille:J(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(tn),qy:new Float32Array(tn),qxAvant:new Float32Array(tn),qyAvant:new Float32Array(tn),nee:!1,chute:null,glisse:0}}function Mk(e,t){const n=G.queue*e,o=G.masse*G.pesanteur*e,r=o/G.raideur,s=t/2-n-G.pointe-o/G.raideurQueue-r;return{L:n,poids:o,bas0:t-G.tenue*e,haut:s}}function pI(e,t,n,o){const{poids:r,bas0:s,haut:i}=Mk(e.e,o),a=r/G.raideur,c=C=>{const E=uI[C];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<G.hisse)return{x:e.xBille,y:s,k:G.raideur,ecrase:0,effort:0};if(t>=sl){const C=t>=Ml?i+G.descend*At((t-Ml)/G.fane):i;return{x:n/3,y:C,k:G.raideur,ecrase:0,effort:0}}const l=Math.min(G.coups-1,Math.floor((t-G.hisse)/G.coup)),f=(t-G.hisse-l*G.coup)/G.coup,d=c(l),h=c(l+1),p=C=>C>0&&C<G.coups?G.cede*e.e:0,m=d.y+p(l),g=G.creux*e.e,y=h.y-G.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=At(f/.2),b=m+g*A,M=d.x,x=G.raideur*.85;else if(f<.74){const C=(f-.2)/.54;w=Math.sin(Math.PI*C),A=1-At(C/.3);const E=At(C);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=G.raideur*1.5}else b=y+(h.y+p(l+1)-y)*At((f-.74)/.26),M=h.x,x=G.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function mI(e,t,n,o){const{L:r,poids:s}=Mk(e.e,n),i=t>=G.accroche&&t<vr;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-G.freinCoeur*e.vx,f=o.k*(o.y-e.y)-G.freinCoeur*e.vy;if(i&&t<Ni){const d=e.bx-(e.x-Math.sin(e.rot)*G.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*G.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,G.raideurQueue*(p-r)+G.freinQueue*y):0;l+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/G.masse*.25)*G.freinBalance,e.bvy=(e.bvy+(-(b*g)/G.masse+G.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function gI(e,t){return e<G.arret?t*At((e-ys)/(G.arret-ys)):e<vr?t-7:Math.max(.01,(t-7)*(1-At((e-vr)/G.retrait)))}function yI(e,t,n,o,r,s){if(t<G.accroche||t>=vr)return null;if(t<Ni){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*At((t-Ni)/G.formation)]}function bI(e,t,n,o,r,s){if(t<ys)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=G.queue*e.e,d=gI(t,f)/(tn-1),h=yI(e,t,n,o,r,s);for(let p=1;p<tn;p++){const m=(ye(i,p)-ye(c,p))*.985,g=(ye(a,p)-ye(l,p))*.985;c[p]=ye(i,p),l[p]=ye(a,p),i[p]=ye(i,p)+m,a[p]=ye(a,p)+g+.12}if(t>=G.arret-4&&t<G.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=tn-7;g<tn;g++){const y=(g-(tn-8))/7;i[g]=ye(i,g)+J((p-ye(i,g))*.05,-3,3)*y,a[g]=ye(a,g)+J((m-ye(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[tn-1]=h[0],a[tn-1]=h[1];else for(let p=1;p<tn-1;p++)i[p]=ye(i,p)+(ye(i,p-1)+ye(i,p+1)-2*ye(i,p))*.3,a[p]=ye(a,p)+(ye(a,p-1)+ye(a,p+1)-2*ye(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<tn-1;m++){const g=ye(i,m+1)-ye(i,m),y=ye(a,m+1)-ye(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===tn-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=ye(i,m)+g*w*M,a[m]=ye(a,m)+y*w*M,i[m+1]=ye(i,m+1)-g*w*x,a[m+1]=ye(a,m+1)-y*w*x}if(!(t<vr))for(let p=1;p<tn;p++){const m=ye(i,p)-ye(i,p-1),g=ye(a,p)-ye(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=ye(i,p-1)+m/y*d,a[p]=ye(a,p-1)+g/y*d)}}function o4(e,t,n){const o=J((t-ys)/(G.arret-ys),0,1),r=n-G.tenue*e.e;return fI([e.x0,e.y0-6*G.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function wk(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===G.accroche&&(e.bx=ye(e.qx,tn-1),e.by=ye(e.qy,tn-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<ys){const g=At((o-G.detache)/G.elan);e.y=e.y0-6*G.gonfle*g,e.largeur=e.large0*(1+G.gonfle*g)}else if(o<G.arret-6){const[g,y]=o4(e,o,n),[b,M]=o4(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=J(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+G.gonfle);e.largeur=x+(G.largeur-x)*At((o-ys)/(G.arret-ys))}else if(o<ma){const g=pI(e,o,t,n);r=g.ecrase,s=g.effort,mI(e,o,n,g),e.largeur=G.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=vk(o-ma,G.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=G.masse*G.pesanteur*e.e,c=o>=G.accroche&&o<vr,l=c?J((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=At((o-Ml)/G.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Ml&&o<ma&&(e.largeur=G.largeur*(1-.12*f));const d=J((o-G.hisse)/(sl-G.hisse),0,1)*G.coute;if(o<Ml?e.terni=d:o<ma?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=G.arret-6&&o<ma){const g=-Math.atan2(ye(e.qx,4)-ye(e.qx,0),Math.max(1,ye(e.qy,4)-ye(e.qy,0)))*.7;e.vise+=(J(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+G.penche*f;const h=o>=sl?At((o-sl)/(Ni-sl)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/G.largeur;bI(e,o,t,n,e.x-Math.sin(e.rot)*G.pointe*e.sy*p,e.y+Math.cos(e.rot)*G.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=ys&&e.y>=G.largeur*.75&&(e.relais=o)}function xI(e,t,n){return e.t<Ni?[e.vuX,e.vuY]:[t/3,n/2+hI(e.t)]}const vt=Fr;function gy(e,t,n){return Math.max(t,Math.min(n,e))}function yy(e){const t=gy(e,0,1);return t*t*(3-2*t)}function r4(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const vI=vt.dessous-vt.detache-vt.elan;function eg(e,t,n,o){const r=gy((e-vt.elan)/vI,0,1),s=r*r,i=[0,-6*vt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=r4(i,a,c,l,s),[h,p]=r4(i,a,c,l,Math.max(0,s-.03)),m=gy(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+vt.gonfle+(o-1-vt.gonfle)*yy(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function MI(e,t,n,o){if(e<vt.elan){const m=yy(e/vt.elan),g=1+vt.gonfle*m;return{dx:0,dy:-6*vt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=vt.flanche-vt.detache;if(e<r)return eg(e,t,n,o);const s=eg(r,t,n,o),i=eg(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=vt.tombeDernier-vt.detache,l=Math.min(e,c)-r,f=yy(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+vt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=vk(e-c,vt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function wI(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/vt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function AI(e,t){if(Z())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=n4(u.width-30,-20,vt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+vt.sous-c,bas:i.bottom,porte:vt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=n4(a-i.left,c-i.top,s.width,t,u.width,u.height))}let Hc=null;function CI(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function Ak(e){return e.dernier?MI(e.age,e.cx,e.cy,e.porte):wI(e)}function Ck(){const e=u.sauveur,t=e?Ak(e):null;if(!e||!t){Hc?.remove(),Hc=null;return}Hc??=CI(),Hc.style.height=`${e.bas}px`;const n=Hc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function kI(){const e=u.sauveur;e&&(e.age++,Ak(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||wk(t,u.width,u.height),t.t>pi.feuille&&(t.glisse+=R1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=pi.fin&&(u.porteur=null)),(Hc||u.sauveur)&&Ck()}function LI(){u.sauveur=null,u.porteur=null,Ck()}const gf=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],s4=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function EI(e){let t=s4[0]?.parts??{};for(const n of s4)e>=n.a&&(t=n.parts);return t}function SI(e,t){const n=gf.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of gf){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function i4(e,t){const n=gf.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of gf){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const tg=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",a4=e=>e==="porte"||e==="serie";function Rm(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function kk(e){return Math.max(0,e-Bt)/2}function PI(e,t){return Math.max(0,e)*ki*sv.allure+kk(t)}function TI(e,t){return Math.max(0,e-kk(t))/(ki*sv.allure)}function DI(e){return e==="haut"?"bas":"haut"}function by(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function RI(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<ot.apres||n)return!1;u.dernierFendu=!0;const o=qe()<.5?"haut":"bas",r=t===1?ao(ot.distMin,ot.distMax):ao(ot.foncerMin,ot.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function BI(e,t){if(e.x-t.dist<=u.birdX+Bt+ot.gardeFonce)return!1;const n=e.x-t.dist-ot.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ge;if(o.x<e.x&&o.x+r>n)return!1}return!0}function FI(e,t){const n=e.x+(e.w??ge),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-ot.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=TI(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Bt-c*Rm())}return r}function c4(e,t){return t.sens===-1&&!BI(e,t)&&(t.sens=1,t.dist=ao(ot.distMin,ot.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,FI(e,t)),t.dist>=ot.reculMin)}function $I(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-by(t.t/ot.recul))*t.dist}function l4(e){return e.x>u.birdX+Bt+ot.garde}function u4(){return!u.injecting&&u.tnPhase==="none"}function II(e,t){const n=e.w??ge,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<ot.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:ot.eclatVie})}}function _I(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ge,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=DI(t.cote),t.etat="fini",II(e,t.cote)}function qI(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ge,r=n.sens===-1?ot.declicFonce:ot.declic;if(t.x+o/2>u.width*r)continue;u4()&&l4(t)&&c4(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<ot.presage)continue;u4()&&l4(t)&&c4(t,n)?_I(t,n,e):n.etat="fini"}else{const o=by(n.t/ot.recul);n.t=Math.min(ot.recul,n.t+u.slowMul),t.x+=(by(n.t/ot.recul)-o)*n.dist*(n.sens??1),n.t>=ot.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const xy=["dot","square","diamond","bar"];function Lk(e,t){const n=xy[qe()*xy.length|0];if(n==="bar"){const o=ao(22,50),r=ao(8,16);return qe()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function OI(e=!1){const t=8+Math.min(8,u.progress*.015)+qe()*12,n=22,o=Lk(n+qe()*(u.height-2*n),t);QI(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function UI(e,t){const{width:n,height:o}=u,r=Rm();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ge)<=u.birdX-Bt)continue;const y=$I(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+Bt))/r,c=s?Math.max(0,i+(s.w??ge)-(u.birdX-Bt))/r:0,l=a-Math.max(sv.reaction,c),f=s?s.cy??o/2:u.birdY,d=PI(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=J(f,t,o-t);return[m,m]}function vy(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function Ek(e){return!e.dead&&!e.bouncy&&xy.includes(e.t)}function NI(e,t,n){const o=oy.garde;return n>e.x-o&&t<e.x+(e.w??ge)+o}function QI(e,t){const[n,o,r,s]=Ba(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!NI(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Bt,g+y/2+i+Bt])}const c=pf()<sy.jusqua?jI():[];if(!a.length&&!c.length)return;const l=u.height,f=sy.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=vy(d,t,l-t,[...a,...h])??vy(d,t,l-t,a);p!==null&&(e.y=p)}function jI(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<sy.voisins;t--){const n=u.obs[t];!n||!Ek(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function My(e,t){const[n,o]=UI(e,t),r=qe(),s=u.width,i=u.obs.filter(l=>{if(!Ek(l))return!1;const[f,,d]=Ba(l);return d>s-oy.garde&&f<s+ge+oy.garde}),a=i.map(l=>{const[,f,,d]=Ba(l);return[f-e-Bt,d+e+Bt]}),c=vy(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=Ba(l);if(d<=c-e-Bt||f>=c+e+Bt)continue;const h=c-e-Bt-d,p=c+e+Bt-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function GI(e=null){const t=J(u.currentGap+(qe()-.5)*20,60,180),o=My(t/2,t/2+8),r={t:"couloir",x:u.width,w:ge,cy:o,gap:t},s=RI(r,e);return u.obs.push(r),s}function zI(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=ao(50,100),m=h/2+20,g=f===null?My(h/2,m+o):J(f+(qe()<.5?-1:1)*ao(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:ge,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=YB,u.serieCD=XB;return}let r=130-Math.min(70,u.progress*.05)-qe()*55;r=J(r,40,130);const i=r/2+20,a=My(r/2,i+o);u.obs.push({t:"gate",x:t,w:ge,cy:a,gap:r,half:i,scored:!1,flash:0})}const Sk=2;function Pk(){const e=J(Tk(40),50,110),t=Math.max(40,e-60);return ao(t,e)}function Tk(e){return(u.width-(u.birdX+e))/Rm()-Sk}function f4(e,t){return Math.max(1,Math.min(ao(45,90),Dk(e,t)))}function Dk(e,t){const n=Rm()+Math.max(0,-t);return(e-(u.birdX+40))/n-Sk}function Rk(e){const t=Math.max(1,Dk(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function Bk(e,t){const n=e+qe()*(u.height-2*e);return t?t.hauteur(n,e):n}function zh(e="simple",t){const{dirs:o}=Q1("bomb");u.obs.push({t:"bomb",x:u.width,y:Bk(22,t),life:0,fuse:t?t.meche():Pk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Vh(e="simple",t){const{dirs:o}=Q1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:Bk(30,t),life:0,fuse:t?t.meche():Pk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function d4(e=!1){u.obs.push({t:"heart",x:u.width,y:22+qe()*(u.height-44),s:e?D5*pn.taille:D5,...e?{rare:!0,battu:0}:{}})}function VI(){const e=ge+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const ng=.02,JI=.03*pn.part;function WI(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=pf()+KB),pf()<u.coeurApres}function HI(){Ki("decor");const e=qe(),t=WI();if(e<ng)return u.lives<ko&&!t?d4():u.lives===ko&&e<JI&&KC("coeurRare")?d4(!0):m4(p4(e/ng));m4(p4(Fk(e,ng,1)))}function Fk(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const h4=3;function p4(e){const t=EI(pf()),n=i4(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return tg(n)&&u.mursDus.length<h4&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=a4(n)&&!r(n)?n:null,l}const s=l=>tg(l)&&u.couloirCD>0||a4(l)&&u.porteCD>0||r(l);if(!s(n))return n;tg(n)?u.mursDus.length<h4&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of gf)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=SI(n,t);return i4(Fk(e,a,c),i)}function m4(e){switch(e){case"flottant":case"retour":return OI(e==="retour");case"porte":case"serie":return zI(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=GI(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return zh("simple");case"gigogne":return zh("gigogne");case"muette":return zh("muette");case"carree":return Vh("simple");case"carreeGigogne":return Vh("gigogne");case"carreeMuette":return Vh("muette")}}function YI(e){const{tn:t}=u;if(!t)return;Ki("afflux");const n=26,o=n+qe()*(u.height-2*n),r=Lk(o,e*ao(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(qe()<.5?-1:1)*ao(.42,.84),c=Math.atan2(i,s)+a,l=ao(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function wy(e){return e.trem!==void 0}function Rv(e,t=Zr){const n=wy(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function $k(e,t=Zr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Jh(e,t=Ha,n=Zr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(nt.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function Ik(e,t=Zr,n=Ha){for(const o of Rv(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const XI=Math.max(Zr.terniT,Qr.terniT);function KI(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<XI&&t.terni++}const ZI=[1,1.5,2];let Bm=1;function ple(){return Bm}function mle(e){ZI.includes(e)&&(Bm=e)}function _k(e){return e*Bm}function e_(e){return e/Math.sqrt(Bm)}let qk=ze.echos;function t_(){return qk}function gle(e){qk=e}let Ok=!1;function n_(){return Ok}function yle(e){Ok=e}const o_={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Ay={...o_};function Uk(){return Ay}function ble(e){Ay={...Ay,...e}}const Nk=4,wl=512,xo=96,Qk=1.5,g4=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],r_=7,s_=9.4,jk=.9,Gk=1.6,y4=Math.PI*2,Fm=oF;function i_(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function a_(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const c_=1+Fm.irregulier*(jk+Gk),b4=new Map;function l_(e){let t=b4.get(e);if(t)return t;t=new Float32Array(wl*xo);const n=g4.map(([s,i],a)=>({m:s,a:i,p:V(7,e,a,0)*y4,w:(V(7,e,a,1)-.5)*s_})),o=g4.reduce((s,[,i])=>s+i,0),r=Array.from({length:r_},(s,i)=>({th:V(7,e,10+i,0)*y4,l:.12+V(7,e,10+i,1)*.25,u0:V(7,e,10+i,2),ul:.25+V(7,e,10+i,3)*.4}));for(let s=0;s<wl;s++){const i=a_(s/wl*4);for(let a=0;a<xo;a++){const c=a/(xo-1)*Qk;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*xo+a]=1+Fm.irregulier*(jk*l/o+Gk*f)}}return b4.set(e,t),t}function u_(e,t,n,o){const r=l_(e),s=i_(t,n)/4*wl,i=Math.min(xo-1.001,Math.max(0,o/Qk*(xo-1))),a=Math.floor(s)%wl,c=(a+1)%wl,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*xo+l]+(r[c*xo+l]-r[a*xo+l])*f,p=r[a*xo+l+1]+(r[c*xo+l+1]-r[a*xo+l+1])*f;return h+(p-h)*d}function f_(e,t,n,o){return Math.min(1,zk(e,t,n,o))**(1/Fm.lent)}function zk(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(u_(o,e,t,r/n)*n)}function d_(e,t){return Math.min(1,Math.max(0,e)/(c_*t))**(1/Fm.lent)}const h_=32,yf=4,Se=Math.round(ze.de/q),p_=Math.round(ze.fin/q)-Se,mi=(()=>{const e=ze.accelere,t=Math.max(q,e.fin-Se*q),n=p_*q,o=Math.LN2/e.doublement,r=c=>ze.elan.part*-Math.expm1(-c/ze.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*q);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function Bv(e){const t=Math.min(1,Math.max(0,e));let n=0,o=mi.length-1;for(;o-n>1;){const i=n+o>>1;mi[i]<=t?n=i:o=i}const r=mi[n],s=mi[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function m_(e){const t=e-Se;if(t<=0)return 0;const n=mi.length-1;if(t>=n)return 1;const o=Math.floor(t);return mi[o]+(mi[o+1]-mi[o])*(t-o)}function Vk(e){return Se+Math.round(Bv(e))}function g_(e){return Se+Bv(e)}function y_(e){return Se+Math.floor(Bv(e)-1e-6)}function fr(){return Vk(1)}const Jk=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Wk(e){return ze.pas*e/375}function Hk(e,t,n,o,r){const s=e>0&&e<n?(V(yf,e,t,0)-.5)*ze.bouge*r:0,i=t>0&&t<o?(V(yf,e,t,1)-.5)*ze.bouge*r:0;return[e*r+s,t*r+i]}function b_(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Nu=new Map;function Fv(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Nu.get(o);if(r!==void 0)return r;let s=b_(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,zk(l-n.x,f-n.y,s,Nk))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return Nu.size>=4&&Nu.delete(Nu.keys().next().value),Nu.set(o,s),s}function x4(e,t,n){const o=Math.min(1,e/ze.elan.part),r=ze.proche*e+(1-ze.proche)*o*V(yf,t,n,2);return Vk(r)}function $v(e){return St.point.coeur*e/se.ecranRef}function v4(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return f_(g*M,y*M,i,Nk)}function*Yk(e,t,n,o,r,s,i=1/0){const a=e.ny,c=ze.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=v4(e,t,l,f,c,n,o,r);if(d>=ze.morceaux){const h=x4(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,x4(v4(e,t,h,p,1,n,o,r),h,p),1)}}}function x_(e){for(;;){const t=e.next();if(t.done)return t.value}}const Qu=new Map,v_=4;function M_(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Qu.get(o);if(r)return r;const s=Wk(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Fv(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=Hk(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);x_(Yk({ny:a,sx:l,sy:f},i,n,c,$v(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Qu.size>=v_&&Qu.delete(Qu.keys().next().value),Qu.set(o,h),h}function w_(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function Xk(e,t,n,o,r,s=!1){const i=M_(n,o,r),a=w_(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*Kk(e,t,n,o,r,s=2e3){const i=Wk(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let k=0;k<=a;k++){k&&k%h===0&&(yield);for(let P=0;P<=c;P++){const[S,T]=Hk(k,P,a,c,i);f[k*(c+1)+P]=S,d[k*(c+1)+P]=T}}const p=Se,m=fr()-p,g=Fv(e,t,n),y=new Int32Array(l),b=new Uint8Array(l);yield*Yk({ny:c,sx:f,sy:d},a,n,g,$v(t),(k,P,S,T)=>{y[k*c+P]=S,b[k*c+P]=T},Math.max(1,Math.floor(s/(ze.bloc*c))));const M=new Uint8Array(l),x=Math.min(1,r);let A=p;for(let k=0;k<l;k++){k&&k%s===0&&(yield);const P=Math.floor(k/c),S=k-P*c,T=P*(c+1)+S,$=(P+1)*(c+1)+S,B=(f[T]+f[$]+f[$+1]+f[T+1])/4,_=(d[T]+d[$]+d[$+1]+d[T+1])/4,F=y[k];if(b[k]){const R=o.rs>0&&Math.hypot(B-o.sx,_-o.sy)<o.rs,U=o.rl>0&&Math.hypot(B-o.mx,_-o.my)<o.rl,O=b[k]===1?x*ze.envolFin:x;M[k]=R||U||V(yf,P,S,3)<O?1:0}S===c-1&&Math.abs(B-e/2)<h_+i&&(A=Math.max(A,F))}const w=new Int32Array(m+2);for(let k=0;k<l;k++)w[y[k]-p+1]++;for(let k=1;k<w.length;k++)w[k]+=w[k-1];const C=w.slice(0,m+1),E=new Uint32Array(l);for(let k=0;k<l;k++)E[C[y[k]-p]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function Iv(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function A_(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function Zk(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Se+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function C_(e,t){const n=Math.floor(t/e.ny);return Math.floor(V(yf,n,t-n*e.ny,4)*4294967296)}function k_(e){if(e<Se)return 0;const t=Math.max(ze.lisere.min/q,ze.lisere.part*(fr()-Se));return Jk((e-Se)/t)}function eL(e){return e<Se?0:Jk((e-Se)/(ze.zephyr/q))}function L_(e,t){return t>=e.basFini}function E_(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;Iv(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const Al=(e,t,n)=>Math.max(t,Math.min(n,e)),ju=(e,t,n)=>e+(t-e)*n,V1=e=>{const t=Al(e,0,1);return t*t*(3-2*t)},es=Math.round(se.montee/q),tL=Math.round((se.montee+se.effondrement)/q);function S_(e){const t=1-se.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(se.accel*o)-1)/(Math.exp(se.accel)-1)}const M4=(()=>{const t=1-(1-(1-se.douceur))/2;return se.accel/(Math.expm1(se.accel)*t)})(),P_=Math.round(ze.de/q)*q/se.montee,nL=1.3;function oL(e,t){const o=nL*(1-t)/((1-P_)*se.montee)*ec/Math.max(1e-6,e);return Al((o-M4)/(1-M4),0,1)}function rL(e,t){return t*e+(1-t)*S_(e)}function T_(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;rL(s,t)<e?n=s:o=s}return(n+o)/2}const ec=se.effondrement+se.entree;function D_(){const e=se.seuil,t=se.ecranRef,n=vd({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/se.rMontee),r=Math.log(e.r*n/se.rMontee)/o,s=se.montee+ec,i=oL(o,St.point.coeur/se.rMontee),a=Math.min(se.montee+T_(r,i)*ec,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/q);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*q,ajout:c}}const Dt=D_(),Dn=Math.round((se.montee+ec)/q)+Dt.ajout;function Lt(e){const t=e*q;if(t<=Dt.a)return e;const n=t-Dt.a;if(n>=Dt.horloge)return e-Dt.ajout;const o=Dt.duree/Dt.horloge,r=Math.PI*n/Dt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Dt.a+Dt.duree*i/Math.PI)/q}const Bc={milieu:Dt.milieu,b:Dt.a+Dt.duree};function R_(e){const t=Lt(e)*q-Dt.a;return t>0&&t<Dt.duree?Math.sin(Math.PI*t/Dt.duree)**2:0}const bc=Math.round((Dt.a+Dt.horloge/2)/q);function sL(e){const t=Lt(e)*q;return 1-V1((t-(Dt.milieu-se.seuil.eteint))/se.seuil.eteint)}const Cy=Math.round(ze.de/q);function _v(e){return V1((Lt(e)*q-se.montee)/ec)}function B_(e){const t=Lt(e)*q;if(t<se.montee)return{phase:"montee",part:Math.max(0,t/se.montee)};const n=t-se.montee;if(n<se.effondrement)return{phase:"effondrement",part:n/se.effondrement};const o=n-se.effondrement;return o<se.entree?{phase:"entree",part:o/se.entree}:{phase:"tube",part:0}}function _o(e){const t=Lt(e)*q;return{montee:Al(t/se.montee,0,1),effondrement:Al((t-se.montee)/se.effondrement,0,1),entree:Al((t-se.montee-se.effondrement)/se.entree,0,1)}}function vd(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function F_(e,t,n){const o=_o(e).montee,r=t.h/se.ecranRef,s=se.rMontee*r,i=vd(t,n),a=_o(Cy).montee;let c=e>=Cy?ju(St.point.coeur*r,s,((o-a)/(1-a))**nL):0;const l=Al((Lt(e)*q-se.montee)/ec,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*rL(l,oL(g,St.point.coeur/se.rMontee)))}const f=V1(m_(e))**2,d=ju(t.x+t.w*se.x,t.x+t.w/2,f),h=ju(t.y+t.h*se.y,t.y+t.h/2,f),p=fr()*q,m=V1((Lt(e)*q-p)/Math.max(q,se.montee+ec-p));return{x:ju(d,n.x,m),y:ju(h,n.y,m),r:c}}const ky=Ne.cadre,$_=(e,t,n)=>Math.max(t,Math.min(n,e)),uh=(e,t,n)=>e+(t-e)*n,Cl=Se,iL=Dn-Math.round(ky.avance/q),aL=Dn-1,I_=1.5;function __(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=$_(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:uh(d,p,y/g),y0:uh(h,m,y/g),x1:uh(d,p,(y+1)/g),y1:uh(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function q_(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function O_(e,t,n,o){return e.map((r,s)=>{const i=q_(r);return{...r,tb:Math.min(aL,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:V(5,s,0,1)<Math.min(1,ky.envol*_k(ky.densite))}})}function U_(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(aL,Math.max(i.tb,n))}})}function N_(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const xc=(e,t,n)=>Math.max(t,Math.min(n,e)),vc=e=>{const t=xc(e,0,1);return t*t*(3-2*t)};function Q_(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const j_=Q_(.2,.7,.3,1),J1=Te.attente,bf=J1+Te.recul,ro=bf+Te.monde,cL=ro+Te.fermeture,Ly=ro+Te.ricochets.duree,Ey=Ly+Te.mue,G_=Math.max(cL,Ey,Te.duree),Wh=1-Te.dernierNoir,z_=bf+Te.monde*Wh*Math.min(1,(1-Te.naissances)/(1-Te.noirRestant)),Vn={monde:[bf,ro],naissances:z_,fermeture:[ro,cL],ricochets:[ro,Ly],mue:[Ly,Ey],main:Ey,mainReduit:ro},V_=Math.round(G_*60),Sy=fr(),og=[[1,1],[.936,.9],[.851,.8],[.768,.7],[.655,.6],[.458,.5],[.234,.4],[.083,.3],[.014,.2],[.001,.1],[0,0]];function w4(e){const t=xc(e,0,1);for(let n=1;n<og.length;n++){const[o,r]=og[n-1],[s,i]=og[n];if(t>=s)return i+(r-i)*(t-s)/Math.max(1e-9,o-s)}return 0}function J_(e){const t=w4(Te.noirRestant);return e<Wh?w4(1-e/Wh*(1-Te.noirRestant)):t*(1-xc((e-Wh)/Te.dernierNoir,0,1))}const lL=e=>g_(J_(e/Te.monde)),A4=.15,W_=xc((Sy-lL(A4))/A4*(Te.recul/Math.max(1e-9,Dn-Sy)),0,3);function H_(e){const t=xc(e,0,1);return t*t*(3-2*t)+W_*(t*t*t-t*t)}function Mc(e){return e<=J1?Dn:e<bf?Dn+(Sy-Dn)*H_((e-J1)/Te.recul):e<ro?lL(e-bf):Se}function Y_(e){if(!(e>Se))return ro;if(e>Dn)return 0;let t=0,n=ro;for(let o=0;o<40;o++){const r=(t+n)/2;Mc(r)<e?n=r:t=r}return n}function uL(e){return 1-vc((e-ro)/Te.fermeture)}function qv(e){return e>=ro}function X_(e){return 1-_v(Mc(e))}function K_(e){const t=_o(Mc(e));return t.entree>0?0:1-t.effondrement}function fL(e){return 1-vc((e-J1)/1)}function Z_(e){return e>=Vn.naissances}function eq(e){return e<Vn.naissances?0:1-vc((e-ro)/Te.lisere)}function tq(e){return vc((e-ro)/Te.parait)}const Gu=(()=>{const e=Te.ricochets.hauteurs,t=e.map(a=>Math.sqrt(a)),n=e.map(a=>a**Te.ricochets.longueur),o=t.reduce((a,c)=>a+c,0),r=n.reduce((a,c)=>a+c,0);let s=0,i=0;return e.map((a,c)=>{const l={hauteur:a,de:s,en:t[c]/o,chemin:[i,n[c]/r]};return s+=l.en,i+=l.chemin[1],l})})();function nq(e,t,n,o,r){const[s,i]=Vn.ricochets;if(e<s||e>=i)return null;const a=(e-s)/(i-s);let c=Gu.length-1;for(;c>0&&a<Gu[c].de;)c--;const l=Gu[c],f=xc((a-l.de)/l.en,0,1),d=l.chemin[0]+l.chemin[1]*f,h=t.x+(n.x-t.x)*d,p=c===0?n.y-t.y:0,g=(c===0?t.y+p*f:n.y)-(l.hauteur*o+Math.max(0,p)/2)*4*f*(1-f),y=e-s-l.de*(i-s),M=(c>0?Gu[c-1].hauteur/Gu[0].hauteur:0)*Math.max(0,1-y/Te.ricochets.chocDuree),x=Te.ricochets.petite,A=x+(1-x)*vc((e-s)/Te.ricochets.nait),w=Math.hypot(n.x-t.x,n.y-t.y)*d;return{x:h,y:g,taille:A,choc:M,tour:Math.sign(n.x-t.x)*w/r}}function oq(e){return 1-xc((e-Vn.mue[0])/Te.mue,0,1)}function C4(e,t,n=!1){return n?e>=Vn.mainReduit?1:0:j_((e-t)/Te.piece)}function rq(e,t=!1){return t?e>=Vn.mainReduit:qv(e)}function Us(e=u){return e.gcPhase!=="none"}function Ca(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function sq(e=u){return e.gcPhase==="montee"&&e.gcT>=Cy||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Hr(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function Uo(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*q:0}function W1(e=u,t=Z()){return e.gcPhase==="retour"&&Uo(e)>=(t?Vn.mainReduit:Vn.main)}function iq(e=u){return e.gcPhase==="retour"&&Z_(Uo(e))}const rg=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function xf(e){const t=_o(e),n=Ue.zephyr,o=Math.max(rg((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,rg(t.effondrement/n.peurEn));return o+(n.peurTube-o)*rg((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function aq(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return K_(Uo(e));case"effondrement":return 1-_o(e.gcT).effondrement;default:return 0}}function Ss(e=u){return e.gcPhase==="retour"?X_(Uo(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-_v(e.gcT)}function cq(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Cl+Ne.relais;case"retour":return!rq(Uo(e),t);default:return!0}}function Ul(e,t=u){return Ca(t)||Us(t)&&t.gcPremier.coupe[e]}function lq(e,t=u){const n=t.gcPremier.depart[e];if(!Us(t)||n<0)return null;const o=(t.gcT-n)*q/Ne.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Nl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ye.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function $m(){return Math.min(u.width,u.height)}function rn(){return $m()*yn.coeur/iv}function uq(){return $m()*.174}function Ov(){return $m()*yn.portee/iv}function k4(){return $m()*yn.rupture/iv}function fq(){return u.currentSpeed*(yn.vit/2.4)}function Ql(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=J((e-t.x)/uq(),0,1);return n+(1-n)*o}function Ps(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function dq(e,t,n){HC(e,t,n)}function dL(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Py(e,t){const n=e.w??ge,o=yd(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(dL(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function Ts(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function L4(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ge)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*Ql(e.x),y=(l-(e.pvy??l))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),Ts(x)}function hq(e,t){const n=e.x+(e.w??ge)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(L4(e,n,(i+a)/2,e.w??ge,a-i,1)),l-c>3&&t.push(L4(e,n,(c+l)/2,e.w??ge,l-c,-1))}function Im(){const{braise:e}=u;e&&(Qr.tremble>0?e.trem=0:hL())}function hL(){const{braise:e}=u;if(!e)return;const t=Qr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Ts({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(Ts({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}Ik(e,t,qi),u.braise=null}function pq(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Ts({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function wc(){const{relic:e}=u;e&&(Zr.tremble>0?e.trem=0:pL())}function pL(){const{relic:e}=u;if(!e)return;const t=Zr,n=e.s*.6-wm/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Ts({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(Ts({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}Ik(e),u.relic=null}function mq(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!vv(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,wc(),Im())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/Nh),s=e+rn()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=yn.fond*r*u.slowMul;u.birdX=Math.min(e-Be,u.birdX+a/l*f),u.birdY=J(u.birdY+c/l*f,gn+Be,t-gn-Be);const d=Math.min(1,u.tnWarn/Nh);u.tnScroll=1-(1-T5)*(1-(1-d)*(1-d)),u.tnWarn>=Nh&&(u.tn={x:e+rn()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=fq()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=J(o,-.5,yn.chase)*u.slowMul,n.y=J(n.y,rn(),t-rn()),n.ring+=.05*u.slowMul,n.x<-rn()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/BB)),u.tnScroll=1-(1-T5)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",md(u,"tn"))}function gq(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Ov()),c=Math.max(0,yn.force-yn.fond),l=(yn.fond+c*Math.pow(a,yn.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=J(u.birdX,Be,n-Be),u.birdY=J(u.birdY,gn+Be,o-gn-Be),i<rn()?u.invulnTimer>0||z1.actif?(u.birdX=J(u.birdX-r/i*(rn()+6),Be,n-Be),u.birdY=J(u.birdY-s/i*(rn()+6),gn+Be,o-gn-Be),!1):(e(),!0):!1}function E4(e,t,n){HC(e,t,n)}function yq(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||Hr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=Ba(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||Hr(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of yd(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(E4(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&Rk(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(E4(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=Ba(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function bq(){const{tn:e}=u;if(!e)return;const t=Ov()*1.1,n=rn(),o=[];for(const r of u.obs){if(r.dead||Ps(r))continue;const s=e.x-wv(r),i=e.y-Av(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){S4(r)&&(Py(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*yn.frag*.06*u.slowMul,(a<k4()||r.fat>=1||S4(r))&&(Py(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){pq(r,o),r.dead=!0;continue}}}else dq(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<k4()){hq(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function S4(e){const t=e.w??ge;return e.x+t>u.width||e.x<u.birdX+P5.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=P5.pas)}function xq(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(YI(rn()),u.tnAffluxT=RB):u.tnAffluxT=0}const fh=()=>{},Ac={onDeath:fh,onLaunch:fh,onRelicCaptured:fh,onStake:fh};function mL(e){Object.assign(Ac,e)}const gL={relics:!1};function q0(e){return`Niveau ${e}`}const yL=[1,1.5,2,2.5,3];function vf(e){return yL[e-1]??1}function jl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const vq=120,bL=vq+350,Mq=600,wq=1e3,Aq=bL+Mq+wq,dh=new WeakMap;function Cq(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function kq(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&dh.set(e,(dh.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=q0(t),o.append(r),o.setAttribute("aria-label",n?`${q0(t)} réussi`:q0(t)),!(e instanceof HTMLElement))return;const s=e,i=dh.get(s)??0,a=()=>dh.get(s)===i&&s.isConnected;Cq(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},bL)})}function Lq(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Ns(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function Cc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=K.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&kq(o,K.active?K.level:null,t)}let Ty=-1,H1=-1,Mf=-1,Dy=null,il=ko;const Le={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let Lo=null;const tc=()=>D("taw")?.querySelector(".g-head h2")??null;function Gr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Le.chiffres.get(e);if(r?.size){ae(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function Eq(){Ty=-1,H1=-1,Mf=-1,Dy=null,il=ko,Nv()}function _m(){const e=Math.floor(u.score);e!==Ty&&(Ty=e,Gr("tawScore",e));const t=Math.floor(u.souffle);t!==H1&&(H1=t,Gr("tawSouffle",t));const n=u.avale.rougit>0;n!==Dy&&(Dy=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==Mf&&(Mf=o,Qi())}function Qi(){const e=Math.max(0,u.lives);e>ko&&(il=Mv),Ns("tawLives",e,il,il-ko),Uv(),il>ko&&e<=ko&&Dq()}function Uv(){const e=D("tawLives");if(!e||!Le.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Le.coeurs.has(t.length-1-o)))}function xL(){const e=tc();if(!e)return[];if(Lo===null){Lo=e.textContent??"",e.setAttribute("aria-label",Lo),ae(e);for(const t of Lo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Ry(e){switch(e.sorte){case"coeur":Le.coeurs.add(e.rang),Uv();return;case"lettre":{Le.lettres.add(e.rang),xL()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Le.chiffres.get(e.id)??new Set;t.add(e.rang),Le.chiffres.set(e.id,t);const n=D(e.id);n&&Gr(e.id,n.textContent??"");return}case"case":Le.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Le.nom=!0,tc()?.classList.add("parti");return}}function vL(){return[...Lo??tc()?.textContent??""].length}function Sq(e){switch(e.sorte){case"coeur":return Le.coeurs.has(e.rang);case"lettre":return Le.nom||Le.lettres.has(e.rang);case"chiffre":return Le.cases.has(e.id)||!!Le.chiffres.get(e.id)?.has(e.rang);case"case":return Le.cases.has(e.id);case"nom":return Le.nom}}function Pq(){return Le.coeurs}function Md(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function wd(e){if(e.sorte==="lettre"){const t=tc();if(!t||e.rang<0)return null;if(Lo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Le.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function Tq(e,t=!0){if(!Le.coeurs.delete(e)||(Mf=Math.max(0,u.lives),Qi(),!t))return;const n=Md(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function P4(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function ML(){return Le.coeurs.size>0||Le.lettres.size>0||Le.chiffres.size>0||Le.cases.size>0||Le.nom}function Nv(){if(!ML())return;const e=Le.coeurs.size>0,t=[...Le.chiffres.keys()];if(Le.coeurs.clear(),Le.lettres.clear(),Le.chiffres.clear(),e&&Uv(),Lo!==null){const n=tc();n&&(n.textContent=Lo,n.removeAttribute("aria-label")),Lo=null}for(const n of t){const o=D(n);o&&Gr(n,o.textContent??"")}for(const n of Le.cases)P4(D(n));Le.cases.clear(),Le.nom&&P4(tc()),Le.nom=!1}const sg=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let ig=!1;function wL(e){if(e===null){if(!ig)return;ig=!1;for(const s of sg)D(s)?.style.removeProperty("opacity");const r=tc();r&&Lo!==null&&!ML()&&(r.textContent=Lo,r.removeAttribute("aria-label"),Lo=null);return}ig=!0;const t=xL(),n=t.length+sg.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n,r)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),sg.forEach((r,s)=>o(D(r),t.length+s))}function Dq(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{il=ko,Qi()},{once:!0}))}function Rq(){Mf=Math.max(0,u.lives),Qi();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>ko?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function u0(e){H1=e,Gr("tawSouffle",e)}function Bq(){const e=D("tawSouffle");e&&(Ja(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function Ad(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&Ja(t,"bump"))}function AL(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||Ca(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!Ul("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!Ul("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const Fq=60;function $q(){const e=xd(),t=f9(Zl(N.heure,{trou:0,defi:N.etats.defi},0,e),e);return{jour:ub(t,d9),gris:ub(t,hV),nuit:t.nuit,teinte:h9(t.nuit)}}let wf=1;function Qs(){return wf}function Qv(e,t=1){const n=e.canvas;wf>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-wf)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let T4=-1;function Iq(e=document.documentElement){const t=$q(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*Fq),r=t.nuit>0;if(o===T4&&r===e.classList.contains("nuit"))return;if(T4=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);wf=1;return}const s=Zl(N.heure,{trou:0,defi:N.etats.defi},0,xd()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),wf=Number((t.teinte*100).toFixed(1))/100}const Y1=new Map;function jv(e,t=Qs()){const n=Math.min(1,yC.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=Y1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,Y1.set(o,r)),r}function qm(e,t=Qs()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function Ln(e,t=Qs()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=Y1.get(n);return o||(o=`#${qm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,Y1.set(n,o)),o}function Gv(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!Ul("bleue")}function zv(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!Ul("rouge")}function X1(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function hh(e,t){return e+Math.random()*(t-e)}function _q(e){if(e<0||e>=ht.duree)return 0;if(e<ht.montee)return e/ht.montee;const t=(e-ht.montee)/(ht.duree-ht.montee);return 1-t*t*(3-2*t)}function qq(e){const t=Math.round(hh(ht.vieMin,ht.vieMax)),n=hh(ht.elanMin,ht.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:hh(-.15,.15),vie:t,vieMax:t,r:hh(ht.rMin,ht.rMax),cote:e}}function kl(e){if(e<0)return 0;const t=Math.min(1,e/ht.course);return(1-Math.cos(Math.PI*t))/2}function D4(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ht.course&&(r=-1,o=0)):o>=0&&(o++,n=_q(o),o>=ht.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ht.tombe)),{presence:n,t:o,pret:t,c:r}}function R4(e,t){if(!(t<0||t>=ht.emission))for(let n=0;n<ht.debit;n++)u.nueeGrains.push(qq(e))}function Oq(){const e=Eu(),t=D4({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(Gv()||X1(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=D4({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(zv()||X1(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,R4("bleue",u.nueeBleueT),R4("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ht.frein,s.vy=Math.max(-.35,Math.min(ht.erranceMax,s.vy+(Math.random()-.5)*ht.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const B4=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Uq={bleue:B4(Oi),rouge:B4(ku)};function ga(e,t=1){const[n,o,r]=qm(Uq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const By=tt.coudeTrait,zu=By*.9;function ag(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function F4(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(nc(e,t+(n-t)*i/s,o));return r}function Nq(e,t,n){const o=Vv(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(ag(e,F4(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),ga(t.cote),By),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));ag(e,F4(t,t.sBas,i,o),ga(t.cote),By)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=al(t,i,n),l=al(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?nc(t,t.sBas,o):[a.x,a.y],h=l?nc(t,t.sHaut,o):[f.x,f.y];let p=ga(t.cote),m=zu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=ga(t.cote,1-.75*Math.min(1,g)),m=zu+(.5-zu)*Math.min(1,g)}else{const g=PL(t,i,n);g>0&&(p=ga(t.cote,1-.5*g),m=zu+(.6-zu)*g)}ag(e,[d,h],p,m)}}function Qq(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)Nq(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=ga(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=ga(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function dt(e,t){return e+Math.random()*(t-e)}const rt={w:tt.ref,bord:0,r:tt.coudeR,cote:tt.coudeCote,rb:tt.coinBas,bas:tt.basLong};function jq(e){Object.assign(rt,e)}function Cd(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function CL(e=rt){const t=Cd(e);return t.total>0?t.droit/t.total:1}function Gq(e=rt){const t=Cd(e);return t.total>0?(t.droit+t.arc)/t.total:1}function zq(e,t=rt){const n=Cd(t),o=n.droit+n.arc+n.cote*tt.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function Fa(e,t,n=rt){const o=Cd(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function Vq(e,t){return Fa(e,kl(t)).x/rt.w}function Jq(e,t){return Fa(e,kl(t)).y}function Om(e){u.filetGrains.length<tt.max&&u.filetGrains.push(e)}function Wq(e,t){const n=Vq(e,t),o=Jq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<tt.traineeDebit;s++){const i=Math.round(dt(22,46));Om({cote:e,u:n,y:o+dt(-1,1),vx:r*dt(0,.35),vy:dt(-.25,.45),vie:i,vieMax:i,r:dt(.6,1.5)})}}function Hq(e){const t=Fa(e,1),n=t.x/rt.w,o=e==="bleue"?1:-1;for(let r=0;r<tt.bris;r++){const s=Math.round(dt(20,40));Om({cote:e,u:n,y:t.y,vx:o*dt(.2,1.4),vy:dt(-.8,1.4),vie:s,vieMax:s,r:dt(.8,1.8)})}}function Yq(e){if(Kq(e),Math.random()>tt.fumee)return;const t=Math.round(dt(50,95)),n=dt(.01,.49);Om({cote:e,u:e==="bleue"?n:1-n,y:dt(-1,1),vx:dt(-.12,.12),vy:dt(-.22,.22),vie:t,vieMax:t,r:dt(.6,1.7)})}function Xq(e,t){const n=rt.bord+t;return{u:(e==="bleue"?n:rt.w-n)/rt.w,y:rt.r+Math.random()*rt.cote}}function Kq(e){if(rt.cote<=0||Math.random()>tt.fumeeCote)return;const t=Math.random()<.5,n=Xq(e,t?-dt(1,3):dt(1,4)),o=Math.round(dt(50,95)),r=e==="bleue"?1:-1;Om({cote:e,u:n.u,y:n.y,vx:r*(t?-dt(.02,.1):dt(.05,.3)),vy:dt(-.15,.15),vie:o,vieMax:o,r:dt(.6,1.7),pale:t?1:tt.dedans})}function Zq(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,kl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-tt.coudeTombe),r.a===0&&(r.e=0))}function eO(e){if(u.injecting)return null;const t=lq(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function tO(){const e=Z();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(Zq(n,o,r,eO(n)),e)continue;o>0&&Wq(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&Hq(n),r&&o<0&&Yq(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/tt.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const $4=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),nO={bleue:$4(Oi),rouge:$4(ku)};function ka(e,t){const[n,o,r]=qm(nO[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let I4=null,kL=0,us=null,K1=!1;function oO(){if(!us)return null;const e=us.y0-us.oy;return{yF:e,r:rt.r,haut:e+rt.r,bas:e+rt.r+rt.cote,xG:rt.bord-us.ox,xD:rt.w-rt.bord-us.ox}}let ph=null;function rO(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;kL=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(us={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return jq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(tt.basLong,(t/2-m-f)/2))}),d}function sO(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=rO(e,t,n);if(e!==I4&&(I4=e,ph=e.getContext("2d"),K1=!1),!ph)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,K1=!1),ph.setTransform(r,0,0,r,0,0),{c:ph,w:t,h:n,y0:o}}function _4(e,t,n,o){const r=Fa(t,kl(n)),s=r.x,i=o+r.y,a=kl(n),c=kl(Math.max(0,n-tt.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const b=Fa(t,c+(a-c)*y/l),M=Fa(t,c+(a-c)*(y+1)/l),x=(y+1)/l;e.strokeStyle=ka(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Bs();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,ka(t,1)),h.addColorStop(.45,ka(t,.55)),h.addColorStop(1,ka(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function Z1(e){const t=u.coudes[e];return t.a>0&&t.e>CL()}function iO(){return!Z1("bleue")&&!Z1("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function q4(e,t,n){const o=u.coudes[t],r=CL();if(!Z1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=Gq(),c=Cd(rt),l=(c.droit+c.arc+c.cote*tt.fonduDepuis)/c.total,f=(A,w,C)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/C)),k=[];for(let P=0;P<=E;P++){const S=Fa(t,A+(w-A)*P/E);k.push({x:S.x,y:n+S.y})}return k},d=A=>{e.beginPath(),A.forEach((w,C)=>C===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Bs(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,l),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=tt.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=ka(t,s),e.lineWidth=tt.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=l)return;const x=f(l,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=l+(i-l)*(A+.5)/(x.length-1),C=1-zq(w),E=[x[A],x[A+1]];e.strokeStyle=g(o.a*C),e.lineWidth=tt.coudeGomme,d(E),e.stroke(),e.strokeStyle=ka(t,s*C),e.lineWidth=tt.coudeTrait,d(E),e.stroke()}}function O4(e,t){if(!e)return;const n=Z1(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(rt.bord+rt.r-kL).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function U4(){const e=sO();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");O4(s,"bleue"),O4(i,"rouge");const a=iO()||Ca();if(!(a&&!K1)&&(t.clearRect(0,0,n,o),K1=!a,!a)){q4(t,"bleue",r),q4(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*tt.grainAlpha*(c.pale??1);t.fillStyle=ka(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&_4(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&_4(t,"rouge",u.nueeRougeC,r),us&&Qq(t,us.ox,us.oy),Qv(t)}}function aO(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Fy(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[C,E]=kd(M,x,A,w,s,i),k=Math.hypot(C-s,E-i);k<c&&(c=k,a=b)}const[l,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const C=e[A],E=x[x.length-1];if((C[0]!==E[0]||C[1]!==E[1])&&x.push(C),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Um(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function $y(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function Af(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function kd(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function cg(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),b=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const cO=[];function LL(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:cO}function O0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function lO(e,t,n){const o=e/2,r=t/2;let s=t*on.hauteur/2,i=s*on.rapport;i>e*on.largeur/2&&(i=e*on.largeur/2,s=i/on.rapport);const a=[];for(let p=2;p<=on.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+on.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function uO(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function fO(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)l.push(h),f.push(M);else if(p<=0){const x=p/(p-b);l.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);l.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[l,f]}function N4(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const Q4=(e,t)=>(e+1048576)*2097152+(t+1048576);function dO(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function hO(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*on.desordre)*t,i+(y+.5+(n()-.5)*on.desordre)*t])}const d=on.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[k,P]of f)y=Math.min(y,Math.floor(k/d)),b=Math.min(b,Math.floor(P/d)),M=Math.max(M,Math.floor(k/d)),x=Math.max(x,Math.floor(P/d));const A=M-y+1,w=x-b+1,C=Array.from({length:A*w},()=>[]);f.forEach(([k,P],S)=>{C[(Math.floor(P/d)-b)*A+Math.floor(k/d)-y].push(S)});const E=[];return f.map((k,P)=>{let S=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const $=Math.floor(k[0]/d),B=Math.floor(k[1]/d);E.length=0;for(let F=-1;F<=1;F++)for(let R=-1;R<=1;R++){const U=$+F-y,O=B+R-b;if(U<0||O<0||U>=A||O>=w)continue;const W=C[O*A+U];for(const j of W){const Y=f[j];j!==P&&Math.abs(Y[0]-k[0])<=d&&Math.abs(Y[1]-k[1])<=d&&E.push(j)}}E.sort((F,R)=>F-R);let _=N4(S,k);for(const F of E){const R=f[F];if(S.length<3||Math.hypot(R[0]-k[0],R[1]-k[1])<1e-6)continue;const U=R[0]-k[0],O=R[1]-k[1];U*U+O*O>4*_*(1+1e-9)+1e-6||([S,T]=fO(S,T,k,R,F),_=N4(S,k))}return{x:k[0],y:k[1],poly:S,nb:T}})};let p=h();for(let y=0;y<on.detente;y++)f=p.map((b,M)=>b.poly.length>=3?dO(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let C=-1;C<=1;C++){const E=m.get(Q4(M+w,x+C));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(Q4(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function pO(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function EL(e,t){return Math.max(on.passage*e,2*t+1+2*on.ploieMin)}const SL=e=>e/2-1,mh=3;function j4(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function mO(e,t,n,o,r,s,i,a=on.voronoi){const c=lO(e,t,r),l=o==="voronoi"?hO(c,n*a,r):uO(c,e,t,n),f=l.map(z=>z.poly.length>=3&&c.dedans(z.x,z.y)),d=EL(o==="voronoi"?n*a:n,s),h=(z,Q)=>{const X=l[z],te=X.nb[Q];return te>=0&&!!f[te]&&pO(X,Q)>=d},p=(z,Q)=>{const X=l[z].nb[Q];return X<0||!f[X]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((z,Q)=>{if(!f[Q]||m[Q]>=0)return;const X=g.length;let te=0;m[Q]=X;for(const ie=[Q];ie.length;te++){const pe=ie.pop();l[pe].nb.forEach((xe,Qe)=>{h(pe,Qe)&&m[xe]<0&&(m[xe]=X,ie.push(xe))})}g.push(te)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],C=0;if(l.forEach((z,Q)=>{if(!f[Q]||m[Q]!==y)return;const X=z.poly.length,te=ie=>{const[pe,xe]=z.poly[ie],[Qe,Ve]=z.poly[(ie+1)%X];return p(Q,ie)&&xe-Ve>=Math.abs(Qe-pe)&&xe>Ve};for(let ie=0;ie<X;ie++){if(!te(ie)||te((ie-1+X)%X))continue;let pe=ie;for(;te((pe+1)%X)&&(pe+1)%X!==ie;)pe=(pe+1)%X;const xe=z.poly[ie],Qe=z.poly[(pe+1)%X],Ve=xe[1]-Qe[1],Ce=SL(n);if(Ce<i+2||Ve<2*Ce+2||Math.abs(Qe[0]-xe[0])>.6*Ve)continue;const wn=Math.min(Math.max(z.y,Qe[1]+Ce+1),xe[1]-Ce-1),_e=(xe[0]+Qe[0])/2+Math.abs(wn-t/2)*3;if(_e>=A)continue;const Ee=ct=>[xe[0]+(Qe[0]-xe[0])*(xe[1]-ct)/Ve,ct],Zt=Ee(wn-Ce),en=Ee(wn+Ce),Qt=Math.max(Zt[0],en[0])+Ce+1;T(z.poly,Qt,Zt[1],en[1])&&S(Q,ie,pe,Math.min(Zt[0],en[0])-.5,wn-Ce-mh,wn+Ce+mh)&&(A=_e,b=Q,M=ie,x=pe,w=[Zt,en],C=Qt)}}),b<0)return null;{const z=l[b],Q=z.poly.length;if(x!==M){const X=[];for(let pe=0;pe<Q;pe++)(M<=x?pe>M&&pe<=x:pe>M||pe<=x)||X.push(pe);const te=X.map(pe=>z.poly[pe]),ie=X.map(pe=>pe===M?-1:z.nb[pe]);M=X.indexOf(M),z.poly=te,z.nb=ie}}const E=new Uint8Array(l.length);E[b]=1;for(const z=[b];z.length;){const Q=z.pop();l[Q].nb.forEach((te,ie)=>{h(Q,ie)&&!E[te]&&(E[te]=1,z.push(te))})}l.forEach((z,Q)=>{E[Q]||(f[Q]=!1)});const k=new Int32Array(l.length).fill(-1),P=[];l.forEach((z,Q)=>{f[Q]&&(k[Q]=P.length,P.push({x:z.x,y:z.y,poly:z.poly,nb:[]}))});function S(z,Q,X,te,ie,pe){for(let xe=0;xe<l.length;xe++){if(!f[xe]||m[xe]!==y)continue;const Qe=l[xe],Ve=Qe.poly.length;for(let Ce=0;Ce<Ve;Ce++)if(!h(xe,Ce)&&!(xe===z&&(Q<=X?Ce>=Q&&Ce<=X:Ce>=Q||Ce<=X))&&j4(Qe.poly[Ce],Qe.poly[(Ce+1)%Ve],te,ie,pe))return!1}return!0}function T(z,Q,X,te){return[X+s,(X+te)/2,te-s].every(ie=>Af(z,Q,ie)&&yO(z,Q,ie)>=s)}const $=[];l.forEach((z,Q)=>{if(!f[Q])return;const X=k[Q];P[X].nb=z.nb.map((te,ie)=>h(Q,ie)?k[te]:(te>=0&&f[te]&&te>Q&&$.push({base:[z.poly[ie],z.poly[(ie+1)%z.poly.length]],cases:[X,k[te]]}),-1))});const B=[],_=l[b],F=_.poly[M],R=_.poly[(M+1)%_.poly.length];l.forEach((z,Q)=>{f[Q]&&z.poly.forEach((X,te)=>{!p(Q,te)||Q===b&&te===M||B.push({a:X,b:z.poly[(te+1)%z.poly.length],i:k[Q],pris:!1})})});const U=(z,Q)=>Math.abs(z[0]-Q[0])<.01&&Math.abs(z[1]-Q[1])<.01,O=[F,R];let W=R,j=[R[0]-F[0],R[1]-F[1]];for(let z=0;z<=B.length&&!U(W,F);z++){let Q=null,X=1/0;for(const te of B){if(te.pris||!U(te.a,W))continue;const ie=[te.b[0]-te.a[0],te.b[1]-te.a[1]],pe=Math.atan2(j[0]*ie[1]-j[1]*ie[0],j[0]*ie[0]+j[1]*ie[1]);pe<X&&(X=pe,Q=te)}if(!Q)return null;Q.pris=!0,O.push(Q.b),W=Q.b,j=[Q.b[0]-Q.a[0],Q.b[1]-Q.a[1]]}if(!U(W,F))return null;O[O.length-1]=F;for(const z of B)z.pris||$.push({base:[z.a,z.b],cases:[z.i,z.i]});const{haut:Y,bas:ee}=Fy(O,w),le=[Y,ee].map(z=>{const[Q,X,te]=z,ie=Math.hypot(X[0]-Q[0],X[1]-Q[1])<on.recolle,[pe,xe]=ie?[X,te]:[Q,X];return xe&&xe[0]-pe[0]<-.5*Math.abs(xe[1]-pe[1])?null:pe});if(!le[0]||!le[1]||(w=[le[0],le[1]],!T(_.poly,C,w[0][1],w[1][1])))return null;{const z=Math.min(w[0][0],w[1][0])-.5,Q=w[0][1]-mh,X=w[1][1]+mh;for(let te=1;te<O.length;te++)if(j4(O[te-1],O[te],z,Q,X))return null}return{cases:P,cote:n,entree:k[b],contour:bO(O,r),bouche:w,xEntree:C,fixes:$,grille:null,creusage:{suite:on.suite,porte:on.porte}}}function gO(e,t,n,o,r,s){const i=n,a=SL(n);if(a<r+2)return null;const c=EL(n,o),l=Math.min(t*ia.hauteur/2,e*ia.largeur/2),f=Math.max(2,Math.floor(l/i-ia.coeur)),d=R=>(ia.coeur+R-1)*i,h=[1,ia.premier];for(let R=2;R<=f;R++){const U=h[R-1],O=2*Math.PI*(d(R)+i/2)/U,W=2*d(R)*Math.sin(Math.PI/(2*U));h.push(O>ia.dedouble*i&&W>=c?U*2:U)}const p=[0];for(let R=1;R<=f;R++)p.push(p[R-1]+h[R-1]);const m=h[f],g=(R,U)=>{const O=h[R];return p[R]+(U%O+O)%O},y=R=>m/h[R],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=R=>A+(R%m+m)%m*x,C=(R,U)=>{const O=w(U);return[b+R*Math.cos(O),M+R*Math.sin(O)]},E=(R,U)=>[b+R*Math.cos(U),M+R*Math.sin(U)],k=(R,U,O)=>{const W=Math.max(2,Math.ceil((O-U)*x*R/4)),j=w(U),Y=[C(R,U)];for(let ee=1;ee<W;ee++)Y.push(E(R,j+(O-U)*x*ee/W));return Y.push(C(R,O)),Y},P=d(f+1),S=Math.asin(a/P),T=E(P,Math.PI-S),$=E(P,Math.PI+S),B=()=>{const R=Math.max(1,Math.ceil((x/2-S)*P/4)),U=w(0),O=w(1),W=[C(P,0)];for(let j=1;j<R;j++)W.push(E(P,U+(Math.PI-S-U)*j/R));W.push(T,$);for(let j=1;j<R;j++)W.push(E(P,Math.PI+S+(O-Math.PI-S)*j/R));return W.push(C(P,1)),W},_=[];{const R=d(1),U=y(1),O=Array.from({length:ia.premier},(W,j)=>k(R,j*U,(j+1)*U));_.push({x:b,y:M,poly:O.map(W=>W[0]),nb:O.map((W,j)=>g(1,j)),arcs:O,fin:O.flatMap(W=>W.slice(0,-1))})}for(let R=1;R<=f;R++){const U=h[R],O=y(R),W=d(R),j=d(R+1);for(let Y=0;Y<U;Y++){const ee=Y*O,le=ee+O,z=[],Q=[],X=[];if(R===f){const Qe=R===f&&Y===0?B():k(j,ee,le);z.push(Qe[0]),Q.push(-1),X.push(Qe)}else{const Qe=h[R+1]/U,Ve=y(R+1);for(let Ce=0;Ce<Qe;Ce++){const wn=k(j,ee+Ce*Ve,ee+(Ce+1)*Ve);z.push(wn[0]),Q.push(g(R+1,Y*Qe+Ce)),X.push(wn)}}z.push(C(j,le)),Q.push(g(R,Y+1)),X.push(null),z.push(C(W,le)),Q.push(R===1?0:g(R-1,Math.floor(Y*h[R-1]/U))),X.push(k(W,ee,le).reverse()),z.push(C(W,ee)),Q.push(g(R,Y-1)),X.push(null);const te=[];z.forEach((Qe,Ve)=>{const Ce=X[Ve];Ce?te.push(...Ce.slice(0,-1)):te.push(Qe)});const ie=w(ee)+O*x/2,[pe,xe]=E((W+j)/2,ie);_.push({x:pe,y:xe,poly:z,nb:Q,arcs:X,fin:te})}}const F=[];for(let R=0;R<m;R++){const U=_[g(f,R)].arcs?.[0];F.push({base:U,graine:s(),chute:s(),rebours:!1})}return{cases:_,cote:n,entree:g(f,0),contour:F,bouche:[$,T],xEntree:Math.max($[0],T[0])+a+1,fixes:[],grille:null}}function yO(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=kd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function bO(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function xO(){const e=oO();if(e)return e;const t=u.width,n=u.height,o=tt.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-He,xD:t+He}}let ep=0;const Iy=(e,t,n)=>e+(t-e)*n,vO=(e,t,n)=>{const o=J((n-e)/(t-e),0,1);return o*o*(3-2*o)},Ct=(e,t)=>e+Math.random()*(t-e),me=(e,t)=>e.pts[t],Gl=e=>e.cote==="bleue"?-1:1;function MO(e){const t=J(e,0,1);return J(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function wO(e){let t=zl(e);const n=Hv(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Yv(t,n),o++;return Math.max(1,o)}function Vv(e){if(e.cote==="bleue")return e.bord0+u.dlXG+He;const t=u.dlLab,n=u.width+He;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function nc(e,t,n){if(t<e.arc){const o=-Math.PI/2+Gl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function al(e,t,n){const o=me(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function AO(e,t){return vO(e.necrose,e.cede,t)}function PL(e,t,n){return t>=ke.jonction||n>=e.cede?0:AO(e,n)*(1-t/ke.jonction*.6)}function CO(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=ke.points,c=u.dlFilD,l=Math.round((o<0?ke.cedeBleue:ke.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-ke.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=nc(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=J(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(Ct(ke.boutMin,ke.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(me(f,g-1).coupe=0),p=g-1}}return f}function kO(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=wO(e),u.dlRetrait={bleue:!1,rouge:!1},ep=u.dlS,Z())return;const t=xO();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(CO(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function LO(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function Nm(e){u.dlGrains.length<ke.grains&&u.dlGrains.push(e)}function G4(e,t,n){Nm({k:"fibre",cote:e.cote,x:t-Gl(e),y:n,vx:-Gl(e)*Ct(15,65)/60,vy:Ct(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function TL(e,t,n,o,r){const s=Math.round(Ct(30,42));Nm({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:Ct(.6,1.3)})}function _y(e,t,n,o){Nm({k:"cendre",cote:e.cote,x:t,y:n,vx:Ct(o?-30:-18,o?30:18)/60,vy:(Ct(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:Ct(.45,1)})}function EO(e,t,n,o){const r=Math.round(Ct(ke.poussiereTientMin,ke.poussiereTientMax)),s=r+36;Nm({k:"cendre",cote:e.cote,x:t,y:n,vx:Ct(-6,6)/60,vy:(Ct(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:Ct(.5,1.1),tient:r,suit:o})}function qy(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)DL(e,r,s,t);e.cote==="rouge"&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,t));const n=1/(60*ke.sous),o=me(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=me(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Gl(e):-Gl(e);s.px=s.x-a*ke.fouet*i*n}}function DL(e,t,n,o){if(me(e,t).chute===1/0){for(let r=t;r<=n;r++)me(e,r).chute=o;for(let r=t;r<n;r++)me(e,r).mort=o+Ct(ke.boutVieMin,ke.boutVieMax);t-1===e.iM&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,o))}}function SO(e,t,n){const o=u.height,r=u.dlS,s=Vv(e),i=t.xPente-Sd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*J(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=J((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:Iy(Ld(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Iy(Ed(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,J(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,J(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=me(e,h).s&&DL(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=me(e,e.iM).s,qy(e,n))}function PO(e,t){for(let s=0;s<=e.fin;s++)me(e,s).chute=Math.min(me(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(Ct(3,e.fin-3));me(e,i).coupe=Math.min(me(e,i).coupe,t+Math.round(Ct(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;me(e,s).mort=t+Iy(ke.defaitMin,ke.defaitMax,J(i,0,1))*Ct(.85,1)}}function TO(e,t){const n=u.dlS,o=u.dlXG,r=u.width+He,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-Sd(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[Ld,Ed]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function DO(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function RO(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=ep-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+He;for(let f=3;c&&f<=e.fin;f++){const d=me(e,f);if(d.x<l&&Af(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of TO(t,c))for(let p=3;p<=e.fin;p++){const m=me(e,p),g=n[p];if(DO([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){me(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)me(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=me(e,f),h=me(e,f+1);f>=s&&(d.mort=o);const p=f-s<ke.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?EO(e,y+Ct(-1.2,1.2),b+Ct(-1.2,1.2),a):_y(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=me(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=Ct(10,50)/60;TL(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function BO(e,t,n){const o=e.pts.length-1,r=Gl(e),s=1/(60*ke.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<ke.sous;f++){for(let d=0;d<=o;d++){if(al(e,d,t))continue;const h=me(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*ke.bombe:-r*ke.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,C]=h.ph;g+=ke.tord*(Math.sin(7.3*l+A)+.7*Math.sin(12.9*l+w)),y+=ke.tordY*Math.sin(9.1*l+C)}const b=p?ke.amortiChute:ke.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(ke.g+y)*i}for(let d=0;d<ke.iterations;d++){if(a){const h=me(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=me(e,h);if(p.coupe<=t)continue;const m=me(e,h+1),g=c*(1+.9*PL(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*ke.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=me(e,h);al(e,h,t)?[p.x,p.y]=nc(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(al(e,f,t)||me(e,f-1).coupe<=t||me(e,f).coupe<=t)continue;const d=me(e,f-1),h=me(e,f),p=me(e,f+1),m=((d.x+p.x)/2-h.x)*ke.lisse,g=((d.y+p.y)/2-h.y)*ke.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=me(e,f);al(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=me(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function FO(e,t,n){const o=Vv(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*MO(t/Math.max(1,ke.decolle*u.dlFilD)),e.sHaut>=e.long&&qy(e,t)):n?SO(e,n,t):qy(e,t),e.lache<0)){const[s,i]=nc(e,e.sHaut,o);if(e.sHaut>0&&G4(e,s,i),e.sBas<e.long){const[a,c]=nc(e,e.sBas,o);G4(e,a,c)}}t>=e.cede&&me(e,0).chute===1/0&&PO(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(BO(e,t,o),e.cote==="rouge"&&n&&RO(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=me(e,Math.floor(Math.random()*ke.jonction));TL(e,s.x,s.y,Ct(-18,18)/60,Ct(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=me(e,s);if(t<i.chute||i.coupe<=t)continue;const a=me(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&_y(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)_y(e,c,l,!0)}}function $O(e,t){for(let n=0;n<e.pts.length-1;n++){const o=me(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function IO(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)FO(r,e,t);u.dlFils=u.dlFils.filter(r=>!$O(r,e));const n=u.dlS-ep;ep=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Qm=6,RL=Math.PI/6,z4=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Hh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function V4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function J4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function BL(e,t,n,o,r){const s=V4(e,t,n),i=V4(e,t,o),a=J4(e,t,n),c=J4(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function Jv(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const _O=Math.PI/9;function tp(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=Jv(e[a-n],e[a],e[a+n]),s>_O))break}return r}function W4(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Jv(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Hh(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(tp(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(tp(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)l.push(e[f++]);for(l.push(...BL(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)l.push(e[f++]);return l}function H4(e,t,n=Qm){const o=Hh(e),r=Hh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,tp(a,c,-1,l),tp(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=Hh(a),h=BL(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const Y4=()=>!1;function qO(e,t=Qm,n=!1,o=RL,r=Y4,s=Y4){const i=[];for(const a of e){const c=i[i.length-1];(!c||!z4(c,a))&&i.push(a)}if(n){for(;i.length>2&&z4(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return W4([d,...h,d],t,o,r,s)}return i.length<3?i:W4(i,t,o,r,s)}const OO=.12,X4=.14;function K4(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function FL(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function UO(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function NO(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=UO(FL(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-X4,Math.min(X4,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*OO}}}const He=.75,Mr=e=>{const t=J(e,0,1);return t*t*(3-2*t)};function oc(){return re.boule+.75}function QO(e){return Math.max(0,(e-2*oc()-1)/2)}function jO(e,t,n){let o=Math.max(5,Math.floor(t*re.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*re.largeur,r*re.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-re.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+He,xPente:Math.min(l-n,Math.max(n,e*re.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function Z4(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=O0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-re.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+He,xPente:Math.min(f-n.cote,Math.max(n.cote,e*re.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const GO=["rectangle","grille","voronoi","rond"];function zO(e,t=qe){const n=GO.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*VO(e,t,n,o,r){if(o==="rond"){const i=gO(e,t,n,oc(),Be,r);if(i)return{plan:Z4(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=mO(e,t,n,o,r,oc(),Be);if(a)return{plan:Z4(e,t,a),forme:a};yield}const s=jO(e,t,n);return{plan:s,forme:aO(s)}}let $L=null;function xle(e){$L=e}function Ld(e,t,n){return n>=e.xBouche?null:IL(e,n,t/2-e.demi,e.milieu-e.g)}function Ed(e,t,n){return n>=e.xBouche?null:IL(e,n,t/2+e.demi,e.milieu+e.g)}function Sd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function IL(e,t,n,o){const r=Sd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Ll=e=>1<<e;function Wv(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function ew(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Wv(e,s))e.ouvert[s]&Ll(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function rc(e,t){const n=e.cases[t];return[n.x,n.y]}function JO(e,t){return Wv(e,t).filter(([,n])=>e.ouvert[t]&Ll(n)).length}function WO(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const k=t()<o?f.length-1:Math.floor(t()*f.length),P=f[k],S=Wv(e,P).filter(([B])=>!l[B]);if(!S.length){f.splice(k,1);continue}const[T,$]=S[Math.floor(t()*S.length)];c[P]=c[P]|Ll($),c[T]=c[T]|Ll(s[T].nb.indexOf(P)),l[T]=1,f.push(T)}const d=ew({cases:s,ouvert:c},i),h=Array.from({length:a},(k,P)=>P).filter(k=>k!==i&&JO({cases:s,ouvert:c},k)===1).sort((k,P)=>d[P]-d[k]),p=h[Math.floor(h.length*r)]??a-1,m=ew({cases:s,ouvert:c},p),g=$y(e.contour.map(k=>k.base),e.contour.map(k=>k.rebours)),[y,b,M,x]=O0(g),A={x0:y,y0:b,x1:M,y1:x},w=Fy(g,e.bouche);let C=e.cote;s.forEach((k,P)=>{k.poly.forEach((S,T)=>{if(!(c[P]&Ll(T)))return;const $=k.poly[(T+1)%k.poly.length];C=Math.min(C,Math.hypot($[0]-S[0],$[1]-S[1]))})});const E={cases:s,cote:e.cote,ploie:QO(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:cg(s.map(k=>O0(k.fin??k.poly)),A,e.cote,0),seauxMurs:cg([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=KO(E,e.fixes,t),E.joints=HO(E.murs,g),e.grille||(E.contour=XO(e.contour,E.joints),E.enroule=Fy($y(E.contour.map(k=>k.base),E.contour.map(k=>k.rebours)),e.bouche)),E.seauxMurs=cg(E.murs.map(k=>O0(k.base)),A,e.cote,2*oc()+E.ploie),E}function HO(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=kd(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function YO(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function _L(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function XO(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function KO(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=rc(e,e.entree),[d,h]=rc(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-l,x-f)<=Math.hypot(A-l,w-f)?b:[...b].reverse(),[k,P]=E[0],[S,T]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(k-d,P-h)<=Math.hypot(S-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&Ll(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function sc(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+l)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=P=>{const S=Math.pow(Math.sin(Math.PI*P),1.3),T=Math.sin(Math.PI*P+o*.03+t*6);return r*n*S*(.8*x+.2*T)},w=[];if(e.length===2){for(let P=0;P<=s;P++){const S=P/s,T=A(S);w.push([i+f*S+p*T,a+d*S+m*T])}return w}const C=[0];for(let P=1;P<e.length;P++){const[S,T]=e[P-1],[$,B]=e[P];C.push(C[P-1]+Math.hypot($-S,B-T))}const E=C[C.length-1];let k=1;for(let P=0;P<=s;P++){const S=P/s,T=S*E;for(;k<e.length-1&&C[k]<T;)k++;const[$,B]=e[k-1],[_,F]=e[k],R=Math.hypot(_-$,F-B)||1,U=P===s?1:(T-C[k-1])/R,O=A(S);w.push([$+(_-$)*U-(F-B)/R*O,B+(F-B)*U+(_-$)/R*O])}return w}function Pd(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(J((e-re.mouDebut)/(1-re.mouDebut),0,1),1.2)}function qL(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=J(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function tw(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=qL(e,t,s,i,a,c);l&&o(l)}}function OL(e){return Math.ceil(Um(e)/4)}function ZO(e,t,n,o,r){const s=oc(),i=e.ploie,a=LL(e.seauxMurs,t.x,t.y);for(const c of e.contour)tw(t,s,sc(c.base,c.graine,n,o,i,OL(c.base)),r);for(const c of a){const l=e.murs[c];tw(t,s,sc(l.base,l.graine,n,o,i),r)}eU(e,t,s)}function eU(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=kd(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=Af(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function tU(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*re.elan)*(1-re.frottement),i.vy=(i.vy+o*re.elan)*(1-re.frottement);const a=Math.hypot(i.vx,i.vy);a>re.vMax&&(i.vx*=re.vMax/a,i.vy*=re.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,ZO(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+re.rebond)*d*l,i.vy-=(1+re.rebond)*d*f)});return i}function $a(e){return e.cote*.42}function nU(e,t,n){const[o,r]=rc(e,e.sortie);return Math.hypot(t-o,n-r)<$a(e)}function np(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>sc(l.base,l.graine,t,n,o,OL(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(_L(e,g[0],g[1])||Jv(p[p.length-2],g,m[1])<=RL)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=H4(s[f],s[l]);continue}const[y,b]=H4(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function UL(e,t,n){return $y(np(e,t,n),e.contour.map(o=>o.rebours))}function NL(e,t,n){const o=re.sortie,r=$a(e);if(n<o.effaceFin){const[a,c]=rc(e,e.sortie),l=J((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=J((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Mr((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=J((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=J((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=J((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function jm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return oU(h)}function oU(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function rU(e,t,n){return t+n>=e.xGoulot}function sU(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return Mr(Math.min(1,e/re.paniqueMonte))}return 0}function iU(e){return e.xEntree-oc()+.5}function QL(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Ld(e,t,f+m),y=Ed(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=J(s,d+i,Math.max(d+i,h-i));return[l,p]}function Hv(e,t){const n=e/(re.arriveeMax-re.freinage/2);return Math.max(.5,t,n)}function Yv(e,t){const n=Math.max(.5,t),o=n*re.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Td(e){const t=1-u.dlS/zl(e);return J((t-.45)/.5,0,1)}function jL(e,t){return Mr((e-.1-.6*t)/.3)}function aU(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,An=null,wc(),Im()}let An=null;function cU(){const e=u.width,t=u.height;if(An&&(An.W!==e||An.H!==t)&&(An=null),!An){const n=S1("formeDedale"),o=$L??zO(u.dlForme,n),r=S1("dedale");An={W:e,H:t,forme:o,rng:r,essais:VO(e,t,GL(re.cases),o,r),trace:null}}if(!An.trace){const n=An.essais.next();return n.done&&(An.trace=n.value),!1}return!0}function GL(e){return e[Math.min(u.dlCompte,e.length-1)]}function lU(){const e=cU(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<re.blanc||!e||!An?.trace)return;const{plan:o,forme:r}=An.trace;u.dlForme=An.forme,u.dlPlan=o,u.dlLab=WO(r,An.rng),An=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=zl(o),u.dlXG=-He,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(GL(re.chrono)*60),u.dlChrono=u.dlChronoMax,kO(o)}function zl(e){return u.width+He-e.xPente+Sd(e)+10}function Dd(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,LO(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,md(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=hC,u.invulnTimer=90)}function uU(e){(u.dlBoule>0||fU(u.dlS,Hv(zl(e),u.currentSpeed))<=re.mue+re.roulade||rU(e,u.birdX-u.dlS,Be))&&zL()}function fU(e,t){let n=0;for(;e>0&&n<1e4;)e=Yv(e,t),n++;return n}function zL(){const e=u.dlBoule+1/re.mue;u.dlBoule=e>1-1e-9?1:e}function dU(){return Be+(oc()-Be)*u.dlBoule}function hU(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:Ld(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Ed(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function pU(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*re.elan)*(1-re.frottement),c.vy=(c.vy+i*re.elan)*(1-re.frottement);const l=Math.hypot(c.vx,c.vy);l>re.vMax&&(c.vx*=re.vMax/l,c.vy*=re.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+re.rebond)*p*d,c.vy-=(1+re.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of hU(e,t,n,o,c.x,a)){const w=qL(c,a,b,M,x,A);w&&f(w)}const[h,p]=QL(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function mU(e,t,n,o){const r=u.birdX,s=u.birdY;uU(e);const i=dU();if(u.dlBoule>0){const a=o>1?1/o:1,c=pU(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=jm(u.dlRot,c.x-r,c.y-s,re.boule);return}if(o>.001){const a=ki*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=QL(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function gU(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!vv(u)&&(u.dlTimer--,u.dlTimer<=0&&aU());return}if(u.dlPeurT++,u.dlPhase==="calme"){lU();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){Dd(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=Yv(u.dlS,Hv(zl(o),u.currentSpeed));const i=1-u.dlS/zl(o);u.dlXG=-He+(iU(o)+He)*i,mU(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/re.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){zL(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=tU(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,Pd(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=jm(u.dlRot,l.x-a,l.y-c,re.boule),nU(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*re.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=rc(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-Mr((s/re.porte-.05)/.4),s>=re.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,vU(r));return}if(u.dlPhase==="teleporte"){MU(r,s);return}yU(s)}function yU(e){const t=Fr;if(e===t.detache&&(mk()||(u.lives--,u.lives>0&&u.coups++),AI(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){Xv(e),e>=t.finPartie&&(u.lives=0,Qi(),Dd(!1),Ac.onDeath());return}e>=t.detache&&!Z()&&u.porteur?bU(e):xU(e)}function bU(e){const t=Fr,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)wk(n,o,r);if(e<t.accroche){Xv(e);return}const[s,i]=xI(n,o,r);e>t.accroche&&(u.dlRot=jm(u.dlRot,s-u.birdX,i-u.birdY,re.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+re.boule*3?0:1,e>=pi.mue&&(u.dlBoule=Math.max(0,1-(e-pi.mue)/t.formation)),e>=pi.mueFin&&(u.lookX=0,u.lookY=-1),e>=pi.vol&&Dd(!0)}function xU(e){const t=Fr.repli;if(e<t.remonte){Xv(e);return}u.dlEchelle=1,Sm(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Dd(!0)}function Xv(e){e<=re.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+re.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function vU(e){const t=Pd(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...np(e,t,n).map((r,s)=>K4(r,e.contour[s].chute)),...e.murs.map(r=>K4(sc(r.base,r.graine,t,n,o,10),r.graine))]}function MU(e,t){const n=re.sortie,o=NL(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+He+.5}:null;for(const a of u.dlDebris)NO(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=$a(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=J((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=jm(u.dlRot,c-u.birdX,0,re.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-J(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Dd(!0)}const Gm=-1,VL=-2,nw=new WeakMap;function ji(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function wU(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const gh=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function AU(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=kd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function CU(e,t){const n=t[0],o=t[t.length-1],r=wU(t);for(const a of LL(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(gh(l,n)&&gh(f,o)||gh(l,o)&&gh(f,n))return a}let s=VL,i=.05;return e.contour.forEach((a,c)=>{const l=AU(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function kU(e,t){const n=Um(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function JL(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=ji(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function WL(e,t,n,o){const r=JL(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function HL(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function YL(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function ow(e,t,n){const o=ji(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const LU=.7;function rw(e,t,n){const o=ji(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>LU*Math.abs(i-r)}function Rd(e){const t=nw.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(Um(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?Gm:CU(e,ji(l,b));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=O0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,b=l.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=WL(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:kU(ji(l,h[1].k),1.5),yc:h[1].y})}),nw.set(e,a),a}function Bd(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-re.effondre):0}function sw(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return Td(e)>0;case"jeu":case"porte":return!0;case"effondre":return Bd()===0;default:return!1}}function zm(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return Mr(Td(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Mr(Bd()/(Sn.retombee*60));default:return 0}}function EU(){const e=u.dlLab,t=zm();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=Rd(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||Af(l,f-n,d)||Af(l,f-n,d-h))}}const yh=0,Oy=1,f0=2,El=3,Pr=Sn.gouttes*2,SU=169,iw=1.2,PU=.035;function XL(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const KL=(()=>{const e=XL(53);return Array.from({length:Pr},()=>({l:4+e()*5,v:e()}))})();function TU(){return{lab:null,alea:XL(4321),x:new Float32Array(Pr),y:new Float32Array(Pr),al:new Float32Array(Pr),mode:new Uint8Array(Pr).fill(El),dir:new Int8Array(Pr),cible:new Float32Array(Pr),ici:new Int16Array(Pr),bord:new Int16Array(Pr)}}function ZL(e){return Math.min(Pr,Math.round(Sn.gouttes*e.cases.length/SU))}function eE(e,t,n,o){return sc(e.base,e.graine,t,n,o,e.n)}function tE(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=eE(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:HL(h,t)}function nE(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(ow(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Gm)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return ow(f,p,d)?{i:l,k:p,passe:!0}:null}function DU(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(rw(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=nE(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(rw(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===Gm)return{d:b,ligne:ji(A,x.k)};if(w===VL)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=RU(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const aw=1.5;function RU(e,t){const[n,o]=YL(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-aw){a=d;continue}a=f===h?l:l+(d-l)*(i-aw-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function cw(e){e.lab=null,e.mode.fill(El),e.al.fill(0)}function BU(e){const t=u.dlLab;if(!t){e.lab&&cw(e);return}e.lab!==t&&(cw(e),e.lab=t);const n=zm(),o=Bd()>0,r=Rd(t),{cases:s}=t,i=ZL(t),a=Pd(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>tE(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+KL[p].v*.8)*Sn.chute;if(m===El){if(n<=0||o||e.alea()>PU)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),C=x+w+e.alea()*(A-2*w),E=JL(s[M],C)[0];if(!E)continue;const k=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(k>=0?h(k,C,E.y):E.y)+2,e.mode[p]=yh,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?El:yh;continue}if(m===yh){const M=e.x[p];let x=e.y[p]+y;const A=WL(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=f0;else{const w=r.bords[b]?.[A.k];if(w>=0){const C=h(w,M,A.y)-iw;if(x>=C){x=C;const E=DU(t,r,b,A.k,e.alea);E?(e.mode[p]=Oy,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=f0}}else x>=A.y&&(w===Gm?e.ici[p]=s[b].nb[A.k]:e.mode[p]=f0)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Oy){const M=e.dir[p],x=e.x[p]+M*Sn.glisse;let A=b,w=e.bord[p],C=!1;for(let E=0;E<32;E++){const[k,P]=YL(ji(s[A],w));if(M<0?x>=k:x<P)break;const S=nE(t,r,A,w,M);if(!S){C=!0;break}A=S.i,w=S.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,C)e.mode[p]=f0;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,x,HL(ji(s[A],w),x))-iw);const k=e.cible[p];(M>0?x>=k:x<=k)&&(e.mode[p]=yh)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=El)}}}function FU(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?Td(e):1,s:t?u.dlS:0,tau:Bd(),mol:Pd(),q:u.dlJeuT,reduit:Z()}}const lw=14;function $U(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Um(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function IU(e,t){const n=Rd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:jL(t.f,a.rang);d>.001&&i.push($U(a.base,d));continue}const c=eE(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=lw*(1-Math.exp(-l/lw));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const oE=5;function _U(e,t,n,o){const r=Rd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:tE(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+Sn.respire*.35*Math.sin(n*.021+i*1.7),p=Sn.brumeHaut*e.cote*h*(1-o/oE),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function qU(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[UL(e,t.mol,t.q)]}const Rn=16,lg=8,ug=4;let rs=null;function OU(e,t){if(!rs){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;rs={c:n,x:o}}return(rs.c.width!==e||rs.c.height!==t)&&(rs.c.width=e,rs.c.height=t),rs.x}function Vu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function UU(e,t){const n=u.dlLab,o=u.dlPlan,r=zm();if(!n||!o||r<=.001)return;const s=Rd(n),i=FU(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?UL(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:qU(n,i))Vu(e,[B],m,g),e.fill();e.globalAlpha=1;const b=c>0?Mr(c/(Sn.retombee*60)):0,M=l?1:1+(Sn.resserre-1)*(1-r),x=Sn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/Sn.flou,C=Math.ceil((h+2*Rn)*w),E=Math.ceil((p+2*Rn)*w),k=OU(C,E);if(!k||!rs)return;k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.globalAlpha=1,k.clearRect(0,0,C,E),k.setTransform(w,0,0,w,(Rn-f)*w,(Rn-d)*w);const P=s.droit||c>0?null:y??n.tour;P&&(k.save(),Vu(k,[P]),k.clip()),k.strokeStyle="#000",k.fillStyle="#000",k.lineCap="butt",k.lineJoin="round";const{couches:S,debout:T}=IU(n,i);for(let B=0;B<lg;B++){const _=(B+1)*x/lg;k.globalAlpha=.04+.42*(1-B/lg),k.lineWidth=_,Vu(k,S,0,_/2),k.stroke()}for(let B=0;B<ug;B++){const _=(B+1)*x*.5/ug;k.globalAlpha=(.06+.5*(1-B/ug))*Sn.debout,k.lineWidth=_,Vu(k,T,-_/2,0),k.stroke()}for(let B=0;B<oE;B++)k.globalAlpha=Sn.brume*.24*(a?r:1),Vu(k,_U(n,i,t.image,B)),k.fill();P&&k.restore();const $=k.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,_)=>$.addColorStop(_/Math.max(1,t.teintes.length-1),B)),k.globalCompositeOperation="source-in",k.globalAlpha=1,k.fillStyle=$,k.fillRect(f-Rn,d-Rn,h+2*Rn,p+2*Rn),e.globalAlpha=A,e.drawImage(rs.c,0,0,(h+2*Rn)*w,(p+2*Rn)*w,m+f-Rn+i.s,g+d-Rn,h+2*Rn,p+2*Rn),e.globalAlpha=1}function NU(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Bd()>0?1:zm();if(a<=0)return;const c=ZL(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===El||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,b=KL[p].l;e.moveTo(g,y),t.mode[p]===Oy?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===f0?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(Sn.encreGouttes*a*d/f),e.stroke())}}const fg=2026,QU=7e3,jU=2200,bh=1500,uw=10,Sl=.4,GU=2,zU=8e6;function VU(e,t,n){return n*Sl+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function JU(e,t,n){const o=e*2*t*(1+2*Sl),r=Math.min(GU,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(zU/o)):r}function*WU(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Sl),i=JU(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=ur(fg),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=Re.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const C of[0,-s,s])if(!(C&&(M+C+x<=0||M+C-x>=s)))for(const E of[-r,0,r]){const k=c.createRadialGradient(b+E,M+C,0,b+E,M+C,x);k.addColorStop(0,`rgba(${A},${w})`),k.addColorStop(1,`rgba(${A},0)`),c.fillStyle=k,c.fillRect(b+E-x,M+C-x,2*x,2*x)}},h=b=>VU(b,r,n);for(let b=0;b<6;b++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?Re.nebuleuses[0]:Re.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?Re.lueurs[0]:Re.lueurs[1],.07),b%uw===uw-1&&(yield)}for(let b=0;b<QU;b++){const M=l()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?Re.etoiles[0]:Re.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,x,l()<.94?.8:1.5,l()<.94?.8:1.5),b%bh===bh-1&&(yield)}for(let b=0;b<40;b++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,Re.poussiere,.5)}yield;for(let b=0;b<jU;b++){c.fillStyle=`rgba(${Re.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),b%bh===bh-1&&(yield)}const p=r*.3,m=n*Sl+n*.22,g=n*.07;HU(c,r,s,{x:p,y:m,r:g},ur(fg+1)),yield,YU(c,p,m,g,i,ur(fg+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*Sl,densite:i}:null}function HU(e,t,n,o,r){const s=Re.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?Re.etoiles[0]:Re.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function YU(e,t,n,o,r,s){const i=Re.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=Re.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=Re.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,C]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,C*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-C)*o,(w-C)*o,2*C*o,2*C*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,C=Math.sqrt(s())*.9,E=Math.cos(w)*C*o,k=Math.sin(w)*C*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,k,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(E,k,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,k,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const ss=Re.filantes;function rE(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/ss.periode),r=Math.max(0,ss.periode-ss.duree),s=o*ss.periode+V(8,o,0,0)*r,i=(e-s)/ss.duree;if(i<0||i>1)return null;const a=V(8,o,1,0)<.5?-1:1,c=.25+V(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=ss.course*t,h=a>0?t*(.08+V(8,o,3,0)*.55):t*(.37+V(8,o,3,0)*.55),p=n*(.06+V(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,b=ss.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function XU(e,t,n,o,r,s){const i=rE(t,r,s);if(!i||i.eclat<=.01)return;const a=Re.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=ss.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=ss.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const fw=375,op=4;function sE(){return{debut:Se,fin:fr()}}const KU=Array.from({length:op},sE);function Kv(e){return KU[e]??sE()}function ZU(e,t){const{debut:n,fin:o}=Kv(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function eN(e,t){return t>=Kv(e).fin}function iE(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function tN(e,t,n,o,r){return r.vit[e]*(n.d0+iE(o,t))/n.s0}function Jn(e){const t=e.y+e.h*I.horizon,n=e.y+e.h*I.bas,o=I.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-I.boule),zb:o}}function Si(e,t){const n=(t-e.za)/I.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Vm(e,t){const n=I.longueur,o=Math.floor((e+I.proche)/n-1)+1,r=Math.ceil((e+I.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,l=e+I.profondeur,f=QC({avance:e}),d=cy(c,f),h=$1(c,f),p=Math.max(o,Math.min(r,Math.floor(l/n))),m=M=>M*n+n/2-I.entree,g=M=>Ro.courbe*(cy(c,m(M))-d),y=M=>Ro.courbe*($1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(l-p*n),i[b(p)]=-y(p)*(l-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const l=c*n-e,f=Math.max(I.proche,l),d=Math.min(I.loin,l+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/I.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:l,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function Cf(e,t){const n=QC(e),o=-(cy(e.table,n)/(Math.PI/2)*t.w*Ro.glisse),r=$1(e.table,n)/(Math.PI/4)*t.h*Ro.leve*Ro.glisse,s=Sl*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function Jm(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*q:0,r=XF(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*I.boule/s}}function nN(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*q):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Gt=(e,t)=>`rgba(${e.join(",")},${t})`,dw=4,hw=.03,Ju=3,oN=.012,d0=(e,t)=>(e%t+t)%t,Gi=10.5,Zv=.4,aE=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],eM=aE(H),ya=aE(Ye),rN=eM.map((e,t)=>Math.round(e+(ya[t]-e)*.42)),sN=eM.map((e,t)=>Math.round(e+(ya[t]-e)*.21));function Wm(e,t,n,o,r){const s=Z(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-fn.ecrase,1+fn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(H);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,Gt(rN,.85*fn.volume)),l.addColorStop(.45,Gt(sN,.5*fn.volume)),l.addColorStop(1,Gt(eM,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?lF(r.balle,r.w,q*fn.flou*y):r.balle,M=fn.couture.force*(y?.4:1)/(f>1?1.25:1);fF(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=fn.couture.large*o*[.55,.8,1][A],e.strokeStyle=Gt(ya,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,Gt(I.sombre,0)),l.addColorStop(1,Gt(I.sombre,.85*fn.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,Gt(I.lumiere,.55*fn.verre)),l.addColorStop(1,Gt(I.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,Gt(ya,.35*fn.reflet)),l.addColorStop(1,Gt(ya,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,Gt(ya,.9*fn.reflet)),l.addColorStop(1,Gt(ya,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Zv,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function iN(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=Cm(e.roulis),s=NC(e)%1*I.longueur/e.vitesse,i=Math.max(0,1-9*s),a=fn.cahots*t*Math.sin(Math.PI*i),c=fn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function aN(e,t,n){return new DOMMatrix().translateSelf(t.x+d0(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function Uy(e,t,n,o){const r=Z(),s=o?.reprise,i=s?s.verre:fv(t.sortie,r).verre,a=dv(t),c=s?[...s.lignes]:Array.from({length:I.paroi.lignes.n},(F,R)=>hF(t.eclat,t.sortie,R,a,r)),l=Math.max(i,...c);if(l<=0)return;const f=i/l,d=c.map(F=>F/l),h=d.every(F=>F===d[0]),p=t,m=Jn(n),{cx:g,cy:y,f:b}=m,M=I.cases,x=I.longueur,A=Math.PI*2/M,w=o?.rogne??n,C=I.paroi,E=C.lignes;e.save(),e.globalAlpha*=l,e.beginPath(),e.rect(w.x,w.y,w.w,w.h),e.clip();const k=(F,R,U,O=1)=>g+b*(O*Math.cos(F)+U)/R,P=(F,R,U,O=1)=>y-b*(O*Math.sin(F)+U)/R,S=[],T=Vm(p.avance,p);for(const F of T){const{k:R,z0:U,z1:O,fondu:W}=F;if(o&&b/O>o.rayonMax)continue;const[j,Y]=Si(F,U),[ee,le]=Si(F,O),z=jr(p,R),Q=jr(p,R-1),X=_e=>!!z&&z.trous[d0(_e,M)]===1,te=_e=>!!Q&&Q.trous[d0(_e,M)]===1,ie=Math.pow(Math.max(0,1-U/I.loin),E.fuite)*W;for(const _e of h?[-1]:d.map((Ee,Zt)=>Zt)){const Ee=d[Math.max(0,_e)];if(ie*Ee<=.01)continue;const Zt=Qt=>{e.beginPath();for(let ct=0;ct<E.n;ct++){if(_e>=0&&ct!==_e)continue;const jt=p.tour+(ct+.5)*Math.PI*2/E.n+Qt;X(Math.floor(d0(jt-p.tour,Math.PI*2)/A))||(e.moveTo(k(jt,U,j),P(jt,U,Y)),e.lineTo(k(jt,O,ee),P(jt,O,le)))}},en=Math.max(E.fine,Math.min(E.epaisse,E.largeur/U));Zt(0),e.lineWidth=en,e.strokeStyle=Gt(I.clair,E.force*ie*Ee),e.stroke(),Zt(E.filet.ecart),e.lineWidth=Math.max(E.fine*.7,en*E.filet.largeur),e.strokeStyle=Gt(I.clair,E.filet.force*ie*Ee),e.stroke()}const pe=R*x-p.avance,xe=(U+O)/2;if(z?.givre&&pe>I.proche&&xe<I.givre){const _e=Math.min(1,(I.givre-xe)/2)*W*f,Ee=1/pe,Zt=1/(pe+x),en=(F.xb-F.xa)/x,Qt=(F.yb-F.ya)/x,ct=F.xa-en*F.za,jt=F.ya-Qt*F.za,po=(cn,Iu)=>g+b*en+b*(Math.cos(cn*A+p.tour)+ct)*(Ee+(Zt-Ee)*Iu),$u=(cn,Iu)=>y-b*Qt-b*(Math.sin(cn*A+p.tour)+jt)*(Ee+(Zt-Ee)*Iu),{cristaux:mo}=z.givre;e.beginPath();for(let cn=0;cn+3<mo.length;cn+=4)e.moveTo(po(mo[cn],mo[cn+1]),$u(mo[cn],mo[cn+1])),e.lineTo(po(mo[cn+2],mo[cn+3]),$u(mo[cn+2],mo[cn+3]));if(e.lineWidth=.8,e.strokeStyle=Gt(I.cristal,I.cristalForce*_e),e.stroke(),xe>.5){const[cn,Iu]=Si(F,xe);for(let rh=0;rh<M;rh++)X(rh)&&S.push([R,rh,xe,cn,Iu])}}const Qe=d0(R,C.joint)===0&&(s?s.joint(R):PC(p.eclat,p.jointsAvant,R,F.za,r)==="la"),Ve=mF(U),Ce=_e=>{e.beginPath();for(let Ee=0;Ee<M;Ee++){const Zt=Ee*A+p.tour;if(!_e&&X(Ee)!==X(Ee-1)){const Qt=X(Ee)?-1:1;for(let ct=0;ct<=Ve;ct++){const jt=U+(O-U)*ct/Ve,po=Zt+Qt*ol(R,Ee,!1,(jt-pe)/x)*A,$u=j+(ee-j)*ct/Ve,mo=Y+(le-Y)*ct/Ve;ct===0?e.moveTo(k(po,jt,$u),P(po,jt,mo)):e.lineTo(k(po,jt,$u),P(po,jt,mo))}}const en=X(Ee)!==te(Ee);if(!(_e&&s?.jointEn&&!s.jointEn(R,Ee))&&(_e?!(X(Ee)&&te(Ee)):en)){const Qt=en?X(Ee)?-1:1:0;for(let ct=0;ct<=Ve;ct++){const jt=Zt+A*ct/Ve,po=Math.max(I.proche,U+Qt*ol(R,Ee,!0,ct/Ve)*x);ct===0?e.moveTo(k(jt,po,j),P(jt,po,Y)):e.lineTo(k(jt,po,j),P(jt,po,Y))}}}},wn=Math.max(.3,Math.min(2.4,1.4/U));for(const _e of Qe?[!1,!0]:[!1]){const Ee=_e?C.jointForce:1;Ce(_e),e.lineWidth=(_e?wn*.6:wn)+1.4,e.strokeStyle=Gt(I.clair,I.lisere*Ee*W*f),e.stroke(),e.lineWidth=_e?wn*.6:wn,e.strokeStyle=Gt(I.sombre,.95*Ee*W*f),e.stroke()}}if(S.length&&!Z()){const F=p.age*q,R=Array.from({length:dw*Ju},()=>[]);let U=0,O=0;const W=(Y,ee,le,z)=>{const Q=Math.max(I.proche,ee);z.push(k(Y,Q,U,le),P(Y,Q,O,le))};for(const[Y,ee,le,z,Q]of S){U=z,O=Q;const X=(ee+.5)*A+p.tour,te=Math.pow(Math.max(0,1-le/I.loin),1.2)*.45*I.brume;for(let ie=0;ie<I.filets;ie++){const pe=$r(Y,ee,20,ie),xe=$r(Y,ee,21,ie),Qe=$r(Y,ee,22,ie),Ve=(F*.42+ie/I.filets+Qe)%1,Ce=.42*Math.sin(Math.PI*Ve)*te*Math.min(1,le/3);if(Ce<oN)continue;const wn=Math.max(.8,Math.min(3.5,5/le))*(.6+xe),_e=[];for(const en of[Math.max(0,Ve-.05),Ve])if(en<.72){const Qt=At(en/.72);W(X+(pe-.5)*A*5*(1-Qt),le+(xe*1.6-.3)*x*5*(1-Qt),.97,_e)}else{const Qt=(en-.72)/.28;W(X+(Qe-.5)*A*.8*Qt,le+(Qe-.5)*x*Qt,1+Qt*.9,_e)}if(Math.hypot(_e[2]-_e[0],_e[3]-_e[1])<1)continue;const Ee=Math.min(dw-1,Math.floor(Ce/hw)),Zt=Math.min(Ju-1,Math.floor(wn/1.4));R[Ee*Ju+Zt].push(..._e)}}e.lineCap="round",e.strokeStyle=Gt(I.brumeTeinte,1);const j=e.globalAlpha;R.forEach((Y,ee)=>{if(Y.length){e.globalAlpha=j*f*(Math.floor(ee/Ju)+.5)*hw,e.lineWidth=(ee%Ju+.5)*1.4,e.beginPath();for(let le=0;le+3<Y.length;le+=4)e.moveTo(Y[le],Y[le+1]),e.lineTo(Y[le+2],Y[le+3]);e.stroke()}}),e.globalAlpha=j,e.lineCap="butt"}const $=Jm(p,m),B=nN(p,Z()),_=e.globalAlpha;if(e.globalAlpha=_*B*f,B>0&&(o?.zephyr??!0)){const F=Z(),R=iN(p,$.r,F||p.chute>=0),U=$.x+R.x,O=$.y+R.y,W=$.r,j=()=>Wm(e,U,O,W,{balle:p.balle,w:yv(p),contact:Cm(p.roulis),lisere:p.eclair>0?av:Ye});o?.balle?o.balle(e,U,O,W,j):j()}e.globalAlpha=_,e.restore()}const kf=Math.PI*2,cE=(e,t,n)=>Math.max(t,Math.min(n,e)),rp=e=>{const t=cE(e,0,1);return t*t*(3-2*t)};function cN(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function lE(e,t,n,o=!1){const r=Jn(n);return F_(o?Math.min(e,tL):e,t,{x:r.cx,y:r.cy})}function lN(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Jn(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Dn)*q;return{...a,couvre:!0,decal:mw(e,n,o),ciel:c}}case"retour":{const c=Math.max(0,e.gcRetour)*q,l=mw(e,n,o);return o?{...a,fondu:fL(c),decal:l}:{...pw(Mc(c),t,n,i,a,r,uL(c)),decal:l}}default:return pw(e.gcT,t,n,i,a,r,1,o)}}function pw(e,t,n,o,r,s,i,a=!1){const c=_o(e),l=lE(e,t,n,a),f=i<1?{...l,r:l.r*i}:l,d=a?c.entree:0,h=Math.hypot(t.w,t.h)/2,p=f.r>0?(1-rp((f.r-.85*h)/(.25*h)))*sL(e)*(1-c.entree):0;return{...r,sphere:f.r>0?f:null,echelle:f.r/vd(t,o),couvre:d>=1||f.r>0&&cN(f,t),fondu:d,anneau:Math.min(1,Ya.anneau*p*(1+s))*i,largeur:St.point.contour*t.h/se.ecranRef*i,fil:Ya.fil*(1-rp(c.entree/.6))*i}}function mw(e,t,n){const o=e.gcTube,r=o?Cf(o,t):{x:0,y:0},s=e.gcEssais?.ciel??{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Dn)*q*I.derive)+r.x+s.x*t.w,y:r.y+s.y*t.h}}const gw={w:1,h:1};function uN(e,t,n){const o=Cf(t,gw),r=Cf(n,gw);return{x:e.x+o.x-r.x,y:e.y+o.y-r.y}}function uE(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Ya.pluie;return rp((e.gcT*q-t)/(n-t))}case"retour":{const t=Mc(Math.max(0,e.gcRetour)*q);if(t>=es)return 1;const[n,o]=Ya.pluie;return rp((t*q-n)/(o-n))}default:return 1}}function tM(e=u){return e.gcPhase!=="none"}const Wu=3;function fN(e=u,t=null){const n=o=>Math.round(cE(o,0,1)*8)*Wu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Wu]:eN(op-1,e.gcT)?[3*Wu]:[];case"tube":case"choix":return[Wu];case"retour":{const o=Math.max(0,e.gcRetour)*q;return[2*Wu,n(o/Vn.fermeture[1])]}default:return[]}}const fE=[1024,512,256,128,64];let Bo=null,h0=null,sp="",Vl=[],Yh="",Yc=null,ip=null;function nM(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(aN(e,{x:0,y:0},r)))}function*dN(e,t,n){const o=[];let r=null;for(const s of fE){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);nM(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,kf),a.fill(),r=i,o.unshift(i),yield}dE(Vl),Vl=o}function dE(e){for(const t of e)t.width=0}function hN(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==sp&&(sp=r,Yh="",Yc=null,h0=WU(e,t.w,t.h,o)),h0){const a=h0.next();a.done&&(Bo=a.value,h0=null);return}if(!Bo||!n.sphere)return;const s=vd(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Yh&&(Yh=i,Yc=dN(Bo,n.fond,s)),Yc&&Yc.next().done&&(Yc=null)}function pN(){Bo=null,h0=null,sp="",dE(Vl),Vl=[],Yh="",Yc=null}function mN(e,t,n,o,r=0){if(u.gcPhase==="none")return sp&&pN(),ip=null,null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=lN(u,s,i,Z(),r);return a&&hN(e,s,a),a?.couvre||(ip=null),a}function hE(e,t,n,o,r,s,i,a){Bo?(nM(Bo,n,o,t.fond,t.decal),e.fillStyle=Bo.motif):e.fillStyle=Re.fond,e.fillRect(r,s,i,a)}function pE(e,t,n){e.fillStyle=Re.fond,e.fillRect(0,0,t,n)}function gN(e,t,n,o){const r=t.sphere,s=t.ciel>=0&&(rE(t.ciel,n,o)?.eclat??0)>.01,i=xN(t,n,o,s);i===ip&&!s||(ip=i,hE(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),s&&XU(e,t.ciel,0,0,n,o))}const yw=new WeakMap;let yN=0;const bN=e=>{let t=yw.get(e);return t===void 0&&yw.set(e,t=++yN),t};function xN(e,t,n,o){const r=e.sphere,s=r??e.fond;return[t,n,Bo?bN(Bo):0,s.x,s.y,r?e.echelle:1,e.fond.x,e.fond.y,e.decal.x,e.decal.y,o?1:0].join(",")}function vN(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Vl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=fE[0]&&!Vl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,kf),Bo&&!c?(nM(Bo,s,t.echelle,t.fond,t.decal),e.fillStyle=Bo.motif):e.fillStyle=Re.fond,e.fill()}if(t.anneau>.004&&MN(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Ya.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,kf),e.lineWidth=Ya.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,hE(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function MN(e,t,n,o){const[r,s,i]=Ya.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,kf),e.arc(t.x,t.y,t.r,0,kf,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const wN="nom-juste",Ds=1200,Jl=1e3;function AN(){return{x:0,y:0,w:N.largeur,h:N.hauteur}}function CN(){return{x:N.origine.x,y:N.origine.y,w:u.width,h:u.height}}function ta(e=u.gcT,t=Z()){const n=N.origine,o=`${e}|${+t}|${N.largeur}|${N.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=Hu.get(o);if(r)return r;const s=lE(e,AN(),CN(),t);return Hu.size>=kN&&Hu.delete(Hu.keys().next().value),Hu.set(o,s),s}const kN=8,Hu=new Map;function Rs(e=u.gcT,t=Z()){const n=ta(e,t);return{x:n.x-N.origine.x,y:n.y-N.origine.y,r:n.r}}const LN=2;function wo(){return{x:-N.origine.x,y:-N.origine.y,w:N.largeur,h:N.hauteur}}function oM(){const e=Jn({x:0,y:0,w:u.width,h:u.height});return vd(wo(),{x:e.cx,y:e.cy})}function rM(e=Z()){return{sphere:t=>Rs(t,e),rFin:oM(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function EN(){const e=N.origine;return`${N.largeur}|${N.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const mE=Math.round(ze.de*fo),gE=Math.round(St.duree*fo)-mE,ci=[0,1,2].map(e=>St.calme+e*(St.onde.fin+St.entre)-(e===2?St.point.monte:0));function yE(e){for(let t=0;t<ci.length-1;t++)if(e<ci[t]+St.onde.fin)return ci[t];return ci[ci.length-1]}function SN(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*q;return t-yE(t)}const bw=Math.atan(Math.PI)/Math.PI,PN=1/(Math.sin(Math.PI*bw)*Math.exp(-bw));function TN(e,t,n){const o=St.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function Xh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=St.onde.queue||t<=0)return 0;const o=e.creux*PN*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function DN(e,t,n=St.onde.couture){const o=[],r=Math.max(0,e.R-St.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=Xh(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=Xh(e,y);if(Math.max(l,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=Xh(e,f);c=Math.min(M,b),l=Math.max(M,b)}else c=Math.min(c,b),l=Math.max(l,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const U0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};ci[1]+St.onde.fin;function RN(e,t=St.point.coeurAcoup){const n=St.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*U0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*U0(e/n.monte):t+(1-t)*U0((e-n.monte)/n.retombe)}function BN(e,t,n=!1){const o=St.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<mE?gE+(e.gcT??0):-1;if(r<0)return null;const s=r*q,i=U0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*U0(s/o.grandit),c=yE(s),l=c===ci[ci.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*RN(s-c,l)}}function ap(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16,a=s.textTransform==="uppercase"?n.toLocaleUpperCase("fr"):n,c=parseFloat(s.letterSpacing)||0;return{texte:a,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,couleur:s.color,...c?{espace:c}:{},x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}function bE(e,t,n=0){const o=[...e];let r=0;return o.map((s,i)=>{const a=t(o.slice(0,i+1).join("")),c={x0:r+i*n,x1:a+i*n,signe:s};return r=a,c})}function sM(e,t,n=0){return t(e)+Math.max(0,[...e].length-1)*n}function FN(e,t,n,o=0){const r=t-sM(e,n,o)/2;return bE(e,n,o).filter(s=>s.signe.trim()).map(s=>({x0:r+s.x0,x1:r+s.x1}))}function xE(e){return e.map((t,n)=>({x0:n===0?-1e6:(e[n-1].x1+t.x0)/2,x1:n===e.length-1?1e6:(t.x1+e[n+1].x0)/2}))}function vE(e,t){const n=e.findIndex(o=>t<o.x1);return n<0?e.length-1:n}function $N(e){return[...e].filter(t=>t.trim()).length}function Hm(e){return e*Ui.pas}function ME(e,t){return 1-wE((t-e)/Ui.fond)}function iM(e){return e+Ui.fond+Ui.brille}function IN(e){const t=Oo;return iM(Hm(Math.max(0,e-1)))+t.disperse*(1-t.ecart)}function xw(e,t){const n=ap(e,t);if(!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.borderTopWidth)||0;return{texte:n,couleur:s.color,cadre:{boite:{x:o.left-r.left-t.clientLeft+i/2,y:o.top-r.top-t.clientTop+i/2,w:o.width-i,h:o.height-i},rayon:Math.max(0,(parseFloat(s.borderTopLeftRadius)||0)-i/2)},trait:i,bord:s.borderTopColor}}const wE=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function _N(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=Oo,s=Hm(e),i=1-ME(s,t),a=wE((t-iM(s))/(r.disperse*(1-r.ecart)));return{part:a,eclat:1-a,alpha:i*(o?1-a:1)}}function qN(e,t){const n=Math.max(0,Math.min(1,t)),o=Oo.souffle*(.5+e.elan)*6.75*n*(1-n)*(1-n);return{dx:Math.cos(e.angle)*o,dy:Math.sin(e.angle)*o}}function ON(e,t,n,o){const r=Math.max(e.corps,(n-t)*o.large);return{x:(t+n)/2-r/2,y:e.y-o.haut*e.corps,w:r,h:(o.haut+o.bas)*e.corps}}function UN(e,t){const n=Math.max(0,Math.min(1,(e-(1-t))/Math.max(1e-6,t)));return 1-n*n*(3-2*n)}function NN(e,t){return t.map(n=>({x:e.x+n.tx,y:e.y+n.ty,taille:n.taille,phase:n.phase}))}const QN={beta:0,el:oe.regard};function AE(e){return{beta:oe.tour.cote*e,el:oe.regard*(1-e)}}const Ym=(e,t,n)=>Math.max(t,Math.min(n,e)),Ia=e=>{const t=Ym(e,0,1);return t*t*(3-2*t)};function CE(e,t=!1){const n=e.traces.map(o=>mv(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const aM=e=>e.sortie<0?-1/0:e.sortie*q,cM=oe.parait+oe.couche+oe.coucheEn;function jN(e,t=!1){const n=aM(e);return t?n>=cM?1:0:Ia((n-oe.parait-oe.couche)/oe.coucheEn)}const GN=.12;function zN(e,t,n=!1){const o=aM(e);if(n)return o>=cM?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-oe.parait;return i<0?{part:0,alpha:0,marques:0}:{part:1,alpha:1,marques:Ia(i/oe.vient)}}const r=o-oe.parait-GN-(t-1)*oe.decale,s=Ia(r/oe.vient);return{part:Ia((r-oe.vient*.6)/oe.ecrit),alpha:s,marques:s}}function VN(e){return aM(e)>=cM}function vw(e,t,n,o=QN){return kE(o)(e,t,n)}function kE(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function La(e){const t=oe.carte,n=e.y+oe.haut+t.dessus,o=Math.max(t.hMin,e.h-oe.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const Mw=new WeakMap,JN=24;function WN(e,t,n,o=0){let r=Mw.get(e);r||Mw.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=AE(o);let c=1/0;const l=e.pts.map((d,h)=>{const p=e.sols[h],m=vw(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=vw(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*oe.carte.remplit/Math.max(y-g,1),n*oe.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:l};return r.size>=JN&&r.clear(),r.set(s,f),f}function LE(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*Ia(e.bascule*q/oe.carte.bascule))-e.glisse}function na(e,t,n){const o=oe.carte,r=La(n),s=t-LE(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,l=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),l=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=WN(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:l,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function HN(e,t,n,o,r){const s=oe.carte.depart,i=n.s,a=2.2*1.6+s.ecart*i,c=s.garde*i,l=Xm(e,t,n),f=e.pts[t],d=e.sols[t],h=[];for(const $ of f)h.push(l($,$.z),l($,d));const p=h.reduce(($,B)=>$+B[0]-n.ax,0)>0,[m,g]=[n.ax,n.ay],y={x:m-o/2,y:g+a,w:o,h:r},b={x:m-a-o,y:g-r/2,w:o,h:r},M={x:m+a,y:g-r/2,w:o,h:r},x={x:m-a-o,y:g+a*.6,w:o,h:r},A={x:m+a,y:g+a*.6,w:o,h:r},w={x:m-o/2,y:g-a-r,w:o,h:r},E=[y,...p?[b,x,M,A]:[M,A,b,x],w],k=n.boite,P=oe.carte.numero.marge*i;let S=y,T=1/0;for(const $ of E){let _=$.x<k.x+P||$.y<k.y+P||$.x+$.w>k.x+k.w-P||$.y+$.h>k.y+k.h-P?1e3:0;for(const[F,R]of h)F>$.x-c&&F<$.x+$.w+c&&R>$.y-c&&R<$.y+$.h+c&&_++;if(_===0)return $;_<T&&([S,T]=[$,_])}return S}function EE(e){const t=oe.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function Xm(e,t,n){const o=e.pts[t],r=e.sols[t],s=kE(AE(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function YN(e,t,n,o){const r=na(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const lM=e=>e.pts.length;function uM(e,t){const n=Ym(Math.round(t),0,lM(e)-1);e.de=LE(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function ww(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===lM(e)-1&&t<0;e.glisse=n?t*oe.carte.resiste:t}function XN(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>oe.carte.seuil||Math.abs(t)>oe.carte.vite?n<0?1:-1:0;uM(e,e.ici+o)}function cp(e,t,n=e.pan){e.zoom=Ym(t,oe.zoomMin,oe.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function KN(e,t){const n=Ym(e.zoom*t,oe.zoomMin,oe.zoomMax),o=n/e.zoom;cp(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function ZN(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function eQ(e){cp(e,1)}function SE(e,t=e.ici){e.verdict>=0||t<0||t>=lM(e)||(e.coche=e.coche===t?-1:t)}function PE(e){return e.verdict<0&&e.coche>=0}function TE(e){return PE(e)?(e.choisi=e.coche,n_()&&(e.iVrai=e.choisi),e.verdict=0,e.ici!==e.choisi&&uM(e,e.choisi),!0):!1}const DE="Quel tunnel as-tu parcouru ?",tQ="Non : c’était celui en vert.";function nQ(e){return e.verdict<0||Er(e)||e.cache?"":tQ}function Er(e){return e.choisi>=0&&e.choisi===e.iVrai}function oQ(e,t){uM(e,e.ici+t)}function rQ(e){e.verdict>=0||(e.coche>=0?TE(e):SE(e))}function sQ(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*q>=oe.carte.bascule&&(e.bascule=-1)}function iQ(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*q/oe.encre)}const aQ=oe.eclatFaux.monte+oe.eclatFaux.tient+oe.eclatFaux.descend,Ny=Math.max(2,Math.ceil(aQ/q));function RE(e){const t=oe.eclatFaux,n=e.verdict*q;return n<t.monte?Ia(n/t.monte):n<t.monte+t.tient?1:1-Ia((n-t.monte-t.tient)/t.descend)}function cQ(e,t=!1){return e.verdict<0||Er(e)?0:t?1:RE(e)}function Km(e,t=!1){return e.cache&&!t&&Er(e)}function BE(e,t=!1){return Er(e)?{k:lQ(e,t),juste:!0}:{k:cQ(e,t),juste:!1}}function lQ(e,t=!1){return e.verdict<0||!Er(e)?0:Km(e,t)?RE(e):1}function FE(e){return e.verdict>=0&&!Er(e)&&!e.cache}function $E(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&FE(e)?1:.45,faux:t===e.choisi&&!Er(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const it=sn.depart.etoiles,Jt=sn.depart.carte,Fo=Math.PI*2,dr=(e,t)=>(e%t+t)%t,Lf=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Pe=12;function IE(e,t,n=t,o=-1){const{cx:r,cy:s,f:i}=Jn(t),a=I.cases,c=Fo/a,l=I.paroi.lignes,f=[],d=(m,g)=>m>=n.x&&m<=n.x+n.w&&g>=n.y&&g<=n.y+n.h,h=(m,g,y)=>r+i*(Math.cos(m)+y)/g,p=(m,g,y)=>s-i*(Math.sin(m)+y)/g;for(const m of Vm(e.avance,e)){const{k:g,z0:y,z1:b,fondu:M}=m,x=jr(e,g),A=C=>!!x&&x.trous[dr(C,a)]===1,w=Math.pow(Math.max(0,1-y/I.loin),l.fuite)*M;if(!(w<=.02))for(let C=0;C<l.n;C++){if(o>=0&&C!==o)continue;const E=e.tour+(C+.5)*Fo/l.n;if(A(Math.floor(dr(E-e.tour,Fo)/c)))continue;const[k,P]=Si(m,y),[S,T]=Si(m,b),$=Math.hypot(h(E,b,S)-h(E,y,k),p(E,b,T)-p(E,y,P)),B=Math.max(1,Math.round($/it.ligne));for(let _=0;_<B;_++){const F=(_+V(Pe,g,C,_))/B,R=1/(1/y+(1/b-1/y)*F),[U,O]=Si(m,R),W=h(E,R,U),j=p(E,R,O);d(W,j)&&f.push({x:W,y:j,force:w,ligne:C,z:R})}}}return f}function uQ(e,t,n,o=0,r=it.max){let s=e.map((c,l)=>({...c,i:c.ligne*10007+l}));if(s.length>r){const c=r/s.length;s=s.filter(l=>V(Pe,l.i,7,0)<c).slice(0,r)}const i=new Map,a=c=>Math.hypot(c.x-t.x,c.y-t.y);for(const c of s)i.set(c.ligne,Math.max(i.get(c.ligne)??1,a(c)));return s.map(c=>{const l=c.i,f=1-a(c)/(i.get(c.ligne)??1),d=$0(c.ligne,o)+it.long*Math.min(1,.85*f+.15*V(Pe,l,11,0));return{x0:c.x,y0:c.y,x1:n.x+V(Pe,l,8,0)*n.w,y1:n.y+V(Pe,l,9,0)*n.h,allume:d,depart:d+it.tenue*(.6+.8*V(Pe,l,14,0)),vol:it.vol,cadre:!1,force:.4+.6*Math.min(1,c.force*2),taille:V(Pe,l,12,0),phase:V(Pe,l,13,0)*Fo}})}function fQ(e,t,n,o,r,s=Math.ceil(it.max/I.paroi.lignes.n)){const{cx:i,cy:a,f:c}=Jn(t),l=I.cases,{k:f,z0:d,fondu:h}=o;if(h<=.02)return[];const p=jr(e,f),m=jr(e,f-1),g=w=>!!p&&p.trous[dr(w,l)]===1&&!!m&&m.trous[dr(w,l)]===1,[y,b]=Si(o,d),M=Math.max(1,Math.round(Fo*c/d/it.ligne));let x=[];for(let w=0;w<M;w++){const C=(w+V(Pe,f,30,w))/M;if(g(Math.floor(C*l)))continue;const E=e.tour+C*Fo,k=i+c*(Math.cos(E)+y)/d,P=a-c*(Math.sin(E)+b)/d;k<n.x||k>n.x+n.w||P<n.y||P>n.y+n.h||x.push({x:k,y:P,i:1e6+dr(f,4096)*1009+w})}if(x.length>s){const w=s/x.length;x=x.filter(C=>V(Pe,C.i,7,0)<w).slice(0,s)}const A=.4+.6*Math.min(1,h*2);return x.map(w=>({x0:w.x,y0:w.y,x1:n.x+V(Pe,w.i,8,0)*n.w,y1:n.y+V(Pe,w.i,9,0)*n.h,allume:r-.3,depart:r+it.tenue*(.6+.8*V(Pe,w.i,14,0)),vol:it.vol,cadre:!1,force:A,taille:V(Pe,w.i,12,0),phase:V(Pe,w.i,13,0)*Fo}))}function _E(e,t=null){const n=La(e),o={boite:{x:n.x,y:n.y,w:n.w,h:n.h},rayon:oe.carte.rayon},r=t?.pts[0];if(!t||!r||r.length<2)return o;const s=Xm(t,0,na(t,0,e));return{...o,trace:r.map(i=>s(i,i.z))}}function Qy(e){const t=Fd(e),n=e.trace??[],o=[0];for(let i=1;i<n.length;i++)o.push(o[i-1]+Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]));const r=n.length>1?o[o.length-1]:0,s=t.long+r;return{long:s,point:i=>{const a=dr(i,1)*s;if(a<t.long||r<=0)return t.point(a/t.long);const c=a-t.long;let l=1;for(;l<o.length-1&&o[l]<c;)l++;const f=n[l-1],d=n[l],h=o[l]-o[l-1],p=h>0?Math.min(1,Math.max(0,(c-o[l-1])/h)):0;return{x:f[0]+(d[0]-f[0])*p,y:f[1]+(d[1]-f[1])*p}}}}function Fd(e){const t=e.boite,n=Math.max(0,Math.min(e.rayon,t.w/2,t.h/2)),o=t.w-2*n,r=t.h-2*n,s=Math.PI/2*n,i=2*o+2*r+4*s,a=(l,f,d)=>[l+n*Math.cos(d),f+n*Math.sin(d)],c=[[o,l=>[t.x+n+l*o,t.y]],[s,l=>a(t.x+t.w-n,t.y+n,-Math.PI/2+l*Math.PI/2)],[r,l=>[t.x+t.w,t.y+n+l*r]],[s,l=>a(t.x+t.w-n,t.y+t.h-n,l*Math.PI/2)],[o,l=>[t.x+t.w-n-l*o,t.y+t.h]],[s,l=>a(t.x+n,t.y+t.h-n,Math.PI/2+l*Math.PI/2)],[r,l=>[t.x,t.y+t.h-n-l*r]],[s,l=>a(t.x+n,t.y+n,Math.PI+l*Math.PI/2)]];return{long:i,point:l=>{let f=dr(l,1)*i;for(let d=0;d<c.length;d++){const[h,p]=c[d];if(f<=h||d===c.length-1){const[m,g]=p(h>0?Math.min(1,f/h):0);return{x:m,y:g}}f-=h}return{x:t.x,y:t.y}}}}function Aw(e){return Math.max(8,Math.round(Qy(e).long/Jt.etoiles.pas))}function dQ(e,t){return dr(V(Pe,0,35,t)+e*.6180339887498949,1)}function qE(e){return(e.arret?(e.eclat+uv(e.arret,e.fin)+1-e.arret.pas)*q:sn.etoilesAvant)+Jt.etoiles.arrivee}function hQ(e,t){return Math.max(Jt.etoiles.volMin,t-e)}let lt=null;function pQ(e,t,n=t,o=e.eclat*q,r=null){const s=r?.boite,i=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${s?`${s.x}|${s.y}|${s.w}|${s.h}|${r.rayon}`:""}`,a=dv(e);(!lt||lt.tube!==e||lt.cle!==i)&&(lt={tube:e,cle:i,lignes:new Map,joints:new Map,cadre:r?{point:Qy(r).point,graine:a,auMoins:Aw(r),avecTrace:!!r.trace,pris:0,extra:[],ciel:mQ(e)}:null}),lt.cadre&&r?.trace&&!lt.cadre.avecTrace&&(lt.cadre.point=Qy(r).point,lt.cadre.auMoins=Aw(r),lt.cadre.avecTrace=!0);const{cx:c,cy:l}=Jn(t),f=I.paroi.lignes.n,d=Array.from({length:f},(p,m)=>m).sort((p,m)=>$0(p,a)-$0(m,a)||p-m);for(const p of d){if(lt.lignes.has(p)||o<$0(p,a))continue;const m=IE(e,t,n,p);let g=uQ(m,{x:c,y:l},n,a,Math.ceil(it.max/f));const y=lt.lignes.size>=f-1;lt.cadre&&(g=dg(lt.cadre,g,y,e,n,o)),lt.lignes.set(p,g)}for(const p of Vm(e.avance,e)){if(dr(p.k,I.paroi.joint)!==0||lt.joints.has(p.k)||PC(e.eclat,e.jointsAvant,p.k,p.za)!=="parti")continue;const m=fQ(e,t,n,p,o);lt.joints.set(p.k,lt.cadre?dg(lt.cadre,m,!1,e,n,o):m)}const h=[];for(const p of lt.lignes.values())h.push(...p);for(const p of lt.joints.values())h.push(...p);if(lt.cadre){const p=lt.cadre;for(;p.ciel.length&&p.ciel[0].allume<=o;){const{i:m,allume:g}=p.ciel.shift();p.extra.push(...dg(p,[gQ(m,g,n)],!1,e,n,o))}h.push(...p.extra)}return h}function mQ(e){const t=Math.max(it.allume,qE(e)-Jt.etoiles.vol-Jt.etoiles.attend);return Array.from({length:Jt.etoiles.ciel},(n,o)=>{const r=3e6+o;return{i:r,allume:it.allume+(t-it.allume)*V(Pe,r,36,0)}}).sort((n,o)=>n.allume-o.allume||n.i-o.i)}function gQ(e,t,n){return{x0:n.x+V(Pe,e,8,0)*n.w,y0:n.y+V(Pe,e,9,0)*n.h,x1:0,y1:0,xe:n.x+V(Pe,e,8,0)*n.w,ye:n.y+V(Pe,e,9,0)*n.h,allume:t,depart:t+Jt.etoiles.attend,vol:it.vol,cadre:!0,force:1,taille:V(Pe,e,12,0),phase:V(Pe,e,13,0)*Fo}}function dg(e,t,n,o,r,s){const i=qE(o),a=l=>{const f=e.pris++,d=e.point(dQ(f,e.graine)),h=l.xe===void 0?Jt.etoiles.portee:0,p=l.x0+(r.x+V(Pe,f,37,e.graine)*r.w-l.x0)*h,m=l.y0+(r.y+V(Pe,f,38,e.graine)*r.h-l.y0)*h;return{...l,x1:d.x,y1:d.y,xe:p,ye:m,cadre:!0,force:1,vol:hQ(l.depart,i)}},c=t.map(a);if(n)for(let l=0;e.pris<e.auMoins;l++){const f=2e6+l;e.extra.push(a({x0:r.x+V(Pe,f,8,0)*r.w,y0:r.y+V(Pe,f,9,0)*r.h,x1:0,y1:0,xe:r.x+V(Pe,f,8,0)*r.w,ye:r.y+V(Pe,f,9,0)*r.h,allume:s,depart:s+.15,vol:it.vol,cadre:!0,force:1,taille:V(Pe,f,12,0),phase:V(Pe,f,13,0)*Fo}))}return c}function fM(e,t,n){const o=sF,r=Math.max(0,Math.min(1,e)),s=dr(t/Fo*7.31,1),i=o.scint.lent+(o.scint.vite-o.scint.lent)*s,c=1-(o.scint.min+(o.scint.max-o.scint.min)*dr(s*3.7,1))*(.5+.5*Math.sin(n*i+t));return{r:o.r.min+(o.r.max-o.r.min)*Math.pow(r,o.r.courbe),a:(o.a.min+(o.a.max-o.a.min)*Math.pow(r,o.a.courbe))*c}}function yQ(e,t){const n=Lf((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};if(e.cadre&&e.xe!==void 0&&e.ye!==void 0)return bQ(e,e.xe,e.ye,t,n);const o=Lf((t-e.depart)/e.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/Fo-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,l=fM(e.taille,e.phase,t);let f=it.r*(.9+.2*r),d=it.calme+(it.vif-it.calme)*r;return e.cadre&&(f+=(Jt.etoiles.r-f)*o,d+=(Jt.etoiles.vif-d)*o),{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:f*l.r,alpha:n*e.force*d*l.a,eclat:r}}function bQ(e,t,n,o,r){const s=e.depart+e.vol,i=Math.max(e.depart,s-Jt.etoiles.rassemble),a=Math.max(0,Math.min(1,(Math.min(o,i)-e.depart)/Jt.etoiles.eparpille)),c=1-(1-a)*(1-a),l=e.x0+(t-e.x0)*c,f=e.y0+(n-e.y0)*c,d=Lf((o-i)/Math.max(1e-6,s-i)),h=(1-c)*(1-d),p=fM(e.taille,e.phase,o);let m=it.r*(.9+.2*h),g=it.calme+(it.vif-it.calme)*h;m+=(Jt.etoiles.r-m)*d,g+=(Jt.etoiles.vif-g)*d;const y=Math.sin(d*Math.PI)*(e.phase/Fo-.5)*40,b=e.x1-l,M=e.y1-f,x=Math.hypot(b,M)||1;return{x:l+b*d-M/x*y,y:f+M*d+b/x*y,r:m*p.r,alpha:r*e.force*g*p.a,eclat:h}}function dM(e,t=!1){return e<0||t?-1:e*q}function xQ(e,t=!1){if(!e.arret||t)return-1;const n=(uv(e.arret,e.fin)+1)*q;return Math.min(1,e.arret.pas*q/(n+Jt.pose))}function OE(e,t,n,o){e=Math.max(0,Math.min(1,e));const r=.35*e+.65*e*e,s=(t.x+n.x)/2,i=(t.y+n.y)/2-.25*Math.hypot(n.x-t.x,n.y-t.y),a=1-r,c=Math.max(0,o);return{x:a*a*t.x+2*a*r*s+r*r*n.x,y:a*a*t.y+2*a*r*i+r*r*n.y,r:c+(t.r-c)*Math.pow(1-e,1.6),balle:e<1?1:0,point:e<1?0:1}}function vQ(e){const t=Jt.eclat;return e<=t.de||e>=t.en?0:e<t.haut?Lf((e-t.de)/(t.haut-t.de)):Math.pow(1-(e-t.haut)/(t.en-t.haut),2)}function jy(e){return Lf((e-Jt.trait.de)/Jt.trait.en)}const MQ=oe.parait,Wl=Math.PI*2,lp=I.paroi.lignes.n,or=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},je=13,wr=Ae.change;function hM(e,t){return wr.de+wr.en*e/Math.max(1,t)}function Gy(e,t){return 1-or((t-e)/wr.fond)}const pM=Ae.rassemble.de,$d=Ae.rassemble.de+Ae.rassemble.en,UE=Ae.fin;function Id(e,t,n=!1){if(!e||n||!e.apresUnFaux||!e.cartes||e.depuis<0)return-1;const o=Math.max(0,t-e.depuis)*q;return o<UE?o:-1}const wQ=pM;function mM(e,t=!1){return!e||e.verdict<Ny||!Km(e,t)?-1:(e.verdict-Ny)*q}function AQ(e){return or((e-$d)/Ae.trait)}function CQ(e){return or((e-$d)/Ae.verre.en)}function kQ(e){const t=AQ(e),n=e>=$d;return{verre:CQ(e),lignes:Array.from({length:lp},()=>t),joint:()=>n,jointEn:()=>n}}function LQ(e){return e>=pM}function EQ(e){const t=Ae.cartes;return{carte:1-or((e-Ae.carte.de)/Ae.carte.en),trace:1-or((e-wr.de)/wr.en),marques:1-or(e/t.marques),pile:1-or(e/t.rentrent)}}function SQ(e){return e<Ae.balle.de?-1:Math.min(1,(e-Ae.balle.de)/(UE-Ae.balle.de))}function PQ(e,t,n,o){const r=OE(1-Math.max(0,Math.min(1,e)),t,n,o);return{x:r.x,y:r.y,r:r.r}}function TQ(e){const{de:t}=Ae.balle,{avant:n,haut:o,apres:r}=Ae.balle.eclat,s=t-n,i=t+o,a=t+r;return e<=s||e>=a?0:e<i?or((e-s)/(i-s)):Math.pow(1-(e-i)/(a-i),2)}function gM(e,t){const n=na(e,e.ici,t);return{boite:n.boite,rayon:oe.carte.rayon*n.s,depart:{x:n.ax,y:n.ay}}}const DQ=e=>.5-Math.sin(Math.asin(1-2*Math.max(0,Math.min(1,e)))/3);function RQ(e,t){const n=e.ici,o=e.pts[n];if(!o||o.length<2)return[];const r=Xm(e,n,na(e,n,t)),s=o.map(f=>r(f,f.z)),i=o.length,a=[];let c=0,l=0;for(let f=1;f<i;f++){const[d,h]=s[f-1],[p,m]=s[f],g=Math.hypot(p-d,m-h);for(;c<=l+g;){const y=g>0?(c-l)/g:0,b=(f-1+y)/i,M=a.length,x=Ae.trace.pas*(1-Ae.trace.inegal+2*Ae.trace.inegal*V(je,M,24,0));c+=x,a.push({x:d+(p-d)*y+(V(je,M,25,0)-.5)*2*Ae.trace.hors,y:h+(m-h)*y+(V(je,M,26,0)-.5)*2*Ae.trace.hors,allume:Math.max(0,wr.de+wr.en*DQ(1-b)-.12),taille:V(je,M,20,0),phase:V(je,M,21,0)*Wl})}l+=g}return a}function BQ(e,t,n,o){return Array.from({length:e},(r,s)=>s).sort((r,s)=>r+t*V(je,r,o,n)-(s+t*V(je,s,o,n)))}function FQ(e){const t=I.longueur,n=I.paroi.joint,o=Math.ceil((e+I.proche)/t/n)*n,r=Math.floor((e+I.loin)/t),s=[];for(let i=o;i<=r;i+=n)s.push(i);return s}function $Q(e,t,n,o,r){const s=e/Math.max(1,t),i=a=>(a%s+s)%s+n*V(je,a,r,o);return Array.from({length:e},(a,c)=>c).sort((a,c)=>i(a)-i(c)||a-c)}const NE=$Q(Ae.tour.morceaux,Ae.tour.departs,Ae.tour.mele,0,27),zy=V(je,0,35,0);function IQ(){const e=[];return NE.forEach((t,n)=>e[t]=hM(n,Ae.tour.morceaux)),e}function QE(e){const t=e.lettres;if(!t.length){const n=e.reglage.morceaux,{x0:o,large:r}=_Q(e.points);return Array.from({length:n},(s,i)=>({x0:i===0?-1e6:o+i*r/n,x1:i===n-1?1e6:o+(i+1)*r/n}))}return xE(t)}function _Q(e){const t=e.map(o=>o.x),n=t.length?Math.min(...t):0;return{x0:n,large:Math.max(1e-6,(t.length?Math.max(...t):0)-n)}}function jE(e){return Math.min(Ui.pas,wr.en/Math.max(1,e-1))}function GE(e){const t=(r,s)=>{const i=[];return BQ(r,e.reglage.mele,0,s).forEach((a,c)=>i[a]=hM(c,r)),i},n=e.lettres.length||e.reglage.morceaux,o=jE(n);return{texte:Array.from({length:n},(r,s)=>wr.de+Hm(s)*(o/Ui.pas)),cadre:t(e.reglage.cadre,e.slot+1)}}function qQ(e){const t=GE(e),n=QE(e),o=(l,f)=>wr.fond*.6*V(je,l,f,e.slot),r=jE(e.lettres.length||e.reglage.morceaux)/Ui.pas,s=e.points.map((l,f)=>{const d=t.texte[vE(n,l.x)];return{...l,allume:d+Ui.fond*.6*r*V(je,f,36,e.slot),depart:d+(iM(d)-d)*r}}),i=Fd(e.plaque.cadre),a=e.reglage.cadre,c=Ae.trace;for(let l=0,f=0;l<i.long;f++){const d=l/i.long,h=i.point(d),p=t.cadre[Math.min(a-1,Math.floor(d*a))]+o(f,41);s.push({x:h.x+(V(je,f,37,e.slot)-.5)*2*c.hors,y:h.y+(V(je,f,38,e.slot)-.5)*2*c.hors,taille:V(je,f,39,e.slot),phase:V(je,f,40,e.slot)*Wl,allume:p,depart:p+Ae.brille}),l+=c.pas*(1-c.inegal+2*c.inegal*V(je,f,42,e.slot))}return s}const OQ={trace:[],tete:[]};let Fc=null;function zE(e,t,n,o,r=OQ,s=e.avance){const i=o.boite,a=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${i.x}|${i.y}|${i.w}|${i.h}|${o.rayon}|${s}`;if(Fc&&Fc.tube===e&&Fc.cle===a&&Fc.sources===r)return Fc.etoiles;const c=dv(e),l=Fd(o).point,f=sn.depart.carte.etoiles,d=Math.ceil(sn.depart.etoiles.max/lp),h=[],p=(C,E)=>({i:C,x0:0,y0:0,cible:E,de:"tour",allume:0,depart:0,arrivee:$d,r0:f.r,a0:f.vif,taille:V(je,C,3,0),phase:V(je,C,4,0)*Wl});for(let C=0;C<lp;C++){let E=IE(e,t,n,C);if(E.length>d){const k=d/E.length;E=E.filter((P,S)=>V(je,C*10007+S,5,0)<k).slice(0,d)}E.forEach((k,P)=>h.push(p(C*10007+P,{ligne:C,z:k.z})))}const m=h.slice(),g=Ae.rond.etoiles;for(const C of FQ(s))for(let E=0;E<g;E++){const k=1e6+(C&4095)*1009+E;h.push(p(k,{rond:C,u:(E+V(je,k,8,0))/g}))}const y=Ae.tour,b=h.slice().sort((C,E)=>V(je,C.i,29,c)-V(je,E.i,29,c)||C.i-E.i);b.forEach((C,E)=>{const k=Math.min(y.morceaux-1,Math.floor(E*y.morceaux/b.length)),P=NE[k],S=l(zy+(P+V(je,C.i,28,c))/y.morceaux);C.x0=S.x,C.y0=S.y,C.allume=hM(k,y.morceaux)+wr.fond*.6*V(je,C.i,2,c),C.depart=C.allume+Ae.brille});const M=[],x=(C,E)=>m[Math.floor(V(je,C,E,c)*m.length)%m.length];m.length&&r.trace.forEach((C,E)=>{M.push({...x(E,22),i:2e6+E,x0:C.x,y0:C.y,de:"trace",allume:C.allume,depart:C.allume+Ae.brille,r0:f.r,a0:f.vif,taille:C.taille,phase:C.phase})}),m.length&&r.tete.flatMap(C=>qQ(C)).forEach((C,E)=>{M.push({...x(E,23),i:3e6+E,x0:C.x,y0:C.y,de:"tete",allume:C.allume,depart:C.depart,r0:Oo.eclat.r,a0:1,taille:C.taille,phase:C.phase})});const A=Ae.rassemble.portee,w=[...h,...M].map(({i:C,...E})=>({...E,xe:E.x0+(n.x+V(je,C,30,c)*n.w-E.x0)*A,ye:E.y0+(n.y+V(je,C,31,c)*n.h-E.y0)*A}));return Fc={tube:e,cle:a,sources:r,etoiles:w},w}function UQ(e,t,n,o){if(!n.length)return null;const{cx:r,cy:s,f:i}=Jn(t),a="ligne"in o?o.z:Math.max(I.proche,Math.min(I.loin,o.rond*I.longueur-e.avance));let c=n[0];for(const h of n)if(c=h,a>=h.z0)break;const[l,f]=Si(c,a),d="ligne"in o?e.tour+(o.ligne+.5)*Wl/lp:e.tour+o.u*Wl;return{x:r+i*(Math.cos(d)+l)/a,y:s-i*(Math.sin(d)+f)/a,force:Math.pow(Math.max(0,1-a/I.loin),1.2)}}function VE(e,t,n,o,r=e.arrivee){const s=sn.depart.etoiles,i=or((t-e.allume)/Math.max(.05,Math.min(.3,e.depart-e.allume))),a=or((t-r)/Ae.fond);if(i<=0||a>=1)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:0,pris:0};const c=Math.max(e.depart,Math.min(pM,r-.001)),l=Math.max(0,Math.min(1,(Math.min(t,c)-e.depart)/Ae.rassemble.eparpille)),f=1-(1-l)*(1-l),d=e.x0+(e.xe-e.x0)*f,h=e.y0+(e.ye-e.y0)*f,p=Number.isFinite(r)?or((t-c)/Math.max(1e-6,r-c)):0,m=fM(e.taille,e.phase,t);let g=e.r0+(s.r*.9-e.r0)*f,y=e.a0+(s.calme-e.a0)*f;g+=(s.r-g)*p,y+=(s.vif-y)*p;const b=Math.sin(p*Math.PI)*(e.phase/Wl-.5)*40,M=n-d,x=o-h,A=Math.hypot(M,x)||1;return{x:d+M*p-x/A*b,y:h+x*p+M/A*b,r:g*m.r,alpha:i*y*m.a*(1-a),eclat:p*(1-a),pris:p}}function JE(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1,cartes:null,avance:0,ciel:{x:0,y:0}}}function Cw(e,t){return t(ur(e.graine))}function WE(e){return 1+e.chutes+e.refaits}function HE(e,t){const n=WE(t);if(n<=1)return e;const o=dd(e.traces.map((r,s)=>s),ur((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function YE(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*q}function NQ(e,t,n=!1){return!e||n||e.apresUnFaux?1:Math.min(1,YE(e,t)/B1.fondu)}function Vy(e){return!e||e.depuis<0}function XE(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0,avant:"",roule:1,brise:-1};const o=YE(e,t)-(e.apresUnFaux&&!n?$d:0),{vient:r,tenue:s,part:i,roule:a}=B1.etiquette,c=WE(e),l=`Essai ${c}`,f=String(c-1);if(o<0)return{texte:l,alpha:0,avant:f,roule:1,brise:-1};if(n){const p=o<s?1:1-(o-s)/i;return{texte:l,alpha:Math.max(0,p),avant:f,roule:1,brise:-1}}if(o>=s)return{texte:l,alpha:0,avant:f,roule:1,brise:o-s};const d=o<r?o/r:1,h=Math.max(0,Math.min(1,(o-a.de)/a.duree));return{texte:l,alpha:Math.max(0,Math.min(1,d)),avant:f,roule:1-(1-h)*(1-h)*(1-h),brise:o-s}}const QQ=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],jQ=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function yM(e){return e.etape==="meme"?jQ:QQ}function kw(e,t){const n=Ls.couleurs;return e==="meme"&&t?n[t]:n[e]}function GQ(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function KE(e){return e!=="retenir"}function Zm(e){return e!=="esquiver"}const zQ=1/60,VQ=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function JQ(e,t,n,o=!1){const r=Ls,s=((n-e.debut)*zQ-t*r.entre)/r.allume;return o?s>=0?1:0:VQ(s)}const e2=(e,t,n)=>Math.max(t,Math.min(n,e)),ba=(e,t,n)=>e+(t-e)*n,Ef=e=>{const t=e2(e,0,1);return t*t*(3-2*t)},hg=Math.PI*2,WQ=(e,t)=>(e%t+t)%t,ic=es+Math.round(Ue.zephyr.spirale*se.effondrement/q);function ZE(e){return 1-(1-e2((Lt(e)-ic)/(Lt(Dn)-ic),0,1))**2}function HQ(e){const t=_o(e).effondrement,n=Ue.zephyr;return Ef((t-n.rouleDe)/n.rouleEn)}function pg(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function eS(e){const t=Jn(e);return{...Jm({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function YQ(e,t){const n=t.sphere(e),o=eS(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Gi,s:n}}function XQ(e,t,n){const o=Ue.zephyr,r=eS(n.cadre).r/Gi,s=Ef((Lt(e)-ic)*q/o.retrecit),i=n.sphere(es).r,a=i>0&&n.rFin>i&&t.r>0?e2(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return ba(ba(1,o.fond,s),r,Ef((a-.25)/.75))}function tS(e,t){const n=Ue.zephyr,o=t.sphere(ic),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=WQ(Math.PI/2-i,hg)+hg*n.tours,l=KQ,f=Math.min(n.prise,l),[d,h]=nS(f,l,l);let p=2*hg*Wr.elan/Wr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const KQ=Math.max(.1,(Lt(Dn)-Lt(ic))*q);function nS(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function ZQ(e,t){const n=e2((Lt(t)-Lt(ic))*q,0,e.duree),[o,r]=nS(Math.min(Ue.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function Lw(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function bM(e,t,n,o=!1){const r=_o(e);if(e<es||r.entree>=1)return null;const s=Ue.zephyr,i=HQ(e);if(o){const _=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:eL(e),regard:1,alpha:1-r.entree,croise:!0,sx:_.x,sy:_.y}}const a=ZE(e),c=n.sphere(e),l=Ef((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=tS(t,n),d=YQ(e,n),h=ba(s.plat,1,a),p=ba(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+ZQ(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=XQ(e,c,n),M=Ef(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=_=>ba(Math.min(Math.max(0,_),x),x,M),C=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),k=A.y+w(t.y-A.y),P=A.y+A.h-w(A.y+A.h-t.y);let S=p;if(c.x>C&&c.x<E&&c.y>k&&c.y<P){const _=Lw(c,g,y,C,E,k,P),F=n.sphere(ic),R=Math.min(Math.max(0,t.x-A.x),x),U=Math.min(Math.max(0,A.x+A.w-t.x),x),O=Math.min(Math.max(0,t.y-A.y),x),W=Math.min(Math.max(0,A.y+A.h-t.y),x),j=Lw(F,Math.cos(f.a0),Math.sin(f.a0),A.x+R,A.x+A.w-U,A.y+O,A.y+A.h-W),Y=ba(Math.max(1,f.d0/j),1,M);S=Math.max(0,pg(p,-1e9,_*Y,s.borneDouce*M))}const T=pg(c.x+g*S,C,E,s.borneDouce*M),$=pg(c.y+y*S,k,P,s.borneDouce*M),B=ba(1,s.regardTube,r.entree);return{x:T,y:$,echelle:b,roule:i,lisere:l,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const Zo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function ej(e,t,n){const o=e-t<Zo.memoire,r=e-n<Zo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const tj=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],fs=[];let Sr=null,Ew=!1;function nj(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function oj(){Sr||(Sr=document.createElement("canvas"),Sr.className="etincelles",Sr.setAttribute("aria-hidden","true"),document.body.appendChild(Sr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(Sr.width!==Math.round(t*e)||Sr.height!==Math.round(n*e))&&(Sr.width=Math.round(t*e),Sr.height=Math.round(n*e));const o=Sr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function rj(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function dn(e,t){return e+Math.random()*(t-e)}function En(e,t){const[n,o,r]=oS(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function oS(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function sj(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Zo.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,En(o,.85*r)),l.addColorStop(.35,En(o,.35*r)),l.addColorStop(1,En(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Zo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,En(o,.45*r)),h.addColorStop(1,En(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,En(o,.9*r)),p.addColorStop(1,En(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function ij(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+dn(-.4,.4),n+dn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function Sw(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function aj(e,t,n,o){const r=n?1:-1,s=Math.floor(Zo.debit*o+Math.random());for(let i=0;i<s&&fs.length<Zo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?dn(30,48):c==="gerbe"?dn(16,26):dn(Zo.vieMin,Zo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;fs.push({x:e,y:t,vx:d?dn(-.4,.9)*r:dn(1.2,3.4)*r*f,vy:d?h*dn(1.1,2.3)*f:dn(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&fs.length<Zo.max+8){const i=Math.round(dn(34,56));fs.push({x:e,y:t-1,vx:dn(.15,.35)*r,vy:dn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function cj(e){e.lineCap="round";const t=[];for(let n=fs.length-1;n>=0;n--){const o=fs[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=dn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){fs.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=Sw(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(dn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+dn(-.5,.5),vy:o.vy*.5+dn(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=Sw(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)fs.length<Zo.max+12&&fs.push(n);e.globalAlpha=1}function rS(e){requestAnimationFrame(rS);const t=oj();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of tj){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&rj(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Zo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=ej(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;sj(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(ij(t,l,f,o.meche),aj(l,f,o.bout==="droite",o.meche))}cj(t)}function lj(){Ew||nj()||typeof requestAnimationFrame!="function"||(Ew=!0,requestAnimationFrame(rS))}function uj(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function sS(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function xM(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function fj(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function iS(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function dj(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:sS(r,i).trim(),boite:c,st:i})}return t}function t2(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:sS(n,i),boite:s,st:i}}function aS(e,t){if(typeof requestAnimationFrame!="function")return null;const n=dj(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:$,st:B}of n){M.font=xM(B),"letterSpacing"in M&&(M.letterSpacing=fj(B)),M.fillStyle=B.color;const _=M.measureText(T),F=parseFloat(B.fontSize)||16;M.fillText(T,$.left,iS(_,F,$.top,$.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let C=1/0,E=-1/0,k=1/0,P=-1/0;for(let T=0;T<d;T++)for(let $=0;$<f;$++)(x[(T*f+$)*4+3]??0)<=8||(A.push($),w.push(T),T<C&&(C=T),T>E&&(E=T),$<k&&(k=$),$>P&&(P=$));if(!A.length)return null;const S=uj(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:C,bas:E,gauche:k,droite:P,lignes:S}}function cS(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Hl=Ne.fil;function hj(e,t,n,o,r,s,i,a,c,l){const f=Hl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function pj(e){const t=Hl.effrite;return t.de+e/Math.max(1,Hl.points-1)*t.duree}function mj(e,t){const n=(t-1-e.tb)*q;if(n<0)return[];const o=[];for(let r=0;r<Hl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<pj(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function Pw(e){return e.manges.every(Boolean)}function lS(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*q/Hl.minceEn));return e.larg*(1+(Hl.mince-1)*n)}const uS=Math.PI*2;function vM(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function oa(e){return Math.abs(vM(e))}function kc(e){if(vM(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function MM(e){return Math.max(Ue.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function wM(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function gj(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&l.push(d,h),y>=0!=b>=0){const M=y/(y-b);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function fS(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function AM(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*uS;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function up(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function yj(e){return e_(Ue.pas)*e}function dS(e,t){return{parts:Math.max(Ue.partsMin.rond,Math.round(uS*e/t)),anneaux:Math.max(Ue.anneauxMin,Math.round(e/t))}}function bj(e,t,n,o){const{parts:r}=dS(n,o);return AM(e,t,n,Math.max(MM(n),3*r))}function hS(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Ue.bougeX*a:0,m=h%s?(i()-.5)*Ue.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function pS(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function xj(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const vj=1e-6;function Mj(e,t){const n=t.length/2,o=vM(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<vj)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const wj=1e-6,Aj=64;function Jy(e,t,n,o){const[r,s,i,a]=fS(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of hS(r,s,i,a,c,l,o)){const h=Mj(d,e);h.length&&oa(h)>wj&&f.push(h)}if(f.length>=n||c*l>=Aj)return f;c++,l++}}function Cj(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function Tw(e,t,n,o){if(xj(e))return Jy(e,t,n,o);const[r,s]=wM(e),i=Math.max(n,Math.round(Cj(e)/t)),a=Math.max(Ue.anneauxMin,Math.round(Math.sqrt(oa(e)/Math.PI)/t));return pS(r,s,e,i,a,o)}function Dw(e,t,n,o,r){const{parts:s,anneaux:i}=dS(n,o);return pS(e,t,bj(e,t,n,o),s,i,r)}function n2(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function kj(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||n2(e)&&!e.ar}function Lj(e){return n2(e)&&!!e.ar||e.t==="heart"}const CM=2;function fp(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function _d(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function qd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function Ej(e,t,n,o){return Sj(e,t,yj(n),o).map(kc)}function Sj(e,t,n,o){const r=e.y??0,s=Ue.partsMin;if(e.t==="dot"&&!e.ar)return Dw(e.x,r,(e.s??0)*.5,n,o);if(n2(e)&&!e.ar)return Tw(mS(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Os(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...hS(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??ge,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...Jy(f,n,s.forme,o),...Jy(d,n,s.forme,o)]}case"bomb":return Dw(e.x,r,_d(e),n,o);case"bombsq":{const i=qd(e),a=up(e.x-i,r-i,2*i,2*i,3,Ue.pointsCoin);return Tw(a,n,s.carre,o)}default:return[]}}function mS(e){return kc(gS(e))}function gS(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return AM(e.x,t,n*.5,MM(n*.5));case"square":return up(e.x-n/2,t-n/2,n,n,4,Ue.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return up(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Ue.pointsCoin)}default:return[]}}function Pj(e,t){const n=e.y??0;if(n2(e))return[gS(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Os(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=yS(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ge;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=_d(e);return[AM(e.x,n,o,MM(o))]}case"bombsq":{const o=qd(e);return[up(e.x-o,n-o,2*o,2*o,3,Ue.pointsCoin)]}default:return[]}}function yS(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const Rw=24,Tj=22,Wy=[12,21],bS=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${Wy.join(" ")}${bS.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function xS(e,t,n,o){const r=o/Rw,s=a=>t+(a[0]-Rw/2)*r,i=a=>n+(a[1]-Tj/2)*r;e.moveTo(s(Wy),i(Wy));for(const[a,c,l]of bS)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const kM=1.2;function Sf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Od(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(H.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function vS(e,t,n,o,r,s,i=Am.lavis,a=Li.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,Sf(r,i.centre)),f.addColorStop(.75,Sf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),xS(e,t,n,o),e.fill(),e.globalAlpha=l*s*Li.opacite,e.strokeStyle=Od(r,Li.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const Dj=(e,t,n)=>e+(t-e)*n,Rj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function No(e,t,n,o,r,s,i){const a=zo.duree/q*(.7+.6*r())*(o.sorte==="obstacle"?zo.obstacle:1),c=(r()-.5)*2*zo.ecart,l=zo.loin*s*(.4+.6*r()),f=(r()-.5)*2*zo.tourne,d=n*q/zo.grandit,h=i===void 0?1:zo.grain*Dj(zo.petit,1,Rj(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function MS(e){return!1}function wS(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**zo.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function Bj(e,t){return 0}function Bw(e,t){return 0}function ho(e){return e/se.ecranRef}const gi=Ue.obstacles;function Pi(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function Su(e,t){if(e.t==="couloir")return Os(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ge;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function AS(e,t,n){return Su(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function Fj(e,t){let n=1/0;for(const[o,r,s,i]of Su(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function Fw(e,t,n){let o=n?1/0:-1/0;for(const r of Su(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function $j(e,t,n){return Su(e,n).every(o=>o[2]<=t)}function js(){const e=Rs(Se,!1),t=N.origine,n=N.largeur||u.width,o=N.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Fv(n,o,{x:e.x+t.x,y:e.y+t.y})}}function Ud(e,t,n){return ac(e,t+e.ox,n+e.oy)}function ac(e,t,n){return Xk(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const Hy=3;let xh=null;function Ij(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(xh&&xh.cle===o)return xh.t;const r=Math.max(1,Math.ceil(n/Hy)),s=[];for(let a=0;a<=r;a++)s.push(Ud(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Ue.bordNoir*s.length)-1)];return xh={cle:o,t:i},i}function $w(){return u.gcPhase!=="montee"||u.gcT<Se?!1:u.gcT>=Ij(js())}function _j(e,t,n){const o=[];for(const[r,s,i,a]of Su(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/Hy)),p=Math.max(1,Math.ceil((d-l)/Hy));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function qj(e,t){let n=1/0;for(const[r,s,i,a]of Su(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=ze.proche*d_(n-$v(t.H),t.dmax);return y_(o)}function Oj(e,t,n=u.gcT,o=!1,r=0){const s=qj(e,t);if(s>n+r)return s;const i=_j(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=Ud(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function cl(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:Pi(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Pi(e):Pi(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function CS(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),Z()?cl(e,"palit",o,o,n):kj(e)?cl(e,"fendu",o,-1,n):Lj(e)&&!(e.t==="heart"&&e.rare)?cl(e,"entier",o,-1,n):cl(e,"palit",o,o,n)}function kS(e){if((e.t==="bomb"||e.t==="bombsq")&&fp(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function Uj(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||kS(o),!o.gc)){if(!AS(o,e,t)){o.dead=!0;continue}o.gc=CS(o,n,!1)}}function Nj(e,t,n){kS(e),t.x0=e.x,t.y0=Pi(e);for(const o of Ej(e,u.height,ho(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function LS(){return 1-(1-Qs())*Ss()}function Yy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function Qj(e){return e.t==="gate"?(e.flash??0)>0?Wa:nt:H}function Xy(e,t){const n=Rs(u.gcT,!1);return n.r>gi.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-gi.margeSphere}function ES(e,t,n,o,r,s,i=0){const a=u.height,c=SS(t,-o,-r),l=i?c:gj(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=wM(l),h=LS();return u.gcPremier.pieces.push({sorte:"eclat",p:No(f+N.origine.x,d+N.origine.y,n,{sorte:"obstacle"},s,ho(a),oa(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:Ne.elan*o,encre:Yy(Qj(e),h),terne:Yy(nt,h),trait:i}),!0}function jj(e,t,n,o,r){const s=LS(),i=Yy(Lu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:No(n+N.origine.x,o+N.origine.y,t,{sorte:"obstacle"},r,ho(u.height)),rang:-1,larg:(e.s??0)*kM,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Li.large})}function Gj(e){const[t,n,o,r]=fS(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function SS(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function zj(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=js();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=cl(c,"palit",t,t);else if(AS(c,n,o)&&$j(c,n,o))c.gc=CS(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-Pi(c);if(l.px=c.x,l.py=Pi(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!Hr(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=Oj(c,a,t,!m,m?Ue.fleches/q:0);m?g-t<=Ue.fleches/q&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(Ue.fleches/q)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=Fw(c,o,l.sorte==="entier"),p=s&&(Fj(c,o)<gi.pres||f>0&&h<gi.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*q>=Ne.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*q>=gi.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&Nj(c,l,e);const m=c.x-l.x0,g=Pi(c)-l.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const A=SS(M.poly,m,g),[w,C]=wM(A);if(M.tb===1/0&&t>=l.tb&&(b||Ud(a,w,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(Xy(w,C))M.avale=t;else{const E=ES(c,A,t,f,d,e);M.cache=E?t+Ne.relais:t}}!(M.avale>=0&&(t-M.avale)*q>=gi.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!Vj(c,l,t,f,d,e)&&f>0&&Fw(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||Hr(c))&&(c.flash=(c.flash??0)-1)}function Vj(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*kM/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(Xy(e.x,i)?t.avale=n:(jj(e,n,e.x-o,i-r,s),t.cache=n+Ne.relais),!0)}const a=mS(e);return Gj(a)?(Xy(e.x,i)?t.avale=n:(ES(e,a,n,o,r,s,e.ar?CM:0),t.cache=n+Ne.relais),!0):!1}function Jj(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=cl(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function Wj(){for(const e of u.obs)e.gc&&(Hr(e)?e.dead=!0:delete e.gc)}function Hj(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function LM(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*q/gi.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*q/Ne.palit)):1}function Yj(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*q/gi.avale))}function PS(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Ue.fleches/q,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const Pf=(e,t,n)=>Math.max(t,Math.min(n,e)),ll=(e,t,n)=>e+(t-e)*n,EM=e=>{const t=Pf(e,0,1);return t*t*(3-2*t)},Xj=Math.PI*2,Kh=6,_a=.001,Tf=.999,Kj=Se,Pl=Lt(bc),TS=Lt(Dn)+ft.reforme/q,Zj=Math.ceil(Dn+ft.reforme/q);function Ky(e,t=!1){return 0}function eG(e){const t=Lt(e);return t<Pl?t>=fr()?1:0:(1-Pf((t-Pl)/(TS-Pl),0,1))**2}function Iw(e,t=!1){return t?0:e>=bc?1:0}function DS(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const RS=(()=>{const{x0:e,x1:t,y0:n,y1:o}=ft.boite,r=ft.pas,{queue:s,bec:i}=ft.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=Pf((d-s)/(i-s),0,1),m=Pf(ft.hasard*V(Kh,l,f,0)+(1-ft.hasard)*p,.001,.999),g=DS(Kj,bc,b=>eG(b)>=m),y=Pl+(1-Math.sqrt(m))*(TS-Pl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=Gi,tr:y,an:Xj*V(Kh,l,f,1),loin:ft.loin+ft.plusLoin*V(Kh,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of RS){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function tG(e){return[]}const BS=[0,1].map(e=>{const t=ft.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:ft.oeilDe+ft.oeilEn*V(Kh,100+e,o,r)});return n});function SM(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const yi=2/ft.oeil;function nG(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Gi,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function oG(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function rG(e,t=!1){return[]}function PM(e){const t=_o(e).effondrement;return EM((t-Ue.zephyr.rouleDe-ft.detacheApres)/ft.detacheEn)}function sG(e){const t=ft.rentre/q;return EM((Lt(e)-(Pl-t))/t)}const Zy=DS(es,bc,e=>PM(e)>0);function iG(e,t){const n=bc-Zy+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=bM(Zy+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function aG(e,t){const n=Pf(t-Zy,0,e.long.length-1);return e.long[Math.floor(n)]}function cG(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:ll(e.xs[r],e.xs[s],i),y:ll(e.ys[r],e.ys[s],i)}}const o2=e=>3.5*(1+.75*e);function lG(e,t,n,o){const r=PM(e),s=sG(e);if(r<=.01||s>=Tf)return null;const i=aG(o,e),a=Gi*t.echelle,c=o2(t.peur)*t.echelle,l=ft.chevauche,f=1-EM(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=cG(o,m),[y,b]=n[h];return{x:ll(ll(g.x,y,f),t.x,s),y:ll(ll(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function _w(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const FS=2*De.aller+De.tenue,uG=Math.max(FS,De.retard+1);function fG(e){return e<0||e>=FS?0:e<De.aller?_w(e/De.aller):e<De.aller+De.tenue?1:1-_w((e-De.aller-De.tenue)/De.aller)}function dG(e){const t=Math.hypot(1,De.haut);return[e*De.portee/t,-.35*De.portee/t]}function dp(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=fG(s),[a,c]=dG(r);return[e+(a-e)*i,t+(c-t)*i]}function $S(e){return e<0?Oi:ku}const hG=9;function pG(e){u.smoke.push({x:u.birdX+e*hG,y:u.birdY-2,vx:e*De.elan,vy:-1.6*De.monte,life:De.vie,maxLife:De.vie,r0:De.taille,a:De.encre,derive:De.emporte,gonfle:De.taille*De.gonfle,pouvoir:e})}function qw(e,t){return e<0?-1:(e===De.retard&&pG(t),e+1>=uG?-1:e+1)}function mG(){if(u.apercu)return;const e=Gv()||X1(u.pretBleu,u.slowGauge,u.slowActive),t=zv()||X1(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:qw(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:qw(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function TM(){return u.gcPhase==="montee"&&u.gcT>=Se}const Df=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),eb=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function IS(){return 1-(1-Qs())*Ss()}function _S(e,t,n,o,r,s,i,a){const c=o/2,l=kc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:No(t+N.origine.x,n+N.origine.y,r,{sorte:"vol"},a,ho(u.height),oa(l)),poly:l,v:0,encre:s,terne:i})}function Ow(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const Uw=new Map;function qS(e){const t=Uw.get(e);if(t)return t;const n=Qh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;Ow(c,l,e,n*.75)&&r.push({x:c,y:l,encre:Ow(c,l,e)})}const s={pas:n,c:r};return Uw.set(e,s),s}function gG(e,t,n=u.gcT,o=js(),r=Math.random){const{pas:s,c:i}=qS(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=Z(),f=Df(qi),d=eb(Df(nt),IS());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;Ud(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&_S(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function OS(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Ne.relais}function yG(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!OS(e,n,t))return!1;return!0}function bG(e){return e.porte?Df(Wa):e.pouvoir!==void 0?Df($S(e.pouvoir)):Cv(e.glycine??0)}function xG(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Qh.fil!==0)return;const s=t.fil!==void 0?zM(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=bG(t),a=t.pouvoir!==void 0||!!t.porte;_S(e,t.x,t.y,Math.max(Qh.grainMin,Math.min(Qh.grainMax,s)),n,a?i:eb(i,o),eb(Df(nt),o),r)}let Yu=new Uint8Array(64);function vG(e,t=u.gcT,n=js(),o=Math.random){const r=u.smoke;if(!r.length)return;Yu.length<r.length&&(Yu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=Ud(n,d.x,d.y)<=t?1:0;Yu[f]=h,s+=h}if(!s)return;const i=Z(),a=IS(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Yu[f]===1;if(h&&!i&&xG(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>Yu[d]!==1)}const MG=F0.bouchee/q;function wG(e=Math.random){u.gcPremier=bv(),u.gcPremier.heuresEclats=n$(e),u.gcPremier.bandeau=o$(vL(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,Mv,e),AG(u.gcPremier)}function AG(e){const t=js(),n=Gs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=ac(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>q1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=wd(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(t2(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Md(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,ac(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>q1?1/0:l}}function US(){u.gcPremier=bv()}function CG(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?kG(t,n,e):u.gcPhase==="effondrement"&&OG(t,n,e),u.gcPhase==="montee"&&QG(t),BG(t,n),TM()&&vG(t,n),NG(t,n),FG(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of mj(s,n))DG(t,s,a,i,n,e)}t.fils.some(Pw)&&(t.fils=t.fils.filter(s=>!Pw(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+MG>=n&&(o[r++]=i)}o.length=r}function kG(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=PG(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Yl(e,s)||tb(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Yl(e,s)&&wd(s)&&tb(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&Nw(e,t,n,"tawFerveur")}else Nw(e,t,n,"tawPauseBtn")}LG(e,t,n),EG(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&QS(e,t,o);for(const o of e.heuresEclats)o===t&&RG(e,t,n)}function LG(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=wd(i),f=l?t2(l.n,l.i)?.boite:null,d=Gs();c=f&&f.width>0?ac(js(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Yl(e,i)&&tb(e,t,n,i)}}}function EG(e,t,n){if(e.heuresCoeurs.size)for(const o of VC(Math.max(0,u.lives),DM(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Md(o)?.getBoundingClientRect(),i=Gs();r=s&&s.width>0?ac(js(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&NS(e,t,n,o)}}function Nw(e,t,n,o){const r={sorte:"case",id:o};if(!Yl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of zS(r,Gs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:No(i,a,t,{sorte:"bandeau"},n,ho(u.height))})}}}function Gs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function SG(){return ta(u.gcT,!1)}function DM(e){const t=new Set(Pq());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function PG(e,t,n){const o=VC(Math.max(0,u.lives),DM(e));return o.length?(NS(e,t,n,o[0]),!0):!1}function NS(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Md(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Gs();e.pieces.push({sorte:"coeur",p:No(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,ho(u.height)),rang:o,larg:s.width,couleur:VS(getComputedStyle(r).color)??Lu})}function tb(e,t,n,o){const r=wd(o);e.aCacher.push({piece:o,des:t});const s=r?t2(r.n,r.i):null;if(!s)return;const i=Gs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:No(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,ho(u.height)),ch:s.ch,police:xM(s.st),couleur:Rf(zi(s.st.color)??co(H)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function QS(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<Ne.fil.vide)return;const f=Gs(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(hj(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,SG(),ho(N.hauteur),n==="bleue"?Oi:ku,N.largeur>0?TG(js()):void 0))}const TG=e=>(t,n)=>Math.min(q1,ac(e,t,n));function DG(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=lS(t,r)*Ne.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:No(a,c,r,{sorte:"cadre"},s,t.s,oa(b)),poly:kc(b),v:0,encre:zi(t.couleur)??co(t.couleur),terne:co(nt)})}function Qw(e,t){return Hr(e)||!!e.gc&&t>=e.gc.tb}function RG(e,t,n){const o=Ne.eclats,r=ge/o.mur,s=o.bout*r,i=ho(u.height),a=[],c=x=>x>o.marge&&x<u.width-o.marge;for(const x of u.obs)if(!(x.t!=="couloir"||x.dead||Ps(x)||Qw(x,t)))for(const A of Os(x,u.height)){const[w,C,E,k]=A.rect;(c(w)||c(E))&&k-C>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of u.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||Ps(x)||x.bouncy||x.libre||Qw(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[x,A,w,C]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,C-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*Ql(f.x)-(f.vx0??0))*u.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=_d(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=qd(f),w=Math.floor(n()*4),C=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:C),h=x+(w===2?-A:w===3?A:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=kc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Qs();e.pieces.push({sorte:"eclat",p:No(y+N.origine.x,b+N.origine.y,t,{sorte:"bordDeMur"},n,i,oa(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Ne.elan*m,encre:Tl(co(H),M),terne:Tl(co(nt),M)})}function BG(e,t){const n=tG();if(TM()&&ft.actif,!n.length||Z())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const k=bM(t,{x:u.birdX,y:u.birdY},rM(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=Tu(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=nG(a,c.queue),g=Ss(),y=1-(1-Qs())*g,b=Tl(co(H),y),M=Tl(co(nt),y),x=zi(Nl(Bs(),g))??co(H),A=Rf(Tl(x,y)),w=ho(u.height),C=(k,P)=>{const S=k*h,T=P*p;return[r+S*f-T*d,s+S*d+T*f]},E=k=>{if(!oG(k.x,k.y,m))return;const[P,S]=C(k.x,k.y),T=P+N.origine.x,$=S+N.origine.y,B=k.s*i/2,_=kc([-B,-B,B,-B,B,B,-B,B]);let F=0;const R=()=>V(6,k.i,50,F++);e.pieces.push({sorte:"miette",p:No(T,$,t,{sorte:"zephyr"},R,w,oa(_)),poly:_,encre:b,terne:M,lisere:A})};for(const k of n)e.noirZephyr.has(k.i)||E(k)}function FG(e,t,n){const o=jS(t);if(!(!o||Z()))for(const r of o.segs)r.vole&&r.tb===t&&IG(e,t,n,r,o)}function jS(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Cl-1)return null;const n=u.gcCadre,o=N.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=GS(n,e)}function $G(){if(u.gcPhase!=="retour"||Z())return null;const e=u.gcCadre,t=N.origine;if(e&&e.taille.W===u.width&&e.taille.H===u.height&&e.taille.coinX===t.x&&e.taille.coinY===t.y)return e;const n=D("taw"),o=n?.querySelector(".g-cadre")??null,r=!e&&!!n?.classList.contains("cadre-casse");r&&(o?.style.setProperty("transition","none"),n.classList.remove("cadre-casse"));try{return u.gcCadre=GS(e,u.gcT)}finally{r&&(n.classList.add("cadre-casse"),o?.style.removeProperty("transition"))}}function GS(e,t){const n=N.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:I_),c=e?.encre??(s&&zi(s.borderTopColor))??co(H),l=Tl(co(nt),Qs()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Gs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=__(m,Math.max(0,p-a/2),Ne.cadre.pas),y=js();d=O_(g,(b,M)=>ac(y,b,M),Cl,iL),e&&(d=U_(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function IG(e,t,n,o,r){const s=kc(N_(o,r.largeur));e.pieces.push({sorte:"eclat",p:No((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,ho(u.height),oa(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function _G(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Yl(e,t){return Sq(t)||e.aCacher.some(n=>_G(n.piece,t))}function jw(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function Gw(e,t,n){const o=t2(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:xM(o.st),couleur:Rf(zi(o.st.color)??co(H)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function zS(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=wd(e),o=n?Gw(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Md(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...jw(o,t),rang:e.rang,larg:o.width,couleur:VS(getComputedStyle(n).color)??Lu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=Gw(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...jw(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:Rf(zi(r.borderTopColor)??co(H)),barres:Rf(zi(r.color)??co(H))}]}default:return[]}}function qG(e=Math.random){_m();const t=u.gcPremier,n=Gs(),o=[],r=d=>{if(Yl(t,d))return;const h=zS(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=vL();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=Ue.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:es+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*se.effondrement/q),fait:!1}))}function OG(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||QS(e,t,r.cote);continue}if(!Yl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:No(i,a,t,{sorte:"bandeau"},n,ho(u.height))})}}}}function UG(){for(const e of u.gcPremier.restes)e.fait=!0}function NG(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Ne.relais?!0:(Ry(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function QG(e){const t=Math.max(0,u.lives);for(const n of DM(e))n>=t&&jG(e,n,!1)}function jG(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):Tq(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function zi(e){return oS(e)}function VS(e){const t=zi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function co(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Tl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function Rf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const JS=["montee","effondrement","entree","tube","choix","retour"],rr=e=>JS.indexOf(e),GG=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function zG(){if(!Us()){if(u.gcOuverture>=0){++u.gcOuverture>=gE&&JG();return}!u.gcGarde&&O1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&wc()),u.flightFrames>=u.gcA&&!xv(u)&&VG()}}function VG(){Us()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&wc())}function JG(){Us()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=JE(Math.floor(S1("tube")()*2**32)),u.gcTube=r2(),u.gcTube.avance=HS(es),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,wG(),wc())}function r2(){const e=u.gcEssais??(u.gcEssais=JE(Math.floor(S1("tube")()*4294967296)));let n=Cw(e,o=>O5(o,z1.actif,Wr.duree));if(Xl()==="retenir"){const o=n.chemin;n=Cw({graine:(e.graine^1540483477)>>>0},r=>O5(r,z1.actif,Wr.duree,o))}return KE(Xl())||gv(n),n}function RM(){const e=u.gcTube;return u.gcChoix?u.gcChoix:!e?.arret||!u.gcEssais||!Zm(Xl())?null:(mg?.tube!==e&&(mg={tube:e,ch:CE(HE(e,u.gcEssais),!0)}),mg.ch)}let mg=null;function Xl(){return u.gcQuestion?.mode??null}function BM(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=GQ(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&hB(r.mode),n.attend=!1,r.mode==="retenir"){const s=r2();jF(n,s),s.attend=!1,u.gcTube=s}else KE(r.mode)||gv(n)}const WG={effondrement:es,entree:tL,tube:Dn};function HG(e){u.gcPhase=e;const t=WG[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{Uj(),qG(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&Im(),u.relic&&u.relic.trem===void 0&&wc(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,Sv(.4));break}case"entree":Jj(),UG();for(const n of GG)Ry({sorte:"case",id:n});Ry({sorte:"nom"});break;case"tube":{US(),Hj();const n=u.gcTube??(u.gcTube=r2());if(Em(n,0),n.peur=Ue.zephyr.peurTube,u.gcQuestion=null,!Z()){const o={x:u.birdX,y:u.birdY};JF(n,tS(o,rM(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&Zm(Xl())&&(u.gcChoix=CE(HE(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,Sm(),u.birdX=u.width*Te.ricochets.arrivee,Nv(),D("tawStick")?.classList.add("on");break}}function WS(e){const t=D("taw");if(!t||t.classList.contains("cadre-casse")===e)return;if(e){t.classList.add("cadre-casse");return}const n=t.querySelector(".g-cadre");n?.style.setProperty("transition","none"),t.classList.remove("cadre-casse"),n&&(getComputedStyle(n).borderTopColor,n.style.removeProperty("transition"))}function nb(){u.gcPhase==="retour"&&$G(),WS(cq(u,Z()))}function YG(){WS(!1)}function ul(e){for(;rr(u.gcPhase)<rr(e);)HG(JS[rr(u.gcPhase)+1])}function XG(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*q;return Er(e)?Km(e,Z())?mM(e)>=wQ:t>=Math.max(oe.encre+Ds/1e3,KG):Z()?t>=Oo.disperse:e.verdict>=ZG}const KG=IN($N(DE)),ZG=Ny;function zw(e){const t=u.gcEssais;if(!t)return;e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,t.cartes=e?u.gcChoix:null,u.gcChoix=null,u.gcPhase="tube";const n=u.gcTube;u.gcTube=r2(),n&&(t.ciel=uN(t.ciel,n,u.gcTube)),t.avance=u.gcTube.avance,Id(t,u.gcT,Z())>=0&&(u.gcTube.retenue=0),D("tawStick")?.classList.add("on")}function ez(){s2();const e=pC*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const tz=es;function HS(e){return(Lt(e)+1-Lt(Dn))*I.vitesse*q}function nz(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>tz||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function oz(){const e=u.gcChoix;if(Zm(Xl())&&(!e||!Er(e)))return;const t=oe.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function rz(e){if(!Us())return;u.gcT++,nz(),rr(u.gcPhase)<rr("tube")&&(ul(B_(u.gcT).phase),CG(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(Em(u.gcTube,HS(u.gcT)),u.gcTube.peur=xf(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")){const n=u.gcEssais;let o;t.chute>=0&&t.chute+1>=I.chute?zw(!1):(o=Id(n,u.gcT,Z()))>=0?LQ(o)&&Q5(t,0):(n?.cartes&&(n.cartes=null),Q5(t,e),t.sortie>=0&&ul("choix"),!Zm(Xl())&&t.sortie*q>=SC&&ul("retour"),u.gcChoix&&sQ(u.gcChoix),XG()&&(Er(u.gcChoix)?ul("retour"):zw(!0)))}if(u.gcPhase==="retour"){const n=W1();if(++u.gcRetour,!n&&W1()&&(oz(),u.invulnTimer=Math.max(u.invulnTimer,Te.repit)),u.gcRetour>=V_){ez();return}}nb()}function sz(e){if(!(!Us()||rr(u.gcPhase)>=rr(e))){if(e==="choix"){ul("tube"),nb(),BM("deux",!1),e$(u.gcTube);return}ul(e),jS(),nb()}}const iz=6;function vle(){!Us()||rr(u.gcPhase)>rr("tube")||(rr(u.gcPhase)<rr("tube")&&sz("tube"),BM("deux",!1),ZF(u.gcTube,iz))}function s2(){Wj(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,US(),Nv(),wL(null),D("tawStick")?.style.removeProperty("opacity"),YG();for(const e of ob)e()}const ob=[];function Pu(e){ob.includes(e)||ob.push(e)}const az=5e3,cz={sx:0,sy:0,rs:0,mx:0,my:0,rl:0};let Zh="",e1=null,N0=null,sr=null,hp=1/0,Vw=!1;const Xu=new Float32Array(8);function gg(){sr&&(sr.width=0),sr=null,N0=null,e1=null,Zh="",hp=1/0}function lz(e,t){const n=document.createElement("canvas"),o=Math.min(window.devicePixelRatio||1,2);n.width=Math.max(1,Math.ceil(e*o)),n.height=Math.max(1,Math.ceil(t*o));const r=n.getContext("2d");return r?(r.setTransform(o,0,0,o,0,0),pE(r,e,t),n):null}function uz(e){const t=N0,{i0:n,i1:o}=Zk(t,e,hp);if(hp=e,o<=n||!sr)return;const r=sr.getContext("2d");if(r){r.save(),r.globalAlpha=1,r.globalCompositeOperation="destination-out",r.fillStyle="#000",r.strokeStyle="#000",r.beginPath();for(let s=n;s<o;s++){Iv(t,t.ordre[s],Xu),r.moveTo(Xu[0],Xu[1]);for(let i=2;i<8;i+=2)r.lineTo(Xu[i],Xu[i+1]);r.closePath()}r.fill(),r.lineWidth=1,r.stroke(),r.restore()}}function fz(e,t,n){Vw||(Pu(gg),Vw=!0);const o=Uo();if(u.gcPhase!=="retour"||n||qv(o))return Zh&&gg(),!1;const r=`${e}x${t}`;if(r!==Zh&&(gg(),Zh=r),sr??=lz(e,t),!sr)return!1;if(!N0){e1??=Kk(e,t,ta(Se),cz,0,az);const s=o>=Vn.monde[0];for(let i=e1.next();;i=e1.next()){if(i.done){N0=i.value;break}if(!s)break}}if(N0){const s=Mc(o);s<hp&&uz(s)}return!0}function dz(e,t,n){sr&&e.drawImage(sr,0,0,sr.width,sr.height,0,0,t,n)}const Jw=Math.PI*2,hz=(e,t,n)=>Math.max(t,Math.min(n,e)),$c=e=>{const t=hz(e,0,1);return t*t*(3-2*t)},vh=se.montee+se.effondrement+se.entree;function pz(e,t=!1){const n=Lt(e)*q,o=se.montee,r=_o(e).montee,s=R_(e),i=n>=0&&n<vh,a=1-$c((n-Bc.b)/Math.max(.05,vh-Bc.b)),c=$c((n-o)/Math.max(.1,Bc.milieu-o)),l=(.25*$c((r-.3)/.7)+.75*c)*a,f=i?bt.noircit*(1-sL(e)):0,d=i?bt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,bt.ondule/3),p=vh-bt.tourDuree,m=(n-p)/bt.tourDuree,g=m>0&&m<1&&bt.tours>0,y=se.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:bt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:bt.allonge*$c((n-(Bc.milieu-y))/y)*(1-$c((n-Bc.milieu)/Math.max(.1,vh-Bc.milieu))),angle:g?bt.tours*Jw*$c(m):0,vit:g?bt.tours*Jw*6*m*(1-m)/bt.tourDuree:0}}function mz(e,t,n,o,r=bt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function gz(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}const yz=Math.PI*2,Ic=Re.fondRgb.join(","),bz=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function FM(e=u,t=Z()){if(!bz(e))return null;const n=pz(e.gcT,t),o=Uk(),r=Math.max(0,Math.min(1,(n.t-se.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const pp={copie:0,pose:0,appels:0};function i2(e,t,n){pp.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),pp.appels++}const Ww=new WeakMap;function YS(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=Ww.get(t);n||(n=document.createElement("canvas"),Ww.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),pp.copie+=n.width*n.height,n):null}function XS(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const KS=()=>(N.hauteur||375)/se.ecranRef;function ZS(e,t,n,o,r,s,i){const a=KS();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=YS(e);if(!c)return;const l=c.height/n,f=N.hauteur||n,d=s.ondule*a,h=mz(f,o.y+r,d,s.t,d<bt.onduleFine?bt.bandes/2:bt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),XS(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*l,M=Math.min(c.height-b,(y-g)*l+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/l),i2(e.canvas,c.width,M))}e.restore()}const Hw=new WeakMap;function e9(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=Hw.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},Hw.set(s,i));const a=Math.max(1,Math.round(s.width*bt.traineReduite)),c=Math.max(1,Math.round(s.height*bt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),XS(l,o.x,o.y,-r.vit*.025,1+r.allonge/bt.echos),l.globalAlpha=.24*(1-1/(bt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=bt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),pp.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),i2(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function Yw(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function xz(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=KS();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${Ic},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${Ic},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${Ic},0)`),e.fillStyle=a,Yw(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${Ic},${i})`),c.addColorStop(.6,`rgba(${Ic},${.6*i})`),c.addColorStop(1,`rgba(${Ic},0)`),e.fillStyle=c,Yw(e,t,n,o,a)}}function vz(e,t,n,o,r){!o||!r||o.r<=0||(ZS(e,t,n,o,0,r,!1),e9(e,t,n,o,r))}function Mz(e,t,n){const o=FM();if(!o||!Uk().surLeVol)return;const r=ta();if(r.r<=0)return;const s=N.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,ZS(e,t,n,i,s.y,o,!0),e9(e,t,n,i,o),e.restore()}let p0=!1;function wz(){return p0}function Az(e=document.body){const t=FM(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-yz*bt.tours)<1e-4){p0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),p0=!1);return}const o=ta(),r=N.largeur,s=N.hauteur,i=gz(n,o.x,o.y,r,s);p0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,p0=!0}let rb=null,t1=null;function Xw(){rb=null,t1=null}const Cz=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function kz(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return t1&&Xw(),null;const s=u.gcDefile;t1!==s&&(Xw(),t1=s);const i=u.gcT,a=n();rb??={d0:t-iE(s,i),s0:e/fw};const c=rb,l=e/fw,f=Array.from({length:op},(h,p)=>tN(p,i,c,s,a)*l),d=i>=Kv(op-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-Cz(ZU(p,i)):1)}}const sb=Math.PI*2,n1=()=>(N.hauteur||se.ecranRef)/se.ecranRef;function t9(e){const t=ta(0,e);return{x:t.x,y:t.y}}function Lz(e,t){const n=N.largeur,o=N.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function $M(e){if(e)return null;const t=SN(u);if(t<0||!N.largeur||!N.hauteur)return null;const n=t9(e),o=Lz(n.x,n.y),r=TN(t,o,n1());return r?{o:r,x:n.x,y:n.y,anneaux:DN(r,o)}:null}function yg(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const Kw=new WeakMap;function Ez(e){let t=Kw.get(e);return t||(t=document.createElement("canvas"),Kw.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function n9(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,sb),o>0&&e.arc(t,n,o,0,sb,!0)}function Zw(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),n9(e,r,s,a,l),e.clip();for(const[x,A,w,C]of c){const E=Math.max(x,g),k=Math.max(A,y),P=Math.min(w,b),S=Math.min(C,M);if(P-E<.5||S-k<.5)continue;const T=r+(E-r)/h,$=s+(k-s)/h;e.drawImage(t,T*p,$*m,(P-E)/h*p,(S-k)/h*m,E,k,P-E,S-k),i2(e.canvas,(P-E)*p,(S-k)*m)}e.restore()}function o9(e,t,n,o,r,s,i){if(!s.length)return;const a=YS(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];Zw(e,a,t,n,o,r,g,0,yg(o,r,g.a,g.b,t,n))}e.restore();return}const c=Ez(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=yg(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)Zw(c,a,t,n,o,r,m,m.a,yg(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",n9(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),i2(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function Sz(e,t,n,o){const r=St.point,s=BN(u,n1(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,sb);const i=Math.min(1,s.coeur/(r.coeur*n1()));e.lineWidth=2*r.contour*n1()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function Pz(e,t,n,o=Z()){if(u.gcOuverture<0)return;const r=$M(o);r&&o9(e,t,n,r.x,r.y,r.anneaux,!1)}function Tz(e,t,n){if(u.gcOuverture<0)return;const o=$M(Z());if(!o)return;const r=N.origine;o9(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const Dz="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",Q0=new Map;function eA(){for(const e of Q0.keys())e.style.removeProperty("translate");Q0.clear()}function Rz(){const e=u.gcOuverture>=0?$M(Z()):null,t=e?D("lavisFond"):null;if(!e||!t){Q0.size&&eA();return}const n=t.getBoundingClientRect();for(const o of uo(Dz)){let r=Q0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},Q0.set(o,r),Pu(eA)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?Xh(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function Bz(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=Z(),n=t9(t);Sz(e,n.x-N.origine.x,n.y-N.origine.y,t)}const Fz=60,$z=5e3;let IM="",ib=null,Xc=null,_r=null,st=null,_M=null,Bf=null,qM="",Kl=-1/0,ab=-1/0,qa=null,Ff=!1,tA=0,nA=0,oA=!1;const Eo=[],fl=[];function cb(){st&&(st.width=0),st=null,_M=null,Bf=null,qM="",_r=null,Xc=null,IM="",ib=null,Kl=-1/0,ab=-1/0,qa=null,Eo.length=0,fl.length=0}const Iz=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function _z(){return Iz()&&u.gcT>=Se-Fz?!0:(IM&&cb(),!1)}const qz=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function r9(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function rA(e,t,n){st||(st=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);st.width=Math.max(1,Math.ceil(e*o)),st.height=Math.max(1,Math.ceil(t*o));const r=st.getContext("2d");if(!r){st=null;return}r.setTransform(o,0,0,o,0,0),_M=n.peindre(r),Bf=n.teinte,qM=r9(Bf(e/2,t/2)),_r&&E_(_r,n.astres),Kl=Se-1,Eo.length=0,fl.length=0}const ln=new Float32Array(8),Oz={sx:0,sy:0,rs:0,mx:0,my:0,rl:0};function Uz(e,t){const n=_r,{i0:o,i1:r}=Zk(n,Kl,e);if(Kl=e,r<=o||!st)return;const s=st.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=ho(t);for(let a=o;a<r;a++){const c=n.ordre[a];Iv(n,c,ln),s.moveTo(ln[0],ln[1]);for(let y=2;y<8;y+=2)s.lineTo(ln[y],ln[y+1]);if(s.closePath(),!n.envol[c])continue;A_(n,c,ln);const l=(ln[0]+ln[2]+ln[4]+ln[6])/4,f=(ln[1]+ln[3]+ln[5]+ln[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=ln[y]-l,h[y+1]=ln[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=No(l,f,d,{sorte:"ciel"},ur(C_(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||Eo.push({p:m,poly:h,couleur:r9(Bf?Bf(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function Nz(e){let t=0;for(const r of Eo)r.fin>e?Eo[t++]=r:fl.push(r.p);Eo.length=t;const n=F0.bouchee/q;let o=0;for(const r of fl)r.tb+r.T>e-n&&(fl[o++]=r);fl.length=o}function Qz(e,t,n,o){oA||(Pu(cb),oA=!0);const r=u.gcT;if((ib!==u.gcDefile||e!==tA||t!==nA)&&(cb(),ib=u.gcDefile,tA=e,nA=t,IM=`${e}x${t}`),!_r){if(Xc||(Xc=Kk(e,t,ta(Se),Oz,_k(ze.envol*ze.densite),$z)),r>=Se){for(let i=Xc.next();;i=Xc.next())if(i.done){_r=i.value;break}}else if(r!==ab){ab=r;const i=Xc.next();i.done&&(_r=i.value)}}return qa=r,Ff=o,r<Se||!_r?{pouls:0,peint:!1}:r>fr()&&!Eo.length?(st&&(st.width=0),st=null,{pouls:Bw(),peint:!0}):((!st&&r<=fr()||st&&r<Kl)&&rA(e,t,n()),!o&&st&&r>Kl&&Uz(Math.min(r,fr()),t),Nz(r),{pouls:Bw(),peint:!0})}const jz=[...ks.echos,[0,zo.opacite]],Gz={x:0,y:0,e:0,rot:0,u:0,vers:0},_c=new Map;function zz(e,t,n,o,r){const s=o.e*(1+ks.etire*o.u*o.u)*n,i=o.e*(1-ks.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function sA(e,t,n,o){const r=qa;let s=0;for(const i of t){if(o&&(r-i.p.tb<ks.echoDes*i.p.T||!MS(i.p)))continue;const a=wS(i.p,r-o*i.p.T,n.x,n.y,Gz);a&&(s||e.beginPath(),zz(e,i.poly,1,a,0),s++)}return s>0}function iA(){return!Ff&&st?st:null}function Vz(e,t,n,o){const r=qa??u.gcT;if(pE(e,t,n),st){const s=e.globalAlpha;Ff&&(e.globalAlpha=s*(1-qz((r-Se)/(fr()-Se)))),e.drawImage(st,0,0,st.width,st.height,0,0,t,n),e.globalAlpha=s}return o&&!Ff&&Eo.length&&Jz(e,o),_M}function Jz(e,t){for(const s of _c.values())s.length=0;for(const s of Eo){let i=_c.get(s.couleur);i||(i=[],_c.set(s.couleur,i)),i.push(s)}for(const[s,i]of _c)i.length||_c.delete(s);const n=qM||Eo[Eo.length>>1].couleur,o=e.globalAlpha,r=t_();for(const[s,i]of jz)if(!(s&&!r)){if(e.globalAlpha=o*i,s){sA(e,Eo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of _c)sA(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function Wz(){return!_r||qa===null?null:Ff?qa>=fr():L_(_r,qa)}const Hz={x:0,y:0,e:0,rot:0,u:0,vers:0},$f=[...ks.echos,[0,zo.opacite]],aA=new WeakMap;function Yz(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(F0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=Bj(s.p))}return Math.min(F0.poulsMax,e+o*F0.pouls)}function Xz(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)iV(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*q/Ne.palit;i<=0||(e.globalAlpha=i,bg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){eV();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-vc((r-s.p.tb)*q/Ne.efface);if(i<=0)continue;e.globalAlpha=i,bg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}MS(s.p);for(let i=0;i<$f.length;i++){const[a,c]=$f[i];if(a)continue;const l=wS(s.p,r-a*s.p.T,t.x,t.y,Hz);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){tV(i,a>0,s,l,f);continue}e.globalAlpha=c,bg(e,s,l,f)}}nV(e)}e.restore()}function Kz(e,t){const n=u.gcCadre,o=u.gcPhase;if(o==="retour"){if(!n||t||qv(Uo())||!Zz(n))return;cA(e,n,-1/0,!1,1);return}const r=u.gcT;if(!n||!n.segs.length||r<Cl||o!=="montee"&&o!=="effondrement"&&o!=="entree")return;const s=t?1-vc((r-Cl)/(iL-Cl)):1;cA(e,n,r,t,s)}function Zz(e){const t=N.origine;return e.taille.W===u.width&&e.taille.H===u.height&&e.taille.coinX===t.x&&e.taille.coinY===t.y}function cA(e,t,n,o,r){if(r<=0)return;let s=0,i=!1;for(const a of t.segs){if(!o&&a.tb<=n){i=!1;continue}s||e.beginPath(),i||e.moveTo(a.x0,a.y0),a.arc?e.arc(a.arc.cx,a.arc.cy,a.arc.r,a.arc.a0,a.arc.a1):e.lineTo(a.x1,a.y1),i=!0,s++}s&&(e.save(),e.globalAlpha=r,e.lineCap="butt",e.lineJoin="round",e.lineWidth=t.largeur,e.strokeStyle=`rgb(${t.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const OM=$f.map(()=>[new Map,new Map,new Map]),s9=new WeakMap;function eV(){for(const e of OM)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function tV(e,t,n,o,r){const s=rV(n),i=sV(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=OM[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&s9.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+ks.etire*o.u*o.u),d=o.e*(1-ks.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;l.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function nV(e){for(let t=0;t<$f.length;t++){const n=$f[t][1],o=OM[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=CM,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?s9.get(s):void 0;l&&(e.globalAlpha=n*ft.lisereA,e.lineWidth=ft.lisere,e.strokeStyle=l,e.stroke())}}}}function bg(e,t,n,o){const r=n.e*(1+ks.etire*n.u*n.u),s=n.e*(1-ks.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=aA.get(t);i===void 0&&(i=iS(e.measureText(t.ch),t.corps,-t.h/2,t.h),aA.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":vS(e,0,0,t.larg,t.couleur,1,Am.cueilli,t.bord??Ne.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const xg=8,lA=new WeakMap,Mh=new Map,oV=512;function rV(e){let t=lA.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},lA.set(e,t)),t}function sV(e,t,n){const o=Math.max(0,Math.min(xg-1,Math.floor(n*xg)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Mh.get(s),r===void 0){const i=o/(xg-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Mh.size>=oV&&Mh.clear(),Mh.set(s,r)}t.crans[o]=r}return r}function iV(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*q/Ne.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=lS(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Et=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],be=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Rt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function hr(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Vi(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Dl=1-Yt.part,uA=Math.min(Yt.passage,Yt.part/2),mp={midi:Dl/2,crepuscule:Dl,minuit:Dl+Yt.part/2},wh=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:mp.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:mp.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Et(e.haut),bas:Et(e.bas),encre:Et(e.encre),soleil:Et(e.soleil)}));function i9(e){let t=0;for(;t<wh.length-2&&e>wh[t+1].h;)t++;const n=wh[t],o=wh[t+1],r=hr((e-n.h)/(o.h-n.h));return{haut:be(n.haut,o.haut,r),bas:be(n.bas,o.bas,r),encre:be(n.encre,o.encre,r),soleil:be(n.soleil,o.soleil,r)}}function Nd(e){return e<=Dl?0:Math.min(hr((e-Dl)/uA),hr((1-e)/uA))}const a9=Et("#EEF1F5"),c9=Et("#1E2947"),aV=be(a9,c9,Yt.haut),cV=be(a9,c9,Yt.horizon),l9=Et("#141A33");function Zl(e,t,n,o=0){const r=fV(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:lb(r.haut,lV,It.fonceHaut*o,It.encreCiel),bas:lb(r.bas,uV,It.fonceBas*o,It.encreCiel),contraste:r.contraste*(1+.15*o)}}const lV=Et("#0F1426"),uV=Et("#232B45"),fA=Et(H);function lb(e,t,n,o){if(dA(fA,be(e,t,n))>=o)return be(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;dA(fA,be(e,t,a))>=o?r=a:s=a}return be(e,t,r)}function u9(e){return lb(e,l9,It.nuee,It.encreMin)}function f9(e,t){return t<=0||e.nuit<=0?e:{...e,haut:be(e.haut,u9(e.haut),eI(t))}}function fV(e,t,n){const o=i9(e),{trou:r}=t;let s=be(o.haut,Et("#F2D6CC"),n*xs.force),i=be(o.bas,Et("#F7E4DC"),n*xs.force*.8),a=be(o.encre,Et("#5C1A10"),n*xs.encre);s=be(s,Et("#D9D7CF"),r*.9),i=be(i,Et("#E6E4DD"),r*.7),a=be(a,Et("#0B0B07"),r);const c=Nd(e),l=$t.contraste*(1+.6*r)*(1-UM(t))*(1+(Yt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=be(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,aV),bas:f(o.bas,i,cV),encre:f(o.encre,a,l9),soleil:o.soleil,contraste:l,hautJour:s}}function gp(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function dA(e,t){const n=gp(e),o=gp(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const dV=i9(mp.midi).haut;function ub(e,t){const n=(gp(e.haut)+.05)/(gp(dV)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Yt.suit*(1-hA(o)/hA(t))}function hA(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const d9=.28,hV=.163;function h9(e){return 1-Yt.teinte*Math.min(1,Math.max(0,e))}function Bs(){const e=xd(),t=f9(Zl(N.heure,{trou:0,defi:N.etats.defi},0,e),e),n=ub(t,d9)/h9(t.nuit);return Et(Ye).map(o=>Math.min(255,Math.round(o*n)))}function pV(e,t){const n=((e+t)/Yt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const pr=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function mV(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function UM(e){const{paliDefi:t,paliDedale:n}=$t;return e.defi*(t+(n-t)*(e.dedale??0))}const NM=667,Qd=375,p9=16,Ea=Math.ceil(Math.max(p9,he.trait.long)*he.rouge.couchee*1.3)+4,m9=4,gV=Math.max(p9,he.trait.long*1.5)+4;function yV(e){return 1+he.profondeur*(e-.5)}const bV=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),fb=10,yp=31,vo=(()=>{const e=Vi(yp),t=Vi(yp+2);return Array.from({length:bV},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:yV(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function xV(){const e=vo.length,t=Vi(yp+1),n=Vi(yp+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:g9(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function g9(e){return he.coups.tous*60*(.5+e())}const N={defile:0,image:0,heure:$t.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Vi($t.graine+1),allure:$t.allureCalme,largeur:NM,hauteur:Qd,pouvoirs:{bleu:0,rouge:0},pluie:xV(),couloirs:TU(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function db(e=Date.now()){const t=e/1e3/$t.duree;hb=pb!==void 0?pb:vV()?mp.minuit:null,N.heure=hb??t%1,N.jours=Math.floor(t)%Yt.lunaison}let hb=null,pb;function Mle(e,t=Date.now()){pb=e,db(t)}function vV(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function y9(e){const{monte:t,tient:n,retombe:o}=xs;return e<0?0:e<t?hr(e/t):e<t+n?1:1-hr((e-t-n)/o)}function MV(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:K.active||K.injecting||u.injecting||sw()?1:0,dedale:sw()?1:0}}function wV(){const e=N.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});N.vols.push({x:N.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function AV(e,t){const n=N.hauteur,o=pr[e],r=jM(n)[e].pts,s=C9(t+N.defile*o.vit,A9(e,n))/(n/Qd);return r[Math.min(r.length-1,Math.round(s/2))].y}function CV(){const e=N,t=Vi($t.graine+2+u.defisGagnes),n=Cn.plan,o=[.7,1,1.4][n],r=e.largeur*Cn.depuis,s=Math.ceil((Cn.oiseaux-1)/2)*12*o,i=Array.from({length:Cn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:AV(n+1,r-m*Cn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(NM*(1-Cn.depuis)+40+s),l=Math.round(Cn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*Cn.cime,duree:l,oiseaux:i}}function kV(e,t,n){const o=n-t.rang*Cn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=hr(r*3),c=Cn.serre+(1-Cn.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(Cn.battement-1)*l*(1-Math.exp(-o/l))/6,encre:hr(o/14)*hr((e.duree-o)/10)}}function LV(){const e=N;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!Z()&&(e.feteAttente=Cn.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!tM()?CV():e.fete&&++e.fete.age>Cn.etale+e.fete.duree&&(e.fete=null)}function EV(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:$t.allureCalme}function SV(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function b9(e,t){return{lx:e+2*Ea,ly:t+m9+gV}}function x9(){const e=Math.min(2,N.largeur*N.hauteur/(NM*Qd));return Math.min(vo.length,Math.round(he.gouttes*e*(1+Y$())))}function PV(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function mb(e,t){return hr((e-t*he.tour)/(1-he.tour))}function TV(){const e=N.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:N.largeur+Ea+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function v9(e){let t=0;for(const n of N.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function M9(e){const t=he.rideaux.largeur,n=(e+N.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+N.image*7e-4)}function DV(e,t){let o=0;for(let r=0;r<48;r++)o+=M9(e+(r+.5)/48*t);return o/48}function vg(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function w9(){return Math.min(vo.length,Math.ceil(x9()*(1+he.rideaux.part))+fb)}function RV(e){const t=N,n=t.pluie,o=1/(he.fondu*60),r=SV();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=PV(t.image),i=.55+.45*ik(),a=(Lv()-ne.penteMin)/(ne.penteMax-ne.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=b9(t.largeur,t.hauteur),d=Z();!d&&--n.prochainCoup<=0&&(TV(),n.prochainCoup=g9(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-Ea)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=x9(),p=DV(-Ea,l),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=w9();for(let b=0;b<y;b++){const M=vo[b],x=mb(t.pouvoirs.bleu,M.tour),A=mb(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,C=n.x[b]*l-Ea,E=n.coups.length?v9(C):0,k=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),P=s+he.ecartPente*.3*M.dp+.9*E,S=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,$=w*k+A*i*T,B=w*(S-P*k)-A*i*c*T,_=w*(1+he.profondeur*(1.2*M.z-.6))+A,F=B+(x*he.bleu.remonte-_*he.emport)*e,R=n.x[b]+F/l,U=n.y[b]+$/f;n.x[b]=R-Math.floor(R),n.y[b]=U-Math.floor(U),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=$>.01?B/$:0;const O=he.rideaux.part*(M9(n.x[b]*l-Ea)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+O)+fb/2-b)/fb))}}function BV(){const e=N;e.image++;const t=1/($t.passage*60),n=MV();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=xs.monte+xs.tient+xs.retombe&&(e.coupAge=-1)),e.allure+=(EV()-e.allure)*$t.lissage;const o=e.allure*(1-$t.freinDefi*e.etats.defi);e.defile+=o,e.heure=hb??e.heure+1/($t.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Yt.lunaison);const r=tM();H$(Nd(e.heure),e.largeur,e.defile,r),!Z()&&e.alea()<$t.vols/3600&&!r&&wV();for(const s of e.vols)s.x-=.35+o*pr[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),LV(),RV(o),BU(e.couloirs)}let ns=null;function QM(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function pA(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Ah=null;function jM(e){if(Ah&&Ah.H===e)return Ah.plans;const t=Vi($t.graine),n=pr.map((o,r)=>{const s=mV(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Ah={H:e,plans:n},n}const FV=14,$V=e=>(30+150*(1-$t.brume))*(e/375),IV=()=>.06+.3*(1-$t.brume);function _V(e){return 1+$t.flou*e.flouMul*.5}function qV(e,t,n){const o=_V(e),r=QM(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])pA(i,a,h,0,n),i.fill();const c=FV,l=$V(n),f=IV(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])pA(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function OV(e,t){if(ns&&ns.W===e&&ns.H===t)return ns;const n=QM(e,t);if(!n)return null;let o=ns&&ns.H===t?ns.masques:null;if(!o){const r=jM(t);o=[];for(let s=0;s<pr.length;s++){const i=qV(pr[s],r[s],t);if(!i)return null;o.push(i)}}return ns={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},ns}let Ch=null;function UV(e){if(Ch&&Ch.H===e)return Ch.m;const t=e/Qd,n=jM(e),o={vit:pr.map(r=>r.vit),periode:pr.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Ch={H:e,m:o},o}function A9(e,t){return pr[e].periode*(t/Qd)}const C9=(e,t)=>(e%t+t)%t;function gb(e,t,n,o,r,s=0,i=1,a=null){const{W:c,H:l,bx:f}=t,d=A9(n,l),h=t.masques[n];f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-over",f.clearRect(0,0,c,l),s&&f.setTransform(1,0,0,-1,0,s);for(let p=-C9(o,d);p<c;p+=d)f.drawImage(h,p,0,d,l);if(f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-in",f.fillStyle=Rt(r),f.fillRect(0,0,c,l),a&&(f.globalCompositeOperation="destination-in",f.drawImage(a,0,0,a.width,a.height,0,0,c,l)),f.globalCompositeOperation="source-over",i<1){const p=e.globalAlpha;e.globalAlpha=p*i,e.drawImage(t.brouillon,0,0,c,l),e.globalAlpha=p}else e.drawImage(t.brouillon,0,0,c,l)}let Mg=null;const wg=new WeakMap;function NV(e){if(!wg.has(e)){if(!Mg){const t=QM(160,160);if(!t)return null;const n=Vi(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);Mg=t[0]}wg.set(e,e.createPattern(Mg,"repeat"))}return wg.get(e)??null}const QV=Et(Oi),jV=Et(ku);function k9(e,t,n,o){const r=N.pluie,s=w9(),{lx:i,ly:a}=b9(t,n),c=w=>r.x[w]*i-Ea,l=w=>r.y[w]*a-m9,f=(w,C,E=1)=>{const k=c(w),P=l(w);e.moveTo(k,P),e.lineTo(k-r.couche[w]*C*E,P-C)},d=EU(),{x:h,y:p}=N.origine,m=w=>!!d?.dedans(c(w)-h,l(w)-p,vo[w].l*vo[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=uE();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-mb(y,vo[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<he.plans;w++){const{encre:C,epaisseur:E}=vg(w);e.lineWidth=E,e.strokeStyle=Rt(o,C),e.beginPath();for(let k=0;k<s;k++){const P=vo[k];P.plan===w&&b(k)===1&&g(k)&&!m(k)&&f(k,P.l*P.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Rt(o,C*(1-d.k)),e.beginPath();for(let k=0;k<s;k++){const P=vo[k];P.plan===w&&b(k)===1&&g(k)&&m(k)&&f(k,P.l*P.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const C=b(w);if(C<=0||C>=1||!g(w))continue;const E=vo[w],{encre:k,epaisseur:P}=vg(E.plan),S=m(w)?1-(d?.k??0):1;S<=0||(e.lineWidth=P,e.strokeStyle=Rt(o,k*C*S),e.beginPath(),f(w,E.l*E.kz,S),e.stroke())}if(N.pouvoirs.bleu<=0&&N.pouvoirs.rouge<=0)return;const M=be(o,QV,he.pigment),x=be(o,jV,he.pigment),A=he.bleu.point;e.strokeStyle=Rt(x,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,vo[w].l);e.stroke(),e.fillStyle=Rt(M,he.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const C=c(w),E=l(w);e.moveTo(C+A,E),e.arc(C,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const C=r.bleu[w],E=r.rouge[w],k=b(w);if(k<=0||C===0&&E===0||(C===1||E===1)&&k===1)continue;const P=vo[w],S=vg(P.plan),T=1-C-E,$=be(be(o,M,C),x,C<1?E/(1-C):0),B=k*(T*S.encre+C*he.bleu.encre+E*he.rouge.encre),_=P.l*(T*P.kz+E);_>.3&&(e.strokeStyle=Rt($,B),e.lineWidth=T*S.epaisseur+C*.7+E*.9,e.beginPath(),f(w,_),e.stroke()),C>0&&(e.fillStyle=Rt($,B),e.beginPath(),e.arc(c(w),l(w),Math.max(.35,A*C),0,7),e.fill())}}function GV(e,t,n,o){const r=t.k;e.strokeStyle=Rt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=N.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function zV(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=kV(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Rt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function L9(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/Dl));return{sx:e*.72,sy:t*(.42-.22*o+.3*Nd(n)),mx:e*.2,my:t*.2}}function VV(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function JV(){return!!u.dlLab||tM()||u.gcOuverture>=0}function WV(){const e=Z()?0:y9(N.coupAge),t=Zl(N.heure,N.etats,e,xd());return[...t.bas,...t.encre,255*UM(N.etats),...fN(u,Wz())]}function HV(e){return e<.7?hr(e/.7):hr((1-e)/.3)}function E9(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function yb(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=E9(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,Rt(r,.55*$t.brume*HV(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function YV(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),k9(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function XV(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=E9(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),yb(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function S9(e,t,n,o,r,s,i,a){const c=N,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Rt(g)),A.addColorStop(1,Rt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=Nd(c.heure),{sx:C,sy:E,mx:k,my:P}=L9(n,o,c.heure);if(w<.99&&(e.fillStyle=Rt(be(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(C,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Yt.lueur>0){const T=Yt.lueurPortee*p,$=e.createRadialGradient(k,P,6*p,k,P,T);for(let B=0;B<=8;B++)$.addColorStop(B/8,Rt(bp,.55*Yt.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=$,e.fillRect(k-T,P-T,T*2,T*2)}const S=be(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Rt(be(S,bp,m)),VV(e,k,P,16*p,pV(c.jours,c.heure)),e.fill(),my(e,n,o,l,p,1),gb(e,t,1,c.defile*.04,be(y,b,Math.min(1,x*.35)),o*.7),cI(e,n,o,l,u9(g),a,c.defile,c.image),pk(e,l,p,0,y,c.defile,f),A}const Ag=8;function KV(e,t,n,o,r,s,i){const a=N,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Nd(a.heure),{sx:y,sy:b,mx:M,my:x}=L9(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,C=be(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),k=be(be(f,d,Math.min(1,p*1.7)*(1-r*.7)),bp,c),P=Yt.lueurPortee*m;return{peindre:S=>S9(S,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(S,T)=>{const $=(Math.min(Ag-1,Math.floor(Math.max(0,T/n)*Ag))+.5)/Ag;let B=be(l,f,$);A>0&&Math.hypot(S-y,T-b)<A&&(B=be(B,C,E));const _=Math.hypot(S-M,T-x);return c>.01&&Yt.lueur>0&&_<P&&(B=be(B,bp,.55*Yt.lueur*c*Math.pow(1-_/P,2))),_<16*m&&(B=k),B},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function ZV(e,t,n){if(t<1||n<1)return;const o=OV(t,n);if(!o)return;const r=N,s=Z(),{trou:i}=r.etats,a=UM(r.etats),c=a/$t.paliDedale,l=s?0:y9(r.coupAge),f=xd(),d=Zl(r.heure,r.etats,l,f),{nuit:h,bas:p,encre:m,contraste:g}=d,y=kz(n,r.defile,()=>UV(n),s),b=_z()?Qz(t,n,()=>KV(o,t,n,l?Zl(r.heure,r.etats,0,f):d,c,i,f),s):null,M=mN(e,t,n,r.origine,Yz(b?.pouls??0,s));if(M?.couvre){e.save(),gN(e,M,t,n),e.restore();return}e.save();const x=n/375,A=h*(1-It.defi*r.etats.defi),w=K$(A,x),C=fz(t,n,s),E=b?.peint?Vz(e,t,n,M?.sphere??null)??e.createLinearGradient(0,0,0,n):S9(e,o,t,n,d,{lueurs:w,attenue:A},{ef:c,et:i},f);for(let S=0;S<pr.length;S++){const T=pr[S];if(!y)gb(e,o,S,r.defile*T.vit,be(p,m,Math.min(1,g*T.prof))),yb(e,T,t,n,p);else if(!y.parti[S]){const B=be(p,m,Math.min(1,g*T.prof)),{dec:_,opacite:F}=y,R=iA();gb(e,o,S,_[S],B,0,F[S],R),R?XV(e,o,T,p,F[S],R):yb(e,T,t,n,p,F[S])}const $=be(p,m,Math.min(1,g*(T.prof+.25)));for(const B of r.vols)B.plan===S&&GV(e,B,n,$);r.fete&&r.fete.plan===S&&zV(e,r.fete,be(p,m,Math.min(1,g*(T.prof+.25)*Cn.encre))),S===0?(my(e,t,n,w,x,.35),pk(e,w,x,1,p,r.defile,A)):S===1&&my(e,t,n,w,x,.12)}const k=g/(1-a)*Sn.encre;if(UU(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:pr.map(S=>Rt(be(p,m,Math.min(1,k*S.prof)))),image:r.image}),!s){const S=be(be(p,m,Math.min(1,g*1.8)),G1,.5*Z$(w)),T=y?iA():null;T?uE()<1&&YV(e,o,S,T):k9(e,t,n,S);const $=be(p,m,Math.min(1,g/(1-a)*1.8));NU(e,r.couloirs,r.origine.x,r.origine.y,B=>Rt($,B))}const P=NV(e);if(P&&(e.fillStyle=P,e.fillRect(0,0,t,n)),M&&Kz(e,s),C&&dz(e,t,n),M){Xz(e,M.sphere,s);const S=FM(u,s);xz(e,t,n,M.sphere,S),vN(e,M,t,n,Rt(m)),vz(e,t,n,M.sphere,S)}if(Pz(e,t,n,s),i>.01){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}if(l*xs.bords>.005){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(150,30,20,0)"),S.addColorStop(1,`rgba(150,30,20,${(.18*l*xs.bords).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}e.restore()}const bp=Et(Ye),Fe={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Tu(){return g$(u.smokeTimer,u.agite,u.penche)}function eJ(e){const t=Math.abs(e),{min:n}=Fe.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function tJ(e){const[t,n]=A$(e);return[t+Fe.recul,n*(1-Fe.recul/4)]}function nJ(e){const t=Tu(),[n,o]=e==="queue"?tJ(t.queue):C$[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function mA(e,t,n,o,r){const[s,i]=nJ(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function oJ(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),mA("queue",o.queue,Fe.vie,Fe.eventail,n);const r=eJ(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Fe.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Fe.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);mA(r.de,o.filPointe,i,a,n)}function eu(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function GM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function P9(e){const t=Fe.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function T9(e){return 1-GM((eu(e)-P9(e))/Fe.bascule.fondu)}function D9(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function rJ(e){return GM(D9(e))}function sJ(){const e=Fe.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=P9(n);if(eu(n)<o)continue;n.defait=!0;const r=n.large??Fe.eventail,s=e.chance*(r/Fe.eventail)*(n.dePointe?Fe.pointe.bouffees:1);if(Math.random()>=s)continue;const i=zM(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Fe.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Fe.eventail)*Math.max(e.col,R9(n))-i),a:Pm*(n.life/n.maxLife)*e.densite,fondu:Fe.bascule.fondu*n.maxLife,avance:(eu(n)-o)/Fe.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function iJ(e){return Math.min(1,(e.debut??Fe.bascule.debut)+(e.avance??0)*Fe.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function aJ(e){return N.pluie.coups.length?v9(e+(N.largeur-u.width)/2):0}function cJ(){if(Z())return;const e=Fe.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?iJ(n):eu(n),e.depart),r=aJ(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Fe.coup.agite*r)*i*o,n.x-=Fe.coup.etire*r*o,n.bulle){const a=GM(D9(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function zM(e){const t=e.large??Fe.eventail,n=e.dePointe?Fe.pointe.trait:Fe.trait;return(n+(t-n)*Math.pow(eu(e),Fe.courbe))*R9(e)*(1-Fe.bascule.amincit*(1-T9(e)))}function lJ(e,t){const n=Fe.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function R9(e){const t=Fe.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(eu(e),t.depart)*(2*r-1)}function uJ(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=zM(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let _t=Bt;function B9(e,t){const n=_t;_t=e;const o=t();return _t=n,o}function Tr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=wv(e),s=Av(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=_t;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,_t=h/n;const p=t();return u.birdX=f,u.birdY=d,_t=h,p}function F9(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return U1(u.birdX,u.birdY,_t,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return U1(u.birdX,u.birdY,_t,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<(_t+n)*(_t+n)}function $9(){const{birdX:e,birdY:t}=u,n=_t*.7;return[[e,t],[e-_t,t],[e+_t,t],[e,t-_t],[e,t+_t],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function VM(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ge,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of $9())if(fy(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||fy(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function fJ(e){const t=YC(e);for(const[n,o]of $9())if(fy(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function JM(e){return yd(e,u.height).some(([t,n,o,r])=>U1(u.birdX,u.birdY,_t,t,n,o-t,r-n))}function gA(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<(_t+t)*(_t+t)}function dJ(e,t){return U1(u.birdX,u.birdY,_t,e.x-t,(e.y??0)-t,t*2,t*2)}function I9(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??ge;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+qe()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+qe()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function hJ(){Ki("ramassable");const e=u.width+22;u.relic={x:e,y:I9(e,13),s:13,bob:0,rot:0}}function pJ(){Ki("ramassable");const e=u.width+22;u.braise={x:e,y:I9(e,11),s:11,bob:0,rot:0}}const bb={taille:15,pousse:2.4};function mJ(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<bb.taille}function gJ(e){if(!Tr(e,()=>F9(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Bt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Ts(e),e.vx0=r*bb.pousse,e.vy0=s*bb.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function yJ(){if(u.svPhase==="none"){vv(u)||(u.svTimer--,u.svTimer<=0&&bJ());return}u.svT++,u.svPhase==="salve"&&u.svT>=kn.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=kn.repit&&(u.svPhase="none",u.svT=0,md(u,"sv"))}function bJ(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,wc(),Im()}function xJ(){return u.svPhase==="repit"}function vJ(e){return Math.max(kn.intervalleMin,Math.round(e/kn.cadence))}function MJ(){return Math.max(kn.mecheMin,Tk(ao(kn.pres,kn.loin)))}function wJ(e){const t=e<kn.carrees,n=t?e/kn.carrees:(e-kn.carrees)/(1-kn.carrees),o=n<kn.gigognes?"gigogne":n<kn.gigognes+kn.muettes?"muette":"simple";return{carree:t,variante:o}}function AJ(e,t,n,o,r=kn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function CJ(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const yA={meche:MJ,hauteur:(e,t)=>AJ(e,CJ(),t,u.height-t)};function kJ(){Ki("decor");const{carree:e,variante:t}=wJ(qe());e?Vh(t,yA):zh(t,yA)}function LJ(){u.bouOn=!1,u.bouT=0,u.bouPh=0,q$()}function EJ(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=ne.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function _9(){zv()&&EJ()}function xb(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function SJ(e){return B9(ne.r,()=>Tr(e,()=>e.t==="gate"?VM(e):JM(e)))}function q9(e){const t=e.w??ge,n=J(u.birdX,e.x,e.x+t),o=e.t==="couloir"?yd(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=J(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function WM(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:HB})}function PJ(e){const[t,n]=q9(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},kv(Math.atan2(n-u.birdY,t-u.birdX),.75),mf(t,n,Math.sign(t-u.birdX)||1,0,.35)}function TJ(e,t){const n=e.w??ge,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(dL(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function O9(e,t){const[n,o]=q9(e),r=t.length;e.t==="couloir"?Py(e,t):TJ(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ne.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),W5(a.x,a.y??0),W5(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;mf(n,o,s,0,1),kv(Math.atan2(o-u.birdY,n-u.birdX),1),Ev(n,o,ne.trophMur),WM(ne.ptsMur,n,o)}function DJ(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Ts(e),e.tnTouche=1,e.vx0=t*ne.push,e.vy0=n*ne.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*ne.r,s=u.birdY+n*ne.r,i=!e.bouCompte&&e.bouLife===void 0;kv(Math.atan2(n,t),i?.6:.25),mf(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Ev(r,s,ne.trophObjet),WM(ne.ptsObjet,r,s))}function RJ(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||Ps(t)||Hr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&SJ(t)&&PJ(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=ne.r+xb(t);r>=s||DJ(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function BJ(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function FJ(){const e=$$().length,t=Math.min(ne.popRMax,ne.popR0+ne.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||Ps(o)||Hr(o)||!BJ(o))continue;if(o.t==="couloir"||o.t==="gate"){B9(t,()=>Tr(o,()=>o.t==="gate"?VM(o):JM(o)))&&O9(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+xb(o))continue;if(i<t*ne.popDetruit){o.dead=!0,mf(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Ev(o.x,o.y??0,ne.trophObjet),WM(ne.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Ts(o),o.tnTouche=1;const a=1-i/(t+xb(o));o.vx0=r/i*ne.push*(.8+.9*a),o.vy0=s/i*ne.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,ne.popRepit),Sv(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;mf(u.birdX+Math.cos(r)*ne.r,u.birdY+Math.sin(r)*ne.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ne.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function $J(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,Sv(.4)):(u.bouPh+=ne.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/ne.dur),RJ(),u.bouT<=0&&(u.bouOn=!1,FJ())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=ne.fisDur&&O9(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));_$()}function IJ(){u.slowWave=Ht.dur,u.slowGraine=Math.random()}function tu(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function xp(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Ht,a=u.height,c=tu(e/i)*tu((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function U9(e){const{veines:t,veineL:n}=Ht,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function N9(){return Ht.dur-u.slowWave}const _J=new Set(["mote","dislo","bcercle","betoile","batt"]);function Q9(e,t,n,o){return tu((u.width-e)/n)*tu(t/o)}function qJ(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||_J.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Os(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ge),a=Q9(o.x,i,Ht.ecluseAmont,Ht.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ge,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=bA(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=Ba(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:bA(r,i,c)})}return{ecluses:t,cailloux:n}}function bA(e,t,n){const o=n+Ht.caillouPad;return Q9(e,t,o*Ht.caillouAmont,o*Ht.caillouAval)}function vb(e,t,n,o,r){return e<t?tu(1-(t-e)/o):e>n?tu(1-(e-n)/r):1}function Mb(e,t,n){const o=Ht;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*vb(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*vb(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:HM(t,r,n)}}function OJ(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Ht.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function HM(e,t,n){const o=Ht;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-vb(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function j9(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Ht,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function UJ(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Ht,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function NJ(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Ht,r=UJ(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=N9();let p=f;for(let b=0;b<3;b++)p=f-xp(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+xp(p,l,h),y=Mb(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:j9(U9(p),m,h)*HM(l,f+y.y-g,e)})}}function QJ(e,t){const{caillouPousse:n,caillouPousseR:o}=Ht;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function jJ(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=Ht,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=N9();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=U9(g.ligne),b=Mb(g.ligne+xp(g.ligne,g.hx,m),g.hx,t),M=OJ(h*(l+(f-l)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const C=A>u.width;C&&(A-=u.width,w-=u.width);const k=Mb(g.ligne+xp(g.ligne,A,m),A,t).y-g.hy,P=C?k:Math.max(-2,Math.min(Ht.glisse,k));g.y+=P,g.x=w,g.hx=A,g.hy+=P,g.lum=j9(y,g.ph,m)/M.tasse;const S=g.x-u.birdX,T=g.y-u.birdY,$=S*S+T*T;if(e&&$<d&&$>.01){const B=Math.sqrt($),_=(1-B/r)*s;g.vx+=S/B*_,g.vy+=T/B*_}e&&QJ(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=HM(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function GJ(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=qJ();e&&(NJ(t),u.slowWave--),jJ(e,t)}const G9=Math.PI/180;function ir(e,t=0,n=1){return e<t?t:e>n?n:e}function xA(e){const t=ir(e);return t*t*(3-2*t)}function a2(e=et.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=rn(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return ir(1-(o-n)/Math.max(1,r-n))*t.fade}function zJ(e){return et.loin*Math.pow(et.pres/et.loin,ir(e))}function z9(){if(u.apercu)return 0;if(u.tnPhase==="warn")return et.pressent*Math.min(1,u.tnWarn/Nh);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(et.pressent+(1-et.pressent)*a2())}function V9(e=!1){return e?z9():u.peur.effroi}function VJ(e,t,n=!1){const o=V9(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+rn()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return J9(e,t,a/l,c/l,o)}function J9(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const j0=["Non","!"],vp=.3,W9=5,H9=3.5,Y9=cv,qr=3,vA=56,MA=20;function wb(e,t,n,o){return e*(t+n+o*vp)+Math.max(0,e-1)*2*o*vp}function JJ(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*vp,i:1}),s+=t+n+3*o*vp;return r}function X9(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function wA(e){if(Math.cos(e)<-.9)return!1;const t=Y9+X9(e,vA,MA)+et.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=qr+vA/2,s=qr+MA/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function WJ(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*et.eventail*G9;let c=a;if(!wA(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&wA(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function HJ(e=Math.random){const{peur:t}=u;t.effroi+=(z9()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=a2();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/zJ(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<et.maxi&&WJ(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<et.duree)}}function YJ(e,t,n,o){const r=ir(e.age/et.duree),s=1+et.grossit*e.p,i=et.corps*s,a=t*s+2*W9,c=i+2*H9,l=1-Math.pow(1-r,3),f=xA(e.age/5),d=Y9+X9(e.a,a,c)*f+et.elan*e.loin*l;return{x:ir(e.x+Math.cos(e.a)*d,qr+a/2,n-qr-a/2),y:ir(e.y+Math.sin(e.a)*d,qr+c/2,o-qr-c/2),l:a,h:c,corps:i,echelle:f*(1+et.rebond*Math.sin(Math.PI*ir(e.age/11))),rot:e.penche*et.penche*G9*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-xA((r-.6)/.4))}}function XJ(e){return e<=0?0:e<.34?1:e<.67?2:3}function K9(e,t,n,o){const r=et.corps+2*H9,s=t-18-r<qr,i=e+12+n>o-qr;return{x:ir(i?e-12-n/2:e+12+n/2,qr+n/2,o-qr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const KJ=W9;function ZJ(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=ir(r-c-5,0,7);if(l<1.5)return null;const f=a?ir(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:ir(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function If(e,t=0,n=1){return e<t?t:e>n?n:e}function Cg(e){const t=If(e);return t*t*(3-2*t)}function eW(){return u.injecting||u.dlLock?0:a2(zt.portee)}function tW(e){return zt.videLoin*Math.pow(zt.videPres/zt.videLoin,If(e))}function nW(e){return zt.cadLoin*Math.pow(zt.cadPres/zt.cadLoin,If(e))}function oW(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(rn()*1.5,r-cv),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function rW(){return Math.floor(zt.plafond*u.avale.entree)}function sW(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=eW();o>0&&n.entree===0&&(n.entree=u.souffle);const r=rW(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/tW(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=zt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/nW(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<zt.maxi&&(n.charge=Math.max(0,n.charge-1),oW(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<zt.chute)}function iW(e){const t=If(e.age/zt.chute),n=rn()*yn.dessin*.7,o=zt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+zt.tours*2*Math.PI*Math.pow(r,1.2),a=Cg(e.age/5)*(1+.3*Math.sin(Math.PI*If(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=cv+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:zt.corps*(1+zt.grossit*e.q),echelle:a*(1-.85*Cg((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-Cg((t-.82)/.18)}}function Z9(e){return`−${e}`}function aW(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-zt.corps,o),texte:Z9(t.perdu)}}function YM(e,t=0,n=1){return e<t?t:e>n?n:e}function eP(){return rn()*yn.dessin*1.3}function cW(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=eP()+eo.plein,o=Math.max(n+1,eo.portee*rn());return Math.pow(YM(1-(t-n)/(o-n)),eo.monte)*e.fade}function lW(e){const t=u.happe;t.age++;const n=cW(),o=n>t.e,r=o?eo.tension:eo.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-eo.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=YM(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const uW=-3;function fW(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-uW,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),eo.partie)*Math.min(1,y/8);let M=o*eo.longueur*b;if(M>0){const w=Math.max(0,r-s-eo.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*l)*eo.pince*f*b*(.4+.6*YM(M/10));return A-=eo.courbe*M*M/28,a||(A+=eo.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+l*A]}}function dW(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return fW({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:eP(),age:o.age,reduit:t})}const hW=9;function pW(){u.serieAge=0,Bq()}function mW(){u.smoke.push({x:u.birdX-hW,y:u.birdY,vx:-1.6,vy:0,life:De.vie,maxLife:De.vie,r0:De.taille,a:De.encre,derive:De.emporte,gonfle:De.taille*De.gonfle,porte:!0})}function gW(){const e=u.serieAge;e<0||(e%V2.ecart===0&&mW(),u.serieAge=e+1>(V2.bouffees-1)*V2.ecart?-1:e+1)}function yW(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function bW(e){const t=(e%pn.cadence+pn.cadence)%pn.cadence/pn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function xW(e){return 1+pn.ampleur*bW(e)}const AA=8;function vW(e){const t=[];for(const n of[0,pn.anneau*pn.second]){const o=(e-n)/pn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:AA+(pn.rayon-AA)*r,encre:pn.encre*(1-yW(o)),trait:pn.trait*(1-.6*o)})}return t}const MW=Math.ceil(pn.anneau*(1+pn.second));function tP(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const CA=8;function wW(e){const t=e/oo.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:CA+(oo.rayon-CA)*n,encre:oo.encre*(1-tP(t)),trait:oo.trait*(1-.6*t)}}function AW(e){return e<0||e>=oo.rentre?null:tP(e/oo.rentre)}function CW(e){return e>=oo.yeuxApres&&e<oo.yeuxApres+oo.yeux}const kW=Math.max(oo.anneau,MW,oo.rentre,oo.yeuxApres+oo.yeux);function kg(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function nP(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=R1;if(e<t){const g=kg(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*kg(h),a:f*(h<d?1:1-kg((h-d)/(1-d)))}}function LW(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function EW(){if(LW())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Kc=[];function SW(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function oP(){const e=u.coeursPerdus;for(;Kc.length>e.length;)Kc.shift()?.remove();for(;Kc.length<e.length;)Kc.push(SW());e.forEach((t,n)=>{const o=nP(t.age),r=Kc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function PW(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>R1.elan&&(t.glisse+=R1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>nP(t.age)!==null)}(Kc.length||u.coeursPerdus.length)&&oP()}function XM(){u.coeursPerdus=[],oP(),LI()}const TW=8;function rP(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>TW,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let C=Math.max(0,Math.floor(m-x));C<=Math.min(t-1,Math.ceil(m+x));C++){const E=w*t+C;(C-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),C=g-Math.floor(A/2);for(let E=Math.max(0,C);E<Math.min(n,C+A);E++)for(let k=Math.max(0,w);k<Math.min(t,w+x);k++){const P=E*t+k;c(P)&&(a[P]=y,b.push(P))}}l.push(b),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const k of h){const P=k%t,S=Math.floor(k/t);m+=P,g+=S,P<y&&(y=P),S<b&&(b=S),P>M&&(M=P),S>x&&(x=S)}const A=h.length||1,w=m/A+.5,C=g/A+.5;let E=0;for(const k of h){const P=Math.hypot(k%t+.5-w,Math.floor(k/t)+.5-C);P>E&&(E=P)}return{pixels:h,cx:w,cy:C,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function DW(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const RW=2;function sP(e,t=1024){const n=RW,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function BW(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Ab(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(BW(e,t,n,o,r)),i.putImageData(a,0,0),s}function iP(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const o1=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function FW(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Xe.lancer*(1-Math.exp(-r/Xe.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=o1(1-o/Xe.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(o1(o/.14),o1((1-o)/.45))}}function aP(e){return e*Xe.ecart}function $W(e){return aP(Math.max(0,e-1))+Xe.effrite+Xe.vie[1]}const IW={cote:40,haut:220,bas:20};function Lg(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const Mp=new Set;function _W(){for(const e of Mp)e.boucle.stop(),e.cv.remove();Mp.clear()}function qW(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function cP(e,t,n){if(qW())return!1;const o=aS(e,IW);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let S=0;S<c.length;S++)f.push(l[S]*i+c[S]);const{morceaux:d}=rP(a,i,o.ch,f,{forme:"rond",petite:Xe.petite*s,grande:Xe.grande*s},Math.random),h=iP(a,i,f,o);if(!h||!d.length)return!1;const p=sP(d),m=Ab(a,i,d,p);if(!m)return!1;const g=[];d.forEach((S,T)=>{const $=S.cx/s,B=S.cy/s,_=DW(S.cy,o.lignes),F=o.lignes[_],R=F?(F.haut+F.bas)/2/s:B,U=(o.gauche+o.droite)/2/s,O=Math.atan2(B-R,$-U)+(Math.random()-.5)*.8,W=Xe.eclat[0]+Math.random()*(Xe.eclat[1]-Xe.eclat[0]),j=Math.max(1.2,2*S.rayon/s),Y=o1((j-Xe.petite)/Math.max(.5,Xe.grande-Xe.petite));g.push({b:{x:$,y:B,d:j,depart:aP(_)+Math.random()*Xe.effrite,vie:Xe.vie[0]+Math.random()*(Xe.vie[1]-Xe.vie[0]),ex:Math.cos(O)*W,ey:Math.sin(O)*W,vitesse:Xe.montee*(.7+.6*Y)*(.85+.3*Math.random()),balance:Xe.balance*(.5+.5*Y)*(.7+.6*Math.random()),rythme:Xe.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:S,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=S=>S.pixels.length<s*s,b=En(Lg("--muted"),Xe.cerne.gris),M=En(Lg("--bad"),Xe.cerne.faux),x=Lg("--surface"),A=En(x,Xe.reflet),w=En(x,0),C=$W(o.lignes.length);let E=0;const k=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:S,m:T,place:$,faux:B}of g){const _=FW(S,E);if(!_)continue;const F=S.d*_.s/2;if(_.encre>0){r.globalAlpha=_.encre;const W=T.x1-T.x0+1,j=T.y1-T.y0+1,Y=W/s*_.s,ee=j/s*_.s;r.drawImage(m,$.x,$.y,W,j,_.x+(T.x0/s-S.x)*_.s,_.y+(T.y0/s-S.y)*_.s,Y,ee)}if(y(T)||_.cerne<=0)continue;r.globalAlpha=.9*_.cerne;const R=_.x-.36*F,U=_.y-.4*F,O=r.createRadialGradient(R,U,0,R,U,F*.6);O.addColorStop(0,A),O.addColorStop(.6,A),O.addColorStop(1,w),r.fillStyle=O,r.beginPath(),r.arc(_.x,_.y,F,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:b,r.lineWidth=.75,r.beginPath(),r.arc(_.x,_.y,Math.max(.1,F-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=ea({step(){E+=1e3/fo;for(const S of g)S.parti||E<S.b.depart||(S.parti=!0,h.retirer(S.m));return E<C?!0:(P.boucle.stop(),P.cv.remove(),Mp.delete(P),!1)},draw:k}),cS(o,n),k(),Mp.add(P),P.boucle.start(),!0}let Me=null,lP=null,c2=0,li=0,l2=!1,wp=1,Cb=[],r1=0;const uP=560,fP=320,OW=uP+fP,dP=1e3;function _f(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function UW(e,t){yP(),c2=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();lP=o,Me=document.createElement("div"),Me.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=jl(t),s.style.setProperty("--mult-l",`${jW(t)}ch`),Me.append(r,s),Me.classList.add("descente"),t>1&&Me.classList.add("withmult","porte");const i=Me;setTimeout(()=>i.classList.remove("descente"),T1.descente+100),document.body.appendChild(Me);const a=Me.getBoundingClientRect().width;_f(Me,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function NW(){return Me}function hP(e,t){Me&&(Me.classList.add("en-paire"),_f(Me,e,t))}function QW(e){if(!Me)return;const t=e.getBoundingClientRect();t.width>0&&hP(t.left+t.width/2,t.top)}function jW(e){return Math.max(jl(Math.max(1,e)).length,...yL.map(t=>jl(t).length))}function GW(e){if(!Me)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Me.offsetWidth,_f(Me,n.left+n.width/2,n.top)}function zW(){return lP}function VW(){Me?.classList.add("withmult")}function pP(e){if(l2){wp=e;return}const t=Me,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=jl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!u2()&&(n.offsetWidth,n.classList.add("saut"))}const mP=840;function u2(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function JW(e){KM(),Me&&(l2=!0,Cb=[setTimeout(()=>ZM(e,!0),T1.descente+T1.lecture)])}function KM(){for(const e of Cb)clearTimeout(e);Cb=[],l2=!1,wp=1}function WW(e){gP(e),KM();const t=Me,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(ZM(e),!0)}function ZM(e,t=!1){const n=Me,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++r1,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Me!==n||r!==r1)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),l2=!1;const f=wp;wp=1,f>1&&pP(f)};if(u2()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(Me!==n||r!==r1)return;const f=Math.min(1,(performance.now()-c)/mP),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function HW(){Me?.classList.add("acquis")}function gP(e){c2=Math.max(0,Math.floor(e))}const YW=620;function XW(e){const t=Me,n=t?.querySelector("b");if(!t||!n)return;const o=cC(c2,e),r=parseInt(n.textContent??"",10)||0;if(li&&cancelAnimationFrame(li),li=0,u2()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),kA(n,{nombre:5,retard:80,teinte:"faux"}),kA(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Me!==t)return;const a=Math.min(1,(performance.now()-s)/YW),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),li=a<1?requestAnimationFrame(i):0};li=requestAnimationFrame(i)}function KW(e){const t=Me?.querySelector("b");t&&(t.textContent=String(e))}const Wn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function kA(e,t={}){if(u2())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Wn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Wn.min+Math.pow(Math.random(),1.6)*(Wn.max-Wn.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Wn.eclatMin+Math.random()*(Wn.eclatMax-Wn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Wn.monteeMin+Math.random()*(Wn.monteeMax-Wn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Wn.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Wn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+Wn.etalement+50)}}function ZW(){if(!Me)return;const e=Me;Me=null,cP(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},dP)}function yP(){li&&cancelAnimationFrame(li),li=0,KM(),r1++,c2=0,Me&&(Me.remove(),Me=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function eH(e){if(!Me){e();return}const t=Me;Me=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,_f(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,_f(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},fP)},uP)}const mt={setMult:pP,start:UW,toEl:GW,origine:zW,showMult:VW,porterFerveur:JW,valider:WW,fondre:ZM,miser:gP,entamer:XW,acquire:HW,setValue:KW,bloc:NW,placer:hP,suivre:QW,evaporate:ZW,kill:yP,home:eH};function bP(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function LA(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const xP=e=>Math.min(5,Math.max(1,e));function vP(e){return fd(Math.round(xP(e.p)))}function MP(e){return e.mode==="ressort"?e.cible:vP(e)}function tH(e,t,n){e.v=t,e.cible=fd(Math.round(xP(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function nH(e,t){e.v=0,e.cible=t,e.mode="ressort"}function f2(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const EA=4;function oH(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/EA;for(let i=0;i<EA;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(f2(e,e.cible),!1):!0}function rH(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const sH=1/60;let We=bP(),kb=null,G0=!1,qf=!1,Lb=1,d2=0,Eb=[],wP=()=>{},dl=null,Eg=0,SA=0,qc=1,Ws=[],Or=0;function e3(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const t3=()=>d2*ut.repere,z0=()=>ut.ecart;function iH(e){ae(e),Eb=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Eb.push({el:n,u:t})}}function aH(){const e=D("tiLuCorps");e&&!e3()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(ut.vibre)}catch{}}function AP(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=q0(e)),n&&(n.textContent=jl(vf(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${q0(e)}, mise ${jl(vf(e))}`)}function Of(){const e=t3();for(const n of Eb){const o=rH(n.u,We.p,ut.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/ut.fondu),i=e-o.y*z0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=vP(We);t!==Lb&&(Lb=t,AP(t),aH(),wP(t))}function s1(){kb??=ea({step:()=>oH(We,sH,ut.raideur,ut.amorti),draw:Of}),kb.start()}function Sb(e){if(tH(We,e,ut.elan),e3()){f2(We,We.cible),Of();return}s1()}function cH(e,t){const n=e-t.getBoundingClientRect().top,o=ut.rayon,r=Math.max(-1,Math.min(1,(t3()-n)/(o*z0())));return fd(Math.round(Math.min(5,Math.max(1,We.p+o*Math.asin(r)))))}function lH(e){e.addEventListener("pointerdown",n=>{if(!(!G0||qf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}dl=n.pointerId,We.mode="tire",We.v=0,qc=We.p,Eg=SA=n.clientY,Ws=[{t:n.timeStamp,y:n.clientY}],s1()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==dl||We.mode!=="tire")return;const o=n.clientY-Eg;for(Eg=n.clientY,qc+=o*ut.sensibilite/z0(),We.p=LA(qc,ut.elastique),Ws.push({t:n.timeStamp,y:n.clientY});Ws.length>2&&n.timeStamp-(Ws[0]?.t??0)>100;)Ws.shift()});const t=n=>{if(n.pointerId!==dl||(dl=null,We.mode!=="tire"))return;if(Math.abs(n.clientY-SA)<4){nH(We,cH(n.clientY,e)),e3()?(f2(We,We.cible),Of()):s1();return}const o=Ws[0],r=Ws[Ws.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Sb(s*ut.sensibilite/z0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{G0&&(d2=e.clientHeight,CP(),Of())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!G0||qf)return;We.mode!=="tire"&&(qc=We.p),We.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;qc-=o*ut.molette/z0(),We.p=LA(qc,ut.elastique),s1(),Or&&clearTimeout(Or),Or=setTimeout(()=>{Or=0,Sb(0)},130)},{passive:!1})}let PA=!1;function CP(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${ut.largeur}px`),t("--repere",`${t3()}px`),t("--lu-echelle",String(ut.badge)),t("--cran-echelle",String(ut.cranEchelle)),t("--cran-ms",`${ut.cranMs}ms`),t("--jouer-d",`${ut.bouton}px`),t("--jouer-y",`${d2*ut.boutonHaut}px`),t("--jouer-bord",`${ut.boutonBord}px`)}function uH(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(PA||(PA=!0,lH(t)),wP=e,d2=t.clientHeight,CP(),iH(n),We=bP(1),Lb=1,qf=!1,G0=!0,AP(1),Of(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function fH(){Or&&(clearTimeout(Or),Or=0),We.mode==="tire"&&Sb(0),qf=!0,dl=null;const e=MP(We);return D("tiRoulette")?.classList.add("valide"),e}function dH(){return MP(We)}function hH(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function kP(){G0=!1,qf=!1,dl=null,Or&&clearTimeout(Or),Or=0,kb?.stop(),f2(We,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=io.vitrail,Oe=nF,Ji=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Wo=(e,[t,n])=>Ji((e-t)/(n-t)),mr=e=>{const t=Ji(e);return t*t*(3-2*t)},Ap=e=>{const t=Ji(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Pb=e=>1-(1-Ji(e))**3;function Sg(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function pH(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Ji(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const Sa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function mH(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const TA=(1+Math.sqrt(5))/2,gH=(()=>{const e=[];for(const t of[-1,1])for(const n of[-TA,TA])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Ti=e=>gH[e],n3=(()=>{const e=(r,s)=>{const i=Ti(r),a=Ti(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function LP(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Zc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Ko=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ds=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Cp=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],EP=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],V0=e=>ds(e,1/(Math.hypot(...e)||1));function DA(e,t,n,o){const r=Zc(e,t),s=Math.cos(o),i=Math.sin(o);return Ko(t,Ko(Ko(ds(r,s),ds(EP(n,r),i)),ds(n,Cp(n,r)*(1-s))))}function Tb(e,t){const[n,o,r]=n3[e],s=[Ti(n),Ti(o),Ti(r)].map(c=>LP(c,t.a)),i=V0(Ko(Ko(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function yH(e,t,n,o,r,s){const i=Oe.petale,[a,c,l]=n3[e],[f,d,h]=[Ti(a),Ti(c),Ti(l)].map(O=>LP(O,t.a)),p=(O,W)=>{const j=ds(Ko(O,W),.5);return ds(j,1+(1/Math.hypot(...j)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=O=>[t.cx+O[0]*t.r*t.sx,t.cy+O[1]*t.r*t.sy],M=(O,W,j)=>{const Y=V0(EP(Zc(W,O),Zc(j,O)));return Cp(Y,Ko(Ko(O,W),j))<0?ds(Y,-1):Y},x=Math.floor(Sa(e+.5)*3)%3,[A,w,C]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=V0(Zc(w,A)),k=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*Sa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*Sa(e+.8)));let P=i.angle*o+k;Math.hypot(...DA(C,A,E,.1))<Math.hypot(...C)&&(P=-P);const S=O=>{const W=Zc(O,A),j=Zc(W,ds(E,Cp(W,E)));return DA(Ko(O,ds(j,i.pointe*s+i.effile*o)),A,E,P)},[T,$,B,_,F,R]=[f,d,h,m,g,y].map(S),U=(O,W,j)=>({pts:[b(O),b(W),b(j)],n:M(O,W,j)});return{faces:[U(T,_,R),U(_,$,F),U(R,F,B),U(_,F,R)],bord:[T,_,$,F,B,R].map(b),bord0:[f,m,d,g,h,y].map(b),n:V0(Ko(Ko(f,d),h))}}function SP(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function RA(e){return 1-(1-mr(Wo(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function Du(e,t){const n=RA(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*Ap(Wo(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*RA(r)}}function BA(e,t){if(t<0||t>=fe.casse)return null;const n=Du(e,t);return{x:n.cx,y:n.cy,r:n.r}}function FA(e,t){const n=Du(e,t);return[n.cx,n.cy]}const h2=e=>e-fe.pose[0];function Db(e){const t=h2(e);if(t<=0)return 0;const n=e-(fe.casse-2*Oe.souffle.periode);return mr(t/Oe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Oe.souffle.periode))}function bH(e,t){const n=h2(t),o=n<=0?0:mr(n/Oe.murmure.entree);let r=0,s=0,i=0;for(const a of Oe.murmure.vagues){const c=a.tour*n+a.ph,l=V0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=Cp(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Oe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function xH(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function vH(e,t){const n=D1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function MH(e,t){const n=fe.escortes,[o,r]=e.p0,s=vH(n,t),i={...Du(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const l=Tb(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return n3.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*l/(n-1),col:s[l]}))}function PP(e,t,n,o){const r=h2(o),s=mr((o-t.arrivee)/12),i=.42+.58*Ap(Wo(o,fe.ferme)),a=Pb((o-t.arrivee)/Oe.nait),c=(Oe.petale.min+(1-Oe.petale.min)*Db(o))*s,l=yH(t.f,n,s,c,r,s),f=l.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=bH(l.n,o),m=1+(Oe.souffle.ampl*Db(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Oe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Oe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=mr(r/Oe.chaos.entree)*s;l.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*Sa(A))+6.28*Sa(A+.3))+.4*Math.sin(r*(.11+.05*Sa(A+.7))+6.28*Sa(A+.9)),C=Math.max(0,w-Oe.chaos.seuil)/(1-Oe.chaos.seuil)*y*Oe.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let k=E[0]-f[0],P=E[1]-f[1];(M===3||Math.hypot(k,P)<.5)&&(k=f[0]-n.cx,P=f[1]-n.cy);const S=Math.hypot(k,P)||1,T=k/S*C,$=P/S*C;(x?e.dos:e.devant).push({pts:b.pts.flatMap(B=>{const _=g(B);return[_[0]+T,_[1]+$]}),col:t.col,a:Ji(2*a),dos:x})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function wH(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=Du(t,n);for(const s of e.escortes)n>=s.arrivee&&PP(o,s,r,n);return o}function AH(e,t,n){const o=fe.casse-1,r=Du(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=PP(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function CH(e){const t=Oe.feuille;e.t++;const n=mr(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Oe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function TP(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function kH(e,t){const n=Oe.rond;e.touche&&(e.x-=e.vent*mr(e.t/45));const o=TP(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],C=o[(A+1)%r];o.push([(w[0]+C[0])/2,(w[1]+C[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*l+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function LH(e,t,n,o){const r=h2(n);if(n>=fe.casse||r<=10)return;const s=Oe.miette,i=n-(fe.casse-2*Oe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Oe.souffle.periode===Oe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=Du(t,n),l=1+Oe.souffle.ampl*Db(n),f=e.escortes.filter(d=>n>=d.arrivee&&Tb(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Tb(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function EH(e,t,n,o,r){Number.isFinite(o)&&LH(e,n,o,r),o===fe.casse&&e.escortes.length&&AH(e,n,r);for(const i of e.feuilles)CH(i),e.rond&&kH(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Oe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function SH(e,t){const n=[];for(const o of e.feuilles){const r=TP(o).flat(),s=pH(o.teinte,o.col,mr(o.t/20));n.push({pts:r,col:s,a:Ji((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:mH(o.x,o.y,o.s,o.rot),col:o.col,a:Ji((t.hauteur-6-o.y)/40)});return n}function PH(e,t,n,o){const r=SP(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=FA(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*Wo(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Wo(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=Ap(Wo(t,fe.elan));s.th=n.th+Sg(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let C=w;if(t>=fe.touche[0]){const E=Pb(Wo(t+1,fe.touche));C=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*mr(Wo(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=FA(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[l[0],l[1]+Oe.pese/2*f*f],p=b=>r.thTouche+Sg(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=l[0],m.cy=l[1]+Oe.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-b/14);let E=c+C*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const k=Ap(Wo(t,fe.raccord));E+=(c-E)*k;const P=a+A*(1-k);m.cx=i[0]+P*Math.sin(E),m.cy=i[1]+P*Math.cos(E);const S=Math.PI/2-E;m.th=S+Sg(S,p(f))*.65**b;const T=A*(1-k)/x;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<fe.lance[1]){const b=Pb(Wo(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=mr(Wo(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-mr(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const Uf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),pt=(e,t,n)=>e+(t-e)*n,Mt=e=>{const t=Uf(e);return t*t*(3-2*t)},Tt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),hl=(e,t,n=10)=>e<=0||e>=t?0:Math.min(Mt(e/n),Mt((t-e)/n)),$A=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,TH=e=>Math.min($A((e%197+197)%197),$A((e%431+431)%431-14)),p2=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function DP(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function RP(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function IA(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Ku=3,Zu=20,kp=3.5,DH=io.debut,RH=io.arrivee,Fs=io.vitrail.debut,Nf=Fs+io.vitrail.duree,BH=128,BP=e=>e>=Nf?e-(Nf-BH):e,o3=e=>e>=Fs&&e<Nf;function m2(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Xo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:kp,ext:1,extTours:1,ondule:0,ph:0,...t}}function ei(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function Qf(e,t){if(o3(t))return PH(e,t-Fs,Qf(e,Fs-1),Qf(e,Nf));const n=BP(t),o=m2(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Tt(f,0,10);return ei(o,s,d,pt(24,i,Mt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Xo(s,{tours:2.5,R:2.6-.5*Tt(f,0,12)}),o.peur=.3*(1-Mt(f/30)),o.reg=p2(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=hl(f,20,6);return ei(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-Mt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Xo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=Mt(f/14);return ei(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Xo(s,{tours:pt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*Mt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=Mt((f-9)/5);return o.q={...Xo([pt(h[0],s[0],p),pt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}ei(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Xo(s,{tours:1.5,extTours:Mt(f/6),R:2.4}),o.peur=pt(.9,.2,Mt(f/22)),o.reg=[0,-1],o.oG=1-.95*Tt(f,26,33),o.oD=1-.95*Tt(f,29,36),o}if(n<266+Ku*Zu){const f=n-266,d=Math.floor(f/Zu),h=f%Zu/Zu,p=d%2?1:-1,m=c-4,g=(m-i)/Ku,y=(kp-1.5)/Ku,b=Mt(h/.6),M=m-g*(d+b);ei(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Tt(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=Xo(s,{tours:1.5+y*(d+b),R:pt(2.4,2.1,(d+b)/Ku)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+Ku*Zu);return ei(o,s,0,i),o.sx=1+.04*Tt(l,0,6)-.05*Tt(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Tt(l,1,14),o.q=Xo(s),o.reg=[0,0],o}function FH(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=IA(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:DH,v:0,pose:m2(),fumee:[],rnd:o,vitrail:xH(),chemin:null,rndVerre:IA(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=pl(r),r}function $H(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<io.suitGeste?e.geste:e.geo.centre}function IH(e){let t=0;for(const n of e.inclins)t+=n.a*hl(e.v-n.v0,n.d,10);return t}function FP(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function _H(e){const t=m2(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=TH(n),t.reg=e.regard,e.reduit)return ei(t,r,0,o.tige),t.q=Xo(r,{tours:kp}),t.rieur=e.content||e.reactions.some(g=>qH(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=IH(e),c=o.tige,l=2.1,f=kp,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Tt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=Mt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-Mt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Tt(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*Uf(y/2)),c+=2*Tt(y,0,8),t.peur=Math.max(t.peur,.75*Uf(y/2)*(1-Mt((y-4)/18))),l-=.3*Tt(y,2,22);const b=hl(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,pt(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*hl(M,50,8),t.douteY=2*Mt(M/12))}else if(g.type==="penche"&&y<80){const b=hl(y,76,16);a+=.22*b;const M=Tt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Tt(y,34,42)+Tt(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*hl(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Tt(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Tt(y,34,52)+Tt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=Mt(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=pt(l,1.8,m),f+=.8*m,t.sx=pt(t.sx,.965,m),t.sy=pt(t.sy,1.02,m),t.oG=pt(t.oG,.72,m),t.oD=pt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<FP(g.type))&&(t.rieur=1),ei(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Xo(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function qH(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function OH(e){const t=m2(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=Mt(n/8);return t.cx=pt(r.cx,i[0],a),t.cy=pt(r.cy,i[1],a),t.th=pt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Xo(s)),t.reg=p2(o[0]-t.cx,o[1]-t.cy),t}if(n<io.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=Mt((n-8)/48),f=DP(i,a,c,o,l),d=RP(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=pt(pt(Math.PI/2,h,Mt((n-8)/10)),0,Mt((l-.75)/.25));const p=Tt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-Mt((n-10)/16);return s&&m>0&&(t.q=Xo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function pl(e){if(e.mode==="arrivee"){const t=Qf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?OH(e):_H(e)}function Di(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Rb=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Oa(e,t=.3){return(e.rnd()-.5)*2*t}function i1(e,t,n,o){Di(e,[t.cx+Oa(e,3),t.cy+12],n+Oa(e),o+Oa(e),{vie:20,r0:2.2,a:.32})}function _A(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();Di(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function UH(e,t){if(e.t<Fs&&e.t%3===0){const o=Rb(t);Di(e,[o[0],o[1]+Oa(e,1.5)],-.5,0)}if(o3(e.t))return;const n=BP(e.t);n===150&&Di(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&i1(e,t,0,1.3),(n===328||n===332||n===336)&&Di(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function NH(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?i1(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?_A(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?i1(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&i1(e,t,.2,1),o===76&&_A(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&Di(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function QH(e,t){const n=e.retourU;if(n>=9&&n<13&&Di(e,Rb(t),-1.3*Math.cos(t.th)+Oa(e),-1.3*Math.sin(t.th)+Oa(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Rb(t);Di(e,[o[0],o[1]+Oa(e,1.5)],-.6,0)}}function qA(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Fs:1/0;if(t===0&&!e.vitrail.choisi){const n=Qf(e.geo,Fs-1),o=Qf(e.geo,Nf);e.chemin=SP(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=MH(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||EH(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function jH(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<FP(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=$H(e),o=e.pose,r=n==="joueur"?[0,0]:p2(n[0]-o.cx,n[1]-o.cy);e.regard=[pt(e.regard[0],r[0],.3),pt(e.regard[1],r[1],.3)]}function GH(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Fs;if(t<io.vitrail.ferme[1])return null;const n=BA(e.chemin,t);if(!n)return null;const o=BA(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function zH(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&qA(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=RH?(e.mode="vie",e.regard=[0,0],e.pose=pl(e)):(e.pose=pl(e),UH(e,e.pose)),qA(e)):e.mode==="vie"?(jH(e),e.pose=pl(e),NH(e,e.pose)):(e.retourU++,e.retourU>=io.retour&&(e.mode="fini"),e.pose=pl(e),e.mode==="retour"&&QH(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,$P(e)):e.attente--))}function $P(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=pl(e)}function VH(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function IP(e,t){e.geste=t,e.gesteDepuis=e.v}function JH(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-io.retour-1;o<0?$P(e):e.attente=o}function WH(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ye,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ye,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ye,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function HH(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=H,Tm(e,t.queue),e.fill(),WH(e,t),e.restore()}function YH(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=DP(i,l,f,a,x),w=RP(i,l,f,a,Math.min(.999,Math.max(.001,x))),C=p2(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+C[0]*E,y:A[1]+C[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=Uf(1-(c-13)/60,.55,1),y=M=>d[M].helice?pt(1.3,2.4,Uf((m-1-M)/10)):pt(3,2.4,M/h)*pt(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],C=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),H)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Bs().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=H,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),H)}}function XH(e,t){e.fillStyle=nt;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function KH(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=H,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function Pg(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=jv(t.col),e.fill(),e.globalAlpha=1}}function ZH(e,t){const n=t.pose;XH(e,t);const o=t.mode==="arrivee"&&o3(t.t)&&t.chemin?wH(t.vitrail,t.chemin,t.t-Fs):null;if(o)for(const r of o.dos)Pg(e,r);if(YH(e,n,t.geo.K0[1]),HH(e,n),KH(e,n),o)for(const r of o.devant)Pg(e,r,yC.devant);for(const r of SH(t.vitrail,t.geo))Pg(e,r)}const bi=16,eY=30,_P=e=>Math.max(bi,Math.min(eY,Math.floor(e)));let an=null,Pt=null,xi=null,Bb=null,Fb=[0,0];function tY(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function jd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function qP(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function nY(){const e=jd();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function OP(e,t){const n=jd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function UP(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?OP(t.left+t.width/2,t.top+t.height/2):null}function Lp(e){if(!an||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=OP(e.clientX,e.clientY);t&&IP(an,t)}function NP(){if(!an)return;const e=UP(document.activeElement);e&&IP(an,e)}function oY(e){an&&VH(an,e.signal,UP(e.cible))}function rY(e){if(!Pt||!xi)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=_P(e.top),o=Math.round(e.width+2*bi),r=Math.round(e.height+bi+n),s=`${e.left-bi}px`,i=`${e.top-n}px`;Pt.style.left!==s&&(Pt.style.left=s),Pt.style.top!==i&&(Pt.style.top=i),(Pt.width!==Math.round(o*t)||Pt.height!==Math.round(r*t))&&(Pt.width=Math.round(o*t),Pt.height=Math.round(r*t),Pt.style.width=`${o}px`,Pt.style.height=`${r}px`),xi.setTransform(t,0,0,t,t*bi,t*n)}function sY(){const e=an;if(!e)return;const t=jd();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){Ru();return}if(xi&&Pt){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};rY(n);const o=_P(n.top);xi.clearRect(-bi,-o,n.width+2*bi,n.height+bi+o),ZH(xi,e),Qv(xi)}}function iY(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=jd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const QP=ea({step(){an&&(an.vitrail.rond=an.vitrail.feuilles.length?iY():null,zH(an))},draw:sY});function aY(){const e=an?GH(an):null;return e?{...e,x:e.x-Fb[0],y:e.y-Fb[1]}:null}function cY(e,t){Ru();const[n,o]=qP();Fb=[n,o];const{w:r,h:s}=nY(),i=Eu()?io.coinTel:io.coin,a=jd()?.r.top??125;an=FH({F:[e+n,t+o],K0:[i,.75],tige:io.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:tY()}),u.spectateur=!0,Pt=document.createElement("canvas"),Pt.className="zspectateur",Pt.setAttribute("aria-hidden","true"),document.body.appendChild(Pt),xi=Pt.getContext("2d"),Bb=K.ecouter(oY),document.addEventListener("pointerdown",Lp,{capture:!0,passive:!0}),document.addEventListener("pointermove",Lp,{capture:!0,passive:!0}),document.addEventListener("keydown",NP,{capture:!0}),QP.start()}function lY(e,t,n){if(!an)return;if(!(n>0)){Ru();return}const[o,r]=qP();JH(an,[e+o,t+r],n/1e3*60)}function Ru(){QP.stop(),Bb?.(),Bb=null,document.removeEventListener("pointerdown",Lp,{capture:!0}),document.removeEventListener("pointermove",Lp,{capture:!0}),document.removeEventListener("keydown",NP,{capture:!0}),Pt?.remove(),Pt=null,xi=null,an=null,u.spectateur=!1}const hn=tF;function OA(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const Tg=e=>Math.abs(e)<.001?0:e;function Dg(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=Tg(t.bx*hn.amorti),t.by=Tg(t.by*hn.amorti),t.bs=Tg(t.bs*hn.amorti))}function uY(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=hn.amorti,n.by*=hn.amorti,n.bs*=hn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function fY(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*hn.biais*Math.abs(m)*i,f+=h*g*hn.biais*Math.abs(m)*i,[l,f]}function dY(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<hn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+hn.epaisseur+o.s*.5;if(a>=c+hn.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=fY(d,h,l,f,a,c),g=OA(o);g.bx+=p*hn.prise,g.by+=m*hn.prise,g.bs+=J((p*-f+m*l)*hn.prise*hn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(hn.sortieMax,c-a);if(r!==null){const m=OA(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const jf=e=>{const t=J(e,0,1);return t*t*(3-2*t)},$b=e=>1-(1-J(e,0,1))**3;function hY(e,t){const n=J(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const jP=2.5*vn.depassement;function pY(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(vn.etalement*J(o,0,1))}function mY(e){const t=vn.elan*vn.trajet/(3+jP),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function gY(e,t,n){const o=e.arc;if(!o)return;const r=J(t/vn.trajet,0,1),s=hY(r,jP),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*$b(r);const l=o.r0+(e.spin??.08)*vn.trajet*.6*$b(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*jf((r-.6)/.4)}function GP(e){return 1-jf(e/vn.trajet)}function Ib(e){const t=(e+3)/vn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:vn.tache*$b(t),pigment:vn.pigment*.32*(1-jf(t*.9-.1)),eclat:1-jf(t*1.5)}}const zP=e=>e+vn.diffusion;function yY(e,t){const n=vn.diffusion*.35;return jf((e-(t-n))/n)}function bY(e){const t=e/vn.bondPas;return t<=0||t>=1?1:1+vn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let $n=[],xa=null,J0=null;function xY(){const e=new URLSearchParams(location.search).get("defi");return ql.find(t=>t===e)??null}function wle(e){J0=e}function VP(){$n=[],xa=null,J0=xY()}function vY(){Ki("sac"),$n=nn(ql);const e=$n[$n.length-1];if($n.length>1&&e===xa){const t=qe()*($n.length-1)|0;$n[$n.length-1]=$n[t],$n[t]=e}}function MY(){return $n.length||vY(),J0?(xa=J0,J0=null,$n=$n.filter(e=>e!==xa),xa):(xa=$n.pop(),xa)}const _b={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let bo=null,Un=null,Kn=null,Yn=null,er=null,un=null;const JP=1.2,WP=1.4;let Ep=2.4,qb=0,HP=0,Ob=!1,YP={x:0,y:0};function wY(){Un=null}function AY(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function a1(e,t){return`${bC} ${e}px ${t}`}function Ub(e){try{e.letterSpacing=xC}catch{}}function CY(e,t,n,o){try{const r=AY(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,VB));Ub(i),i.font=a1(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*JB);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=a1(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Ub(i),i.font=a1(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function XP(){return D1[Math.random()*D1.length|0]}function kY(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,YP={x:e.x,y:e.y},u.shards=[])}function LY(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of yd(o,e))t.push([r,a,c,o.w??ge]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ge]),t.push([r,s+i/2,s+a,o.w??ge])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:XP()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function EY(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:J(m,c,n-c),y:J(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??XP()})}}function SY(){if(!bo)return;const e=J(u.shards.length,170,460),t=CY(u.injName,bo.w,bo.h,e);if(!t||!t.points.length){u.shards=[];return}Ep=Math.max(1.6,t.step*.68),Un={cx:bo.cx,cy:bo.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{Kn=document.createElement("canvas"),Kn.width=Math.round(t.pw*JP*n),Kn.height=Math.round(t.ph*WP*n),Yn=Kn.getContext("2d"),er=document.createElement("canvas"),er.width=Kn.width,er.height=Kn.height,un=er.getContext("2d")}catch{Kn=null,Yn=null,er=null,un=null}EY(u.shards,t.points.length,u.width,u.height,YP);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=bo.cx+m[0],p.ty=bo.cy+m[1],p.keep=!0,p.cf=p.col??H,p.depart=pY(m[0],c,Math.random()),p.pose=p.depart+vn.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-bo.cy,d.x-bo.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}qb=l.reduce((f,d)=>Math.max(f,d.pose??0),0),Ob=n7(),HP=zP(qb)+(Ob?0:vn.bondPas)}const Rg=new Map;function UA(e,t){const n=`${e}${t?"+":""}`;if(Rg.has(n))return Rg.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return Rg.set(n,o),o}function KP(e,t,n,o){Ub(e),e.font=a1(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=H,e.fillText(t.txt,n,o)}function PY(e){if(Un){if(u.injPhase==="mot"){TY(e,Un);return}u.injPhase==="tirage"&&(e.save(),KP(e,Un,Un.cx,Un.cy),e.restore())}}function TY(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Ib(n-h.pose);if(p.pigment<=.005)continue;const m=UA(h.cf??H,!1);if(!m)continue;const g=Ep*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=UA("#000000",!0);if(!un||!er||!Yn||!Kn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*JP,i=t.ph*WP,a=t.cx-s/2,c=t.cy-i/2,l=zP(qb);Yn.setTransform(1,0,0,1,0,0),Yn.clearRect(0,0,Kn.width,Kn.height),Yn.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Ep*Ib(n-h.pose).rayon;p<=0||Yn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=yY(n,l);f>0&&(Yn.globalAlpha=f,Yn.fillStyle="#000",Yn.fillRect(0,0,s,i),Yn.globalAlpha=1),un.setTransform(1,0,0,1,0,0),un.globalCompositeOperation="source-over",un.clearRect(0,0,er.width,er.height),un.setTransform(r,0,0,r,0,0);const d=Ob?1:bY(n-l);un.translate(s/2,i/2),un.scale(d,d),KP(un,t,0,0),un.globalCompositeOperation="destination-in",un.setTransform(1,0,0,1,0,0),un.drawImage(Kn,0,0),un.globalCompositeOperation="source-over",e.drawImage(er,a,c,s,i)}function ZP(){D("tiScoreSlot")?.classList.remove("on"),kP(),u.tapArm=!1}function DY(){D("tawInject")?.classList.add("on")}function RY(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function BY(){ZP();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}bo={cx:r,cy:s,w:n,h:o}}let Ua=0,Rl=0,Gf=!1;const FY=T1.attente;function e7(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function $Y(e,t,n){return Math.floor(e7(e,t)*vf(n))}function t7(){Ua&&clearTimeout(Ua),Rl&&clearTimeout(Rl),Ua=0,Rl=0}function n7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function o7(){Ua&&clearTimeout(Ua),Ua=0,!(Gf||!u.injecting)&&(Gf=!0,D("tiScoreSlot")?.classList.add("on"),Ac.onStake(Math.floor(u.souffle),Math.max(1,u.mult),vf(dH())))}function IY(e){Gf&&mt.setMult(vf(e))}function _Y(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(uH(IY),t7(),Gf=!1,u.tapArm=!0,Ua=setTimeout(o7,FY))}function NA(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function qY(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=J((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function QA(e){const t=aY();t&&dY(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?GP(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function OY(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/GB);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=jB&&(u.relic=null,LY(),cY(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)NA(n,.994,e,t),Dg(n);if(QA(null),u.injT>=zB){BY();const n=MY();u.chosenKey=n,u.injName=_b[n].toUpperCase(),SY(),ZP(),DY(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){qY(o,n),Dg(o);continue}const r=o.depart??0;if(n<r){NA(o,.95,e,t),Dg(o);continue}o.arc||mY(o),gY(o,n-r,Ep),uY(o,GP(n-r)),o.a=Ib(n-(o.pose??0)).eclat}QA(n),n>=HP&&(u.shards=[],Kn=null,Yn=null,er=null,un=null,bo=null,_Y())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<gC),u.injPhase!=="tirage"}function UY(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=fH();o7(),u.mise=$Y(u.souffle,u.mult,e);const t=mt.valider(u.mise),n=u.chosenKey,o=()=>{if(Rl=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){Rl=setTimeout(o,400);return}Ac.onLaunch(n,e)}},r=n7()?0:ut.lancer+(t?mP:0);return r>0?Rl=setTimeout(o,r):o(),!0}function r7(){t7(),kP(),Gf=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,bo=null,Un=null,Kn=null,Yn=null,er=null,un=null}function NY(){const e=D("tawCanvas");if(!Un||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Un.txt,fs:Un.fs,fam:Un.fam,weight:bC,track:xC,x:t.left+Un.cx,y:t.top+Un.cy}}catch{return null}}const Ke={active:!1,dx:0,dy:0,cote:0},zf=Math.PI/180;function s7(e,t){const n=e*zf,o=t*zf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function i7(e,t){const n=t*zf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function a7(e){return{pitch:Math.atan2(e.y,e.z)/zf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/zf}}function Nb(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Qb(e){const t=(Math.abs(e)-Aa.mort)/Aa.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Aa.courbe)}function QY(e,t){let n=Qb(Nb(e.roll,t.roll)),o=Qb(Nb(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function c7(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function l7(){return(Math.round(c7())%360+360)%360}const nu=new Map;let jA=null,va=[],GA=0;function u7(){nu.clear(),va=[],Ke.dx=0,Ke.dy=0,Ke.cote=0}function jY(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function c1(e){D("taw")?.classList.toggle("prise",e)}function GY(e,t,n=performance.now()){if(e===null||t===null)return;const o=l7(),r=a7(i7(s7(e,t),o));o!==jA&&(jA=o,va=[],Ke.dx=0,Ke.dy=0,Ke.cote=0,c1(!1));let s=nu.get(o);if(!s){if(va.length||(GA=n,c1(!0)),va.push(r),n-GA<Aa.prise){zA();return}s=jY(va),nu.set(o,s),va=[],c1(!1)}const i=QY(r,s);Ke.dx+=(i.dx-Ke.dx)*Aa.lissage,Ke.dy+=(i.dy-Ke.dy)*Aa.lissage,Ke.cote+=(Qb(Nb(r.roll,s.roll))-Ke.cote)*Aa.lissage,Math.abs(Ke.dx)<.02&&(Ke.dx=0),Math.abs(Ke.dy)<.02&&(Ke.dy=0),Math.abs(Ke.cote)<.02&&(Ke.cote=0),zA()}function zA(){Ke.active||(Ke.active=!0,D("taw")?.classList.add("tilt"))}let VA=!1,JA=!1,aa=null;const Sp=new Set;function WA(){JA||(JA=!0,window.addEventListener("deviceorientation",zY))}function zY(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(Sp.size){const n=a7(i7(s7(e.beta,e.gamma),c7()));for(const o of Sp)o(n,t)}GY(e.beta,e.gamma,t)}function Pp(){if(aa)return aa;if(typeof matchMedia!="function"||!matchMedia(gd).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(WA(),aa=Promise.resolve(!0),aa):(aa=t.call(e).then(n=>(n==="granted"&&WA(),n==="granted")).catch(()=>(aa=null,!1)),aa)}function f7(e){return Sp.add(e),()=>Sp.delete(e)}function VY(e){nu.clear(),nu.set(l7(),{...e}),va=[],c1(!1)}function d7(){return nu.size>0}function JY(){if(VA||(VA=!0,!matchMedia(gd).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){Pp();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||Pp().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const _n={u:!1,d:!1,l:!1,r:!1},qn={active:!1,dx:0,dy:0};function WY(){let e=0,t=0,n=0;const o=_n.l||_n.r||_n.u||_n.d;return qn.active?(e=qn.dx,t=qn.dy,n=e):o||!Ke.active?(_n.l&&(e-=1),_n.r&&(e+=1),_n.u&&(t-=1),_n.d&&(t+=1),n=e):(e=Ke.dx,t=Ke.dy,n=Ke.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function g2(){_n.u=!1,_n.d=!1,_n.l=!1,_n.r=!1,qn.active=!1,qn.dx=0,qn.dy=0}function HA(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let YA=!1;function HY(e){YA||(YA=!0,Lr(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return _9(),t.preventDefault(),!0;const n=HA(t);return n?(_n[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=HA(t);n&&(_n[n]=!1)}),rv(g2),JY(),XY(),YY(e),KY(e))}function YY(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function XY(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(qn.dx=0,qn.dy=0):(qn.dx=l/d,qn.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}qn.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,qn.active=!1,qn.dx=0,qn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function KY(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():_9()})}function Oc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:mk()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(EW(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,Ad(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:av})),u.lives<=0?(Ac.onDeath(),!0):!1)}function ZY(){const e=Math.floor(u.souffle);u.souffle=0,u0(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:av}),u.mult>1&&(u.mult=1,Ad(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,Ac.onDeath()}function eX(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*f$(pf())*JC(u.width)*aq(),u.targetGap=J(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function tX(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*Ql(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function nX(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*Ql(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<gn+s?(a=2*(gn+s)-a,r<0&&(r=-r)):a>t-gn-s&&(a=2*(t-gn-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||Ps(l)||Hr(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??ge;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=J(i,d[0],d[2]),p=J(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,C=a-d[1],E=d[3]-a,k=Math.min(A,w,C,E);k===A?(b=-1,M=0,i=d[0]-s):k===w?(b=1,M=0,i=d[2]+s):k===C?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&Rk(e)}const ti={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function oX(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*ti.ecart+0,y:u.birdY+t*ti.ecart+o,vx:e*ti.elan,vy:t*ti.elan,life:ti.vie,maxLife:ti.vie,r0:2,a:.26,glycine:n})}function XA(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=WY();gU(e,t,n);const r=!u.apercu&&!u.dlLock&&(!Ca()||W1())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=ki*(u.injecting?.45:1)*Math.min(1,n),C=x<0?l$(u.currentSpeed*u.slowMul):1,E=u.birdX,k=u.birdY;u.birdX=J(u.birdX+x*w*C,Be,u.width-Be),u.birdY=J(u.birdY+A*w,gn+Be,u.height-gn-Be),s=(u.birdX-E)/(ki*C),i=(u.birdY-k)/ki}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=y$(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=x$();r&&u.smokeTimer%ti.tous===0&&s<-.35&&oX(1,0,c),cJ(),sJ();for(const x of u.smoke)x.vx===void 0?x.x-=Fe.derive:(x.x+=x.vx-(x.derive??ti.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;u.smoke=u.smoke.filter(x=>x.life>0),oJ(r,i,c),GJ(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/lv),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!Ul("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/ZB)),!u.injecting&&!u.dlLock&&!Ul("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/eF)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?B0.relique:u.slowActive?B0.ralenti:1;if(u.frein=p$(u.frein,l),u.slowMul=u.frein*u.bouVit,eX(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(mq(),gq(ZY))return!1;yJ(),zG(),rz(o)}_m(),AL();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const x=J((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(DB-1)*x*u.tn.fade}const d=f*u.bouVit*a$(u.width,u.height)*(u.apercu?UB:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),xq();const h=u.progress+c$(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*OB),g=!u.injecting&&!xv(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!$w());g&&!O1(u)&&gL.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=QB&&(hJ(),u.relicTimer=mC)),y&&u.mult<ry&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(pJ(),u.braiseTimer=IB)),u.spawnTimer<=0&&(!u.injecting&&VI()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!xJ()&&(!Ca()||iq())&&!$w()&&(u.svPhase==="salve"?kJ():HI()),u.spawnTimer=u.svPhase==="salve"?vJ(m):m));for(const x of u.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)tX(x);else if(x.bouncy)nX(x);else if(x.libre){const A=(x.plaqT??0)>0?u.tnScroll:Ql(x.x);x.x+=((x.vx0??0)-u.currentSpeed*A)*u.slowMul,x.y=(x.y??0)+(x.vy0??0)*u.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*u.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*u.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*u.slowMul)}else{let A=-u.currentSpeed*(x.t==="couloir"?u.tnScroll:Ql(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*u.slowMul,x.y=(x.y??0)+w*u.slowMul}if(qI(),bq(),yq(),$J(),sq()&&zj(),u.obs=u.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<u.width+80),!u.injecting&&(!Ca()||W1())){for(const x of u.obs)if(!(x.dead||x.inerte||Ps(x)||Hr(x))){if(x.t==="gate"){if(Tr(x,()=>VM(x))&&Oc())return!1;const A=x.cy??0,w=x.gap??0,C=x.w??ge;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+C/2<=u.birdX)if(x.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>A-w/2&&u.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;u.progress+=E,u.souffle+=E,x.flash=16,u.floats.push({x:x.x+C/2,y:A,t:`+${E}`,life:42,col:Wa}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:x.x+C/2,y:A-22,t:"+50",life:60,col:Wa}),pW()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(Tr(x,()=>fJ(x))&&Oc())return!1}else if(x.t==="couloir"){if(Tr(x,()=>JM(x))&&Oc())return!1;!x.passe&&x.x+(x.w??ge)<=u.birdX&&(x.passe=!0,u.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,Tr(x,()=>gA(x,7))&&Oc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];hy(x).map((C,E)=>[(A[E]??4)*Math.cos(C),(A[E]??4)*Math.sin(C)]).forEach((C,E)=>{x.nested&&E===1?u.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:f4(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...Q1("bomb")}):u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,Tr(x,()=>dJ(x,8))&&Oc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];hy(x).map((C,E)=>[(A[E]??8.5)*Math.cos(C),(A[E]??8.5)*Math.sin(C)]).forEach((C,E)=>{if(x.nested&&E===1){u.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:f4(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...Q1("bombsq")});return}u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),Tr(x,()=>gA(x,(x.s??0)*.5))){x.dead=!0;const A=u.lives<(x.rare?Mv:ko);A&&u.lives++,u.apercu||(u.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&Rq())}}else if(mJ(x))gJ(x);else if(Tr(x,()=>F9(x))&&Oc())return!1}}for(const x of u.floats)x.y-=.6,x.life--;u.floats=u.floats.filter(x=>x.life>0),PW(),kI(),u.cueillette&&++u.cueillette.age>=kW&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!Ca()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:b}=u;if(b&&!u.injecting){const x=u.currentSpeed*u.slowMul*u.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)u.braise=null;else if(TM()&&gG(b,x)||b.noir)yG(b)&&(u.braise=null);else if(wy(b))b.trem=(b.trem??0)+1,b.rot+=Qr.vrille*b.trem/Math.max(1,Qr.tremble),b.trem>=Qr.tremble&&hL();else{const A=u.birdX-b.x,w=u.birdY-b.y,C=Bt+b.s*.7;A*A+w*w<C*C&&(u.braise=null,u.mult=Math.min(ry,u.mult+1),Ad(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:qi}))}}else b&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(wy(M))M.trem=(M.trem??0)+1,M.trem>=Zr.tremble&&pL();else{const x=u.birdX-M.x,A=u.birdY-M.y,w=Bt+M.s*.7;x*x+A*A<w*w&&u.dlPhase==="none"&&!Us()&&!O1(u)&&Ac.onRelicCaptured()}return KI(),Oq(),mG(),gW(),HJ(),sW(Z()),lW(Z()),tO(),IO(),OY()}let KA=null,Ma=null,ZA=!1;function e6(e,t){t!==ZA&&(ZA=t,e?.classList.toggle("plie",t))}function rX(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==KA&&(KA=e,Ma=e.getContext("2d")),!Ma)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return Ma.setTransform(s,0,0,s,0,0),Ma.clearRect(0,0,o.width,o.height),Ma.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function ni(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function r3(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function t6(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function jb(e,t,n,o){if(o<=n||e.length<2)return[];const r=[t6(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(t6(e,t,o)),r}function Rr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function sX(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=r3(e);return jb(e,r,0,r[r.length-1]*t)}function n6(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function o6(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:Rr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function iX(e,t,n,o,r,s,i){const a=Math.min(o+He,t.boite.x1+r),c=Sd(e),l=[];for(let C=s;C<a;C+=3)l.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&l.push(C+r);l.push(a),l.sort((C,E)=>C-E);const f=e.xBouche+r,d=J(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const C of l){const E=C-r;if(C>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...o6(h,r,d),...n6(h,r,a).slice(1)),g.push(...o6(p,r,d),...n6(p,r,a).slice(1));break}C>f-d||(m.push([C,Ld(e,n,E)]),g.push([C,Ed(e,n,E)]))}const M=e.xPente-c+r,x=C=>C>=Qm?C:0,A=x(J(M-s,0,i)),w=x(J(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function aX(e,t,n,o,r,s,i){const a=l=>_L(t,l[0]-r,l[1]),c=t.grille?void 0:l=>YO(t,l[0]-r,l[1]);return qO(cX(iX(e,t,n,o,r,s,i)),Qm,!0,void 0,a,c)}function cX(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...Rr(i,[0,-1],[1,0],o),...s(t,e.nH),...Rr(a,[1,0],[0,1],r),...Rr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...Rr(c,[-1,0],[0,-1],o),Rr(i,[0,-1],[1,0],o)[0]]}function lX(e,t,n){const o=-He,r=e+He,s=-He,i=t+He,a=Math.max(0,n-He),c=[[o,t/2],...Rr([o,s],[0,-1],[1,0],a),...Rr([r,s],[1,0],[0,1],a),[r,t/2]],l=r3(c),f=l[l.length-1];return c.push(...Rr([r,i],[0,1],[-1,0],a),...Rr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+He-a+Math.PI*a/2}}function uX(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=lX(t,n,o),c=r3(s),l=c[c.length-1],f=(1-r)*a,d=[jb(s,c,f,i-f),jb(s,c,i+f,l-f)];for(const h of d)ni(e,h)}function fX(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),e6(t,!1);return}e.style.display="block";const r=rX(e,t);if(!r||!Ma)return;e6(t,!0);const s=Ma,{width:i,height:a}=u;s.strokeStyle=H,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=Pd(),h=o.ploie,p=Math.max(0,r.rayon-He);if(c==="arrivee"){const m=Z(),g=Math.min(u.dlXG,n.xBouche+u.dlS);ni(s,aX(n,o,a,i,u.dlS,g,p));const y=m?1:Td(n);for(const b of o.murs){const M=jL(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,ni(s,sX(b.base,m?1:M).map(([x,A])=>[x+u.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of np(o,d,f))ni(s,m);for(const m of o.murs)ni(s,sc(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)ni(s,FL(g));const m=re.sortie;r6(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...np(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[sc(g.base,g.graine,d,f,h,10),g.graine])];if(l-re.effondre<dX)for(const[g,y]of m)ni(s,h7(g,y));u.lives>0&&l>=Fr.recadre&&r6(s,i,a,r.rayon,(l-Fr.recadre)/(Fr.recadreFin-Fr.recadre));return}}const dX=120;function r6(e,t,n,o,r){const s=Mr(r/.45),i=Mr((r-.4)/.45),a=Math.max(0,o-He);if(i<=0&&s>0){const c=(t/2+He-a)*s;for(const l of[-He,n+He])ni(e,[[t/2-c,l],[t/2+c,l]])}i>0&&uX(e,t,n,o,i)}function h7(e,t){const n=Math.max(0,u.dlT-re.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function hX(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){gX(e,t);return}let[o,r]=rc(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=Z()||!m?1:J(Td(m)*1.5,0,1)}else n==="porte"?i=Mr((u.dlT/re.porte-.35)/.65):n==="effondre"&&([o,r]=h7([[o,r]],.5)[0]);if(s<=.01)return;const a=$a(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?H:Ye,p=h===H?Ye:H;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ye,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=H,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const pX=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function mX(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=nt,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function gX(e,t){const n=u.dlT,o=re.sortie,r=Z(),s=NL(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*Mr(n/30):.7;mX(e,s.x,s.y,s.r,s.tourne,f,H,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...yX(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:$a(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=J(i.k,0,1),e.fillStyle=H,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=$a(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=$a(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=nt;for(const d of pX){const h=f+2+d.v*(1-(1-J(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=nt,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function yX(e){const[t,n]=rc(e,e.sortie);return{x:t,y:n}}const bX=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function p7(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=H,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=H,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=nt;const i=a=>r[a];for(const[a,c,l]of bX){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Gb=Fr,zb=pi,Bn=(e,t)=>e[t];function xX(e,t){return Li.large*(1-t*(1-J((1-e)/.2,.35,1)))}const kh=new Float32Array(Jo),Lh=new Float32Array(Jo);function vX(e,t,n){const o=t.t;if(o>=zb.retraitFin)return;const r=Bn(t.qx,0),s=Bn(t.qy,0),i=Bn(t.qx,Jo-1),a=Bn(t.qy,Jo-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<Gb.accroche?1:At((o-zb.lache)/8);for(let p=0;p<Jo;p++){const m=p/(Jo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);kh[p]=Bn(t.qx,p)+l*g,Lh[p]=Bn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Jo-1,p+1),b=Bn(kh,y)-Bn(kh,g),M=Bn(Lh,y)-Bn(Lh,g),x=Math.hypot(b,M)||1,A=m*xX(p/(Jo-1),d)/2;return[Bn(kh,p)-M/x*A,Bn(Lh,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Jo;p++)e.lineTo(...h(p,1));for(let p=Jo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function MX(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function m7(e,t,n,o){if(t.t<Gb.accroche||t.t>=zb.mue+Gb.efface)return;e.save(),e.globalAlpha*=1-dI(t.t);const r=Bn(t.qx,0)-t.vuX,s=Bn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])MX(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,Li.large,o);e.restore()}function wX(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,vX(e,t,n),m7(e,t,!1,n),e.restore())}function AX(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,m7(e,t,!0,n),e.restore())}const CX="Esquive et retiens le chemin.";function g7(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:V(11,o,1,0),v:V(11,o,2,0),allume:V(11,o,3,0),depart:V(11,o,4,0),phase:V(11,o,5,0)*Math.PI*2,taille:V(11,o,6,0),angle:V(11,o,7,0)*Math.PI*2,elan:V(11,o,8,0)}))}function y7(){const e=Oo,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function kX(e,t=!1){const n=Oo,o=e*q,r=y7();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function Bg(e,t,n,o,r,s,i=Oo.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function LX(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(d,h,p,m=!0)=>{const g=Math.round(Math.max(0,Math.min(1,p))*100)/100,y=g>0?h:m&&d.textContent||"",b=`${y}|${g}`;r.get(d)!==b&&(r.set(d,b),d.textContent!==y&&(d.textContent=y),d.style.opacity=String(g),d.style.visibility=g>0?"":"hidden")},i=document.createTextNode(""),a=document.createElement("span");a.className="te-roue";const c=document.createElement("span");c.className="te-neuf",a.append(c),o.append(i,a);let l="";const f=(d,h,p,m)=>{const g=Math.round(Math.max(0,Math.min(1,h))*100)/100,y=Math.round(Math.max(0,Math.min(1,m))*100)/100,b=g>0?d:o.textContent||"",M=`${b}|${g}|${p}|${y}`;if(l===M)return;l=M;const x=b.lastIndexOf(" "),[A,w]=x<0?[b,""]:[b.slice(0,x+1),b.slice(x+1)];i.data!==A&&(i.data=A),c.textContent!==w&&(c.textContent=w),a.dataset.avant!==p&&(a.dataset.avant=p),a.style.setProperty("--roule",String(y)),o.style.opacity=String(g),o.style.visibility=g>0?"":"hidden"};return{annonce(d){s(n,CX,d??0,d!==null)},etiquette(d,h,p){f(d,h,p?.avant??"",p?.roule??1)},mesurerAnnonce(d){return ap(n,d)},mesurerEtiquette(d){return ap(o,d)},retirer(){t.remove()}}}function b7(e,t,n,o,r=0){if(!r){e.textAlign="center",e.fillText(t,n,o);return}const s=a=>e.measureText(a).width,i=n-sM(t,s,r)/2;e.textAlign="left";for(const a of bE(t,s,r))a.signe.trim()&&e.fillText(a.signe,i+a.x0,o)}function EX(e,t,n,o,r=0){const s=document.createElement("canvas"),i=s.getContext("2d",{willReadFrequently:!0});if(!i)return[];i.font=t;const a=Math.ceil(sM(e,f=>i.measureText(f).width,r));s.width=a+4,s.height=Math.ceil(n*1.4+4),i.font=t,i.textBaseline="middle",i.fillStyle="#000",b7(i,e,s.width/2,s.height/2,r);const c=i.getImageData(0,0,s.width,s.height).data,l=[];for(let f=o/2;f<s.height;f+=o)for(let d=o/2;d<s.width;d+=o)c[(Math.floor(f)*s.width+Math.floor(d))*4+3]>60&&l.push([d-s.width/2,f-s.height/2]);return l}const Eh=new Map;function s3(e){const t=`${e.police}|${e.texte}|${e.espace??0}`;let n=Eh.get(t);return n||(n=g7(EX(e.texte,e.police,e.corps,Math.max(2,e.corps*Oo.pas),e.espace)),Eh.size>8&&Eh.clear(),Eh.set(t,n)),n}function x7(e,t){if(typeof e.measureText!="function")return[];e.save(),e.font=t.police;const n=FN(t.texte,t.x,o=>e.measureText(o).width,t.espace);return e.restore(),n.every(o=>o.x1>=o.x0)&&n.some(o=>o.x1>o.x0)?n:[]}const Sh=new Map;function SX(e,t){const n=`${t.police}|${t.texte}|${t.x}|${t.espace??0}`;let o=Sh.get(n);return o||(o=xE(x7(e,t)),Sh.size>8&&Sh.clear(),Sh.set(n,o)),o}function PX(e,t,n,o){const r=e.globalAlpha;e.save(),e.font=t.police,e.textBaseline="middle",e.fillStyle=t.couleur??`rgb(${Re.etoiles[0]})`,n.forEach((s,i)=>{const a=ME(Hm(i),o);a<=.01||(e.save(),e.beginPath(),e.rect(Math.max(s.x0,t.x-1e4),t.y-2*t.corps,Math.min(s.x1,t.x+1e4)-Math.max(s.x0,t.x-1e4),4*t.corps),e.clip(),e.globalAlpha=r*a,b7(e,t.texte,t.x,t.y,t.espace),e.restore())}),e.restore(),e.globalAlpha=r}const s6=(e,t)=>(e%t+t)%t,Uc=8;function v7(e,t,n,o,r={dx:0,dy:0},s=!1,i=0){if(n<0)return;const a=Oo,c=s3(t);if(!c.length)return;const l=SX(e,t);l.length&&PX(e,t,l,n);const f=Array.from({length:Uc},()=>new Path2D),d=Array.from({length:Uc},()=>new Path2D);for(const p of c){const m=t.x+p.tx,g=l.length?vE(l,m):0,y=_N(g,n,!1,s),{part:b,eclat:M}=y,x=y.alpha*(i>0?UN(b,i):1);if(x<=.01)continue;const A=t.y+p.ty,w=o.x+p.u*o.w,C=o.y+p.v*o.h,E=qN(p,b),k=m+(w-m)*b+Math.sin(b*Math.PI)*(p.v-.5)*a.courbe+E.dx,P=A+(C-A)*b+E.dy,S=b>0&&!i?o.x+s6(k+r.dx*b-o.x,o.w):k,T=b>0&&!i?o.y+s6(P+r.dy*b-o.y,o.h):P,$=.85+.15*Math.sin(n*5+p.phase),B=a.etoile.r*(.6+.8*p.taille)*b+a.eclat.r*M,_=(a.etoile.force*b+$*M)*x,F=Math.min(Uc-1,Math.floor(_*Uc));if(!(F<=0)&&(d[F].moveTo(S+B,T),d[F].arc(S,T,B,0,Math.PI*2),M>.05)){const R=a.eclat.halo*M;f[F].moveTo(S+R,T),f[F].arc(S,T,R,0,Math.PI*2)}}const h=Re.etoiles[0];for(let p=1;p<Uc;p++){const m=(p+.5)/Uc;e.fillStyle=`rgba(${h},${(m*a.eclat.force).toFixed(3)})`,e.fill(f[p]),e.fillStyle=`rgba(${h},${m.toFixed(3)})`,e.fill(d[p])}}let m0=null,g0=null;function TX(e,t,n){const o=Cf(e,t);return{x:(Z()?0:-n*q*I.derive)+o.x,y:o.y}}function DX(e,t,n,o,r){if(Z())return;const s=y7(),i=t.age*q,a=Math.round(s.lu/q),c=TX(t,n,t.age);(t.age<a||g0?.tube!==t)&&(g0={tube:t,...c}),!(i<s.lu)&&(m0?.tube!==t&&(m0={tube:t,texte:r()}),m0.texte&&v7(e,m0.texte,i-s.lu,o,{dx:c.x-g0.x,dy:c.y-g0.y}))}let l1=null;function RX(e,t,n,o,r){if(Z()||t<0)return;if(l1?.cle!==n){const a=r(),c=a?s3(a).map(l=>a.x+l.tx):[];l1={cle:n,texte:a,nuage:a&&c.length?ON(a,Math.min(...c),Math.max(...c),B1.etiquette.nuage):null}}const{texte:s,nuage:i}=l1;s&&v7(e,s,t,i??o,void 0,!1,B1.etiquette.nuage.eteint)}function BX(){m0=null,g0=null,l1=null}let u1=null;function FX(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=yM({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*Ls.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*Ls.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:g7(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function $X(e,t){const n=Math.round(t.h*Ls.corps),o=`${e}|${n}`;return u1?.cle!==o&&(u1={cle:o,texte:FX(e,n)}),u1.texte}let Tp=[],Hn=null;function IX(){return Tp}const i6=(e,t)=>(e%t+t)%t,e0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Nc=8;function _X(e,t,n,o,r,s){if(Tp=[],!n){Hn=null;return}const i=Oo,a=Ls,c=Z(),l=o*q,f=n.repondu>=0?n.repondu*q:1/0,d=Cf(t,r),h={x:(c?0:-t.age*q*I.derive)+d.x,y:d.y};l<f||!Hn?Hn={tube:t,x:h.x,y:h.y,dx:0,dy:0}:Hn.tube!==t?Object.assign(Hn,{tube:t,x:h.x,y:h.y}):(Hn.dx+=h.x-Hn.x,Hn.dy+=h.y-Hn.y,Hn.x=h.x,Hn.y=h.y);const{dx:p,dy:m}=Hn,g=$X(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=yM(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=Jn(r),C=M.map((T,$)=>JQ(n,$,o,c)),E=Array.from({length:Nc},()=>new Path2D),k=Array.from({length:Nc},()=>new Path2D);g.etoiles.forEach((T,$)=>{const B=C[g.ligne[$]];if(B<=0)return;const _=c?B:e0((B-T.allume*.75)/.25);let F=0;if(l>=f){const ie=i.disperse*(1-i.ecart);F=c?1:e0((l-f-T.depart*i.disperse*i.ecart)/ie)}if(_<=.01)return;const R=1-F,U=Bg(x+T.tx,A+T.ty,x,y,w.cx,w.cy,a.fuite),O=s.x+T.u*s.w,W=s.y+T.v*s.h,j=U.x+(O-U.x)*F+Math.sin(F*Math.PI)*(T.v-.5)*40,Y=U.y+(W-U.y)*F,ee=F>0?s.x+i6(j+p*F-s.x,s.w):j,le=F>0?s.y+i6(Y+m*F-s.y,s.h):Y,z=.85+.15*Math.sin(l*5+T.phase),Q=i.etoile.r*(.6+.8*T.taille)*F+i.eclat.r*U.s*R,X=(i.etoile.force*F+z*R)*_,te=Math.min(Nc-1,Math.floor(X*Nc));if(!(te<=0)&&(k[te].moveTo(ee+Q,le),k[te].arc(ee,le,Q,0,Math.PI*2),R>.05)){const ie=i.eclat.halo*U.s*R;E[te].moveTo(ee+ie,le),E[te].arc(ee,le,ie,0,Math.PI*2)}});const P=OX(n),S=P&&l>=f?UX(Re.etoiles[0],kw(P,n.precedent),e0((l-f)/a.teinte)):Re.etoiles[0];for(let T=1;T<Nc;T++){const $=(T+.5)/Nc;e.fillStyle=`rgba(${S},${($*i.eclat.force).toFixed(3)})`,e.fill(E[T]),e.fillStyle=`rgba(${S},${$.toFixed(3)})`,e.fill(k[T])}l>=f+i.disperse||M.forEach((T,$)=>{if(!T.reponse)return;const B=C[$];if(B<=0)return;const _=g.lignes[$],F=Bg(x+_.g-a.ecart*b,A+_.y,x,y,w.cx,w.cy,a.fuite),R=Bg(x+_.d,A+_.y,x,y,w.cx,w.cy,a.fuite),U=T.reponse===P;let O=B,W=1;if(l>=f){const ie=(l-f)/i.disperse;U?(W=1+1.2*Math.sin(Math.min(1,ie*2)*Math.PI*.5),O*=1-e0((ie-.4)/.6)):O*=1-e0(ie*3)}const j=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+$),Y=Math.max(2.5,a.etoile.r*b*F.s)*j*W,ee=Math.max(8,a.etoile.halo*b*F.s)*j*W,le=kw(T.reponse,n.precedent);O>.01&&qX(e,F.x,F.y,Y,ee,le,O);const z=b*a.interligne*Math.min(F.s,R.s),Q=a.cible,X=Math.min(F.x-ee,R.x)-Q,te=Math.max(R.x,F.x+ee)+Q;Tp.push({reponse:T.reponse,texte:T.texte,x:F.x,y:F.y,r:Y,boite:{x:X,y:(F.y+R.y)/2-z/2,w:te-X,h:z},ouverte:B>=1&&!n.mode})})}function qX(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=Ls.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${Re.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function OX(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function UX(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function NX(){u1=null,Tp=[],Hn=null}const QX=2,M7=Math.PI*2,{trait:ou,juste:a6,faux:jX}=oe.couleurs;function Vb(e,t,n,o,r,s,i,a=1,c=1,l=1,f=!0){const d=t.pts[n],h=t.sols[n],p=Xm(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],h);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*oe.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=oe.filsPas){const C=d[w];if(C.z-h<.4)continue;const[E,k]=p(C,h),[P,S]=p(C,C.z);e.moveTo(E,k),e.lineTo(P,S)}e.globalAlpha=g*oe.fils*c,e.lineWidth=oe.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],d[w].z);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*oe.trainee*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*l,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,w7(e,y,b,r*1.6);const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,M7),e.fillStyle=o,e.fill(),e.globalAlpha=g}function GX(e,t,n,o,r){if(r<=0||o.trace<=0)return;const s=e.globalAlpha;e.save(),ru(e,o.boite,oe.carte.rayon*o.s),e.clip(),e.globalAlpha=s*r*$E(t,n).alpha*o.trace,Vb(e,t,n,ou,2.2,1,o),e.restore(),e.globalAlpha=s}function w7(e,t,n,o){e.beginPath(),e.arc(t,n,o,0,M7),e.fillStyle=Re.fond,e.fill(),e.lineWidth=1.3,e.stroke()}function ru(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}function Jb(e,t,n=!1){const{pl:o,dy:r}=t,s=i=>{e.translate(o.cx,o.cy),e.rotate(i),e.translate(-o.cx,-o.cy)};if(n){o.angle&&s(-o.angle),r&&e.translate(0,-r);return}r&&e.translate(0,r),o.angle&&s(o.angle)}const Ph=1e5;function zX(e,t){Jb(e,t),ru(e,t.pl.boite,oe.carte.rayon*t.pl.s),e.rect(-Ph,-Ph,2*Ph,2*Ph),Jb(e,t,!0),e.clip("evenodd")}function A7(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=oe.carte,c=e.globalAlpha,l=t.pts.map((h,p)=>{const m=na(t,p,n);if(m.alpha<=0||m.boite.x+m.boite.w<n.x-m.boite.h)return null;const g=i?i(p):{part:1,alpha:1,marques:1};if(g.alpha<=0)return null;const y=s?s(p,m):0;if(y>=1)return null;let b=0;if(!r&&g.alpha<1){const M=La(n);b=-(1-g.alpha)*(m.cy-(M.y+M.h/2))}return{pl:m,e:g,l:y,dy:b}}),f=BE(t,r),d=VX(f.k,f.juste?a6:jX);for(let h=t.pts.length-1;h>=0;h--){const p=l[h];if(!p)continue;const{pl:m,e:g,l:y}=p,b=$E(t,h),M=y>0?Math.pow(1-y,1.6):1,x=y>0?(1-y)*(1-y):1,A=y>0?1+(QX-1)*y:1,w=c*o*g.alpha*m.alpha;e.save();for(let k=0;k<h;k++){const P=l[k];P&&zX(e,P)}Jb(e,p),ru(e,m.boite,a.rayon*m.s);const C=b.tenu;e.strokeStyle=d,e.globalAlpha=w*x*(C?a.bordPris:a.bord)*(g.bord??1),e.lineWidth=C?1.6:1,g.bord!==0&&e.stroke(),m.trace>0&&(e.save(),e.clip(),e.globalAlpha=w*b.alpha*m.trace,Vb(e,t,h,d,2.2,g.part,m,M,x,A,!0),h===t.iVrai&&FE(t)&&(e.globalAlpha=w*m.trace,Vb(e,t,h,a6,3,iQ(t,r),m,M,x,A,!1)),e.restore());const E=w*x*m.trace*(g.marques??1);E>0&&(HX(e,EE(m),C,d,E),JX(e,h+1,m,d,E),m.trace>0&&(e.save(),ru(e,m.boite,a.rayon*m.s),e.clip(),WX(e,t,h,m,d,E*m.trace),e.restore())),e.restore()}e.globalAlpha=c}function VX(e,t){if(e<=0)return ou;if(e>=1)return t;const n=parseInt(ou.slice(1),16),o=parseInt(t.slice(1),16);let r="#";for(const s of[16,8,0]){const i=Math.round((n>>s&255)+((o>>s&255)-(n>>s&255))*e);r+=i.toString(16).padStart(2,"0")}return r.toUpperCase()}function JX(e,t,n,o,r){const s=oe.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function WX(e,t,n,o,r,s){const i=oe.carte.depart,a=Math.round(i.corps*o.s);e.font=`500 ${a}px Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;const c=e.measureText(c6).width,l=HN(t,n,o,c,a);e.globalAlpha=s*i.force,e.fillStyle=r,e.textAlign="left",e.textBaseline="top",e.fillText(c6,l.x,l.y)}const c6="Départ";function HX(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:oe.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,ru(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const t0=8;function Wb(e,t,n,o=n,r=null,s=null){if(t.eclat<0)return;const i=t.eclat*q,a=pQ(t,n,o,i,r);if(!a.length)return;const c=dM(t.sortie),l=c<0?1:1-jy(c),f=[];for(const d of a){if(s&&s==="cadre"!==d.cadre)continue;const h=yQ(d,i);f.push(d.cadre?{...h,alpha:h.alpha*l}:h)}i3(e,f)}function i3(e,t){const n=Array.from({length:t0},()=>[]);for(const r of t){const s=Math.min(t0-1,Math.floor(r.alpha*t0));s<=0||r.r<=0||n[s].push(r.x,r.y,r.r)}const o=Re.etoiles[0];for(let r=1;r<t0;r++){const s=n[r];if(s.length){e.fillStyle=`rgba(${o},${((r+.5)/t0).toFixed(3)})`,e.beginPath();for(let i=0;i+2<s.length;i+=3)e.moveTo(s[i]+s[i+2],s[i+1]),e.arc(s[i],s[i+1],s[i+2],0,Math.PI*2);e.fill()}}}const Hb=2.2*1.6;function YX(e,t,n,o,r,s=!1){const i=xQ(t,s),a=dM(t.sortie,s);if(i<0||a>=MQ)return;const c=oe.carte,l=na(n,0,r),f=c.rayon*l.s,d=e.globalAlpha;e.save(),ru(e,l.boite,f);const h=jy(a)*l.alpha;h>0&&(e.globalAlpha=d*h*c.bord,e.strokeStyle=ou,e.lineWidth=1,e.stroke(),e.globalAlpha=d,GX(e,n,0,l,jy(a)));const p=Jm(t,Jn(o)),m=OE(i,p,{x:l.ax,y:l.ay},Hb);m.point>0&&(e.globalAlpha=d*m.point*l.alpha,e.strokeStyle=ou,w7(e,l.ax,l.ay,Hb)),m.balle>0&&(e.globalAlpha=d*m.balle,Wm(e,m.x,m.y,m.r,{balle:t.balle,w:yv(t),contact:Cm(t.roulis),lisere:Ye,liseA:Math.min(1,m.r/p.r)})),e.restore(),e.globalAlpha=d}function XX(e,t,n,o,r=!1){const s=vQ(dM(t.sortie,r));if(s<=0)return;const i=na(n,0,o);C7(e,i.ax,i.ay,s,e.globalAlpha*i.alpha,Re.etoiles[0])}function C7(e,t,n,o,r,s){const i=sn.depart.carte.eclat;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=r*i.force;const a=i.halo*(.5+.5*o),c=e.createRadialGradient(t,n,0,t,n,a);c.addColorStop(0,`rgba(${s},${(.9*o).toFixed(3)})`),c.addColorStop(.25,`rgba(${s},${(.35*o).toFixed(3)})`),c.addColorStop(1,`rgba(${s},0)`),e.fillStyle=c,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill();const l=i.rais*o,f=1.6*o+.4;e.fillStyle=`rgba(${s},${(.85*o).toFixed(3)})`,e.beginPath(),e.moveTo(t-l,n),e.lineTo(t,n-f),e.lineTo(t+l,n),e.lineTo(t,n+f),e.closePath(),e.moveTo(t,n-l),e.lineTo(t+f,n),e.lineTo(t,n+l),e.lineTo(t-f,n),e.closePath(),e.fill(),e.restore()}let Vf=null;function KX(e,t,n,o=!1,r=()=>[]){o||t.verdict<0||Vf?.ch!==t&&(Vf={ch:t,texte:n(),tete:ZX(e,r())})}function ZX(e,t){return t.map((n,o)=>({plaque:n,points:NN(n.texte,s3(n.texte)),lettres:x7(e,n.texte),reglage:o===0?Ae.question:Ae.valider,slot:31+2*o}))}function eK(e){return Vf?.ch===e?Vf.tete:[]}function tK(){Vf=null}let Th=null;function k7(e,t){const n=`${t.x}|${t.y}|${t.w}|${t.h}`;return(Th?.ch!==e||Th.cle!==n)&&(Th={ch:e,cle:n,s:{trace:RQ(e,t),tete:eK(e)}}),Th.s}function L7(e,t,n,o){e.beginPath();for(let r=0;r<=24;r++){const s=t(n+(o-n)*r/24);r?e.lineTo(s.x,s.y):e.moveTo(s.x,s.y)}}function l6(e,t,n,o){const r=EQ(o);A7(e,t,n,r.carte,!1,null,l=>l===t.ici?{part:r.trace,alpha:1,marques:r.marques,bord:0}:l>t.ici?{part:1,alpha:r.pile,marques:r.pile}:{part:0,alpha:0,marques:0});const s=Fd(gM(t,n)).point,i=IQ(),a=i.length,c=e.globalAlpha;e.strokeStyle=ou,e.lineWidth=1.6,e.lineCap="round",i.forEach((l,f)=>{const d=Gy(l,o);d<=.01||(e.globalAlpha=c*oe.carte.bordPris*d,L7(e,s,zy+f/a,zy+(f+1)/a),e.stroke())}),e.globalAlpha=c}function E7(e,t,n){const o=e.globalAlpha;for(const r of t){const s=GE(r),i=r.plaque,a=i.texte,c=QE(r);if(e.font=a.police,e.textAlign="center",e.textBaseline="middle",e.fillStyle=i.couleur,s.texte.forEach((d,h)=>{const p=Gy(d,n);if(p<=.01)return;const m=Math.max(c[h].x0,a.x-1e4),g=Math.min(c[h].x1,a.x+1e4);e.save(),e.beginPath(),e.rect(m,a.y-2*a.corps,g-m,4*a.corps),e.clip(),e.globalAlpha=o*p,e.fillText(a.texte,a.x,a.y),e.restore()}),i.trait<=0)continue;const l=Fd(i.cadre).point,f=s.cadre.length;e.strokeStyle=i.bord,e.lineWidth=i.trait,e.lineCap="butt",s.cadre.forEach((d,h)=>{const p=Gy(d,n);p<=.01||(e.globalAlpha=o*p,L7(e,l,h/f,(h+1)/f),e.stroke())})}e.globalAlpha=o}function nK(e,t,n,o,r,s,i,a){const c=gM(n,s),l=Vm(t.avance,t),f=k7(n,s);E7(e,f.tete,o);const d=zE(t,r,i,c,f,a),h=[];for(const x of d){const A=UQ(t,r,l,x.cible);if(!A)continue;const w=VE(x,o,A.x,A.y);"rond"in x.cible&&(w.alpha*=1-w.pris+w.pris*Math.pow(A.force,Ae.rond.pale)),h.push(w)}i3(e,h);const{x:p,y:m}=c.depart,g=TQ(o);g>0&&C7(e,p,m,g,e.globalAlpha,Re.etoiles[0]);const y=SQ(o);if(y<=0||y>=1)return;const b=Jm(t,Jn(r)),M=PQ(y,b,c.depart,Hb);Wm(e,M.x,M.y,M.r,{balle:t.balle,w:yv(t),contact:Cm(t.roulis),lisere:Ye,liseA:Math.min(1,M.r/b.r)})}function oK(e,t,n,o,r,s,i){const a=k7(n,s);E7(e,a.tete,o);const c=zE(t,r,i,gM(n,s),a);i3(e,c.map(l=>VE(l,o,l.xe,l.ye,1/0)))}const rK=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},sK=8,iK=350,aK=.0015;function Hs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function cK(e){const t=Hs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Hs("div","tc-tete"),o=Hs("div","tc-textes"),r=Hs("p","tc-question",DE),s=Hs("p","tc-verdict");s.setAttribute("role","status");const i=Hs("p","tc-aide");o.append(r,s,i);const a=Hs("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Hs("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let l=null;c.addEventListener("click",()=>{l&&SE(l)}),a.addEventListener("click",()=>{l&&TE(l)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){l=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Er(g),C=A?g.verdict*q:-1,E=Z(),k=BE(g,E),P=Math.round(k.k*100);d(n,`${P},${k.juste}`,()=>{n.style.setProperty("--tc-eclat",`${P}%`),n.style.setProperty("--tc-eclat-couleur",`var(--espace-${k.juste?"juste":"faux"})`)});const S=!w||Km(g,E),T=A?E?Math.max(0,1-C/Oo.disperse):S?1:0:1;m(r,T);const $=oe.question,B=A?E?C>=$.verdictDe?1:0:rK((C-$.verdictDe)/$.verdictEn):0,_=nQ(g);d(s,_,()=>{s.textContent=_}),m(s,B);const F=A?x:"";d(i,F,()=>{i.textContent=F}),m(i,B);const R=PE(g),U=A&&S&&!E;d(a,`${A},${R},${M},${U}`,()=>{h(a,M&&!A||U),a.disabled=!R});const O=A?g.choisi===g.ici:g.coche===g.ici,W=g.bascule<0&&g.glisse===0,j=EE(na(g,g.ici,y)),Y=W?`${j.x-y.x},${j.y-y.y},${j.w}`:"part";d(c,`${O},${A},${w},${Y}`,()=>{c.setAttribute("aria-checked",String(O)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,W),W&&Object.assign(c.style,{left:`${j.x-y.x}px`,top:`${j.y-y.y}px`,width:`${j.w}px`,height:`${j.h}px`})})},mesurerQuestion(g){return ap(r,g)},mesurerPlaques(g){return[xw(r,g),xw(a,g)].filter(y=>y!==null)},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,ae(t),t.remove()}}}function lK(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},l=m=>{const g=La(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=l(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),ww(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,C]=l(y),E=r.z0*A.d/Math.max(r.d0,1);cp(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-C-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>sK&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){cp(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){ww(g,M/La(y).ecart);return}ZN(g,(s.dernierY-m.clientY)/(La(y).h*oe.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const C=Math.max(1,performance.now()-g.t)/1e3;XN(y,(m.clientX-g.x)/La(b).ecart/C);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!YN(y,b,x,A))return;const w=performance.now();w-i<iK?(eQ(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),KN(g,Math.exp(-m.deltaY*aK)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const S7=.05;function Dp(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of RS){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+S7;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function P7(e,t,n,o,r=S7,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=BS[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-yi/2)*o-r,c+(d.v-yi/2)*o-r,yi*o+2*r,yi*o+2*r)}}e.clip()}function uK(e,t,n,o,r){if(t.echelle<=.01)return;const s=o2(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>_a){e.beginPath();for(const c of BS[n])c.h<=r||e.rect(t.x+(c.u-yi/2)*s-.1,t.y+(c.v-yi/2)*s-.1,yi*s+.2,yi*s+.2);e.clip()}e.fillStyle=Ye,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=H,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=H,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function T7(e,t,n,o,r,s,i,a=!1){const c=rG(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=H,e.fill(),e.globalAlpha*=ft.lisereA,e.lineWidth=ft.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let f1=null;function fK(e,t,n){const o=`${e.x}|${e.y}|${n}`;return f1?.cle!==o&&(f1={cle:o,ch:iG(e,t)}),f1.ch}Pu(()=>{f1=null});let mn=null,tr=null,ml=null,Yb=null,W0=null;const Dr=(e,t)=>({x:0,y:0,w:e,h:t});function D7(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const dK=()=>D7().y;function R7(e,t){const{x:n,y:o}=D7();return{x:n,y:0,w:e,h:t+o}}const Na=(e,t)=>{const n=dK();return{x:0,y:-n,w:e,h:t+n}};function B7(){const e=u.gcTube,t=!!e&&!!e.arret&&!!RM()&&!Z(),n=Id(u.gcEssais,u.gcT,Z());if(e&&n>=0)return{rogne:wo(),rayonMax:1/0,zephyr:!1,lueur:1,reprise:kQ(n)};const o={rogne:wo(),rayonMax:1/0,zephyr:!t,lueur:1};return u.gcT<Zj&&!Z()?{...o,balle:hK}:o}function hK(e,t,n,o,r){const s=u.gcT,i=o/Gi;T7(e,s,t,n,i,u.height,Ye);const a=Ky(s);if(!(a>=Tf)){if(a<=_a){r();return}e.save(),Dp(e,a,t,n,i),r(),e.restore()}}let Fn=null;function pK(){const e=D("cassureFond"),t=N.largeur,n=N.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!Fn||Fn.canvas!==e){const s=e.getContext("2d");if(!s)return null;Fn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(Fn.l!==t||Fn.h!==n||Fn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),Fn.l=t,Fn.h=n,Fn.dpr=o);const{ctx:r}=Fn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function F7(){Fn&&(Fn.canvas.width=0,Fn.canvas.height=0,Fn=null)}function mK(e,t){const n=u.gcTube,o=u.gcPhase,r=Z(),s=!r&&!!n&&n.eclat>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(fv(n.sortie,r).verre>0||s||n.sortie*q<SC)||o==="retour"&&s&&Uo()<Vn.fermeture[1];if(!n||!i){F7();return}const a=pK();if(!a)return;if(a.translate(N.origine.x,N.origine.y),o==="effondrement"||o==="entree"){yK(a,e,t);return}if(o==="retour"){gK(a,n,e,t);return}const c=a.globalAlpha;a.globalAlpha=c*NQ(u.gcEssais,u.gcT,r),u.gcQuestion&&_X(a,n,u.gcQuestion,u.gcT,Dr(e,t),wo()),Uy(a,n,Dr(e,t),B7());const l=Id(u.gcEssais,u.gcT,r),f=u.gcEssais?.cartes;l>=0&&f&&nK(a,n,f,l,Dr(e,t),Na(e,t),wo(),u.gcEssais?.avance??0);const d=RM(),h=_E(Na(e,t),d);if(r||Wb(a,n,Dr(e,t),wo(),h,"ciel"),$7(a,n,e,t,r),d&&YX(a,n,d,Dr(e,t),Na(e,t),r),r||Wb(a,n,Dr(e,t),wo(),h,"cadre"),!u.gcQuestion&&Vy(u.gcEssais)&&DX(a,n,Dr(e,t),wo(),()=>{const p=D("tawCanvas");return tr&&p?tr.mesurerAnnonce(p):null}),!u.gcQuestion&&!Vy(u.gcEssais)&&u.gcEssais){const p=XE(u.gcEssais,u.gcT,r);RX(a,p.brise,`${u.gcEssais.depuis}|${p.texte}`,wo(),()=>{const m=D("tawCanvas");return tr&&m?tr.mesurerEtiquette(m):null})}a.globalAlpha=c}Pu(F7);function $7(e,t,n,o,r){const s=u.gcChoix,i=mM(s,r);i<0||!s||oK(e,t,s,i,Dr(n,o),Na(n,o),wo())}function gK(e,t,n,o){const r=Uo(),s=Rs(Mc(r),!1),i=s.r*uL(r);if(!(i>.5))return;const a=Dr(n,o),c=Jn(a),l=i/oM(),f=wo(),d={x:c.cx+(f.x-s.x)/l,y:c.cy+(f.y-s.y)/l,w:f.w/l,h:f.h/l};e.save(),e.beginPath(),e.arc(s.x,s.y,i,0,Math.PI*2),e.clip(),e.translate(s.x,s.y),e.scale(l,l),e.translate(-c.cx,-c.cy),Wb(e,t,a,d,_E(Na(n,o),RM())),$7(e,t,n,o,!1),e.restore()}function yK(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=Dr(t,n),i=e.globalAlpha;if(Z()){const T=_o(r).entree;if(T<=0)return;e.globalAlpha=i*T,Uy(e,o,s,B7()),e.globalAlpha=i;return}const a=_v(r);if(a<bK)return;const c=Rs(r,!1),l=Rs(Math.max(es,r-LN),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=Jn(s),d=c.r/oM(),h=wo(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const b=(T,$)=>[f.cx+(T-c.x)/d,f.cy+($-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Uy(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:l.r/d*(1+xK),zephyr:!1,lueur:ZE(r)}),e.restore();const C=h.x-l.x,E=h.x+h.w-l.x,k=h.y-l.y,P=h.y+h.h-l.y;Math.max(Math.hypot(C,k),Math.hypot(E,k),Math.hypot(C,P),Math.hypot(E,P))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const bK=.01,xK=.05;let y0={stick:"",bandeau:""};const u6=new WeakMap;function f6(e){const t=N.largeur,n=N.hauteur,o=`${t}|${n}|${N.origine.x}|${N.origine.y}`,r=u6.get(e);if(r&&r.cle===o)return r.t;const s=e.getBoundingClientRect(),i=D("lavisFond")?.getBoundingClientRect();let a=Vn.main;if(t>0&&n>0&&s.width>0&&s.height>0){const c=s.left+s.width/2-(i?.left??0),l=s.top+s.height/2-(i?.top??0);a=Y_(Xk(c,l,t,n,ta(Se)))}return u6.set(e,{cle:o,t:a}),a}function vK(e,t,n){if(u.gcPhase!=="retour")return;const o=Uo(),r=Z(),s=u.gcChoix;if(mn){const l=r&&s?Math.round(fL(o)*100)/100:0;l>0&&s?mn.poser(s,R7(t,n),l,!1):mn.cacher()}const i=`${Math.round(o*60)}`;i!==y0.bandeau&&(y0.bandeau=i,wL((l,f,d)=>C4(o,f6(d),r)));const a=D("tawStick"),c=a?C4(o,f6(a),r).toFixed(2):"";a&&c!==y0.stick&&(y0.stick=c,a.style.opacity=c==="1.00"?"":c)}function MK(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=Na(t,n),s=u.gcChoix,i=Z();if(kK(),CK(Vy(u.gcEssais)?!u.gcQuestion&&!s?kX(o.age,i):0:null,XE(u.gcEssais,u.gcT,i)),!s){mn?.cacher();const f=Id(u.gcEssais,u.gcT,i),d=u.gcEssais?.cartes;return f>=0&&d&&l6(e,d,r,f),!0}const a=mM(s,i);if(a>=0)return mn?.cacher(),l6(e,s,r,a),!0;const c=jN(o,i);KX(e,s,wK,i,AK),A7(e,s,r,1,i,null,f=>zN(o,f,i)),XX(e,o,s,r,i);const l=D("tawCanvas");return l&&LK(l).poser(s,R7(t,n),c,d1()),!0}function wK(){const e=D("tawCanvas");return mn&&e?mn.mesurerQuestion(e):null}function AK(){const e=D("tawCanvas");return mn&&e?mn.mesurerPlaques(e):[]}function CK(e,t){if(!(!tr&&(e??0)<=0&&t.alpha<=0)){if(!tr){const n=D("tawStage");if(!n)return;tr=LX(n)}tr.annonce(e),tr.etiquette(t.texte,t.alpha,t)}}function kK(){const e=u.gcQuestion,t=IX(),n=D("tawCanvas");if(!e||!n||!t.length&&!ml)return;if(!ml){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),ml={racine:l,boutons:new Map,ecrit:""}}const o=ml,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",yM(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),BM(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function LK(e){return mn||(mn=cK(D("tawStage")??e.parentElement??document.body),Yb=lK(e,()=>({ch:u.gcChoix,b:Na(u.width,u.height),ouvert:d1()})),W0=t=>{const n=u.gcChoix;if(!(!n||!d1())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")oQ(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||rQ(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",W0,!0),mn.racine.addEventListener("click",t=>{d1()||(t.preventDefault(),t.stopPropagation())},!0),mn)}function d1(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&VN(u.gcTube)}function EK(){mn?.retirer(),mn=null,ml?.racine.remove(),ml=null,tr?.retirer(),tr=null,BX(),tK(),NX(),Yb?.(),Yb=null,W0&&window.removeEventListener("keydown",W0,!0),W0=null}function SK(){EK(),y0={stick:"",bandeau:""}}Pu(SK);let v,h1=null;function Go(e){return h1??e}function PK(e){v=e}let d6=!1,h6=!1;function TK(e,t){if(e===d6&&t===h6)return;d6=e,h6=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function Rp(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function DK(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;Rp(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;Rp(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function I7(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function _7(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);I7(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function q7(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);I7(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Xb(e,t){v.fillStyle=e;for(let n=0;n<4;n++)_7(t,n);v.fillStyle=Od(e,.35);for(let n=0;n<4;n++)q7(t,n)}function RK(e,t,n){v.fillStyle=e,_7(t,n),v.fillStyle=Od(e,.35),q7(t,n)}function O7(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function BK(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function Kb(e,t){if(e.muet)return;const n=hy(e),o=(.3+.7*J((e.life??0)/Math.max(1,e.fuse??1),0,1))*Bl;v.save(),v.globalAlpha=o,v.strokeStyle=H,v.fillStyle=H,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*BK(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Dh(e){return e==="mote"?Ha:qi}function FK(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-wm/2)}function U7(e,t,n,o,r,s=Am.lavis){vS(v,e,t,n,o,r,s)}function N7(e){const{couleur:t,alpha:n}=Jh(e*Zr.terniT,Lu);return{couleur:t,alpha:n,queue:Od(t,Li.encre),alphaQueue:n*Li.opacite}}function $K(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=N7(e.terni);wX(v,e,t,n)}function IK(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=N7(e.terni);AX(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,U7(0,0,e.largeur,t,e.a*n),v.restore())}function Zb(e){const t=e.y??0;if(e.t==="bomb"){const o=_d(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=qd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function _K(e){const t=e.gc,n=LM(e),o=u.gcT,r=e.x-t.x0,s=Pi(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Wa:Go(nt):Go(H),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&p6(a.poly,r,s);v.fill();for(let a=i?Qa:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||Q7(Yj(l))!==a||(c||v.beginPath(),p6(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/Qa,v.fill())}v.globalAlpha=n,Bl=n*PS(e),(e.t==="bomb"||e.t==="bombsq")&&Bl>0&&Kb(e,Zb(e)),Bl=1,v.globalAlpha=1}const Qa=8;function Q7(e){return Math.max(0,Math.min(Qa,Math.round(e*Qa)))}function p6(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let Bl=1,b0=1;function ex(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Wa:Go(nt);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ge;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Xb(Ln(Dh("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Jh(e.terni,Ln(qi),Qr),o=n?n.couleur:Ln(Dh("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Jh(e.terni,Ln(qi),Qr),o=n?n.couleur:Ln(Dh("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?RK(o,s,e.branche):Xb(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:Ln(Dh("mote")),alpha:1}:Jh(e.terni,Ln(Ha)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=wm,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=Go(nt);const n=YC(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=Go(H);for(const{cote:n,rect:o}of Os(e,u.height)){const[r,s,i,a]=o,c=yS(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=Go(H),v.strokeStyle=Go(H),v.lineWidth=2;const n=_d(e);v.beginPath(),v.arc(e.x,t,n,0,7),fp(e)?v.stroke():v.fill(),Kb(e,Zb(e));return}if(e.t==="bombsq"){v.fillStyle=Go(H),v.strokeStyle=Go(H),v.lineWidth=2;const n=qd(e);Rp(e.x-n,t-n,n*2,n*2,3),fp(e)?v.stroke():v.fill(),Kb(e,Zb(e));return}if(e.t==="heart"){const n=e.rare?Ha:Lu,o=e.rare&&!Z()?xW(e.battu??0):1,r=(e.s??0)*kM*o;U7(e.x,t,r,n,1,Am.cueilli),e.rare&&(v.globalAlpha=.75*b0,v.strokeStyle=Od(n,.35),v.lineWidth=.8,v.beginPath(),xS(v,e.x,t,r+pn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=Go(H),v.strokeStyle=Go(H),v.lineWidth=2,DK(e)}function qK(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function m6(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*qK(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const g6=new WeakMap;function OK(e){const t=rn()*yn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*yn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=H;const i=t*FB+Ov()*yn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(g6.get(e)??0)+1;g6.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,m6(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,m6(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function y6(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ye,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=H,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=H,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function j7(e,t,n=1){y6(2,-5,e,t,n),y6(2,5,e,t,n)}function UK(){v.strokeStyle=Ye,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function b6(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=H,v.lineWidth=1,v.lineJoin="round",v.fillStyle=Sf(Ye,et.papier),Rp(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=ZJ(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ye,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=a3(r),v.fillStyle=H,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(j0[0]).width,M=v.measureText(j0[1]).width,x=-wb(s,b,M,r)/2;for(const A of JJ(s,b,M,r))v.fillText(j0[A.i],x+A.x,.5);v.restore()}function a3(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function NK(){if(u.apercu)return;const{bulles:e}=u.peur,t=Z(),n=t?XJ(a2()):0;if(t?n===0:e.length===0)return;v.save(),v.font=a3(et.corps);const o=v.measureText(j0[0]).width,r=v.measureText(j0[1]).width;if(t){const s=wb(n,o,r,et.corps)+2*KJ,i=K9(u.birdX,u.birdY,s,u.width);b6(i.x,i.y,s,i.h,et.corps,n,0,1,1,i.tx,i.ty)}else{const s=wb(1,o,r,et.corps);for(const i of e){const a=YJ(i,s,u.width,u.height);b6(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function x6(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=a3(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ye,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=H,v.fillText(e,0,.5),v.restore()}function QK(){if(!u.apercu){if(Z()){const e=aW(K9(u.birdX,u.birdY,0,u.width).h);e&&x6(e.texte,e.x,e.y,zt.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=iW(e);x6(Z9(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function jK(){const e=u.cueillette;if(!e||Z())return;const t=AW(e.age);t!==null&&ex({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ha:Lu,o=wW(e.age);for(const r of e.rare?vW(e.age):o?[o]:[])v.strokeStyle=Sf(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const Qc=[2,80,87],p1=[40,171,186],GK=[74,145,159],Jf=()=>qm(GK),tx=[1,99,111],v6=[24,102,113],G7=[15,109,122],zK=[171,211,235],VK=[3,79,88],Pn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,JK=18;function bn(e,t){const n=1/(Qs()||1),o=Math.min(255,(Qc[0]+(p1[0]-Qc[0])*e)*n),r=Math.min(255,(Qc[1]+(p1[1]-Qc[1])*e)*n),s=Math.min(255,(Qc[2]+(p1[2]-Qc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function c3(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function vi(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?D$(l,r,s):[0,0],h=e*(1+t*(.5+.5*c3(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function Bp(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function Mi(e,t=!0){const n=e.length,o=Bp(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=Bp(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function M6(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=J((.5+.5*c3(l-n*1.7,t*1.4))*o,0,1),d=Bp(e,a===0?i-1:a-1,a),h=Bp(e,a,c),p=e[a];v.strokeStyle=bn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let Fg=null;function WK(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function HK(){if(u.bouOn){const e=u.bouPh,t=ne.r,n=ne.dur-u.bouT-(Z()?0:ne.ondeImplo),o=J(n/JK,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=ne.endWin){const x=u.bouT/ne.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(u.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,Pn(Jf(),0)),h.addColorStop(.66,Pn(Jf(),(.06*r).toFixed(3))),h.addColorStop(.88,Pn(tx,(.18*r).toFixed(3))),h.addColorStop(1,Pn(tx,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=vi(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=bn(.06,.2*r),Mi(y),Mi(vi(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=vi(t*p,.3+a,e*.85+.6,m,g,f),M=vi(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=bn(.22,.42*r),Mi(b),Mi(M,!1),v.fill("evenodd"),M6(b,e*.85,m,i,r,1.1),M6(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*c3(A,e*.7+x*.13),C=(.86+.04*Math.sin(e*.9+x))*t,E=C+(.1+.12*w)*t,k=.16*Math.sin(e*.6+x*1.7),P=J(w*i,0,1);v.strokeStyle=bn(P,(.1+.3*P)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*C,Math.sin(A)*C);const S=A+k,T=(C+E)/2;v.quadraticCurveTo(Math.cos(S)*T,Math.sin(S)*T,Math.cos(A+k*.4)*E,Math.sin(A+k*.4)*E),v.stroke()}Fg??=WK();for(const x of Fg){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=J((A-.76)/.4,0,1)*i;v.fillStyle=bn(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else Fg=null;rZ(),iZ(),aZ(),lZ()}function YK(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!Z()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=Pn(Jf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,Pn(v6,0)),r.addColorStop(1,Pn(v6,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const XK={bleue:Oi,rouge:ku};function KK(){if(!Z())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=Sf(Ln(XK[e.cote]),Number((ht.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function ZK(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,ne.r*.8,u.birdX,u.birdY,ne.chaleurR);return e.addColorStop(0,Pn(p1,.95)),e.addColorStop(.25,Pn(Jf(),.8)),e.addColorStop(.6,Pn(tx,.35)),e.addColorStop(1,Pn(G7,0)),e}function eZ(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function tZ(e){const t=ne.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ge;return Math.abs(J(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function nZ(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function oZ(e){const t=e.bouFis;if(!t)return;const n=J((t.t+1)/ne.fisDur,0,1),o=e.w??ge,r=nZ(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Os(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=J(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=bn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function rZ(){if(u.bouOnde<0||!u.bouOn||Z())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=ne.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<ne.ondeImplo){const a=u.bouOnde/ne.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(Mi(vi(f,.08,s*.9,s*.3)),v.strokeStyle=bn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,Pn(zK,(.85*d).toFixed(3))),h.addColorStop(.5,Pn(Jf(),(.45*d).toFixed(3))),h.addColorStop(1,Pn(G7,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-ne.ondeImplo)/ne.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;Mi(vi(l,.1,s*.9,s*.3)),v.fillStyle=bn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=bn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);Mi(vi(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=bn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function sZ(e,t){if(e===0){O7(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function iZ(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?J(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),sZ(e.forme,e.s),v.globalAlpha=t,v.fillStyle=H,v.fill(),v.fillStyle=bn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function aZ(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=J(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=bn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=nt):(v.globalAlpha=1,v.fillStyle=bn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function cZ(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?Pn(VK,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function lZ(){if(u.bouPop<0)return;const e=u.bouPop/rk,t=1-(1-e)*(1-e)*(1-e),n=ne.r+(u.bouPopR*1.05-ne.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=bn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),Mi(vi(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=bn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function uZ(){const{braise:e}=u;if(!e)return;v.save();const t=Ln(qi);v.fillStyle=t;const n=e.noir?[]:Rv(e,Qr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!Z()?$k(e.trem,Qr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=qS(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{OS(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}Xb(t,e.s),v.restore()}function fZ(){const{relic:e}=u;if(!e)return;v.save();const t=Ln(Ha);if(!u.injecting){v.fillStyle=t;for(const r of Rv(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!Z()?$k(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=FK(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=wm,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function dZ(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=Ln(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=Ln(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function hZ(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function pZ(){if(u.shards.length){v.save();for(const e of u.shards){let t=J(e.s/6,.25,1);if(e.a!==void 0&&(t*=J(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of hZ(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?jv(e.col):H,v.fill(),v.restore()}}v.restore()}}function mZ(){if(u.pulses.length){v.save(),v.strokeStyle=H,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/gC;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function gZ(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=J(J(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let $g=!1;function yZ(){v.globalAlpha=1;for(const e of uJ(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>ek(i.glycine??0,i.life/i.maxLife*T9(i)*tk(Pm,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function bZ(){const e=u.gcPhase,t=e==="retour"?eq(Uo()):e==="montee"||e==="effondrement"||e==="entree"?k_(u.gcT):0;if(t<=.01)return;const n=Nl(Bs(),Ss()),o=ze.lisere.largeur;for(let r=Qa;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||Ps(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?Q7(LM(a)):Qa)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&fp(a))!==s)){for(const l of Pj(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=ze.lisere.force*t*r/Qa,v.lineWidth=s?CM+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function z7(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=H,v.strokeStyle=H,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(xZ()||MZ()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!$g){$g=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),z7(e),v.restore(),$g=!1;return}const n=sU();if(u.dlBoule>0||n>0){TZ(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const x=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/x)%2===1}const r=u.rebuildT>0?1-u.rebuildT/hC:1;if(u.rebuildT>0){v.save(),v.fillStyle=H;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+x*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(A)*w,u.birdY+Math.sin(A)*w),v.rotate(A+r*3),O7(0,0,C),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=Tu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=Z(),a=u.gcPhase==="montee"?V7(u.gcT,i):0,c=u.gcPhase==="montee"?l3(u.gcT,i):0,l=u.gcPremier,f=u.gcT-Ne.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?x=>(l.noirZephyr.get(x)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(x,A)=>(l.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>_a||d;g&&(v.save(),Dp(v,a,0,0,1,h));const y=dW(s.rot,i);y?(v.beginPath(),k$(s.queue).forEach((x,A)=>{const[w,C]=y(x);A?v.lineTo(w,C):v.moveTo(w,C)}),v.closePath()):Tm(v,s.queue),o?v.stroke():v.fill();const b=u.gcPhase==="montee"&&i?eL(u.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=Zv,v.strokeStyle=Nl(Bs(),Ss()),v.stroke(),v.globalAlpha=x,v.strokeStyle=H,v.lineWidth=1.5}g&&v.restore();const M=c>_a||p;if(M){v.save();const x=u.gcPhase==="montee"?xf(u.gcT):0;P7(v,c,SM(x),o2(x),void 0,m)}if(u.stunTimer>0)v.strokeStyle=H,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=u.cueillette!==null&&CW(u.cueillette.age),A=u.gcPhase==="montee",w=A?xf(u.gcT):V9(i);if(x)UK();else if(w>.01){const C=A?J7(Rs(u.gcT,i),u.birdX,u.birdY,1,w):VJ(...dp(u.lookX,u.lookY),i),E=y?(k,P)=>{const[S,T]=y([k,P],eo.yeux);return[S-k,T-P]}:void 0;bd(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:et.yeux),C,E)}else{const[C,E]=dp(u.lookX,u.lookY);j7(C,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function V7(e,t){return e<bc?Ky(Math.max(0,e-Ne.relais),t):Ky(e,t)}function l3(e,t){return e<bc?Iw(Math.max(0,e-Ne.relais),t):Iw(e,t)}function xZ(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=Z(),t={x:u.birdX,y:u.birdY},n=rM(e),o=bM(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&Ig(o,0,o.alpha*(1-o.roule)),o.roule>0&&Ig(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=Nl(Bs(),Ss());T7(v,r,o.x,o.y,o.echelle,u.height,s);const i=PM(r)>.01;return Ig(o,o.roule,o.alpha,V7(r,!1),i),i&&vZ(o,t,n),!0}function vZ(e,t,n){const o=u.gcT,r=xf(o),s=Tu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=SM(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=fK(t,n,EN()),p=lG(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=l3(o,!1);m>=Tf||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>uK(v,g,y,r,m)),v.restore())}function MZ(){if(u.gcPhase!=="retour")return!1;const e=Uo();if(Z()){const r=tq(e);return r>=1?!1:(r>0&&AZ(u.birdX,u.birdY,r),!0)}if(e>=Vn.main)return!1;const t=re.boule;if(e>=Vn.mue[0])return w6(u.birdX,u.birdY,t,oq(e),0,wZ()),!0;const n=Rs(Se,!1),o=nq(e,n,{x:u.birdX,y:u.birdY},u.height,t);return o&&w6(o.x,o.y,t*o.taille,1,o.choc,o.tour),!0}function wZ(){const e=Rs(Se,!1),t=Math.hypot(u.birdX-e.x,u.birdY-e.y);return Math.sign(u.birdX-e.x)*t/re.boule}function w6(e,t,n,o,r,s){const{tasse:i,tour:a,repli:c,yeux:l,rond:f,bond:d,rot:h,sx:p,sy:m}=gk(o),g=Math.max(r,Math.sin(Math.PI*f)),y=p*(1+Te.ricochets.choc*g),b=m*(1-Te.ricochets.choc*.8*g),M=t-d;if(yk(v,e,M,h,a,-1),v.save(),v.translate(e,M),v.scale(y,b),v.rotate(h),v.fillStyle=H,Dv(v,c,n),v.fill(),l>.01){v.save(),v.globalAlpha=l;const x=1-.45*c;v.scale(x,x),bd(v,1-i,0,[u.lookX,u.lookY]),v.restore()}if(v.restore(),f>0){const x=Math.cos(s),A=Math.sin(s);v.save(),v.translate(e,M),v.scale(y/p,b/m),p7(v,0,0,n,[x,-A,0,A,x,0,0,0,1],f),v.restore()}}function AZ(e,t,n){const o=Tu();v.save(),v.globalAlpha=n,v.translate(e,t),v.rotate(o.rot),v.scale(o.sx,o.sy),Tm(v,o.queue),v.fillStyle=H,v.fill();const[r,s]=dp(u.lookX,u.lookY);j7(r,s,o.ouv),v.restore()}function Ig(e,t,n,o=0,r=!1){if(o>=Tf)return;const s=Tu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>_a;a&&(v.save(),Dp(v,o)),v.fillStyle=H,Dv(v,t,Gi,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=Zv/e.echelle,v.strokeStyle=Nl(Bs(),Ss()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:_o(u.gcT).entree,l=xf(u.gcT),f=e.croise?0:l3(u.gcT,!1);c<1&&!r&&f<Tf&&(v.globalAlpha=n*(1-c),f>_a&&(v.save(),P7(v,f,SM(l),o2(l))),bd(v,Math.max(s.ouv,Math.min(1,l*3)),l,J7({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>_a&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&Dp(v,o,e.x,e.y,e.echelle),Wm(v,e.x,e.y,Gi*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Nl(Bs(),Ss()),liseA:e.lisere}),v.restore())}function J7(e,t,n,o,r){const[s,i]=dp(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return J9(s,i,a/l*o,c/l*o,r)}function Rh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const CZ=[-2.05,-1.35,-.7,-.05,.6,1.25],kZ=[-1.75,-.85,.25],LZ=10,EZ=8,SZ=60;function PZ(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=H,v.lineCap="round",v.lineWidth=1,CZ.forEach((s,i)=>{if((Math.floor(o/EZ)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,kZ.forEach((s,i)=>{const a=SZ,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ye,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function TZ(e,t){const n=re.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=gk(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(Rh(p*1.3)-.5)*2.4*h,g=u.birdY-c+(Rh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/LZ),b=Rh(y)*Math.PI*2,M=.55+.45*Rh(y+71),x=[u.lookX+(Math.cos(b)*M-u.lookX)*h,u.lookY+(Math.sin(b)*M-u.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),C=d*(1-.18*A);if(yk(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,C),v.rotate(l),v.fillStyle=H,Dv(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),bd(v,1-o,h,x),v.restore()}v.restore(),PZ(m,g,h),a>0&&p7(v,u.birdX,u.birdY,n*(1+.1*A),u.dlRot,a)}function y2(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),mK(e,t),MK(v,e,t)){U4();return}YK(e,t),cZ(),KK(),NK();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),bZ();const o=ZK();for(const r of u.obs){if(r.dead||Ps(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){_K(r);continue}r.gc&&(b0=LM(r),Bl=b0*PS(r),v.globalAlpha=b0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=wv(r),c=Av(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}ex(r);const i=r.bouChaud??0;if(i>0||o&&eZ(r)&&tZ(r)){const a=v.globalAlpha;i>0?(h1=bn(i,1),v.globalAlpha=a*i):(h1=o,v.globalAlpha=a*u.bouFond),ex(r),h1=null,v.globalAlpha=a}r.bouFis&&oZ(r),s&&v.restore(),r.gc&&(b0=1,Bl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=J(r.life/ot.eclatVie,0,1),v.fillStyle=H,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&OK(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=Ln(Oi),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),TK(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),dZ(),uZ(),fZ(),PY(v),pZ(),mZ(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=J(r.life/42,0,1),v.fillStyle=r.col||WB,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",yZ();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Wa:r.pouvoir===void 0?w$(i):Ln($S(r.pouvoir));const a=r.bulle?rJ(r):1,c=r.life/r.maxLife*a*tk(r.a??Pm,i);if(r.bulle){const l=lJ(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,ek(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}gZ(u.slowMotes,Ln(Oi)),hX(v),$K(),jK(),QK(),Mz(v,e,t),z7(n),IK(),HK(),U4(),Tz(v,e,t),Rz(),fX(),Qv(v,Ss()),Bz(v),vK(v,e,t)}const A6=24,C6=8;function DZ(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Be+A6,c=n-Be-A6;for(let l=t*.2;l<=t*.4;l+=C6)for(let f=a;f<=c;f+=C6){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,RZ(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function RZ(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Os({...e,x:t},r))a=Math.min(a,BZ(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-Be,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/ki*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Be}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Be}function BZ(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Be}let ca=null,k6=null;function W7(){if(ca)return ca;const e=L("tawCanvas");return ca=ov(e,(t,n)=>{u.width=t,u.height=n,u.birdX=J(u.birdX,Be,t-Be),u.birdY=J(u.birdY,gn+Be,n-gn-Be)}),PK(ca.ctx),u.width=ca.width,u.height=ca.height,ca}const H7=PB(()=>Y7());function FZ(){const e=fC(),t=e?performance.now():0;y2(),e?.("vol",performance.now()-t)}function qo(){return k6??=ea({step:H7.pas,draw:FZ}),k6}const L6=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function Y7(){if(!u.apercu)return XA();const e=L6.map(n=>u[n]),t=XA();return L6.forEach((n,o)=>{u[n]=e[o]}),t}const $Z=40;function IZ(e){h3({garderTenue:!0},!0),b2(),u.apercu=!0,e&&_Z(e(u.width,u.height)),qo().start()}function _Z({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+$Z)/t),y2()}function qZ(e){if(!u.apercu)return;const t=DZ(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function OZ({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,oT(),(Ci.actif||f3!==null)&&(md(u,null),VP()),(!e||!d7())&&u7(),d3(),_m())}function u3(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function X7(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",qo().stop(),g2(),D("tawPauseOverlay")?.classList.add("on"),u3(!0))}function K7(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),u3(!1),qo().start())}function nx(){u.injecting||u.apercu||(u.phase==="play"?X7():u.phase==="paused"&&K7())}function Ale(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",qo().stop(),g2(),!0)}function Cle(){u.phase==="paused"&&(u.phase="play",qo().start())}function kle(){return u.phase!=="paused"||(u.phase="play",Y7(),y2(),u.phase!=="play")?!1:u.injecting?(qo().start(),!1):(u.phase="paused",!0)}function Lle(e){H7.regler(e)}let f3=null;function Ele(e){f3=e}function UZ(){u.apercu||Gv()&&(u.slowActive=!0,u.slowTimer=lv,IJ())}let m1=0;const NZ=["left","top","width","height"];function Z7(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function eT(e){for(const t of NZ)e.style.removeProperty(t)}function Fp(){m1&&window.clearTimeout(m1),m1=0;const e=L("tawStage");e.classList.remove("part","revient"),eT(e)}function QZ(){Fp();const e=L("tawStage"),t=()=>{Fp(),e.classList.remove("show"),b2()};if(!Z7(e))return t();e.classList.add("part");const n=nv(e);if(!(n>1))return t();m1=window.setTimeout(t,n)}let g1=0;function H0(){g1&&window.clearTimeout(g1),g1=0;const e=L("tawResult");e.classList.remove("part"),eT(e)}function jZ(){H0();const e=L("tawResult"),t=e.classList.contains("show")&&Z7(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=nv(e);return n>1?(g1=window.setTimeout(H0,n),!0):(H0(),!1)}const tT="distance",nT="duree",E6={libre:"Vol terminé",jour:"Vol du jour"};function GZ(){u.phase="over",u.live=!1,qo().stop(),XM(),s2(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(L("tawScoreFinal").textContent=`Score ${e}`,Ci.actif){const n=Ci.finir(e);xr("#tawResult .g-over-title").textContent=E6.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${Ci.resultat().meilleur}`)}else{const n=Q2("zephyr",e);Q2(tT,u.progress);const o=Math.floor(u.dureePas/fo);Q2(nT,o),kt.noterVol({duree:o,score:e,distance:u.progress}),xr("#tawResult .g-over-title").textContent=E6.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${R0("zephyr")}`)}QZ(),H0(),L("tawResult").classList.add("show")}function b2(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function d3(){D("tawStick")?.classList.add("on")}function zZ(){qo().stop(),Ru(),XM(),s2(),tv(null),K.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,g2(),Fp(),H0(),L("tawStage").classList.remove("show"),L("tawResult").classList.remove("show"),b2()}function oT(){const e=Ci.commencer();tv(e??f3),K.jour(e!==null),wB()}function VZ(){tv(null)}function h3({garderTenue:e=!1}={},t=!1){const n=jZ();Fp();const o=L("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=W7();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Ru(),XM(),s2(),t?VZ():oT(),u$(),LJ(),Eq(),r7(),VP(),u.phase="play",u.live=!0,(!e||!d7())&&u7(),Gr("tawScore",0),Gr("tawSouffle",0),Ad(!1),Qi(),AL(),d3(),D("tawPauseOverlay")?.classList.remove("on"),u3(!1)}function rT(){qo().start()}function sT(e={}){h3(e),rT()}function JZ(){const e=L("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function WZ(){wY(),y2()}function HZ(){qo().stop(),u.phase="suspended"}function YZ(e,t=0,n=0,o=e){RY(),D("tiScoreSlot")?.classList.remove("on"),r7();const r=o?cC(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,Qi(),u.relicTimer=mC,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,Sm(),lY(u.birdX,u.birdY,t);const i=Math.round(pC*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),L("tawStage").classList.add("show"),L("tawResult").classList.remove("show"),d3(),qo().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,qo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,Ad(!1)),!o){u0(0),Gr("tawScore",Math.floor(u.score)),Qi(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");u0(r),m&&mt.suivre(m);const g=t>0?Math.max(200,t-OW):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);Gr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(mt.setValue(w),u0(w),m&&mt.suivre(m),x<1){requestAnimationFrame(b);return}Gr("tawScore",p),mt.setValue(0),u0(0),mt.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let S6=!1;function XZ(){if(S6)return;S6=!0,W7(),mL({onDeath:GZ,onRelicCaptured:kY,onStake:(t,n,o)=>{b2(),mt.start(t,n),requestAnimationFrame(()=>mt.toEl("tiScoreSlot")),n>1?mt.porterFerveur(e7(t,n)):mt.setMult(o)}}),HY({togglePause:nx,activateSlow:UZ,fireTirage:UY}),L("tawAgainBtn").addEventListener("click",()=>sT());const e=L("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),nx()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),K7())}),rv(()=>{u.phase==="play"&&X7()}),_m()}function KZ(e){u.gaugesHeld=e}const Xt={install:XZ,start:sT,preparer:h3,envol:rT,placeDeDepart:JZ,apercu:IZ,choisirDepart:qZ,finApercu:OZ,stop:zZ,suspend:HZ,togglePause:nx,resumeFromInjection:YZ,arreterSpectateur:Ru,holdGauges:KZ,nameInfo:NY,hideName:WZ,features:gL};function Qn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function ox(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function ZZ(e,t,n){return n?!!(Qn(e)===n||t.some(o=>Qn(o)===n)||n.length>=4&&(ox(n,Qn(e))<=2||t.some(o=>{const r=Qn(o);return r.length>=4&&ox(n,r)<=2}))):!1}function eee(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function iT(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const tee=5,nee=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function ra(e){return Math.max(1,Math.min(tee,e|0))}function oee(e,t){e&&(t!=null&&(e.textContent=String(t)),Ja(e,"juice-pop"))}function ree(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function p3(e){return e?.querySelector(":scope > .juice-combo")??null}function Gd(e,t,n=!1){if(!e)return;let o=p3(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=ra(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Ja(o,"bump"),n&&Ja(o,"shake")}function aT(e,t){p3(e)?.classList.toggle("warn",t)}function Lc(e){const t=p3(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function see(e){if(K.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Ec(e){const t=e.combo??0,n=ra(t);if(e.scoreEl&&e.scoreValue!=null&&oee(e.scoreEl,e.scoreValue),e.host&&Gd(e.host,t,e.perfect??!1),K.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&ree(o,r,s);const i=nee.find(a=>a.at===t);i&&see(i.label)}let _g=null;function cT(){return _g??=ev(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw _g=null,e}),_g}const iee=`[
 {
  "title": "Interstellar",
  "accepted": [
   "interstellar"
  ],
  "rebus": "🚀🪐⏳",
  "kind": "film",
  "genre": "science-fiction",
  "year": "2014",
  "director": "Christopher Nolan",
  "actor": "Matthew McConaughey",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "Hans Zimmer",
  "keyword": "espace",
  "palette": [
   "#0B1A2A",
   "#1E3A5F",
   "#C9A36B"
  ],
  "tier": 1
 },
 {
  "title": "Inception",
  "accepted": [
   "inception",
   "origine"
  ],
  "rebus": "🌀🏙️💤",
  "kind": "film",
  "genre": "science-fiction",
  "year": "2010",
  "director": "Christopher Nolan",
  "actor": "Leonardo DiCaprio",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Hans Zimmer",
  "keyword": "rêve",
  "palette": [
   "#2A2E35",
   "#6E7B8B",
   "#C8A24A"
  ],
  "tier": 1
 },
 {
  "title": "Les Dents de la mer",
  "accepted": [
   "les dents de la mer",
   "dents de la mer",
   "jaws"
  ],
  "rebus": "🦈🏊🌊",
  "kind": "film",
  "genre": "thriller",
  "year": "1975",
  "director": "Steven Spielberg",
  "actor": "Roy Scheider",
  "country": "États-Unis",
  "studio": "Universal",
  "composer": "John Williams",
  "keyword": "",
  "palette": [
   "#0E3A4F",
   "#1C7C8C",
   "#C0392B"
  ],
  "tier": 3
 },
 {
  "title": "Titanic",
  "accepted": [
   "titanic"
  ],
  "rebus": "🚢🧊💔",
  "kind": "film",
  "genre": "drame",
  "year": "1997",
  "director": "James Cameron",
  "actor": "Kate Winslet",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "James Horner",
  "keyword": "naufrage",
  "palette": [
   "#0A1A2F",
   "#2E5A78",
   "#D9B36A"
  ],
  "tier": 2
 },
 {
  "title": "Le Seigneur des anneaux",
  "accepted": [
   "le seigneur des anneaux",
   "seigneur des anneaux",
   "lord of the rings",
   "lotr"
  ],
  "rebus": "🧙💍🌋",
  "kind": "film",
  "genre": "fantasy",
  "year": "2001",
  "director": "Peter Jackson",
  "actor": "Elijah Wood",
  "country": "Nouvelle-Zélande",
  "studio": "New Line Cinema",
  "composer": "Howard Shore",
  "keyword": "quête",
  "palette": [
   "#2E3D2A",
   "#7A6A3A",
   "#3A3A40"
  ],
  "tier": 1
 },
 {
  "title": "Jurassic Park",
  "accepted": [
   "jurassic park",
   "jurassic"
  ],
  "rebus": "🦖🦕🏞️",
  "kind": "film",
  "genre": "aventure",
  "year": "1993",
  "director": "Steven Spielberg",
  "actor": "Sam Neill",
  "country": "États-Unis",
  "studio": "Universal",
  "composer": "John Williams",
  "keyword": "ADN",
  "palette": [
   "#1E3320",
   "#3E7A3A",
   "#E0922A"
  ],
  "tier": 2
 },
 {
  "title": "Le Roi Lion",
  "accepted": [
   "le roi lion",
   "roi lion",
   "lion king"
  ],
  "rebus": "🦁👑",
  "kind": "film",
  "genre": "animation",
  "year": "1994",
  "director": "Allers & Minkoff",
  "actor": "Matthew Broderick",
  "country": "États-Unis",
  "studio": "Disney",
  "composer": "Hans Zimmer",
  "keyword": "savane",
  "palette": [
   "#E08A2A",
   "#9A4A1A",
   "#3A2410"
  ],
  "tier": 2
 },
 {
  "title": "Là-haut",
  "accepted": [
   "la-haut",
   "la haut",
   "up"
  ],
  "rebus": "🎈🏠👴",
  "kind": "film",
  "genre": "animation",
  "year": "2009",
  "director": "Pete Docter",
  "actor": "Ed Asner",
  "country": "États-Unis",
  "studio": "Pixar",
  "composer": "Michael Giacchino",
  "keyword": "",
  "palette": [
   "#3A8FD2",
   "#E24B4B",
   "#E2D24B"
  ],
  "tier": 2
 },
 {
  "title": "Le Monde de Nemo",
  "accepted": [
   "le monde de nemo",
   "nemo",
   "finding nemo"
  ],
  "rebus": "🐠🔍🌊",
  "kind": "film",
  "genre": "animation",
  "year": "2003",
  "director": "Andrew Stanton",
  "actor": "Ellen DeGeneres",
  "country": "États-Unis",
  "studio": "Pixar",
  "composer": "Thomas Newman",
  "keyword": "récif",
  "palette": [
   "#0E5A78",
   "#1A86B0",
   "#EF7D2B"
  ],
  "tier": 2
 },
 {
  "title": "Retour vers le futur",
  "accepted": [
   "retour vers le futur",
   "back to the future"
  ],
  "rebus": "🚗⚡⏳",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1985",
  "director": "Robert Zemeckis",
  "actor": "Michael J. Fox",
  "country": "États-Unis",
  "studio": "Universal",
  "composer": "Alan Silvestri",
  "keyword": "",
  "palette": [
   "#10162A",
   "#2A2A52",
   "#FF8A2A"
  ],
  "tier": 2
 },
 {
  "title": "Avatar",
  "accepted": [
   "avatar"
  ],
  "rebus": "👽💙🌳",
  "kind": "film",
  "genre": "science-fiction",
  "year": "2009",
  "director": "James Cameron",
  "actor": "Sam Worthington",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "James Horner",
  "keyword": "planète",
  "palette": [
   "#0A2A3A",
   "#1A6A7A",
   "#6AFFB0"
  ],
  "tier": 1
 },
 {
  "title": "Gladiator",
  "accepted": [
   "gladiator",
   "gladiateur"
  ],
  "rebus": "⚔️🛡️🏟️",
  "kind": "film",
  "genre": "drame",
  "year": "2000",
  "director": "Ridley Scott",
  "actor": "Russell Crowe",
  "country": "États-Unis",
  "studio": "DreamWorks",
  "composer": "Hans Zimmer",
  "keyword": "Rome",
  "palette": [
   "#7A6A4A",
   "#3A352A",
   "#7A1A14"
  ],
  "tier": 1
 },
 {
  "title": "Ratatouille",
  "accepted": [
   "ratatouille"
  ],
  "rebus": "🐀👨‍🍳🍅",
  "kind": "film",
  "genre": "animation",
  "year": "2007",
  "director": "Brad Bird",
  "actor": "Patton Oswalt",
  "country": "États-Unis",
  "studio": "Pixar",
  "composer": "Michael Giacchino",
  "keyword": "Paris",
  "palette": [
   "#2A2440",
   "#C0392B",
   "#3AA86A"
  ],
  "tier": 2
 },
 {
  "title": "La Reine des neiges",
  "accepted": [
   "la reine des neiges",
   "reine des neiges",
   "frozen"
  ],
  "rebus": "❄️👑⛄",
  "kind": "film",
  "genre": "animation",
  "year": "2013",
  "director": "Buck & Lee",
  "actor": "Kristen Bell",
  "country": "États-Unis",
  "studio": "Disney",
  "composer": "Christophe Beck",
  "keyword": "sœurs",
  "palette": [
   "#1A3A6A",
   "#6AB0FF",
   "#E6F2FF"
  ],
  "tier": 3
 },
 {
  "title": "Matrix",
  "accepted": [
   "matrix",
   "the matrix"
  ],
  "rebus": "💊🕶️🟩",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1999",
  "director": "Les Wachowski",
  "actor": "Keanu Reeves",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Don Davis",
  "keyword": "simulation",
  "palette": [
   "#04140A",
   "#0A3A1A",
   "#3CFF78"
  ],
  "tier": 1
 },
 {
  "title": "La La Land",
  "accepted": [
   "la la land",
   "lalaland"
  ],
  "rebus": "🎹💃🌃",
  "kind": "film",
  "genre": "comédie musicale",
  "year": "2016",
  "director": "Damien Chazelle",
  "actor": "Emma Stone",
  "country": "États-Unis",
  "studio": "Lionsgate",
  "composer": "Justin Hurwitz",
  "keyword": "jazz",
  "palette": [
   "#3A2A6A",
   "#2E6E7E",
   "#E2C24A"
  ],
  "tier": 3
 },
 {
  "title": "E.T. l'extra-terrestre",
  "accepted": [
   "e.t.",
   "et",
   "l'extra-terrestre",
   "extra-terrestre",
   "e.t. l'extra-terrestre"
  ],
  "rebus": "👽📞🚲",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1982",
  "director": "Steven Spielberg",
  "actor": "Drew Barrymore",
  "country": "États-Unis",
  "studio": "Universal",
  "composer": "John Williams",
  "keyword": "Lune",
  "palette": [
   "#0A1428",
   "#2A3A5A",
   "#E8ECD0"
  ],
  "tier": 3
 },
 {
  "title": "Star Wars",
  "accepted": [
   "star wars",
   "la guerre des etoiles",
   "guerre des etoiles"
  ],
  "rebus": "🌌🤖🪐",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1977",
  "director": "George Lucas",
  "actor": "Mark Hamill",
  "country": "États-Unis",
  "studio": "Lucasfilm",
  "composer": "John Williams",
  "keyword": "Force",
  "palette": [
   "#1A1006",
   "#D2812A",
   "#F0C060"
  ],
  "tier": 1
 },
 {
  "title": "Pirates des Caraïbes",
  "accepted": [
   "pirates des caraibes",
   "pirates des caraïbes",
   "pirates of the caribbean"
  ],
  "rebus": "🏴‍☠️⚓🦜",
  "kind": "film",
  "genre": "aventure",
  "year": "2003",
  "director": "Gore Verbinski",
  "actor": "Johnny Depp",
  "country": "États-Unis",
  "studio": "Disney",
  "composer": "Klaus Badelt",
  "keyword": "",
  "palette": [
   "#0A1A1E",
   "#5A4A3A",
   "#C8A24A"
  ],
  "tier": 2
 },
 {
  "title": "Harry Potter",
  "accepted": [
   "harry potter"
  ],
  "rebus": "⚡🧙‍♂️🪄",
  "kind": "film",
  "genre": "fantasy",
  "year": "2001",
  "director": "Chris Columbus",
  "actor": "Daniel Radcliffe",
  "country": "Royaume-Uni",
  "studio": "Warner Bros.",
  "composer": "John Williams",
  "keyword": "Poudlard",
  "palette": [
   "#1A1228",
   "#7A1A1A",
   "#C8A24A"
  ],
  "tier": 2
 },
 {
  "title": "Le Hobbit",
  "accepted": [
   "le hobbit",
   "hobbit",
   "the hobbit"
  ],
  "rebus": "🚪🍃🐉",
  "kind": "film",
  "genre": "fantasy",
  "year": "2012",
  "director": "Peter Jackson",
  "actor": "Martin Freeman",
  "country": "Nouvelle-Zélande",
  "studio": "Warner Bros.",
  "composer": "Howard Shore",
  "keyword": "montagne",
  "palette": [
   "#2A4A22",
   "#7A6A3A",
   "#C8A24A"
  ],
  "tier": 2
 },
 {
  "title": "Forrest Gump",
  "accepted": [
   "forrest gump",
   "forest gump"
  ],
  "rebus": "🏃🍫🪶",
  "kind": "film",
  "genre": "drame",
  "year": "1994",
  "director": "Robert Zemeckis",
  "actor": "Tom Hanks",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "Alan Silvestri",
  "keyword": "destin",
  "palette": [
   "#BCD6EA",
   "#E8EEF2",
   "#8A9A6A"
  ],
  "tier": 1
 },
 {
  "title": "Le Voyage de Chihiro",
  "accepted": [
   "le voyage de chihiro",
   "voyage de chihiro",
   "chihiro",
   "spirited away"
  ],
  "rebus": "👧🐉🛁",
  "kind": "film",
  "genre": "animation",
  "year": "2001",
  "director": "Hayao Miyazaki",
  "actor": "Rumi Hiiragi",
  "country": "Japon",
  "studio": "Studio Ghibli",
  "composer": "Joe Hisaishi",
  "keyword": "esprits",
  "palette": [
   "#3A2A52",
   "#8A6A9A",
   "#E0A0A0"
  ],
  "tier": 2
 },
 {
  "title": "WALL-E",
  "accepted": [
   "wall-e",
   "wall e",
   "walle"
  ],
  "rebus": "🤖🌍🌱",
  "kind": "film",
  "genre": "animation",
  "year": "2008",
  "director": "Andrew Stanton",
  "actor": "Ben Burtt",
  "country": "États-Unis",
  "studio": "Pixar",
  "composer": "Thomas Newman",
  "keyword": "",
  "palette": [
   "#5A3A1A",
   "#C2772A",
   "#E8B05A"
  ],
  "tier": 2
 },
 {
  "title": "King Kong",
  "accepted": [
   "king kong",
   "kong"
  ],
  "rebus": "🦍🏙️✈️",
  "kind": "film",
  "genre": "aventure",
  "year": "1933",
  "director": "Cooper & Schoedsack",
  "actor": "Fay Wray",
  "country": "États-Unis",
  "studio": "RKO Pictures",
  "composer": "Max Steiner",
  "keyword": "gratte-ciel",
  "palette": [
   "#0A1020",
   "#3A4A5A",
   "#7A8AA0"
  ],
  "tier": 5
 },
 {
  "title": "Indiana Jones",
  "accepted": [
   "indiana jones",
   "indiana"
  ],
  "rebus": "🤠🐍🏺",
  "kind": "film",
  "genre": "aventure",
  "year": "1981",
  "director": "Steven Spielberg",
  "actor": "Harrison Ford",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "John Williams",
  "keyword": "trésor",
  "palette": [
   "#C2924A",
   "#7A5A2A",
   "#2A1C0A"
  ],
  "tier": 2
 },
 {
  "title": "Spider-Man",
  "accepted": [
   "spider-man",
   "spiderman",
   "spider man"
  ],
  "rebus": "🕷️🕸️🦸",
  "kind": "film",
  "genre": "action",
  "year": "2002",
  "director": "Sam Raimi",
  "actor": "Tobey Maguire",
  "country": "États-Unis",
  "studio": "Columbia",
  "composer": "Danny Elfman",
  "keyword": "New York",
  "palette": [
   "#B0182A",
   "#1A3A8A",
   "#3A1A4A"
  ],
  "tier": 2
 },
 {
  "title": "Rocky",
  "accepted": [
   "rocky"
  ],
  "rebus": "🥊🇺🇸🪜",
  "kind": "film",
  "genre": "drame",
  "year": "1976",
  "director": "John G. Avildsen",
  "actor": "Sylvester Stallone",
  "country": "États-Unis",
  "studio": "United Artists",
  "composer": "Bill Conti",
  "keyword": "Philadelphie",
  "palette": [
   "#3A3A4A",
   "#C0392B",
   "#E2B07A"
  ],
  "tier": 3
 },
 {
  "title": "Le Parrain",
  "accepted": [
   "le parrain",
   "parrain",
   "the godfather"
  ],
  "rebus": "🎩🐴🌹",
  "kind": "film",
  "genre": "drame",
  "year": "1972",
  "director": "Francis Ford Coppola",
  "actor": "Al Pacino",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "Nino Rota",
  "keyword": "mafia",
  "palette": [
   "#0A0A08",
   "#3A2A1A",
   "#7A5A2A"
  ],
  "tier": 1
 },
 {
  "title": "Pulp Fiction",
  "accepted": [
   "pulp fiction"
  ],
  "rebus": "🍔🕺💼",
  "kind": "film",
  "genre": "thriller",
  "year": "1994",
  "director": "Quentin Tarantino",
  "actor": "Samuel L. Jackson",
  "country": "États-Unis",
  "studio": "Miramax",
  "composer": "",
  "keyword": "gangsters",
  "palette": [
   "#0A0A0A",
   "#C0392B",
   "#E2C24A"
  ],
  "tier": 1
 },
 {
  "title": "Shrek",
  "accepted": [
   "shrek"
  ],
  "rebus": "🧅👹🏰",
  "kind": "film",
  "genre": "animation",
  "year": "2001",
  "director": "Adamson & Jenson",
  "actor": "Mike Myers",
  "country": "États-Unis",
  "studio": "DreamWorks",
  "composer": "Harry Gregson-Williams",
  "keyword": "marais",
  "palette": [
   "#3A5A2A",
   "#7AAA3A",
   "#C8B86A"
  ],
  "tier": 3
 },
 {
  "title": "Toy Story",
  "accepted": [
   "toy story"
  ],
  "rebus": "🤠🚀🧸",
  "kind": "film",
  "genre": "animation",
  "year": "1995",
  "director": "John Lasseter",
  "actor": "Tom Hanks",
  "country": "États-Unis",
  "studio": "Pixar",
  "composer": "Randy Newman",
  "keyword": "enfance",
  "palette": [
   "#2F6BE0",
   "#E2C24A",
   "#C0392B"
  ],
  "tier": 2
 },
 {
  "title": "Alien",
  "accepted": [
   "alien",
   "alien le huitieme passager"
  ],
  "rebus": "👽🥚🚀",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1979",
  "director": "Ridley Scott",
  "actor": "Sigourney Weaver",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "Jerry Goldsmith",
  "keyword": "vaisseau",
  "palette": [
   "#0A0E0C",
   "#1A2A28",
   "#3A5A3A"
  ],
  "tier": 2
 },
 {
  "title": "Intouchables",
  "accepted": [
   "intouchables",
   "the intouchables"
  ],
  "rebus": "♿🤝🎻",
  "kind": "film",
  "genre": "comédie",
  "year": "2011",
  "director": "Nakache & Toledano",
  "actor": "Omar Sy",
  "country": "France",
  "studio": "Gaumont",
  "composer": "Ludovico Einaudi",
  "keyword": "amitié",
  "palette": [
   "#2A3A5A",
   "#C2772A",
   "#E0D0B0"
  ],
  "tier": 2
 },
 {
  "title": "Amélie",
  "accepted": [
   "amelie",
   "le fabuleux destin d'amelie poulain",
   "amelie poulain"
  ],
  "rebus": "🍮🎠💚",
  "kind": "film",
  "genre": "comédie",
  "year": "2001",
  "director": "Jean-Pierre Jeunet",
  "actor": "Audrey Tautou",
  "country": "France",
  "studio": "UGC",
  "composer": "Yann Tiersen",
  "keyword": "Montmartre",
  "palette": [
   "#1E5A3A",
   "#C0392B",
   "#D9B36A"
  ],
  "tier": 2
 },
 {
  "title": "Joker",
  "accepted": [
   "joker"
  ],
  "rebus": "🃏🤡🎭",
  "kind": "film",
  "genre": "drame",
  "year": "2019",
  "director": "Todd Phillips",
  "actor": "Joaquin Phoenix",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Hildur Guðnadóttir",
  "keyword": "folie",
  "palette": [
   "#1A3A2A",
   "#5A2A6A",
   "#C0392B"
  ],
  "tier": 1
 },
 {
  "title": "Coco",
  "accepted": [
   "coco"
  ],
  "rebus": "💀🎸🌼",
  "kind": "film",
  "genre": "animation",
  "year": "2017",
  "director": "Lee Unkrich",
  "actor": "Gael García Bernal",
  "country": "États-Unis",
  "studio": "Pixar",
  "composer": "Michael Giacchino",
  "keyword": "Mexique",
  "palette": [
   "#1A1040",
   "#E0922A",
   "#D24B9A"
  ],
  "tier": 3
 },
 {
  "title": "Vice-versa",
  "accepted": [
   "vice-versa",
   "vice versa",
   "inside out"
  ],
  "rebus": "🧠😀😢",
  "kind": "film",
  "genre": "animation",
  "year": "2015",
  "director": "Pete Docter",
  "actor": "Amy Poehler",
  "country": "États-Unis",
  "studio": "Pixar",
  "composer": "Michael Giacchino",
  "keyword": "souvenirs",
  "palette": [
   "#E2C24A",
   "#2F6BE0",
   "#C0392B"
  ],
  "tier": 2
 },
 {
  "title": "Le Magicien d'Oz",
  "accepted": [
   "le magicien d'oz",
   "magicien d'oz",
   "wizard of oz"
  ],
  "rebus": "🌪️👠🦁",
  "kind": "film",
  "genre": "fantasy",
  "year": "1939",
  "director": "Victor Fleming",
  "actor": "Judy Garland",
  "country": "États-Unis",
  "studio": "MGM",
  "composer": "Harold Arlen",
  "keyword": "Kansas",
  "palette": [
   "#9A8A5A",
   "#1A8A4A",
   "#C0392B"
  ],
  "tier": 3
 },
 {
  "title": "La Belle et la Bête",
  "accepted": [
   "la belle et la bete",
   "belle et la bete",
   "beauty and the beast"
  ],
  "rebus": "🌹👹📚",
  "kind": "film",
  "genre": "animation",
  "year": "1991",
  "director": "Trousdale & Wise",
  "actor": "Paige O'Hara",
  "country": "États-Unis",
  "studio": "Disney",
  "composer": "Alan Menken",
  "keyword": "malédiction",
  "palette": [
   "#1A2A5A",
   "#C8A24A",
   "#C0392B"
  ],
  "tier": 3
 },
 {
  "title": "Game of Thrones",
  "accepted": [
   "game of thrones",
   "got",
   "le trone de fer",
   "trone de fer"
  ],
  "rebus": "🐉🗡️❄️",
  "kind": "série",
  "genre": "fantasy",
  "year": "2011",
  "director": "Benioff & Weiss",
  "actor": "Emilia Clarke",
  "country": "États-Unis",
  "studio": "HBO",
  "composer": "Ramin Djawadi",
  "keyword": "Westeros",
  "palette": [
   "#1A2A30",
   "#6A6A6A",
   "#C0392B"
  ],
  "tier": 1
 },
 {
  "title": "Breaking Bad",
  "accepted": [
   "breaking bad"
  ],
  "rebus": "🧪💊🚐",
  "kind": "série",
  "genre": "thriller",
  "year": "2008",
  "director": "Vince Gilligan",
  "actor": "Bryan Cranston",
  "country": "États-Unis",
  "studio": "AMC",
  "composer": "Dave Porter",
  "keyword": "Albuquerque",
  "palette": [
   "#7A6A2A",
   "#3A5A2A",
   "#9ACA3A"
  ],
  "tier": 1
 },
 {
  "title": "Stranger Things",
  "accepted": [
   "stranger things"
  ],
  "rebus": "🚲🔦🙃",
  "kind": "série",
  "genre": "science-fiction",
  "year": "2016",
  "director": "Les Duffer",
  "actor": "Millie Bobby Brown",
  "country": "États-Unis",
  "studio": "Netflix",
  "composer": "Dixon & Stein",
  "keyword": "Hawkins",
  "palette": [
   "#0A0410",
   "#5A0E14",
   "#E2402A"
  ],
  "tier": 2
 },
 {
  "title": "Friends",
  "accepted": [
   "friends"
  ],
  "rebus": "☕👫🛋️",
  "kind": "série",
  "genre": "comédie",
  "year": "1994",
  "director": "Crane & Kauffman",
  "actor": "Jennifer Aniston",
  "country": "États-Unis",
  "studio": "NBC",
  "composer": "Michael Skloff",
  "keyword": "New York",
  "palette": [
   "#E0B87A",
   "#C0392B",
   "#2F6BE0"
  ],
  "tier": 2
 },
 {
  "title": "Sherlock",
  "accepted": [
   "sherlock"
  ],
  "rebus": "🔍🎩🕵️",
  "kind": "série",
  "genre": "policier",
  "year": "2010",
  "director": "Moffat & Gatiss",
  "actor": "Benedict Cumberbatch",
  "country": "Royaume-Uni",
  "studio": "BBC",
  "composer": "David Arnold",
  "keyword": "Londres",
  "palette": [
   "#1A2028",
   "#4A5560",
   "#8A95A0"
  ],
  "tier": 2
 },
 {
  "title": "La Casa de Papel",
  "accepted": [
   "la casa de papel",
   "casa de papel",
   "money heist"
  ],
  "rebus": "🎭💰🏦",
  "kind": "série",
  "genre": "thriller",
  "year": "2017",
  "director": "Álex Pina",
  "actor": "Úrsula Corberó",
  "country": "Espagne",
  "studio": "Netflix",
  "composer": "Manel Santisteban",
  "keyword": "braquage",
  "palette": [
   "#A01818",
   "#D83A2A",
   "#E6D0B0"
  ],
  "tier": 3
 },
 {
  "title": "The Witcher",
  "accepted": [
   "the witcher",
   "witcher",
   "le sorceleur"
  ],
  "rebus": "🐺⚔️🧙",
  "kind": "série",
  "genre": "fantasy",
  "year": "2019",
  "director": "Lauren Hissrich",
  "actor": "Henry Cavill",
  "country": "États-Unis",
  "studio": "Netflix",
  "composer": "Belousova & Ostinelli",
  "keyword": "monstres",
  "palette": [
   "#14181A",
   "#3A3A30",
   "#9AA0A8"
  ],
  "tier": 3
 },
 {
  "title": "The Mandalorian",
  "accepted": [
   "the mandalorian",
   "mandalorian",
   "mandalorien",
   "le mandalorien"
  ],
  "rebus": "🪖👶🌌",
  "kind": "série",
  "genre": "science-fiction",
  "year": "2019",
  "director": "Jon Favreau",
  "actor": "Pedro Pascal",
  "country": "États-Unis",
  "studio": "Disney+",
  "composer": "Ludwig Göransson",
  "keyword": "primes",
  "palette": [
   "#B86A2A",
   "#3A2414",
   "#9AA0A8"
  ],
  "tier": 3
 },
 {
  "title": "Squid Game",
  "accepted": [
   "squid game",
   "le jeu du calmar",
   "jeu du calmar"
  ],
  "rebus": "🦑🔴🟢",
  "kind": "série",
  "genre": "thriller",
  "year": "2021",
  "director": "Hwang Dong-hyuk",
  "actor": "Lee Jung-jae",
  "country": "Corée du Sud",
  "studio": "Netflix",
  "composer": "Jung Jae-il",
  "keyword": "jeux",
  "palette": [
   "#E0568A",
   "#1A9A6A",
   "#0A0A0A"
  ],
  "tier": 3
 },
 {
  "title": "Peaky Blinders",
  "accepted": [
   "peaky blinders"
  ],
  "rebus": "🎩🪒🏭",
  "kind": "série",
  "genre": "drame",
  "year": "2013",
  "director": "Steven Knight",
  "actor": "Cillian Murphy",
  "country": "Royaume-Uni",
  "studio": "BBC",
  "composer": "",
  "keyword": "Birmingham",
  "palette": [
   "#1A2028",
   "#3A4550",
   "#7A5A2A"
  ],
  "tier": 3
 },
 {
  "title": "Black Mirror",
  "accepted": [
   "black mirror"
  ],
  "rebus": "📱🪞⚫",
  "kind": "série",
  "genre": "science-fiction",
  "year": "2011",
  "director": "Charlie Brooker",
  "actor": "Jon Hamm",
  "country": "Royaume-Uni",
  "studio": "Netflix",
  "composer": "",
  "keyword": "technologie",
  "palette": [
   "#050508",
   "#2A2A30",
   "#E6E6EA"
  ],
  "tier": 3
 },
 {
  "title": "Lupin",
  "accepted": [
   "lupin",
   "arsene lupin"
  ],
  "rebus": "💎🤵🎭",
  "kind": "série",
  "genre": "policier",
  "year": "2021",
  "director": "George Kay",
  "actor": "Omar Sy",
  "country": "France",
  "studio": "Netflix",
  "composer": "Mathieu Lamboley",
  "keyword": "voleur",
  "palette": [
   "#0A1A2A",
   "#2A4A6A",
   "#C8C8D0"
  ],
  "tier": 4
 },
 {
  "title": "The Crown",
  "accepted": [
   "the crown"
  ],
  "rebus": "👑🇬🇧📜",
  "kind": "série",
  "genre": "drame",
  "year": "2016",
  "director": "Peter Morgan",
  "actor": "Claire Foy",
  "country": "Royaume-Uni",
  "studio": "Netflix",
  "composer": "Hans Zimmer",
  "keyword": "Angleterre",
  "palette": [
   "#1A2A5A",
   "#C8A24A",
   "#7A1A1A"
  ],
  "tier": 4
 },
 {
  "title": "Wednesday",
  "accepted": [
   "wednesday",
   "mercredi"
  ],
  "rebus": "🖤🕷️💃",
  "kind": "série",
  "genre": "comédie",
  "year": "2022",
  "director": "Millar & Gough",
  "actor": "Jenna Ortega",
  "country": "États-Unis",
  "studio": "Netflix",
  "composer": "Danny Elfman",
  "keyword": "gothique",
  "palette": [
   "#0A0A0E",
   "#2A1A3A",
   "#5A2A6A"
  ],
  "tier": 3
 },
 {
  "title": "La Liste de Schindler",
  "accepted": [
   "la liste de schindler",
   "liste de schindler",
   "schindler's list",
   "schindler"
  ],
  "rebus": "📜🚂🕯️",
  "kind": "film",
  "genre": "drame",
  "year": "1993",
  "director": "Steven Spielberg",
  "actor": "Liam Neeson",
  "country": "États-Unis",
  "studio": "Universal",
  "composer": "John Williams",
  "keyword": "liste",
  "palette": [
   "#0A0A0A",
   "#4A4A4A",
   "#7A1A14"
  ],
  "tier": 1
 },
 {
  "title": "Le Silence des agneaux",
  "accepted": [
   "le silence des agneaux",
   "silence des agneaux",
   "the silence of the lambs",
   "silence of the lambs"
  ],
  "rebus": "🐑🤐🦋",
  "kind": "film",
  "genre": "thriller",
  "year": "1991",
  "director": "Jonathan Demme",
  "actor": "Anthony Hopkins",
  "country": "États-Unis",
  "studio": "Orion Pictures",
  "composer": "Howard Shore",
  "keyword": "profileur",
  "palette": [
   "#1A1A20",
   "#3A3A44",
   "#7A6A8A"
  ],
  "tier": 1
 },
 {
  "title": "Terminator 2",
  "accepted": [
   "terminator 2",
   "terminator",
   "terminator 2 le jugement dernier",
   "judgment day"
  ],
  "rebus": "🤖🕶️🔫",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1991",
  "director": "James Cameron",
  "actor": "Arnold Schwarzenegger",
  "country": "États-Unis",
  "studio": "TriStar",
  "composer": "Brad Fiedel",
  "keyword": "cyborg",
  "palette": [
   "#0A0E14",
   "#2A3A4A",
   "#B02A2A"
  ],
  "tier": 1
 },
 {
  "title": "Scarface",
  "accepted": [
   "scarface"
  ],
  "rebus": "💵🌴🔫",
  "kind": "film",
  "genre": "drame",
  "year": "1983",
  "director": "Brian De Palma",
  "actor": "Al Pacino",
  "country": "États-Unis",
  "studio": "Universal",
  "composer": "Giorgio Moroder",
  "keyword": "Miami",
  "palette": [
   "#1A1A1A",
   "#7A1A14",
   "#C8A24A"
  ],
  "tier": 1
 },
 {
  "title": "Les Évadés",
  "accepted": [
   "les evades",
   "evades",
   "the shawshank redemption",
   "shawshank"
  ],
  "rebus": "⛓️🔨🕳️",
  "kind": "film",
  "genre": "drame",
  "year": "1994",
  "director": "Frank Darabont",
  "actor": "Morgan Freeman",
  "country": "États-Unis",
  "studio": "Columbia",
  "composer": "Thomas Newman",
  "keyword": "prison",
  "palette": [
   "#1A2028",
   "#3A4A55",
   "#7A6A4A"
  ],
  "tier": 1
 },
 {
  "title": "Léon",
  "accepted": [
   "leon",
   "léon",
   "the professional",
   "leon the professional"
  ],
  "rebus": "🪴🔫🥛",
  "kind": "film",
  "genre": "thriller",
  "year": "1994",
  "director": "Luc Besson",
  "actor": "Jean Reno",
  "country": "France",
  "studio": "Gaumont",
  "composer": "Éric Serra",
  "keyword": "tueur",
  "palette": [
   "#1A2A1A",
   "#3A4A2A",
   "#C0392B"
  ],
  "tier": 1
 },
 {
  "title": "Le Cinquième Élément",
  "accepted": [
   "le cinquieme element",
   "cinquieme element",
   "le cinquième élément",
   "the fifth element",
   "fifth element"
  ],
  "rebus": "👽🚕🔥",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1997",
  "director": "Luc Besson",
  "actor": "Bruce Willis",
  "country": "France",
  "studio": "Gaumont",
  "composer": "Éric Serra",
  "keyword": "taxi",
  "palette": [
   "#1A0A2A",
   "#5A2A6A",
   "#E0922A"
  ],
  "tier": 1
 },
 {
  "title": "Avengers : Endgame",
  "accepted": [
   "avengers endgame",
   "endgame",
   "avengers: endgame",
   "avengers  endgame"
  ],
  "rebus": "🦸💎🫰",
  "kind": "film",
  "genre": "action",
  "year": "2019",
  "director": "Les Russo",
  "actor": "Robert Downey Jr.",
  "country": "États-Unis",
  "studio": "Marvel",
  "composer": "Alan Silvestri",
  "keyword": "Infinity",
  "palette": [
   "#1A1428",
   "#3A2A5A",
   "#C8A24A"
  ],
  "tier": 1
 },
 {
  "title": "Le Loup de Wall Street",
  "accepted": [
   "le loup de wall street",
   "loup de wall street",
   "the wolf of wall street",
   "wolf of wall street"
  ],
  "rebus": "🐺📈💵",
  "kind": "film",
  "genre": "drame",
  "year": "2013",
  "director": "Martin Scorsese",
  "actor": "Leonardo DiCaprio",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "Theodore Shapiro",
  "keyword": "excès",
  "palette": [
   "#1A1A14",
   "#3A3A2A",
   "#C8A24A"
  ],
  "tier": 1
 },
 {
  "title": "Django Unchained",
  "accepted": [
   "django unchained",
   "django"
  ],
  "rebus": "🤠⛓️🔫",
  "kind": "film",
  "genre": "western",
  "year": "2012",
  "director": "Quentin Tarantino",
  "actor": "Jamie Foxx",
  "country": "États-Unis",
  "studio": "Columbia",
  "composer": "Ennio Morricone",
  "keyword": "vengeance",
  "palette": [
   "#2A1A14",
   "#5A2A1A",
   "#B23A2E"
  ],
  "tier": 1
 },
 {
  "title": "Mad Max: Fury Road",
  "accepted": [
   "mad max fury road",
   "mad max: fury road",
   "mad max",
   "fury road"
  ],
  "rebus": "🚗🏜️🔥",
  "kind": "film",
  "genre": "action",
  "year": "2015",
  "director": "George Miller",
  "actor": "Tom Hardy",
  "country": "Australie",
  "studio": "Warner",
  "composer": "Junkie XL",
  "keyword": "poursuite",
  "palette": [
   "#2A1810",
   "#7A3A1A",
   "#E0922A"
  ],
  "tier": 1
 },
 {
  "title": "Dune",
  "accepted": [
   "dune"
  ],
  "rebus": "🏜️🪱⚔️",
  "kind": "film",
  "genre": "science-fiction",
  "year": "2021",
  "director": "Denis Villeneuve",
  "actor": "Timothée Chalamet",
  "country": "États-Unis",
  "studio": "Warner",
  "composer": "Hans Zimmer",
  "keyword": "désert",
  "palette": [
   "#2A2018",
   "#7A5A3A",
   "#C8A24A"
  ],
  "tier": 1
 },
 {
  "title": "Oppenheimer",
  "accepted": [
   "oppenheimer"
  ],
  "rebus": "💣🔬🏜️",
  "kind": "film",
  "genre": "drame",
  "year": "2023",
  "director": "Christopher Nolan",
  "actor": "Cillian Murphy",
  "country": "États-Unis",
  "studio": "Universal",
  "composer": "Ludwig Göransson",
  "keyword": "bombe",
  "palette": [
   "#1A1A1A",
   "#3A3A3A",
   "#B23A2E"
  ],
  "tier": 1
 },
 {
  "title": "Barbie",
  "accepted": [
   "barbie"
  ],
  "rebus": "👱‍♀️💗🚗",
  "kind": "film",
  "genre": "comédie",
  "year": "2023",
  "director": "Greta Gerwig",
  "actor": "Margot Robbie",
  "country": "États-Unis",
  "studio": "Warner",
  "composer": "Mark Ronson",
  "keyword": "rose",
  "palette": [
   "#2A1420",
   "#7A2A5A",
   "#E08AB0"
  ],
  "tier": 1
 },
 {
  "title": "La Ligne verte",
  "accepted": [
   "la ligne verte",
   "ligne verte",
   "the green mile",
   "green mile"
  ],
  "rebus": "🟢⚡🐭",
  "kind": "film",
  "genre": "drame",
  "year": "1999",
  "director": "Frank Darabont",
  "actor": "Tom Hanks",
  "country": "États-Unis",
  "studio": "Warner",
  "composer": "Thomas Newman",
  "keyword": "prison",
  "palette": [
   "#14201A",
   "#2A4A3A",
   "#3A7A5A"
  ],
  "tier": 1
 },
 {
  "title": "Le Sixième Sens",
  "accepted": [
   "le sixieme sens",
   "sixieme sens",
   "le sixième sens",
   "the sixth sense",
   "sixth sense"
  ],
  "rebus": "👦👻🩸",
  "kind": "film",
  "genre": "thriller",
  "year": "1999",
  "director": "M. Night Shyamalan",
  "actor": "Bruce Willis",
  "country": "États-Unis",
  "studio": "Buena Vista",
  "composer": "James Newton Howard",
  "keyword": "fantômes",
  "palette": [
   "#141A20",
   "#2A3A4A",
   "#7A2A2A"
  ],
  "tier": 1
 },
 {
  "title": "Seven",
  "accepted": [
   "seven",
   "se7en"
  ],
  "rebus": "🌧️📦7️⃣",
  "kind": "film",
  "genre": "thriller",
  "year": "1995",
  "director": "David Fincher",
  "actor": "Brad Pitt",
  "country": "États-Unis",
  "studio": "New Line",
  "composer": "Howard Shore",
  "keyword": "péchés",
  "palette": [
   "#14140F",
   "#2A2A20",
   "#7A1A14"
  ],
  "tier": 1
 },
 {
  "title": "Shining",
  "accepted": [
   "shining",
   "the shining"
  ],
  "rebus": "🏨🪓🩸",
  "kind": "film",
  "genre": "horreur",
  "year": "1980",
  "director": "Stanley Kubrick",
  "actor": "Jack Nicholson",
  "country": "États-Unis",
  "studio": "Warner",
  "composer": "Wendy Carlos",
  "keyword": "hôtel",
  "palette": [
   "#1A1010",
   "#3A1A1A",
   "#B23A2E"
  ],
  "tier": 1
 },
 {
  "title": "Les Affranchis",
  "accepted": [
   "les affranchis",
   "goodfellas"
  ],
  "rebus": "🕴️🔫💵",
  "kind": "film",
  "genre": "policier",
  "year": "1990",
  "director": "Martin Scorsese",
  "actor": "Robert De Niro",
  "country": "États-Unis",
  "studio": "Warner",
  "composer": "",
  "keyword": "mafia",
  "palette": [
   "#141210",
   "#3A2A1A",
   "#7A1A14"
  ],
  "tier": 2
 },
 {
  "title": "Il faut sauver le soldat Ryan",
  "accepted": [
   "il faut sauver le soldat ryan",
   "soldat ryan",
   "saving private ryan",
   "private ryan"
  ],
  "rebus": "🪖🏖️🎖️",
  "kind": "film",
  "genre": "guerre",
  "year": "1998",
  "director": "Steven Spielberg",
  "actor": "Tom Hanks",
  "country": "États-Unis",
  "studio": "DreamWorks",
  "composer": "John Williams",
  "keyword": "débarquement",
  "palette": [
   "#20201A",
   "#4A4A3A",
   "#7A6A4A"
  ],
  "tier": 2
 },
 {
  "title": "Parasite",
  "accepted": [
   "parasite"
  ],
  "rebus": "🏠🪳💧",
  "kind": "film",
  "genre": "thriller",
  "year": "2019",
  "director": "Bong Joon-ho",
  "actor": "Song Kang-ho",
  "country": "Corée du Sud",
  "studio": "CJ Entertainment",
  "composer": "Jung Jae-il",
  "keyword": "classes",
  "palette": [
   "#141A16",
   "#2A3A2A",
   "#7A2A2A"
  ],
  "tier": 2
 },
 {
  "title": "Inglourious Basterds",
  "accepted": [
   "inglourious basterds",
   "inglorious basterds",
   "basterds"
  ],
  "rebus": "🎬🔥🔫",
  "kind": "film",
  "genre": "guerre",
  "year": "2009",
  "director": "Quentin Tarantino",
  "actor": "Christoph Waltz",
  "country": "États-Unis",
  "studio": "Universal",
  "composer": "",
  "keyword": "commando",
  "palette": [
   "#1A1410",
   "#5A2A1A",
   "#B23A2E"
  ],
  "tier": 2
 },
 {
  "title": "Shutter Island",
  "accepted": [
   "shutter island"
  ],
  "rebus": "🏝️🚨🧠",
  "kind": "film",
  "genre": "thriller",
  "year": "2010",
  "director": "Martin Scorsese",
  "actor": "Leonardo DiCaprio",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "",
  "keyword": "asile",
  "palette": [
   "#141820",
   "#2A3A4A",
   "#3A2A3A"
  ],
  "tier": 2
 },
 {
  "title": "Arrête-moi si tu peux",
  "accepted": [
   "arrete moi si tu peux",
   "catch me if you can"
  ],
  "rebus": "✈️💳🕵️",
  "kind": "film",
  "genre": "comédie",
  "year": "2002",
  "director": "Steven Spielberg",
  "actor": "Leonardo DiCaprio",
  "country": "États-Unis",
  "studio": "DreamWorks",
  "composer": "John Williams",
  "keyword": "arnaque",
  "palette": [
   "#141A20",
   "#2A3A4A",
   "#C8A24A"
  ],
  "tier": 2
 },
 {
  "title": "The Office",
  "accepted": [
   "the office",
   "the office us"
  ],
  "rebus": "🏢📎😐",
  "kind": "série",
  "genre": "comédie",
  "year": "2005",
  "director": "Greg Daniels",
  "actor": "Steve Carell",
  "country": "États-Unis",
  "studio": "NBC",
  "composer": "",
  "keyword": "bureau",
  "palette": [
   "#1A1A18",
   "#3A3A30",
   "#7A6A2A"
  ],
  "tier": 2
 },
 {
  "title": "Prison Break",
  "accepted": [
   "prison break"
  ],
  "rebus": "🔓⛓️🗺️",
  "kind": "série",
  "genre": "thriller",
  "year": "2005",
  "director": "Paul Scheuring",
  "actor": "Wentworth Miller",
  "country": "États-Unis",
  "studio": "Fox",
  "composer": "Ramin Djawadi",
  "keyword": "évasion",
  "palette": [
   "#14181A",
   "#2A3A3A",
   "#7A5A2A"
  ],
  "tier": 2
 },
 {
  "title": "Bienvenue chez les Ch'tis",
  "accepted": [
   "bienvenue chez les chtis",
   "les chtis",
   "bienvenue chez les ch'tis"
  ],
  "rebus": "📮🌧️🧀",
  "kind": "film",
  "genre": "comédie",
  "year": "2008",
  "director": "Dany Boon",
  "actor": "Kad Merad",
  "country": "France",
  "studio": "Pathé",
  "composer": "Philippe Rombi",
  "keyword": "Nord",
  "palette": [
   "#141A1A",
   "#2A3A3A",
   "#3A5A5A"
  ],
  "tier": 2
 },
 {
  "title": "Le Pianiste",
  "accepted": [
   "le pianiste",
   "the pianist"
  ],
  "rebus": "🎹💣🏚️",
  "kind": "film",
  "genre": "guerre",
  "year": "2002",
  "director": "Roman Polanski",
  "actor": "Adrien Brody",
  "country": "France",
  "studio": "StudioCanal",
  "composer": "Wojciech Kilar",
  "keyword": "survie",
  "palette": [
   "#14140F",
   "#2A2A22",
   "#5A4A3A"
  ],
  "tier": 3
 },
 {
  "title": "Le Prestige",
  "accepted": [
   "le prestige",
   "the prestige"
  ],
  "rebus": "🎩🕊️⚡",
  "kind": "film",
  "genre": "thriller",
  "year": "2006",
  "director": "Christopher Nolan",
  "actor": "Hugh Jackman",
  "country": "États-Unis",
  "studio": "Warner",
  "composer": "David Julyan",
  "keyword": "illusion",
  "palette": [
   "#141418",
   "#2A2A32",
   "#7A6A4A"
  ],
  "tier": 3
 },
 {
  "title": "Your Name",
  "accepted": [
   "your name",
   "kimi no na wa"
  ],
  "rebus": "👦👧☄️",
  "kind": "film",
  "genre": "animation",
  "year": "2016",
  "director": "Makoto Shinkai",
  "actor": "",
  "country": "Japon",
  "studio": "CoMix Wave",
  "composer": "Radwimps",
  "keyword": "échange",
  "palette": [
   "#141A24",
   "#2A3A5A",
   "#C87A9A"
  ],
  "tier": 3
 },
 {
  "title": "Kill Bill",
  "accepted": [
   "kill bill"
  ],
  "rebus": "👰⚔️🩸",
  "kind": "film",
  "genre": "action",
  "year": "2003",
  "director": "Quentin Tarantino",
  "actor": "Uma Thurman",
  "country": "États-Unis",
  "studio": "Miramax",
  "composer": "RZA",
  "keyword": "mariée",
  "palette": [
   "#1A1410",
   "#4A3A1A",
   "#B23A2E"
  ],
  "tier": 3
 },
 {
  "title": "The Truman Show",
  "accepted": [
   "the truman show",
   "truman show"
  ],
  "rebus": "📺🏝️🚪",
  "kind": "film",
  "genre": "comédie",
  "year": "1998",
  "director": "Peter Weir",
  "actor": "Jim Carrey",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "Philip Glass",
  "keyword": "télévision",
  "palette": [
   "#14181A",
   "#2A4A5A",
   "#7AB0C8"
  ],
  "tier": 3
 },
 {
  "title": "Snatch",
  "accepted": [
   "snatch",
   "snatch tu braques ou tu raques"
  ],
  "rebus": "💎🐷🥊",
  "kind": "film",
  "genre": "policier",
  "year": "2000",
  "director": "Guy Ritchie",
  "actor": "Brad Pitt",
  "country": "Royaume-Uni",
  "studio": "Columbia",
  "composer": "John Murphy",
  "keyword": "diamant",
  "palette": [
   "#141410",
   "#2A2A20",
   "#7A6A3A"
  ],
  "tier": 3
 },
 {
  "title": "Gran Torino",
  "accepted": [
   "gran torino"
  ],
  "rebus": "🚗👴🔫",
  "kind": "film",
  "genre": "drame",
  "year": "2008",
  "director": "Clint Eastwood",
  "actor": "Clint Eastwood",
  "country": "États-Unis",
  "studio": "Warner",
  "composer": "Kyle Eastwood",
  "keyword": "voisins",
  "palette": [
   "#14140F",
   "#2A2A22",
   "#5A2A1A"
  ],
  "tier": 3
 },
 {
  "title": "300",
  "accepted": [
   "300",
   "three hundred"
  ],
  "rebus": "⚔️🛡️🏛️",
  "kind": "film",
  "genre": "action",
  "year": "2006",
  "director": "Zack Snyder",
  "actor": "Gerard Butler",
  "country": "États-Unis",
  "studio": "Warner",
  "composer": "Tyler Bates",
  "keyword": "Sparte",
  "palette": [
   "#1A140F",
   "#5A3A1A",
   "#C8A24A"
  ],
  "tier": 3
 },
 {
  "title": "Better Call Saul",
  "accepted": [
   "better call saul"
  ],
  "rebus": "⚖️📞💼",
  "kind": "série",
  "genre": "drame",
  "year": "2015",
  "director": "Vince Gilligan",
  "actor": "Bob Odenkirk",
  "country": "États-Unis",
  "studio": "AMC",
  "composer": "Dave Porter",
  "keyword": "avocat",
  "palette": [
   "#14140F",
   "#3A2A1A",
   "#C8A24A"
  ],
  "tier": 3
 },
 {
  "title": "The Last of Us",
  "accepted": [
   "the last of us",
   "last of us"
  ],
  "rebus": "🍄🧟🔦",
  "kind": "série",
  "genre": "drame",
  "year": "2023",
  "director": "Craig Mazin",
  "actor": "Pedro Pascal",
  "country": "États-Unis",
  "studio": "HBO",
  "composer": "Gustavo Santaolalla",
  "keyword": "contamination",
  "palette": [
   "#141A16",
   "#2A3A2A",
   "#7A5A2A"
  ],
  "tier": 3
 },
 {
  "title": "Dexter",
  "accepted": [
   "dexter"
  ],
  "rebus": "🔪🩸🕵️",
  "kind": "série",
  "genre": "thriller",
  "year": "2006",
  "director": "James Manos Jr.",
  "actor": "Michael C. Hall",
  "country": "États-Unis",
  "studio": "Showtime",
  "composer": "Daniel Licht",
  "keyword": "justicier",
  "palette": [
   "#14181A",
   "#2A3A3A",
   "#7A2A2A"
  ],
  "tier": 3
 },
 {
  "title": "The Walking Dead",
  "accepted": [
   "the walking dead",
   "walking dead"
  ],
  "rebus": "🧟🏹🚶",
  "kind": "série",
  "genre": "horreur",
  "year": "2010",
  "director": "Frank Darabont",
  "actor": "Andrew Lincoln",
  "country": "États-Unis",
  "studio": "AMC",
  "composer": "Bear McCreary",
  "keyword": "apocalypse",
  "palette": [
   "#141410",
   "#2A2A1A",
   "#5A2A1A"
  ],
  "tier": 3
 },
 {
  "title": "The Dark Knight",
  "accepted": [
   "the dark knight",
   "dark knight",
   "batman le chevalier noir",
   "le chevalier noir"
  ],
  "rebus": "🦇🃏🌆",
  "kind": "film",
  "genre": "action",
  "year": "2008",
  "director": "Christopher Nolan",
  "actor": "Heath Ledger",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Hans Zimmer",
  "keyword": "Gotham",
  "palette": [
   "#0A0E14",
   "#2A3A4A",
   "#5A2A6A"
  ],
  "tier": 1
 },
 {
  "title": "Fight Club",
  "accepted": [
   "fight club"
  ],
  "rebus": "🧼👊🏙️",
  "kind": "film",
  "genre": "drame",
  "year": "1999",
  "director": "David Fincher",
  "actor": "Brad Pitt",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "The Dust Brothers",
  "keyword": "insomnie",
  "palette": [
   "#1A141A",
   "#3A5A4A",
   "#E06A9A"
  ],
  "tier": 1
 },
 {
  "title": "Whiplash",
  "accepted": [
   "whiplash"
  ],
  "rebus": "🥁🩸⏱️",
  "kind": "film",
  "genre": "drame",
  "year": "2014",
  "director": "Damien Chazelle",
  "actor": "Miles Teller",
  "country": "États-Unis",
  "studio": "Sony Classics",
  "composer": "Justin Hurwitz",
  "keyword": "tempo",
  "palette": [
   "#14100A",
   "#7A5A1A",
   "#C8922A"
  ],
  "tier": 2
 },
 {
  "title": "Chernobyl",
  "accepted": [
   "chernobyl",
   "tchernobyl"
  ],
  "rebus": "☢️🚒🕯️",
  "kind": "série",
  "genre": "drame",
  "year": "2019",
  "director": "Craig Mazin",
  "actor": "Jared Harris",
  "country": "États-Unis",
  "studio": "HBO",
  "composer": "Hildur Guðnadóttir",
  "keyword": "réacteur",
  "palette": [
   "#2A3230",
   "#5A6A5A",
   "#C8B02A"
  ],
  "tier": 2
 },
 {
  "title": "Moi, moche et méchant",
  "accepted": [
   "moi moche et mechant",
   "moi, moche et mechant",
   "despicable me"
  ],
  "rebus": "🦹🍌🌙",
  "kind": "film",
  "genre": "animation",
  "year": "2010",
  "director": "Coffin & Renaud",
  "actor": "Steve Carell",
  "country": "États-Unis",
  "studio": "Illumination",
  "composer": "Pharrell Williams",
  "keyword": "sbires",
  "palette": [
   "#E8C82A",
   "#4A5A6A",
   "#2A2A3A"
  ],
  "tier": 3
 },
 {
  "title": "Le Cercle des poètes disparus",
  "accepted": [
   "le cercle des poetes disparus",
   "cercle des poetes disparus",
   "dead poets society"
  ],
  "rebus": "📖🪶🎓",
  "kind": "film",
  "genre": "drame",
  "year": "1989",
  "director": "Peter Weir",
  "actor": "Robin Williams",
  "country": "États-Unis",
  "studio": "Touchstone",
  "composer": "Maurice Jarre",
  "keyword": "carpe diem",
  "palette": [
   "#2A2418",
   "#5A4A2A",
   "#8A2A1A"
  ],
  "tier": 3
 },
 {
  "title": "Edward aux mains d'argent",
  "accepted": [
   "edward aux mains d'argent",
   "edward aux mains d argent",
   "edward scissorhands"
  ],
  "rebus": "✂️🖐️❄️",
  "kind": "film",
  "genre": "fantasy",
  "year": "1990",
  "director": "Tim Burton",
  "actor": "Johnny Depp",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "Danny Elfman",
  "keyword": "neige",
  "palette": [
   "#7A9AB0",
   "#E6EAF0",
   "#2A2A32"
  ],
  "tier": 3
 },
 {
  "title": "Ready Player One",
  "accepted": [
   "ready player one",
   "player one"
  ],
  "rebus": "🕹️🔑🥽",
  "kind": "film",
  "genre": "science-fiction",
  "year": "2018",
  "director": "Steven Spielberg",
  "actor": "Tye Sheridan",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Alan Silvestri",
  "keyword": "virtuel",
  "palette": [
   "#0A1420",
   "#2F6BE0",
   "#E2402A"
  ],
  "tier": 3
 },
 {
  "title": "Narcos",
  "accepted": [
   "narcos"
  ],
  "rebus": "💵🌿✈️",
  "kind": "série",
  "genre": "thriller",
  "year": "2015",
  "director": "Brancato & Bernard",
  "actor": "Wagner Moura",
  "country": "États-Unis",
  "studio": "Netflix",
  "composer": "Pedro Bromfman",
  "keyword": "cartel",
  "palette": [
   "#1A3A2A",
   "#7A5A2A",
   "#E0D0A0"
  ],
  "tier": 3
 },
 {
  "title": "Dr House",
  "accepted": [
   "dr house",
   "dr. house",
   "docteur house",
   "house",
   "house md"
  ],
  "rebus": "🩺💊🦯",
  "kind": "série",
  "genre": "drame",
  "year": "2004",
  "director": "David Shore",
  "actor": "Hugh Laurie",
  "country": "États-Unis",
  "studio": "Fox",
  "composer": "",
  "keyword": "diagnostic",
  "palette": [
   "#E6EAF0",
   "#3A6A9A",
   "#C0392B"
  ],
  "tier": 3
 },
 {
  "title": "La Haine",
  "accepted": [
   "la haine",
   "haine"
  ],
  "rebus": "🏢🪞🔫",
  "kind": "film",
  "genre": "drame",
  "year": "1995",
  "director": "Mathieu Kassovitz",
  "actor": "Vincent Cassel",
  "country": "France",
  "studio": "Lazennec",
  "composer": "",
  "keyword": "banlieue",
  "palette": [
   "#0E0E0E",
   "#6A6A6A",
   "#E6E6E6"
  ],
  "tier": 4
 },
 {
  "title": "The Artist",
  "accepted": [
   "the artist",
   "artist"
  ],
  "rebus": "🎬🐕🤫",
  "kind": "film",
  "genre": "comédie",
  "year": "2011",
  "director": "Michel Hazanavicius",
  "actor": "Jean Dujardin",
  "country": "France",
  "studio": "La Petite Reine",
  "composer": "Ludovic Bource",
  "keyword": "muet",
  "palette": [
   "#141414",
   "#8A8A8A",
   "#EDEDE6"
  ],
  "tier": 4
 },
 {
  "title": "Anatomie d'une chute",
  "accepted": [
   "anatomie d'une chute",
   "anatomie d une chute",
   "anatomy of a fall"
  ],
  "rebus": "🏔️🏠⚖️",
  "kind": "film",
  "genre": "drame",
  "year": "2023",
  "director": "Justine Triet",
  "actor": "Sandra Hüller",
  "country": "France",
  "studio": "Les Films Pelléas",
  "composer": "",
  "keyword": "procès",
  "palette": [
   "#E6EAF0",
   "#8AA0B0",
   "#2A3038"
  ],
  "tier": 4
 },
 {
  "title": "Portrait de la jeune fille en feu",
  "accepted": [
   "portrait de la jeune fille en feu",
   "la jeune fille en feu",
   "portrait of a lady on fire"
  ],
  "rebus": "🎨🔥👗",
  "kind": "film",
  "genre": "drame",
  "year": "2019",
  "director": "Céline Sciamma",
  "actor": "Adèle Haenel",
  "country": "France",
  "studio": "Lilies Films",
  "composer": "Para One",
  "keyword": "peinture",
  "palette": [
   "#1A3A4A",
   "#2A6A5A",
   "#C84A2A"
  ],
  "tier": 4
 },
 {
  "title": "In the Mood for Love",
  "accepted": [
   "in the mood for love"
  ],
  "rebus": "🕰️🍜💔",
  "kind": "film",
  "genre": "drame",
  "year": "2000",
  "director": "Wong Kar-wai",
  "actor": "Tony Leung",
  "country": "Hong Kong",
  "studio": "Jet Tone",
  "composer": "Shigeru Umebayashi",
  "keyword": "secret",
  "palette": [
   "#3A0E14",
   "#8A1A2A",
   "#C8922A"
  ],
  "tier": 4
 },
 {
  "title": "Stalker",
  "accepted": [
   "stalker"
  ],
  "rebus": "🛤️🌫️🔩",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1979",
  "director": "Andreï Tarkovski",
  "actor": "Alexandre Kaïdanovski",
  "country": "URSS",
  "studio": "Mosfilm",
  "composer": "Edouard Artemiev",
  "keyword": "Zone",
  "palette": [
   "#2A2A20",
   "#5A5A42",
   "#8A9A6A"
  ],
  "tier": 4
 },
 {
  "title": "Akira",
  "accepted": [
   "akira"
  ],
  "rebus": "🏍️💊🌆",
  "kind": "film",
  "genre": "animation",
  "year": "1988",
  "director": "Katsuhiro Ōtomo",
  "actor": "Mitsuo Iwata",
  "country": "Japon",
  "studio": "TMS",
  "composer": "Geinoh Yamashirogumi",
  "keyword": "Neo-Tokyo",
  "palette": [
   "#C81E28",
   "#14141C",
   "#E6E6DF"
  ],
  "tier": 4
 },
 {
  "title": "Battle Royale",
  "accepted": [
   "battle royale"
  ],
  "rebus": "🏫🏝️💥",
  "kind": "film",
  "genre": "thriller",
  "year": "2000",
  "director": "Kinji Fukasaku",
  "actor": "Takeshi Kitano",
  "country": "Japon",
  "studio": "Toei",
  "composer": "Masamichi Amano",
  "keyword": "île",
  "palette": [
   "#1A2A1A",
   "#7A1A14",
   "#C8C8D0"
  ],
  "tier": 4
 },
 {
  "title": "Fleabag",
  "accepted": [
   "fleabag"
  ],
  "rebus": "☕🐹💔",
  "kind": "série",
  "genre": "comédie",
  "year": "2016",
  "director": "Phoebe Waller-Bridge",
  "actor": "Phoebe Waller-Bridge",
  "country": "Royaume-Uni",
  "studio": "BBC",
  "composer": "Isobel Waller-Bridge",
  "keyword": "confidences",
  "palette": [
   "#14100E",
   "#7A2A3A",
   "#C8B8A8"
  ],
  "tier": 4
 },
 {
  "title": "Twin Peaks",
  "accepted": [
   "twin peaks",
   "mysteres a twin peaks",
   "mystères à twin peaks"
  ],
  "rebus": "🌲☕🍒",
  "kind": "série",
  "genre": "policier",
  "year": "1990",
  "director": "Lynch & Frost",
  "actor": "Kyle MacLachlan",
  "country": "États-Unis",
  "studio": "ABC",
  "composer": "Angelo Badalamenti",
  "keyword": "Laura",
  "palette": [
   "#7A1A1A",
   "#1A3A2A",
   "#0E0E12"
  ],
  "tier": 4
 },
 {
  "title": "Le Dîner de cons",
  "accepted": [
   "le diner de cons",
   "diner de cons",
   "the dinner game"
  ],
  "rebus": "🍽️🤪🏆",
  "kind": "film",
  "genre": "comédie",
  "year": "1998",
  "director": "Francis Veber",
  "actor": "Jacques Villeret",
  "country": "France",
  "studio": "Gaumont",
  "composer": "Vladimir Cosma",
  "keyword": "mercredi",
  "palette": [
   "#2A2418",
   "#C8922A",
   "#E6E0D0"
  ],
  "tier": 5
 },
 {
  "title": "La Cité de la peur",
  "accepted": [
   "la cite de la peur",
   "cite de la peur"
  ],
  "rebus": "🎬🔪🕺",
  "kind": "film",
  "genre": "comédie",
  "year": "1994",
  "director": "Alain Berbérian",
  "actor": "Alain Chabat",
  "country": "France",
  "studio": "Téléma",
  "composer": "Philippe Chany",
  "keyword": "Cannes",
  "palette": [
   "#E0483A",
   "#1A2A5A",
   "#E6D0A0"
  ],
  "tier": 5
 },
 {
  "title": "OSS 117",
  "accepted": [
   "oss 117",
   "oss117",
   "le caire nid d'espions",
   "oss 117 le caire nid d'espions"
  ],
  "rebus": "🕵️🐔🇪🇬",
  "kind": "film",
  "genre": "comédie",
  "year": "2006",
  "director": "Michel Hazanavicius",
  "actor": "Jean Dujardin",
  "country": "France",
  "studio": "Gaumont",
  "composer": "Ludovic Bource",
  "keyword": "poulets",
  "palette": [
   "#C8A24A",
   "#2A5A7A",
   "#E6DFC8"
  ],
  "tier": 5
 },
 {
  "title": "Les Bronzés font du ski",
  "accepted": [
   "les bronzes font du ski",
   "bronzes font du ski",
   "les bronzes"
  ],
  "rebus": "⛷️😎🧀",
  "kind": "film",
  "genre": "comédie",
  "year": "1979",
  "director": "Patrice Leconte",
  "actor": "Michel Blanc",
  "country": "France",
  "studio": "Trinacra",
  "composer": "Pierre Bachelet",
  "keyword": "station",
  "palette": [
   "#E6EAF0",
   "#2F6BE0",
   "#C0392B"
  ],
  "tier": 5
 },
 {
  "title": "Le Grand Bleu",
  "accepted": [
   "le grand bleu",
   "grand bleu",
   "the big blue"
  ],
  "rebus": "🐬🌊🤿",
  "kind": "film",
  "genre": "drame",
  "year": "1988",
  "director": "Luc Besson",
  "actor": "Jean-Marc Barr",
  "country": "France",
  "studio": "Gaumont",
  "composer": "Éric Serra",
  "keyword": "apnée",
  "palette": [
   "#04142A",
   "#0A3A6A",
   "#3A8AC8"
  ],
  "tier": 5
 },
 {
  "title": "Le Salaire de la peur",
  "accepted": [
   "le salaire de la peur",
   "salaire de la peur",
   "the wages of fear"
  ],
  "rebus": "🚛🧨⛰️",
  "kind": "film",
  "genre": "thriller",
  "year": "1953",
  "director": "Henri-Georges Clouzot",
  "actor": "Yves Montand",
  "country": "France",
  "studio": "CICC",
  "composer": "Georges Auric",
  "keyword": "nitroglycérine",
  "palette": [
   "#141410",
   "#5A5242",
   "#C8B88A"
  ],
  "tier": 5
 },
 {
  "title": "Le Roi et l'Oiseau",
  "accepted": [
   "le roi et l'oiseau",
   "le roi et l oiseau",
   "roi et l'oiseau"
  ],
  "rebus": "👑🐦🤖",
  "kind": "film",
  "genre": "animation",
  "year": "1980",
  "director": "Paul Grimault",
  "actor": "Jean Martin",
  "country": "France",
  "studio": "Films Paul Grimault",
  "composer": "Wojciech Kilar",
  "keyword": "Takicardie",
  "palette": [
   "#7AB0D2",
   "#E6D0A0",
   "#2A2A3A"
  ],
  "tier": 5
 },
 {
  "title": "Underground",
  "accepted": [
   "underground"
  ],
  "rebus": "🎺🕳️🎉",
  "kind": "film",
  "genre": "comédie",
  "year": "1995",
  "director": "Emir Kusturica",
  "actor": "Miki Manojlović",
  "country": "Yougoslavie",
  "studio": "CiBy 2000",
  "composer": "Goran Bregović",
  "keyword": "cave",
  "palette": [
   "#3A2A14",
   "#C8922A",
   "#7A1A14"
  ],
  "tier": 5
 },
 {
  "title": "Kaamelott",
  "accepted": [
   "kaamelott",
   "kamelott",
   "kaamelot"
  ],
  "rebus": "⚔️🏆🏰",
  "kind": "série",
  "genre": "comédie",
  "year": "2005",
  "director": "Alexandre Astier",
  "actor": "Alexandre Astier",
  "country": "France",
  "studio": "M6",
  "composer": "Alexandre Astier",
  "keyword": "Graal",
  "palette": [
   "#2A3A2A",
   "#7A6A3A",
   "#C8B88A"
  ],
  "tier": 5
 },
 {
  "title": "Le Bureau des légendes",
  "accepted": [
   "le bureau des legendes",
   "bureau des legendes"
  ],
  "rebus": "🎭🛂📡",
  "kind": "série",
  "genre": "thriller",
  "year": "2015",
  "director": "Éric Rochant",
  "actor": "Mathieu Kassovitz",
  "country": "France",
  "studio": "Canal+",
  "composer": "Rob",
  "keyword": "sources",
  "palette": [
   "#1A2028",
   "#3A4A5A",
   "#C8C8D0"
  ],
  "tier": 5
 },
 {
  "title": "Les Tontons flingueurs",
  "accepted": [
   "les tontons flingueurs",
   "tontons flingueurs"
  ],
  "rebus": "🔫🥃🍳",
  "kind": "film",
  "genre": "comédie",
  "year": "1963",
  "director": "Georges Lautner",
  "actor": "Lino Ventura",
  "country": "France",
  "studio": "Corona",
  "composer": "Michel Magne",
  "keyword": "cuisine",
  "palette": [
   "#141414",
   "#5A5A5A",
   "#DADAD2"
  ],
  "tier": 5
 },
 {
  "title": "La Grande Vadrouille",
  "accepted": [
   "la grande vadrouille",
   "grande vadrouille"
  ],
  "rebus": "🖌️🎼🪂",
  "kind": "film",
  "genre": "comédie",
  "year": "1966",
  "director": "Gérard Oury",
  "actor": "Louis de Funès",
  "country": "France",
  "studio": "Corona",
  "composer": "Georges Auric",
  "keyword": "évasion",
  "palette": [
   "#3A5A2A",
   "#C8922A",
   "#E6E0D0"
  ],
  "tier": 5
 },
 {
  "title": "Mission Cléopâtre",
  "accepted": [
   "mission cleopatre",
   "asterix et obelix mission cleopatre",
   "asterix mission cleopatre",
   "asterix & obelix mission cleopatre"
  ],
  "rebus": "👸🐊🏗️",
  "kind": "film",
  "genre": "comédie",
  "year": "2002",
  "director": "Alain Chabat",
  "actor": "Jamel Debbouze",
  "country": "France",
  "studio": "Renn",
  "composer": "Philippe Chany",
  "keyword": "chantier",
  "palette": [
   "#C8A24A",
   "#2A6A8A",
   "#E0922A"
  ],
  "tier": 5
 },
 {
  "title": "Les Visiteurs",
  "accepted": [
   "les visiteurs",
   "visiteurs"
  ],
  "rebus": "🛡️⏳🚗",
  "kind": "film",
  "genre": "comédie",
  "year": "1993",
  "director": "Jean-Marie Poiré",
  "actor": "Jean Reno",
  "country": "France",
  "studio": "Gaumont",
  "composer": "Éric Lévi",
  "keyword": "Montmirail",
  "palette": [
   "#2A3A2A",
   "#7A5A2A",
   "#C8C8D0"
  ],
  "tier": 5
 },
 {
  "title": "Dix pour cent",
  "accepted": [
   "dix pour cent",
   "10 pour cent",
   "call my agent"
  ],
  "rebus": "🎬📱💼",
  "kind": "série",
  "genre": "comédie",
  "year": "2015",
  "director": "Fanny Herrero",
  "actor": "Camille Cottin",
  "country": "France",
  "studio": "France 2",
  "composer": "",
  "keyword": "agents",
  "palette": [
   "#1A2028",
   "#C0392B",
   "#E6E0D0"
  ],
  "tier": 5
 },
 {
  "title": "Le Conte de la princesse Kaguya",
  "accepted": [
   "le conte de la princesse kaguya",
   "princesse kaguya",
   "kaguya"
  ],
  "rebus": "🎋👘🌕",
  "kind": "film",
  "genre": "animation",
  "year": "2013",
  "director": "Isao Takahata",
  "actor": "Aki Asakura",
  "country": "Japon",
  "studio": "Studio Ghibli",
  "composer": "Joe Hisaishi",
  "keyword": "bambou",
  "palette": [
   "#E6DFC8",
   "#C86A7A",
   "#7A9A5A"
  ],
  "tier": 5
 },
 {
  "title": "Harakiri",
  "accepted": [
   "harakiri",
   "hara-kiri",
   "hara kiri",
   "seppuku"
  ],
  "rebus": "🗡️🏯🥋",
  "kind": "film",
  "genre": "drame",
  "year": "1962",
  "director": "Masaki Kobayashi",
  "actor": "Tatsuya Nakadai",
  "country": "Japon",
  "studio": "Shochiku",
  "composer": "Tōru Takemitsu",
  "keyword": "rônin",
  "palette": [
   "#141414",
   "#7A1A14",
   "#DADAD2"
  ],
  "tier": 5
 },
 {
  "title": "Cría cuervos",
  "accepted": [
   "cria cuervos",
   "cría cuervos"
  ],
  "rebus": "👧🐦‍⬛🎶",
  "kind": "film",
  "genre": "drame",
  "year": "1976",
  "director": "Carlos Saura",
  "actor": "Ana Torrent",
  "country": "Espagne",
  "studio": "Elías Querejeta",
  "composer": "",
  "keyword": "Porque te vas",
  "palette": [
   "#1A1A20",
   "#7A2A3A",
   "#E0D0C0"
  ],
  "tier": 5
 },
 {
  "title": "C'est arrivé près de chez vous",
  "accepted": [
   "c'est arrive pres de chez vous",
   "c est arrive pres de chez vous",
   "man bites dog"
  ],
  "rebus": "🎥💀🍸",
  "kind": "film",
  "genre": "comédie",
  "year": "1992",
  "director": "Belvaux & Bonzel",
  "actor": "Benoît Poelvoorde",
  "country": "Belgique",
  "studio": "Les Artistes Anonymes",
  "composer": "",
  "keyword": "reportage",
  "palette": [
   "#0E0E12",
   "#7A7A72",
   "#EDEDE6"
  ],
  "tier": 5
 },
 {
  "title": "Le Locataire",
  "accepted": [
   "le locataire",
   "locataire",
   "the tenant"
  ],
  "rebus": "🔑🏢🌀",
  "kind": "film",
  "genre": "thriller",
  "year": "1976",
  "director": "Roman Polanski",
  "actor": "Roman Polanski",
  "country": "France",
  "studio": "Marianne",
  "composer": "Philippe Sarde",
  "keyword": "immeuble",
  "palette": [
   "#3A3A30",
   "#7A6A5A",
   "#C8B88A"
  ],
  "tier": 5
 },
 {
  "title": "Central do Brasil",
  "accepted": [
   "central do brasil",
   "une histoire de bresil",
   "central station"
  ],
  "rebus": "✉️🚌🇧🇷",
  "kind": "film",
  "genre": "drame",
  "year": "1998",
  "director": "Walter Salles",
  "actor": "Fernanda Montenegro",
  "country": "Brésil",
  "studio": "VideoFilmes",
  "composer": "Pinto & Morelenbaum",
  "keyword": "lettres",
  "palette": [
   "#C2772A",
   "#7A5A3A",
   "#2A3A5A"
  ],
  "tier": 5
 },
 {
  "title": "Paris, Texas",
  "accepted": [
   "paris texas",
   "paris, texas"
  ],
  "rebus": "🧢🌵🚗",
  "kind": "film",
  "genre": "drame",
  "year": "1984",
  "director": "Wim Wenders",
  "actor": "Harry Dean Stanton",
  "country": "Allemagne",
  "studio": "Road Movies",
  "composer": "Ry Cooder",
  "keyword": "désert",
  "palette": [
   "#C2772A",
   "#2A6A8A",
   "#E0483A"
  ],
  "tier": 4
 },
 {
  "title": "Persona",
  "accepted": [
   "persona"
  ],
  "rebus": "👩‍⚕️🤐🪞",
  "kind": "film",
  "genre": "drame",
  "year": "1966",
  "director": "Ingmar Bergman",
  "actor": "Liv Ullmann",
  "country": "Suède",
  "studio": "Svensk Filmindustri",
  "composer": "Lars Johan Werle",
  "keyword": "visages",
  "palette": [
   "#0E0E0E",
   "#8A8A8A",
   "#EDEDE6"
  ],
  "tier": 4
 },
 {
  "title": "Barry Lyndon",
  "accepted": [
   "barry lyndon"
  ],
  "rebus": "🕯️🎩⚔️",
  "kind": "film",
  "genre": "drame",
  "year": "1975",
  "director": "Stanley Kubrick",
  "actor": "Ryan O'Neal",
  "country": "Royaume-Uni",
  "studio": "Warner Bros.",
  "composer": "",
  "keyword": "chandelles",
  "palette": [
   "#2A2A18",
   "#7A6A3A",
   "#C8B88A"
  ],
  "tier": 4
 },
 {
  "title": "Ran",
  "accepted": [
   "ran"
  ],
  "rebus": "🏯🔥👑",
  "kind": "film",
  "genre": "drame",
  "year": "1985",
  "director": "Akira Kurosawa",
  "actor": "Tatsuya Nakadai",
  "country": "Japon",
  "studio": "Toho",
  "composer": "Tōru Takemitsu",
  "keyword": "Lear",
  "palette": [
   "#C0392B",
   "#E2C24A",
   "#14141C"
  ],
  "tier": 4
 },
 {
  "title": "Morse",
  "accepted": [
   "morse",
   "let the right one in",
   "laisse-moi entrer",
   "laisse moi entrer"
  ],
  "rebus": "❄️🧛🩸",
  "kind": "film",
  "genre": "fantasy",
  "year": "2008",
  "director": "Tomas Alfredson",
  "actor": "Kåre Hedebrant",
  "country": "Suède",
  "studio": "EFTI",
  "composer": "Johan Söderqvist",
  "keyword": "voisine",
  "palette": [
   "#E6EAF0",
   "#8AA0B0",
   "#C0392B"
  ],
  "tier": 4
 },
 {
  "title": "Good Bye, Lenin!",
  "accepted": [
   "good bye lenin",
   "goodbye lenin",
   "good bye lenin!"
  ],
  "rebus": "🛌📺🥒",
  "kind": "film",
  "genre": "comédie",
  "year": "2003",
  "director": "Wolfgang Becker",
  "actor": "Daniel Brühl",
  "country": "Allemagne",
  "studio": "X Filme",
  "composer": "Yann Tiersen",
  "keyword": "RDA",
  "palette": [
   "#C0392B",
   "#E2C24A",
   "#5A5A52"
  ],
  "tier": 4
 },
 {
  "title": "Dans ses yeux",
  "accepted": [
   "dans ses yeux",
   "el secreto de sus ojos",
   "the secret in their eyes"
  ],
  "rebus": "👀📝⚖️",
  "kind": "film",
  "genre": "policier",
  "year": "2009",
  "director": "Juan José Campanella",
  "actor": "Ricardo Darín",
  "country": "Argentine",
  "studio": "100 Bares",
  "composer": "Federico Jusid",
  "keyword": "dossier",
  "palette": [
   "#3A2A14",
   "#7A5A2A",
   "#C8A24A"
  ],
  "tier": 4
 },
 {
  "title": "Downton Abbey",
  "accepted": [
   "downton abbey",
   "downton"
  ],
  "rebus": "🏰🫖🛎️",
  "kind": "série",
  "genre": "drame",
  "year": "2010",
  "director": "Julian Fellowes",
  "actor": "Maggie Smith",
  "country": "Royaume-Uni",
  "studio": "ITV",
  "composer": "John Lunn",
  "keyword": "domestiques",
  "palette": [
   "#2A2A38",
   "#C8A24A",
   "#E6E0D0"
  ],
  "tier": 4
 },
 {
  "title": "The Leftovers",
  "accepted": [
   "the leftovers",
   "leftovers"
  ],
  "rebus": "💨🕊️❓",
  "kind": "série",
  "genre": "drame",
  "year": "2014",
  "director": "Damon Lindelof",
  "actor": "Justin Theroux",
  "country": "États-Unis",
  "studio": "HBO",
  "composer": "Max Richter",
  "keyword": "disparus",
  "palette": [
   "#E6EAF0",
   "#3A4A5A",
   "#C8B8A0"
  ],
  "tier": 4
 },
 {
  "title": "Le Bon, la Brute et le Truand",
  "accepted": [
   "le bon la brute et le truand",
   "le bon, la brute et le truand",
   "the good the bad and the ugly",
   "il buono il brutto il cattivo"
  ],
  "rebus": "🤠⚰️💰",
  "kind": "film",
  "genre": "western",
  "year": "1966",
  "director": "Sergio Leone",
  "actor": "Clint Eastwood",
  "country": "Italie",
  "studio": "United Artists",
  "composer": "Ennio Morricone",
  "keyword": "duel",
  "palette": [
   "#C8A24A",
   "#6E4A2A",
   "#241C14"
  ],
  "tier": 4
 },
 {
  "title": "2001 : l'Odyssée de l'espace",
  "accepted": [
   "2001",
   "2001 l'odyssee de l'espace",
   "2001 l odyssee de l espace",
   "2001 a space odyssey",
   "l'odyssee de l'espace"
  ],
  "rebus": "⬛🚀🔴",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1968",
  "director": "Stanley Kubrick",
  "actor": "Keir Dullea",
  "country": "Royaume-Uni",
  "studio": "MGM",
  "composer": "",
  "keyword": "monolithe",
  "palette": [
   "#050608",
   "#1A1A22",
   "#C0392B"
  ],
  "tier": 4
 },
 {
  "title": "Orange mécanique",
  "accepted": [
   "orange mecanique",
   "a clockwork orange",
   "clockwork orange"
  ],
  "rebus": "🍊⚙️👁️",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1971",
  "director": "Stanley Kubrick",
  "actor": "Malcolm McDowell",
  "country": "Royaume-Uni",
  "studio": "Warner Bros.",
  "composer": "Wendy Carlos",
  "keyword": "dystopie",
  "palette": [
   "#E8E4DC",
   "#E0922A",
   "#0A0A0A"
  ],
  "tier": 4
 },
 {
  "title": "Apocalypse Now",
  "accepted": [
   "apocalypse now",
   "apocalypse"
  ],
  "rebus": "🚁🌴🔥",
  "kind": "film",
  "genre": "guerre",
  "year": "1979",
  "director": "Francis Ford Coppola",
  "actor": "Martin Sheen",
  "country": "États-Unis",
  "studio": "United Artists",
  "composer": "Carmine Coppola",
  "keyword": "fleuve",
  "palette": [
   "#0E1A10",
   "#2A3A1E",
   "#E0662A"
  ],
  "tier": 4
 },
 {
  "title": "Blade Runner",
  "accepted": [
   "blade runner"
  ],
  "rebus": "🌆☔🤖",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1982",
  "director": "Ridley Scott",
  "actor": "Harrison Ford",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Vangelis",
  "keyword": "replicant",
  "palette": [
   "#0A1420",
   "#1A5A6A",
   "#E0822A"
  ],
  "tier": 4
 },
 {
  "title": "La vie est belle",
  "accepted": [
   "la vie est belle",
   "la vita e bella",
   "life is beautiful"
  ],
  "rebus": "🚂👨‍👦❤️",
  "kind": "film",
  "genre": "drame",
  "year": "1997",
  "director": "Roberto Benigni",
  "actor": "Roberto Benigni",
  "country": "Italie",
  "studio": "Miramax",
  "composer": "Nicola Piovani",
  "keyword": "fable",
  "palette": [
   "#7A5A2A",
   "#C2924A",
   "#E0C88A"
  ],
  "tier": 4
 },
 {
  "title": "La Cité de Dieu",
  "accepted": [
   "la cite de dieu",
   "cidade de deus",
   "city of god"
  ],
  "rebus": "🏙️🔫📸",
  "kind": "film",
  "genre": "drame",
  "year": "2002",
  "director": "Fernando Meirelles",
  "actor": "Alexandre Rodrigues",
  "country": "Brésil",
  "studio": "Miramax",
  "composer": "Antonio Pinto",
  "keyword": "favela",
  "palette": [
   "#C2772A",
   "#7A4A1A",
   "#E0A85A"
  ],
  "tier": 4
 },
 {
  "title": "Old Boy",
  "accepted": [
   "old boy",
   "oldboy"
  ],
  "rebus": "🔨🐙🗝️",
  "kind": "film",
  "genre": "thriller",
  "year": "2003",
  "director": "Park Chan-wook",
  "actor": "Choi Min-sik",
  "country": "Corée du Sud",
  "studio": "Show East",
  "composer": "Jo Yeong-wook",
  "keyword": "vengeance",
  "palette": [
   "#3A1418",
   "#7A1A1A",
   "#C0392B"
  ],
  "tier": 4
 },
 {
  "title": "Drive",
  "accepted": [
   "drive"
  ],
  "rebus": "🚗🦂🧥",
  "kind": "film",
  "genre": "thriller",
  "year": "2011",
  "director": "Nicolas Winding Refn",
  "actor": "Ryan Gosling",
  "country": "États-Unis",
  "studio": "FilmDistrict",
  "composer": "Cliff Martinez",
  "keyword": "scorpion",
  "palette": [
   "#0A1428",
   "#D24B9A",
   "#E2C24A"
  ],
  "tier": 4
 },
 {
  "title": "The Grand Budapest Hotel",
  "accepted": [
   "the grand budapest hotel",
   "grand budapest hotel",
   "the grand budapest",
   "hotel grand budapest"
  ],
  "rebus": "🏨🎩🍰",
  "kind": "film",
  "genre": "comédie",
  "year": "2014",
  "director": "Wes Anderson",
  "actor": "Ralph Fiennes",
  "country": "États-Unis",
  "studio": "Fox Searchlight",
  "composer": "Alexandre Desplat",
  "keyword": "concierge",
  "palette": [
   "#E0A0B0",
   "#7A3A5A",
   "#C8A24A"
  ],
  "tier": 4
 },
 {
  "title": "Les Soprano",
  "accepted": [
   "les soprano",
   "les sopranos",
   "the sopranos",
   "sopranos",
   "soprano"
  ],
  "rebus": "🦆🔫🍝",
  "kind": "série",
  "genre": "drame",
  "year": "1999",
  "director": "David Chase",
  "actor": "James Gandolfini",
  "country": "États-Unis",
  "studio": "HBO",
  "composer": "",
  "keyword": "mafia",
  "palette": [
   "#0A0A0A",
   "#7A1A14",
   "#C8A24A"
  ],
  "tier": 4
 },
 {
  "title": "Sur écoute",
  "accepted": [
   "sur ecoute",
   "the wire",
   "the wire sur ecoute"
  ],
  "rebus": "🎧📞🏙️",
  "kind": "série",
  "genre": "policier",
  "year": "2002",
  "director": "David Simon",
  "actor": "Dominic West",
  "country": "États-Unis",
  "studio": "HBO",
  "composer": "",
  "keyword": "Baltimore",
  "palette": [
   "#3A4048",
   "#1A6A7A",
   "#C2924A"
  ],
  "tier": 4
 },
 {
  "title": "True Detective",
  "accepted": [
   "true detective"
  ],
  "rebus": "🕵️🌀👑",
  "kind": "série",
  "genre": "thriller",
  "year": "2014",
  "director": "Nic Pizzolatto",
  "actor": "Matthew McConaughey",
  "country": "États-Unis",
  "studio": "HBO",
  "composer": "T Bone Burnett",
  "keyword": "Louisiane",
  "palette": [
   "#1E3320",
   "#3A5A2A",
   "#E2C24A"
  ],
  "tier": 4
 },
 {
  "title": "Le Père Noël est une ordure",
  "accepted": [
   "le pere noel est une ordure",
   "pere noel est une ordure",
   "le pere noel est une ordure"
  ],
  "rebus": "🎅🗑️🎄",
  "kind": "film",
  "genre": "comédie",
  "year": "1982",
  "director": "Jean-Marie Poiré",
  "actor": "Thierry Lhermitte",
  "country": "France",
  "studio": "Gaumont",
  "composer": "",
  "keyword": "Splendid",
  "palette": [
   "#0A1A2A",
   "#7A1A14",
   "#2A5A3A"
  ],
  "tier": 5
 },
 {
  "title": "Delicatessen",
  "accepted": [
   "delicatessen"
  ],
  "rebus": "🔪🥩🏚️",
  "kind": "film",
  "genre": "comédie",
  "year": "1991",
  "director": "Jeunet & Caro",
  "actor": "Dominique Pinon",
  "country": "France",
  "studio": "UGC",
  "composer": "Carlos D'Alessio",
  "keyword": "cannibale",
  "palette": [
   "#5A4A2A",
   "#8A6A3A",
   "#C0392B"
  ],
  "tier": 5
 },
 {
  "title": "Les Sept Samouraïs",
  "accepted": [
   "les sept samourais",
   "sept samourais",
   "seven samurai",
   "shichinin no samurai"
  ],
  "rebus": "7️⃣⚔️🌾",
  "kind": "film",
  "genre": "aventure",
  "year": "1954",
  "director": "Akira Kurosawa",
  "actor": "Toshiro Mifune",
  "country": "Japon",
  "studio": "Toho",
  "composer": "Fumio Hayasaka",
  "keyword": "village",
  "palette": [
   "#1A1A14",
   "#3A3A2A",
   "#C8B86A"
  ],
  "tier": 5
 },
 {
  "title": "Le Septième Sceau",
  "accepted": [
   "le septieme sceau",
   "septieme sceau",
   "the seventh seal",
   "det sjunde inseglet"
  ],
  "rebus": "♟️💀⚔️",
  "kind": "film",
  "genre": "drame",
  "year": "1957",
  "director": "Ingmar Bergman",
  "actor": "Max von Sydow",
  "country": "Suède",
  "studio": "Svensk Filmindustri",
  "composer": "Erik Nordgren",
  "keyword": "Mort",
  "palette": [
   "#0A0A0A",
   "#3A3A44",
   "#C8C8D0"
  ],
  "tier": 5
 },
 {
  "title": "Les Quatre Cents Coups",
  "accepted": [
   "les quatre cents coups",
   "quatre cents coups",
   "400 coups",
   "les 400 coups",
   "the 400 blows"
  ],
  "rebus": "👦🏃🌊",
  "kind": "film",
  "genre": "drame",
  "year": "1959",
  "director": "François Truffaut",
  "actor": "Jean-Pierre Léaud",
  "country": "France",
  "studio": "Les Films du Carrosse",
  "composer": "Jean Constantin",
  "keyword": "enfance",
  "palette": [
   "#2A2A2A",
   "#5A5A5A",
   "#C8C8C8"
  ],
  "tier": 5
 },
 {
  "title": "Metropolis",
  "accepted": [
   "metropolis"
  ],
  "rebus": "🏙️🤖⚙️",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1927",
  "director": "Fritz Lang",
  "actor": "Brigitte Helm",
  "country": "Allemagne",
  "studio": "UFA",
  "composer": "Gottfried Huppertz",
  "keyword": "cité",
  "palette": [
   "#0A0E1A",
   "#2A3A5A",
   "#C8A24A"
  ],
  "tier": 5
 },
 {
  "title": "La Dolce Vita",
  "accepted": [
   "la dolce vita",
   "la dolce vita"
  ],
  "rebus": "⛲🍸📸",
  "kind": "film",
  "genre": "drame",
  "year": "1960",
  "director": "Federico Fellini",
  "actor": "Marcello Mastroianni",
  "country": "Italie",
  "studio": "Riama Film",
  "composer": "Nino Rota",
  "keyword": "Rome",
  "palette": [
   "#0A0A0A",
   "#3A3A3A",
   "#E8E4DC"
  ],
  "tier": 5
 },
 {
  "title": "Le Voleur de bicyclette",
  "accepted": [
   "le voleur de bicyclette",
   "voleur de bicyclette",
   "ladri di biciclette",
   "bicycle thieves",
   "the bicycle thief"
  ],
  "rebus": "🚲🔍😢",
  "kind": "film",
  "genre": "drame",
  "year": "1948",
  "director": "Vittorio De Sica",
  "actor": "Lamberto Maggiorani",
  "country": "Italie",
  "studio": "ENIC",
  "composer": "Alessandro Cicognini",
  "keyword": "Rome",
  "palette": [
   "#2A2A2A",
   "#5A5248",
   "#B0A890"
  ],
  "tier": 5
 },
 {
  "title": "Voyage à Tokyo",
  "accepted": [
   "voyage a tokyo",
   "tokyo story",
   "tokyo monogatari"
  ],
  "rebus": "👴👵🚆",
  "kind": "film",
  "genre": "drame",
  "year": "1953",
  "director": "Yasujirō Ozu",
  "actor": "Chishū Ryū",
  "country": "Japon",
  "studio": "Shochiku",
  "composer": "Kojun Saitō",
  "keyword": "famille",
  "palette": [
   "#1A1A1A",
   "#4A4A44",
   "#C8C0B0"
  ],
  "tier": 5
 },
 {
  "title": "Les Revenants",
  "accepted": [
   "les revenants",
   "the returned"
  ],
  "rebus": "👻🏔️🌫️",
  "kind": "série",
  "genre": "fantastique",
  "year": "2012",
  "director": "Fabrice Gobert",
  "actor": "Anne Consigny",
  "country": "France",
  "studio": "Canal+",
  "composer": "Mogwai",
  "keyword": "morts",
  "palette": [
   "#1A2A2A",
   "#3A5A5A",
   "#C8D0CC"
  ],
  "tier": 5
 },
 {
  "title": "Engrenages",
  "accepted": [
   "engrenages",
   "spiral"
  ],
  "rebus": "⚙️⚖️🚔",
  "kind": "série",
  "genre": "policier",
  "year": "2005",
  "director": "Alexandra Clert",
  "actor": "Caroline Proust",
  "country": "France",
  "studio": "Canal+",
  "composer": "",
  "keyword": "justice",
  "palette": [
   "#1A1A1E",
   "#3A3A44",
   "#7A1A14"
  ],
  "tier": 5
 },
 {
  "title": "Aladdin",
  "accepted": [
   "aladdin"
  ],
  "rebus": "🧞🪔✨",
  "kind": "film",
  "genre": "animation",
  "year": "1992",
  "director": "Ron Clements & John Musker",
  "actor": "Scott Weinger",
  "country": "États-Unis",
  "studio": "Disney",
  "composer": "Alan Menken",
  "keyword": "lampe",
  "palette": [
   "#1A2A6A",
   "#C8A24A",
   "#7A1A6A"
  ],
  "tier": 1
 },
 {
  "title": "Iron Man",
  "accepted": [
   "iron man",
   "ironman"
  ],
  "rebus": "🦾🔴🚀",
  "kind": "film",
  "genre": "action",
  "year": "2008",
  "director": "Jon Favreau",
  "actor": "Robert Downey Jr.",
  "country": "États-Unis",
  "studio": "Marvel",
  "composer": "Ramin Djawadi",
  "keyword": "armure",
  "palette": [
   "#7A1A14",
   "#C8A24A",
   "#2A2A2A"
  ],
  "tier": 2
 },
 {
  "title": "Le Cuirassé Potemkine",
  "accepted": [
   "le cuirasse potemkine",
   "cuirasse potemkine",
   "battleship potemkin",
   "bronenosets potyomkin",
   "potemkine"
  ],
  "rebus": "⚓🪖🍼",
  "kind": "film",
  "genre": "drame",
  "year": "1925",
  "director": "Sergueï Eisenstein",
  "actor": "Aleksandr Antonov",
  "country": "URSS",
  "studio": "Goskino",
  "composer": "Edmund Meisel",
  "keyword": "Odessa",
  "palette": [
   "#0A0A0A",
   "#3A3A3A",
   "#B0182A"
  ],
  "tier": 5
 },
 {
  "title": "Les Infiltrés",
  "accepted": [
   "les infiltres",
   "infiltres",
   "the departed",
   "departed"
  ],
  "rebus": "🐀🚔🍀",
  "kind": "film",
  "genre": "thriller",
  "year": "2006",
  "director": "Martin Scorsese",
  "actor": "Leonardo DiCaprio",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Howard Shore",
  "keyword": "taupe",
  "palette": [
   "#10160F",
   "#2F4A3A",
   "#B8B09A"
  ],
  "tier": 1
 },
 {
  "title": "Braveheart",
  "accepted": [
   "braveheart",
   "brave heart"
  ],
  "rebus": "💙⚔️🏔️",
  "kind": "film",
  "genre": "guerre",
  "year": "1995",
  "director": "Mel Gibson",
  "actor": "Mel Gibson",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "James Horner",
  "keyword": "Écosse",
  "palette": [
   "#1C2E4A",
   "#5E5240",
   "#B8A480"
  ],
  "tier": 1
 },
 {
  "title": "Deadpool",
  "accepted": [
   "deadpool",
   "dead pool"
  ],
  "rebus": "🔴⚔️🌮",
  "kind": "film",
  "genre": "action",
  "year": "2016",
  "director": "Tim Miller",
  "actor": "Ryan Reynolds",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "Junkie XL",
  "keyword": "mercenaire",
  "palette": [
   "#7A1A1A",
   "#141414",
   "#C8C4BC"
  ],
  "tier": 1
 },
 {
  "title": "Les Gardiens de la Galaxie",
  "accepted": [
   "les gardiens de la galaxie",
   "gardiens de la galaxie",
   "guardians of the galaxy"
  ],
  "rebus": "🦝🌳🎧",
  "kind": "film",
  "genre": "science-fiction",
  "year": "2014",
  "director": "James Gunn",
  "actor": "Chris Pratt",
  "country": "États-Unis",
  "studio": "Marvel",
  "composer": "Tyler Bates",
  "keyword": "cassette",
  "palette": [
   "#1A1C40",
   "#A84E2A",
   "#C8A24A"
  ],
  "tier": 1
 },
 {
  "title": "V pour Vendetta",
  "accepted": [
   "v pour vendetta",
   "v for vendetta",
   "vendetta"
  ],
  "rebus": "🎭🌹💥",
  "kind": "film",
  "genre": "thriller",
  "year": "2005",
  "director": "James McTeigue",
  "actor": "Natalie Portman",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Dario Marianelli",
  "keyword": "masque",
  "palette": [
   "#0E0E0E",
   "#8E1E1E",
   "#D8D0C0"
  ],
  "tier": 1
 },
 {
  "title": "The Social Network",
  "accepted": [
   "the social network",
   "social network"
  ],
  "rebus": "👍💻⚖️",
  "kind": "film",
  "genre": "drame",
  "year": "2010",
  "director": "David Fincher",
  "actor": "Jesse Eisenberg",
  "country": "États-Unis",
  "studio": "Columbia",
  "composer": "Reznor & Ross",
  "keyword": "Harvard",
  "palette": [
   "#18222E",
   "#3A5080",
   "#B8BCC4"
  ],
  "tier": 1
 },
 {
  "title": "Taxi Driver",
  "accepted": [
   "taxi driver"
  ],
  "rebus": "🚕🌃🔫",
  "kind": "film",
  "genre": "drame",
  "year": "1976",
  "director": "Martin Scorsese",
  "actor": "Robert De Niro",
  "country": "États-Unis",
  "studio": "Columbia",
  "composer": "Bernard Herrmann",
  "keyword": "miroir",
  "palette": [
   "#C89A34",
   "#1A1A1A",
   "#7A2A1E"
  ],
  "tier": 1
 },
 {
  "title": "Full Metal Jacket",
  "accepted": [
   "full metal jacket"
  ],
  "rebus": "🪖☮️🎯",
  "kind": "film",
  "genre": "guerre",
  "year": "1987",
  "director": "Stanley Kubrick",
  "actor": "Matthew Modine",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Abigail Mead",
  "keyword": "Vietnam",
  "palette": [
   "#D8D4C8",
   "#4A5028",
   "#1A1A1A"
  ],
  "tier": 1
 },
 {
  "title": "Vol au-dessus d'un nid de coucou",
  "accepted": [
   "vol au-dessus d'un nid de coucou",
   "vol au dessus d un nid de coucou",
   "nid de coucou",
   "one flew over the cuckoo's nest"
  ],
  "rebus": "🐦🏥⚡",
  "kind": "film",
  "genre": "drame",
  "year": "1975",
  "director": "Miloš Forman",
  "actor": "Jack Nicholson",
  "country": "États-Unis",
  "studio": "United Artists",
  "composer": "Jack Nitzsche",
  "keyword": "infirmière",
  "palette": [
   "#C8C0B0",
   "#3A4A40",
   "#7A2E24"
  ],
  "tier": 1
 },
 {
  "title": "Piège de cristal",
  "accepted": [
   "piege de cristal",
   "die hard"
  ],
  "rebus": "🏢🎄💥",
  "kind": "film",
  "genre": "action",
  "year": "1988",
  "director": "John McTiernan",
  "actor": "Bruce Willis",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "Michael Kamen",
  "keyword": "Noël",
  "palette": [
   "#1A1E2A",
   "#A84A1C",
   "#D0A860"
  ],
  "tier": 1
 },
 {
  "title": "Hunger Games",
  "accepted": [
   "hunger games",
   "the hunger games"
  ],
  "rebus": "🏹🔥🐦",
  "kind": "film",
  "genre": "science-fiction",
  "year": "2012",
  "director": "Gary Ross",
  "actor": "Jennifer Lawrence",
  "country": "États-Unis",
  "studio": "Lionsgate",
  "composer": "James Newton Howard",
  "keyword": "tribut",
  "palette": [
   "#121212",
   "#B87A1E",
   "#5E4420"
  ],
  "tier": 1
 },
 {
  "title": "Seul au monde",
  "accepted": [
   "seul au monde",
   "cast away"
  ],
  "rebus": "🏝️🏐📦",
  "kind": "film",
  "genre": "drame",
  "year": "2000",
  "director": "Robert Zemeckis",
  "actor": "Tom Hanks",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "Alan Silvestri",
  "keyword": "Wilson",
  "palette": [
   "#2A6E88",
   "#D0C4A0",
   "#3A2E24"
  ],
  "tier": 1
 },
 {
  "title": "The Revenant",
  "accepted": [
   "the revenant",
   "revenant"
  ],
  "rebus": "🐻❄️🪓",
  "kind": "film",
  "genre": "aventure",
  "year": "2015",
  "director": "Alejandro G. Iñárritu",
  "actor": "Leonardo DiCaprio",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "Ryuichi Sakamoto",
  "keyword": "trappeur",
  "palette": [
   "#B0BCC4",
   "#4A5A62",
   "#1C2226"
  ],
  "tier": 1
 },
 {
  "title": "Men in Black",
  "accepted": [
   "men in black",
   "mib"
  ],
  "rebus": "🕶️👽🔦",
  "kind": "film",
  "genre": "science-fiction",
  "year": "1997",
  "director": "Barry Sonnenfeld",
  "actor": "Will Smith",
  "country": "États-Unis",
  "studio": "Columbia",
  "composer": "Danny Elfman",
  "keyword": "neuralyseur",
  "palette": [
   "#0C0C0C",
   "#C8C8C8",
   "#3A8A48"
  ],
  "tier": 1
 },
 {
  "title": "Top Gun",
  "accepted": [
   "top gun",
   "topgun"
  ],
  "rebus": "✈️🕶️🏍️",
  "kind": "film",
  "genre": "action",
  "year": "1986",
  "director": "Tony Scott",
  "actor": "Tom Cruise",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "Harold Faltermeyer",
  "keyword": "pilotes",
  "palette": [
   "#C87A2A",
   "#1C2E4A",
   "#C8C8C8"
  ],
  "tier": 1
 },
 {
  "title": "Gravity",
  "accepted": [
   "gravity"
  ],
  "rebus": "👩‍🚀🛰️🌍",
  "kind": "film",
  "genre": "science-fiction",
  "year": "2013",
  "director": "Alfonso Cuarón",
  "actor": "Sandra Bullock",
  "country": "Royaume-Uni",
  "studio": "Warner Bros.",
  "composer": "Steven Price",
  "keyword": "orbite",
  "palette": [
   "#06080E",
   "#1E508A",
   "#D8D8D8"
  ],
  "tier": 1
 },
 {
  "title": "Gone Girl",
  "accepted": [
   "gone girl"
  ],
  "rebus": "👰❓📔",
  "kind": "film",
  "genre": "thriller",
  "year": "2014",
  "director": "David Fincher",
  "actor": "Ben Affleck",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "Reznor & Ross",
  "keyword": "disparition",
  "palette": [
   "#A8B4B8",
   "#2A3840",
   "#101416"
  ],
  "tier": 1
 },
 {
  "title": "Les Simpson",
  "accepted": [
   "les simpson",
   "les simpsons",
   "simpson",
   "simpsons",
   "the simpsons"
  ],
  "rebus": "🍩🟡🛋️",
  "kind": "série",
  "genre": "animation",
  "year": "1989",
  "director": "Matt Groening",
  "actor": "Dan Castellaneta",
  "country": "États-Unis",
  "studio": "Fox",
  "composer": "Danny Elfman",
  "keyword": "Springfield",
  "palette": [
   "#D8B41E",
   "#6AB0D0",
   "#B8C890"
  ],
  "tier": 1
 },
 {
  "title": "The Big Bang Theory",
  "accepted": [
   "the big bang theory",
   "big bang theory",
   "tbbt"
  ],
  "rebus": "⚛️🛋️🤓",
  "kind": "série",
  "genre": "comédie",
  "year": "2007",
  "director": "Lorre & Prady",
  "actor": "Jim Parsons",
  "country": "États-Unis",
  "studio": "CBS",
  "composer": "Barenaked Ladies",
  "keyword": "physiciens",
  "palette": [
   "#1A1A1A",
   "#B8382E",
   "#D0A830"
  ],
  "tier": 1
 },
 {
  "title": "Lost",
  "accepted": [
   "lost",
   "lost les disparus",
   "les disparus"
  ],
  "rebus": "✈️🏝️🔢",
  "kind": "série",
  "genre": "aventure",
  "year": "2004",
  "director": "Abrams & Lindelof",
  "actor": "Matthew Fox",
  "country": "États-Unis",
  "studio": "ABC",
  "composer": "Michael Giacchino",
  "keyword": "trappe",
  "palette": [
   "#0C0C0C",
   "#2E583A",
   "#D0D0D0"
  ],
  "tier": 1
 },
 {
  "title": "Monstres et Cie",
  "accepted": [
   "monstres et cie",
   "monstres & cie",
   "monstres et compagnie",
   "monsters inc"
  ],
  "rebus": "👁️🚪👧",
  "kind": "film",
  "genre": "animation",
  "year": "2001",
  "director": "Pete Docter",
  "actor": "John Goodman",
  "country": "États-Unis",
  "studio": "Pixar",
  "composer": "Randy Newman",
  "keyword": "portes",
  "palette": [
   "#2E90B8",
   "#6EA840",
   "#7A4890"
  ],
  "tier": 2
 },
 {
  "title": "Les Indestructibles",
  "accepted": [
   "les indestructibles",
   "indestructibles",
   "the incredibles",
   "incredibles"
  ],
  "rebus": "🦸👶🔥",
  "kind": "film",
  "genre": "animation",
  "year": "2004",
  "director": "Brad Bird",
  "actor": "Craig T. Nelson",
  "country": "États-Unis",
  "studio": "Pixar",
  "composer": "Michael Giacchino",
  "keyword": "super-héros",
  "palette": [
   "#B8281E",
   "#D09028",
   "#141414"
  ],
  "tier": 2
 },
 {
  "title": "Maman, j'ai raté l'avion",
  "accepted": [
   "maman j'ai rate l'avion",
   "maman j ai rate l avion",
   "maman, j'ai rate l'avion",
   "home alone"
  ],
  "rebus": "🏠😱🎄",
  "kind": "film",
  "genre": "comédie",
  "year": "1990",
  "director": "Chris Columbus",
  "actor": "Macaulay Culkin",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "John Williams",
  "keyword": "cambrioleurs",
  "palette": [
   "#9A1620",
   "#1E502A",
   "#D8CEBC"
  ],
  "tier": 2
 },
 {
  "title": "Mission impossible",
  "accepted": [
   "mission impossible",
   "mission: impossible"
  ],
  "rebus": "🕵️🧨🪢",
  "kind": "film",
  "genre": "action",
  "year": "1996",
  "director": "Brian De Palma",
  "actor": "Tom Cruise",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "Danny Elfman",
  "keyword": "câble",
  "palette": [
   "#0E0E0E",
   "#A82A20",
   "#C8C8C8"
  ],
  "tier": 2
 },
 {
  "title": "Je suis une légende",
  "accepted": [
   "je suis une legende",
   "i am legend"
  ],
  "rebus": "🐕🏙️🧟",
  "kind": "film",
  "genre": "science-fiction",
  "year": "2007",
  "director": "Francis Lawrence",
  "actor": "Will Smith",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "James Newton Howard",
  "keyword": "virus",
  "palette": [
   "#3A4A40",
   "#A09A88",
   "#14181A"
  ],
  "tier": 2
 },
 {
  "title": "Ça",
  "accepted": [
   "ca",
   "it",
   "ca chapitre 1"
  ],
  "rebus": "🤡🎈⛵",
  "kind": "film",
  "genre": "horreur",
  "year": "2017",
  "director": "Andy Muschietti",
  "actor": "Bill Skarsgård",
  "country": "États-Unis",
  "studio": "New Line Cinema",
  "composer": "Benjamin Wallfisch",
  "keyword": "égouts",
  "palette": [
   "#9A141C",
   "#D0A830",
   "#1A1A1A"
  ],
  "tier": 2
 },
 {
  "title": "Memento",
  "accepted": [
   "memento"
  ],
  "rebus": "📸📝🔄",
  "kind": "film",
  "genre": "thriller",
  "year": "2000",
  "director": "Christopher Nolan",
  "actor": "Guy Pearce",
  "country": "États-Unis",
  "studio": "Newmarket",
  "composer": "David Julyan",
  "keyword": "tatouages",
  "palette": [
   "#C8C4B8",
   "#2A3A4A",
   "#6E2020"
  ],
  "tier": 2
 },
 {
  "title": "Usual Suspects",
  "accepted": [
   "usual suspects",
   "the usual suspects"
  ],
  "rebus": "👥🚢☕",
  "kind": "film",
  "genre": "policier",
  "year": "1995",
  "director": "Bryan Singer",
  "actor": "Kevin Spacey",
  "country": "États-Unis",
  "studio": "PolyGram",
  "composer": "John Ottman",
  "keyword": "boiteux",
  "palette": [
   "#1A1A1A",
   "#7A1C14",
   "#C8BC98"
  ],
  "tier": 2
 },
 {
  "title": "Reservoir Dogs",
  "accepted": [
   "reservoir dogs"
  ],
  "rebus": "🕴️💎👂",
  "kind": "film",
  "genre": "policier",
  "year": "1992",
  "director": "Quentin Tarantino",
  "actor": "Harvey Keitel",
  "country": "États-Unis",
  "studio": "Miramax",
  "composer": "",
  "keyword": "couleurs",
  "palette": [
   "#D8D8D8",
   "#141414",
   "#9A1E1E"
  ],
  "tier": 2
 },
 {
  "title": "SOS Fantômes",
  "accepted": [
   "sos fantomes",
   "s.o.s. fantomes",
   "ghostbusters"
  ],
  "rebus": "👻🚫🔫",
  "kind": "film",
  "genre": "comédie",
  "year": "1984",
  "director": "Ivan Reitman",
  "actor": "Bill Murray",
  "country": "États-Unis",
  "studio": "Columbia",
  "composer": "Elmer Bernstein",
  "keyword": "ectoplasme",
  "palette": [
   "#B8281E",
   "#D8D8D8",
   "#141414"
  ],
  "tier": 2
 },
 {
  "title": "Seul sur Mars",
  "accepted": [
   "seul sur mars",
   "the martian"
  ],
  "rebus": "👨‍🚀🔴🥔",
  "kind": "film",
  "genre": "science-fiction",
  "year": "2015",
  "director": "Ridley Scott",
  "actor": "Matt Damon",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "Harry Gregson-Williams",
  "keyword": "patates",
  "palette": [
   "#A8401A",
   "#D09858",
   "#2A1A12"
  ],
  "tier": 2
 },
 {
  "title": "Black Panther",
  "accepted": [
   "black panther"
  ],
  "rebus": "🐆👑💜",
  "kind": "film",
  "genre": "action",
  "year": "2018",
  "director": "Ryan Coogler",
  "actor": "Chadwick Boseman",
  "country": "États-Unis",
  "studio": "Marvel",
  "composer": "Ludwig Göransson",
  "keyword": "Wakanda",
  "palette": [
   "#0E0E0E",
   "#52287A",
   "#B0B0B0"
  ],
  "tier": 2
 },
 {
  "title": "Slumdog Millionaire",
  "accepted": [
   "slumdog millionaire",
   "slumdog"
  ],
  "rebus": "❓💰🇮🇳",
  "kind": "film",
  "genre": "drame",
  "year": "2008",
  "director": "Danny Boyle",
  "actor": "Dev Patel",
  "country": "Royaume-Uni",
  "studio": "Film4",
  "composer": "A. R. Rahman",
  "keyword": "Bombay",
  "palette": [
   "#D0A030",
   "#1E6480",
   "#A8302A"
  ],
  "tier": 2
 },
 {
  "title": "Requiem for a Dream",
  "accepted": [
   "requiem for a dream",
   "requiem"
  ],
  "rebus": "💉📺👁️",
  "kind": "film",
  "genre": "drame",
  "year": "2000",
  "director": "Darren Aronofsky",
  "actor": "Jared Leto",
  "country": "États-Unis",
  "studio": "Artisan",
  "composer": "Clint Mansell",
  "keyword": "addiction",
  "palette": [
   "#0C0C0C",
   "#C8C8C8",
   "#3A6E90"
  ],
  "tier": 2
 },
 {
  "title": "The Big Lebowski",
  "accepted": [
   "the big lebowski",
   "big lebowski",
   "lebowski"
  ],
  "rebus": "🎳🥛🧔",
  "kind": "film",
  "genre": "comédie",
  "year": "1998",
  "director": "Les Coen",
  "actor": "Jeff Bridges",
  "country": "États-Unis",
  "studio": "Working Title",
  "composer": "Carter Burwell",
  "keyword": "tapis",
  "palette": [
   "#B89860",
   "#5E3A1C",
   "#2E7898"
  ],
  "tier": 2
 },
 {
  "title": "Kung Fu Panda",
  "accepted": [
   "kung fu panda",
   "kung-fu panda"
  ],
  "rebus": "🐼🥋🍜",
  "kind": "film",
  "genre": "animation",
  "year": "2008",
  "director": "Osborne & Stevenson",
  "actor": "Jack Black",
  "country": "États-Unis",
  "studio": "DreamWorks",
  "composer": "Zimmer & Powell",
  "keyword": "nouilles",
  "palette": [
   "#C09440",
   "#9A2820",
   "#1A1A1A"
  ],
  "tier": 2
 },
 {
  "title": "How I Met Your Mother",
  "accepted": [
   "how i met your mother",
   "himym"
  ],
  "rebus": "☂️🍻📯",
  "kind": "série",
  "genre": "comédie",
  "year": "2005",
  "director": "Bays & Thomas",
  "actor": "Josh Radnor",
  "country": "États-Unis",
  "studio": "CBS",
  "composer": "John Swihart",
  "keyword": "parapluie",
  "palette": [
   "#D0A830",
   "#1E3858",
   "#9A2820"
  ],
  "tier": 2
 },
 {
  "title": "Malcolm",
  "accepted": [
   "malcolm",
   "malcolm in the middle"
  ],
  "rebus": "🧠👦🛼",
  "kind": "série",
  "genre": "comédie",
  "year": "2000",
  "director": "Linwood Boomer",
  "actor": "Frankie Muniz",
  "country": "États-Unis",
  "studio": "Fox",
  "composer": "They Might Be Giants",
  "keyword": "frères",
  "palette": [
   "#2E789A",
   "#D0A830",
   "#B8281E"
  ],
  "tier": 2
 },
 {
  "title": "Le Jeu de la dame",
  "accepted": [
   "le jeu de la dame",
   "jeu de la dame",
   "the queen's gambit",
   "queens gambit"
  ],
  "rebus": "♟️👩‍🦰💊",
  "kind": "série",
  "genre": "drame",
  "year": "2020",
  "director": "Scott Frank",
  "actor": "Anya Taylor-Joy",
  "country": "États-Unis",
  "studio": "Netflix",
  "composer": "Carlos Rafael Rivera",
  "keyword": "échecs",
  "palette": [
   "#6E2020",
   "#1A1A1A",
   "#C8BC98"
  ],
  "tier": 2
 },
 {
  "title": "Dragon Ball Z",
  "accepted": [
   "dragon ball z",
   "dbz",
   "dragon ball"
  ],
  "rebus": "🐉🟠⚡",
  "kind": "série",
  "genre": "animation",
  "year": "1989",
  "director": "Daisuke Nishio",
  "actor": "Masako Nozawa",
  "country": "Japon",
  "studio": "Toei",
  "composer": "Shunsuke Kikuchi",
  "keyword": "Kamehameha",
  "palette": [
   "#D07A28",
   "#1E4688",
   "#D0B830"
  ],
  "tier": 2
 },
 {
  "title": "Mon voisin Totoro",
  "accepted": [
   "mon voisin totoro",
   "totoro",
   "my neighbor totoro"
  ],
  "rebus": "🌳☂️🐱",
  "kind": "film",
  "genre": "animation",
  "year": "1988",
  "director": "Hayao Miyazaki",
  "actor": "Noriko Hidaka",
  "country": "Japon",
  "studio": "Studio Ghibli",
  "composer": "Joe Hisaishi",
  "keyword": "forêt",
  "palette": [
   "#6A9A66",
   "#808080",
   "#D8D0B4"
  ],
  "tier": 3
 },
 {
  "title": "Princesse Mononoké",
  "accepted": [
   "princesse mononoke",
   "mononoke",
   "princess mononoke",
   "mononoke hime"
  ],
  "rebus": "🐺🌲🏹",
  "kind": "film",
  "genre": "animation",
  "year": "1997",
  "director": "Hayao Miyazaki",
  "actor": "Yōji Matsuda",
  "country": "Japon",
  "studio": "Studio Ghibli",
  "composer": "Joe Hisaishi",
  "keyword": "louve",
  "palette": [
   "#2E583A",
   "#8E2A2A",
   "#D0CCC0"
  ],
  "tier": 3
 },
 {
  "title": "Dragons",
  "accepted": [
   "dragons",
   "how to train your dragon",
   "comment dresser votre dragon"
  ],
  "rebus": "🐲🤝🛡️",
  "kind": "film",
  "genre": "animation",
  "year": "2010",
  "director": "Sanders & DeBlois",
  "actor": "Jay Baruchel",
  "country": "États-Unis",
  "studio": "DreamWorks",
  "composer": "John Powell",
  "keyword": "Krokmou",
  "palette": [
   "#1C2A38",
   "#3E749E",
   "#80A038"
  ],
  "tier": 3
 },
 {
  "title": "L'Âge de glace",
  "accepted": [
   "l'age de glace",
   "l age de glace",
   "age de glace",
   "ice age"
  ],
  "rebus": "🦣🐿️🌰",
  "kind": "film",
  "genre": "animation",
  "year": "2002",
  "director": "Chris Wedge",
  "actor": "Ray Romano",
  "country": "États-Unis",
  "studio": "Blue Sky",
  "composer": "David Newman",
  "keyword": "gland",
  "palette": [
   "#A8CCD8",
   "#6A4A2E",
   "#D8D8D8"
  ],
  "tier": 3
 },
 {
  "title": "Gremlins",
  "accepted": [
   "gremlins",
   "gremlin"
  ],
  "rebus": "🧸💦🌙",
  "kind": "film",
  "genre": "fantastique",
  "year": "1984",
  "director": "Joe Dante",
  "actor": "Zach Galligan",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Jerry Goldsmith",
  "keyword": "minuit",
  "palette": [
   "#2E4A2C",
   "#9A2820",
   "#D0B830"
  ],
  "tier": 3
 },
 {
  "title": "Jumanji",
  "accepted": [
   "jumanji"
  ],
  "rebus": "🎲🦁🌿",
  "kind": "film",
  "genre": "aventure",
  "year": "1995",
  "director": "Joe Johnston",
  "actor": "Robin Williams",
  "country": "États-Unis",
  "studio": "TriStar",
  "composer": "James Horner",
  "keyword": "dés",
  "palette": [
   "#3A582A",
   "#B89848",
   "#2A1A0E"
  ],
  "tier": 3
 },
 {
  "title": "Le Diable s'habille en Prada",
  "accepted": [
   "le diable s'habille en prada",
   "le diable s habille en prada",
   "the devil wears prada"
  ],
  "rebus": "😈👠👜",
  "kind": "film",
  "genre": "comédie",
  "year": "2006",
  "director": "David Frankel",
  "actor": "Meryl Streep",
  "country": "États-Unis",
  "studio": "20th Century",
  "composer": "Theodore Shapiro",
  "keyword": "mode",
  "palette": [
   "#9A141C",
   "#D8D8D8",
   "#141414"
  ],
  "tier": 3
 },
 {
  "title": "Dirty Dancing",
  "accepted": [
   "dirty dancing"
  ],
  "rebus": "💃🍉🙌",
  "kind": "film",
  "genre": "drame",
  "year": "1987",
  "director": "Emile Ardolino",
  "actor": "Patrick Swayze",
  "country": "États-Unis",
  "studio": "Vestron",
  "composer": "John Morris",
  "keyword": "porté",
  "palette": [
   "#C8588A",
   "#1A1A1A",
   "#D8D0C0"
  ],
  "tier": 3
 },
 {
  "title": "Grease",
  "accepted": [
   "grease"
  ],
  "rebus": "🕺🚗🎤",
  "kind": "film",
  "genre": "comédie musicale",
  "year": "1978",
  "director": "Randal Kleiser",
  "actor": "John Travolta",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "",
  "keyword": "lycée",
  "palette": [
   "#C02E60",
   "#141414",
   "#D0B830"
  ],
  "tier": 3
 },
 {
  "title": "Psychose",
  "accepted": [
   "psychose",
   "psycho"
  ],
  "rebus": "🚿🔪🏚️",
  "kind": "film",
  "genre": "thriller",
  "year": "1960",
  "director": "Alfred Hitchcock",
  "actor": "Anthony Perkins",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "Bernard Herrmann",
  "keyword": "motel",
  "palette": [
   "#C8B848",
   "#1E3858",
   "#141414"
  ],
  "tier": 3
 },
 {
  "title": "L'Exorciste",
  "accepted": [
   "l'exorciste",
   "l exorciste",
   "exorciste",
   "the exorcist"
  ],
  "rebus": "✝️👧🤢",
  "kind": "film",
  "genre": "horreur",
  "year": "1973",
  "director": "William Friedkin",
  "actor": "Ellen Burstyn",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "",
  "keyword": "possession",
  "palette": [
   "#0C0C0C",
   "#5E4488",
   "#C8C8C8"
  ],
  "tier": 3
 },
 {
  "title": "Scream",
  "accepted": [
   "scream"
  ],
  "rebus": "😱📞🔪",
  "kind": "film",
  "genre": "horreur",
  "year": "1996",
  "director": "Wes Craven",
  "actor": "Neve Campbell",
  "country": "États-Unis",
  "studio": "Dimension",
  "composer": "Marco Beltrami",
  "keyword": "téléphone",
  "palette": [
   "#D8D8D8",
   "#141414",
   "#9A141C"
  ],
  "tier": 3
 },
 {
  "title": "Trainspotting",
  "accepted": [
   "trainspotting"
  ],
  "rebus": "🚽💉🏃",
  "kind": "film",
  "genre": "drame",
  "year": "1996",
  "director": "Danny Boyle",
  "actor": "Ewan McGregor",
  "country": "Royaume-Uni",
  "studio": "Channel Four",
  "composer": "",
  "keyword": "Édimbourg",
  "palette": [
   "#D0641E",
   "#D8D8D8",
   "#141414"
  ],
  "tier": 3
 },
 {
  "title": "Black Swan",
  "accepted": [
   "black swan"
  ],
  "rebus": "🦢🩰🪞",
  "kind": "film",
  "genre": "thriller",
  "year": "2010",
  "director": "Darren Aronofsky",
  "actor": "Natalie Portman",
  "country": "États-Unis",
  "studio": "Fox Searchlight",
  "composer": "Clint Mansell",
  "keyword": "ballet",
  "palette": [
   "#D8D8D8",
   "#0C0C0C",
   "#9A141C"
  ],
  "tier": 3
 },
 {
  "title": "Get Out",
  "accepted": [
   "get out"
  ],
  "rebus": "☕🥄😨",
  "kind": "film",
  "genre": "thriller",
  "year": "2017",
  "director": "Jordan Peele",
  "actor": "Daniel Kaluuya",
  "country": "États-Unis",
  "studio": "Universal",
  "composer": "Michael Abels",
  "keyword": "hypnose",
  "palette": [
   "#0C0C0C",
   "#D0D0D0",
   "#3A6490"
  ],
  "tier": 3
 },
 {
  "title": "X-Files",
  "accepted": [
   "x-files",
   "x files",
   "the x-files",
   "aux frontieres du reel",
   "x-files aux frontieres du reel"
  ],
  "rebus": "👽🔦🗂️",
  "kind": "série",
  "genre": "science-fiction",
  "year": "1993",
  "director": "Chris Carter",
  "actor": "David Duchovny",
  "country": "États-Unis",
  "studio": "Fox",
  "composer": "Mark Snow",
  "keyword": "vérité",
  "palette": [
   "#0C0C0C",
   "#3A8A48",
   "#B8BCC4"
  ],
  "tier": 3
 },
 {
  "title": "Buffy contre les vampires",
  "accepted": [
   "buffy contre les vampires",
   "buffy",
   "buffy the vampire slayer"
  ],
  "rebus": "👱‍♀️🧛🗡️",
  "kind": "série",
  "genre": "fantastique",
  "year": "1997",
  "director": "Joss Whedon",
  "actor": "Sarah Michelle Gellar",
  "country": "États-Unis",
  "studio": "The WB",
  "composer": "Christophe Beck",
  "keyword": "Sunnydale",
  "palette": [
   "#3A0E0E",
   "#9A141C",
   "#D0C4B4"
  ],
  "tier": 3
 },
 {
  "title": "House of Cards",
  "accepted": [
   "house of cards"
  ],
  "rebus": "🏛️🃏🩸",
  "kind": "série",
  "genre": "thriller",
  "year": "2013",
  "director": "Beau Willimon",
  "actor": "Kevin Spacey",
  "country": "États-Unis",
  "studio": "Netflix",
  "composer": "Jeff Beal",
  "keyword": "Washington",
  "palette": [
   "#0C1A2A",
   "#9A141C",
   "#D0D0D0"
  ],
  "tier": 3
 },
 {
  "title": "Death Note",
  "accepted": [
   "death note",
   "deathnote"
  ],
  "rebus": "📓🍎💀",
  "kind": "série",
  "genre": "animation",
  "year": "2006",
  "director": "Tetsurō Araki",
  "actor": "Mamoru Miyano",
  "country": "Japon",
  "studio": "Madhouse",
  "composer": "Hirano & Taniuchi",
  "keyword": "shinigami",
  "palette": [
   "#0C0C0C",
   "#9A141C",
   "#D0D0D0"
  ],
  "tier": 3
 },
 {
  "title": "Mr. Bean",
  "accepted": [
   "mr bean",
   "mr. bean",
   "mister bean",
   "bean"
  ],
  "rebus": "🧸🚗🦃",
  "kind": "série",
  "genre": "comédie",
  "year": "1990",
  "director": "Atkinson & Curtis",
  "actor": "Rowan Atkinson",
  "country": "Royaume-Uni",
  "studio": "ITV",
  "composer": "Howard Goodall",
  "keyword": "Mini",
  "palette": [
   "#6EA840",
   "#6A4A2E",
   "#D8D8D8"
  ],
  "tier": 3
 },
 {
  "title": "Fargo",
  "accepted": [
   "fargo"
  ],
  "rebus": "❄️🤰🚓",
  "kind": "film",
  "genre": "policier",
  "year": "1996",
  "director": "Les Coen",
  "actor": "Frances McDormand",
  "country": "États-Unis",
  "studio": "Working Title",
  "composer": "Carter Burwell",
  "keyword": "Minnesota",
  "palette": [
   "#D8D8D8",
   "#9A141C",
   "#3A4A5A"
  ],
  "tier": 4
 },
 {
  "title": "Premier Contact",
  "accepted": [
   "premier contact",
   "arrival"
  ],
  "rebus": "🛸⭕🗣️",
  "kind": "film",
  "genre": "science-fiction",
  "year": "2016",
  "director": "Denis Villeneuve",
  "actor": "Amy Adams",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "Jóhann Jóhannsson",
  "keyword": "langage",
  "palette": [
   "#8494A0",
   "#2A3840",
   "#D0D0D0"
  ],
  "tier": 4
 },
 {
  "title": "Le Labyrinthe de Pan",
  "accepted": [
   "le labyrinthe de pan",
   "labyrinthe de pan",
   "el laberinto del fauno",
   "pan's labyrinth"
  ],
  "rebus": "👧🐐🗝️",
  "kind": "film",
  "genre": "fantastique",
  "year": "2006",
  "director": "Guillermo del Toro",
  "actor": "Ivana Baquero",
  "country": "Espagne",
  "studio": "Estudios Picasso",
  "composer": "Javier Navarrete",
  "keyword": "faune",
  "palette": [
   "#1E3848",
   "#B89848",
   "#0C1418"
  ],
  "tier": 4
 },
 {
  "title": "La Vie des autres",
  "accepted": [
   "la vie des autres",
   "vie des autres",
   "das leben der anderen",
   "the lives of others"
  ],
  "rebus": "🎧🧱🎹",
  "kind": "film",
  "genre": "drame",
  "year": "2006",
  "director": "Florian Henckel von Donnersmarck",
  "actor": "Ulrich Mühe",
  "country": "Allemagne",
  "studio": "Wiedemann & Berg",
  "composer": "Gabriel Yared",
  "keyword": "Stasi",
  "palette": [
   "#686C58",
   "#B8A480",
   "#1A1A1A"
  ],
  "tier": 4
 },
 {
  "title": "Cinema Paradiso",
  "accepted": [
   "cinema paradiso",
   "nuovo cinema paradiso"
  ],
  "rebus": "🎞️👦💋",
  "kind": "film",
  "genre": "drame",
  "year": "1988",
  "director": "Giuseppe Tornatore",
  "actor": "Philippe Noiret",
  "country": "Italie",
  "studio": "Cristaldifilm",
  "composer": "Ennio Morricone",
  "keyword": "projectionniste",
  "palette": [
   "#B89848",
   "#6E2E20",
   "#D8D0C0"
  ],
  "tier": 4
 },
 {
  "title": "Il était une fois dans l'Ouest",
  "accepted": [
   "il etait une fois dans l'ouest",
   "il etait une fois dans l ouest",
   "once upon a time in the west",
   "c'era una volta il west"
  ],
  "rebus": "🚂🌵🔫",
  "kind": "film",
  "genre": "western",
  "year": "1968",
  "director": "Sergio Leone",
  "actor": "Charles Bronson",
  "country": "Italie",
  "studio": "Paramount",
  "composer": "Ennio Morricone",
  "keyword": "harmonica",
  "palette": [
   "#B8702A",
   "#3A2A1A",
   "#D0C4A0"
  ],
  "tier": 4
 },
 {
  "title": "Lawrence d'Arabie",
  "accepted": [
   "lawrence d'arabie",
   "lawrence d arabie",
   "lawrence of arabia"
  ],
  "rebus": "🐪🏜️👳",
  "kind": "film",
  "genre": "aventure",
  "year": "1962",
  "director": "David Lean",
  "actor": "Peter O'Toole",
  "country": "Royaume-Uni",
  "studio": "Columbia",
  "composer": "Maurice Jarre",
  "keyword": "Aqaba",
  "palette": [
   "#D0B070",
   "#B8702A",
   "#D8D8D8"
  ],
  "tier": 4
 },
 {
  "title": "Casablanca",
  "accepted": [
   "casablanca"
  ],
  "rebus": "🎹🥃✈️",
  "kind": "film",
  "genre": "drame",
  "year": "1942",
  "director": "Michael Curtiz",
  "actor": "Humphrey Bogart",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Max Steiner",
  "keyword": "Rick",
  "palette": [
   "#1A1A1A",
   "#808080",
   "#D0C8B8"
  ],
  "tier": 4
 },
 {
  "title": "Chantons sous la pluie",
  "accepted": [
   "chantons sous la pluie",
   "singin' in the rain",
   "singin in the rain",
   "singing in the rain"
  ],
  "rebus": "☔🕺🎬",
  "kind": "film",
  "genre": "comédie musicale",
  "year": "1952",
  "director": "Donen & Kelly",
  "actor": "Gene Kelly",
  "country": "États-Unis",
  "studio": "MGM",
  "composer": "Nacio Herb Brown",
  "keyword": "parlant",
  "palette": [
   "#D0B830",
   "#2E5890",
   "#9A141C"
  ],
  "tier": 4
 },
 {
  "title": "Douze hommes en colère",
  "accepted": [
   "douze hommes en colere",
   "12 hommes en colere",
   "12 angry men",
   "twelve angry men"
  ],
  "rebus": "⚖️🔪🌡️",
  "kind": "film",
  "genre": "drame",
  "year": "1957",
  "director": "Sidney Lumet",
  "actor": "Henry Fonda",
  "country": "États-Unis",
  "studio": "United Artists",
  "composer": "Kenyon Hopkins",
  "keyword": "jurés",
  "palette": [
   "#1A1A1A",
   "#9A141C",
   "#D0C8B8"
  ],
  "tier": 4
 },
 {
  "title": "Fenêtre sur cour",
  "accepted": [
   "fenetre sur cour",
   "rear window"
  ],
  "rebus": "🔭🏢📷",
  "kind": "film",
  "genre": "thriller",
  "year": "1954",
  "director": "Alfred Hitchcock",
  "actor": "James Stewart",
  "country": "États-Unis",
  "studio": "Paramount",
  "composer": "Franz Waxman",
  "keyword": "jumelles",
  "palette": [
   "#B8702A",
   "#1E3858",
   "#D0C4A0"
  ],
  "tier": 4
 },
 {
  "title": "Citizen Kane",
  "accepted": [
   "citizen kane"
  ],
  "rebus": "🛷📰🏰",
  "kind": "film",
  "genre": "drame",
  "year": "1941",
  "director": "Orson Welles",
  "actor": "Orson Welles",
  "country": "États-Unis",
  "studio": "RKO Pictures",
  "composer": "Bernard Herrmann",
  "keyword": "Rosebud",
  "palette": [
   "#0C0C0C",
   "#A89468",
   "#D8D8D8"
  ],
  "tier": 4
 },
 {
  "title": "Le Tombeau des lucioles",
  "accepted": [
   "le tombeau des lucioles",
   "tombeau des lucioles",
   "grave of the fireflies",
   "hotaru no haka"
  ],
  "rebus": "✨🍬👫",
  "kind": "film",
  "genre": "animation",
  "year": "1988",
  "director": "Isao Takahata",
  "actor": "Tsutomu Tatsumi",
  "country": "Japon",
  "studio": "Studio Ghibli",
  "composer": "Michio Mamiya",
  "keyword": "bonbons",
  "palette": [
   "#1E2A3A",
   "#D0A848",
   "#6E2E20"
  ],
  "tier": 4
 },
 {
  "title": "Ghost in the Shell",
  "accepted": [
   "ghost in the shell"
  ],
  "rebus": "👻🐚🤖",
  "kind": "film",
  "genre": "animation",
  "year": "1995",
  "director": "Mamoru Oshii",
  "actor": "Atsuko Tanaka",
  "country": "Japon",
  "studio": "Production I.G",
  "composer": "Kenji Kawai",
  "keyword": "Major",
  "palette": [
   "#0C1A1A",
   "#3A9480",
   "#D0D0D0"
  ],
  "tier": 4
 },
 {
  "title": "Memories of Murder",
  "accepted": [
   "memories of murder",
   "salinui chueok"
  ],
  "rebus": "🌾🌧️🕵️",
  "kind": "film",
  "genre": "policier",
  "year": "2003",
  "director": "Bong Joon-ho",
  "actor": "Song Kang-ho",
  "country": "Corée du Sud",
  "studio": "CJ Entertainment",
  "composer": "Taro Iwashiro",
  "keyword": "rizière",
  "palette": [
   "#B89848",
   "#3A4A2E",
   "#1A1A1A"
  ],
  "tier": 4
 },
 {
  "title": "Mad Men",
  "accepted": [
   "mad men",
   "madmen"
  ],
  "rebus": "🥃🚬📺",
  "kind": "série",
  "genre": "drame",
  "year": "2007",
  "director": "Matthew Weiner",
  "actor": "Jon Hamm",
  "country": "États-Unis",
  "studio": "AMC",
  "composer": "David Carbonara",
  "keyword": "publicité",
  "palette": [
   "#D8D8D8",
   "#141414",
   "#9A141C"
  ],
  "tier": 4
 },
 {
  "title": "Six Feet Under",
  "accepted": [
   "six feet under",
   "six pieds sous terre"
  ],
  "rebus": "⚰️🌳🏠",
  "kind": "série",
  "genre": "drame",
  "year": "2001",
  "director": "Alan Ball",
  "actor": "Peter Krause",
  "country": "États-Unis",
  "studio": "HBO",
  "composer": "Thomas Newman",
  "keyword": "funérailles",
  "palette": [
   "#D0D0D0",
   "#3A5A3A",
   "#141414"
  ],
  "tier": 4
 },
 {
  "title": "Succession",
  "accepted": [
   "succession"
  ],
  "rebus": "👴📰🚁",
  "kind": "série",
  "genre": "drame",
  "year": "2018",
  "director": "Jesse Armstrong",
  "actor": "Brian Cox",
  "country": "États-Unis",
  "studio": "HBO",
  "composer": "Nicholas Britell",
  "keyword": "héritiers",
  "palette": [
   "#0C1A2A",
   "#B89848",
   "#D0D0D0"
  ],
  "tier": 4
 },
 {
  "title": "Dark",
  "accepted": [
   "dark"
  ],
  "rebus": "🕳️⏳🌧️",
  "kind": "série",
  "genre": "science-fiction",
  "year": "2017",
  "director": "bo Odar & Friese",
  "actor": "Louis Hofmann",
  "country": "Allemagne",
  "studio": "Netflix",
  "composer": "Ben Frost",
  "keyword": "Winden",
  "palette": [
   "#0C1014",
   "#B89848",
   "#3A4A5A"
  ],
  "tier": 4
 },
 {
  "title": "Cowboy Bebop",
  "accepted": [
   "cowboy bebop"
  ],
  "rebus": "🤠🚀🎷",
  "kind": "série",
  "genre": "animation",
  "year": "1998",
  "director": "Shin'ichirō Watanabe",
  "actor": "Kōichi Yamadera",
  "country": "Japon",
  "studio": "Sunrise",
  "composer": "Yoko Kanno",
  "keyword": "Spike",
  "palette": [
   "#1E3858",
   "#D0A848",
   "#9A141C"
  ],
  "tier": 4
 },
 {
  "title": "Les Aventures de Rabbi Jacob",
  "accepted": [
   "les aventures de rabbi jacob",
   "aventures de rabbi jacob",
   "rabbi jacob"
  ],
  "rebus": "🕎🕺🍬",
  "kind": "film",
  "genre": "comédie",
  "year": "1973",
  "director": "Gérard Oury",
  "actor": "Louis de Funès",
  "country": "France",
  "studio": "SNC",
  "composer": "Vladimir Cosma",
  "keyword": "chewing-gum",
  "palette": [
   "#1A1A1A",
   "#3A8A48",
   "#D0B830"
  ],
  "tier": 5
 },
 {
  "title": "Le Gendarme de Saint-Tropez",
  "accepted": [
   "le gendarme de saint-tropez",
   "le gendarme de saint tropez",
   "gendarme de saint tropez",
   "le gendarme"
  ],
  "rebus": "👮🏖️⛵",
  "kind": "film",
  "genre": "comédie",
  "year": "1964",
  "director": "Jean Girault",
  "actor": "Louis de Funès",
  "country": "France",
  "studio": "SNC",
  "composer": "Raymond Lefèvre",
  "keyword": "nudistes",
  "palette": [
   "#2E78B0",
   "#D0B830",
   "#D8D8D8"
  ],
  "tier": 5
 },
 {
  "title": "La Chèvre",
  "accepted": [
   "la chevre",
   "chevre"
  ],
  "rebus": "🐐🍀🇲🇽",
  "kind": "film",
  "genre": "comédie",
  "year": "1981",
  "director": "Francis Veber",
  "actor": "Pierre Richard",
  "country": "France",
  "studio": "Gaumont",
  "composer": "Vladimir Cosma",
  "keyword": "malchance",
  "palette": [
   "#B8702A",
   "#3A6A3A",
   "#D8D0C0"
  ],
  "tier": 5
 },
 {
  "title": "Les Trois Frères",
  "accepted": [
   "les trois freres",
   "trois freres",
   "les 3 freres"
  ],
  "rebus": "3️⃣👦💸",
  "kind": "film",
  "genre": "comédie",
  "year": "1995",
  "director": "Bourdon & Campan",
  "actor": "Didier Bourdon",
  "country": "France",
  "studio": "Pathé",
  "composer": "Bourdon & Bernard",
  "keyword": "héritage",
  "palette": [
   "#2E5890",
   "#D0B830",
   "#9A141C"
  ],
  "tier": 5
 },
 {
  "title": "Les Choristes",
  "accepted": [
   "les choristes",
   "choristes",
   "the chorus"
  ],
  "rebus": "🎶👦🏫",
  "kind": "film",
  "genre": "drame",
  "year": "2004",
  "director": "Christophe Barratier",
  "actor": "Gérard Jugnot",
  "country": "France",
  "studio": "Pathé",
  "composer": "Bruno Coulais",
  "keyword": "pensionnat",
  "palette": [
   "#3A4A5A",
   "#B8A480",
   "#1A1A1A"
  ],
  "tier": 5
 },
 {
  "title": "La Boum",
  "accepted": [
   "la boum",
   "boum"
  ],
  "rebus": "🎧💃💋",
  "kind": "film",
  "genre": "comédie",
  "year": "1980",
  "director": "Claude Pinoteau",
  "actor": "Sophie Marceau",
  "country": "France",
  "studio": "Gaumont",
  "composer": "Vladimir Cosma",
  "keyword": "slow",
  "palette": [
   "#C8588A",
   "#2E5890",
   "#D8D8D8"
  ],
  "tier": 5
 },
 {
  "title": "Jean de Florette",
  "accepted": [
   "jean de florette"
  ],
  "rebus": "💧🐇⛰️",
  "kind": "film",
  "genre": "drame",
  "year": "1986",
  "director": "Claude Berri",
  "actor": "Gérard Depardieu",
  "country": "France",
  "studio": "Renn",
  "composer": "Jean-Claude Petit",
  "keyword": "œillets",
  "palette": [
   "#B89848",
   "#688A4E",
   "#6E4A2E"
  ],
  "tier": 5
 },
 {
  "title": "À bout de souffle",
  "accepted": [
   "a bout de souffle",
   "breathless"
  ],
  "rebus": "🚬🕶️📰",
  "kind": "film",
  "genre": "policier",
  "year": "1960",
  "director": "Jean-Luc Godard",
  "actor": "Jean-Paul Belmondo",
  "country": "France",
  "studio": "SNC",
  "composer": "Martial Solal",
  "keyword": "Champs-Élysées",
  "palette": [
   "#1A1A1A",
   "#D0C8B8",
   "#808080"
  ],
  "tier": 5
 },
 {
  "title": "Les Parapluies de Cherbourg",
  "accepted": [
   "les parapluies de cherbourg",
   "parapluies de cherbourg",
   "the umbrellas of cherbourg"
  ],
  "rebus": "☂️⛽🎶",
  "kind": "film",
  "genre": "comédie musicale",
  "year": "1964",
  "director": "Jacques Demy",
  "actor": "Catherine Deneuve",
  "country": "France",
  "studio": "Parc Film",
  "composer": "Michel Legrand",
  "keyword": "garagiste",
  "palette": [
   "#C8588A",
   "#2E78B0",
   "#D0B830"
  ],
  "tier": 5
 },
 {
  "title": "Le Samouraï",
  "accepted": [
   "le samourai",
   "samourai"
  ],
  "rebus": "🎩🐦🔫",
  "kind": "film",
  "genre": "policier",
  "year": "1967",
  "director": "Jean-Pierre Melville",
  "actor": "Alain Delon",
  "country": "France",
  "studio": "Filmel",
  "composer": "François de Roubaix",
  "keyword": "bouvreuil",
  "palette": [
   "#5A6A7A",
   "#1A1E2A",
   "#B8BCC4"
  ],
  "tier": 5
 },
 {
  "title": "Mon oncle",
  "accepted": [
   "mon oncle",
   "my uncle"
  ],
  "rebus": "🚲🐟⛲",
  "kind": "film",
  "genre": "comédie",
  "year": "1958",
  "director": "Jacques Tati",
  "actor": "Jacques Tati",
  "country": "France",
  "studio": "Gaumont",
  "composer": "Barcellini & Romans",
  "keyword": "Arpel",
  "palette": [
   "#D0C4A0",
   "#688A98",
   "#9A141C"
  ],
  "tier": 5
 },
 {
  "title": "Les Triplettes de Belleville",
  "accepted": [
   "les triplettes de belleville",
   "triplettes de belleville",
   "the triplets of belleville"
  ],
  "rebus": "🚲👵🐸",
  "kind": "film",
  "genre": "animation",
  "year": "2003",
  "director": "Sylvain Chomet",
  "actor": "",
  "country": "France",
  "studio": "Les Armateurs",
  "composer": "Benoît Charest",
  "keyword": "Tour de France",
  "palette": [
   "#685A3A",
   "#B89848",
   "#2A2A1A"
  ],
  "tier": 5
 },
 {
  "title": "Kirikou et la Sorcière",
  "accepted": [
   "kirikou et la sorciere",
   "kirikou"
  ],
  "rebus": "👶🌍🧙‍♀️",
  "kind": "film",
  "genre": "animation",
  "year": "1998",
  "director": "Michel Ocelot",
  "actor": "Doudou Gueye Thiaw",
  "country": "France",
  "studio": "Les Armateurs",
  "composer": "Youssou N'Dour",
  "keyword": "Karaba",
  "palette": [
   "#B8702A",
   "#3A6A3A",
   "#D0B830"
  ],
  "tier": 5
 },
 {
  "title": "Rashōmon",
  "accepted": [
   "rashomon"
  ],
  "rebus": "⛩️🌧️🗣️",
  "kind": "film",
  "genre": "drame",
  "year": "1950",
  "director": "Akira Kurosawa",
  "actor": "Toshiro Mifune",
  "country": "Japon",
  "studio": "Daiei",
  "composer": "Fumio Hayasaka",
  "keyword": "témoignages",
  "palette": [
   "#1A1A1A",
   "#808080",
   "#D0C8B8"
  ],
  "tier": 5
 },
 {
  "title": "M le maudit",
  "accepted": [
   "m le maudit",
   "m",
   "m eine stadt sucht einen morder"
  ],
  "rebus": "Ⓜ️🎈👤",
  "kind": "film",
  "genre": "policier",
  "year": "1931",
  "director": "Fritz Lang",
  "actor": "Peter Lorre",
  "country": "Allemagne",
  "studio": "Nero-Film",
  "composer": "",
  "keyword": "sifflement",
  "palette": [
   "#0C0C0C",
   "#A89468",
   "#D0C8B8"
  ],
  "tier": 5
 },
 {
  "title": "La Strada",
  "accepted": [
   "la strada",
   "strada"
  ],
  "rebus": "🎪⛓️🎺",
  "kind": "film",
  "genre": "drame",
  "year": "1954",
  "director": "Federico Fellini",
  "actor": "Giulietta Masina",
  "country": "Italie",
  "studio": "Ponti-De Laurentiis",
  "composer": "Nino Rota",
  "keyword": "saltimbanques",
  "palette": [
   "#3A3A3A",
   "#B8A480",
   "#D8D8D8"
  ],
  "tier": 5
 },
 {
  "title": "Bref.",
  "accepted": [
   "bref",
   "bref."
  ],
  "rebus": "⏱️🗣️💬",
  "kind": "série",
  "genre": "comédie",
  "year": "2011",
  "director": "Khojandi & Muschio",
  "actor": "Kyan Khojandi",
  "country": "France",
  "studio": "Canal+",
  "composer": "",
  "keyword": "trentenaire",
  "palette": [
   "#D8D8D8",
   "#141414",
   "#D0A848"
  ],
  "tier": 5
 },
 {
  "title": "Caméra Café",
  "accepted": [
   "camera cafe"
  ],
  "rebus": "☕🎥🏢",
  "kind": "série",
  "genre": "comédie",
  "year": "2001",
  "director": "Solo & Le Bolloc'h",
  "actor": "Bruno Solo",
  "country": "France",
  "studio": "M6",
  "composer": "",
  "keyword": "gobelets",
  "palette": [
   "#B8702A",
   "#D8D0C0",
   "#3A2A1A"
  ],
  "tier": 5
 },
 {
  "title": "Il était une fois… la Vie",
  "accepted": [
   "il etait une fois la vie",
   "il etait une fois... la vie",
   "il etait une fois… la vie",
   "once upon a time life"
  ],
  "rebus": "🩸🦠🧓",
  "kind": "série",
  "genre": "animation",
  "year": "1986",
  "director": "Albert Barillé",
  "actor": "Roger Carel",
  "country": "France",
  "studio": "Procidis",
  "composer": "Michel Legrand",
  "keyword": "globules",
  "palette": [
   "#9A141C",
   "#2E78B0",
   "#D8D8D8"
  ],
  "tier": 5
 },
 {
  "title": "Un village français",
  "accepted": [
   "un village francais",
   "village francais"
  ],
  "rebus": "🏘️🪖📻",
  "kind": "série",
  "genre": "drame",
  "year": "2009",
  "director": "Frédéric Krivine",
  "actor": "Robin Renucci",
  "country": "France",
  "studio": "France 3",
  "composer": "Éric Neveux",
  "keyword": "Occupation",
  "palette": [
   "#5A5A4A",
   "#A89468",
   "#1A1A1A"
  ],
  "tier": 5
 },
 {
  "title": "Pac-Man",
  "accepted": [
   "pacman"
  ],
  "rebus": "🟡👻🍒",
  "kind": "Jeu vidéo",
  "genre": "arcade",
  "year": "1980",
  "director": "Tōru Iwatani",
  "actor": "—",
  "country": "Japon",
  "studio": "Namco",
  "composer": "—",
  "keyword": "labyrinthe",
  "palette": [
   "#FFE600",
   "#0B0B8C",
   "#FF0000"
  ],
  "tier": 1
 },
 {
  "title": "The Legend of Zelda",
  "accepted": [
   "zelda",
   "legend of zelda"
  ],
  "rebus": "🗡️🛡️🧝",
  "kind": "Jeu vidéo",
  "genre": "action-aventure",
  "year": "1986",
  "director": "Shigeru Miyamoto",
  "actor": "Link",
  "country": "Japon",
  "studio": "Nintendo",
  "composer": "Kōji Kondō",
  "keyword": "Hyrule",
  "palette": [
   "#3A7D44",
   "#E3C567",
   "#1F3B73"
  ],
  "tier": 1
 },
 {
  "title": "Rayman",
  "accepted": [
   "rayman"
  ],
  "rebus": "🤹🌈🍄",
  "kind": "Jeu vidéo",
  "genre": "plateforme",
  "year": "1995",
  "director": "Michel Ancel",
  "actor": "—",
  "country": "France",
  "studio": "Ubisoft",
  "composer": "Rémi Gazel",
  "keyword": "fantaisie",
  "palette": [
   "#F7C948",
   "#D64541",
   "#3A8DDE"
  ],
  "tier": 2
 },
 {
  "title": "Street Fighter",
  "accepted": [
   "street fighter 2",
   "street fighter ii"
  ],
  "rebus": "👊🥋🔥",
  "kind": "Jeu vidéo",
  "genre": "combat",
  "year": "1987",
  "director": "Takashi Nishiyama",
  "actor": "Ryu",
  "country": "Japon",
  "studio": "Capcom",
  "composer": "—",
  "keyword": "arcade",
  "palette": [
   "#C62828",
   "#1565C0",
   "#FFEB3B"
  ],
  "tier": 2
 },
 {
  "title": "Skyrim",
  "accepted": [
   "the elder scrolls v skyrim",
   "elder scrolls"
  ],
  "rebus": "🐉🏔️⚔️",
  "kind": "Jeu vidéo",
  "genre": "jeu de rôle",
  "year": "2011",
  "director": "Todd Howard",
  "actor": "Dovahkiin",
  "country": "États-Unis",
  "studio": "Bethesda Game Studios",
  "composer": "Jeremy Soule",
  "keyword": "froid",
  "palette": [
   "#3B4A5A",
   "#A9B8C6",
   "#7A5C3A"
  ],
  "tier": 3
 },
 {
  "title": "Age of Empires",
  "accepted": [
   "aoe"
  ],
  "rebus": "🏰⚔️🌾",
  "kind": "Jeu vidéo",
  "genre": "stratégie en temps réel",
  "year": "1997",
  "director": "Bruce Shelley",
  "actor": "—",
  "country": "États-Unis",
  "studio": "Ensemble Studios",
  "composer": "Stephen Rippy",
  "keyword": "civilisations",
  "palette": [
   "#8B5A2B",
   "#C9A24B",
   "#2E5E8C"
  ],
  "tier": 3
 },
 {
  "title": "Hollow Knight",
  "accepted": [
   "hollow knight"
  ],
  "rebus": "🦋🕳️🗡️",
  "kind": "Jeu vidéo",
  "genre": "metroidvania",
  "year": "2017",
  "director": "Ari Gibson et William Pellen",
  "actor": "—",
  "country": "Australie",
  "studio": "Team Cherry",
  "composer": "Christopher Larkin",
  "keyword": "insectes",
  "palette": [
   "#0B0F1A",
   "#D8DEE9",
   "#5E81AC"
  ],
  "tier": 4
 },
 {
  "title": "StarCraft",
  "accepted": [
   "star craft"
  ],
  "rebus": "🛸👾🌌",
  "kind": "Jeu vidéo",
  "genre": "stratégie en temps réel",
  "year": "1998",
  "director": "Chris Metzen, James Phinney",
  "actor": "Jim Raynor",
  "country": "États-Unis",
  "studio": "Blizzard Entertainment",
  "composer": "Glenn Stafford",
  "keyword": "zerg",
  "palette": [
   "#0A1F44",
   "#F2711C",
   "#6A1B9A"
  ],
  "tier": 4
 },
 {
  "title": "Machinarium",
  "accepted": [
   "machinarium"
  ],
  "rebus": "🤖🔧🏙️",
  "kind": "Jeu vidéo",
  "genre": "point and click",
  "year": "2009",
  "director": "Jakub Dvorský",
  "actor": "Josef",
  "country": "Tchéquie",
  "studio": "Amanita Design",
  "composer": "Floex",
  "keyword": "rouille",
  "palette": [
   "#6B4F3A",
   "#B88A4F",
   "#3F5A4A"
  ],
  "tier": 5
 },
 {
  "title": "Monkey Island",
  "accepted": [
   "the secret of monkey island",
   "secret of monkey island"
  ],
  "rebus": "🏴‍☠️🏝️🦜",
  "kind": "Jeu vidéo",
  "genre": "point and click",
  "year": "1990",
  "director": "Ron Gilbert",
  "actor": "Guybrush Threepwood",
  "country": "États-Unis",
  "studio": "LucasArts",
  "composer": "Michael Land",
  "keyword": "piraterie",
  "palette": [
   "#1E88A8",
   "#E3B04B",
   "#2E2E4F"
  ],
  "tier": 5
 },
 {
  "title": "Space Invaders",
  "accepted": [
   "invaders"
  ],
  "rebus": "👾🔫🛸",
  "kind": "Jeu vidéo",
  "genre": "shoot 'em up",
  "year": "1978",
  "director": "Tomohiro Nishikado",
  "actor": "—",
  "country": "Japon",
  "studio": "Taito",
  "composer": "—",
  "keyword": "pixels",
  "palette": [
   "#000000",
   "#39FF14",
   "#FFFFFF"
  ],
  "tier": 1
 },
 {
  "title": "Candy Crush",
  "accepted": [
   "candy crush saga"
  ],
  "rebus": "🍬🍭💥",
  "kind": "Jeu vidéo",
  "genre": "puzzle en temps réel",
  "year": "2012",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "King",
  "composer": "—",
  "keyword": "gourmandise",
  "palette": [
   "#F03C8C",
   "#FFB300",
   "#7B3FE4"
  ],
  "tier": 1
 },
 {
  "title": "Fortnite",
  "accepted": [
   "fortnite"
  ],
  "rebus": "🪂🏝️🔫",
  "kind": "Jeu vidéo",
  "genre": "survie et tir",
  "year": "2017",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "Epic Games",
  "composer": "—",
  "keyword": "tempête",
  "palette": [
   "#7D3CFF",
   "#38B6FF",
   "#FFD400"
  ],
  "tier": 1
 },
 {
  "title": "Les Sims",
  "accepted": [
   "sims",
   "the sims"
  ],
  "rebus": "🏠👫🛋️",
  "kind": "Jeu vidéo",
  "genre": "simulation de vie",
  "year": "2000",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "Maxis",
  "composer": "—",
  "keyword": "quotidien",
  "palette": [
   "#2E9E4F",
   "#6FD0F5",
   "#FFFFFF"
  ],
  "tier": 1
 },
 {
  "title": "Grand Theft Auto",
  "accepted": [
   "gta"
  ],
  "rebus": "🚗🚔🌴",
  "kind": "Jeu vidéo",
  "genre": "action-aventure",
  "year": "1997",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "Rockstar North",
  "composer": "—",
  "keyword": "cavale",
  "palette": [
   "#111111",
   "#F7A81B",
   "#E5E5E5"
  ],
  "tier": 1
 },
 {
  "title": "Minecraft",
  "accepted": [
   "minecraft"
  ],
  "rebus": "⛏️🧱🌳",
  "kind": "Jeu vidéo",
  "genre": "bac à sable",
  "year": "2011",
  "director": "Markus Persson",
  "actor": "—",
  "country": "Suède",
  "studio": "Mojang Studios",
  "composer": "C418",
  "keyword": "cubes",
  "palette": [
   "#5B8731",
   "#8B5A2B",
   "#7A7A7A"
  ],
  "tier": 1
 },
 {
  "title": "Tetris",
  "accepted": [
   "tetris"
  ],
  "rebus": "🧱🟦🟪",
  "kind": "Jeu vidéo",
  "genre": "puzzle",
  "year": "1984",
  "director": "Alekseï Pajitnov",
  "actor": "—",
  "country": "URSS",
  "studio": "—",
  "composer": "—",
  "keyword": "chute",
  "palette": [
   "#00B7EB",
   "#F0C000",
   "#A000F0"
  ],
  "tier": 1
 },
 {
  "title": "Sonic",
  "accepted": [
   "sonic the hedgehog"
  ],
  "rebus": "💨👟💍",
  "kind": "Jeu vidéo",
  "genre": "plateforme",
  "year": "1991",
  "director": "Yuji Naka",
  "actor": "—",
  "country": "Japon",
  "studio": "Sega",
  "composer": "—",
  "keyword": "vitesse",
  "palette": [
   "#0A4DB3",
   "#F2C400",
   "#D62828"
  ],
  "tier": 1
 },
 {
  "title": "Super Mario",
  "accepted": [
   "mario",
   "super mario bros"
  ],
  "rebus": "🍄🔧⭐",
  "kind": "Jeu vidéo",
  "genre": "plateforme",
  "year": "1985",
  "director": "Shigeru Miyamoto",
  "actor": "—",
  "country": "—",
  "studio": "Nintendo",
  "composer": "—",
  "keyword": "champignons",
  "palette": [
   "#E52521",
   "#049CD8",
   "#FBD000"
  ],
  "tier": 1
 },
 {
  "title": "Pokémon",
  "accepted": [
   "pokemon"
  ],
  "rebus": "⚡🔴⚪",
  "kind": "Jeu vidéo",
  "genre": "jeu de rôle",
  "year": "1996",
  "director": "Satoshi Tajiri",
  "actor": "—",
  "country": "Japon",
  "studio": "Game Freak",
  "composer": "—",
  "keyword": "collection",
  "palette": [
   "#EE1515",
   "#FFFFFF",
   "#3B4CCA"
  ],
  "tier": 1
 },
 {
  "title": "Donkey Kong",
  "accepted": [
   "donkey kong"
  ],
  "rebus": "🦍🛢️🏗️",
  "kind": "Jeu vidéo",
  "genre": "plates-formes",
  "year": "1981",
  "director": "Shigeru Miyamoto",
  "actor": "Jumpman",
  "country": "Japon",
  "studio": "Nintendo R&D1",
  "composer": "—",
  "keyword": "tonneaux",
  "palette": [
   "#C8262C",
   "#2A5DB0",
   "#F2B134"
  ],
  "tier": 2
 },
 {
  "title": "Call of Duty",
  "accepted": [
   "cod"
  ],
  "rebus": "🎖️🔫💣",
  "kind": "Jeu vidéo",
  "genre": "tir à la première personne",
  "year": "2003",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "Infinity Ward",
  "composer": "—",
  "keyword": "guerre",
  "palette": [
   "#3C4A32",
   "#8A8F7A",
   "#D9C27A"
  ],
  "tier": 2
 },
 {
  "title": "Mario Kart",
  "accepted": [
   "mario kart"
  ],
  "rebus": "🏎️🍌🐢",
  "kind": "Jeu vidéo",
  "genre": "course",
  "year": "1992",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "Nintendo EAD",
  "composer": "—",
  "keyword": "dérapage",
  "palette": [
   "#E60012",
   "#FFD500",
   "#1E90FF"
  ],
  "tier": 2
 },
 {
  "title": "Among Us",
  "accepted": [
   "among us"
  ],
  "rebus": "🚀🔪🤫",
  "kind": "Jeu vidéo",
  "genre": "jeu d'ambiance",
  "year": "2018",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "Innersloth",
  "composer": "—",
  "keyword": "soupçon",
  "palette": [
   "#C51111",
   "#132ED1",
   "#EDF2F8"
  ],
  "tier": 2
 },
 {
  "title": "League of Legends",
  "accepted": [
   "lol"
  ],
  "rebus": "🧙🏰⚔️",
  "kind": "Jeu vidéo",
  "genre": "MOBA",
  "year": "2009",
  "director": "Andrei van Roon",
  "actor": "—",
  "country": "—",
  "studio": "Riot Games",
  "composer": "—",
  "keyword": "arène",
  "palette": [
   "#0A1428",
   "#C89B3C",
   "#0AC8B9"
  ],
  "tier": 2
 },
 {
  "title": "Mortal Kombat",
  "accepted": [
   "mortal kombat"
  ],
  "rebus": "🐉🥋🔥",
  "kind": "Jeu vidéo",
  "genre": "combat",
  "year": "1992",
  "director": "Ed Boon",
  "actor": "—",
  "country": "—",
  "studio": "Midway",
  "composer": "—",
  "keyword": "tournoi",
  "palette": [
   "#B71C1C",
   "#111111",
   "#F5C400"
  ],
  "tier": 2
 },
 {
  "title": "Tomb Raider",
  "accepted": [
   "tomb raider"
  ],
  "rebus": "🏺🔦🧗",
  "kind": "Jeu vidéo",
  "genre": "action-aventure",
  "year": "1996",
  "director": "—",
  "actor": "Lara Croft",
  "country": "—",
  "studio": "Core Design",
  "composer": "—",
  "keyword": "ruines",
  "palette": [
   "#7A5C2E",
   "#2F6F6A",
   "#D8B45A"
  ],
  "tier": 2
 },
 {
  "title": "Resident Evil",
  "accepted": [
   "biohazard"
  ],
  "rebus": "🧟🏚️🔑",
  "kind": "Jeu vidéo",
  "genre": "survival horror",
  "year": "1996",
  "director": "Shinji Mikami",
  "actor": "—",
  "country": "Japon",
  "studio": "Capcom",
  "composer": "—",
  "keyword": "manoir",
  "palette": [
   "#8B0000",
   "#1C1C1C",
   "#B8B8A8"
  ],
  "tier": 2
 },
 {
  "title": "Assassin's Creed",
  "accepted": [
   "assassins creed"
  ],
  "rebus": "🗡️🦅🏛️",
  "kind": "Jeu vidéo",
  "genre": "action-aventure",
  "year": "2007",
  "director": "—",
  "actor": "Desmond Miles",
  "country": "—",
  "studio": "Ubisoft",
  "composer": "—",
  "keyword": "complot",
  "palette": [
   "#F5F5F5",
   "#B22222",
   "#1A1A1A"
  ],
  "tier": 2
 },
 {
  "title": "World of Warcraft",
  "accepted": [
   "wow"
  ],
  "rebus": "🐲🛡️🌍",
  "kind": "Jeu vidéo",
  "genre": "MMORPG",
  "year": "2004",
  "director": "Chris Metzen",
  "actor": "—",
  "country": "—",
  "studio": "Blizzard Entertainment",
  "composer": "—",
  "keyword": "royaumes",
  "palette": [
   "#0E2A5C",
   "#C79C3A",
   "#8C1C13"
  ],
  "tier": 2
 },
 {
  "title": "Dark Souls",
  "accepted": [
   "dark souls"
  ],
  "rebus": "🔥⚔️💀",
  "kind": "Jeu vidéo",
  "genre": "action-RPG",
  "year": "2011",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "FromSoftware",
  "composer": "—",
  "keyword": "épreuve",
  "palette": [
   "#1B1B1B",
   "#C8651B",
   "#8E8E85"
  ],
  "tier": 3
 },
 {
  "title": "Overwatch",
  "accepted": [
   "overwatch"
  ],
  "rebus": "🦸🔫🎯",
  "kind": "Jeu vidéo",
  "genre": "hero shooter",
  "year": "2016",
  "director": "Jeff Kaplan",
  "actor": "—",
  "country": "—",
  "studio": "Blizzard Entertainment",
  "composer": "Derek Duke",
  "keyword": "escouade",
  "palette": [
   "#F99E1A",
   "#218FFE",
   "#2B2F3A"
  ],
  "tier": 3
 },
 {
  "title": "Rocket League",
  "accepted": [
   "rocket league"
  ],
  "rebus": "⚽🚗🚀",
  "kind": "Jeu vidéo",
  "genre": "sport et course",
  "year": "2015",
  "director": "Thomas Silloway",
  "actor": "—",
  "country": "—",
  "studio": "Psyonix",
  "composer": "Mike Ault",
  "keyword": "acrobaties",
  "palette": [
   "#0078F2",
   "#FF6B00",
   "#1A1A2E"
  ],
  "tier": 3
 },
 {
  "title": "Left 4 Dead",
  "accepted": [
   "l4d"
  ],
  "rebus": "🧟🔫🚑",
  "kind": "Jeu vidéo",
  "genre": "tir coopératif",
  "year": "2008",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "Turtle Rock Studios",
  "composer": "—",
  "keyword": "survie",
  "palette": [
   "#5A0F0F",
   "#2E3B2B",
   "#C9B79C"
  ],
  "tier": 3
 },
 {
  "title": "Half-Life",
  "accepted": [
   "half life"
  ],
  "rebus": "☢️🔧🧪",
  "kind": "Jeu vidéo",
  "genre": "tir à la première personne",
  "year": "1998",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "—",
  "composer": "—",
  "keyword": "laboratoire",
  "palette": [
   "#FF7F00",
   "#1B1B1B",
   "#C9C9C9"
  ],
  "tier": 3
 },
 {
  "title": "Metroid",
  "accepted": [
   "metroid"
  ],
  "rebus": "🪐🦠🚀",
  "kind": "Jeu vidéo",
  "genre": "action-aventure",
  "year": "1986",
  "director": "—",
  "actor": "—",
  "country": "Japon",
  "studio": "Nintendo R&D1",
  "composer": "Hirokazu Tanaka",
  "keyword": "isolement",
  "palette": [
   "#C8102E",
   "#2B7BB9",
   "#F2A900"
  ],
  "tier": 3
 },
 {
  "title": "Bomberman",
  "accepted": [
   "bomberman"
  ],
  "rebus": "💣🧨🔥",
  "kind": "Jeu vidéo",
  "genre": "labyrinthe et action",
  "year": "1983",
  "director": "—",
  "actor": "—",
  "country": "Japon",
  "studio": "Hudson Soft",
  "composer": "—",
  "keyword": "explosion",
  "palette": [
   "#1E50C8",
   "#FFFFFF",
   "#F28C1E"
  ],
  "tier": 3
 },
 {
  "title": "Doom",
  "accepted": [
   "doom"
  ],
  "rebus": "😈🔫👹",
  "kind": "Jeu vidéo",
  "genre": "tir à la première personne",
  "year": "1993",
  "director": "John Carmack",
  "actor": "—",
  "country": "—",
  "studio": "id Software",
  "composer": "—",
  "keyword": "enfer",
  "palette": [
   "#8B0000",
   "#2B2B2B",
   "#E0A030"
  ],
  "tier": 3
 },
 {
  "title": "Silent Hill",
  "accepted": [
   "silent hill"
  ],
  "rebus": "🌫️🏚️📻",
  "kind": "Jeu vidéo",
  "genre": "survival horror",
  "year": "1999",
  "director": "Keiichiro Toyama",
  "actor": "—",
  "country": "Japon",
  "studio": "Konami CE Tokyo",
  "composer": "—",
  "keyword": "brume",
  "palette": [
   "#6E6E6A",
   "#2A2A2A",
   "#B5A58A"
  ],
  "tier": 3
 },
 {
  "title": "Uncharted",
  "accepted": [
   "uncharted drake's fortune",
   "drakes fortune"
  ],
  "rebus": "🧭🗺️🏺",
  "kind": "Jeu vidéo",
  "genre": "action-aventure",
  "year": "2007",
  "director": "—",
  "actor": "Nathan Drake",
  "country": "États-Unis",
  "studio": "Naughty Dog",
  "composer": "—",
  "keyword": "trésor",
  "palette": [
   "#C99B3F",
   "#2F5F4F",
   "#1C2A3A"
  ],
  "tier": 3
 },
 {
  "title": "Stardew Valley",
  "accepted": [
   "stardew valley"
  ],
  "rebus": "🌾🐔🐄",
  "kind": "Jeu vidéo",
  "genre": "simulation RPG",
  "year": "2016",
  "director": "Eric Barone",
  "actor": "—",
  "country": "—",
  "studio": "ConcernedApe",
  "composer": "—",
  "keyword": "ferme",
  "palette": [
   "#7DB84A",
   "#F2C14E",
   "#8A5A3C"
  ],
  "tier": 4
 },
 {
  "title": "Undertale",
  "accepted": [
   "undertale"
  ],
  "rebus": "❤️🦴🕳️",
  "kind": "Jeu vidéo",
  "genre": "jeu de rôle",
  "year": "2015",
  "director": "Toby Fox",
  "actor": "—",
  "country": "États-Unis",
  "studio": "—",
  "composer": "—",
  "keyword": "clémence",
  "palette": [
   "#000000",
   "#FFFFFF",
   "#E8222B"
  ],
  "tier": 4
 },
 {
  "title": "Cuphead",
  "accepted": [
   "cuphead"
  ],
  "rebus": "☕🎷🎲",
  "kind": "Jeu vidéo",
  "genre": "shoot 'em up et plateforme",
  "year": "2017",
  "director": "Chad et Jared Moldenhauer",
  "actor": "—",
  "country": "Canada",
  "studio": "Studio MDHR",
  "composer": "Kris Maddigan",
  "keyword": "jazz",
  "palette": [
   "#F2E3B5",
   "#1A1A1A",
   "#D62828"
  ],
  "tier": 4
 },
 {
  "title": "Disco Elysium",
  "accepted": [
   "disco elysium"
  ],
  "rebus": "🕵️🪩🏙️",
  "kind": "Jeu vidéo",
  "genre": "jeu de rôle",
  "year": "2019",
  "director": "Robert Kurvitz",
  "actor": "—",
  "country": "Estonie",
  "studio": "ZA/UM",
  "composer": "British Sea Power",
  "keyword": "enquête",
  "palette": [
   "#2B2A33",
   "#C9792B",
   "#6B8F8A"
  ],
  "tier": 4
 },
 {
  "title": "Les Lapins crétins",
  "accepted": [
   "lapins cretins",
   "rabbids",
   "raving rabbids",
   "the lapins cretins"
  ],
  "rebus": "🐰🚽🤪",
  "kind": "Jeu vidéo",
  "genre": "—",
  "year": "2006",
  "director": "Michel Ancel",
  "actor": "—",
  "country": "France",
  "studio": "Ubisoft",
  "composer": "—",
  "keyword": "cris",
  "palette": [
   "#FFFFFF",
   "#7B3FE4",
   "#6EC6F2"
  ],
  "tier": 2
 },
 {
  "title": "Syberia",
  "accepted": [
   "syberia"
  ],
  "rebus": "🚂🤖❄️",
  "kind": "Jeu vidéo",
  "genre": "pointer-et-cliquer",
  "year": "2002",
  "director": "Benoît Sokal",
  "actor": "—",
  "country": "—",
  "studio": "Microïds",
  "composer": "Nick Varley",
  "keyword": "automates",
  "palette": [
   "#6F7F8F",
   "#B08A5A",
   "#2E3A46"
  ],
  "tier": 4
 },
 {
  "title": "Terraria",
  "accepted": [
   "terraria"
  ],
  "rebus": "🪓🌳💎",
  "kind": "Jeu vidéo",
  "genre": "bac à sable",
  "year": "2011",
  "director": "Andrew Spinks",
  "actor": "—",
  "country": "—",
  "studio": "Re-Logic",
  "composer": "—",
  "keyword": "creuser",
  "palette": [
   "#4FA3E0",
   "#6BAF3D",
   "#7A4B2A"
  ],
  "tier": 4
 },
 {
  "title": "Dishonored",
  "accepted": [
   "dishonored"
  ],
  "rebus": "🎭🗡️🐀",
  "kind": "Jeu vidéo",
  "genre": "infiltration",
  "year": "2012",
  "director": "Raphaël Colantonio",
  "actor": "—",
  "country": "—",
  "studio": "Arkane Studios",
  "composer": "—",
  "keyword": "vengeance",
  "palette": [
   "#3E4A3F",
   "#B8A06A",
   "#1D2024"
  ],
  "tier": 4
 },
 {
  "title": "Max Payne",
  "accepted": [
   "max payne"
  ],
  "rebus": "🔫❄️🏙️",
  "kind": "Jeu vidéo",
  "genre": "tir à la troisième personne",
  "year": "2001",
  "director": "Sam Lake",
  "actor": "—",
  "country": "—",
  "studio": "Remedy Entertainment",
  "composer": "—",
  "keyword": "ralenti",
  "palette": [
   "#1B2A3A",
   "#C8A15A",
   "#8A8F96"
  ],
  "tier": 4
 },
 {
  "title": "Hitman",
  "accepted": [
   "hitman codename 47"
  ],
  "rebus": "🔫🕴️🎯",
  "kind": "Jeu vidéo",
  "genre": "infiltration",
  "year": "2000",
  "director": "—",
  "actor": "Agent 47",
  "country": "—",
  "studio": "IO Interactive",
  "composer": "—",
  "keyword": "contrat",
  "palette": [
   "#B71C1C",
   "#111111",
   "#E0E0E0"
  ],
  "tier": 4
 },
 {
  "title": "Okami",
  "accepted": [
   "okami hd"
  ],
  "rebus": "🐺🖌️🌸",
  "kind": "Jeu vidéo",
  "genre": "action-aventure",
  "year": "2006",
  "director": "Hideki Kamiya",
  "actor": "—",
  "country": "Japon",
  "studio": "Clover Studio",
  "composer": "—",
  "keyword": "pinceau",
  "palette": [
   "#F5EFE0",
   "#111111",
   "#C8372D"
  ],
  "tier": 5
 },
 {
  "title": "Shadow of the Colossus",
  "accepted": [
   "shadow of colossus"
  ],
  "rebus": "🗿🐎🗡️",
  "kind": "Jeu vidéo",
  "genre": "action-aventure",
  "year": "2005",
  "director": "Fumito Ueda",
  "actor": "Wander",
  "country": "Japon",
  "studio": "Team Ico",
  "composer": "Kow Otani",
  "keyword": "solitude",
  "palette": [
   "#C9C2A5",
   "#6E7F8C",
   "#2D2A26"
  ],
  "tier": 5
 },
 {
  "title": "Planescape Torment",
  "accepted": [
   "planescape"
  ],
  "rebus": "🌀📖💀",
  "kind": "Jeu vidéo",
  "genre": "jeu de rôle",
  "year": "1999",
  "director": "Chris Avellone",
  "actor": "Sans-Nom",
  "country": "—",
  "studio": "Black Isle Studios",
  "composer": "Mark Morgan",
  "keyword": "mémoire",
  "palette": [
   "#3B2A4F",
   "#B58B3A",
   "#1F3A3A"
  ],
  "tier": 5
 },
 {
  "title": "Deus Ex",
  "accepted": [
   "deusex"
  ],
  "rebus": "🤖🕶️🧬",
  "kind": "Jeu vidéo",
  "genre": "tir et infiltration",
  "year": "2000",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "Ion Storm",
  "composer": "—",
  "keyword": "complot",
  "palette": [
   "#0D0D0D",
   "#E0A800",
   "#3A3A3A"
  ],
  "tier": 5
 },
 {
  "title": "Grim Fandango",
  "accepted": [
   "grim fandango"
  ],
  "rebus": "💀🎺🌹",
  "kind": "Jeu vidéo",
  "genre": "aventure",
  "year": "1998",
  "director": "Tim Schafer",
  "actor": "Manny",
  "country": "—",
  "studio": "LucasArts",
  "composer": "Peter McConnell",
  "keyword": "trépas",
  "palette": [
   "#1F3B2D",
   "#D98A2B",
   "#E8DCC0"
  ],
  "tier": 5
 },
 {
  "title": "Outer Wilds",
  "accepted": [
   "outer wilds"
  ],
  "rebus": "🪐🔭⏳",
  "kind": "Jeu vidéo",
  "genre": "aventure",
  "year": "2019",
  "director": "Alex Beachum",
  "actor": "—",
  "country": "—",
  "studio": "Mobius Digital",
  "composer": "Andrew Prahlow",
  "keyword": "boucle",
  "palette": [
   "#E8742C",
   "#1B2A49",
   "#F2E3C0"
  ],
  "tier": 5
 },
 {
  "title": "Katamari Damacy",
  "accepted": [
   "katamari"
  ],
  "rebus": "🌟🎱👑",
  "kind": "Jeu vidéo",
  "genre": "action-réflexion",
  "year": "2004",
  "director": "Keita Takahashi",
  "actor": "le prince",
  "country": "Japon",
  "studio": "Namco",
  "composer": "Yū Miyake",
  "keyword": "pelote",
  "palette": [
   "#FF4FA3",
   "#FFD400",
   "#2ED0C8"
  ],
  "tier": 5
 },
 {
  "title": "Beyond Good and Evil",
  "accepted": [
   "beyond good evil",
   "bge"
  ],
  "rebus": "📷🐷👽",
  "kind": "Jeu vidéo",
  "genre": "action-aventure",
  "year": "2003",
  "director": "Michel Ancel",
  "actor": "Jade",
  "country": "France",
  "studio": "Ubisoft Montpellier",
  "composer": "Christophe Héral",
  "keyword": "reportage",
  "palette": [
   "#1E7FB8",
   "#E2A33A",
   "#2E2A47"
  ],
  "tier": 5
 },
 {
  "title": "Chrono Trigger",
  "accepted": [
   "chrono trigger"
  ],
  "rebus": "⏳🌀⚔️",
  "kind": "Jeu vidéo",
  "genre": "jeu de rôle",
  "year": "1995",
  "director": "Takashi Tokita",
  "actor": "—",
  "country": "Japon",
  "studio": "Square",
  "composer": "Yasunori Mitsuda",
  "keyword": "voyage",
  "palette": [
   "#B22222",
   "#1A1A1A",
   "#3F7FBF"
  ],
  "tier": 5
 },
 {
  "title": "Baldur's Gate",
  "accepted": [
   "baldurs gate"
  ],
  "rebus": "🎲🏙️🧙",
  "kind": "Jeu vidéo",
  "genre": "jeu de rôle",
  "year": "1998",
  "director": "—",
  "actor": "—",
  "country": "—",
  "studio": "BioWare",
  "composer": "—",
  "keyword": "dés",
  "palette": [
   "#7A1F1F",
   "#C8A04A",
   "#1E2433"
  ],
  "tier": 5
 },
 {
  "title": "Mickey Mouse",
  "accepted": [
   "mickey mouse",
   "mickey"
  ],
  "rebus": "🏰🧤🎬",
  "kind": "Personnage de dessin animé",
  "genre": "dessin animé",
  "year": "1928",
  "director": "Walt Disney et Ub Iwerks",
  "actor": "Dingo",
  "country": "États-Unis",
  "studio": "—",
  "composer": "Plane Crazy",
  "keyword": "optimisme",
  "palette": [
   "#D62828",
   "#F7C948",
   "#1A1A1A"
  ],
  "tier": 1
 },
 {
  "title": "Bugs Bunny",
  "accepted": [
   "bugs bunny"
  ],
  "rebus": "🥕🩺❓",
  "kind": "Personnage de dessin animé",
  "genre": "dessin animé",
  "year": "1940",
  "director": "Tex Avery",
  "actor": "Elmer Fudd",
  "country": "États-Unis",
  "studio": "Warner Bros. Cartoons",
  "composer": "Looney Tunes",
  "keyword": "farceur",
  "palette": [
   "#9A9A9A",
   "#F2F2F2",
   "#F28C28"
  ],
  "tier": 1
 },
 {
  "title": "Donald Duck",
  "accepted": [
   "donald duck",
   "donald"
  ],
  "rebus": "⚓😡💢",
  "kind": "Personnage de dessin animé",
  "genre": "dessin animé",
  "year": "1934",
  "director": "Walt Disney et Dick Lundy",
  "actor": "Riri, Fifi et Loulou",
  "country": "États-Unis",
  "studio": "—",
  "composer": "Une petite poule avisée",
  "keyword": "colère",
  "palette": [
   "#2E5AAC",
   "#F2F2F2",
   "#F5B82E"
  ],
  "tier": 1
 },
 {
  "title": "Daffy Duck",
  "accepted": [
   "daffy",
   "daffy duck"
  ],
  "rebus": "🤪🖤🎬",
  "kind": "Personnage de dessin animé",
  "genre": "dessin animé",
  "year": "1937",
  "director": "Tex Avery et Bob Clampett",
  "actor": "Porky Pig",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Looney Tunes",
  "keyword": "survolté",
  "palette": [
   "#1A1A1A",
   "#F28C28",
   "#F2F2F2"
  ],
  "tier": 2
 },
 {
  "title": "Minnie Mouse",
  "accepted": [
   "minnie mouse",
   "minnie"
  ],
  "rebus": "🎀💃🌸",
  "kind": "Personnage de dessin animé",
  "genre": "dessin animé",
  "year": "1928",
  "director": "Walt Disney",
  "actor": "Mickey",
  "country": "États-Unis",
  "studio": "—",
  "composer": "Steamboat Willie",
  "keyword": "tendresse",
  "palette": [
   "#D62828",
   "#1A1A1A",
   "#F2F2F2"
  ],
  "tier": 2
 },
 {
  "title": "Vil Coyote",
  "accepted": [
   "vil coyote",
   "coyote",
   "wile e coyote"
  ],
  "rebus": "💣🏜️🚀",
  "kind": "Personnage de dessin animé",
  "genre": "dessin animé",
  "year": "1949",
  "director": "Chuck Jones",
  "actor": "Bip Bip",
  "country": "États-Unis",
  "studio": "Warner Bros.",
  "composer": "Looney Tunes",
  "keyword": "malchance",
  "palette": [
   "#B58B5A",
   "#E8D9B0",
   "#1A1A1A"
  ],
  "tier": 2
 },
 {
  "title": "Calimero",
  "accepted": [
   "calimero"
  ],
  "rebus": "🐥🥚🖤",
  "kind": "Personnage de dessin animé",
  "genre": "dessin animé",
  "year": "1962",
  "director": "Nino et Toni Pagot",
  "actor": "Priscilla",
  "country": "Italie",
  "studio": "—",
  "composer": "—",
  "keyword": "injustice",
  "palette": [
   "#1A1A1A",
   "#F4F4F2",
   "#F28C28"
  ],
  "tier": 3
 },
 {
  "title": "Lelouch Lamperouge",
  "accepted": [
   "lelouch lamperouge",
   "lelouch",
   "lelouch vi britannia"
  ],
  "rebus": "♟️👑🎭",
  "kind": "Personnage de dessin animé",
  "genre": "dessin animé",
  "year": "2006",
  "director": "Gorō Taniguchi",
  "actor": "—",
  "country": "Japon",
  "studio": "Sunrise",
  "composer": "Code Geass",
  "keyword": "rébellion",
  "palette": [
   "#6A3FA0",
   "#1A1A1A",
   "#D9A520"
  ],
  "tier": 4
 }
]`,aee=`{
 "Interstellar": "<svg viewBox=\\"0 0 52 52\\"><circle cx=\\"26\\" cy=\\"26\\" r=\\"9\\" fill=\\"currentColor\\"/><ellipse class=\\"spin\\" cx=\\"26\\" cy=\\"26\\" rx=\\"18\\" ry=\\"6\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/></svg>",
 "Inception": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"spin\\"><path d=\\"M16 22 H36 L26 36 Z\\" fill=\\"currentColor\\"/><rect x=\\"16\\" y=\\"19\\" width=\\"20\\" height=\\"3\\" fill=\\"currentColor\\"/><line x1=\\"26\\" y1=\\"36\\" x2=\\"26\\" y2=\\"45\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/></g></svg>",
 "Les Dents de la mer": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"5\\" y1=\\"34\\" x2=\\"47\\" y2=\\"34\\" stroke=\\"currentColor\\" stroke-width=\\"1\\" opacity=\\".35\\"/><path class=\\"glide\\" d=\\"M19 34 Q24 19 31 25 Q32 30 34 34 Z\\" fill=\\"currentColor\\"/></svg>",
 "Titanic": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"sway\\"><path d=\\"M10 30 H40 L34 38 H16 Z\\" fill=\\"currentColor\\"/><rect x=\\"20\\" y=\\"22\\" width=\\"12\\" height=\\"8\\" fill=\\"currentColor\\"/><line x1=\\"26\\" y1=\\"14\\" x2=\\"26\\" y2=\\"22\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/></g></svg>",
 "Le Seigneur des anneaux": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"spin\\"><circle cx=\\"26\\" cy=\\"26\\" r=\\"13\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"3.5\\"/><circle cx=\\"26\\" cy=\\"13\\" r=\\"2\\" fill=\\"#FBFBF9\\"/></g></svg>",
 "Jurassic Park": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"pulse\\" fill=\\"currentColor\\"><ellipse cx=\\"26\\" cy=\\"32\\" rx=\\"7\\" ry=\\"6\\"/><ellipse cx=\\"19\\" cy=\\"22\\" rx=\\"3\\" ry=\\"5\\"/><ellipse cx=\\"26\\" cy=\\"19\\" rx=\\"3\\" ry=\\"5\\"/><ellipse cx=\\"33\\" cy=\\"22\\" rx=\\"3\\" ry=\\"5\\"/></g></svg>",
 "Le Roi Lion": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"5\\" y1=\\"40\\" x2=\\"47\\" y2=\\"40\\" stroke=\\"currentColor\\" stroke-width=\\"1\\" opacity=\\".35\\"/><g class=\\"rise\\"><circle cx=\\"26\\" cy=\\"33\\" r=\\"8\\" fill=\\"currentColor\\"/><g stroke=\\"currentColor\\" stroke-width=\\"2.2\\" stroke-linecap=\\"round\\"><line x1=\\"26\\" y1=\\"20\\" x2=\\"26\\" y2=\\"14\\"/><line x1=\\"14\\" y1=\\"25\\" x2=\\"10\\" y2=\\"21\\"/><line x1=\\"38\\" y1=\\"25\\" x2=\\"42\\" y2=\\"21\\"/></g></g></svg>",
 "Là-haut": "<svg viewBox=\\"0 0 52 52\\" fill=\\"currentColor\\"><g class=\\"float fl1\\"><circle cx=\\"18\\" cy=\\"24\\" r=\\"6\\"/></g><g class=\\"float fl2\\"><circle cx=\\"30\\" cy=\\"22\\" r=\\"6\\"/></g><g class=\\"float fl3\\"><circle cx=\\"38\\" cy=\\"26\\" r=\\"5\\"/></g></svg>",
 "Le Monde de Nemo": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"glide\\"><path d=\\"M16 26 Q26 18 34 26 Q26 34 16 26 Z\\" fill=\\"currentColor\\"/><path d=\\"M34 26 L42 21 L42 31 Z\\" fill=\\"currentColor\\"/><circle cx=\\"22\\" cy=\\"24\\" r=\\"1.6\\" fill=\\"#FBFBF9\\"/></g></svg>",
 "Retour vers le futur": "<svg viewBox=\\"0 0 52 52\\"><path class=\\"twinkle\\" d=\\"M30 8 L18 28 L26 28 L22 44 L36 22 L28 22 Z\\" fill=\\"currentColor\\"/></svg>",
 "Avatar": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"float fl1\\"><circle cx=\\"26\\" cy=\\"26\\" r=\\"3\\" fill=\\"currentColor\\"/><g stroke=\\"currentColor\\" stroke-width=\\"1.4\\"><line x1=\\"26\\" y1=\\"26\\" x2=\\"26\\" y2=\\"16\\"/><line x1=\\"26\\" y1=\\"26\\" x2=\\"34\\" y2=\\"22\\"/><line x1=\\"26\\" y1=\\"26\\" x2=\\"34\\" y2=\\"30\\"/><line x1=\\"26\\" y1=\\"26\\" x2=\\"18\\" y2=\\"22\\"/><line x1=\\"26\\" y1=\\"26\\" x2=\\"18\\" y2=\\"30\\"/></g></g></svg>",
 "Gladiator": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"pulse\\" fill=\\"currentColor\\"><rect x=\\"24.5\\" y=\\"10\\" width=\\"3\\" height=\\"24\\"/><rect x=\\"19\\" y=\\"33\\" width=\\"14\\" height=\\"3\\"/><rect x=\\"24.5\\" y=\\"36\\" width=\\"3\\" height=\\"6\\"/></g></svg>",
 "Ratatouille": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"rise\\" fill=\\"currentColor\\"><rect x=\\"18\\" y=\\"32\\" width=\\"16\\" height=\\"6\\"/><path d=\\"M18 32 Q14 22 22 22 Q22 14 26 18 Q30 14 30 22 Q38 22 34 32 Z\\"/></g></svg>",
 "La Reine des neiges": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"spin\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\" stroke-linecap=\\"round\\"><line x1=\\"26\\" y1=\\"10\\" x2=\\"26\\" y2=\\"42\\"/><line x1=\\"12\\" y1=\\"18\\" x2=\\"40\\" y2=\\"34\\"/><line x1=\\"40\\" y1=\\"18\\" x2=\\"12\\" y2=\\"34\\"/></g></svg>",
 "Matrix": "<svg viewBox=\\"0 0 52 52\\"><g stroke=\\"currentColor\\" stroke-width=\\"2.4\\" stroke-linecap=\\"round\\"><line class=\\"fall f1\\" x1=\\"14\\" y1=\\"4\\" x2=\\"14\\" y2=\\"13\\"/><line class=\\"fall f2\\" x1=\\"26\\" y1=\\"4\\" x2=\\"26\\" y2=\\"13\\"/><line class=\\"fall f3\\" x1=\\"38\\" y1=\\"4\\" x2=\\"38\\" y2=\\"13\\"/></g></svg>",
 "La La Land": "<svg viewBox=\\"0 0 52 52\\"><circle class=\\"pulse\\" cx=\\"26\\" cy=\\"18\\" r=\\"7\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><circle cx=\\"26\\" cy=\\"18\\" r=\\"2.5\\" fill=\\"currentColor\\"/><line x1=\\"26\\" y1=\\"20\\" x2=\\"26\\" y2=\\"44\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/><line x1=\\"20\\" y1=\\"44\\" x2=\\"32\\" y2=\\"44\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/></svg>",
 "E.T. l'extra-terrestre": "<svg viewBox=\\"0 0 52 52\\"><circle cx=\\"26\\" cy=\\"22\\" r=\\"14\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\" opacity=\\".5\\"/><g class=\\"glide\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"><circle cx=\\"20\\" cy=\\"30\\" r=\\"4\\"/><circle cx=\\"32\\" cy=\\"30\\" r=\\"4\\"/><path d=\\"M20 30 L26 24 L32 30 M26 24 L25 20\\"/></g></svg>",
 "Star Wars": "<svg viewBox=\\"0 0 52 52\\"><rect x=\\"22.5\\" y=\\"34\\" width=\\"7\\" height=\\"13\\" rx=\\"1\\" fill=\\"currentColor\\"/><rect class=\\"ignite\\" x=\\"24.4\\" y=\\"8\\" width=\\"3.2\\" height=\\"26\\" fill=\\"currentColor\\"/></svg>",
 "Pirates des Caraïbes": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"spin\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"><circle cx=\\"26\\" cy=\\"26\\" r=\\"10\\"/><circle cx=\\"26\\" cy=\\"26\\" r=\\"3\\"/><g stroke-linecap=\\"round\\"><line x1=\\"26\\" y1=\\"10\\" x2=\\"26\\" y2=\\"42\\"/><line x1=\\"10\\" y1=\\"26\\" x2=\\"42\\" y2=\\"26\\"/><line x1=\\"15\\" y1=\\"15\\" x2=\\"37\\" y2=\\"37\\"/><line x1=\\"37\\" y1=\\"15\\" x2=\\"15\\" y2=\\"37\\"/></g></g></svg>",
 "Harry Potter": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"14\\" y1=\\"38\\" x2=\\"34\\" y2=\\"18\\" stroke=\\"currentColor\\" stroke-width=\\"2.6\\" stroke-linecap=\\"round\\"/><path class=\\"twinkle\\" d=\\"M37 13 l1.6 4.4 4.4 1.6 -4.4 1.6 -1.6 4.4 -1.6 -4.4 -4.4 -1.6 4.4 -1.6 Z\\" fill=\\"currentColor\\"/></svg>",
 "Le Hobbit": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M8 40 L22 18 L30 30 L38 14 L46 40 Z\\" fill=\\"currentColor\\"/><circle class=\\"twinkle\\" cx=\\"38\\" cy=\\"14\\" r=\\"2.4\\" fill=\\"#FBFBF9\\"/></svg>",
 "Forrest Gump": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"sway\\"><path d=\\"M26 12 Q34 24 26 42 Q18 24 26 12 Z\\" fill=\\"currentColor\\"/><line x1=\\"26\\" y1=\\"15\\" x2=\\"26\\" y2=\\"40\\" stroke=\\"#FBFBF9\\" stroke-width=\\"1\\"/></g></svg>",
 "Le Voyage de Chihiro": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"sway\\"><line x1=\\"26\\" y1=\\"8\\" x2=\\"26\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><rect x=\\"18\\" y=\\"14\\" width=\\"16\\" height=\\"20\\" rx=\\"8\\" fill=\\"currentColor\\"/><rect x=\\"18\\" y=\\"20\\" width=\\"16\\" height=\\"2\\" fill=\\"#FBFBF9\\"/><rect x=\\"18\\" y=\\"27\\" width=\\"16\\" height=\\"2\\" fill=\\"#FBFBF9\\"/></g></svg>",
 "WALL-E": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"rise\\"><rect x=\\"16\\" y=\\"22\\" width=\\"20\\" height=\\"14\\" rx=\\"2\\" fill=\\"currentColor\\"/><circle cx=\\"22\\" cy=\\"29\\" r=\\"4\\" fill=\\"#FBFBF9\\"/><circle cx=\\"32\\" cy=\\"29\\" r=\\"4\\" fill=\\"#FBFBF9\\"/><circle cx=\\"22\\" cy=\\"29\\" r=\\"1.6\\" fill=\\"currentColor\\"/><circle cx=\\"32\\" cy=\\"29\\" r=\\"1.6\\" fill=\\"currentColor\\"/><line x1=\\"20\\" y1=\\"22\\" x2=\\"18\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/></g></svg>",
 "King Kong": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"pulse\\" fill=\\"currentColor\\"><ellipse cx=\\"26\\" cy=\\"28\\" rx=\\"12\\" ry=\\"11\\"/><ellipse cx=\\"26\\" cy=\\"31\\" rx=\\"7\\" ry=\\"6\\" fill=\\"#FBFBF9\\"/><circle cx=\\"16\\" cy=\\"22\\" r=\\"4\\"/><circle cx=\\"36\\" cy=\\"22\\" r=\\"4\\"/></g></svg>",
 "Indiana Jones": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"rise\\" fill=\\"currentColor\\"><ellipse cx=\\"26\\" cy=\\"32\\" rx=\\"18\\" ry=\\"4\\"/><path d=\\"M16 32 Q16 20 26 20 Q36 20 36 32 Z\\"/></g></svg>",
 "Spider-Man": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"26\\" y1=\\"4\\" x2=\\"26\\" y2=\\"20\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/><g class=\\"drop\\"><circle cx=\\"26\\" cy=\\"24\\" r=\\"5\\" fill=\\"currentColor\\"/><g stroke=\\"currentColor\\" stroke-width=\\"1.6\\" stroke-linecap=\\"round\\"><line x1=\\"21\\" y1=\\"22\\" x2=\\"14\\" y2=\\"18\\"/><line x1=\\"31\\" y1=\\"22\\" x2=\\"38\\" y2=\\"18\\"/><line x1=\\"21\\" y1=\\"24\\" x2=\\"13\\" y2=\\"24\\"/><line x1=\\"31\\" y1=\\"24\\" x2=\\"39\\" y2=\\"24\\"/><line x1=\\"21\\" y1=\\"26\\" x2=\\"14\\" y2=\\"30\\"/><line x1=\\"31\\" y1=\\"26\\" x2=\\"38\\" y2=\\"30\\"/></g></g></svg>",
 "Rocky": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"glide\\" fill=\\"currentColor\\"><rect x=\\"18\\" y=\\"20\\" width=\\"16\\" height=\\"15\\" rx=\\"5\\"/><rect x=\\"14\\" y=\\"24\\" width=\\"7\\" height=\\"9\\" rx=\\"3\\"/></g></svg>",
 "Le Parrain": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"sway\\"><line x1=\\"12\\" y1=\\"16\\" x2=\\"40\\" y2=\\"16\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/><line x1=\\"20\\" y1=\\"10\\" x2=\\"32\\" y2=\\"22\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/><line x1=\\"14\\" y1=\\"16\\" x2=\\"14\\" y2=\\"34\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/><line x1=\\"26\\" y1=\\"16\\" x2=\\"26\\" y2=\\"38\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/><line x1=\\"38\\" y1=\\"16\\" x2=\\"38\\" y2=\\"34\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/></g></svg>",
 "Pulp Fiction": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"spin\\"><circle cx=\\"26\\" cy=\\"26\\" r=\\"14\\" fill=\\"currentColor\\"/><circle cx=\\"26\\" cy=\\"26\\" r=\\"5\\" fill=\\"#FBFBF9\\"/><circle cx=\\"26\\" cy=\\"26\\" r=\\"1.6\\" fill=\\"currentColor\\"/><circle cx=\\"26\\" cy=\\"16\\" r=\\"1.2\\" fill=\\"#FBFBF9\\"/></g></svg>",
 "Shrek": "<svg viewBox=\\"0 0 52 52\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"><circle class=\\"float fl1\\" cx=\\"20\\" cy=\\"34\\" r=\\"5\\"/><circle class=\\"float fl2\\" cx=\\"32\\" cy=\\"32\\" r=\\"4\\"/><circle class=\\"float fl3\\" cx=\\"26\\" cy=\\"36\\" r=\\"3\\"/></svg>",
 "Toy Story": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"rise\\" fill=\\"currentColor\\"><path d=\\"M26 8 Q33 18 33 30 H19 Q19 18 26 8 Z\\"/><path d=\\"M19 30 L14 38 L20 34 Z\\"/><path d=\\"M33 30 L38 38 L32 34 Z\\"/><circle cx=\\"26\\" cy=\\"22\\" r=\\"3\\" fill=\\"#FBFBF9\\"/></g></svg>",
 "Alien": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"pulse\\"><path d=\\"M26 12 Q38 16 38 32 Q38 42 26 42 Q14 42 14 32 Q14 16 26 12 Z\\" fill=\\"currentColor\\"/><path d=\\"M26 12 L26 24 M20 16 L26 24 M32 16 L26 24\\" stroke=\\"#FBFBF9\\" stroke-width=\\"1.6\\" fill=\\"none\\"/></g></svg>",
 "Intouchables": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"spin\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"><circle cx=\\"26\\" cy=\\"26\\" r=\\"13\\"/><circle cx=\\"26\\" cy=\\"26\\" r=\\"2.5\\" fill=\\"currentColor\\"/><g stroke-width=\\"1.6\\"><line x1=\\"26\\" y1=\\"13\\" x2=\\"26\\" y2=\\"39\\"/><line x1=\\"13\\" y1=\\"26\\" x2=\\"39\\" y2=\\"26\\"/><line x1=\\"17\\" y1=\\"17\\" x2=\\"35\\" y2=\\"35\\"/><line x1=\\"35\\" y1=\\"17\\" x2=\\"17\\" y2=\\"35\\"/></g></g></svg>",
 "Amélie": "<svg viewBox=\\"0 0 52 52\\"><path class=\\"pulse\\" d=\\"M26 38 C10 26 14 14 26 20 C38 14 42 26 26 38 Z\\" fill=\\"currentColor\\"/></svg>",
 "Joker": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"spin\\"><rect x=\\"18\\" y=\\"12\\" width=\\"16\\" height=\\"28\\" rx=\\"2\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><text x=\\"26\\" y=\\"30\\" font-size=\\"12\\" text-anchor=\\"middle\\" fill=\\"currentColor\\" font-family=\\"serif\\">J</text></g></svg>",
 "Coco": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"sway\\"><circle cx=\\"24\\" cy=\\"34\\" r=\\"9\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/><circle cx=\\"24\\" cy=\\"34\\" r=\\"3\\" fill=\\"currentColor\\"/><rect x=\\"30\\" y=\\"10\\" width=\\"3.5\\" height=\\"22\\" transform=\\"rotate(35 31 21)\\" fill=\\"currentColor\\"/></g></svg>",
 "Vice-versa": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"pulse\\"><circle cx=\\"26\\" cy=\\"26\\" r=\\"12\\" fill=\\"currentColor\\"/><circle cx=\\"26\\" cy=\\"26\\" r=\\"6\\" fill=\\"#FBFBF9\\"/><circle cx=\\"23\\" cy=\\"23\\" r=\\"2\\" fill=\\"currentColor\\"/></g></svg>",
 "Le Magicien d'Oz": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"spin spinf\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\" fill=\\"none\\" stroke-linecap=\\"round\\"><path d=\\"M15 14 H37\\"/><path d=\\"M18 22 H34\\"/><path d=\\"M21 30 H31\\"/><path d=\\"M24 38 H28\\"/></g></svg>",
 "La Belle et la Bête": "<svg viewBox=\\"0 0 52 52\\"><circle cx=\\"26\\" cy=\\"20\\" r=\\"7\\" fill=\\"currentColor\\"/><line x1=\\"26\\" y1=\\"27\\" x2=\\"26\\" y2=\\"42\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"26\\" y1=\\"34\\" x2=\\"34\\" y2=\\"30\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><path class=\\"drop\\" d=\\"M14 24 q-3 4 0 8 q3 -4 0 -8 Z\\" fill=\\"currentColor\\"/></svg>",
 "Game of Thrones": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"sway\\"><path d=\\"M10 30 Q22 14 26 28 Q30 14 42 30 Q30 26 26 34 Q22 26 10 30 Z\\" fill=\\"currentColor\\"/></g></svg>",
 "Breaking Bad": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M22 10 H30 V22 L36 38 Q36 42 32 42 H20 Q16 42 16 38 L22 22 Z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><g class=\\"float fl1\\"><circle cx=\\"24\\" cy=\\"34\\" r=\\"2\\" fill=\\"currentColor\\"/></g><g class=\\"float fl2\\"><circle cx=\\"29\\" cy=\\"36\\" r=\\"1.6\\" fill=\\"currentColor\\"/></g></svg>",
 "Stranger Things": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M8 16 Q26 28 44 16\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/><g fill=\\"currentColor\\"><circle class=\\"twinkle tw1\\" cx=\\"14\\" cy=\\"22\\" r=\\"3\\"/><circle class=\\"twinkle tw2\\" cx=\\"26\\" cy=\\"27\\" r=\\"3\\"/><circle class=\\"twinkle tw3\\" cx=\\"38\\" cy=\\"22\\" r=\\"3\\"/></g></svg>",
 "Friends": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M16 26 H34 V36 Q34 40 30 40 H20 Q16 40 16 36 Z\\" fill=\\"currentColor\\"/><path d=\\"M34 28 h4 q4 0 4 4 t-4 4 h-4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><path class=\\"float fl1\\" d=\\"M22 22 q-3 -4 0 -8\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\" stroke-linecap=\\"round\\"/><path class=\\"float fl3\\" d=\\"M28 22 q-3 -4 0 -8\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\" stroke-linecap=\\"round\\"/></svg>",
 "Sherlock": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"glide\\"><circle cx=\\"22\\" cy=\\"22\\" r=\\"9\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"3\\"/><line x1=\\"29\\" y1=\\"29\\" x2=\\"40\\" y2=\\"40\\" stroke=\\"currentColor\\" stroke-width=\\"3\\" stroke-linecap=\\"round\\"/></g></svg>",
 "La Casa de Papel": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"pulse\\"><path d=\\"M13 22 Q26 14 39 22 Q39 36 26 40 Q13 36 13 22 Z\\" fill=\\"currentColor\\"/><circle cx=\\"21\\" cy=\\"25\\" r=\\"2\\" fill=\\"#FBFBF9\\"/><circle cx=\\"31\\" cy=\\"25\\" r=\\"2\\" fill=\\"#FBFBF9\\"/><path d=\\"M16 30 q-4 -2 -6 -6 M36 30 q4 -2 6 -6\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\" fill=\\"none\\" stroke-linecap=\\"round\\"/></g></svg>",
 "The Witcher": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"26\\" y1=\\"6\\" x2=\\"26\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/><g class=\\"sway\\"><circle cx=\\"26\\" cy=\\"26\\" r=\\"12\\" fill=\\"currentColor\\"/><path d=\\"M20 24 L23 28 L26 25 L29 28 L32 24 L30 32 L22 32 Z\\" fill=\\"#FBFBF9\\"/></g></svg>",
 "The Mandalorian": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"rise\\" fill=\\"currentColor\\"><path d=\\"M18 20 Q26 12 34 20 L34 34 Q26 40 18 34 Z\\"/><rect x=\\"24\\" y=\\"20\\" width=\\"4\\" height=\\"12\\" fill=\\"#FBFBF9\\"/><rect x=\\"22\\" y=\\"20\\" width=\\"8\\" height=\\"3\\" fill=\\"#FBFBF9\\"/></g></svg>",
 "Squid Game": "<svg viewBox=\\"0 0 52 52\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.6\\"><circle class=\\"twinkle tw1\\" cx=\\"14\\" cy=\\"26\\" r=\\"6\\"/><path class=\\"twinkle tw2\\" d=\\"M26 18 L32 30 L20 30 Z\\"/><rect class=\\"twinkle tw3\\" x=\\"34\\" y=\\"20\\" width=\\"12\\" height=\\"12\\"/></svg>",
 "Peaky Blinders": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"sway\\" fill=\\"currentColor\\"><path d=\\"M14 30 Q14 22 26 22 Q40 22 42 28 Q44 30 40 30 Z\\"/><rect x=\\"14\\" y=\\"30\\" width=\\"20\\" height=\\"3\\"/></g></svg>",
 "Black Mirror": "<svg viewBox=\\"0 0 52 52\\"><rect x=\\"12\\" y=\\"14\\" width=\\"28\\" height=\\"22\\" rx=\\"2\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><g class=\\"twinkle\\"><rect x=\\"16\\" y=\\"20\\" width=\\"20\\" height=\\"3\\" fill=\\"currentColor\\"/><rect x=\\"16\\" y=\\"26\\" width=\\"12\\" height=\\"3\\" fill=\\"currentColor\\"/></g><rect x=\\"22\\" y=\\"36\\" width=\\"8\\" height=\\"4\\" fill=\\"currentColor\\"/></svg>",
 "Lupin": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"twinkle\\"><path d=\\"M26 12 L38 22 L26 42 L14 22 Z\\" fill=\\"currentColor\\"/><path d=\\"M14 22 H38 M26 12 L20 22 M26 12 L32 22\\" stroke=\\"#FBFBF9\\" stroke-width=\\"1.2\\" fill=\\"none\\"/></g></svg>",
 "The Crown": "<svg viewBox=\\"0 0 52 52\\"><path class=\\"pulse\\" d=\\"M12 36 L12 20 L20 27 L26 16 L32 27 L40 20 L40 36 Z\\" fill=\\"currentColor\\"/></svg>",
 "Wednesday": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"glide\\" fill=\\"currentColor\\"><ellipse cx=\\"26\\" cy=\\"26\\" rx=\\"8\\" ry=\\"5\\"/><rect x=\\"18\\" y=\\"28\\" width=\\"2.5\\" height=\\"10\\"/><rect x=\\"23\\" y=\\"29\\" width=\\"2.5\\" height=\\"11\\"/><rect x=\\"28\\" y=\\"29\\" width=\\"2.5\\" height=\\"11\\"/><rect x=\\"33\\" y=\\"28\\" width=\\"2.5\\" height=\\"10\\"/></g></svg>",
 "The Dark Knight": "<svg viewBox=\\"0 0 52 52\\"><path class=\\"pulse\\" d=\\"M8 27 q5-6 10-4 l2-4 2 3 h4 l2-3 2 4 q5-2 10 4 q-6-1-8 3 l-3-2 -5 4 -5-4 -3 2 q-2-4-8-3 z\\" fill=\\"currentColor\\"/></svg>",
 "Fight Club": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"glide\\"><rect x=\\"9\\" y=\\"17\\" width=\\"34\\" height=\\"18\\" rx=\\"8\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><rect x=\\"15\\" y=\\"22\\" width=\\"22\\" height=\\"8\\" rx=\\"4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/></g></svg>",
 "Whiplash": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M22 8 h8 l6 34 H16 Z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><g class=\\"sway\\"><line x1=\\"26\\" y1=\\"40\\" x2=\\"26\\" y2=\\"16\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><circle cx=\\"26\\" cy=\\"18\\" r=\\"3.4\\" fill=\\"currentColor\\"/></g></svg>",
 "Chernobyl": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"spin\\" style=\\"animation-duration:2.6s\\"><path d=\\"M26 26 L26 9 A17 17 0 0 1 40.72 17.5 Z\\" fill=\\"currentColor\\"/><path d=\\"M26 26 L40.72 34.5 A17 17 0 0 1 26 43 Z\\" fill=\\"currentColor\\"/><path d=\\"M26 26 L11.28 34.5 A17 17 0 0 1 11.28 17.5 Z\\" fill=\\"currentColor\\"/></g><circle cx=\\"26\\" cy=\\"26\\" r=\\"4.5\\" fill=\\"currentColor\\"/><circle cx=\\"26\\" cy=\\"26\\" r=\\"7.5\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".4\\"/></svg>",
 "Moi, moche et méchant": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M34 8 a14 14 0 1 0 0 30 a11 11 0 1 1 0-30 z\\" fill=\\"currentColor\\"/><g class=\\"rise\\"><rect x=\\"12\\" y=\\"30\\" width=\\"5\\" height=\\"8\\" rx=\\"1\\" fill=\\"currentColor\\"/><path d=\\"M12 30 l2.5-5 2.5 5 z\\" fill=\\"currentColor\\"/><line x1=\\"14.5\\" y1=\\"38\\" x2=\\"14.5\\" y2=\\"42\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/></g></svg>",
 "Le Cercle des poètes disparus": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M8 38 Q17 32 26 36 Q35 32 44 38 V18 Q35 12 26 16 Q17 12 8 18 Z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"26\\" y1=\\"16\\" x2=\\"26\\" y2=\\"36\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\" opacity=\\".5\\"/><g class=\\"float\\"><path d=\\"M36 22 q6-8 4-14 q-7 2-8 11 l1 4 z\\" fill=\\"currentColor\\"/></g></svg>",
 "Edward aux mains d'argent": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"sway\\"><line x1=\\"20\\" y1=\\"36\\" x2=\\"14\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/><line x1=\\"20\\" y1=\\"36\\" x2=\\"30\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/><circle cx=\\"22\\" cy=\\"41\\" r=\\"4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><circle cx=\\"15\\" cy=\\"40\\" r=\\"4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/></g><circle class=\\"twinkle\\" cx=\\"40\\" cy=\\"14\\" r=\\"2\\" fill=\\"currentColor\\"/><circle class=\\"twinkle tw2\\" cx=\\"44\\" cy=\\"24\\" r=\\"1.6\\" fill=\\"currentColor\\"/><circle class=\\"twinkle tw3\\" cx=\\"38\\" cy=\\"33\\" r=\\"1.8\\" fill=\\"currentColor\\"/></svg>",
 "Ready Player One": "<svg viewBox=\\"0 0 52 52\\"><path class=\\"pulse\\" d=\\"M26 6 C34 6 39 17 39 28 A13 13 0 0 1 13 28 C13 17 18 6 26 6 Z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><circle cx=\\"26\\" cy=\\"23\\" r=\\"4.4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"26\\" y1=\\"27.4\\" x2=\\"26\\" y2=\\"38\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"26\\" y1=\\"34\\" x2=\\"30\\" y2=\\"34\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"26\\" y1=\\"38\\" x2=\\"29\\" y2=\\"38\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/></svg>",
 "Narcos": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M5 42 L17 27 L28 42 Z\\" fill=\\"currentColor\\" opacity=\\".75\\"/><path d=\\"M23 42 L34 31 L47 42 Z\\" fill=\\"currentColor\\" opacity=\\".45\\"/><g class=\\"glide\\"><path d=\\"M14 14 h12 l7 4 -7 1 h-12 l4-2.5 z\\" fill=\\"currentColor\\"/><line x1=\\"18\\" y1=\\"12\\" x2=\\"22\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/></g></svg>",
 "Dr House": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M17 18 a9 9 0 0 1 18 0 v2 h-5 v-2 a4 4 0 0 0-8 0 v26 h-5 z\\" fill=\\"currentColor\\"/><g class=\\"fall\\"><rect x=\\"36\\" y=\\"20\\" width=\\"10\\" height=\\"5\\" rx=\\"2.5\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\" transform=\\"rotate(-24 41 22)\\"/></g><g class=\\"fall f2\\"><rect x=\\"34\\" y=\\"20\\" width=\\"10\\" height=\\"5\\" rx=\\"2.5\\" fill=\\"currentColor\\" transform=\\"rotate(18 39 22)\\"/></g></svg>",
 "La Haine": "<svg viewBox=\\"0 0 52 52\\"><rect x=\\"8\\" y=\\"10\\" width=\\"12\\" height=\\"32\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><rect x=\\"32\\" y=\\"14\\" width=\\"12\\" height=\\"28\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"12\\" y1=\\"18\\" x2=\\"16\\" y2=\\"18\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/><line x1=\\"36\\" y1=\\"22\\" x2=\\"40\\" y2=\\"22\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/><g class=\\"fall\\"><circle cx=\\"26\\" cy=\\"14\\" r=\\"2.6\\" fill=\\"currentColor\\"/><line x1=\\"26\\" y1=\\"17\\" x2=\\"26\\" y2=\\"23\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/></g></svg>",
 "The Artist": "<svg viewBox=\\"0 0 52 52\\"><rect x=\\"10\\" y=\\"24\\" width=\\"30\\" height=\\"18\\" rx=\\"2\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><g class=\\"sway\\"><path d=\\"M10 24 l30-8 -2-6 -30 8 z\\" fill=\\"currentColor\\"/></g><line x1=\\"16\\" y1=\\"30\\" x2=\\"34\\" y2=\\"30\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/></svg>",
 "Anatomie d'une chute": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"26\\" y1=\\"10\\" x2=\\"26\\" y2=\\"40\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"18\\" y1=\\"40\\" x2=\\"34\\" y2=\\"40\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><g class=\\"sway\\" style=\\"transform-origin:26px 14px\\"><line x1=\\"10\\" y1=\\"14\\" x2=\\"42\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><path d=\\"M10 14 l-4 9 h8 z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/><path d=\\"M42 14 l-4 9 h8 z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/></g></svg>",
 "Portrait de la jeune fille en feu": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"14\\" y1=\\"44\\" x2=\\"22\\" y2=\\"16\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"38\\" y1=\\"44\\" x2=\\"30\\" y2=\\"16\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><rect x=\\"16\\" y=\\"12\\" width=\\"20\\" height=\\"16\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><path class=\\"flicker\\" d=\\"M40 36 q-4-5 0-9 q1 3 3 4 q2-4 0-7 q6 4 4 10 q-1 4-7 2 z\\" fill=\\"currentColor\\"/></svg>",
 "In the Mood for Love": "<svg viewBox=\\"0 0 52 52\\"><circle cx=\\"26\\" cy=\\"26\\" r=\\"17\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><circle cx=\\"26\\" cy=\\"26\\" r=\\"2\\" fill=\\"currentColor\\"/><line x1=\\"26\\" y1=\\"26\\" x2=\\"26\\" y2=\\"15\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><g class=\\"spin\\" style=\\"animation-duration:3.4s;transform-origin:26px 26px\\"><line x1=\\"26\\" y1=\\"26\\" x2=\\"34\\" y2=\\"20\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/></g></svg>",
 "Stalker": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"8\\" y1=\\"42\\" x2=\\"30\\" y2=\\"12\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\" opacity=\\".5\\"/><line x1=\\"20\\" y1=\\"44\\" x2=\\"38\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\" opacity=\\".5\\"/><g class=\\"glide\\"><rect x=\\"18\\" y=\\"24\\" width=\\"16\\" height=\\"8\\" fill=\\"currentColor\\"/><circle cx=\\"22\\" cy=\\"35\\" r=\\"3\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><circle cx=\\"31\\" cy=\\"35\\" r=\\"3\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/></g></svg>",
 "Akira": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"glide\\"><circle cx=\\"14\\" cy=\\"34\\" r=\\"6\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><circle cx=\\"38\\" cy=\\"34\\" r=\\"6\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><path d=\\"M14 28 q6-10 18-8 l8 8 -6 6 h-14 z\\" fill=\\"currentColor\\"/></g></svg>",
 "Battle Royale": "<svg viewBox=\\"0 0 52 52\\"><circle cx=\\"26\\" cy=\\"28\\" r=\\"13\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"3\\"/><rect x=\\"22\\" y=\\"12\\" width=\\"8\\" height=\\"7\\" rx=\\"1.5\\" fill=\\"currentColor\\"/><circle class=\\"twinkle\\" cx=\\"26\\" cy=\\"15.5\\" r=\\"1.5\\" fill=\\"#FBFBF9\\"/></svg>",
 "Fleabag": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M14 24 h20 v8 a10 10 0 0 1-20 0 z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><path d=\\"M34 26 q7 1 5 7 q-1 3-6 2\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"24\\" y1=\\"44\\" x2=\\"24\\" y2=\\"42\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><g class=\\"float\\"><line x1=\\"20\\" y1=\\"18\\" x2=\\"20\\" y2=\\"12\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/></g><g class=\\"float fl2\\"><line x1=\\"27\\" y1=\\"18\\" x2=\\"27\\" y2=\\"12\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/></g></svg>",
 "Twin Peaks": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M14 30 l6-10 6 10 z M12 38 l8-13 8 13 z\\" fill=\\"currentColor\\"/><path d=\\"M30 32 l5-8 5 8 z\\" fill=\\"currentColor\\" opacity=\\".6\\"/><circle class=\\"twinkle\\" cx=\\"40\\" cy=\\"12\\" r=\\"2.4\\" fill=\\"currentColor\\"/><path d=\\"M8 44 l5-4 5 4 5-4 5 4 5-4 5 4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/></svg>",
 "Le Dîner de cons": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M20 42 L26 10 L32 42\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"21\\" y1=\\"34\\" x2=\\"31\\" y2=\\"34\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"23\\" y1=\\"24\\" x2=\\"29\\" y2=\\"24\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/><line x1=\\"21\\" y1=\\"34\\" x2=\\"29\\" y2=\\"24\\" stroke=\\"currentColor\\" stroke-width=\\"1\\" opacity=\\".5\\"/><line x1=\\"31\\" y1=\\"34\\" x2=\\"23\\" y2=\\"24\\" stroke=\\"currentColor\\" stroke-width=\\"1\\" opacity=\\".5\\"/><g class=\\"rise\\"><line x1=\\"40\\" y1=\\"30\\" x2=\\"40\\" y2=\\"40\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><circle cx=\\"40\\" cy=\\"28.5\\" r=\\"2\\" fill=\\"currentColor\\"/></g></svg>",
 "La Cité de la peur": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"spin\\" style=\\"animation-duration:2.6s\\"><circle cx=\\"22\\" cy=\\"24\\" r=\\"11\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><circle cx=\\"22\\" cy=\\"24\\" r=\\"2.4\\" fill=\\"currentColor\\"/><circle cx=\\"22\\" cy=\\"16.5\\" r=\\"2\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/><circle cx=\\"28.5\\" cy=\\"28\\" r=\\"2\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/><circle cx=\\"15.5\\" cy=\\"28\\" r=\\"2\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/></g><path d=\\"M33 24 q8 4 8 14 l-4-3 -3 4 z\\" fill=\\"currentColor\\" opacity=\\".8\\"/></svg>",
 "OSS 117": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"rise\\"><ellipse cx=\\"23\\" cy=\\"31\\" rx=\\"11\\" ry=\\"8\\" fill=\\"currentColor\\"/><path d=\\"M14 28 q-7-1-9-8 q5-1 9 3 q-1-6 2-9 q3 4 2 9\\" fill=\\"currentColor\\"/><path d=\\"M27 27 q1-7 8-9 l2 4 q-5 2-5 7 z\\" fill=\\"currentColor\\"/><circle cx=\\"35\\" cy=\\"20\\" r=\\"5\\" fill=\\"currentColor\\"/><circle cx=\\"33.5\\" cy=\\"14.5\\" r=\\"1.8\\" fill=\\"currentColor\\"/><circle cx=\\"36.5\\" cy=\\"13.8\\" r=\\"1.8\\" fill=\\"currentColor\\"/><circle cx=\\"39\\" cy=\\"15.5\\" r=\\"1.5\\" fill=\\"currentColor\\"/><path d=\\"M40 19.5 l5.5 1.5 -5.5 2 z\\" fill=\\"currentColor\\"/><circle cx=\\"36.3\\" cy=\\"19\\" r=\\"1.1\\" fill=\\"#FBFBF9\\"/><line x1=\\"20\\" y1=\\"39\\" x2=\\"20\\" y2=\\"45\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"27\\" y1=\\"39\\" x2=\\"27\\" y2=\\"45\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"20\\" y1=\\"45\\" x2=\\"23.5\\" y2=\\"45\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"27\\" y1=\\"45\\" x2=\\"30.5\\" y2=\\"45\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/></g></svg>",
 "Les Bronzés font du ski": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"twinkle\\"><circle cx=\\"38\\" cy=\\"13\\" r=\\"5\\" fill=\\"currentColor\\"/><line x1=\\"38\\" y1=\\"4\\" x2=\\"38\\" y2=\\"6.5\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"38\\" y1=\\"19.5\\" x2=\\"38\\" y2=\\"22\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"29\\" y1=\\"13\\" x2=\\"31.5\\" y2=\\"13\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"44.5\\" y1=\\"13\\" x2=\\"47\\" y2=\\"13\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"31.6\\" y1=\\"6.6\\" x2=\\"33.4\\" y2=\\"8.4\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"42.6\\" y1=\\"17.6\\" x2=\\"44.4\\" y2=\\"19.4\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"44.4\\" y1=\\"6.6\\" x2=\\"42.6\\" y2=\\"8.4\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"33.4\\" y1=\\"17.6\\" x2=\\"31.6\\" y2=\\"19.4\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/></g><g class=\\"glide\\"><path d=\\"M6 36 q2 3 5 3 h22 q4 0 5-4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/><path d=\\"M4 42 q2 3 5 3 h22 q4 0 5-4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/></g></svg>",
 "Le Grand Bleu": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"rise\\"><path d=\\"M10 24 q8-12 22-8 q6 2 10 0 q-3 5-8 6 q2 4-2 6 l-1-4 q-12 4-21 0 z\\" fill=\\"currentColor\\"/></g><path d=\\"M6 40 q5-4 10 0 q5 4 10 0 q5-4 10 0 q5 4 10 0\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\" opacity=\\".6\\"/></svg>",
 "Le Salaire de la peur": "<svg viewBox=\\"0 0 52 52\\"><rect x=\\"8\\" y=\\"22\\" width=\\"12\\" height=\\"12\\" fill=\\"currentColor\\"/><rect x=\\"20\\" y=\\"18\\" width=\\"20\\" height=\\"16\\" rx=\\"6\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><circle cx=\\"14\\" cy=\\"38\\" r=\\"3.4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><circle cx=\\"27\\" cy=\\"38\\" r=\\"3.4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><circle cx=\\"35\\" cy=\\"38\\" r=\\"3.4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><g class=\\"fall\\"><path d=\\"M45 14 q-2.6 3.6 0 5.4 q2.6-1.8 0-5.4 z\\" fill=\\"currentColor\\"/></g></svg>",
 "Le Roi et l'Oiseau": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"rise\\"><path d=\\"M14 30 q0-8 9-8 q10 0 11 8 q0 3-3 5 l6 5 -9-2 q-6 2-11-2 q-3-2-3-6 z\\" fill=\\"currentColor\\"/></g><path d=\\"M18 20 l4-6 3 4 3-4 4 6 z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/></svg>",
 "Underground": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M12 30 h16 v-4 l10-4 v16 l-10-4 v-4\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><circle cx=\\"38\\" cy=\\"30\\" r=\\"7\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\" opacity=\\".5\\"/><g class=\\"float\\"><circle cx=\\"16\\" cy=\\"16\\" r=\\"2\\" fill=\\"currentColor\\"/><line x1=\\"18\\" y1=\\"16\\" x2=\\"18\\" y2=\\"10\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/></g><g class=\\"float fl2\\"><circle cx=\\"26\\" cy=\\"14\\" r=\\"2\\" fill=\\"currentColor\\"/><line x1=\\"28\\" y1=\\"14\\" x2=\\"28\\" y2=\\"8\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/></g></svg>",
 "Kaamelott": "<svg viewBox=\\"0 0 52 52\\"><circle cx=\\"26\\" cy=\\"27\\" r=\\"11\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/><circle cx=\\"26\\" cy=\\"10.5\\" r=\\"2.4\\" fill=\\"currentColor\\"/><circle cx=\\"40\\" cy=\\"18.5\\" r=\\"2.4\\" fill=\\"currentColor\\"/><circle cx=\\"40\\" cy=\\"35.5\\" r=\\"2.4\\" fill=\\"currentColor\\"/><circle cx=\\"26\\" cy=\\"43.5\\" r=\\"2.4\\" fill=\\"currentColor\\"/><circle cx=\\"12\\" cy=\\"35.5\\" r=\\"2.4\\" fill=\\"currentColor\\"/><circle cx=\\"12\\" cy=\\"18.5\\" r=\\"2.4\\" fill=\\"currentColor\\"/><g class=\\"pulse\\"><path d=\\"M22.5 23 h7 l-1.2 4.2 q-2.3 2.2-4.6 0 z\\" fill=\\"currentColor\\"/><line x1=\\"26\\" y1=\\"28\\" x2=\\"26\\" y2=\\"31\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/><line x1=\\"23.8\\" y1=\\"31.5\\" x2=\\"28.2\\" y2=\\"31.5\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/></g></svg>",
 "Le Bureau des légendes": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"8\\" y1=\\"34\\" x2=\\"44\\" y2=\\"34\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/><line x1=\\"12\\" y1=\\"34\\" x2=\\"12\\" y2=\\"45\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"40\\" y1=\\"34\\" x2=\\"40\\" y2=\\"45\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><rect x=\\"30\\" y=\\"19\\" width=\\"9\\" height=\\"15\\" rx=\\"3\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"33\\" y1=\\"34\\" x2=\\"33\\" y2=\\"42\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\" opacity=\\".5\\"/><rect x=\\"13\\" y=\\"22\\" width=\\"13\\" height=\\"9\\" rx=\\"1.5\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"19.5\\" y1=\\"31\\" x2=\\"19.5\\" y2=\\"34\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/><path d=\\"M15.5 28.5 A4.5 4.5 0 0 1 24 28.5\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.2\\" opacity=\\".5\\"/><circle class=\\"twinkle\\" cx=\\"21.5\\" cy=\\"26.5\\" r=\\"1.3\\" fill=\\"currentColor\\"/></svg>",
 "Les Tontons flingueurs": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M18 22 h16 l-2.5 18 h-11 z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"19\\" y1=\\"28\\" x2=\\"33\\" y2=\\"28\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/><g class=\\"float\\"><path d=\\"M22 16 q2-3 0-6\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/></g><g class=\\"float fl2\\"><path d=\\"M29 16 q-2-3 0-6\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/></g></svg>",
 "La Grande Vadrouille": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"drop\\"><path d=\\"M12 16 a14 14 0 0 1 28 0 z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"13\\" y1=\\"16\\" x2=\\"24\\" y2=\\"30\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/><line x1=\\"39\\" y1=\\"16\\" x2=\\"28\\" y2=\\"30\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\"/><line x1=\\"26\\" y1=\\"16\\" x2=\\"26\\" y2=\\"30\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/><circle cx=\\"26\\" cy=\\"33\\" r=\\"3\\" fill=\\"currentColor\\"/></g></svg>",
 "Mission Cléopâtre": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M10 42 L26 14 L42 42 Z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"17\\" y1=\\"30\\" x2=\\"35\\" y2=\\"30\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/><line x1=\\"14\\" y1=\\"36\\" x2=\\"38\\" y2=\\"36\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/><g class=\\"rise\\"><rect x=\\"23\\" y=\\"18\\" width=\\"6\\" height=\\"5\\" fill=\\"currentColor\\"/></g></svg>",
 "Les Visiteurs": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"17\\" y1=\\"10\\" x2=\\"35\\" y2=\\"10\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/><line x1=\\"17\\" y1=\\"42\\" x2=\\"35\\" y2=\\"42\\" stroke=\\"currentColor\\" stroke-width=\\"2.4\\"/><path d=\\"M19 10 q0 10 7 15 q7 5 7 17\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><path d=\\"M33 10 q0 10-7 15 q-7 5-7 17\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><g class=\\"fall\\" style=\\"animation-duration:2.1s\\"><circle cx=\\"26\\" cy=\\"22\\" r=\\"1.6\\" fill=\\"currentColor\\"/></g></svg>",
 "Dix pour cent": "<svg viewBox=\\"0 0 52 52\\"><rect x=\\"20\\" y=\\"13\\" width=\\"12\\" height=\\"24\\" rx=\\"3\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"24\\" y1=\\"34\\" x2=\\"28\\" y2=\\"34\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/><path class=\\"twinkle\\" d=\\"M35 16 a7 7 0 0 1 0 9\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><path class=\\"twinkle tw2\\" d=\\"M39 13 a11 11 0 0 1 0 15\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/></svg>",
 "Le Conte de la princesse Kaguya": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"16\\" y1=\\"44\\" x2=\\"16\\" y2=\\"18\\" stroke=\\"currentColor\\" stroke-width=\\"3\\"/><line x1=\\"13.5\\" y1=\\"26\\" x2=\\"18.5\\" y2=\\"26\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/><line x1=\\"13.5\\" y1=\\"36\\" x2=\\"18.5\\" y2=\\"36\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/><path d=\\"M16 18 q0-5 3-8\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><circle class=\\"pulse\\" cx=\\"37\\" cy=\\"15\\" r=\\"6\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/></svg>",
 "Harakiri": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"14\\" y1=\\"40\\" x2=\\"38\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"2.6\\"/><line x1=\\"34\\" y1=\\"10\\" x2=\\"42\\" y2=\\"18\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><circle cx=\\"35\\" cy=\\"17\\" r=\\"3.6\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><g class=\\"float\\"><path d=\\"M18 18 q3-1 3 2 q-3 1-3-2 z\\" fill=\\"currentColor\\"/></g></svg>",
 "Cría cuervos": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"spin\\" style=\\"animation-duration:2.6s\\"><circle cx=\\"24\\" cy=\\"27\\" r=\\"13\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><circle cx=\\"24\\" cy=\\"27\\" r=\\"4.5\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/><circle cx=\\"24\\" cy=\\"27\\" r=\\"1.6\\" fill=\\"currentColor\\"/></g><line x1=\\"42\\" y1=\\"14\\" x2=\\"34\\" y2=\\"24\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><circle cx=\\"42\\" cy=\\"13\\" r=\\"2\\" fill=\\"currentColor\\"/></svg>",
 "C'est arrivé près de chez vous": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"glide\\"><rect x=\\"12\\" y=\\"20\\" width=\\"18\\" height=\\"12\\" rx=\\"2\\" fill=\\"currentColor\\"/><circle cx=\\"36\\" cy=\\"26\\" r=\\"5\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"16\\" y1=\\"20\\" x2=\\"16\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"16\\" y1=\\"14\\" x2=\\"24\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/></g></svg>",
 "Le Locataire": "<svg viewBox=\\"0 0 52 52\\"><rect x=\\"16\\" y=\\"10\\" width=\\"20\\" height=\\"30\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"16\\" y1=\\"25\\" x2=\\"36\\" y2=\\"25\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/><line x1=\\"26\\" y1=\\"10\\" x2=\\"26\\" y2=\\"40\\" stroke=\\"currentColor\\" stroke-width=\\"1.4\\" opacity=\\".5\\"/><g class=\\"spin\\" style=\\"animation-duration:3.2s;transform-origin:31px 33px\\"><path d=\\"M31 33 m-3.5 0 a3.5 3.5 0 1 1 3.5 3.5\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\"/></g></svg>",
 "Central do Brasil": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"glide\\"><rect x=\\"12\\" y=\\"18\\" width=\\"24\\" height=\\"16\\" rx=\\"2\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><path d=\\"M12 18 L24 28 L36 18\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/></g><line x1=\\"8\\" y1=\\"42\\" x2=\\"16\\" y2=\\"42\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"22\\" y1=\\"42\\" x2=\\"30\\" y2=\\"42\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\" opacity=\\".6\\"/><line x1=\\"36\\" y1=\\"42\\" x2=\\"44\\" y2=\\"42\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\" opacity=\\".3\\"/></svg>",
 "Paris, Texas": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"6\\" y1=\\"40\\" x2=\\"46\\" y2=\\"40\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"34\\" y1=\\"40\\" x2=\\"34\\" y2=\\"22\\" stroke=\\"currentColor\\" stroke-width=\\"2.6\\"/><line x1=\\"34\\" y1=\\"30\\" x2=\\"28\\" y2=\\"30\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"28\\" y1=\\"30\\" x2=\\"28\\" y2=\\"25\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"34\\" y1=\\"27\\" x2=\\"40\\" y2=\\"27\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"40\\" y1=\\"27\\" x2=\\"40\\" y2=\\"33\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><g class=\\"glide\\"><circle cx=\\"14\\" cy=\\"31\\" r=\\"2.6\\" fill=\\"currentColor\\"/><line x1=\\"14\\" y1=\\"34\\" x2=\\"14\\" y2=\\"40\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/></g></svg>",
 "Persona": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M22 10 q7 2 7 10 q0 5-3 8 q4 3 4 8 q0 5-4 6 h-6 q-6-2-6-10 q0-12 8-22 z\\" fill=\\"currentColor\\"/><path class=\\"pulse\\" d=\\"M38 10 q-7 2-7 10 q0 5 3 8 q-4 3-4 8 q0 5 4 6 h6 q6-2 6-10 q0-12-8-22 z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/></svg>",
 "Barry Lyndon": "<svg viewBox=\\"0 0 52 52\\"><line x1=\\"18\\" y1=\\"26\\" x2=\\"18\\" y2=\\"38\\" stroke=\\"currentColor\\" stroke-width=\\"3\\"/><line x1=\\"34\\" y1=\\"26\\" x2=\\"34\\" y2=\\"38\\" stroke=\\"currentColor\\" stroke-width=\\"3\\"/><line x1=\\"12\\" y1=\\"40\\" x2=\\"40\\" y2=\\"40\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"26\\" y1=\\"40\\" x2=\\"26\\" y2=\\"44\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><path class=\\"flicker\\" d=\\"M18 22 q-2.6-3.4 0-6.6 q2.6 3.2 0 6.6 z\\" fill=\\"currentColor\\"/><path class=\\"flicker\\" style=\\"animation-delay:.5s\\" d=\\"M34 22 q-2.6-3.4 0-6.6 q2.6 3.2 0 6.6 z\\" fill=\\"currentColor\\"/></svg>",
 "Ran": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M12 26 h28 l-5-7 h-18 z\\" fill=\\"currentColor\\"/><path d=\\"M16 17 h20 l-4-6 h-12 z\\" fill=\\"currentColor\\"/><line x1=\\"20\\" y1=\\"26\\" x2=\\"20\\" y2=\\"38\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"32\\" y1=\\"26\\" x2=\\"32\\" y2=\\"38\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><path class=\\"flicker\\" d=\\"M26 40 q-4-5 0-9 q1 3 3 4 q2-4 0-6 q5 4 3 9 q-1 3-6 2 z\\" fill=\\"currentColor\\"/></svg>",
 "Morse": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"twinkle\\"><line x1=\\"18\\" y1=\\"10\\" x2=\\"18\\" y2=\\"26\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"10\\" y1=\\"18\\" x2=\\"26\\" y2=\\"18\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"12.5\\" y1=\\"12.5\\" x2=\\"23.5\\" y2=\\"23.5\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"23.5\\" y1=\\"12.5\\" x2=\\"12.5\\" y2=\\"23.5\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/></g><g class=\\"fall\\" style=\\"animation-duration:2.1s\\"><path d=\\"M36 24 q-3.4 4.6 0 7 q3.4-2.4 0-7 z\\" fill=\\"currentColor\\"/></g><line x1=\\"8\\" y1=\\"44\\" x2=\\"44\\" y2=\\"44\\" stroke=\\"currentColor\\" stroke-width=\\"2\\" opacity=\\".5\\"/></svg>",
 "Good Bye, Lenin!": "<svg viewBox=\\"0 0 52 52\\"><rect x=\\"12\\" y=\\"18\\" width=\\"28\\" height=\\"20\\" rx=\\"3\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"20\\" y1=\\"38\\" x2=\\"18\\" y2=\\"44\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"32\\" y1=\\"38\\" x2=\\"34\\" y2=\\"44\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><line x1=\\"26\\" y1=\\"18\\" x2=\\"20\\" y2=\\"8\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"26\\" y1=\\"18\\" x2=\\"33\\" y2=\\"9\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><circle class=\\"twinkle\\" cx=\\"26\\" cy=\\"28\\" r=\\"3\\" fill=\\"currentColor\\"/></svg>",
 "Dans ses yeux": "<svg viewBox=\\"0 0 52 52\\"><path d=\\"M12 40 h28 v-8 q0-4-4-4 h-20 q-4 0-4 4 z\\" fill=\\"currentColor\\"/><circle cx=\\"19\\" cy=\\"26\\" r=\\"1.4\\" fill=\\"currentColor\\"/><circle cx=\\"26\\" cy=\\"26\\" r=\\"1.4\\" fill=\\"currentColor\\"/><circle cx=\\"33\\" cy=\\"26\\" r=\\"1.4\\" fill=\\"currentColor\\"/><g class=\\"rise\\"><rect x=\\"19\\" y=\\"10\\" width=\\"14\\" height=\\"12\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\"/><line x1=\\"22\\" y1=\\"14\\" x2=\\"30\\" y2=\\"14\\" stroke=\\"currentColor\\" stroke-width=\\"1.2\\" opacity=\\".5\\"/><line x1=\\"22\\" y1=\\"17\\" x2=\\"28\\" y2=\\"17\\" stroke=\\"currentColor\\" stroke-width=\\"1.2\\" opacity=\\".5\\"/></g></svg>",
 "Downton Abbey": "<svg viewBox=\\"0 0 52 52\\"><g class=\\"sway\\"><path d=\\"M14 34 q0-14 12-14 q12 0 12 14 z\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><line x1=\\"26\\" y1=\\"20\\" x2=\\"26\\" y2=\\"16\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/><circle cx=\\"26\\" cy=\\"14.5\\" r=\\"2\\" fill=\\"currentColor\\"/></g><line x1=\\"10\\" y1=\\"38\\" x2=\\"42\\" y2=\\"38\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\"/><circle cx=\\"26\\" cy=\\"42\\" r=\\"1.8\\" fill=\\"currentColor\\"/></svg>",
 "The Leftovers": "<svg viewBox=\\"0 0 52 52\\"><circle cx=\\"12\\" cy=\\"18\\" r=\\"4\\" fill=\\"currentColor\\"/><line x1=\\"12\\" y1=\\"22\\" x2=\\"12\\" y2=\\"36\\" stroke=\\"currentColor\\" stroke-width=\\"2.6\\"/><circle class=\\"twinkle\\" cx=\\"26\\" cy=\\"18\\" r=\\"4\\" fill=\\"currentColor\\"/><line class=\\"twinkle\\" x1=\\"26\\" y1=\\"22\\" x2=\\"26\\" y2=\\"36\\" stroke=\\"currentColor\\" stroke-width=\\"2.6\\"/><circle cx=\\"40\\" cy=\\"18\\" r=\\"4\\" fill=\\"currentColor\\"/><line x1=\\"40\\" y1=\\"22\\" x2=\\"40\\" y2=\\"36\\" stroke=\\"currentColor\\" stroke-width=\\"2.6\\"/><line x1=\\"6\\" y1=\\"42\\" x2=\\"46\\" y2=\\"42\\" stroke=\\"currentColor\\" stroke-width=\\"1.8\\" opacity=\\".4\\"/></svg>"
}`,cee=`{
 "France": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"20\\" height=\\"40\\" fill=\\"#0055A4\\"/><rect x=\\"20\\" width=\\"20\\" height=\\"40\\" fill=\\"#fff\\"/><rect x=\\"40\\" width=\\"20\\" height=\\"40\\" fill=\\"#EF4135\\"/></svg>",
 "Espagne": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#AA151B\\"/><rect y=\\"10\\" width=\\"60\\" height=\\"20\\" fill=\\"#F1BF00\\"/></svg>",
 "Japon": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#fff\\"/><circle cx=\\"30\\" cy=\\"20\\" r=\\"11\\" fill=\\"#BC002D\\"/></svg>",
 "États-Unis": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#fff\\"/><g fill=\\"#B22234\\"><rect width=\\"60\\" height=\\"3.08\\" y=\\"0\\"/><rect width=\\"60\\" height=\\"3.08\\" y=\\"6.15\\"/><rect width=\\"60\\" height=\\"3.08\\" y=\\"12.31\\"/><rect width=\\"60\\" height=\\"3.08\\" y=\\"18.46\\"/><rect width=\\"60\\" height=\\"3.08\\" y=\\"24.62\\"/><rect width=\\"60\\" height=\\"3.08\\" y=\\"30.77\\"/><rect width=\\"60\\" height=\\"3.08\\" y=\\"36.92\\"/></g><rect width=\\"24\\" height=\\"21.54\\" fill=\\"#3C3B6E\\"/><g fill=\\"#fff\\"><circle cx=\\"5\\" cy=\\"4\\" r=\\"1\\"/><circle cx=\\"11\\" cy=\\"4\\" r=\\"1\\"/><circle cx=\\"17\\" cy=\\"4\\" r=\\"1\\"/><circle cx=\\"8\\" cy=\\"8\\" r=\\"1\\"/><circle cx=\\"14\\" cy=\\"8\\" r=\\"1\\"/><circle cx=\\"20\\" cy=\\"8\\" r=\\"1\\"/><circle cx=\\"5\\" cy=\\"12\\" r=\\"1\\"/><circle cx=\\"11\\" cy=\\"12\\" r=\\"1\\"/><circle cx=\\"17\\" cy=\\"12\\" r=\\"1\\"/><circle cx=\\"8\\" cy=\\"16\\" r=\\"1\\"/><circle cx=\\"14\\" cy=\\"16\\" r=\\"1\\"/><circle cx=\\"20\\" cy=\\"16\\" r=\\"1\\"/></g></svg>",
 "Royaume-Uni": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#012169\\"/><path d=\\"M0,0 L60,40 M60,0 L0,40\\" stroke=\\"#fff\\" stroke-width=\\"8\\"/><path d=\\"M0,0 L60,40 M60,0 L0,40\\" stroke=\\"#C8102E\\" stroke-width=\\"3.5\\"/><rect x=\\"24\\" width=\\"12\\" height=\\"40\\" fill=\\"#fff\\"/><rect y=\\"14\\" width=\\"60\\" height=\\"12\\" fill=\\"#fff\\"/><rect x=\\"26\\" width=\\"8\\" height=\\"40\\" fill=\\"#C8102E\\"/><rect y=\\"16\\" width=\\"60\\" height=\\"8\\" fill=\\"#C8102E\\"/></svg>",
 "Corée du Sud": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#fff\\"/><circle cx=\\"30\\" cy=\\"20\\" r=\\"10\\" fill=\\"#0047A0\\"/><path d=\\"M20,20 A10,10 0 0 0 40,20 Z\\" fill=\\"#CD2E3A\\"/></svg>",
 "Nouvelle-Zélande": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#00247D\\"/><g transform=\\"scale(0.5)\\"><path d=\\"M0,0 L60,40 M60,0 L0,40\\" stroke=\\"#fff\\" stroke-width=\\"7\\"/><path d=\\"M0,0 L60,40 M60,0 L0,40\\" stroke=\\"#C8102E\\" stroke-width=\\"3\\"/><rect x=\\"24\\" width=\\"12\\" height=\\"40\\" fill=\\"#fff\\"/><rect y=\\"14\\" width=\\"60\\" height=\\"12\\" fill=\\"#fff\\"/><rect x=\\"26\\" width=\\"8\\" height=\\"40\\" fill=\\"#C8102E\\"/><rect y=\\"16\\" width=\\"60\\" height=\\"8\\" fill=\\"#C8102E\\"/></g><g fill=\\"#C8102E\\" stroke=\\"#fff\\" stroke-width=\\".6\\"><circle cx=\\"48\\" cy=\\"10\\" r=\\"2\\"/><circle cx=\\"53\\" cy=\\"21\\" r=\\"2\\"/><circle cx=\\"45\\" cy=\\"31\\" r=\\"2\\"/><circle cx=\\"41\\" cy=\\"20\\" r=\\"1.6\\"/></g></svg>",
 "Australie": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#012169\\"/><svg width=\\"30\\" height=\\"20\\" viewBox=\\"0 0 60 40\\"><path d=\\"M0,0 L60,40 M60,0 L0,40\\" stroke=\\"#fff\\" stroke-width=\\"7\\"/><path d=\\"M0,0 L60,40 M60,0 L0,40\\" stroke=\\"#C8102E\\" stroke-width=\\"3\\"/><rect x=\\"24\\" width=\\"12\\" height=\\"40\\" fill=\\"#fff\\"/><rect y=\\"14\\" width=\\"60\\" height=\\"12\\" fill=\\"#fff\\"/><rect x=\\"26\\" width=\\"8\\" height=\\"40\\" fill=\\"#C8102E\\"/><rect y=\\"16\\" width=\\"60\\" height=\\"8\\" fill=\\"#C8102E\\"/></svg><g fill=\\"#fff\\"><polygon points=\\"15.00,24.00 16.16,27.60 19.69,26.26 17.60,29.41 20.85,31.34 17.08,31.66 17.60,35.41 15.00,32.67 12.40,35.41 12.92,31.66 9.15,31.34 12.40,29.41 10.31,26.26 13.84,27.60\\"/><polygon points=\\"45.00,3.81 45.55,5.52 47.24,4.89 46.24,6.39 47.79,7.31 45.99,7.46 46.24,9.25 45.00,7.94 43.76,9.25 44.01,7.46 42.21,7.31 43.76,6.39 42.76,4.89 44.45,5.52\\"/><polygon points=\\"45.00,30.47 45.55,32.18 47.24,31.55 46.24,33.05 47.79,33.97 45.99,34.12 46.24,35.91 45.00,34.60 43.76,35.91 44.01,34.12 42.21,33.97 43.76,33.05 42.76,31.55 44.45,32.18\\"/><polygon points=\\"37.50,14.64 38.05,16.35 39.74,15.72 38.74,17.22 40.29,18.14 38.49,18.29 38.74,20.08 37.50,18.77 36.26,20.08 36.51,18.29 34.71,18.14 36.26,17.22 35.26,15.72 36.95,16.35\\"/><polygon points=\\"51.67,11.97 52.22,13.68 53.91,13.05 52.91,14.55 54.46,15.47 52.66,15.62 52.91,17.41 51.67,16.10 50.43,17.41 50.68,15.62 48.88,15.47 50.43,14.55 49.43,13.05 51.12,13.68\\"/><polygon points=\\"48.00,20.00 48.44,21.07 49.59,21.15 48.71,21.90 48.98,23.02 48.00,22.41 47.02,23.02 47.29,21.90 46.41,21.15 47.56,21.07\\"/></g></svg>",
 "Italie": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"20\\" height=\\"40\\" fill=\\"#009246\\"/><rect x=\\"20\\" width=\\"20\\" height=\\"40\\" fill=\\"#fff\\"/><rect x=\\"40\\" width=\\"20\\" height=\\"40\\" fill=\\"#CE2B37\\"/></svg>",
 "Belgique": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"20\\" height=\\"40\\" fill=\\"#000\\"/><rect x=\\"20\\" width=\\"20\\" height=\\"40\\" fill=\\"#FDDA24\\"/><rect x=\\"40\\" width=\\"20\\" height=\\"40\\" fill=\\"#EF3340\\"/></svg>",
 "Allemagne": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#DD0000\\"/><rect width=\\"60\\" height=\\"13.34\\" fill=\\"#000\\"/><rect y=\\"26.66\\" width=\\"60\\" height=\\"13.34\\" fill=\\"#FFCE00\\"/></svg>",
 "Yougoslavie": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#fff\\"/><rect width=\\"60\\" height=\\"13.34\\" fill=\\"#0C4076\\"/><rect y=\\"26.66\\" width=\\"60\\" height=\\"13.34\\" fill=\\"#C6363C\\"/></svg>",
 "Suède": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#006AA7\\"/><rect x=\\"18\\" width=\\"8\\" height=\\"40\\" fill=\\"#FECC02\\"/><rect y=\\"16\\" width=\\"60\\" height=\\"8\\" fill=\\"#FECC02\\"/></svg>",
 "Argentine": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#fff\\"/><rect width=\\"60\\" height=\\"13.34\\" fill=\\"#74ACDF\\"/><rect y=\\"26.66\\" width=\\"60\\" height=\\"13.34\\" fill=\\"#74ACDF\\"/><g fill=\\"#F6B40E\\" stroke=\\"#85340A\\" stroke-width=\\".3\\"><polygon points=\\"30,13.8 30.75,16.23 32.37,14.27 32.14,16.8 34.38,15.62 33.2,17.86 35.73,17.63 33.77,19.25 36.2,20 33.77,20.75 35.73,22.37 33.2,22.14 34.38,24.38 32.14,23.2 32.37,25.73 30.75,23.77 30,26.2 29.25,23.77 27.63,25.73 27.86,23.2 25.62,24.38 26.8,22.14 24.27,22.37 26.23,20.75 23.8,20 26.23,19.25 24.27,17.63 26.8,17.86 25.62,15.62 27.86,16.8 27.63,14.27 29.25,16.23\\"/><circle cx=\\"30\\" cy=\\"20\\" r=\\"3.3\\"/></g></svg>",
 "Brésil": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#009C3B\\"/><polygon points=\\"6,20 30,4 54,20 30,36\\" fill=\\"#FFDF00\\"/><clipPath id=\\"zf-br\\"><circle cx=\\"30\\" cy=\\"20\\" r=\\"8.8\\"/></clipPath><circle cx=\\"30\\" cy=\\"20\\" r=\\"8.8\\" fill=\\"#002776\\"/><g clip-path=\\"url(#zf-br)\\"><circle cx=\\"27\\" cy=\\"44\\" r=\\"25\\" fill=\\"none\\" stroke=\\"#fff\\" stroke-width=\\"2.2\\"/><g fill=\\"#fff\\"><circle cx=\\"27\\" cy=\\"23\\" r=\\".55\\"/><circle cx=\\"30\\" cy=\\"25.5\\" r=\\".55\\"/><circle cx=\\"33\\" cy=\\"23.5\\" r=\\".55\\"/><circle cx=\\"31.5\\" cy=\\"27.5\\" r=\\".55\\"/><circle cx=\\"26\\" cy=\\"26\\" r=\\".55\\"/><circle cx=\\"34.5\\" cy=\\"26.5\\" r=\\".55\\"/><circle cx=\\"29\\" cy=\\"21.6\\" r=\\".55\\"/></g></g></svg>",
 "URSS": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#CC0000\\"/><polygon points=\\"10,1.6 10.58,3.4 12.47,3.4 10.94,4.51 11.53,6.3 10,5.19 8.47,6.3 9.06,4.51 7.53,3.4 9.42,3.4\\" fill=\\"none\\" stroke=\\"#FFD900\\" stroke-width=\\".6\\" stroke-linejoin=\\"round\\"/><g fill=\\"#FFD900\\" transform=\\"translate(5.5 8) scale(.095)\\"><path d=\\"M31,12 A38,38 0 1,1 23,72 L28,66 A30,30 0 1,0 31,12 Z\\"/><path d=\\"M23,72 L12,86\\" stroke=\\"#FFD900\\" stroke-width=\\"8\\" stroke-linecap=\\"round\\"/><path d=\\"M82,84 L36,38\\" stroke=\\"#FFD900\\" stroke-width=\\"8\\" stroke-linecap=\\"round\\"/><polygon points=\\"46.1,24.9 39.1,17.9 17.9,39.1 24.9,46.1\\"/></g></svg>",
 "Hong Kong": "<svg viewBox=\\"0 0 60 40\\"><rect width=\\"60\\" height=\\"40\\" fill=\\"#DE2910\\"/><g transform=\\"translate(30 20)\\"><g transform=\\"rotate(0)\\"><path d=\\"M0,0 C-6,-2 -8,-10 -2,-13 C1,-11 3,-6 0,0 Z\\" fill=\\"#fff\\"/><polygon points=\\"-2.6,-8.85 -2.32,-7.99 -1.41,-7.99 -2.15,-7.45 -1.87,-6.59 -2.6,-7.12 -3.33,-6.59 -3.05,-7.45 -3.79,-7.99 -2.88,-7.99\\" fill=\\"#DE2910\\"/><path d=\\"M0,0 Q-2,-4 -2.6,-7.6\\" stroke=\\"#DE2910\\" stroke-width=\\".35\\" fill=\\"none\\"/></g><g transform=\\"rotate(72)\\"><path d=\\"M0,0 C-6,-2 -8,-10 -2,-13 C1,-11 3,-6 0,0 Z\\" fill=\\"#fff\\"/><polygon points=\\"-2.6,-8.85 -2.32,-7.99 -1.41,-7.99 -2.15,-7.45 -1.87,-6.59 -2.6,-7.12 -3.33,-6.59 -3.05,-7.45 -3.79,-7.99 -2.88,-7.99\\" fill=\\"#DE2910\\"/><path d=\\"M0,0 Q-2,-4 -2.6,-7.6\\" stroke=\\"#DE2910\\" stroke-width=\\".35\\" fill=\\"none\\"/></g><g transform=\\"rotate(144)\\"><path d=\\"M0,0 C-6,-2 -8,-10 -2,-13 C1,-11 3,-6 0,0 Z\\" fill=\\"#fff\\"/><polygon points=\\"-2.6,-8.85 -2.32,-7.99 -1.41,-7.99 -2.15,-7.45 -1.87,-6.59 -2.6,-7.12 -3.33,-6.59 -3.05,-7.45 -3.79,-7.99 -2.88,-7.99\\" fill=\\"#DE2910\\"/><path d=\\"M0,0 Q-2,-4 -2.6,-7.6\\" stroke=\\"#DE2910\\" stroke-width=\\".35\\" fill=\\"none\\"/></g><g transform=\\"rotate(216)\\"><path d=\\"M0,0 C-6,-2 -8,-10 -2,-13 C1,-11 3,-6 0,0 Z\\" fill=\\"#fff\\"/><polygon points=\\"-2.6,-8.85 -2.32,-7.99 -1.41,-7.99 -2.15,-7.45 -1.87,-6.59 -2.6,-7.12 -3.33,-6.59 -3.05,-7.45 -3.79,-7.99 -2.88,-7.99\\" fill=\\"#DE2910\\"/><path d=\\"M0,0 Q-2,-4 -2.6,-7.6\\" stroke=\\"#DE2910\\" stroke-width=\\".35\\" fill=\\"none\\"/></g><g transform=\\"rotate(288)\\"><path d=\\"M0,0 C-6,-2 -8,-10 -2,-13 C1,-11 3,-6 0,0 Z\\" fill=\\"#fff\\"/><polygon points=\\"-2.6,-8.85 -2.32,-7.99 -1.41,-7.99 -2.15,-7.45 -1.87,-6.59 -2.6,-7.12 -3.33,-6.59 -3.05,-7.45 -3.79,-7.99 -2.88,-7.99\\" fill=\\"#DE2910\\"/><path d=\\"M0,0 Q-2,-4 -2.6,-7.6\\" stroke=\\"#DE2910\\" stroke-width=\\".35\\" fill=\\"none\\"/></g></g></svg>"
}
`,Br=JSON.parse(iee),lee=JSON.parse(aee),uee=JSON.parse(cee);function lT(e){return lee[e]??null}function fee(e){return uee[e]??null}function x0(e){return e!==""&&e!=="—"}function dee(e){return x0(e)?e.split(" et "):[]}const P6={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function hee(e,t){return P6[e.kind]===P6[t.kind]}function T6(e,t){return Qn(e.title)===t||e.accepted.some(n=>Qn(n)===t)}function pee(e,t,n){return ZZ(e.title,e.accepted,t)?T6(e,t)?!0:!n.some(o=>o!==e&&T6(o,t)):!1}function Sc(e,t){L(e).addEventListener("click",()=>{K.active||t()})}const $p=new Set;function uT(e){return $p.add(e),()=>$p.delete(e)}function Sle(e){for(const t of $p)e?t.figer():t.rendre()}function Ple(){for(const e of[...$p])e.ecouler()}function zd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}K.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return uT({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const qg=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],mee=["1","2","3","4","5","6","7","8","9","0"],gee=["W","X","C","V","B","N","'","-"],m3="⌫",D6="123",yee="ABC";function bee(e,t){return t===m3?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function jc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===m3&&n.setAttribute("aria-label","Effacer"),n}function Bh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function fT(e,t){const n=Bh(qg[0].map(c=>jc(c))),o=jc(D6,"large");e.append(n,Bh(qg[1].map(c=>jc(c))),Bh([...gee.map(c=>jc(c)),jc(m3,"large")]),Bh([o,jc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?mee:qg[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?yee:D6};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=bee(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(gd),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const xee="(orientation: landscape) and (max-height: 500px)",zr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},dT=42,vee=24,Fl=e=>Math.min(1,Math.max(0,e)),rx=e=>e*e*(3-2*e),hT=e=>1-(1-e)**3;function Pa(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function pT(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function mT(){return matchMedia(xee).matches}function Mee(e,t,n,o=zr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Fl((e-t*s)/r)}function wee(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,dT-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function gT(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function yT(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function g3(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function Aee(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function bT(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/zr.duree):Math.max(n,t-c/zr.retour)},i=ea({step(){return s(1e3/fo),t!==n},draw:r}),a=c=>{n=c,pT()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){mT()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*zr.retour):0,pas(c){s(c),r()}}}function Cee(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Pa(e,s,1)*t,y:Pa(e,s,2)*n,rayon:n*.5+Pa(e,s,4)*n*.45,retard:Pa(e,s,3)*.32}))}function kee(e,t){const{style:n}=e.el;if(t<=0){xT(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-rx(Fl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(zr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),g3(n);return}n.filter=`blur(${(rx(Fl(t*1.7))*zr.flou).toFixed(2)}px)`,yT(n,gT(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*hT(Fl((t-o.retard)/.62))}))))}function xT(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),g3(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function vT(e,t){let n=[];return bT({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=wee(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:Cee(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>kee(r,Mee(o,s,n.length)))},rendre(){for(const o of n)xT(o),o.eau.remove();n=[]}})}function Lee(e,t,n=vee){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+Pa(f,d,7)*.4)*a,p=r+(f+.3+Pa(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function Eee(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function See(e,t){let n=null,o=[];return bT({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=Lee(r,Eee(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,dT-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+Pa(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-zr.ecart);n.style.opacity=(1-rx(Fl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(zr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),yT(n.style,gT(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*hT(Fl((r-i.d*zr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),g3(n.style),delete n.dataset.eau),n=null,o=[]}})}const Ip=new WeakMap;function MT(e){const t=Ip.get(e);t!==void 0&&clearTimeout(t),Ip.delete(e)}function wT(e){MT(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function x2(e,t=!1){MT(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!mT()||pT()){e.classList.remove("part"),ae(e);return}e.classList.add("part"),Ip.set(e,setTimeout(()=>{Ip.delete(e),e.classList.remove("part"),ae(e)},zr.listePart))}const Pee={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function Tee(e,t,n,o=Math.random){const r=Pee,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const b=c(g,y,l);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-l.h-r.marge;b+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,b,l.w,l.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,l.w,l.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const Fh=2e4,AT=45e3,R6=4e3,B6=.45,Dee=2400,Ree=2600,Bee=3800,Fee=2e3,$ee=2400,Iee=[0,.2,.4,.55,.7];let v2=!1,fa=[],Ar=null,Y0=0,bs=0,lo=!1,X0=0,is=0,K0=3,_p=0,ar=!1,Ur=0,qp=!0,y3=0,Ze=!1,wi=[],Op=0,oi=0,sx=[],M2=[],Wf=0,ri=[];const Up=new Set,cc=vT(()=>L("stage"),()=>ri.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function _ee(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function qee(){const e=Ze?Iee[Math.min(4,Math.max(0,K.level-1))]:Math.min(1,y3/8);return{cap:B6-(B6-.2)*e,start:R6+(8e3-R6)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function Oee(){if(Ze){const t=Br.filter(n=>n.tier===K.level);return P1("pixele",t.length?t:Br,n=>n.title)}fa.length||(fa=nn(Br.map((t,n)=>n)));let e=fa.pop();return Ar&&Br[e].title===Ar.title&&fa.length&&(fa.unshift(e),e=fa.pop()),Br[e]}function Uee(e){const t=L("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=Tee(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const Nee=/[a-z0-9\u00c0-\u024f]/i;function CT(e){return Nee.test(e)}function Qee(e){const t=[...e].map(CT),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=nn(n.filter(i=>!o(i)));return r.concat(s)}function jee(e,t){return t>0&&e>=t?1:0}function Gee(e){sx=[...e].map(n=>({ch:n,letter:CT(n)})),M2=Qee(e),Wf=0;const t=L("amask");t.style.setProperty("--mask-n",String(sx.length)),t.classList.remove("rate")}function ix(){const e=new Set(M2.slice(0,Wf)),t=L("amask");ae(t),sx.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function zee(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),Up.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);Up.add(a)})}function kT(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function b3(){for(const e of Up)clearInterval(e);Up.clear()}function Vee(e){const t=document.createElement("span");t.className="flag";const n=fee(e);return n?(t.innerHTML=n,t):(cT().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function Jee(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=lT(e.val)??"";else if(e.kind==="pays")t.append(...dee(e.val).map(Vee),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?iT(n):n}return t}function Z0(){Ar=Oee();const e=Ar;cancelAnimationFrame(bs),lo=!0,L("result").textContent="",L("result").className="result";const t=L("answer");t.value="",t.disabled=!1,L("go").disabled=!1,L("go").textContent="Valider",lc(),cc.oublier(),t.focus(),Gee(e.title),ix();const n=eee(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(x0),r=[];n.forEach((y,b)=>{const M=n.length>1?Dee*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:Ree}),x0(e.year)&&r.push({kind:"year",val:e.year,at:Bee}),x0(e.studio)&&r.push({kind:"studio",val:e.studio,at:Fee}),lT(e.title)&&r.push({kind:"motif",val:e.title,at:$ee}),x0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Fh-6e3,a=nn(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),b3();const c=L("stage");ae(c),ri=[{kind:"categorie",val:iT(e.kind),at:0},...a].map(y=>{const b=Jee(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),Uee(ri);const f=qee(),d=Ze?0:Math.floor(M2.length*f.cap);let h=!1;Y0=performance.now();let p=0,m=Y0;const g=y=>{if(oi){m=y,bs=requestAnimationFrame(g);return}const b=y-Y0,M=Math.min(1,b/Fh),x=cc.enCours();x||(p+=y-m),m=y;let A=0;Ze?A=LT(y):L("timebar").style.width=`${100-M*100}%`;const w=L("score").parentElement;if(aT(w,lo&&(Ze?A:M)>.82&&is>=2),!x)if(b>=Fh-f.finalWin){if(!h){h=!0;for(const k of ri)k.shown=!0,k.gone=!1,k.el.classList.add("in"),k.kind==="year"&&kT(k.el,k.val)}}else for(const k of ri)!k.shown&&p>=k.at&&(k.shown=!0,k.el.classList.add("in"),k.hideAt=p+_ee(k.kind)*f.flashMul,k.kind==="year"&&zee(k.el,k.val)),k.shown&&!k.gone&&p>=k.hideAt&&(k.gone=!0,k.el.classList.remove("in"));const C=p-f.start,E=Ze?jee(ri.filter(k=>k.shown).length,ri.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(Fh-f.start))));if(E>Wf&&(Wf=E,ix()),Ze?A>=1:M>=1){su(!1);return}lo&&(bs=requestAnimationFrame(g))};bs=requestAnimationFrame(g)}function LT(e){const t=Math.min(1,(e-Op)/AT);return L("timebar").style.width=`${100-t*100}%`,K.showTime(1-t),t}function ET(e){!oi&&LT(e)>=1||(bs=requestAnimationFrame(ET))}function F6(){if(Ur=0,Ze&&K.ecoule){ar=!0,L("go").disabled=!0,lx();return}Z0()}function su(e){if(!Ar)return;const t=Ar;lo=!1,cancelAnimationFrame(bs);const n=e&&cc.enCours();lc(e);const o=e?0:cc.retourRestant();K.signaler(e?"manche-gagnee":"manche-ratee",e?null:L("answer")),e&&(kt.reconnaitre("pixele",t.title),kt.mesurer("pixele",Math.round(performance.now()-Y0)));const r=L("score").parentElement;aT(r,!1);let s=!1;const i=L("answer");i.disabled=!0,e&&(i.value=""),L("go").disabled=e||Ze,e||(L("go").textContent="Suivant"),b3();for(const a of n?[]:ri)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&kT(a.el,a.val);if(Wf=M2.length,ix(),L("amask").classList.toggle("rate",!e),Ze||(L("timebar").style.width="0%"),e){is++;const c=100*(Ze?1:ra(is));X0+=c,y3++,is>_p&&(_p=is),Ec({scoreEl:L("score"),scoreValue:X0,gain:c,host:r,combo:is,perfect:!0}),L("result").className="result bad",ae(L("result")),Ze&&(wi.push(!0),cx(),Cs(wi)&&(ar=!0,L("go").disabled=!0,lx())),ar||(Ur=setTimeout(F6,o+Jl))}else is=0,Lc(r),K0--,Ns("aLives",K0,Ze?Nt:3),L("result").className="result bad",ae(L("result")),Ze?(wi.push(!1),cx(),s=Cs(wi)||K.ecoule,s||(Ur=setTimeout(F6,o+Ds))):s=K0<=0;L("score").textContent=String(X0),L("streak").textContent=String(is),Ze&&!ar&&!s&&(bs=requestAnimationFrame(ET)),s&&(ar=!0,L("go").disabled=!0,Ur=setTimeout(()=>{Ur=0,lx()},o+Ds))}function ax(e){if(!lo||!Ar)return;const t=Qn(e);if(t){if(pee(Ar,t,Br)){su(!0);return}su(!1)}}let Ri=[],Ho=-1;function lc(e=!1){x2(L("sug")),Ri=[],Ho=-1,e||cc.fermer()}function ST(){const e=L("sug");ae(e),Ri.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Ho&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function Wee(){const e=Qn(L("answer").value),t=Ar;if(!lo||!t||e.length<1){lc();return}if(Ri=Br.filter(n=>hee(n,t)&&Qn(n.title).includes(e)).slice(0,6),!Ri.length){lc();return}Ho=-1,ST(),wT(L("sug")),cc.ouvrir()}function $6(e){const t=Ri[e];t&&(L("answer").value=t.title,lc(!0),ax(t.title))}function cx(){const e=D("aRemain");if(!e)return;if(!Ze){e.style.display="none";return}const t=gc(wi);e.textContent=yc(t),e.style.display="",K.showDiamonds(t)}function lx(){ar=!0,lo=!1,cancelAnimationFrame(bs),L("go").disabled=!0,L("answer").disabled=!0;const e=Ze&&!K.ecoule&&Cu(wi);Cc("aOver",e);const t=L("aOverSub");ae(t),Ze?(K.report(e),L("aOverScore").textContent=`${wi.filter(Boolean).length} / ${Zi}`,t.style.display="none"):(L("aOverScore").textContent=`Score ${X0}`,t.style.display="",t.append(`Série max ${_p}`)),Ze||L("aPlay").classList.add("aend"),L("aOver").classList.add("show")}function PT(){Ur&&clearTimeout(Ur),Ur=0}function TT(){PT(),Ze=K.active,wi=[],X0=0,is=0,y3=0,K0=Ze?Nt:3,_p=0,ar=!1,L("score").textContent="0",L("streak").textContent="0",Gd(L("score").parentElement,0),Ns("aLives",K0,Ze?Nt:3),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend"),L("go").disabled=!1,L("answer").disabled=!1,fa=[],lo=!1,L("result").textContent="",L("result").className="result",cx()}function ux(){v2=!0,TT(),qp=!1,L("aIntro").classList.remove("show"),L("aPlay").style.display="",Op=performance.now(),Z0()}function Hee(){v2=!0,qp=!0,TT(),L("aPlay").style.display="none",L("aIntro").classList.add("show")}function Yee(){PT(),v2=!1,lo=!1,cancelAnimationFrame(bs),b3(),lc(),x2(L("sug"),!0),cc.oublier(),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend")}let I6=!1;function Xee(){if(I6)return;I6=!0;const e=L("answer");e.addEventListener("input",Wee),fT(L("aClavier"),e),L("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&$6(Number(n.dataset.i))}),L("go").addEventListener("click",()=>{ar||qp||Ur||(lo?e.value.trim()?ax(e.value):su(!1):Z0())}),L("aGoBtn").addEventListener("click",ux),Sc("aOverAgain",ux),Lr(t=>{if(!v2)return!1;if(Ur)return t.key==="Enter";if(ar)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(qp)return!1;const n=L("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Ho+=t.key==="ArrowDown"?1:-1,Ho<0&&(Ho=Ri.length-1),Ho>=Ri.length&&(Ho=0),e.value=Ri[Ho].title,ST(),!0):t.key==="Escape"?(lc(),!0):t.key!=="Enter"?!1:n&&Ho>=0?(t.preventDefault(),$6(Ho),!0):lo?(e.value.trim()?ax(e.value):Z0(),!0):(Z0(),!0)},{section:"game",allowWhileTyping:!0})}function Kee(){ar||!lo||!Ar||su(!1)}function Zee(){ar||!lo||!Ar||su(!0)}uT({figer(){Ze&&!oi&&(oi=performance.now())},rendre(){if(!oi)return;const e=performance.now()-oi;oi=0,Y0+=e,Op+=e},ecouler(){if(!Ze)return;oi=0,Op=performance.now()-AT-1}});const ete={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:Hee,stop:Yee,begin:ux,passer:Kee,reussir:Zee},Vd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],tte=Vd.length,x3=3,DT=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],fx=DT.length,nte=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],_6={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},ote=4e4;let v0=0,Ta=1,Np=x3,wa=0,gt=!1,Ai=[],gr=2,ui=2,ja=[],$s=[],cr=0,yt="idle",RT=0;const Qp=new Set;function v3(e,t){const n=setTimeout(()=>{Qp.delete(n),e()},t);Qp.add(n)}function Bu(){for(const e of Qp)clearTimeout(e);Qp.clear()}const w2=zd({fillId:"mtimeFill",duration:ote,onExpire:()=>{!gt||yt==="over"||px(!1)}}),BT=e=>DT[Math.min(e,fx)-1];function rte(e){const t=BT(e)[2];return e<=fx?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-fx)))}const q6=e=>25*e;function ste(e){const t=K.level,n=nte[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function ite(e){return dd([...Array(Vd.length).keys()]).slice(0,e)}const Og=e=>`var(${Vd[e].jeton})`;function dx(){const e=L("mhud");ae(e);const t=gc(Ai);if(gt){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=yc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Ns("mLives",Np,gt?Nt:x3),gt&&K.showDiamonds(t)}function ate(){const e=L("mgrid");ae(e),e.style.gridTemplateColumns=`repeat(${ui},1fr)`,e.style.width=_6[ui]??_6[4];for(let t=0;t<gr;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{yt==="recall"&&(cr=t,Wi())}),e.appendChild(n)}}function Wi(){Array.from(L("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),yt==="observe"){t.style.backgroundColor=Og(ja[n]);return}if(yt==="reveal"){t.style.backgroundColor=Og(ja[n]),$s[n]===ja[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=$s[n];t.style.backgroundColor=r>=0?Og(r):"transparent",yt==="recall"&&n===cr&&t.classList.add("m-cur")})}function cte(){const e=L("mswatches");ae(e),Vd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>IT(n)),e.appendChild(o)})}function FT(e){for(const t of uo("#mswatches button"))t.disabled=e}function hx(){Bu();const e=gt?ste(Math.min(Ai.length,2)):BT(Ta);gr=Math.min(e[0],tte),ui=e[1],ja=ite(gr),$s=new Array(gr).fill(-1),cr=0,yt="idle",ate(),dx(),Wi(),L("mrecall").classList.add("hidden"),L("mresult").classList.remove("show"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner")),v3($T,950)}function $T(){if(L("mstartBtn").classList.add("hidden"),yt="observe",RT=performance.now(),Wi(),ae(L("mbanner")),gt){const e=L("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}v3(A2,rte(Ta))}function O6(){yt==="observe"&&(L("mstartBtn").classList.add("hidden"),A2())}function A2(){yt="recall",$s=new Array(gr).fill(-1),cr=0,L("mrecall").classList.remove("hidden"),L("mvalidBtn").disabled=!1,FT(!1),ae(L("mbanner")),Wi()}function IT(e){yt==="recall"&&($s[cr]=e,cr=Math.min(gr-1,cr+1),Wi())}function jp(){if(yt!=="recall")return;yt="reveal",L("mvalidBtn").disabled=!0,FT(!0);let e=0;for(let r=0;r<gr;r++)$s[r]===ja[r]&&e++;Wi();const t=e===gr;t&&kt.mesurer("memoire",Math.round(performance.now()-RT));const n=ja.findIndex((r,s)=>$s[s]!==r);K.signaler(t?"manche-gagnee":"manche-ratee",t?null:L("mgrid").children[n]??null);const o=L("mhud");if(t){v0++;const r=q6(Ta)*e*(gt?1:ra(v0));wa+=r,L("mtotal").textContent=String(wa),Ec({scoreEl:L("mtotal"),scoreValue:wa,gain:r,host:o,combo:v0,perfect:!0})}else v0=0,wa+=q6(Ta)*e,L("mtotal").textContent=String(wa),Lc(o),Np--,dx();if(gt&&(Ai.push(t),dx()),!t){const r=L("mbanner");ae(r);const s=document.createElement("b");s.textContent=`${e}/${gr}`,r.append(s," cases")}gt&&Cs(Ai)&&w2.pause(),v3(()=>{if(gt){if(Cs(Ai)){px(Cu(Ai));return}Ta++,hx();return}if(Np<=0){px(!1);return}t&&Ta++,hx()},t?Jl:Ds)}function px(e){Bu(),w2.stop(),yt="over",gt||(L("mrecall").classList.add("hidden"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner"))),Cc("mresult",e),gt?(K.report(e),L("mgain").textContent=`${Ai.filter(Boolean).length} / ${Zi}`):L("mgain").textContent=`Total ${wa} points`,L("mroundName").textContent="",gt||L("mPlay").classList.add("mend"),L("mresult").classList.add("show")}function _T(){Bu(),gt=K.active,Ai=[],Ta=gt?5:1,Np=gt?Nt:x3,wa=0,v0=0,Gd(L("mhud"),0),L("mtotal").textContent="0",L("mPlay").classList.remove("mend"),L("mPlay").classList.toggle("mdefi",gt),L("mresult").classList.remove("show"),cte(),L("mswatches").classList.remove("hidden"),hx(),w2.start(gt)}function lte(){L("mPlay").style.display="none",L("mTotalWrap").style.display="none",L("mIntro").classList.add("show")}function ute(){Bu(),w2.stop(),yt="idle",L("mrecall").classList.add("hidden");const e=L("mswatches");e.classList.add("hidden"),ae(e),L("mresult").classList.remove("show"),L("mPlay").classList.remove("mend")}function qT(){L("mIntro").classList.remove("show"),L("mPlay").style.display="",_T()}let U6=!1;function fte(){U6||(U6=!0,L("mstartBtn").addEventListener("click",()=>{gt?O6():$T()}),L("mvalidBtn").addEventListener("click",jp),Sc("mnextBtn",_T),L("mGoBtn").addEventListener("click",qT),Lr(e=>{if(gt&&yt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),O6(),!0;if(yt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(gr/ui);let o=Math.floor(cr/ui),r=cr%ui;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(ui-1,r+1));const s=o*ui+r;return s<gr&&(cr=s),Wi(),!0}if(t==="Enter")return e.preventDefault(),jp(),!0;if(t==="Backspace")return e.preventDefault(),$s[cr]=-1,Wi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Vd.length&&(e.preventDefault(),IT(n-1)),!0}return!1},{section:"memoire"}))}function dte(){!gt||yt==="over"||yt==="reveal"||(Bu(),L("mstartBtn").classList.add("hidden"),yt!=="recall"&&A2(),jp())}function hte(){!gt||yt==="over"||yt==="reveal"||(Bu(),L("mstartBtn").classList.add("hidden"),yt!=="recall"&&A2(),$s=[...ja],jp())}const pte={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:lte,stop:ute,begin:qT,passer:dte,reussir:hte};let Ug=null;function OT(){return Ug??=ev(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Ug=null,e}),Ug}function mte(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const gte=1.5,yte=1.04;function bte(e){const[t,n,o,r]=e,s=M3(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function M3(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*gte,Math.max(t,n)*yte)}const xte=.1,vte=.1,N6=new WeakMap;function UT(e){let t=N6.get(e);return t||(t=Mte(e.d),N6.set(e,t)),t}function Mte(e){const t=wte(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*xte),r=Q6(o.map(c=>c.boite)),s=kte(r),i=M3(r)*vte,a=t.filter(c=>o.includes(c)||Lte(c.boite,s)||Ete(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:Q6(a.map(c=>c.boite))}}function wte(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:Cte(f),aire:Ate(f)})}return t}function Ate(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function Cte(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function Q6(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function kte(e){const[t,n,o,r]=e,s=M3(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function Lte(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function Ete(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const NT=["contour","drapeau","capitale"],QT=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),Ste=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function Pte(e){return NT.filter(t=>!(t==="capitale"&&QT.has(e.fr))&&!(t==="drapeau"&&Ste.has(e.fr)))}function Tte(){const e=new URLSearchParams(location.search).get("forme");return NT.find(t=>t===e)??null}function Dte(e,t=qe){const n=Pte(e),o=Tte();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function Rte(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return QT.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const j6=2,Bte=4;function Fte(e,t,n){const o=Qn(e);if(!o)return null;const r=t.find(c=>Qn(c.fr)===o);if(r)return r;if(o.length<Bte)return null;const s=c=>ox(o,Qn(c.fr));if(n&&s(n)<=j6)return n;let i=null,a=j6+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const w3=[1e3,750,500,300,150],$te=45e3,G6="http://www.w3.org/2000/svg";let M0=0,xn=null,Ms=0,Mn=!1,iu=0,ef=0,A3=[],z6=null,au=3,Da=0,$o=!1,Ie=!1,uc=[],Yr=!1,jT=0,So=[],Gp=new Map,GT={},mx=0;const zp=new Set;function Vp(e,t){const n=setTimeout(()=>{zp.delete(n),e()},t);zp.add(n)}function zT(){for(const e of zp)clearTimeout(e);zp.clear()}const C3=zd({fillId:"ctimeFill",duration:$te,onExpire:()=>Ite()});function Ite(){!Ie||$o||!xn||(Mn=!0,$o=!0,L("canswer").disabled=!0,L("cgo").disabled=!0,Hi(),k3(xn.fr,!0,!0),Lc(xr("#carte .g-hud")),Vp(()=>{Yr||k2()},Ds))}function gx(){return xr("#carte .g-hud")}function C2(){L("cHudTotal").textContent=String(iu),L("ctotal").textContent=String(iu),Ns("cLives",au,Ie?Nt:3)}function VT(){const e=D("cRemain");if(!e)return;if(!Ie){e.style.display="none",e.textContent="";return}const t=gc(uc);e.textContent=yc(t),e.style.display="block",K.showDiamonds(t)}function _te(e){return Fte(e,So,xn)}function k3(e,t,n=!1){const o=L("cmask");ae(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let hs=[],Yo=-1,JT=null;const Jd=See(()=>L("cshape").querySelector("svg"),()=>JT),Wd=vT(()=>L("cshape"),()=>Array.from(L("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Hi(e=!1){x2(L("csug")),hs=[],Yo=-1,!e&&(Jd.fermer(),Wd.fermer())}function WT(){const e=L("csug");ae(e),hs.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Yo&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function qte(){const e=Qn(L("canswer").value);if(!Ie||Mn||e.length<1){Hi();return}if(hs=So.filter(t=>Qn(t.fr).includes(e)).slice(0,6),!hs.length){Hi();return}Yo=-1,WT(),wT(L("csug")),Jd.ouvrir(),Wd.ouvrir()}function n0(e){if(!Ie||Mn)return;const t=_te(e);t&&L3(t===xn)}function L3(e){Hi(e),Mn=!0;const t=L("canswer");t.disabled=!0,e&&(t.value=""),L("cgo").disabled=!0,e?Wp(!0,w3[Ms]):(au--,C2(),Wp(!1,0))}function Ote(){const e=Gp.get(K.level)??[];return P1("carte",e.length?e:So,t=>t.fr)}function HT(){const e=L("cstages");ae(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Ms&&(r.className="on"),e.appendChild(r)}const t=L("chint");ae(t);const n=document.createElement("b");n.textContent=String(w3[Ms]),t.append(n," pts en jeu")}function Ute(e){const t=A3[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),L("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function V6(e){const t=L("cchoices");ae(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>Vte(n,o)),t.appendChild(o)}}function Nte(){if(!xn)return;const e=xn;if(Ie){const o=Gp.get(e.tier)??[];let r=nn(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=nn(So.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}V6(nn([e,...r]));return}const t=Da<=6?4:Da<=9?5:6;let n;if(Da<=3)n=nn((Gp.get(e.tier)??[]).filter(o=>o!==e));else{let o=nn(So.filter(r=>r!==e&&r.cont===e.cont));if(Da>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(nn(So.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(nn(So.filter(o=>o!==e&&!n.includes(o))))),V6(nn([e,...n.slice(0,t-1)]))}function Qte(e){const t=UT(e),[n,o,r,s]=t.vb;JT=t.vb;let i;if(Ie)i=bte(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=L("cshape");ae(a);const c=document.createElementNS(G6,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(G6,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function jte(e){const t=L("cshape");ae(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(GT[e.fr]??"")}`,t.appendChild(n)}function Gte(e){const t=L("cshape");ae(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function zte(e,t){Jd.oublier(),Wd.oublier(),t==="drapeau"?jte(e):t==="capitale"?Gte(e):Qte(e)}function YT(){const e=L("cmoreBtn").parentElement;e&&(e.style.visibility=ef<A3.length?"":"hidden")}function Jp(){if(Mn=!1,Ms=0,ef=0,Da++,Ie)xn=Ote();else do xn=iF(So);while(So.length>1&&xn.fr===z6);const e=xn;z6=e.fr;const t=Dte(e);if(A3=Rte(e,t),zte(e,t),jT=performance.now(),ae(L("cclues")),HT(),Ie){k3(e.fr,!1),Hi(),ae(L("cchoices"));const o=L("canswer");o.value="",o.disabled=!1,L("cgo").disabled=!1,Vp(()=>{!Yr&&Ie&&!Mn&&o.focus()},60)}else Nte();L("cresult").classList.remove("show");const n=L("cmoreBtn").parentElement;n&&(n.style.display=""),YT(),L("cnextBtn").textContent="Suivant",C2()}function XT(){if(!(Ms>=4)){for(Ms++,HT();ef<Ms;)Ute(ef),ef++;YT()}}function Vte(e,t){if(!Mn){if(e===xn){Mn=!0,t.classList.add("right");for(const n of Array.from(L("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Wp(!0,w3[Ms]);return}t.classList.add("wrong"),t.disabled=!0,au--,C2(),au<=0||Ms>=4?(Mn=!0,Wp(!1,0)):XT()}}function Wp(e,t){if(!xn)return;const n=xn,o=e?0:Math.max(Jd.retourRestant(),Wd.retourRestant());if(K.signaler(e?"manche-gagnee":"manche-ratee"),e&&(kt.reconnaitre("carte",n.fr),kt.mesurer("carte",Math.round(performance.now()-jT))),!Ie&&!e){const i=L("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Ie&&k3(n.fr,!0,!e),!e&&!Ie)for(const i of Array.from(L("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Ie||(M0++,r=t*ra(M0)):M0=0,iu+=r,C2(),e?Ec({scoreEl:L("cHudTotal"),scoreValue:iu,gain:r,host:gx(),combo:Ie?0:M0,perfect:!0}):Lc(gx()),Ie){uc.push(e),VT(),$o=Cs(uc),Vp(()=>{Yr||($o?k2():Jp())},o+(e?Jl:Ds));return}if(e){Vp(()=>{Yr||Jp()},o+Jl);return}L("cverdict").textContent="raté",L("canswerName").textContent=n.fr,L("canswerName").classList.add(wN);const s=L("cgain");ae(s),s.className="pts",au<=0&&($o=!0,L("cnextBtn").textContent="Voir le score"),L("cresult").classList.add("show")}function k2(){C3.stop(),zT(),Ie||L("cresult").classList.remove("show");const e=Ie&&!K.ecoule&&Cu(uc);Cc("cOver",e),Ie?(K.report(e),L("cOverScore").textContent=`${uc.filter(Boolean).length} / ${Zi}`,ae(L("cOverSub"))):(L("cOverScore").textContent=`Total ${iu} points`,L("cOverSub").textContent=`${Da} pays affrontés`),L("cOver").classList.add("show")}function yx(){Ie=K.active,uc=[],Yr=!1,au=Ie?Nt:3,iu=0,Da=0,$o=!1,M0=0,L("cOver").classList.remove("show"),L("cPlay").classList.toggle("cdefi",Ie),L("cTotalWrap").style.display=Ie?"none":"",Hi();const e=L("canswer");e.value="",e.disabled=!1,L("cgo").disabled=!1,ae(L("cmask")),VT(),Gd(gx(),0),Jp(),C3.start(Ie)}function KT(){return Promise.all([OT(),cT()]).then(([e,t])=>{So.length||(So=e,Gp=mte(e),GT=t)})}function ZT(){if(L("cIntro").classList.remove("show"),L("cPlay").style.display="",L("cTotalWrap").style.display="",So.length){yx();return}const e=++mx;Ie=K.active,uc=[],xn=null,$o=!1,Yr=!1,Mn=!0,KT().then(()=>{e===mx&&!Yr&&!$o&&yx()},()=>{})}function Jte(){L("cPlay").style.display="none",L("cTotalWrap").style.display="none",L("cIntro").classList.add("show")}function Wte(){Mn=!0,Yr=!0,mx++,Hi(),x2(L("csug"),!0),Jd.oublier(),Wd.oublier(),C3.stop(),zT(),L("cOver").classList.remove("show"),L("cresult").classList.remove("show")}let J6=!1;function Hte(){if(J6)return;J6=!0;const e=L("canswer");e.addEventListener("input",qte),fT(L("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=L("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Yo+=t.key==="ArrowDown"?1:-1,Yo<0&&(Yo=hs.length-1),Yo>=hs.length&&(Yo=0),e.value=hs[Yo].fr,WT();return}if(t.key==="Escape"){Hi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Ie||Yr||Mn))){if(o&&Yo>=0){const r=hs[Yo];e.value=r.fr,n0(r.fr);return}n0(e.value)}},!0),L("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=hs[Number(n.dataset.i)];o&&(e.value=o.fr,n0(o.fr))}),L("cgo").addEventListener("click",()=>{Ie&&n0(e.value)}),L("cmoreBtn").addEventListener("click",()=>{Mn||XT()}),L("cnextBtn").addEventListener("click",()=>{$o?k2():Jp()}),Sc("cOverAgain",yx),L("cGoBtn").addEventListener("click",ZT),Lr(t=>t.key!=="Enter"?!1:L("cOver").classList.contains("show")?(t.preventDefault(),L("cOverAgain").click(),!0):!Ie||Yr||Mn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),n0(e.value),!0),{section:"carte",allowWhileTyping:!0})}function Yte(){if(!(!Ie||$o)){if(!xn){$o=!0,k2();return}Mn||L3(!1)}}function Xte(){!Ie||$o||!xn||Mn||L3(!0)}const Kte={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:Jte,stop:Wte,begin:ZT,passer:Yte,reussir:Xte},tf=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],eD=e=>`var(${e.jeton})`,tD=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];tD.map(e=>e.tries);const nD=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],Zte=75e3;let w0=0,Hp=0,Yp=0,Ot=3,Yi=5,Ga=6,bx=!1,Xp=[],lr=[],so=[],zn=!1,cu=0,L2=!1,Nn=0,Kp=3,Is=!1,qt=!1,za=!1;const W6=e=>qe()*e|0,E2=zd({fillId:"ktimeFill",duration:Zte,onExpire:()=>{!qt||Is||(zn=!0,za=!1,Is=!0,Lc(xr("#code .g-hud")),E3(),P3())}});function E3(){const e=D("kRemain");if(!e)return;if(!qt){e.style.display="none",e.textContent="";return}const t=gc(Is?[za]:[],1);e.textContent=yc(t),e.style.display="",K.showDiamonds(t)}function xx(){L("kHudTotal").textContent=String(cu),L("ktotal").textContent=String(cu);const e=D("kHudTotalWrap"),t=D("kLives");if(qt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Ns("kLives",Kp,3)}function ene(){if(bx)return Array.from({length:Ot},()=>W6(Yi));const e=Array.from({length:Yi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=W6(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Ot)}function tne(e){let t=0;const n=new Array(tf.length).fill(0),o=new Array(tf.length).fill(0);for(let s=0;s<Ot;s++)e[s]===Xp[s]?t++:(n[Xp[s]]++,o[e[s]]++);let r=0;for(let s=0;s<tf.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function Hf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=tf[e];n.style.backgroundColor=eD(o),n.setAttribute("aria-label",o.name)}return n}function nne(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Ot;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function one(){return Ot<=3?38:Ot===4?36:Ot===5?34:30}function rne(){return Ot<=4?10:9}function H6(e){for(let t=0;t<Ot;t++){const n=so[t],o=n!=null?Hf(n):Hf(-1,"slot");t===Nn&&o.classList.add("sel"),o.addEventListener("click",()=>{zn||(Nn=t,Hd())}),e.appendChild(o)}}function Hd(){const e=L("kboard");ae(e),qt?(e.style.setProperty("--kpeg",`${one()}px`),e.style.setProperty("--kgap",`${rne()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=L("kPlayArea");t.style.setProperty("--k-rangs",String(Ga)),t.style.setProperty("--k-long",String(Ot)),t.style.setProperty("--k-couleurs",String(Yi));for(let o=0;o<Ga;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<lr.length){const a=lr[o];r.classList.add("done");for(const c of a.g)i.appendChild(Hf(c));r.appendChild(i),r.appendChild(nne(a.fb.ex,a.fb.co))}else if(o===lr.length&&!zn)r.classList.add("active"),H6(i),r.appendChild(i);else{for(let a=0;a<Ot;a++)i.appendChild(Hf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=L("kcur");if(ae(n),!zn&&lr.length<Ga){const o=document.createElement("div");o.className="k-pegs",H6(o),n.appendChild(o)}L("kokBtn").disabled=zn||so.includes(null)||so.length!==Ot}function sne(){const e=L("kpalette");ae(e);for(let t=0;t<Yi;t++){const n=tf[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=eD(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>oD(t)),e.appendChild(o)}}function Y6(){for(let e=0;e<Ot;e++)if(so[e]==null)return e;return-1}function oD(e){if(zn||e>=Yi||((Nn<0||Nn>=Ot)&&(Nn=Y6()),Nn<0))return;so[Nn]=e;const t=Y6();t>=0&&(Nn=t),Hd()}function X6(){if(!zn){if(so[Nn]!=null)so[Nn]=null;else for(let e=Nn-1;e>=0;e--)if(so[e]!=null){so[e]=null,Nn=e;break}Hd()}}function K6(){if(zn||so.includes(null))return;const e=so.map(o=>o),t=tne(e);lr.push({g:e,fb:t});const n=t.ex===Ot;so=new Array(Ot).fill(null),Nn=0,(n||lr.length>=Ga)&&S3(n),Hd()}function rD(){const e=qt?tD[Math.min(4,Math.max(0,K.level-1))]:nD[Hp];Ot=e.len,Yi=e.colors,Ga=e.tries,bx=e.repeats,!qt&&Yp>0&&(Ga=Math.max(7,Ga-Yp)),Xp=ene(),lr=[],so=new Array(Ot).fill(null),Nn=0,zn=!1,L("kresult").classList.remove("show"),L("kplay").style.display="",L("knextBtn").textContent="Suivant";const t=L("kbanner");if(ae(t),!qt){const n=document.createElement("b");n.textContent=String(Ot);const o=document.createElement("b");o.textContent=String(Yi),t.append(n," cases · ",o,bx?" couleurs · répétitions":" couleurs · sans répétition")}sne(),Hd(),E2.start(qt)}function S3(e){E2.stop(),zn=!0,K.signaler(e?"manche-gagnee":"manche-ratee",null,Nt),e&&kt.mesurer("code",lr.length),qt||(L("kplay").style.display="none");let t=e?Math.max(100,1e3-(lr.length-1)*120):0;e?(w0++,t*=qt?1:ra(w0)):w0=0,cu+=t,xx();const n=xr("#code .g-hud");if(e?Ec({scoreEl:L("kHudTotal"),scoreValue:cu,gain:t,host:n,combo:qt?0:w0,perfect:!0}):Lc(n),qt){za=e,Is=!0,E3(),P3();return}L("kverdict").textContent=e?`résolu en ${lr.length} essai${lr.length>1?"s":""}`:"perdu";const o=L("kcodeReveal");ae(o);for(const s of Xp)o.appendChild(Hf(s));const r=L("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(Kp--,xx()),e&&(Hp<nD.length-1?Hp++:Yp++),Kp<=0&&(Is=!0,L("knextBtn").textContent="Voir le score"),L("kresult").classList.add("show")}function P3(){E2.stop(),qt||L("kresult").classList.remove("show"),Cc("kOver",za),qt?(K.report(za),L("kOverScore").textContent=`${za?1:0} / 1`,L("kOverSub").textContent=""):(L("kOverScore").textContent=`Total ${cu} points`,L("kOverSub").textContent=""),L("kOver").classList.add("show")}function sD(){qt=K.active,za=!1,Hp=0,Yp=0,cu=0,Kp=3,Is=!1,L2=!0,w0=0,L("kPlayArea").classList.toggle("kdefi",qt),L("kOver").classList.remove("show"),Gd(xr("#code .g-hud"),0),E3(),xx(),rD()}function iD(){L("kIntro").classList.remove("show"),L("kPlayArea").style.display="",sD(),L("kTotalWrap").style.display=qt?"none":""}function ine(){L2=!1;const e=L("kPlayArea");e.style.display="none",L("kTotalWrap").style.display="none",L("kIntro").classList.add("show")}function ane(){L2=!1,zn=!0,E2.stop(),L("kOver").classList.remove("show"),L("kresult").classList.remove("show")}let Z6=!1;function cne(){Z6||(Z6=!0,L("keraseBtn").addEventListener("click",X6),L("kokBtn").addEventListener("click",K6),L("knextBtn").addEventListener("click",()=>{Is?P3():rD()}),Sc("kOverAgain",sD),L("kGoBtn").addEventListener("click",iD),Lr(e=>!L2||zn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Yi?(oD(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),X6(),!0):e.key==="Enter"?(K6(),!0):!1,{section:"code"}))}function lne(){!qt||zn||Is||S3(!1)}function une(){!qt||zn||Is||S3(!0)}const fne={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:ine,stop:ane,begin:iD,passer:lne,reussir:une},dne=["+","−","×","÷"],hne=3,Ng=["calcul","voles","symboles"],T3=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],pne=T3.length;function S2(e){return T3[aD(e)-1]}function aD(e){return Math.min(pne,Math.max(1,Math.floor(e)||1))}function mne(e,t="calcul"){const n=S2(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function gne(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const cD=Math.max(...T3.map(e=>String(gne(e)).length));function Ys(e,t){return Vo(Math.min(e,t),Math.max(e,t))}function vx(e,t){const n=S2(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Ys(o,n.addMax-o),s=Ys(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Ys(Math.min(2*o,n.addMax),n.addMax),s=Ys(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Ys(n.tableMin,n.tableMax),s=Ys(n.multMin,n.multMax);return Vo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Ys(n.tableMin,n.tableMax),s=Ys(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function lD(){let e=[];return()=>(e.length===0&&(e=nn(dne)),e.pop())}function yne(e){return`${e.a} ${e.op} ${e.b}`}const bne=400,xne=200;function uD(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const Qg=e=>String(e).split("").map(Number);function vne(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(uD(l,t,f)===d&&++o>1)return o}return o}function e8(e,t){const n=t.map((o,r)=>[e,r]);return nn(n).slice(0,Math.max(1,t.length-1))}function t8(e,t){const n=[Qg(e.a),Qg(e.b),Qg(e.answer)],o=[e8(0,n[0]),e8(1,n[1])],r=nn([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),vne(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function Mne(e,t){const n=S2(e).trous;for(let o=0;o<bne;o++){const r=o<xne?n:Vo(1,n),s=t8(vx(e,t),r);if(s)return s}for(;;){const o=t8(vx(e,t),1);if(o)return o}}function wne(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const fD=["rond","triangle","carre","etoile"],n8=["+","−","×"],o8=999,Ane=400;function r8(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=uD(n,o,t[e.symboles[r+1]])}),n}function Cne(e,t,n){const o=Array.from({length:e},()=>Vo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Vo(0,2)]];for(let b=1;b<e;b++){const M=Vo(0,b-1),x=n8[Vo(0,2)],A=Vo(0,1)?[b,M]:[M,b],w=r8({symboles:A,ops:[x]},o);if(!(w>=1)||w>o8)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const l=c.filter(b=>b.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[Vo(0,f.length-1)],p=n8.filter(b=>!a(d,h,b)),m=p[Vo(0,p.length-1)],g={symboles:Vo(0,1)?[d,h]:[h,d],ops:[m]},y=r8(g,o);return!(y>=0)||y>o8?null:{valeurs:o,formes:nn(fD).slice(0,e),indices:i,question:g,reponse:y}}function kne(e){const t=S2(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,fD.length);r>=2;r--)for(let s=0;s<Ane;s++){const i=Cne(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const Lne={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function Ene(e){const t=o=>o.symboles.map((r,s)=>Lne[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function Sne(e,t,n){switch(e){case"calcul":{const o=vx(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=Mne(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=kne(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function Pne(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function D3(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function Tne(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function Dne(e){switch(e.epreuve){case"calcul":return yne(e.calcul);case"voles":return wne(e.voles);case"symboles":return Ene(e.symboles)}}const Rne=" ";function Vr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function Yf(e,t,n=!1){const o=Vr(e||Rne,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function dD(e,t,n){const o=n?Yf(e.reponse,n,!0):Yf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(hD)),o}const hD=cD,o0="http://www.w3.org/2000/svg";function pD(e){const t=document.createElementNS(o0,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(o0,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(o0,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(o0,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(o0,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function mD(e){const t=Vr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function Bne(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=mD(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(Yf(String(a),n));else{const f=t[l];r.append(Yf(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(Vr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Vr(" = ","co-op"))}),r}function s8(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(pD(e.formes[o]));const s=t.ops[r];s&&n.append(Vr(s,"co-op"))}),n}function Fne(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(s8(o,a),Vr("=","co-op"),Vr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(dD(e,t,n)),r.append(s8(o,o.question),Vr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(pD(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function $ne(e,t,n,o){switch(ae(e),t.epreuve){case"calcul":{const r=t.calcul,s=mD(`${r.a}${r.b}`.length+6+hD);s.append(String(r.a),Vr(` ${r.op} `,"co-op"),String(r.b),Vr(" = ","co-op"),dD(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(Bne(t.voles,n,o));return;case"symboles":e.appendChild(Fne(t,n,o))}}function Ine(e,t,n){if(ae(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(Yf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const _ne=120,i8=700,qne=75e3;let A0=0,Kt=!1,fc=1,P2=0,Xf=3,Vt=!1,dc=[],Mx=0,at=null,Cr=!1,T2=null,wx=0,gD=lD(),Nr="",Ax=0,R3=0;const Zp=new Set;function D2(e,t){const n=setTimeout(()=>{Zp.delete(n),e()},t);return Zp.add(n),n}function Yd(){for(const e of Zp)clearTimeout(e);Zp.clear(),Bi=null,C0=null}const R2=zd({duration:qne,onExpire:()=>{Kt&&Xd(!1)}});function Kf(){return L("co_frame")}function yD(){Kf().classList.remove("on")}function B3(){if(!at)return;const e=Kf();$ne(e,at,Nr,T2),e.setAttribute("aria-label",Dne(at)),e.classList.add("on")}function bD(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function xD(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Bi=null,C0=null,vD=0,MD=0,F3=0;function wD(e,t=e){Vt||(xD(e,!1,t>0?e/t:1),Bi&&clearTimeout(Bi),vD=t,MD=Date.now()+e,Bi=D2(()=>{Kt&&Xd(!1)},e))}function One(){Bi&&(clearTimeout(Bi),F3=Math.max(0,MD-Date.now())),Bi=null}const Une=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function Nne(){L("co_pad").classList.remove("hidden"),L("co_entry").classList.remove("hidden");const e=L("co_keys");ae(e);for(const t of Une){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Cx(t)),e.appendChild(n)}em("")}function em(e){Nr=e,Ine(L("co_entry"),Kt?at:null,e),at&&Kf().classList.contains("on")&&B3()}function Cx(e){if(!(!Kt||Cr||!at)){if(R3=performance.now(),e==="⏎"){D3(at,Nr)&&$3();return}if(e==="⌫")em(Nr.slice(0,-1));else if(Nr.length<Pne(at,cD))em(Nr+e);else return;Qne()}}function Qne(){if(C0&&clearTimeout(C0),C0=null,!at||!D3(at,Nr)){!Bi&&!Vt&&Kt&&!Cr&&wD(Math.max(F3,1),vD);return}One(),xD(i8,!0),C0=D2($3,i8)}function $3(){!Kt||Cr||!at||Xd(Tne(at,Nr))}function I3(e){L("co_ask").textContent=e}function jne(){const e=D("co_remain");if(!e)return;if(!Vt){e.style.display="none";return}const t=gc(dc);e.textContent=yc(t),e.style.display="",K.showDiamonds(t)}function _3(){Ns("co_lives",Xf,Vt?Nt:3),jne()}function AD(){if(!Kt)return;Yd();const e=Ng[Vt?Math.min(dc.length,Ng.length-1):wx%Ng.length];wx++;const t=Sne(e??"calcul",fc,gD);at=null,Cr=!1,T2=null,yD(),I3(""),L("co_entry").classList.remove("right","wrong"),L("co_entry").classList.add("hidden"),L("co_pad").classList.add("hidden"),Vt||bD(),D2(()=>Gne(t),_ne)}function Gne(e){Kt&&(at=e,Ax=performance.now(),R3=Ax,F3=0,Nne(),B3(),wD(mne(fc,e.epreuve)))}function zne(e){const t=L("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&at&&(t.textContent=`${Nr||"—"} → ${at.reponse}`)}function Xd(e){if(!(!Kt||Cr)){Cr=!0,Yd(),bD(),K.signaler(e?"manche-gagnee":"manche-ratee"),e&&kt.mesurer("compte",Math.round(R3-Ax)),at&&(T2=e?"juste":"faux",zne(e),B3());for(const t of uo("#co_keys .co-key"))t.style.pointerEvents="none";if(I3(""),e){A0++;const t=fc*(Vt?1:ra(A0));P2+=t,Vt||Mx++,Ec({gain:t,anchor:L("co_stage"),combo:A0,perfect:!0})}else A0=0,Xf--;Vt&&dc.push(e),_3(),Vt||(fc=aD(1+Math.floor(Mx/hne))),D2(()=>{if(!Kt)return;(Vt?Cs(dc)||K.ecoule:Xf<=0)?Vne():AD()},e?Jl:Ds)}}function Vne(){Kt=!1,R2.stop(),Yd(),Vt||L("co_zone").classList.remove("show");const e=Vt&&!K.ecoule&&Cu(dc);Cc("co_result",e),Vt?(K.report(e),L("co_finalScore").textContent=`${dc.filter(Boolean).length} / ${Zi}`,L("co_finalLevel").textContent=""):(L("co_finalScore").textContent=`Score ${P2}`,L("co_finalLevel").textContent=`Niveau ${fc}`),L("co_result").classList.add("show")}function CD(){yD(),ae(Kf()),Kf().removeAttribute("aria-label"),I3(""),em(""),L("co_pad").classList.add("hidden"),L("co_entry").classList.add("hidden"),L("co_entry").classList.remove("right","wrong"),ae(L("co_keys"))}function kx(){Vt=K.active,dc=[],Mx=0,fc=Vt?K.level:1,P2=0,Xf=Vt?Nt:3,Kt=!0,A0=0,at=null,Cr=!1,T2=null,wx=0,gD=lD(),CD(),L("co_intro").classList.remove("show"),L("co_play").style.display="",L("co_result").classList.remove("show"),L("co_zone").classList.add("show"),_3(),R2.start(Vt),AD()}function Jne(){Kt=!1,R2.stop(),Yd(),L("co_play").style.display="none",L("co_intro").classList.add("show"),L("co_zone").classList.remove("show"),L("co_result").classList.remove("show"),CD(),fc=1,P2=0,Xf=3,_3()}function Wne(){Kt=!1,R2.stop(),Yd(),L("co_result").classList.remove("show")}let a8=!1;function Hne(){a8||(a8=!0,L("co_goBtn").addEventListener("click",kx),Sc("co_againBtn",kx),Lr(e=>e.key==="Enter"||e.code==="NumpadEnter"?L("co_result").classList.contains("show")?(e.preventDefault(),L("co_againBtn").click(),!0):L("co_intro").classList.contains("show")?(e.preventDefault(),L("co_goBtn").click(),!0):Kt&&!Cr&&at&&D3(at,Nr)?(e.preventDefault(),$3(),!0):!1:!Kt||Cr||!at?!1:e.key==="Backspace"?(e.preventDefault(),Cx("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Cx(e.key),!0):!1,{section:"compte"}))}function Yne(){!Kt||Cr||!at||Xd(!1)}function Xne(){!Kt||Cr||!at||Xd(!0)}const Kne={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:Jne,stop:Wne,begin:kx,passer:Yne,reussir:Xne},Zne=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,eoe=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,toe=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,noe=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,ooe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",roe=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,soe=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,ioe=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,aoe=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,coe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",loe=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,uoe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",foe=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,doe=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,hoe=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,poe=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,moe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",goe=""+new URL("ori-rvMasorS.svg",import.meta.url).href,yoe=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,boe=""+new URL("per-C3XGuirF.svg",import.meta.url).href,xoe=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,voe=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,Moe=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,woe=""+new URL("uma-CazFfclM.svg",import.meta.url).href,Aoe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Coe=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,koe=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,Loe=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,Eoe=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,Soe=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,Poe=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,Toe=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,Doe=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,Roe=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,Boe=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,Foe=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,$oe=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,Ioe=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,_oe=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,qoe=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,Ooe=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,Uoe=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,Noe=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,Qoe=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,joe=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Goe=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,zoe=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,Voe=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,Joe=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,Woe=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,Hoe=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Yoe=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Xoe=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,Koe=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Zoe=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,ere=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,tre=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,nre=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,ore=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,rre=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,sre=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,ire=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,are=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,cre=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,lre=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,ure=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,fre=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,dre=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,hre=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,pre=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,mre=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,gre=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,yre=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,bre=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,xre=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,vre=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,Mre=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,wre=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,Are=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,Cre=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,kre=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Lre=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,Ere=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,Sre=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,Pre=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,Tre=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,Dre=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Rre=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Bre=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,Fre=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,$re=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,Ire=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,_re=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,qre=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,Ore=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Ure=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Nre=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Qre=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,jre=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Gre=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,zre=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,Vre=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,Jre=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Wre=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Hre=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Yre=Object.assign({"../assets/constellations/and.svg":Zne,"../assets/constellations/aql.svg":eoe,"../assets/constellations/aur.svg":toe,"../assets/constellations/boo.svg":noe,"../assets/constellations/cas.svg":ooe,"../assets/constellations/cep.svg":roe,"../assets/constellations/cma.svg":soe,"../assets/constellations/crb.svg":ioe,"../assets/constellations/cru.svg":aoe,"../assets/constellations/crv.svg":coe,"../assets/constellations/cyg.svg":loe,"../assets/constellations/del.svg":uoe,"../assets/constellations/dra.svg":foe,"../assets/constellations/gem.svg":doe,"../assets/constellations/her.svg":hoe,"../assets/constellations/leo.svg":poe,"../assets/constellations/lyr.svg":moe,"../assets/constellations/ori.svg":goe,"../assets/constellations/peg.svg":yoe,"../assets/constellations/per.svg":boe,"../assets/constellations/sco.svg":xoe,"../assets/constellations/sgr.svg":voe,"../assets/constellations/tau.svg":Moe,"../assets/constellations/uma.svg":woe,"../assets/constellations/umi.svg":Aoe,"../assets/monuments/aboussimbel.webp":Coe,"../assets/monuments/alhambra.webp":koe,"../assets/monuments/angkor.webp":Loe,"../assets/monuments/arc.webp":Eoe,"../assets/monuments/basile.webp":Soe,"../assets/monuments/bigben.webp":Poe,"../assets/monuments/borobudur.webp":Toe,"../assets/monuments/brandebourg.webp":Doe,"../assets/monuments/carcassonne.webp":Roe,"../assets/monuments/chambord.webp":Boe,"../assets/monuments/chichen.webp":Foe,"../assets/monuments/citeinterdite.webp":$oe,"../assets/monuments/colisee.webp":Ioe,"../assets/monuments/djenne.webp":_oe,"../assets/monuments/eiffel.webp":qoe,"../assets/monuments/gizeh.webp":Ooe,"../assets/monuments/goldengate.webp":Uoe,"../assets/monuments/himeji.webp":Noe,"../assets/monuments/liberte.webp":Qoe,"../assets/monuments/machupicchu.webp":joe,"../assets/monuments/moais.webp":Goe,"../assets/monuments/msm.webp":zoe,"../assets/monuments/muraille.webp":Voe,"../assets/monuments/neuschwanstein.webp":Joe,"../assets/monuments/notredame.webp":Woe,"../assets/monuments/pantheon.webp":Hoe,"../assets/monuments/parthenon.webp":Yoe,"../assets/monuments/persepolis.webp":Xoe,"../assets/monuments/petra.webp":Koe,"../assets/monuments/pise.webp":Zoe,"../assets/monuments/pontcharles.webp":ere,"../assets/monuments/pontdugard.webp":tre,"../assets/monuments/potala.webp":nre,"../assets/monuments/sagrada.webp":ore,"../assets/monuments/saintesophie.webp":rre,"../assets/monuments/shwedagon.webp":sre,"../assets/monuments/stonehenge.webp":ire,"../assets/monuments/tajmahal.webp":are,"../assets/monuments/templeduciel.webp":cre,"../assets/monuments/towerbridge.webp":lre,"../assets/portraits/bach.webp":ure,"../assets/portraits/balzac.webp":fre,"../assets/portraits/baudelaire.webp":dre,"../assets/portraits/beethoven.webp":hre,"../assets/portraits/berlioz.webp":pre,"../assets/portraits/bernhardt.webp":mre,"../assets/portraits/catherine2.webp":gre,"../assets/portraits/chopin.webp":yre,"../assets/portraits/curie.webp":bre,"../assets/portraits/darwin.webp":xre,"../assets/portraits/dumas.webp":vre,"../assets/portraits/eiffel.webp":Mre,"../assets/portraits/einstein.webp":wre,"../assets/portraits/elisabeth1.webp":Are,"../assets/portraits/freud.webp":Cre,"../assets/portraits/galilee.webp":kre,"../assets/portraits/hugo.webp":Lre,"../assets/portraits/lavoisier.webp":Ere,"../assets/portraits/lincoln.webp":Sre,"../assets/portraits/liszt.webp":Pre,"../assets/portraits/louis14.webp":Tre,"../assets/portraits/lovelace.webp":Dre,"../assets/portraits/marie-antoinette.webp":Rre,"../assets/portraits/marx.webp":Bre,"../assets/portraits/mendeleiev.webp":Fre,"../assets/portraits/mozart.webp":$re,"../assets/portraits/napoleon.webp":Ire,"../assets/portraits/newton.webp":_re,"../assets/portraits/nightingale.webp":qre,"../assets/portraits/pasteur.webp":Ore,"../assets/portraits/rembrandt.webp":Ure,"../assets/portraits/rousseau.webp":Nre,"../assets/portraits/sand.webp":Qre,"../assets/portraits/shakespeare.webp":jre,"../assets/portraits/sissi.webp":Gre,"../assets/portraits/tesla.webp":zre,"../assets/portraits/tolstoi.webp":Vre,"../assets/portraits/van-gogh.webp":Jre,"../assets/portraits/verne.webp":Wre,"../assets/portraits/voltaire.webp":Hre}),Xre={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Kre=(()=>{const e={};for(const[t,n]of Object.entries(Yre)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Zre(e){const t=Xre[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function ese(e){const t=Zre(e);return t?Kre[t]??null:null}function tse(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const kD=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function nse(e,t,n=kD){const o=ose(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return P1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return P1("pansophie",a.length?a:i,c=>c.id)}function ose(){const e=new URLSearchParams(location.search).get("famille");return kD.find(t=>t.famille===e)?.famille??null}function rse(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(qe()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const sse=3,ise=5,ase=45e3;let zs=!1,jn=!1,lu=1,Kd=3,q3=0,k0=0,uu=[],Lx=0,fu=null,hc=!1,Ex=null,LD=0;const tm=new Set;function cse(e,t){const n=setTimeout(()=>{tm.delete(n),e()},t);tm.add(n)}function Zd(){for(const e of tm)clearTimeout(e);tm.clear()}const Fu=zd({duration:ase,onExpire:()=>{zs&&!hc&&eh(null)}});function lse(){const e=L("pa_remain");if(!jn){e.style.display="none";return}const t=gc(uu);e.textContent=yc(t),e.style.display="",K.showDiamonds(t)}function O3(){Ns("pa_lives",Kd,jn?Nt:3),lse()}function U3(){return uo("#pa_props .pa-prop")}function ED(e){const t=e?ese(e):null,n=t?.cadre===!0;L("pa_play").classList.toggle("avec-portrait",t!==null),L("pa_portrait").classList.toggle("encadre",n),L("pa_question").classList.toggle("sr-only",n);const o=L("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=tse(e.famille)}function SD(){if(!zs)return;Zd();const e=nse(lu,Ex);fu=e,Ex=e.famille,hc=!1,L("pa_question").textContent=e.question,ED(e);const t=L("pa_props");ae(t),rse(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>eh(r)),t.append(r)}),LD=performance.now(),Fu.resume()}function eh(e){if(!zs||hc||!fu)return;hc=!0,Fu.pause();const t=fu,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of U3())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(K.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&kt.mesurer("pansophie",Math.round(performance.now()-LD)),n){k0++;const r=lu*(jn?1:ra(k0));q3+=r,jn||Lx++,Ec({gain:r,anchor:L("pa_lecture"),combo:k0,perfect:!0})}else k0=0,Kd--;jn&&uu.push(n),O3(),jn||(lu=Math.min(ise,1+Math.floor(Lx/sse))),cse(use,n?Jl:Ds)}function use(){if(!zs||!hc)return;(jn?Cs(uu)||K.ecoule:Kd<=0)?fse():SD()}function fse(){zs=!1,Fu.stop(),Zd();const e=jn&&!K.ecoule&&Cu(uu);Cc("pa_result",e),jn?(K.report(e),L("pa_finalScore").textContent=`${uu.filter(Boolean).length} / ${Zi}`,L("pa_finalLevel").textContent=""):(L("pa_finalScore").textContent=`Score ${q3}`,L("pa_finalLevel").textContent=`Niveau ${lu}`),L("pa_result").classList.add("show")}function PD(){L("pa_question").textContent="",ae(L("pa_props")),ED(null)}function Sx(){Zd(),jn=K.active,lu=jn?K.level:1,Kd=jn?Nt:3,q3=0,k0=0,uu=[],Lx=0,fu=null,hc=!1,Ex=null,zs=!0,PD(),L("pa_intro").classList.remove("show"),L("pa_play").style.display="",L("pa_result").classList.remove("show"),O3(),Fu.start(jn),SD()}function dse(){zs=!1,Fu.stop(),Zd(),L("pa_play").style.display="none",L("pa_intro").classList.add("show"),L("pa_result").classList.remove("show"),PD(),lu=1,Kd=3,jn=!1,O3()}function hse(){zs=!1,Fu.stop(),Zd(),L("pa_result").classList.remove("show")}function pse(){eh(null)}function mse(){if(!fu)return;const e=U3().find(t=>t.textContent===fu?.bonne)??null;e&&eh(e)}let c8=!1;function gse(){c8||(c8=!0,L("pa_goBtn").addEventListener("click",Sx),Sc("pa_againBtn",Sx),Lr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return L("pa_result").classList.contains("show")?(e.preventDefault(),L("pa_againBtn").click(),!0):L("pa_intro").classList.contains("show")?(e.preventDefault(),L("pa_goBtn").click(),!0):!1;if(!zs||hc||!/^[1-4]$/.test(e.key))return!1;const t=U3().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),eh(t),!0):!1},{section:"pansophie"}))}const yse={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:dse,stop:hse,begin:Sx,passer:pse,reussir:mse},we={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},bse=-Math.SQRT1_2,xse=-Math.SQRT1_2,L0=we.vitesse*we.duree+1;function vse(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<L0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const C=-x-Math.sqrt(w);C>1e-6&&C<g&&(g=C,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=L0){g=L0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(L0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const w=(s-e.cx)/e.R,C=(i-e.cy)/e.R,E=a*w+c*C;a-=2*E*w,c-=2*E*C,l.coups.push({s:f,ang:Math.atan2(C,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function TD(e,t=we.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=vse(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Mse(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function DD(e){return e<0||e>=we.duree?0:Math.pow(1-e/we.duree,1.6)}function RD(e){const t=we.clapotis;return[{delai:0,nb:we.anneaux,ecart:we.ecart,amp0:1,k0:0},{delai:e.retour/we.vitesse,nb:t.anneaux,ecart:we.ecart*t.ecart,amp0:t.part*(1-we.amorti),k0:2}]}function BD(e,t){const n=DD(t);if(n<=0)return[];const o=[],r=we.vitesse;for(const s of RD(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>L0)continue;const l=we.encre*s.amp0*Math.pow(we.decroit,i)*n;if(l<.004)continue;const f=Math.max(we.traitMin,we.trait*(1-we.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function wse(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-we.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of BD(e,t)){for(let m=0;m<r;m++)c[m]=Mse(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*bse+y.uy*xse;if(x*=1-we.reflets*.5*A,A>.15){const w=we.filet;n(!0,d*.9,Math.min(1,we.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function Ase(e,t){const n=we.cases,o=we.tau,r=we.vitesse,s=1-we.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of BD(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(we.encre*.3)))*we.flex;return i}function Cse(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function kse(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/we.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,C,E,k,P)=>{h[w]=C-t/2,p[w]=E-t/2,m[w]=k,g[w]=P},b=(w,C,E,k)=>y(w,C+s*Math.cos(k),E+s*Math.sin(k),-Math.cos(k),-Math.sin(k)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let C=w*d,E=0;for(;E<7&&C>=M[E];)C-=M[E++];E===0?y(w,s+C,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+C/s):E===2?y(w,o,s+C,-1,0):E===3?b(w,o-s,r-s,C/s):E===4?y(w,o-s-C,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+C/s):E===6?y(w,0,r-s-C,1,0):b(w,s,s,Math.PI+C/s)}const x=(w,C,E)=>w<s?-c*(s-w)/s:w>C-s?E+c*(w-(C-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const C=w.x+t/2,E=w.y+t/2,k=w.cote===0?x(C,o,i):w.cote===1?i+c+x(E,r,a):w.cote===2?i+a+2*c+x(o-C,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(k/l*f)%f+f)%f}}}const r0=1e3/240;function Lse(e,t){const n=we.cadre,{n:o,pas:r}=t,s=Math.ceil(we.duree/r0),i=new Float32Array((s+1)*o),a=1-we.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let w=-l;w<=l;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of RD(e))if(Number.isFinite(w.delai))for(let C=0;C<w.nb;C++){const E=w.amp0*Math.pow(we.decroit,C),k=w.delai+C*w.ecart;for(const P of e.rais)for(const S of P.bords){const T=k+S.s/we.vitesse;if(T>=we.duree)break;const $=Math.round(T/r0)*o,B=t.indice(S),_=E*DD(T)*Math.pow(a,S.b);for(let F=-l;F<=l;F++){const R=$+(B+F+o)%o;i[R]=i[R]+_*f[F+l]}}}const d=r0/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let S=0;S<o;S++){const T=y[S],$=(y[(S+o-1)%o]-2*T+y[(S+1)%o])/(r*r);b[S]=(2*T-g[S]*(1-m)+d*d*(h*$-p*p*T))/(1+m)+i[(w-1)*o+S]*d}const C=Math.min(1,Math.max(0,(we.duree-w*r0)/n.fin)),E=C*C*(3-2*C),k=w%2===0;for(let S=0;S<o;S++){const T=b[S]*E;Math.abs(T)>A&&(A=Math.abs(T)),k&&(x[w/2*o+S]=T)}const P=g;g=y,y=b,b=P}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:r0*2,lignes:M,table:x}}function Ese(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let nf=0,y1=!1;function FD(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function N3(){y1=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function $D(){nf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(nf),nf=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),N3()}function ID(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let $h=null;function _D(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if($h?.cle===i)return $h;const a=kse(e,r,s);return $h={cle:i,contour:a,ondulation:Lse(n??TD(e),a)},$h}function Sse(){if(FD())return;const e=ID();e&&_D(e.scene,e.cadre)}function Pse(){if($D(),FD())return!1;const e=ID();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=TD(e.scene),{contour:p,ondulation:m}=_D(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),y1=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const k=()=>{d.beginPath();for(let B=0;B<p.n;B++){const _=g[B],F=p.x[B]+p.nx[B]*_,R=p.y[B]+p.ny[B]*_;B===0?d.moveTo(F,R):d.lineTo(F,R)}d.closePath()},P=new Map,S=(B,_,F,R,U,O,W)=>{if(F<.004)return;const j=Math.min(1,Math.round(F*48)/48);if(j<=0)return;const Y=`${B?1:0}|${_.toFixed(2)}|${j}`;let ee=P.get(Y);ee||(ee={papier:B,w:_,a:j,pts:[]},P.set(Y,ee)),ee.pts.push(R,U,O,W)},T=performance.now(),$=()=>{const B=performance.now()-T;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),B>=we.duree){nf=0,n.classList.remove("sur-echo"),N3();return}d.setTransform(E,0,0,E,l*E,f*E),d.save(),y1&&(Ese(m,B,g),k(),d.clip()),P.clear(),wse(h,B,S),d.lineCap="butt",d.lineJoin="round";for(const Y of P.values()){d.strokeStyle=Y.papier?En(C,Y.a):En(b,Y.a),d.lineWidth=Y.w,d.beginPath();const ee=Y.pts;let le=NaN,z=NaN;for(let Q=0;Q<ee.length;Q+=4)(ee[Q]!==le||ee[Q+1]!==z)&&d.moveTo(ee[Q],ee[Q+1]),le=ee[Q+2],z=ee[Q+3],d.lineTo(le,z);d.stroke()}d.restore(),y1&&(k(),d.strokeStyle=En(A,1),d.lineWidth=w,d.stroke());const _=n.getBoundingClientRect(),F=_.width/s.width||1,R=(_.left+_.width/2-r.left)*c-l,U=(_.top+_.height/2-r.top)*c-f,O=(_.width-M*F)/2*c,W=Ase(h,B),j=we.contour;d.beginPath();for(let Y=0;Y<=j;Y++){const ee=-Math.PI+2*Math.PI*Y/j,le=O-Cse(W,ee)*F;Y===0?d.moveTo(R+le*Math.cos(ee),U+le*Math.sin(ee)):d.lineTo(R+le*Math.cos(ee),U+le*Math.sin(ee))}d.closePath(),d.strokeStyle=En(b,1),d.lineWidth=M*F*c,d.stroke(),nf=requestAnimationFrame($)};return $(),!0}const Tse=[[2e3,3200],[3400,5e3],[5200,6800]],l8=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let nm="A",_s=0,Jr="idle";function Xr(e){Jr=e,L("pstage").dataset.phase=e}let u8=0,du=3,ws=0,Wt=!1,E0=1,da=0,b1=0,pc=[],Px=[];const om=new Set;function Q3(e,t){const n=setTimeout(()=>{om.delete(n),e()},t);om.add(n)}let x1=null;function qD(e,t){j3(),x1=setInterval(e,t)}function j3(){x1!==null&&(clearInterval(x1),x1=null)}function Vs(){for(const e of om)clearTimeout(e);om.clear(),j3()}function Dse(){if(Wt){const e=l8[K.level-1]??l8[0],t=Px[Math.min(Px.length-1,ws)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return ws<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:ws<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Rse(){const e=D("pRemain");if(!e)return;if(!Wt){e.style.display="none",e.textContent="";return}const t=gc(pc);e.textContent=yc(t),e.style.display="",K.showDiamonds(t)}function G3(){L("pHudRounds").textContent=String(ws);const e=D("pHudRoundsWrap");e&&(e.style.display=Wt?"none":""),Ns("pLives",du,Wt?Nt:3),Rse()}function OD(){Pse()||Ja(L("pwave"),"go")}function Bse(){Ja(L("psquare"),"pulse")}function $l(e){return(e/1e3).toFixed(2).replace(".",",")}function z3(){Vs(),Xr("countdown");const e=Dse();nm=e.blind?"B":"A",E0=e.mul,da=e.tol,_s=e.lo+Math.floor(qe()*(e.hi-e.lo+1)),L("pstart").style.display="none",L("pHud").style.display="",L("presult").classList.remove("show"),L("pstage").classList.add("show"),L("psquare").classList.remove("pulse"),L("pinstr").textContent=Wt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;L("pnum").textContent=String(t),qD(()=>{t--,t>=1?(L("pnum").textContent=String(t),Sse()):(j3(),Fse())},Wt?1e3:760)}function Fse(){Xr("target"),L("pinstr").textContent="",L("psquare").classList.remove("pulse"),L("pnum").textContent=nm==="A"?$l(0):"",OD();const e=Date.now();nm==="A"&&qD(()=>{const t=Date.now()-e;t<_s&&(L("pnum").textContent=$l(t))},40),Q3($se,_s)}function $se(){Vs(),Xr("wait"),nm==="A"&&(L("pnum").textContent=$l(_s)),Bse(),Q3(()=>{L("pnum").textContent="",Xr("ready")},600)}function f8(){if(Jr==="ready")Xr("running"),L("pnum").textContent="",OD(),u8=Date.now();else if(Jr==="running")Xr("result"),V3(Date.now()-u8);else return!1;return!0}function Ise(e,t){const n=L("prows");ae(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function _se(e,t,n,o){const r=L("prows");ae(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${$l(_s)} s · toi ${$l(n)} s · écart ${i}${$l(Math.abs(o))} s${a}`,r.append(s,c)}function V3(e){Vs();const t=e-_s,n=Math.abs(t)/_s;let o,r="";if(da>0){const i=Math.abs(t);i<=da*.2?(o="Parfait",r="good"):i<=da*.4?(o="Excellent",r="good"):i<=da*.7?o="Bien":i<=da?o="Presque":o="Loin"}else n<=.04*E0?(o="Parfait",r="good"):n<=.08*E0?(o="Excellent",r="good"):n<=.15*E0?o="Bien":n<=.25*E0?o="Presque":o="Loin";ws++;const s=o!=="Loin";if(K.signaler(s?"manche-gagnee":"manche-ratee"),s&&kt.mesurer("parfait",Math.abs(t)),s?(b1++,Ec({scoreEl:L("pHudRounds"),scoreValue:ws,host:L("pHud"),combo:Wt?0:b1,anchor:L("psquare"),perfect:o==="Parfait",tone:"good"})):(b1=0,du--,Lc(L("pHud"))),Wt&&pc.push(s),G3(),Wt){const i=da*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));Ise(s,a)}else _se(o,r,e,t);if(L("pstage").classList.remove("show"),L("presult").classList.add("show"),L("pinstr").textContent="",Wt){Q3(()=>{Cs(pc)?UD():z3()},Ds);return}L("pnextBtn").textContent=du<=0?"Voir le score":"Suivant"}function UD(){Vs(),N3(),Wt||L("presult").classList.remove("show");const e=Wt&&Cu(pc);Cc("pOver",e),Wt?(K.report(e),L("pOverScore").textContent=`${pc.filter(Boolean).length} / ${Zi}`):L("pOverScore").textContent=`${ws} instants saisis`,L("pOver").classList.add("show")}function qse(){Vs(),Xr("idle"),du=3,ws=0,pc=[],G3(),L("pHud").style.display="none",L("pOver").classList.remove("show"),L("pstart").style.display="",L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pnum").textContent="",L("pinstr").textContent="",L("psquare").classList.remove("pulse")}function Ose(){Vs(),$D(),Xr("idle"),L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pOver").classList.remove("show"),L("pHud").style.display="none",L("pstart").style.display="",L("pnum").textContent="",L("pinstr").textContent="",L("parfait").classList.remove("pdefi")}function Tx(){Wt=K.active,pc=[],du=Wt?Nt:3,ws=0,b1=0,Px=nn(Tse),L("parfait").classList.toggle("pdefi",Wt),G3(),z3()}let d8=!1;function Use(){d8||(d8=!0,L("pgoBtn").addEventListener("click",Tx),L("pnextBtn").addEventListener("click",()=>{du<=0?UD():z3()}),Sc("pOverAgain",()=>{L("pOver").classList.remove("show"),Tx()}),xr("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||f8()&&e.preventDefault()}),Lr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Jr!=="ready"&&Jr!=="running"?!1:(e.preventDefault(),f8(),!0),{section:"parfait",allowWhileTyping:!0}),rv(()=>{Jr!=="idle"&&Vs()}))}function Nse(){!Wt||Jr==="idle"||Jr==="result"||(Vs(),Xr("result"),V3(_s*3))}function Qse(){!Wt||Jr==="idle"||Jr==="result"||(Vs(),Xr("result"),V3(_s))}const jse={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:qse,stop:Ose,begin:Tx,passer:Nse,reussir:Qse},Gse=.995,Dx=e=>parseFloat(e)||0;function rm(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){rm(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&rm(n,t))}return t}function zse(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Dx(t.borderTopWidth),{bas:o}=rm(e,{haut:1/0,bas:n});return o>n?o-n+Dx(t.paddingBottom):0}function Vse(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Dx(getComputedStyle(n).paddingBottom):0)}function Jse(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=rm(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Wse(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=Vse(e),o=zse(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Gse)return;const s=Math.round(Jse(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let h8=!1;function Hse(){if(h8)return;h8=!0;const e=uo(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Wse(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||Aee(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const On={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},la=1/240,p8=.25,Yse=12;class ND{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=On.longueur*o/On.segments;this.reprendre(Array.from({length:On.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>p8&&(this.t=t-p8);this.t+la<=t;)this.t+=la,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=On.segments,i=On.longueur*n/s,a=Math.max(0,1-On.air*la),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?On.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*la*la,f.y+=h+On.poids*n*la*la}for(let l=0;l<Yse;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Xs=e=>Math.round(e*100)/100;function QD(e){if(e.length<2)return"";const t=e;let n=`M${Xs(t[0].x)} ${Xs(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Xs(t[r].x)} ${Xs(t[r].y)} ${Xs(s.x)} ${Xs(s.y)}`}const o=t[t.length-1];return`${n}L${Xs(o.x)} ${Xs(o.y)}`}function Xse(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=On.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(QD(t))),e.beginPath(),e.arc(r.x,r.y,On.epais*On.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const gl={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},v1={tenu:0,souplesse:.5,suit:1.4},S0=[12,18.5],Kse=12-2.6,Mo={trait:1,tranche:.7,ecrit:.6},sm=new WeakSet,Rx=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return sm.add(n),n},Ih=([e,t])=>[24-e,t],J3=e=>{const t=[Ih(e[0]),Ih(e[1]),Ih(e[2]),Ih(e[3])];return sm.has(e)&&sm.add(t),t},Zse=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],m8=[Zse,Rx([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Rx([12,20.8],[12,16.2])],g8=[Rx([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],im=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],y8=[J3(im[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],eie=[[12,20.8],[12,22.4]],tie=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],jD=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},nie=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},GD=e=>e*e*(3-2*e),b8=e=>Math.max(0,Math.min(1,e));function jg(e,t){const n=[];for(const o of e){const r=sm.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(jD(o,s/r))}return t&&n.pop(),n}function zD(e){const t=b8(Math.abs(e-S0[0])/Kse);return GD(b8((t-v1.tenu)/(1-v1.tenu)))**v1.souplesse}function VD([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-S0[0],s=t-S0[1],i=Math.cos(o),a=Math.sin(o);return[S0[0]+r*i-s*a,S0[1]+r*a+s*i]}const Gg=(e,t)=>VD(e,t*zD(e[0]));function oie(){const e=im[0],t=e[3],n=nie(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+gl.descente];return[r,[r[0],r[1]+gl.galbeCol],[t[0]+n[0]/o*gl.galbeEcrit,t[1]+n[1]/o*gl.galbeEcrit],t]}const JD=oie(),rie=J3(JD);function x8(e,t){const n=t*zD(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(VD(jD(e,s),n*s**v1.suit))}return o}function WD(e,t){const n=(c,l,f=!1)=>({pts:jg(c,f).map(d=>Gg(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:jg(c.map(J3),f).map(d=>Gg(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:jg([c],!1).map(f=>Gg(f,-t)),k:l,ferme:!1}),s=[n(m8,Mo.trait,!0),o(m8,Mo.trait,!0),...g8.map(c=>n([c],Mo.tranche)),...g8.map(c=>o([c],Mo.tranche)),...im.slice(1).map(c=>n([c],Mo.ecrit)),...y8.slice(1).map(c=>r(c,Mo.ecrit))],i=x8(JD,e),a=x8(rie,-t);return{pages:s,ecrits:[n([im[0]],Mo.ecrit),r(y8[0],Mo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function HD(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*GD(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const v8=e=>Math.round(e*1e3)/1e3;function ps(e,t=!1){return"M"+e.map(n=>`${v8(n[0])} ${v8(n[1])}`).join("L")+(t?"Z":"")}const as={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},M8=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],w8=1.5*24/as.taille,A8=[12,22.4],sie=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,iie=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function C8(e,t=!1){const n={dy:0,aile:0,reflets:M8.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/as.soufflePeriode)*iie(0,.8,e);n.dy=-3*o,n.aile=as.pages*o;const r=e-as.premierReflet;if(r>=0){const s=r%as.periode;M8.forEach((i,a)=>{const c=(s-a*as.refletEcart)/as.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+sie(c)*(i.a-i.de),long:as.refletLong*i.l})})}return n}let Bx=!1,k8=0,_h=!1;const qh=new ND;let M1=null;function aie(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/as.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),cie(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let L8=0;function cie(e,t){if(t===L8)return;L8=t;const n=WD(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",ps(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",ps(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",ps(HD(i,w8,w8*Mo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",ps(n.gomme,!0))}function lie(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:A8[0]+a.x*o,y:A8[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",QD(r)),s?.setAttribute("stroke-width",String(On.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(On.epais*On.noeud*o))}function uie(e){M1=e}function fie(e,t){if(e&&!Bx&&(k8=t,_h=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,M1&&!_h?qh.reprendre(M1,{x:0,y:0},0):qh.pendre({x:0,y:0},0),M1=null),Bx=e,!e)return;const n=(t-k8)/1e3;aie(C8(n,_h)),_h||qh.avancer(n,o=>({x:0,y:C8(o).dy})),lie(qh.points())}function die(){Bx=!1}const yr={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},YD="http://www.w3.org/2000/svg",hie="retour",s0="RETOUR",mc=11,E8=1.3,pie=.2*11,mie=[3.7,13,22.1,32.1,42.5,52.5],gie=56.2,XD=e=>e*e*(3-2*e),S8=e=>1-(1-e)**3,yl=e=>Math.max(0,Math.min(1,e)),Fx=e=>e*Math.PI/180;function yie(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function bie(){return Math.min(yr.largeur,yr.largeur*(1-Math.cos(Fx(yr.ouverture))))}function P8(e,t){const n=yr,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=mc+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*bie(),vy:a+n.fuiteY*n.hauteur}}function xie(e,t){const n=yr,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:mc};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:mc};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function vie(e,t,n,o){const r=yr;if(o<0)return{x:e.lettres[t],y:mc,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=yl((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-XD(yl((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function P0(e){return{angle:yr.ouverture,lettres:e.lettres.map(t=>({x:t,y:mc,sx:1,sy:1,opacite:1,dedans:!1}))}}function KD(e){return Math.max(...e.map((t,n)=>n*yr.decalage+t.duree))}function Mie(e){const t=yr;return KD(e)+t.fermeture*1.9+t.tenue+t.reouverture}function wie(e,t,n){const o=yr,r=KD(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return P0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>vie(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:mc,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-yl((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*yl((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=yl((n-a)/o.reouverture);return{angle:o.ouverture*S8(l),lettres:e.lettres.map(f=>({x:f,y:mc-o.revient*(1-S8(l)),sx:1,sy:1,opacite:XD(yl(l*1.4-.25)),dedans:!1}))}}function jo(e,t){const n=document.createElementNS(YD,e);return n.setAttribute("class",t),n}function Ks(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Aie=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Cie(e){const t=yr;ae(e),e.setAttribute("aria-label",hie);const n=document.createElementNS(YD,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=jo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=jo("rect","");o.append(s);const i=jo("rect","porte-embrasure"),a=jo("g","porte-lettres"),c=jo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...s0].map(P=>{const S=jo("text","porte-lettre");return S.textContent=P,S}),f=jo("path","porte-trait"),d=jo("path","porte-trait"),h=jo("circle","porte-poignee"),p=jo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=mie,g=gie;function y(){const P=jo("text","porte-lettre porte-mesure");n.append(P);const S=$=>(P.textContent=$,P.getComputedTextLength?.()??0),T=S(s0);if(T>0){const $=Number.parseFloat(getComputedStyle(P).letterSpacing),B=Number.isFinite($)?$:pie;g=T-B,m=[...s0].map((_,F)=>S(s0.slice(0,F))+(S(s0[F])-B)/2)}P.remove()}let b=P8(g,m),M=[],x=0;function A(){b=P8(g,m),M=b.lettres.map((T,$)=>xie(b,$)),x=Mie(M);const P=t.perspective*t.largeur*Math.sin(Fx(t.ouverture)),S=b.yB+P+t.trait;Ks(n,{viewBox:`0 0 ${b.large} ${S}`,width:b.large*E8,height:S*E8})}function w(P){const{x0:S,xR:T,yT:$,yB:B}=b,_=Fx(P.angle),F=T-t.largeur*Math.cos(_),R=t.perspective*t.largeur*Math.sin(_),U=Math.max(0,Math.min(F,T)-S);Ks(i,{x:S,y:$,width:U,height:t.hauteur}),Ks(s,{x:S-30,y:$-3,width:U+30,height:t.hauteur+6}),Ks(d,{d:`M${T} ${$}L${T} ${B}L${F} ${B+R}L${F} ${$-R}Z`}),Ks(f,{d:yie(S,T,F,$,B)});const O=Math.abs(T-F)/t.largeur,W=.2,j=F+(T-F)*W,Y=$-R*(1-W),ee=Y+(B+R*(1-W)-Y)*t.poigneeY,le=O>=.2;Ks(h,{cx:j,cy:ee,r:t.poigneeEpais*.75,opacity:le?1:0}),Ks(p,{x1:j,y1:ee,x2:j+(Math.sign(T-F)||1)*t.poignee*O,y2:ee,"stroke-width":t.poigneeEpais,opacity:le?1:0}),l.forEach((z,Q)=>{const X=P.lettres[Q],te=X.dedans?c:a;z.parentNode!==te&&te.append(z),Ks(z,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let C=0,E=!1;const k=ea({step(){C+=1},draw(){const P=C*1e3/fo-t.premier,S=P<0?-1:P%t.periode,T=S<0||S>=x;T&&E||(E=T,w(T?P0(b):wie(b,M,S)))}});return A(),w(P0(b)),{demarrer(){y(),A(),w(P0(b)),C=0,E=!0,!Aie()&&!k.running&&k.start()},arreter(){k.stop(),w(P0(b))}}}const am="http://www.w3.org/2000/svg",Zf=" ",As={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},kie={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},T0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let Fi=!1,ed=null,hu="pixele",si=null,Ra="",W3=null,ZD=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function i0(e,t,n){const o=document.createElementNS(am,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Gn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Xi=(e,t,n)=>`${Gn(e)} ${e>1?n:t}`;function cm(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const Lie=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Eie(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const Sie=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Pie(){const e=ue("div","carnet-vol"),t={duree:R0(nT),score:R0("zephyr"),distance:R0(tT)},n=kt.dernierVol;for(const[o,r]of Lie){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Eie(a,s):o==="distance"?a.append(Gn(s),ue("small","","m")):a.textContent=Gn(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=ue("div",l?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Sie(c):o==="distance"?`${Gn(c)} m`:Gn(c);f.append(d,ue("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${Zf}: ${p}`)),i.append(f)}e.append(i)}return e}function Tie(){const{n:e,nuls:t}=kt.vols;if(e===0)return null;const n=`sur${Zf}${Gn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Gn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function eR(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&Ra&&(Ra="",lm()),H3(e),L("carnetFermer").focus({preventScroll:!0})}),o}function tR(){const e=new Map(Br.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:kt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Die(e){if(e==="pixele"){const t=tR().titres.length;return["films",t>0?Xi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=kt.reconnus("carte").length;return["pays",t>0?Xi(t,"pays","pays"):"pays"]}return null}const Rie=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Bie(){const e=ue("div","carnet-liste");for(const t of ql){const n=kt.niveaux(t),o=ue("div",t===hu?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",_b[t]);r.type="button",r.setAttribute("aria-pressed",String(t===hu));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${_b[t]}, ${Xi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=Die(t);a&&i.append(eR(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(ue("i",Rie(l)));o.append(i,c),o.addEventListener("click",()=>Iie(t)),e.append(o)}return e}function Fie(e,t){const{haut:n,rayon:o,bord:r}=T0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*T0.pas],c=document.createElementNS(am,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(i0("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(i0("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/T0.grains-.1}`}));else{const m=l.gagnes>0;c.append(i0("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(i0("circle","carnet-coeur",{cx:d,cy:h,r:T0.coeur}))}const p=i0("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function nR(){const e=D("carnetMontee");e&&(ae(e),e.append(Fie(kt.niveaux(hu),e.clientWidth||T0.largeur)))}const a0=e=>`moy. ${Gn(e/1e3,1)}${Zf}s`,$ie={pixele:a0,memoire:a0,carte:a0,compte:a0,pansophie:a0,code:e=>`${Gn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Zf}${Gn(e/1e3,2)}${Zf}s`};function oR(){const e=L("carnetDetail");ae(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of kt.niveaux(hu)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",Xi(o.joues,"joué","joués")),ue("span","",Xi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",$ie[hu](o.moyenne)))),n.append(r)}e.append(t,n),nR()}function Iie(e){hu=e;for(const t of uo(".carnet-jeu",L(As.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}oR()}function _ie(){const e=L(As.stats);ae(e);const t=ue("div","carnet-sous-vol"),n=Tie();n&&t.append(n),t.append(eR("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(Pie(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(Bie(),s),e.append(o,r),oR()}function qie(){const e=L(As.films);ae(e);const{titres:t,annees:n}=tR();if(t.length===0){cm(e,"Aucun titre",` reconnu sur ${Gn(Br.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}cm(e,Xi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Gn(Br.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Oie(e){const t=UT(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(am,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(am,"path");return c.setAttribute("d",t.d),a.append(c),a}function lm(){const e=L(As.pays);ae(e);const t=new Set(kt.reconnus("carte")),n=si?si.filter(i=>t.has(i.fr)).length:t.size,o=si?` sur ${Gn(si.length)}`:"",r=n>0?cm(e,Xi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):cm(e,"Aucun pays",` reconnu${o}`);if(Ra&&t.has(Ra)&&r.append(` · ${Ra}`),!si)return;const s=ue("div","carnet-pays carnet-corps");for(const i of si){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Oie(i)),a.addEventListener("click",()=>{Ra=i.fr;const c=e.scrollTop;lm(),e.scrollTop=c}),s.append(a)}e.append(s)}function Uie(){const e=L(As.jour);ae(e);const t=ue("div","carnet-jour"),n=Ci.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Gn(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${Xi(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{um(),Ci.armer(),ZD()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function H3(e,t=!0){const n=As[e??"stats"],o=As[ed??"stats"],r=L(n);if(!(n===o&&r.classList.contains("ouverte"))){L("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(As)){const i=L(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,ed=e,L("carnetTitre").textContent=kie[e??"stats"]}}function T8(){const e=ed;e&&(H3(null),L(As.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Nie(){return Fi}function Y3(e){fie(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Qie(){const e=D("carnet");Fi||!e||(Fi=!0,Ra="",_ie(),qie(),lm(),Uie(),si||OT().then(t=>{si=t,Fi&&lm()},()=>{}),H3(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),W3?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function um(e=!1){if(!Fi)return;Fi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),W3?.arreter(),die(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function jie(e){ZD=e;const t=L("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Qie()}),W3=Cie(L("carnetFermer")),L("carnetFermer").addEventListener("click",()=>{ed?T8():um(!0)}),window.addEventListener("resize",()=>{Fi&&nR()}),Lr(n=>!Fi||n.key!=="Escape"?!1:(ed?T8():um(!0),!0),{section:"home",priority:1})}const Oh={fenetre:450,appui:120,lent:400};function D8(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Gie{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Oh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Oh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Oh.fenetre&&r.t<=t-Oh.appui);return o.length?D8(o):n.length?D8(n):null}}const w1=3e3,rR=1.2,$x=60,Zs=20,cs=.75,td=42*cs,sR=23*cs;function zie(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Vie=(()=>{const e=zie(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<w1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=td/cs;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*cs});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*cs});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*cs});else{const c=(25+e()*33)*cs,l=(9+e()*9)*cs;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function Jie(e,t){return((e.x-t)%w1+w1)%w1-$x}function iR(e,t){const n=[];for(const o of Vie){const r=Jie(o,e);r<-$x||r>t+$x||n.push({...o,x:r})}return n}function R8(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function B8(e,t,n,o){for(const r of iR(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+sR;e.fillStyle=nt;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+td,i+c*a),e.lineTo(s+td/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=H,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")R8(e,s-r.s/2,i-r.s/2,r.s,r.s,4*cs);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&R8(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Gc=.5;class Wie{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Zs)*Gc),l=Math.ceil((n+2*Zs)*Gc);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(Gc,0,0,Gc,Zs*Gc,Zs*Gc),a.globalAlpha=1,a.clearRect(-Zs,-Zs,t+2*Zs,n+2*Zs),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),B8(a,n,t,o)):B8(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Ge=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},pu=e=>1-(1-Math.max(0,Math.min(1,e)))**3,mu=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Hie=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function aR(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const Po={descente:56,remontee:38,pose:40},th=(()=>{let e=0;const t={};for(const n of Object.keys(Po))t[n]=e,e+=Po[n];return t.fin=e,t})(),Yie=th.fin,F8=440,$8=22,Xie=.82;function cR(e,t){const n=th,o=-t*Xie;if(e<n.remontee){const r=e/Po.descente;return F8+(o-F8)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/Po.remontee;return o+($8-o)*mu(r)}if(e<n.fin){const r=(e-n.pose)/Po.pose;return $8*(1-mu(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Kie(e,t){const n=aR(),o=th;if(n.saut=cR(e,t),e<o.remontee){const r=e/Po.descente,s=Ge((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/Po.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Ge(r),n.sy=.96+.04*Ge(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/Po.pose,s=1-Ge(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Zie(e,t){const n=th,o=[],r=cR(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Ge(e/Po.descente*1.6):1-Ge((e-n.remontee)/Po.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(Po.remontee+Po.pose);o.push([0,1/(1+Math.max(0,r)/70),Ge((s-.4)/.6)])}return o}const zc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function eae(e){const t=(e%400+400)%400;let n=0;for(;n+1<zc.length&&zc[n+1][0]<=t;)n++;const o=zc[(n+zc.length-1)%zc.length][1],[r,s]=zc[n],i=Ge((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function I8(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Ix=170,lR=300,A1=34;function tae(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(I8(e%197),I8(e%431-14)),peur:0,regard:eae(e),rieur:!1};if(t&&e>=Ix){const r=(e-Ix)%lR;if(r<10){const s=Ge(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<A1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<A1+10){const s=Math.sin(Math.PI*(r-A1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const In={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},X3=Math.PI/2;function nae(e){return-X3*Hie((e-In.rotation)/In.rotationDuree)}const oae=!1;function uR(e,t){return 0}function rae(e){const t=(n,o)=>({k:pu(n/In.flecheTrace),alpha:1-Ge((n-o)/14)});if(e>=In.fleche&&e<In.flecheFin+14)return t(e-In.fleche,In.flecheFin-In.fleche);if(e>=In.rappel){const n=(e-In.rappel)%In.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function fR(e){return e===270||e===-90?1:-1}const ha={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function dR(e,t=Math.random){const n=()=>({tours:Math.min(ha.toursMax,Math.floor(t()*(ha.toursMax+1)))+.25,duree:Math.round(ha.dureeMin+t()*(ha.dureeMax-ha.dureeMin))});return{oiseau:{...n(),tours:ha.oiseau},lettres:Array.from({length:e},n)}}function sae(e){return 1-(1-Math.max(0,Math.min(1,e)))**ha.freinage}function hR(e,t,n=.25){return t*n*4*X3*(1-sae(e))}const pR={ecart:5};function iae(e){return Math.max(0,...e.lettres.map((t,n)=>n*pR.ecart+t.duree))}function aae(e,t,n,o){return hR((t-e*pR.ecart)/o.duree,n,o.tours)}const _x=34;function cae(e,t,n){return(e+t*X3)*(1-mu(n/_x))}const lae=34;function uae(e,t,n){if(!(n||!(t>=0&&t<lae))){if(t<7){const o=pu(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const fm=60;function fae(e){return e===null||e<=0?1:1-2*Ge((e-10)/35)}function K3(e,t){return t.h>0?e.h/t.h:1}function dae(e,t,n,o){const r=K3(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of iR(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+td):d.x;f.push({t:"gate",x:i(p),w:td/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+sR)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function hae(e,t){return rR/K3(e,t)}function pae(e,t,n){const o=K3(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function mae(e){return mu(e/fm)}function gae(e){return Ge((e-fm*.4)/(fm*.6))}const Ft={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function mR(){const e=Ft.touche-Ft.entre,t=Ft.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Ft.entre,plane:Ft.entre+e*.38,freine:Ft.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const gR=(22.4-12)/24,go=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function zg(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function Uh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function _8(e){const t=Ft.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Ft.ecart+n:e.oiseau.gauche-Ft.ecart-n,a={x:e.cible.x+8*Ft.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function yae(e){return[[e.entre,Ft.battements],[e.plane-.06,Ft.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function bae(e){return[[e.entre,Ft.ailes],[e.plane-.06,Ft.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Ft.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function xae(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Vc=1/240;class vae{constructor(t){this.scene=t}horaire=mR();signature="";phases=[];parcours=[];longueurs=[];ficelle=new ND;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+gR*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=yae(n),r=Math.ceil((n.fin-n.entre)/Vc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Vc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*go(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Vc,a+=2*Math.PI*zg(o,g)*Vc}const l=i[Math.round((n.touche-n.entre)/Vc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=_8(this.scene),d=[0];let h=Uh(f,0);for(let m=1;m<=400;m++){const g=Uh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Vc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=_8(o),i=Ft.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=Uh(r,c);const d=Uh(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=zg(bae(n),t);t>n.freine+.08&&t<n.touche&&(p=Ft.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=zg(xae(n),t)+p*Math.sin(h);const g=i*26*go(n.touche-.02,n.touche+.06,t)*(1-go(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*go(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-go(n.freine-.1,n.freine+.1,t)),b+=-13*go(n.freine-.06,n.freine+.2,t)*(1-go(n.touche-.1,n.touche,t));const w=go(n.plane-.05,n.plane+.15,t)*(1-go(n.freine-.15,n.freine,t))*go(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;l+=Ft.balance*Math.sin(C)*w,b+=7*Math.cos(C)*w,y+=5*Math.cos(C)*w,m-=5*Math.cos(C)*w}else{const A=(k,P)=>t>=k?P*Math.exp(-(t-k)/.08)*Math.cos((t-k)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const C=(k,P,S)=>t>=k?P*Math.exp(-(t-k)/.28)*Math.sin((t-k)*S):0;if(b=C(n.touche,-11*i,13)+C(n.reTouche,Ft.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const k=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*k*k*(3-2*k),f=o.cible.y-9*i*4*k*(1-k)}else l=o.cible.x,f=o.cible.y;const E=go(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=go(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:l,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let q8=null;function Mae(){return typeof Path2D>"u"?null:(q8??=tie.map(e=>new Path2D(e)),q8)}let Jc=null;function wae(e){return Jc??=document.createElement("canvas"),(Jc.width!==e.width||Jc.height!==e.height)&&(Jc.width=e.width,Jc.height=e.height),Jc.getContext("2d")}function Aae(e,t,n,o,r){const s=Mae();if(!s||t.fini)return;const i=wae(e.canvas);if(!i)return;const a=n/24,c=o/a,l=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+gR*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),l(i);const M=WD(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(ps(A.pts,A.ferme)));i.lineWidth=c*Mo.tranche,i.stroke(new Path2D(ps(eie))),i.globalCompositeOperation="destination-out";const x=new Path2D(ps(M.gomme,!0));i.lineWidth=c+2*gl.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),l(e),e.lineWidth=c*Mo.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(ps(A.pts)));for(const A of M.bords)e.fill(new Path2D(ps(HD(A,c,c*Mo.ecrit),!0)));e.translate(0,gl.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const Co={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Cae='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',kae=44,yR=30,bR=34,xR=9;(Co.texte.length-1)*xR+yR+bR;function Lae(e,t){return`${e.poids} ${t}px ${Cae}`}function vR(e,t,n){e.font=Lae(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function O8(e,t,n,o,r){const s=vR(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function U8(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=vR(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*xR,p=Math.max(0,Math.min(1,h/kae)),m=Math.max(0,Math.min(1,(h-yR)/bR)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=l,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=H,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=H,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(l+y/2,n-A),e.rotate(b),e.translate(-(l+y/2),-(n-A))}x(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const ms=3,nd=20,N8=nd+th.remontee,gu=nd+Yie,Vg=mR().fin*60,MR=gu-30,Eae=12,Sae=72,wR=60,Pae=40,Tae=90,Je={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let $i=null,Kr=null,qx=null,AR=0,ce=0,ve="repos",$e=!1,dm=0;const Ut=1/0;let yu=Ut,bu=Ut,kr=Ut,of=-1,hm=0,CR=Math.random,Va=dR([...Co.texte].length,CR),od=0,pm=0,Jg=null,br=Ut,B2=Ut,nh=Ut,oh=Ut,mm=Ut,F2=!1,gm=null,Zn=null,Ii=null,To=null,nr={x:0,y:0},rd=!1,sd=!1,to=null,rf=!1,Do=!1,Z3=Ut,$2=0,C1=1,Ox=0,sf=null,id=!1,_i=null,ad=!1;function qs(){return typeof matchMedia=="function"&&matchMedia(gd).matches}function Dae(){if(!Do)return null;if(_i)return _i.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Rae=56;function Tn(){const e=Kr?.width??0,t=Kr?.height??0,n=t>e,o=t/2,r=Dae();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Rae:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function kR(e){return e.h/2-11*ms-(e.port?56:22)}function LR(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Kr||!t)return null;const n=Kr.ctx,o=Co.taille*e.titreEch,r=O8(n,e.cx,Co,o,0),s=O8(n,e.cx,Co,o,[...Co.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*ms;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function Q8(e,t){if(!$e&&e<nd)return null;let n=t.cx,o=t.cy,r=ms,s;$e?s=aR():e<gu?s=Kie(e-nd,kR(t)):s=tae(e-gu,ve==="repos"),n+=s.dx,$e||uae(s,e-yu,qs());let i=0;if(e>=bu&&e<kr){const h=e-bu;i=uR();const p=(h-In.rotation)/In.rotationDuree;!$e&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-kr;if(a>=0&&!$e&&oae){i=cae(hm,of,a);const h=Math.abs(hm+of*(Math.PI/2));if(h>.1&&a<_x){const p=a/_x;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Ge(p*1.4)))}}else if(a>=0&&!$e&&a<Va.oiseau.duree){const h=a/Va.oiseau.duree;i=hR(h,of,Va.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Ge((h-.75)/.25))}ve==="calibre"&&e>=br&&(n+=nr.x,o+=nr.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(nr.x,nr.y)/12)));const c=e-nh;!$e&&c>=0&&c<wR&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-oh;if(f>=0&&Zn)if(f<Je.elan){const h=Ge(f/Je.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Je.elan)/(Je.pose-Je.elan)),p=mu(h);n=Zn.de.x+(Zn.vers.x-Zn.de.x)*p,o=Zn.de.y+(Zn.vers.y-Zn.de.y)*p,r=ms+(1-ms)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-Ge(h*2)}let d=o+s.dy*(r/ms)-s.saut*(r/ms)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function Bae(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=H,Tm(e,t.o.queue),e.fill(),t.o.rieur?L$(e):bd(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Fae(e,t,n){if(t.ombre<=0)return;const o=ce-nd;if(!$e&&o>=0&&ce<gu){for(const[i,a,c]of Zie(o,kR(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/ms),3.6*s*(t.s/ms),0,0,7),e.fill(),e.restore()}function $ae(){const e=[],t=Math.min(yu,ce);for(let n=gu+Ix+A1;n<t;n+=lR)e.push([n,.45]);return qs()||e.push([yu+24,.35]),e}function Iae(e,t){const n=t.base+11*t.s+3;for(const[o,r]of $ae()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=nt;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*pu(i)*(.6+l*.3)),n-2-6*pu(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function _ae(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function qae(e,t){if(ce<bu)return;const n=(1-od)*(1-Math.min(1,Math.max(0,ce-kr)/10));if(n<=0)return;const o=ce-bu,r=$e?-Math.PI/2:nae(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=H,e.lineWidth=1,e.lineCap="round";const a=$e?1:Math.min(1,o/In.trace);if(e.setLineDash([a*640,9999]),_ae(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*($e?1:Ge((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=kr)return;const c=$e?{k:1,alpha:1}:rae(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=H,e.fillStyle=H,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*Ge((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function Oae(e,t){if(ve==="calibre"&&ce>=br){const r=ce-br;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=H,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*pu(a),0,7),e.stroke(),e.restore()}return}const o=ce-nh;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Ge(r),e.strokeStyle=H,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*pu(r),0,7),e.stroke(),e.restore()}}function Uae(e,t){const n=Zn?.cadre;if(!n)return;const o=Ge(t/.5),r=Ge((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=H,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let bl=0,j8=-1;function ER(e){Math.abs(e-j8)<.004||(j8=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function G8(e,t,n){bl=1-(1-bl)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function e5(){if(!Kr)return;const e=Kr.ctx,t=Tn();e.clearRect(0,0,t.w,t.h),bl=0;const n=ce-oh;let o=n>=0?1-Ge((n-Je.voile[0])/(Je.voile[1]-Je.voile[0])):1;if(Do){o=Math.min(o,1-Ge((ce-B2)/Tae));const i=1-Ge((ce-Z3)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,bl=1-(1-bl)*(1-i*o),e.fillStyle=Ye,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&G8(e,t,o),qx?.cacher()}else{const i=$e?1:Ge(ce/50);id=t.port&&qs(),qx?.dessiner(t.w,t.h,$2,i*.85,o,id?"couche":"droit"),o>0&&G8(e,t,o)}n>=0&&!Do&&Uae(e,(n-Je.cadre[0])/(Je.cadre[1]-Je.cadre[0]));const r=to&&n<0?to.etat(ce/60):null;if($e||ce>=N8){const i=Co.taille*t.titreEch;if(n<Je.titre[0]||!Zn?.titre)n<Je.titre[0]&&U8(e,t.cx,t.titreY,Co,i,$e?1/0:ce-N8,rf?0:1,Nae());else{const a=mu((n-Je.titre[0])/(Je.titre[1]-Je.titre[0])),c=Zn.titre,l={...Co,esp:Co.esp+(c.esp-Co.esp)*a};U8(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,rf?0:1-Ge((a-.7)/.3))}}const s=Q8(ce,t);if(s&&rd===!1){if(Fae(e,s,t),n<0&&Iae(e,s),qae(e,t),Oae(e,t),n>=Je.elan&&n<Je.pose+12){e.save(),e.fillStyle=nt;for(let i=1;i<=5;i++){const a=Q8(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Ge((n-Je.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Bae(e,s)}r&&to&&!r.fini&&!rf&&(Xse(e,to.ficelle.points(),to.scene.taille/48,H),Aae(e,r,to.scene.taille,1.5,H)),ER(bl)}function Nae(){const e=ce-kr;if(!($e||!(e>=0)||e>iae(Va)))return t=>aae(t,e,of,Va.lettres[t])}let Ux="";function SR(e){const t=D("accueilMot");if(!t)return;let n="",o="";ve==="tourne"?n="Tourne ton téléphone":ve==="calibre"&&ce>=br?(n="Calibre ton téléphone",o="Appuie sur l’écran"):ve==="note"&&(n="C’est noté"),t.classList.toggle("attend",ve==="calibre"&&!$e&&ce-br<Pae);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Ux)return;Ux=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Qae(){if(Tn().port&&qs()){PR();return}TR()}function PR(){ve="tourne",bu=ce,B2=Ut,kr=Ut,od=pm=0,Jg=null,sf=null,To?.(),To=F2?f7(e=>{if(ve!=="tourne")return;Jg??=e.roll,sf=e.roll-Jg;const t=Math.abs(sf);pm=Math.max(0,Math.min(1,(t-12)/30))}):null}function TR(){if(!F2||ad){jx(V8());return}ve="calibre",br=ce+V8(),B2=br,Ii=new Gie,mm=Ut,To?.(),To=f7((e,t)=>{ve!=="calibre"||!Ii||ce<br||(Ii.ajouter(e,t),mm=ce)})}function DR(e){if(!$i||!Kr||ve==="depart"||ve==="parti")return;const t=!$e&&qs()&&!e.port;if(t&&!Do){const n=id;id=!1;const o=fR(_R());$i.ouvrirApercu(n?(r,s)=>jae(e,o,r,s):void 0),Do=!0,Z3=n?-Ut:ce,D("taw")?.classList.add("apercu","entree-titre"),BR()}else!t&&Do&&(I2(),D("taw")?.classList.remove("apercu","entree-titre"),$i.fermerApercu(),Do=!1)}function z8(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function jae(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=z8("#tawCanvas",s,i),l=z8("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return _i={t:ce,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:dae($2,a,f,t),allure:hae(a,f)}}const t5=()=>document.querySelector("#taw .g-cadre"),RR=()=>document.querySelector("#taw .g-bande");function BR(){if(!_i)return;const e=ce-_i.t,t=t5(),n=RR();if(e>=fm||!t){I2();return}const{canevas:o,ecran:r,origine:s}=_i,i=mae(e),a=pae(i,r,o),c=gae(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function I2(){_i=null,D("taw")?.classList.remove("liaison");const e=t5();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=RR();t&&(t.style.opacity="")}function Gae(e){const t=t5();if(!_i||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function zae(){const e=Math.max(0,ce-Ox);if(Ox=ce,$e)return;const t=ve==="tourne"&&F2?fae(sf):1;C1+=(t-C1)*.3,$2+=rR*C1*e}let Nx=!1;function FR(e){const t=Nx&&!e.port;Nx=e.port,!(!t||!qs())&&(ve==="repos"||ve==="demande"||ve==="tourne")&&$R()}function $R(){hm=ve==="tourne"?uR():0,kr=ce,of=fR(_R()),Va=dR([...Co.texte].length,CR)}function V8(){return kr===Ut?0:Math.max(0,kr+Va.oiseau.duree+Eae-ce)}function IR(e){rf=qs()&&!e.port&&ve!=="repos"&&ve!=="demande"}function Qx(){zae(),FR(Tn()),DR(Tn()),BR(),sd&&ve==="repos"&&ce>=MR&&ym();const e=Tn();if(ve==="demande")gm!==null&&($e||qs()||ce-yu>=24)&&Qae();else if(ve==="tourne")od+=(pm-od)*.3,e.port||(kr===Ut&&$R(),To?.(),To=null,TR());else if(ve==="calibre"&&Ii){if(e.port&&qs()){PR();return}const t=Ii.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};nr={x:nr.x+(n.x-nr.x)*.3,y:nr.y+(n.y-nr.y)*.3},ce-br>Sae&&mm===Ut&&(To?.(),To=null,jx())}else if(ve==="note")ce-nh>=($e?20:wR)&&jx();else if(ve==="depart"){const t=ce-oh,n=D("taw");Do&&t>=Je.voile[0]&&n?.classList.remove("apercu"),t>=Je.titreReel&&n?.classList.remove("entree-titre"),t>=Je.bande&&n?.classList.remove("entree-bande"),t>=Je.pose&&!rd&&(rd=!0,Do?Xt.finApercu({garderTenue:ad}):Xt.envol()),t>=Je.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Je.fin&&qR()}}function _R(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Vae(){if(ve!=="calibre"||!Ii||ce<br)return;const e=Ii.reference(performance.now());e&&VY(e),ad=!0,To?.(),To=null,ve="note",nh=ce,nr={x:0,y:0}}function jx(e=0){if(!$i)return;if(ve="depart",oh=ce+e,Do){Xt.choisirDepart(Je.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Zn=Gae(J8);return}if($e){$i.ouvrirVol(ad),Xt.envol(),rd=!0,qR();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),$i.ouvrirVol(ad),Zn=J8()}function J8(){const e=Tn(),t=Xt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function qR(){ve="parti",ER(0),I2(),Do=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(dm),To?.(),To=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),$i?.fermerAccueil()}function OR(e){if(ve==="parti"||(ce=$e?ce+1:(e-AR)/1e3*60,Qx(),ve==="parti"))return;if(IR(Tn()),to&&ce<Vg&&(to.scene=LR(Tn())??to.scene),to?.avancerFicelle(ce/60),to&&ce>=Vg){const n=to.relaisFicelle();n&&uie(n)}e5(),SR(Tn());const t=D("accueilJouer");t&&(t.disabled=ve!=="repos"),Y3(ve==="repos"&&!sd&&($e||ce>=Math.max(gu,Vg))),dm=requestAnimationFrame(OR)}function ym(){if(!(ve!=="repos"||Nie())){if(Y3(!1),!$e&&ce<MR){sd=!0,Pp();return}sd=!1,yu=ce,ve="demande",gm=null,Pp().then(e=>{F2=e,gm=e,$e&&Qx()}),$e&&Qx()}}function Jae(){if(!Kr)return;Kr.measure(),Nx=Tn().port,cancelAnimationFrame(dm),$e=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,AR=performance.now(),ce=0,ve="repos",yu=bu=kr=br=B2=nh=oh=Ut,od=pm=0,hm=0,rf=!1,mm=Ut,gm=null,Zn=null,Ii=null,rd=!1,sd=!1,Do=!1,Z3=Ut,I2(),$2=0,C1=1,Ox=0,sf=null,id=!1,D("taw")?.classList.remove("apercu"),nr={x:0,y:0},Ux="",D("accueilMot")?.classList.remove("on"),Ci.quitter(),um();const e=$e?null:LR(Tn());to=e?new vae(e):null,Y3($e),e5(),dm=requestAnimationFrame(OR)}function Wae(e){$i=e,qx=new Wie(L("accueilFond")),Kr=ov(L("accueilCanvas"),()=>{ve!=="parti"&&(DR(Tn()),IR(Tn()),FR(Tn()),e5(),SR(Tn()))}),L("home").addEventListener("click",ym),L("home").addEventListener("pointerdown",Vae),Lr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(ym(),!0),{section:"home"})}const Hae=new Set(["parfait"]),Yae=8e3;let xu=null,af=0,yo=null;function UR(){return xu?D(xu.section):null}function NR(){return!!UR()?.querySelector(".g-over.show")}function Xae(){yo?.classList.remove("on")}function Kae(){if(af=0,!xu||NR())return;const e=UR()?.querySelector(".g-cadre");e&&(yo||(yo=document.createElement("button"),yo.type="button",yo.className="link g-passe",yo.textContent="Je passe",yo.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Zae()})),yo.parentElement!==e&&e.appendChild(yo),yo.offsetWidth,yo.classList.add("on"))}function Zae(){const e=xu;!e||NR()||e.passer()}function ece(e){n5(),!Hae.has(e.key)&&(xu=e,af=setTimeout(Kae,Yae))}function n5(){af&&clearTimeout(af),af=0,Xae(),yo?.remove(),xu=null}const bm=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function tce(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=xt.vie[0]+(xt.vie[1]-xt.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=xt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(xt.monte[0]+(xt.monte[1]-xt.monte[0])*a),M=xt.frein,x=xt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*xt.flotte*bm(f*2),C=t/l;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const nce=xt.effrite+xt.vie[1],oce={cote:150,haut:140,bas:260};let k1=null;function Gx(){k1?.boucle.stop(),k1?.cv.remove(),k1=null}function rce(){return D1.map(e=>jv(e,1))}function sce(e,t){return xt.effrite*bm(e+(t-.5)*.25)}function ice(e,t){const n=bm(e/(t*xt.vert));return{vire:n*n*(3-2*n),installe:bm(e/xt.installe)}}const ace=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function cce(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function lce(e){if(Gx(),cce())return!1;const t=aS(e,oce);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let S=0;S<i.length;S++)m.push(a[S]*r+i[S]);const{morceaux:g}=rP(s,r,t.ch,m,{forme:"papier",petite:xt.petit*o,grande:xt.grand*o,long:xt.long},Math.random),y=iP(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const S of g)b=Math.max(b,Math.hypot(S.cx/o-h,(S.cy/o-p)*2));const M=sP(g),x=rce(),A=g.map((S,T)=>{const $=S.cx/o,B=S.cy/o,_=[0,0,0,0,0,0,0].map(()=>Math.random()),F=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:$,y:B,ox:h,oy:p,h:_},m:S,place:M.places[T]??{x:0,y:0},depart:sce(Math.hypot($-h,(B-p)*2)/b,Math.random()),teinte:F,papier:S.pixels.length>=o*o,parti:!1}}),w=Ab(s,r,g,M),C=Ab(s,r,g,M,S=>ace(A[S]?.teinte??"#16160F"));if(!w||!C)return!1;let E=0;const k=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const S of A){const T=tce(S.p,E-S.depart);if(!T)continue;const $=xt.vie[0]+(xt.vie[1]-xt.vie[0])*S.p.h[2],{vire:B,installe:_}=ice(E-S.depart,$),F=S.m,R=F.x1-F.x0+1,U=F.y1-F.y0+1,O=R/o,W=U/o,j=F.x0/o-S.p.x,Y=F.y0/o-S.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*_),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*_),B<1&&(n.globalAlpha=T.alpha*(1-B),n.drawImage(w,S.place.x,S.place.y,R,U,j,Y,O,W)),!(B<=0))if(S.papier){n.globalAlpha=T.alpha*B*(1-B),n.drawImage(C,S.place.x,S.place.y,R,U,j,Y,O,W),n.globalAlpha=T.alpha*B,n.fillStyle=S.teinte;const ee=F.long?2:3,le=F.long?4.5:3,z=O+(ee-O)*B,Q=W+(le-W)*B;n.fillRect(-z/2,-Q/2,z,Q)}else n.globalAlpha=T.alpha*B,n.drawImage(C,S.place.x,S.place.y,R,U,j,Y,O,W)}n.globalAlpha=1},P=ea({step(){E+=1e3/fo;for(const S of A)S.parti||E<S.depart||(S.parti=!0,y.retirer(S.m));return E<nce?!0:(Gx(),!1)},draw:k});return cS(t,"zconfettis"),k(),k1={boucle:P,cv:t.cv},P.start(),!0}const uce=420,W8=280,fce=50,_2=380,o5=160,Wc=560,QR=180,jR=o5+20+_2,Wg=jR+QR,ii=o5+20+_2,zx=uce,dce=380,Hg=170,c0=1900,GR="rgba(22,22,15,0.08)",zR="var(--slow)",VR="var(--bouclier)",Pc=new Map,Vx=new Map;let Io=null,JR=null;function hce(e,t){for(const n of e)Pc.set(n.key,n);JR=t}function Jx(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function r5(){D("defiBanner")?.classList.remove("on")}let fi=null,vu=!1,cf=null,ai=null,s5="0%",xm="0%",Wx=0;function pce(){vu&&q2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),cf=e.parentElement,!cf))return;ai=document.createElement("div"),ai.dataset.zspacer="1",ai.style.height=`${o.bottom-n.top}px`,ai.style.width="100%",ai.style.pointerEvents="none",cf.insertBefore(ai,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=GR};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Wx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";s5=a(s),xm=a(i),s&&(s.style.height="100%",s.style.background=zR),i&&(i.style.height="100%",i.style.background=VR,i.style.marginLeft="auto"),document.body.append(e,t),fi=e,vu=!0,Xt.holdGauges(!0)}function q2(){if(vu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",s5],["tawWipeFill",xm]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??cf;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}ai?.remove()}D("zTimebar")?.remove(),Xt.holdGauges(!1),fi=null,vu=!1,cf=null,ai=null}let wt=null,no=null,D0=null,Il=null;function mce(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(O2(),wt=document.createElement("div"),wt.id="zHud",wt.style.left=`${o.left}px`,wt.style.top=`${o.top}px`,wt.style.width=`${o.width}px`,wt.style.height=`${o.height}px`,no=t.cloneNode(!0),no.removeAttribute("id"),no.removeAttribute("aria-live"),no.style.left=`${r.left+r.width/2-o.left}px`,D0=n.cloneNode(!0),D0.removeAttribute("id"),D0.style.left=`${s.left+s.width/2-o.left}px`,wt.append(no,D0),document.body.appendChild(wt),document.body.classList.add("zhud"),Il=e,e.style.visibility="hidden")}let i5=!1,lf=null;function gce(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function cd(){if(!i5||!wt||!no)return;const e=parseFloat(wt.style.left)||0,t=parseFloat(wt.style.top)||0,n=e+(parseFloat(wt.style.width)||0)/2,o=no.getBoundingClientRect().width,r=mt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?gce():0,a=s+i+o;no.style.left=`${n+a/2-o/2-e}px`,r&&mt.placer(n-a/2+s/2,t)}function yce(){if(a5(),!(!wt||!no)){if(i5=!0,typeof ResizeObserver=="function"){lf=new ResizeObserver(()=>cd()),lf.observe(no);const e=mt.bloc();e&&lf.observe(e)}cd()}}function a5(){lf?.disconnect(),lf=null,i5=!1}function bce(){const e=Il,t=wt;Sce(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${Hg}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${Hg}ms ease`,t.style.opacity="0"),Il=null,window.setTimeout(()=>{O2(),e&&(e.style.transition="",e.style.opacity="")},Hg)}function O2(){a5(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Il&&(Il.style.visibility=""),Il=null,wt=null,no=null,D0=null}function c5(){return Io?Pc.get(Io)??null:null}function l5(){const e=c5();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Hx(e){if(!fi||!Io||l5())return;const t=c5();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(fi.style.transition="top .30s cubic-bezier(.42,0,.18,1)",fi.offsetWidth):fi.style.transition="none",fi.style.top=`${r.top}px`)}function Yx(e){if(!wt||!Io||l5())return;const t=c5();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(wt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",wt.offsetWidth):wt.style.transition="none",wt.style.top=`${o.top}px`,cd())}function H8(){Hx(!1),Yx(!1)}function Y8(e){return e.filter(t=>t==="plein").length}function X8(e,t){ae(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function xce(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function vce(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Mce={diamonds(e){if(!no)return;const t=no;if(t.classList.contains("dia")){const n=Y8(xce(t));X8(t,e),Y8(e)>n&&vce(t),cd();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),X8(t,e),t.style.opacity="1",cd()},170)},entame(e){mt.entamer(e)},time(e){const t=fi?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||K.miseGardee)&&mt.acquire(),Oce()}};function wce(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Ace(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Cce(){const e=Xt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Xt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Wc}ms ${s}`,`top ${Wc}ms ${s}`,`font-size ${Wc}ms ${s}`,`letter-spacing ${Wc}ms ${s}`,`text-indent ${Wc}ms ${s}`,`font-weight ${Wc}ms ${s}`].join(", "),r.style.left=`${Ace(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function kce(){const e=D("tawLives");e&&uo(".heart",e).forEach((t,n)=>{const o=90+n*fce;t.style.transition=[`transform ${W8}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${W8}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Lce(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=o5+20+_2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Ece(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Wx>0?Wx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${ii}ms ease`,f.style.backgroundColor=GR;n.style.transition=`background-color ${ii}ms ease, width ${ii}ms ${r}`,n.style.backgroundColor=zR,n.style.width=s5,o.style.transition=[`background-color ${ii*.6}ms ease`,`width ${ii}ms ${r}`,`margin-left ${ii}ms ${r}`].join(", "),o.style.backgroundColor=VR,o.style.width=xm,o.style.marginLeft=`calc(100% - ${xm})`}function Sce(){const e=D("tawLives");if(e)for(const t of uo(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Pce(){const e=D("tawLives");if(e)for(const t of uo(".heart",e))t.style.transition=[`transform ${zx}ms cubic-bezier(.42,0,.2,1)`,`opacity ${zx*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function Tce(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${_2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Dce(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${ii}ms ease`,t.style.opacity="1")}}function Mu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of uo(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(vu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of uo(".zmorph-title"))o.remove()}let Xx=null;function WR(e="taw"){ld();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Xx=o}function ld(){Xx?.remove(),Xx=null}let Kx=null;function Rce(e,t,n){if(u5(),!e||!t||!(t.width>0))return;const o=Bce(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),Kx=o,n?lce(o):cP(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${dce}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Bce(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of uo("[id]",t))n.removeAttribute("id");for(const n of uo("button",t))n.remove();return t.className="zover",Lq(t),t}function u5(){Kx?.remove(),Kx=null}function Fce(){q2(),O2(),ld(),u5(),Mu(),document.body.classList.remove("zdefi")}let xl=null;const $ce="(orientation: landscape) and (max-height: 500px)";function Ice(e){const t=Pc.get(e);if(!t)return;if(f5(),wt){yce();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;xl=document.createElement("div"),xl.className="zscore-slot",n.insertAdjacentElement("afterend",xl);const o=xl,r=mt.origine();window.matchMedia($ce).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>mt.toEl(o))}function f5(){a5(),xl?.remove(),xl=null}function _ce(e){if(Vx.has(e.key))return;const t=D(e.againButtonId);Vx.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function HR(e){const t=Pc.get(e),n=Vx.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function qce(e,t=1){const n=Pc.get(e),o=JR;if(!n||!o)return;Io=n.key,_ce(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),h5()},r.style.display="none"),Ki("defi"),K.begin(n.key,t),kt.ramasser(n.key,t),K.setPresenter(Mce),document.body.classList.add("zdefi"),r5();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),K.setInjecting(!0),o(n.key),K.setInjecting(!1),n.begin(),ece(n);const l=D(n.section);l&&!Jx()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),Ice(n.key),requestAnimationFrame(()=>{Hx(!0),Yx(!0)}),setTimeout(()=>{Hx(!1),Yx(!1)},430)};if(Jx()){i();return}ud(!0),setTimeout(()=>ud(!1),Wg+480),pce(),WR(),hH(),wce();const a=Cce();kce(),n.key==="parfait"?Tce():Lce();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{mce(),s&&(s.style.transition=`opacity ${QR}ms ease`,s.style.opacity="0")},jR),setTimeout(ld,Wg+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(Mu,320)):setTimeout(Mu,120)},Wg)}let uf=0;function d5(){uf&&window.clearTimeout(uf),uf=0}function Oce(){d5(),uf=window.setTimeout(()=>{uf=0,h5()},Aq)}function ud(e){document.body.classList.toggle("zbascule",e)}let vm=!1,Zx=[];function Uce(){for(const e of Zx)clearTimeout(e);Zx=[],vm=!1}function h5(){if(d5(),!Io||vm)return;const e=Io,t=Pc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;n5(),t?.stop(),HR(e);const r=K.erreurs,s=K.miseGardee,i=K.end();if(kt.clore(i&&r===0),K.setPresenter(null),r5(),Jx()||!vu){ld(),K8(e,i,0,r,s),q2(),O2(),Mu();return}vm=!0,ud(!0),WR(t?.section),Rce(n,o,i),K8(e,i,c0,r,s),Mu(),bce(),Zx=[window.setTimeout(()=>{e==="parfait"?Dce():Ece()},c0-ii),window.setTimeout(Pce,c0-zx),window.setTimeout(()=>Nce(),c0),window.setTimeout(ld,c0+380)]}function K8(e,t,n,o=0,r=t){const s=Pc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(L("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-dP):0;a>0?window.setTimeout(()=>mt.evaporate(),a):mt.evaporate()}f5(),Io=null,Xt.resumeFromInjection(t,n,o,r)}function Nce(){vm=!1,ud(!1),q2(),u5(),Mu()}function Qce(){Uce(),_W(),Gx(),Xt.arreterSpectateur(),d5(),ud(!1),n5(),Fce(),mt.kill(),f5(),Io&&(HR(Io),Io=null),K.end(),kt.clore(!1),K.setPresenter(null),r5()}let Z8=!1;function jce(){Z8||(Z8=!0,lj(),window.addEventListener("resize",H8),window.addEventListener("scroll",H8,{passive:!0}),Lr(e=>e.key!=="Enter"||!Io||!l5()?!1:(e.preventDefault(),e.stopPropagation(),h5(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const U2=[ete,pte,Kte,fne,Kne,jse,yse],p5=["home","taw",...U2.map(e=>e.section)],YR={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Gce(){for(const e of p5){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function N2(){zce();for(const e of U2)e.stop();K.injecting?Xt.suspend():(Xt.stop(),mt.kill())}function XR(e){Gce(),e==="home"?L("home").style.display="":L(e).classList.add("show"),document.title=YR[e]??"Déclic"}function L1(){Qce(),N2(),XR("home"),Jae()}let ff=0;function zce(){ff&&window.clearTimeout(ff),ff=0,xr("main").classList.remove("cede")}function Vce(){if(ff)return;const e=xr("main");if(K.injecting||document.body.classList.contains("zbascule"))return L1();e.classList.remove("monte"),e.classList.add("cede");const t=nv(e);if(!(t>1))return L1();ff=window.setTimeout(()=>{L1(),e.classList.add("monte")},t)}function Jce(e){N2();for(const t of p5)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Xt.preparer({garderTenue:e})}function Wce(e){N2();for(const t of p5)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Xt.apercu(e)}function Hce(){Xt.stop(),L("taw").classList.remove("show")}function Yce(){L("home").style.display="none",document.title=YR.taw??"Déclic"}function Xce(e){const t=U2.find(n=>n.key===e);t&&(N2(),XR(t.section),t.begin())}function Kce(){Wae({ouvrirVol:Jce,ouvrirApercu:Wce,fermerApercu:Hce,fermerAccueil:Yce}),hce(U2,Xce);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Vce);const e=xr("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let ls=null,Yg=null;function Zce(e){if(!JV()||wz())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();N.origine.x=n.left+t.clientLeft-o.left,N.origine.y=n.top+t.clientTop-o.top}function ele(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function tle(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const KR=30,nle=3;let eC=KR,tC="",nC=null;function ole(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=nle)}function rle(e){if(++eC<KR)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...WV(),n,t.width,t.height];if(!ole(nC,o)||X$())return;eC=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=tle(t.height,n,i);r=ele(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(nC=o,r!==tC&&(tC=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function Xg(){if(ls){Zce(ls.ctx.canvas);const e=fC(),t=e?performance.now():0;ZV(ls.ctx,ls.width,ls.height),e?.("lavis",performance.now()-t),Az(),rle(ls.ctx)}Iq()}function sle(){if(Yg)return;const e=L("lavisFond");ls=ov(e,(t,n)=>{N.largeur=t,N.hauteur=n,Xg()}),N.largeur=ls.width,N.hauteur=ls.height,db(),document.addEventListener("visibilitychange",()=>{document.hidden||db()}),Yg=ea({step:BV,draw:Xg}),Yg.start(),Xg()}const ile=8,ale=90;function cle(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=ile&&n<=ale?n:0}function lle(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function oC(e=lle()){document.documentElement.classList.toggle("ampute",cle(e)>0)}let rC=!1;function ule(){rC||(rC=!0,oC(),window.addEventListener("resize",()=>oC()))}function fle(){oB(),Xt.install(),Xee(),fte(),Hte(),cne(),Hne(),gse(),Use(),mL({onLaunch:qce}),Xt.features.relics=!0,jce(),Hse(),sle(),ule(),Kce(),jie(ym),L1(),document.documentElement.classList.add("pret"),KT().catch(()=>{})}fle();ev(()=>import("./essai-Dc1CXfSP.js"),[],import.meta.url).then(e=>e.installEssai());export{Ple as A,h5 as B,ze as C,d4 as D,o_ as E,m4 as F,ql as G,mp as H,hJ as I,pJ as J,dle as K,xv as L,Oc as M,_b as N,Qi as O,Ac as P,vv as Q,sT as R,fo as S,hle as T,kle as U,ko as V,wle as W,xle as X,gle as a,yle as b,ble as c,ZI as d,z1 as e,K as f,Ale as g,Sle as h,Mle as i,Cle as j,ae as k,sz as l,vle as m,ple as n,t_ as o,mle as p,Uk as q,Lle as r,Ele as s,n_ as t,U2 as u,rc as v,u as w,ym as x,D as y,JG as z};
