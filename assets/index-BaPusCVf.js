(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const RT="modulepreload",FT=function(e,t){return new URL(e,t).href},JM={},zb=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=FT(f,o),f in JM)return;JM[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":RT,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},_u=[];function $T(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function IT(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function or(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&IT(i.target)?!1:e(i),priority:n};return _u.push(s),_u.sort((i,a)=>a.priority-i.priority),()=>{const i=_u.indexOf(s);i>=0&&_u.splice(i,1)}}let WM=!1;function qT(){WM||(WM=!0,document.addEventListener("keydown",e=>{for(const t of _u)if(!(t.section!==null&&!$T(t.section))&&t.handler(e)===!0)return},!0))}function jo(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Lp(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let gl=null,Nh=null;const $0=new Map;function Vb(e){gl=e,$0.clear(),Nh=e===null?null:jo(Lp(`${e}:depart`))}function HM(){return gl!==null}function $i(e){if(gl===null)return;const t=$0.get(e)??0;$0.set(e,t+1),Nh=jo(Lp(`${gl}:${e}:${t}`))}function Qh(e){if(gl===null)return Math.random;const t=$0.get(e)??0;return $0.set(e,t+1),jo(Lp(`${gl}:${e}:${t}`))}function $e(){return Nh?Nh():Math.random()}const w6="zephyr:",A6=new Map;function Wa(e){try{return localStorage.getItem(w6+e)}catch{return A6.get(e)??null}}function Zl(e,t){try{localStorage.setItem(w6+e,t)}catch{A6.set(e,t)}}function r0(e){const t=Wa(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function Nm(e,t){const n=Math.max(0,Math.floor(t));return n<=r0(e)?!1:(Zl(`best:${e}`,String(n)),!0)}function C6(e){const t=Wa(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function _T(){return C6("reussis")}function OT(e){Zl("reussis",JSON.stringify(e))}function UT(){return Wa("reussis")!==null}function NT(){return C6("bandes")}function QT(e){const t=Wa(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function jT(e,t){Zl(`vus:${e}`,JSON.stringify(t))}function GT(){const e=Wa("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function zT(e){Zl("carnet",JSON.stringify(e))}function VT(){const e=Wa("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function YM(e){Zl("jour",JSON.stringify(e))}function JT(){return Wa("modeTube")}function WT(e){Zl("modeTube",e)}const yl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Ff(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const HT=.2,It=3;function k6(e,t){const n=Math.max(0,It-Math.max(0,Math.floor(t)));return Math.round(e*n/It)}const Ii=It;function Ha(e,t=Ii){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Ya(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function os(e){return e.length>=Ii}function eu(e){return os(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let gu=null;const W2=new Set;function Qm(e,t=null){if(de.active)for(const n of W2)n({signal:e,cible:t})}const Bc=new Map;function XM(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!yl.includes(n)||o-t<1||Bc.set(n,Ff(o-t))}UT()?XM(_T(),0):XM(NT(),1);function KM(){OT(Object.fromEntries(Bc))}let jm=!1;const H={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return Bc.get(e)??0},jour(e){jm=e},get duJour(){return jm},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<It},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&gu?.verdict(e),Qm(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min(It,de.erreurs+Math.max(1,Math.floor(n))),gu?.entame(de.erreurs)),Qm(e,t)},ecouter(e){return W2.add(e),()=>W2.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!jm&&de.level>(Bc.get(de.game)??0)&&(Bc.set(de.game,de.level),KM()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){Bc.clear(),KM()},setPresenter(e){gu=e},showDiamonds(e){de.active&&gu?.diamonds(e)},showTime(e){if(!de.active)return;gu?.time(e),e<=0&&(de.ecoule=!0);const t=e<=HT;t!==de.chronoBas&&(de.chronoBas=t,Qm(t?"chrono-bas":"chrono-repris"))}},L6=["pixele","carte"],YT=5,H2=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),Y2=()=>Array.from({length:YT},H2),Fr=new Map,Rc=new Map,Xi={pixele:[],carte:[]};let Hr=null,Ws={n:0,nuls:0},Qi=null;function Un(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function ZM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function XT(e){if(!Array.isArray(e))return H2();const t=Un(e[0]);if(t===0)return H2();const n=Un(e[2]),o=n>0?ZM(e[3]):0;return{joues:t,gagnes:Math.min(t,Un(e[1])),n,somme:o,meilleur:n>0?Math.min(ZM(e[4]),o/n):0}}function KT(){const e=GT(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!yl.includes(i)||!Array.isArray(a))continue;const c=Un(a[0]);c!==0&&Fr.set(i,{ramassees:c,gagnees:Math.min(c,Un(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!yl.includes(i)||!Array.isArray(a))continue;const c=Y2().map((u,f)=>XT(a[f]));c.some(u=>u.joues>0)&&Rc.set(i,c)}const o=e.vol;Array.isArray(o)&&(Hr={duree:Un(o[0]),score:Un(o[1]),distance:Un(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Un(r[0]);Ws={n:i,nuls:Math.min(i,Un(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of L6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");Xi[i]=[...new Set(c)].slice(-600)}}KT();function cc(){zT({reliques:Object.fromEntries([...Fr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Rc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...Hr?{vol:[Hr.duree,Hr.score,Hr.distance]}:{},...Ws.n>0?{vols:[Ws.n,Ws.nuls]}:{},reconnus:Xi})}const xt={ramasser(e,t=1){const n=Fr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Fr.set(e,n);let o=null;if(!H.duJour){const r=Rc.get(e)??Y2();Rc.set(e,r),o=r[Ff(t)-1]??null,o&&o.joues++}Qi={jeu:e,cumul:o},cc()},clore(e){const t=Qi;if(Qi=null,!t||!e)return;const n=Fr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),cc()},mesurer(e,t){const n=Qi?.jeu===e?Qi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,cc())},reconnaitre(e,t){Qi?.jeu!==e||Xi[e].includes(t)||(Xi[e]=[...Xi[e],t].slice(-600),cc())},compte(e){return Fr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Rc.get(e)??Y2()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Fr.get(e)?.ramassees??0)>0},noterVol(e){Hr={duree:Un(e.duree),score:Un(e.score),distance:Un(e.distance)},Ws.n++,Hr.score===0&&Ws.nuls++,cc()},get vols(){return{...Ws}},get dernierVol(){return Hr},get ramassees(){let e=0;for(const t of Fr.values())e+=t.ramassees;return e},reconnus(e){return Xi[e]},oublier(){Fr.clear(),Rc.clear(),Hr=null,Ws={n:0,nuls:0};for(const e of L6)Xi[e]=[];Qi=null,cc()}};function C(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Yo(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function Zn(e,t=document){return Array.from(t.querySelectorAll(e))}function Sa(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function Jb(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ie(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function e3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function ZT(e){return Lp(`zephyr:${e}`)}function t3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function Gm(e){const t=VT();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:t3(t.meilleur),essais:t3(t.essais)}}let Br=null;const ii={get actif(){return Br!==null},armer(e=new Date){Br=e3(e)},quitter(){Br=null},commencer(){if(Br===null)return null;const e=Gm(Br);return YM({...e,essais:e.essais+1}),ZT(Br)},finir(e){if(Br===null)return!1;const t=Gm(Br),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(YM({...t,meilleur:n}),!0)},resultat(e=new Date){return Gm(Br??e3(e))}},eD=.5;function tD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*eD));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function nD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function jh(e,t,n,o=$e){const r=QT(e),s=tD(t,n,HM()?n3(e):r,o);return HM()&&n3(e).push(n(s)),jT(e,nD(r,n(s))),s}const X2=new Map;function n3(e){let t=X2.get(e);return t||X2.set(e,t=[]),t}function oD(){X2.clear()}const rD=520,sD=460;function Wb(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||rD,d=e.clientHeight||sD,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let E6=null;function zse(e){E6=e}function S6(){return E6}const eo=60,Fc=1e3/eo,o3=5,iD=600,r3=.01,aD=1e-6;function cD(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function lD(e){const t=cD(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=Fc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<r3*i)return Fc/i;const a=r/Fc,c=Math.round(a);return c>=2&&Math.abs(a-c)<r3*c?Fc*c:r}function qi(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=iD;)s-=r.shift();const h=lD(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Fc+aD);g>o3?(g=o3,o=0):o=Math.max(0,o-g*Fc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function uD(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const K2=new Set;let s3=!1;function i3(){for(const e of K2)e()}function Hb(e){return K2.add(e),fD(),()=>K2.delete(e)}function fD(){s3||(s3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&i3()}),window.addEventListener("blur",i3))}const Te=7,St=4,ye=36,sn=0,ai=3,P6=.7,I0={largeur:655,hauteur:323,min:.85,max:1.5},sa={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},Yb={reaction:12,allure:.8},Z2={garde:40},et={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},Gh={attente:300,descente:800,lecture:700},rt={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},T6=58,Xb=460,an={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},a3={pas:30,devant:40},c3=.35,dD=1.6,hD=6,oh=70,pD=55,mD=1.4,Cd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},D6=6,mn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},ne={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Jt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},ji={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},K={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},eg=5,gD=1500,yD=2400,bD=1e3,xD=1300,vD=1.2,MD=.82,wD=1200,B6=1200,AD=60,CD=60,kD=8,LD=80,un={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},R6=26,zh=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],F6={devant:.55,teinte:.87},Je={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},ht={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},$6="500",ED=46,SD=.78,I6="0.022em",V="#16160F",Ue="#FBFBF9",q6="#0F6435",Ep="#962F11",PD="#006467",vi="#9468BF",Mi="#12649A",tu="#008A8E",Pa="#44A766",Ta="#BB8D0C",Sp=1.9,Tr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},yr={...Tr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},nu="#AF484D",ci={large:.9,encre:.25,opacite:.6},Pp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},l3=14.4,TD=240,DD=2700,tg={jusqua:25,ecart:.15,voisins:2},BD=25,rn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},lr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},Vh={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Jn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},Hs={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Pe={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},zm={bouffees:3,ecart:6},Ye={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},_t={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},Kb=22,jn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},Ke="#9A9A90",Zb=360,s0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},RD=1800,FD=2700,Nt={dur:Zb,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Xe={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},ke={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},at={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Hn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},$D={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},ID={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Tt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},bn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Qt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Dt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},pn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},Kr={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},ee={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},dt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},_6={a:360,garde:40},At={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},u3={debut:1.85,echelon:.8,fondu:.3},ve={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:u3,cadre:{debut:u3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},bl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},rs={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},qD={irregulier:.45,lent:1.6},Ne={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},i0={bouchee:.35,pouls:.012,poulsMax:1.2},So={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},_e={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},qe={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},ss={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},rh={braise:.25,fil:3,grainMin:1.5,grainMax:6},st={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:ss.reforme*ss.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},I={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},en={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},_D=42,Go={evenements:3,pentes:.4,douceur:11,droit:_D,courbe:.5,glisse:.5,leve:.35,finSansTrou:4},co={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},O6={disperse:1.6,ecart:.4,cote:.8,hauteur:.42,fuite:.6,eclat:{r:.95,halo:1.6,force:.2}},wi={corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.15,halo:.6,bat:1.4},cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},ex={fondu:.4,blanc:.6,etiquette:{vient:.25,tient:2.2,part:2.8}},Ai={marche:1.6,gorge:.34,loge:.97,frein:1.4,contact:1.6,centre:1,ressort:{omega:38,zeta:.22},recul:.4,tenue:2.6,secousse:{px:3.5,amorti:.08},onde:{vitesse:9,largeur:.55,duree:1.4,amorti:1.8,verre:.45,lignes:.5},tourne:.22,fond:{voile:.2,choc:.35},eclats:26,vie:[.35,.85],lueur:{duree:.9,force:.8,ouvre:.55},respire:{apres:1.1,duree:1.4,force:.22}},xe={prime:240,blanc:.9,parait:.7,paraitEn:.6,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,droit:14.5,relief:{long:9,angle:40}},Ze={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function $f(e,t=$e){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Vt(e){return $f(e.slice())}function OD(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[$e()*e.length|0]}function Po(e,t){return e+($e()*(t-e+1)|0)}function Yn(e,t){return e+$e()*(t-e)}const UD=Math.PI*2,U6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Jh=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function N6(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function Q6(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return N6();const o=Jh(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function j6(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function ND(e){const t=Jh([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=Jh([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=U6(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function G6(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Tp(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=U6(r,s);return[i[0]/I.boule,i[1]/I.boule,i[2]/I.boule]}function ng(e,t,n,o=0){j6(Q6(t,n),e,e),o%60===0&&ND(e)}function QD(e,t,n){const o=new Float64Array(9);return j6(Q6(t,-n),e,o),o}function f3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const Vm=(()=>{const e=en.couture.forme,t=1-e,n=[];for(let o=0;o<en.points;o++){const r=o/en.points*UD;n.push(Jh([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function jD(e){return e<.25?0:e<.55?1:2}function GD(e,t){const n=[[],[],[]],o=Vm.length;let r=f3(e,Vm[o-1]);for(let s=0;s<o;s++){const i=f3(e,Vm[s]);i[2]>0&&r[2]>0&&n[jD(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const wo=Ai,z6=1/60,sh=I.boule,tx=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function q0(e){return e+wo.marche}function V6(e){const t=sh*wo.loge;return q0(e)-Math.sqrt(sh*sh-t*t)}function og(e,t){return t<=e?1:1+(wo.gorge-1)*tx((t-e)/wo.marche)}function zD(e,t){const n=Math.max(0,og(e,t)-sh),o=V6(e);return n*(1-tx((t-(o-wo.centre))/wo.centre))}function J6(e,t,n){const o=V6(e),r=Math.max(.05,o-t),s=Math.max(.1,n),i=Math.min(wo.contact,s),a=(s*s-i*i)/(2*r),c=a>1e-6?(s-i)/a:r/s;return{pas:0,s0:t,v0:s,a,contact:c,vHit:i,siege:o}}function ou(e){return e.pas*z6-e.contact}function Dp(e,t){if(t<e.contact)return{s:e.s0+e.v0*t-.5*e.a*t*t,v:e.v0-e.a*t,enfonce:0};const n=t-e.contact,{omega:o,zeta:r}=wo.ressort,s=o*Math.sqrt(1-r*r),i=Math.exp(-r*o*n),a=e.vHit/s*i*Math.sin(s*n),c=e.vHit*i*(Math.cos(s*n)-r*o/s*Math.sin(s*n));return{s:e.siege+a,v:c,enfonce:a}}function VD(e,t){return wo.recul*tx(t/Math.max(1e-6,e.contact))}function nx(e){const t=e.pas*z6,n=Dp(e,t),o=VD(e,t),r=t>=e.contact?e.siege:n.s;return{avance:r-I.profondeur-o,profondeur:I.profondeur+o+(n.s-r)}}function JD(e,t,n){const o=ou(e),r=wo.onde;if(o<0||o>r.duree)return 0;const s=(n-(q0(t)-r.vitesse*o))/r.largeur;return Math.exp(-s*s)*Math.exp(-o*r.amorti)}function WD(e){const t=ou(e);if(t<0||t>.5)return{x:0,y:0};const n=wo.secousse.px*Math.exp(-t/wo.secousse.amorti);return{x:n*Math.sin(t*190)*.6,y:n*Math.sin(t*230+1)}}function HD(e){return 1-Math.max(-.04,Math.min(.07,e*2.2))}const d3=1,h3=5;function Gn(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const YD=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],XD=(e,t)=>(e%t+t)%t;function KD(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[XD(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&YD.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,x=M=>f+(h-f)*M;for(let M=0;M<d3;M++){const b=(M+.25+.5*Gn(e,c,g,M))/d3,A=.06+.05*Gn(e,c,g,M+7),w=.12+.2*Gn(e,c,g,M+3),k=y(b)+(c+.5-y(b))*w*2,E=x(b)+(.5-x(b))*w*2;s.push(y(b-A),x(b-A),k,E,y(b+A),x(b+A))}for(let M=0;M<h3;M++){const b=(M+Gn(e,c,g+30,M))/h3,A=y(b),w=x(b),k=c+.5-A,E=.5-w,L=Math.hypot(k,E)||1,S=(Gn(e,c,g+40,M)-.5)*1.1,P=Math.cos(S),T=Math.sin(S),R=(k*P-E*T)/L,B=(k*T+E*P)/L,$=.06+.12*Gn(e,c,g+50,M);i.push(A,w,A+R*$,w+B*$);for(const q of[.4,.7]){const F=A+R*$*q,O=w+B*$*q;for(const U of[-.7,.7]){const W=Math.cos(U),J=Math.sin(U);i.push(F,O,F+(R*W-B*J)*$*.35,O+(R*J+B*W)*$*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const ox=Math.PI/2,rx=Math.PI/4,W6=e=>Go.douceur*Math.abs(e)/ox;function ZD(e){return e.k==="g"?W6(e.a):e.a>0?co.bosseLong:co.plongeLong}function H6(e){return(e.a>0?co.bosse+co.fond:-8)*Math.PI/180}const kd=12;function Y6(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*xe.droit/Go.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=W6(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=xe.relief,a=(t?i.long:ZD(s))/kd,c=t?Math.sign(s.a)*i.angle*Math.PI/180:H6(s);for(let u=0;u<kd;u++){const f=c*(Math.sin(Math.PI*(u+1)/kd)-Math.sin(Math.PI*u/kd));n.push({len:a,dth:0,dps:f/a})}}}return n}function eB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of Y6(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function sx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return eB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function X6(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const tB=()=>[rx,ox];function K6(e){const t=tB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function Z6(e){const t={k:"p",a:e()<co.bosses?1:-1};return t.a=H6(t),t}const e8=e=>e()<Go.pentes?Z6(e):K6(e);function nB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function oB(e){const t=Go.evenements;let n={v:[],d:[]};for(let o=0;o<100;o++){n={v:[],d:[]};for(let r=0;r<t;r++)n.v.push(e8(e));n.v.some(r=>r.k==="p")||(n.v[Math.floor(e()*n.v.length)]=Z6(e)),n.v.some(r=>r.k==="g")||(n.v[Math.floor(e()*n.v.length)]=K6(e));for(let r=0;r<=t;r++)n.d.push(Go.droit*(.6+.8*e()));if(!X6(sx(n,.5,!0)))return n}return nB(n),n}const rg=e=>e.k==="g"?`g${Math.round(e.a/rx)}`:e.a>0?"m":"d";function p3(e){return e.v.map(rg).join(",")}const yu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),ih=(e,t)=>e[Math.floor(t()*e.length)];function Jm(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function m3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const g3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function rB(e,t,n){switch(e){case"miroir":{const o=yu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>rg(t.v[s])!==rg(t.v[s+1]));if(!o.length)return null;const r=ih(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(Jm(t,Math.floor(n()*t.v.length)),t);case"plus":return m3(t,Math.floor(n()*(t.v.length+1)),e8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=yu(t,"g");if(!o.length)return null;const r=t.v[ih(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?rx:ox),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=yu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=yu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())Jm(t,r);return t}case"deplacee":{const o=yu(t,"p");if(!o.length||t.v.length<2)return null;const r=ih(o,n),s=t.v[r];Jm(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return m3(t,i,s),t}}}const sB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function iB(e,t){const n=new Set([p3(e)]),o=[],r=$f([...g3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:ih(g3,t),a=rB(i,sB(e),t);if(!a)continue;const c=p3(a);n.has(c)||X6(sx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const Ld=.05;function aB(e){const t=Y6(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/Ld)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*Ld<=a+f;i++){const p=Math.max(0,i*Ld-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:Ld,longueur:n}}function t8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function sg(e,t){return t8(e.caps,e.ds,t)}function Wh(e,t){return t8(e.pentes,e.ds,t)}const n8=Math.PI/180,Wm=.05;function cB(e,t){return Wh(e,t)-co.fond*n8}function lB(e,t){const n=I.vitesse,o=co.allureFond*n,r=co.gravite*Math.sin(co.fond*n8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=co.plancher*n,a=co.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function uB(e,t,n){const o=t-I.profondeur,r=Math.max(2,Math.ceil(o/Wm)+2),s=new Float64Array(r);let i=0,a=I.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+lB(a,cB(e,f+I.profondeur-I.entree))*n);for(;c+1<r&&(c+1)*Wm<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:Wm,pas:u}}function Bp(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const _=1/60,Hh=Math.PI*2,Zr=(e,t)=>(e%t+t)%t,Rp=(e,t,n)=>Math.max(t,Math.min(n,e));function fB(e=I.vitesse){const t=e/I.longueur;return I.rotation*I.cases/t*I.marge}function dB(e,t=!1,n=0){const o=oB(e),r=iB(o,e).map(d=>d.chemin),s=$f([o,...r],e),i=aB(o),a=I.entree+i.longueur,c=uB(i,a,_);let u=I.sansTrou;for(let d=Math.round(n/_);d>0;d--)u+=Bp(c,u-I.sansTrou)*_;const f={avance:0,vitesse:I.vitesse,tour:0,vitesseTour:0,roulis:0,balle:N6(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:o,table:i,fin:a,allure:c,traces:s,iVrai:s.indexOf(o),bouchon:null,sortie:-1,sansTrou:u,elan:null,attend:!1,retenue:1,sansTrous:!1};return f.sure=f.sureCible=Math.floor(o8(f)),If(f),f}function pa(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function lc(e,t,n){const o=pa(e,t);return!!o&&o.trous[Zr(Math.floor(n),I.cases)]===1}function o8(e){return Zr(-Math.PI/2+e.roulis-e.tour,Hh)/(Hh/I.cases)}function r8(e){return(e.avance+I.profondeur)/I.longueur}function s8(e){return e.avance+I.profondeur-I.entree}function hB(e,t){const n=I.densite,o=yB(n),r=gB(n),s=vB(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<I.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<I.parts.epars+I.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=y3(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),u=e.alea()*2-1,f=Math.max(I.ecart,Math.round(Math.abs(u)*c));a({type:"calme",n:o,cible:y3(e,u)*f});const d=mB(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const pB=.7;function mB(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function gB(e){return(.08+.22*e)*I.epars}function yB(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function bB(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||xB(n))return;const o=I.cases,r=Math.floor(o/2),s=1+I.ecart,i=Math.round(e.sure),a=Zr(i-t+r,o)-r,c=Zr(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const u=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+u*(s-Math.abs(a))}function y3(e,t){const n=e.ouvertes[0],o=I.cases,r=Math.floor(o/2),s=n?Zr(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function xB(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function vB(e){return Rp(Math.round(1.6-1.2*(e-.5)),0,3)}function MB(e,t){const n=I.cases,o=new Uint8Array(n),r=t*I.longueur;if(e.sansTrous||r<Math.max(I.entree,e.sansTrou)||r>e.fin-Go.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=Bp(e.allure,r-I.profondeur),i=fB(s);e.motifs.length||hB(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<I.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const u=e.ouvertes[0];u&&e.heure-u.depuis>=I.immobile-I.prevenance&&bB(e,u.c);const f=a.motif.type==="epars"?i*pB:i;if(e.sure+=Rp(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let x=0;x<n;x++)e.alea()<a.motif.p&&(o[x]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=Zr(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const x of e.ouvertes)e.heure-x.depuis>=I.immobile&&(o[x.c]=1);for(let x=g;x<=y;x++)o[Zr(c+x,n)]=0;e.ouvertes=e.ouvertes.filter(x=>o[x.c]!==1);for(let x=g;x<=y;x++){const M=Zr(c+x,n);e.ouvertes.some(b=>b.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=I.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function i8(e,t){const n=pa(e,t);n&&(n.givre=KD(t,n.trous,pa(e,t-1)?.trous??null,pa(e,t+1)?.trous??null))}function If(e){const t=I.longueur;for(;e.suivante*t<e.avance+I.loin+t;)e.rangees.push(MB(e,e.suivante)),e.suivante++,i8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+I.proche;)e.rangees.shift(),e.base++}function a8(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function c8(e,t){t>e.avance&&(e.avance=t,If(e))}function wB(e,t=I.roulis){return Math.max(-.5,Math.min(I.roulisMax,e*t))}const ur=1-I.boule,AB=Math.round(ss.duree/_),CB=e=>{const t=Rp(e,0,1);return t*t*(3-2*t)};function kB(e,t){const n=-Math.PI/2+t*_;e.elan={x:ur*Math.cos(n),y:ur*Math.sin(n),vx:t*ur*Math.sin(n),vy:-t*ur*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function ig(e){const t=ss,n=CB((e.pas*_-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-ur-e.y)*n}}function LB(e,t){const n=ss;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<ur)return;const r=e.x/o,s=e.y/o;e.x=r*ur,e.y=s*ur;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const EB=.03;function SB(e,t){const n=ig(t),o=Math.max(1,Math.round(_/ss.pas));for(let i=0;i<o;i++)LB(t,_/o);t.pas++;const r=ig(t),s=Math.hypot(r.x,r.y);if(e.roulis=Zr(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,Hh)-Math.PI,s>ur-EB){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/_;t.w=Tp(e.vitesse,-i,e.roulis)}t.pas>=AB&&(e.elan=null,e.roulis=0)}function PB(e){if(e.bouchon&&e.fin!==void 0){const n=e.bouchon;return ou(n)>=0?0:zD(e.fin,Dp(n,n.pas*_).s)}if(!e.elan)return ur;const t=ig(e.elan);return Math.hypot(t.x,t.y)}function TB(e){return e.elan?e.elan.w:Tp(e.vitesse,e.vitesseTour,e.roulis)}function DB(e,t){t.pas++;const n=Dp(t,t.pas*_);e.avance=Math.max(e.avance,nx(t).avance),If(e),e.vitesse=n.v;const o=1-Math.exp(-_/.15);e.vitesseTour-=e.vitesseTour*o,e.tour+=e.vitesseTour*_,e.roulis-=e.roulis*o,e.peur-=e.peur*o,e.eclair>0&&e.eclair--,ng(e.balle,Tp(n.v,e.vitesseTour,e.roulis),_,e.age),e.sortie>=0?e.sortie++:ou(t)>=Ai.tenue&&(e.sortie=0)}function BB(e){if(e.sortie>=0)return;const t=e.fin-Ai.frein,n=e.bouchon??J6(e.fin,Math.max(t,e.avance+I.profondeur),Bp(e.allure,t-I.profondeur));n.pas=Math.max(n.pas,Math.ceil((n.contact+Ai.tenue)/_)-1),e.bouchon=n,e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,nx(n).avance),If(e)}const b3=Math.ceil(I.grace*I.vitesse*co.plafond*_/I.longueur)+2;function RB(e,t){for(let n=t-1;n<=t+b3;n++)pa(e,n)?.trous.fill(0);for(let n=t-2;n<=t+b3+1;n++)i8(e,n)}function FB(e,t){const n=Rp(t,-1,1);if(e.age++,e.bouchon){DB(e,e.bouchon);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?wi.arret:wi.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-_/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=Bp(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*_,If(e),!e.elan&&e.avance+I.profondeur>=e.fin-Ai.frein){e.bouchon=J6(e.fin,e.avance+I.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*I.rotation*Hh,i=1-Math.exp(-_/I.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*_,r?(ng(e.balle,r.w,_,e.age),SB(e,r)):(e.roulis+=(wB(e.vitesseTour)-e.roulis)*(1-Math.exp(-_/.15)),ng(e.balle,Tp(e.vitesse,e.vitesseTour,e.roulis),_,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=r8(e),c=Math.floor(a),u=a-c,f=o8(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=I.peur;y++)if(lc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-_/.12)),e.elan)return;if(e.chute>=0){++e.chute>=I.chute&&(RB(e,c),e.chute=-1,e.grace=I.grace);return}if(e.grace>0||!lc(e,c,d))return;const m=I.tolerance;h<m&&!lc(e,c,d-1)||h>1-m&&!lc(e,c,d+1)||u<m&&!lc(e,c-1,d)||u>1-m&&!lc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=I.eclair,e.grace=I.graceImmortel):e.chute=0)}function ix(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:Yh(_e.fils.bleue),rouge:Yh(_e.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function Yh(e){return Math.round(e*ee.montee/_)}const Xh=Yh(1)-1;function l8(e){return Math.min(Xh,Yh(e))}function $B(e){const t=_e.eclats,n=[];for(let o=0;o<t.n;o++)n.push(l8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function IB(e,t,n,o,r){const s=_e.bandeau,i=[],a=c=>{i.push({c,t:l8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function u8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const qB=["tn","dl","sv"];function ax(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function Kh(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-_6.garde*eo}function cx(e){return ax(e)||Kh(e)}function _B(e,t){const n=qB.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function OB(e,t=!1){const[n,o]=t?[Cd.premierMin,Cd.premierMax]:[Cd.ecartMin,Cd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function qf(e,t,n=$e){$i("evenement");const o=_B(t,n),r=OB(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const _f="(hover: none) and (pointer: coarse)";let Hm=null;function ru(){return Hm===null&&(Hm=typeof matchMedia=="function"&&matchMedia(_f).matches),Hm}function ag(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(I0.max,Math.max(I0.min,n)):1}function f8(e){return ru()?P6*ag(e,I0.largeur):1}function UB(e,t){return ru()?P6*ag(e,I0.largeur)*ag(t,I0.hauteur):1}function NB(){return ru()?xD:bD}function QB(e){return ru()?1+2*e/ai:1}const fo=3,lx=4,l=d8();function d8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:fo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:wD,motesRejetees:[],ondes:[],braise:null,braiseTimer:gD,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:_6.a*eo,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:ix(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return qf(e,null),e}function Fp(){l.birdX=l.width/3,l.birdY=l.height*.5}function jB(){const{width:e,height:t}=l;Object.assign(l,d8()),l.width=e,l.height=t,Fp(),l.currentSpeed=l.targetSpeed=2.4*f8(e)}function G(e,t,n){return e<t?t:e>n?n:e}function Zh(e,t,n,o,r,s,i){const a=G(e,o,o+s),c=G(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function cg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function ux(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ye)/2:e.x}function fx(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function h8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function ma(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ye;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function bs(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ye,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,sn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-sn]}),s}function Of(e,t){return bs(e,t).map(n=>n.rect)}function p8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const m8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function _0(){return l.flightFrames/eo}function g8(e){return l.flightFrames>=m8[e]*eo}const e1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},Vse=Math.max(...Object.values(m8),...e1.paliers.map(e=>e.a+e1.montee))*eo;function GB(e){let t=1;for(const n of e1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/e1.montee);t+=(n.vitesse-t)*o}return t}const ko=e=>e*Math.PI/180,lg=[[ko(-60),0,ko(60)],[0,ko(120),ko(240)],[ko(90),ko(180),ko(270)],[0,ko(75),ko(165)],[0,ko(100),ko(195)]],zB=Math.PI*(3-Math.sqrt(5)),VB=7,x3=4;function t1(e){const t=l.fuseTurn++,n=lg[t%lg.length],o=t%VB*zB,r=g8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%x3===x3-1}}function ug(e){return e.dirs??lg[0]}function JB(e,t){const n=t-e;return Math.abs(n)<s0.seuil?t:e+n*(n<0?s0.entree:s0.sortie)}function v3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const WB=1.4;function HB(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-WB*Math.max(-1,Math.min(1,n)),ouv:Math.min(v3(e%197),v3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function YB(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const $p=.4;function M3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function XB(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(eg-2));return Hs.premier+(Hs.plafond-Hs.premier)*t}function w3(e,t,n){const o=XB(n),r=o>=e?Hs.montee:Hs.retour;return(e+(o-e)*(r<=0?1:M3(t/r)))*(1-M3((t-Hs.tenue)/Hs.effacement))}function KB(){return l.mult!==l.traineeMult?(l.traineeDe=w3(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,w3(l.traineeDe,l.traineeAge,l.traineeMult)}const y8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),ZB=y8(Ke),eR=y8(vi);function tR(e){return e<=0?Ke:`rgb(${dx(e).join(",")})`}function dx(e){const t=Math.max(0,Math.min(1,e));return ZB.map((n,o)=>Math.round(n+((eR[o]??n)-n)*t))}function b8(e,t){return`rgba(${dx(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function x8(e,t){return e*(1+(Hs.encre/$p-1)*Math.max(0,Math.min(1,t)))}function nR(e=0){return[-11,.75*e]}const oR={haut:[-3,-10],bas:[-3,10]};function Ip(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function rR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Uf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ue,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ue,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function sR(e){e.strokeStyle=Ue,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const v8=800,iR=1.3,aR=8,cR=46,M8=54,w8=36;function A3(e){const t=G(e,0,1);return t*t*(3-2*t)}function Ym(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function te(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function lR(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=K.dur-l.bouT-K.ondeImplo,t=A3(e/K.vitIn),n=A3((l.bouT-(K.endWin-K.vitOut))/K.vitOut);return 1+(K.vit-1)*t*n}function hx(e,t){l.bouChocs.push({an:e,t:0,f:G(t,0,1)}),l.bouChocs.length>aR&&l.bouChocs.shift()}function uR(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=Ym(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=Ym(e,i+u),h=Ym(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function a0(e,t,n,o,r,s,i){l.bouParts.length>=v8||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function O0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);a0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;a0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;a0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function C3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;a0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function fR(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=K.r*(1+Math.random()*.15);a0("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function A8(){return K.dur-l.bouT}function C8(){const e=A8(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return G(.5+.5*t,0,1)}function px(){const e=A8(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return K.penteMin+(K.penteMax-K.penteMin)*G(.5+.5*t,0,1)}function dR(){if(l.bouOnde>=0&&l.bouOnde<K.ondeImplo)return;const e=C8(),t=G((l.bouVit-1)/(K.vit-1),0,1),n=K.pluie*iR*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=px(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=v8)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function hR(){const e=l.currentSpeed*l.slowMul,t=px();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function mx(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=K.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:K.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:M8})}}function pR(){return l.bouTroph.filter(e=>!e.lache)}function gx(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=M8}}function mR(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function gR(){const e=lR();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(fR(),dR()),hR(),mR();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<cR);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>K.ondeImplo+K.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>w8&&(l.bouPop=-1)}function yR(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const bR=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],xl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function li(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const yx=e=>Math.max(0,Math.min(1,e)),n1=(e,t)=>(e%t+t)%t,o1=[228,233,246],xR=[174,185,224],vR=[185,166,204],is=375,MR=[.05,.15],fg={retard:30,duree:300},Da={alea:jo(Dt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function wR(e){return li((e-.3)/.6)}function Nf(){return Da.presence*Dt.charge}function AR(e,t){return e<0?0:e<t.monte?li((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function ah(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*AR(e.age-o.d,o));return n}function qp(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function k3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),qp(e)}function CR(e,t){const n=is*.27,o=is*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const x=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(x)*M,p+=Math.cos(x)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const b=e()<.5?-1:1,A=(u?25:45)+e()*(u?40:110);s(h,p,m+b*(.45+e()*.6),u+1,A,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function kR(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:is*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=CR(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Dt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return qp(s)}function LR(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:is*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return qp(o)}function ER(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Dt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return qp({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:is*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function SR(e,t,n,o=!1){const r=Da;r.presence=wR(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<fg.retard+fg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=te(),c=i(),u=i(),f=i();if(!o&&c<Dt.lointains/3600*s){const d=LR(i,t,n);r.eclairs.push(a?k3(d):d)}if(!o&&r.calme>Dt.ecart&&u<Dt.eclairs/3600*s*s*1.6){const d=kR(i,t,f<Dt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(k3(d));else{r.eclairs.push(d);const h=Math.round(Dt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(ER(i,d,t))}}}function PR(){let e=0;for(const t of Da.traits){const n=(t-fg.retard)/60;n>0&&(e+=.6*li(n/.8)*(1-li((n-1.5)/3.5)))}return Dt.pluie*(.8*Da.presence+Math.min(1,e))}function TR(){return Da.eclairs.length>0}function DR(e,t){const n=[];if(e<=0)return n;for(const o of Da.eclairs){const r=ah(o)*Dt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*li(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function BR(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const bx=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function RR(e){return 1-bx.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const $c=3;function FR(e,t,n){const o=jo(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(is/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=yx(d-p),y=m*m*(3-2*m),x=g*g*(3-2*g),M=n1(h,r),b=n1(h+1,r),A=a[p*r+M]+(a[p*r+b]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+b]-a[(p+1)*r+M])*y;return A+(w-A)*x}}function Xm(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([FR(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return yx((u/i-.5)*2.4+.5)}}function $R(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=is*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=li(a)*Math.min(1,.45+.75*r),u=1-li((i-o)/120),f=li(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function IR(e){return{corps:Xm(e.graine,e.periode,260,5),detail:Xm(e.graine+7,e.periode,70,4),bord:Xm(e.graine+13,e.periode,340,3)}}let Ed=null,L3=!1;function qR(){if(Ed||L3)return Ed;const e=[];for(const t of bx){const n=Math.ceil(is*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/$c),r=Math.ceil(n/$c),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return L3=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=IR(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=$R(t,f,h*$c,d*$c),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return Ed=e,Ed}let uc=null;function k8(e,t){if(uc&&uc.W===e&&uc.H===t)return uc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/$c),a.height=Math.ceil(t/$c);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(uc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},uc)}function L8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function E8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let E3=[];function _R(e,t,n){const o=xl(n),r=E3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),P8(i,t.width,t.height,n),E3[e]={cle:o,toile:s},s):null}let S3=null,bu=null,Sd=0;const OR=.5/255;function dg(e,t,n,o,r,s){if(!o.length)return;const i=k8(t,n);if(i){if(S3!==o){S3=o,bu=null,Sd=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?vR:xR;Sd=Math.min(1,Sd+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),x=g*(h?.5:.8);bu=L8(bu,{x0:f-g,y0:y-x,x1:f+g,y1:y+x}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let b=0;b<=6;b++)M.addColorStop(b/6,xl(m,p*Math.pow(1-b/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}bu&&Sd*s>=OR&&E8(e,i.c,t,n,bu,s)}}function UR(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),S8(e,t,n,o,r,s,i,a)}function S8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-n1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function P8(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=xl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function NR(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=qR(),u=k8(t,n);if(!c||!u)return;const f=n/is,d=-(1-Da.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:x,x:M,y:b}of o){if(y.sorte==="loin")continue;const A=x*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=b+d*.6,k=y.r*f;h=L8(h,{x0:M-k,y0:w-k,x1:M+k,y1:w+k});const E=p.createRadialGradient(M,w,0,M,w,k);for(let L=0;L<=6;L++)E.addColorStop(L/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-L/6,1.6))})`);p.fillStyle=E,p.fillRect(M-k,w-k,2*k,2*k)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),bx.forEach((y,x)=>{const M=c[x],b=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=_R(x,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-n1(A,b);E<t;E+=b)e.drawImage(w,E,d,b,M.haut*f);e.restore()}if(!h)return;x>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,S8(g,t,n,M.sombre,b,M.haut*f,A,d),g.globalAlpha=1),UR(u.bx,t,n,M.clair,b,M.haut*f,A,d);const k=u.bx;k.globalCompositeOperation="source-in",k.drawImage(u.a,0,0),P8(k,u.b.width,u.b.height,o1),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&E8(e,u.d,t,n,h)}function QR(e){const t=ah(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*ah(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*ah(e,n=>!!n.premier)+3*t),avance:e.age<0?yx((e.age+5)/5):1}}const T8=[[9,.05],[4,.13],[1.5,.9]];function D8(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of T8)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,xl(r,0)),d.addColorStop(1,xl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let x=g*m;x<=Math.min(h.length-1,(g+1)*m);x++){const[M,b]=h[x];if(b>i)break;y?e.lineTo(M,b):(e.moveTo(M,b),y=!0)}e.stroke()}}}let P3=new WeakMap;function T3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=T8[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),D8(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function B8(e,t,n,o,r,s,i){const a=Math.min(1,Dt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=QR(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?bR(o1,r,.25):o1;if(e.save(),e.translate(f.x-(s-f.defile0)*MR[o],0),e.scale(n,n),d.avance<1||!(u>0)){const x=m.y0+(m.y1-m.y0)*d.avance;D8(e,m,m.brins,M=>M.niveau===0?h:p,y,g,x)}else{const x=u*n,M=`${xl(y)}|${x}|${g}`;let b=P3.get(f);(!b||b.cle!==M)&&(b={cle:M,tronc:T3(m,m.brins.filter(w=>w.niveau===0),y,g,x),branches:T3(m,m.brins.filter(w=>w.niveau!==0),y,g,x)},P3.set(f,b));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,k]of[[b.branches,p],[b.tronc,h]])!w||k<.01||(e.globalAlpha=k,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const xx={actif:!1};function R8(){return xx.actif&&l.lives<=1}const xu=.17,Km=.43,Ps=.83,c0=e=>Math.max(0,Math.min(1,e)),yt=e=>{const t=c0(e);return t*t*(3-2*t)},D3=e=>{const t=c0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function jR(e){const t=yt(e/xu),n=c0((e-xu)/(Ps-xu)),o=.8*yt((e-xu)/(Km-xu))+.2*yt((e-Ps)/((1-Ps)*.7)),r=1-yt((e-Ps)/((1-Ps)*.6)),s=c0((e-Km)/(Ps-Km)),i=c0((e-Ps)/(1-Ps)),c=-.3*t*(1-D3(n*3))+3*Math.PI*D3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function vx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,x)=>[r(m,y),r(g,x)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function GR(e,t,n,o,r,s){if(r<=0||r>=1||te())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*yt(r);e.save(),e.strokeStyle=Ke,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const Q=lr,To=26,zt=To,Yr=Q.detache+Q.elan,Ic=Q.hisse+Q.coups*Q.coup,Ci=Ic+Q.pose,F8=Ci+Q.formation,Xo=F8+Q.tient,$8=Xo+Q.retrait,Kc=$8,Ki=Kc+Q.fane,Ys={mue:Ci,mueFin:F8,lache:Xo,retraitFin:$8,vol:Xo+Q.reprise,feuille:Ki,fin:Ki+Q.feuille},zR=(()=>{const e=Array.from({length:Q.coups},(o,r)=>r===0?.55:r===Q.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),be=(e,t)=>e[t];function VR(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function I8(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*Q.vaEtVient*n;return{dx:Q.balance*Math.sin(r)*o,dy:Q.chute*Math.pow(n,1.3),rot:Q.incline*Math.cos(r)*o,a:n<.5?1:1-yt((n-.5)/.5),u:n}}const JR=e=>yt((e-Ci)/Q.efface);function WR(e){return e<Xo||e>=Ys.vol?0:-3*Math.sin(Math.PI*(e-Xo)/Q.reprise)}function B3(e,t,n,o,r,s){return{t:Q.detache-1,e:s/Q.cadreRef,x0:e,y0:t,large0:n,xBille:G(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(zt),qy:new Float32Array(zt),qxAvant:new Float32Array(zt),qyAvant:new Float32Array(zt),nee:!1,chute:null,glisse:0}}function q8(e,t){const n=Q.queue*e,o=Q.masse*Q.pesanteur*e,r=o/Q.raideur,s=t/2-n-Q.pointe-o/Q.raideurQueue-r;return{L:n,poids:o,bas0:t-Q.tenue*e,haut:s}}function HR(e,t,n,o){const{poids:r,bas0:s,haut:i}=q8(e.e,o),a=r/Q.raideur,c=k=>{const E=zR[k];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<Q.hisse)return{x:e.xBille,y:s,k:Q.raideur,ecrase:0,effort:0};if(t>=Ic){const k=t>=Kc?i+Q.descend*yt((t-Kc)/Q.fane):i;return{x:n/3,y:k,k:Q.raideur,ecrase:0,effort:0}}const u=Math.min(Q.coups-1,Math.floor((t-Q.hisse)/Q.coup)),f=(t-Q.hisse-u*Q.coup)/Q.coup,d=c(u),h=c(u+1),p=k=>k>0&&k<Q.coups?Q.cede*e.e:0,m=d.y+p(u),g=Q.creux*e.e,y=h.y-Q.depasse*e.e;let x,M,b,A=0,w=0;if(f<.2)A=yt(f/.2),x=m+g*A,M=d.x,b=Q.raideur*.85;else if(f<.74){const k=(f-.2)/.54;w=Math.sin(Math.PI*k),A=1-yt(k/.3);const E=yt(k);x=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,b=Q.raideur*1.5}else x=y+(h.y+p(u+1)-y)*yt((f-.74)/.26),M=h.x,b=Q.raideur*.8;return{x:M,y:x-r/b,k:b,ecrase:A,effort:w}}function YR(e,t,n,o){const{L:r,poids:s}=q8(e.e,n),i=t>=Q.accroche&&t<Xo;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-Q.freinCoeur*e.vx,f=o.k*(o.y-e.y)-Q.freinCoeur*e.vy;if(i&&t<Ci){const d=e.bx-(e.x-Math.sin(e.rot)*Q.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*Q.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,x=p>r?Math.max(0,Q.raideurQueue*(p-r)+Q.freinQueue*y):0;u+=x*m,f+=x*g,e.tension=x,e.bvx=(e.bvx-x*m/Q.masse*.25)*Q.freinBalance,e.bvy=(e.bvy+(-(x*g)/Q.masse+Q.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function XR(e,t){return e<Q.arret?t*yt((e-Yr)/(Q.arret-Yr)):e<Xo?t-7:Math.max(.01,(t-7)*(1-yt((e-Xo)/Q.retrait)))}function KR(e,t,n,o,r,s){if(t<Q.accroche||t>=Xo)return null;if(t<Ci){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*yt((t-Ci)/Q.formation)]}function ZR(e,t,n,o,r,s){if(t<Yr)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=Q.queue*e.e,d=XR(t,f)/(zt-1),h=KR(e,t,n,o,r,s);for(let p=1;p<zt;p++){const m=(be(i,p)-be(c,p))*.985,g=(be(a,p)-be(u,p))*.985;c[p]=be(i,p),u[p]=be(a,p),i[p]=be(i,p)+m,a[p]=be(a,p)+g+.12}if(t>=Q.arret-4&&t<Q.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=zt-7;g<zt;g++){const y=(g-(zt-8))/7;i[g]=be(i,g)+G((p-be(i,g))*.05,-3,3)*y,a[g]=be(a,g)+G((m-be(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[zt-1]=h[0],a[zt-1]=h[1];else for(let p=1;p<zt-1;p++)i[p]=be(i,p)+(be(i,p-1)+be(i,p+1)-2*be(i,p))*.3,a[p]=be(a,p)+(be(a,p-1)+be(a,p+1)-2*be(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<zt-1;m++){const g=be(i,m+1)-be(i,m),y=be(a,m+1)-be(a,m),x=Math.hypot(g,y)||1e-4,M=m===0?0:1,b=m+1===zt-1&&h?0:1,A=M+b;if(!A)continue;const w=(x-d)/x/A;i[m]=be(i,m)+g*w*M,a[m]=be(a,m)+y*w*M,i[m+1]=be(i,m+1)-g*w*b,a[m+1]=be(a,m+1)-y*w*b}if(!(t<Xo))for(let p=1;p<zt;p++){const m=be(i,p)-be(i,p-1),g=be(a,p)-be(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=be(i,p-1)+m/y*d,a[p]=be(a,p-1)+g/y*d)}}function R3(e,t,n){const o=G((t-Yr)/(Q.arret-Yr),0,1),r=n-Q.tenue*e.e;return VR([e.x0,e.y0-6*Q.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function _8(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===Q.accroche&&(e.bx=be(e.qx,zt-1),e.by=be(e.qy,zt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<Yr){const g=yt((o-Q.detache)/Q.elan);e.y=e.y0-6*Q.gonfle*g,e.largeur=e.large0*(1+Q.gonfle*g)}else if(o<Q.arret-6){const[g,y]=R3(e,o,n),[x,M]=R3(e,o-1,n);e.vx=g-x,e.vy=y-M,e.x=g,e.y=y,e.vise=G(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const b=e.large0*(1+Q.gonfle);e.largeur=b+(Q.largeur-b)*yt((o-Yr)/(Q.arret-Yr))}else if(o<Ki){const g=HR(e,o,t,n);r=g.ecrase,s=g.effort,YR(e,o,n,g),e.largeur=Q.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=I8(o-Ki,Q.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=Q.masse*Q.pesanteur*e.e,c=o>=Q.accroche&&o<Xo,u=c?G((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=yt((o-Kc)/Q.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Kc&&o<Ki&&(e.largeur=Q.largeur*(1-.12*f));const d=G((o-Q.hisse)/(Ic-Q.hisse),0,1)*Q.coute;if(o<Kc?e.terni=d:o<Ki?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=Q.arret-6&&o<Ki){const g=-Math.atan2(be(e.qx,4)-be(e.qx,0),Math.max(1,be(e.qy,4)-be(e.qy,0)))*.7;e.vise+=(G(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+Q.penche*f;const h=o>=Ic?yt((o-Ic)/(Ci-Ic)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/Q.largeur;ZR(e,o,t,n,e.x-Math.sin(e.rot)*Q.pointe*e.sy*p,e.y+Math.cos(e.rot)*Q.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=Yr&&e.y>=Q.largeur*.75&&(e.relais=o)}function eF(e,t,n){return e.t<Ci?[e.vuX,e.vuY]:[t/3,n/2+WR(e.t)]}const pt=lr;function hg(e,t,n){return Math.max(t,Math.min(n,e))}function pg(e){const t=hg(e,0,1);return t*t*(3-2*t)}function F3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const tF=pt.dessous-pt.detache-pt.elan;function Zm(e,t,n,o){const r=hg((e-pt.elan)/tF,0,1),s=r*r,i=[0,-6*pt.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=F3(i,a,c,u,s),[h,p]=F3(i,a,c,u,Math.max(0,s-.03)),m=hg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+pt.gonfle+(o-1-pt.gonfle)*pg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function nF(e,t,n,o){if(e<pt.elan){const m=pg(e/pt.elan),g=1+pt.gonfle*m;return{dx:0,dy:-6*pt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=pt.flanche-pt.detache;if(e<r)return Zm(e,t,n,o);const s=Zm(r,t,n,o),i=Zm(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=pt.tombeDernier-pt.detache,u=Math.min(e,c)-r,f=pg(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+pt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=I8(e-c,pt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function oF(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/pt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function rF(e,t){if(te())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=B3(l.width-30,-20,pt.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+pt.sous-c,bas:i.bottom,porte:pt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=B3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let kc=null;function sF(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function O8(e){return e.dernier?nF(e.age,e.cx,e.cy,e.porte):oF(e)}function U8(){const e=l.sauveur,t=e?O8(e):null;if(!e||!t){kc?.remove(),kc=null;return}kc??=sF(),kc.style.height=`${e.bas}px`;const n=kc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function iF(){const e=l.sauveur;e&&(e.age++,O8(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||_8(t,l.width,l.height),t.t>Ys.feuille&&(t.glisse+=Vh.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=Ys.fin&&(l.porteur=null)),(kc||l.sauveur)&&U8()}function aF(){l.sauveur=null,l.porteur=null,U8()}const U0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],$3=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function cF(e){let t=$3[0]?.parts??{};for(const n of $3)e>=n.a&&(t=n.parts);return t}function lF(e,t){const n=U0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of U0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function I3(e,t){const n=U0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of U0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const e2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",q3=e=>e==="porte"||e==="serie";function _p(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function N8(e){return Math.max(0,e-St)/2}function uF(e,t){return Math.max(0,e)*ai*Yb.allure+N8(t)}function fF(e,t){return Math.max(0,e-N8(t))/(ai*Yb.allure)}function dF(e){return e==="haut"?"bas":"haut"}function mg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function hF(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<et.apres||n)return!1;l.dernierFendu=!0;const o=$e()<.5?"haut":"bas",r=t===1?Yn(et.distMin,et.distMax):Yn(et.foncerMin,et.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function pF(e,t){if(e.x-t.dist<=l.birdX+St+et.gardeFonce)return!1;const n=e.x-t.dist-et.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ye;if(o.x<e.x&&o.x+r>n)return!1}return!0}function mF(e,t){const n=e.x+(e.w??ye),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-et.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=fF(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*St-c*_p())}return r}function _3(e,t){return t.sens===-1&&!pF(e,t)&&(t.sens=1,t.dist=Yn(et.distMin,et.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,mF(e,t)),t.dist>=et.reculMin)}function gF(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-mg(t.t/et.recul))*t.dist}function O3(e){return e.x>l.birdX+St+et.garde}function U3(){return!l.injecting&&l.tnPhase==="none"}function yF(e,t){const n=e.w??ye,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<et.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:et.eclatVie})}}function bF(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ye,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=dF(t.cote),t.etat="fini",yF(e,t.cote)}function xF(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ye,r=n.sens===-1?et.declicFonce:et.declic;if(t.x+o/2>l.width*r)continue;U3()&&O3(t)&&_3(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<et.presage)continue;U3()&&O3(t)&&_3(t,n)?bF(t,n,e):n.etat="fini"}else{const o=mg(n.t/et.recul);n.t=Math.min(et.recul,n.t+l.slowMul),t.x+=(mg(n.t/et.recul)-o)*n.dist*(n.sens??1),n.t>=et.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const gg=["dot","square","diamond","bar"];function Q8(e,t){const n=gg[$e()*gg.length|0];if(n==="bar"){const o=Yn(22,50),r=Yn(8,16);return $e()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function vF(e=!1){const t=8+Math.min(8,l.progress*.015)+$e()*12,n=22,o=Q8(n+$e()*(l.height-2*n),t);AF(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function MF(e,t){const{width:n,height:o}=l,r=_p();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ye)<=l.birdX-St)continue;const y=gF(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+St))/r,c=s?Math.max(0,i+(s.w??ye)-(l.birdX-St))/r:0,u=a-Math.max(Yb.reaction,c),f=s?s.cy??o/2:l.birdY,d=uF(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=G(f,t,o-t);return[m,m]}function yg(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function j8(e){return!e.dead&&!e.bouncy&&gg.includes(e.t)}function wF(e,t,n){const o=Z2.garde;return n>e.x-o&&t<e.x+(e.w??ye)+o}function AF(e,t){const[n,o,r,s]=ma(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!wF(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-St,g+y/2+i+St])}const c=_0()<tg.jusqua?CF():[];if(!a.length&&!c.length)return;const u=l.height,f=tg.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=yg(d,t,u-t,[...a,...h])??yg(d,t,u-t,a);p!==null&&(e.y=p)}function CF(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<tg.voisins;t--){const n=l.obs[t];!n||!j8(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function bg(e,t){const[n,o]=MF(e,t),r=$e(),s=l.width,i=l.obs.filter(u=>{if(!j8(u))return!1;const[f,,d]=ma(u);return d>s-Z2.garde&&f<s+ye+Z2.garde}),a=i.map(u=>{const[,f,,d]=ma(u);return[f-e-St,d+e+St]}),c=yg(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=ma(u);if(d<=c-e-St||f>=c+e+St)continue;const h=c-e-St-d,p=c+e+St-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function kF(e=null){const t=G(l.currentGap+($e()-.5)*20,60,180),o=bg(t/2,t/2+8),r={t:"couloir",x:l.width,w:ye,cy:o,gap:t},s=hF(r,e);return l.obs.push(r),s}function LF(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Yn(50,100),m=h/2+20,g=f===null?bg(h/2,m+o):G(f+($e()<.5?-1:1)*Yn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:ye,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=TD,l.serieCD=DD;return}let r=130-Math.min(70,l.progress*.05)-$e()*55;r=G(r,40,130);const i=r/2+20,a=bg(r/2,i+o);l.obs.push({t:"gate",x:t,w:ye,cy:a,gap:r,half:i,scored:!1,flash:0})}const G8=2;function z8(){const e=G(V8(40),50,110),t=Math.max(40,e-60);return Yn(t,e)}function V8(e){return(l.width-(l.birdX+e))/_p()-G8}function N3(e,t){return Math.max(1,Math.min(Yn(45,90),J8(e,t)))}function J8(e,t){const n=_p()+Math.max(0,-t);return(e-(l.birdX+40))/n-G8}function W8(e){const t=Math.max(1,J8(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function H8(e,t){const n=e+$e()*(l.height-2*e);return t?t.hauteur(n,e):n}function ch(e="simple",t){const{dirs:o}=t1("bomb");l.obs.push({t:"bomb",x:l.width,y:H8(22,t),life:0,fuse:t?t.meche():z8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function lh(e="simple",t){const{dirs:o}=t1("bombsq");l.obs.push({t:"bombsq",x:l.width,y:H8(30,t),life:0,fuse:t?t.meche():z8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Q3(e=!1){l.obs.push({t:"heart",x:l.width,y:22+$e()*(l.height-44),s:e?l3*rn.taille:l3,...e?{rare:!0,battu:0}:{}})}function EF(){const e=ye+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const t2=.02,SF=.03*rn.part;function PF(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=_0()+BD),_0()<l.coeurApres}function TF(){$i("decor");const e=$e(),t=PF();if(e<t2)return l.lives<fo&&!t?Q3():l.lives===fo&&e<SF&&g8("coeurRare")?Q3(!0):z3(G3(e/t2));z3(G3(Y8(e,t2,1)))}function Y8(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const j3=3;function G3(e){const t=cF(_0()),n=I3(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return e2(n)&&l.mursDus.length<j3&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=q3(n)&&!r(n)?n:null,u}const s=u=>e2(u)&&l.couloirCD>0||q3(u)&&l.porteCD>0||r(u);if(!s(n))return n;e2(n)?l.mursDus.length<j3&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of U0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=lF(n,t);return I3(Y8(e,a,c),i)}function z3(e){switch(e){case"flottant":case"retour":return vF(e==="retour");case"porte":case"serie":return LF(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=kF(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return ch("simple");case"gigogne":return ch("gigogne");case"muette":return ch("muette");case"carree":return lh("simple");case"carreeGigogne":return lh("gigogne");case"carreeMuette":return lh("muette")}}function DF(e){const{tn:t}=l;if(!t)return;$i("afflux");const n=26,o=n+$e()*(l.height-2*n),r=Q8(o,e*Yn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=($e()<.5?-1:1)*Yn(.42,.84),c=Math.atan2(i,s)+a,u=Yn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function xg(e){return e.trem!==void 0}function Mx(e,t=Tr){const n=xg(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function X8(e,t=Tr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function uh(e,t=Ta,n=Tr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(Ke.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function K8(e,t=Tr,n=Ta){for(const o of Mx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const BF=Math.max(Tr.terniT,yr.terniT);function RF(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<BF&&t.terni++}const FF=[1,1.5,2];let Op=1;function Jse(){return Op}function Wse(e){FF.includes(e)&&(Op=e)}function Z8(e){return e*Op}function $F(e){return e/Math.sqrt(Op)}let eC=Ne.echos;function IF(){return eC}function Hse(e){eC=e}const qF={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let vg={...qF};function tC(){return vg}function Yse(e){vg={...vg,...e}}function Fe(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const nC=4,Zc=512,so=96,oC=1.5,V3=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],_F=7,OF=9.4,rC=.9,sC=1.6,J3=Math.PI*2,Up=qD;function UF(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function NF(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const QF=1+Up.irregulier*(rC+sC),W3=new Map;function jF(e){let t=W3.get(e);if(t)return t;t=new Float32Array(Zc*so);const n=V3.map(([s,i],a)=>({m:s,a:i,p:Fe(7,e,a,0)*J3,w:(Fe(7,e,a,1)-.5)*OF})),o=V3.reduce((s,[,i])=>s+i,0),r=Array.from({length:_F},(s,i)=>({th:Fe(7,e,10+i,0)*J3,l:.12+Fe(7,e,10+i,1)*.25,u0:Fe(7,e,10+i,2),ul:.25+Fe(7,e,10+i,3)*.4}));for(let s=0;s<Zc;s++){const i=NF(s/Zc*4);for(let a=0;a<so;a++){const c=a/(so-1)*oC;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*so+a]=1+Up.irregulier*(rC*u/o+sC*f)}}return W3.set(e,t),t}function GF(e,t,n,o){const r=jF(e),s=UF(t,n)/4*Zc,i=Math.min(so-1.001,Math.max(0,o/oC*(so-1))),a=Math.floor(s)%Zc,c=(a+1)%Zc,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*so+u]+(r[c*so+u]-r[a*so+u])*f,p=r[a*so+u+1]+(r[c*so+u+1]-r[a*so+u+1])*f;return h+(p-h)*d}function zF(e,t,n,o){return Math.min(1,iC(e,t,n,o))**(1/Up.lent)}function iC(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(GF(o,e,t,r/n)*n)}function VF(e,t){return Math.min(1,Math.max(0,e)/(QF*t))**(1/Up.lent)}const JF=32,N0=4,Ve=Math.round(Ne.de/_),WF=Math.round(Ne.fin/_)-Ve,Xs=(()=>{const e=Ne.accelere,t=Math.max(_,e.fin-Ve*_),n=WF*_,o=Math.LN2/e.doublement,r=c=>Ne.elan.part*-Math.expm1(-c/Ne.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*_);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function aC(e){const t=Math.min(1,Math.max(0,e));let n=0,o=Xs.length-1;for(;o-n>1;){const i=n+o>>1;Xs[i]<=t?n=i:o=i}const r=Xs[n],s=Xs[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function HF(e){const t=e-Ve;if(t<=0)return 0;const n=Xs.length-1;if(t>=n)return 1;const o=Math.floor(t);return Xs[o]+(Xs[o+1]-Xs[o])*(t-o)}function cC(e){return Ve+Math.round(aC(e))}function YF(e){return Ve+Math.floor(aC(e)-1e-6)}function br(){return cC(1)}const lC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function uC(e){return Ne.pas*e/375}function fC(e,t,n,o,r){const s=e>0&&e<n?(Fe(N0,e,t,0)-.5)*Ne.bouge*r:0,i=t>0&&t<o?(Fe(N0,e,t,1)-.5)*Ne.bouge*r:0;return[e*r+s,t*r+i]}function XF(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const vu=new Map;function wx(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=vu.get(o);if(r!==void 0)return r;let s=XF(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,iC(u-n.x,f-n.y,s,nC))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return vu.size>=4&&vu.delete(vu.keys().next().value),vu.set(o,s),s}function H3(e,t,n){const o=Math.min(1,e/Ne.elan.part),r=Ne.proche*e+(1-Ne.proche)*o*Fe(N0,t,n,2);return cC(r)}function Ax(e){return At.point.coeur*e/ee.ecranRef}function Y3(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,x=Math.hypot(g,y),M=x>a?(x-a)/x:0;return zF(g*M,y*M,i,nC)}function*dC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Ne.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=Y3(e,t,u,f,c,n,o,r);if(d>=Ne.morceaux){const h=H3(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,H3(Y3(e,t,h,p,1,n,o,r),h,p),1)}}}function KF(e){for(;;){const t=e.next();if(t.done)return t.value}}const Mu=new Map,ZF=4;function e$(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Mu.get(o);if(r)return r;const s=uC(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=wx(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=fC(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);KF(dC({ny:a,sx:u,sy:f},i,n,c,Ax(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Mu.size>=ZF&&Mu.delete(Mu.keys().next().value),Mu.set(o,h),h}function t$(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function n$(e,t,n,o,r,s=!1){const i=e$(n,o,r),a=t$(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*o$(e,t,n,o,r,s=2e3){const i=uC(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let L=0;L<=a;L++){L&&L%h===0&&(yield);for(let S=0;S<=c;S++){const[P,T]=fC(L,S,a,c,i);f[L*(c+1)+S]=P,d[L*(c+1)+S]=T}}const p=Ve,m=br()-p,g=wx(e,t,n),y=new Int32Array(u),x=new Uint8Array(u);yield*dC({ny:c,sx:f,sy:d},a,n,g,Ax(t),(L,S,P,T)=>{y[L*c+S]=P,x[L*c+S]=T},Math.max(1,Math.floor(s/(Ne.bloc*c))));const M=new Uint8Array(u),b=Math.min(1,r);let A=p;for(let L=0;L<u;L++){L&&L%s===0&&(yield);const S=Math.floor(L/c),P=L-S*c,T=S*(c+1)+P,R=(S+1)*(c+1)+P,B=(f[T]+f[R]+f[R+1]+f[T+1])/4;(d[T]+d[R]+d[R+1]+d[T+1])/4;const $=y[L];if(x[L]){const q=x[L]===1?b*Ne.envolFin:b;M[L]=Fe(N0,S,P,3)<q?1:0}P===c-1&&Math.abs(B-e/2)<JF+i&&(A=Math.max(A,$))}const w=new Int32Array(m+2);for(let L=0;L<u;L++)w[y[L]-p+1]++;for(let L=1;L<w.length;L++)w[L]+=w[L-1];const k=w.slice(0,m+1),E=new Uint32Array(u);for(let L=0;L<u;L++)E[k[y[L]-p]++]=L;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:x,ordre:E,debut:w,basFini:A}}function hC(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function r$(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function s$(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ve+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function i$(e,t){const n=Math.floor(t/e.ny);return Math.floor(Fe(N0,n,t-n*e.ny,4)*4294967296)}function a$(e){if(e<Ve)return 0;const t=Math.max(Ne.lisere.min/_,Ne.lisere.part*(br()-Ve));return lC((e-Ve)/t)}function pC(e){return e<Ve?0:lC((e-Ve)/(Ne.zephyr/_))}function c$(e,t){return t>=e.basFini}function l$(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;hC(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const el=(e,t,n)=>Math.max(t,Math.min(n,e)),wu=(e,t,n)=>e+(t-e)*n,r1=e=>{const t=el(e,0,1);return t*t*(3-2*t)},xs=Math.round(ee.montee/_),mC=Math.round((ee.montee+ee.effondrement)/_);function u$(e){const t=1-ee.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(ee.accel*o)-1)/(Math.exp(ee.accel)-1)}const X3=(()=>{const t=1-(1-(1-ee.douceur))/2;return ee.accel/(Math.expm1(ee.accel)*t)})(),f$=Math.round(Ne.de/_)*_/ee.montee,gC=1.3;function yC(e,t){const o=gC*(1-t)/((1-f$)*ee.montee)*Ba/Math.max(1e-6,e);return el((o-X3)/(1-X3),0,1)}function bC(e,t){return t*e+(1-t)*u$(e)}function d$(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;bC(s,t)<e?n=s:o=s}return(n+o)/2}const Ba=ee.effondrement+ee.entree;function h$(){const e=ee.seuil,t=ee.ecranRef,n=Qf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/ee.rMontee),r=Math.log(e.r*n/ee.rMontee)/o,s=ee.montee+Ba,i=yC(o,At.point.coeur/ee.rMontee),a=Math.min(ee.montee+d$(r,i)*Ba,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/_);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*_,ajout:c}}const Lt=h$(),Cr=Math.round((ee.montee+Ba)/_)+Lt.ajout;function vt(e){const t=e*_;if(t<=Lt.a)return e;const n=t-Lt.a;if(n>=Lt.horloge)return e-Lt.ajout;const o=Lt.duree/Lt.horloge,r=Math.PI*n/Lt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Lt.a+Lt.duree*i/Math.PI)/_}const fc={milieu:Lt.milieu,b:Lt.a+Lt.duree};function p$(e){const t=vt(e)*_-Lt.a;return t>0&&t<Lt.duree?Math.sin(Math.PI*t/Lt.duree)**2:0}const Xa=Math.round((Lt.a+Lt.horloge/2)/_);function xC(e){const t=vt(e)*_;return 1-r1((t-(Lt.milieu-ee.seuil.eteint))/ee.seuil.eteint)}const Mg=Math.round(Ne.de/_);function vC(e){return r1((vt(e)*_-ee.montee)/Ba)}function m$(e){const t=vt(e)*_;if(t<ee.montee)return{phase:"montee",part:Math.max(0,t/ee.montee)};const n=t-ee.montee;if(n<ee.effondrement)return{phase:"effondrement",part:n/ee.effondrement};const o=n-ee.effondrement;return o<ee.entree?{phase:"entree",part:o/ee.entree}:{phase:"tube",part:0}}function Ko(e){const t=vt(e)*_;return{montee:el(t/ee.montee,0,1),effondrement:el((t-ee.montee)/ee.effondrement,0,1),entree:el((t-ee.montee-ee.effondrement)/ee.entree,0,1)}}function Qf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function g$(e,t,n){const o=Ko(e).montee,r=t.h/ee.ecranRef,s=ee.rMontee*r,i=Qf(t,n),a=Ko(Mg).montee;let c=e>=Mg?wu(At.point.coeur*r,s,((o-a)/(1-a))**gC):0;const u=el((vt(e)*_-ee.montee)/Ba,0,1);if(u>0){const g=Math.log(i/s);c=s*Math.exp(g*bC(u,yC(g,At.point.coeur/ee.rMontee)))}const f=r1(HF(e))**2,d=wu(t.x+t.w*ee.x,t.x+t.w/2,f),h=wu(t.y+t.h*ee.y,t.y+t.h/2,f),p=br()*_,m=r1((vt(e)*_-p)/Math.max(_,ee.montee+Ba-p));return{x:wu(d,n.x,m),y:wu(h,n.y,m),r:c}}const wg=_e.cadre,y$=(e,t,n)=>Math.max(t,Math.min(n,e)),Pd=(e,t,n)=>e+(t-e)*n,tl=Ve,MC=Cr-Math.round(wg.avance/_),wC=Cr-1,b$=1.5;function x$(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=y$(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:Pd(d,p,y/g),y0:Pd(h,m,y/g),x1:Pd(d,p,(y+1)/g),y1:Pd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,x=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(x),y1:h+a*Math.sin(x),arc:{cx:d,cy:h,r:a,a0:y,a1:x}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function v$(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function M$(e,t,n,o){return e.map((r,s)=>{const i=v$(r);return{...r,tb:Math.min(wC,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:Fe(5,s,0,1)<Math.min(1,wg.envol*Z8(wg.densite))}})}function w$(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(wC,Math.max(i.tb,n))}})}function A$(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const _i=(e,t,n)=>Math.max(t,Math.min(n,e)),C$=(e,t,n)=>e+(t-e)*n,Ht=e=>{const t=_i(e,0,1);return t*t*(3-2*t)};function k$(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const L$=k$(.2,.7,.3,1),ui=ve.monts,On=ve.zephyr,Ag=ui.traversee+ui.descente,Cx=[0,1,2,3].map(e=>ui.debut+e*ui.ecart),Cg=On.naissanceDebut,kg=Cg+On.naissanceDuree,Lg=kg+On.voyage,AC=Lg+On.deroule,su=AC+On.plane,E$=ve.ciel.debut+ve.ciel.duree,fr=Math.max(Cx[3]+Ag+ui.sechage,ve.bandeau.debut+ve.bandeau.echelon+ve.bandeau.fondu,ve.cadre.debut+ve.cadre.fondu,su+.3,E$+ve.page.lavage+ve.page.retardVrai),S$=_i(ve.reserve.extinction,su,fr-.3),CC={main:su},P$=Math.round(fr*60);function s1(e,t){const n=ve.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=_i((e-n.debut)/n.duree,0,1),a=.7*i+.3*Ht(i);return{y:r+(s-r)*a,e:a}}function T$(e,t){const n=ve.ciel;let o=n.debut,r=n.debut+n.duree;if(s1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;s1(i,t).y<e?o=i:r=i}return r}function kx(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const i1=Math.PI*2,D$=i1*kx(5,1,2,3),B$=i1*kx(5,4,5,6);function R$(e,t){return ve.ciel.ondulation*t*(1/3*Math.sin(i1*e/(60*t)+D$)+2/3*Math.sin(i1*e/(220*t)+B$))}function kC(e){return Ht((e-ve.ciel.debut)/ve.ciel.duree)}function LC(e){return 1-kC(e)}function F$(e,t,n,o,r){const s=Cx[e];if(t<s)return null;const i=(t-s-Ag)/ui.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=_i((t-s)/Ag,0,1),u=a*ui.traversee/ui.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Ht(i),seche:!0}}function $$(e,t){return _i((t-Cx[e])/.5,0,1)}function I$(e,t,n,o){const r=T$(t,n)+(o?ve.page.retardVrai:0);return _i((e-r)/ve.page.lavage,0,1)}function Eg(e){return 1-Ht((e-.15)/.4)}const q$=10.5;function _$(e){if(e>=fr)return null;const t=S$,n=1-Ht((e-t)/(.6*(fr-t))),o=1-Ht((e-(t+.3*(fr-t)))/(.7*(fr-t))),r=ve.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function O$(e,t,n,o,r=1){if(e<Cg)return null;const s=On.naissanceRayon/q$,i=_$(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(On.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),x=Math.hypot(g,y)||1;return[g/x,y/x]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<kg){const p=Ht((e-Cg)/On.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Ht(p);return{...d,x:t.x,y:t.y,echelle:m,peur:On.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<Lg){const p=Ht((e-kg)/On.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:C$(s,1,p),peur:On.peur*(1-p),regard:f(g,y)}}if(e<AC){const p=(e-Lg)/On.deroule,m=Ht(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-On.souffle*r*Math.sin(Math.PI*_i(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<su?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function U$(e,t,n){const o=Ht((e-.6)/.4);if(o<=0)return null;const r=1-Ht((e-(fr-.3))/.3),s=ve.reserve,i=e<su?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=fr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function N$(e,t,n,o=!1){const r=ve.bandeau;return o?n>=r.debut?1:0:L$((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function EC(e,t=!1){const n=ve.cadre;return t?e>=n.debut?1:0:Ht((e-n.debut)/n.fondu)}function Q$(e){return _i((e-su)/ve.stick,0,1)}function j$(e){return e<ve.rampe?0:Ht((e-ve.rampe)/(fr-ve.rampe))}function G$(e){return 1-Ht((e-(fr-ve.pluie))/ve.pluie)}function Oi(e=l){return e.gcPhase!=="none"}function ia(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function z$(e=l){return e.gcPhase==="montee"&&e.gcT>=Mg||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function kr(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function vs(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*_:0}function Sg(e=l){return e.gcPhase==="retour"&&vs(e)>=CC.main}const n2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Q0(e){const t=Ko(e),n=qe.zephyr,o=Math.max(n2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,n2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*n2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function V$(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return j$(vs(e));case"effondrement":return 1-Ko(e.gcT).effondrement;default:return 0}}function as(e=l){return e.gcPhase==="retour"?kC(vs(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-vC(e.gcT)}function J$(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=tl+_e.relais;case"retour":return EC(vs(e),t)<1;default:return!0}}function vl(e,t=l){return ia(t)||Oi(t)&&t.gcPremier.coupe[e]}function W$(e,t=l){const n=t.gcPremier.depart[e];if(!Oi(t)||n<0)return null;const o=(t.gcT-n)*_/_e.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Ml(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ue.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Np(){return Math.min(l.width,l.height)}function Wt(){return Np()*an.coeur/Xb}function H$(){return Np()*.174}function Lx(){return Np()*an.portee/Xb}function K3(){return Np()*an.rupture/Xb}function Y$(){return l.currentSpeed*(an.vit/2.4)}function wl(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=G((e-t.x)/H$(),0,1);return n+(1-n)*o}function cs(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function X$(e,t,n){h8(e,t,n)}function SC(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Pg(e,t){const n=e.w??ye,o=Of(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(SC(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function ls(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function Z3(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ye)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*wl(e.x),y=(u-(e.pvy??u))/m;const x=7;g=Math.max(-x,Math.min(x,g)),y=Math.max(-x,Math.min(x,y));const M=1+Math.random()*.35,b={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(b.tnS=e.tnS),ls(b)}function K$(e,t){const n=e.x+(e.w??ye)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(Z3(e,n,(i+a)/2,e.w??ye,a-i,1)),u-c>3&&t.push(Z3(e,n,(c+u)/2,e.w??ye,u-c,-1))}function Qp(){const{braise:e}=l;e&&(yr.tremble>0?e.trem=0:PC())}function PC(){const{braise:e}=l;if(!e)return;const t=yr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ls({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(ls({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}K8(e,t,vi),l.braise=null}function Z$(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(ls({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Ka(){const{relic:e}=l;e&&(Tr.tremble>0?e.trem=0:TC())}function TC(){const{relic:e}=l;if(!e)return;const t=Tr,n=e.s*.6-Sp/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ls({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(ls({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}K8(e),l.relic=null}function eI(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!cx(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,Ka(),Qp())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/oh),s=e+Wt()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=an.fond*r*l.slowMul;l.birdX=Math.min(e-Te,l.birdX+a/u*f),l.birdY=G(l.birdY+c/u*f,sn+Te,t-sn-Te);const d=Math.min(1,l.tnWarn/oh);l.tnScroll=1-(1-c3)*(1-(1-d)*(1-d)),l.tnWarn>=oh&&(l.tn={x:e+Wt()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=Y$()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=G(o,-.5,an.chase)*l.slowMul,n.y=G(n.y,Wt(),t-Wt()),n.ring+=.05*l.slowMul,n.x<-Wt()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/pD)),l.tnScroll=1-(1-c3)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",qf(l,"tn"))}function tI(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Lx()),c=Math.max(0,an.force-an.fond),u=(an.fond+c*Math.pow(a,an.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=G(l.birdX,Te,n-Te),l.birdY=G(l.birdY,sn+Te,o-sn-Te),i<Wt()?l.invulnTimer>0||xx.actif?(l.birdX=G(l.birdX-r/i*(Wt()+6),Te,n-Te),l.birdY=G(l.birdY-s/i*(Wt()+6),sn+Te,o-sn-Te),!1):(e(),!0):!1}function e5(e,t,n){h8(e,t,n)}function nI(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||kr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=ma(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||kr(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of Of(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],x=p[3]-a[1];let M,b,A,w;f>.001?(M=m,b=-1):f<-.001?(M=g,b=1):m<g?(M=m,b=-1):(M=g,b=1),h>.001?(A=y,w=-1):h<-.001?(A=x,w=1):y<x?(A=y,w=-1):(A=x,w=1),M<=A?(e5(n,b*M,0),o?((n.vx0??0)*b<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&W8(n)):(n.vx0=0,n.plaqX=b,n.plaqY=0,n.plaqT=3)):(e5(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=ma(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function oI(){const{tn:e}=l;if(!e)return;const t=Lx()*1.1,n=Wt(),o=[];for(const r of l.obs){if(r.dead||cs(r))continue;const s=e.x-ux(r),i=e.y-fx(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){t5(r)&&(Pg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*an.frag*.06*l.slowMul,(a<K3()||r.fat>=1||t5(r))&&(Pg(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){Z$(r,o),r.dead=!0;continue}}}else X$(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<K3()){K$(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function t5(e){const t=e.w??ye;return e.x+t>l.width||e.x<l.birdX+a3.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=a3.pas)}function rI(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(DF(Wt()),l.tnAffluxT=hD):l.tnAffluxT=0}const Td=()=>{},Za={onDeath:Td,onLaunch:Td,onRelicCaptured:Td,onStake:Td};function DC(e){Object.assign(Za,e)}const BC={relics:!1};function l0(e){return`Niveau ${e}`}const RC=[1,1.5,2,2.5,3];function j0(e){return RC[e-1]??1}function Al(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const sI=120,FC=sI+350,iI=600,aI=1e3,cI=FC+iI+aI,Dd=new WeakMap;function lI(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function uI(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Dd.set(e,(Dd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=l0(t),o.append(r),o.setAttribute("aria-label",n?`${l0(t)} réussi`:l0(t)),!(e instanceof HTMLElement))return;const s=e,i=Dd.get(s)??0,a=()=>Dd.get(s)===i&&s.isConnected;lI(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},FC)})}function fI(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Ms(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function ec(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=H.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&uI(o,H.active?H.level:null,t)}let Tg=-1,a1=-1,G0=-1,Dg=null,qc=fo;const Le={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let ho=null;const Ra=()=>D("taw")?.querySelector(".g-head h2")??null;function xr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Le.chiffres.get(e);if(r?.size){ie(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function dI(){Tg=-1,a1=-1,G0=-1,Dg=null,qc=fo,Sx()}function jp(){const e=Math.floor(l.score);e!==Tg&&(Tg=e,xr("tawScore",e));const t=Math.floor(l.souffle);t!==a1&&(a1=t,xr("tawSouffle",t));const n=l.avale.rougit>0;n!==Dg&&(Dg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==G0&&(G0=o,ki())}function ki(){const e=Math.max(0,l.lives);e>fo&&(qc=lx),Ms("tawLives",e,qc,qc-fo),Ex(),qc>fo&&e<=fo&&gI()}function Ex(){const e=D("tawLives");if(!e||!Le.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Le.coeurs.has(t.length-1-o)))}function $C(){const e=Ra();if(!e)return[];if(ho===null){ho=e.textContent??"",e.setAttribute("aria-label",ho),ie(e);for(const t of ho){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Bg(e){switch(e.sorte){case"coeur":Le.coeurs.add(e.rang),Ex();return;case"lettre":{Le.lettres.add(e.rang),$C()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Le.chiffres.get(e.id)??new Set;t.add(e.rang),Le.chiffres.set(e.id,t);const n=D(e.id);n&&xr(e.id,n.textContent??"");return}case"case":Le.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Le.nom=!0,Ra()?.classList.add("parti");return}}function IC(){return[...ho??Ra()?.textContent??""].length}function hI(e){switch(e.sorte){case"coeur":return Le.coeurs.has(e.rang);case"lettre":return Le.nom||Le.lettres.has(e.rang);case"chiffre":return Le.cases.has(e.id)||!!Le.chiffres.get(e.id)?.has(e.rang);case"case":return Le.cases.has(e.id);case"nom":return Le.nom}}function pI(){return Le.coeurs}function jf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Gf(e){if(e.sorte==="lettre"){const t=Ra();if(!t||e.rang<0)return null;if(ho!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Le.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function mI(e,t=!0){if(!Le.coeurs.delete(e)||(G0=Math.max(0,l.lives),ki(),!t))return;const n=jf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function n5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function qC(){return Le.coeurs.size>0||Le.lettres.size>0||Le.chiffres.size>0||Le.cases.size>0||Le.nom}function Sx(){if(!qC())return;const e=Le.coeurs.size>0,t=[...Le.chiffres.keys()];if(Le.coeurs.clear(),Le.lettres.clear(),Le.chiffres.clear(),e&&Ex(),ho!==null){const n=Ra();n&&(n.textContent=ho,n.removeAttribute("aria-label")),ho=null}for(const n of t){const o=D(n);o&&xr(n,o.textContent??"")}for(const n of Le.cases)n5(D(n));Le.cases.clear(),Le.nom&&n5(Ra()),Le.nom=!1}const o2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let r2=!1;function _C(e){if(e===null){if(!r2)return;r2=!1;for(const s of o2)D(s)?.style.removeProperty("opacity");const r=Ra();r&&ho!==null&&!qC()&&(r.textContent=ho,r.removeAttribute("aria-label"),ho=null);return}r2=!0;const t=$C(),n=t.length+o2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),o2.forEach((r,s)=>o(D(r),t.length+s))}function gI(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{qc=fo,ki()},{once:!0}))}function yI(){G0=Math.max(0,l.lives),ki();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>fo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Ou(e){a1=e,xr("tawSouffle",e)}function bI(){const e=D("tawSouffle");e&&(Sa(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function zf(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&Sa(t,"bump"))}function OC(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||ia(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!vl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!vl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const xI=60;function vI(){const e=Nf(),t=sE(Bl(N.heure,{trou:0,defi:N.etats.defi},0,e),e);return{jour:iy(t,iE),gris:iy(t,pj),nuit:t.nuit,teinte:aE(t.nuit)}}let z0=1;function ws(){return z0}function Px(e,t=1){const n=e.canvas;z0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-z0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let o5=-1;function MI(e=document.documentElement){const t=vI(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*xI),r=t.nuit>0;if(o===o5&&r===e.classList.contains("nuit"))return;if(o5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);z0=1;return}const s=Bl(N.heure,{trou:0,defi:N.etats.defi},0,Nf()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),z0=Number((t.teinte*100).toFixed(1))/100}const c1=new Map;function Tx(e,t=ws()){const n=Math.min(1,F6.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=c1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,c1.set(o,r)),r}function Gp(e,t=ws()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function gn(e,t=ws()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=c1.get(n);return o||(o=`#${Gp([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,c1.set(n,o)),o}function Dx(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!vl("bleue")}function Bx(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!vl("rouge")}function l1(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function Bd(e,t){return e+Math.random()*(t-e)}function wI(e){if(e<0||e>=at.duree)return 0;if(e<at.montee)return e/at.montee;const t=(e-at.montee)/(at.duree-at.montee);return 1-t*t*(3-2*t)}function AI(e){const t=Math.round(Bd(at.vieMin,at.vieMax)),n=Bd(at.elanMin,at.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:Bd(-.15,.15),vie:t,vieMax:t,r:Bd(at.rMin,at.rMax),cote:e}}function nl(e){if(e<0)return 0;const t=Math.min(1,e/at.course);return(1-Math.cos(Math.PI*t))/2}function r5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=at.course&&(r=-1,o=0)):o>=0&&(o++,n=wI(o),o>=at.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-at.tombe)),{presence:n,t:o,pret:t,c:r}}function s5(e,t){if(!(t<0||t>=at.emission))for(let n=0;n<at.debit;n++)l.nueeGrains.push(AI(e))}function CI(){const e=ru(),t=r5({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(Dx()||l1(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=r5({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(Bx()||l1(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,s5("bleue",l.nueeBleueT),s5("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=at.frein,s.vy=Math.max(-.35,Math.min(at.erranceMax,s.vy+(Math.random()-.5)*at.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const i5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],kI={bleue:i5(Mi),rouge:i5(tu)};function Zi(e,t=1){const[n,o,r]=Gp(kI[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Rg=Xe.coudeTrait,Au=Rg*.9;function s2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function a5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Fa(e,t+(n-t)*i/s,o));return r}function LI(e,t,n){const o=Rx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(s2(e,a5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),Zi(t.cote),Rg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));s2(e,a5(t,t.sBas,i,o),Zi(t.cote),Rg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=_c(t,i,n),u=_c(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?Fa(t,t.sBas,o):[a.x,a.y],h=u?Fa(t,t.sHaut,o):[f.x,f.y];let p=Zi(t.cote),m=Au;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=Zi(t.cote,1-.75*Math.min(1,g)),m=Au+(.5-Au)*Math.min(1,g)}else{const g=zC(t,i,n);g>0&&(p=Zi(t.cote,1-.5*g),m=Au+(.6-Au)*g)}s2(e,[d,h],p,m)}}function EI(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)LI(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=Zi(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=Zi(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function it(e,t){return e+Math.random()*(t-e)}const tt={w:Xe.ref,bord:0,r:Xe.coudeR,cote:Xe.coudeCote,rb:Xe.coinBas,bas:Xe.basLong};function SI(e){Object.assign(tt,e)}function Vf(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function UC(e=tt){const t=Vf(e);return t.total>0?t.droit/t.total:1}function PI(e=tt){const t=Vf(e);return t.total>0?(t.droit+t.arc)/t.total:1}function TI(e,t=tt){const n=Vf(t),o=n.droit+n.arc+n.cote*Xe.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function ga(e,t,n=tt){const o=Vf(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function DI(e,t){return ga(e,nl(t)).x/tt.w}function BI(e,t){return ga(e,nl(t)).y}function zp(e){l.filetGrains.length<Xe.max&&l.filetGrains.push(e)}function RI(e,t){const n=DI(e,t),o=BI(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Xe.traineeDebit;s++){const i=Math.round(it(22,46));zp({cote:e,u:n,y:o+it(-1,1),vx:r*it(0,.35),vy:it(-.25,.45),vie:i,vieMax:i,r:it(.6,1.5)})}}function FI(e){const t=ga(e,1),n=t.x/tt.w,o=e==="bleue"?1:-1;for(let r=0;r<Xe.bris;r++){const s=Math.round(it(20,40));zp({cote:e,u:n,y:t.y,vx:o*it(.2,1.4),vy:it(-.8,1.4),vie:s,vieMax:s,r:it(.8,1.8)})}}function $I(e){if(qI(e),Math.random()>Xe.fumee)return;const t=Math.round(it(50,95)),n=it(.01,.49);zp({cote:e,u:e==="bleue"?n:1-n,y:it(-1,1),vx:it(-.12,.12),vy:it(-.22,.22),vie:t,vieMax:t,r:it(.6,1.7)})}function II(e,t){const n=tt.bord+t;return{u:(e==="bleue"?n:tt.w-n)/tt.w,y:tt.r+Math.random()*tt.cote}}function qI(e){if(tt.cote<=0||Math.random()>Xe.fumeeCote)return;const t=Math.random()<.5,n=II(e,t?-it(1,3):it(1,4)),o=Math.round(it(50,95)),r=e==="bleue"?1:-1;zp({cote:e,u:n.u,y:n.y,vx:r*(t?-it(.02,.1):it(.05,.3)),vy:it(-.15,.15),vie:o,vieMax:o,r:it(.6,1.7),pale:t?1:Xe.dedans})}function _I(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,nl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Xe.coudeTombe),r.a===0&&(r.e=0))}function OI(e){if(l.injecting)return null;const t=W$(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function UI(){const e=te();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(_I(n,o,r,OI(n)),e)continue;o>0&&RI(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&FI(n),r&&o<0&&$I(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Xe.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const c5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),NI={bleue:c5(Mi),rouge:c5(tu)};function aa(e,t){const[n,o,r]=Gp(NI[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let l5=null,NC=0,Qr=null,u1=!1;function QI(){if(!Qr)return null;const e=Qr.y0-Qr.oy;return{yF:e,r:tt.r,haut:e+tt.r,bas:e+tt.r+tt.cote,xG:tt.bord-Qr.ox,xD:tt.w-tt.bord-Qr.ox}}let Rd=null;function jI(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;NC=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Qr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return SI({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Xe.basLong,(t/2-m-f)/2))}),d}function GI(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=jI(e,t,n);if(e!==l5&&(l5=e,Rd=e.getContext("2d"),u1=!1),!Rd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,u1=!1),Rd.setTransform(r,0,0,r,0,0),{c:Rd,w:t,h:n,y0:o}}function u5(e,t,n,o){const r=ga(t,nl(n)),s=r.x,i=o+r.y,a=nl(n),c=nl(Math.max(0,n-Xe.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const x=ga(t,c+(a-c)*y/u),M=ga(t,c+(a-c)*(y+1)/u),b=(y+1)/u;e.strokeStyle=aa(t,b<.6?.45*b/.6:.45+(b-.6)/.4*.5),e.beginPath(),e.moveTo(x.x,o+x.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Lr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,aa(t,1)),h.addColorStop(.45,aa(t,.55)),h.addColorStop(1,aa(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function f1(e){const t=l.coudes[e];return t.a>0&&t.e>UC()}function zI(){return!f1("bleue")&&!f1("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function f5(e,t,n){const o=l.coudes[t],r=UC();if(!f1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=PI(),c=Vf(tt),u=(c.droit+c.arc+c.cote*Xe.fonduDepuis)/c.total,f=(A,w,k)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/k)),L=[];for(let S=0;S<=E;S++){const P=ga(t,A+(w-A)*S/E);L.push({x:P.x,y:n+P.y})}return L},d=A=>{e.beginPath(),A.forEach((w,k)=>k===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Lr(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,u),x=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Xe.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=aa(t,s),e.lineWidth=Xe.coudeTrait,d(x.concat(M.slice(1))),e.stroke(),i<=u)return;const b=f(u,i,3);e.lineCap="butt";for(let A=0;A+1<b.length;A++){const w=u+(i-u)*(A+.5)/(b.length-1),k=1-TI(w),E=[b[A],b[A+1]];e.strokeStyle=g(o.a*k),e.lineWidth=Xe.coudeGomme,d(E),e.stroke(),e.strokeStyle=aa(t,s*k),e.lineWidth=Xe.coudeTrait,d(E),e.stroke()}}function d5(e,t){if(!e)return;const n=f1(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(tt.bord+tt.r-NC).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function h5(){const e=GI();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");d5(s,"bleue"),d5(i,"rouge");const a=zI()||ia();if(!(a&&!u1)&&(t.clearRect(0,0,n,o),u1=!a,!a)){f5(t,"bleue",r),f5(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Xe.grainAlpha*(c.pale??1);t.fillStyle=aa(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&u5(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&u5(t,"rouge",l.nueeRougeC,r),Qr&&EI(t,Qr.ox,Qr.oy),Px(t)}}function VI(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Fg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let x=0;x<n;x++){const[M,b]=e[x],[A,w]=e[x+1],[k,E]=Jf(M,b,A,w,s,i),L=Math.hypot(k-s,E-i);L<c&&(c=L,a=x)}const[u,f]=e[a],[d,h]=e[a+1],p=([x,M])=>(x-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let x=1;x<n;x++){const[M,b]=e[x],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(b-i)<Math.abs(w-i))&&(g=x)}const y=(x,M)=>{const b=[x];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const k=e[A],E=b[b.length-1];if((k[0]!==E[0]||k[1]!==E[1])&&b.push(k),A===g)break;A=(A+M+n)%n}return b};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Vp(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function $g(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function V0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function Jf(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function i2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),x=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let b=x;b<=M;b++)for(let A=g;A<=y;A++)c[b*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const JI=[];function QC(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:JI}function u0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function WI(e,t,n){const o=e/2,r=t/2;let s=t*Jt.hauteur/2,i=s*Jt.rapport;i>e*Jt.largeur/2&&(i=e*Jt.largeur/2,s=i/Jt.rapport);const a=[];for(let p=2;p<=Jt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Jt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function HI(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function YI(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],x=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&x<=0)u.push(h),f.push(M);else if(p<=0){const b=p/(p-x);u.push(h,[h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M,r)}else if(x<=0){const b=p/(p-x);u.push([h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M)}h=y,p=x}return[u,f]}function p5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const m5=(e,t)=>(e+1048576)*2097152+(t+1048576);function XI(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function KI(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let x=0;x<c;x++){const M=y%2?.5:0;f.push([r+(x+.5+M+(n()-.5)*Jt.desordre)*t,i+(y+.5+(n()-.5)*Jt.desordre)*t])}const d=Jt.portee*t,h=()=>{let y=1/0,x=1/0,M=-1/0,b=-1/0;for(const[L,S]of f)y=Math.min(y,Math.floor(L/d)),x=Math.min(x,Math.floor(S/d)),M=Math.max(M,Math.floor(L/d)),b=Math.max(b,Math.floor(S/d));const A=M-y+1,w=b-x+1,k=Array.from({length:A*w},()=>[]);f.forEach(([L,S],P)=>{k[(Math.floor(S/d)-x)*A+Math.floor(L/d)-y].push(P)});const E=[];return f.map((L,S)=>{let P=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const R=Math.floor(L[0]/d),B=Math.floor(L[1]/d);E.length=0;for(let q=-1;q<=1;q++)for(let F=-1;F<=1;F++){const O=R+q-y,U=B+F-x;if(O<0||U<0||O>=A||U>=w)continue;const W=k[U*A+O];for(const J of W){const se=f[J];J!==S&&Math.abs(se[0]-L[0])<=d&&Math.abs(se[1]-L[1])<=d&&E.push(J)}}E.sort((q,F)=>q-F);let $=p5(P,L);for(const q of E){const F=f[q];if(P.length<3||Math.hypot(F[0]-L[0],F[1]-L[1])<1e-6)continue;const O=F[0]-L[0],U=F[1]-L[1];O*O+U*U>4*$*(1+1e-9)+1e-6||([P,T]=YI(P,T,L,F,q),$=p5(P,L))}return{x:L[0],y:L[1],poly:P,nb:T}})};let p=h();for(let y=0;y<Jt.detente;y++)f=p.map((x,M)=>x.poly.length>=3?XI(x.poly):f[M]),p=h();const m=new Map,g=([y,x])=>{const M=Math.round(y*100),b=Math.round(x*100);for(let w=-1;w<=1;w++)for(let k=-1;k<=1;k++){const E=m.get(m5(M+w,b+k));if(E&&Math.hypot(E[0]-y,E[1]-x)<.01)return E}const A=[y,x];return m.set(m5(M,b),A),A};for(const y of p){const x=[],M=[];for(y.poly.forEach((b,A)=>{const w=g(b);if(x.length&&x[x.length-1]===w){M[M.length-1]=y.nb[A];return}x.push(w),M.push(y.nb[A])});x.length>1&&x[0]===x[x.length-1];)x.pop(),M.pop();y.poly=x,y.nb=M}return p}function ZI(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function jC(e,t){return Math.max(Jt.passage*e,2*t+1+2*Jt.ploieMin)}const GC=e=>e/2-1,Fd=3;function g5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function eq(e,t,n,o,r,s,i,a=Jt.voronoi){const c=WI(e,t,r),u=o==="voronoi"?KI(c,n*a,r):HI(c,e,t,n),f=u.map(z=>z.poly.length>=3&&c.dedans(z.x,z.y)),d=jC(o==="voronoi"?n*a:n,s),h=(z,j)=>{const Y=u[z],re=Y.nb[j];return re>=0&&!!f[re]&&ZI(Y,j)>=d},p=(z,j)=>{const Y=u[z].nb[j];return Y<0||!f[Y]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((z,j)=>{if(!f[j]||m[j]>=0)return;const Y=g.length;let re=0;m[j]=Y;for(const ue=[j];ue.length;re++){const X=ue.pop();u[X].nb.forEach((Z,fe)=>{h(X,fe)&&m[Z]<0&&(m[Z]=Y,ue.push(Z))})}g.push(re)});const y=g.indexOf(Math.max(...g));let x=-1,M=-1,b=-1,A=1/0,w=[[0,0],[0,0]],k=0;if(u.forEach((z,j)=>{if(!f[j]||m[j]!==y)return;const Y=z.poly.length,re=ue=>{const[X,Z]=z.poly[ue],[fe,je]=z.poly[(ue+1)%Y];return p(j,ue)&&Z-je>=Math.abs(fe-X)&&Z>je};for(let ue=0;ue<Y;ue++){if(!re(ue)||re((ue-1+Y)%Y))continue;let X=ue;for(;re((X+1)%Y)&&(X+1)%Y!==ue;)X=(X+1)%Y;const Z=z.poly[ue],fe=z.poly[(X+1)%Y],je=Z[1]-fe[1],me=GC(n);if(me<i+2||je<2*me+2||Math.abs(fe[0]-Z[0])>.6*je)continue;const Mn=Math.min(Math.max(z.y,fe[1]+me+1),Z[1]-me-1),Es=(Z[0]+fe[0])/2+Math.abs(Mn-t/2)*3;if(Es>=A)continue;const Xt=Ce=>[Z[0]+(fe[0]-Z[0])*(Z[1]-Ce)/je,Ce],qt=Xt(Mn-me),Mt=Xt(Mn+me),dn=Math.max(qt[0],Mt[0])+me+1;T(z.poly,dn,qt[1],Mt[1])&&P(j,ue,X,Math.min(qt[0],Mt[0])-.5,Mn-me-Fd,Mn+me+Fd)&&(A=Es,x=j,M=ue,b=X,w=[qt,Mt],k=dn)}}),x<0)return null;{const z=u[x],j=z.poly.length;if(b!==M){const Y=[];for(let X=0;X<j;X++)(M<=b?X>M&&X<=b:X>M||X<=b)||Y.push(X);const re=Y.map(X=>z.poly[X]),ue=Y.map(X=>X===M?-1:z.nb[X]);M=Y.indexOf(M),z.poly=re,z.nb=ue}}const E=new Uint8Array(u.length);E[x]=1;for(const z=[x];z.length;){const j=z.pop();u[j].nb.forEach((re,ue)=>{h(j,ue)&&!E[re]&&(E[re]=1,z.push(re))})}u.forEach((z,j)=>{E[j]||(f[j]=!1)});const L=new Int32Array(u.length).fill(-1),S=[];u.forEach((z,j)=>{f[j]&&(L[j]=S.length,S.push({x:z.x,y:z.y,poly:z.poly,nb:[]}))});function P(z,j,Y,re,ue,X){for(let Z=0;Z<u.length;Z++){if(!f[Z]||m[Z]!==y)continue;const fe=u[Z],je=fe.poly.length;for(let me=0;me<je;me++)if(!h(Z,me)&&!(Z===z&&(j<=Y?me>=j&&me<=Y:me>=j||me<=Y))&&g5(fe.poly[me],fe.poly[(me+1)%je],re,ue,X))return!1}return!0}function T(z,j,Y,re){return[Y+s,(Y+re)/2,re-s].every(ue=>V0(z,j,ue)&&nq(z,j,ue)>=s)}const R=[];u.forEach((z,j)=>{if(!f[j])return;const Y=L[j];S[Y].nb=z.nb.map((re,ue)=>h(j,ue)?L[re]:(re>=0&&f[re]&&re>j&&R.push({base:[z.poly[ue],z.poly[(ue+1)%z.poly.length]],cases:[Y,L[re]]}),-1))});const B=[],$=u[x],q=$.poly[M],F=$.poly[(M+1)%$.poly.length];u.forEach((z,j)=>{f[j]&&z.poly.forEach((Y,re)=>{!p(j,re)||j===x&&re===M||B.push({a:Y,b:z.poly[(re+1)%z.poly.length],i:L[j],pris:!1})})});const O=(z,j)=>Math.abs(z[0]-j[0])<.01&&Math.abs(z[1]-j[1])<.01,U=[q,F];let W=F,J=[F[0]-q[0],F[1]-q[1]];for(let z=0;z<=B.length&&!O(W,q);z++){let j=null,Y=1/0;for(const re of B){if(re.pris||!O(re.a,W))continue;const ue=[re.b[0]-re.a[0],re.b[1]-re.a[1]],X=Math.atan2(J[0]*ue[1]-J[1]*ue[0],J[0]*ue[0]+J[1]*ue[1]);X<Y&&(Y=X,j=re)}if(!j)return null;j.pris=!0,U.push(j.b),W=j.b,J=[j.b[0]-j.a[0],j.b[1]-j.a[1]]}if(!O(W,q))return null;U[U.length-1]=q;for(const z of B)z.pris||R.push({base:[z.a,z.b],cases:[z.i,z.i]});const{haut:se,bas:oe}=Fg(U,w),Ee=[se,oe].map(z=>{const[j,Y,re]=z,ue=Math.hypot(Y[0]-j[0],Y[1]-j[1])<Jt.recolle,[X,Z]=ue?[Y,re]:[j,Y];return Z&&Z[0]-X[0]<-.5*Math.abs(Z[1]-X[1])?null:X});if(!Ee[0]||!Ee[1]||(w=[Ee[0],Ee[1]],!T($.poly,k,w[0][1],w[1][1])))return null;{const z=Math.min(w[0][0],w[1][0])-.5,j=w[0][1]-Fd,Y=w[1][1]+Fd;for(let re=1;re<U.length;re++)if(g5(U[re-1],U[re],z,j,Y))return null}return{cases:S,cote:n,entree:L[x],contour:oq(U,r),bouche:w,xEntree:k,fixes:R,grille:null,creusage:{suite:Jt.suite,porte:Jt.porte}}}function tq(e,t,n,o,r,s){const i=n,a=GC(n);if(a<r+2)return null;const c=jC(n,o),u=Math.min(t*ji.hauteur/2,e*ji.largeur/2),f=Math.max(2,Math.floor(u/i-ji.coeur)),d=F=>(ji.coeur+F-1)*i,h=[1,ji.premier];for(let F=2;F<=f;F++){const O=h[F-1],U=2*Math.PI*(d(F)+i/2)/O,W=2*d(F)*Math.sin(Math.PI/(2*O));h.push(U>ji.dedouble*i&&W>=c?O*2:O)}const p=[0];for(let F=1;F<=f;F++)p.push(p[F-1]+h[F-1]);const m=h[f],g=(F,O)=>{const U=h[F];return p[F]+(O%U+U)%U},y=F=>m/h[F],x=e/2,M=t/2,b=2*Math.PI/m,A=Math.PI-b/2,w=F=>A+(F%m+m)%m*b,k=(F,O)=>{const U=w(O);return[x+F*Math.cos(U),M+F*Math.sin(U)]},E=(F,O)=>[x+F*Math.cos(O),M+F*Math.sin(O)],L=(F,O,U)=>{const W=Math.max(2,Math.ceil((U-O)*b*F/4)),J=w(O),se=[k(F,O)];for(let oe=1;oe<W;oe++)se.push(E(F,J+(U-O)*b*oe/W));return se.push(k(F,U)),se},S=d(f+1),P=Math.asin(a/S),T=E(S,Math.PI-P),R=E(S,Math.PI+P),B=()=>{const F=Math.max(1,Math.ceil((b/2-P)*S/4)),O=w(0),U=w(1),W=[k(S,0)];for(let J=1;J<F;J++)W.push(E(S,O+(Math.PI-P-O)*J/F));W.push(T,R);for(let J=1;J<F;J++)W.push(E(S,Math.PI+P+(U-Math.PI-P)*J/F));return W.push(k(S,1)),W},$=[];{const F=d(1),O=y(1),U=Array.from({length:ji.premier},(W,J)=>L(F,J*O,(J+1)*O));$.push({x,y:M,poly:U.map(W=>W[0]),nb:U.map((W,J)=>g(1,J)),arcs:U,fin:U.flatMap(W=>W.slice(0,-1))})}for(let F=1;F<=f;F++){const O=h[F],U=y(F),W=d(F),J=d(F+1);for(let se=0;se<O;se++){const oe=se*U,Ee=oe+U,z=[],j=[],Y=[];if(F===f){const fe=F===f&&se===0?B():L(J,oe,Ee);z.push(fe[0]),j.push(-1),Y.push(fe)}else{const fe=h[F+1]/O,je=y(F+1);for(let me=0;me<fe;me++){const Mn=L(J,oe+me*je,oe+(me+1)*je);z.push(Mn[0]),j.push(g(F+1,se*fe+me)),Y.push(Mn)}}z.push(k(J,Ee)),j.push(g(F,se+1)),Y.push(null),z.push(k(W,Ee)),j.push(F===1?0:g(F-1,Math.floor(se*h[F-1]/O))),Y.push(L(W,oe,Ee).reverse()),z.push(k(W,oe)),j.push(g(F,se-1)),Y.push(null);const re=[];z.forEach((fe,je)=>{const me=Y[je];me?re.push(...me.slice(0,-1)):re.push(fe)});const ue=w(oe)+U*b/2,[X,Z]=E((W+J)/2,ue);$.push({x:X,y:Z,poly:z,nb:j,arcs:Y,fin:re})}}const q=[];for(let F=0;F<m;F++){const O=$[g(f,F)].arcs?.[0];q.push({base:O,graine:s(),chute:s(),rebours:!1})}return{cases:$,cote:n,entree:g(f,0),contour:q,bouche:[R,T],xEntree:Math.max(R[0],T[0])+a+1,fixes:[],grille:null}}function nq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=Jf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function oq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function rq(){const e=QI();if(e)return e;const t=l.width,n=l.height,o=Xe.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-ze,xD:t+ze}}let d1=0;const Ig=(e,t,n)=>e+(t-e)*n,sq=(e,t,n)=>{const o=G((n-e)/(t-e),0,1);return o*o*(3-2*o)},bt=(e,t)=>e+Math.random()*(t-e),ge=(e,t)=>e.pts[t],Cl=e=>e.cote==="bleue"?-1:1;function iq(e){const t=G(e,0,1);return G(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function aq(e){let t=kl(e);const n=Ix(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=qx(t,n),o++;return Math.max(1,o)}function Rx(e){if(e.cote==="bleue")return e.bord0+l.dlXG+ze;const t=l.dlLab,n=l.width+ze;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function Fa(e,t,n){if(t<e.arc){const o=-Math.PI/2+Cl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function _c(e,t,n){const o=ge(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function cq(e,t){return sq(e.necrose,e.cede,t)}function zC(e,t,n){return t>=ke.jonction||n>=e.cede?0:cq(e,n)*(1-t/ke.jonction*.6)}function lq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=ke.points,c=l.dlFilD,u=Math.round((o<0?ke.cedeBleue:ke.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-ke.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Fa(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=G(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(bt(ke.boutMin,ke.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ge(f,g-1).coupe=0),p=g-1}}return f}function uq(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=aq(e),l.dlRetrait={bleue:!1,rouge:!1},d1=l.dlS,te())return;const t=rq();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(lq(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function fq(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function Jp(e){l.dlGrains.length<ke.grains&&l.dlGrains.push(e)}function y5(e,t,n){Jp({k:"fibre",cote:e.cote,x:t-Cl(e),y:n,vx:-Cl(e)*bt(15,65)/60,vy:bt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function VC(e,t,n,o,r){const s=Math.round(bt(30,42));Jp({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:bt(.6,1.3)})}function qg(e,t,n,o){Jp({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(o?-30:-18,o?30:18)/60,vy:(bt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:bt(.45,1)})}function dq(e,t,n,o){const r=Math.round(bt(ke.poussiereTientMin,ke.poussiereTientMax)),s=r+36;Jp({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(-6,6)/60,vy:(bt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:bt(.5,1.1),tient:r,suit:o})}function _g(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)JC(e,r,s,t);e.cote==="rouge"&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,t));const n=1/(60*ke.sous),o=ge(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ge(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Cl(e):-Cl(e);s.px=s.x-a*ke.fouet*i*n}}function JC(e,t,n,o){if(ge(e,t).chute===1/0){for(let r=t;r<=n;r++)ge(e,r).chute=o;for(let r=t;r<n;r++)ge(e,r).mort=o+bt(ke.boutVieMin,ke.boutVieMax);t-1===e.iM&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,o))}}function hq(e,t,n){const o=l.height,r=l.dlS,s=Rx(e),i=t.xPente-Yf(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*G(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=G((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:Ig(Wf(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Ig(Hf(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,G(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,G(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ge(e,h).s&&JC(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ge(e,e.iM).s,_g(e,n))}function pq(e,t){for(let s=0;s<=e.fin;s++)ge(e,s).chute=Math.min(ge(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(bt(3,e.fin-3));ge(e,i).coupe=Math.min(ge(e,i).coupe,t+Math.round(bt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ge(e,s).mort=t+Ig(ke.defaitMin,ke.defaitMax,G(i,0,1))*bt(.85,1)}}function mq(e,t){const n=l.dlS,o=l.dlXG,r=l.width+ze,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-Yf(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[Wf,Hf]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function gq(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function yq(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=d1-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+ze;for(let f=3;c&&f<=e.fin;f++){const d=ge(e,f);if(d.x<u&&V0(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of mq(t,c))for(let p=3;p<=e.fin;p++){const m=ge(e,p),g=n[p];if(gq([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ge(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ge(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ge(e,f),h=ge(e,f+1);f>=s&&(d.mort=o);const p=f-s<ke.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,x=d.y+(h.y-d.y)*g;p?dq(e,y+bt(-1.2,1.2),x+bt(-1.2,1.2),a):qg(e,y,x,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ge(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=bt(10,50)/60;VC(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function bq(e,t,n){const o=e.pts.length-1,r=Cl(e),s=1/(60*ke.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<ke.sous;f++){for(let d=0;d<=o;d++){if(_c(e,d,t))continue;const h=ge(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*ke.bombe:-r*ke.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,k]=h.ph;g+=ke.tord*(Math.sin(7.3*u+A)+.7*Math.sin(12.9*u+w)),y+=ke.tordY*Math.sin(9.1*u+k)}const x=p?ke.amortiChute:ke.amorti,M=(h.x-h.px)*x,b=(h.y-h.py)*x;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=b+(ke.g+y)*i}for(let d=0;d<ke.iterations;d++){if(a){const h=ge(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ge(e,h);if(p.coupe<=t)continue;const m=ge(e,h+1),g=c*(1+.9*zC(e,h,t)),y=m.x-p.x,x=m.y-p.y,M=Math.hypot(y,x)||1e-6,b=(M-g)/M*ke.raideur;h===0&&a?(m.x-=y*b,m.y-=x*b):(p.x+=y*b/2,p.y+=x*b/2,m.x-=y*b/2,m.y-=x*b/2)}for(let h=1;h<=o;h++){const p=ge(e,h);_c(e,h,t)?[p.x,p.y]=Fa(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(_c(e,f,t)||ge(e,f-1).coupe<=t||ge(e,f).coupe<=t)continue;const d=ge(e,f-1),h=ge(e,f),p=ge(e,f+1),m=((d.x+p.x)/2-h.x)*ke.lisse,g=((d.y+p.y)/2-h.y)*ke.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ge(e,f);_c(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ge(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function xq(e,t,n){const o=Rx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*iq(t/Math.max(1,ke.decolle*l.dlFilD)),e.sHaut>=e.long&&_g(e,t)):n?hq(e,n,t):_g(e,t),e.lache<0)){const[s,i]=Fa(e,e.sHaut,o);if(e.sHaut>0&&y5(e,s,i),e.sBas<e.long){const[a,c]=Fa(e,e.sBas,o);y5(e,a,c)}}t>=e.cede&&ge(e,0).chute===1/0&&pq(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(bq(e,t,o),e.cote==="rouge"&&n&&yq(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ge(e,Math.floor(Math.random()*ke.jonction));VC(e,s.x,s.y,bt(-18,18)/60,bt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ge(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ge(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&qg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)qg(e,c,u,!0)}}function vq(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ge(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function Mq(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)xq(r,e,t);l.dlFils=l.dlFils.filter(r=>!vq(r,e));const n=l.dlS-d1;d1=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Wp=6,WC=Math.PI/6,b5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function fh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function x5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function v5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function HC(e,t,n,o,r){const s=x5(e,t,n),i=x5(e,t,o),a=v5(e,t,n),c=v5(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),x=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let b=0;b<=x;b++){const A=b/x,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function Fx(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const wq=Math.PI/9;function h1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=Fx(e[a-n],e[a],e[a+n]),s>wq))break}return r}function M5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Fx(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=fh(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(h1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(h1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),x=Math.min(t,g,y);for(;f<e.length&&a[f]<m-x;)u.push(e[f++]);for(u.push(...HC(e,a,m-x,m+x,e[h]));f<e.length&&a[f]<=m+x;)f++});f<e.length;)u.push(e[f++]);return u}function w5(e,t,n=Wp){const o=fh(e),r=fh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,h1(a,c,-1,u),h1(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=fh(a),h=HC(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,x)=>o[x]<s-f),g=t.filter((y,x)=>r[x]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const A5=()=>!1;function Aq(e,t=Wp,n=!1,o=WC,r=A5,s=A5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!b5(c,a))&&i.push(a)}if(n){for(;i.length>2&&b5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,x]=i[(p+1)%i.length],M=Math.hypot(y-m,x-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return M5([d,...h,d],t,o,r,s)}return i.length<3?i:M5(i,t,o,r,s)}const Cq=.12,C5=.14;function k5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function YC(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function kq(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function Lq(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=kq(YC(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-C5,Math.min(C5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*Cq}}}const ze=.75,Zo=e=>{const t=G(e,0,1);return t*t*(3-2*t)};function $a(){return ne.boule+.75}function Eq(e){return Math.max(0,(e-2*$a()-1)/2)}function Sq(e,t,n){let o=Math.max(5,Math.floor(t*ne.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*ne.largeur,r*ne.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-ne.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+ze,xPente:Math.min(u-n,Math.max(n,e*ne.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function L5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=u0(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-ne.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+ze,xPente:Math.min(f-n.cote,Math.max(n.cote,e*ne.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const Pq=["rectangle","grille","voronoi","rond"];function Tq(e,t=$e){const n=Pq.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*Dq(e,t,n,o,r){if(o==="rond"){const i=tq(e,t,n,$a(),Te,r);if(i)return{plan:L5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=eq(e,t,n,o,r,$a(),Te);if(a)return{plan:L5(e,t,a),forme:a};yield}const s=Sq(e,t,n);return{plan:s,forme:VI(s)}}let XC=null;function Xse(e){XC=e}function Wf(e,t,n){return n>=e.xBouche?null:KC(e,n,t/2-e.demi,e.milieu-e.g)}function Hf(e,t,n){return n>=e.xBouche?null:KC(e,n,t/2+e.demi,e.milieu+e.g)}function Yf(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function KC(e,t,n,o){const r=Yf(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const ol=e=>1<<e;function $x(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function E5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of $x(e,s))e.ouvert[s]&ol(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Ia(e,t){const n=e.cases[t];return[n.x,n.y]}function Bq(e,t){return $x(e,t).filter(([,n])=>e.ouvert[t]&ol(n)).length}function Rq(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const L=t()<o?f.length-1:Math.floor(t()*f.length),S=f[L],P=$x(e,S).filter(([B])=>!u[B]);if(!P.length){f.splice(L,1);continue}const[T,R]=P[Math.floor(t()*P.length)];c[S]=c[S]|ol(R),c[T]=c[T]|ol(s[T].nb.indexOf(S)),u[T]=1,f.push(T)}const d=E5({cases:s,ouvert:c},i),h=Array.from({length:a},(L,S)=>S).filter(L=>L!==i&&Bq({cases:s,ouvert:c},L)===1).sort((L,S)=>d[S]-d[L]),p=h[Math.floor(h.length*r)]??a-1,m=E5({cases:s,ouvert:c},p),g=$g(e.contour.map(L=>L.base),e.contour.map(L=>L.rebours)),[y,x,M,b]=u0(g),A={x0:y,y0:x,x1:M,y1:b},w=Fg(g,e.bouche);let k=e.cote;s.forEach((L,S)=>{L.poly.forEach((P,T)=>{if(!(c[S]&ol(T)))return;const R=L.poly[(T+1)%L.poly.length];k=Math.min(k,Math.hypot(R[0]-P[0],R[1]-P[1]))})});const E={cases:s,cote:e.cote,ploie:Eq(k),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:i2(s.map(L=>u0(L.fin??L.poly)),A,e.cote,0),seauxMurs:i2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=qq(E,e.fixes,t),E.joints=Fq(E.murs,g),e.grille||(E.contour=Iq(e.contour,E.joints),E.enroule=Fg($g(E.contour.map(L=>L.base),E.contour.map(L=>L.rebours)),e.bouche)),E.seauxMurs=i2(E.murs.map(L=>u0(L.base)),A,e.cote,2*$a()+E.ploie),E}function Fq(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=Jf(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function $q(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function ZC(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function Iq(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function qq(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Ia(e,e.entree),[d,h]=Ia(e,e.sortie),p=[],m=(g,y,x)=>{const[M,b]=x[0],[A,w]=x[x.length-1],E=Math.hypot(M-u,b-f)<=Math.hypot(A-u,w-f)?x:[...x].reverse(),[L,S]=E[0],[P,T]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(L-d,S-h)<=Math.hypot(P-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((x,M)=>{if(x<=y||r[y]&ol(M))return;const b=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[b,A];m(y,x,b[0]<A[0]||b[0]===A[0]&&b[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,x]}of t)m(y,x,[...g]);return p}function qa(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,x=(a+u)/2,M=Math.sin(.018*y+.011*x+o*.006),b=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=S=>{const P=Math.pow(Math.sin(Math.PI*S),1.3),T=Math.sin(Math.PI*S+o*.03+t*6);return r*n*P*(.8*b+.2*T)},w=[];if(e.length===2){for(let S=0;S<=s;S++){const P=S/s,T=A(P);w.push([i+f*P+p*T,a+d*P+m*T])}return w}const k=[0];for(let S=1;S<e.length;S++){const[P,T]=e[S-1],[R,B]=e[S];k.push(k[S-1]+Math.hypot(R-P,B-T))}const E=k[k.length-1];let L=1;for(let S=0;S<=s;S++){const P=S/s,T=P*E;for(;L<e.length-1&&k[L]<T;)L++;const[R,B]=e[L-1],[$,q]=e[L],F=Math.hypot($-R,q-B)||1,O=S===s?1:(T-k[L-1])/F,U=A(P);w.push([R+($-R)*O-(q-B)/F*U,B+(q-B)*O+($-R)/F*U])}return w}function Xf(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(G((e-ne.mouDebut)/(1-ne.mouDebut),0,1),1.2)}function ek(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=G(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const x=Math.hypot(i,a)||1;g=-a/x,y=i/x}return e.x=f+g*t,e.y=d+y*t,[g,y]}function S5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=ek(e,t,s,i,a,c);u&&o(u)}}function tk(e){return Math.ceil(Vp(e)/4)}function _q(e,t,n,o,r){const s=$a(),i=e.ploie,a=QC(e.seauxMurs,t.x,t.y);for(const c of e.contour)S5(t,s,qa(c.base,c.graine,n,o,i,tk(c.base)),r);for(const c of a){const u=e.murs[c];S5(t,s,qa(u.base,u.graine,n,o,i),r)}Oq(e,t,s)}function Oq(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=Jf(h,p,m,g,t.x,t.y),x=Math.hypot(t.x-y[0],t.y-y[1]);if(x<i){i=x,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=V0(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function Uq(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*ne.elan)*(1-ne.frottement),i.vy=(i.vy+o*ne.elan)*(1-ne.frottement);const a=Math.hypot(i.vx,i.vy);a>ne.vMax&&(i.vx*=ne.vMax/a,i.vy*=ne.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,_q(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+ne.rebond)*d*u,i.vy-=(1+ne.rebond)*d*f)});return i}function ya(e){return e.cote*.42}function Nq(e,t,n){const[o,r]=Ia(e,e.sortie);return Math.hypot(t-o,n-r)<ya(e)}function p1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>qa(u.base,u.graine,t,n,o,tk(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(ZC(e,g[0],g[1])||Fx(p[p.length-2],g,m[1])<=WC)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=w5(s[f],s[u]);continue}const[y,x]=w5(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(x,h.rebours)}return s}function nk(e,t,n){return $g(p1(e,t,n),e.contour.map(o=>o.rebours))}function ok(e,t,n){const o=ne.sortie,r=ya(e);if(n<o.effaceFin){const[a,c]=Ia(e,e.sortie),u=G((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=G((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Zo((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=G((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=G((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=G((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Hp(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return Qq(h)}function Qq(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function jq(e,t,n){return t+n>=e.xGoulot}function Gq(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return Zo(Math.min(1,e/ne.paniqueMonte))}return 0}function zq(e){return e.xEntree-$a()+.5}function rk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Wf(e,t,f+m),y=Hf(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=G(s,d+i,Math.max(d+i,h-i));return[u,p]}function Ix(e,t){const n=e/(ne.arriveeMax-ne.freinage/2);return Math.max(.5,t,n)}function qx(e,t){const n=Math.max(.5,t),o=n*ne.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Kf(e){const t=1-l.dlS/kl(e);return G((t-.45)/.5,0,1)}function sk(e,t){return Zo((e-.1-.6*t)/.3)}function Vq(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,hn=null,Ka(),Qp()}let hn=null;function Jq(){const e=l.width,t=l.height;if(hn&&(hn.W!==e||hn.H!==t)&&(hn=null),!hn){const n=Qh("formeDedale"),o=XC??Tq(l.dlForme,n),r=Qh("dedale");hn={W:e,H:t,forme:o,rng:r,essais:Dq(e,t,ik(ne.cases),o,r),trace:null}}if(!hn.trace){const n=hn.essais.next();return n.done&&(hn.trace=n.value),!1}return!0}function ik(e){return e[Math.min(l.dlCompte,e.length-1)]}function Wq(){const e=Jq(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<ne.blanc||!e||!hn?.trace)return;const{plan:o,forme:r}=hn.trace;l.dlForme=hn.forme,l.dlPlan=o,l.dlLab=Rq(r,hn.rng),hn=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=kl(o),l.dlXG=-ze,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(ik(ne.chrono)*60),l.dlChrono=l.dlChronoMax,uq(o)}function kl(e){return l.width+ze-e.xPente+Yf(e)+10}function Zf(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,fq(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,qf(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=T6,l.invulnTimer=90)}function Hq(e){(l.dlBoule>0||Yq(l.dlS,Ix(kl(e),l.currentSpeed))<=ne.mue+ne.roulade||jq(e,l.birdX-l.dlS,Te))&&ak()}function Yq(e,t){let n=0;for(;e>0&&n<1e4;)e=qx(e,t),n++;return n}function ak(){const e=l.dlBoule+1/ne.mue;l.dlBoule=e>1-1e-9?1:e}function Xq(){return Te+($a()-Te)*l.dlBoule}function Kq(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:Wf(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Hf(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function Zq(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*ne.elan)*(1-ne.frottement),c.vy=(c.vy+i*ne.elan)*(1-ne.frottement);const u=Math.hypot(c.vx,c.vy);u>ne.vMax&&(c.vx*=ne.vMax/u,c.vy*=ne.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+ne.rebond)*p*d,c.vy-=(1+ne.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[x,M,b,A]of Kq(e,t,n,o,c.x,a)){const w=ek(c,a,x,M,b,A);w&&f(w)}const[h,p]=rk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function e_(e,t,n,o){const r=l.birdX,s=l.birdY;Hq(e);const i=Xq();if(l.dlBoule>0){const a=o>1?1/o:1,c=Zq(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=Hp(l.dlRot,c.x-r,c.y-s,ne.boule);return}if(o>.001){const a=ai*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=rk(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function t_(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!cx(l)&&(l.dlTimer--,l.dlTimer<=0&&Vq());return}if(l.dlPeurT++,l.dlPhase==="calme"){Wq();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){Zf(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=qx(l.dlS,Ix(kl(o),l.currentSpeed));const i=1-l.dlS/kl(o);l.dlXG=-ze+(zq(o)+ze)*i,e_(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/ne.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){ak(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=Uq(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,Xf(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=Hp(l.dlRot,u.x-a,u.y-c,ne.boule),Nq(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*ne.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Ia(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-Zo((s/ne.porte-.05)/.4),s>=ne.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,s_(r));return}if(l.dlPhase==="teleporte"){i_(r,s);return}n_(s)}function n_(e){const t=lr;if(e===t.detache&&(R8()||(l.lives--,l.lives>0&&l.coups++),rF(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){_x(e),e>=t.finPartie&&(l.lives=0,ki(),Zf(!1),Za.onDeath());return}e>=t.detache&&!te()&&l.porteur?o_(e):r_(e)}function o_(e){const t=lr,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)_8(n,o,r);if(e<t.accroche){_x(e);return}const[s,i]=eF(n,o,r);e>t.accroche&&(l.dlRot=Hp(l.dlRot,s-l.birdX,i-l.birdY,ne.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+ne.boule*3?0:1,e>=Ys.mue&&(l.dlBoule=Math.max(0,1-(e-Ys.mue)/t.formation)),e>=Ys.mueFin&&(l.lookX=0,l.lookY=-1),e>=Ys.vol&&Zf(!0)}function r_(e){const t=lr.repli;if(e<t.remonte){_x(e);return}l.dlEchelle=1,Fp(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Zf(!0)}function _x(e){e<=ne.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+ne.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function s_(e){const t=Xf(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...p1(e,t,n).map((r,s)=>k5(r,e.contour[s].chute)),...e.murs.map(r=>k5(qa(r.base,r.graine,t,n,o,10),r.graine))]}function i_(e,t){const n=ne.sortie,o=ok(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+ze+.5}:null;for(const a of l.dlDebris)Lq(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=ya(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=G((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=Hp(l.dlRot,c-l.birdX,0,ne.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-G(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Zf(!0)}const Yp=-1,ck=-2,P5=new WeakMap;function Li(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function a_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const $d=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function c_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=Jf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function l_(e,t){const n=t[0],o=t[t.length-1],r=a_(t);for(const a of QC(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if($d(u,n)&&$d(f,o)||$d(u,o)&&$d(f,n))return a}let s=ck,i=.05;return e.contour.forEach((a,c)=>{const u=c_(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function u_(e,t){const n=Vp(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function lk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Li(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function uk(e,t,n,o){const r=lk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function fk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function dk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function T5(e,t,n){const o=Li(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const f_=.7;function D5(e,t,n){const o=Li(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>f_*Math.abs(i-r)}function ed(e){const t=P5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(Vp(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let x=0;x<d;x++)h[x]=o[f]&1<<x?Yp:l_(e,Li(u,x));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([x,M],b)=>{const[A,w]=p[(b+1)%p.length];m+=x*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=u0(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,x=u.rebours?p-g:g-p;Math.abs(x)<=Math.abs(y)?y>0&&a.couches.push(d):x>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=uk(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:u_(Li(u,h[1].k),1.5),yc:h[1].y})}),P5.set(e,a),a}function td(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-ne.effondre):0}function B5(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return Kf(e)>0;case"jeu":case"porte":return!0;case"effondre":return td()===0;default:return!1}}function Xp(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return Zo(Kf(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Zo(td()/(bn.retombee*60));default:return 0}}function d_(){const e=l.dlLab,t=Xp();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=ed(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||V0(u,f-n,d)||V0(u,f-n,d-h))}}const Id=0,Og=1,Uu=2,rl=3,sr=bn.gouttes*2,h_=169,R5=1.2,p_=.035;function hk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const pk=(()=>{const e=hk(53);return Array.from({length:sr},()=>({l:4+e()*5,v:e()}))})();function m_(){return{lab:null,alea:hk(4321),x:new Float32Array(sr),y:new Float32Array(sr),al:new Float32Array(sr),mode:new Uint8Array(sr).fill(rl),dir:new Int8Array(sr),cible:new Float32Array(sr),ici:new Int16Array(sr),bord:new Int16Array(sr)}}function mk(e){return Math.min(sr,Math.round(bn.gouttes*e.cases.length/h_))}function gk(e,t,n,o){return qa(e.base,e.graine,t,n,o,e.n)}function yk(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=gk(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,x=Math.min(g-1,Math.floor(y)),M=h[x][1],b=h[x+1][1];return M+(b-M)*(y-x)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,x]=h[g-1],[M,b]=h[g];if(y<=t==M<=t)continue;const A=x+(b-x)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:fk(h,t)}function bk(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(T5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Yp)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return T5(f,p,d)?{i:u,k:p,passe:!0}:null}function g_(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(D5(e.cases[n],o,g))return null;let y={i:n,k:o},x=0;for(let M=0;M<s;M++){const b=bk(e,t,y.i,y.k,g);if(!b)return null;const A=e.cases[b.i];if(D5(A,b.k,g))return null;b.passe&&x++;const w=t.bords[b.i]?.[b.k];if(w===Yp)return{d:x,ligne:Li(A,b.k)};if(w===ck)return null;y=b}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=y_(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const F5=1.5;function y_(e,t){const[n,o]=dk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-F5){a=d;continue}a=f===h?u:u+(d-u)*(i-F5-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function $5(e){e.lab=null,e.mode.fill(rl),e.al.fill(0)}function b_(e){const t=l.dlLab;if(!t){e.lab&&$5(e);return}e.lab!==t&&($5(e),e.lab=t);const n=Xp(),o=td()>0,r=ed(t),{cases:s}=t,i=mk(t),a=Xf(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>yk(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+pk[p].v*.8)*bn.chute;if(m===rl){if(n<=0||o||e.alea()>p_)continue;const M=Math.floor(e.alea()*s.length),b=r.gauche[M],A=r.droite[M]-b,w=Math.min(3,A/4),k=b+w+e.alea()*(A-2*w),E=lk(s[M],k)[0];if(!E)continue;const L=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=k,e.y[p]=(L>=0?h(L,k,E.y):E.y)+2,e.mode[p]=Id,e.al[p]=0;continue}const x=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?rl:Id;continue}if(m===Id){const M=e.x[p];let b=e.y[p]+y;const A=uk(s[x],M,e.y[p],f)?.[1];if(!A)e.mode[p]=Uu;else{const w=r.bords[x]?.[A.k];if(w>=0){const k=h(w,M,A.y)-R5;if(b>=k){b=k;const E=g_(t,r,x,A.k,e.alea);E?(e.mode[p]=Og,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=Uu}}else b>=A.y&&(w===Yp?e.ici[p]=s[x].nb[A.k]:e.mode[p]=Uu)}e.y[p]=b,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Og){const M=e.dir[p],b=e.x[p]+M*bn.glisse;let A=x,w=e.bord[p],k=!1;for(let E=0;E<32;E++){const[L,S]=dk(Li(s[A],w));if(M<0?b>=L:b<S)break;const P=bk(t,r,A,w,M);if(!P){k=!0;break}A=P.i,w=P.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=b,k)e.mode[p]=Uu;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,b,fk(Li(s[A],w),b))-R5);const L=e.cible[p];(M>0?b>=L:b<=L)&&(e.mode[p]=Id)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=rl)}}}function x_(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?Kf(e):1,s:t?l.dlS:0,tau:td(),mol:Xf(),q:l.dlJeuT,reduit:te()}}const I5=14;function v_(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Vp(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function M_(e,t){const n=ed(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:sk(t.f,a.rang);d>.001&&i.push(v_(a.base,d));continue}const c=gk(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=I5*(1-Math.exp(-u/I5));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const xk=5;function w_(e,t,n,o){const r=ed(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:yk(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+bn.respire*.35*Math.sin(n*.021+i*1.7),p=bn.brumeHaut*e.cote*h*(1-o/xk),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function A_(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[nk(e,t.mol,t.q)]}const An=16,a2=8,c2=4;let $r=null;function C_(e,t){if(!$r){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;$r={c:n,x:o}}return($r.c.width!==e||$r.c.height!==t)&&($r.c.width=e,$r.c.height=t),$r.x}function Cu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function k_(e,t){const n=l.dlLab,o=l.dlPlan,r=Xp();if(!n||!o||r<=.001)return;const s=ed(n),i=x_(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?nk(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:A_(n,i))Cu(e,[B],m,g),e.fill();e.globalAlpha=1;const x=c>0?Zo(c/(bn.retombee*60)):0,M=u?1:1+(bn.resserre-1)*(1-r),b=bn.portee*n.cote*(a?M:1)*(1+1.2*x),A=a?.35+.65*r:1-x,w=2/bn.flou,k=Math.ceil((h+2*An)*w),E=Math.ceil((p+2*An)*w),L=C_(k,E);if(!L||!$r)return;L.setTransform(1,0,0,1,0,0),L.globalCompositeOperation="source-over",L.globalAlpha=1,L.clearRect(0,0,k,E),L.setTransform(w,0,0,w,(An-f)*w,(An-d)*w);const S=s.droit||c>0?null:y??n.tour;S&&(L.save(),Cu(L,[S]),L.clip()),L.strokeStyle="#000",L.fillStyle="#000",L.lineCap="butt",L.lineJoin="round";const{couches:P,debout:T}=M_(n,i);for(let B=0;B<a2;B++){const $=(B+1)*b/a2;L.globalAlpha=.04+.42*(1-B/a2),L.lineWidth=$,Cu(L,P,0,$/2),L.stroke()}for(let B=0;B<c2;B++){const $=(B+1)*b*.5/c2;L.globalAlpha=(.06+.5*(1-B/c2))*bn.debout,L.lineWidth=$,Cu(L,T,-$/2,0),L.stroke()}for(let B=0;B<xk;B++)L.globalAlpha=bn.brume*.24*(a?r:1),Cu(L,w_(n,i,t.image,B)),L.fill();S&&L.restore();const R=L.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,$)=>R.addColorStop($/Math.max(1,t.teintes.length-1),B)),L.globalCompositeOperation="source-in",L.globalAlpha=1,L.fillStyle=R,L.fillRect(f-An,d-An,h+2*An,p+2*An),e.globalAlpha=A,e.drawImage($r.c,0,0,(h+2*An)*w,(p+2*An)*w,m+f-An+i.s,g+d-An,h+2*An,p+2*An),e.globalAlpha=1}function L_(e,t,n,o,r){const s=t.lab;if(!s)return;const a=td()>0?1:Xp();if(a<=0)return;const c=mk(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===rl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,x=pk[p].l;e.moveTo(g,y),t.mode[p]===Og?e.lineTo(g-t.dir[p]*x*.8,y):t.mode[p]===Uu?e.lineTo(g+.5,y):e.lineTo(g,y-x),h=!1}h||(e.strokeStyle=r(bn.encreGouttes*a*d/f),e.stroke())}}const l2=2026,E_=7e3,S_=2200,qd=1500,q5=10,sl=.4,P_=2,T_=8e6;function D_(e,t,n){return n*sl+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function B_(e,t,n){const o=e*2*t*(1+2*sl),r=Math.min(P_,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(T_/o)):r}function*R_(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*sl),i=B_(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=jo(l2),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=Ze.fond,c.fillRect(0,0,r,s);const d=(x,M,b,A,w)=>{for(const k of[0,-s,s])if(!(k&&(M+k+b<=0||M+k-b>=s)))for(const E of[-r,0,r]){const L=c.createRadialGradient(x+E,M+k,0,x+E,M+k,b);L.addColorStop(0,`rgba(${A},${w})`),L.addColorStop(1,`rgba(${A},0)`),c.fillStyle=L,c.fillRect(x+E-b,M+k-b,2*b,2*b)}},h=x=>D_(x,r,n);for(let x=0;x<6;x++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?Ze.nebuleuses[0]:Ze.nebuleuses[1],.12);yield;for(let x=0;x<90;x++){const M=u()*r;d(M,h(M)+f()*n*.12,(.1+u()*.2)*n,u()<.7?Ze.lueurs[0]:Ze.lueurs[1],.07),x%q5===q5-1&&(yield)}for(let x=0;x<E_;x++){const M=u()*r,b=h(M)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?Ze.etoiles[0]:Ze.etoiles[1]},${.25+u()*.6})`,c.fillRect(M,b,u()<.94?.8:1.5,u()<.94?.8:1.5),x%qd===qd-1&&(yield)}for(let x=0;x<40;x++){const M=u()*r;d(M,h(M)+f()*n*.04,(.04+u()*.08)*n,Ze.poussiere,.5)}yield;for(let x=0;x<S_;x++){c.fillStyle=`rgba(${Ze.etoiles[0]},${.2+u()*.55})`;const M=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,M,M),x%qd===qd-1&&(yield)}const p=r*.3,m=n*sl+n*.22,g=n*.07;F_(c,r,s,{x:p,y:m,r:g},jo(l2+1)),yield,$_(c,p,m,g,i,jo(l2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*sl,densite:i}:null}function F_(e,t,n,o,r){const s=Ze.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const u=.55+r()*.45,f=r()<.7?Ze.etoiles[0]:Ze.etoiles[1],d=s.lueur*(.6+u*.6),h=u>.8?s.rais*u:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*u})`),g.addColorStop(.25,`rgba(${f},${.18*u})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,x]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-x*h,m+y*h,c+x*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*u})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-x*h),e.lineTo(m+y*h,c+x*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+u*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function $_(e,t,n,o,r,s){const i=Ze.lune,a=Math.PI*2,c=o*i.halo.r,u=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);u.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),u.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=u,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=Ze.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=Ze.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,k]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,k*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-k)*o,(w-k)*o,2*k*o,2*k*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,k=Math.sqrt(s())*.9,E=Math.cos(w)*k*o,L=Math.sin(w)*k*o,S=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,L,S,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,S*.35),h.beginPath(),h.arc(E,L,S*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,L,S*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const x=document.createElement("canvas");x.width=f,x.height=f;const M=x.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const b=10;M.fillStyle="#000",M.globalAlpha=1/b;for(let A=0;A<b;A++){const w=i.terminateur+i.flou*(A/(b-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(x,0,0),y(1)}const Ir=Ze.filantes;function I_(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Ir.periode),r=Math.max(0,Ir.periode-Ir.duree),s=o*Ir.periode+Fe(8,o,0,0)*r,i=(e-s)/Ir.duree;if(i<0||i>1)return null;const a=Fe(8,o,1,0)<.5?-1:1,c=.25+Fe(8,o,2,0)*.45,u=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Ir.course*t,h=a>0?t*(.08+Fe(8,o,3,0)*.55):t*(.37+Fe(8,o,3,0)*.55),p=n*(.06+Fe(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+u*d*m,y=p+f*d*m,x=Ir.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-u*x,qy:y-f*x,eclat:Math.sin(Math.PI*i)}}function q_(e,t,n,o,r,s){const i=I_(t,r,s);if(!i||i.eclat<=.01)return;const a=Ze.etoiles[0],c=n+i.x,u=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,u);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Ir.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,u),e.stroke();const d=Ir.largeur*3,h=e.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,u-d,2*d,2*d),e.restore()}const Ug=375,__=(e,t,n)=>e+(t-e)*n,O_=(e,t)=>(e%t+t)%t,m1=4;function vk(){return{debut:Ve,fin:br()}}const U_=Array.from({length:m1},vk);function Ox(e){return U_[e]??vk()}function N_(e,t){const{debut:n,fin:o}=Ox(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function Q_(e,t){return t>=Ox(e).fin}function Mk(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function j_(e,t,n,o,r){return r.vit[e]*(n.d0+Mk(o,t))/n.s0}function G_(e,t,n){const o=e.cretes[t],r=O_(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return __(o[s],o[s+1],r-s)}function z_(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function tc(e){const t=e.y+e.h*I.horizon,n=e.y+e.h*I.bas,o=I.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-I.boule),zb:o}}function Lc(e,t){const n=(t-e.za)/I.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function V_(e,t){const n=I.longueur,o=Math.floor((e+I.proche)/n-1)+1,r=Math.ceil((e+I.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:u}=t,f=e+I.profondeur,d=s8({avance:e}),h=sg(u,d),p=Wh(u,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=b=>b*n+n/2-I.entree,y=b=>Go.courbe*(sg(u,g(b))-h),x=b=>Go.courbe*(Wh(u,g(b))-p),M=b=>b-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-x(m)*(f-m*n);for(let b=m+1;b<=r+1;b++)s[M(b)]=s[M(b-1)]+y(b-1)*n,i[M(b)]=i[M(b-1)]+x(b-1)*n;for(let b=m-1;b>=o;b--)s[M(b)]=s[M(b+1)]-y(b)*n,i[M(b)]=i[M(b+1)]-x(b)*n}const a=t?q0(t.fin):1/0,c=[];for(let u=r;u>=o;u--){if(u*n>a)continue;const f=u*n-e,d=Math.max(I.proche,f),h=Math.min(I.loin,f+n,a-e);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/I.loin),1.2),m=u-o;c.push({k:u,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function J_(e,t){const n=s8(e),o=-(sg(e.table,n)/(Math.PI/2)*t.w*Go.glisse),r=Wh(e.table,n)/(Math.PI/4)*t.h*Go.leve*Go.glisse,s=sl*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function wk(e){return e.sortie<0?0:Math.min(1,e.sortie*_/xe.blanc)}function Ak(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*_:0,r=PB(e)+2.4*o*o,s=e.bouchon?nx(e.bouchon).profondeur:t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*I.boule/s}}function W_(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*_):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Se=(e,t)=>`rgba(${e.join(",")},${t})`,_5=4,O5=.03,ku=3,H_=.012,Nu=(e,t)=>(e%t+t)%t,us=10.5,Ux=.4,Ck=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Nx=Ck(V),jr=Ck(Ue),Y_=Nx.map((e,t)=>Math.round(e+(jr[t]-e)*.42)),X_=Nx.map((e,t)=>Math.round(e+(jr[t]-e)*.21));function kk(e,t,n,o,r){const s=te(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-en.ecrase,1+en.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(V);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,Se(Y_,.85*en.volume)),u.addColorStop(.45,Se(X_,.5*en.volume)),u.addColorStop(1,Se(Nx,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const x=y?QD(r.balle,r.w,_*en.flou*y):r.balle,M=en.couture.force*(y?.4:1)/(f>1?1.25:1);GD(x,o).forEach((b,A)=>{if(b.length){e.lineWidth=en.couture.large*o*[.55,.8,1][A],e.strokeStyle=Se(jr,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<b.length;w+=4)e.moveTo(b[w],b[w+1]),e.lineTo(b[w+2],b[w+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,Se(I.sombre,0)),u.addColorStop(1,Se(I.sombre,.85*en.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,Se(I.lumiere,.55*en.verre)),u.addColorStop(1,Se(I.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,Se(jr,.35*en.reflet)),u.addColorStop(1,Se(jr,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,Se(jr,.9*en.reflet)),u.addColorStop(1,Se(jr,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Ux,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function K_(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=G6(e.roulis),s=r8(e)%1*I.longueur/e.vitesse,i=Math.max(0,1-9*s),a=en.cahots*t*Math.sin(Math.PI*i),c=en.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function Z_(e,t,n){return new DOMMatrix().translateSelf(t.x+Nu(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function eO(e,t,n,o=Ue,r=wk(t)){if(r<=0)return;const s=e.globalAlpha;e.globalAlpha=s*r,e.fillStyle=o,e.fillRect(n.x,n.y,n.w,n.h),e.globalAlpha=s}function tO(e,t,n,o,r){const s=q0(t.fin)-t.avance,i=o[0];if(!i||s>I.loin||s<I.proche||i.z1<s-1e-6)return;const a=Ai,{cx:c,cy:u,f}=n,d=I.cases,h=Math.PI*2/d,[p,m]=Lc(i,s),g=Math.pow(Math.max(0,1-s/I.loin),1.2),y=t.bouchon?ou(t.bouchon):-1,x=y>0?Math.exp(-y*3):0,M=c+f*p/s,b=u-f*m/s,A=f*I.boule*a.loge/s,w=()=>{for(let L=0;L<d;L++){const S=L*h+t.tour,P=c+f*(a.gorge*Math.cos(S)+p)/s,T=u-f*(a.gorge*Math.sin(S)+m)/s;L?e.lineTo(P,T):e.moveTo(P,T)}e.closePath()},k=a.onde.verre*r(q0(t.fin));e.beginPath(),w(),e.moveTo(M+A,b),e.arc(M,b,A,0,Math.PI*2,!0),e.fillStyle=Se(I.verre,Math.min(.9,a.fond.voile+a.fond.choc*x+k)*g),e.fill("evenodd"),e.beginPath(),w(),e.lineWidth=1,e.strokeStyle=Se(I.clair,.45*g),e.stroke(),e.beginPath(),e.arc(M,b,A,0,Math.PI*2),e.fillStyle=Se(I.sombre,.75*g),e.fill();const E=e.createRadialGradient(M,b,A*.7,M,b,A*1.25);E.addColorStop(0,Se(I.lumiere,0)),E.addColorStop(.75,Se(I.lumiere,.35*g)),E.addColorStop(1,Se(I.lumiere,0)),e.beginPath(),e.arc(M,b,A*1.25,0,Math.PI*2),e.fillStyle=E,e.fill(),e.beginPath(),e.arc(M,b,A,0,Math.PI*2),e.strokeStyle=Se(I.lumiere,.7*g),e.stroke()}function nO(e,t,n,o,r,s){const i=Ai,a=ou(t);if(a<=0)return;if(a<i.lueur.duree){const d=a/i.lueur.duree,h=Math.exp(-d*3.2)*i.lueur.force,p=r*(1.02+(s?0:i.lueur.ouvre*(1-Math.pow(1-d,3))));for(const[m,g]of[[.9,1.2],[.35,3],[.18,6],[.08,11]])e.beginPath(),e.arc(n,o,p,0,Math.PI*2),e.lineWidth=g,e.strokeStyle=Se(jr,h*m),e.stroke()}const c=a-i.respire.apres;if(c>0&&c<i.respire.duree&&(e.beginPath(),e.arc(n,o,r*1.04,0,Math.PI*2),e.lineWidth=2,e.strokeStyle=Se(jr,Math.sin(c/i.respire.duree*Math.PI)*i.respire.force),e.stroke()),s)return;const[u,f]=i.vie;for(let d=0;d<i.eclats;d++){const h=u+(f-u)*Gn(d,0,31,0);if(a>h)continue;const p=a/h,m=Gn(d,0,32,0)*Math.PI*2,g=r*(1.02+(.6+1.4*Gn(d,0,33,0))*(1-Math.pow(1-p,2))*.9),y=.6+1.4*Gn(d,0,34,0);e.save(),e.translate(n+Math.cos(m)*g,o+Math.sin(m)*g),e.rotate(m),e.fillStyle=Se(I.lumiere,.9*(1-p)),e.fillRect(-y*1.6,-y*.35,y*3.2,y*.7),e.restore()}}function Ng(e,t,n,o){const r=tc(n),{cx:s,cy:i,f:a}=r,c=I.cases,u=I.longueur,f=Math.PI*2/c,d=o?.rogne??n,h=I.paroi,p=h.lignes;e.save(),e.beginPath(),e.rect(d.x,d.y,d.w,d.h),e.clip();const m=te(),g=t.bouchon;if(g&&!m){const S=WD(g);e.translate(S.x,S.y)}const y=Ai,x=S=>g&&!m?JD(g,t.fin,S):0,M=(S,P,T,R=1)=>s+a*(R*Math.cos(S)+T)/P,b=(S,P,T,R=1)=>i-a*(R*Math.sin(S)+T)/P,A=[],w=V_(t.avance,t);tO(e,t,r,w,x);for(const S of w){const{k:P,z0:T,z1:R,fondu:B}=S;if(o&&a/R>o.rayonMax)continue;const[$,q]=Lc(S,T),[F,O]=Lc(S,R),U=pa(t,P),W=pa(t,P-1),J=X=>!!U&&U.trous[Nu(X,c)]===1,se=X=>!!W&&W.trous[Nu(X,c)]===1,oe=R+t.avance>t.fin,Ee=oe?4:1;for(let X=0;X<Ee;X++){const Z=T+(R-T)*X/Ee,fe=T+(R-T)*(X+1)/Ee,[je,me]=Ee>1?Lc(S,Z):[$,q],[Mn,Es]=Ee>1?Lc(S,fe):[F,O],Xt=oe?og(t.fin,Z+t.avance):1,qt=oe?og(t.fin,fe+t.avance):1,Mt=wn=>{const Ss=wn*f+t.tour,ac=Ss+f;e.moveTo(M(Ss,Z,je,Xt),b(Ss,Z,me,Xt)),e.lineTo(M(ac,Z,je,Xt),b(ac,Z,me,Xt)),e.lineTo(M(ac,fe,Mn,qt),b(ac,fe,Es,qt)),e.lineTo(M(Ss,fe,Mn,qt),b(Ss,fe,Es,qt)),e.closePath()},dn=x((Z+fe)/2+t.avance),Ce=oe?Math.min(1,Math.abs(qt-Xt)/Math.max(1e-4,fe-Z)*1.4):0;e.beginPath();for(let wn=0;wn<c;wn++)J(wn)||Mt(wn);e.fillStyle=Se(I.verre,Math.min(.9,I.voile*h.voile+y.tourne*Ce+y.onde.verre*dn)*B),e.fill();const Dr=Math.pow(Math.max(0,1-Z/I.loin),p.fuite)*B;if(Dr>.01){const wn=BT=>{e.beginPath();for(let Um=0;Um<p.n;Um++){const mu=t.tour+(Um+.5)*Math.PI*2/p.n+BT;J(Math.floor(Nu(mu-t.tour,Math.PI*2)/f))||(e.moveTo(M(mu,Z,je,Xt),b(mu,Z,me,Xt)),e.lineTo(M(mu,fe,Mn,qt),b(mu,fe,Es,qt)))}},Ss=Math.max(p.fine,Math.min(p.epaisse,p.largeur/Z)),ac=1+y.onde.lignes*dn/p.force;wn(0),e.lineWidth=Ss,e.strokeStyle=Se(I.clair,Math.min(1,p.force*Dr*ac)),e.stroke(),wn(p.filet.ecart),e.lineWidth=Math.max(p.fine*.7,Ss*p.filet.largeur),e.strokeStyle=Se(I.clair,p.filet.force*Dr),e.stroke()}}if(oe)continue;const z=P*u-t.avance,j=(T+R)/2;if(U?.givre&&z>I.proche&&j<I.givre){const X=Math.min(1,(I.givre-j)/2)*B,Z=1/z,fe=1/(z+u),je=(S.xb-S.xa)/u,me=(S.yb-S.ya)/u,Mn=S.xa-je*S.za,Es=S.ya-me*S.za,Xt=(Ce,Dr)=>s+a*je+a*(Math.cos(Ce*f+t.tour)+Mn)*(Z+(fe-Z)*Dr),qt=(Ce,Dr)=>i-a*me-a*(Math.sin(Ce*f+t.tour)+Es)*(Z+(fe-Z)*Dr),{pointes:Mt,cristaux:dn}=U.givre;e.beginPath();for(let Ce=0;Ce+5<Mt.length;Ce+=6)e.moveTo(Xt(Mt[Ce],Mt[Ce+1]),qt(Mt[Ce],Mt[Ce+1])),e.lineTo(Xt(Mt[Ce+2],Mt[Ce+3]),qt(Mt[Ce+2],Mt[Ce+3])),e.lineTo(Xt(Mt[Ce+4],Mt[Ce+5]),qt(Mt[Ce+4],Mt[Ce+5])),e.closePath();e.fillStyle=Se(I.pointe,.18*X),e.fill(),e.lineWidth=.8,e.strokeStyle=Se(I.pointeTrait,.6*X),e.stroke(),e.beginPath();for(let Ce=0;Ce+3<dn.length;Ce+=4)e.moveTo(Xt(dn[Ce],dn[Ce+1]),qt(dn[Ce],dn[Ce+1])),e.lineTo(Xt(dn[Ce+2],dn[Ce+3]),qt(dn[Ce+2],dn[Ce+3]));if(e.strokeStyle=Se(I.cristal,.85*X),e.stroke(),j>.5){const[Ce,Dr]=Lc(S,j);for(let wn=0;wn<c;wn++)J(wn)&&A.push([P,wn,j,Ce,Dr])}}const Y=Nu(P,h.joint)===0,re=X=>{e.beginPath();for(let Z=0;Z<c;Z++){const fe=Z*f+t.tour;!X&&J(Z)!==J(Z-1)&&(e.moveTo(M(fe,T,$),b(fe,T,q)),e.lineTo(M(fe,R,F),b(fe,R,O))),(X?!(J(Z)&&se(Z)):J(Z)!==se(Z))&&(e.moveTo(M(fe,T,$),b(fe,T,q)),e.lineTo(M(fe+f,T,$),b(fe+f,T,q)))}},ue=Math.max(.3,Math.min(2.4,1.4/T));for(const X of Y?[!1,!0]:[!1]){const Z=X?h.jointForce:1;re(X),e.lineWidth=(X?ue*.6:ue)+1.4,e.strokeStyle=Se(I.clair,I.lisere*Z*B),e.stroke(),e.lineWidth=X?ue*.6:ue,e.strokeStyle=Se(I.sombre,.95*Z*B),e.stroke()}}if(A.length&&!te()){const S=t.age*_,P=Array.from({length:_5*ku},()=>[]);let T=0,R=0;const B=(q,F,O,U)=>{const W=Math.max(I.proche,F);U.push(M(q,W,T,O),b(q,W,R,O))};for(const[q,F,O,U,W]of A){T=U,R=W;const J=(F+.5)*f+t.tour,se=Math.pow(Math.max(0,1-O/I.loin),1.2)*.45*I.brume;for(let oe=0;oe<I.filets;oe++){const Ee=Gn(q,F,20,oe),z=Gn(q,F,21,oe),j=Gn(q,F,22,oe),Y=(S*.42+oe/I.filets+j)%1,re=.42*Math.sin(Math.PI*Y)*se*Math.min(1,O/3);if(re<H_)continue;const ue=Math.max(.8,Math.min(3.5,5/O))*(.6+z),X=[];for(const je of[Math.max(0,Y-.05),Y])if(je<.72){const me=yt(je/.72);B(J+(Ee-.5)*f*5*(1-me),O+(z*1.6-.3)*u*5*(1-me),.97,X)}else{const me=(je-.72)/.28;B(J+(j-.5)*f*.8*me,O+(j-.5)*u*me,1+me*.9,X)}if(Math.hypot(X[2]-X[0],X[3]-X[1])<1)continue;const Z=Math.min(_5-1,Math.floor(re/O5)),fe=Math.min(ku-1,Math.floor(ue/1.4));P[Z*ku+fe].push(...X)}}e.lineCap="round",e.strokeStyle=Se(I.brumeTeinte,1);const $=e.globalAlpha;P.forEach((q,F)=>{if(q.length){e.globalAlpha=$*(Math.floor(F/ku)+.5)*O5,e.lineWidth=(F%ku+.5)*1.4,e.beginPath();for(let O=0;O+3<q.length;O+=4)e.moveTo(q[O],q[O+1]),e.lineTo(q[O+2],q[O+3]);e.stroke()}}),e.globalAlpha=$,e.lineCap="butt"}const k=Ak(t,r),E=W_(t,te()),L=e.globalAlpha;if(e.globalAlpha=L*E,E>0&&(o?.zephyr??!0)){const S=te(),P=K_(t,k.r,S||t.chute>=0||!!g),T=k.x+P.x,R=k.y+P.y,B=g&&!S?HD(Dp(g,g.pas*_).enfonce):1,$=k.r*B,q=()=>kk(e,T,R,$,{balle:t.balle,w:t.sortie>=0?[0,0,0]:TB(t),contact:G6(t.roulis),lisere:t.eclair>0?Ep:Ue});o?.balle?o.balle(e,T,R,$,q):q(),g&&nO(e,g,T,R,k.r,S)}e.globalAlpha=L,e.restore()}function Lk(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1}}function oO(e,t){return t(jo(e.graine))}function Qx(e){return 1+e.chutes+e.refaits}function rO(e,t){const n=Qx(t);if(n<=1)return e;const o=$f(e.traces.map((r,s)=>s),jo((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function jx(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*_}function sO(e,t,n=!1){return!e||!e.apresUnFaux||n?0:Math.max(0,1-jx(e,t)/ex.blanc)}function Gx(e,t,n,o=!1){return e?Math.max(wk(e),sO(t,n,o)):0}function iO(e,t,n=!1){return!e||e.apresUnFaux||n?1:Math.min(1,jx(e,t)/ex.fondu)}function aO(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0};const o=jx(e,t),{vient:r,tient:s,part:i}=ex.etiquette,a=`Essai ${Qx(e)}`;if(o>=i)return{texte:a,alpha:0};if(n)return{texte:a,alpha:1};const c=o<r?o/r:o<=s?1:1-(o-s)/(i-s);return{texte:a,alpha:Math.max(0,Math.min(1,c))}}const U5=e=>`${e} fois`;function cO(e){return e.chutes===0&&e.refaits===0?"Trouvé du premier coup.":`Tombé ${U5(e.chutes)} · Tube refait ${U5(e.refaits)}`}function lO(e){return`On recommence : essai ${Qx(e)+1}.`}const J0=Math.PI*2,Ek=(e,t,n)=>Math.max(t,Math.min(n,e)),Qg=e=>{const t=Ek(e,0,1);return t*t*(3-2*t)};function uO(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function Sk(e,t,n,o=!1){const r=tc(n);return g$(o?Math.min(e,mC):e,t,{x:r.cx,y:r.cy})}function fO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=tc(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,papier:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=e.gcTube,u=c?J_(c,n):{x:0,y:0},f=o?0:-Math.max(0,e.gcT-Cr)*_*I.derive,d=o?-1:Math.max(0,e.gcT-Cr)*_;return{...a,couvre:!0,papier:Gx(c,e.gcEssais??null,e.gcT,o),decal:{x:f+u.x,y:u.y},ciel:d}}case"retour":return a;default:{const c=Ko(e.gcT),u=Sk(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-Qg((u.r-.85*d)/(.25*d)))*xC(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/Qf(t,i),couvre:f>=1||u.r>0&&uO(u,t),fondu:f,anneau:Math.min(1,bl.anneau*h*(1+r)),largeur:At.point.contour*t.h/ee.ecranRef,fil:bl.fil*(1-Qg(c.entree/.6))}}}}function Pk(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=bl.pluie;return Qg((e.gcT*_-t)/(n-t))}case"retour":return G$(Math.max(0,e.gcRetour)*_);default:return 1}}function zx(e=l){return e.gcPhase!=="none"}const Lu=3;function dO(e=l,t=null){const n=o=>Math.round(Ek(o,0,1)*8)*Lu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Lu]:Q_(m1-1,e.gcT)?[3*Lu]:[];case"tube":case"choix":return[Lu,n(Gx(e.gcTube,e.gcEssais??null,e.gcT,te()))];case"retour":return[2*Lu,n(LC(Math.max(0,e.gcRetour)*_))];default:return[]}}const Tk=[1024,512,256,128,64];let vr=null,Qu=null,g1="",Ll=[],dh="",Ec=null;function Vx(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(Z_(e,{x:0,y:0},r)))}function*hO(e,t,n){const o=[];let r=null;for(const s of Tk){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);Vx(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,J0),a.fill(),r=i,o.unshift(i),yield}Dk(Ll),Ll=o}function Dk(e){for(const t of e)t.width=0}function pO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==g1&&(g1=r,dh="",Ec=null,Qu=R_(e,t.w,t.h,o)),Qu){const a=Qu.next();a.done&&(vr=a.value,Qu=null);return}if(!vr||!n.sphere)return;const s=Qf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==dh&&(dh=i,Ec=hO(vr,n.fond,s)),Ec&&Ec.next().done&&(Ec=null)}function mO(){vr=null,Qu=null,g1="",Dk(Ll),Ll=[],dh="",Ec=null}function gO(e,t,n,o,r=0){if(l.gcPhase==="none")return g1&&mO(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=fO(l,s,i,te(),r);return a&&pO(e,s,a),a}function Bk(e,t,n,o,r,s,i,a){vr?(Vx(vr,n,o,t.fond,t.decal),e.fillStyle=vr.motif):e.fillStyle=Ze.fond,e.fillRect(r,s,i,a)}function yO(e,t,n){e.fillStyle=Ze.fond,e.fillRect(0,0,t,n)}function bO(e,t,n,o){if(t.papier<1){const r=t.sphere;Bk(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&q_(e,t.ciel,0,0,n,o)}Rk(e,t,n,o)}function xO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Ll.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=Tk[0]&&!Ll.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,J0),vr&&!c?(Vx(vr,s,t.echelle,t.fond,t.decal),e.fillStyle=vr.motif):e.fillStyle=Ze.fond,e.fill()}if(t.anneau>.004&&vO(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+bl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,J0),e.lineWidth=bl.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,Bk(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function vO(e,t,n,o){const[r,s,i]=bl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,J0),e.arc(t.x,t.y,t.r,0,J0,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}function Rk(e,t,n,o){if(t.papier<=0)return;const r=e.globalAlpha;e.globalAlpha=r*t.papier,e.fillStyle=Ue,e.fillRect(0,0,n,o),e.globalAlpha=r}const N5=Math.PI*2,hh=(e,t,n)=>Math.max(t,Math.min(n,e)),Q5=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Sc=(e,t=1)=>`rgba(${Math.round(hh(e[0],0,255))},${Math.round(hh(e[1],0,255))},${Math.round(hh(e[2],0,255))},${t})`,nn=4,u2=3;function MO(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=N5*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+N5*kx(e,c,31,7))}),r*ve.monts.ondulation*o}function wO(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-nn;f<=t+nn;f+=nn){const d=f+o.dec;c.push(o.crete(d)+MO(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-nn,n+20),c.forEach((h,p)=>e.lineTo(-nn+p*nn,h+f)),d&&(e.lineTo(t+nn,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=ve.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<u2;h++){const p=1-(h+1)/u2;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(u2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=ve.monts.perleLarg*s,d=ve.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=Sc(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&ve.monts.granulation>0&&(e.globalAlpha=ve.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function AO(e,t,n,o,r,s,i,a){const c=e.globalAlpha;if(a){const w=LC(o);if(w<=0)return;e.globalAlpha=c*w,e.fillStyle=Sc(i),e.fillRect(0,0,t,n),e.globalAlpha=c;return}const u=n/375,f=s1(o,n),d=ve.ciel,h=d.perle*u,p=d.traine*u;if(f.y-(h+p+d.ondulation*u)>=n)return;const m=w=>{const k=[];for(let E=-nn;E<=t+nn;E+=nn)k.push(f.y+R$(E,u)+w);return k},g=(w,k)=>{if(e.beginPath(),w.forEach((E,L)=>e.lineTo(-nn+L*nn,E)),k)for(let E=k.length-1;E>=0;E--)e.lineTo(-nn+E*nn,k[E]);else e.lineTo(t+nn,n+2),e.lineTo(-nn,n+2);e.closePath()},y=Q5(r,s,hh(f.y/n,0,1)),x=Q5(y,i,-.6),M=m(-h),b=e.createLinearGradient(0,f.y-h-p,0,f.y-h);b.addColorStop(0,Sc(x,0)),b.addColorStop(1,Sc(x,1)),e.fillStyle=b,g(m(-h-p),M),e.fill();const A=m(0);e.fillStyle=Sc(x),g(M,A),e.fill(),e.fillStyle=Sc(i),g(A,null),e.fill()}const j5=Math.PI*2,CO=(e,t,n)=>Math.max(t,Math.min(n,e)),dc=e=>{const t=CO(e,0,1);return t*t*(3-2*t)},_d=ee.montee+ee.effondrement+ee.entree;function kO(e,t=!1){const n=vt(e)*_,o=ee.montee,r=Ko(e).montee,s=p$(e),i=n>=0&&n<_d,a=1-dc((n-fc.b)/Math.max(.05,_d-fc.b)),c=dc((n-o)/Math.max(.1,fc.milieu-o)),u=(.25*dc((r-.3)/.7)+.75*c)*a,f=i?dt.noircit*(1-xC(e)):0,d=i?dt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,dt.ondule/3),p=_d-dt.tourDuree,m=(n-p)/dt.tourDuree,g=m>0&&m<1&&dt.tours>0,y=ee.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:dt.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:dt.allonge*dc((n-(fc.milieu-y))/y)*(1-dc((n-fc.milieu)/Math.max(.1,_d-fc.milieu))),angle:g?dt.tours*j5*dc(m):0,vit:g?dt.tours*j5*6*m*(1-m)/dt.tourDuree:0}}function LO(e,t,n,o,r=dt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function EO(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function SO(){return{x:0,y:0,w:N.largeur,h:N.hauteur}}function PO(){return{x:N.origine.x,y:N.origine.y,w:l.width,h:l.height}}function iu(e=l.gcT,t=te()){const n=N.origine,o=`${e}|${+t}|${N.largeur}|${N.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=Eu.get(o);if(r)return r;const s=Sk(e,SO(),PO(),t);return Eu.size>=TO&&Eu.delete(Eu.keys().next().value),Eu.set(o,s),s}const TO=8,Eu=new Map;function El(e=l.gcT,t=te()){const n=iu(e,t);return{x:n.x-N.origine.x,y:n.y-N.origine.y,r:n.r}}const DO=2;function W0(){return{x:-N.origine.x,y:-N.origine.y,w:N.largeur,h:N.hauteur}}function Fk(){const e=tc({x:0,y:0,w:l.width,h:l.height});return Qf(W0(),{x:e.cx,y:e.cy})}function Jx(e=te()){return{sphere:t=>El(t,e),rFin:Fk(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function BO(){const e=N.origine;return`${N.largeur}|${N.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const RO=Math.PI*2,hc=Ze.fondRgb.join(","),FO=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function Wx(e=l,t=te()){if(!FO(e))return null;const n=kO(e.gcT,t),o=tC(),r=Math.max(0,Math.min(1,(n.t-ee.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const y1={copie:0,pose:0,appels:0};function Kp(e,t,n){y1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),y1.appels++}const G5=new WeakMap;function $k(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=G5.get(t);n||(n=document.createElement("canvas"),G5.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),y1.copie+=n.width*n.height,n):null}function Ik(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const qk=()=>(N.hauteur||375)/ee.ecranRef;function _k(e,t,n,o,r,s,i){const a=qk();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=$k(e);if(!c)return;const u=c.height/n,f=N.hauteur||n,d=s.ondule*a,h=LO(f,o.y+r,d,s.t,d<dt.onduleFine?dt.bandes/2:dt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),Ik(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const x=g*u,M=Math.min(c.height-x,(y-g)*u+1);M<=0||(e.drawImage(c,0,x,c.width,M,h[m],g,t,M/u),Kp(e.canvas,c.width,M))}e.restore()}const z5=new WeakMap;function Ok(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=z5.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},z5.set(s,i));const a=Math.max(1,Math.round(s.width*dt.traineReduite)),c=Math.max(1,Math.round(s.height*dt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),Ik(u,o.x,o.y,-r.vit*.025,1+r.allonge/dt.echos),u.globalAlpha=.24*(1-1/(dt.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=dt.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),y1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),Kp(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function V5(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function $O(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=qk();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${hc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${hc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${hc},0)`),e.fillStyle=a,V5(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${hc},${i})`),c.addColorStop(.6,`rgba(${hc},${.6*i})`),c.addColorStop(1,`rgba(${hc},0)`),e.fillStyle=c,V5(e,t,n,o,a)}}function IO(e,t,n,o,r){!o||!r||o.r<=0||(_k(e,t,n,o,0,r,!1),Ok(e,t,n,o,r))}function qO(e,t,n){const o=Wx();if(!o||!tC().surLeVol)return;const r=iu();if(r.r<=0)return;const s=N.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,_k(e,t,n,i,s.y,o,!0),Ok(e,t,n,i,o),e.restore()}let ju=!1;function _O(){return ju}function OO(e=document.body){const t=Wx(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-RO*dt.tours)<1e-4){ju&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),ju=!1);return}const o=iu(),r=N.largeur,s=N.hauteur,i=EO(n,o.x,o.y,r,s);ju||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,ju=!0}let jg=null,ph=null;function J5(){jg=null,ph=null}const UO=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function NO(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return ph&&J5(),null;const s=l.gcDefile;ph!==s&&(J5(),ph=s);const i=l.gcT,a=n();jg??={d0:t-Mk(s,i),s0:e/Ug};const c=jg,u=e/Ug,f=Array.from({length:m1},(h,p)=>j_(p,i,c,s,a)*u),d=i>=Ox(m1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-UO(N_(p,i)):1)}}const QO="nom-juste",fs=1200,Sl=1e3,Uk=Math.round(Ne.de*eo),Nk=Math.round(At.duree*eo)-Uk,Gs=[0,1,2].map(e=>At.calme+e*(At.onde.fin+At.entre)-(e===2?At.point.monte:0));function Qk(e){for(let t=0;t<Gs.length-1;t++)if(e<Gs[t]+At.onde.fin)return Gs[t];return Gs[Gs.length-1]}function jO(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*_;return t-Qk(t)}const W5=Math.atan(Math.PI)/Math.PI,GO=1/(Math.sin(Math.PI*W5)*Math.exp(-W5));function zO(e,t,n){const o=At.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function mh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=At.onde.queue||t<=0)return 0;const o=e.creux*GO*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function VO(e,t,n=At.onde.couture){const o=[],r=Math.max(0,e.R-At.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=mh(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),x=mh(e,y);if(Math.max(u,x)-Math.min(c,x)>n&&f>a){d(f),a=f;const M=mh(e,f);c=Math.min(M,x),u=Math.max(M,x)}else c=Math.min(c,x),u=Math.max(u,x);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const f0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};Gs[1]+At.onde.fin;function JO(e,t=At.point.coeurAcoup){const n=At.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*f0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*f0(e/n.monte):t+(1-t)*f0((e-n.monte)/n.retombe)}function WO(e,t,n=!1){const o=At.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<Uk?Nk+(e.gcT??0):-1;if(r<0)return null;const s=r*_,i=f0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*f0(s/o.grandit),c=Qk(s),u=c===Gs[Gs.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*JO(s-c,u)}}const HO=["esquiver","retenir","deux"];function YO(e){return HO.includes(e)?e:null}function XO(e,t=0){return{etape:e?"meme":"trois",debut:t,precedent:e,mode:null,repondu:-1}}const KO=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],ZO=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function Hx(e){return e.etape==="meme"?ZO:KO}function eU(e,t){const n=wi.couleurs;return e==="meme"&&t?n[t]:n[e]}function tU(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function jk(e){return e!=="retenir"}function Yx(e){return e!=="esquiver"}const nU=1/60,oU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function rU(e,t,n,o=!1){const r=wi,s=((n-e.debut)*nU-t*r.entre)/r.allume;return o?s>=0?1:0:oU(s)}const Zp=(e,t,n)=>Math.max(t,Math.min(n,e)),ea=(e,t,n)=>e+(t-e)*n,H0=e=>{const t=Zp(e,0,1);return t*t*(3-2*t)},f2=Math.PI*2,sU=(e,t)=>(e%t+t)%t,_a=xs+Math.round(qe.zephyr.spirale*ee.effondrement/_);function Gk(e){return 1-(1-Zp((vt(e)-_a)/(vt(Cr)-_a),0,1))**2}function iU(e){const t=Ko(e).effondrement,n=qe.zephyr;return H0((t-n.rouleDe)/n.rouleEn)}function d2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function zk(e){const t=tc(e);return{...Ak({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function aU(e,t){const n=t.sphere(e),o=zk(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/us,s:n}}function cU(e,t,n){const o=qe.zephyr,r=zk(n.cadre).r/us,s=H0((vt(e)-_a)*_/o.retrecit),i=n.sphere(xs).r,a=i>0&&n.rFin>i&&t.r>0?Zp(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return ea(ea(1,o.fond,s),r,H0((a-.25)/.75))}function Vk(e,t){const n=qe.zephyr,o=t.sphere(_a),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=sU(Math.PI/2-i,f2)+f2*n.tours,u=lU,f=Math.min(n.prise,u),[d,h]=Jk(f,u,u);let p=2*f2*ss.elan/ss.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const lU=Math.max(.1,(vt(Cr)-vt(_a))*_);function Jk(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function uU(e,t){const n=Zp((vt(t)-vt(_a))*_,0,e.duree),[o,r]=Jk(Math.min(qe.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function H5(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function Xx(e,t,n,o=!1){const r=Ko(e);if(e<xs||r.entree>=1)return null;const s=qe.zephyr,i=iU(e);if(o){const $=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:pC(e),regard:1,alpha:1-r.entree,croise:!0,sx:$.x,sy:$.y}}const a=Gk(e),c=n.sphere(e),u=H0((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=Vk(t,n),d=aU(e,n),h=ea(s.plat,1,a),p=ea(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+uU(f,e),g=Math.cos(m),y=Math.sin(m)*h,x=cU(e,c,n),M=H0(a/s.borneEn),b=s.marge*x+1,A=n.cadre,w=$=>ea(Math.min(Math.max(0,$),b),b,M),k=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),L=A.y+w(t.y-A.y),S=A.y+A.h-w(A.y+A.h-t.y);let P=p;if(c.x>k&&c.x<E&&c.y>L&&c.y<S){const $=H5(c,g,y,k,E,L,S),q=n.sphere(_a),F=Math.min(Math.max(0,t.x-A.x),b),O=Math.min(Math.max(0,A.x+A.w-t.x),b),U=Math.min(Math.max(0,t.y-A.y),b),W=Math.min(Math.max(0,A.y+A.h-t.y),b),J=H5(q,Math.cos(f.a0),Math.sin(f.a0),A.x+F,A.x+A.w-O,A.y+U,A.y+A.h-W),se=ea(Math.max(1,f.d0/J),1,M);P=Math.max(0,d2(p,-1e9,$*se,s.borneDouce*M))}const T=d2(c.x+g*P,k,E,s.borneDouce*M),R=d2(c.y+y*P,L,S,s.borneDouce*M),B=ea(1,s.regardTube,r.entree);return{x:T,y:R,echelle:x,roule:i,lisere:u,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const Y5=new WeakMap,Wk=()=>({beta:xe.vue,el:xe.regard}),ds=(e,t,n)=>Math.max(t,Math.min(n,e));function fU(e,t=!1){const n=e.traces.map(o=>sx(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,vues:n.map(Wk),zooms:n.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}function dU(e,t=!1){if(e.sortie<0)return 0;const n=(e.sortie*_-xe.parait)/xe.paraitEn;return t?n>=1?1:0:ds(n,0,1)}function hU(e){return e.sortie>=0&&e.sortie*_>=xe.parait+xe.paraitEn}function X5(e,t,n,o){return Hk(o)(e,t,n)}function Hk(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function K5(e,t,n,o){let r=0,s=0,i=0;const a=Wk();for(const u of t){const f=e.pts[u],d=e.sols[u],h=X5(f[0],f[0].z,d,a);for(const p of f)for(const m of[p.z,d]){const g=X5(p,m,d,a),y=g[0]-h[0],x=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-x),s=Math.max(s,x)}}const c=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:c,ax:n/2,ay:6+r*c+(o-12-(r+s)*c)/2}}function pU(e,t){const n=(t.h-xe.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+xe.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function Kx(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-xe.haut-6,a=K5(e,[t],n.w-40,i-xe.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+xe.haut+2,boite:{x:n.x,y:n.y+xe.haut+xe.caseH,w:n.w,h:i-xe.caseH},ax:n.x+n.w/2,ay:n.y+xe.haut+xe.caseH+a.ay,e:a.e*o}}const r=pU(t,n);let s=Y5.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((c,u)=>u),a=K5(e,i,r.w-16,r.h-xe.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+xe.caseH},Y5.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+xe.caseH,w:r.w-4,h:r.h-xe.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function Yk(e,t,n){const o=e.pts[t],r=e.sols[t],s=Hk(e.vues[t]),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function Z5(e,t,n,o){if(o<t.y+xe.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-xe.haut-6)/2;return ds(Math.floor((o-t.y-xe.haut)/r),0,1)*3+ds(Math.floor((n-t.x)/t.w*3),0,2)}function mU(e,t,n,o){if(e.grand>=0)return o<=t.y+xe.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-xe.haut-6)/2,s=ds(Math.floor((o-t.y-xe.haut)/r),0,1),i=t.y+xe.haut+s*r+2;return o>=i-8&&o<=i+24}const au=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function e4(e,t){au(e,t)&&(e.sel=t)}function Zx(e,t){au(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function Xk(e){return e.verdict<0&&e.coche>=0}function Kk(e){return Xk(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function cu(e){return e.choisi>=0&&e.choisi===e.iVrai}function gU(e,t,n,o){if(!au(e,t))return;const r=e.vues[t];r.beta=ds(r.beta+n*xe.tourParLargeur,-180,180),r.el=ds(r.el+o*xe.regardParHauteur,0,89)}function yU(e,t,n){au(e,t)&&(e.zooms[t]=ds(e.zooms[t]*n,xe.zoomMin,xe.zoomMax))}function bU(e,t,n){au(e,t)&&(e.zooms[t]=ds(n,xe.zoomMin,xe.zoomMax))}function Zk(e,t){au(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function xU(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:ds(e.sel+t,0,n-1)}function vU(e){e.verdict>=0||(e.coche>=0?Kk(e):e.sel>=0&&Zx(e,e.sel))}function MU(e){e.verdict>=0&&e.verdict++}function wU(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*_/xe.encre)}function eL(e){return e.verdict>=0&&(!e.cache||cu(e))}function AU(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&eL(e)?1:.25,faux:t===e.choisi&&!cu(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const Io={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function CU(e,t,n){const o=e-t<Io.memoire,r=e-n<Io.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const kU=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Gr=[];let rr=null,t4=!1;function LU(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function EU(){rr||(rr=document.createElement("canvas"),rr.className="etincelles",rr.setAttribute("aria-hidden","true"),document.body.appendChild(rr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(rr.width!==Math.round(t*e)||rr.height!==Math.round(n*e))&&(rr.width=Math.round(t*e),rr.height=Math.round(n*e));const o=rr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function SU(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function tn(e,t){return e+Math.random()*(t-e)}function yn(e,t){const[n,o,r]=tL(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function tL(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function PU(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Io.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,yn(o,.85*r)),u.addColorStop(.35,yn(o,.35*r)),u.addColorStop(1,yn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Io.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,yn(o,.45*r)),h.addColorStop(1,yn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,yn(o,.9*r)),p.addColorStop(1,yn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function TU(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+tn(-.4,.4),n+tn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function n4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function DU(e,t,n,o){const r=n?1:-1,s=Math.floor(Io.debit*o+Math.random());for(let i=0;i<s&&Gr.length<Io.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?tn(30,48):c==="gerbe"?tn(16,26):tn(Io.vieMin,Io.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Gr.push({x:e,y:t,vx:d?tn(-.4,.9)*r:tn(1.2,3.4)*r*f,vy:d?h*tn(1.1,2.3)*f:tn(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Gr.length<Io.max+8){const i=Math.round(tn(34,56));Gr.push({x:e,y:t-1,vx:tn(.15,.35)*r,vy:tn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function BU(e){e.lineCap="round";const t=[];for(let n=Gr.length-1;n>=0;n--){const o=Gr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=tn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Gr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=n4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(tn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+tn(-.5,.5),vy:o.vy*.5+tn(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=n4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Gr.length<Io.max+12&&Gr.push(n);e.globalAlpha=1}function nL(e){requestAnimationFrame(nL);const t=EU();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of kU){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&SU(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Io.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=CU(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;PU(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(TU(t,u,f,o.meche),DU(u,f,o.bout==="droite",o.meche))}BU(t)}function RU(){t4||LU()||typeof requestAnimationFrame!="function"||(t4=!0,requestAnimationFrame(nL))}function FU(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function oL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function ev(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function $U(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function rL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function IU(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:oL(r,i).trim(),boite:c,st:i})}return t}function em(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:oL(n,i),boite:s,st:i}}function sL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=IU(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),x=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!x||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:R,st:B}of n){M.font=ev(B),"letterSpacing"in M&&(M.letterSpacing=$U(B)),M.fillStyle=B.color;const $=M.measureText(T),q=parseFloat(B.fontSize)||16;M.fillText(T,R.left,rL($,q,R.top,R.height))}const b=M.getImageData(0,0,f,d).data,A=[],w=[];let k=1/0,E=-1/0,L=1/0,S=-1/0;for(let T=0;T<d;T++)for(let R=0;R<f;R++)(b[(T*f+R)*4+3]??0)<=8||(A.push(R),w.push(T),T<k&&(k=T),T>E&&(E=T),R<L&&(L=R),R>S&&(S=R));if(!A.length)return null;const P=FU(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:x,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:b,xs:A,ys:w,haut:k,bas:E,gauche:L,droite:S,lignes:P}}function iL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Pl=_e.fil;function qU(e,t,n,o,r,s,i,a,c,u){const f=Pl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function _U(e){const t=Pl.effrite;return t.de+e/Math.max(1,Pl.points-1)*t.duree}function OU(e,t){const n=(t-1-e.tb)*_;if(n<0)return[];const o=[];for(let r=0;r<Pl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<_U(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function o4(e){return e.manges.every(Boolean)}function aL(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*_/Pl.minceEn));return e.larg*(1+(Pl.mince-1)*n)}const cL=Math.PI*2;function tv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Ui(e){return Math.abs(tv(e))}function nc(e){if(tv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function nv(e){return Math.max(qe.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function ov(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function UU(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),x=a(m,g);if(y>=0&&u.push(d,h),y>=0!=x>=0){const M=y/(y-x);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function lL(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function rv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*cL;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function b1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function NU(e){return $F(qe.pas)*e}function uL(e,t){return{parts:Math.max(qe.partsMin.rond,Math.round(cL*e/t)),anneaux:Math.max(qe.anneauxMin,Math.round(e/t))}}function QU(e,t,n,o){const{parts:r}=uL(n,o);return rv(e,t,n,Math.max(nv(n),3*r))}function fL(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*qe.bougeX*a:0,m=h%s?(i()-.5)*qe.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function dL(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function jU(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const GU=1e-6;function zU(e,t){const n=t.length/2,o=tv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<GU)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,x=r[2*y],M=r[2*y+1],b=f(m,g),A=f(x,M);if(b>=0&&h.push(m,g),b>=0!=A>=0){const w=b/(b-A);h.push(m+(x-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const VU=1e-6,JU=64;function Gg(e,t,n,o){const[r,s,i,a]=lL(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of fL(r,s,i,a,c,u,o)){const h=zU(d,e);h.length&&Ui(h)>VU&&f.push(h)}if(f.length>=n||c*u>=JU)return f;c++,u++}}function WU(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function r4(e,t,n,o){if(jU(e))return Gg(e,t,n,o);const[r,s]=ov(e),i=Math.max(n,Math.round(WU(e)/t)),a=Math.max(qe.anneauxMin,Math.round(Math.sqrt(Ui(e)/Math.PI)/t));return dL(r,s,e,i,a,o)}function s4(e,t,n,o,r){const{parts:s,anneaux:i}=uL(n,o);return dL(e,t,QU(e,t,n,o),s,i,r)}function tm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function HU(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||tm(e)&&!e.ar}function YU(e){return tm(e)&&!!e.ar||e.t==="heart"}const sv=2;function x1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function nd(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function od(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function XU(e,t,n,o){return KU(e,t,NU(n),o).map(nc)}function KU(e,t,n,o){const r=e.y??0,s=qe.partsMin;if(e.t==="dot"&&!e.ar)return s4(e.x,r,(e.s??0)*.5,n,o);if(tm(e)&&!e.ar)return r4(hL(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of bs(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...fL(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??ye,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...Gg(f,n,s.forme,o),...Gg(d,n,s.forme,o)]}case"bomb":return s4(e.x,r,nd(e),n,o);case"bombsq":{const i=od(e),a=b1(e.x-i,r-i,2*i,2*i,3,qe.pointsCoin);return r4(a,n,s.carre,o)}default:return[]}}function hL(e){return nc(pL(e))}function pL(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return rv(e.x,t,n*.5,nv(n*.5));case"square":return b1(e.x-n/2,t-n/2,n,n,4,qe.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return b1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,qe.pointsCoin)}default:return[]}}function ZU(e,t){const n=e.y??0;if(tm(e))return[pL(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of bs(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=mL(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ye;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=nd(e);return[rv(e.x,n,o,nv(o))]}case"bombsq":{const o=od(e);return[b1(e.x-o,n-o,2*o,2*o,3,qe.pointsCoin)]}default:return[]}}function mL(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const i4=24,eN=22,zg=[12,21],gL=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${zg.join(" ")}${gL.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function yL(e,t,n,o){const r=o/i4,s=a=>t+(a[0]-i4/2)*r,i=a=>n+(a[1]-eN/2)*r;e.moveTo(s(zg),i(zg));for(const[a,c,u]of gL)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const iv=1.2;function Y0(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function rd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(V.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function bL(e,t,n,o,r,s,i=Pp.lavis,a=ci.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,Y0(r,i.centre)),f.addColorStop(.75,Y0(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),yL(e,t,n,o),e.fill(),e.globalAlpha=u*s*ci.opacite,e.strokeStyle=rd(r,ci.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const tN=(e,t,n)=>e+(t-e)*n,nN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Co(e,t,n,o,r,s,i){const a=So.duree/_*(.7+.6*r())*(o.sorte==="obstacle"?So.obstacle:1),c=(r()-.5)*2*So.ecart,u=So.loin*s*(.4+.6*r()),f=(r()-.5)*2*So.tourne,d=n*_/So.grandit,h=i===void 0?1:So.grain*tN(So.petit,1,nN(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function xL(e){return!1}function vL(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**So.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function oN(e,t){return 0}function a4(e,t){return 0}function to(e){return e/ee.ecranRef}const Ks=qe.obstacles;function fi(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function lu(e,t){if(e.t==="couloir")return bs(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ye;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function ML(e,t,n){return lu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function rN(e,t){let n=1/0;for(const[o,r,s,i]of lu(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function c4(e,t,n){let o=n?1/0:-1/0;for(const r of lu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function sN(e,t,n){return lu(e,n).every(o=>o[2]<=t)}function As(){const e=El(Ve,!1),t=N.origine,n=N.largeur||l.width,o=N.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:wx(n,o,{x:e.x+t.x,y:e.y+t.y})}}function sd(e,t,n){return Oa(e,t+e.ox,n+e.oy)}function Oa(e,t,n){return n$(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const Vg=3;let Od=null;function iN(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Od&&Od.cle===o)return Od.t;const r=Math.max(1,Math.ceil(n/Vg)),s=[];for(let a=0;a<=r;a++)s.push(sd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(qe.bordNoir*s.length)-1)];return Od={cle:o,t:i},i}function l4(){return l.gcPhase!=="montee"||l.gcT<Ve?!1:l.gcT>=iN(As())}function aN(e,t,n){const o=[];for(const[r,s,i,a]of lu(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/Vg)),p=Math.max(1,Math.ceil((d-u)/Vg));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function cN(e,t){let n=1/0;for(const[r,s,i,a]of lu(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=Ne.proche*VF(n-Ax(t.H),t.dmax);return YF(o)}function lN(e,t,n=l.gcT,o=!1,r=0){const s=cN(e,t);if(s>n+r)return s;const i=aN(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=sd(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function Oc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:fi(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??fi(e):fi(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function wL(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),te()?Oc(e,"palit",o,o,n):HU(e)?Oc(e,"fendu",o,-1,n):YU(e)&&!(e.t==="heart"&&e.rare)?Oc(e,"entier",o,-1,n):Oc(e,"palit",o,o,n)}function AL(e){if((e.t==="bomb"||e.t==="bombsq")&&x1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function uN(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||AL(o),!o.gc)){if(!ML(o,e,t)){o.dead=!0;continue}o.gc=wL(o,n,!1)}}function fN(e,t,n){AL(e),t.x0=e.x,t.y0=fi(e);for(const o of XU(e,l.height,to(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function CL(){return 1-(1-ws())*as()}function Jg(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function dN(e){return e.t==="gate"?(e.flash??0)>0?Pa:Ke:V}function Wg(e,t){const n=El(l.gcT,!1);return n.r>Ks.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-Ks.margeSphere}function kL(e,t,n,o,r,s,i=0){const a=l.height,c=LL(t,-o,-r),u=i?c:UU(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=ov(u),h=CL();return l.gcPremier.pieces.push({sorte:"eclat",p:Co(f+N.origine.x,d+N.origine.y,n,{sorte:"obstacle"},s,to(a),Ui(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:_e.elan*o,encre:Jg(dN(e),h),terne:Jg(Ke,h),trait:i}),!0}function hN(e,t,n,o,r){const s=CL(),i=Jg(nu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:Co(n+N.origine.x,o+N.origine.y,t,{sorte:"obstacle"},r,to(l.height)),rang:-1,larg:(e.s??0)*iv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:ci.large})}function pN(e){const[t,n,o,r]=lL(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function LL(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function mN(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=As();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Oc(c,"palit",t,t);else if(ML(c,n,o)&&sN(c,n,o))c.gc=wL(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-fi(c);if(u.px=c.x,u.py=fi(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!kr(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=lN(c,a,t,!m,m?qe.fleches/_:0);m?g-t<=qe.fleches/_&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(qe.fleches/_)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=c4(c,o,u.sorte==="entier"),p=s&&(rN(c,o)<Ks.pres||f>0&&h<Ks.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*_>=_e.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*_>=Ks.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&fN(c,u,e);const m=c.x-u.x0,g=fi(c)-u.y0;let y=0;const x=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const A=LL(M.poly,m,g),[w,k]=ov(A);if(M.tb===1/0&&t>=u.tb&&(x||sd(a,w,k)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(Wg(w,k))M.avale=t;else{const E=kL(c,A,t,f,d,e);M.cache=E?t+_e.relais:t}}!(M.avale>=0&&(t-M.avale)*_>=Ks.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!gN(c,u,t,f,d,e)&&f>0&&c4(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||kr(c))&&(c.flash=(c.flash??0)-1)}function gN(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*iv/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(Wg(e.x,i)?t.avale=n:(hN(e,n,e.x-o,i-r,s),t.cache=n+_e.relais),!0)}const a=hL(e);return pN(a)?(Wg(e.x,i)?t.avale=n:(kL(e,a,n,o,r,s,e.ar?sv:0),t.cache=n+_e.relais),!0):!1}function yN(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=Oc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function bN(){for(const e of l.obs)e.gc&&(kr(e)?e.dead=!0:delete e.gc)}function xN(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function av(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*_/Ks.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*_/_e.palit)):1}function vN(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*_/Ks.avale))}function EL(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(qe.fleches/_,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const X0=(e,t,n)=>Math.max(t,Math.min(n,e)),Uc=(e,t,n)=>e+(t-e)*n,cv=e=>{const t=X0(e,0,1);return t*t*(3-2*t)},MN=Math.PI*2,gh=6,ba=.001,K0=.999,wN=Ve,il=vt(Xa),SL=vt(Cr)+st.reforme/_,AN=Math.ceil(Cr+st.reforme/_);function Hg(e,t=!1){return 0}function CN(e){const t=vt(e);return t<il?t>=br()?1:0:(1-X0((t-il)/(SL-il),0,1))**2}function u4(e,t=!1){return t?0:e>=Xa?1:0}function PL(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const TL=(()=>{const{x0:e,x1:t,y0:n,y1:o}=st.boite,r=st.pas,{queue:s,bec:i}=st.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=X0((d-s)/(i-s),0,1),m=X0(st.hasard*Fe(gh,u,f,0)+(1-st.hasard)*p,.001,.999),g=PL(wN,Xa,x=>CN(x)>=m),y=il+(1-Math.sqrt(m))*(SL-il);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=us,tr:y,an:MN*Fe(gh,u,f,1),loin:st.loin+st.plusLoin*Fe(gh,u,f,2)})}return a})();(()=>{const e=new Map;for(const t of TL){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function kN(e){return[]}const DL=[0,1].map(e=>{const t=st.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:st.oeilDe+st.oeilEn*Fe(gh,100+e,o,r)});return n});function lv(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const Zs=2/st.oeil;function LN(e,t=0){const n=(m,g)=>m+(g-m)*e,o=us,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let x=1;x<=8;x++){const M=x/8,b=1-M;a.push([b*b*m[0]+2*b*M*g[0]+M*M*y[0],b*b*m[1]+2*b*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function EN(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function SN(e,t=!1){return[]}function uv(e){const t=Ko(e).effondrement;return cv((t-qe.zephyr.rouleDe-st.detacheApres)/st.detacheEn)}function PN(e){const t=st.rentre/_;return cv((vt(e)-(il-t))/t)}const Yg=PL(xs,Xa,e=>uv(e)>0);function TN(e,t){const n=Xa-Yg+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Xx(Yg+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function DN(e,t){const n=X0(t-Yg,0,e.long.length-1);return e.long[Math.floor(n)]}function BN(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Uc(e.xs[r],e.xs[s],i),y:Uc(e.ys[r],e.ys[s],i)}}const nm=e=>3.5*(1+.75*e);function RN(e,t,n,o){const r=uv(e),s=PN(e);if(r<=.01||s>=K0)return null;const i=DN(o,e),a=us*t.echelle,c=nm(t.peur)*t.echelle,u=st.chevauche,f=1-cv(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=BN(o,m),[y,x]=n[h];return{x:Uc(Uc(g.x,y,f),t.x,s),y:Uc(Uc(g.y,x,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function f4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const BL=2*Pe.aller+Pe.tenue,FN=Math.max(BL,Pe.retard+1);function $N(e){return e<0||e>=BL?0:e<Pe.aller?f4(e/Pe.aller):e<Pe.aller+Pe.tenue?1:1-f4((e-Pe.aller-Pe.tenue)/Pe.aller)}function IN(e){const t=Math.hypot(1,Pe.haut);return[e*Pe.portee/t,-.35*Pe.portee/t]}function v1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=$N(s),[a,c]=IN(r);return[e+(a-e)*i,t+(c-t)*i]}function RL(e){return e<0?Mi:tu}const qN=9;function _N(e){l.smoke.push({x:l.birdX+e*qN,y:l.birdY-2,vx:e*Pe.elan,vy:-1.6*Pe.monte,life:Pe.vie,maxLife:Pe.vie,r0:Pe.taille,a:Pe.encre,derive:Pe.emporte,gonfle:Pe.taille*Pe.gonfle,pouvoir:e})}function d4(e,t){return e<0?-1:(e===Pe.retard&&_N(t),e+1>=FN?-1:e+1)}function ON(){if(l.apercu)return;const e=Dx()||l1(l.pretBleu,l.slowGauge,l.slowActive),t=Bx()||l1(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:d4(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:d4(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function fv(){return l.gcPhase==="montee"&&l.gcT>=Ve}const Z0=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Xg=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function FL(){return 1-(1-ws())*as()}function $L(e,t,n,o,r,s,i,a){const c=o/2,u=nc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Co(t+N.origine.x,n+N.origine.y,r,{sorte:"vol"},a,to(l.height),Ui(u)),poly:u,v:0,encre:s,terne:i})}function h4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const p4=new Map;function IL(e){const t=p4.get(e);if(t)return t;const n=rh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;h4(c,u,e,n*.75)&&r.push({x:c,y:u,encre:h4(c,u,e)})}const s={pas:n,c:r};return p4.set(e,s),s}function UN(e,t,n=l.gcT,o=As(),r=Math.random){const{pas:s,c:i}=IL(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=te(),f=Z0(vi),d=Xg(Z0(Ke),FL());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;sd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&$L(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function qL(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=_e.relais}function NN(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!qL(e,n,t))return!1;return!0}function QN(e){return e.porte?Z0(Pa):e.pouvoir!==void 0?Z0(RL(e.pouvoir)):dx(e.glycine??0)}function jN(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%rh.fil!==0)return;const s=t.fil!==void 0?kv(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=QN(t),a=t.pouvoir!==void 0||!!t.porte;$L(e,t.x,t.y,Math.max(rh.grainMin,Math.min(rh.grainMax,s)),n,a?i:Xg(i,o),Xg(Z0(Ke),o),r)}let Su=new Uint8Array(64);function GN(e,t=l.gcT,n=As(),o=Math.random){const r=l.smoke;if(!r.length)return;Su.length<r.length&&(Su=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=sd(n,d.x,d.y)<=t?1:0;Su[f]=h,s+=h}if(!s)return;const i=te(),a=FL(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Su[f]===1;if(h&&!i&&jN(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>Su[d]!==1)}const zN=i0.bouchee/_;function VN(e=Math.random){l.gcPremier=ix(),l.gcPremier.heuresEclats=$B(e),l.gcPremier.bandeau=IB(IC(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,lx,e),JN(l.gcPremier)}function JN(e){const t=As(),n=Cs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Oa(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>Xh?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Gf(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(em(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(jf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,Oa(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>Xh?1/0:u}}function _L(){l.gcPremier=ix()}function WN(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?HN(t,n,e):l.gcPhase==="effondrement"&&lQ(t,n,e),l.gcPhase==="montee"&&dQ(t),oQ(t,n),fv()&&GN(t,n),fQ(t,n),rQ(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of OU(s,n))tQ(t,s,a,i,n,e)}t.fils.some(o4)&&(t.fils=t.fils.filter(s=>!o4(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+zN>=n&&(o[r++]=i)}o.length=r}function HN(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=ZN(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Tl(e,s)||Kg(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Tl(e,s)&&Gf(s)&&Kg(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&m4(e,t,n,"tawFerveur")}else m4(e,t,n,"tawPauseBtn")}YN(e,t,n),XN(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&UL(e,t,o);for(const o of e.heuresEclats)o===t&&nQ(e,t,n)}function YN(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=Gf(i),f=u?em(u.n,u.i)?.boite:null,d=Cs();c=f&&f.width>0?Oa(As(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Tl(e,i)&&Kg(e,t,n,i)}}}function XN(e,t,n){if(e.heuresCoeurs.size)for(const o of u8(Math.max(0,l.lives),dv(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=jf(o)?.getBoundingClientRect(),i=Cs();r=s&&s.width>0?Oa(As(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&OL(e,t,n,o)}}function m4(e,t,n,o){const r={sorte:"case",id:o};if(!Tl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of QL(r,Cs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Co(i,a,t,{sorte:"bandeau"},n,to(l.height))})}}}function Cs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function KN(){return iu(l.gcT,!1)}function dv(e){const t=new Set(pI());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function ZN(e,t,n){const o=u8(Math.max(0,l.lives),dv(e));return o.length?(OL(e,t,n,o[0]),!0):!1}function OL(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=jf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Cs();e.pieces.push({sorte:"coeur",p:Co(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,to(l.height)),rang:o,larg:s.width,couleur:jL(getComputedStyle(r).color)??nu})}function Kg(e,t,n,o){const r=Gf(o);e.aCacher.push({piece:o,des:t});const s=r?em(r.n,r.i):null;if(!s)return;const i=Cs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Co(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,to(l.height)),ch:s.ch,police:ev(s.st),couleur:ef(Ei(s.st.color)??Xn(V)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function UL(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<_e.fil.vide)return;const f=Cs(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(qU(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,KN(),to(N.hauteur),n==="bleue"?Mi:tu,N.largeur>0?eQ(As()):void 0))}const eQ=e=>(t,n)=>Math.min(Xh,Oa(e,t,n));function tQ(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=aL(t,r)*_e.fil.effrite.grain/2,x=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Co(a,c,r,{sorte:"cadre"},s,t.s,Ui(x)),poly:nc(x),v:0,encre:Ei(t.couleur)??Xn(t.couleur),terne:Xn(Ke)})}function g4(e,t){return kr(e)||!!e.gc&&t>=e.gc.tb}function nQ(e,t,n){const o=_e.eclats,r=ye/o.mur,s=o.bout*r,i=to(l.height),a=[],c=b=>b>o.marge&&b<l.width-o.marge;for(const b of l.obs)if(!(b.t!=="couloir"||b.dead||cs(b)||g4(b,t)))for(const A of bs(b,l.height)){const[w,k,E,L]=A.rect;(c(w)||c(E))&&L-k>=2*s&&a.push({sorte:"pan",o:b,r:A.rect})}for(const b of l.obs)b.t!=="bomb"&&b.t!=="bombsq"||b.dead||cs(b)||b.bouncy||b.libre||g4(b,t)||!c(b.x)||a.push({sorte:"bombe",o:b});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[b,A,w,k]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(b)&&(E||!c(w))?b:w)-m,h=A+s+n()*Math.max(1,k-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*wl(f.x)-(f.vx0??0))*l.slowMul;const b=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=nd(f);d=f.x+Math.cos(A)*w-m,h=b+Math.sin(A)*w}else{const A=od(f),w=Math.floor(n()*4),k=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:k),h=b+(w===2?-A:w===3?A:k)}p=(o.taille+o.tailleEnPlus*n())*i}const g=nc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,x=(g[1]+g[3]+g[5])/3,M=ws();e.pieces.push({sorte:"eclat",p:Co(y+N.origine.x,x+N.origine.y,t,{sorte:"bordDeMur"},n,i,Ui(g)),poly:g.map((b,A)=>b-(A%2?x:y)),v:_e.elan*m,encre:al(Xn(V),M),terne:al(Xn(Ke),M)})}function oQ(e,t){const n=kN();if(fv()&&st.actif,!n.length||te())return;const o=l.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=l.birdX,s=l.birdY,i=1,a=0;if(o!=="montee"){const L=Xx(t,{x:l.birdX,y:l.birdY},Jx(!1));if(!L)return;r=L.x,s=L.y,i=L.echelle,a=L.roule}const c=uu(),u=1-a,f=Math.cos(c.rot*u),d=Math.sin(c.rot*u),h=(1+(c.sx-1)*u)*i,p=(1+(c.sy-1)*u)*i,m=LN(a,c.queue),g=as(),y=1-(1-ws())*g,x=al(Xn(V),y),M=al(Xn(Ke),y),b=Ei(Ml(Lr(),g))??Xn(V),A=ef(al(b,y)),w=to(l.height),k=(L,S)=>{const P=L*h,T=S*p;return[r+P*f-T*d,s+P*d+T*f]},E=L=>{if(!EN(L.x,L.y,m))return;const[S,P]=k(L.x,L.y),T=S+N.origine.x,R=P+N.origine.y,B=L.s*i/2,$=nc([-B,-B,B,-B,B,B,-B,B]);let q=0;const F=()=>Fe(6,L.i,50,q++);e.pieces.push({sorte:"miette",p:Co(T,R,t,{sorte:"zephyr"},F,w,Ui($)),poly:$,encre:x,terne:M,lisere:A})};for(const L of n)e.noirZephyr.has(L.i)||E(L)}function rQ(e,t,n){const o=NL(t);if(!(!o||te()))for(const r of o.segs)r.vole&&r.tb===t&&iQ(e,t,n,r,o)}function NL(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<tl-1)return null;const n=l.gcCadre,o=N.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=sQ(n,e)}function sQ(e,t){const n=N.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:b$),c=e?.encre??(s&&Ei(s.borderTopColor))??Xn(V),u=al(Xn(Ke),ws()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Cs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=x$(m,Math.max(0,p-a/2),_e.cadre.pas),y=As();d=M$(g,(x,M)=>Oa(y,x,M),tl,MC),e&&(d=w$(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function iQ(e,t,n,o,r){const s=nc(A$(o,r.largeur));e.pieces.push({sorte:"eclat",p:Co((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,to(l.height),Ui(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function aQ(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Tl(e,t){return hI(t)||e.aCacher.some(n=>aQ(n.piece,t))}function y4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function b4(e,t,n){const o=em(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:ev(o.st),couleur:ef(Ei(o.st.color)??Xn(V)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function QL(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Gf(e),o=n?b4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=jf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...y4(o,t),rang:e.rang,larg:o.width,couleur:jL(getComputedStyle(n).color)??nu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=b4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...y4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:ef(Ei(r.borderTopColor)??Xn(V)),barres:ef(Ei(r.color)??Xn(V))}]}default:return[]}}function cQ(e=Math.random){jp();const t=l.gcPremier,n=Cs(),o=[],r=d=>{if(Tl(t,d))return;const h=QL(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=IC();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=qe.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:xs+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*ee.effondrement/_),fait:!1}))}function lQ(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||UL(e,t,r.cote);continue}if(!Tl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Co(i,a,t,{sorte:"bandeau"},n,to(l.height))})}}}}function uQ(){for(const e of l.gcPremier.restes)e.fait=!0}function fQ(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+_e.relais?!0:(Bg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function dQ(e){const t=Math.max(0,l.lives);for(const n of dv(e))n>=t&&hQ(e,n,!1)}function hQ(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):mI(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Ei(e){return tL(e)}function jL(e){const t=Ei(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Xn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function al(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function ef(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const GL=["montee","effondrement","entree","tube","choix","retour"],xa=e=>GL.indexOf(e),pQ=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function mQ(){if(!Oi()){if(l.gcOuverture>=0){++l.gcOuverture>=Nk&&yQ();return}!l.gcGarde&&Kh(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&Ka()),l.flightFrames>=l.gcA&&!ax(l)&&gQ()}}function gQ(){Oi()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&Ka())}function yQ(){Oi()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcPhase="montee",l.gcT=0,l.gcEssais=Lk(Math.floor(Qh("tube")()*2**32)),l.gcTube=hv(),l.gcTube.avance=WL(xs),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,VN(),Ka())}function hv(){const e=l.gcEssais??(l.gcEssais=Lk(Math.floor(Qh("tube")()*4294967296))),t=oO(e,n=>dB(n,xx.actif,ss.duree));return jk(om())||a8(t),t}function om(){return l.gcQuestion?.mode??null}function zL(e,t=!0){const n=l.gcTube,o=l.gcQuestion;if(l.gcPhase!=="tube"||!n||!o||o.mode)return;const r=tU(o,e,n.age);l.gcQuestion=r,r.mode&&(t&&WT(r.mode),n.attend=!1,jk(r.mode)||a8(n))}const bQ={effondrement:xs,entree:mC,tube:Cr};function xQ(e){l.gcPhase=e;const t=bQ[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{uN(),cQ(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&Qp(),l.relic&&l.relic.trem===void 0&&Ka(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,gx(.4));break}case"entree":yN(),uQ();for(const n of pQ)Bg({sorte:"case",id:n});Bg({sorte:"nom"});break;case"tube":{_L(),xN();const n=l.gcTube??(l.gcTube=hv());if(c8(n,0),n.peur=qe.zephyr.peurTube,l.gcQuestion=XO(YO(JT()),n.age),n.attend=!0,!te()){const o={x:l.birdX,y:l.birdY};kB(n,Vk(o,Jx(!1)).we)}break}case"choix":l.gcTube&&l.gcEssais&&Yx(om())&&(l.gcChoix=fU(rO(l.gcTube,l.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,Fp(),Sx(),D("tawStick")?.classList.add("on");break}}function VL(e){D("taw")?.classList.toggle("cadre-casse",e)}function JL(){return D("taw")?.querySelector(".g-cadre")??null}let Nc=-1;function vQ(e){const t=JL();if(e>=1){Nc>=0&&t?.style.removeProperty("border-color"),Nc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Nc&&(Nc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function Zg(){const e=te();l.gcPhase==="retour"&&vQ(EC(vs(),e)),VL(J$(l,e))}function MQ(){VL(!1),Nc>=0&&JL()?.style.removeProperty("border-color"),Nc=-1}function Qc(e){for(;xa(l.gcPhase)<xa(e);)xQ(GL[xa(l.gcPhase)+1])}function wQ(){const e=l.gcChoix;return!e||e.verdict<0?!1:e.verdict*_>=xe.encre+fs/1e3}function x4(e){const t=l.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=l.gcT,t.apresUnFaux=e,l.gcChoix=null,l.gcPhase="tube",l.gcTube=hv(),D("tawStick")?.classList.add("on"))}function AQ(){rm();const e=D6*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const CQ=xs;function WL(e){return(vt(e)+1-vt(Cr))*I.vitesse*_}function kQ(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>CQ||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function LQ(){const e=l.gcChoix;if(Yx(om())&&(!e||!cu(e)))return;const t=xe.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function EQ(e){if(!Oi())return;l.gcT++,kQ(),xa(l.gcPhase)<xa("tube")&&(Qc(m$(l.gcT).phase),WN(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(c8(l.gcTube,WL(l.gcT)),l.gcTube.peur=Q0(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")&&(t.chute>=0&&t.chute+1>=I.chute?x4(!1):(FB(t,e),t.sortie>=0&&Qc("choix"),!Yx(om())&&t.sortie*_>=xe.blanc&&Qc("retour"),l.gcChoix&&MU(l.gcChoix),wQ()&&(cu(l.gcChoix)?Qc("retour"):x4(!0)))),l.gcPhase==="retour"){const n=Sg();if(++l.gcRetour,!n&&Sg()&&LQ(),l.gcRetour>=P$){AQ();return}}Zg()}function Kse(e){if(!(!Oi()||xa(l.gcPhase)>=xa(e))){if(e==="choix"){Qc("tube"),Zg(),zL("deux",!1),BB(l.gcTube);return}Qc(e),NL(),Zg()}}function rm(){bN(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcEssais=null,l.gcQuestion=null,l.gcDefile=[],l.gcCadre=null,_L(),Sx(),_C(null),D("tawStick")?.style.removeProperty("opacity"),MQ();for(const e of ey)e()}const ey=[];function id(e){ey.includes(e)||ey.push(e)}const ty=Math.PI*2,yh=()=>(N.hauteur||ee.ecranRef)/ee.ecranRef;function HL(e){const t=iu(0,e);return{x:t.x,y:t.y}}function SQ(e,t){const n=N.largeur,o=N.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function pv(e){if(e)return null;const t=jO(l);if(t<0||!N.largeur||!N.hauteur)return null;const n=HL(e),o=SQ(n.x,n.y),r=zO(t,o,yh());return r?{o:r,x:n.x,y:n.y,anneaux:VO(r,o)}:null}function h2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const v4=new WeakMap;function PQ(e){let t=v4.get(e);return t||(t=document.createElement("canvas"),v4.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function YL(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,ty),o>0&&e.arc(t,n,o,0,ty,!0)}function M4(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,x=r+(n-r)*h,M=s+(o-s)*h;e.save(),YL(e,r,s,a,u),e.clip();for(const[b,A,w,k]of c){const E=Math.max(b,g),L=Math.max(A,y),S=Math.min(w,x),P=Math.min(k,M);if(S-E<.5||P-L<.5)continue;const T=r+(E-r)/h,R=s+(L-s)/h;e.drawImage(t,T*p,R*m,(S-E)/h*p,(P-L)/h*m,E,L,S-E,P-L),Kp(e.canvas,(S-E)*p,(P-L)*m)}e.restore()}function XL(e,t,n,o,r,s,i){if(!s.length)return;const a=$k(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];M4(e,a,t,n,o,r,g,0,h2(o,r,g.a,g.b,t,n))}e.restore();return}const c=PQ(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=h2(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,x]of d)c.clearRect(m,g,y-m,x-g);c.globalCompositeOperation="lighter";for(const m of s)M4(c,a,t,n,o,r,m,m.a,h2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",YL(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,x]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(x-g)*p,m,g,y-m,x-g),Kp(e.canvas,(y-m)*h,(x-g)*p);e.restore()}function TQ(e,t,n,o){const r=At.point,s=WO(l,yh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,ty);const i=Math.min(1,s.coeur/(r.coeur*yh()));e.lineWidth=2*r.contour*yh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function DQ(e,t,n,o=te()){if(l.gcOuverture<0)return;const r=pv(o);r&&XL(e,t,n,r.x,r.y,r.anneaux,!1)}function BQ(e,t,n){if(l.gcOuverture<0)return;const o=pv(te());if(!o)return;const r=N.origine;XL(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const RQ="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",d0=new Map;function w4(){for(const e of d0.keys())e.style.removeProperty("translate");d0.clear()}function FQ(){const e=l.gcOuverture>=0?pv(te()):null,t=e?D("lavisFond"):null;if(!e||!t){d0.size&&w4();return}const n=t.getBoundingClientRect();for(const o of Zn(RQ)){let r=d0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},d0.set(o,r),id(w4)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?mh(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function $Q(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=te(),n=HL(t);TQ(e,n.x-N.origine.x,n.y-N.origine.y,t)}const IQ=60,qQ=5e3;let mv="",ny=null,Pc=null,dr=null,nt=null,gv=null,tf=null,yv="",Dl=-1/0,oy=-1/0,va=null,nf=!1,A4=0,C4=0,k4=!1;const po=[],jc=[];function ry(){nt&&(nt.width=0),nt=null,gv=null,tf=null,yv="",dr=null,Pc=null,mv="",ny=null,Dl=-1/0,oy=-1/0,va=null,po.length=0,jc.length=0}const _Q=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function OQ(){return _Q()&&l.gcT>=Ve-IQ?!0:(mv&&ry(),!1)}const UQ=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function KL(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function L4(e,t,n){nt||(nt=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);nt.width=Math.max(1,Math.ceil(e*o)),nt.height=Math.max(1,Math.ceil(t*o));const r=nt.getContext("2d");if(!r){nt=null;return}r.setTransform(o,0,0,o,0,0),gv=n.peindre(r),tf=n.teinte,yv=KL(tf(e/2,t/2)),dr&&l$(dr,n.astres),Dl=Ve-1,po.length=0,jc.length=0}const Kt=new Float32Array(8),NQ={};function QQ(e,t){const n=dr,{i0:o,i1:r}=s$(n,Dl,e);if(Dl=e,r<=o||!nt)return;const s=nt.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=to(t);for(let a=o;a<r;a++){const c=n.ordre[a];hC(n,c,Kt),s.moveTo(Kt[0],Kt[1]);for(let y=2;y<8;y+=2)s.lineTo(Kt[y],Kt[y+1]);if(s.closePath(),!n.envol[c])continue;r$(n,c,Kt);const u=(Kt[0]+Kt[2]+Kt[4]+Kt[6])/4,f=(Kt[1]+Kt[3]+Kt[5]+Kt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Kt[y]-u,h[y+1]=Kt[y+1]-f;for(let y=0;y<8;y+=2){const x=(y+2)%8;p+=h[y]*h[x+1]-h[x]*h[y+1]}const m=Co(u,f,d,{sorte:"ciel"},jo(i$(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||po.push({p:m,poly:h,couleur:KL(tf?tf(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function jQ(e){let t=0;for(const r of po)r.fin>e?po[t++]=r:jc.push(r.p);po.length=t;const n=i0.bouchee/_;let o=0;for(const r of jc)r.tb+r.T>e-n&&(jc[o++]=r);jc.length=o}function GQ(e,t,n,o){k4||(id(ry),k4=!0);const r=l.gcT;if((ny!==l.gcDefile||e!==A4||t!==C4)&&(ry(),ny=l.gcDefile,A4=e,C4=t,mv=`${e}x${t}`),!dr){if(Pc||(Pc=o$(e,t,iu(Ve),NQ,Z8(Ne.envol*Ne.densite),qQ)),r>=Ve){for(let i=Pc.next();;i=Pc.next())if(i.done){dr=i.value;break}}else if(r!==oy){oy=r;const i=Pc.next();i.done&&(dr=i.value)}}return va=r,nf=o,r<Ve||!dr?{pouls:0,peint:!1}:r>br()&&!po.length?(nt&&(nt.width=0),nt=null,{pouls:a4(),peint:!0}):((!nt&&r<=br()||nt&&r<Dl)&&L4(e,t,n()),!o&&nt&&r>Dl&&QQ(Math.min(r,br()),t),jQ(r),{pouls:a4(),peint:!0})}const zQ=[...rs.echos,[0,So.opacite]],VQ={x:0,y:0,e:0,rot:0,u:0,vers:0},pc=new Map;function JQ(e,t,n,o,r){const s=o.e*(1+rs.etire*o.u*o.u)*n,i=o.e*(1-rs.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,x=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(x,M):e.moveTo(x,M)}e.closePath()}function E4(e,t,n,o){const r=va;let s=0;for(const i of t){if(o&&(r-i.p.tb<rs.echoDes*i.p.T||!xL(i.p)))continue;const a=vL(i.p,r-o*i.p.T,n.x,n.y,VQ);a&&(s||e.beginPath(),JQ(e,i.poly,1,a,0),s++)}return s>0}function S4(){return!nf&&nt?nt:null}function WQ(e,t,n,o){const r=va??l.gcT;if(yO(e,t,n),nt){const s=e.globalAlpha;nf&&(e.globalAlpha=s*(1-UQ((r-Ve)/(br()-Ve)))),e.drawImage(nt,0,0,nt.width,nt.height,0,0,t,n),e.globalAlpha=s}return o&&!nf&&po.length&&HQ(e,o),gv}function HQ(e,t){for(const s of pc.values())s.length=0;for(const s of po){let i=pc.get(s.couleur);i||(i=[],pc.set(s.couleur,i)),i.push(s)}for(const[s,i]of pc)i.length||pc.delete(s);const n=yv||po[po.length>>1].couleur,o=e.globalAlpha,r=IF();for(const[s,i]of zQ)if(!(s&&!r)){if(e.globalAlpha=o*i,s){E4(e,po,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of pc)E4(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function YQ(){return!dr||va===null?null:nf?va>=br():c$(dr,va)}const XQ={x:0,y:0,e:0,rot:0,u:0,vers:0},of=[...rs.echos,[0,So.opacite]],P4=new WeakMap;function KQ(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(i0.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=oN(s.p))}return Math.min(i0.poulsMax,e+o*i0.pouls)}function ZQ(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)aj(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*_/_e.palit;i<=0||(e.globalAlpha=i,p2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){tj();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Ht((r-s.p.tb)*_/_e.efface);if(i<=0)continue;e.globalAlpha=i,p2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}xL(s.p);for(let i=0;i<of.length;i++){const[a,c]=of[i];if(a)continue;const u=vL(s.p,r-a*s.p.T,t.x,t.y,XQ);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){nj(i,a>0,s,u,f);continue}e.globalAlpha=c,p2(e,s,u,f)}}oj(e)}e.restore()}function ej(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<tl||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Ht((o-tl)/(MC-tl)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const bv=of.map(()=>[new Map,new Map,new Map]),ZL=new WeakMap;function tj(){for(const e of bv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function nj(e,t,n,o,r){const s=sj(n),i=ij(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=bv[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&ZL.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+rs.etire*o.u*o.u),d=o.e*(1-rs.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let x=0;x<y.length;x+=2){const M=(y[x]*h-y[x+1]*p)*f,b=(y[x]*p+y[x+1]*h)*d;u.pts.push(M*m-b*g+o.x+r,M*g+b*m+o.y)}}function oj(e){for(let t=0;t<of.length;t++){const n=of[t][1],o=bv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=sv,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?ZL.get(s):void 0;u&&(e.globalAlpha=n*st.lisereA,e.lineWidth=st.lisere,e.strokeStyle=u,e.stroke())}}}}function p2(e,t,n,o){const r=n.e*(1+rs.etire*n.u*n.u),s=n.e*(1-rs.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=P4.get(t);i===void 0&&(i=rL(e.measureText(t.ch),t.corps,-t.h/2,t.h),P4.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":bL(e,0,0,t.larg,t.couleur,1,Pp.cueilli,t.bord??_e.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const m2=8,T4=new WeakMap,Ud=new Map,rj=512;function sj(e){let t=T4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},T4.set(e,t)),t}function ij(e,t,n){const o=Math.max(0,Math.min(m2-1,Math.floor(n*m2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Ud.get(s),r===void 0){const i=o/(m2-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Ud.size>=rj&&Ud.clear(),Ud.set(s,r)}t.crans[o]=r}return r}function aj(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*_/_e.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=aL(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const wt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],pe=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Et=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function zo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Si(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const cl=1-Qt.part,D4=Math.min(Qt.passage,Qt.part/2),M1={midi:cl/2,crepuscule:cl,minuit:cl+Qt.part/2},Nd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:M1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:M1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:wt(e.haut),bas:wt(e.bas),encre:wt(e.encre),soleil:wt(e.soleil)}));function eE(e){let t=0;for(;t<Nd.length-2&&e>Nd[t+1].h;)t++;const n=Nd[t],o=Nd[t+1],r=zo((e-n.h)/(o.h-n.h));return{haut:pe(n.haut,o.haut,r),bas:pe(n.bas,o.bas,r),encre:pe(n.encre,o.encre,r),soleil:pe(n.soleil,o.soleil,r)}}function ad(e){return e<=cl?0:Math.min(zo((e-cl)/D4),zo((1-e)/D4))}const tE=wt("#EEF1F5"),nE=wt("#1E2947"),cj=pe(tE,nE,Qt.haut),lj=pe(tE,nE,Qt.horizon),oE=wt("#141A33");function Bl(e,t,n,o=0){const r=dj(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:sy(r.haut,uj,Dt.fonceHaut*o,Dt.encreCiel),bas:sy(r.bas,fj,Dt.fonceBas*o,Dt.encreCiel),contraste:r.contraste*(1+.15*o)}}const uj=wt("#0F1426"),fj=wt("#232B45"),B4=wt(V);function sy(e,t,n,o){if(R4(B4,pe(e,t,n))>=o)return pe(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;R4(B4,pe(e,t,a))>=o?r=a:s=a}return pe(e,t,r)}function rE(e){return sy(e,oE,Dt.nuee,Dt.encreMin)}function sE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:pe(e.haut,rE(e.haut),RR(t))}}function dj(e,t,n){const o=eE(e),{trou:r}=t;let s=pe(o.haut,wt("#F2D6CC"),n*Kr.force),i=pe(o.bas,wt("#F7E4DC"),n*Kr.force*.8),a=pe(o.encre,wt("#5C1A10"),n*Kr.encre);s=pe(s,wt("#D9D7CF"),r*.9),i=pe(i,wt("#E6E4DD"),r*.7),a=pe(a,wt("#0B0B07"),r);const c=ad(e),u=Tt.contraste*(1+.6*r)*(1-xv(t))*(1+(Qt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=pe(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,cj),bas:f(o.bas,i,lj),encre:f(o.encre,a,oE),soleil:o.soleil,contraste:u,hautJour:s}}function w1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function R4(e,t){const n=w1(e),o=w1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const hj=eE(M1.midi).haut;function iy(e,t){const n=(w1(e.haut)+.05)/(w1(hj)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Qt.suit*(1-F4(o)/F4(t))}function F4(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const iE=.28,pj=.163;function aE(e){return 1-Qt.teinte*Math.min(1,Math.max(0,e))}function Lr(){const e=Nf(),t=sE(Bl(N.heure,{trou:0,defi:N.etats.defi},0,e),e),n=iy(t,iE)/aE(t.nuit);return wt(Ue).map(o=>Math.min(255,Math.round(o*n)))}function mj(e,t){const n=((e+t)/Qt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const xo=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function gj(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function xv(e){const{paliDefi:t,paliDedale:n}=Tt;return e.defi*(t+(n-t)*(e.dedale??0))}const vv=667,cd=375,cE=16,ca=Math.ceil(Math.max(cE,he.trait.long)*he.rouge.couchee*1.3)+4,lE=4,yj=Math.max(cE,he.trait.long*1.5)+4;function bj(e){return 1+he.profondeur*(e-.5)}const xj=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),ay=10,A1=31,io=(()=>{const e=Si(A1),t=Si(A1+2);return Array.from({length:xj},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:bj(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function vj(){const e=io.length,t=Si(A1+1),n=Si(A1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:uE(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function uE(e){return he.coups.tous*60*(.5+e())}const N={defile:0,image:0,heure:Tt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Si(Tt.graine+1),allure:Tt.allureCalme,largeur:vv,hauteur:cd,pouvoirs:{bleu:0,rouge:0},pluie:vj(),couloirs:m_(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function cy(e=Date.now()){const t=e/1e3/Tt.duree;ly=uy!==void 0?uy:Mj()?M1.minuit:null,N.heure=ly??t%1,N.jours=Math.floor(t)%Qt.lunaison}let ly=null,uy;function Zse(e,t=Date.now()){uy=e,cy(t)}function Mj(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function fE(e){const{monte:t,tient:n,retombe:o}=Kr;return e<0?0:e<t?zo(e/t):e<t+n?1:1-zo((e-t-n)/o)}function wj(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:H.active||H.injecting||l.injecting||B5()?1:0,dedale:B5()?1:0}}function Aj(){const e=N.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});N.vols.push({x:N.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function Cj(e,t){const n=N.hauteur,o=xo[e],r=wv(n)[e].pts,s=bE(t+N.defile*o.vit,Av(e,n))/(n/cd);return r[Math.min(r.length-1,Math.round(s/2))].y}function kj(){const e=N,t=Si(Tt.graine+2+l.defisGagnes),n=pn.plan,o=[.7,1,1.4][n],r=e.largeur*pn.depuis,s=Math.ceil((pn.oiseaux-1)/2)*12*o,i=Array.from({length:pn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:Cj(n+1,r-m*pn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(vv*(1-pn.depuis)+40+s),u=Math.round(pn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*pn.cime,duree:u,oiseaux:i}}function Lj(e,t,n){const o=n-t.rang*pn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=zo(r*3),c=pn.serre+(1-pn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(pn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:zo(o/14)*zo((e.duree-o)/10)}}function Ej(){const e=N;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!te()&&(e.feteAttente=pn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!zx()?kj():e.fete&&++e.fete.age>pn.etale+e.fete.duree&&(e.fete=null)}function Sj(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Tt.allureCalme}function Pj(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function dE(e,t){return{lx:e+2*ca,ly:t+lE+yj}}function hE(){const e=Math.min(2,N.largeur*N.hauteur/(vv*cd));return Math.min(io.length,Math.round(he.gouttes*e*(1+PR())))}function Tj(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function fy(e,t){return zo((e-t*he.tour)/(1-he.tour))}function Dj(){const e=N.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:N.largeur+ca+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function pE(e){let t=0;for(const n of N.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function mE(e){const t=he.rideaux.largeur,n=(e+N.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+N.image*7e-4)}function Bj(e,t){let o=0;for(let r=0;r<48;r++)o+=mE(e+(r+.5)/48*t);return o/48}function g2(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function gE(){return Math.min(io.length,Math.ceil(hE()*(1+he.rideaux.part))+ay)}function Rj(e){const t=N,n=t.pluie,o=1/(he.fondu*60),r=Pj();for(const x of["bleu","rouge"])t.pouvoirs[x]+=Math.max(-o,Math.min(o,r[x]-t.pouvoirs[x]));const s=Tj(t.image),i=.55+.45*C8(),a=(px()-K.penteMin)/(K.penteMax-K.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=dE(t.largeur,t.hauteur),d=te();!d&&--n.prochainCoup<=0&&(Dj(),n.prochainCoup=uE(n.alea));for(const x of n.coups)x.x-=x.v;n.coups.length&&(n.coups=n.coups.filter(x=>x.x+2.5*x.w>-ca)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=hE(),p=Bj(-ca,u),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=gE();for(let x=0;x<y;x++){const M=io[x],b=fy(t.pouvoirs.bleu,M.tour),A=fy(t.pouvoirs.rouge,M.tour)*(1-b),w=1-b-A,k=n.x[x]*u-ca,E=n.coups.length?pE(k):0,L=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),S=s+he.ecartPente*.3*M.dp+.9*E,P=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,R=w*L+A*i*T,B=w*(P-S*L)-A*i*c*T,$=w*(1+he.profondeur*(1.2*M.z-.6))+A,q=B+(b*he.bleu.remonte-$*he.emport)*e,F=n.x[x]+q/u,O=n.y[x]+R/f;n.x[x]=F-Math.floor(F),n.y[x]=O-Math.floor(O),n.bleu[x]=b,n.rouge[x]=A,n.couche[x]=R>.01?B/R:0;const U=he.rideaux.part*(mE(n.x[x]*u-ca)-p);n.vis[x]=Math.max(0,Math.min(1,(h*(1+U)+ay/2-x)/ay))}}function Fj(){const e=N;e.image++;const t=1/(Tt.passage*60),n=wj();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=Kr.monte+Kr.tient+Kr.retombe&&(e.coupAge=-1)),e.allure+=(Sj()-e.allure)*Tt.lissage;const o=e.allure*(1-Tt.freinDefi*e.etats.defi);e.defile+=o,e.heure=ly??e.heure+1/(Tt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Qt.lunaison);const r=zx();SR(ad(e.heure),e.largeur,e.defile,r),!te()&&e.alea()<Tt.vols/3600&&!r&&Aj();for(const s of e.vols)s.x-=.35+o*xo[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),Ej(),Rj(o),b_(e.couloirs)}let Rr=null;function Mv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function $4(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Qd=null;function wv(e){if(Qd&&Qd.H===e)return Qd.plans;const t=Si(Tt.graine),n=xo.map((o,r)=>{const s=gj(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Qd={H:e,plans:n},n}const $j=14,Ij=e=>(30+150*(1-Tt.brume))*(e/375),qj=()=>.06+.3*(1-Tt.brume);function _j(e){return 1+Tt.flou*e.flouMul*.5}function Oj(e,t,n){const o=_j(e),r=Mv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])$4(i,a,h,0,n),i.fill();const c=$j,u=Ij(n),f=qj(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])$4(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const x=i.createLinearGradient(p,0,p+m,0);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(.5,`rgba(0,0,0,${g})`),x.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=x,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function Uj(e,t){if(Rr&&Rr.W===e&&Rr.H===t)return Rr;const n=Mv(e,t);if(!n)return null;let o=Rr&&Rr.H===t?Rr.masques:null;if(!o){const r=wv(t);o=[];for(let s=0;s<xo.length;s++){const i=Oj(xo[s],r[s],t);if(!i)return null;o.push(i)}}return Rr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Rr}let jd=null;function yE(e){if(jd&&jd.H===e)return jd.m;const t=e/cd,n=wv(e),o={vit:xo.map(r=>r.vit),periode:xo.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return jd={H:e,m:o},o}function Av(e,t){return xo[e].periode*(t/cd)}const bE=(e,t)=>(e%t+t)%t;function ll(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=Av(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-bE(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Et(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let y2=null;const b2=new WeakMap;function xE(e){if(!b2.has(e)){if(!y2){const t=Mv(160,160);if(!t)return null;const n=Si(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);y2=t[0]}b2.set(e,e.createPattern(y2,"repeat"))}return b2.get(e)??null}const Nj=wt(Mi),Qj=wt(tu);function vE(e,t,n,o){const r=N.pluie,s=gE(),{lx:i,ly:a}=dE(t,n),c=w=>r.x[w]*i-ca,u=w=>r.y[w]*a-lE,f=(w,k,E=1)=>{const L=c(w),S=u(w);e.moveTo(L,S),e.lineTo(L-r.couche[w]*k*E,S-k)},d=d_(),{x:h,y:p}=N.origine,m=w=>!!d?.dedans(c(w)-h,u(w)-p,io[w].l*io[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=Pk();if(y>=1)return;const x=y>0?w=>r.vis[w]*(1-fy(y,io[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<he.plans;w++){const{encre:k,epaisseur:E}=g2(w);e.lineWidth=E,e.strokeStyle=Et(o,k),e.beginPath();for(let L=0;L<s;L++){const S=io[L];S.plan===w&&x(L)===1&&g(L)&&!m(L)&&f(L,S.l*S.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Et(o,k*(1-d.k)),e.beginPath();for(let L=0;L<s;L++){const S=io[L];S.plan===w&&x(L)===1&&g(L)&&m(L)&&f(L,S.l*S.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const k=x(w);if(k<=0||k>=1||!g(w))continue;const E=io[w],{encre:L,epaisseur:S}=g2(E.plan),P=m(w)?1-(d?.k??0):1;P<=0||(e.lineWidth=S,e.strokeStyle=Et(o,L*k*P),e.beginPath(),f(w,E.l*E.kz,P),e.stroke())}if(N.pouvoirs.bleu<=0&&N.pouvoirs.rouge<=0)return;const M=pe(o,Nj,he.pigment),b=pe(o,Qj,he.pigment),A=he.bleu.point;e.strokeStyle=Et(b,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&x(w)===1&&f(w,io[w].l);e.stroke(),e.fillStyle=Et(M,he.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||x(w)!==1)continue;const k=c(w),E=u(w);e.moveTo(k+A,E),e.arc(k,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const k=r.bleu[w],E=r.rouge[w],L=x(w);if(L<=0||k===0&&E===0||(k===1||E===1)&&L===1)continue;const S=io[w],P=g2(S.plan),T=1-k-E,R=pe(pe(o,M,k),b,k<1?E/(1-k):0),B=L*(T*P.encre+k*he.bleu.encre+E*he.rouge.encre),$=S.l*(T*S.kz+E);$>.3&&(e.strokeStyle=Et(R,B),e.lineWidth=T*P.epaisseur+k*.7+E*.9,e.beginPath(),f(w,$),e.stroke()),k>0&&(e.fillStyle=Et(R,B),e.beginPath(),e.arc(c(w),u(w),Math.max(.35,A*k),0,7),e.fill())}}function jj(e,t,n,o){const r=t.k;e.strokeStyle=Et(o),e.lineWidth=1.2*r,e.lineCap="round";const s=N.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function Gj(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=Lj(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Et(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function ME(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/cl));return{sx:e*.72,sy:t*(.42-.22*o+.3*ad(n)),mx:e*.2,my:t*.2}}function zj(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function Vj(){return!!l.dlLab||zx()||l.gcOuverture>=0}function Jj(){const e=te()?0:fE(N.coupAge),t=Bl(N.heure,N.etats,e,Nf());return[...t.bas,...t.encre,255*xv(N.etats),...dO(l,YQ())]}function Wj(e){return e<.7?zo(e/.7):zo((1-e)/.3)}function wE(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function ul(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=wE(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,Et(r,.55*Tt.brume*Wj(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function Hj(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),vE(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function Yj(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=wE(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),ul(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function Xj(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=xo[n],d=N.defile*f.vit,h=pe(r,s,Math.min(1,i*f.prof));if(a){const A=$$(n,o);if(A<=0)return;ll(e,t,n,d,h,0,A),ul(e,f,c,u,r,A);return}const p=yE(u),m=u/Ug,g=F$(n,o,c,u,z_(p,n)*m);if(!g)return;if(g.sec){ll(e,t,n,d,h),ul(e,f,c,u,r);return}const y=ve.monts,x=pe(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=pe(r,s,Math.min(1,i*f.prof*(1+y.perle))),b={i:n,dec:d,per:Av(n,u),crete:A=>G_(p,n,A/m)*m,perle:M,grain:null};ll(e,t,n,d,x,0,1,A=>wO(A,c,u,{...b,grain:xE(A)},g)),ul(e,f,c,u,r,g.brume)}function AE(e,t,n,o,r,s,i,a){const c=N,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:x,soleil:M,contraste:b}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Et(g)),A.addColorStop(1,Et(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=ad(c.heure),{sx:k,sy:E,mx:L,my:S}=ME(n,o,c.heure);if(w<.99&&(e.fillStyle=Et(pe(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(k,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Qt.lueur>0){const T=Qt.lueurPortee*p,R=e.createRadialGradient(L,S,6*p,L,S,T);for(let B=0;B<=8;B++)R.addColorStop(B/8,Et(rf,.55*Qt.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=R,e.fillRect(L-T,S-T,T*2,T*2)}const P=pe(y,x,Math.min(1,b*1.7)*(1-d*.7));return e.fillStyle=Et(pe(P,rf,m)),zj(e,L,S,16*p,mj(c.jours,c.heure)),e.fill(),dg(e,n,o,u,p,1),ll(e,t,1,c.defile*.04,pe(y,x,Math.min(1,b*.35)),o*.7),NR(e,n,o,u,rE(g),a,c.defile,c.image),B8(e,u,p,0,y,c.defile,f),A}const x2=8;function Kj(e,t,n,o,r,s,i){const a=N,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=ad(a.heure),{sx:y,sy:x,mx:M,my:b}=ME(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,k=pe(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),L=pe(pe(f,d,Math.min(1,p*1.7)*(1-r*.7)),rf,c),S=Qt.lueurPortee*m;return{peindre:P=>AE(P,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(P,T)=>{const R=(Math.min(x2-1,Math.floor(Math.max(0,T/n)*x2))+.5)/x2;let B=pe(u,f,R);A>0&&Math.hypot(P-y,T-x)<A&&(B=pe(B,k,E));const $=Math.hypot(P-M,T-b);return c>.01&&Qt.lueur>0&&$<S&&(B=pe(B,rf,.55*Qt.lueur*c*Math.pow(1-$/S,2))),$<16*m&&(B=L),B},astres:{sx:y,sy:x,rs:A,mx:M,my:b,rl:w}}}function Zj(e,t,n){if(t<1||n<1)return;const o=Uj(t,n);if(!o)return;const r=N,s=te(),{trou:i}=r.etats,a=xv(r.etats),c=a/Tt.paliDedale,u=s?0:fE(r.coupAge),f=Nf(),d=Bl(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,x=NO(n,r.defile,()=>yE(n),s),M=OQ()?GQ(t,n,()=>Kj(o,t,n,u?Bl(r.heure,r.etats,0,f):d,c,i,f),s):null,b=gO(e,t,n,r.origine,KQ(M?.pouls??0,s));if(b?.couvre){e.save(),bO(e,b,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-Dt.defi*r.etats.defi),k=DR(w,A),E=M?.peint?WQ(e,t,n,b?.sphere??null)??e.createLinearGradient(0,0,0,n):AE(e,o,t,n,d,{lueurs:k,attenue:w},{ef:c,et:i},f),L=l.gcPhase==="retour"?vs():null;for(let T=0;T<xo.length;T++){const R=xo[T];if(L!==null)Xj(e,o,T,L,m,g,y,s);else if(!x)ll(e,o,T,r.defile*R.vit,pe(m,g,Math.min(1,y*R.prof))),ul(e,R,t,n,m);else if(!x.parti[T]){const $=pe(m,g,Math.min(1,y*R.prof)),{dec:q,opacite:F}=x,O=S4();ll(e,o,T,q[T],$,0,F[T],null,O),O?Yj(e,o,R,m,F[T],O):ul(e,R,t,n,m,F[T])}const B=pe(m,g,Math.min(1,y*(R.prof+.25)));for(const $ of r.vols)$.plan===T&&jj(e,$,n,B);r.fete&&r.fete.plan===T&&Gj(e,r.fete,pe(m,g,Math.min(1,y*(R.prof+.25)*pn.encre))),T===0?(dg(e,t,n,k,A,.35),B8(e,k,A,1,m,r.defile,w)):T===1&&dg(e,t,n,k,A,.12)}const S=y/(1-a)*bn.encre;if(k_(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:xo.map(T=>Et(pe(m,g,Math.min(1,S*T.prof)))),image:r.image}),!s){const T=pe(pe(m,g,Math.min(1,y*1.8)),o1,.5*BR(k)),R=x?S4():null;R?Pk()<1&&Hj(e,o,T,R):vE(e,t,n,T);const B=pe(m,g,Math.min(1,y/(1-a)*1.8));L_(e,r.couloirs,r.origine.x,r.origine.y,$=>Et(B,$))}const P=xE(e);if(P&&(e.fillStyle=P,e.fillRect(0,0,t,n)),b){ej(e,s),ZQ(e,b.sphere,s);const T=Wx(l,s);$O(e,t,n,b.sphere,T),xO(e,b,t,n,Et(g)),IO(e,t,n,b.sphere,T)}if(DQ(e,t,n,s),i>.01){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}if(u*Kr.bords>.005){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(150,30,20,0)"),T.addColorStop(1,`rgba(150,30,20,${(.18*u*Kr.bords).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}L!==null?AO(e,t,n,L,p,m,rf,s):b&&Rk(e,b,t,n),e.restore()}const rf=wt(Ue),De={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function uu(){return HB(l.smokeTimer,l.agite,l.penche)}function eG(e){const t=Math.abs(e),{min:n}=De.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function tG(e){const[t,n]=nR(e);return[t+De.recul,n*(1-De.recul/4)]}function nG(e){const t=uu(),[n,o]=e==="queue"?tG(t.queue):oR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function I4(e,t,n,o,r){const[s,i]=nG(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function oG(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),I4("queue",o.queue,De.vie,De.eventail,n);const r=eG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=De.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(De.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);I4(r.de,o.filPointe,i,a,n)}function Rl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Cv(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function CE(e){const t=De.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function kE(e){return 1-Cv((Rl(e)-CE(e))/De.bascule.fondu)}function LE(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function rG(e){return Cv(LE(e))}function sG(){const e=De.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=CE(n);if(Rl(n)<o)continue;n.defait=!0;const r=n.large??De.eventail,s=e.chance*(r/De.eventail)*(n.dePointe?De.pointe.bouffees:1);if(Math.random()>=s)continue;const i=kv(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:De.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/De.eventail)*Math.max(e.col,EE(n))-i),a:$p*(n.life/n.maxLife)*e.densite,fondu:De.bascule.fondu*n.maxLife,avance:(Rl(n)-o)/De.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function iG(e){return Math.min(1,(e.debut??De.bascule.debut)+(e.avance??0)*De.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function aG(e){return N.pluie.coups.length?pE(e+(N.largeur-l.width)/2):0}function cG(){if(te())return;const e=De.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?iG(n):Rl(n),e.depart),r=aG(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+De.coup.agite*r)*i*o,n.x-=De.coup.etire*r*o,n.bulle){const a=Cv(LE(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function kv(e){const t=e.large??De.eventail,n=e.dePointe?De.pointe.trait:De.trait;return(n+(t-n)*Math.pow(Rl(e),De.courbe))*EE(e)*(1-De.bascule.amincit*(1-kE(e)))}function lG(e,t){const n=De.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function EE(e){const t=De.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(Rl(e),t.depart)*(2*r-1)}function uG(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let x=y.x-g.x,M=y.y-g.y;const b=Math.hypot(x,M);b<1e-6?(x=-1,M=0):(x/=b,M/=b);const A=r[m],w=kv(A)/2;s.push([A.x-M*w,A.y+x*w]),i.push([A.x+M*w,A.y-x*w])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Bt=St;function SE(e,t){const n=Bt;Bt=e;const o=t();return Bt=n,o}function ir(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=ux(e),s=fx(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Bt;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Bt=h/n;const p=t();return l.birdX=f,l.birdY=d,Bt=h,p}function PE(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return Zh(l.birdX,l.birdY,Bt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return Zh(l.birdX,l.birdY,Bt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Bt+n)*(Bt+n)}function TE(){const{birdX:e,birdY:t}=l,n=Bt*.7;return[[e,t],[e-Bt,t],[e+Bt,t],[e,t-Bt],[e,t+Bt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function Lv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ye,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of TE())if(cg(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||cg(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function fG(e){const t=p8(e);for(const[n,o]of TE())if(cg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function Ev(e){return Of(e,l.height).some(([t,n,o,r])=>Zh(l.birdX,l.birdY,Bt,t,n,o-t,r-n))}function q4(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Bt+t)*(Bt+t)}function dG(e,t){return Zh(l.birdX,l.birdY,Bt,e.x-t,(e.y??0)-t,t*2,t*2)}function DE(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??ye;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+$e()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+$e()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function hG(){$i("ramassable");const e=l.width+22;l.relic={x:e,y:DE(e,13),s:13,bob:0,rot:0}}function pG(){$i("ramassable");const e=l.width+22;l.braise={x:e,y:DE(e,11),s:11,bob:0,rot:0}}const dy={taille:15,pousse:2.4};function mG(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<dy.taille}function gG(e){if(!ir(e,()=>PE(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=St+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||ls(e),e.vx0=r*dy.pousse,e.vy0=s*dy.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function yG(){if(l.svPhase==="none"){cx(l)||(l.svTimer--,l.svTimer<=0&&bG());return}l.svT++,l.svPhase==="salve"&&l.svT>=mn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=mn.repit&&(l.svPhase="none",l.svT=0,qf(l,"sv"))}function bG(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,Ka(),Qp()}function xG(){return l.svPhase==="repit"}function vG(e){return Math.max(mn.intervalleMin,Math.round(e/mn.cadence))}function MG(){return Math.max(mn.mecheMin,V8(Yn(mn.pres,mn.loin)))}function wG(e){const t=e<mn.carrees,n=t?e/mn.carrees:(e-mn.carrees)/(1-mn.carrees),o=n<mn.gigognes?"gigogne":n<mn.gigognes+mn.muettes?"muette":"simple";return{carree:t,variante:o}}function AG(e,t,n,o,r=mn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function CG(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const _4={meche:MG,hauteur:(e,t)=>AG(e,CG(),t,l.height-t)};function kG(){$i("decor");const{carree:e,variante:t}=wG($e());e?lh(t,_4):ch(t,_4)}function LG(){l.bouOn=!1,l.bouT=0,l.bouPh=0,yR()}function EG(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=K.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function BE(){Bx()&&EG()}function hy(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function SG(e){return SE(K.r,()=>ir(e,()=>e.t==="gate"?Lv(e):Ev(e)))}function RE(e){const t=e.w??ye,n=G(l.birdX,e.x,e.x+t),o=e.t==="couloir"?Of(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=G(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function Sv(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:PD})}function PG(e){const[t,n]=RE(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},hx(Math.atan2(n-l.birdY,t-l.birdX),.75),O0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function TG(e,t){const n=e.w??ye,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(SC(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function FE(e,t){const[n,o]=RE(e),r=t.length;e.t==="couloir"?Pg(e,t):TG(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(K.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),C3(a.x,a.y??0),C3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;O0(n,o,s,0,1),hx(Math.atan2(o-l.birdY,n-l.birdX),1),mx(n,o,K.trophMur),Sv(K.ptsMur,n,o)}function DG(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||ls(e),e.tnTouche=1,e.vx0=t*K.push,e.vy0=n*K.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*K.r,s=l.birdY+n*K.r,i=!e.bouCompte&&e.bouLife===void 0;hx(Math.atan2(n,t),i?.6:.25),O0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,mx(r,s,K.trophObjet),Sv(K.ptsObjet,r,s))}function BG(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||cs(t)||kr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&SG(t)&&PG(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=K.r+hy(t);r>=s||DG(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function RG(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function FG(){const e=pR().length,t=Math.min(K.popRMax,K.popR0+K.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||cs(o)||kr(o)||!RG(o))continue;if(o.t==="couloir"||o.t==="gate"){SE(t,()=>ir(o,()=>o.t==="gate"?Lv(o):Ev(o)))&&FE(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+hy(o))continue;if(i<t*K.popDetruit){o.dead=!0,O0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(mx(o.x,o.y??0,K.trophObjet),Sv(K.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||ls(o),o.tnTouche=1;const a=1-i/(t+hy(o));o.vx0=r/i*K.push*(.8+.9*a),o.vy0=s/i*K.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,K.popRepit),gx(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;O0(l.birdX+Math.cos(r)*K.r,l.birdY+Math.sin(r)*K.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/K.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function $G(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,gx(.4)):(l.bouPh+=K.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/K.dur),BG(),l.bouT<=0&&(l.bouOn=!1,FG())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=K.fisDur&&FE(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));gR()}function IG(){l.slowWave=Nt.dur,l.slowGraine=Math.random()}function Fl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function C1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Nt,a=l.height,c=Fl(e/i)*Fl((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function $E(e){const{veines:t,veineL:n}=Nt,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function IE(){return Nt.dur-l.slowWave}const qG=new Set(["mote","dislo","bcercle","betoile","batt"]);function qE(e,t,n,o){return Fl((l.width-e)/n)*Fl(t/o)}function _G(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||qG.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of bs(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ye),a=qE(o.x,i,Nt.ecluseAmont,Nt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ye,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=O4(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=ma(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:O4(r,i,c)})}return{ecluses:t,cailloux:n}}function O4(e,t,n){const o=n+Nt.caillouPad;return qE(e,t,o*Nt.caillouAmont,o*Nt.caillouAval)}function py(e,t,n,o,r){return e<t?Fl(1-(t-e)/o):e>n?Fl(1-(e-n)/r):1}function my(e,t,n){const o=Nt;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*py(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*py(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Pv(t,r,n)}}function OG(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Nt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Pv(e,t,n){const o=Nt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-py(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function _E(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Nt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function UG(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Nt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function NG(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Nt,r=UG(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=IE();let p=f;for(let x=0;x<3;x++)p=f-C1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+C1(p,u,h),y=my(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:_E($E(p),m,h)*Pv(u,f+y.y-g,e)})}}function QG(e,t){const{caillouPousse:n,caillouPousseR:o}=Nt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function jG(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=Nt,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=IE();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=$E(g.ligne),x=my(g.ligne+C1(g.ligne,g.hx,m),g.hx,t),M=OG(h*(u+(f-u)*y)*x.vite,p,x.serre),b=M.u;let A=g.hx+b,w=g.x+b;const k=A>l.width;k&&(A-=l.width,w-=l.width);const L=my(g.ligne+C1(g.ligne,A,m),A,t).y-g.hy,S=k?L:Math.max(-2,Math.min(Nt.glisse,L));g.y+=S,g.x=w,g.hx=A,g.hy+=S,g.lum=_E(y,g.ph,m)/M.tasse;const P=g.x-l.birdX,T=g.y-l.birdY,R=P*P+T*T;if(e&&R<d&&R>.01){const B=Math.sqrt(R),$=(1-B/r)*s;g.vx+=P/B*$,g.vy+=T/B*$}e&&QG(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=Pv(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function GG(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=_G();e&&(NG(t),l.slowWave--),jG(e,t)}const OE=Math.PI/180;function Oo(e,t=0,n=1){return e<t?t:e>n?n:e}function U4(e){const t=Oo(e);return t*t*(3-2*t)}function sm(e=Ye.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Wt(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return Oo(1-(o-n)/Math.max(1,r-n))*t.fade}function zG(e){return Ye.loin*Math.pow(Ye.pres/Ye.loin,Oo(e))}function UE(){if(l.apercu)return 0;if(l.tnPhase==="warn")return Ye.pressent*Math.min(1,l.tnWarn/oh);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(Ye.pressent+(1-Ye.pressent)*sm())}function NE(e=!1){return e?UE():l.peur.effroi}function VG(e,t,n=!1){const o=NE(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Wt()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return QE(e,t,a/u,c/u,o)}function QE(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const h0=["Non","!"],k1=.3,jE=5,GE=3.5,zE=Kb,hr=3,N4=56,Q4=20;function gy(e,t,n,o){return e*(t+n+o*k1)+Math.max(0,e-1)*2*o*k1}function JG(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*k1,i:1}),s+=t+n+3*o*k1;return r}function VE(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function j4(e){if(Math.cos(e)<-.9)return!1;const t=zE+VE(e,N4,Q4)+Ye.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=hr+N4/2,s=hr+Q4/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function WG(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Ye.eventail*OE;let c=a;if(!j4(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&j4(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function HG(e=Math.random){const{peur:t}=l;t.effroi+=(UE()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=sm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/zG(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Ye.maxi&&WG(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Ye.duree)}}function YG(e,t,n,o){const r=Oo(e.age/Ye.duree),s=1+Ye.grossit*e.p,i=Ye.corps*s,a=t*s+2*jE,c=i+2*GE,u=1-Math.pow(1-r,3),f=U4(e.age/5),d=zE+VE(e.a,a,c)*f+Ye.elan*e.loin*u;return{x:Oo(e.x+Math.cos(e.a)*d,hr+a/2,n-hr-a/2),y:Oo(e.y+Math.sin(e.a)*d,hr+c/2,o-hr-c/2),l:a,h:c,corps:i,echelle:f*(1+Ye.rebond*Math.sin(Math.PI*Oo(e.age/11))),rot:e.penche*Ye.penche*OE*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-U4((r-.6)/.4))}}function XG(e){return e<=0?0:e<.34?1:e<.67?2:3}function JE(e,t,n,o){const r=Ye.corps+2*GE,s=t-18-r<hr,i=e+12+n>o-hr;return{x:Oo(i?e-12-n/2:e+12+n/2,hr+n/2,o-hr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const KG=jE;function ZG(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=Oo(r-c-5,0,7);if(u<1.5)return null;const f=a?Oo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:Oo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function sf(e,t=0,n=1){return e<t?t:e>n?n:e}function v2(e){const t=sf(e);return t*t*(3-2*t)}function ez(){return l.injecting||l.dlLock?0:sm(_t.portee)}function tz(e){return _t.videLoin*Math.pow(_t.videPres/_t.videLoin,sf(e))}function nz(e){return _t.cadLoin*Math.pow(_t.cadPres/_t.cadLoin,sf(e))}function oz(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Wt()*1.5,r-Kb),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function rz(){return Math.floor(_t.plafond*l.avale.entree)}function sz(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=ez();o>0&&n.entree===0&&(n.entree=l.souffle);const r=rz(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/tz(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=_t.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/nz(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<_t.maxi&&(n.charge=Math.max(0,n.charge-1),oz(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<_t.chute)}function iz(e){const t=sf(e.age/_t.chute),n=Wt()*an.dessin*.7,o=_t.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+_t.tours*2*Math.PI*Math.pow(r,1.2),a=v2(e.age/5)*(1+.3*Math.sin(Math.PI*sf(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=Kb+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:_t.corps*(1+_t.grossit*e.q),echelle:a*(1-.85*v2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-v2((t-.82)/.18)}}function WE(e){return`−${e}`}function az(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-_t.corps,o),texte:WE(t.perdu)}}function Tv(e,t=0,n=1){return e<t?t:e>n?n:e}function HE(){return Wt()*an.dessin*1.3}function cz(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=HE()+jn.plein,o=Math.max(n+1,jn.portee*Wt());return Math.pow(Tv(1-(t-n)/(o-n)),jn.monte)*e.fade}function lz(e){const t=l.happe;t.age++;const n=cz(),o=n>t.e,r=o?jn.tension:jn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-jn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=Tv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const uz=-3;function fz(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-uz,g=h,y=Math.hypot(m,g)||.001,x=p*Math.pow(Math.max(0,(m*t+g*n)/y),jn.partie)*Math.min(1,y/8);let M=o*jn.longueur*x;if(M>0){const w=Math.max(0,r-s-jn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*u)*jn.pince*f*x*(.4+.6*Tv(M/10));return A-=jn.courbe*M*M/28,a||(A+=jn.onde*f*x*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+u*A]}}function dz(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return fz({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:HE(),age:o.age,reduit:t})}const hz=9;function pz(){l.serieAge=0,bI()}function mz(){l.smoke.push({x:l.birdX-hz,y:l.birdY,vx:-1.6,vy:0,life:Pe.vie,maxLife:Pe.vie,r0:Pe.taille,a:Pe.encre,derive:Pe.emporte,gonfle:Pe.taille*Pe.gonfle,porte:!0})}function gz(){const e=l.serieAge;e<0||(e%zm.ecart===0&&mz(),l.serieAge=e+1>(zm.bouffees-1)*zm.ecart?-1:e+1)}function yz(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function bz(e){const t=(e%rn.cadence+rn.cadence)%rn.cadence/rn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function xz(e){return 1+rn.ampleur*bz(e)}const G4=8;function vz(e){const t=[];for(const n of[0,rn.anneau*rn.second]){const o=(e-n)/rn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:G4+(rn.rayon-G4)*r,encre:rn.encre*(1-yz(o)),trait:rn.trait*(1-.6*o)})}return t}const Mz=Math.ceil(rn.anneau*(1+rn.second));function YE(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const z4=8;function wz(e){const t=e/Jn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:z4+(Jn.rayon-z4)*n,encre:Jn.encre*(1-YE(t)),trait:Jn.trait*(1-.6*t)}}function Az(e){return e<0||e>=Jn.rentre?null:YE(e/Jn.rentre)}function Cz(e){return e>=Jn.yeuxApres&&e<Jn.yeuxApres+Jn.yeux}const kz=Math.max(Jn.anneau,Mz,Jn.rentre,Jn.yeuxApres+Jn.yeux);function M2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function XE(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=Vh;if(e<t){const g=M2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*M2(h),a:f*(h<d?1:1-M2((h-d)/(1-d)))}}function Lz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Ez(){if(Lz())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Tc=[];function Sz(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function KE(){const e=l.coeursPerdus;for(;Tc.length>e.length;)Tc.shift()?.remove();for(;Tc.length<e.length;)Tc.push(Sz());e.forEach((t,n)=>{const o=XE(t.age),r=Tc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function Pz(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>Vh.elan&&(t.glisse+=Vh.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>XE(t.age)!==null)}(Tc.length||l.coeursPerdus.length)&&KE()}function Dv(){l.coeursPerdus=[],KE(),aF()}const Tz=8;function ZE(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>Tz,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,x=[];let M=!1;if(r.forme==="rond"){const b=p/2,A=b*b;for(let w=Math.max(0,Math.floor(g-b));w<=Math.min(n-1,Math.ceil(g+b));w++)for(let k=Math.max(0,Math.floor(m-b));k<=Math.min(t-1,Math.ceil(m+b));k++){const E=w*t+k;(k-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,x.push(E))}}else{M=s()<(r.long??.6);const b=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(b/2),k=g-Math.floor(A/2);for(let E=Math.max(0,k);E<Math.min(n,k+A);E++)for(let L=Math.max(0,w);L<Math.min(t,w+b);L++){const S=E*t+L;c(S)&&(a[S]=y,x.push(S))}}u.push(x),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,x=1/0,M=-1/0,b=-1/0;for(const L of h){const S=L%t,P=Math.floor(L/t);m+=S,g+=P,S<y&&(y=S),P<x&&(x=P),S>M&&(M=S),P>b&&(b=P)}const A=h.length||1,w=m/A+.5,k=g/A+.5;let E=0;for(const L of h){const S=Math.hypot(L%t+.5-w,Math.floor(L/t)+.5-k);S>E&&(E=S)}return{pixels:h,cx:w,cy:k,rayon:E+.5,x0:y,y0:x,x1:M,y1:b,long:f[p]??!1}});return{proprio:a,morceaux:d}}function Dz(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const Bz=2;function eS(e,t=1024){const n=Bz,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function Rz(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function yy(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(Rz(e,t,n,o,r)),i.putImageData(a,0,0),s}function tS(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const bh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Fz(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Je.lancer*(1-Math.exp(-r/Je.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=bh(1-o/Je.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(bh(o/.14),bh((1-o)/.45))}}function nS(e){return e*Je.ecart}function $z(e){return nS(Math.max(0,e-1))+Je.effrite+Je.vie[1]}const Iz={cote:40,haut:220,bas:20};function w2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const L1=new Set;function qz(){for(const e of L1)e.boucle.stop(),e.cv.remove();L1.clear()}function _z(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function oS(e,t,n){if(_z())return!1;const o=sL(e,Iz);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let P=0;P<c.length;P++)f.push(u[P]*i+c[P]);const{morceaux:d}=ZE(a,i,o.ch,f,{forme:"rond",petite:Je.petite*s,grande:Je.grande*s},Math.random),h=tS(a,i,f,o);if(!h||!d.length)return!1;const p=eS(d),m=yy(a,i,d,p);if(!m)return!1;const g=[];d.forEach((P,T)=>{const R=P.cx/s,B=P.cy/s,$=Dz(P.cy,o.lignes),q=o.lignes[$],F=q?(q.haut+q.bas)/2/s:B,O=(o.gauche+o.droite)/2/s,U=Math.atan2(B-F,R-O)+(Math.random()-.5)*.8,W=Je.eclat[0]+Math.random()*(Je.eclat[1]-Je.eclat[0]),J=Math.max(1.2,2*P.rayon/s),se=bh((J-Je.petite)/Math.max(.5,Je.grande-Je.petite));g.push({b:{x:R,y:B,d:J,depart:nS($)+Math.random()*Je.effrite,vie:Je.vie[0]+Math.random()*(Je.vie[1]-Je.vie[0]),ex:Math.cos(U)*W,ey:Math.sin(U)*W,vitesse:Je.montee*(.7+.6*se)*(.85+.3*Math.random()),balance:Je.balance*(.5+.5*se)*(.7+.6*Math.random()),rythme:Je.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:P,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=P=>P.pixels.length<s*s,x=yn(w2("--muted"),Je.cerne.gris),M=yn(w2("--bad"),Je.cerne.faux),b=w2("--surface"),A=yn(b,Je.reflet),w=yn(b,0),k=$z(o.lignes.length);let E=0;const L=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:P,m:T,place:R,faux:B}of g){const $=Fz(P,E);if(!$)continue;const q=P.d*$.s/2;if($.encre>0){r.globalAlpha=$.encre;const W=T.x1-T.x0+1,J=T.y1-T.y0+1,se=W/s*$.s,oe=J/s*$.s;r.drawImage(m,R.x,R.y,W,J,$.x+(T.x0/s-P.x)*$.s,$.y+(T.y0/s-P.y)*$.s,se,oe)}if(y(T)||$.cerne<=0)continue;r.globalAlpha=.9*$.cerne;const F=$.x-.36*q,O=$.y-.4*q,U=r.createRadialGradient(F,O,0,F,O,q*.6);U.addColorStop(0,A),U.addColorStop(.6,A),U.addColorStop(1,w),r.fillStyle=U,r.beginPath(),r.arc($.x,$.y,q,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:x,r.lineWidth=.75,r.beginPath(),r.arc($.x,$.y,Math.max(.1,q-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},S={boucle:null,cv:o.cv};return S.boucle=qi({step(){E+=1e3/eo;for(const P of g)P.parti||E<P.b.depart||(P.parti=!0,h.retirer(P.m));return E<k?!0:(S.boucle.stop(),S.cv.remove(),L1.delete(S),!1)},draw:L}),iL(o,n),L(),L1.add(S),S.boucle.start(),!0}let we=null,rS=null,im=0,zs=0,am=!1,E1=1,by=[],xh=0;const sS=560,iS=320,Oz=sS+iS,aS=1e3;function af(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function Uz(e,t){dS(),im=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();rS=o,we=document.createElement("div"),we.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Al(t),s.style.setProperty("--mult-l",`${jz(t)}ch`),we.append(r,s),we.classList.add("descente"),t>1&&we.classList.add("withmult","porte");const i=we;setTimeout(()=>i.classList.remove("descente"),Gh.descente+100),document.body.appendChild(we);const a=we.getBoundingClientRect().width;af(we,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function Nz(){return we}function cS(e,t){we&&(we.classList.add("en-paire"),af(we,e,t))}function Qz(e){if(!we)return;const t=e.getBoundingClientRect();t.width>0&&cS(t.left+t.width/2,t.top)}function jz(e){return Math.max(Al(Math.max(1,e)).length,...RC.map(t=>Al(t).length))}function Gz(e){if(!we)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();we.offsetWidth,af(we,n.left+n.width/2,n.top)}function zz(){return rS}function Vz(){we?.classList.add("withmult")}function lS(e){if(am){E1=e;return}const t=we,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Al(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!cm()&&(n.offsetWidth,n.classList.add("saut"))}const uS=840;function cm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Jz(e){Bv(),we&&(am=!0,by=[setTimeout(()=>Rv(e,!0),Gh.descente+Gh.lecture)])}function Bv(){for(const e of by)clearTimeout(e);by=[],am=!1,E1=1}function Wz(e){fS(e),Bv();const t=we,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(Rv(e),!0)}function Rv(e,t=!1){const n=we,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++xh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(we!==n||r!==xh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),am=!1;const f=E1;E1=1,f>1&&lS(f)};if(cm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(we!==n||r!==xh)return;const f=Math.min(1,(performance.now()-c)/uS),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function Hz(){we?.classList.add("acquis")}function fS(e){im=Math.max(0,Math.floor(e))}const Yz=620;function Xz(e){const t=we,n=t?.querySelector("b");if(!t||!n)return;const o=k6(im,e),r=parseInt(n.textContent??"",10)||0;if(zs&&cancelAnimationFrame(zs),zs=0,cm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),V4(n,{nombre:5,retard:80,teinte:"faux"}),V4(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(we!==t)return;const a=Math.min(1,(performance.now()-s)/Yz),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),zs=a<1?requestAnimationFrame(i):0};zs=requestAnimationFrame(i)}function Kz(e){const t=we?.querySelector("b");t&&(t.textContent=String(e))}const qn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function V4(e,t={}){if(cm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??qn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=qn.min+Math.pow(Math.random(),1.6)*(qn.max-qn.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=qn.eclatMin+Math.random()*(qn.eclatMax-qn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(qn.monteeMin+Math.random()*(qn.monteeMax-qn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*qn.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*qn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+qn.etalement+50)}}function Zz(){if(!we)return;const e=we;we=null,oS(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},aS)}function dS(){zs&&cancelAnimationFrame(zs),zs=0,Bv(),xh++,im=0,we&&(we.remove(),we=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function eV(e){if(!we){e();return}const t=we;we=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,af(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,af(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},iS)},sS)}const lt={setMult:lS,start:Uz,toEl:Gz,origine:zz,showMult:Vz,porterFerveur:Jz,valider:Wz,fondre:Rv,miser:fS,entamer:Xz,acquire:Hz,setValue:Kz,bloc:Nz,placer:cS,suivre:Qz,evaporate:Zz,kill:dS,home:eV};function hS(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function J4(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const pS=e=>Math.min(5,Math.max(1,e));function mS(e){return Ff(Math.round(pS(e.p)))}function gS(e){return e.mode==="ressort"?e.cible:mS(e)}function tV(e,t,n){e.v=t,e.cible=Ff(Math.round(pS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function nV(e,t){e.v=0,e.cible=t,e.mode="ressort"}function lm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const W4=4;function oV(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/W4;for(let i=0;i<W4;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(lm(e,e.cible),!1):!0}function rV(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const sV=1/60;let Ge=hS(),xy=null,p0=!1,cf=!1,vy=1,um=0,My=[],yS=()=>{},Gc=null,A2=0,H4=0,mc=1,Ts=[],pr=0;function Fv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const $v=()=>um*rt.repere,m0=()=>rt.ecart;function iV(e){ie(e),My=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),My.push({el:n,u:t})}}function aV(){const e=D("tiLuCorps");e&&!Fv()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(rt.vibre)}catch{}}function bS(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=l0(e)),n&&(n.textContent=Al(j0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${l0(e)}, mise ${Al(j0(e))}`)}function lf(){const e=$v();for(const n of My){const o=rV(n.u,Ge.p,rt.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/rt.fondu),i=e-o.y*m0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=mS(Ge);t!==vy&&(vy=t,bS(t),aV(),yS(t))}function vh(){xy??=qi({step:()=>oV(Ge,sV,rt.raideur,rt.amorti),draw:lf}),xy.start()}function wy(e){if(tV(Ge,e,rt.elan),Fv()){lm(Ge,Ge.cible),lf();return}vh()}function cV(e,t){const n=e-t.getBoundingClientRect().top,o=rt.rayon,r=Math.max(-1,Math.min(1,($v()-n)/(o*m0())));return Ff(Math.round(Math.min(5,Math.max(1,Ge.p+o*Math.asin(r)))))}function lV(e){e.addEventListener("pointerdown",n=>{if(!(!p0||cf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Gc=n.pointerId,Ge.mode="tire",Ge.v=0,mc=Ge.p,A2=H4=n.clientY,Ts=[{t:n.timeStamp,y:n.clientY}],vh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Gc||Ge.mode!=="tire")return;const o=n.clientY-A2;for(A2=n.clientY,mc+=o*rt.sensibilite/m0(),Ge.p=J4(mc,rt.elastique),Ts.push({t:n.timeStamp,y:n.clientY});Ts.length>2&&n.timeStamp-(Ts[0]?.t??0)>100;)Ts.shift()});const t=n=>{if(n.pointerId!==Gc||(Gc=null,Ge.mode!=="tire"))return;if(Math.abs(n.clientY-H4)<4){nV(Ge,cV(n.clientY,e)),Fv()?(lm(Ge,Ge.cible),lf()):vh();return}const o=Ts[0],r=Ts[Ts.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),wy(s*rt.sensibilite/m0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{p0&&(um=e.clientHeight,xS(),lf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!p0||cf)return;Ge.mode!=="tire"&&(mc=Ge.p),Ge.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;mc-=o*rt.molette/m0(),Ge.p=J4(mc,rt.elastique),vh(),pr&&clearTimeout(pr),pr=setTimeout(()=>{pr=0,wy(0)},130)},{passive:!1})}let Y4=!1;function xS(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${rt.largeur}px`),t("--repere",`${$v()}px`),t("--lu-echelle",String(rt.badge)),t("--cran-echelle",String(rt.cranEchelle)),t("--cran-ms",`${rt.cranMs}ms`),t("--jouer-d",`${rt.bouton}px`),t("--jouer-y",`${um*rt.boutonHaut}px`),t("--jouer-bord",`${rt.boutonBord}px`)}function uV(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(Y4||(Y4=!0,lV(t)),yS=e,um=t.clientHeight,xS(),iV(n),Ge=hS(1),vy=1,cf=!1,p0=!0,bS(1),lf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function fV(){pr&&(clearTimeout(pr),pr=0),Ge.mode==="tire"&&wy(0),cf=!0,Gc=null;const e=gS(Ge);return D("tiRoulette")?.classList.add("valide"),e}function dV(){return gS(Ge)}function hV(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function vS(){p0=!1,cf=!1,Gc=null,pr&&clearTimeout(pr),pr=0,xy?.stop(),lm(Ge,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const le=Hn.vitrail,Ie=ID,Pi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Do=(e,[t,n])=>Pi((e-t)/(n-t)),Vo=e=>{const t=Pi(e);return t*t*(3-2*t)},S1=e=>{const t=Pi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Ay=e=>1-(1-Pi(e))**3;function C2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function pV(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Pi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const la=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function mV(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const X4=(1+Math.sqrt(5))/2,gV=(()=>{const e=[];for(const t of[-1,1])for(const n of[-X4,X4])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),di=e=>gV[e],Iv=(()=>{const e=(r,s)=>{const i=di(r),a=di(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function MS(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Dc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],$o=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],zr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],P1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],wS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],g0=e=>zr(e,1/(Math.hypot(...e)||1));function K4(e,t,n,o){const r=Dc(e,t),s=Math.cos(o),i=Math.sin(o);return $o(t,$o($o(zr(r,s),zr(wS(n,r),i)),zr(n,P1(n,r)*(1-s))))}function Cy(e,t){const[n,o,r]=Iv[e],s=[di(n),di(o),di(r)].map(c=>MS(c,t.a)),i=g0($o($o(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function yV(e,t,n,o,r,s){const i=Ie.petale,[a,c,u]=Iv[e],[f,d,h]=[di(a),di(c),di(u)].map(U=>MS(U,t.a)),p=(U,W)=>{const J=zr($o(U,W),.5);return zr(J,1+(1/Math.hypot(...J)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),x=U=>[t.cx+U[0]*t.r*t.sx,t.cy+U[1]*t.r*t.sy],M=(U,W,J)=>{const se=g0(wS(Dc(W,U),Dc(J,U)));return P1(se,$o($o(U,W),J))<0?zr(se,-1):se},b=Math.floor(la(e+.5)*3)%3,[A,w,k]=b===0?[f,d,h]:b===1?[d,h,f]:[h,f,d],E=g0(Dc(w,A)),L=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*la(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*la(e+.8)));let S=i.angle*o+L;Math.hypot(...K4(k,A,E,.1))<Math.hypot(...k)&&(S=-S);const P=U=>{const W=Dc(U,A),J=Dc(W,zr(E,P1(W,E)));return K4($o(U,zr(J,i.pointe*s+i.effile*o)),A,E,S)},[T,R,B,$,q,F]=[f,d,h,m,g,y].map(P),O=(U,W,J)=>({pts:[x(U),x(W),x(J)],n:M(U,W,J)});return{faces:[O(T,$,F),O($,R,q),O(F,q,B),O($,q,F)],bord:[T,$,R,q,B,F].map(x),bord0:[f,m,d,g,h,y].map(x),n:g0($o($o(f,d),h))}}function AS(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function Z4(e){return 1-(1-Vo(Do(Math.min(e,le.monte[1]),le.monte)))**1.65}function fu(e,t){const n=Z4(t),o=1-n,r=Math.min(t,le.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:le.rayonLache+(e.rayon-le.rayonLache)*S1(Do(t,le.serre)),sx:1,sy:1,a:.03*r+2.4*Z4(r)}}function ew(e,t){if(t<0||t>=le.casse)return null;const n=fu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function tw(e,t){const n=fu(e,t);return[n.cx,n.cy]}const fm=e=>e-le.pose[0];function ky(e){const t=fm(e);if(t<=0)return 0;const n=e-(le.casse-2*Ie.souffle.periode);return Vo(t/Ie.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Ie.souffle.periode))}function bV(e,t){const n=fm(t),o=n<=0?0:Vo(n/Ie.murmure.entree);let r=0,s=0,i=0;for(const a of Ie.murmure.vagues){const c=a.tour*n+a.ph,u=g0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=P1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Ie.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function xV(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function vV(e,t){const n=zh,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function MV(e,t){const n=le.escortes,[o,r]=e.p0,s=vV(n,t),i={...fu(e,le.pose[1]),cx:o,cy:r,r:le.rayonLache},a=c=>{const u=Cy(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return Iv.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:le.pose[0]+(le.pose[1]-le.pose[0])*u/(n-1),col:s[u]}))}function CS(e,t,n,o){const r=fm(o),s=Vo((o-t.arrivee)/12),i=.42+.58*S1(Do(o,le.ferme)),a=Ay((o-t.arrivee)/Ie.nait),c=(Ie.petale.min+(1-Ie.petale.min)*ky(o))*s,u=yV(t.f,n,s,c,r,s),f=u.bord0.reduce((y,x)=>[y[0]+x[0]/6,y[1]+x[1]/6],[0,0]),[d,h,p]=bV(u.n,o),m=1+(Ie.souffle.ampl*ky(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Ie.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Ie.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Vo(r/Ie.chaos.entree)*s;u.faces.forEach((x,M)=>{const b=x.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*la(A))+6.28*la(A+.3))+.4*Math.sin(r*(.11+.05*la(A+.7))+6.28*la(A+.9)),k=Math.max(0,w-Ie.chaos.seuil)/(1-Ie.chaos.seuil)*y*Ie.chaos.ecart,E=[(x.pts[0][0]+x.pts[1][0]+x.pts[2][0])/3,(x.pts[0][1]+x.pts[1][1]+x.pts[2][1])/3];let L=E[0]-f[0],S=E[1]-f[1];(M===3||Math.hypot(L,S)<.5)&&(L=f[0]-n.cx,S=f[1]-n.cy);const P=Math.hypot(L,S)||1,T=L/P*k,R=S/P*k;(b?e.dos:e.devant).push({pts:x.pts.flatMap(B=>{const $=g(B);return[$[0]+T,$[1]+R]}),col:t.col,a:Pi(2*a),dos:b})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function wV(e,t,n){const o={dos:[],devant:[]};if(n>=le.casse||!e.escortes.length)return o;const r=fu(t,n);for(const s of e.escortes)n>=s.arrivee&&CS(o,s,r,n);return o}function AV(e,t,n){const o=le.casse-1,r=fu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=CS(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function CV(e){const t=Ie.feuille;e.t++;const n=Vo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Ie.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function kS(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function kV(e,t){const n=Ie.rond;e.touche&&(e.x-=e.vent*Vo(e.t/45));const o=kS(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],k=o[(A+1)%r];o.push([(w[0]+k[0])/2,(w[1]+k[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,x=i[1]-e.y,M=d*c+g*h,b=d*u+g*p;e.spin+=n.rotation*n.spin*(y*b-x*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function LV(e,t,n,o){const r=fm(n);if(n>=le.casse||r<=10)return;const s=Ie.miette,i=n-(le.casse-2*Ie.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Ie.souffle.periode===Ie.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=fu(t,n),u=1+Ie.souffle.ampl*ky(n),f=e.escortes.filter(d=>n>=d.arrivee&&Cy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Cy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function EV(e,t,n,o,r){Number.isFinite(o)&&LV(e,n,o,r),o===le.casse&&e.escortes.length&&AV(e,n,r);for(const i of e.feuilles)CV(i),e.rond&&kV(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Ie.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function SV(e,t){const n=[];for(const o of e.feuilles){const r=kS(o).flat(),s=pV(o.teinte,o.col,Vo(o.t/20));n.push({pts:r,col:s,a:Pi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:mV(o.x,o.y,o.s,o.rot),col:o.col,a:Pi((t.hauteur-6-o.y)/40)});return n}function PV(e,t,n,o){const r=AS(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<le.casse){if([s.cx,s.cy]=tw(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<le.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<le.monte[0]?[0,0]:[-.3,-.9],s.peur=t<le.monte[0]?.35*Do(t,[0,le.ferme[1]]):0,t>=le.monte[0]&&t<le.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Do(t,[le.monte[0],le.arret[0]]))),t>=le.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=le.elan[0]){const x=S1(Do(t,le.elan));s.th=n.th+C2(n.th,r.thTouche)*x,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),b=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*b],w=[A[0]-M*4*x-b*6*x,A[1]-b*4*x+M*6*x];let k=w;if(t>=le.touche[0]){const E=Ay(Do(t+1,le.touche));k=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=le.touche[1]&&(s.peur=.6*Vo(Do(t,[le.touche[1],le.casse]))),s.q={libre:!0,K:k,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=tw(r,le.casse),f=le.lance[1]-le.casse,d=le.casse+f,h=[u[0],u[1]+Ie.pese/2*f*f],p=x=>r.thTouche+C2(r.thTouche,Math.PI/2)*(1-.88**x),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const x=t-le.casse;m.cx=u[0],m.cy=u[1]+Ie.pese/2*x*x,m.th=p(x),m.sx=1,m.sy=1}else{const x=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),b=Math.max(1,M-a),A=(M-a)*Math.cos(.45*x)*Math.exp(-x/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),k=Math.exp(-x/14);let E=c+k*((w-c)*Math.cos(.24*x)+.22*Math.sin(.24*x));const L=S1(Do(t,le.raccord));E+=(c-E)*L;const S=a+A*(1-L);m.cx=i[0]+S*Math.sin(E),m.cy=i[1]+S*Math.cos(E);const P=Math.PI/2-E;m.th=P+C2(P,p(f))*.65**x;const T=A*(1-L)/b;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<le.lance[1]){const x=Ay(Do(t+1,le.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*x,r.touche[1]+(i[1]-r.touche[1])*x],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Vo(Do(t,le.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Vo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const uf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ct=(e,t,n)=>e+(t-e)*n,mt=e=>{const t=uf(e);return t*t*(3-2*t)},kt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),zc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(mt(e/n),mt((t-e)/n)),nw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,TV=e=>Math.min(nw((e%197+197)%197),nw((e%431+431)%431-14)),dm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function LS(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function ES(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function ow(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Pu=3,Tu=20,T1=3.5,DV=Hn.debut,BV=Hn.arrivee,hs=Hn.vitrail.debut,ff=hs+Hn.vitrail.duree,RV=128,SS=e=>e>=ff?e-(ff-RV):e,qv=e=>e>=hs&&e<ff;function hm(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Fo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:T1,ext:1,extTours:1,ondule:0,ph:0,...t}}function Is(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function df(e,t){if(qv(t))return PV(e,t-hs,df(e,hs-1),df(e,ff));const n=SS(t),o=hm(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=kt(f,0,10);return Is(o,s,d,ct(24,i,mt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Fo(s,{tours:2.5,R:2.6-.5*kt(f,0,12)}),o.peur=.3*(1-mt(f/30)),o.reg=dm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=zc(f,20,6);return Is(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-mt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Fo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=mt(f/14);return Is(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Fo(s,{tours:ct(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*mt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=mt((f-9)/5);return o.q={...Fo([ct(h[0],s[0],p),ct(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Is(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Fo(s,{tours:1.5,extTours:mt(f/6),R:2.4}),o.peur=ct(.9,.2,mt(f/22)),o.reg=[0,-1],o.oG=1-.95*kt(f,26,33),o.oD=1-.95*kt(f,29,36),o}if(n<266+Pu*Tu){const f=n-266,d=Math.floor(f/Tu),h=f%Tu/Tu,p=d%2?1:-1,m=c-4,g=(m-i)/Pu,y=(T1-1.5)/Pu,x=mt(h/.6),M=m-g*(d+x);Is(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const b=kt(h,.6,1);return o.sx=1-.06*b,o.sy=1+.04*b,o.q=Fo(s,{tours:1.5+y*(d+x),R:ct(2.4,2.1,(d+x)/Pu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+Pu*Tu);return Is(o,s,0,i),o.sx=1+.04*kt(u,0,6)-.05*kt(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*kt(u,1,14),o.q=Fo(s),o.reg=[0,0],o}function FV(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=ow(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:DV,v:0,pose:hm(),fumee:[],rnd:o,vitrail:xV(),chemin:null,rndVerre:ow(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Vc(r),r}function $V(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Hn.suitGeste?e.geste:e.geo.centre}function IV(e){let t=0;for(const n of e.inclins)t+=n.a*zc(e.v-n.v0,n.d,10);return t}function PS(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function qV(e){const t=hm(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=TV(n),t.reg=e.regard,e.reduit)return Is(t,r,0,o.tige),t.q=Fo(r,{tours:T1}),t.rieur=e.content||e.reactions.some(g=>_V(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=IV(e),c=o.tige,u=2.1,f=T1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=kt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const x=mt(y/6);c+=2.5*x,t.sx*=1+.06*x}else if(y<28){const x=(y-6)/22;c+=-12*Math.sin(Math.PI*x)+2.5*(1-mt(x*4)),t.sx*=1+.07*Math.sin(Math.PI*x)}else if(y<38){const x=kt(y,28,38);c+=3*x,t.sx*=1+.08*x,t.sy*=1-.05*x}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const x=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*x,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*uf(y/2)),c+=2*kt(y,0,8),t.peur=Math.max(t.peur,.75*uf(y/2)*(1-mt((y-4)/18))),u-=.3*kt(y,2,22);const x=zc(y-22,66,14);a-=.26*x,t.oD=Math.min(t.oD,ct(1,.58,x));const M=y-26;M>=0&&M<50&&(t.doute=.55*zc(M,50,8),t.douteY=2*mt(M/12))}else if(g.type==="penche"&&y<80){const x=zc(y,76,16);a+=.22*x;const M=kt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const x=kt(y,34,42)+kt(y,68,76);c+=3*x,t.sx*=1+.08*x,t.sy*=1-.05*x,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*zc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const x=kt(y,0,26);c+=2*x,t.sy*=1-.04*x,t.oG=Math.min(t.oG,1-.35*x),t.oD=Math.min(t.oD,1-.35*x),a+=.12*(kt(y,34,52)+kt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=mt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=ct(u,1.8,m),f+=.8*m,t.sx=ct(t.sx,.965,m),t.sy=ct(t.sy,1.02,m),t.oG=ct(t.oG,.72,m),t.oD=ct(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<PS(g.type))&&(t.rieur=1),Is(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Fo(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function _V(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function OV(e){const t=hm(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=mt(n/8);return t.cx=ct(r.cx,i[0],a),t.cy=ct(r.cy,i[1],a),t.th=ct(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Fo(s)),t.reg=dm(o[0]-t.cx,o[1]-t.cy),t}if(n<Hn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=mt((n-8)/48),f=LS(i,a,c,o,u),d=ES(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=ct(ct(Math.PI/2,h,mt((n-8)/10)),0,mt((u-.75)/.25));const p=kt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-mt((n-10)/16);return s&&m>0&&(t.q=Fo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Vc(e){if(e.mode==="arrivee"){const t=df(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?OV(e):qV(e)}function hi(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Ly=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Ma(e,t=.3){return(e.rnd()-.5)*2*t}function Mh(e,t,n,o){hi(e,[t.cx+Ma(e,3),t.cy+12],n+Ma(e),o+Ma(e),{vie:20,r0:2.2,a:.32})}function rw(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();hi(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function UV(e,t){if(e.t<hs&&e.t%3===0){const o=Ly(t);hi(e,[o[0],o[1]+Ma(e,1.5)],-.5,0)}if(qv(e.t))return;const n=SS(e.t);n===150&&hi(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Mh(e,t,0,1.3),(n===328||n===332||n===336)&&hi(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function NV(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Mh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?rw(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Mh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Mh(e,t,.2,1),o===76&&rw(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&hi(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function QV(e,t){const n=e.retourU;if(n>=9&&n<13&&hi(e,Ly(t),-1.3*Math.cos(t.th)+Ma(e),-1.3*Math.sin(t.th)+Ma(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Ly(t);hi(e,[o[0],o[1]+Ma(e,1.5)],-.6,0)}}function sw(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-hs:1/0;if(t===0&&!e.vitrail.choisi){const n=df(e.geo,hs-1),o=df(e.geo,ff);e.chemin=AS(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=MV(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||EV(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function jV(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<PS(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=$V(e),o=e.pose,r=n==="joueur"?[0,0]:dm(n[0]-o.cx,n[1]-o.cy);e.regard=[ct(e.regard[0],r[0],.3),ct(e.regard[1],r[1],.3)]}function GV(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-hs;if(t<Hn.vitrail.ferme[1])return null;const n=ew(e.chemin,t);if(!n)return null;const o=ew(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function zV(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&sw(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=BV?(e.mode="vie",e.regard=[0,0],e.pose=Vc(e)):(e.pose=Vc(e),UV(e,e.pose)),sw(e)):e.mode==="vie"?(jV(e),e.pose=Vc(e),NV(e,e.pose)):(e.retourU++,e.retourU>=Hn.retour&&(e.mode="fini"),e.pose=Vc(e),e.mode==="retour"&&QV(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,TS(e)):e.attente--))}function TS(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Vc(e)}function VV(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function DS(e,t){e.geste=t,e.gesteDepuis=e.v}function JV(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Hn.retour-1;o<0?TS(e):e.attente=o}function WV(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ue,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ue,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ue,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function HV(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=V,Ip(e,t.queue),e.fill(),WV(e,t),e.restore()}function YV(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const b=M/h,A=LS(i,u,f,a,b),w=ES(i,u,f,a,Math.min(.999,Math.max(.001,b))),k=dm(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*b)*Math.sin(b*7-o.ph);d.push({x:A[0]+k[0]*E,y:A[1]+k[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let b=1;b<=M;b++){const A=b/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=uf(1-(c-13)/60,.55,1),y=M=>d[M].helice?ct(1.3,2.4,uf((m-1-M)/10)):ct(3,2.4,M/h)*ct(1,g,Math.sin(Math.PI*M/h)),x=(M,b,A)=>{const w=d[M-1],k=d[M];e.strokeStyle=A,e.lineWidth=b,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(k.x,k.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const b=d[M];b.helice&&b.devant||x(M,y(M),V)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const b=`rgb(${Lr().join(",")})`;e.strokeStyle=b,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=V,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&x(A,y(A)+1,b);for(let A=h+1;A<p;A++)d[A].devant&&x(A,y(A),V)}}function XV(e,t){e.fillStyle=Ke;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function KV(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=V,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function k2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Tx(t.col),e.fill(),e.globalAlpha=1}}function ZV(e,t){const n=t.pose;XV(e,t);const o=t.mode==="arrivee"&&qv(t.t)&&t.chemin?wV(t.vitrail,t.chemin,t.t-hs):null;if(o)for(const r of o.dos)k2(e,r);if(YV(e,n,t.geo.K0[1]),HV(e,n),KV(e,n),o)for(const r of o.devant)k2(e,r,F6.devant);for(const r of SV(t.vitrail,t.geo))k2(e,r)}const ei=16,eJ=30,BS=e=>Math.max(ei,Math.min(eJ,Math.floor(e)));let Yt=null,Ct=null,ti=null,Ey=null,Sy=[0,0];function tJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function ld(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function RS(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function nJ(){const e=ld();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function FS(e,t){const n=ld();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function $S(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?FS(t.left+t.width/2,t.top+t.height/2):null}function D1(e){if(!Yt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=FS(e.clientX,e.clientY);t&&DS(Yt,t)}function IS(){if(!Yt)return;const e=$S(document.activeElement);e&&DS(Yt,e)}function oJ(e){Yt&&VV(Yt,e.signal,$S(e.cible))}function rJ(e){if(!Ct||!ti)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=BS(e.top),o=Math.round(e.width+2*ei),r=Math.round(e.height+ei+n),s=`${e.left-ei}px`,i=`${e.top-n}px`;Ct.style.left!==s&&(Ct.style.left=s),Ct.style.top!==i&&(Ct.style.top=i),(Ct.width!==Math.round(o*t)||Ct.height!==Math.round(r*t))&&(Ct.width=Math.round(o*t),Ct.height=Math.round(r*t),Ct.style.width=`${o}px`,Ct.style.height=`${r}px`),ti.setTransform(t,0,0,t,t*ei,t*n)}function sJ(){const e=Yt;if(!e)return;const t=ld();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){du();return}if(ti&&Ct){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};rJ(n);const o=BS(n.top);ti.clearRect(-ei,-o,n.width+2*ei,n.height+ei+o),ZV(ti,e),Px(ti)}}function iJ(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=ld(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const qS=qi({step(){Yt&&(Yt.vitrail.rond=Yt.vitrail.feuilles.length?iJ():null,zV(Yt))},draw:sJ});function aJ(){const e=Yt?GV(Yt):null;return e?{...e,x:e.x-Sy[0],y:e.y-Sy[1]}:null}function cJ(e,t){du();const[n,o]=RS();Sy=[n,o];const{w:r,h:s}=nJ(),i=ru()?Hn.coinTel:Hn.coin,a=ld()?.r.top??125;Yt=FV({F:[e+n,t+o],K0:[i,.75],tige:Hn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:tJ()}),l.spectateur=!0,Ct=document.createElement("canvas"),Ct.className="zspectateur",Ct.setAttribute("aria-hidden","true"),document.body.appendChild(Ct),ti=Ct.getContext("2d"),Ey=H.ecouter(oJ),document.addEventListener("pointerdown",D1,{capture:!0,passive:!0}),document.addEventListener("pointermove",D1,{capture:!0,passive:!0}),document.addEventListener("keydown",IS,{capture:!0}),qS.start()}function lJ(e,t,n){if(!Yt)return;if(!(n>0)){du();return}const[o,r]=RS();JV(Yt,[e+o,t+r],n/1e3*60)}function du(){qS.stop(),Ey?.(),Ey=null,document.removeEventListener("pointerdown",D1,{capture:!0}),document.removeEventListener("pointermove",D1,{capture:!0}),document.removeEventListener("keydown",IS,{capture:!0}),Ct?.remove(),Ct=null,ti=null,Yt=null,l.spectateur=!1}const on=$D;function iw(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const L2=e=>Math.abs(e)<.001?0:e;function E2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=L2(t.bx*on.amorti),t.by=L2(t.by*on.amorti),t.bs=L2(t.bs*on.amorti))}function uJ(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=on.amorti,n.by*=on.amorti,n.bs*=on.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function fJ(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*on.biais*Math.abs(m)*i,f+=h*g*on.biais*Math.abs(m)*i,[u,f]}function dJ(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<on.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+on.epaisseur+o.s*.5;if(a>=c+on.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=fJ(d,h,u,f,a,c),g=iw(o);g.bx+=p*on.prise,g.by+=m*on.prise,g.bs+=G((p*-f+m*u)*on.prise*on.tour*.02,-.08,.08)}if(a<c){const p=Math.min(on.sortieMax,c-a);if(r!==null){const m=iw(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const hf=e=>{const t=G(e,0,1);return t*t*(3-2*t)},Py=e=>1-(1-G(e,0,1))**3;function hJ(e,t){const n=G(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const _S=2.5*un.depassement;function pJ(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(un.etalement*G(o,0,1))}function mJ(e){const t=un.elan*un.trajet/(3+_S),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function gJ(e,t,n){const o=e.arc;if(!o)return;const r=G(t/un.trajet,0,1),s=hJ(r,_S),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Py(r);const u=o.r0+(e.spin??.08)*un.trajet*.6*Py(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*hf((r-.6)/.4)}function OS(e){return 1-hf(e/un.trajet)}function Ty(e){const t=(e+3)/un.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:un.tache*Py(t),pigment:un.pigment*.32*(1-hf(t*.9-.1)),eclat:1-hf(t*1.5)}}const US=e=>e+un.diffusion;function yJ(e,t){const n=un.diffusion*.35;return hf((e-(t-n))/n)}function bJ(e){const t=e/un.bondPas;return t<=0||t>=1?1:1+un.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Ln=[],ta=null,y0=null;function xJ(){const e=new URLSearchParams(location.search).get("defi");return yl.find(t=>t===e)??null}function eie(e){y0=e}function NS(){Ln=[],ta=null,y0=xJ()}function vJ(){$i("sac"),Ln=Vt(yl);const e=Ln[Ln.length-1];if(Ln.length>1&&e===ta){const t=$e()*(Ln.length-1)|0;Ln[Ln.length-1]=Ln[t],Ln[t]=e}}function MJ(){return Ln.length||vJ(),y0?(ta=y0,y0=null,Ln=Ln.filter(e=>e!==ta),ta):(ta=Ln.pop(),ta)}const Dy={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let ro=null,Dn=null,Nn=null,_n=null,qo=null,Zt=null;const QS=1.2,jS=1.4;let B1=2.4,By=0,GS=0,Ry=!1,zS={x:0,y:0};function wJ(){Dn=null}function AJ(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function wh(e,t){return`${$6} ${e}px ${t}`}function Fy(e){try{e.letterSpacing=I6}catch{}}function CJ(e,t,n,o){try{const r=AJ(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,ED));Fy(i),i.font=wh(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*SD);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=wh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Fy(i),i.font=wh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const x=[];for(let b=1;b<d;b+=y)for(let A=1;A<f;A+=y)h[(b*f+A)*4+3]>120&&x.push([A-f/2,b-d/2]);if(!x.length)continue;const M=Math.abs(x.length-o);M<g&&(g=M,p=x,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function VS(){return zh[Math.random()*zh.length|0]}function kJ(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,zS={x:e.x,y:e.y},l.shards=[])}function LJ(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Of(o,e))t.push([r,a,c,o.w??ye]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ye]),t.push([r,s+i/2,s+a,o.w??ye])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:VS()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function EJ(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:G(m,c,n-c),y:G(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??VS()})}}function SJ(){if(!ro)return;const e=G(l.shards.length,170,460),t=CJ(l.injName,ro.w,ro.h,e);if(!t||!t.points.length){l.shards=[];return}B1=Math.max(1.6,t.step*.68),Dn={cx:ro.cx,cy:ro.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{Nn=document.createElement("canvas"),Nn.width=Math.round(t.pw*QS*n),Nn.height=Math.round(t.ph*jS*n),_n=Nn.getContext("2d"),qo=document.createElement("canvas"),qo.width=Nn.width,qo.height=Nn.height,Zt=qo.getContext("2d")}catch{Nn=null,_n=null,qo=null,Zt=null}EJ(l.shards,t.points.length,l.width,l.height,zS);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=ro.cx+m[0],p.ty=ro.cy+m[1],p.keep=!0,p.cf=p.col??V,p.depart=pJ(m[0],c,Math.random()),p.pose=p.depart+un.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-ro.cy,d.x-ro.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}By=u.reduce((f,d)=>Math.max(f,d.pose??0),0),Ry=XS(),GS=US(By)+(Ry?0:un.bondPas)}const S2=new Map;function aw(e,t){const n=`${e}${t?"+":""}`;if(S2.has(n))return S2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return S2.set(n,o),o}function JS(e,t,n,o){Fy(e),e.font=wh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=V,e.fillText(t.txt,n,o)}function PJ(e){if(Dn){if(l.injPhase==="mot"){TJ(e,Dn);return}l.injPhase==="tirage"&&(e.save(),JS(e,Dn,Dn.cx,Dn.cy),e.restore())}}function TJ(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=Ty(n-h.pose);if(p.pigment<=.005)continue;const m=aw(h.cf??V,!1);if(!m)continue;const g=B1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=aw("#000000",!0);if(!Zt||!qo||!_n||!Nn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*QS,i=t.ph*jS,a=t.cx-s/2,c=t.cy-i/2,u=US(By);_n.setTransform(1,0,0,1,0,0),_n.clearRect(0,0,Nn.width,Nn.height),_n.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=B1*Ty(n-h.pose).rayon;p<=0||_n.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=yJ(n,u);f>0&&(_n.globalAlpha=f,_n.fillStyle="#000",_n.fillRect(0,0,s,i),_n.globalAlpha=1),Zt.setTransform(1,0,0,1,0,0),Zt.globalCompositeOperation="source-over",Zt.clearRect(0,0,qo.width,qo.height),Zt.setTransform(r,0,0,r,0,0);const d=Ry?1:bJ(n-u);Zt.translate(s/2,i/2),Zt.scale(d,d),JS(Zt,t,0,0),Zt.globalCompositeOperation="destination-in",Zt.setTransform(1,0,0,1,0,0),Zt.drawImage(Nn,0,0),Zt.globalCompositeOperation="source-over",e.drawImage(qo,a,c,s,i)}function WS(){D("tiScoreSlot")?.classList.remove("on"),vS(),l.tapArm=!1}function DJ(){D("tawInject")?.classList.add("on")}function BJ(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function RJ(){WS();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}ro={cx:r,cy:s,w:n,h:o}}let wa=0,fl=0,pf=!1;const FJ=Gh.attente;function HS(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function $J(e,t,n){return Math.floor(HS(e,t)*j0(n))}function YS(){wa&&clearTimeout(wa),fl&&clearTimeout(fl),wa=0,fl=0}function XS(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function KS(){wa&&clearTimeout(wa),wa=0,!(pf||!l.injecting)&&(pf=!0,D("tiScoreSlot")?.classList.add("on"),Za.onStake(Math.floor(l.souffle),Math.max(1,l.mult),j0(dV())))}function IJ(e){pf&&lt.setMult(j0(e))}function qJ(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(uV(IJ),YS(),pf=!1,l.tapArm=!0,wa=setTimeout(KS,FJ))}function cw(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function _J(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=G((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function lw(e){const t=aJ();t&&dJ(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?OS(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function OJ(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/kD);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=CD&&(l.relic=null,LJ(),cJ(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)cw(n,.994,e,t),E2(n);if(lw(null),l.injT>=LD){RJ();const n=MJ();l.chosenKey=n,l.injName=Dy[n].toUpperCase(),SJ(),WS(),DJ(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){_J(o,n),E2(o);continue}const r=o.depart??0;if(n<r){cw(o,.95,e,t),E2(o);continue}o.arc||mJ(o),gJ(o,n-r,B1),uJ(o,OS(n-r)),o.a=Ty(n-(o.pose??0)).eclat}lw(n),n>=GS&&(l.shards=[],Nn=null,_n=null,qo=null,Zt=null,ro=null,qJ())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<R6),l.injPhase!=="tirage"}function UJ(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=fV();KS(),l.mise=$J(l.souffle,l.mult,e);const t=lt.valider(l.mise),n=l.chosenKey,o=()=>{if(fl=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){fl=setTimeout(o,400);return}Za.onLaunch(n,e)}},r=XS()?0:rt.lancer+(t?uS:0);return r>0?fl=setTimeout(o,r):o(),!0}function ZS(){YS(),vS(),pf=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,ro=null,Dn=null,Nn=null,_n=null,qo=null,Zt=null}function NJ(){const e=D("tawCanvas");if(!Dn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Dn.txt,fs:Dn.fs,fam:Dn.fam,weight:$6,track:I6,x:t.left+Dn.cx,y:t.top+Dn.cy}}catch{return null}}const We={active:!1,dx:0,dy:0,cote:0},mf=Math.PI/180;function e9(e,t){const n=e*mf,o=t*mf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function t9(e,t){const n=t*mf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function n9(e){return{pitch:Math.atan2(e.y,e.z)/mf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/mf}}function $y(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Iy(e){const t=(Math.abs(e)-sa.mort)/sa.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),sa.courbe)}function QJ(e,t){let n=Iy($y(e.roll,t.roll)),o=Iy($y(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function o9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function r9(){return(Math.round(o9())%360+360)%360}const $l=new Map;let uw=null,na=[],fw=0;function s9(){$l.clear(),na=[],We.dx=0,We.dy=0,We.cote=0}function jJ(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function Ah(e){D("taw")?.classList.toggle("prise",e)}function GJ(e,t,n=performance.now()){if(e===null||t===null)return;const o=r9(),r=n9(t9(e9(e,t),o));o!==uw&&(uw=o,na=[],We.dx=0,We.dy=0,We.cote=0,Ah(!1));let s=$l.get(o);if(!s){if(na.length||(fw=n,Ah(!0)),na.push(r),n-fw<sa.prise){dw();return}s=jJ(na),$l.set(o,s),na=[],Ah(!1)}const i=QJ(r,s);We.dx+=(i.dx-We.dx)*sa.lissage,We.dy+=(i.dy-We.dy)*sa.lissage,We.cote+=(Iy($y(r.roll,s.roll))-We.cote)*sa.lissage,Math.abs(We.dx)<.02&&(We.dx=0),Math.abs(We.dy)<.02&&(We.dy=0),Math.abs(We.cote)<.02&&(We.cote=0),dw()}function dw(){We.active||(We.active=!0,D("taw")?.classList.add("tilt"))}let hw=!1,pw=!1,Gi=null;const R1=new Set;function mw(){pw||(pw=!0,window.addEventListener("deviceorientation",zJ))}function zJ(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(R1.size){const n=n9(t9(e9(e.beta,e.gamma),o9()));for(const o of R1)o(n,t)}GJ(e.beta,e.gamma,t)}function F1(){if(Gi)return Gi;if(typeof matchMedia!="function"||!matchMedia(_f).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(mw(),Gi=Promise.resolve(!0),Gi):(Gi=t.call(e).then(n=>(n==="granted"&&mw(),n==="granted")).catch(()=>(Gi=null,!1)),Gi)}function i9(e){return R1.add(e),()=>R1.delete(e)}function VJ(e){$l.clear(),$l.set(r9(),{...e}),na=[],Ah(!1)}function a9(){return $l.size>0}function JJ(){if(hw||(hw=!0,!matchMedia(_f).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){F1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||F1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Sn={u:!1,d:!1,l:!1,r:!1},Pn={active:!1,dx:0,dy:0};function WJ(){let e=0,t=0,n=0;const o=Sn.l||Sn.r||Sn.u||Sn.d;return Pn.active?(e=Pn.dx,t=Pn.dy,n=e):o||!We.active?(Sn.l&&(e-=1),Sn.r&&(e+=1),Sn.u&&(t-=1),Sn.d&&(t+=1),n=e):(e=We.dx,t=We.dy,n=We.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function pm(){Sn.u=!1,Sn.d=!1,Sn.l=!1,Sn.r=!1,Pn.active=!1,Pn.dx=0,Pn.dy=0}function gw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let yw=!1;function HJ(e){yw||(yw=!0,or(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return BE(),t.preventDefault(),!0;const n=gw(t);return n?(Sn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=gw(t);n&&(Sn[n]=!1)}),Hb(pm),JJ(),XJ(),YJ(e),KJ(e))}function YJ(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function XJ(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(Pn.dx=0,Pn.dy=0):(Pn.dx=u/d,Pn.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}Pn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,Pn.active=!1,Pn.dx=0,Pn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function KJ(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():BE()})}function gc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:R8()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(Ez(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,zf(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:Ep})),l.lives<=0?(Za.onDeath(),!0):!1)}function ZJ(){const e=Math.floor(l.souffle);l.souffle=0,Ou(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:Ep}),l.mult>1&&(l.mult=1,zf(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,Za.onDeath()}function eW(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*GB(_0())*f8(l.width)*V$(),l.targetGap=G(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function tW(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*wl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function nW(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*wl(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<sn+s?(a=2*(sn+s)-a,r<0&&(r=-r)):a>t-sn-s&&(a=2*(t-sn-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||cs(u)||kr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??ye;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=G(i,d[0],d[2]),p=G(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let x,M;if(y>1e-4){const A=Math.sqrt(y);x=m/A,M=g/A;const w=s-A;i+=x*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,k=a-d[1],E=d[3]-a,L=Math.min(A,w,k,E);L===A?(x=-1,M=0,i=d[0]-s):L===w?(x=1,M=0,i=d[2]+s):L===k?(x=0,M=-1,a=d[1]-s):(x=0,M=1,a=d[3]+s)}const b=o*x+r*M;b<0&&(o-=2*b*x,r-=2*b*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&W8(e)}const qs={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function oW(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*qs.ecart+0,y:l.birdY+t*qs.ecart+o,vx:e*qs.elan,vy:t*qs.elan,life:qs.vie,maxLife:qs.vie,r0:2,a:.26,glycine:n})}function bw(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=WJ();t_(e,t,n);const r=!l.apercu&&!l.dlLock&&(!ia()||Sg())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const b=e/n,A=t/n,w=ai*(l.injecting?.45:1)*Math.min(1,n),k=b<0?QB(l.currentSpeed*l.slowMul):1,E=l.birdX,L=l.birdY;l.birdX=G(l.birdX+b*w*k,Te,l.width-Te),l.birdY=G(l.birdY+A*w,sn+Te,l.height-sn-Te),s=(l.birdX-E)/(ai*k),i=(l.birdY-L)/ai}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=YB(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=KB();r&&l.smokeTimer%qs.tous===0&&s<-.35&&oW(1,0,c),cG(),sG();for(const b of l.smoke)b.vx===void 0?b.x-=De.derive:(b.x+=b.vx-(b.derive??qs.derive),b.y+=b.vy??0,b.vx*=.9,b.vy=(b.vy??0)*.9),b.life--;l.smoke=l.smoke.filter(b=>b.life>0),oG(r,i,c),GG(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/Zb),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!vl("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/RD)),!l.injecting&&!l.dlLock&&!vl("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/FD)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?s0.relique:l.slowActive?s0.ralenti:1;if(l.frein=JB(l.frein,u),l.slowMul=l.frein*l.bouVit,eW(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting){if(eI(),tI(ZJ))return!1;yG(),mQ(),EQ(o)}jp(),OC();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const b=G((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(dD-1)*b*l.tn.fade}const d=f*l.bouVit*UB(l.width,l.height)*(l.apercu?MD:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),rI();const h=l.progress+NB(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*vD),g=!l.injecting&&!ax(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!l4());g&&!Kh(l)&&BC.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=AD&&(hG(),l.relicTimer=B6)),y&&l.mult<eg&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(pG(),l.braiseTimer=yD)),l.spawnTimer<=0&&(!l.injecting&&EF()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!xG()&&!ia()&&!l4()&&(l.svPhase==="salve"?kG():TF()),l.spawnTimer=l.svPhase==="salve"?vG(m):m));for(const b of l.obs)if(b.pvx=b.x,b.pvy=b.t==="couloir"||b.t==="gate"?b.cy??0:b.y??0,b.ar&&!b.tnFree)tW(b);else if(b.bouncy)nW(b);else if(b.libre){const A=(b.plaqT??0)>0?l.tnScroll:wl(b.x);b.x+=((b.vx0??0)-l.currentSpeed*A)*l.slowMul,b.y=(b.y??0)+(b.vy0??0)*l.slowMul,b.vx0=(b.vx0??0)*.988,b.vy0=(b.vy0??0)*.988,b.tnR=(b.tnR??0)+(b.om??0)*l.slowMul,b.om=(b.om??0)*.995,b.t==="dislo"&&(b.rotA=(b.rotA??0)+(b.omA??0)*l.slowMul,b.rotB=(b.rotB??0)+(b.omB??0)*l.slowMul)}else{let A=-l.currentSpeed*(b.t==="couloir"?l.tnScroll:wl(b.x)),w=0;b.vx0&&(A+=b.vx0,b.vx0*=.93,Math.abs(b.vx0)<.05&&(b.vx0=0)),b.vy0&&(w=b.vy0,b.vy0*=.93,Math.abs(b.vy0)<.05&&(b.vy0=0)),b.x+=A*l.slowMul,b.y=(b.y??0)+w*l.slowMul}if(xF(),oI(),nI(),$G(),z$()&&mN(),l.obs=l.obs.filter(b=>b.dead?!1:b.ar&&!b.tnFree?b.phase!=="done":b.x>-80&&b.x<l.width+80),!l.injecting&&!ia()){for(const b of l.obs)if(!(b.dead||b.inerte||cs(b)||kr(b))){if(b.t==="gate"){if(ir(b,()=>Lv(b))&&gc())return!1;const A=b.cy??0,w=b.gap??0,k=b.w??ye;if((b.flash??0)>0&&(b.flash=(b.flash??0)-1),!b.scored&&b.x+k/2<=l.birdX)if(b.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>A-w/2&&l.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;l.progress+=E,l.souffle+=E,b.flash=16,l.floats.push({x:b.x+k/2,y:A,t:`+${E}`,life:42,col:Pa}),b.series&&(b.series.ok>=0&&b.series.ok++,b.sLast&&b.series.ok===b.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:b.x+k/2,y:A-22,t:"+50",life:60,col:Pa}),pz()))}else b.series&&(b.series.ok=-1)}else if(b.t==="batt"){if(ir(b,()=>fG(b))&&gc())return!1}else if(b.t==="couloir"){if(ir(b,()=>Ev(b))&&gc())return!1;!b.passe&&b.x+(b.w??ye)<=l.birdX&&(b.passe=!0,l.couloirsPassed++)}else if(b.t==="bomb"){if(b.life=(b.life??0)+1,ir(b,()=>q4(b,7))&&gc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const A=[4,3,4];ug(b).map((k,E)=>[(A[E]??4)*Math.cos(k),(A[E]??4)*Math.sin(k)]).forEach((k,E)=>{b.nested&&E===1?l.obs.push({t:"bomb",x:b.x,y:b.y??0,life:0,fuse:N3(b.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,...t1("bomb")}):l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0})})}}else if(b.t==="bombsq"){if(b.life=(b.life??0)+1,ir(b,()=>dG(b,8))&&gc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const A=[8.5,6,8.5];ug(b).map((k,E)=>[(A[E]??8.5)*Math.cos(k),(A[E]??8.5)*Math.sin(k)]).forEach((k,E)=>{if(b.nested&&E===1){l.obs.push({t:"bombsq",x:b.x,y:b.y??0,life:0,fuse:N3(b.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97,...t1("bombsq")});return}l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97})})}}else if(b.t==="heart"){if(b.rare&&(b.battu=(b.battu??0)+1),ir(b,()=>q4(b,(b.s??0)*.5))){b.dead=!0;const A=l.lives<(b.rare?lx:fo);A&&l.lives++,l.apercu||(l.cueillette={x:b.x,y:b.y??0,s:b.s??0,age:0,...b.rare?{rare:!0}:{}},A&&yI())}}else if(mG(b))gG(b);else if(ir(b,()=>PE(b))&&gc())return!1}}for(const b of l.floats)b.y-=.6,b.life--;l.floats=l.floats.filter(b=>b.life>0),Pz(),iF(),l.cueillette&&++l.cueillette.age>=kz&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!ia()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:x}=l;if(x&&!l.injecting){const b=l.currentSpeed*l.slowMul*l.tnScroll;if(x.x-=b,x.bob+=.11,x.rot+=.03,x.x<-30)l.braise=null;else if(fv()&&UN(x,b)||x.noir)NN(x)&&(l.braise=null);else if(xg(x))x.trem=(x.trem??0)+1,x.rot+=yr.vrille*x.trem/Math.max(1,yr.tremble),x.trem>=yr.tremble&&PC();else{const A=l.birdX-x.x,w=l.birdY-x.y,k=St+x.s*.7;A*A+w*w<k*k&&(l.braise=null,l.mult=Math.min(eg,l.mult+1),zf(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:vi}))}}else x&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(xg(M))M.trem=(M.trem??0)+1,M.trem>=Tr.tremble&&TC();else{const b=l.birdX-M.x,A=l.birdY-M.y,w=St+M.s*.7;b*b+A*A<w*w&&l.dlPhase==="none"&&!Oi()&&!Kh(l)&&Za.onRelicCaptured()}return RF(),CI(),ON(),gz(),HG(),sz(te()),lz(te()),UI(),Mq(),OJ()}let xw=null,oa=null,vw=!1;function Mw(e,t){t!==vw&&(vw=t,e?.classList.toggle("plie",t))}function rW(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==xw&&(xw=e,oa=e.getContext("2d")),!oa)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return oa.setTransform(s,0,0,s,0,0),oa.clearRect(0,0,o.width,o.height),oa.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function _s(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function _v(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function ww(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function qy(e,t,n,o){if(o<=n||e.length<2)return[];const r=[ww(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(ww(e,t,o)),r}function ar(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function sW(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=_v(e);return qy(e,r,0,r[r.length-1]*t)}function Aw(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function Cw(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:ar([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function iW(e,t,n,o,r,s,i){const a=Math.min(o+ze,t.boite.x1+r),c=Yf(e),u=[];for(let k=s;k<a;k+=3)u.push(k);for(const k of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])k+r>s&&k+r<a&&u.push(k+r);u.push(a),u.sort((k,E)=>k-E);const f=e.xBouche+r,d=G(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,x=-1;for(const k of u){const E=k-r;if(k>=f||E>=e.xBouche){y=m.length,x=g.length,m.push(...Cw(h,r,d),...Aw(h,r,a).slice(1)),g.push(...Cw(p,r,d),...Aw(p,r,a).slice(1));break}k>f-d||(m.push([k,Wf(e,n,E)]),g.push([k,Hf(e,n,E)]))}const M=e.xPente-c+r,b=k=>k>=Wp?k:0,A=b(G(M-s,0,i)),w=b(G(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:x<0?g.length:x}}function aW(e,t,n,o,r,s,i){const a=u=>ZC(t,u[0]-r,u[1]),c=t.grille?void 0:u=>$q(t,u[0]-r,u[1]);return Aq(cW(iW(e,t,n,o,r,s,i)),Wp,!0,void 0,a,c)}function cW(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...ar(i,[0,-1],[1,0],o),...s(t,e.nH),...ar(a,[1,0],[0,1],r),...ar(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...ar(c,[-1,0],[0,-1],o),ar(i,[0,-1],[1,0],o)[0]]}function lW(e,t,n){const o=-ze,r=e+ze,s=-ze,i=t+ze,a=Math.max(0,n-ze),c=[[o,t/2],...ar([o,s],[0,-1],[1,0],a),...ar([r,s],[1,0],[0,1],a),[r,t/2]],u=_v(c),f=u[u.length-1];return c.push(...ar([r,i],[0,1],[-1,0],a),...ar([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+ze-a+Math.PI*a/2}}function uW(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=lW(t,n,o),c=_v(s),u=c[c.length-1],f=(1-r)*a,d=[qy(s,c,f,i-f),qy(s,c,i+f,u-f)];for(const h of d)_s(e,h)}function fW(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),Mw(t,!1);return}e.style.display="block";const r=rW(e,t);if(!r||!oa)return;Mw(t,!0);const s=oa,{width:i,height:a}=l;s.strokeStyle=V,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=Xf(),h=o.ploie,p=Math.max(0,r.rayon-ze);if(c==="arrivee"){const m=te(),g=Math.min(l.dlXG,n.xBouche+l.dlS);_s(s,aW(n,o,a,i,l.dlS,g,p));const y=m?1:Kf(n);for(const x of o.murs){const M=sk(y,x.rang);M<=.001||(s.globalAlpha=m?M:1,_s(s,sW(x.base,m?1:M).map(([b,A])=>[b+l.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of p1(o,d,f))_s(s,m);for(const m of o.murs)_s(s,qa(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)_s(s,YC(g));const m=ne.sortie;kw(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...p1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[qa(g.base,g.graine,d,f,h,10),g.graine])];if(u-ne.effondre<dW)for(const[g,y]of m)_s(s,c9(g,y));l.lives>0&&u>=lr.recadre&&kw(s,i,a,r.rayon,(u-lr.recadre)/(lr.recadreFin-lr.recadre));return}}const dW=120;function kw(e,t,n,o,r){const s=Zo(r/.45),i=Zo((r-.4)/.45),a=Math.max(0,o-ze);if(i<=0&&s>0){const c=(t/2+ze-a)*s;for(const u of[-ze,n+ze])_s(e,[[t/2-c,u],[t/2+c,u]])}i>0&&uW(e,t,n,o,i)}function c9(e,t){const n=Math.max(0,l.dlT-ne.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function hW(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){gW(e,t);return}let[o,r]=Ia(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=te()||!m?1:G(Kf(m)*1.5,0,1)}else n==="porte"?i=Zo((l.dlT/ne.porte-.35)/.65):n==="effondre"&&([o,r]=c9([[o,r]],.5)[0]);if(s<=.01)return;const a=ya(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?V:Ue,p=h===V?Ue:V;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ue,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=V,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const pW=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function mW(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=Ke,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function gW(e,t){const n=l.dlT,o=ne.sortie,r=te(),s=ok(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*Zo(n/30):.7;mW(e,s.x,s.y,s.r,s.tourne,f,V,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...yW(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:ya(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=G(i.k,0,1),e.fillStyle=V,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=ya(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=ya(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=Ke;for(const d of pW){const h=f+2+d.v*(1-(1-G(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=Ke,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function yW(e){const[t,n]=Ia(e,e.sortie);return{x:t,y:n}}const bW=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function xW(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=V,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=V,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=Ke;const i=a=>r[a];for(const[a,c,u]of bW){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const _y=lr,Oy=Ys,Cn=(e,t)=>e[t];function vW(e,t){return ci.large*(1-t*(1-G((1-e)/.2,.35,1)))}const Gd=new Float32Array(To),zd=new Float32Array(To);function MW(e,t,n){const o=t.t;if(o>=Oy.retraitFin)return;const r=Cn(t.qx,0),s=Cn(t.qy,0),i=Cn(t.qx,To-1),a=Cn(t.qy,To-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<_y.accroche?1:yt((o-Oy.lache)/8);for(let p=0;p<To;p++){const m=p/(To-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Gd[p]=Cn(t.qx,p)+u*g,zd[p]=Cn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(To-1,p+1),x=Cn(Gd,y)-Cn(Gd,g),M=Cn(zd,y)-Cn(zd,g),b=Math.hypot(x,M)||1,A=m*vW(p/(To-1),d)/2;return[Cn(Gd,p)-M/b*A,Cn(zd,p)+x/b*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<To;p++)e.lineTo(...h(p,1));for(let p=To-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function wW(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function l9(e,t,n,o){if(t.t<_y.accroche||t.t>=Oy.mue+_y.efface)return;e.save(),e.globalAlpha*=1-JR(t.t);const r=Cn(t.qx,0)-t.vuX,s=Cn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])wW(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,ci.large,o);e.restore()}function AW(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,MW(e,t,n),l9(e,t,!1,n),e.restore())}function CW(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,l9(e,t,!0,n),e.restore())}function kW(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:Fe(11,o,1,0),v:Fe(11,o,2,0),allume:Fe(11,o,3,0),depart:Fe(11,o,4,0),phase:Fe(11,o,5,0)*Math.PI*2,taille:Fe(11,o,6,0)}))}function P2(e,t,n,o,r,s,i=O6.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),u=1/(1+i*c);return{x:r+(e-r)*u,y:s+(t-s)*u,s:u}}let Ch=null;function LW(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=Hx({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),u=t*wi.interligne;o.width=c+4,o.height=Math.ceil(u*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+u*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*wi.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/u))));return{etoiles:kW(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+u*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function EW(e,t){const n=Math.round(t.h*wi.corps),o=`${e}|${n}`;return Ch?.cle!==o&&(Ch={cle:o,texte:LW(e,n)}),Ch.texte}let $1=[];function SW(){return $1}const Vd=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},yc=8;function PW(e,t,n,o,r){if($1=[],!n)return;const s=O6,i=wi,a=te(),c=t.age*_,u=n.repondu>=0?n.repondu*_:1/0;if(c>=u+s.disperse)return;const f=EW(n.etape,r);if(!f.etoiles.length)return;const{demi:d,corps:h}=f,p=Hx(n),m=Math.min(r.x+r.w*s.cote,r.x+r.w-d-12),g=r.y+r.h*s.hauteur,y=tc(o),x=p.map((w,k)=>rU(n,k,t.age,a)),M=Array.from({length:yc},()=>new Path2D),b=Array.from({length:yc},()=>new Path2D);f.etoiles.forEach((w,k)=>{const E=x[f.ligne[k]];if(E<=0)return;let L=a?E:Vd((E-w.allume*.75)/.25),S=0;if(c>=u){const W=s.disperse*(1-s.ecart);S=a?0:Vd((c-u-w.depart*s.disperse*s.ecart)/W),L*=a?1-(c-u)/s.disperse:1-S}if(L<=.01)return;const P=P2(m+w.tx,g+w.ty,m,d,y.cx,y.cy,i.fuite),T=r.x+w.u*r.w,R=r.y+w.v*r.h,B=P.x+(T-P.x)*S+Math.sin(S*Math.PI)*(w.v-.5)*40,$=P.y+(R-P.y)*S,q=.85+.15*Math.sin(c*5+w.phase),F=s.eclat.r*P.s*(1-.4*S),O=Math.min(yc-1,Math.floor(q*L*yc));if(O<=0)return;b[O].moveTo(B+F,$),b[O].arc(B,$,F,0,Math.PI*2);const U=s.eclat.halo*P.s;M[O].moveTo(B+U,$),M[O].arc(B,$,U,0,Math.PI*2)});const A=Ze.etoiles[0];for(let w=1;w<yc;w++){const k=(w+.5)/yc;e.fillStyle=`rgba(${A},${(k*s.eclat.force).toFixed(3)})`,e.fill(M[w]),e.fillStyle=`rgba(${A},${k.toFixed(3)})`,e.fill(b[w])}p.forEach((w,k)=>{if(!w.reponse)return;const E=x[k];if(E<=0)return;const L=f.lignes[k],S=P2(m+L.g-i.ecart*h,g+L.y,m,d,y.cx,y.cy,i.fuite),P=P2(m+L.d,g+L.y,m,d,y.cx,y.cy,i.fuite),T=n.mode!==null&&(w.reponse===n.mode||w.reponse==="meme"&&n.etape==="meme");let R=E,B=1;if(c>=u){const oe=(c-u)/s.disperse;T?(B=1+1.2*Math.sin(Math.min(1,oe*2)*Math.PI*.5),R*=1-Vd((oe-.4)/.6)):R*=1-Vd(oe*3)}const $=a?1:1+.12*Math.sin(c*Math.PI*2*i.etoile.bat+k),q=Math.max(2.5,i.etoile.r*h*S.s)*$*B,F=Math.max(8,i.etoile.halo*h*S.s)*$*B,O=eU(w.reponse,n.precedent);R>.01&&TW(e,S.x,S.y,q,F,O,R);const U=h*i.interligne*Math.min(S.s,P.s),W=i.cible,J=Math.min(S.x-F,P.x)-W,se=Math.max(P.x,S.x+F)+W;$1.push({reponse:w.reponse,texte:w.texte,x:S.x,y:S.y,r:q,boite:{x:J,y:(S.y+P.y)/2-U/2,w:se-J,h:U},ouverte:E>=1&&!n.mode})})}function TW(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r);a.addColorStop(0,`rgba(${s},${(.75*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.3*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(${s},${(.8*i).toFixed(3)})`,e.lineWidth=Math.max(.8,o*.25),e.lineCap="round",e.beginPath(),e.moveTo(t-r*.9,n),e.lineTo(t+r*.9,n),e.moveTo(t,n-r*.9),e.lineTo(t,n+r*.9),e.stroke(),e.fillStyle=`rgba(${Ze.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function DW(){Ch=null,$1=[]}const Lw=Math.PI*2;function Ew(e,t,n,o,r,s,i,a=1,c=1,u=1){const f=t.pts[n],d=t.sols[n],h=Yk(t,n,i),p=Math.max(2,Math.round(f.length*s)),m=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",s>=1&&c>.002){e.strokeStyle=V,e.beginPath(),f.forEach((A,w)=>{const[k,E]=h(A,d);w?e.lineTo(k,E):e.moveTo(k,E)}),e.globalAlpha=m*.2*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let A=0;A<f.length;A+=4){const w=f[A];if(w.z-d<.4)continue;const[k,E]=h(w,d),[L,S]=h(w,w.z);e.moveTo(k,E),e.lineTo(L,S)}e.globalAlpha=m*.3*c,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let A=0;A<p;A++){const[w,k]=h(f[A],f[A].z);A?e.lineTo(w,k):e.moveTo(w,k)}e.globalAlpha=m*.14*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=m*a,e.lineWidth=r*u,e.stroke();const[g,y]=h(f[0],f[0].z);e.globalAlpha=m*c,e.beginPath(),e.arc(g,y,r*1.6,0,Lw),e.fillStyle=Ue,e.fill(),e.lineWidth=1.3,e.stroke();const x=f[p-1],[M,b]=h(x,x.z);e.globalAlpha=m*a,e.beginPath(),e.arc(M,b,r*1.2,0,Lw),e.fillStyle=o,e.fill(),e.globalAlpha=m}function BW(e,t,n){const o=e.pts[t],r=o[o.length-1];return Yk(e,t,n)(r,r.z)}function Uy(e,t,n,o,r=!1,s=null){if(o<=0)return;const i=t.grand>=0?[t.grand]:t.pts.map((c,u)=>u),a=e.globalAlpha;for(const c of i){const u=Kx(t,c,n),f=AU(t,c),d=s?s(c,u):0;if(d>=1)continue;const h=d>0?Math.pow(1-d,1.6):1,p=d>0?(1-d)*(1-d):1,m=d>0?1+(ve.page.bavure-1)*d:1;e.save(),e.beginPath(),e.rect(u.boite.x,u.boite.y,u.boite.w,u.boite.h),e.clip(),e.globalAlpha=a*o*f.alpha,Ew(e,t,c,f.faux?Ep:V,f.tenu?2.4:2,1,u,h,p,m),c===t.iVrai&&eL(t)&&(e.globalAlpha=a*o,Ew(e,t,c,q6,3,wU(t,r),u,h,p,m)),e.restore()}e.globalAlpha=a}const RW=8,FW=350,$W=.0015,IW=16,Sw="Quel tunnel as-tu parcouru ?",Pw="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",qW="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",_W="Juste, c’était celui-là.",OW="Non : c’était celui en vert.",UW="Non, ce n’était pas celui-là.";function Ds(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function NW(e){const t=Ds("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Ds("div","tc-tete"),o=Ds("button","btn btn-retour tc-retour","Retour");o.type="button";const r=Ds("div","tc-textes"),s=Ds("p","tc-question",Sw),i=Ds("p","tc-aide",Pw);r.append(s,i);const a=Ds("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const c=[];for(let p=0;p<6;p++){const m=Ds("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),c.push(m),t.append(m)}e.append(t);let u=null;c.forEach((p,m)=>p.addEventListener("click",()=>{u&&Zx(u,m)})),a.addEventListener("click",()=>{u&&Kk(u)}),o.addEventListener("click",()=>{u&&u.grand>=0&&Zk(u,u.grand)});const f=new WeakMap,d=(p,m,g)=>{f.get(p)!==m&&(f.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,x=""){u=p,d(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),d(n,String(y),()=>h(n,y));const M=p.verdict>=0,b=cu(p);d(s,M?String(b):"question",()=>{s.textContent=M?b?_W:p.cache?UW:OW:Sw,s.classList.toggle("juste",M&&b),s.classList.toggle("faux",M&&!b)});const A=M?x:p.grand>=0?qW:Pw;d(i,A,()=>{i.textContent=A});const w=!M&&p.grand>=0;d(o,String(w),()=>h(o,w));const k=Xk(p);d(a,`${M},${k}`,()=>{h(a,!M),a.disabled=!k}),c.forEach((E,L)=>{const P=L<p.pts.length&&(p.grand<0||p.grand===L)?Kx(p,L,m):null,T=P?P.cx-m.x-IW/2:0,R=P?P.caseY-m.y:0,B=p.coche===L,$=M&&L===p.choisi&&!b,q=M&&L!==p.choisi;d(E,`${!!P},${T},${R},${B},${M},${$},${q}`,()=>{h(E,!!P),P&&(E.style.transform=`translate(${T}px, ${R}px)`),E.setAttribute("aria-checked",String(B)),E.disabled=M,E.classList.toggle("faux",$),E.classList.toggle("pale",q)})})},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,ie(t),t.remove()}}}function QW(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},c=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},u=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:c(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[x,M]=a(p),b=Z5(m,g,x,M),A=b>=0&&mU(m,g,x,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:b,surCase:A},b>=0&&e4(m,b)},f=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){bU(m,r.i,r.z0*c()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>RW&&(s.glisse=!0),s.glisse&&(gU(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},d=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){Zx(g,m.i);return}const x=performance.now();i&&x-i.t<FW&&i.i===m.i?(Zk(g,m.i),i=null):i={t:x,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[x,M]=a(p),b=Z5(m,g,x,M);b<0||(e4(m,b),yU(m,b,Math.exp(-p.deltaY*$W)))};return e.addEventListener("pointerdown",u),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("wheel",h)}}const u9=.05;function I1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of TL){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+u9;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function f9(e,t,n,o,r=u9,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=DL[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-Zs/2)*o-r,c+(d.v-Zs/2)*o-r,Zs*o+2*r,Zs*o+2*r)}}e.clip()}function jW(e,t,n,o,r){if(t.echelle<=.01)return;const s=nm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>ba){e.beginPath();for(const c of DL[n])c.h<=r||e.rect(t.x+(c.u-Zs/2)*s-.1,t.y+(c.v-Zs/2)*s-.1,Zs*s+.2,Zs*s+.2);e.clip()}e.fillStyle=Ue,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=V,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=V,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function d9(e,t,n,o,r,s,i,a=!1){const c=SN(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=V,e.fill(),e.globalAlpha*=st.lisereA,e.lineWidth=st.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let kh=null;function GW(e,t,n){const o=`${e.x}|${e.y}|${n}`;return kh?.cle!==o&&(kh={cle:o,ch:TN(e,t)}),kh.ch}id(()=>{kh=null});let lo=null,Jc=null,Ny=null,qr=null,b0=null;const Ti=(e,t)=>({x:0,y:0,w:e,h:t});function h9(){const e={rogne:W0(),rayonMax:1/0,zephyr:!0,lueur:1};return l.gcT<AN&&!te()?{...e,balle:zW}:e}function zW(e,t,n,o,r){const s=l.gcT,i=o/us;d9(e,s,t,n,i,l.height,Ue);const a=Hg(s);if(!(a>=K0)){if(a<=ba){r();return}e.save(),I1(e,a,t,n,i),r(),e.restore()}}let kn=null;function VW(){const e=D("cassureFond"),t=N.largeur,n=N.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!kn||kn.canvas!==e){const s=e.getContext("2d");if(!s)return null;kn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(kn.l!==t||kn.h!==n||kn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),kn.l=t,kn.h=n,kn.dpr=o);const{ctx:r}=kn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function p9(){kn&&(kn.canvas.width=0,kn.canvas.height=0,kn=null)}function JW(e,t){const n=l.gcTube,o=l.gcPhase,r=te(),s=Gx(n,l.gcEssais,l.gcT,r),i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&s<1;if(!n||!i){p9();return}const a=VW();if(!a)return;if(a.translate(N.origine.x,N.origine.y),o==="effondrement"||o==="entree"){HW(a,e,t);return}const c=a.globalAlpha;a.globalAlpha=c*iO(l.gcEssais,l.gcT,r),PW(a,n,l.gcQuestion,Ti(e,t),W0()),Ng(a,n,Ti(e,t),h9()),a.globalAlpha=c,WW(a,()=>eO(a,n,W0(),Ue,s))}id(p9);function WW(e,t){const n=e.globalCompositeOperation;e.globalCompositeOperation="source-atop",t(),e.globalCompositeOperation=n}function HW(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=Ti(t,n),i=e.globalAlpha;if(te()){const T=Ko(r).entree;if(T<=0)return;e.globalAlpha=i*T,Ng(e,o,s,h9()),e.globalAlpha=i;return}const a=vC(r);if(a<YW)return;const c=El(r,!1),u=El(Math.max(xs,r-DO),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=tc(s),d=c.r/Fk(),h=W0(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const x=(T,R)=>[f.cx+(T-c.x)/d,f.cy+(R-c.y)/d],[M,b]=x(p,m),[A,w]=x(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Ng(e,o,s,{rogne:{x:M,y:b,w:A-M,h:w-b},rayonMax:u.r/d*(1+XW),zephyr:!1,lueur:Gk(r)}),e.restore();const k=h.x-u.x,E=h.x+h.w-u.x,L=h.y-u.y,S=h.y+h.h-u.y;Math.max(Math.hypot(k,L),Math.hypot(E,L),Math.hypot(k,S),Math.hypot(E,S))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const YW=.01,XW=.05;function KW(e){const t=D("lavisFond")?.clientHeight||l.height;return s1(e,t).y-N.origine.y}function ZW(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=vs();if(te()){Uy(e,o,Ti(t,n),Eg(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=N.origine.y;Uy(e,o,Ti(t,n),1,!1,(c,u)=>I$(r,a+u.caseY,i,o.verdict>=0&&c===o.iVrai))}function eH(e,t){const n=l.gcChoix;if(!n)return null;const o=Kx(n,n.iVrai,Ti(e,t)),[r,s]=BW(n,n.iVrai,o);return{x:r,y:s}}let Ji={masque:"",stick:"",bandeau:""};function tH(e,t,n){if(l.gcPhase!=="retour")return;const o=vs(),r=te(),s=l.gcChoix,i=D("tawCanvas");if(lo&&s&&i){const u=KW(o),f=ve.page.masque,d=r?Eg(o)<=0:u-f>=n;lo.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},d?0:r?Math.round(Eg(o)*100)/100:1,!1);const h=r||d||u<=0?"":`linear-gradient(to bottom, transparent ${(u-f).toFixed(1)}px, #000 ${u.toFixed(1)}px)`;h!==Ji.masque&&(Ji.masque=h,lo.racine.style.maskImage=h,lo.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==Ji.bandeau&&(Ji.bandeau=a,_C((u,f)=>N$(u,f,o,r)));const c=(r?o>=CC.main?1:0:Q$(o)).toFixed(2);if(c!==Ji.stick){Ji.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function nH(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=Ti(t,n),s=l.gcChoix,i=te();if(sH(),rH(aO(l.gcEssais,l.gcT,i)),!s)return lo?.cacher(),!0;const a=dU(o,i);Uy(e,s,r,a,i);const c=D("tawCanvas");return c&&iH(c).poser(s,{x:c.offsetLeft,y:c.offsetTop,w:t,h:n},a,Lh(),oH(s)),!0}function oH(e){const t=l.gcEssais;return!t||e.verdict<0?"":cu(e)?cO(t):lO(t)}function rH(e){if(!qr&&e.alpha<=0)return;if(!qr){const o=D("tawStage");if(!o)return;const r=document.createElement("p");r.className="tube-essai",r.setAttribute("role","status"),o.append(r),qr={p:r,ecrit:""}}const t=Math.round(e.alpha*100)/100,n=`${e.texte}|${t}`;n!==qr.ecrit&&(qr.ecrit=n,qr.p.textContent=t>0?e.texte:"",qr.p.style.opacity=String(t))}function sH(){const e=l.gcQuestion,t=SW(),n=D("tawCanvas");if(!e||!n||!t.length&&!Jc)return;if(!Jc){const u=document.createElement("div");u.className="tube-question",u.setAttribute("role","group"),(n.parentElement??document.body).append(u),Jc={racine:u,boutons:new Map,ecrit:""}}const o=Jc,r=l.phase==="play"&&l.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(u=>`${u.reponse}:${Math.round(u.boite.x)},${Math.round(u.boite.y)},${Math.round(u.boite.w)},${Math.round(u.boite.h)},${u.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",Hx(e)[0].texte);const c=new Set;for(const u of t){c.add(u.reponse);let f=o.boutons.get(u.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=u.reponse;f.addEventListener("click",h=>{h.stopPropagation(),zL(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",u.texte),f.disabled=!(r&&u.ouverte),Object.assign(f.style,{left:`${Math.round(s+u.boite.x)}px`,top:`${Math.round(i+u.boite.y)}px`,width:`${Math.round(u.boite.w)}px`,height:`${Math.round(u.boite.h)}px`})}for(const[u,f]of o.boutons)c.has(u)||(f.remove(),o.boutons.delete(u))}function iH(e){return lo||(lo=NW(e.parentElement??document.body),Ny=QW(e,()=>({ch:l.gcChoix,b:Ti(l.width,l.height),ouvert:Lh()})),b0=t=>{const n=l.gcChoix;if(!(!n||!Lh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")xU(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||vU(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",b0,!0),lo.racine.addEventListener("click",t=>{Lh()||(t.preventDefault(),t.stopPropagation())},!0),lo)}function Lh(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&hU(l.gcTube)}function aH(){lo?.retirer(),lo=null,Jc?.racine.remove(),Jc=null,qr?.p.remove(),qr=null,DW(),Ny?.(),Ny=null,b0&&window.removeEventListener("keydown",b0,!0),b0=null}function cH(){aH(),Ji={masque:"",stick:"",bandeau:""}}id(cH);let v,Eh=null;function Eo(e){return Eh??e}function lH(e){v=e}let Tw=!1,Dw=!1;function uH(e,t){if(e===Tw&&t===Dw)return;Tw=e,Dw=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function q1(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function fH(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;q1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;q1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function m9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function g9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);m9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function y9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);m9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Qy(e,t){v.fillStyle=e;for(let n=0;n<4;n++)g9(t,n);v.fillStyle=rd(e,.35);for(let n=0;n<4;n++)y9(t,n)}function dH(e,t,n){v.fillStyle=e,g9(t,n),v.fillStyle=rd(e,.35),y9(t,n)}function b9(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function hH(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function jy(e,t){if(e.muet)return;const n=ug(e),o=(.3+.7*G((e.life??0)/Math.max(1,e.fuse??1),0,1))*dl;v.save(),v.globalAlpha=o,v.strokeStyle=V,v.fillStyle=V,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*hH(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;v.beginPath(),v.moveTo(c,u),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Jd(e){return e==="mote"?Ta:vi}function pH(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Sp/2)}function x9(e,t,n,o,r,s=Pp.lavis){bL(v,e,t,n,o,r,s)}function v9(e){const{couleur:t,alpha:n}=uh(e*Tr.terniT,nu);return{couleur:t,alpha:n,queue:rd(t,ci.encre),alphaQueue:n*ci.opacite}}function mH(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=v9(e.terni);AW(v,e,t,n)}function gH(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=v9(e.terni);CW(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,x9(0,0,e.largeur,t,e.a*n),v.restore())}function Gy(e){const t=e.y??0;if(e.t==="bomb"){const o=nd(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=od(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function yH(e){const t=e.gc,n=av(e),o=l.gcT,r=e.x-t.x0,s=fi(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Pa:Eo(Ke):Eo(V),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&Bw(a.poly,r,s);v.fill();for(let a=i?Aa:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||M9(vN(u))!==a||(c||v.beginPath(),Bw(u.poly,r,s),c++);c&&(v.globalAlpha=n*a/Aa,v.fill())}v.globalAlpha=n,dl=n*EL(e),(e.t==="bomb"||e.t==="bombsq")&&dl>0&&jy(e,Gy(e)),dl=1,v.globalAlpha=1}const Aa=8;function M9(e){return Math.max(0,Math.min(Aa,Math.round(e*Aa)))}function Bw(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let dl=1,Gu=1;function zy(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Pa:Eo(Ke);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ye;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Qy(gn(Jd("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:uh(e.terni,gn(vi),yr),o=n?n.couleur:gn(Jd("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:uh(e.terni,gn(vi),yr),o=n?n.couleur:gn(Jd("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?dH(o,s,e.branche):Qy(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:gn(Jd("mote")),alpha:1}:uh(e.terni,gn(Ta)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=Sp,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=Eo(Ke);const n=p8(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=Eo(V);for(const{cote:n,rect:o}of bs(e,l.height)){const[r,s,i,a]=o,c=mL(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=Eo(V),v.strokeStyle=Eo(V),v.lineWidth=2;const n=nd(e);v.beginPath(),v.arc(e.x,t,n,0,7),x1(e)?v.stroke():v.fill(),jy(e,Gy(e));return}if(e.t==="bombsq"){v.fillStyle=Eo(V),v.strokeStyle=Eo(V),v.lineWidth=2;const n=od(e);q1(e.x-n,t-n,n*2,n*2,3),x1(e)?v.stroke():v.fill(),jy(e,Gy(e));return}if(e.t==="heart"){const n=e.rare?Ta:nu,o=e.rare&&!te()?xz(e.battu??0):1,r=(e.s??0)*iv*o;x9(e.x,t,r,n,1,Pp.cueilli),e.rare&&(v.globalAlpha=.75*Gu,v.strokeStyle=rd(n,.35),v.lineWidth=.8,v.beginPath(),yL(v,e.x,t,r+rn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=Eo(V),v.strokeStyle=Eo(V),v.lineWidth=2,fH(e)}function bH(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function Rw(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*bH(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}v.closePath()}const Fw=new WeakMap;function xH(e){const t=Wt()*an.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*an.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=V;const i=t*mD+Lx()*an.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(Fw.get(e)??0)+1;Fw.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,Rw(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,Rw(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function $w(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ue,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=V,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=V,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function w9(e,t,n=1){$w(2,-5,e,t,n),$w(2,5,e,t,n)}function vH(){v.strokeStyle=Ue,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function Iw(e,t,n,o,r,s,i,a,c,u,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=V,v.lineWidth=1,v.lineJoin="round",v.fillStyle=Y0(Ue,Ye.papier),q1(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=ZG(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ue,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=Ov(r),v.fillStyle=V,v.textAlign="left",v.textBaseline="middle";const x=v.measureText(h0[0]).width,M=v.measureText(h0[1]).width,b=-gy(s,x,M,r)/2;for(const A of JG(s,x,M,r))v.fillText(h0[A.i],b+A.x,.5);v.restore()}function Ov(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function MH(){if(l.apercu)return;const{bulles:e}=l.peur,t=te(),n=t?XG(sm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=Ov(Ye.corps);const o=v.measureText(h0[0]).width,r=v.measureText(h0[1]).width;if(t){const s=gy(n,o,r,Ye.corps)+2*KG,i=JE(l.birdX,l.birdY,s,l.width);Iw(i.x,i.y,s,i.h,Ye.corps,n,0,1,1,i.tx,i.ty)}else{const s=gy(1,o,r,Ye.corps);for(const i of e){const a=YG(i,s,l.width,l.height);Iw(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function qw(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=Ov(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ue,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=V,v.fillText(e,0,.5),v.restore()}function wH(){if(!l.apercu){if(te()){const e=az(JE(l.birdX,l.birdY,0,l.width).h);e&&qw(e.texte,e.x,e.y,_t.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=iz(e);qw(WE(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function AH(){const e=l.cueillette;if(!e||te())return;const t=Az(e.age);t!==null&&zy({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ta:nu,o=wz(e.age);for(const r of e.rare?vz(e.age):o?[o]:[])v.strokeStyle=Y0(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(l.birdX,l.birdY,r.r,0,7),v.stroke()}const bc=[2,80,87],Sh=[40,171,186],CH=[74,145,159],gf=()=>Gp(CH),Vy=[1,99,111],_w=[24,102,113],A9=[15,109,122],kH=[171,211,235],LH=[3,79,88],xn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,EH=18;function cn(e,t){const n=1/(ws()||1),o=Math.min(255,(bc[0]+(Sh[0]-bc[0])*e)*n),r=Math.min(255,(bc[1]+(Sh[1]-bc[1])*e)*n),s=Math.min(255,(bc[2]+(Sh[2]-bc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function Uv(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function ni(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?uR(u,r,s):[0,0],h=e*(1+t*(.5+.5*Uv(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function _1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function oi(e,t=!0){const n=e.length,o=_1(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=_1(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function Ow(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=G((.5+.5*Uv(u-n*1.7,t*1.4))*o,0,1),d=_1(e,a===0?i-1:a-1,a),h=_1(e,a,c),p=e[a];v.strokeStyle=cn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let T2=null;function SH(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function PH(){if(l.bouOn){const e=l.bouPh,t=K.r,n=K.dur-l.bouT-(te()?0:K.ondeImplo),o=G(n/EH,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=K.endWin){const b=l.bouT/K.endWin,A=3+Math.round(b*15),w=.92-.62*(1-b)*(1-b);r*=Math.floor(l.bouT/A)%2===0?1:w,i=.18+.82*b*b,a=(1-b)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,u);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,xn(gf(),0)),h.addColorStop(.66,xn(gf(),(.06*r).toFixed(3))),h.addColorStop(.88,xn(Vy,(.18*r).toFixed(3))),h.addColorStop(1,xn(Vy,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=ni(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=cn(.06,.2*r),oi(y),oi(ni(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const x=ni(t*p,.3+a,e*.85+.6,m,g,f),M=ni(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=cn(.22,.42*r),oi(x),oi(M,!1),v.fill("evenodd"),Ow(x,e*.85,m,i,r,1.1),Ow(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let b=0;b<22;b++){const A=b/22*6.2832+m*.8,w=.5+.5*Uv(A,e*.7+b*.13),k=(.86+.04*Math.sin(e*.9+b))*t,E=k+(.1+.12*w)*t,L=.16*Math.sin(e*.6+b*1.7),S=G(w*i,0,1);v.strokeStyle=cn(S,(.1+.3*S)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*k,Math.sin(A)*k);const P=A+L,T=(k+E)/2;v.quadraticCurveTo(Math.cos(P)*T,Math.sin(P)*T,Math.cos(A+L*.4)*E,Math.sin(A+L*.4)*E),v.stroke()}T2??=SH();for(const b of T2){b.a+=b.v*(1+.4*Math.sin(e*.5+b.ph));const A=b.r+.07*Math.sin(e*1.3+b.ph*2),w=G((A-.76)/.4,0,1)*i;v.fillStyle=cn(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(b.a)*A*t,Math.sin(b.a)*A*t,b.s,0,7),v.fill()}v.restore()}else T2=null;_H(),UH(),NH(),jH()}function TH(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!te()?.85+.15*Math.sin(l.bouPh*1.6):1;v.fillStyle=xn(gf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,xn(_w,0)),r.addColorStop(1,xn(_w,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const DH={bleue:Mi,rouge:tu};function BH(){if(!te())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=Y0(gn(DH[e.cote]),Number((at.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function RH(){if(!l.bouOn||l.bouFond<.02)return null;const e=v.createRadialGradient(l.birdX,l.birdY,K.r*.8,l.birdX,l.birdY,K.chaleurR);return e.addColorStop(0,xn(Sh,.95)),e.addColorStop(.25,xn(gf(),.8)),e.addColorStop(.6,xn(Vy,.35)),e.addColorStop(1,xn(A9,0)),e}function FH(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function $H(e){const t=K.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ye;return Math.abs(G(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function IH(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function qH(e){const t=e.bouFis;if(!t)return;const n=G((t.t+1)/K.fisDur,0,1),o=e.w??ye,r=IH(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of bs(e,l.height)){const[i,a,c,u]=s;v.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=G(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=cn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function _H(){if(l.bouOnde<0||!l.bouOn||te())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=K.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",l.bouOnde<K.ondeImplo){const a=l.bouOnde/K.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(oi(ni(f,.08,s*.9,s*.3)),v.strokeStyle=cn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,xn(kH,(.85*d).toFixed(3))),h.addColorStop(.5,xn(gf(),(.45*d).toFixed(3))),h.addColorStop(1,xn(A9,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(l.bouOnde-K.ondeImplo)/K.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;oi(ni(u,.1,s*.9,s*.3)),v.fillStyle=cn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=cn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);oi(ni(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=cn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function OH(e,t){if(e===0){b9(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function UH(){if(l.bouTroph.length){v.save();for(const e of l.bouTroph){const t=e.lache?G(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),OH(e.forme,e.s),v.globalAlpha=t,v.fillStyle=V,v.fill(),v.fillStyle=cn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function NH(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){const t=G(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=cn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=Ke):(v.globalAlpha=1,v.fillStyle=cn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function QH(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?xn(LH,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function jH(){if(l.bouPop<0)return;const e=l.bouPop/w8,t=1-(1-e)*(1-e)*(1-e),n=K.r+(l.bouPopR*1.05-K.r)*t;v.save(),v.translate(l.bouPopX,l.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=cn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),oi(ni(n,.2,l.bouPop*.2,l.bouPop*.05)),v.strokeStyle=cn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function GH(){const{braise:e}=l;if(!e)return;v.save();const t=gn(vi);v.fillStyle=t;const n=e.noir?[]:Mx(e,yr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!te()?X8(e.trem,yr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=IL(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{qL(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}Qy(t,e.s),v.restore()}function zH(){const{relic:e}=l;if(!e)return;v.save();const t=gn(Ta);if(!l.injecting){v.fillStyle=t;for(const r of Mx(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!te()?X8(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=pH(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=Sp,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function VH(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=gn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=gn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function JH(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function WH(){if(l.shards.length){v.save();for(const e of l.shards){let t=G(e.s/6,.25,1);if(e.a!==void 0&&(t*=G(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of JH(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?Tx(e.col):V,v.fill(),v.restore()}}v.restore()}}function HH(){if(l.pulses.length){v.save(),v.strokeStyle=V,v.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/R6;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(l.width/2,l.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function YH(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=G(G(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let D2=!1;function XH(){v.globalAlpha=1;for(const e of uG(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>b8(i.glycine??0,i.life/i.maxLife*kE(i)*x8($p,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function KH(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=a$(l.gcT);if(t<=.01)return;const n=Ml(Lr(),as()),o=Ne.lisere.largeur;for(let r=Aa;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||cs(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?M9(av(a)):Aa)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&x1(a))!==s)){for(const u of ZU(a,l.height))if(!(u.length<6)){i||v.beginPath(),v.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)v.lineTo(u[f],u[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Ne.lisere.force*t*r/Aa,v.lineWidth=s?sv+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function C9(e){if(l.apercu||l.spectateur)return;if(v.globalAlpha=l.injPhase==="blink"?e?1:.2:1,v.fillStyle=V,v.strokeStyle=V,v.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){v.globalAlpha=1;return}if(ZH()||tY()){v.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!D2){D2=!0,v.save(),v.translate(l.birdX,l.birdY),v.scale(t,t),v.translate(-l.birdX,-l.birdY),C9(e),v.restore(),D2=!1;return}const n=Gq();if(l.dlBoule>0||n>0){lY(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const b=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/b)%2===1}const r=l.rebuildT>0?1-l.rebuildT/T6:1;if(l.rebuildT>0){v.save(),v.fillStyle=V;for(let b=0;b<11;b++){const A=b*.5712+r*.9,w=(1-r)*(30+b*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const k=2.2+b*7%5*.5;v.save(),v.translate(l.birdX+Math.cos(A)*w,l.birdY+Math.sin(A)*w),v.rotate(A+r*3),b9(0,0,k),v.fill(),v.restore()}v.restore()}v.save(),v.translate(l.birdX,l.birdY);const s=uu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),l.rebuildT>0){const b=r-1,w=.55+.45*(1+2.70158*b*b*b+1.70158*b*b);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=te(),a=l.gcPhase==="montee"?k9(l.gcT,i):0,c=l.gcPhase==="montee"?Nv(l.gcT,i):0,u=l.gcPremier,f=l.gcT-_e.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?b=>(u.noirZephyr.get(b)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(b,A)=>(u.noirYeux.get(100*b+A)??1/0)<=f:void 0,g=a>ba||d;g&&(v.save(),I1(v,a,0,0,1,h));const y=dz(s.rot,i);y?(v.beginPath(),rR(s.queue).forEach((b,A)=>{const[w,k]=y(b);A?v.lineTo(w,k):v.moveTo(w,k)}),v.closePath()):Ip(v,s.queue),o?v.stroke():v.fill();const x=l.gcPhase==="montee"&&i?pC(l.gcT):0;if(x>.004&&!o){const b=v.globalAlpha;v.globalAlpha=b*x,v.lineWidth=Ux,v.strokeStyle=Ml(Lr(),as()),v.stroke(),v.globalAlpha=b,v.strokeStyle=V,v.lineWidth=1.5}g&&v.restore();const M=c>ba||p;if(M){v.save();const b=l.gcPhase==="montee"?Q0(l.gcT):0;f9(v,c,lv(b),nm(b),void 0,m)}if(l.stunTimer>0)v.strokeStyle=V,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{l.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const b=l.cueillette!==null&&Cz(l.cueillette.age),A=l.gcPhase==="montee",w=A?Q0(l.gcT):NE(i);if(b)vH();else if(w>.01){const k=A?L9(El(l.gcT,i),l.birdX,l.birdY,1,w):VG(...v1(l.lookX,l.lookY),i),E=y?(L,S)=>{const[P,T]=y([L,S],jn.yeux);return[P-L,T-S]}:void 0;Uf(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:Ye.yeux),k,E)}else{const[k,E]=v1(l.lookX,l.lookY);w9(k,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function k9(e,t){return e<Xa?Hg(Math.max(0,e-_e.relais),t):Hg(e,t)}function Nv(e,t){return e<Xa?u4(Math.max(0,e-_e.relais),t):u4(e,t)}function ZH(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=te(),t={x:l.birdX,y:l.birdY},n=Jx(e),o=Xx(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&B2(o,0,o.alpha*(1-o.roule)),o.roule>0&&B2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=Ml(Lr(),as());d9(v,r,o.x,o.y,o.echelle,l.height,s);const i=uv(r)>.01;return B2(o,o.roule,o.alpha,k9(r,!1),i),i&&eY(o,t,n),!0}function eY(e,t,n){const o=l.gcT,r=Q0(o),s=uu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=lv(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=GW(t,n,BO()),p=RN(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=Nv(o,!1);m>=K0||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>jW(v,g,y,r,m)),v.restore())}function tY(){if(l.gcPhase!=="retour")return!1;const e=vs(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=te()?U$(e,t,n):O$(e,eH(l.width,l.height)??t,t,n);return o&&nY(o),!0}function nY(e){const t=uu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),Ip(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,vx(v,e.roule,us,t.queue)}v.fillStyle=V,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*ve.reserve.filLarg)/n,v.strokeStyle=V,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Lr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=v1(l.lookX,l.lookY);w9(r,s,t.ouv)}else Uf(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function B2(e,t,n,o=0,r=!1){if(o>=K0)return;const s=uu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>ba;a&&(v.save(),I1(v,o)),v.fillStyle=V,vx(v,t,us,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=Ux/e.echelle,v.strokeStyle=Ml(Lr(),as()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!l.gcTube?0:Ko(l.gcT).entree,u=Q0(l.gcT),f=e.croise?0:Nv(l.gcT,!1);c<1&&!r&&f<K0&&(v.globalAlpha=n*(1-c),f>ba&&(v.save(),f9(v,f,lv(u),nm(u))),Uf(v,Math.max(s.ouv,Math.min(1,u*3)),u,L9({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>ba&&v.restore()),v.restore(),c>0&&l.gcTube&&(v.save(),v.globalAlpha=n*c,a&&I1(v,o,e.x,e.y,e.echelle),kk(v,e.x,e.y,us*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Ml(Lr(),as()),liseA:e.lisere}),v.restore())}function L9(e,t,n,o,r){const[s,i]=v1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return QE(s,i,a/u*o,c/u*o,r)}function Wd(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const oY=[-2.05,-1.35,-.7,-.05,.6,1.25],rY=[-1.75,-.85,.25],sY=10,iY=8,aY=60;function cY(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;v.save(),v.strokeStyle=V,v.lineCap="round",v.lineWidth=1,oY.forEach((s,i)=>{if((Math.floor(o/iY)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,rY.forEach((s,i)=>{const a=aY,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ue,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function lY(e,t){const n=ne.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=jR(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(Wd(p*1.3)-.5)*2.4*h,g=l.birdY-c+(Wd(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/sY),x=Wd(y)*Math.PI*2,M=.55+.45*Wd(y+71),b=[l.lookX+(Math.cos(x)*M-l.lookX)*h,l.lookY+(Math.sin(x)*M-l.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),k=d*(1-.18*A);if(GR(v,m,g,u,r,l.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,k),v.rotate(u),v.fillStyle=V,vx(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),Uf(v,1-o,h,b),v.restore()}v.restore(),cY(m,g,h),a>0&&xW(v,l.birdX,l.birdY,n*(1+.1*A),l.dlRot,a)}function mm(){const{width:e,height:t}=l;if(v.clearRect(0,0,e,t),JW(e,t),nH(v,e,t)){h5();return}ZW(v,e,t),TH(e,t),QH(),BH(),MH();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(v.globalAlpha=.2),KH();const o=RH();for(const r of l.obs){if(r.dead||cs(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){yH(r);continue}r.gc&&(Gu=av(r),dl=Gu*EL(r),v.globalAlpha=Gu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=ux(r),c=fx(r),u=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(u,u),v.translate(-a,-c)}zy(r);const i=r.bouChaud??0;if(i>0||o&&FH(r)&&$H(r)){const a=v.globalAlpha;i>0?(Eh=cn(i,1),v.globalAlpha=a*i):(Eh=o,v.globalAlpha=a*l.bouFond),zy(r),Eh=null,v.globalAlpha=a}r.bouFis&&qH(r),s&&v.restore(),r.gc&&(Gu=1,dl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of l.eclatsFente)v.globalAlpha=G(r.life/et.eclatVie,0,1),v.fillStyle=V,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,l.tn&&xH(l.tn),l.slowActive&&(v.globalAlpha=.06,v.fillStyle=gn(Mi),v.fillRect(0,0,e,t),v.globalAlpha=1),l.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),uH(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),VH(),GH(),zH(),PJ(v),WH(),HH(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of l.floats)v.globalAlpha=G(r.life/42,0,1),v.fillStyle=r.col||q6,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",XH();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Pa:r.pouvoir===void 0?tR(i):gn(RL(r.pouvoir));const a=r.bulle?rG(r):1,c=r.life/r.maxLife*a*x8(r.a??$p,i);if(r.bulle){const u=lG(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,b8(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,u.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}YH(l.slowMotes,gn(Mi)),hW(v),mH(),AH(),wH(),qO(v,e,t),C9(n),gH(),PH(),h5(),BQ(v,e,t),FQ(),fW(),Px(v,as()),$Q(v),tH(v,e,t)}const Uw=24,Nw=8;function uY(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Te+Uw,c=n-Te-Uw;for(let u=t*.2;u<=t*.4;u+=Nw)for(let f=a;f<=c;f+=Nw){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,fY(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function fY(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of bs({...e,x:t},r))a=Math.min(a,dY(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-Te,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/ai*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Te}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Te}function dY(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Te}let zi=null,Qw=null;function E9(){if(zi)return zi;const e=C("tawCanvas");return zi=Wb(e,(t,n)=>{l.width=t,l.height=n,l.birdX=G(l.birdX,Te,t-Te),l.birdY=G(l.birdY,sn+Te,n-sn-Te)}),lH(zi.ctx),l.width=zi.width,l.height=zi.height,zi}const S9=uD(()=>P9());function hY(){const e=S6(),t=e?performance.now():0;mm(),e?.("vol",performance.now()-t)}function Ao(){return Qw??=qi({step:S9.pas,draw:hY}),Qw}const jw=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function P9(){if(!l.apercu)return bw();const e=jw.map(n=>l[n]),t=bw();return jw.forEach((n,o)=>{l[n]=e[o]}),t}const pY=40;function mY(e){zv({garderTenue:!0},!0),gm(),l.apercu=!0,e&&gY(e(l.width,l.height)),Ao().start()}function gY({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+pY)/t),mm()}function yY(e){if(!l.apercu)return;const t=uY(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function bY({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,I9(),(ii.actif||jv!==null)&&(qf(l,null),NS()),(!e||!a9())&&s9(),Gv(),jp())}function Qv(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function T9(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",Ao().stop(),pm(),D("tawPauseOverlay")?.classList.add("on"),Qv(!0))}function D9(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),Qv(!1),Ao().start())}function Jy(){l.injecting||l.apercu||(l.phase==="play"?T9():l.phase==="paused"&&D9())}function tie(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",Ao().stop(),pm(),!0)}function nie(){l.phase==="paused"&&(l.phase="play",Ao().start())}function oie(){return l.phase!=="paused"||(l.phase="play",P9(),mm(),l.phase!=="play")?!1:l.injecting?(Ao().start(),!1):(l.phase="paused",!0)}function rie(e){S9.regler(e)}let jv=null;function sie(e){jv=e}function xY(){l.apercu||Dx()&&(l.slowActive=!0,l.slowTimer=Zb,IG())}let Ph=0;const vY=["left","top","width","height"];function B9(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function R9(e){for(const t of vY)e.style.removeProperty(t)}function O1(){Ph&&window.clearTimeout(Ph),Ph=0;const e=C("tawStage");e.classList.remove("part","revient"),R9(e)}function MY(){O1();const e=C("tawStage"),t=()=>{O1(),e.classList.remove("show"),gm()};if(!B9(e))return t();e.classList.add("part");const n=Jb(e);if(!(n>1))return t();Ph=window.setTimeout(t,n)}let Th=0;function x0(){Th&&window.clearTimeout(Th),Th=0;const e=C("tawResult");e.classList.remove("part"),R9(e)}function wY(){x0();const e=C("tawResult"),t=e.classList.contains("show")&&B9(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=Jb(e);return n>1?(Th=window.setTimeout(x0,n),!0):(x0(),!1)}const F9="distance",$9="duree",Gw={libre:"Vol terminé",jour:"Vol du jour"};function AY(){l.phase="over",l.live=!1,Ao().stop(),Dv(),rm(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(C("tawScoreFinal").textContent=`Score ${e}`,ii.actif){const n=ii.finir(e);Yo("#tawResult .g-over-title").textContent=Gw.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${ii.resultat().meilleur}`)}else{const n=Nm("zephyr",e);Nm(F9,l.progress);const o=Math.floor(l.dureePas/eo);Nm($9,o),xt.noterVol({duree:o,score:e,distance:l.progress}),Yo("#tawResult .g-over-title").textContent=Gw.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${r0("zephyr")}`)}MY(),x0(),C("tawResult").classList.add("show")}function gm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function Gv(){D("tawStick")?.classList.add("on")}function CY(){Ao().stop(),du(),Dv(),rm(),Vb(null),H.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,pm(),O1(),x0(),C("tawStage").classList.remove("show"),C("tawResult").classList.remove("show"),gm()}function I9(){const e=ii.commencer();Vb(e??jv),H.jour(e!==null),oD()}function kY(){Vb(null)}function zv({garderTenue:e=!1}={},t=!1){const n=wY();O1();const o=C("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=E9();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),du(),Dv(),rm(),t?kY():I9(),jB(),LG(),dI(),ZS(),NS(),l.phase="play",l.live=!0,(!e||!a9())&&s9(),xr("tawScore",0),xr("tawSouffle",0),zf(!1),ki(),OC(),Gv(),D("tawPauseOverlay")?.classList.remove("on"),Qv(!1)}function q9(){Ao().start()}function _9(e={}){zv(e),q9()}function LY(){const e=C("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function EY(){wJ(),mm()}function SY(){Ao().stop(),l.phase="suspended"}function PY(e,t=0,n=0,o=e){BJ(),D("tiScoreSlot")?.classList.remove("on"),ZS();const r=o?k6(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,ki(),l.relicTimer=B6,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,Fp(),lJ(l.birdX,l.birdY,t);const i=Math.round(D6*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),C("tawStage").classList.add("show"),C("tawResult").classList.remove("show"),Gv(),Ao().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,Ao().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,zf(!1)),!o){Ou(0),xr("tawScore",Math.floor(l.score)),ki(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");Ou(r),m&&lt.suivre(m);const g=t>0?Math.max(200,t-Oz):1500,y=performance.now(),x=M=>{const b=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-b,3);xr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(lt.setValue(w),Ou(w),m&&lt.suivre(m),b<1){requestAnimationFrame(x);return}xr("tawScore",p),lt.setValue(0),Ou(0),lt.home(()=>{d=!0,h()})};requestAnimationFrame(x)}let zw=!1;function TY(){if(zw)return;zw=!0,E9(),DC({onDeath:AY,onRelicCaptured:kJ,onStake:(t,n,o)=>{gm(),lt.start(t,n),requestAnimationFrame(()=>lt.toEl("tiScoreSlot")),n>1?lt.porterFerveur(HS(t,n)):lt.setMult(o)}}),HJ({togglePause:Jy,activateSlow:xY,fireTirage:UJ}),C("tawAgainBtn").addEventListener("click",()=>_9());const e=C("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),Jy()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),D9())}),Hb(()=>{l.phase==="play"&&T9()}),jp()}function DY(e){l.gaugesHeld=e}const jt={install:TY,start:_9,preparer:zv,envol:q9,placeDeDepart:LY,apercu:mY,choisirDepart:yY,finApercu:bY,stop:CY,suspend:SY,togglePause:Jy,resumeFromInjection:PY,arreterSpectateur:du,holdGauges:DY,nameInfo:NJ,hideName:EY,features:BC};function Rn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function Wy(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function BY(e,t,n){return n?!!(Rn(e)===n||t.some(o=>Rn(o)===n)||n.length>=4&&(Wy(n,Rn(e))<=2||t.some(o=>{const r=Rn(o);return r.length>=4&&Wy(n,r)<=2}))):!1}function RY(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function O9(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const FY=5,$Y=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Ni(e){return Math.max(1,Math.min(FY,e|0))}function IY(e,t){e&&(t!=null&&(e.textContent=String(t)),Sa(e,"juice-pop"))}function qY(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function Vv(e){return e?.querySelector(":scope > .juice-combo")??null}function ud(e,t,n=!1){if(!e)return;let o=Vv(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Ni(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Sa(o,"bump"),n&&Sa(o,"shake")}function U9(e,t){Vv(e)?.classList.toggle("warn",t)}function oc(e){const t=Vv(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function _Y(e){if(H.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function rc(e){const t=e.combo??0,n=Ni(t);if(e.scoreEl&&e.scoreValue!=null&&IY(e.scoreEl,e.scoreValue),e.host&&ud(e.host,t,e.perfect??!1),H.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&qY(o,r,s);const i=$Y.find(a=>a.at===t);i&&_Y(i.label)}let R2=null;function N9(){return R2??=zb(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw R2=null,e}),R2}const OY=`[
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
]`,UY=`{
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
}`,NY=`{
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
`,cr=JSON.parse(OY),QY=JSON.parse(UY),jY=JSON.parse(NY);function Q9(e){return QY[e]??null}function GY(e){return jY[e]??null}function zu(e){return e!==""&&e!=="—"}function zY(e){return zu(e)?e.split(" et "):[]}const Vw={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function VY(e,t){return Vw[e.kind]===Vw[t.kind]}function Jw(e,t){return Rn(e.title)===t||e.accepted.some(n=>Rn(n)===t)}function JY(e,t,n){return BY(e.title,e.accepted,t)?Jw(e,t)?!0:!n.some(o=>o!==e&&Jw(o,t)):!1}function sc(e,t){C(e).addEventListener("click",()=>{H.active||t()})}const U1=new Set;function j9(e){return U1.add(e),()=>U1.delete(e)}function iie(e){for(const t of U1)e?t.figer():t.rendre()}function aie(){for(const e of[...U1])e.ecouler()}function fd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}H.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return j9({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const F2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],WY=["1","2","3","4","5","6","7","8","9","0"],HY=["W","X","C","V","B","N","'","-"],Jv="⌫",Ww="123",YY="ABC";function XY(e,t){return t===Jv?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function xc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===Jv&&n.setAttribute("aria-label","Effacer"),n}function Hd(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function G9(e,t){const n=Hd(F2[0].map(c=>xc(c))),o=xc(Ww,"large");e.append(n,Hd(F2[1].map(c=>xc(c))),Hd([...HY.map(c=>xc(c)),xc(Jv,"large")]),Hd([o,xc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?WY:F2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?YY:Ww};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=XY(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(_f),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const KY="(orientation: landscape) and (max-height: 500px)",Mr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},z9=42,ZY=24,hl=e=>Math.min(1,Math.max(0,e)),Hy=e=>e*e*(3-2*e),V9=e=>1-(1-e)**3;function ua(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function J9(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function W9(){return matchMedia(KY).matches}function eX(e,t,n,o=Mr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return hl((e-t*s)/r)}function tX(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,z9-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function H9(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function Y9(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function Wv(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function nX(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function X9(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Mr.duree):Math.max(n,t-c/Mr.retour)},i=qi({step(){return s(1e3/eo),t!==n},draw:r}),a=c=>{n=c,J9()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){W9()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Mr.retour):0,pas(c){s(c),r()}}}function oX(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:ua(e,s,1)*t,y:ua(e,s,2)*n,rayon:n*.5+ua(e,s,4)*n*.45,retard:ua(e,s,3)*.32}))}function rX(e,t){const{style:n}=e.el;if(t<=0){K9(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-Hy(hl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Mr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),Wv(n);return}n.filter=`blur(${(Hy(hl(t*1.7))*Mr.flou).toFixed(2)}px)`,Y9(n,H9(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*V9(hl((t-o.retard)/.62))}))))}function K9(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),Wv(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function Z9(e,t){let n=[];return X9({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=tX(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:oX(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>rX(r,eX(o,s,n.length)))},rendre(){for(const o of n)K9(o),o.eau.remove();n=[]}})}function sX(e,t,n=ZY){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+ua(f,d,7)*.4)*a,p=r+(f+.3+ua(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function iX(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function aX(e,t){let n=null,o=[];return X9({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=sX(r,iX(s)).map(x=>({...x,px:(x.x-a)*d,py:(x.y-c)*d})),m=p.map(x=>Math.hypot(f-x.px,z9-x.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((x,M)=>({x:x.px,y:x.py,rayon:h*(.9+ua(x.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Mr.ecart);n.style.opacity=(1-Hy(hl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Mr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),Y9(n.style,H9(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*V9(hl((r-i.d*Mr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),Wv(n.style),delete n.dataset.eau),n=null,o=[]}})}const N1=new WeakMap;function eP(e){const t=N1.get(e);t!==void 0&&clearTimeout(t),N1.delete(e)}function tP(e){eP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function ym(e,t=!1){eP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!W9()||J9()){e.classList.remove("part"),ie(e);return}e.classList.add("part"),N1.set(e,setTimeout(()=>{N1.delete(e),e.classList.remove("part"),ie(e)},Mr.listePart))}const cX={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function lX(e,t,n,o=Math.random){const r=cX,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const x=c(g,y,u);x>d&&(d=x,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let x=r.marge;x<=n-u.h-r.marge;x+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,x,u.w,u.h,r.ecartMin)){f={x:M,y:x};break e}const b=a(M,x,u.w,u.h);b<y&&(y=b,f={x:M,y:x})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const Yd=2e4,nP=45e3,Hw=4e3,Yw=.45,uX=2400,fX=2600,dX=3800,hX=2e3,pX=2400,mX=[0,.2,.4,.55,.7];let bm=!1,Wi=[],er=null,v0=0,Xr=0,Kn=!1,M0=0,_r=0,w0=3,Q1=0,Uo=!1,mr=0,j1=!0,Hv=0,He=!1,ri=[],G1=0,Os=0,Yy=[],xm=[],yf=0,Us=[];const z1=new Set,Ua=Z9(()=>C("stage"),()=>Us.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function gX(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function yX(){const e=He?mX[Math.min(4,Math.max(0,H.level-1))]:Math.min(1,Hv/8);return{cap:Yw-(Yw-.2)*e,start:Hw+(8e3-Hw)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function bX(){if(He){const t=cr.filter(n=>n.tier===H.level);return jh("pixele",t.length?t:cr,n=>n.title)}Wi.length||(Wi=Vt(cr.map((t,n)=>n)));let e=Wi.pop();return er&&cr[e].title===er.title&&Wi.length&&(Wi.unshift(e),e=Wi.pop()),cr[e]}function xX(e){const t=C("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=lX(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const vX=/[a-z0-9\u00c0-\u024f]/i;function oP(e){return vX.test(e)}function MX(e){const t=[...e].map(oP),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Vt(n.filter(i=>!o(i)));return r.concat(s)}function wX(e,t){return t>0&&e>=t?1:0}function AX(e){Yy=[...e].map(n=>({ch:n,letter:oP(n)})),xm=MX(e),yf=0;const t=C("amask");t.style.setProperty("--mask-n",String(Yy.length)),t.classList.remove("rate")}function Xy(){const e=new Set(xm.slice(0,yf)),t=C("amask");ie(t),Yy.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function CX(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),z1.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);z1.add(a)})}function rP(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function Yv(){for(const e of z1)clearInterval(e);z1.clear()}function kX(e){const t=document.createElement("span");t.className="flag";const n=GY(e);return n?(t.innerHTML=n,t):(N9().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function LX(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=Q9(e.val)??"";else if(e.kind==="pays")t.append(...zY(e.val).map(kX),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?O9(n):n}return t}function A0(){er=bX();const e=er;cancelAnimationFrame(Xr),Kn=!0,C("result").textContent="",C("result").className="result";const t=C("answer");t.value="",t.disabled=!1,C("go").disabled=!1,C("go").textContent="Valider",Na(),Ua.oublier(),t.focus(),AX(e.title),Xy();const n=RY(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(zu),r=[];n.forEach((y,x)=>{const M=n.length>1?uX*Math.pow(x/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:fX}),zu(e.year)&&r.push({kind:"year",val:e.year,at:dX}),zu(e.studio)&&r.push({kind:"studio",val:e.studio,at:hX}),Q9(e.title)&&r.push({kind:"motif",val:e.title,at:pX}),zu(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Yd-6e3,a=Vt(r);a.forEach((y,x)=>{y.at=Math.round(s+(i-s)*(a.length>1?x/(a.length-1):0))}),Yv();const c=C("stage");ie(c),Us=[{kind:"categorie",val:O9(e.kind),at:0},...a].map(y=>{const x=LX(y);return c.appendChild(x),{...y,shown:!1,gone:!1,hideAt:0,el:x}}),xX(Us);const f=yX(),d=He?0:Math.floor(xm.length*f.cap);let h=!1;v0=performance.now();let p=0,m=v0;const g=y=>{if(Os){m=y,Xr=requestAnimationFrame(g);return}const x=y-v0,M=Math.min(1,x/Yd),b=Ua.enCours();b||(p+=y-m),m=y;let A=0;He?A=sP(y):C("timebar").style.width=`${100-M*100}%`;const w=C("score").parentElement;if(U9(w,Kn&&(He?A:M)>.82&&_r>=2),!b)if(x>=Yd-f.finalWin){if(!h){h=!0;for(const L of Us)L.shown=!0,L.gone=!1,L.el.classList.add("in"),L.kind==="year"&&rP(L.el,L.val)}}else for(const L of Us)!L.shown&&p>=L.at&&(L.shown=!0,L.el.classList.add("in"),L.hideAt=p+gX(L.kind)*f.flashMul,L.kind==="year"&&CX(L.el,L.val)),L.shown&&!L.gone&&p>=L.hideAt&&(L.gone=!0,L.el.classList.remove("in"));const k=p-f.start,E=He?wX(Us.filter(L=>L.shown).length,Us.length):k<=0?0:Math.min(d,Math.floor(d*Math.min(1,k/(Yd-f.start))));if(E>yf&&(yf=E,Xy()),He?A>=1:M>=1){Il(!1);return}Kn&&(Xr=requestAnimationFrame(g))};Xr=requestAnimationFrame(g)}function sP(e){const t=Math.min(1,(e-G1)/nP);return C("timebar").style.width=`${100-t*100}%`,H.showTime(1-t),t}function iP(e){!Os&&sP(e)>=1||(Xr=requestAnimationFrame(iP))}function Xw(){if(mr=0,He&&H.ecoule){Uo=!0,C("go").disabled=!0,eb();return}A0()}function Il(e){if(!er)return;const t=er;Kn=!1,cancelAnimationFrame(Xr);const n=e&&Ua.enCours();Na(e);const o=e?0:Ua.retourRestant();H.signaler(e?"manche-gagnee":"manche-ratee",e?null:C("answer")),e&&(xt.reconnaitre("pixele",t.title),xt.mesurer("pixele",Math.round(performance.now()-v0)));const r=C("score").parentElement;U9(r,!1);let s=!1;const i=C("answer");i.disabled=!0,e&&(i.value=""),C("go").disabled=e||He,e||(C("go").textContent="Suivant"),Yv();for(const a of n?[]:Us)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&rP(a.el,a.val);if(yf=xm.length,Xy(),C("amask").classList.toggle("rate",!e),He||(C("timebar").style.width="0%"),e){_r++;const c=100*(He?1:Ni(_r));M0+=c,Hv++,_r>Q1&&(Q1=_r),rc({scoreEl:C("score"),scoreValue:M0,gain:c,host:r,combo:_r,perfect:!0}),C("result").className="result bad",ie(C("result")),He&&(ri.push(!0),Zy(),os(ri)&&(Uo=!0,C("go").disabled=!0,eb())),Uo||(mr=setTimeout(Xw,o+Sl))}else _r=0,oc(r),w0--,Ms("aLives",w0,He?It:3),C("result").className="result bad",ie(C("result")),He?(ri.push(!1),Zy(),s=os(ri)||H.ecoule,s||(mr=setTimeout(Xw,o+fs))):s=w0<=0;C("score").textContent=String(M0),C("streak").textContent=String(_r),He&&!Uo&&!s&&(Xr=requestAnimationFrame(iP)),s&&(Uo=!0,C("go").disabled=!0,mr=setTimeout(()=>{mr=0,eb()},o+fs))}function Ky(e){if(!Kn||!er)return;const t=Rn(e);if(t){if(JY(er,t,cr)){Il(!0);return}Il(!1)}}let pi=[],Bo=-1;function Na(e=!1){ym(C("sug")),pi=[],Bo=-1,e||Ua.fermer()}function aP(){const e=C("sug");ie(e),pi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Bo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function EX(){const e=Rn(C("answer").value),t=er;if(!Kn||!t||e.length<1){Na();return}if(pi=cr.filter(n=>VY(n,t)&&Rn(n.title).includes(e)).slice(0,6),!pi.length){Na();return}Bo=-1,aP(),tP(C("sug")),Ua.ouvrir()}function Kw(e){const t=pi[e];t&&(C("answer").value=t.title,Na(!0),Ky(t.title))}function Zy(){const e=D("aRemain");if(!e)return;if(!He){e.style.display="none";return}const t=Ha(ri);e.textContent=Ya(t),e.style.display="",H.showDiamonds(t)}function eb(){Uo=!0,Kn=!1,cancelAnimationFrame(Xr),C("go").disabled=!0,C("answer").disabled=!0;const e=He&&!H.ecoule&&eu(ri);ec("aOver",e);const t=C("aOverSub");ie(t),He?(H.report(e),C("aOverScore").textContent=`${ri.filter(Boolean).length} / ${Ii}`,t.style.display="none"):(C("aOverScore").textContent=`Score ${M0}`,t.style.display="",t.append(`Série max ${Q1}`)),He||C("aPlay").classList.add("aend"),C("aOver").classList.add("show")}function cP(){mr&&clearTimeout(mr),mr=0}function lP(){cP(),He=H.active,ri=[],M0=0,_r=0,Hv=0,w0=He?It:3,Q1=0,Uo=!1,C("score").textContent="0",C("streak").textContent="0",ud(C("score").parentElement,0),Ms("aLives",w0,He?It:3),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend"),C("go").disabled=!1,C("answer").disabled=!1,Wi=[],Kn=!1,C("result").textContent="",C("result").className="result",Zy()}function tb(){bm=!0,lP(),j1=!1,C("aIntro").classList.remove("show"),C("aPlay").style.display="",G1=performance.now(),A0()}function SX(){bm=!0,j1=!0,lP(),C("aPlay").style.display="none",C("aIntro").classList.add("show")}function PX(){cP(),bm=!1,Kn=!1,cancelAnimationFrame(Xr),Yv(),Na(),ym(C("sug"),!0),Ua.oublier(),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend")}let Zw=!1;function TX(){if(Zw)return;Zw=!0;const e=C("answer");e.addEventListener("input",EX),G9(C("aClavier"),e),C("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&Kw(Number(n.dataset.i))}),C("go").addEventListener("click",()=>{Uo||j1||mr||(Kn?e.value.trim()?Ky(e.value):Il(!1):A0())}),C("aGoBtn").addEventListener("click",tb),sc("aOverAgain",tb),or(t=>{if(!bm)return!1;if(mr)return t.key==="Enter";if(Uo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(j1)return!1;const n=C("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Bo+=t.key==="ArrowDown"?1:-1,Bo<0&&(Bo=pi.length-1),Bo>=pi.length&&(Bo=0),e.value=pi[Bo].title,aP(),!0):t.key==="Escape"?(Na(),!0):t.key!=="Enter"?!1:n&&Bo>=0?(t.preventDefault(),Kw(Bo),!0):Kn?(e.value.trim()?Ky(e.value):A0(),!0):(A0(),!0)},{section:"game",allowWhileTyping:!0})}function DX(){Uo||!Kn||!er||Il(!1)}function BX(){Uo||!Kn||!er||Il(!0)}j9({figer(){He&&!Os&&(Os=performance.now())},rendre(){if(!Os)return;const e=performance.now()-Os;Os=0,v0+=e,G1+=e},ecouler(){if(!He)return;Os=0,G1=performance.now()-nP-1}});const RX={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:SX,stop:PX,begin:tb,passer:DX,reussir:BX},dd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],FX=dd.length,Xv=3,uP=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],nb=uP.length,$X=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],eA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},IX=4e4;let Vu=0,fa=1,V1=Xv,ra=0,ut=!1,si=[],Jo=2,Vs=2,Ca=[],ps=[],No=0,ft="idle",fP=0;const J1=new Set;function Kv(e,t){const n=setTimeout(()=>{J1.delete(n),e()},t);J1.add(n)}function hu(){for(const e of J1)clearTimeout(e);J1.clear()}const vm=fd({fillId:"mtimeFill",duration:IX,onExpire:()=>{!ut||ft==="over"||sb(!1)}}),dP=e=>uP[Math.min(e,nb)-1];function qX(e){const t=dP(e)[2];return e<=nb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-nb)))}const tA=e=>25*e;function _X(e){const t=H.level,n=$X[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function OX(e){return $f([...Array(dd.length).keys()]).slice(0,e)}const $2=e=>`var(${dd[e].jeton})`;function ob(){const e=C("mhud");ie(e);const t=Ha(si);if(ut){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Ya(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Ms("mLives",V1,ut?It:Xv),ut&&H.showDiamonds(t)}function UX(){const e=C("mgrid");ie(e),e.style.gridTemplateColumns=`repeat(${Vs},1fr)`,e.style.width=eA[Vs]??eA[4];for(let t=0;t<Jo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{ft==="recall"&&(No=t,Di())}),e.appendChild(n)}}function Di(){Array.from(C("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),ft==="observe"){t.style.backgroundColor=$2(Ca[n]);return}if(ft==="reveal"){t.style.backgroundColor=$2(Ca[n]),ps[n]===Ca[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=ps[n];t.style.backgroundColor=r>=0?$2(r):"transparent",ft==="recall"&&n===No&&t.classList.add("m-cur")})}function NX(){const e=C("mswatches");ie(e),dd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>mP(n)),e.appendChild(o)})}function hP(e){for(const t of Zn("#mswatches button"))t.disabled=e}function rb(){hu();const e=ut?_X(Math.min(si.length,2)):dP(fa);Jo=Math.min(e[0],FX),Vs=e[1],Ca=OX(Jo),ps=new Array(Jo).fill(-1),No=0,ft="idle",UX(),ob(),Di(),C("mrecall").classList.add("hidden"),C("mresult").classList.remove("show"),C("mstartBtn").classList.add("hidden"),ie(C("mbanner")),Kv(pP,950)}function pP(){if(C("mstartBtn").classList.add("hidden"),ft="observe",fP=performance.now(),Di(),ie(C("mbanner")),ut){const e=C("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}Kv(Mm,qX(fa))}function nA(){ft==="observe"&&(C("mstartBtn").classList.add("hidden"),Mm())}function Mm(){ft="recall",ps=new Array(Jo).fill(-1),No=0,C("mrecall").classList.remove("hidden"),C("mvalidBtn").disabled=!1,hP(!1),ie(C("mbanner")),Di()}function mP(e){ft==="recall"&&(ps[No]=e,No=Math.min(Jo-1,No+1),Di())}function W1(){if(ft!=="recall")return;ft="reveal",C("mvalidBtn").disabled=!0,hP(!0);let e=0;for(let r=0;r<Jo;r++)ps[r]===Ca[r]&&e++;Di();const t=e===Jo;t&&xt.mesurer("memoire",Math.round(performance.now()-fP));const n=Ca.findIndex((r,s)=>ps[s]!==r);H.signaler(t?"manche-gagnee":"manche-ratee",t?null:C("mgrid").children[n]??null);const o=C("mhud");if(t){Vu++;const r=tA(fa)*e*(ut?1:Ni(Vu));ra+=r,C("mtotal").textContent=String(ra),rc({scoreEl:C("mtotal"),scoreValue:ra,gain:r,host:o,combo:Vu,perfect:!0})}else Vu=0,ra+=tA(fa)*e,C("mtotal").textContent=String(ra),oc(o),V1--,ob();if(ut&&(si.push(t),ob()),!t){const r=C("mbanner");ie(r);const s=document.createElement("b");s.textContent=`${e}/${Jo}`,r.append(s," cases")}ut&&os(si)&&vm.pause(),Kv(()=>{if(ut){if(os(si)){sb(eu(si));return}fa++,rb();return}if(V1<=0){sb(!1);return}t&&fa++,rb()},t?Sl:fs)}function sb(e){hu(),vm.stop(),ft="over",ut||(C("mrecall").classList.add("hidden"),C("mstartBtn").classList.add("hidden"),ie(C("mbanner"))),ec("mresult",e),ut?(H.report(e),C("mgain").textContent=`${si.filter(Boolean).length} / ${Ii}`):C("mgain").textContent=`Total ${ra} points`,C("mroundName").textContent="",ut||C("mPlay").classList.add("mend"),C("mresult").classList.add("show")}function gP(){hu(),ut=H.active,si=[],fa=ut?5:1,V1=ut?It:Xv,ra=0,Vu=0,ud(C("mhud"),0),C("mtotal").textContent="0",C("mPlay").classList.remove("mend"),C("mPlay").classList.toggle("mdefi",ut),C("mresult").classList.remove("show"),NX(),C("mswatches").classList.remove("hidden"),rb(),vm.start(ut)}function QX(){C("mPlay").style.display="none",C("mTotalWrap").style.display="none",C("mIntro").classList.add("show")}function jX(){hu(),vm.stop(),ft="idle",C("mrecall").classList.add("hidden");const e=C("mswatches");e.classList.add("hidden"),ie(e),C("mresult").classList.remove("show"),C("mPlay").classList.remove("mend")}function yP(){C("mIntro").classList.remove("show"),C("mPlay").style.display="",gP()}let oA=!1;function GX(){oA||(oA=!0,C("mstartBtn").addEventListener("click",()=>{ut?nA():pP()}),C("mvalidBtn").addEventListener("click",W1),sc("mnextBtn",gP),C("mGoBtn").addEventListener("click",yP),or(e=>{if(ut&&ft==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),nA(),!0;if(ft!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Jo/Vs);let o=Math.floor(No/Vs),r=No%Vs;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Vs-1,r+1));const s=o*Vs+r;return s<Jo&&(No=s),Di(),!0}if(t==="Enter")return e.preventDefault(),W1(),!0;if(t==="Backspace")return e.preventDefault(),ps[No]=-1,Di(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=dd.length&&(e.preventDefault(),mP(n-1)),!0}return!1},{section:"memoire"}))}function zX(){!ut||ft==="over"||ft==="reveal"||(hu(),C("mstartBtn").classList.add("hidden"),ft!=="recall"&&Mm(),W1())}function VX(){!ut||ft==="over"||ft==="reveal"||(hu(),C("mstartBtn").classList.add("hidden"),ft!=="recall"&&Mm(),ps=[...Ca],W1())}const JX={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:QX,stop:jX,begin:yP,passer:zX,reussir:VX};let I2=null;function bP(){return I2??=zb(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw I2=null,e}),I2}function WX(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const HX=1.5,YX=1.04;function XX(e){const[t,n,o,r]=e,s=Zv(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function Zv(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*HX,Math.max(t,n)*YX)}const KX=.1,ZX=.1,rA=new WeakMap;function xP(e){let t=rA.get(e);return t||(t=eK(e.d),rA.set(e,t)),t}function eK(e){const t=tK(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*KX),r=sA(o.map(c=>c.boite)),s=rK(r),i=Zv(r)*ZX,a=t.filter(c=>o.includes(c)||sK(c.boite,s)||iK(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:sA(a.map(c=>c.boite))}}function tK(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:oK(f),aire:nK(f)})}return t}function nK(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function oK(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function sA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function rK(e){const[t,n,o,r]=e,s=Zv(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function sK(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function iK(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const vP=["contour","drapeau","capitale"],MP=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),aK=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function cK(e){return vP.filter(t=>!(t==="capitale"&&MP.has(e.fr))&&!(t==="drapeau"&&aK.has(e.fr)))}function lK(){const e=new URLSearchParams(location.search).get("forme");return vP.find(t=>t===e)??null}function uK(e,t=$e){const n=cK(e),o=lK();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function fK(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return MP.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const iA=2,dK=4;function hK(e,t,n){const o=Rn(e);if(!o)return null;const r=t.find(c=>Rn(c.fr)===o);if(r)return r;if(o.length<dK)return null;const s=c=>Wy(o,Rn(c.fr));if(n&&s(n)<=iA)return n;let i=null,a=iA+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const eM=[1e3,750,500,300,150],pK=45e3,aA="http://www.w3.org/2000/svg";let Ju=0,ln=null,es=0,fn=!1,ql=0,C0=0,tM=[],cA=null,_l=3,da=0,vo=!1,Re=!1,Qa=[],Er=!1,wP=0,mo=[],H1=new Map,AP={},ib=0;const Y1=new Set;function X1(e,t){const n=setTimeout(()=>{Y1.delete(n),e()},t);Y1.add(n)}function CP(){for(const e of Y1)clearTimeout(e);Y1.clear()}const nM=fd({fillId:"ctimeFill",duration:pK,onExpire:()=>mK()});function mK(){!Re||vo||!ln||(fn=!0,vo=!0,C("canswer").disabled=!0,C("cgo").disabled=!0,Bi(),oM(ln.fr,!0,!0),oc(Yo("#carte .g-hud")),X1(()=>{Er||Am()},fs))}function ab(){return Yo("#carte .g-hud")}function wm(){C("cHudTotal").textContent=String(ql),C("ctotal").textContent=String(ql),Ms("cLives",_l,Re?It:3)}function kP(){const e=D("cRemain");if(!e)return;if(!Re){e.style.display="none",e.textContent="";return}const t=Ha(Qa);e.textContent=Ya(t),e.style.display="block",H.showDiamonds(t)}function gK(e){return hK(e,mo,ln)}function oM(e,t,n=!1){const o=C("cmask");ie(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Vr=[],Ro=-1,LP=null;const hd=aX(()=>C("cshape").querySelector("svg"),()=>LP),pd=Z9(()=>C("cshape"),()=>Array.from(C("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Bi(e=!1){ym(C("csug")),Vr=[],Ro=-1,!e&&(hd.fermer(),pd.fermer())}function EP(){const e=C("csug");ie(e),Vr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Ro&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function yK(){const e=Rn(C("canswer").value);if(!Re||fn||e.length<1){Bi();return}if(Vr=mo.filter(t=>Rn(t.fr).includes(e)).slice(0,6),!Vr.length){Bi();return}Ro=-1,EP(),tP(C("csug")),hd.ouvrir(),pd.ouvrir()}function Du(e){if(!Re||fn)return;const t=gK(e);t&&rM(t===ln)}function rM(e){Bi(e),fn=!0;const t=C("canswer");t.disabled=!0,e&&(t.value=""),C("cgo").disabled=!0,e?Z1(!0,eM[es]):(_l--,wm(),Z1(!1,0))}function bK(){const e=H1.get(H.level)??[];return jh("carte",e.length?e:mo,t=>t.fr)}function SP(){const e=C("cstages");ie(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=es&&(r.className="on"),e.appendChild(r)}const t=C("chint");ie(t);const n=document.createElement("b");n.textContent=String(eM[es]),t.append(n," pts en jeu")}function xK(e){const t=tM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),C("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function lA(e){const t=C("cchoices");ie(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>kK(n,o)),t.appendChild(o)}}function vK(){if(!ln)return;const e=ln;if(Re){const o=H1.get(e.tier)??[];let r=Vt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Vt(mo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}lA(Vt([e,...r]));return}const t=da<=6?4:da<=9?5:6;let n;if(da<=3)n=Vt((H1.get(e.tier)??[]).filter(o=>o!==e));else{let o=Vt(mo.filter(r=>r!==e&&r.cont===e.cont));if(da>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Vt(mo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Vt(mo.filter(o=>o!==e&&!n.includes(o))))),lA(Vt([e,...n.slice(0,t-1)]))}function MK(e){const t=xP(e),[n,o,r,s]=t.vb;LP=t.vb;let i;if(Re)i=XX(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=C("cshape");ie(a);const c=document.createElementNS(aA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(aA,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function wK(e){const t=C("cshape");ie(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(AP[e.fr]??"")}`,t.appendChild(n)}function AK(e){const t=C("cshape");ie(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function CK(e,t){hd.oublier(),pd.oublier(),t==="drapeau"?wK(e):t==="capitale"?AK(e):MK(e)}function PP(){const e=C("cmoreBtn").parentElement;e&&(e.style.visibility=C0<tM.length?"":"hidden")}function K1(){if(fn=!1,es=0,C0=0,da++,Re)ln=bK();else do ln=OD(mo);while(mo.length>1&&ln.fr===cA);const e=ln;cA=e.fr;const t=uK(e);if(tM=fK(e,t),CK(e,t),wP=performance.now(),ie(C("cclues")),SP(),Re){oM(e.fr,!1),Bi(),ie(C("cchoices"));const o=C("canswer");o.value="",o.disabled=!1,C("cgo").disabled=!1,X1(()=>{!Er&&Re&&!fn&&o.focus()},60)}else vK();C("cresult").classList.remove("show");const n=C("cmoreBtn").parentElement;n&&(n.style.display=""),PP(),C("cnextBtn").textContent="Suivant",wm()}function TP(){if(!(es>=4)){for(es++,SP();C0<es;)xK(C0),C0++;PP()}}function kK(e,t){if(!fn){if(e===ln){fn=!0,t.classList.add("right");for(const n of Array.from(C("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Z1(!0,eM[es]);return}t.classList.add("wrong"),t.disabled=!0,_l--,wm(),_l<=0||es>=4?(fn=!0,Z1(!1,0)):TP()}}function Z1(e,t){if(!ln)return;const n=ln,o=e?0:Math.max(hd.retourRestant(),pd.retourRestant());if(H.signaler(e?"manche-gagnee":"manche-ratee"),e&&(xt.reconnaitre("carte",n.fr),xt.mesurer("carte",Math.round(performance.now()-wP))),!Re&&!e){const i=C("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Re&&oM(n.fr,!0,!e),!e&&!Re)for(const i of Array.from(C("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Re||(Ju++,r=t*Ni(Ju)):Ju=0,ql+=r,wm(),e?rc({scoreEl:C("cHudTotal"),scoreValue:ql,gain:r,host:ab(),combo:Re?0:Ju,perfect:!0}):oc(ab()),Re){Qa.push(e),kP(),vo=os(Qa),X1(()=>{Er||(vo?Am():K1())},o+(e?Sl:fs));return}if(e){X1(()=>{Er||K1()},o+Sl);return}C("cverdict").textContent="raté",C("canswerName").textContent=n.fr,C("canswerName").classList.add(QO);const s=C("cgain");ie(s),s.className="pts",_l<=0&&(vo=!0,C("cnextBtn").textContent="Voir le score"),C("cresult").classList.add("show")}function Am(){nM.stop(),CP(),Re||C("cresult").classList.remove("show");const e=Re&&!H.ecoule&&eu(Qa);ec("cOver",e),Re?(H.report(e),C("cOverScore").textContent=`${Qa.filter(Boolean).length} / ${Ii}`,ie(C("cOverSub"))):(C("cOverScore").textContent=`Total ${ql} points`,C("cOverSub").textContent=`${da} pays affrontés`),C("cOver").classList.add("show")}function cb(){Re=H.active,Qa=[],Er=!1,_l=Re?It:3,ql=0,da=0,vo=!1,Ju=0,C("cOver").classList.remove("show"),C("cPlay").classList.toggle("cdefi",Re),C("cTotalWrap").style.display=Re?"none":"",Bi();const e=C("canswer");e.value="",e.disabled=!1,C("cgo").disabled=!1,ie(C("cmask")),kP(),ud(ab(),0),K1(),nM.start(Re)}function DP(){return Promise.all([bP(),N9()]).then(([e,t])=>{mo.length||(mo=e,H1=WX(e),AP=t)})}function BP(){if(C("cIntro").classList.remove("show"),C("cPlay").style.display="",C("cTotalWrap").style.display="",mo.length){cb();return}const e=++ib;Re=H.active,Qa=[],ln=null,vo=!1,Er=!1,fn=!0,DP().then(()=>{e===ib&&!Er&&!vo&&cb()},()=>{})}function LK(){C("cPlay").style.display="none",C("cTotalWrap").style.display="none",C("cIntro").classList.add("show")}function EK(){fn=!0,Er=!0,ib++,Bi(),ym(C("csug"),!0),hd.oublier(),pd.oublier(),nM.stop(),CP(),C("cOver").classList.remove("show"),C("cresult").classList.remove("show")}let uA=!1;function SK(){if(uA)return;uA=!0;const e=C("canswer");e.addEventListener("input",yK),G9(C("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=C("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Ro+=t.key==="ArrowDown"?1:-1,Ro<0&&(Ro=Vr.length-1),Ro>=Vr.length&&(Ro=0),e.value=Vr[Ro].fr,EP();return}if(t.key==="Escape"){Bi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Re||Er||fn))){if(o&&Ro>=0){const r=Vr[Ro];e.value=r.fr,Du(r.fr);return}Du(e.value)}},!0),C("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Vr[Number(n.dataset.i)];o&&(e.value=o.fr,Du(o.fr))}),C("cgo").addEventListener("click",()=>{Re&&Du(e.value)}),C("cmoreBtn").addEventListener("click",()=>{fn||TP()}),C("cnextBtn").addEventListener("click",()=>{vo?Am():K1()}),sc("cOverAgain",cb),C("cGoBtn").addEventListener("click",BP),or(t=>t.key!=="Enter"?!1:C("cOver").classList.contains("show")?(t.preventDefault(),C("cOverAgain").click(),!0):!Re||Er||fn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),Du(e.value),!0),{section:"carte",allowWhileTyping:!0})}function PK(){if(!(!Re||vo)){if(!ln){vo=!0,Am();return}fn||rM(!1)}}function TK(){!Re||vo||!ln||fn||rM(!0)}const DK={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:LK,stop:EK,begin:BP,passer:PK,reussir:TK},k0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],RP=e=>`var(${e.jeton})`,FP=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];FP.map(e=>e.tries);const $P=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],BK=75e3;let Wu=0,ep=0,tp=0,Ft=3,Ri=5,ka=6,lb=!1,np=[],Qo=[],Wn=[],In=!1,Ol=0,Cm=!1,Bn=0,op=3,ms=!1,Rt=!1,La=!1;const fA=e=>$e()*e|0,km=fd({fillId:"ktimeFill",duration:BK,onExpire:()=>{!Rt||ms||(In=!0,La=!1,ms=!0,oc(Yo("#code .g-hud")),sM(),aM())}});function sM(){const e=D("kRemain");if(!e)return;if(!Rt){e.style.display="none",e.textContent="";return}const t=Ha(ms?[La]:[],1);e.textContent=Ya(t),e.style.display="",H.showDiamonds(t)}function ub(){C("kHudTotal").textContent=String(Ol),C("ktotal").textContent=String(Ol);const e=D("kHudTotalWrap"),t=D("kLives");if(Rt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Ms("kLives",op,3)}function RK(){if(lb)return Array.from({length:Ft},()=>fA(Ri));const e=Array.from({length:Ri},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=fA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Ft)}function FK(e){let t=0;const n=new Array(k0.length).fill(0),o=new Array(k0.length).fill(0);for(let s=0;s<Ft;s++)e[s]===np[s]?t++:(n[np[s]]++,o[e[s]]++);let r=0;for(let s=0;s<k0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function bf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=k0[e];n.style.backgroundColor=RP(o),n.setAttribute("aria-label",o.name)}return n}function $K(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Ft;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function IK(){return Ft<=3?38:Ft===4?36:Ft===5?34:30}function qK(){return Ft<=4?10:9}function dA(e){for(let t=0;t<Ft;t++){const n=Wn[t],o=n!=null?bf(n):bf(-1,"slot");t===Bn&&o.classList.add("sel"),o.addEventListener("click",()=>{In||(Bn=t,md())}),e.appendChild(o)}}function md(){const e=C("kboard");ie(e),Rt?(e.style.setProperty("--kpeg",`${IK()}px`),e.style.setProperty("--kgap",`${qK()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=C("kPlayArea");t.style.setProperty("--k-rangs",String(ka)),t.style.setProperty("--k-long",String(Ft)),t.style.setProperty("--k-couleurs",String(Ri));for(let o=0;o<ka;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Qo.length){const a=Qo[o];r.classList.add("done");for(const c of a.g)i.appendChild(bf(c));r.appendChild(i),r.appendChild($K(a.fb.ex,a.fb.co))}else if(o===Qo.length&&!In)r.classList.add("active"),dA(i),r.appendChild(i);else{for(let a=0;a<Ft;a++)i.appendChild(bf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=C("kcur");if(ie(n),!In&&Qo.length<ka){const o=document.createElement("div");o.className="k-pegs",dA(o),n.appendChild(o)}C("kokBtn").disabled=In||Wn.includes(null)||Wn.length!==Ft}function _K(){const e=C("kpalette");ie(e);for(let t=0;t<Ri;t++){const n=k0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=RP(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>IP(t)),e.appendChild(o)}}function hA(){for(let e=0;e<Ft;e++)if(Wn[e]==null)return e;return-1}function IP(e){if(In||e>=Ri||((Bn<0||Bn>=Ft)&&(Bn=hA()),Bn<0))return;Wn[Bn]=e;const t=hA();t>=0&&(Bn=t),md()}function pA(){if(!In){if(Wn[Bn]!=null)Wn[Bn]=null;else for(let e=Bn-1;e>=0;e--)if(Wn[e]!=null){Wn[e]=null,Bn=e;break}md()}}function mA(){if(In||Wn.includes(null))return;const e=Wn.map(o=>o),t=FK(e);Qo.push({g:e,fb:t});const n=t.ex===Ft;Wn=new Array(Ft).fill(null),Bn=0,(n||Qo.length>=ka)&&iM(n),md()}function qP(){const e=Rt?FP[Math.min(4,Math.max(0,H.level-1))]:$P[ep];Ft=e.len,Ri=e.colors,ka=e.tries,lb=e.repeats,!Rt&&tp>0&&(ka=Math.max(7,ka-tp)),np=RK(),Qo=[],Wn=new Array(Ft).fill(null),Bn=0,In=!1,C("kresult").classList.remove("show"),C("kplay").style.display="",C("knextBtn").textContent="Suivant";const t=C("kbanner");if(ie(t),!Rt){const n=document.createElement("b");n.textContent=String(Ft);const o=document.createElement("b");o.textContent=String(Ri),t.append(n," cases · ",o,lb?" couleurs · répétitions":" couleurs · sans répétition")}_K(),md(),km.start(Rt)}function iM(e){km.stop(),In=!0,H.signaler(e?"manche-gagnee":"manche-ratee",null,It),e&&xt.mesurer("code",Qo.length),Rt||(C("kplay").style.display="none");let t=e?Math.max(100,1e3-(Qo.length-1)*120):0;e?(Wu++,t*=Rt?1:Ni(Wu)):Wu=0,Ol+=t,ub();const n=Yo("#code .g-hud");if(e?rc({scoreEl:C("kHudTotal"),scoreValue:Ol,gain:t,host:n,combo:Rt?0:Wu,perfect:!0}):oc(n),Rt){La=e,ms=!0,sM(),aM();return}C("kverdict").textContent=e?`résolu en ${Qo.length} essai${Qo.length>1?"s":""}`:"perdu";const o=C("kcodeReveal");ie(o);for(const s of np)o.appendChild(bf(s));const r=C("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(op--,ub()),e&&(ep<$P.length-1?ep++:tp++),op<=0&&(ms=!0,C("knextBtn").textContent="Voir le score"),C("kresult").classList.add("show")}function aM(){km.stop(),Rt||C("kresult").classList.remove("show"),ec("kOver",La),Rt?(H.report(La),C("kOverScore").textContent=`${La?1:0} / 1`,C("kOverSub").textContent=""):(C("kOverScore").textContent=`Total ${Ol} points`,C("kOverSub").textContent=""),C("kOver").classList.add("show")}function _P(){Rt=H.active,La=!1,ep=0,tp=0,Ol=0,op=3,ms=!1,Cm=!0,Wu=0,C("kPlayArea").classList.toggle("kdefi",Rt),C("kOver").classList.remove("show"),ud(Yo("#code .g-hud"),0),sM(),ub(),qP()}function OP(){C("kIntro").classList.remove("show"),C("kPlayArea").style.display="",_P(),C("kTotalWrap").style.display=Rt?"none":""}function OK(){Cm=!1;const e=C("kPlayArea");e.style.display="none",C("kTotalWrap").style.display="none",C("kIntro").classList.add("show")}function UK(){Cm=!1,In=!0,km.stop(),C("kOver").classList.remove("show"),C("kresult").classList.remove("show")}let gA=!1;function NK(){gA||(gA=!0,C("keraseBtn").addEventListener("click",pA),C("kokBtn").addEventListener("click",mA),C("knextBtn").addEventListener("click",()=>{ms?aM():qP()}),sc("kOverAgain",_P),C("kGoBtn").addEventListener("click",OP),or(e=>!Cm||In?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Ri?(IP(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),pA(),!0):e.key==="Enter"?(mA(),!0):!1,{section:"code"}))}function QK(){!Rt||In||ms||iM(!1)}function jK(){!Rt||In||ms||iM(!0)}const GK={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:OK,stop:UK,begin:OP,passer:QK,reussir:jK},zK=["+","−","×","÷"],VK=3,q2=["calcul","voles","symboles"],cM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],JK=cM.length;function Lm(e){return cM[UP(e)-1]}function UP(e){return Math.min(JK,Math.max(1,Math.floor(e)||1))}function WK(e,t="calcul"){const n=Lm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function HK(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const NP=Math.max(...cM.map(e=>String(HK(e)).length));function Bs(e,t){return Po(Math.min(e,t),Math.max(e,t))}function fb(e,t){const n=Lm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Bs(o,n.addMax-o),s=Bs(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Bs(Math.min(2*o,n.addMax),n.addMax),s=Bs(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Bs(n.tableMin,n.tableMax),s=Bs(n.multMin,n.multMax);return Po(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Bs(n.tableMin,n.tableMax),s=Bs(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function QP(){let e=[];return()=>(e.length===0&&(e=Vt(zK)),e.pop())}function YK(e){return`${e.a} ${e.op} ${e.b}`}const XK=400,KK=200;function jP(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const _2=e=>String(e).split("").map(Number);function ZK(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(jP(u,t,f)===d&&++o>1)return o}return o}function yA(e,t){const n=t.map((o,r)=>[e,r]);return Vt(n).slice(0,Math.max(1,t.length-1))}function bA(e,t){const n=[_2(e.a),_2(e.b),_2(e.answer)],o=[yA(0,n[0]),yA(1,n[1])],r=Vt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),ZK(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function eZ(e,t){const n=Lm(e).trous;for(let o=0;o<XK;o++){const r=o<KK?n:Po(1,n),s=bA(fb(e,t),r);if(s)return s}for(;;){const o=bA(fb(e,t),1);if(o)return o}}function tZ(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const GP=["rond","triangle","carre","etoile"],xA=["+","−","×"],vA=999,nZ=400;function MA(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=jP(n,o,t[e.symboles[r+1]])}),n}function oZ(e,t,n){const o=Array.from({length:e},()=>Po(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Po(0,2)]];for(let x=1;x<e;x++){const M=Po(0,x-1),b=xA[Po(0,2)],A=Po(0,1)?[x,M]:[M,x],w=MA({symboles:A,ops:[b]},o);if(!(w>=1)||w>vA)return null;i.push({symboles:A,ops:[b],resultat:w})}const a=(x,M,b)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(x)&&A.symboles.includes(M)&&(!b||A.ops[0]===b)),c=[];for(let x=0;x<e;x++)for(let M=x+1;M<e;M++)(e===2||!a(x,M))&&c.push([x,M]);const u=c.filter(x=>x.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[Po(0,f.length-1)],p=xA.filter(x=>!a(d,h,x)),m=p[Po(0,p.length-1)],g={symboles:Po(0,1)?[d,h]:[h,d],ops:[m]},y=MA(g,o);return!(y>=0)||y>vA?null:{valeurs:o,formes:Vt(GP).slice(0,e),indices:i,question:g,reponse:y}}function rZ(e){const t=Lm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,GP.length);r>=2;r--)for(let s=0;s<nZ;s++){const i=oZ(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const sZ={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function iZ(e){const t=o=>o.symboles.map((r,s)=>sZ[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function aZ(e,t,n){switch(e){case"calcul":{const o=fb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=eZ(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=rZ(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function cZ(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function lM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function lZ(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function uZ(e){switch(e.epreuve){case"calcul":return YK(e.calcul);case"voles":return tZ(e.voles);case"symboles":return iZ(e.symboles)}}const fZ=" ";function wr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function xf(e,t,n=!1){const o=wr(e||fZ,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function zP(e,t,n){const o=n?xf(e.reponse,n,!0):xf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(VP)),o}const VP=NP,Bu="http://www.w3.org/2000/svg";function JP(e){const t=document.createElementNS(Bu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(Bu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(Bu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(Bu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(Bu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function WP(e){const t=wr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function dZ(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=WP(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(xf(String(a),n));else{const f=t[u];r.append(xf(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(wr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(wr(" = ","co-op"))}),r}function wA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(JP(e.formes[o]));const s=t.ops[r];s&&n.append(wr(s,"co-op"))}),n}function hZ(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(wA(o,a),wr("=","co-op"),wr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(zP(e,t,n)),r.append(wA(o,o.question),wr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(JP(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function pZ(e,t,n,o){switch(ie(e),t.epreuve){case"calcul":{const r=t.calcul,s=WP(`${r.a}${r.b}`.length+6+VP);s.append(String(r.a),wr(` ${r.op} `,"co-op"),String(r.b),wr(" = ","co-op"),zP(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(dZ(t.voles,n,o));return;case"symboles":e.appendChild(hZ(t,n,o))}}function mZ(e,t,n){if(ie(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(xf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const gZ=120,AA=700,yZ=75e3;let Hu=0,Gt=!1,ja=1,Em=0,vf=3,Ot=!1,Ga=[],db=0,ot=null,tr=!1,Sm=null,hb=0,HP=QP(),gr="",pb=0,uM=0;const rp=new Set;function Pm(e,t){const n=setTimeout(()=>{rp.delete(n),e()},t);return rp.add(n),n}function gd(){for(const e of rp)clearTimeout(e);rp.clear(),mi=null,Yu=null}const Tm=fd({duration:yZ,onExpire:()=>{Gt&&yd(!1)}});function Mf(){return C("co_frame")}function YP(){Mf().classList.remove("on")}function fM(){if(!ot)return;const e=Mf();pZ(e,ot,gr,Sm),e.setAttribute("aria-label",uZ(ot)),e.classList.add("on")}function XP(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function KP(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let mi=null,Yu=null,ZP=0,e7=0,dM=0;function t7(e,t=e){Ot||(KP(e,!1,t>0?e/t:1),mi&&clearTimeout(mi),ZP=t,e7=Date.now()+e,mi=Pm(()=>{Gt&&yd(!1)},e))}function bZ(){mi&&(clearTimeout(mi),dM=Math.max(0,e7-Date.now())),mi=null}const xZ=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function vZ(){C("co_pad").classList.remove("hidden"),C("co_entry").classList.remove("hidden");const e=C("co_keys");ie(e);for(const t of xZ){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>mb(t)),e.appendChild(n)}sp("")}function sp(e){gr=e,mZ(C("co_entry"),Gt?ot:null,e),ot&&Mf().classList.contains("on")&&fM()}function mb(e){if(!(!Gt||tr||!ot)){if(uM=performance.now(),e==="⏎"){lM(ot,gr)&&hM();return}if(e==="⌫")sp(gr.slice(0,-1));else if(gr.length<cZ(ot,NP))sp(gr+e);else return;MZ()}}function MZ(){if(Yu&&clearTimeout(Yu),Yu=null,!ot||!lM(ot,gr)){!mi&&!Ot&&Gt&&!tr&&t7(Math.max(dM,1),ZP);return}bZ(),KP(AA,!0),Yu=Pm(hM,AA)}function hM(){!Gt||tr||!ot||yd(lZ(ot,gr))}function pM(e){C("co_ask").textContent=e}function wZ(){const e=D("co_remain");if(!e)return;if(!Ot){e.style.display="none";return}const t=Ha(Ga);e.textContent=Ya(t),e.style.display="",H.showDiamonds(t)}function mM(){Ms("co_lives",vf,Ot?It:3),wZ()}function n7(){if(!Gt)return;gd();const e=q2[Ot?Math.min(Ga.length,q2.length-1):hb%q2.length];hb++;const t=aZ(e??"calcul",ja,HP);ot=null,tr=!1,Sm=null,YP(),pM(""),C("co_entry").classList.remove("right","wrong"),C("co_entry").classList.add("hidden"),C("co_pad").classList.add("hidden"),Ot||XP(),Pm(()=>AZ(t),gZ)}function AZ(e){Gt&&(ot=e,pb=performance.now(),uM=pb,dM=0,vZ(),fM(),t7(WK(ja,e.epreuve)))}function CZ(e){const t=C("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&ot&&(t.textContent=`${gr||"—"} → ${ot.reponse}`)}function yd(e){if(!(!Gt||tr)){tr=!0,gd(),XP(),H.signaler(e?"manche-gagnee":"manche-ratee"),e&&xt.mesurer("compte",Math.round(uM-pb)),ot&&(Sm=e?"juste":"faux",CZ(e),fM());for(const t of Zn("#co_keys .co-key"))t.style.pointerEvents="none";if(pM(""),e){Hu++;const t=ja*(Ot?1:Ni(Hu));Em+=t,Ot||db++,rc({gain:t,anchor:C("co_stage"),combo:Hu,perfect:!0})}else Hu=0,vf--;Ot&&Ga.push(e),mM(),Ot||(ja=UP(1+Math.floor(db/VK))),Pm(()=>{if(!Gt)return;(Ot?os(Ga)||H.ecoule:vf<=0)?kZ():n7()},e?Sl:fs)}}function kZ(){Gt=!1,Tm.stop(),gd(),Ot||C("co_zone").classList.remove("show");const e=Ot&&!H.ecoule&&eu(Ga);ec("co_result",e),Ot?(H.report(e),C("co_finalScore").textContent=`${Ga.filter(Boolean).length} / ${Ii}`,C("co_finalLevel").textContent=""):(C("co_finalScore").textContent=`Score ${Em}`,C("co_finalLevel").textContent=`Niveau ${ja}`),C("co_result").classList.add("show")}function o7(){YP(),ie(Mf()),Mf().removeAttribute("aria-label"),pM(""),sp(""),C("co_pad").classList.add("hidden"),C("co_entry").classList.add("hidden"),C("co_entry").classList.remove("right","wrong"),ie(C("co_keys"))}function gb(){Ot=H.active,Ga=[],db=0,ja=Ot?H.level:1,Em=0,vf=Ot?It:3,Gt=!0,Hu=0,ot=null,tr=!1,Sm=null,hb=0,HP=QP(),o7(),C("co_intro").classList.remove("show"),C("co_play").style.display="",C("co_result").classList.remove("show"),C("co_zone").classList.add("show"),mM(),Tm.start(Ot),n7()}function LZ(){Gt=!1,Tm.stop(),gd(),C("co_play").style.display="none",C("co_intro").classList.add("show"),C("co_zone").classList.remove("show"),C("co_result").classList.remove("show"),o7(),ja=1,Em=0,vf=3,mM()}function EZ(){Gt=!1,Tm.stop(),gd(),C("co_result").classList.remove("show")}let CA=!1;function SZ(){CA||(CA=!0,C("co_goBtn").addEventListener("click",gb),sc("co_againBtn",gb),or(e=>e.key==="Enter"||e.code==="NumpadEnter"?C("co_result").classList.contains("show")?(e.preventDefault(),C("co_againBtn").click(),!0):C("co_intro").classList.contains("show")?(e.preventDefault(),C("co_goBtn").click(),!0):Gt&&!tr&&ot&&lM(ot,gr)?(e.preventDefault(),hM(),!0):!1:!Gt||tr||!ot?!1:e.key==="Backspace"?(e.preventDefault(),mb("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),mb(e.key),!0):!1,{section:"compte"}))}function PZ(){!Gt||tr||!ot||yd(!1)}function TZ(){!Gt||tr||!ot||yd(!0)}const DZ={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:LZ,stop:EZ,begin:gb,passer:PZ,reussir:TZ},BZ=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,RZ=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,FZ=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,$Z=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,IZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",qZ=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,_Z=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,OZ=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,UZ=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,NZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",QZ=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,jZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",GZ=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,zZ=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,VZ=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,JZ=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,WZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",HZ=""+new URL("ori-rvMasorS.svg",import.meta.url).href,YZ=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,XZ=""+new URL("per-C3XGuirF.svg",import.meta.url).href,KZ=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,ZZ=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,eee=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,tee=""+new URL("uma-CazFfclM.svg",import.meta.url).href,nee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",oee=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,ree=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,see=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,iee=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,aee=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,cee=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,lee=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,uee=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,fee=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,dee=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,hee=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,pee=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,mee=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,gee=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,yee=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,bee=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,xee=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,vee=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,Mee=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,wee=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Aee=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,Cee=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,kee=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,Lee=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,Eee=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,See=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Pee=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Tee=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,Dee=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Bee=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,Ree=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,Fee=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,$ee=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Iee=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,qee=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,_ee=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,Oee=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Uee=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,Nee=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,Qee=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,jee=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,Gee=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,zee=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,Vee=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,Jee=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,Wee=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,Hee=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,Yee=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,Xee=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,Kee=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,Zee=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,ete=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,tte=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,nte=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,ote=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,rte=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,ste=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,ite=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,ate=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,cte=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,lte=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,ute=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,fte=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,dte=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,hte=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,pte=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,mte=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,gte=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,yte=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,bte=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,xte=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,vte=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Mte=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,wte=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Ate=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Cte=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,kte=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,Lte=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Ete=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Ste=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Pte=Object.assign({"../assets/constellations/and.svg":BZ,"../assets/constellations/aql.svg":RZ,"../assets/constellations/aur.svg":FZ,"../assets/constellations/boo.svg":$Z,"../assets/constellations/cas.svg":IZ,"../assets/constellations/cep.svg":qZ,"../assets/constellations/cma.svg":_Z,"../assets/constellations/crb.svg":OZ,"../assets/constellations/cru.svg":UZ,"../assets/constellations/crv.svg":NZ,"../assets/constellations/cyg.svg":QZ,"../assets/constellations/del.svg":jZ,"../assets/constellations/dra.svg":GZ,"../assets/constellations/gem.svg":zZ,"../assets/constellations/her.svg":VZ,"../assets/constellations/leo.svg":JZ,"../assets/constellations/lyr.svg":WZ,"../assets/constellations/ori.svg":HZ,"../assets/constellations/peg.svg":YZ,"../assets/constellations/per.svg":XZ,"../assets/constellations/sco.svg":KZ,"../assets/constellations/sgr.svg":ZZ,"../assets/constellations/tau.svg":eee,"../assets/constellations/uma.svg":tee,"../assets/constellations/umi.svg":nee,"../assets/monuments/aboussimbel.webp":oee,"../assets/monuments/alhambra.webp":ree,"../assets/monuments/angkor.webp":see,"../assets/monuments/arc.webp":iee,"../assets/monuments/basile.webp":aee,"../assets/monuments/bigben.webp":cee,"../assets/monuments/borobudur.webp":lee,"../assets/monuments/brandebourg.webp":uee,"../assets/monuments/carcassonne.webp":fee,"../assets/monuments/chambord.webp":dee,"../assets/monuments/chichen.webp":hee,"../assets/monuments/citeinterdite.webp":pee,"../assets/monuments/colisee.webp":mee,"../assets/monuments/djenne.webp":gee,"../assets/monuments/eiffel.webp":yee,"../assets/monuments/gizeh.webp":bee,"../assets/monuments/goldengate.webp":xee,"../assets/monuments/himeji.webp":vee,"../assets/monuments/liberte.webp":Mee,"../assets/monuments/machupicchu.webp":wee,"../assets/monuments/moais.webp":Aee,"../assets/monuments/msm.webp":Cee,"../assets/monuments/muraille.webp":kee,"../assets/monuments/neuschwanstein.webp":Lee,"../assets/monuments/notredame.webp":Eee,"../assets/monuments/pantheon.webp":See,"../assets/monuments/parthenon.webp":Pee,"../assets/monuments/persepolis.webp":Tee,"../assets/monuments/petra.webp":Dee,"../assets/monuments/pise.webp":Bee,"../assets/monuments/pontcharles.webp":Ree,"../assets/monuments/pontdugard.webp":Fee,"../assets/monuments/potala.webp":$ee,"../assets/monuments/sagrada.webp":Iee,"../assets/monuments/saintesophie.webp":qee,"../assets/monuments/shwedagon.webp":_ee,"../assets/monuments/stonehenge.webp":Oee,"../assets/monuments/tajmahal.webp":Uee,"../assets/monuments/templeduciel.webp":Nee,"../assets/monuments/towerbridge.webp":Qee,"../assets/portraits/bach.webp":jee,"../assets/portraits/balzac.webp":Gee,"../assets/portraits/baudelaire.webp":zee,"../assets/portraits/beethoven.webp":Vee,"../assets/portraits/berlioz.webp":Jee,"../assets/portraits/bernhardt.webp":Wee,"../assets/portraits/catherine2.webp":Hee,"../assets/portraits/chopin.webp":Yee,"../assets/portraits/curie.webp":Xee,"../assets/portraits/darwin.webp":Kee,"../assets/portraits/dumas.webp":Zee,"../assets/portraits/eiffel.webp":ete,"../assets/portraits/einstein.webp":tte,"../assets/portraits/elisabeth1.webp":nte,"../assets/portraits/freud.webp":ote,"../assets/portraits/galilee.webp":rte,"../assets/portraits/hugo.webp":ste,"../assets/portraits/lavoisier.webp":ite,"../assets/portraits/lincoln.webp":ate,"../assets/portraits/liszt.webp":cte,"../assets/portraits/louis14.webp":lte,"../assets/portraits/lovelace.webp":ute,"../assets/portraits/marie-antoinette.webp":fte,"../assets/portraits/marx.webp":dte,"../assets/portraits/mendeleiev.webp":hte,"../assets/portraits/mozart.webp":pte,"../assets/portraits/napoleon.webp":mte,"../assets/portraits/newton.webp":gte,"../assets/portraits/nightingale.webp":yte,"../assets/portraits/pasteur.webp":bte,"../assets/portraits/rembrandt.webp":xte,"../assets/portraits/rousseau.webp":vte,"../assets/portraits/sand.webp":Mte,"../assets/portraits/shakespeare.webp":wte,"../assets/portraits/sissi.webp":Ate,"../assets/portraits/tesla.webp":Cte,"../assets/portraits/tolstoi.webp":kte,"../assets/portraits/van-gogh.webp":Lte,"../assets/portraits/verne.webp":Ete,"../assets/portraits/voltaire.webp":Ste}),Tte={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Dte=(()=>{const e={};for(const[t,n]of Object.entries(Pte)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Bte(e){const t=Tte[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Rte(e){const t=Bte(e);return t?Dte[t]??null:null}function Fte(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const r7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function $te(e,t,n=r7){const o=Ite(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return jh("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return jh("pansophie",a.length?a:i,c=>c.id)}function Ite(){const e=new URLSearchParams(location.search).get("famille");return r7.find(t=>t.famille===e)?.famille??null}function qte(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor($e()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const _te=3,Ote=5,Ute=45e3;let ks=!1,Fn=!1,Ul=1,bd=3,gM=0,Xu=0,Nl=[],yb=0,Ql=null,za=!1,bb=null,s7=0;const ip=new Set;function Nte(e,t){const n=setTimeout(()=>{ip.delete(n),e()},t);ip.add(n)}function xd(){for(const e of ip)clearTimeout(e);ip.clear()}const pu=fd({duration:Ute,onExpire:()=>{ks&&!za&&vd(null)}});function Qte(){const e=C("pa_remain");if(!Fn){e.style.display="none";return}const t=Ha(Nl);e.textContent=Ya(t),e.style.display="",H.showDiamonds(t)}function yM(){Ms("pa_lives",bd,Fn?It:3),Qte()}function bM(){return Zn("#pa_props .pa-prop")}function i7(e){const t=e?Rte(e):null,n=t?.cadre===!0;C("pa_play").classList.toggle("avec-portrait",t!==null),C("pa_portrait").classList.toggle("encadre",n),C("pa_question").classList.toggle("sr-only",n);const o=C("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Fte(e.famille)}function a7(){if(!ks)return;xd();const e=$te(Ul,bb);Ql=e,bb=e.famille,za=!1,C("pa_question").textContent=e.question,i7(e);const t=C("pa_props");ie(t),qte(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>vd(r)),t.append(r)}),s7=performance.now(),pu.resume()}function vd(e){if(!ks||za||!Ql)return;za=!0,pu.pause();const t=Ql,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of bM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(H.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&xt.mesurer("pansophie",Math.round(performance.now()-s7)),n){Xu++;const r=Ul*(Fn?1:Ni(Xu));gM+=r,Fn||yb++,rc({gain:r,anchor:C("pa_lecture"),combo:Xu,perfect:!0})}else Xu=0,bd--;Fn&&Nl.push(n),yM(),Fn||(Ul=Math.min(Ote,1+Math.floor(yb/_te))),Nte(jte,n?Sl:fs)}function jte(){if(!ks||!za)return;(Fn?os(Nl)||H.ecoule:bd<=0)?Gte():a7()}function Gte(){ks=!1,pu.stop(),xd();const e=Fn&&!H.ecoule&&eu(Nl);ec("pa_result",e),Fn?(H.report(e),C("pa_finalScore").textContent=`${Nl.filter(Boolean).length} / ${Ii}`,C("pa_finalLevel").textContent=""):(C("pa_finalScore").textContent=`Score ${gM}`,C("pa_finalLevel").textContent=`Niveau ${Ul}`),C("pa_result").classList.add("show")}function c7(){C("pa_question").textContent="",ie(C("pa_props")),i7(null)}function xb(){xd(),Fn=H.active,Ul=Fn?H.level:1,bd=Fn?It:3,gM=0,Xu=0,Nl=[],yb=0,Ql=null,za=!1,bb=null,ks=!0,c7(),C("pa_intro").classList.remove("show"),C("pa_play").style.display="",C("pa_result").classList.remove("show"),yM(),pu.start(Fn),a7()}function zte(){ks=!1,pu.stop(),xd(),C("pa_play").style.display="none",C("pa_intro").classList.add("show"),C("pa_result").classList.remove("show"),c7(),Ul=1,bd=3,Fn=!1,yM()}function Vte(){ks=!1,pu.stop(),xd(),C("pa_result").classList.remove("show")}function Jte(){vd(null)}function Wte(){if(!Ql)return;const e=bM().find(t=>t.textContent===Ql?.bonne)??null;e&&vd(e)}let kA=!1;function Hte(){kA||(kA=!0,C("pa_goBtn").addEventListener("click",xb),sc("pa_againBtn",xb),or(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return C("pa_result").classList.contains("show")?(e.preventDefault(),C("pa_againBtn").click(),!0):C("pa_intro").classList.contains("show")?(e.preventDefault(),C("pa_goBtn").click(),!0):!1;if(!ks||za||!/^[1-4]$/.test(e.key))return!1;const t=bM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),vd(t),!0):!1},{section:"pansophie"}))}const Yte={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:zte,stop:Vte,begin:xb,passer:Jte,reussir:Wte},Ae={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},Xte=-Math.SQRT1_2,Kte=-Math.SQRT1_2,Ku=Ae.vitesse*Ae.duree+1;function Zte(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<Ku;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const x=s-e.cx,M=i-e.cy,b=x*a+M*c,A=x*x+M*M-e.R*e.R;if(b<0&&A>-.001){const w=b*b-A;if(w>0){const k=-b-Math.sqrt(w);k>1e-6&&k<g&&(g=k,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=Ku){g=Ku-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(Ku);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const w=(s-e.cx)/e.R,k=(i-e.cy)/e.R,E=a*w+c*k;a-=2*E*w,c-=2*E*k,u.coups.push({s:f,ang:Math.atan2(k,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function l7(e,t=Ae.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=Zte(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function ene(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function u7(e){return e<0||e>=Ae.duree?0:Math.pow(1-e/Ae.duree,1.6)}function f7(e){const t=Ae.clapotis;return[{delai:0,nb:Ae.anneaux,ecart:Ae.ecart,amp0:1,k0:0},{delai:e.retour/Ae.vitesse,nb:t.anneaux,ecart:Ae.ecart*t.ecart,amp0:t.part*(1-Ae.amorti),k0:2}]}function d7(e,t){const n=u7(t);if(n<=0)return[];const o=[],r=Ae.vitesse;for(const s of f7(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>Ku)continue;const u=Ae.encre*s.amp0*Math.pow(Ae.decroit,i)*n;if(u<.004)continue;const f=Math.max(Ae.traitMin,Ae.trait*(1-Ae.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function tne(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ae.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of d7(e,t)){for(let m=0;m<r;m++)c[m]=ene(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],x=a[g],M=Math.hypot(x.x-y.x,x.y-y.y);if(M>p)continue;let b=f*Math.pow(i,Math.min(y.b,x.b));b*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*Xte+y.uy*Kte;if(b*=1-Ae.reflets*.5*A,A>.15){const w=Ae.filet;n(!0,d*.9,Math.min(1,Ae.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,x.x-x.ux*w,x.y-x.uy*w)}n(!1,d,b,y.x,y.y,x.x,x.y)}}}function nne(e,t){const n=Ae.cases,o=Ae.tau,r=Ae.vitesse,s=1-Ae.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of d7(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,x=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[x]=i[x]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ae.encre*.3)))*Ae.flex;return i}function one(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function rne(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/Ae.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,k,E,L,S)=>{h[w]=k-t/2,p[w]=E-t/2,m[w]=L,g[w]=S},x=(w,k,E,L)=>y(w,k+s*Math.cos(L),E+s*Math.sin(L),-Math.cos(L),-Math.sin(L)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let k=w*d,E=0;for(;E<7&&k>=M[E];)k-=M[E++];E===0?y(w,s+k,0,0,1):E===1?x(w,o-s,s,-Math.PI/2+k/s):E===2?y(w,o,s+k,-1,0):E===3?x(w,o-s,r-s,k/s):E===4?y(w,o-s-k,r,0,-1):E===5?x(w,s,r-s,Math.PI/2+k/s):E===6?y(w,0,r-s-k,1,0):x(w,s,s,Math.PI+k/s)}const b=(w,k,E)=>w<s?-c*(s-w)/s:w>k-s?E+c*(w-(k-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const k=w.x+t/2,E=w.y+t/2,L=w.cote===0?b(k,o,i):w.cote===1?i+c+b(E,r,a):w.cote===2?i+a+2*c+b(o-k,o,i):2*i+a+3*c+b(r-E,r,a);return(Math.round(L/u*f)%f+f)%f}}}const Ru=1e3/240;function sne(e,t){const n=Ae.cadre,{n:o,pas:r}=t,s=Math.ceil(Ae.duree/Ru),i=new Float32Array((s+1)*o),a=1-Ae.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let w=-u;w<=u;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of f7(e))if(Number.isFinite(w.delai))for(let k=0;k<w.nb;k++){const E=w.amp0*Math.pow(Ae.decroit,k),L=w.delai+k*w.ecart;for(const S of e.rais)for(const P of S.bords){const T=L+P.s/Ae.vitesse;if(T>=Ae.duree)break;const R=Math.round(T/Ru)*o,B=t.indice(P),$=E*u7(T)*Math.pow(a,P.b);for(let q=-u;q<=u;q++){const F=R+(B+q+o)%o;i[F]=i[F]+$*f[q+u]}}}const d=Ru/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),x=new Float32Array(o);const M=Math.floor(s/2)+1,b=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let P=0;P<o;P++){const T=y[P],R=(y[(P+o-1)%o]-2*T+y[(P+1)%o])/(r*r);x[P]=(2*T-g[P]*(1-m)+d*d*(h*R-p*p*T))/(1+m)+i[(w-1)*o+P]*d}const k=Math.min(1,Math.max(0,(Ae.duree-w*Ru)/n.fin)),E=k*k*(3-2*k),L=w%2===0;for(let P=0;P<o;P++){const T=x[P]*E;Math.abs(T)>A&&(A=Math.abs(T)),L&&(b[w/2*o+P]=T)}const S=g;g=y,y=x,x=S}for(let w=0;w<b.length;w++)b[w]=b[w]/A*n.creux;return{n:o,pas:Ru*2,lignes:M,table:b}}function ine(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let L0=0,Dh=!1;function h7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function xM(){Dh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function p7(){L0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(L0),L0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),xM()}function m7(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let Xd=null;function g7(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Xd?.cle===i)return Xd;const a=rne(e,r,s);return Xd={cle:i,contour:a,ondulation:sne(n??l7(e),a)},Xd}function ane(){if(h7())return;const e=m7();e&&g7(e.scene,e.cadre)}function cne(){if(p7(),h7())return!1;const e=m7();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=l7(e.scene),{contour:p,ondulation:m}=g7(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),x=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,b=getComputedStyle(o),A=b.borderTopColor,w=parseFloat(b.borderTopWidth)||1.5,k=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Dh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const L=()=>{d.beginPath();for(let B=0;B<p.n;B++){const $=g[B],q=p.x[B]+p.nx[B]*$,F=p.y[B]+p.ny[B]*$;B===0?d.moveTo(q,F):d.lineTo(q,F)}d.closePath()},S=new Map,P=(B,$,q,F,O,U,W)=>{if(q<.004)return;const J=Math.min(1,Math.round(q*48)/48);if(J<=0)return;const se=`${B?1:0}|${$.toFixed(2)}|${J}`;let oe=S.get(se);oe||(oe={papier:B,w:$,a:J,pts:[]},S.set(se,oe)),oe.pts.push(F,O,U,W)},T=performance.now(),R=()=>{const B=performance.now()-T;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),B>=Ae.duree){L0=0,n.classList.remove("sur-echo"),xM();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),Dh&&(ine(m,B,g),L(),d.clip()),S.clear(),tne(h,B,P),d.lineCap="butt",d.lineJoin="round";for(const se of S.values()){d.strokeStyle=se.papier?yn(k,se.a):yn(x,se.a),d.lineWidth=se.w,d.beginPath();const oe=se.pts;let Ee=NaN,z=NaN;for(let j=0;j<oe.length;j+=4)(oe[j]!==Ee||oe[j+1]!==z)&&d.moveTo(oe[j],oe[j+1]),Ee=oe[j+2],z=oe[j+3],d.lineTo(Ee,z);d.stroke()}d.restore(),Dh&&(L(),d.strokeStyle=yn(A,1),d.lineWidth=w,d.stroke());const $=n.getBoundingClientRect(),q=$.width/s.width||1,F=($.left+$.width/2-r.left)*c-u,O=($.top+$.height/2-r.top)*c-f,U=($.width-M*q)/2*c,W=nne(h,B),J=Ae.contour;d.beginPath();for(let se=0;se<=J;se++){const oe=-Math.PI+2*Math.PI*se/J,Ee=U-one(W,oe)*q;se===0?d.moveTo(F+Ee*Math.cos(oe),O+Ee*Math.sin(oe)):d.lineTo(F+Ee*Math.cos(oe),O+Ee*Math.sin(oe))}d.closePath(),d.strokeStyle=yn(x,1),d.lineWidth=M*q*c,d.stroke(),L0=requestAnimationFrame(R)};return R(),!0}const lne=[[2e3,3200],[3400,5e3],[5200,6800]],LA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let ap="A",gs=0,Ar="idle";function Sr(e){Ar=e,C("pstage").dataset.phase=e}let EA=0,jl=3,ts=0,Ut=!1,Zu=1,Hi=0,Bh=0,Va=[],vb=[];const cp=new Set;function vM(e,t){const n=setTimeout(()=>{cp.delete(n),e()},t);cp.add(n)}let Rh=null;function y7(e,t){MM(),Rh=setInterval(e,t)}function MM(){Rh!==null&&(clearInterval(Rh),Rh=null)}function Ls(){for(const e of cp)clearTimeout(e);cp.clear(),MM()}function une(){if(Ut){const e=LA[H.level-1]??LA[0],t=vb[Math.min(vb.length-1,ts)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return ts<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:ts<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function fne(){const e=D("pRemain");if(!e)return;if(!Ut){e.style.display="none",e.textContent="";return}const t=Ha(Va);e.textContent=Ya(t),e.style.display="",H.showDiamonds(t)}function wM(){C("pHudRounds").textContent=String(ts);const e=D("pHudRoundsWrap");e&&(e.style.display=Ut?"none":""),Ms("pLives",jl,Ut?It:3),fne()}function b7(){cne()||Sa(C("pwave"),"go")}function dne(){Sa(C("psquare"),"pulse")}function pl(e){return(e/1e3).toFixed(2).replace(".",",")}function AM(){Ls(),Sr("countdown");const e=une();ap=e.blind?"B":"A",Zu=e.mul,Hi=e.tol,gs=e.lo+Math.floor($e()*(e.hi-e.lo+1)),C("pstart").style.display="none",C("pHud").style.display="",C("presult").classList.remove("show"),C("pstage").classList.add("show"),C("psquare").classList.remove("pulse"),C("pinstr").textContent=Ut?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;C("pnum").textContent=String(t),y7(()=>{t--,t>=1?(C("pnum").textContent=String(t),ane()):(MM(),hne())},Ut?1e3:760)}function hne(){Sr("target"),C("pinstr").textContent="",C("psquare").classList.remove("pulse"),C("pnum").textContent=ap==="A"?pl(0):"",b7();const e=Date.now();ap==="A"&&y7(()=>{const t=Date.now()-e;t<gs&&(C("pnum").textContent=pl(t))},40),vM(pne,gs)}function pne(){Ls(),Sr("wait"),ap==="A"&&(C("pnum").textContent=pl(gs)),dne(),vM(()=>{C("pnum").textContent="",Sr("ready")},600)}function SA(){if(Ar==="ready")Sr("running"),C("pnum").textContent="",b7(),EA=Date.now();else if(Ar==="running")Sr("result"),CM(Date.now()-EA);else return!1;return!0}function mne(e,t){const n=C("prows");ie(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function gne(e,t,n,o){const r=C("prows");ie(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${pl(gs)} s · toi ${pl(n)} s · écart ${i}${pl(Math.abs(o))} s${a}`,r.append(s,c)}function CM(e){Ls();const t=e-gs,n=Math.abs(t)/gs;let o,r="";if(Hi>0){const i=Math.abs(t);i<=Hi*.2?(o="Parfait",r="good"):i<=Hi*.4?(o="Excellent",r="good"):i<=Hi*.7?o="Bien":i<=Hi?o="Presque":o="Loin"}else n<=.04*Zu?(o="Parfait",r="good"):n<=.08*Zu?(o="Excellent",r="good"):n<=.15*Zu?o="Bien":n<=.25*Zu?o="Presque":o="Loin";ts++;const s=o!=="Loin";if(H.signaler(s?"manche-gagnee":"manche-ratee"),s&&xt.mesurer("parfait",Math.abs(t)),s?(Bh++,rc({scoreEl:C("pHudRounds"),scoreValue:ts,host:C("pHud"),combo:Ut?0:Bh,anchor:C("psquare"),perfect:o==="Parfait",tone:"good"})):(Bh=0,jl--,oc(C("pHud"))),Ut&&Va.push(s),wM(),Ut){const i=Hi*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));mne(s,a)}else gne(o,r,e,t);if(C("pstage").classList.remove("show"),C("presult").classList.add("show"),C("pinstr").textContent="",Ut){vM(()=>{os(Va)?x7():AM()},fs);return}C("pnextBtn").textContent=jl<=0?"Voir le score":"Suivant"}function x7(){Ls(),xM(),Ut||C("presult").classList.remove("show");const e=Ut&&eu(Va);ec("pOver",e),Ut?(H.report(e),C("pOverScore").textContent=`${Va.filter(Boolean).length} / ${Ii}`):C("pOverScore").textContent=`${ts} instants saisis`,C("pOver").classList.add("show")}function yne(){Ls(),Sr("idle"),jl=3,ts=0,Va=[],wM(),C("pHud").style.display="none",C("pOver").classList.remove("show"),C("pstart").style.display="",C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pnum").textContent="",C("pinstr").textContent="",C("psquare").classList.remove("pulse")}function bne(){Ls(),p7(),Sr("idle"),C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pOver").classList.remove("show"),C("pHud").style.display="none",C("pstart").style.display="",C("pnum").textContent="",C("pinstr").textContent="",C("parfait").classList.remove("pdefi")}function Mb(){Ut=H.active,Va=[],jl=Ut?It:3,ts=0,Bh=0,vb=Vt(lne),C("parfait").classList.toggle("pdefi",Ut),wM(),AM()}let PA=!1;function xne(){PA||(PA=!0,C("pgoBtn").addEventListener("click",Mb),C("pnextBtn").addEventListener("click",()=>{jl<=0?x7():AM()}),sc("pOverAgain",()=>{C("pOver").classList.remove("show"),Mb()}),Yo("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||SA()&&e.preventDefault()}),or(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Ar!=="ready"&&Ar!=="running"?!1:(e.preventDefault(),SA(),!0),{section:"parfait",allowWhileTyping:!0}),Hb(()=>{Ar!=="idle"&&Ls()}))}function vne(){!Ut||Ar==="idle"||Ar==="result"||(Ls(),Sr("result"),CM(gs*3))}function Mne(){!Ut||Ar==="idle"||Ar==="result"||(Ls(),Sr("result"),CM(gs))}const wne={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:yne,stop:bne,begin:Mb,passer:vne,reussir:Mne},Ane=.995,wb=e=>parseFloat(e)||0;function lp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){lp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&lp(n,t))}return t}function Cne(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+wb(t.borderTopWidth),{bas:o}=lp(e,{haut:1/0,bas:n});return o>n?o-n+wb(t.paddingBottom):0}function kne(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?wb(getComputedStyle(n).paddingBottom):0)}function Lne(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=lp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Ene(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=kne(e),o=Cne(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Ane)return;const s=Math.round(Lne(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let TA=!1;function Sne(){if(TA)return;TA=!0;const e=Zn(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Ene(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||nX(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Tn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Vi=1/240,DA=.25,Pne=12;class v7{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Tn.longueur*o/Tn.segments;this.reprendre(Array.from({length:Tn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>DA&&(this.t=t-DA);this.t+Vi<=t;)this.t+=Vi,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Tn.segments,i=Tn.longueur*n/s,a=Math.max(0,1-Tn.air*Vi),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Tn.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Vi*Vi,f.y+=h+Tn.poids*n*Vi*Vi}for(let u=0;u<Pne;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Rs=e=>Math.round(e*100)/100;function M7(e){if(e.length<2)return"";const t=e;let n=`M${Rs(t[0].x)} ${Rs(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Rs(t[r].x)} ${Rs(t[r].y)} ${Rs(s.x)} ${Rs(s.y)}`}const o=t[t.length-1];return`${n}L${Rs(o.x)} ${Rs(o.y)}`}function Tne(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Tn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(M7(t))),e.beginPath(),e.arc(r.x,r.y,Tn.epais*Tn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Wc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},Fh={tenu:0,souplesse:.5,suit:1.4},e0=[12,18.5],Dne=12-2.6,ao={trait:1,tranche:.7,ecrit:.6},up=new WeakSet,Ab=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return up.add(n),n},Kd=([e,t])=>[24-e,t],kM=e=>{const t=[Kd(e[0]),Kd(e[1]),Kd(e[2]),Kd(e[3])];return up.has(e)&&up.add(t),t},Bne=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],BA=[Bne,Ab([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Ab([12,20.8],[12,16.2])],RA=[Ab([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],fp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],FA=[kM(fp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Rne=[[12,20.8],[12,22.4]],Fne=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],w7=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},$ne=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},A7=e=>e*e*(3-2*e),$A=e=>Math.max(0,Math.min(1,e));function O2(e,t){const n=[];for(const o of e){const r=up.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(w7(o,s/r))}return t&&n.pop(),n}function C7(e){const t=$A(Math.abs(e-e0[0])/Dne);return A7($A((t-Fh.tenu)/(1-Fh.tenu)))**Fh.souplesse}function k7([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-e0[0],s=t-e0[1],i=Math.cos(o),a=Math.sin(o);return[e0[0]+r*i-s*a,e0[1]+r*a+s*i]}const U2=(e,t)=>k7(e,t*C7(e[0]));function Ine(){const e=fp[0],t=e[3],n=$ne(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Wc.descente];return[r,[r[0],r[1]+Wc.galbeCol],[t[0]+n[0]/o*Wc.galbeEcrit,t[1]+n[1]/o*Wc.galbeEcrit],t]}const L7=Ine(),qne=kM(L7);function IA(e,t){const n=t*C7(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(k7(w7(e,s),n*s**Fh.suit))}return o}function E7(e,t){const n=(c,u,f=!1)=>({pts:O2(c,f).map(d=>U2(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:O2(c.map(kM),f).map(d=>U2(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:O2([c],!1).map(f=>U2(f,-t)),k:u,ferme:!1}),s=[n(BA,ao.trait,!0),o(BA,ao.trait,!0),...RA.map(c=>n([c],ao.tranche)),...RA.map(c=>o([c],ao.tranche)),...fp.slice(1).map(c=>n([c],ao.ecrit)),...FA.slice(1).map(c=>r(c,ao.ecrit))],i=IA(L7,e),a=IA(qne,-t);return{pages:s,ecrits:[n([fp[0]],ao.ecrit),r(FA[0],ao.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function S7(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*A7(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const qA=e=>Math.round(e*1e3)/1e3;function Jr(e,t=!1){return"M"+e.map(n=>`${qA(n[0])} ${qA(n[1])}`).join("L")+(t?"Z":"")}const Or={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},_A=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],OA=1.5*24/Or.taille,UA=[12,22.4],_ne=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,One=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function NA(e,t=!1){const n={dy:0,aile:0,reflets:_A.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Or.soufflePeriode)*One(0,.8,e);n.dy=-3*o,n.aile=Or.pages*o;const r=e-Or.premierReflet;if(r>=0){const s=r%Or.periode;_A.forEach((i,a)=>{const c=(s-a*Or.refletEcart)/Or.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+_ne(c)*(i.a-i.de),long:Or.refletLong*i.l})})}return n}let Cb=!1,QA=0,Zd=!1;const eh=new v7;let $h=null;function Une(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Or.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Nne(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let jA=0;function Nne(e,t){if(t===jA)return;jA=t;const n=E7(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Jr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Jr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Jr(S7(i,OA,OA*ao.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Jr(n.gomme,!0))}function Qne(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:UA[0]+a.x*o,y:UA[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",M7(r)),s?.setAttribute("stroke-width",String(Tn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Tn.epais*Tn.noeud*o))}function jne(e){$h=e}function Gne(e,t){if(e&&!Cb&&(QA=t,Zd=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,$h&&!Zd?eh.reprendre($h,{x:0,y:0},0):eh.pendre({x:0,y:0},0),$h=null),Cb=e,!e)return;const n=(t-QA)/1e3;Une(NA(n,Zd)),Zd||eh.avancer(n,o=>({x:0,y:NA(o).dy})),Qne(eh.points())}function zne(){Cb=!1}const Wo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},P7="http://www.w3.org/2000/svg",Vne="retour",Fu="RETOUR",Ja=11,GA=1.3,Jne=.2*11,Wne=[3.7,13,22.1,32.1,42.5,52.5],Hne=56.2,T7=e=>e*e*(3-2*e),zA=e=>1-(1-e)**3,Hc=e=>Math.max(0,Math.min(1,e)),kb=e=>e*Math.PI/180;function Yne(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function Xne(){return Math.min(Wo.largeur,Wo.largeur*(1-Math.cos(kb(Wo.ouverture))))}function VA(e,t){const n=Wo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Ja+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*Xne(),vy:a+n.fuiteY*n.hauteur}}function Kne(e,t){const n=Wo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Ja};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Ja};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Zne(e,t,n,o){const r=Wo;if(o<0)return{x:e.lettres[t],y:Ja,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Hc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-T7(Hc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function t0(e){return{angle:Wo.ouverture,lettres:e.lettres.map(t=>({x:t,y:Ja,sx:1,sy:1,opacite:1,dedans:!1}))}}function D7(e){return Math.max(...e.map((t,n)=>n*Wo.decalage+t.duree))}function eoe(e){const t=Wo;return D7(e)+t.fermeture*1.9+t.tenue+t.reouverture}function toe(e,t,n){const o=Wo,r=D7(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return t0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Zne(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Ja,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Hc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Hc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=Hc((n-a)/o.reouverture);return{angle:o.ouverture*zA(u),lettres:e.lettres.map(f=>({x:f,y:Ja-o.revient*(1-zA(u)),sx:1,sy:1,opacite:T7(Hc(u*1.4-.25)),dedans:!1}))}}function Lo(e,t){const n=document.createElementNS(P7,e);return n.setAttribute("class",t),n}function Fs(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const noe=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function ooe(e){const t=Wo;ie(e),e.setAttribute("aria-label",Vne);const n=document.createElementNS(P7,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Lo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Lo("rect","");o.append(s);const i=Lo("rect","porte-embrasure"),a=Lo("g","porte-lettres"),c=Lo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...Fu].map(S=>{const P=Lo("text","porte-lettre");return P.textContent=S,P}),f=Lo("path","porte-trait"),d=Lo("path","porte-trait"),h=Lo("circle","porte-poignee"),p=Lo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Wne,g=Hne;function y(){const S=Lo("text","porte-lettre porte-mesure");n.append(S);const P=R=>(S.textContent=R,S.getComputedTextLength?.()??0),T=P(Fu);if(T>0){const R=Number.parseFloat(getComputedStyle(S).letterSpacing),B=Number.isFinite(R)?R:Jne;g=T-B,m=[...Fu].map(($,q)=>P(Fu.slice(0,q))+(P(Fu[q])-B)/2)}S.remove()}let x=VA(g,m),M=[],b=0;function A(){x=VA(g,m),M=x.lettres.map((T,R)=>Kne(x,R)),b=eoe(M);const S=t.perspective*t.largeur*Math.sin(kb(t.ouverture)),P=x.yB+S+t.trait;Fs(n,{viewBox:`0 0 ${x.large} ${P}`,width:x.large*GA,height:P*GA})}function w(S){const{x0:P,xR:T,yT:R,yB:B}=x,$=kb(S.angle),q=T-t.largeur*Math.cos($),F=t.perspective*t.largeur*Math.sin($),O=Math.max(0,Math.min(q,T)-P);Fs(i,{x:P,y:R,width:O,height:t.hauteur}),Fs(s,{x:P-30,y:R-3,width:O+30,height:t.hauteur+6}),Fs(d,{d:`M${T} ${R}L${T} ${B}L${q} ${B+F}L${q} ${R-F}Z`}),Fs(f,{d:Yne(P,T,q,R,B)});const U=Math.abs(T-q)/t.largeur,W=.2,J=q+(T-q)*W,se=R-F*(1-W),oe=se+(B+F*(1-W)-se)*t.poigneeY,Ee=U>=.2;Fs(h,{cx:J,cy:oe,r:t.poigneeEpais*.75,opacity:Ee?1:0}),Fs(p,{x1:J,y1:oe,x2:J+(Math.sign(T-q)||1)*t.poignee*U,y2:oe,"stroke-width":t.poigneeEpais,opacity:Ee?1:0}),u.forEach((z,j)=>{const Y=S.lettres[j],re=Y.dedans?c:a;z.parentNode!==re&&re.append(z),Fs(z,{transform:`translate(${Y.x} ${Y.y}) scale(${Y.sx} ${Y.sy})`,opacity:Y.opacite})})}let k=0,E=!1;const L=qi({step(){k+=1},draw(){const S=k*1e3/eo-t.premier,P=S<0?-1:S%t.periode,T=P<0||P>=b;T&&E||(E=T,w(T?t0(x):toe(x,M,P)))}});return A(),w(t0(x)),{demarrer(){y(),A(),w(t0(x)),k=0,E=!0,!noe()&&!L.running&&L.start()},arreter(){L.stop(),w(t0(x))}}}const dp="http://www.w3.org/2000/svg",wf=" ",ns={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},roe={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},n0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let gi=!1,Af=null,Gl="pixele",Ns=null,ha="",LM=null,B7=()=>{};function ce(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function $u(e,t,n){const o=document.createElementNS(dp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const $n=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Fi=(e,t,n)=>`${$n(e)} ${e>1?n:t}`;function hp(e,t,n){const o=ce("p","carnet-legende");return o.append(ce("b","",t),n),e.append(o),o}const soe=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function ioe(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ce("small","","min")),e.append(o,ce("small","","s"))}const aoe=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function coe(){const e=ce("div","carnet-vol"),t={duree:r0($9),score:r0("zephyr"),distance:r0(F9)},n=xt.dernierVol;for(const[o,r]of soe){const s=t[o],i=ce("div","carnet-vol-case");i.append(ce("div","carnet-etq",r));const a=ce("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?ioe(a,s):o==="distance"?a.append($n(s),ce("small","","m")):a.textContent=$n(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ce("div",u?"carnet-suite battu":"carnet-suite"),d=ce("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ce("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?aoe(c):o==="distance"?`${$n(c)} m`:$n(c);f.append(d,ce("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${wf}: ${p}`)),i.append(f)}e.append(i)}return e}function loe(){const{n:e,nuls:t}=xt.vols;if(e===0)return null;const n=`sur${wf}${$n(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${$n(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ce("div","carnet-nuls",o)}function R7(e,t,n=!1){const o=ce("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ce("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ce("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&ha&&(ha="",pp()),EM(e),C("carnetFermer").focus({preventScroll:!0})}),o}function F7(){const e=new Map(cr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:xt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function uoe(e){if(e==="pixele"){const t=F7().titres.length;return["films",t>0?Fi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=xt.reconnus("carte").length;return["pays",t>0?Fi(t,"pays","pays"):"pays"]}return null}const foe=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function doe(){const e=ce("div","carnet-liste");for(const t of yl){const n=xt.niveaux(t),o=ce("div",t===Gl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ce("button","carnet-jeu-nom",Dy[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Gl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${Dy[t]}, ${Fi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ce("span","carnet-jeu-tete");i.append(r);const a=uoe(t);a&&i.append(R7(a[0],a[1]));const c=ce("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ce("i",foe(u)));o.append(i,c),o.addEventListener("click",()=>moe(t)),e.append(o)}return e}function hoe(e,t){const{haut:n,rayon:o,bord:r}=n0,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*n0.pas],c=document.createElementNS(dp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,x=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append($u("line",x?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append($u("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/n0.grains-.1}`}));else{const m=u.gagnes>0;c.append($u("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append($u("circle","carnet-coeur",{cx:d,cy:h,r:n0.coeur}))}const p=$u("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function $7(){const e=D("carnetMontee");e&&(ie(e),e.append(hoe(xt.niveaux(Gl),e.clientWidth||n0.largeur)))}const Iu=e=>`moy. ${$n(e/1e3,1)}${wf}s`,poe={pixele:Iu,memoire:Iu,carte:Iu,compte:Iu,pansophie:Iu,code:e=>`${$n(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${wf}${$n(e/1e3,2)}${wf}s`};function I7(){const e=C("carnetDetail");ie(e);const t=ce("div","carnet-anneaux");t.id="carnetMontee";const n=ce("div","carnet-chiffres");for(const o of xt.niveaux(Gl)){const r=ce("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ce("span","",Fi(o.joues,"joué","joués")),ce("span","",Fi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ce("b","",poe[Gl](o.moyenne)))),n.append(r)}e.append(t,n),$7()}function moe(e){Gl=e;for(const t of Zn(".carnet-jeu",C(ns.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}I7()}function goe(){const e=C(ns.stats);ie(e);const t=ce("div","carnet-sous-vol"),n=loe();n&&t.append(n),t.append(R7("jour","vol du jour",!0));const o=ce("div","carnet-tete-vol");o.append(coe(),t);const r=ce("div","carnet-jeux"),s=ce("div","carnet-detail");s.id="carnetDetail",r.append(doe(),s),e.append(o,r),I7()}function yoe(){const e=C(ns.films);ie(e);const{titres:t,annees:n}=F7();if(t.length===0){hp(e,"Aucun titre",` reconnu sur ${$n(cr.length)}`),e.append(ce("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}hp(e,Fi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${$n(cr.length)}`);const o=ce("div","carnet-films");for(const r of t.slice().reverse()){const s=ce("div","carnet-film");s.append(ce("span","carnet-titre",r),ce("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function boe(e){const t=xP(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(dp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(dp,"path");return c.setAttribute("d",t.d),a.append(c),a}function pp(){const e=C(ns.pays);ie(e);const t=new Set(xt.reconnus("carte")),n=Ns?Ns.filter(i=>t.has(i.fr)).length:t.size,o=Ns?` sur ${$n(Ns.length)}`:"",r=n>0?hp(e,Fi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):hp(e,"Aucun pays",` reconnu${o}`);if(ha&&t.has(ha)&&r.append(` · ${ha}`),!Ns)return;const s=ce("div","carnet-pays carnet-corps");for(const i of Ns){if(!t.has(i.fr)){const c=ce("div","carnet-case");c.append(ce("span","carnet-point")),s.append(c);continue}const a=ce("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(boe(i)),a.addEventListener("click",()=>{ha=i.fr;const c=e.scrollTop;pp(),e.scrollTop=c}),s.append(a)}e.append(s)}function xoe(){const e=C(ns.jour);ie(e);const t=ce("div","carnet-jour"),n=ii.resultat(),o=ce("div","carnet-ligne");n.essais===0?o.append(ce("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${$n(n.meilleur)}`:"Aucun vol fini",ce("span","",` · ${Fi(n.essais,"essai","essais")}`));const r=ce("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{mp(),ii.armer(),B7()}),t.append(ce("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function EM(e,t=!0){const n=ns[e??"stats"],o=ns[Af??"stats"],r=C(n);if(!(n===o&&r.classList.contains("ouverte"))){C("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(ns)){const i=C(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Af=e,C("carnetTitre").textContent=roe[e??"stats"]}}function JA(){const e=Af;e&&(EM(null),C(ns.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function voe(){return gi}function SM(e){Gne(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Moe(){const e=D("carnet");gi||!e||(gi=!0,ha="",goe(),yoe(),pp(),xoe(),Ns||bP().then(t=>{Ns=t,gi&&pp()},()=>{}),EM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),LM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function mp(e=!1){if(!gi)return;gi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),LM?.arreter(),zne(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function woe(e){B7=e;const t=C("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Moe()}),LM=ooe(C("carnetFermer")),C("carnetFermer").addEventListener("click",()=>{Af?JA():mp(!0)}),window.addEventListener("resize",()=>{gi&&$7()}),or(n=>!gi||n.key!=="Escape"?!1:(Af?JA():mp(!0),!0),{section:"home",priority:1})}const th={fenetre:450,appui:120,lent:400};function WA(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Aoe{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>th.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/th.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-th.fenetre&&r.t<=t-th.appui);return o.length?WA(o):n.length?WA(n):null}}const Ih=3e3,q7=1.2,Lb=60,$s=20,Ur=.75,Cf=42*Ur,_7=23*Ur;function Coe(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const koe=(()=>{const e=Coe(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<Ih-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Cf/Ur;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Ur});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Ur});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Ur});else{const c=(25+e()*33)*Ur,u=(9+e()*9)*Ur;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function Loe(e,t){return((e.x-t)%Ih+Ih)%Ih-Lb}function O7(e,t){const n=[];for(const o of koe){const r=Loe(o,e);r<-Lb||r>t+Lb||n.push({...o,x:r})}return n}function HA(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function YA(e,t,n,o){for(const r of O7(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+_7;e.fillStyle=Ke;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Cf,i+c*a),e.lineTo(s+Cf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=V,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")HA(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Ur);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&HA(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const vc=.5;class Eoe{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*$s)*vc),u=Math.ceil((n+2*$s)*vc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(vc,0,0,vc,$s*vc,$s*vc),a.globalAlpha=1,a.clearRect(-$s,-$s,t+2*$s,n+2*$s),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),YA(a,n,t,o)):YA(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Oe=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},zl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Vl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Soe=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function U7(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const go={descente:56,remontee:38,pose:40},Md=(()=>{let e=0;const t={};for(const n of Object.keys(go))t[n]=e,e+=go[n];return t.fin=e,t})(),Poe=Md.fin,XA=440,KA=22,Toe=.82;function N7(e,t){const n=Md,o=-t*Toe;if(e<n.remontee){const r=e/go.descente;return XA+(o-XA)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/go.remontee;return o+(KA-o)*Vl(r)}if(e<n.fin){const r=(e-n.pose)/go.pose;return KA*(1-Vl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Doe(e,t){const n=U7(),o=Md;if(n.saut=N7(e,t),e<o.remontee){const r=e/go.descente,s=Oe((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/go.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Oe(r),n.sy=.96+.04*Oe(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/go.pose,s=1-Oe(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Boe(e,t){const n=Md,o=[],r=N7(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Oe(e/go.descente*1.6):1-Oe((e-n.remontee)/go.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(go.remontee+go.pose);o.push([0,1/(1+Math.max(0,r)/70),Oe((s-.4)/.6)])}return o}const Mc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Roe(e){const t=(e%400+400)%400;let n=0;for(;n+1<Mc.length&&Mc[n+1][0]<=t;)n++;const o=Mc[(n+Mc.length-1)%Mc.length][1],[r,s]=Mc[n],i=Oe((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function ZA(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Eb=170,Q7=300,qh=34;function Foe(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(ZA(e%197),ZA(e%431-14)),peur:0,regard:Roe(e),rieur:!1};if(t&&e>=Eb){const r=(e-Eb)%Q7;if(r<10){const s=Oe(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<qh){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<qh+10){const s=Math.sin(Math.PI*(r-qh)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const En={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},PM=Math.PI/2;function $oe(e){return-PM*Soe((e-En.rotation)/En.rotationDuree)}const Ioe=!1;function j7(e,t){return 0}function qoe(e){const t=(n,o)=>({k:zl(n/En.flecheTrace),alpha:1-Oe((n-o)/14)});if(e>=En.fleche&&e<En.flecheFin+14)return t(e-En.fleche,En.flecheFin-En.fleche);if(e>=En.rappel){const n=(e-En.rappel)%En.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function G7(e){return e===270||e===-90?1:-1}const Yi={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function z7(e,t=Math.random){const n=()=>({tours:Math.min(Yi.toursMax,Math.floor(t()*(Yi.toursMax+1)))+.25,duree:Math.round(Yi.dureeMin+t()*(Yi.dureeMax-Yi.dureeMin))});return{oiseau:{...n(),tours:Yi.oiseau},lettres:Array.from({length:e},n)}}function _oe(e){return 1-(1-Math.max(0,Math.min(1,e)))**Yi.freinage}function V7(e,t,n=.25){return t*n*4*PM*(1-_oe(e))}const J7={ecart:5};function Ooe(e){return Math.max(0,...e.lettres.map((t,n)=>n*J7.ecart+t.duree))}function Uoe(e,t,n,o){return V7((t-e*J7.ecart)/o.duree,n,o.tours)}const Sb=34;function Noe(e,t,n){return(e+t*PM)*(1-Vl(n/Sb))}const Qoe=34;function joe(e,t,n){if(!(n||!(t>=0&&t<Qoe))){if(t<7){const o=zl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const gp=60;function Goe(e){return e===null||e<=0?1:1-2*Oe((e-10)/35)}function TM(e,t){return t.h>0?e.h/t.h:1}function zoe(e,t,n,o){const r=TM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of O7(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Cf):d.x;f.push({t:"gate",x:i(p),w:Cf/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+_7)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function Voe(e,t){return q7/TM(e,t)}function Joe(e,t,n){const o=TM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Woe(e){return Vl(e/gp)}function Hoe(e){return Oe((e-gp*.4)/(gp*.6))}const Pt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function W7(){const e=Pt.touche-Pt.entre,t=Pt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Pt.entre,plane:Pt.entre+e*.38,freine:Pt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const H7=(22.4-12)/24,no=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function N2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function nh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function e6(e){const t=Pt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Pt.ecart+n:e.oiseau.gauche-Pt.ecart-n,a={x:e.cible.x+8*Pt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function Yoe(e){return[[e.entre,Pt.battements],[e.plane-.06,Pt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function Xoe(e){return[[e.entre,Pt.ailes],[e.plane-.06,Pt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Pt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function Koe(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const wc=1/240;class Zoe{constructor(t){this.scene=t}horaire=W7();signature="";phases=[];parcours=[];longueurs=[];ficelle=new v7;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+H7*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=Yoe(n),r=Math.ceil((n.fin-n.entre)/wc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*wc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let x=0;g<n.plane?x=1+.55*y:g<n.freine?x=1-.25*no(n.plane,n.freine,g):g<n.touche&&(x=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=x*wc,a+=2*Math.PI*N2(o,g)*wc}const u=i[Math.round((n.touche-n.entre)/wc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=e6(this.scene),d=[0];let h=nh(f,0);for(let m=1;m<=400;m++){const g=nh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/wc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=e6(o),i=Pt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=nh(r,c);const d=nh(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=N2(Xoe(n),t);t>n.freine+.08&&t<n.touche&&(p=Pt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=N2(Koe(n),t)+p*Math.sin(h);const g=i*26*no(n.touche-.02,n.touche+.06,t)*(1-no(n.saut-.14,n.saut-.02,t));let y=m+g,x=0,M=1,b=1;if(a<1){const A=.18-.1*no(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),x=Math.max(-8,Math.min(8,d*2))*(1-no(n.freine-.1,n.freine+.1,t)),x+=-13*no(n.freine-.06,n.freine+.2,t)*(1-no(n.touche-.1,n.touche,t));const w=no(n.plane-.05,n.plane+.15,t)*(1-no(n.freine-.15,n.freine,t))*no(o.nom.bas+20,o.nom.bas+110,f),k=2*Math.PI*(t-n.plane)/1.4;u+=Pt.balance*Math.sin(k)*w,x+=7*Math.cos(k)*w,y+=5*Math.cos(k)*w,m-=5*Math.cos(k)*w}else{const A=(L,S)=>t>=L?S*Math.exp(-(t-L)/.08)*Math.cos((t-L)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);b=1-w,M=1+.6*w;const k=(L,S,P)=>t>=L?S*Math.exp(-(t-L)/.28)*Math.sin((t-L)*P):0;if(x=k(n.touche,-11*i,13)+k(n.reTouche,Pt.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const L=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*L*L*(3-2*L),f=o.cible.y-9*i*4*L*(1-L)}else u=o.cible.x,f=o.cible.y;const E=no(n.repos,n.fin,t);x*=1-E,M=1+(M-1)*(1-E),b=1+(b-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=no(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:u,y:f,rot:x,ex:M,ey:b,aG:y,aD:m,fini:t>=n.fin}}}let t6=null;function ere(){return typeof Path2D>"u"?null:(t6??=Fne.map(e=>new Path2D(e)),t6)}let Ac=null;function tre(e){return Ac??=document.createElement("canvas"),(Ac.width!==e.width||Ac.height!==e.height)&&(Ac.width=e.width,Ac.height=e.height),Ac.getContext("2d")}function nre(e,t,n,o,r){const s=ere();if(!s||t.fini)return;const i=tre(e.canvas);if(!i)return;const a=n/24,c=o/a,u=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+H7*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,x=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||x<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,x),i.setTransform(f),i.save(),u(i);const M=E7(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(Jr(A.pts,A.ferme)));i.lineWidth=c*ao.tranche,i.stroke(new Path2D(Jr(Rne))),i.globalCompositeOperation="destination-out";const b=new Path2D(Jr(M.gomme,!0));i.lineWidth=c+2*Wc.marge,i.fill(b),i.stroke(b),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,x,m,g,y,x),e.restore(),e.save(),u(e),e.lineWidth=c*ao.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(Jr(A.pts)));for(const A of M.bords)e.fill(new Path2D(Jr(S7(A,c,c*ao.ecrit),!0)));e.translate(0,Wc.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const uo={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},ore='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',rre=44,Y7=30,X7=34,K7=9;(uo.texte.length-1)*K7+Y7+X7;function sre(e,t){return`${e.poids} ${t}px ${ore}`}function Z7(e,t,n){e.font=sre(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function n6(e,t,n,o,r){const s=Z7(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function o6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=Z7(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*K7,p=Math.max(0,Math.min(1,h/rre)),m=Math.max(0,Math.min(1,(h-Y7)/X7)),g=m*m*(3-2*m),y=e.measureText(d).width,x=a?.(f)??0,M=u,b=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=V,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=V,e.fillText(d,M,n))};if(e.save(),x!==0){const A=r*.36;e.translate(u+y/2,n-A),e.rotate(x),e.translate(-(u+y/2),-(n-A))}b(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const Wr=3,kf=20,r6=kf+Md.remontee,Jl=kf+Poe,Q2=W7().fin*60,eT=Jl-30,ire=12,are=72,tT=60,cre=40,lre=90,Qe={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let yi=null,Pr=null,Pb=null,nT=0,ae=0,Me="repos",Be=!1,yp=0;const $t=1/0;let Wl=$t,Hl=$t,nr=$t,E0=-1,bp=0,oT=Math.random,Ea=z7([...uo.texte].length,oT),Lf=0,xp=0,j2=null,Ho=$t,Dm=$t,wd=$t,Ad=$t,vp=$t,Bm=!1,Mp=null,Qn=null,bi=null,yo=null,_o={x:0,y:0},Ef=!1,Sf=!1,zn=null,S0=!1,bo=!1,DM=$t,Rm=0,_h=1,Tb=0,P0=null,Pf=!1,xi=null,Tf=!1;function ys(){return typeof matchMedia=="function"&&matchMedia(_f).matches}function ure(){if(!bo)return null;if(xi)return xi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const fre=56;function vn(){const e=Pr?.width??0,t=Pr?.height??0,n=t>e,o=t/2,r=ure();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+fre:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function rT(e){return e.h/2-11*Wr-(e.port?56:22)}function sT(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Pr||!t)return null;const n=Pr.ctx,o=uo.taille*e.titreEch,r=n6(n,e.cx,uo,o,0),s=n6(n,e.cx,uo,o,[...uo.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*Wr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function s6(e,t){if(!Be&&e<kf)return null;let n=t.cx,o=t.cy,r=Wr,s;Be?s=U7():e<Jl?s=Doe(e-kf,rT(t)):s=Foe(e-Jl,Me==="repos"),n+=s.dx,Be||joe(s,e-Wl,ys());let i=0;if(e>=Hl&&e<nr){const h=e-Hl;i=j7();const p=(h-En.rotation)/En.rotationDuree;!Be&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-nr;if(a>=0&&!Be&&Ioe){i=Noe(bp,E0,a);const h=Math.abs(bp+E0*(Math.PI/2));if(h>.1&&a<Sb){const p=a/Sb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Oe(p*1.4)))}}else if(a>=0&&!Be&&a<Ea.oiseau.duree){const h=a/Ea.oiseau.duree;i=V7(h,E0,Ea.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Oe((h-.75)/.25))}Me==="calibre"&&e>=Ho&&(n+=_o.x,o+=_o.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(_o.x,_o.y)/12)));const c=e-wd;!Be&&c>=0&&c<tT&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-Ad;if(f>=0&&Qn)if(f<Qe.elan){const h=Oe(f/Qe.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Qe.elan)/(Qe.pose-Qe.elan)),p=Vl(h);n=Qn.de.x+(Qn.vers.x-Qn.de.x)*p,o=Qn.de.y+(Qn.vers.y-Qn.de.y)*p,r=Wr+(1-Wr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-Oe(h*2)}let d=o+s.dy*(r/Wr)-s.saut*(r/Wr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const x=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-x/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function dre(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=V,Ip(e,t.o.queue),e.fill(),t.o.rieur?sR(e):Uf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function hre(e,t,n){if(t.ombre<=0)return;const o=ae-kf;if(!Be&&o>=0&&ae<Jl){for(const[i,a,c]of Boe(o,rT(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Wr),3.6*s*(t.s/Wr),0,0,7),e.fill(),e.restore()}function pre(){const e=[],t=Math.min(Wl,ae);for(let n=Jl+Eb+qh;n<t;n+=Q7)e.push([n,.45]);return ys()||e.push([Wl+24,.35]),e}function mre(e,t){const n=t.base+11*t.s+3;for(const[o,r]of pre()){const s=ae-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=Ke;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*zl(i)*(.6+u*.3)),n-2-6*zl(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function gre(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function yre(e,t){if(ae<Hl)return;const n=(1-Lf)*(1-Math.min(1,Math.max(0,ae-nr)/10));if(n<=0)return;const o=ae-Hl,r=Be?-Math.PI/2:$oe(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=V,e.lineWidth=1,e.lineCap="round";const a=Be?1:Math.min(1,o/En.trace);if(e.setLineDash([a*640,9999]),gre(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Be?1:Oe((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ae>=nr)return;const c=Be?{k:1,alpha:1}:qoe(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=V,e.fillStyle=V,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*Oe((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function bre(e,t){if(Me==="calibre"&&ae>=Ho){const r=ae-Ho;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=V,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*zl(a),0,7),e.stroke(),e.restore()}return}const o=ae-wd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Oe(r),e.strokeStyle=V,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*zl(r),0,7),e.stroke(),e.restore()}}function xre(e,t){const n=Qn?.cadre;if(!n)return;const o=Oe(t/.5),r=Oe((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=V,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let Yc=0,i6=-1;function iT(e){Math.abs(e-i6)<.004||(i6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function a6(e,t,n){Yc=1-(1-Yc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function BM(){if(!Pr)return;const e=Pr.ctx,t=vn();e.clearRect(0,0,t.w,t.h),Yc=0;const n=ae-Ad;let o=n>=0?1-Oe((n-Qe.voile[0])/(Qe.voile[1]-Qe.voile[0])):1;if(bo){o=Math.min(o,1-Oe((ae-Dm)/lre));const i=1-Oe((ae-DM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Yc=1-(1-Yc)*(1-i*o),e.fillStyle=Ue,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&a6(e,t,o),Pb?.cacher()}else{const i=Be?1:Oe(ae/50);Pf=t.port&&ys(),Pb?.dessiner(t.w,t.h,Rm,i*.85,o,Pf?"couche":"droit"),o>0&&a6(e,t,o)}n>=0&&!bo&&xre(e,(n-Qe.cadre[0])/(Qe.cadre[1]-Qe.cadre[0]));const r=zn&&n<0?zn.etat(ae/60):null;if(Be||ae>=r6){const i=uo.taille*t.titreEch;if(n<Qe.titre[0]||!Qn?.titre)n<Qe.titre[0]&&o6(e,t.cx,t.titreY,uo,i,Be?1/0:ae-r6,S0?0:1,vre());else{const a=Vl((n-Qe.titre[0])/(Qe.titre[1]-Qe.titre[0])),c=Qn.titre,u={...uo,esp:uo.esp+(c.esp-uo.esp)*a};o6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,S0?0:1-Oe((a-.7)/.3))}}const s=s6(ae,t);if(s&&Ef===!1){if(hre(e,s,t),n<0&&mre(e,s),yre(e,t),bre(e,t),n>=Qe.elan&&n<Qe.pose+12){e.save(),e.fillStyle=Ke;for(let i=1;i<=5;i++){const a=s6(ae-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Oe((n-Qe.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}dre(e,s)}r&&zn&&!r.fini&&!S0&&(Tne(e,zn.ficelle.points(),zn.scene.taille/48,V),nre(e,r,zn.scene.taille,1.5,V)),iT(Yc)}function vre(){const e=ae-nr;if(!(Be||!(e>=0)||e>Ooe(Ea)))return t=>Uoe(t,e,E0,Ea.lettres[t])}let Db="";function aT(e){const t=D("accueilMot");if(!t)return;let n="",o="";Me==="tourne"?n="Tourne ton téléphone":Me==="calibre"&&ae>=Ho?(n="Calibre ton téléphone",o="Appuie sur l’écran"):Me==="note"&&(n="C’est noté"),t.classList.toggle("attend",Me==="calibre"&&!Be&&ae-Ho<cre);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Db)return;Db=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Mre(){if(vn().port&&ys()){cT();return}lT()}function cT(){Me="tourne",Hl=ae,Dm=$t,nr=$t,Lf=xp=0,j2=null,P0=null,yo?.(),yo=Bm?i9(e=>{if(Me!=="tourne")return;j2??=e.roll,P0=e.roll-j2;const t=Math.abs(P0);xp=Math.max(0,Math.min(1,(t-12)/30))}):null}function lT(){if(!Bm||Tf){Fb(l6());return}Me="calibre",Ho=ae+l6(),Dm=Ho,bi=new Aoe,vp=$t,yo?.(),yo=i9((e,t)=>{Me!=="calibre"||!bi||ae<Ho||(bi.ajouter(e,t),vp=ae)})}function uT(e){if(!yi||!Pr||Me==="depart"||Me==="parti")return;const t=!Be&&ys()&&!e.port;if(t&&!bo){const n=Pf;Pf=!1;const o=G7(gT());yi.ouvrirApercu(n?(r,s)=>wre(e,o,r,s):void 0),bo=!0,DM=n?-$t:ae,D("taw")?.classList.add("apercu","entree-titre"),dT()}else!t&&bo&&(Fm(),D("taw")?.classList.remove("apercu","entree-titre"),yi.fermerApercu(),bo=!1)}function c6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function wre(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=c6("#tawCanvas",s,i),u=c6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return xi={t:ae,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:zoe(Rm,a,f,t),allure:Voe(a,f)}}const RM=()=>document.querySelector("#taw .g-cadre"),fT=()=>document.querySelector("#taw .g-bande");function dT(){if(!xi)return;const e=ae-xi.t,t=RM(),n=fT();if(e>=gp||!t){Fm();return}const{canevas:o,ecran:r,origine:s}=xi,i=Woe(e),a=Joe(i,r,o),c=Hoe(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function Fm(){xi=null,D("taw")?.classList.remove("liaison");const e=RM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=fT();t&&(t.style.opacity="")}function Are(e){const t=RM();if(!xi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Cre(){const e=Math.max(0,ae-Tb);if(Tb=ae,Be)return;const t=Me==="tourne"&&Bm?Goe(P0):1;_h+=(t-_h)*.3,Rm+=q7*_h*e}let Bb=!1;function hT(e){const t=Bb&&!e.port;Bb=e.port,!(!t||!ys())&&(Me==="repos"||Me==="demande"||Me==="tourne")&&pT()}function pT(){bp=Me==="tourne"?j7():0,nr=ae,E0=G7(gT()),Ea=z7([...uo.texte].length,oT)}function l6(){return nr===$t?0:Math.max(0,nr+Ea.oiseau.duree+ire-ae)}function mT(e){S0=ys()&&!e.port&&Me!=="repos"&&Me!=="demande"}function Rb(){Cre(),hT(vn()),uT(vn()),dT(),Sf&&Me==="repos"&&ae>=eT&&wp();const e=vn();if(Me==="demande")Mp!==null&&(Be||ys()||ae-Wl>=24)&&Mre();else if(Me==="tourne")Lf+=(xp-Lf)*.3,e.port||(nr===$t&&pT(),yo?.(),yo=null,lT());else if(Me==="calibre"&&bi){if(e.port&&ys()){cT();return}const t=bi.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};_o={x:_o.x+(n.x-_o.x)*.3,y:_o.y+(n.y-_o.y)*.3},ae-Ho>are&&vp===$t&&(yo?.(),yo=null,Fb())}else if(Me==="note")ae-wd>=(Be?20:tT)&&Fb();else if(Me==="depart"){const t=ae-Ad,n=D("taw");bo&&t>=Qe.voile[0]&&n?.classList.remove("apercu"),t>=Qe.titreReel&&n?.classList.remove("entree-titre"),t>=Qe.bande&&n?.classList.remove("entree-bande"),t>=Qe.pose&&!Ef&&(Ef=!0,bo?jt.finApercu({garderTenue:Tf}):jt.envol()),t>=Qe.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Qe.fin&&yT()}}function gT(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function kre(){if(Me!=="calibre"||!bi||ae<Ho)return;const e=bi.reference(performance.now());e&&VJ(e),Tf=!0,yo?.(),yo=null,Me="note",wd=ae,_o={x:0,y:0}}function Fb(e=0){if(!yi)return;if(Me="depart",Ad=ae+e,bo){jt.choisirDepart(Qe.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Qn=Are(u6);return}if(Be){yi.ouvrirVol(Tf),jt.envol(),Ef=!0,yT();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),yi.ouvrirVol(Tf),Qn=u6()}function u6(){const e=vn(),t=jt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function yT(){Me="parti",iT(0),Fm(),bo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(yp),yo?.(),yo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),yi?.fermerAccueil()}function bT(e){if(Me==="parti"||(ae=Be?ae+1:(e-nT)/1e3*60,Rb(),Me==="parti"))return;if(mT(vn()),zn&&ae<Q2&&(zn.scene=sT(vn())??zn.scene),zn?.avancerFicelle(ae/60),zn&&ae>=Q2){const n=zn.relaisFicelle();n&&jne(n)}BM(),aT(vn());const t=D("accueilJouer");t&&(t.disabled=Me!=="repos"),SM(Me==="repos"&&!Sf&&(Be||ae>=Math.max(Jl,Q2))),yp=requestAnimationFrame(bT)}function wp(){if(!(Me!=="repos"||voe())){if(SM(!1),!Be&&ae<eT){Sf=!0,F1();return}Sf=!1,Wl=ae,Me="demande",Mp=null,F1().then(e=>{Bm=e,Mp=e,Be&&Rb()}),Be&&Rb()}}function Lre(){if(!Pr)return;Pr.measure(),Bb=vn().port,cancelAnimationFrame(yp),Be=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,nT=performance.now(),ae=0,Me="repos",Wl=Hl=nr=Ho=Dm=wd=Ad=$t,Lf=xp=0,bp=0,S0=!1,vp=$t,Mp=null,Qn=null,bi=null,Ef=!1,Sf=!1,bo=!1,DM=$t,Fm(),Rm=0,_h=1,Tb=0,P0=null,Pf=!1,D("taw")?.classList.remove("apercu"),_o={x:0,y:0},Db="",D("accueilMot")?.classList.remove("on"),ii.quitter(),mp();const e=Be?null:sT(vn());zn=e?new Zoe(e):null,SM(Be),BM(),yp=requestAnimationFrame(bT)}function Ere(e){yi=e,Pb=new Eoe(C("accueilFond")),Pr=Wb(C("accueilCanvas"),()=>{Me!=="parti"&&(uT(vn()),mT(vn()),hT(vn()),BM(),aT(vn()))}),C("home").addEventListener("click",wp),C("home").addEventListener("pointerdown",kre),or(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(wp(),!0),{section:"home"})}const Sre=new Set(["parfait"]),Pre=8e3;let Yl=null,T0=0,oo=null;function xT(){return Yl?D(Yl.section):null}function vT(){return!!xT()?.querySelector(".g-over.show")}function Tre(){oo?.classList.remove("on")}function Dre(){if(T0=0,!Yl||vT())return;const e=xT()?.querySelector(".g-cadre");e&&(oo||(oo=document.createElement("button"),oo.type="button",oo.className="link g-passe",oo.textContent="Je passe",oo.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Bre()})),oo.parentElement!==e&&e.appendChild(oo),oo.offsetWidth,oo.classList.add("on"))}function Bre(){const e=Yl;!e||vT()||e.passer()}function Rre(e){FM(),!Sre.has(e.key)&&(Yl=e,T0=setTimeout(Dre,Pre))}function FM(){T0&&clearTimeout(T0),T0=0,Tre(),oo?.remove(),Yl=null}const Ap=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Fre(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=ht.vie[0]+(ht.vie[1]-ht.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=ht.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,x=Math.sin(g)*m-(ht.monte[0]+(ht.monte[1]-ht.monte[0])*a),M=ht.frein,b=ht.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*ht.flotte*Ap(f*2),k=t/u;return{x:e.x+y*A/M+w,y:e.y+b*f+(x-b)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:k<.75?1:1-(k-.75)/.25}}const $re=ht.effrite+ht.vie[1],Ire={cote:150,haut:140,bas:260};let Oh=null;function $b(){Oh?.boucle.stop(),Oh?.cv.remove(),Oh=null}function qre(){return zh.map(e=>Tx(e,1))}function _re(e,t){return ht.effrite*Ap(e+(t-.5)*.25)}function Ore(e,t){const n=Ap(e/(t*ht.vert));return{vire:n*n*(3-2*n),installe:Ap(e/ht.installe)}}const Ure=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Nre(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Qre(e){if($b(),Nre())return!1;const t=sL(e,Ire);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let P=0;P<i.length;P++)m.push(a[P]*r+i[P]);const{morceaux:g}=ZE(s,r,t.ch,m,{forme:"papier",petite:ht.petit*o,grande:ht.grand*o,long:ht.long},Math.random),y=tS(s,r,m,t);if(!y||!g.length)return!1;let x=1;for(const P of g)x=Math.max(x,Math.hypot(P.cx/o-h,(P.cy/o-p)*2));const M=eS(g),b=qre(),A=g.map((P,T)=>{const R=P.cx/o,B=P.cy/o,$=[0,0,0,0,0,0,0].map(()=>Math.random()),q=b[Math.floor(Math.random()*b.length)]??"#16160F";return{p:{x:R,y:B,ox:h,oy:p,h:$},m:P,place:M.places[T]??{x:0,y:0},depart:_re(Math.hypot(R-h,(B-p)*2)/x,Math.random()),teinte:q,papier:P.pixels.length>=o*o,parti:!1}}),w=yy(s,r,g,M),k=yy(s,r,g,M,P=>Ure(A[P]?.teinte??"#16160F"));if(!w||!k)return!1;let E=0;const L=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const P of A){const T=Fre(P.p,E-P.depart);if(!T)continue;const R=ht.vie[0]+(ht.vie[1]-ht.vie[0])*P.p.h[2],{vire:B,installe:$}=Ore(E-P.depart,R),q=P.m,F=q.x1-q.x0+1,O=q.y1-q.y0+1,U=F/o,W=O/o,J=q.x0/o-P.p.x,se=q.y0/o-P.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*$),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*$),B<1&&(n.globalAlpha=T.alpha*(1-B),n.drawImage(w,P.place.x,P.place.y,F,O,J,se,U,W)),!(B<=0))if(P.papier){n.globalAlpha=T.alpha*B*(1-B),n.drawImage(k,P.place.x,P.place.y,F,O,J,se,U,W),n.globalAlpha=T.alpha*B,n.fillStyle=P.teinte;const oe=q.long?2:3,Ee=q.long?4.5:3,z=U+(oe-U)*B,j=W+(Ee-W)*B;n.fillRect(-z/2,-j/2,z,j)}else n.globalAlpha=T.alpha*B,n.drawImage(k,P.place.x,P.place.y,F,O,J,se,U,W)}n.globalAlpha=1},S=qi({step(){E+=1e3/eo;for(const P of A)P.parti||E<P.depart||(P.parti=!0,y.retirer(P.m));return E<$re?!0:($b(),!1)},draw:L});return iL(t,"zconfettis"),L(),Oh={boucle:S,cv:t.cv},S.start(),!0}const jre=420,f6=280,Gre=50,$m=380,$M=160,Cc=560,MT=180,wT=$M+20+$m,G2=wT+MT,Qs=$M+20+$m,Ib=jre,zre=380,z2=170,qu=1900,AT="rgba(22,22,15,0.08)",CT="var(--slow)",kT="var(--bouclier)",ic=new Map,qb=new Map;let Mo=null,LT=null;function Vre(e,t){for(const n of e)ic.set(n.key,n);LT=t}function _b(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function IM(){D("defiBanner")?.classList.remove("on")}let Js=null,Xl=!1,D0=null,js=null,qM="0%",Cp="0%",Ob=0;function Jre(){Xl&&Im();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),D0=e.parentElement,!D0))return;js=document.createElement("div"),js.dataset.zspacer="1",js.style.height=`${o.bottom-n.top}px`,js.style.width="100%",js.style.pointerEvents="none",D0.insertBefore(js,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=AT};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Ob=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";qM=a(s),Cp=a(i),s&&(s.style.height="100%",s.style.background=CT),i&&(i.style.height="100%",i.style.background=kT,i.style.marginLeft="auto"),document.body.append(e,t),Js=e,Xl=!0,jt.holdGauges(!0)}function Im(){if(Xl){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",qM],["tawWipeFill",Cp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??D0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}js?.remove()}D("zTimebar")?.remove(),jt.holdGauges(!1),Js=null,Xl=!1,D0=null,js=null}let gt=null,Vn=null,o0=null,ml=null;function Wre(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(qm(),gt=document.createElement("div"),gt.id="zHud",gt.style.left=`${o.left}px`,gt.style.top=`${o.top}px`,gt.style.width=`${o.width}px`,gt.style.height=`${o.height}px`,Vn=t.cloneNode(!0),Vn.removeAttribute("id"),Vn.removeAttribute("aria-live"),Vn.style.left=`${r.left+r.width/2-o.left}px`,o0=n.cloneNode(!0),o0.removeAttribute("id"),o0.style.left=`${s.left+s.width/2-o.left}px`,gt.append(Vn,o0),document.body.appendChild(gt),document.body.classList.add("zhud"),ml=e,e.style.visibility="hidden")}let _M=!1,B0=null;function Hre(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Df(){if(!_M||!gt||!Vn)return;const e=parseFloat(gt.style.left)||0,t=parseFloat(gt.style.top)||0,n=e+(parseFloat(gt.style.width)||0)/2,o=Vn.getBoundingClientRect().width,r=lt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Hre():0,a=s+i+o;Vn.style.left=`${n+a/2-o/2-e}px`,r&&lt.placer(n-a/2+s/2,t)}function Yre(){if(OM(),!(!gt||!Vn)){if(_M=!0,typeof ResizeObserver=="function"){B0=new ResizeObserver(()=>Df()),B0.observe(Vn);const e=lt.bloc();e&&B0.observe(e)}Df()}}function OM(){B0?.disconnect(),B0=null,_M=!1}function Xre(){const e=ml,t=gt;ase(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${z2}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${z2}ms ease`,t.style.opacity="0"),ml=null,window.setTimeout(()=>{qm(),e&&(e.style.transition="",e.style.opacity="")},z2)}function qm(){OM(),D("zHud")?.remove(),document.body.classList.remove("zhud"),ml&&(ml.style.visibility=""),ml=null,gt=null,Vn=null,o0=null}function UM(){return Mo?ic.get(Mo)??null:null}function NM(){const e=UM();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Ub(e){if(!Js||!Mo||NM())return;const t=UM();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Js.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Js.offsetWidth):Js.style.transition="none",Js.style.top=`${r.top}px`)}function Nb(e){if(!gt||!Mo||NM())return;const t=UM();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(gt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",gt.offsetWidth):gt.style.transition="none",gt.style.top=`${o.top}px`,Df())}function d6(){Ub(!1),Nb(!1)}function h6(e){return e.filter(t=>t==="plein").length}function p6(e,t){ie(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function Kre(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Zre(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const ese={diamonds(e){if(!Vn)return;const t=Vn;if(t.classList.contains("dia")){const n=h6(Kre(t));p6(t,e),h6(e)>n&&Zre(t),Df();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),p6(t,e),t.style.opacity="1",Df()},170)},entame(e){lt.entamer(e)},time(e){const t=Js?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||H.miseGardee)&&lt.acquire(),bse()}};function tse(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function nse(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function ose(){const e=jt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),jt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Cc}ms ${s}`,`top ${Cc}ms ${s}`,`font-size ${Cc}ms ${s}`,`letter-spacing ${Cc}ms ${s}`,`text-indent ${Cc}ms ${s}`,`font-weight ${Cc}ms ${s}`].join(", "),r.style.left=`${nse(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function rse(){const e=D("tawLives");e&&Zn(".heart",e).forEach((t,n)=>{const o=90+n*Gre;t.style.transition=[`transform ${f6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${f6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function sse(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=$M+20+$m;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function ise(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Ob>0?Ob:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Qs}ms ease`,f.style.backgroundColor=AT;n.style.transition=`background-color ${Qs}ms ease, width ${Qs}ms ${r}`,n.style.backgroundColor=CT,n.style.width=qM,o.style.transition=[`background-color ${Qs*.6}ms ease`,`width ${Qs}ms ${r}`,`margin-left ${Qs}ms ${r}`].join(", "),o.style.backgroundColor=kT,o.style.width=Cp,o.style.marginLeft=`calc(100% - ${Cp})`}function ase(){const e=D("tawLives");if(e)for(const t of Zn(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function cse(){const e=D("tawLives");if(e)for(const t of Zn(".heart",e))t.style.transition=[`transform ${Ib}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Ib*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function lse(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${$m}ms ease`,t.offsetWidth,t.style.opacity="0")}}function use(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Qs}ms ease`,t.style.opacity="1")}}function Kl(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of Zn(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Xl&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of Zn(".zmorph-title"))o.remove()}let Qb=null;function ET(e="taw"){Bf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Qb=o}function Bf(){Qb?.remove(),Qb=null}let jb=null;function fse(e,t,n){if(QM(),!e||!t||!(t.width>0))return;const o=dse(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),jb=o,n?Qre(o):oS(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${zre}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function dse(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of Zn("[id]",t))n.removeAttribute("id");for(const n of Zn("button",t))n.remove();return t.className="zover",fI(t),t}function QM(){jb?.remove(),jb=null}function hse(){Im(),qm(),Bf(),QM(),Kl(),document.body.classList.remove("zdefi")}let Xc=null;const pse="(orientation: landscape) and (max-height: 500px)";function mse(e){const t=ic.get(e);if(!t)return;if(jM(),gt){Yre();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;Xc=document.createElement("div"),Xc.className="zscore-slot",n.insertAdjacentElement("afterend",Xc);const o=Xc,r=lt.origine();window.matchMedia(pse).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>lt.toEl(o))}function jM(){OM(),Xc?.remove(),Xc=null}function gse(e){if(qb.has(e.key))return;const t=D(e.againButtonId);qb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function ST(e){const t=ic.get(e),n=qb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function yse(e,t=1){const n=ic.get(e),o=LT;if(!n||!o)return;Mo=n.key,gse(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),zM()},r.style.display="none"),$i("defi"),H.begin(n.key,t),xt.ramasser(n.key,t),H.setPresenter(ese),document.body.classList.add("zdefi"),IM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),H.setInjecting(!0),o(n.key),H.setInjecting(!1),n.begin(),Rre(n);const u=D(n.section);u&&!_b()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),mse(n.key),requestAnimationFrame(()=>{Ub(!0),Nb(!0)}),setTimeout(()=>{Ub(!1),Nb(!1)},430)};if(_b()){i();return}Rf(!0),setTimeout(()=>Rf(!1),G2+480),Jre(),ET(),hV(),tse();const a=ose();rse(),n.key==="parfait"?lse():sse();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Wre(),s&&(s.style.transition=`opacity ${MT}ms ease`,s.style.opacity="0")},wT),setTimeout(Bf,G2+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(Kl,320)):setTimeout(Kl,120)},G2)}let R0=0;function GM(){R0&&window.clearTimeout(R0),R0=0}function bse(){GM(),R0=window.setTimeout(()=>{R0=0,zM()},cI)}function Rf(e){document.body.classList.toggle("zbascule",e)}let kp=!1,Gb=[];function xse(){for(const e of Gb)clearTimeout(e);Gb=[],kp=!1}function zM(){if(GM(),!Mo||kp)return;const e=Mo,t=ic.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;FM(),t?.stop(),ST(e);const r=H.erreurs,s=H.miseGardee,i=H.end();if(xt.clore(i&&r===0),H.setPresenter(null),IM(),_b()||!Xl){Bf(),m6(e,i,0,r,s),Im(),qm(),Kl();return}kp=!0,Rf(!0),ET(t?.section),fse(n,o,i),m6(e,i,qu,r,s),Kl(),Xre(),Gb=[window.setTimeout(()=>{e==="parfait"?use():ise()},qu-Qs),window.setTimeout(cse,qu-Ib),window.setTimeout(()=>vse(),qu),window.setTimeout(Bf,qu+380)]}function m6(e,t,n,o=0,r=t){const s=ic.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(C("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-aS):0;a>0?window.setTimeout(()=>lt.evaporate(),a):lt.evaporate()}jM(),Mo=null,jt.resumeFromInjection(t,n,o,r)}function vse(){kp=!1,Rf(!1),Im(),QM(),Kl()}function Mse(){xse(),qz(),$b(),jt.arreterSpectateur(),GM(),Rf(!1),FM(),hse(),lt.kill(),jM(),Mo&&(ST(Mo),Mo=null),H.end(),xt.clore(!1),H.setPresenter(null),IM()}let g6=!1;function wse(){g6||(g6=!0,RU(),window.addEventListener("resize",d6),window.addEventListener("scroll",d6,{passive:!0}),or(e=>e.key!=="Enter"||!Mo||!NM()?!1:(e.preventDefault(),e.stopPropagation(),zM(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const _m=[RX,JX,DK,GK,DZ,wne,Yte],VM=["home","taw",..._m.map(e=>e.section)],PT={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Ase(){for(const e of VM){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function Om(){Cse();for(const e of _m)e.stop();H.injecting?jt.suspend():(jt.stop(),lt.kill())}function TT(e){Ase(),e==="home"?C("home").style.display="":C(e).classList.add("show"),document.title=PT[e]??"Déclic"}function Uh(){Mse(),Om(),TT("home"),Lre()}let F0=0;function Cse(){F0&&window.clearTimeout(F0),F0=0,Yo("main").classList.remove("cede")}function kse(){if(F0)return;const e=Yo("main");if(H.injecting||document.body.classList.contains("zbascule"))return Uh();e.classList.remove("monte"),e.classList.add("cede");const t=Jb(e);if(!(t>1))return Uh();F0=window.setTimeout(()=>{Uh(),e.classList.add("monte")},t)}function Lse(e){Om();for(const t of VM)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),jt.preparer({garderTenue:e})}function Ese(e){Om();for(const t of VM)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),jt.apercu(e)}function Sse(){jt.stop(),C("taw").classList.remove("show")}function Pse(){C("home").style.display="none",document.title=PT.taw??"Déclic"}function Tse(e){const t=_m.find(n=>n.key===e);t&&(Om(),TT(t.section),t.begin())}function Dse(){Ere({ouvrirVol:Lse,ouvrirApercu:Ese,fermerApercu:Sse,fermerAccueil:Pse}),Vre(_m,Tse);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",kse);const e=Yo("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Nr=null,V2=null;function Bse(e){if(!Vj()||_O())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();N.origine.x=n.left+t.clientLeft-o.left,N.origine.y=n.top+t.clientTop-o.top}function Rse(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Fse(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const DT=30,$se=3;let y6=DT,b6="",x6=null;function Ise(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=$se)}function qse(e){if(++y6<DT)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...Jj(),n,t.width,t.height];if(!Ise(x6,o)||TR())return;y6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Fse(t.height,n,i);r=Rse(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(x6=o,r!==b6&&(b6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function J2(){if(Nr){Bse(Nr.ctx.canvas);const e=S6(),t=e?performance.now():0;Zj(Nr.ctx,Nr.width,Nr.height),e?.("lavis",performance.now()-t),OO(),qse(Nr.ctx)}MI()}function _se(){if(V2)return;const e=C("lavisFond");Nr=Wb(e,(t,n)=>{N.largeur=t,N.hauteur=n,J2()}),N.largeur=Nr.width,N.hauteur=Nr.height,cy(),document.addEventListener("visibilitychange",()=>{document.hidden||cy()}),V2=qi({step:Fj,draw:J2}),V2.start(),J2()}const Ose=8,Use=90;function Nse(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Ose&&n<=Use?n:0}function Qse(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function v6(e=Qse()){document.documentElement.classList.toggle("ampute",Nse(e)>0)}let M6=!1;function jse(){M6||(M6=!0,v6(),window.addEventListener("resize",()=>v6()))}function Gse(){qT(),jt.install(),TX(),GX(),SK(),NK(),SZ(),Hte(),xne(),DC({onLaunch:yse}),jt.features.relics=!0,wse(),Sne(),_se(),jse(),Dse(),woe(wp),Uh(),document.documentElement.classList.add("pret"),DP().catch(()=>{})}Gse();zb(()=>import("./essai-BDbry1Eh.js"),[],import.meta.url).then(e=>e.installEssai());export{z3 as A,hG as B,Ne as C,pG as D,qF as E,zse as F,yl as G,M1 as H,ax as I,gc as J,ki as K,Za as L,cx as M,Dy as N,_9 as O,Vse as P,oie as Q,eie as R,eo as S,Xse as T,fo as V,Hse as a,Yse as b,FF as c,xx as d,H as e,tie as f,iie as g,nie as h,Zse as i,ie as j,Kse as k,Jse as l,IF as m,tC as n,_m as o,Wse as p,Ia as q,rie as r,sie as s,wp as t,D as u,yQ as v,l as w,aie as x,zM as y,Q3 as z};
