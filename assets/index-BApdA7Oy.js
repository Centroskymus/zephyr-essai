(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const aR="modulepreload",cR=function(e,t){return new URL(e,t).href},j3={},Fx=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=cR(f,o),f in j3)return;j3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":aR,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},c0=[];function lR(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function uR(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function yr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&uR(i.target)?!1:e(i),priority:n};return c0.push(s),c0.sort((i,a)=>a.priority-i.priority),()=>{const i=c0.indexOf(s);i>=0&&c0.splice(i,1)}}let G3=!1;function fR(){G3||(G3=!0,document.addEventListener("keydown",e=>{for(const t of c0)if(!(t.section!==null&&!lR(t.section))&&t.handler(e)===!0)return},!0))}function or(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function lm(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let Fl=null,v1=null;const uf=new Map;function $x(e){Fl=e,uf.clear(),v1=e===null?null:or(lm(`${e}:depart`))}function z3(){return Fl!==null}function Xi(e){if(Fl===null)return;const t=uf.get(e)??0;uf.set(e,t+1),v1=or(lm(`${Fl}:${e}:${t}`))}function M1(e){if(Fl===null)return Math.random;const t=uf.get(e)??0;return uf.set(e,t+1),or(lm(`${Fl}:${e}:${t}`))}function _e(){return v1?v1():Math.random()}const k8="zephyr:",L8=new Map;function Mu(e){try{return localStorage.getItem(k8+e)}catch{return L8.get(e)??null}}function wu(e,t){try{localStorage.setItem(k8+e,t)}catch{L8.set(e,t)}}function T0(e){const t=Mu(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function S2(e,t){const n=Math.max(0,Math.floor(t));return n<=T0(e)?!1:(wu(`best:${e}`,String(n)),!0)}function E8(e){const t=Mu(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function dR(){return E8("reussis")}function hR(e){wu("reussis",JSON.stringify(e))}function pR(){return Mu("reussis")!==null}function mR(){return E8("bandes")}function gR(e){const t=Mu(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function yR(e,t){wu(`vus:${e}`,JSON.stringify(t))}function bR(){const e=Mu("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function xR(e){wu("carnet",JSON.stringify(e))}function vR(){const e=Mu("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function V3(e){wu("jour",JSON.stringify(e))}function MR(e){wu("modeTube",e)}const $l=["pixele","memoire","carte","code","compte","parfait","pansophie"];function ad(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const wR=.2,Qt=3;function S8(e,t){const n=Math.max(0,Qt-Math.max(0,Math.floor(t)));return Math.round(e*n/Qt)}const Ki=Qt;function hc(e,t=Ki){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function pc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function Cs(e){return e.length>=Ki}function Au(e){return Cs(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let _u=null;const _g=new Set;function P2(e,t=null){if(de.active)for(const n of _g)n({signal:e,cible:t})}const Wc=new Map;function J3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!$l.includes(n)||o-t<1||Wc.set(n,ad(o-t))}pR()?J3(dR(),0):J3(mR(),1);function W3(){hR(Object.fromEntries(Wc))}let T2=!1;const K={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return Wc.get(e)??0},jour(e){T2=e},get duJour(){return T2},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<Qt},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&_u?.verdict(e),P2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min(Qt,de.erreurs+Math.max(1,Math.floor(n))),_u?.entame(de.erreurs)),P2(e,t)},ecouter(e){return _g.add(e),()=>_g.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!T2&&de.level>(Wc.get(de.game)??0)&&(Wc.set(de.game,de.level),W3()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){Wc.clear(),W3()},setPresenter(e){_u=e},showDiamonds(e){de.active&&_u?.diamonds(e)},showTime(e){if(!de.active)return;_u?.time(e),e<=0&&(de.ecoule=!0);const t=e<=wR;t!==de.chronoBas&&(de.chronoBas=t,P2(t?"chrono-bas":"chrono-repris"))}},P8=["pixele","carte"],AR=5,Og=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),Ug=()=>Array.from({length:AR},Og),Zr=new Map,Hc=new Map,ma={pixele:[],carte:[]};let ps=null,di={n:0,nuls:0},ia=null;function Xn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function H3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function CR(e){if(!Array.isArray(e))return Og();const t=Xn(e[0]);if(t===0)return Og();const n=Xn(e[2]),o=n>0?H3(e[3]):0;return{joues:t,gagnes:Math.min(t,Xn(e[1])),n,somme:o,meilleur:n>0?Math.min(H3(e[4]),o/n):0}}function kR(){const e=bR(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!$l.includes(i)||!Array.isArray(a))continue;const c=Xn(a[0]);c!==0&&Zr.set(i,{ramassees:c,gagnees:Math.min(c,Xn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!$l.includes(i)||!Array.isArray(a))continue;const c=Ug().map((l,f)=>CR(a[f]));c.some(l=>l.joues>0)&&Hc.set(i,c)}const o=e.vol;Array.isArray(o)&&(ps={duree:Xn(o[0]),score:Xn(o[1]),distance:Xn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Xn(r[0]);di={n:i,nuls:Math.min(i,Xn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of P8){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");ma[i]=[...new Set(c)].slice(-600)}}kR();function Cc(){xR({reliques:Object.fromEntries([...Zr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Hc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...ps?{vol:[ps.duree,ps.score,ps.distance]}:{},...di.n>0?{vols:[di.n,di.nuls]}:{},reconnus:ma})}const At={ramasser(e,t=1){const n=Zr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Zr.set(e,n);let o=null;if(!K.duJour){const r=Hc.get(e)??Ug();Hc.set(e,r),o=r[ad(t)-1]??null,o&&o.joues++}ia={jeu:e,cumul:o},Cc()},clore(e){const t=ia;if(ia=null,!t||!e)return;const n=Zr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),Cc()},mesurer(e,t){const n=ia?.jeu===e?ia.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,Cc())},reconnaitre(e,t){ia?.jeu!==e||ma[e].includes(t)||(ma[e]=[...ma[e],t].slice(-600),Cc())},compte(e){return Zr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Hc.get(e)??Ug()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Zr.get(e)?.ramassees??0)>0},noterVol(e){ps={duree:Xn(e.duree),score:Xn(e.score),distance:Xn(e.distance)},di.n++,ps.score===0&&di.nuls++,Cc()},get vols(){return{...di}},get dernierVol(){return ps},get ramassees(){let e=0;for(const t of Zr.values())e+=t.ramassees;return e},reconnus(e){return ma[e]},oublier(){Zr.clear(),Hc.clear(),ps=null,di={n:0,nuls:0};for(const e of P8)ma[e]=[];ia=null,Cc()}};function L(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function ur(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function lo(e,t=document){return Array.from(t.querySelectorAll(e))}function Va(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function Ix(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ae(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Y3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function LR(e){return lm(`zephyr:${e}`)}function X3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function D2(e){const t=vR();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:X3(t.meilleur),essais:X3(t.essais)}}let Yr=null;const Ci={get actif(){return Yr!==null},armer(e=new Date){Yr=Y3(e)},quitter(){Yr=null},commencer(){if(Yr===null)return null;const e=D2(Yr);return V3({...e,essais:e.essais+1}),LR(Yr)},finir(e){if(Yr===null)return!1;const t=D2(Yr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(V3({...t,meilleur:n}),!0)},resultat(e=new Date){return D2(Yr??Y3(e))}},ER=.5;function SR(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*ER));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function PR(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function w1(e,t,n,o=_e){const r=gR(e),s=SR(t,n,z3()?K3(e):r,o);return z3()&&K3(e).push(n(s)),yR(e,PR(r,n(s))),s}const Ng=new Map;function K3(e){let t=Ng.get(e);return t||Ng.set(e,t=[]),t}function TR(){Ng.clear()}const DR=520,RR=460;function qx(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||DR,d=e.clientHeight||RR,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let T8=null;function cce(e){T8=e}function D8(){return T8}const uo=60,Yc=1e3/uo,Z3=5,BR=600,e5=.01,FR=1e-6;function $R(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function IR(e){const t=$R(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=Yc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<e5*i)return Yc/i;const a=r/Yc,c=Math.round(a);return c>=2&&Math.abs(a-c)<e5*c?Yc*c:r}function Zi(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=BR;)s-=r.shift();const h=IR(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Yc+FR);g>Z3?(g=Z3,o=0):o=Math.max(0,o-g*Yc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function qR(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const Qg=new Set;let t5=!1;function n5(){for(const e of Qg)e()}function _x(e){return Qg.add(e),_R(),()=>Qg.delete(e)}function _R(){t5||(t5=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&n5()}),window.addEventListener("blur",n5))}const Fe=7,Rt=4,be=36,dn=0,ki=3,R8=.7,ff={largeur:655,hauteur:323,min:.85,max:1.5},Ca={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},Ox={reaction:12,allure:.8},jg={garde:40},ot={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},A1={attente:300,descente:800,lecture:700},at={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},B8=58,Ux=460,hn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},o5={pas:30,devant:40},r5=.35,OR=1.6,UR=6,Ih=70,NR=55,QR=1.4,th={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},F8=6,wn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},re={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Zt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},aa={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},te={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},Gg=5,jR=1500,GR=2400,zR=1e3,VR=1300,JR=1.2,WR=.82,HR=1200,$8=1200,YR=60,XR=60,KR=8,ZR=80,gn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},I8=26,C1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],q8={devant:.55,teinte:.87},Xe={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},yt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},_8="500",eB=46,tB=.78,O8="0.022em",W="#16160F",He="#FBFBF9",nB="#0F6435",Nx="#962F11",oB="#006467",Oi="#9468BF",Ui="#12649A",Cu="#008A8E",Ja="#44A766",Wa="#BB8D0C",um=1.9,Vr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},Rr={...Vr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},ku="#AF484D",Li={large:.9,encre:.25,opacite:.6},fm={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},s5=14.4,rB=240,sB=2700,zg={jusqua:25,ecart:.15,voisins:2},iB=25,fn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},Cr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},k1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},oo={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},hi={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Re={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},R2={bouffees:3,ecart:6},et={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},jt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},Qx=22,eo={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},nt="#9A9A90",jx=360,D0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},aB=1800,cB=2700,Vt={dur:jx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},tt={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Se={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ut={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},so={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},lB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},uB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},$t={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},kn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Jt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},It={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},Mn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},xs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},oe={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},gt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},U8={a:360,garde:40},Et={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},i5={debut:1.85,echelon:.8,fondu:.3},ve={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:i5,cadre:{debut:i5.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Il={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},ks={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},fB={irregulier:.45,lent:1.6},Ge={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},R0={bouchee:.35,pouls:.012,poulsMax:1.2},Oo={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Qe={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Ne={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Ur={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},qh={braise:.25,fil:3,grainMin:1.5,grainMax:6},ct={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Ur.reforme*Ur.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},q={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},an={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},dB=42,So={evenements:3,pentes:.4,douceur:11,droit:dB,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},xo={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},Fo={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,souffle:70,pas:.12,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},Ls={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},N8={fondu:.4,etiquette:{vient:.25,part:.6,roule:{de:.4,duree:.5}}},Q8={r:{min:.65,max:1.9,courbe:2.5},a:{min:.45,max:1.15,courbe:1.5},vive:.82,lueur:3.5,lueurForce:.22,scint:{lent:1.5,vite:6,min:.15,max:.5}},ye={roule:1.5,trace:{pas:6,inegal:.45,hors:1.6},rond:{etoiles:48},question:{loin:1.4,en:1.4},cartes:{rentrent:.75,efface:.9,marques:.5},carte:{de:.6,en:.85},tour:{de:.4,en:.85},balle:{de:1.35,eclat:{avant:.05,haut:.03,apres:.8}},verre:{de:1.5,en:2},lignes:{de:1.5,entre:.33,vol:1.5,long:.65,prend:1},joints:{etale:1,vol:1.5},fond:.5},tn={avant:2.2,etoilesAvant:4,envol:.6,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:6,max:480,allume:.2,entre:.4,long:.7,defait:.9,tenue:.35,vol:1.9,r:.6,halo:1.6,vif:.55,calme:.4,joints:{etale:1.2,pres:3}},carte:{pose:1.3,etoiles:{pas:5,arrivee:.9,vol:1.2,volMin:.45,vif:.85,r:.9,ciel:80,attend:.4},trait:{de:.95,en:.35},fond:{de:.75,en:.55},eclat:{de:1.3,haut:1.38,en:2.8,halo:12,rais:14,force:.55}}}},se={prime:240,parait:1.3,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},depart:{corps:11,ecart:6,garde:5,force:.8},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,fond:.92,bord:.3,bordPris:.95},couleurs:{trait:"#C4D4F0",juste:"#5FC98C",faux:"#E8795A"},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},Be={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function cd(e,t=_e){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Kt(e){return cd(e.slice())}function hB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[_e()*e.length|0]}function Uo(e,t){return e+(_e()*(t-e+1)|0)}function io(e,t){return e+_e()*(t-e)}const pB=Math.PI*2,j8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],L1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function G8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function z8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return G8();const o=L1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function V8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function mB(e){const t=L1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=L1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=j8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function dm(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function hm(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=j8(r,s);return[i[0]/q.boule,i[1]/q.boule,i[2]/q.boule]}function Vg(e,t,n,o=0){V8(z8(t,n),e,e),o%60===0&&mB(e)}function gB(e,t,n){const o=new Float64Array(9);return V8(z8(t,-n),e,o),o}function a5(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const B2=(()=>{const e=an.couture.forme,t=1-e,n=[];for(let o=0;o<an.points;o++){const r=o/an.points*pB;n.push(L1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function yB(e){return e<.25?0:e<.55?1:2}function bB(e,t){const n=[[],[],[]],o=B2.length;let r=a5(e,B2[o-1]);for(let s=0;s<o;s++){const i=a5(e,B2[s]);i[2]>0&&r[2]>0&&n[yB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function H(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const ml=tn,Ha=ml.depart.etoiles,ld=1/60,J8=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function W8(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function xB(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function Gx(e,t){return Math.max(0,Math.ceil((t-ml.avant-e.s0)/(e.v0*ld)-1e-9))}function H8(e){return xB(e,e.pas*ld).s-q.profondeur}function zx(e,t=!1){if(e<0)return{verre:1};const n=e*ld,{verre:o,efface:r}=ml.depart;if(t)return{verre:1-J8((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function pm(e){return Math.round(e.fin*997)+31*e.iVrai}const c5=Ha.allume+Ha.joints.etale;function B0(e,t){const n=H(12,e,21,t);let o=0;for(let r=0;r<q.paroi.lignes.n;r++){if(r===e)continue;const s=H(12,r,21,t);(s<n||s===n&&r<e)&&o++}return Math.max(c5,c5+Ha.entre*(o+(H(12,e,22,t)-.5)*.6))}function vB(e,t,n,o,r=!1){return r?zx(t,!0).verre:e<0?1:1-J8((e*ld-B0(n,o))/Ha.defait)}const Y8=Math.max(ml.depart.efface.de+ml.depart.efface.en,ml.depart.verre);function MB(e,t){const n=Math.max(0,Math.min(1,(t-e)*q.longueur/q.loin));return Ha.allume+Ha.joints.etale*(1-n)}function X8(e,t,n,o,r=!1){return r||e<0?"la":n>t?"jamais":e*ld>=MB(n,t)||o<Ha.joints.pres?"parti":"la"}const l5=1,u5=5;function rs(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const wB=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],AB=(e,t)=>(e%t+t)%t;function CB(e,t,n,o){const r=t.length,s=[],i=[],a=(c,l)=>{const f=c<0?n:c>0?o:t;return!!f&&f[AB(l,r)]===1};for(let c=0;c<r;c++)t[c]===1&&wB.forEach(([l,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+l+(d-l)*M,b=M=>f+(h-f)*M;for(let M=0;M<l5;M++){const x=(M+.25+.5*rs(e,c,g,M))/l5,A=.06+.05*rs(e,c,g,M+7),w=.12+.2*rs(e,c,g,M+3),k=y(x)+(c+.5-y(x))*w*2,E=b(x)+(.5-b(x))*w*2;s.push(y(x-A),b(x-A),k,E,y(x+A),b(x+A))}for(let M=0;M<u5;M++){const x=(M+rs(e,c,g+30,M))/u5,A=y(x),w=b(x),k=c+.5-A,E=.5-w,C=Math.hypot(k,E)||1,S=(rs(e,c,g+40,M)-.5)*1.1,T=Math.cos(S),P=Math.sin(S),R=(k*T-E*P)/C,F=(k*P+E*T)/C,I=.06+.12*rs(e,c,g+50,M);i.push(A,w,A+R*I,w+F*I);for(const $ of[.4,.7]){const B=A+R*I*$,O=w+F*I*$;for(const U of[-.7,.7]){const J=Math.cos(U),V=Math.sin(U);i.push(B,O,B+(R*J-F*V)*I*.35,O+(R*V+F*J)*I*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const Vx=Math.PI/2,Jx=Math.PI/4,K8=e=>So.douceur*Math.abs(e)/Vx;function kB(e){return e.k==="g"?K8(e.a):e.a>0?xo.bosseLong:xo.plongeLong}function Z8(e){return(e.a>0?xo.bosse+xo.fond:-8)*Math.PI/180}const nh=12;function eC(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*se.droit/So.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=K8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=se.relief,a=(t?i.long:kB(s))/nh,c=t?Math.sign(s.a)*i.angle*Math.PI/180:Z8(s);for(let l=0;l<nh;l++){const f=c*(Math.sin(Math.PI*(l+1)/nh)-Math.sin(Math.PI*l/nh));n.push({len:a,dth:0,dps:f/a})}}}return n}function LB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:l,dth:f,dps:d}of eC(e,o)){const h=Math.max(1,Math.ceil(l/t)),p=l/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function Wx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return LB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function tC(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const EB=()=>[Jx,Vx];function nC(e){const t=EB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function oC(e){const t={k:"p",a:e()<xo.bosses?1:-1};return t.a=Z8(t),t}const rC=e=>e()<So.pentes?oC(e):nC(e);function SB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function f5(e,t,n){const o=t?.evenements??So.evenements,r=i=>t&&i>0?t.droit:So.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(rC(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=oC(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=nC(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!tC(Wx(s,.5,!0)))return s}return SB(s),s}const Jg=e=>e.k==="g"?`g${Math.round(e.a/Jx)}`:e.a>0?"m":"d";function d5(e){return e.v.map(Jg).join(",")}const Ou=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),_h=(e,t)=>e[Math.floor(t()*e.length)];function F2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function h5(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const p5=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function PB(e,t,n){switch(e){case"miroir":{const o=Ou(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>Jg(t.v[s])!==Jg(t.v[s+1]));if(!o.length)return null;const r=_h(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(F2(t,Math.floor(n()*t.v.length)),t);case"plus":return h5(t,Math.floor(n()*(t.v.length+1)),rC(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=Ou(t,"g");if(!o.length)return null;const r=t.v[_h(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Jx:Vx),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=Ou(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=Ou(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())F2(t,r);return t}case"deplacee":{const o=Ou(t,"p");if(!o.length||t.v.length<2)return null;const r=_h(o,n),s=t.v[r];F2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return h5(t,i,s),t}}}const TB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function DB(e,t){const n=new Set([d5(e)]),o=[],r=cd([...p5],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:_h(p5,t),a=PB(i,TB(e),t);if(!a)continue;const c=d5(a);n.has(c)||tC(Wx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const oh=.05;function RB(e){const t=eC(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/oh)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*oh<=a+f;i++){const p=Math.max(0,i*oh-a);r[i]=c+d*p,s[i]=l+h*p}a+=f,c+=d*f,l+=h*f}for(;i<o;i++)r[i]=c,s[i]=l;return{caps:r,pentes:s,ds:oh,longueur:n}}function sC(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function Wg(e,t){return sC(e.caps,e.ds,t)}function E1(e,t){return sC(e.pentes,e.ds,t)}const iC=Math.PI/180,$2=.05;function BB(e,t){return E1(e,t)-xo.fond*iC}function FB(e,t){const n=q.vitesse,o=xo.allureFond*n,r=xo.gravite*Math.sin(xo.fond*iC)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=xo.plancher*n,a=xo.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function $B(e,t,n){const o=t-q.profondeur,r=Math.max(2,Math.ceil(o/$2)+2),s=new Float64Array(r);let i=0,a=q.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+FB(a,BB(e,f+q.profondeur-q.entree))*n);for(;c+1<r&&(c+1)*$2<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:$2,pas:l}}function ql(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const _=1/60,S1=Math.PI*2,vs=(e,t)=>(e%t+t)%t,mm=(e,t,n)=>Math.max(t,Math.min(n,e));function IB(e=q.vitesse){const t=e/q.longueur;return q.rotation*q.cases/t*q.marge}function m5(e,t=!1,n=0,o=null){const r=o?f5(e,So.retenir,o):f5(e),s=DB(r,e).map(h=>h.chemin),i=cd([r,...s],e),a=RB(r),c=q.entree+a.longueur,l=$B(a,c,_);let f=q.sansTrou;for(let h=Math.round(n/_);h>0;h--)f+=ql(l,f-q.sansTrou)*_;const d={avance:0,vitesse:q.vitesse,tour:0,vitesseTour:0,roulis:0,balle:G8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,eclat:-1,jointsAvant:1/0,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(aC(d)),ud(d),d}function Po(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function kc(e,t,n){const o=Po(e,t);return!!o&&o.trous[vs(Math.floor(n),q.cases)]===1}function aC(e){return vs(-Math.PI/2+e.roulis-e.tour,S1)/(S1/q.cases)}function cC(e){return(e.avance+q.profondeur)/q.longueur}function lC(e){return e.avance+q.profondeur-q.entree}function qB(e,t){const n=q.densite,o=NB(n),r=UB(n),s=GB(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<q.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<q.parts.epars+q.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=g5(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max(q.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:g5(e,l)*f});const d=OB(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const _B=.7;function OB(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function UB(e){return(.08+.22*e)*q.epars}function NB(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function QB(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||jB(n))return;const o=q.cases,r=Math.floor(o/2),s=1+q.ecart,i=Math.round(e.sure),a=vs(i-t+r,o)-r,c=vs(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function g5(e,t){const n=e.ouvertes[0],o=q.cases,r=Math.floor(o/2),s=n?vs(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function jB(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function GB(e){return mm(Math.round(1.6-1.2*(e-.5)),0,3)}function zB(e,t){const n=q.cases,o=new Uint8Array(n),r=t*q.longueur;if(e.sansTrous||r<Math.max(q.entree,e.sansTrou)||r>e.fin-So.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=ql(e.allure,r-q.profondeur),i=IB(s);e.motifs.length||qB(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<q.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=q.immobile-q.prevenance&&QB(e,l.c);const f=a.motif.type==="epars"?i*_B:i;if(e.sure+=mm(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=vs(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=q.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[vs(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=vs(c+b,n);e.ouvertes.some(x=>x.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=q.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function uC(e,t){const n=Po(e,t);n&&(n.givre=CB(t,n.trous,Po(e,t-1)?.trous??null,Po(e,t+1)?.trous??null))}function ud(e){const t=q.longueur;for(;e.suivante*t<e.avance+q.loin+t;)e.rangees.push(zB(e,e.suivante)),e.suivante++,uC(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+q.proche;)e.rangees.shift(),e.base++}function VB(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),gm(t,e.avance)}function Hx(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function gm(e,t){t>e.avance&&(e.avance=t,ud(e))}function JB(e,t=q.roulis){return Math.max(-.5,Math.min(q.roulisMax,e*t))}const kr=1-q.boule,WB=Math.round(Ur.duree/_),HB=e=>{const t=mm(e,0,1);return t*t*(3-2*t)};function YB(e,t){const n=-Math.PI/2+t*_;e.elan={x:kr*Math.cos(n),y:kr*Math.sin(n),vx:t*kr*Math.sin(n),vy:-t*kr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function Hg(e){const t=Ur,n=HB((e.pas*_-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-kr-e.y)*n}}function XB(e,t){const n=Ur;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<kr)return;const r=e.x/o,s=e.y/o;e.x=r*kr,e.y=s*kr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const KB=.03;function ZB(e,t){const n=Hg(t),o=Math.max(1,Math.round(_/Ur.pas));for(let i=0;i<o;i++)XB(t,_/o);t.pas++;const r=Hg(t),s=Math.hypot(r.x,r.y);if(e.roulis=vs(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,S1)-Math.PI,s>kr-KB){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/_;t.w=hm(e.vitesse,-i,e.roulis)}t.pas>=WB&&(e.elan=null,e.roulis=0)}function eF(e){if(!e.elan)return kr;const t=Hg(e.elan);return Math.hypot(t.x,t.y)}function Yx(e){return e.elan?e.elan.w:hm(e.vitesse,e.vitesseTour,e.roulis)}function tF(e,t){t.pas++,e.avance=Math.max(e.avance,H8(t)),ud(e),e.vitesse=t.v0;const n=1-Math.exp(-_/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*_,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,Vg(e.balle,hm(t.v0,e.vitesseTour,e.roulis),_,e.age),e.sortie=Math.max(-1,t.pas-1-Gx(t,e.fin)),e.eclat<0?fC(e):e.eclat++}function fC(e){e.eclat=0,e.jointsAvant=Math.ceil((e.avance+q.loin)/q.longueur)}function nF(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-tn.avant-q.profondeur;const o=Math.round(t/_);for(let r=0;r<o;r++)n-=ql(e.allure,n)*_;Hx(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.eclat=-1,e.jointsAvant=1/0,e.age=Math.max(e.age,Math.round(n/q.vitesse/_)),gm(e,n),e.vitesse=ql(e.allure,e.avance)}function oF(e){if(e.sortie>=0)return;const t=Math.max(e.fin-tn.avant,e.avance+q.profondeur);e.arret??=W8(t,ql(e.allure,t-q.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,H8(e.arret)),ud(e),e.eclat<0&&(e.jointsAvant=-1/0),e.eclat=Math.max(e.eclat,Math.round(tn.etoilesAvant/_))}const y5=Math.ceil(q.grace*q.vitesse*xo.plafond*_/q.longueur)+2;function rF(e,t){for(let n=t-1;n<=t+y5;n++)Po(e,n)?.trous.fill(0);for(let n=t-2;n<=t+y5+1;n++)uC(e,n)}function b5(e,t){const n=mm(t,-1,1);if(e.age++,e.arret){tF(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?Ls.arret:Ls.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-_/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=ql(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*_,ud(e),e.eclat>=0?e.eclat++:!e.elan&&e.avance+q.profondeur+e.vitesse*tn.etoilesAvant>=e.fin-tn.avant&&fC(e),!e.elan&&(e.eclat>=0&&e.eclat*_>=tn.envol||e.avance+q.profondeur>=e.fin-tn.avant)){e.arret=W8(e.avance+q.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*q.rotation*S1,i=1-Math.exp(-_/q.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*_,r?(Vg(e.balle,r.w,_,e.age),ZB(e,r)):(e.roulis+=(JB(e.vitesseTour)-e.roulis)*(1-Math.exp(-_/.15)),Vg(e.balle,hm(e.vitesse,e.vitesseTour,e.roulis),_,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=cC(e),c=Math.floor(a),l=a-c,f=aC(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=q.peur;y++)if(kc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-_/.12)),e.elan)return;if(e.chute>=0){++e.chute>=q.chute&&(rF(e,c),e.chute=-1,e.grace=q.grace);return}if(e.grace>0||!kc(e,c,d))return;const m=q.tolerance;h<m&&!kc(e,c,d-1)||h>1-m&&!kc(e,c,d+1)||l<m&&!kc(e,c-1,d)||l>1-m&&!kc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=q.eclair,e.grace=q.graceImmortel):e.chute=0)}function Xx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:P1(Qe.fils.bleue),rouge:P1(Qe.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function P1(e){return Math.round(e*oe.montee/_)}const T1=P1(1)-1;function dC(e){return Math.min(T1,P1(e))}function sF(e){const t=Qe.eclats,n=[];for(let o=0;o<t.n;o++)n.push(dC(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function iF(e,t,n,o,r){const s=Qe.bandeau,i=[],a=c=>{i.push({c,t:dC(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function hC(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const aF=["tn","dl","sv"];function Kx(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function D1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-U8.garde*uo}function Zx(e){return Kx(e)||D1(e)}function cF(e,t){const n=aF.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function lF(e,t=!1){const[n,o]=t?[th.premierMin,th.premierMax]:[th.ecartMin,th.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function fd(e,t,n=_e){Xi("evenement");const o=cF(t,n),r=lF(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const dd="(hover: none) and (pointer: coarse)";let I2=null;function Lu(){return I2===null&&(I2=typeof matchMedia=="function"&&matchMedia(dd).matches),I2}function Yg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(ff.max,Math.max(ff.min,n)):1}function pC(e){return Lu()?R8*Yg(e,ff.largeur):1}function uF(e,t){return Lu()?R8*Yg(e,ff.largeur)*Yg(t,ff.hauteur):1}function fF(){return Lu()?VR:zR}function dF(e){return Lu()?1+2*e/ki:1}const Mo=3,ev=4,u=mC();function mC(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:Mo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:HR,motesRejetees:[],ondes:[],braise:null,braiseTimer:jR,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:U8.a*uo,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:Xx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return fd(e,null),e}function ym(){u.birdX=u.width/3,u.birdY=u.height*.5}function hF(){const{width:e,height:t}=u;Object.assign(u,mC()),u.width=e,u.height=t,ym(),u.currentSpeed=u.targetSpeed=2.4*pC(e)}function z(e,t,n){return e<t?t:e>n?n:e}function R1(e,t,n,o,r,s,i){const a=z(e,o,o+s),c=z(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function Xg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function tv(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??be)/2:e.x}function nv(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function gC(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function Fa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??be;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function _s(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??be,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,dn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-dn]}),s}function hd(e,t){return _s(e,t).map(n=>n.rect)}function yC(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const bC={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function df(){return u.flightFrames/uo}function xC(e){return u.flightFrames>=bC[e]*uo}const B1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},lce=Math.max(...Object.values(bC),...B1.paliers.map(e=>e.a+B1.montee))*uo;function pF(e){let t=1;for(const n of B1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/B1.montee);t+=(n.vitesse-t)*o}return t}const Io=e=>e*Math.PI/180,Kg=[[Io(-60),0,Io(60)],[0,Io(120),Io(240)],[Io(90),Io(180),Io(270)],[0,Io(75),Io(165)],[0,Io(100),Io(195)]],mF=Math.PI*(3-Math.sqrt(5)),gF=7,x5=4;function F1(e){const t=u.fuseTurn++,n=Kg[t%Kg.length],o=t%gF*mF,r=xC(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%x5===x5-1}}function Zg(e){return e.dirs??Kg[0]}function yF(e,t){const n=t-e;return Math.abs(n)<D0.seuil?t:e+n*(n<0?D0.entree:D0.sortie)}function v5(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const bF=1.4;function xF(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-bF*Math.max(-1,Math.min(1,n)),ouv:Math.min(v5(e%197),v5(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function vF(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const bm=.4;function M5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function MF(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(Gg-2));return hi.premier+(hi.plafond-hi.premier)*t}function w5(e,t,n){const o=MF(n),r=o>=e?hi.montee:hi.retour;return(e+(o-e)*(r<=0?1:M5(t/r)))*(1-M5((t-hi.tenue)/hi.effacement))}function wF(){return u.mult!==u.traineeMult?(u.traineeDe=w5(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,w5(u.traineeDe,u.traineeAge,u.traineeMult)}const vC=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),AF=vC(nt),CF=vC(Oi);function kF(e){return e<=0?nt:`rgb(${ov(e).join(",")})`}function ov(e){const t=Math.max(0,Math.min(1,e));return AF.map((n,o)=>Math.round(n+((CF[o]??n)-n)*t))}function MC(e,t){return`rgba(${ov(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function wC(e,t){return e*(1+(hi.encre/bm-1)*Math.max(0,Math.min(1,t)))}function LF(e=0){return[-11,.75*e]}const EF={haut:[-3,-10],bas:[-3,10]};function xm(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function SF(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function pd(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=He,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=He,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function PF(e){e.strokeStyle=He,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const AC=800,TF=1.3,DF=8,RF=46,CC=54,kC=36;function A5(e){const t=z(e,0,1);return t*t*(3-2*t)}function q2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function Z(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function BF(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=te.dur-u.bouT-te.ondeImplo,t=A5(e/te.vitIn),n=A5((u.bouT-(te.endWin-te.vitOut))/te.vitOut);return 1+(te.vit-1)*t*n}function rv(e,t){u.bouChocs.push({an:e,t:0,f:z(t,0,1)}),u.bouChocs.length>DF&&u.bouChocs.shift()}function FF(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=q2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=q2(e,i+l),h=q2(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function F0(e,t,n,o,r,s,i){u.bouParts.length>=AC||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function hf(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);F0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;F0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;F0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function C5(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;F0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function $F(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=te.r*(1+Math.random()*.15);F0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function LC(){return te.dur-u.bouT}function EC(){const e=LC(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return z(.5+.5*t,0,1)}function sv(){const e=LC(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return te.penteMin+(te.penteMax-te.penteMin)*z(.5+.5*t,0,1)}function IF(){if(u.bouOnde>=0&&u.bouOnde<te.ondeImplo)return;const e=EC(),t=z((u.bouVit-1)/(te.vit-1),0,1),n=te.pluie*TF*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=sv(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=AC)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function qF(){const e=u.currentSpeed*u.slowMul,t=sv();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function iv(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=te.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:te.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:CC})}}function _F(){return u.bouTroph.filter(e=>!e.lache)}function av(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=CC}}function OF(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function UF(){const e=BF();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&($F(),IF()),qF(),OF();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<RF);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>te.ondeImplo+te.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>kC&&(u.bouPop=-1)}function NF(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const QF=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],_l=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function Ei(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const cv=e=>Math.max(0,Math.min(1,e)),$1=(e,t)=>(e%t+t)%t,I1=[228,233,246],jF=[174,185,224],GF=[185,166,204],Es=375,zF=[.05,.15],ey={retard:30,duree:300},Ya={alea:or(It.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function VF(e){return Ei((e-.3)/.6)}function md(){return Ya.presence*It.charge}function JF(e,t){return e<0?0:e<t.monte?Ei((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Oh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*JF(e.age-o.d,o));return n}function vm(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function k5(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),vm(e)}function WF(e,t){const n=Es*.27,o=Es*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const x=e()<.5?-1:1,A=(l?25:45)+e()*(l?40:110);s(h,p,m+x*(.45+e()*.6),l+1,A,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function HF(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:Es*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=WF(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*It.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return vm(s)}function YF(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:Es*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return vm(o)}function XF(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*It.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return vm({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:Es*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function KF(e,t,n,o=!1){const r=Ya;r.presence=VF(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<ey.retard+ey.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=Z(),c=i(),l=i(),f=i();if(!o&&c<It.lointains/3600*s){const d=YF(i,t,n);r.eclairs.push(a?k5(d):d)}if(!o&&r.calme>It.ecart&&l<It.eclairs/3600*s*s*1.6){const d=HF(i,t,f<It.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(k5(d));else{r.eclairs.push(d);const h=Math.round(It.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(XF(i,d,t))}}}function ZF(){let e=0;for(const t of Ya.traits){const n=(t-ey.retard)/60;n>0&&(e+=.6*Ei(n/.8)*(1-Ei((n-1.5)/3.5)))}return It.pluie*(.8*Ya.presence+Math.min(1,e))}function e$(){return Ya.eclairs.length>0}function t$(e,t){const n=[];if(e<=0)return n;for(const o of Ya.eclairs){const r=Oh(o)*It.force*e;if(r<.002)continue;const s=o.x+o.dx*t*Ei(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function n$(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const lv=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function o$(e){return 1-lv.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Xc=3;function r$(e,t,n){const o=or(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(Es/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=cv(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=$1(h,r),x=$1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function _2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([r$(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return cv((l/i-.5)*2.4+.5)}}function s$(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=Es*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=Ei(a)*Math.min(1,.45+.75*r),l=1-Ei((i-o)/120),f=Ei(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function i$(e){return{corps:_2(e.graine,e.periode,260,5),detail:_2(e.graine+7,e.periode,70,4),bord:_2(e.graine+13,e.periode,340,3)}}let rh=null,L5=!1;function a$(){if(rh||L5)return rh;const e=[];for(const t of lv){const n=Math.ceil(Es*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Xc),r=Math.ceil(n/Xc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return L5=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=i$(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=s$(t,f,h*Xc,d*Xc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return rh=e,rh}let Lc=null;function SC(e,t){if(Lc&&Lc.W===e&&Lc.H===t)return Lc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Xc),a.height=Math.ceil(t/Xc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(Lc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},Lc)}function PC(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function TC(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let E5=[];function c$(e,t,n){const o=_l(n),r=E5[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),RC(i,t.width,t.height,n),E5[e]={cle:o,toile:s},s):null}let S5=null,Uu=null,sh=0;const l$=.5/255;function ty(e,t,n,o,r,s){if(!o.length)return;const i=SC(t,n);if(i){if(S5!==o){S5=o,Uu=null,sh=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?GF:jF;sh=Math.min(1,sh+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);Uu=PC(Uu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,_l(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Uu&&sh*s>=l$&&TC(e,i.c,t,n,Uu,s)}}function u$(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),DC(e,t,n,o,r,s,i,a)}function DC(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-$1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function RC(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=_l(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function f$(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=a$(),l=SC(t,n);if(!c||!l)return;const f=n/Es,d=-(1-Ya.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,k=y.r*f;h=PC(h,{x0:M-k,y0:w-k,x1:M+k,y1:w+k});const E=p.createRadialGradient(M,w,0,M,w,k);for(let C=0;C<=6;C++)E.addColorStop(C/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-C/6,1.6))})`);p.fillStyle=E,p.fillRect(M-k,w-k,2*k,2*k)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),lv.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=c$(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-$1(A,x);E<t;E+=x)e.drawImage(w,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,DC(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),u$(l.bx,t,n,M.clair,x,M.haut*f,A,d);const k=l.bx;k.globalCompositeOperation="source-in",k.drawImage(l.a,0,0),RC(k,l.b.width,l.b.height,I1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&TC(e,l.d,t,n,h)}function d$(e){const t=Oh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Oh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Oh(e,n=>!!n.premier)+3*t),avance:e.age<0?cv((e.age+5)/5):1}}const BC=[[9,.05],[4,.13],[1.5,.9]];function FC(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of BC)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,_l(r,0)),d.addColorStop(1,_l(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let P5=new WeakMap;function T5(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=BC[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),FC(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function $C(e,t,n,o,r,s,i){const a=Math.min(1,It.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=d$(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?QF(I1,r,.25):I1;if(e.save(),e.translate(f.x-(s-f.defile0)*zF[o],0),e.scale(n,n),d.avance<1||!(l>0)){const b=m.y0+(m.y1-m.y0)*d.avance;FC(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=l*n,M=`${_l(y)}|${b}|${g}`;let x=P5.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:T5(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:T5(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},P5.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,k]of[[x.branches,p],[x.tronc,h]])!w||k<.01||(e.globalAlpha=k,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const q1={actif:!1};function IC(){return q1.actif&&u.lives<=1}const Nu=.17,O2=.43,Js=.83,$0=e=>Math.max(0,Math.min(1,e)),Mt=e=>{const t=$0(e);return t*t*(3-2*t)},D5=e=>{const t=$0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function h$(e){const t=Mt(e/Nu),n=$0((e-Nu)/(Js-Nu)),o=.8*Mt((e-Nu)/(O2-Nu))+.2*Mt((e-Js)/((1-Js)*.7)),r=1-Mt((e-Js)/((1-Js)*.6)),s=$0((e-O2)/(Js-O2)),i=$0((e-Js)/(1-Js)),c=-.3*t*(1-D5(n*3))+3*Math.PI*D5(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function uv(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function p$(e,t,n,o,r,s){if(r<=0||r>=1||Z())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*Mt(r);e.save(),e.strokeStyle=nt,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const j=Cr,No=26,Xt=No,ms=j.detache+j.elan,Kc=j.hisse+j.coups*j.coup,Ni=Kc+j.pose,qC=Ni+j.formation,fr=qC+j.tient,_C=fr+j.retrait,gl=_C,ga=gl+j.fane,pi={mue:Ni,mueFin:qC,lache:fr,retraitFin:_C,vol:fr+j.reprise,feuille:ga,fin:ga+j.feuille},m$=(()=>{const e=Array.from({length:j.coups},(o,r)=>r===0?.55:r===j.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),xe=(e,t)=>e[t];function g$(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function OC(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*j.vaEtVient*n;return{dx:j.balance*Math.sin(r)*o,dy:j.chute*Math.pow(n,1.3),rot:j.incline*Math.cos(r)*o,a:n<.5?1:1-Mt((n-.5)/.5),u:n}}const y$=e=>Mt((e-Ni)/j.efface);function b$(e){return e<fr||e>=pi.vol?0:-3*Math.sin(Math.PI*(e-fr)/j.reprise)}function R5(e,t,n,o,r,s){return{t:j.detache-1,e:s/j.cadreRef,x0:e,y0:t,large0:n,xBille:z(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Xt),qy:new Float32Array(Xt),qxAvant:new Float32Array(Xt),qyAvant:new Float32Array(Xt),nee:!1,chute:null,glisse:0}}function UC(e,t){const n=j.queue*e,o=j.masse*j.pesanteur*e,r=o/j.raideur,s=t/2-n-j.pointe-o/j.raideurQueue-r;return{L:n,poids:o,bas0:t-j.tenue*e,haut:s}}function x$(e,t,n,o){const{poids:r,bas0:s,haut:i}=UC(e.e,o),a=r/j.raideur,c=k=>{const E=m$[k];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<j.hisse)return{x:e.xBille,y:s,k:j.raideur,ecrase:0,effort:0};if(t>=Kc){const k=t>=gl?i+j.descend*Mt((t-gl)/j.fane):i;return{x:n/3,y:k,k:j.raideur,ecrase:0,effort:0}}const l=Math.min(j.coups-1,Math.floor((t-j.hisse)/j.coup)),f=(t-j.hisse-l*j.coup)/j.coup,d=c(l),h=c(l+1),p=k=>k>0&&k<j.coups?j.cede*e.e:0,m=d.y+p(l),g=j.creux*e.e,y=h.y-j.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=Mt(f/.2),b=m+g*A,M=d.x,x=j.raideur*.85;else if(f<.74){const k=(f-.2)/.54;w=Math.sin(Math.PI*k),A=1-Mt(k/.3);const E=Mt(k);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=j.raideur*1.5}else b=y+(h.y+p(l+1)-y)*Mt((f-.74)/.26),M=h.x,x=j.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function v$(e,t,n,o){const{L:r,poids:s}=UC(e.e,n),i=t>=j.accroche&&t<fr;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-j.freinCoeur*e.vx,f=o.k*(o.y-e.y)-j.freinCoeur*e.vy;if(i&&t<Ni){const d=e.bx-(e.x-Math.sin(e.rot)*j.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*j.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,j.raideurQueue*(p-r)+j.freinQueue*y):0;l+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/j.masse*.25)*j.freinBalance,e.bvy=(e.bvy+(-(b*g)/j.masse+j.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function M$(e,t){return e<j.arret?t*Mt((e-ms)/(j.arret-ms)):e<fr?t-7:Math.max(.01,(t-7)*(1-Mt((e-fr)/j.retrait)))}function w$(e,t,n,o,r,s){if(t<j.accroche||t>=fr)return null;if(t<Ni){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*Mt((t-Ni)/j.formation)]}function A$(e,t,n,o,r,s){if(t<ms)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=j.queue*e.e,d=M$(t,f)/(Xt-1),h=w$(e,t,n,o,r,s);for(let p=1;p<Xt;p++){const m=(xe(i,p)-xe(c,p))*.985,g=(xe(a,p)-xe(l,p))*.985;c[p]=xe(i,p),l[p]=xe(a,p),i[p]=xe(i,p)+m,a[p]=xe(a,p)+g+.12}if(t>=j.arret-4&&t<j.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Xt-7;g<Xt;g++){const y=(g-(Xt-8))/7;i[g]=xe(i,g)+z((p-xe(i,g))*.05,-3,3)*y,a[g]=xe(a,g)+z((m-xe(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Xt-1]=h[0],a[Xt-1]=h[1];else for(let p=1;p<Xt-1;p++)i[p]=xe(i,p)+(xe(i,p-1)+xe(i,p+1)-2*xe(i,p))*.3,a[p]=xe(a,p)+(xe(a,p-1)+xe(a,p+1)-2*xe(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Xt-1;m++){const g=xe(i,m+1)-xe(i,m),y=xe(a,m+1)-xe(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===Xt-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=xe(i,m)+g*w*M,a[m]=xe(a,m)+y*w*M,i[m+1]=xe(i,m+1)-g*w*x,a[m+1]=xe(a,m+1)-y*w*x}if(!(t<fr))for(let p=1;p<Xt;p++){const m=xe(i,p)-xe(i,p-1),g=xe(a,p)-xe(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=xe(i,p-1)+m/y*d,a[p]=xe(a,p-1)+g/y*d)}}function B5(e,t,n){const o=z((t-ms)/(j.arret-ms),0,1),r=n-j.tenue*e.e;return g$([e.x0,e.y0-6*j.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function NC(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===j.accroche&&(e.bx=xe(e.qx,Xt-1),e.by=xe(e.qy,Xt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<ms){const g=Mt((o-j.detache)/j.elan);e.y=e.y0-6*j.gonfle*g,e.largeur=e.large0*(1+j.gonfle*g)}else if(o<j.arret-6){const[g,y]=B5(e,o,n),[b,M]=B5(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=z(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+j.gonfle);e.largeur=x+(j.largeur-x)*Mt((o-ms)/(j.arret-ms))}else if(o<ga){const g=x$(e,o,t,n);r=g.ecrase,s=g.effort,v$(e,o,n,g),e.largeur=j.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=OC(o-ga,j.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=j.masse*j.pesanteur*e.e,c=o>=j.accroche&&o<fr,l=c?z((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=Mt((o-gl)/j.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=gl&&o<ga&&(e.largeur=j.largeur*(1-.12*f));const d=z((o-j.hisse)/(Kc-j.hisse),0,1)*j.coute;if(o<gl?e.terni=d:o<ga?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=j.arret-6&&o<ga){const g=-Math.atan2(xe(e.qx,4)-xe(e.qx,0),Math.max(1,xe(e.qy,4)-xe(e.qy,0)))*.7;e.vise+=(z(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+j.penche*f;const h=o>=Kc?Mt((o-Kc)/(Ni-Kc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/j.largeur;A$(e,o,t,n,e.x-Math.sin(e.rot)*j.pointe*e.sy*p,e.y+Math.cos(e.rot)*j.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=ms&&e.y>=j.largeur*.75&&(e.relais=o)}function C$(e,t,n){return e.t<Ni?[e.vuX,e.vuY]:[t/3,n/2+b$(e.t)]}const bt=Cr;function ny(e,t,n){return Math.max(t,Math.min(n,e))}function oy(e){const t=ny(e,0,1);return t*t*(3-2*t)}function F5(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const k$=bt.dessous-bt.detache-bt.elan;function U2(e,t,n,o){const r=ny((e-bt.elan)/k$,0,1),s=r*r,i=[0,-6*bt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=F5(i,a,c,l,s),[h,p]=F5(i,a,c,l,Math.max(0,s-.03)),m=ny(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+bt.gonfle+(o-1-bt.gonfle)*oy(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function L$(e,t,n,o){if(e<bt.elan){const m=oy(e/bt.elan),g=1+bt.gonfle*m;return{dx:0,dy:-6*bt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=bt.flanche-bt.detache;if(e<r)return U2(e,t,n,o);const s=U2(r,t,n,o),i=U2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=bt.tombeDernier-bt.detache,l=Math.min(e,c)-r,f=oy(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+bt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=OC(e-c,bt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function E$(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/bt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function S$(e,t){if(Z())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=R5(u.width-30,-20,bt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+bt.sous-c,bas:i.bottom,porte:bt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=R5(a-i.left,c-i.top,s.width,t,u.width,u.height))}let jc=null;function P$(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function QC(e){return e.dernier?L$(e.age,e.cx,e.cy,e.porte):E$(e)}function jC(){const e=u.sauveur,t=e?QC(e):null;if(!e||!t){jc?.remove(),jc=null;return}jc??=P$(),jc.style.height=`${e.bas}px`;const n=jc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function T$(){const e=u.sauveur;e&&(e.age++,QC(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||NC(t,u.width,u.height),t.t>pi.feuille&&(t.glisse+=k1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=pi.fin&&(u.porteur=null)),(jc||u.sauveur)&&jC()}function D$(){u.sauveur=null,u.porteur=null,jC()}const pf=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],$5=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function R$(e){let t=$5[0]?.parts??{};for(const n of $5)e>=n.a&&(t=n.parts);return t}function B$(e,t){const n=pf.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of pf){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function I5(e,t){const n=pf.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of pf){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const N2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",q5=e=>e==="porte"||e==="serie";function Mm(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function GC(e){return Math.max(0,e-Rt)/2}function F$(e,t){return Math.max(0,e)*ki*Ox.allure+GC(t)}function $$(e,t){return Math.max(0,e-GC(t))/(ki*Ox.allure)}function I$(e){return e==="haut"?"bas":"haut"}function ry(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function q$(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<ot.apres||n)return!1;u.dernierFendu=!0;const o=_e()<.5?"haut":"bas",r=t===1?io(ot.distMin,ot.distMax):io(ot.foncerMin,ot.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function _$(e,t){if(e.x-t.dist<=u.birdX+Rt+ot.gardeFonce)return!1;const n=e.x-t.dist-ot.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??be;if(o.x<e.x&&o.x+r>n)return!1}return!0}function O$(e,t){const n=e.x+(e.w??be),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-ot.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=$$(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Rt-c*Mm())}return r}function _5(e,t){return t.sens===-1&&!_$(e,t)&&(t.sens=1,t.dist=io(ot.distMin,ot.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,O$(e,t)),t.dist>=ot.reculMin)}function U$(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-ry(t.t/ot.recul))*t.dist}function O5(e){return e.x>u.birdX+Rt+ot.garde}function U5(){return!u.injecting&&u.tnPhase==="none"}function N$(e,t){const n=e.w??be,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<ot.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:ot.eclatVie})}}function Q$(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??be,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=I$(t.cote),t.etat="fini",N$(e,t.cote)}function j$(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??be,r=n.sens===-1?ot.declicFonce:ot.declic;if(t.x+o/2>u.width*r)continue;U5()&&O5(t)&&_5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<ot.presage)continue;U5()&&O5(t)&&_5(t,n)?Q$(t,n,e):n.etat="fini"}else{const o=ry(n.t/ot.recul);n.t=Math.min(ot.recul,n.t+u.slowMul),t.x+=(ry(n.t/ot.recul)-o)*n.dist*(n.sens??1),n.t>=ot.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const sy=["dot","square","diamond","bar"];function zC(e,t){const n=sy[_e()*sy.length|0];if(n==="bar"){const o=io(22,50),r=io(8,16);return _e()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function G$(e=!1){const t=8+Math.min(8,u.progress*.015)+_e()*12,n=22,o=zC(n+_e()*(u.height-2*n),t);J$(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function z$(e,t){const{width:n,height:o}=u,r=Mm();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??be)<=u.birdX-Rt)continue;const y=U$(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+Rt))/r,c=s?Math.max(0,i+(s.w??be)-(u.birdX-Rt))/r:0,l=a-Math.max(Ox.reaction,c),f=s?s.cy??o/2:u.birdY,d=F$(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=z(f,t,o-t);return[m,m]}function iy(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function VC(e){return!e.dead&&!e.bouncy&&sy.includes(e.t)}function V$(e,t,n){const o=jg.garde;return n>e.x-o&&t<e.x+(e.w??be)+o}function J$(e,t){const[n,o,r,s]=Fa(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!V$(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Rt,g+y/2+i+Rt])}const c=df()<zg.jusqua?W$():[];if(!a.length&&!c.length)return;const l=u.height,f=zg.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=iy(d,t,l-t,[...a,...h])??iy(d,t,l-t,a);p!==null&&(e.y=p)}function W$(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<zg.voisins;t--){const n=u.obs[t];!n||!VC(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function ay(e,t){const[n,o]=z$(e,t),r=_e(),s=u.width,i=u.obs.filter(l=>{if(!VC(l))return!1;const[f,,d]=Fa(l);return d>s-jg.garde&&f<s+be+jg.garde}),a=i.map(l=>{const[,f,,d]=Fa(l);return[f-e-Rt,d+e+Rt]}),c=iy(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=Fa(l);if(d<=c-e-Rt||f>=c+e+Rt)continue;const h=c-e-Rt-d,p=c+e+Rt-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function H$(e=null){const t=z(u.currentGap+(_e()-.5)*20,60,180),o=ay(t/2,t/2+8),r={t:"couloir",x:u.width,w:be,cy:o,gap:t},s=q$(r,e);return u.obs.push(r),s}function Y$(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=io(50,100),m=h/2+20,g=f===null?ay(h/2,m+o):z(f+(_e()<.5?-1:1)*io(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:be,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=rB,u.serieCD=sB;return}let r=130-Math.min(70,u.progress*.05)-_e()*55;r=z(r,40,130);const i=r/2+20,a=ay(r/2,i+o);u.obs.push({t:"gate",x:t,w:be,cy:a,gap:r,half:i,scored:!1,flash:0})}const JC=2;function WC(){const e=z(HC(40),50,110),t=Math.max(40,e-60);return io(t,e)}function HC(e){return(u.width-(u.birdX+e))/Mm()-JC}function N5(e,t){return Math.max(1,Math.min(io(45,90),YC(e,t)))}function YC(e,t){const n=Mm()+Math.max(0,-t);return(e-(u.birdX+40))/n-JC}function XC(e){const t=Math.max(1,YC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function KC(e,t){const n=e+_e()*(u.height-2*e);return t?t.hauteur(n,e):n}function Uh(e="simple",t){const{dirs:o}=F1("bomb");u.obs.push({t:"bomb",x:u.width,y:KC(22,t),life:0,fuse:t?t.meche():WC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Nh(e="simple",t){const{dirs:o}=F1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:KC(30,t),life:0,fuse:t?t.meche():WC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Q5(e=!1){u.obs.push({t:"heart",x:u.width,y:22+_e()*(u.height-44),s:e?s5*fn.taille:s5,...e?{rare:!0,battu:0}:{}})}function X$(){const e=be+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const Q2=.02,K$=.03*fn.part;function Z$(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=df()+iB),df()<u.coeurApres}function eI(){Xi("decor");const e=_e(),t=Z$();if(e<Q2)return u.lives<Mo&&!t?Q5():u.lives===Mo&&e<K$&&xC("coeurRare")?Q5(!0):z5(G5(e/Q2));z5(G5(ZC(e,Q2,1)))}function ZC(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const j5=3;function G5(e){const t=R$(df()),n=I5(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return N2(n)&&u.mursDus.length<j5&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=q5(n)&&!r(n)?n:null,l}const s=l=>N2(l)&&u.couloirCD>0||q5(l)&&u.porteCD>0||r(l);if(!s(n))return n;N2(n)?u.mursDus.length<j5&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of pf)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=B$(n,t);return I5(ZC(e,a,c),i)}function z5(e){switch(e){case"flottant":case"retour":return G$(e==="retour");case"porte":case"serie":return Y$(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=H$(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return Uh("simple");case"gigogne":return Uh("gigogne");case"muette":return Uh("muette");case"carree":return Nh("simple");case"carreeGigogne":return Nh("gigogne");case"carreeMuette":return Nh("muette")}}function tI(e){const{tn:t}=u;if(!t)return;Xi("afflux");const n=26,o=n+_e()*(u.height-2*n),r=zC(o,e*io(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(_e()<.5?-1:1)*io(.42,.84),c=Math.atan2(i,s)+a,l=io(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function cy(e){return e.trem!==void 0}function fv(e,t=Vr){const n=cy(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function ek(e,t=Vr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Qh(e,t=Wa,n=Vr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(nt.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function tk(e,t=Vr,n=Wa){for(const o of fv(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const nI=Math.max(Vr.terniT,Rr.terniT);function oI(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<nI&&t.terni++}const rI=[1,1.5,2];let wm=1;function uce(){return wm}function fce(e){rI.includes(e)&&(wm=e)}function nk(e){return e*wm}function sI(e){return e/Math.sqrt(wm)}let ok=Ge.echos;function iI(){return ok}function dce(e){ok=e}const aI={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let ly={...aI};function rk(){return ly}function hce(e){ly={...ly,...e}}const sk=4,yl=512,go=96,ik=1.5,V5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],cI=7,lI=9.4,ak=.9,ck=1.6,J5=Math.PI*2,Am=fB;function uI(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function fI(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const dI=1+Am.irregulier*(ak+ck),W5=new Map;function hI(e){let t=W5.get(e);if(t)return t;t=new Float32Array(yl*go);const n=V5.map(([s,i],a)=>({m:s,a:i,p:H(7,e,a,0)*J5,w:(H(7,e,a,1)-.5)*lI})),o=V5.reduce((s,[,i])=>s+i,0),r=Array.from({length:cI},(s,i)=>({th:H(7,e,10+i,0)*J5,l:.12+H(7,e,10+i,1)*.25,u0:H(7,e,10+i,2),ul:.25+H(7,e,10+i,3)*.4}));for(let s=0;s<yl;s++){const i=fI(s/yl*4);for(let a=0;a<go;a++){const c=a/(go-1)*ik;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*go+a]=1+Am.irregulier*(ak*l/o+ck*f)}}return W5.set(e,t),t}function pI(e,t,n,o){const r=hI(e),s=uI(t,n)/4*yl,i=Math.min(go-1.001,Math.max(0,o/ik*(go-1))),a=Math.floor(s)%yl,c=(a+1)%yl,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*go+l]+(r[c*go+l]-r[a*go+l])*f,p=r[a*go+l+1]+(r[c*go+l+1]-r[a*go+l+1])*f;return h+(p-h)*d}function mI(e,t,n,o){return Math.min(1,lk(e,t,n,o))**(1/Am.lent)}function lk(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(pI(o,e,t,r/n)*n)}function gI(e,t){return Math.min(1,Math.max(0,e)/(dI*t))**(1/Am.lent)}const yI=32,mf=4,Ye=Math.round(Ge.de/_),bI=Math.round(Ge.fin/_)-Ye,mi=(()=>{const e=Ge.accelere,t=Math.max(_,e.fin-Ye*_),n=bI*_,o=Math.LN2/e.doublement,r=c=>Ge.elan.part*-Math.expm1(-c/Ge.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*_);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function uk(e){const t=Math.min(1,Math.max(0,e));let n=0,o=mi.length-1;for(;o-n>1;){const i=n+o>>1;mi[i]<=t?n=i:o=i}const r=mi[n],s=mi[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function xI(e){const t=e-Ye;if(t<=0)return 0;const n=mi.length-1;if(t>=n)return 1;const o=Math.floor(t);return mi[o]+(mi[o+1]-mi[o])*(t-o)}function fk(e){return Ye+Math.round(uk(e))}function vI(e){return Ye+Math.floor(uk(e)-1e-6)}function Br(){return fk(1)}const dk=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function hk(e){return Ge.pas*e/375}function pk(e,t,n,o,r){const s=e>0&&e<n?(H(mf,e,t,0)-.5)*Ge.bouge*r:0,i=t>0&&t<o?(H(mf,e,t,1)-.5)*Ge.bouge*r:0;return[e*r+s,t*r+i]}function MI(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Qu=new Map;function dv(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Qu.get(o);if(r!==void 0)return r;let s=MI(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,lk(l-n.x,f-n.y,s,sk))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return Qu.size>=4&&Qu.delete(Qu.keys().next().value),Qu.set(o,s),s}function H5(e,t,n){const o=Math.min(1,e/Ge.elan.part),r=Ge.proche*e+(1-Ge.proche)*o*H(mf,t,n,2);return fk(r)}function hv(e){return Et.point.coeur*e/oe.ecranRef}function Y5(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return mI(g*M,y*M,i,sk)}function*mk(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Ge.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=Y5(e,t,l,f,c,n,o,r);if(d>=Ge.morceaux){const h=H5(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,H5(Y5(e,t,h,p,1,n,o,r),h,p),1)}}}function wI(e){for(;;){const t=e.next();if(t.done)return t.value}}const ju=new Map,AI=4;function CI(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=ju.get(o);if(r)return r;const s=hk(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=dv(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=pk(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);wI(mk({ny:a,sx:l,sy:f},i,n,c,hv(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return ju.size>=AI&&ju.delete(ju.keys().next().value),ju.set(o,h),h}function kI(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function LI(e,t,n,o,r,s=!1){const i=CI(n,o,r),a=kI(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*EI(e,t,n,o,r,s=2e3){const i=hk(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let C=0;C<=a;C++){C&&C%h===0&&(yield);for(let S=0;S<=c;S++){const[T,P]=pk(C,S,a,c,i);f[C*(c+1)+S]=T,d[C*(c+1)+S]=P}}const p=Ye,m=Br()-p,g=dv(e,t,n),y=new Int32Array(l),b=new Uint8Array(l);yield*mk({ny:c,sx:f,sy:d},a,n,g,hv(t),(C,S,T,P)=>{y[C*c+S]=T,b[C*c+S]=P},Math.max(1,Math.floor(s/(Ge.bloc*c))));const M=new Uint8Array(l),x=Math.min(1,r);let A=p;for(let C=0;C<l;C++){C&&C%s===0&&(yield);const S=Math.floor(C/c),T=C-S*c,P=S*(c+1)+T,R=(S+1)*(c+1)+T,F=(f[P]+f[R]+f[R+1]+f[P+1])/4;(d[P]+d[R]+d[R+1]+d[P+1])/4;const I=y[C];if(b[C]){const $=b[C]===1?x*Ge.envolFin:x;M[C]=H(mf,S,T,3)<$?1:0}T===c-1&&Math.abs(F-e/2)<yI+i&&(A=Math.max(A,I))}const w=new Int32Array(m+2);for(let C=0;C<l;C++)w[y[C]-p+1]++;for(let C=1;C<w.length;C++)w[C]+=w[C-1];const k=w.slice(0,m+1),E=new Uint32Array(l);for(let C=0;C<l;C++)E[k[y[C]-p]++]=C;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function gk(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function SI(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function PI(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ye+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function TI(e,t){const n=Math.floor(t/e.ny);return Math.floor(H(mf,n,t-n*e.ny,4)*4294967296)}function DI(e){if(e<Ye)return 0;const t=Math.max(Ge.lisere.min/_,Ge.lisere.part*(Br()-Ye));return dk((e-Ye)/t)}function yk(e){return e<Ye?0:dk((e-Ye)/(Ge.zephyr/_))}function RI(e,t){return t>=e.basFini}function BI(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;gk(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const bl=(e,t,n)=>Math.max(t,Math.min(n,e)),Gu=(e,t,n)=>e+(t-e)*n,_1=e=>{const t=bl(e,0,1);return t*t*(3-2*t)},Os=Math.round(oe.montee/_),bk=Math.round((oe.montee+oe.effondrement)/_);function FI(e){const t=1-oe.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(oe.accel*o)-1)/(Math.exp(oe.accel)-1)}const X5=(()=>{const t=1-(1-(1-oe.douceur))/2;return oe.accel/(Math.expm1(oe.accel)*t)})(),$I=Math.round(Ge.de/_)*_/oe.montee,xk=1.3;function vk(e,t){const o=xk*(1-t)/((1-$I)*oe.montee)*Xa/Math.max(1e-6,e);return bl((o-X5)/(1-X5),0,1)}function Mk(e,t){return t*e+(1-t)*FI(e)}function II(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;Mk(s,t)<e?n=s:o=s}return(n+o)/2}const Xa=oe.effondrement+oe.entree;function qI(){const e=oe.seuil,t=oe.ecranRef,n=gd({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/oe.rMontee),r=Math.log(e.r*n/oe.rMontee)/o,s=oe.montee+Xa,i=vk(o,Et.point.coeur/oe.rMontee),a=Math.min(oe.montee+II(r,i)*Xa,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/_);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*_,ajout:c}}const Tt=qI(),Jr=Math.round((oe.montee+Xa)/_)+Tt.ajout;function Ct(e){const t=e*_;if(t<=Tt.a)return e;const n=t-Tt.a;if(n>=Tt.horloge)return e-Tt.ajout;const o=Tt.duree/Tt.horloge,r=Math.PI*n/Tt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Tt.a+Tt.duree*i/Math.PI)/_}const Ec={milieu:Tt.milieu,b:Tt.a+Tt.duree};function _I(e){const t=Ct(e)*_-Tt.a;return t>0&&t<Tt.duree?Math.sin(Math.PI*t/Tt.duree)**2:0}const mc=Math.round((Tt.a+Tt.horloge/2)/_);function wk(e){const t=Ct(e)*_;return 1-_1((t-(Tt.milieu-oe.seuil.eteint))/oe.seuil.eteint)}const uy=Math.round(Ge.de/_);function Ak(e){return _1((Ct(e)*_-oe.montee)/Xa)}function OI(e){const t=Ct(e)*_;if(t<oe.montee)return{phase:"montee",part:Math.max(0,t/oe.montee)};const n=t-oe.montee;if(n<oe.effondrement)return{phase:"effondrement",part:n/oe.effondrement};const o=n-oe.effondrement;return o<oe.entree?{phase:"entree",part:o/oe.entree}:{phase:"tube",part:0}}function dr(e){const t=Ct(e)*_;return{montee:bl(t/oe.montee,0,1),effondrement:bl((t-oe.montee)/oe.effondrement,0,1),entree:bl((t-oe.montee-oe.effondrement)/oe.entree,0,1)}}function gd(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function UI(e,t,n){const o=dr(e).montee,r=t.h/oe.ecranRef,s=oe.rMontee*r,i=gd(t,n),a=dr(uy).montee;let c=e>=uy?Gu(Et.point.coeur*r,s,((o-a)/(1-a))**xk):0;const l=bl((Ct(e)*_-oe.montee)/Xa,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*Mk(l,vk(g,Et.point.coeur/oe.rMontee)))}const f=_1(xI(e))**2,d=Gu(t.x+t.w*oe.x,t.x+t.w/2,f),h=Gu(t.y+t.h*oe.y,t.y+t.h/2,f),p=Br()*_,m=_1((Ct(e)*_-p)/Math.max(_,oe.montee+Xa-p));return{x:Gu(d,n.x,m),y:Gu(h,n.y,m),r:c}}const fy=Qe.cadre,NI=(e,t,n)=>Math.max(t,Math.min(n,e)),ih=(e,t,n)=>e+(t-e)*n,xl=Ye,Ck=Jr-Math.round(fy.avance/_),kk=Jr-1,QI=1.5;function jI(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=NI(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:ih(d,p,y/g),y0:ih(h,m,y/g),x1:ih(d,p,(y+1)/g),y1:ih(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function GI(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function zI(e,t,n,o){return e.map((r,s)=>{const i=GI(r);return{...r,tb:Math.min(kk,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:H(5,s,0,1)<Math.min(1,fy.envol*nk(fy.densite))}})}function VI(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(kk,Math.max(i.tb,n))}})}function JI(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const ea=(e,t,n)=>Math.max(t,Math.min(n,e)),WI=(e,t,n)=>e+(t-e)*n,nn=e=>{const t=ea(e,0,1);return t*t*(3-2*t)};function HI(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const YI=HI(.2,.7,.3,1),Si=ve.monts,Yn=ve.zephyr,dy=Si.traversee+Si.descente,pv=[0,1,2,3].map(e=>Si.debut+e*Si.ecart),hy=Yn.naissanceDebut,py=hy+Yn.naissanceDuree,my=py+Yn.voyage,Lk=my+Yn.deroule,Eu=Lk+Yn.plane,XI=ve.ciel.debut+ve.ciel.duree,Lr=Math.max(pv[3]+dy+Si.sechage,ve.bandeau.debut+ve.bandeau.echelon+ve.bandeau.fondu,ve.cadre.debut+ve.cadre.fondu,Eu+.3,XI+ve.page.lavage+ve.page.retardVrai),KI=ea(ve.reserve.extinction,Eu,Lr-.3),Ek={main:Eu},ZI=Math.round(Lr*60);function O1(e,t){const n=ve.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=ea((e-n.debut)/n.duree,0,1),a=.7*i+.3*nn(i);return{y:r+(s-r)*a,e:a}}function eq(e,t){const n=ve.ciel;let o=n.debut,r=n.debut+n.duree;if(O1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;O1(i,t).y<e?o=i:r=i}return r}function mv(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const U1=Math.PI*2,tq=U1*mv(5,1,2,3),nq=U1*mv(5,4,5,6);function oq(e,t){return ve.ciel.ondulation*t*(1/3*Math.sin(U1*e/(60*t)+tq)+2/3*Math.sin(U1*e/(220*t)+nq))}function Sk(e){return nn((e-ve.ciel.debut)/ve.ciel.duree)}function Pk(e){return 1-Sk(e)}function rq(e,t,n,o,r){const s=pv[e];if(t<s)return null;const i=(t-s-dy)/Si.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=ea((t-s)/dy,0,1),l=a*Si.traversee/Si.descente,f={D:(a+l)*(1-Math.pow(1-c,1.6)),K:l/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:nn(i),seche:!0}}function sq(e,t){return ea((t-pv[e])/.5,0,1)}function K5(e,t,n,o){const r=eq(t,n)+(o?ve.page.retardVrai:0);return ea((e-r)/ve.page.lavage,0,1)}function gy(e){return 1-nn((e-.15)/.4)}const iq=10.5;function aq(e){if(e>=Lr)return null;const t=KI,n=1-nn((e-t)/(.6*(Lr-t))),o=1-nn((e-(t+.3*(Lr-t)))/(.7*(Lr-t))),r=ve.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function cq(e,t,n,o,r=1){if(e<hy)return null;const s=Yn.naissanceRayon/iq,i=aq(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),l={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Yn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-l.x),y=a.y-m+.3*(a.y-l.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<py){const p=nn((e-hy)/Yn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=nn(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Yn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<my){const p=nn((e-py)/Yn.voyage),m=1-p,g=m*m*t.x+2*m*p*l.x+p*p*a.x,y=m*m*t.y+2*m*p*l.y+p*p*a.y;return{...d,x:g,y,echelle:WI(s,1,p),peur:Yn.peur*(1-p),regard:f(g,y)}}if(e<Lk){const p=(e-my)/Yn.deroule,m=nn(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Yn.souffle*r*Math.sin(Math.PI*ea(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<Eu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function lq(e,t,n){const o=nn((e-.6)/.4);if(o<=0)return null;const r=1-nn((e-(Lr-.3))/.3),s=ve.reserve,i=e<Eu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=Lr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function uq(e,t,n,o=!1){const r=ve.bandeau;return o?n>=r.debut?1:0:YI((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function Tk(e,t=!1){const n=ve.cadre;return t?e>=n.debut?1:0:nn((e-n.debut)/n.fondu)}function fq(e){return ea((e-Eu)/ve.stick,0,1)}function dq(e){return e<ve.rampe?0:nn((e-ve.rampe)/(Lr-ve.rampe))}function hq(e){return 1-nn((e-(Lr-ve.pluie))/ve.pluie)}function Us(e=u){return e.gcPhase!=="none"}function ka(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function pq(e=u){return e.gcPhase==="montee"&&e.gcT>=uy||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Nr(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function br(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*_:0}function yy(e=u){return e.gcPhase==="retour"&&br(e)>=Ek.main}const j2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function gf(e){const t=dr(e),n=Ne.zephyr,o=Math.max(j2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,j2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*j2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function mq(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return dq(br(e));case"effondrement":return 1-dr(e.gcT).effondrement;default:return 0}}function Ss(e=u){return e.gcPhase==="retour"?Sk(br(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-Ak(e.gcT)}function gq(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=xl+Qe.relais;case"retour":return Tk(br(e),t)<1;default:return!0}}function Ol(e,t=u){return ka(t)||Us(t)&&t.gcPremier.coupe[e]}function yq(e,t=u){const n=t.gcPremier.depart[e];if(!Us(t)||n<0)return null;const o=(t.gcT-n)*_/Qe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Ul(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(He.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Cm(){return Math.min(u.width,u.height)}function en(){return Cm()*hn.coeur/Ux}function bq(){return Cm()*.174}function gv(){return Cm()*hn.portee/Ux}function Z5(){return Cm()*hn.rupture/Ux}function xq(){return u.currentSpeed*(hn.vit/2.4)}function Nl(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=z((e-t.x)/bq(),0,1);return n+(1-n)*o}function Ps(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function vq(e,t,n){gC(e,t,n)}function Dk(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function by(e,t){const n=e.w??be,o=hd(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(Dk(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function Ts(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function e4(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??be)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*Nl(e.x),y=(l-(e.pvy??l))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),Ts(x)}function Mq(e,t){const n=e.x+(e.w??be)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(e4(e,n,(i+a)/2,e.w??be,a-i,1)),l-c>3&&t.push(e4(e,n,(c+l)/2,e.w??be,l-c,-1))}function km(){const{braise:e}=u;e&&(Rr.tremble>0?e.trem=0:Rk())}function Rk(){const{braise:e}=u;if(!e)return;const t=Rr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Ts({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(Ts({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}tk(e,t,Oi),u.braise=null}function wq(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Ts({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function gc(){const{relic:e}=u;e&&(Vr.tremble>0?e.trem=0:Bk())}function Bk(){const{relic:e}=u;if(!e)return;const t=Vr,n=e.s*.6-um/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Ts({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(Ts({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}tk(e),u.relic=null}function Aq(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!Zx(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,gc(),km())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/Ih),s=e+en()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=hn.fond*r*u.slowMul;u.birdX=Math.min(e-Fe,u.birdX+a/l*f),u.birdY=z(u.birdY+c/l*f,dn+Fe,t-dn-Fe);const d=Math.min(1,u.tnWarn/Ih);u.tnScroll=1-(1-r5)*(1-(1-d)*(1-d)),u.tnWarn>=Ih&&(u.tn={x:e+en()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=xq()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=z(o,-.5,hn.chase)*u.slowMul,n.y=z(n.y,en(),t-en()),n.ring+=.05*u.slowMul,n.x<-en()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/NR)),u.tnScroll=1-(1-r5)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",fd(u,"tn"))}function Cq(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/gv()),c=Math.max(0,hn.force-hn.fond),l=(hn.fond+c*Math.pow(a,hn.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=z(u.birdX,Fe,n-Fe),u.birdY=z(u.birdY,dn+Fe,o-dn-Fe),i<en()?u.invulnTimer>0||q1.actif?(u.birdX=z(u.birdX-r/i*(en()+6),Fe,n-Fe),u.birdY=z(u.birdY-s/i*(en()+6),dn+Fe,o-dn-Fe),!1):(e(),!0):!1}function t4(e,t,n){gC(e,t,n)}function kq(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||Nr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=Fa(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||Nr(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of hd(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(t4(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&XC(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(t4(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=Fa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function Lq(){const{tn:e}=u;if(!e)return;const t=gv()*1.1,n=en(),o=[];for(const r of u.obs){if(r.dead||Ps(r))continue;const s=e.x-tv(r),i=e.y-nv(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){n4(r)&&(by(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*hn.frag*.06*u.slowMul,(a<Z5()||r.fat>=1||n4(r))&&(by(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){wq(r,o),r.dead=!0;continue}}}else vq(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<Z5()){Mq(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function n4(e){const t=e.w??be;return e.x+t>u.width||e.x<u.birdX+o5.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=o5.pas)}function Eq(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(tI(en()),u.tnAffluxT=UR):u.tnAffluxT=0}const ah=()=>{},yc={onDeath:ah,onLaunch:ah,onRelicCaptured:ah,onStake:ah};function Fk(e){Object.assign(yc,e)}const $k={relics:!1};function I0(e){return`Niveau ${e}`}const Ik=[1,1.5,2,2.5,3];function yf(e){return Ik[e-1]??1}function Ql(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const Sq=120,qk=Sq+350,Pq=600,Tq=1e3,Dq=qk+Pq+Tq,ch=new WeakMap;function Rq(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function Bq(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&ch.set(e,(ch.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=I0(t),o.append(r),o.setAttribute("aria-label",n?`${I0(t)} réussi`:I0(t)),!(e instanceof HTMLElement))return;const s=e,i=ch.get(s)??0,a=()=>ch.get(s)===i&&s.isConnected;Rq(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},qk)})}function Fq(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Ns(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function bc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=K.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&Bq(o,K.active?K.level:null,t)}let xy=-1,N1=-1,bf=-1,vy=null,Zc=Mo;const Pe={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let wo=null;const Ka=()=>D("taw")?.querySelector(".g-head h2")??null;function Fr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Pe.chiffres.get(e);if(r?.size){ae(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function $q(){xy=-1,N1=-1,bf=-1,vy=null,Zc=Mo,bv()}function Lm(){const e=Math.floor(u.score);e!==xy&&(xy=e,Fr("tawScore",e));const t=Math.floor(u.souffle);t!==N1&&(N1=t,Fr("tawSouffle",t));const n=u.avale.rougit>0;n!==vy&&(vy=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==bf&&(bf=o,Qi())}function Qi(){const e=Math.max(0,u.lives);e>Mo&&(Zc=ev),Ns("tawLives",e,Zc,Zc-Mo),yv(),Zc>Mo&&e<=Mo&&Oq()}function yv(){const e=D("tawLives");if(!e||!Pe.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Pe.coeurs.has(t.length-1-o)))}function _k(){const e=Ka();if(!e)return[];if(wo===null){wo=e.textContent??"",e.setAttribute("aria-label",wo),ae(e);for(const t of wo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function My(e){switch(e.sorte){case"coeur":Pe.coeurs.add(e.rang),yv();return;case"lettre":{Pe.lettres.add(e.rang),_k()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Pe.chiffres.get(e.id)??new Set;t.add(e.rang),Pe.chiffres.set(e.id,t);const n=D(e.id);n&&Fr(e.id,n.textContent??"");return}case"case":Pe.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Pe.nom=!0,Ka()?.classList.add("parti");return}}function Ok(){return[...wo??Ka()?.textContent??""].length}function Iq(e){switch(e.sorte){case"coeur":return Pe.coeurs.has(e.rang);case"lettre":return Pe.nom||Pe.lettres.has(e.rang);case"chiffre":return Pe.cases.has(e.id)||!!Pe.chiffres.get(e.id)?.has(e.rang);case"case":return Pe.cases.has(e.id);case"nom":return Pe.nom}}function qq(){return Pe.coeurs}function yd(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function bd(e){if(e.sorte==="lettre"){const t=Ka();if(!t||e.rang<0)return null;if(wo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Pe.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function _q(e,t=!0){if(!Pe.coeurs.delete(e)||(bf=Math.max(0,u.lives),Qi(),!t))return;const n=yd(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function o4(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function Uk(){return Pe.coeurs.size>0||Pe.lettres.size>0||Pe.chiffres.size>0||Pe.cases.size>0||Pe.nom}function bv(){if(!Uk())return;const e=Pe.coeurs.size>0,t=[...Pe.chiffres.keys()];if(Pe.coeurs.clear(),Pe.lettres.clear(),Pe.chiffres.clear(),e&&yv(),wo!==null){const n=Ka();n&&(n.textContent=wo,n.removeAttribute("aria-label")),wo=null}for(const n of t){const o=D(n);o&&Fr(n,o.textContent??"")}for(const n of Pe.cases)o4(D(n));Pe.cases.clear(),Pe.nom&&o4(Ka()),Pe.nom=!1}const G2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let z2=!1;function Nk(e){if(e===null){if(!z2)return;z2=!1;for(const s of G2)D(s)?.style.removeProperty("opacity");const r=Ka();r&&wo!==null&&!Uk()&&(r.textContent=wo,r.removeAttribute("aria-label"),wo=null);return}z2=!0;const t=_k(),n=t.length+G2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),G2.forEach((r,s)=>o(D(r),t.length+s))}function Oq(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Zc=Mo,Qi()},{once:!0}))}function Uq(){bf=Math.max(0,u.lives),Qi();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>Mo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function l0(e){N1=e,Fr("tawSouffle",e)}function Nq(){const e=D("tawSouffle");e&&(Va(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function xd(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&Va(t,"bump"))}function Qk(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||ka(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!Ol("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!Ol("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const Qq=60;function jq(){const e=md(),t=MS(eu(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e);return{jour:Hy(t,wS),gris:Hy(t,vz),nuit:t.nuit,teinte:AS(t.nuit)}}let xf=1;function Qs(){return xf}function xv(e,t=1){const n=e.canvas;xf>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-xf)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let r4=-1;function Gq(e=document.documentElement){const t=jq(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*Qq),r=t.nuit>0;if(o===r4&&r===e.classList.contains("nuit"))return;if(r4=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);xf=1;return}const s=eu(Q.heure,{trou:0,defi:Q.etats.defi},0,md()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),xf=Number((t.teinte*100).toFixed(1))/100}const Q1=new Map;function vv(e,t=Qs()){const n=Math.min(1,q8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=Q1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,Q1.set(o,r)),r}function Em(e,t=Qs()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function An(e,t=Qs()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=Q1.get(n);return o||(o=`#${Em([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,Q1.set(n,o)),o}function Mv(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!Ol("bleue")}function wv(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!Ol("rouge")}function j1(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function lh(e,t){return e+Math.random()*(t-e)}function zq(e){if(e<0||e>=ut.duree)return 0;if(e<ut.montee)return e/ut.montee;const t=(e-ut.montee)/(ut.duree-ut.montee);return 1-t*t*(3-2*t)}function Vq(e){const t=Math.round(lh(ut.vieMin,ut.vieMax)),n=lh(ut.elanMin,ut.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:lh(-.15,.15),vie:t,vieMax:t,r:lh(ut.rMin,ut.rMax),cote:e}}function vl(e){if(e<0)return 0;const t=Math.min(1,e/ut.course);return(1-Math.cos(Math.PI*t))/2}function s4(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ut.course&&(r=-1,o=0)):o>=0&&(o++,n=zq(o),o>=ut.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ut.tombe)),{presence:n,t:o,pret:t,c:r}}function i4(e,t){if(!(t<0||t>=ut.emission))for(let n=0;n<ut.debit;n++)u.nueeGrains.push(Vq(e))}function Jq(){const e=Lu(),t=s4({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(Mv()||j1(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=s4({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(wv()||j1(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,i4("bleue",u.nueeBleueT),i4("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ut.frein,s.vy=Math.max(-.35,Math.min(ut.erranceMax,s.vy+(Math.random()-.5)*ut.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const a4=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Wq={bleue:a4(Ui),rouge:a4(Cu)};function ya(e,t=1){const[n,o,r]=Em(Wq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const wy=tt.coudeTrait,zu=wy*.9;function V2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function c4(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Za(e,t+(n-t)*i/s,o));return r}function Hq(e,t,n){const o=Av(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(V2(e,c4(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),ya(t.cote),wy),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));V2(e,c4(t,t.sBas,i,o),ya(t.cote),wy)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=el(t,i,n),l=el(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?Za(t,t.sBas,o):[a.x,a.y],h=l?Za(t,t.sHaut,o):[f.x,f.y];let p=ya(t.cote),m=zu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=ya(t.cote,1-.75*Math.min(1,g)),m=zu+(.5-zu)*Math.min(1,g)}else{const g=Wk(t,i,n);g>0&&(p=ya(t.cote,1-.5*g),m=zu+(.6-zu)*g)}V2(e,[d,h],p,m)}}function Yq(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)Hq(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=ya(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=ya(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function lt(e,t){return e+Math.random()*(t-e)}const rt={w:tt.ref,bord:0,r:tt.coudeR,cote:tt.coudeCote,rb:tt.coinBas,bas:tt.basLong};function Xq(e){Object.assign(rt,e)}function vd(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function jk(e=rt){const t=vd(e);return t.total>0?t.droit/t.total:1}function Kq(e=rt){const t=vd(e);return t.total>0?(t.droit+t.arc)/t.total:1}function Zq(e,t=rt){const n=vd(t),o=n.droit+n.arc+n.cote*tt.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function $a(e,t,n=rt){const o=vd(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function e_(e,t){return $a(e,vl(t)).x/rt.w}function t_(e,t){return $a(e,vl(t)).y}function Sm(e){u.filetGrains.length<tt.max&&u.filetGrains.push(e)}function n_(e,t){const n=e_(e,t),o=t_(e,t),r=e==="bleue"?1:-1;for(let s=0;s<tt.traineeDebit;s++){const i=Math.round(lt(22,46));Sm({cote:e,u:n,y:o+lt(-1,1),vx:r*lt(0,.35),vy:lt(-.25,.45),vie:i,vieMax:i,r:lt(.6,1.5)})}}function o_(e){const t=$a(e,1),n=t.x/rt.w,o=e==="bleue"?1:-1;for(let r=0;r<tt.bris;r++){const s=Math.round(lt(20,40));Sm({cote:e,u:n,y:t.y,vx:o*lt(.2,1.4),vy:lt(-.8,1.4),vie:s,vieMax:s,r:lt(.8,1.8)})}}function r_(e){if(i_(e),Math.random()>tt.fumee)return;const t=Math.round(lt(50,95)),n=lt(.01,.49);Sm({cote:e,u:e==="bleue"?n:1-n,y:lt(-1,1),vx:lt(-.12,.12),vy:lt(-.22,.22),vie:t,vieMax:t,r:lt(.6,1.7)})}function s_(e,t){const n=rt.bord+t;return{u:(e==="bleue"?n:rt.w-n)/rt.w,y:rt.r+Math.random()*rt.cote}}function i_(e){if(rt.cote<=0||Math.random()>tt.fumeeCote)return;const t=Math.random()<.5,n=s_(e,t?-lt(1,3):lt(1,4)),o=Math.round(lt(50,95)),r=e==="bleue"?1:-1;Sm({cote:e,u:n.u,y:n.y,vx:r*(t?-lt(.02,.1):lt(.05,.3)),vy:lt(-.15,.15),vie:o,vieMax:o,r:lt(.6,1.7),pale:t?1:tt.dedans})}function a_(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,vl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-tt.coudeTombe),r.a===0&&(r.e=0))}function c_(e){if(u.injecting)return null;const t=yq(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function l_(){const e=Z();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(a_(n,o,r,c_(n)),e)continue;o>0&&n_(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&o_(n),r&&o<0&&r_(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/tt.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const l4=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),u_={bleue:l4(Ui),rouge:l4(Cu)};function La(e,t){const[n,o,r]=Em(u_[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let u4=null,Gk=0,as=null,G1=!1;function f_(){if(!as)return null;const e=as.y0-as.oy;return{yF:e,r:rt.r,haut:e+rt.r,bas:e+rt.r+rt.cote,xG:rt.bord-as.ox,xD:rt.w-rt.bord-as.ox}}let uh=null;function d_(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;Gk=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(as={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return Xq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(tt.basLong,(t/2-m-f)/2))}),d}function h_(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=d_(e,t,n);if(e!==u4&&(u4=e,uh=e.getContext("2d"),G1=!1),!uh)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,G1=!1),uh.setTransform(r,0,0,r,0,0),{c:uh,w:t,h:n,y0:o}}function f4(e,t,n,o){const r=$a(t,vl(n)),s=r.x,i=o+r.y,a=vl(n),c=vl(Math.max(0,n-tt.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const b=$a(t,c+(a-c)*y/l),M=$a(t,c+(a-c)*(y+1)/l),x=(y+1)/l;e.strokeStyle=La(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Qr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,La(t,1)),h.addColorStop(.45,La(t,.55)),h.addColorStop(1,La(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function z1(e){const t=u.coudes[e];return t.a>0&&t.e>jk()}function p_(){return!z1("bleue")&&!z1("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function d4(e,t,n){const o=u.coudes[t],r=jk();if(!z1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=Kq(),c=vd(rt),l=(c.droit+c.arc+c.cote*tt.fonduDepuis)/c.total,f=(A,w,k)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/k)),C=[];for(let S=0;S<=E;S++){const T=$a(t,A+(w-A)*S/E);C.push({x:T.x,y:n+T.y})}return C},d=A=>{e.beginPath(),A.forEach((w,k)=>k===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Qr(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,l),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=tt.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=La(t,s),e.lineWidth=tt.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=l)return;const x=f(l,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=l+(i-l)*(A+.5)/(x.length-1),k=1-Zq(w),E=[x[A],x[A+1]];e.strokeStyle=g(o.a*k),e.lineWidth=tt.coudeGomme,d(E),e.stroke(),e.strokeStyle=La(t,s*k),e.lineWidth=tt.coudeTrait,d(E),e.stroke()}}function h4(e,t){if(!e)return;const n=z1(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(rt.bord+rt.r-Gk).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function p4(){const e=h_();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");h4(s,"bleue"),h4(i,"rouge");const a=p_()||ka();if(!(a&&!G1)&&(t.clearRect(0,0,n,o),G1=!a,!a)){d4(t,"bleue",r),d4(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*tt.grainAlpha*(c.pale??1);t.fillStyle=La(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&f4(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&f4(t,"rouge",u.nueeRougeC,r),as&&Yq(t,as.ox,as.oy),xv(t)}}function m_(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Ay(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[k,E]=Md(M,x,A,w,s,i),C=Math.hypot(k-s,E-i);C<c&&(c=C,a=b)}const[l,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const k=e[A],E=x[x.length-1];if((k[0]!==E[0]||k[1]!==E[1])&&x.push(k),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Pm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Cy(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function vf(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function Md(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function J2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),b=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const g_=[];function zk(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:g_}function q0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function y_(e,t,n){const o=e/2,r=t/2;let s=t*Zt.hauteur/2,i=s*Zt.rapport;i>e*Zt.largeur/2&&(i=e*Zt.largeur/2,s=i/Zt.rapport);const a=[];for(let p=2;p<=Zt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+Zt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function b_(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function x_(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)l.push(h),f.push(M);else if(p<=0){const x=p/(p-b);l.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);l.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[l,f]}function m4(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const g4=(e,t)=>(e+1048576)*2097152+(t+1048576);function v_(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function M_(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Zt.desordre)*t,i+(y+.5+(n()-.5)*Zt.desordre)*t])}const d=Zt.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[C,S]of f)y=Math.min(y,Math.floor(C/d)),b=Math.min(b,Math.floor(S/d)),M=Math.max(M,Math.floor(C/d)),x=Math.max(x,Math.floor(S/d));const A=M-y+1,w=x-b+1,k=Array.from({length:A*w},()=>[]);f.forEach(([C,S],T)=>{k[(Math.floor(S/d)-b)*A+Math.floor(C/d)-y].push(T)});const E=[];return f.map((C,S)=>{let T=[[r,i],[s,i],[s,a],[r,a]],P=[-1,-1,-1,-1];const R=Math.floor(C[0]/d),F=Math.floor(C[1]/d);E.length=0;for(let $=-1;$<=1;$++)for(let B=-1;B<=1;B++){const O=R+$-y,U=F+B-b;if(O<0||U<0||O>=A||U>=w)continue;const J=k[U*A+O];for(const V of J){const Y=f[V];V!==S&&Math.abs(Y[0]-C[0])<=d&&Math.abs(Y[1]-C[1])<=d&&E.push(V)}}E.sort(($,B)=>$-B);let I=m4(T,C);for(const $ of E){const B=f[$];if(T.length<3||Math.hypot(B[0]-C[0],B[1]-C[1])<1e-6)continue;const O=B[0]-C[0],U=B[1]-C[1];O*O+U*U>4*I*(1+1e-9)+1e-6||([T,P]=x_(T,P,C,B,$),I=m4(T,C))}return{x:C[0],y:C[1],poly:T,nb:P}})};let p=h();for(let y=0;y<Zt.detente;y++)f=p.map((b,M)=>b.poly.length>=3?v_(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let k=-1;k<=1;k++){const E=m.get(g4(M+w,x+k));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(g4(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function w_(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function Vk(e,t){return Math.max(Zt.passage*e,2*t+1+2*Zt.ploieMin)}const Jk=e=>e/2-1,fh=3;function y4(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function A_(e,t,n,o,r,s,i,a=Zt.voronoi){const c=y_(e,t,r),l=o==="voronoi"?M_(c,n*a,r):b_(c,e,t,n),f=l.map(G=>G.poly.length>=3&&c.dedans(G.x,G.y)),d=Vk(o==="voronoi"?n*a:n,s),h=(G,N)=>{const X=l[G],ee=X.nb[N];return ee>=0&&!!f[ee]&&w_(X,N)>=d},p=(G,N)=>{const X=l[G].nb[N];return X<0||!f[X]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((G,N)=>{if(!f[N]||m[N]>=0)return;const X=g.length;let ee=0;m[N]=X;for(const ie=[N];ie.length;ee++){const me=ie.pop();l[me].nb.forEach((ke,Te)=>{h(me,Te)&&m[ke]<0&&(m[ke]=X,ie.push(ke))})}g.push(ee)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],k=0;if(l.forEach((G,N)=>{if(!f[N]||m[N]!==y)return;const X=G.poly.length,ee=ie=>{const[me,ke]=G.poly[ie],[Te,kt]=G.poly[(ie+1)%X];return p(N,ie)&&ke-kt>=Math.abs(Te-me)&&ke>kt};for(let ie=0;ie<X;ie++){if(!ee(ie)||ee((ie-1+X)%X))continue;let me=ie;for(;ee((me+1)%X)&&(me+1)%X!==ie;)me=(me+1)%X;const ke=G.poly[ie],Te=G.poly[(me+1)%X],kt=ke[1]-Te[1],Le=Jk(n);if(Le<i+2||kt<2*Le+2||Math.abs(Te[0]-ke[0])>.6*kt)continue;const xn=Math.min(Math.max(G.y,Te[1]+Le+1),ke[1]-Le-1),we=(ke[0]+Te[0])/2+Math.abs(xn-t/2)*3;if(we>=A)continue;const Ee=Wr=>[ke[0]+(Te[0]-ke[0])*(ke[1]-Wr)/kt,Wr],Oe=Ee(xn-Le),Sn=Ee(xn+Le),Pn=Math.max(Oe[0],Sn[0])+Le+1;P(G.poly,Pn,Oe[1],Sn[1])&&T(N,ie,me,Math.min(Oe[0],Sn[0])-.5,xn-Le-fh,xn+Le+fh)&&(A=we,b=N,M=ie,x=me,w=[Oe,Sn],k=Pn)}}),b<0)return null;{const G=l[b],N=G.poly.length;if(x!==M){const X=[];for(let me=0;me<N;me++)(M<=x?me>M&&me<=x:me>M||me<=x)||X.push(me);const ee=X.map(me=>G.poly[me]),ie=X.map(me=>me===M?-1:G.nb[me]);M=X.indexOf(M),G.poly=ee,G.nb=ie}}const E=new Uint8Array(l.length);E[b]=1;for(const G=[b];G.length;){const N=G.pop();l[N].nb.forEach((ee,ie)=>{h(N,ie)&&!E[ee]&&(E[ee]=1,G.push(ee))})}l.forEach((G,N)=>{E[N]||(f[N]=!1)});const C=new Int32Array(l.length).fill(-1),S=[];l.forEach((G,N)=>{f[N]&&(C[N]=S.length,S.push({x:G.x,y:G.y,poly:G.poly,nb:[]}))});function T(G,N,X,ee,ie,me){for(let ke=0;ke<l.length;ke++){if(!f[ke]||m[ke]!==y)continue;const Te=l[ke],kt=Te.poly.length;for(let Le=0;Le<kt;Le++)if(!h(ke,Le)&&!(ke===G&&(N<=X?Le>=N&&Le<=X:Le>=N||Le<=X))&&y4(Te.poly[Le],Te.poly[(Le+1)%kt],ee,ie,me))return!1}return!0}function P(G,N,X,ee){return[X+s,(X+ee)/2,ee-s].every(ie=>vf(G,N,ie)&&k_(G,N,ie)>=s)}const R=[];l.forEach((G,N)=>{if(!f[N])return;const X=C[N];S[X].nb=G.nb.map((ee,ie)=>h(N,ie)?C[ee]:(ee>=0&&f[ee]&&ee>N&&R.push({base:[G.poly[ie],G.poly[(ie+1)%G.poly.length]],cases:[X,C[ee]]}),-1))});const F=[],I=l[b],$=I.poly[M],B=I.poly[(M+1)%I.poly.length];l.forEach((G,N)=>{f[N]&&G.poly.forEach((X,ee)=>{!p(N,ee)||N===b&&ee===M||F.push({a:X,b:G.poly[(ee+1)%G.poly.length],i:C[N],pris:!1})})});const O=(G,N)=>Math.abs(G[0]-N[0])<.01&&Math.abs(G[1]-N[1])<.01,U=[$,B];let J=B,V=[B[0]-$[0],B[1]-$[1]];for(let G=0;G<=F.length&&!O(J,$);G++){let N=null,X=1/0;for(const ee of F){if(ee.pris||!O(ee.a,J))continue;const ie=[ee.b[0]-ee.a[0],ee.b[1]-ee.a[1]],me=Math.atan2(V[0]*ie[1]-V[1]*ie[0],V[0]*ie[0]+V[1]*ie[1]);me<X&&(X=me,N=ee)}if(!N)return null;N.pris=!0,U.push(N.b),J=N.b,V=[N.b[0]-N.a[0],N.b[1]-N.a[1]]}if(!O(J,$))return null;U[U.length-1]=$;for(const G of F)G.pris||R.push({base:[G.a,G.b],cases:[G.i,G.i]});const{haut:Y,bas:ne}=Ay(U,w),ce=[Y,ne].map(G=>{const[N,X,ee]=G,ie=Math.hypot(X[0]-N[0],X[1]-N[1])<Zt.recolle,[me,ke]=ie?[X,ee]:[N,X];return ke&&ke[0]-me[0]<-.5*Math.abs(ke[1]-me[1])?null:me});if(!ce[0]||!ce[1]||(w=[ce[0],ce[1]],!P(I.poly,k,w[0][1],w[1][1])))return null;{const G=Math.min(w[0][0],w[1][0])-.5,N=w[0][1]-fh,X=w[1][1]+fh;for(let ee=1;ee<U.length;ee++)if(y4(U[ee-1],U[ee],G,N,X))return null}return{cases:S,cote:n,entree:C[b],contour:L_(U,r),bouche:w,xEntree:k,fixes:R,grille:null,creusage:{suite:Zt.suite,porte:Zt.porte}}}function C_(e,t,n,o,r,s){const i=n,a=Jk(n);if(a<r+2)return null;const c=Vk(n,o),l=Math.min(t*aa.hauteur/2,e*aa.largeur/2),f=Math.max(2,Math.floor(l/i-aa.coeur)),d=B=>(aa.coeur+B-1)*i,h=[1,aa.premier];for(let B=2;B<=f;B++){const O=h[B-1],U=2*Math.PI*(d(B)+i/2)/O,J=2*d(B)*Math.sin(Math.PI/(2*O));h.push(U>aa.dedouble*i&&J>=c?O*2:O)}const p=[0];for(let B=1;B<=f;B++)p.push(p[B-1]+h[B-1]);const m=h[f],g=(B,O)=>{const U=h[B];return p[B]+(O%U+U)%U},y=B=>m/h[B],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=B=>A+(B%m+m)%m*x,k=(B,O)=>{const U=w(O);return[b+B*Math.cos(U),M+B*Math.sin(U)]},E=(B,O)=>[b+B*Math.cos(O),M+B*Math.sin(O)],C=(B,O,U)=>{const J=Math.max(2,Math.ceil((U-O)*x*B/4)),V=w(O),Y=[k(B,O)];for(let ne=1;ne<J;ne++)Y.push(E(B,V+(U-O)*x*ne/J));return Y.push(k(B,U)),Y},S=d(f+1),T=Math.asin(a/S),P=E(S,Math.PI-T),R=E(S,Math.PI+T),F=()=>{const B=Math.max(1,Math.ceil((x/2-T)*S/4)),O=w(0),U=w(1),J=[k(S,0)];for(let V=1;V<B;V++)J.push(E(S,O+(Math.PI-T-O)*V/B));J.push(P,R);for(let V=1;V<B;V++)J.push(E(S,Math.PI+T+(U-Math.PI-T)*V/B));return J.push(k(S,1)),J},I=[];{const B=d(1),O=y(1),U=Array.from({length:aa.premier},(J,V)=>C(B,V*O,(V+1)*O));I.push({x:b,y:M,poly:U.map(J=>J[0]),nb:U.map((J,V)=>g(1,V)),arcs:U,fin:U.flatMap(J=>J.slice(0,-1))})}for(let B=1;B<=f;B++){const O=h[B],U=y(B),J=d(B),V=d(B+1);for(let Y=0;Y<O;Y++){const ne=Y*U,ce=ne+U,G=[],N=[],X=[];if(B===f){const Te=B===f&&Y===0?F():C(V,ne,ce);G.push(Te[0]),N.push(-1),X.push(Te)}else{const Te=h[B+1]/O,kt=y(B+1);for(let Le=0;Le<Te;Le++){const xn=C(V,ne+Le*kt,ne+(Le+1)*kt);G.push(xn[0]),N.push(g(B+1,Y*Te+Le)),X.push(xn)}}G.push(k(V,ce)),N.push(g(B,Y+1)),X.push(null),G.push(k(J,ce)),N.push(B===1?0:g(B-1,Math.floor(Y*h[B-1]/O))),X.push(C(J,ne,ce).reverse()),G.push(k(J,ne)),N.push(g(B,Y-1)),X.push(null);const ee=[];G.forEach((Te,kt)=>{const Le=X[kt];Le?ee.push(...Le.slice(0,-1)):ee.push(Te)});const ie=w(ne)+U*x/2,[me,ke]=E((J+V)/2,ie);I.push({x:me,y:ke,poly:G,nb:N,arcs:X,fin:ee})}}const $=[];for(let B=0;B<m;B++){const O=I[g(f,B)].arcs?.[0];$.push({base:O,graine:s(),chute:s(),rebours:!1})}return{cases:I,cote:n,entree:g(f,0),contour:$,bouche:[R,P],xEntree:Math.max(R[0],P[0])+a+1,fixes:[],grille:null}}function k_(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=Md(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function L_(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function E_(){const e=f_();if(e)return e;const t=u.width,n=u.height,o=tt.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-We,xD:t+We}}let V1=0;const ky=(e,t,n)=>e+(t-e)*n,S_=(e,t,n)=>{const o=z((n-e)/(t-e),0,1);return o*o*(3-2*o)},wt=(e,t)=>e+Math.random()*(t-e),ge=(e,t)=>e.pts[t],jl=e=>e.cote==="bleue"?-1:1;function P_(e){const t=z(e,0,1);return z(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function T_(e){let t=Gl(e);const n=Lv(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Ev(t,n),o++;return Math.max(1,o)}function Av(e){if(e.cote==="bleue")return e.bord0+u.dlXG+We;const t=u.dlLab,n=u.width+We;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function Za(e,t,n){if(t<e.arc){const o=-Math.PI/2+jl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function el(e,t,n){const o=ge(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function D_(e,t){return S_(e.necrose,e.cede,t)}function Wk(e,t,n){return t>=Se.jonction||n>=e.cede?0:D_(e,n)*(1-t/Se.jonction*.6)}function R_(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Se.points,c=u.dlFilD,l=Math.round((o<0?Se.cedeBleue:Se.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-Se.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Za(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=z(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(wt(Se.boutMin,Se.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ge(f,g-1).coupe=0),p=g-1}}return f}function B_(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=T_(e),u.dlRetrait={bleue:!1,rouge:!1},V1=u.dlS,Z())return;const t=E_();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(R_(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function F_(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function Tm(e){u.dlGrains.length<Se.grains&&u.dlGrains.push(e)}function b4(e,t,n){Tm({k:"fibre",cote:e.cote,x:t-jl(e),y:n,vx:-jl(e)*wt(15,65)/60,vy:wt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function Hk(e,t,n,o,r){const s=Math.round(wt(30,42));Tm({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:wt(.6,1.3)})}function Ly(e,t,n,o){Tm({k:"cendre",cote:e.cote,x:t,y:n,vx:wt(o?-30:-18,o?30:18)/60,vy:(wt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:wt(.45,1)})}function $_(e,t,n,o){const r=Math.round(wt(Se.poussiereTientMin,Se.poussiereTientMax)),s=r+36;Tm({k:"cendre",cote:e.cote,x:t,y:n,vx:wt(-6,6)/60,vy:(wt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:wt(.5,1.1),tient:r,suit:o})}function Ey(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)Yk(e,r,s,t);e.cote==="rouge"&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,t));const n=1/(60*Se.sous),o=ge(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ge(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?jl(e):-jl(e);s.px=s.x-a*Se.fouet*i*n}}function Yk(e,t,n,o){if(ge(e,t).chute===1/0){for(let r=t;r<=n;r++)ge(e,r).chute=o;for(let r=t;r<n;r++)ge(e,r).mort=o+wt(Se.boutVieMin,Se.boutVieMax);t-1===e.iM&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,o))}}function I_(e,t,n){const o=u.height,r=u.dlS,s=Av(e),i=t.xPente-Cd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*z(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=z((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:ky(wd(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:ky(Ad(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,z(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,z(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ge(e,h).s&&Yk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ge(e,e.iM).s,Ey(e,n))}function q_(e,t){for(let s=0;s<=e.fin;s++)ge(e,s).chute=Math.min(ge(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(wt(3,e.fin-3));ge(e,i).coupe=Math.min(ge(e,i).coupe,t+Math.round(wt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ge(e,s).mort=t+ky(Se.defaitMin,Se.defaitMax,z(i,0,1))*wt(.85,1)}}function __(e,t){const n=u.dlS,o=u.dlXG,r=u.width+We,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-Cd(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[wd,Ad]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function O_(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function U_(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=V1-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+We;for(let f=3;c&&f<=e.fin;f++){const d=ge(e,f);if(d.x<l&&vf(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of __(t,c))for(let p=3;p<=e.fin;p++){const m=ge(e,p),g=n[p];if(O_([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ge(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ge(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ge(e,f),h=ge(e,f+1);f>=s&&(d.mort=o);const p=f-s<Se.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?$_(e,y+wt(-1.2,1.2),b+wt(-1.2,1.2),a):Ly(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ge(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=wt(10,50)/60;Hk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function N_(e,t,n){const o=e.pts.length-1,r=jl(e),s=1/(60*Se.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<Se.sous;f++){for(let d=0;d<=o;d++){if(el(e,d,t))continue;const h=ge(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Se.bombe:-r*Se.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,k]=h.ph;g+=Se.tord*(Math.sin(7.3*l+A)+.7*Math.sin(12.9*l+w)),y+=Se.tordY*Math.sin(9.1*l+k)}const b=p?Se.amortiChute:Se.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Se.g+y)*i}for(let d=0;d<Se.iterations;d++){if(a){const h=ge(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ge(e,h);if(p.coupe<=t)continue;const m=ge(e,h+1),g=c*(1+.9*Wk(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Se.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=ge(e,h);el(e,h,t)?[p.x,p.y]=Za(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(el(e,f,t)||ge(e,f-1).coupe<=t||ge(e,f).coupe<=t)continue;const d=ge(e,f-1),h=ge(e,f),p=ge(e,f+1),m=((d.x+p.x)/2-h.x)*Se.lisse,g=((d.y+p.y)/2-h.y)*Se.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ge(e,f);el(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ge(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function Q_(e,t,n){const o=Av(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*P_(t/Math.max(1,Se.decolle*u.dlFilD)),e.sHaut>=e.long&&Ey(e,t)):n?I_(e,n,t):Ey(e,t),e.lache<0)){const[s,i]=Za(e,e.sHaut,o);if(e.sHaut>0&&b4(e,s,i),e.sBas<e.long){const[a,c]=Za(e,e.sBas,o);b4(e,a,c)}}t>=e.cede&&ge(e,0).chute===1/0&&q_(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(N_(e,t,o),e.cote==="rouge"&&n&&U_(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ge(e,Math.floor(Math.random()*Se.jonction));Hk(e,s.x,s.y,wt(-18,18)/60,wt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ge(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ge(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Ly(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Ly(e,c,l,!0)}}function j_(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ge(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function G_(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)Q_(r,e,t);u.dlFils=u.dlFils.filter(r=>!j_(r,e));const n=u.dlS-V1;V1=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Dm=6,Xk=Math.PI/6,x4=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function jh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function v4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function M4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function Kk(e,t,n,o,r){const s=v4(e,t,n),i=v4(e,t,o),a=M4(e,t,n),c=M4(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function Cv(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const z_=Math.PI/9;function J1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=Cv(e[a-n],e[a],e[a+n]),s>z_))break}return r}function w4(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Cv(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=jh(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(J1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(J1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)l.push(e[f++]);for(l.push(...Kk(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)l.push(e[f++]);return l}function A4(e,t,n=Dm){const o=jh(e),r=jh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,J1(a,c,-1,l),J1(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=jh(a),h=Kk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const C4=()=>!1;function V_(e,t=Dm,n=!1,o=Xk,r=C4,s=C4){const i=[];for(const a of e){const c=i[i.length-1];(!c||!x4(c,a))&&i.push(a)}if(n){for(;i.length>2&&x4(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return w4([d,...h,d],t,o,r,s)}return i.length<3?i:w4(i,t,o,r,s)}const J_=.12,k4=.14;function L4(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function Zk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function W_(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function H_(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=W_(Zk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-k4,Math.min(k4,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*J_}}}const We=.75,hr=e=>{const t=z(e,0,1);return t*t*(3-2*t)};function ec(){return re.boule+.75}function Y_(e){return Math.max(0,(e-2*ec()-1)/2)}function X_(e,t,n){let o=Math.max(5,Math.floor(t*re.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*re.largeur,r*re.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-re.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+We,xPente:Math.min(l-n,Math.max(n,e*re.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function E4(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=q0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-re.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+We,xPente:Math.min(f-n.cote,Math.max(n.cote,e*re.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const K_=["rectangle","grille","voronoi","rond"];function Z_(e,t=_e){const n=K_.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*eO(e,t,n,o,r){if(o==="rond"){const i=C_(e,t,n,ec(),Fe,r);if(i)return{plan:E4(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=A_(e,t,n,o,r,ec(),Fe);if(a)return{plan:E4(e,t,a),forme:a};yield}const s=X_(e,t,n);return{plan:s,forme:m_(s)}}let eL=null;function pce(e){eL=e}function wd(e,t,n){return n>=e.xBouche?null:tL(e,n,t/2-e.demi,e.milieu-e.g)}function Ad(e,t,n){return n>=e.xBouche?null:tL(e,n,t/2+e.demi,e.milieu+e.g)}function Cd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function tL(e,t,n,o){const r=Cd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Ml=e=>1<<e;function kv(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function S4(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of kv(e,s))e.ouvert[s]&Ml(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function tc(e,t){const n=e.cases[t];return[n.x,n.y]}function tO(e,t){return kv(e,t).filter(([,n])=>e.ouvert[t]&Ml(n)).length}function nO(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const C=t()<o?f.length-1:Math.floor(t()*f.length),S=f[C],T=kv(e,S).filter(([F])=>!l[F]);if(!T.length){f.splice(C,1);continue}const[P,R]=T[Math.floor(t()*T.length)];c[S]=c[S]|Ml(R),c[P]=c[P]|Ml(s[P].nb.indexOf(S)),l[P]=1,f.push(P)}const d=S4({cases:s,ouvert:c},i),h=Array.from({length:a},(C,S)=>S).filter(C=>C!==i&&tO({cases:s,ouvert:c},C)===1).sort((C,S)=>d[S]-d[C]),p=h[Math.floor(h.length*r)]??a-1,m=S4({cases:s,ouvert:c},p),g=Cy(e.contour.map(C=>C.base),e.contour.map(C=>C.rebours)),[y,b,M,x]=q0(g),A={x0:y,y0:b,x1:M,y1:x},w=Ay(g,e.bouche);let k=e.cote;s.forEach((C,S)=>{C.poly.forEach((T,P)=>{if(!(c[S]&Ml(P)))return;const R=C.poly[(P+1)%C.poly.length];k=Math.min(k,Math.hypot(R[0]-T[0],R[1]-T[1]))})});const E={cases:s,cote:e.cote,ploie:Y_(k),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:J2(s.map(C=>q0(C.fin??C.poly)),A,e.cote,0),seauxMurs:J2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=iO(E,e.fixes,t),E.joints=oO(E.murs,g),e.grille||(E.contour=sO(e.contour,E.joints),E.enroule=Ay(Cy(E.contour.map(C=>C.base),E.contour.map(C=>C.rebours)),e.bouche)),E.seauxMurs=J2(E.murs.map(C=>q0(C.base)),A,e.cote,2*ec()+E.ploie),E}function oO(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=Md(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function rO(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function nL(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function sO(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function iO(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=tc(e,e.entree),[d,h]=tc(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-l,x-f)<=Math.hypot(A-l,w-f)?b:[...b].reverse(),[C,S]=E[0],[T,P]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(C-d,S-h)<=Math.hypot(T-d,P-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&Ml(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function nc(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+l)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=S=>{const T=Math.pow(Math.sin(Math.PI*S),1.3),P=Math.sin(Math.PI*S+o*.03+t*6);return r*n*T*(.8*x+.2*P)},w=[];if(e.length===2){for(let S=0;S<=s;S++){const T=S/s,P=A(T);w.push([i+f*T+p*P,a+d*T+m*P])}return w}const k=[0];for(let S=1;S<e.length;S++){const[T,P]=e[S-1],[R,F]=e[S];k.push(k[S-1]+Math.hypot(R-T,F-P))}const E=k[k.length-1];let C=1;for(let S=0;S<=s;S++){const T=S/s,P=T*E;for(;C<e.length-1&&k[C]<P;)C++;const[R,F]=e[C-1],[I,$]=e[C],B=Math.hypot(I-R,$-F)||1,O=S===s?1:(P-k[C-1])/B,U=A(T);w.push([R+(I-R)*O-($-F)/B*U,F+($-F)*O+(I-R)/B*U])}return w}function kd(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(z((e-re.mouDebut)/(1-re.mouDebut),0,1),1.2)}function oL(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=z(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function P4(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=oL(e,t,s,i,a,c);l&&o(l)}}function rL(e){return Math.ceil(Pm(e)/4)}function aO(e,t,n,o,r){const s=ec(),i=e.ploie,a=zk(e.seauxMurs,t.x,t.y);for(const c of e.contour)P4(t,s,nc(c.base,c.graine,n,o,i,rL(c.base)),r);for(const c of a){const l=e.murs[c];P4(t,s,nc(l.base,l.graine,n,o,i),r)}cO(e,t,s)}function cO(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=Md(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=vf(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function lO(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*re.elan)*(1-re.frottement),i.vy=(i.vy+o*re.elan)*(1-re.frottement);const a=Math.hypot(i.vx,i.vy);a>re.vMax&&(i.vx*=re.vMax/a,i.vy*=re.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,aO(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+re.rebond)*d*l,i.vy-=(1+re.rebond)*d*f)});return i}function Ia(e){return e.cote*.42}function uO(e,t,n){const[o,r]=tc(e,e.sortie);return Math.hypot(t-o,n-r)<Ia(e)}function W1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>nc(l.base,l.graine,t,n,o,rL(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(nL(e,g[0],g[1])||Cv(p[p.length-2],g,m[1])<=Xk)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=A4(s[f],s[l]);continue}const[y,b]=A4(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function sL(e,t,n){return Cy(W1(e,t,n),e.contour.map(o=>o.rebours))}function iL(e,t,n){const o=re.sortie,r=Ia(e);if(n<o.effaceFin){const[a,c]=tc(e,e.sortie),l=z((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=z((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*hr((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=z((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=z((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=z((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Rm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return fO(h)}function fO(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function dO(e,t,n){return t+n>=e.xGoulot}function hO(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return hr(Math.min(1,e/re.paniqueMonte))}return 0}function pO(e){return e.xEntree-ec()+.5}function aL(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=wd(e,t,f+m),y=Ad(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=z(s,d+i,Math.max(d+i,h-i));return[l,p]}function Lv(e,t){const n=e/(re.arriveeMax-re.freinage/2);return Math.max(.5,t,n)}function Ev(e,t){const n=Math.max(.5,t),o=n*re.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Ld(e){const t=1-u.dlS/Gl(e);return z((t-.45)/.5,0,1)}function cL(e,t){return hr((e-.1-.6*t)/.3)}function mO(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,vn=null,gc(),km()}let vn=null;function gO(){const e=u.width,t=u.height;if(vn&&(vn.W!==e||vn.H!==t)&&(vn=null),!vn){const n=M1("formeDedale"),o=eL??Z_(u.dlForme,n),r=M1("dedale");vn={W:e,H:t,forme:o,rng:r,essais:eO(e,t,lL(re.cases),o,r),trace:null}}if(!vn.trace){const n=vn.essais.next();return n.done&&(vn.trace=n.value),!1}return!0}function lL(e){return e[Math.min(u.dlCompte,e.length-1)]}function yO(){const e=gO(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<re.blanc||!e||!vn?.trace)return;const{plan:o,forme:r}=vn.trace;u.dlForme=vn.forme,u.dlPlan=o,u.dlLab=nO(r,vn.rng),vn=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=Gl(o),u.dlXG=-We,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(lL(re.chrono)*60),u.dlChrono=u.dlChronoMax,B_(o)}function Gl(e){return u.width+We-e.xPente+Cd(e)+10}function Ed(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,F_(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,fd(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=B8,u.invulnTimer=90)}function bO(e){(u.dlBoule>0||xO(u.dlS,Lv(Gl(e),u.currentSpeed))<=re.mue+re.roulade||dO(e,u.birdX-u.dlS,Fe))&&uL()}function xO(e,t){let n=0;for(;e>0&&n<1e4;)e=Ev(e,t),n++;return n}function uL(){const e=u.dlBoule+1/re.mue;u.dlBoule=e>1-1e-9?1:e}function vO(){return Fe+(ec()-Fe)*u.dlBoule}function MO(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:wd(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Ad(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function wO(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*re.elan)*(1-re.frottement),c.vy=(c.vy+i*re.elan)*(1-re.frottement);const l=Math.hypot(c.vx,c.vy);l>re.vMax&&(c.vx*=re.vMax/l,c.vy*=re.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+re.rebond)*p*d,c.vy-=(1+re.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of MO(e,t,n,o,c.x,a)){const w=oL(c,a,b,M,x,A);w&&f(w)}const[h,p]=aL(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function AO(e,t,n,o){const r=u.birdX,s=u.birdY;bO(e);const i=vO();if(u.dlBoule>0){const a=o>1?1/o:1,c=wO(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=Rm(u.dlRot,c.x-r,c.y-s,re.boule);return}if(o>.001){const a=ki*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=aL(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function CO(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!Zx(u)&&(u.dlTimer--,u.dlTimer<=0&&mO());return}if(u.dlPeurT++,u.dlPhase==="calme"){yO();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){Ed(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=Ev(u.dlS,Lv(Gl(o),u.currentSpeed));const i=1-u.dlS/Gl(o);u.dlXG=-We+(pO(o)+We)*i,AO(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/re.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){uL(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=lO(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,kd(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=Rm(u.dlRot,l.x-a,l.y-c,re.boule),uO(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*re.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=tc(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-hr((s/re.porte-.05)/.4),s>=re.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,SO(r));return}if(u.dlPhase==="teleporte"){PO(r,s);return}kO(s)}function kO(e){const t=Cr;if(e===t.detache&&(IC()||(u.lives--,u.lives>0&&u.coups++),S$(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){Sv(e),e>=t.finPartie&&(u.lives=0,Qi(),Ed(!1),yc.onDeath());return}e>=t.detache&&!Z()&&u.porteur?LO(e):EO(e)}function LO(e){const t=Cr,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)NC(n,o,r);if(e<t.accroche){Sv(e);return}const[s,i]=C$(n,o,r);e>t.accroche&&(u.dlRot=Rm(u.dlRot,s-u.birdX,i-u.birdY,re.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+re.boule*3?0:1,e>=pi.mue&&(u.dlBoule=Math.max(0,1-(e-pi.mue)/t.formation)),e>=pi.mueFin&&(u.lookX=0,u.lookY=-1),e>=pi.vol&&Ed(!0)}function EO(e){const t=Cr.repli;if(e<t.remonte){Sv(e);return}u.dlEchelle=1,ym(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Ed(!0)}function Sv(e){e<=re.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+re.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function SO(e){const t=kd(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...W1(e,t,n).map((r,s)=>L4(r,e.contour[s].chute)),...e.murs.map(r=>L4(nc(r.base,r.graine,t,n,o,10),r.graine))]}function PO(e,t){const n=re.sortie,o=iL(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+We+.5}:null;for(const a of u.dlDebris)H_(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=Ia(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=z((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=Rm(u.dlRot,c-u.birdX,0,re.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-z(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Ed(!0)}const Bm=-1,fL=-2,T4=new WeakMap;function ji(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function TO(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const dh=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function DO(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=Md(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function RO(e,t){const n=t[0],o=t[t.length-1],r=TO(t);for(const a of zk(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(dh(l,n)&&dh(f,o)||dh(l,o)&&dh(f,n))return a}let s=fL,i=.05;return e.contour.forEach((a,c)=>{const l=DO(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function BO(e,t){const n=Pm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function dL(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=ji(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function hL(e,t,n,o){const r=dL(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function pL(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function mL(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function D4(e,t,n){const o=ji(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const FO=.7;function R4(e,t,n){const o=ji(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>FO*Math.abs(i-r)}function Sd(e){const t=T4.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(Pm(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?Bm:RO(e,ji(l,b));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=q0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,b=l.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=hL(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:BO(ji(l,h[1].k),1.5),yc:h[1].y})}),T4.set(e,a),a}function Pd(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-re.effondre):0}function B4(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return Ld(e)>0;case"jeu":case"porte":return!0;case"effondre":return Pd()===0;default:return!1}}function Fm(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return hr(Ld(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-hr(Pd()/(kn.retombee*60));default:return 0}}function $O(){const e=u.dlLab,t=Fm();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=Sd(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||vf(l,f-n,d)||vf(l,f-n,d-h))}}const hh=0,Sy=1,u0=2,wl=3,vr=kn.gouttes*2,IO=169,F4=1.2,qO=.035;function gL(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const yL=(()=>{const e=gL(53);return Array.from({length:vr},()=>({l:4+e()*5,v:e()}))})();function _O(){return{lab:null,alea:gL(4321),x:new Float32Array(vr),y:new Float32Array(vr),al:new Float32Array(vr),mode:new Uint8Array(vr).fill(wl),dir:new Int8Array(vr),cible:new Float32Array(vr),ici:new Int16Array(vr),bord:new Int16Array(vr)}}function bL(e){return Math.min(vr,Math.round(kn.gouttes*e.cases.length/IO))}function xL(e,t,n,o){return nc(e.base,e.graine,t,n,o,e.n)}function vL(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=xL(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:pL(h,t)}function ML(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(D4(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Bm)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return D4(f,p,d)?{i:l,k:p,passe:!0}:null}function OO(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(R4(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=ML(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(R4(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===Bm)return{d:b,ligne:ji(A,x.k)};if(w===fL)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=UO(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const $4=1.5;function UO(e,t){const[n,o]=mL(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-$4){a=d;continue}a=f===h?l:l+(d-l)*(i-$4-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function I4(e){e.lab=null,e.mode.fill(wl),e.al.fill(0)}function NO(e){const t=u.dlLab;if(!t){e.lab&&I4(e);return}e.lab!==t&&(I4(e),e.lab=t);const n=Fm(),o=Pd()>0,r=Sd(t),{cases:s}=t,i=bL(t),a=kd(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>vL(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+yL[p].v*.8)*kn.chute;if(m===wl){if(n<=0||o||e.alea()>qO)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),k=x+w+e.alea()*(A-2*w),E=dL(s[M],k)[0];if(!E)continue;const C=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=k,e.y[p]=(C>=0?h(C,k,E.y):E.y)+2,e.mode[p]=hh,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?wl:hh;continue}if(m===hh){const M=e.x[p];let x=e.y[p]+y;const A=hL(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=u0;else{const w=r.bords[b]?.[A.k];if(w>=0){const k=h(w,M,A.y)-F4;if(x>=k){x=k;const E=OO(t,r,b,A.k,e.alea);E?(e.mode[p]=Sy,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=u0}}else x>=A.y&&(w===Bm?e.ici[p]=s[b].nb[A.k]:e.mode[p]=u0)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Sy){const M=e.dir[p],x=e.x[p]+M*kn.glisse;let A=b,w=e.bord[p],k=!1;for(let E=0;E<32;E++){const[C,S]=mL(ji(s[A],w));if(M<0?x>=C:x<S)break;const T=ML(t,r,A,w,M);if(!T){k=!0;break}A=T.i,w=T.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,k)e.mode[p]=u0;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,x,pL(ji(s[A],w),x))-F4);const C=e.cible[p];(M>0?x>=C:x<=C)&&(e.mode[p]=hh)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=wl)}}}function QO(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?Ld(e):1,s:t?u.dlS:0,tau:Pd(),mol:kd(),q:u.dlJeuT,reduit:Z()}}const q4=14;function jO(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Pm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function GO(e,t){const n=Sd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:cL(t.f,a.rang);d>.001&&i.push(jO(a.base,d));continue}const c=xL(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=q4*(1-Math.exp(-l/q4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const wL=5;function zO(e,t,n,o){const r=Sd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:vL(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+kn.respire*.35*Math.sin(n*.021+i*1.7),p=kn.brumeHaut*e.cote*h*(1-o/wL),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function VO(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[sL(e,t.mol,t.q)]}const Tn=16,W2=8,H2=4;let es=null;function JO(e,t){if(!es){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;es={c:n,x:o}}return(es.c.width!==e||es.c.height!==t)&&(es.c.width=e,es.c.height=t),es.x}function Vu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function WO(e,t){const n=u.dlLab,o=u.dlPlan,r=Fm();if(!n||!o||r<=.001)return;const s=Sd(n),i=QO(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?sL(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const F of y?[y]:VO(n,i))Vu(e,[F],m,g),e.fill();e.globalAlpha=1;const b=c>0?hr(c/(kn.retombee*60)):0,M=l?1:1+(kn.resserre-1)*(1-r),x=kn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/kn.flou,k=Math.ceil((h+2*Tn)*w),E=Math.ceil((p+2*Tn)*w),C=JO(k,E);if(!C||!es)return;C.setTransform(1,0,0,1,0,0),C.globalCompositeOperation="source-over",C.globalAlpha=1,C.clearRect(0,0,k,E),C.setTransform(w,0,0,w,(Tn-f)*w,(Tn-d)*w);const S=s.droit||c>0?null:y??n.tour;S&&(C.save(),Vu(C,[S]),C.clip()),C.strokeStyle="#000",C.fillStyle="#000",C.lineCap="butt",C.lineJoin="round";const{couches:T,debout:P}=GO(n,i);for(let F=0;F<W2;F++){const I=(F+1)*x/W2;C.globalAlpha=.04+.42*(1-F/W2),C.lineWidth=I,Vu(C,T,0,I/2),C.stroke()}for(let F=0;F<H2;F++){const I=(F+1)*x*.5/H2;C.globalAlpha=(.06+.5*(1-F/H2))*kn.debout,C.lineWidth=I,Vu(C,P,-I/2,0),C.stroke()}for(let F=0;F<wL;F++)C.globalAlpha=kn.brume*.24*(a?r:1),Vu(C,zO(n,i,t.image,F)),C.fill();S&&C.restore();const R=C.createLinearGradient(0,d,0,d+p);t.teintes.forEach((F,I)=>R.addColorStop(I/Math.max(1,t.teintes.length-1),F)),C.globalCompositeOperation="source-in",C.globalAlpha=1,C.fillStyle=R,C.fillRect(f-Tn,d-Tn,h+2*Tn,p+2*Tn),e.globalAlpha=A,e.drawImage(es.c,0,0,(h+2*Tn)*w,(p+2*Tn)*w,m+f-Tn+i.s,g+d-Tn,h+2*Tn,p+2*Tn),e.globalAlpha=1}function HO(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Pd()>0?1:Fm();if(a<=0)return;const c=bL(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===wl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,b=yL[p].l;e.moveTo(g,y),t.mode[p]===Sy?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===u0?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(kn.encreGouttes*a*d/f),e.stroke())}}const Y2=2026,YO=7e3,XO=2200,ph=1500,_4=10,Al=.4,KO=2,ZO=8e6;function eU(e,t,n){return n*Al+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function tU(e,t,n){const o=e*2*t*(1+2*Al),r=Math.min(KO,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(ZO/o)):r}function*nU(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Al),i=tU(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=or(Y2),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=Be.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const k of[0,-s,s])if(!(k&&(M+k+x<=0||M+k-x>=s)))for(const E of[-r,0,r]){const C=c.createRadialGradient(b+E,M+k,0,b+E,M+k,x);C.addColorStop(0,`rgba(${A},${w})`),C.addColorStop(1,`rgba(${A},0)`),c.fillStyle=C,c.fillRect(b+E-x,M+k-x,2*x,2*x)}},h=b=>eU(b,r,n);for(let b=0;b<6;b++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?Be.nebuleuses[0]:Be.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?Be.lueurs[0]:Be.lueurs[1],.07),b%_4===_4-1&&(yield)}for(let b=0;b<YO;b++){const M=l()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?Be.etoiles[0]:Be.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,x,l()<.94?.8:1.5,l()<.94?.8:1.5),b%ph===ph-1&&(yield)}for(let b=0;b<40;b++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,Be.poussiere,.5)}yield;for(let b=0;b<XO;b++){c.fillStyle=`rgba(${Be.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),b%ph===ph-1&&(yield)}const p=r*.3,m=n*Al+n*.22,g=n*.07;oU(c,r,s,{x:p,y:m,r:g},or(Y2+1)),yield,rU(c,p,m,g,i,or(Y2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*Al,densite:i}:null}function oU(e,t,n,o,r){const s=Be.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?Be.etoiles[0]:Be.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function rU(e,t,n,o,r,s){const i=Be.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=Be.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=Be.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,k]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,k*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-k)*o,(w-k)*o,2*k*o,2*k*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,k=Math.sqrt(s())*.9,E=Math.cos(w)*k*o,C=Math.sin(w)*k*o,S=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,C,S,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,S*.35),h.beginPath(),h.arc(E,C,S*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,C,S*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const ts=Be.filantes;function sU(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/ts.periode),r=Math.max(0,ts.periode-ts.duree),s=o*ts.periode+H(8,o,0,0)*r,i=(e-s)/ts.duree;if(i<0||i>1)return null;const a=H(8,o,1,0)<.5?-1:1,c=.25+H(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=ts.course*t,h=a>0?t*(.08+H(8,o,3,0)*.55):t*(.37+H(8,o,3,0)*.55),p=n*(.06+H(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,b=ts.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function iU(e,t,n,o,r,s){const i=sU(t,r,s);if(!i||i.eclat<=.01)return;const a=Be.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=ts.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=ts.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const Py=375,aU=(e,t,n)=>e+(t-e)*n,cU=(e,t)=>(e%t+t)%t,H1=4;function AL(){return{debut:Ye,fin:Br()}}const lU=Array.from({length:H1},AL);function Pv(e){return lU[e]??AL()}function uU(e,t){const{debut:n,fin:o}=Pv(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function fU(e,t){return t>=Pv(e).fin}function CL(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function dU(e,t,n,o,r){return r.vit[e]*(n.d0+CL(o,t))/n.s0}function hU(e,t,n){const o=e.cretes[t],r=cU(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return aU(o[s],o[s+1],r-s)}function pU(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function zn(e){const t=e.y+e.h*q.horizon,n=e.y+e.h*q.bas,o=q.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-q.boule),zb:o}}function Pi(e,t){const n=(t-e.za)/q.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Td(e,t){const n=q.longueur,o=Math.floor((e+q.proche)/n-1)+1,r=Math.ceil((e+q.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,l=e+q.profondeur,f=lC({avance:e}),d=Wg(c,f),h=E1(c,f),p=Math.max(o,Math.min(r,Math.floor(l/n))),m=M=>M*n+n/2-q.entree,g=M=>So.courbe*(Wg(c,m(M))-d),y=M=>So.courbe*(E1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(l-p*n),i[b(p)]=-y(p)*(l-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const l=c*n-e,f=Math.max(q.proche,l),d=Math.min(q.loin,l+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/q.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:l,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function Tv(e,t){const n=lC(e),o=-(Wg(e.table,n)/(Math.PI/2)*t.w*So.glisse),r=E1(e.table,n)/(Math.PI/4)*t.h*So.leve*So.glisse,s=Al*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function $m(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*_:0,r=eF(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*q.boule/s}}function mU(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*_):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const mt=(e,t)=>`rgba(${e.join(",")},${t})`,O4=4,U4=.03,Ju=3,gU=.012,f0=(e,t)=>(e%t+t)%t,Ds=10.5,Dv=.4,kL=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Rv=kL(W),ba=kL(He),yU=Rv.map((e,t)=>Math.round(e+(ba[t]-e)*.42)),bU=Rv.map((e,t)=>Math.round(e+(ba[t]-e)*.21));function Im(e,t,n,o,r){const s=Z(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-an.ecrase,1+an.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(W);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,mt(yU,.85*an.volume)),l.addColorStop(.45,mt(bU,.5*an.volume)),l.addColorStop(1,mt(Rv,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?gB(r.balle,r.w,_*an.flou*y):r.balle,M=an.couture.force*(y?.4:1)/(f>1?1.25:1);bB(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=an.couture.large*o*[.55,.8,1][A],e.strokeStyle=mt(ba,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,mt(q.sombre,0)),l.addColorStop(1,mt(q.sombre,.85*an.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,mt(q.lumiere,.55*an.verre)),l.addColorStop(1,mt(q.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,mt(ba,.35*an.reflet)),l.addColorStop(1,mt(ba,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,mt(ba,.9*an.reflet)),l.addColorStop(1,mt(ba,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Dv,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function xU(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=dm(e.roulis),s=cC(e)%1*q.longueur/e.vitesse,i=Math.max(0,1-9*s),a=an.cahots*t*Math.sin(Math.PI*i),c=an.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function vU(e,t,n){return new DOMMatrix().translateSelf(t.x+f0(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function MU(){return q.voile*q.paroi.voile}function Ty(e,t,n,o){const r=Z(),s=o?.reprise,i=s?s.verre:zx(t.sortie,r).verre,a=pm(t),c=s?[...s.lignes]:Array.from({length:q.paroi.lignes.n},($,B)=>vB(t.eclat,t.sortie,B,a,r)),l=Math.max(i,...c);if(l<=0)return;const f=i/l,d=c.map($=>$/l),h=d.every($=>$===d[0]),p=t,m=zn(n),{cx:g,cy:y,f:b}=m,M=q.cases,x=q.longueur,A=Math.PI*2/M,w=o?.rogne??n,k=q.paroi,E=k.lignes;e.save(),e.globalAlpha*=l,e.beginPath(),e.rect(w.x,w.y,w.w,w.h),e.clip();const C=($,B,O,U=1)=>g+b*(U*Math.cos($)+O)/B,S=($,B,O,U=1)=>y-b*(U*Math.sin($)+O)/B,T=[],P=Td(p.avance,p);for(const $ of P){const{k:B,z0:O,z1:U,fondu:J}=$;if(o&&b/U>o.rayonMax)continue;const[V,Y]=Pi($,O),[ne,ce]=Pi($,U),G=Po(p,B),N=Po(p,B-1),X=we=>!!G&&G.trous[f0(we,M)]===1,ee=we=>!!N&&N.trous[f0(we,M)]===1,ie=we=>{const Ee=we*A+p.tour,Oe=Ee+A;e.moveTo(C(Ee,O,V),S(Ee,O,Y)),e.lineTo(C(Oe,O,V),S(Oe,O,Y)),e.lineTo(C(Oe,U,ne),S(Oe,U,ce)),e.lineTo(C(Ee,U,ne),S(Ee,U,ce)),e.closePath()};e.beginPath();for(let we=0;we<M;we++)X(we)||ie(we);e.fillStyle=mt(q.verre,MU()*J*f),e.fill();const me=Math.pow(Math.max(0,1-O/q.loin),E.fuite)*J;for(const we of h?[-1]:d.map((Ee,Oe)=>Oe)){const Ee=d[Math.max(0,we)];if(me*Ee<=.01)continue;const Oe=Pn=>{e.beginPath();for(let Wr=0;Wr<E.n;Wr++){if(we>=0&&Wr!==we)continue;const sa=p.tour+(Wr+.5)*Math.PI*2/E.n+Pn;X(Math.floor(f0(sa-p.tour,Math.PI*2)/A))||(e.moveTo(C(sa,O,V),S(sa,O,Y)),e.lineTo(C(sa,U,ne),S(sa,U,ce)))}},Sn=Math.max(E.fine,Math.min(E.epaisse,E.largeur/O));Oe(0),e.lineWidth=Sn,e.strokeStyle=mt(q.clair,E.force*me*Ee),e.stroke(),Oe(E.filet.ecart),e.lineWidth=Math.max(E.fine*.7,Sn*E.filet.largeur),e.strokeStyle=mt(q.clair,E.filet.force*me*Ee),e.stroke()}const ke=B*x-p.avance,Te=(O+U)/2;if(G?.givre&&ke>q.proche&&Te<q.givre){const we=Math.min(1,(q.givre-Te)/2)*J*f,Ee=1/ke,Oe=1/(ke+x),Sn=($.xb-$.xa)/x,Pn=($.yb-$.ya)/x,Wr=$.xa-Sn*$.za,sa=$.ya-Pn*$.za,$u=(De,qu)=>g+b*Sn+b*(Math.cos(De*A+p.tour)+Wr)*(Ee+(Oe-Ee)*qu),Iu=(De,qu)=>y-b*Pn-b*(Math.sin(De*A+p.tour)+sa)*(Ee+(Oe-Ee)*qu),{pointes:Vn,cristaux:Hr}=G.givre;e.beginPath();for(let De=0;De+5<Vn.length;De+=6)e.moveTo($u(Vn[De],Vn[De+1]),Iu(Vn[De],Vn[De+1])),e.lineTo($u(Vn[De+2],Vn[De+3]),Iu(Vn[De+2],Vn[De+3])),e.lineTo($u(Vn[De+4],Vn[De+5]),Iu(Vn[De+4],Vn[De+5])),e.closePath();e.fillStyle=mt(q.pointe,.18*we),e.fill(),e.lineWidth=.8,e.strokeStyle=mt(q.pointeTrait,.6*we),e.stroke(),e.beginPath();for(let De=0;De+3<Hr.length;De+=4)e.moveTo($u(Hr[De],Hr[De+1]),Iu(Hr[De],Hr[De+1])),e.lineTo($u(Hr[De+2],Hr[De+3]),Iu(Hr[De+2],Hr[De+3]));if(e.strokeStyle=mt(q.cristal,.85*we),e.stroke(),Te>.5){const[De,qu]=Pi($,Te);for(let eh=0;eh<M;eh++)X(eh)&&T.push([B,eh,Te,De,qu])}}const kt=f0(B,k.joint)===0&&(s?s.joint(B):X8(p.eclat,p.jointsAvant,B,$.za,r)==="la"),Le=we=>{e.beginPath();for(let Ee=0;Ee<M;Ee++){const Oe=Ee*A+p.tour;!we&&X(Ee)!==X(Ee-1)&&(e.moveTo(C(Oe,O,V),S(Oe,O,Y)),e.lineTo(C(Oe,U,ne),S(Oe,U,ce))),(we?!(X(Ee)&&ee(Ee)):X(Ee)!==ee(Ee))&&(e.moveTo(C(Oe,O,V),S(Oe,O,Y)),e.lineTo(C(Oe+A,O,V),S(Oe+A,O,Y)))}},xn=Math.max(.3,Math.min(2.4,1.4/O));for(const we of kt?[!1,!0]:[!1]){const Ee=we?k.jointForce:1;Le(we),e.lineWidth=(we?xn*.6:xn)+1.4,e.strokeStyle=mt(q.clair,q.lisere*Ee*J*f),e.stroke(),e.lineWidth=we?xn*.6:xn,e.strokeStyle=mt(q.sombre,.95*Ee*J*f),e.stroke()}}if(T.length&&!Z()){const $=p.age*_,B=Array.from({length:O4*Ju},()=>[]);let O=0,U=0;const J=(Y,ne,ce,G)=>{const N=Math.max(q.proche,ne);G.push(C(Y,N,O,ce),S(Y,N,U,ce))};for(const[Y,ne,ce,G,N]of T){O=G,U=N;const X=(ne+.5)*A+p.tour,ee=Math.pow(Math.max(0,1-ce/q.loin),1.2)*.45*q.brume;for(let ie=0;ie<q.filets;ie++){const me=rs(Y,ne,20,ie),ke=rs(Y,ne,21,ie),Te=rs(Y,ne,22,ie),kt=($*.42+ie/q.filets+Te)%1,Le=.42*Math.sin(Math.PI*kt)*ee*Math.min(1,ce/3);if(Le<gU)continue;const xn=Math.max(.8,Math.min(3.5,5/ce))*(.6+ke),we=[];for(const Sn of[Math.max(0,kt-.05),kt])if(Sn<.72){const Pn=Mt(Sn/.72);J(X+(me-.5)*A*5*(1-Pn),ce+(ke*1.6-.3)*x*5*(1-Pn),.97,we)}else{const Pn=(Sn-.72)/.28;J(X+(Te-.5)*A*.8*Pn,ce+(Te-.5)*x*Pn,1+Pn*.9,we)}if(Math.hypot(we[2]-we[0],we[3]-we[1])<1)continue;const Ee=Math.min(O4-1,Math.floor(Le/U4)),Oe=Math.min(Ju-1,Math.floor(xn/1.4));B[Ee*Ju+Oe].push(...we)}}e.lineCap="round",e.strokeStyle=mt(q.brumeTeinte,1);const V=e.globalAlpha;B.forEach((Y,ne)=>{if(Y.length){e.globalAlpha=V*f*(Math.floor(ne/Ju)+.5)*U4,e.lineWidth=(ne%Ju+.5)*1.4,e.beginPath();for(let ce=0;ce+3<Y.length;ce+=4)e.moveTo(Y[ce],Y[ce+1]),e.lineTo(Y[ce+2],Y[ce+3]);e.stroke()}}),e.globalAlpha=V,e.lineCap="butt"}const R=$m(p,m),F=mU(p,Z()),I=e.globalAlpha;if(e.globalAlpha=I*F*f,F>0&&(o?.zephyr??!0)){const $=Z(),B=xU(p,R.r,$||p.chute>=0),O=R.x+B.x,U=R.y+B.y,J=R.r,V=()=>Im(e,O,U,J,{balle:p.balle,w:Yx(p),contact:dm(p.roulis),lisere:p.eclair>0?Nx:He});o?.balle?o.balle(e,O,U,J,V):V()}e.globalAlpha=I,e.restore()}const Mf=Math.PI*2,LL=(e,t,n)=>Math.max(t,Math.min(n,e)),Dy=e=>{const t=LL(e,0,1);return t*t*(3-2*t)};function wU(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function EL(e,t,n,o=!1){const r=zn(n);return UI(o?Math.min(e,bk):e,t,{x:r.cx,y:r.cy})}function AU(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=zn(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Jr)*_;return{...a,couvre:!0,decal:N4(e,n,o),ciel:c}}case"retour":return{...a,decal:N4(e,n,o)};default:{const c=dr(e.gcT),l=EL(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=l.r>0?(1-Dy((l.r-.85*d)/(.25*d)))*wk(e.gcT)*(1-c.entree):0;return{...a,sphere:l.r>0?l:null,echelle:l.r/gd(t,i),couvre:f>=1||l.r>0&&wU(l,t),fondu:f,anneau:Math.min(1,Il.anneau*h*(1+r)),largeur:Et.point.contour*t.h/oe.ecranRef,fil:Il.fil*(1-Dy(c.entree/.6))}}}}function N4(e,t,n){const o=e.gcTube,r=o?Tv(o,t):{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Jr)*_*q.derive)+r.x,y:r.y}}function SL(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Il.pluie;return Dy((e.gcT*_-t)/(n-t))}case"retour":return hq(Math.max(0,e.gcRetour)*_);default:return 1}}function Bv(e=u){return e.gcPhase!=="none"}const Wu=3;function CU(e=u,t=null){const n=o=>Math.round(LL(o,0,1)*8)*Wu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Wu]:fU(H1-1,e.gcT)?[3*Wu]:[];case"tube":case"choix":return[Wu];case"retour":return[2*Wu,n(Pk(Math.max(0,e.gcRetour)*_))];default:return[]}}const PL=[1024,512,256,128,64];let $r=null,d0=null,Y1="",zl=[],Gh="",Gc=null;function Fv(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(vU(e,{x:0,y:0},r)))}function*kU(e,t,n){const o=[];let r=null;for(const s of PL){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);Fv(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,Mf),a.fill(),r=i,o.unshift(i),yield}TL(zl),zl=o}function TL(e){for(const t of e)t.width=0}function LU(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==Y1&&(Y1=r,Gh="",Gc=null,d0=nU(e,t.w,t.h,o)),d0){const a=d0.next();a.done&&($r=a.value,d0=null);return}if(!$r||!n.sphere)return;const s=gd(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Gh&&(Gh=i,Gc=kU($r,n.fond,s)),Gc&&Gc.next().done&&(Gc=null)}function EU(){$r=null,d0=null,Y1="",TL(zl),zl=[],Gh="",Gc=null}function SU(e,t,n,o,r=0){if(u.gcPhase==="none")return Y1&&EU(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=AU(u,s,i,Z(),r);return a&&LU(e,s,a),a}function $v(e,t,n,o,r,s,i,a){$r?(Fv($r,n,o,t.fond,t.decal),e.fillStyle=$r.motif):e.fillStyle=Be.fond,e.fillRect(r,s,i,a)}function PU(e,t,n){e.fillStyle=Be.fond,e.fillRect(0,0,t,n)}function TU(e,t,n,o){const r=t.sphere;$v(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&iU(e,t.ciel,0,0,n,o)}function DU(e,t,n,o){$v(e,t,t.fond,1,0,0,n,o)}function RU(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=zl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=PL[0]&&!zl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,Mf),$r&&!c?(Fv($r,s,t.echelle,t.fond,t.decal),e.fillStyle=$r.motif):e.fillStyle=Be.fond,e.fill()}if(t.anneau>.004&&BU(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Il.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,Mf),e.lineWidth=Il.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,$v(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function BU(e,t,n,o){const[r,s,i]=Il.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,Mf),e.arc(t.x,t.y,t.r,0,Mf,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const Q4=Math.PI*2,zh=(e,t,n)=>Math.max(t,Math.min(n,e)),j4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Vh=(e,t=1)=>`rgba(${Math.round(zh(e[0],0,255))},${Math.round(zh(e[1],0,255))},${Math.round(zh(e[2],0,255))},${t})`,ln=4,X2=3;function FU(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const l=Q4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(l*t+Q4*mv(e,c,31,7))}),r*ve.monts.ondulation*o}function $U(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-ln;f<=t+ln;f+=ln){const d=f+o.dec;c.push(o.crete(d)+FU(o.i,d,o.per,s)+i-a*f)}const l=(f,d)=>{e.beginPath(),d&&e.moveTo(-ln,n+20),c.forEach((h,p)=>e.lineTo(-ln+p*ln,h+f)),d&&(e.lineTo(t+ln,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=ve.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<X2;h++){const p=1-(h+1)/X2;e.globalAlpha=d>0?1-p/d:1,d=p,l(f*(h/(X2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=ve.monts.perleLarg*s,d=ve.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=Vh(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,l(h,!1),e.stroke();o.grain&&ve.monts.granulation>0&&(e.globalAlpha=ve.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function IU(e,t,n,o,r,s,i,a,c){const l=e.globalAlpha;if(a){const k=Pk(o);if(k<=0)return;e.globalAlpha=l*k,c(e),e.globalAlpha=l;return}const f=n/375,d=O1(o,n),h=ve.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=k=>{const E=[];for(let C=-ln;C<=t+ln;C+=ln)E.push(d.y+oq(C,f)+k);return E},y=(k,E)=>{if(e.beginPath(),k.forEach((C,S)=>e.lineTo(-ln+S*ln,C)),E)for(let C=E.length-1;C>=0;C--)e.lineTo(-ln+C*ln,E[C]);else e.lineTo(t+ln,n+2),e.lineTo(-ln,n+2);e.closePath()},b=j4(r,s,zh(d.y/n,0,1)),M=j4(b,i,-.6),x=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,Vh(M,0)),A.addColorStop(1,Vh(M,1)),e.fillStyle=A,y(g(-p-m),x),e.fill();const w=g(0);e.fillStyle=Vh(M),y(x,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const G4=Math.PI*2,qU=(e,t,n)=>Math.max(t,Math.min(n,e)),Sc=e=>{const t=qU(e,0,1);return t*t*(3-2*t)},mh=oe.montee+oe.effondrement+oe.entree;function _U(e,t=!1){const n=Ct(e)*_,o=oe.montee,r=dr(e).montee,s=_I(e),i=n>=0&&n<mh,a=1-Sc((n-Ec.b)/Math.max(.05,mh-Ec.b)),c=Sc((n-o)/Math.max(.1,Ec.milieu-o)),l=(.25*Sc((r-.3)/.7)+.75*c)*a,f=i?gt.noircit*(1-wk(e)):0,d=i?gt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,gt.ondule/3),p=mh-gt.tourDuree,m=(n-p)/gt.tourDuree,g=m>0&&m<1&&gt.tours>0,y=oe.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:gt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:gt.allonge*Sc((n-(Ec.milieu-y))/y)*(1-Sc((n-Ec.milieu)/Math.max(.1,mh-Ec.milieu))),angle:g?gt.tours*G4*Sc(m):0,vit:g?gt.tours*G4*6*m*(1-m)/gt.tourDuree:0}}function OU(e,t,n,o,r=gt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function UU(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}function NU(){return{x:0,y:0,w:Q.largeur,h:Q.hauteur}}function QU(){return{x:Q.origine.x,y:Q.origine.y,w:u.width,h:u.height}}function Su(e=u.gcT,t=Z()){const n=Q.origine,o=`${e}|${+t}|${Q.largeur}|${Q.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=Hu.get(o);if(r)return r;const s=EL(e,NU(),QU(),t);return Hu.size>=jU&&Hu.delete(Hu.keys().next().value),Hu.set(o,s),s}const jU=8,Hu=new Map;function Vl(e=u.gcT,t=Z()){const n=Su(e,t);return{x:n.x-Q.origine.x,y:n.y-Q.origine.y,r:n.r}}const GU=2;function Vo(){return{x:-Q.origine.x,y:-Q.origine.y,w:Q.largeur,h:Q.hauteur}}function DL(){const e=zn({x:0,y:0,w:u.width,h:u.height});return gd(Vo(),{x:e.cx,y:e.cy})}function Iv(e=Z()){return{sphere:t=>Vl(t,e),rFin:DL(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function zU(){const e=Q.origine;return`${Q.largeur}|${Q.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const VU=Math.PI*2,Pc=Be.fondRgb.join(","),JU=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function qv(e=u,t=Z()){if(!JU(e))return null;const n=_U(e.gcT,t),o=rk(),r=Math.max(0,Math.min(1,(n.t-oe.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const X1={copie:0,pose:0,appels:0};function qm(e,t,n){X1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),X1.appels++}const z4=new WeakMap;function RL(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=z4.get(t);n||(n=document.createElement("canvas"),z4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),X1.copie+=n.width*n.height,n):null}function BL(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const FL=()=>(Q.hauteur||375)/oe.ecranRef;function $L(e,t,n,o,r,s,i){const a=FL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=RL(e);if(!c)return;const l=c.height/n,f=Q.hauteur||n,d=s.ondule*a,h=OU(f,o.y+r,d,s.t,d<gt.onduleFine?gt.bandes/2:gt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),BL(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*l,M=Math.min(c.height-b,(y-g)*l+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/l),qm(e.canvas,c.width,M))}e.restore()}const V4=new WeakMap;function IL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=V4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},V4.set(s,i));const a=Math.max(1,Math.round(s.width*gt.traineReduite)),c=Math.max(1,Math.round(s.height*gt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),BL(l,o.x,o.y,-r.vit*.025,1+r.allonge/gt.echos),l.globalAlpha=.24*(1-1/(gt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=gt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),X1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),qm(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function J4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function WU(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=FL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${Pc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${Pc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${Pc},0)`),e.fillStyle=a,J4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${Pc},${i})`),c.addColorStop(.6,`rgba(${Pc},${.6*i})`),c.addColorStop(1,`rgba(${Pc},0)`),e.fillStyle=c,J4(e,t,n,o,a)}}function HU(e,t,n,o,r){!o||!r||o.r<=0||($L(e,t,n,o,0,r,!1),IL(e,t,n,o,r))}function YU(e,t,n){const o=qv();if(!o||!rk().surLeVol)return;const r=Su();if(r.r<=0)return;const s=Q.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,$L(e,t,n,i,s.y,o,!0),IL(e,t,n,i,o),e.restore()}let h0=!1;function XU(){return h0}function KU(e=document.body){const t=qv(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-VU*gt.tours)<1e-4){h0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),h0=!1);return}const o=Su(),r=Q.largeur,s=Q.hauteur,i=UU(n,o.x,o.y,r,s);h0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,h0=!0}let Ry=null,Jh=null;function W4(){Ry=null,Jh=null}const ZU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function eN(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Jh&&W4(),null;const s=u.gcDefile;Jh!==s&&(W4(),Jh=s);const i=u.gcT,a=n();Ry??={d0:t-CL(s,i),s0:e/Py};const c=Ry,l=e/Py,f=Array.from({length:H1},(h,p)=>dU(p,i,c,s,a)*l),d=i>=Pv(H1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-ZU(uU(p,i)):1)}}const tN="nom-juste",Rs=1200,Jl=1e3,qL=Math.round(Ge.de*uo),_L=Math.round(Et.duree*uo)-qL,ci=[0,1,2].map(e=>Et.calme+e*(Et.onde.fin+Et.entre)-(e===2?Et.point.monte:0));function OL(e){for(let t=0;t<ci.length-1;t++)if(e<ci[t]+Et.onde.fin)return ci[t];return ci[ci.length-1]}function nN(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*_;return t-OL(t)}const H4=Math.atan(Math.PI)/Math.PI,oN=1/(Math.sin(Math.PI*H4)*Math.exp(-H4));function rN(e,t,n){const o=Et.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function Wh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Et.onde.queue||t<=0)return 0;const o=e.creux*oN*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function sN(e,t,n=Et.onde.couture){const o=[],r=Math.max(0,e.R-Et.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=Wh(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=Wh(e,y);if(Math.max(l,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=Wh(e,f);c=Math.min(M,b),l=Math.max(M,b)}else c=Math.min(c,b),l=Math.max(l,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const _0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};ci[1]+Et.onde.fin;function iN(e,t=Et.point.coeurAcoup){const n=Et.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*_0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*_0(e/n.monte):t+(1-t)*_0((e-n.monte)/n.retombe)}function aN(e,t,n=!1){const o=Et.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<qL?_L+(e.gcT??0):-1;if(r<0)return null;const s=r*_,i=_0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*_0(s/o.grandit),c=OL(s),l=c===ci[ci.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*iN(s-c,l)}}function UL(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16;return{texte:n,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}const cN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function lN(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=Fo,s=r.disperse*(1-r.ecart),i=cN((t-e.depart*r.disperse*r.ecart)/s);return{part:i,eclat:1-i,alpha:o?1-i:1}}function uN(e,t){const n=Math.max(0,Math.min(1,t)),o=Fo.souffle*(.5+e.elan)*6.75*n*(1-n)*(1-n);return{dx:Math.cos(e.angle)*o,dy:Math.sin(e.angle)*o}}function fN(e,t,n){return t.map(o=>{const r=Fo.souffle*n*(.35+o.elan);return{x:e.x+o.tx,y:e.y+o.ty,dx:Math.cos(o.angle)*r,dy:Math.sin(o.angle)*r,taille:o.taille,phase:o.phase}})}const dN="Esquive et retiens le chemin.";function NL(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:H(11,o,1,0),v:H(11,o,2,0),allume:H(11,o,3,0),depart:H(11,o,4,0),phase:H(11,o,5,0)*Math.PI*2,taille:H(11,o,6,0),angle:H(11,o,7,0)*Math.PI*2,elan:H(11,o,8,0)}))}function _v(){const e=Fo,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function hN(e,t=!1){const n=Fo,o=e*_,r=_v();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function K2(e,t,n,o,r,s,i=Fo.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function pN(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(d,h,p,m=!0)=>{const g=Math.round(Math.max(0,Math.min(1,p))*100)/100,y=g>0?h:m&&d.textContent||"",b=`${y}|${g}`;r.get(d)!==b&&(r.set(d,b),d.textContent!==y&&(d.textContent=y),d.style.opacity=String(g),d.style.visibility=g>0?"":"hidden")},i=document.createTextNode(""),a=document.createElement("span");a.className="te-roue";const c=document.createElement("span");c.className="te-neuf",a.append(c),o.append(i,a);let l="";const f=(d,h,p,m)=>{const g=Math.round(Math.max(0,Math.min(1,h))*100)/100,y=Math.round(Math.max(0,Math.min(1,m))*100)/100,b=g>0?d:o.textContent||"",M=`${b}|${g}|${p}|${y}`;if(l===M)return;l=M;const x=b.lastIndexOf(" "),[A,w]=x<0?[b,""]:[b.slice(0,x+1),b.slice(x+1)];i.data!==A&&(i.data=A),c.textContent!==w&&(c.textContent=w),a.dataset.avant!==p&&(a.dataset.avant=p),a.style.setProperty("--roule",String(y)),o.style.opacity=String(g),o.style.visibility=g>0?"":"hidden"};return{annonce(d){s(n,dN,d??0,d!==null)},etiquette(d,h,p){f(d,h,p?.avant??"",p?.roule??1)},mesurerAnnonce(d){return UL(n,d)},retirer(){t.remove()}}}const mN={beta:0,el:se.regard};function QL(e){return{beta:se.tour.cote*e,el:se.regard*(1-e)}}const _m=(e,t,n)=>Math.max(t,Math.min(n,e)),tl=e=>{const t=_m(e,0,1);return t*t*(3-2*t)};function jL(e,t=!1){const n=e.traces.map(o=>Wx(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const Ov=e=>e.sortie<0?-1/0:e.sortie*_,Uv=se.parait+se.couche+se.coucheEn;function gN(e,t=!1){const n=Ov(e);return t?n>=Uv?1:0:tl((n-se.parait-se.couche)/se.coucheEn)}const yN=.12;function bN(e,t,n=!1){const o=Ov(e);if(n)return o>=Uv?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-se.parait;return i<0?{part:0,alpha:0,marques:0}:{part:tl((i-.1)/se.ecrit),alpha:1,marques:tl(i/se.vient)}}const r=o-se.parait-yN-(t-1)*se.decale,s=tl(r/se.vient);return{part:tl((r-se.vient*.6)/se.ecrit),alpha:s,marques:s}}function xN(e){return Ov(e)>=Uv}function Y4(e,t,n,o=mN){return GL(o)(e,t,n)}function GL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function Ea(e){const t=se.carte,n=e.y+se.haut+t.dessus,o=Math.max(t.hMin,e.h-se.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const X4=new WeakMap,vN=24;function MN(e,t,n,o=0){let r=X4.get(e);r||X4.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=QL(o);let c=1/0;const l=e.pts.map((d,h)=>{const p=e.sols[h],m=Y4(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=Y4(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*se.carte.remplit/Math.max(y-g,1),n*se.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:l};return r.size>=vN&&r.clear(),r.set(s,f),f}function zL(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*tl(e.bascule*_/se.carte.bascule))-e.glisse}function ta(e,t,n){const o=se.carte,r=Ea(n),s=t-zL(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,l=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),l=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=MN(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:l,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function wN(e,t,n,o,r){const s=se.carte.depart,i=n.s,a=2.2*1.6+s.ecart*i,c=s.garde*i,l=Om(e,t,n),f=e.pts[t],d=e.sols[t],h=[];for(const R of f)h.push(l(R,R.z),l(R,d));const p=h.reduce((R,F)=>R+F[0]-n.ax,0)>0,[m,g]=[n.ax,n.ay],y={x:m-o/2,y:g+a,w:o,h:r},b={x:m-a-o,y:g-r/2,w:o,h:r},M={x:m+a,y:g-r/2,w:o,h:r},x={x:m-a-o,y:g+a*.6,w:o,h:r},A={x:m+a,y:g+a*.6,w:o,h:r},w={x:m-o/2,y:g-a-r,w:o,h:r},E=[y,...p?[b,x,M,A]:[M,A,b,x],w],C=n.boite,S=se.carte.numero.marge*i;let T=y,P=1/0;for(const R of E){let I=R.x<C.x+S||R.y<C.y+S||R.x+R.w>C.x+C.w-S||R.y+R.h>C.y+C.h-S?1e3:0;for(const[$,B]of h)$>R.x-c&&$<R.x+R.w+c&&B>R.y-c&&B<R.y+R.h+c&&I++;if(I===0)return R;I<P&&([T,P]=[R,I])}return T}function VL(e){const t=se.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function Om(e,t,n){const o=e.pts[t],r=e.sols[t],s=GL(QL(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function AN(e,t,n,o){const r=ta(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const Nv=e=>e.pts.length;function Qv(e,t){const n=_m(Math.round(t),0,Nv(e)-1);e.de=zL(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function K4(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===Nv(e)-1&&t<0;e.glisse=n?t*se.carte.resiste:t}function CN(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>se.carte.seuil||Math.abs(t)>se.carte.vite?n<0?1:-1:0;Qv(e,e.ici+o)}function K1(e,t,n=e.pan){e.zoom=_m(t,se.zoomMin,se.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function kN(e,t){const n=_m(e.zoom*t,se.zoomMin,se.zoomMax),o=n/e.zoom;K1(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function LN(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function EN(e){K1(e,1)}function JL(e,t=e.ici){e.verdict>=0||t<0||t>=Nv(e)||(e.coche=e.coche===t?-1:t)}function WL(e){return e.verdict<0&&e.coche>=0}function HL(e){return WL(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&Qv(e,e.choisi),!0):!1}const SN="Quel tunnel as-tu parcouru ?",PN="Non : c’était celui en vert.";function TN(e){return e.verdict<0||na(e)||e.cache?"":PN}function na(e){return e.choisi>=0&&e.choisi===e.iVrai}function DN(e,t){Qv(e,e.ici+t)}function RN(e){e.verdict>=0||(e.coche>=0?HL(e):JL(e))}function BN(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*_>=se.carte.bascule&&(e.bascule=-1)}function FN(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*_/se.encre)}function YL(e){return e.verdict>=0&&!na(e)&&!e.cache}function $N(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&YL(e)?1:.45,faux:t===e.choisi&&!na(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const _t=tn.depart.etoiles,yn=tn.depart.carte,rr=Math.PI*2,Ir=(e,t)=>(e%t+t)%t,wf=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Je=12;function XL(e,t,n=t,o=-1){const{cx:r,cy:s,f:i}=zn(t),a=q.cases,c=rr/a,l=q.paroi.lignes,f=[],d=(m,g)=>m>=n.x&&m<=n.x+n.w&&g>=n.y&&g<=n.y+n.h,h=(m,g,y)=>r+i*(Math.cos(m)+y)/g,p=(m,g,y)=>s-i*(Math.sin(m)+y)/g;for(const m of Td(e.avance,e)){const{k:g,z0:y,z1:b,fondu:M}=m,x=Po(e,g),A=k=>!!x&&x.trous[Ir(k,a)]===1,w=Math.pow(Math.max(0,1-y/q.loin),l.fuite)*M;if(!(w<=.02))for(let k=0;k<l.n;k++){if(o>=0&&k!==o)continue;const E=e.tour+(k+.5)*rr/l.n;if(A(Math.floor(Ir(E-e.tour,rr)/c)))continue;const[C,S]=Pi(m,y),[T,P]=Pi(m,b),R=Math.hypot(h(E,b,T)-h(E,y,C),p(E,b,P)-p(E,y,S)),F=Math.max(1,Math.round(R/_t.ligne));for(let I=0;I<F;I++){const $=(I+H(Je,g,k,I))/F,B=1/(1/y+(1/b-1/y)*$),[O,U]=Pi(m,B),J=h(E,B,O),V=p(E,B,U);d(J,V)&&f.push({x:J,y:V,force:w,ligne:k,z:B})}}}return f}function IN(e,t,n,o=0,r=_t.max){let s=e.map((c,l)=>({...c,i:c.ligne*10007+l}));if(s.length>r){const c=r/s.length;s=s.filter(l=>H(Je,l.i,7,0)<c).slice(0,r)}const i=new Map,a=c=>Math.hypot(c.x-t.x,c.y-t.y);for(const c of s)i.set(c.ligne,Math.max(i.get(c.ligne)??1,a(c)));return s.map(c=>{const l=c.i,f=1-a(c)/(i.get(c.ligne)??1),d=B0(c.ligne,o)+_t.long*Math.min(1,.85*f+.15*H(Je,l,11,0));return{x0:c.x,y0:c.y,x1:n.x+H(Je,l,8,0)*n.w,y1:n.y+H(Je,l,9,0)*n.h,allume:d,depart:d+_t.tenue*(.6+.8*H(Je,l,14,0)),vol:_t.vol,cadre:!1,force:.4+.6*Math.min(1,c.force*2),taille:H(Je,l,12,0),phase:H(Je,l,13,0)*rr}})}function qN(e,t,n,o,r,s=Math.ceil(_t.max/q.paroi.lignes.n)){const{cx:i,cy:a,f:c}=zn(t),l=q.cases,{k:f,z0:d,fondu:h}=o;if(h<=.02)return[];const p=Po(e,f),m=Po(e,f-1),g=w=>!!p&&p.trous[Ir(w,l)]===1&&!!m&&m.trous[Ir(w,l)]===1,[y,b]=Pi(o,d),M=Math.max(1,Math.round(rr*c/d/_t.ligne));let x=[];for(let w=0;w<M;w++){const k=(w+H(Je,f,30,w))/M;if(g(Math.floor(k*l)))continue;const E=e.tour+k*rr,C=i+c*(Math.cos(E)+y)/d,S=a-c*(Math.sin(E)+b)/d;C<n.x||C>n.x+n.w||S<n.y||S>n.y+n.h||x.push({x:C,y:S,i:1e6+Ir(f,4096)*1009+w})}if(x.length>s){const w=s/x.length;x=x.filter(k=>H(Je,k.i,7,0)<w).slice(0,s)}const A=.4+.6*Math.min(1,h*2);return x.map(w=>({x0:w.x,y0:w.y,x1:n.x+H(Je,w.i,8,0)*n.w,y1:n.y+H(Je,w.i,9,0)*n.h,allume:r-.3,depart:r+_t.tenue*(.6+.8*H(Je,w.i,14,0)),vol:_t.vol,cadre:!1,force:A,taille:H(Je,w.i,12,0),phase:H(Je,w.i,13,0)*rr}))}function Z4(e){const t=Ea(e);return{boite:{x:t.x,y:t.y,w:t.w,h:t.h},rayon:se.carte.rayon}}function jv(e){const t=e.boite,n=Math.max(0,Math.min(e.rayon,t.w/2,t.h/2)),o=t.w-2*n,r=t.h-2*n,s=Math.PI/2*n,i=2*o+2*r+4*s,a=(l,f,d)=>[l+n*Math.cos(d),f+n*Math.sin(d)],c=[[o,l=>[t.x+n+l*o,t.y]],[s,l=>a(t.x+t.w-n,t.y+n,-Math.PI/2+l*Math.PI/2)],[r,l=>[t.x+t.w,t.y+n+l*r]],[s,l=>a(t.x+t.w-n,t.y+t.h-n,l*Math.PI/2)],[o,l=>[t.x+t.w-n-l*o,t.y+t.h]],[s,l=>a(t.x+n,t.y+t.h-n,Math.PI/2+l*Math.PI/2)],[r,l=>[t.x,t.y+t.h-n-l*r]],[s,l=>a(t.x+n,t.y+n,Math.PI+l*Math.PI/2)]];return{long:i,point:l=>{let f=Ir(l,1)*i;for(let d=0;d<c.length;d++){const[h,p]=c[d];if(f<=h||d===c.length-1){const[m,g]=p(h>0?Math.min(1,f/h):0);return{x:m,y:g}}f-=h}return{x:t.x,y:t.y}}}}function _N(e){return Math.max(8,Math.round(jv(e).long/yn.etoiles.pas))}function KL(e,t){return Ir(H(Je,0,35,t)+e*.6180339887498949,1)}function ZL(e){return(e.arret?(e.eclat+Gx(e.arret,e.fin)+1-e.arret.pas)*_:tn.etoilesAvant)+yn.etoiles.arrivee}function ON(e,t){return Math.max(yn.etoiles.volMin,Math.min(yn.etoiles.vol,t-e))}let Yt=null;function UN(e,t,n=t,o=e.eclat*_,r=null){const s=r?.boite,i=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${s?`${s.x}|${s.y}|${s.w}|${s.h}|${r.rayon}`:""}`,a=pm(e);(!Yt||Yt.tube!==e||Yt.cle!==i)&&(Yt={tube:e,cle:i,lignes:new Map,joints:new Map,cadre:r?{point:jv(r).point,graine:a,auMoins:_N(r),pris:0,extra:[],ciel:NN(e)}:null});const{cx:c,cy:l}=zn(t),f=q.paroi.lignes.n,d=Array.from({length:f},(p,m)=>m).sort((p,m)=>B0(p,a)-B0(m,a)||p-m);for(const p of d){if(Yt.lignes.has(p)||o<B0(p,a))continue;const m=XL(e,t,n,p);let g=IN(m,{x:c,y:l},n,a,Math.ceil(_t.max/f));const y=Yt.lignes.size>=f-1;Yt.cadre&&(g=Z2(Yt.cadre,g,y,e,n,o)),Yt.lignes.set(p,g)}for(const p of Td(e.avance,e)){if(Ir(p.k,q.paroi.joint)!==0||Yt.joints.has(p.k)||X8(e.eclat,e.jointsAvant,p.k,p.za)!=="parti")continue;const m=qN(e,t,n,p,o);Yt.joints.set(p.k,Yt.cadre?Z2(Yt.cadre,m,!1,e,n,o):m)}const h=[];for(const p of Yt.lignes.values())h.push(...p);for(const p of Yt.joints.values())h.push(...p);if(Yt.cadre){const p=Yt.cadre;for(;p.ciel.length&&p.ciel[0].allume<=o;){const{i:m,allume:g}=p.ciel.shift();p.extra.push(...Z2(p,[QN(m,g,n)],!1,e,n,o))}h.push(...p.extra)}return h}function NN(e){const t=Math.max(_t.allume,ZL(e)-yn.etoiles.vol-yn.etoiles.attend);return Array.from({length:yn.etoiles.ciel},(n,o)=>{const r=3e6+o;return{i:r,allume:_t.allume+(t-_t.allume)*H(Je,r,36,0)}}).sort((n,o)=>n.allume-o.allume||n.i-o.i)}function QN(e,t,n){return{x0:n.x+H(Je,e,8,0)*n.w,y0:n.y+H(Je,e,9,0)*n.h,x1:0,y1:0,allume:t,depart:t+yn.etoiles.attend,vol:_t.vol,cadre:!0,force:1,taille:H(Je,e,12,0),phase:H(Je,e,13,0)*rr}}function Z2(e,t,n,o,r,s){const i=ZL(o),a=l=>{const f=e.point(KL(e.pris++,e.graine));return{...l,x1:f.x,y1:f.y,cadre:!0,force:1,vol:ON(l.depart,i)}},c=t.map(a);if(n)for(let l=0;e.pris<e.auMoins;l++){const f=2e6+l;e.extra.push(a({x0:r.x+H(Je,f,8,0)*r.w,y0:r.y+H(Je,f,9,0)*r.h,x1:0,y1:0,allume:s,depart:s+.15,vol:_t.vol,cadre:!0,force:1,taille:H(Je,f,12,0),phase:H(Je,f,13,0)*rr}))}return c}function eE(e,t,n){const o=Q8,r=Math.max(0,Math.min(1,e)),s=Ir(t/rr*7.31,1),i=o.scint.lent+(o.scint.vite-o.scint.lent)*s,c=1-(o.scint.min+(o.scint.max-o.scint.min)*Ir(s*3.7,1))*(.5+.5*Math.sin(n*i+t)),l=Math.max(0,(r-o.vive)/(1-o.vive));return{r:o.r.min+(o.r.max-o.r.min)*Math.pow(r,o.r.courbe),a:(o.a.min+(o.a.max-o.a.min)*Math.pow(r,o.a.courbe))*c,lueur:l>0?o.lueur*(.5+.5*l)*(.6+.4*c):0}}function jN(e,t){const n=wf((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1,lueur:0};const o=wf((t-e.depart)/e.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/rr-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,l=eE(e.taille,e.phase,t);let f=_t.r*(.9+.2*r),d=_t.calme+(_t.vif-_t.calme)*r;return e.cadre&&(f+=(yn.etoiles.r-f)*o,d+=(yn.etoiles.vif-d)*o),{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:f*l.r,alpha:n*e.force*d*l.a,eclat:r,lueur:f*l.r*l.lueur}}function Gv(e,t=!1){return e<0||t?-1:e*_}function GN(e,t=!1){if(!e.arret||t)return-1;const n=(Gx(e.arret,e.fin)+1)*_;return Math.min(1,e.arret.pas*_/(n+yn.pose))}function tE(e,t,n,o){e=Math.max(0,Math.min(1,e));const r=.35*e+.65*e*e,s=(t.x+n.x)/2,i=(t.y+n.y)/2-.25*Math.hypot(n.x-t.x,n.y-t.y),a=1-r,c=Math.max(0,o);return{x:a*a*t.x+2*a*r*s+r*r*n.x,y:a*a*t.y+2*a*r*i+r*r*n.y,r:c+(t.r-c)*Math.pow(1-e,1.6),balle:e<1?1:0,point:e<1?0:1}}function zN(e){const t=yn.eclat;return e<=t.de||e>=t.en?0:e<t.haut?wf((e-t.de)/(t.haut-t.de)):Math.pow(1-(e-t.haut)/(t.en-t.haut),2)}function nE(e){return wf((e-yn.trait.de)/yn.trait.en)}function VN(e){return wf((e-yn.fond.de)/yn.fond.en)}const JN=se.parait,Wl=Math.PI*2,Hl=q.paroi.lignes.n,Xo=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Bt=13,oE=ye.lignes.de+ye.lignes.entre*Hl,zv=oE+ye.joints.etale+ye.joints.vol;function Dd(e,t,n=!1){if(!e||n||!e.apresUnFaux||!e.cartes||e.depuis<0)return-1;const o=Math.max(0,t-e.depuis)*_;return o<zv?o:-1}function WN(e,t){const n=H(Bt,e,1,t);let o=0;for(let r=0;r<Hl;r++){if(r===e)continue;const s=H(Bt,r,1,t);(s<n||s===n&&r<e)&&o++}return o}function rE(e,t){return ye.lignes.de+ye.lignes.entre*WN(e,t)}function HN(e,t,n){return Xo((e-rE(t,n)-ye.lignes.vol)/ye.lignes.prend)}function YN(e){const t=Math.max(0,Math.min(1,e/q.loin));return oE+ye.joints.etale*(1-t)+ye.joints.vol}function XN(e){return Xo((e-ye.verre.de)/ye.verre.en)}function sE(e,t){return YN(e*q.longueur-t)}function KN(e,t,n){const o=pm(t);return{verre:XN(e),lignes:Array.from({length:Hl},(r,s)=>HN(e,s,o)),joint:r=>e>=sE(r,n)}}function ZN(e){return e>=ye.roule}function eQ(e){const t=ye.cartes;return{carte:1-Xo((e-ye.carte.de)/ye.carte.en),trace:1-Xo(e/t.efface),marques:1-Xo(e/t.marques),pile:1-Xo(e/t.rentrent)}}function tQ(e){return e<ye.balle.de?-1:Math.min(1,(e-ye.balle.de)/(zv-ye.balle.de))}function nQ(e,t,n,o){const r=tE(1-Math.max(0,Math.min(1,e)),t,n,o);return{x:r.x,y:r.y,r:r.r}}function oQ(e){const{de:t}=ye.balle,{avant:n,haut:o,apres:r}=ye.balle.eclat,s=t-n,i=t+o,a=t+r;return e<=s||e>=a?0:e<i?Xo((e-s)/(i-s)):Math.pow(1-(e-i)/(a-i),2)}function rQ(e,t){const n=ta(e,e.ici,t);return{boite:n.boite,rayon:se.carte.rayon*n.s,depart:{x:n.ax,y:n.ay}}}const sQ=e=>.5-Math.sin(Math.asin(1-2*Math.max(0,Math.min(1,e)))/3);function iQ(e,t){const n=e.ici,o=e.pts[n];if(!o||o.length<2)return[];const r=Om(e,n,ta(e,n,t)),s=o.map(f=>r(f,f.z)),i=o.length,a=[];let c=0,l=0;for(let f=1;f<i;f++){const[d,h]=s[f-1],[p,m]=s[f],g=Math.hypot(p-d,m-h);for(;c<=l+g;){const y=g>0?(c-l)/g:0,b=(f-1+y)/i,M=a.length,x=ye.trace.pas*(1-ye.trace.inegal+2*ye.trace.inegal*H(Bt,M,24,0));c+=x,a.push({x:d+(p-d)*y+(H(Bt,M,25,0)-.5)*2*ye.trace.hors,y:h+(m-h)*y+(H(Bt,M,26,0)-.5)*2*ye.trace.hors,allume:Math.max(0,ye.cartes.efface*sQ(1-b)-.12),taille:H(Bt,M,20,0),phase:H(Bt,M,21,0)*Wl})}l+=g}return a}function aQ(e){const t=tn.depart.carte.etoiles;return{x0:e.x,y0:e.y,cible:{ligne:0,z:1},de:"trace",allume:e.allume,depart:1e6,arrivee:1000001,r0:t.r,a0:t.vif,taille:e.taille,phase:e.phase}}function cQ(e,t,n){const o=ye.rond.etoiles,r=s=>sE(e,s);return Array.from({length:o},(s,i)=>{const a=1e6+(e&4095)*1009+i,c=n(H(Bt,a,7,t));return{i:a,x0:c.x,y0:c.y,u:(i+H(Bt,a,8,0))/o,vol:ye.joints.vol*(.8+.2*H(Bt,a,6,0)),allume:ye.tour.de+ye.tour.en*H(Bt,a,2,t),taille:H(Bt,a,3,0),phase:H(Bt,a,4,0)*Wl,arrivee:r}})}const lQ={trace:[],question:[]};let Tc=null;function uQ(e,t,n,o,r=lQ,s=e.avance,i=Td(e.avance,e)){const a=o.boite,c=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${a.x}|${a.y}|${a.w}|${a.h}|${o.rayon}|${s}`,l=pm(e),f=jv(o).point,d=tn.depart.carte.etoiles;if(!Tc||Tc.tube!==e||Tc.cle!==c||Tc.sources!==r){const{cx:g,cy:y}=zn(t),b=Math.ceil(tn.depart.etoiles.max/Hl),M=[];let x=0;for(let E=0;E<Hl;E++){let C=XL(e,t,n,E);if(C.length>b){const R=b/C.length;C=C.filter((F,I)=>H(Bt,E*10007+I,5,0)<R).slice(0,b)}const S=R=>Math.hypot(R.x-g,R.y-y),T=Math.max(1,...C.map(S)),P=rE(E,l);C.forEach((R,F)=>{const I=E*10007+F,$=S(R)/T,B=P+ye.lignes.long*Math.min(1,.85*$+.15*H(Bt,I,6,0)),O=f(KL(x++,l));M.push({x0:O.x,y0:O.y,cible:{ligne:E,z:R.z},de:"tour",allume:ye.tour.de+ye.tour.en*H(Bt,I,2,l),depart:B,arrivee:B+ye.lignes.vol,r0:d.r,a0:d.vif,taille:H(Bt,I,3,0),phase:H(Bt,I,4,0)*Wl})})}const A=M.slice(),w=(E,C)=>A.length?A[Math.floor(H(Bt,E,C,l)*A.length)%A.length]:void 0,k=[];r.trace.forEach((E,C)=>{const S=w(C,22);S&&k.push({...S,x0:E.x,y0:E.y,de:"trace",allume:E.allume,r0:d.r,a0:d.vif,taille:E.taille,phase:E.phase})}),r.question.forEach((E,C)=>{const S=w(C,23);S&&k.push({...S,x0:E.x,y0:E.y,de:"question",allume:-1,r0:Fo.eclat.r,a0:1,taille:E.taille,phase:E.phase,eclate:{dx:E.dx,dy:E.dy}})}),Tc={tube:e,cle:c,sources:r,lignes:[...M,...k],ronds:new Map}}const h=Tc,p=q.paroi.joint;for(const g of i){if((g.k%p+p)%p!==0||h.ronds.has(g.k))continue;const y=Po(e,g.k),b=Po(e,g.k-1),M=q.cases,x=A=>{const w=Math.floor(A*M)%M;return!!y&&y.trous[w]===1&&!!b&&b.trous[w]===1};h.ronds.set(g.k,cQ(g.k,l,f).filter(A=>!x(A.u)).map(A=>{const w=A.arrivee(s);return{x0:A.x0,y0:A.y0,cible:{rond:g.k,u:A.u},de:"tour",allume:A.allume,depart:w-A.vol,arrivee:w,r0:d.r,a0:d.vif,taille:A.taille,phase:A.phase}}))}const m=h.lignes.slice();for(const g of h.ronds.values())m.push(...g);return m}function fQ(e,t,n,o){if(!n.length)return null;const{cx:r,cy:s,f:i}=zn(t),a="ligne"in o?o.z:Math.max(q.proche,Math.min(q.loin,o.rond*q.longueur-e.avance));let c=n[0];for(const h of n)if(c=h,a>=h.z0)break;const[l,f]=Pi(c,a),d="ligne"in o?e.tour+(o.ligne+.5)*Wl/Hl:e.tour+o.u*Wl;return{x:r+i*(Math.cos(d)+l)/a,y:s-i*(Math.sin(d)+f)/a,force:Math.pow(Math.max(0,1-a/q.loin),1.2)}}function dQ(e,t){if(!e.eclate)return{dx:0,dy:0};const n=Math.max(0,Math.min(1,t/ye.question.en)),o=1-(1-n)*(1-n)*(1-n);return{dx:e.eclate.dx*o,dy:e.eclate.dy*o}}function iE(e,t,n,o){const r=tn.depart.etoiles,s=Xo((t-e.allume)/.3),i=Xo((t-e.arrivee)/ye.fond);if(s<=0||i>=1)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:0,lueur:0};const a=Xo((t-e.depart)/Math.max(.001,e.arrivee-e.depart)),c=dQ(e,Math.min(t,e.depart)),l=e.x0+c.dx,f=e.y0+c.dy,d=Math.sin(a*Math.PI)*(e.phase/Wl-.5)*60,h=n-l,p=o-f,m=Math.hypot(h,p)||1,g=eE(e.taille,e.phase,t),y=(e.r0+(r.r-e.r0)*a)*g.r,b=e.a0+(r.vif-e.a0)*a;return{x:l+h*a-p/m*d,y:f+p*a+h/m*d,r:y,alpha:s*b*g.a*(1-i),eclat:Math.max(a,e.eclate?1-Xo(t/ye.question.en):0)*(1-i),lueur:y*g.lueur*(1-i)}}function aE(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1,cartes:null,avance:0}}function ew(e,t){return t(or(e.graine))}function cE(e){return 1+e.chutes+e.refaits}function lE(e,t){const n=cE(t);if(n<=1)return e;const o=cd(e.traces.map((r,s)=>s),or((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function uE(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*_}function hQ(e,t,n=!1){return!e||n||e.apresUnFaux?1:Math.min(1,uE(e,t)/N8.fondu)}function fE(e){return!e||e.depuis<0}function pQ(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0,avant:"",roule:1};const o=uE(e,t)-(e.apresUnFaux&&!n?zv:0),{vient:r,part:s,roule:i}=N8.etiquette,a=_v().lu,c=cE(e),l=`Essai ${c}`,f=String(c-1);if(o<0||o>=a+s)return{texte:l,alpha:0,avant:f,roule:1};if(n)return{texte:l,alpha:1,avant:f,roule:1};const d=o<r?o/r:o<=a?1:1-(o-a)/s,h=Math.max(0,Math.min(1,(o-i.de)/i.duree));return{texte:l,alpha:Math.max(0,Math.min(1,d)),avant:f,roule:1-(1-h)*(1-h)*(1-h)}}const mQ=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],gQ=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function Vv(e){return e.etape==="meme"?gQ:mQ}function tw(e,t){const n=Ls.couleurs;return e==="meme"&&t?n[t]:n[e]}function yQ(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function dE(e){return e!=="retenir"}function Um(e){return e!=="esquiver"}const bQ=1/60,xQ=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function vQ(e,t,n,o=!1){const r=Ls,s=((n-e.debut)*bQ-t*r.entre)/r.allume;return o?s>=0?1:0:xQ(s)}const Nm=(e,t,n)=>Math.max(t,Math.min(n,e)),xa=(e,t,n)=>e+(t-e)*n,Af=e=>{const t=Nm(e,0,1);return t*t*(3-2*t)},eg=Math.PI*2,MQ=(e,t)=>(e%t+t)%t,oc=Os+Math.round(Ne.zephyr.spirale*oe.effondrement/_);function hE(e){return 1-(1-Nm((Ct(e)-oc)/(Ct(Jr)-oc),0,1))**2}function wQ(e){const t=dr(e).effondrement,n=Ne.zephyr;return Af((t-n.rouleDe)/n.rouleEn)}function tg(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function pE(e){const t=zn(e);return{...$m({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function AQ(e,t){const n=t.sphere(e),o=pE(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Ds,s:n}}function CQ(e,t,n){const o=Ne.zephyr,r=pE(n.cadre).r/Ds,s=Af((Ct(e)-oc)*_/o.retrecit),i=n.sphere(Os).r,a=i>0&&n.rFin>i&&t.r>0?Nm(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return xa(xa(1,o.fond,s),r,Af((a-.25)/.75))}function mE(e,t){const n=Ne.zephyr,o=t.sphere(oc),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=MQ(Math.PI/2-i,eg)+eg*n.tours,l=kQ,f=Math.min(n.prise,l),[d,h]=gE(f,l,l);let p=2*eg*Ur.elan/Ur.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const kQ=Math.max(.1,(Ct(Jr)-Ct(oc))*_);function gE(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function LQ(e,t){const n=Nm((Ct(t)-Ct(oc))*_,0,e.duree),[o,r]=gE(Math.min(Ne.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function nw(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function Jv(e,t,n,o=!1){const r=dr(e);if(e<Os||r.entree>=1)return null;const s=Ne.zephyr,i=wQ(e);if(o){const I=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:yk(e),regard:1,alpha:1-r.entree,croise:!0,sx:I.x,sy:I.y}}const a=hE(e),c=n.sphere(e),l=Af((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=mE(t,n),d=AQ(e,n),h=xa(s.plat,1,a),p=xa(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+LQ(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=CQ(e,c,n),M=Af(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=I=>xa(Math.min(Math.max(0,I),x),x,M),k=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),C=A.y+w(t.y-A.y),S=A.y+A.h-w(A.y+A.h-t.y);let T=p;if(c.x>k&&c.x<E&&c.y>C&&c.y<S){const I=nw(c,g,y,k,E,C,S),$=n.sphere(oc),B=Math.min(Math.max(0,t.x-A.x),x),O=Math.min(Math.max(0,A.x+A.w-t.x),x),U=Math.min(Math.max(0,t.y-A.y),x),J=Math.min(Math.max(0,A.y+A.h-t.y),x),V=nw($,Math.cos(f.a0),Math.sin(f.a0),A.x+B,A.x+A.w-O,A.y+U,A.y+A.h-J),Y=xa(Math.max(1,f.d0/V),1,M);T=Math.max(0,tg(p,-1e9,I*Y,s.borneDouce*M))}const P=tg(c.x+g*T,k,E,s.borneDouce*M),R=tg(c.y+y*T,C,S,s.borneDouce*M),F=xa(1,s.regardTube,r.entree);return{x:P,y:R,echelle:b,roule:i,lisere:l,regard:F,alpha:1,croise:!1,sx:c.x,sy:c.y}}const Wo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function EQ(e,t,n){const o=e-t<Wo.memoire,r=e-n<Wo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const SQ=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],cs=[];let xr=null,ow=!1;function PQ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function TQ(){xr||(xr=document.createElement("canvas"),xr.className="etincelles",xr.setAttribute("aria-hidden","true"),document.body.appendChild(xr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(xr.width!==Math.round(t*e)||xr.height!==Math.round(n*e))&&(xr.width=Math.round(t*e),xr.height=Math.round(n*e));const o=xr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function DQ(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function cn(e,t){return e+Math.random()*(t-e)}function Cn(e,t){const[n,o,r]=yE(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function yE(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function RQ(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Wo.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,Cn(o,.85*r)),l.addColorStop(.35,Cn(o,.35*r)),l.addColorStop(1,Cn(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Wo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,Cn(o,.45*r)),h.addColorStop(1,Cn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,Cn(o,.9*r)),p.addColorStop(1,Cn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function BQ(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+cn(-.4,.4),n+cn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function rw(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function FQ(e,t,n,o){const r=n?1:-1,s=Math.floor(Wo.debit*o+Math.random());for(let i=0;i<s&&cs.length<Wo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?cn(30,48):c==="gerbe"?cn(16,26):cn(Wo.vieMin,Wo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;cs.push({x:e,y:t,vx:d?cn(-.4,.9)*r:cn(1.2,3.4)*r*f,vy:d?h*cn(1.1,2.3)*f:cn(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&cs.length<Wo.max+8){const i=Math.round(cn(34,56));cs.push({x:e,y:t-1,vx:cn(.15,.35)*r,vy:cn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function $Q(e){e.lineCap="round";const t=[];for(let n=cs.length-1;n>=0;n--){const o=cs[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=cn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){cs.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=rw(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(cn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+cn(-.5,.5),vy:o.vy*.5+cn(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=rw(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)cs.length<Wo.max+12&&cs.push(n);e.globalAlpha=1}function bE(e){requestAnimationFrame(bE);const t=TQ();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of SQ){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&DQ(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Wo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=EQ(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;RQ(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(BQ(t,l,f,o.meche),FQ(l,f,o.bout==="droite",o.meche))}$Q(t)}function IQ(){ow||PQ()||typeof requestAnimationFrame!="function"||(ow=!0,requestAnimationFrame(bE))}function qQ(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function xE(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function Wv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function _Q(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function vE(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function OQ(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:xE(r,i).trim(),boite:c,st:i})}return t}function Qm(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:xE(n,i),boite:s,st:i}}function ME(e,t){if(typeof requestAnimationFrame!="function")return null;const n=OQ(e);if(!n.length)return null;const o=Math.min(...n.map(P=>P.boite.left)),r=Math.max(...n.map(P=>P.boite.right)),s=Math.min(...n.map(P=>P.boite.top)),i=Math.max(...n.map(P=>P.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const P of[y,M.canvas])P.width=f,P.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:P,boite:R,st:F}of n){M.font=Wv(F),"letterSpacing"in M&&(M.letterSpacing=_Q(F)),M.fillStyle=F.color;const I=M.measureText(P),$=parseFloat(F.fontSize)||16;M.fillText(P,R.left,vE(I,$,R.top,R.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let k=1/0,E=-1/0,C=1/0,S=-1/0;for(let P=0;P<d;P++)for(let R=0;R<f;R++)(x[(P*f+R)*4+3]??0)<=8||(A.push(R),w.push(P),P<k&&(k=P),P>E&&(E=P),R<C&&(C=R),R>S&&(S=R));if(!A.length)return null;const T=qQ(n.map(({boite:P})=>({haut:(P.top-p)*a,bas:(P.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:k,bas:E,gauche:C,droite:S,lignes:T}}function wE(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Yl=Qe.fil;function UQ(e,t,n,o,r,s,i,a,c,l){const f=Yl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function NQ(e){const t=Yl.effrite;return t.de+e/Math.max(1,Yl.points-1)*t.duree}function QQ(e,t){const n=(t-1-e.tb)*_;if(n<0)return[];const o=[];for(let r=0;r<Yl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<NQ(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function sw(e){return e.manges.every(Boolean)}function AE(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*_/Yl.minceEn));return e.larg*(1+(Yl.mince-1)*n)}const CE=Math.PI*2;function Hv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function oa(e){return Math.abs(Hv(e))}function xc(e){if(Hv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function Yv(e){return Math.max(Ne.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Xv(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function jQ(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&l.push(d,h),y>=0!=b>=0){const M=y/(y-b);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function kE(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Kv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*CE;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function Z1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function GQ(e){return sI(Ne.pas)*e}function LE(e,t){return{parts:Math.max(Ne.partsMin.rond,Math.round(CE*e/t)),anneaux:Math.max(Ne.anneauxMin,Math.round(e/t))}}function zQ(e,t,n,o){const{parts:r}=LE(n,o);return Kv(e,t,n,Math.max(Yv(n),3*r))}function EE(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Ne.bougeX*a:0,m=h%s?(i()-.5)*Ne.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function SE(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function VQ(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const JQ=1e-6;function WQ(e,t){const n=t.length/2,o=Hv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<JQ)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const HQ=1e-6,YQ=64;function By(e,t,n,o){const[r,s,i,a]=kE(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of EE(r,s,i,a,c,l,o)){const h=WQ(d,e);h.length&&oa(h)>HQ&&f.push(h)}if(f.length>=n||c*l>=YQ)return f;c++,l++}}function XQ(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function iw(e,t,n,o){if(VQ(e))return By(e,t,n,o);const[r,s]=Xv(e),i=Math.max(n,Math.round(XQ(e)/t)),a=Math.max(Ne.anneauxMin,Math.round(Math.sqrt(oa(e)/Math.PI)/t));return SE(r,s,e,i,a,o)}function aw(e,t,n,o,r){const{parts:s,anneaux:i}=LE(n,o);return SE(e,t,zQ(e,t,n,o),s,i,r)}function jm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function KQ(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||jm(e)&&!e.ar}function ZQ(e){return jm(e)&&!!e.ar||e.t==="heart"}const Zv=2;function ep(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Rd(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Bd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function ej(e,t,n,o){return tj(e,t,GQ(n),o).map(xc)}function tj(e,t,n,o){const r=e.y??0,s=Ne.partsMin;if(e.t==="dot"&&!e.ar)return aw(e.x,r,(e.s??0)*.5,n,o);if(jm(e)&&!e.ar)return iw(PE(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of _s(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...EE(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??be,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...By(f,n,s.forme,o),...By(d,n,s.forme,o)]}case"bomb":return aw(e.x,r,Rd(e),n,o);case"bombsq":{const i=Bd(e),a=Z1(e.x-i,r-i,2*i,2*i,3,Ne.pointsCoin);return iw(a,n,s.carre,o)}default:return[]}}function PE(e){return xc(TE(e))}function TE(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Kv(e.x,t,n*.5,Yv(n*.5));case"square":return Z1(e.x-n/2,t-n/2,n,n,4,Ne.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return Z1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Ne.pointsCoin)}default:return[]}}function nj(e,t){const n=e.y??0;if(jm(e))return[TE(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of _s(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=DE(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??be;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Rd(e);return[Kv(e.x,n,o,Yv(o))]}case"bombsq":{const o=Bd(e);return[Z1(e.x-o,n-o,2*o,2*o,3,Ne.pointsCoin)]}default:return[]}}function DE(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const cw=24,oj=22,Fy=[12,21],RE=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${Fy.join(" ")}${RE.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function BE(e,t,n,o){const r=o/cw,s=a=>t+(a[0]-cw/2)*r,i=a=>n+(a[1]-oj/2)*r;e.moveTo(s(Fy),i(Fy));for(const[a,c,l]of RE)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const eM=1.2;function Cf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Fd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(W.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function FE(e,t,n,o,r,s,i=fm.lavis,a=Li.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,Cf(r,i.centre)),f.addColorStop(.75,Cf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),BE(e,t,n,o),e.fill(),e.globalAlpha=l*s*Li.opacite,e.strokeStyle=Fd(r,Li.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const rj=(e,t,n)=>e+(t-e)*n,sj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function $o(e,t,n,o,r,s,i){const a=Oo.duree/_*(.7+.6*r())*(o.sorte==="obstacle"?Oo.obstacle:1),c=(r()-.5)*2*Oo.ecart,l=Oo.loin*s*(.4+.6*r()),f=(r()-.5)*2*Oo.tourne,d=n*_/Oo.grandit,h=i===void 0?1:Oo.grain*rj(Oo.petit,1,sj(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function $E(e){return!1}function IE(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**Oo.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function ij(e,t){return 0}function lw(e,t){return 0}function fo(e){return e/oe.ecranRef}const gi=Ne.obstacles;function Ti(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function Pu(e,t){if(e.t==="couloir")return _s(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??be;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function qE(e,t,n){return Pu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function aj(e,t){let n=1/0;for(const[o,r,s,i]of Pu(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function uw(e,t,n){let o=n?1/0:-1/0;for(const r of Pu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function cj(e,t,n){return Pu(e,n).every(o=>o[2]<=t)}function js(){const e=Vl(Ye,!1),t=Q.origine,n=Q.largeur||u.width,o=Q.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:dv(n,o,{x:e.x+t.x,y:e.y+t.y})}}function $d(e,t,n){return rc(e,t+e.ox,n+e.oy)}function rc(e,t,n){return LI(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const $y=3;let gh=null;function lj(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(gh&&gh.cle===o)return gh.t;const r=Math.max(1,Math.ceil(n/$y)),s=[];for(let a=0;a<=r;a++)s.push($d(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Ne.bordNoir*s.length)-1)];return gh={cle:o,t:i},i}function fw(){return u.gcPhase!=="montee"||u.gcT<Ye?!1:u.gcT>=lj(js())}function uj(e,t,n){const o=[];for(const[r,s,i,a]of Pu(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/$y)),p=Math.max(1,Math.ceil((d-l)/$y));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function fj(e,t){let n=1/0;for(const[r,s,i,a]of Pu(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=Ge.proche*gI(n-hv(t.H),t.dmax);return vI(o)}function dj(e,t,n=u.gcT,o=!1,r=0){const s=fj(e,t);if(s>n+r)return s;const i=uj(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=$d(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function nl(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:Ti(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Ti(e):Ti(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function _E(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),Z()?nl(e,"palit",o,o,n):KQ(e)?nl(e,"fendu",o,-1,n):ZQ(e)&&!(e.t==="heart"&&e.rare)?nl(e,"entier",o,-1,n):nl(e,"palit",o,o,n)}function OE(e){if((e.t==="bomb"||e.t==="bombsq")&&ep(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function hj(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||OE(o),!o.gc)){if(!qE(o,e,t)){o.dead=!0;continue}o.gc=_E(o,n,!1)}}function pj(e,t,n){OE(e),t.x0=e.x,t.y0=Ti(e);for(const o of ej(e,u.height,fo(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function UE(){return 1-(1-Qs())*Ss()}function Iy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function mj(e){return e.t==="gate"?(e.flash??0)>0?Ja:nt:W}function qy(e,t){const n=Vl(u.gcT,!1);return n.r>gi.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-gi.margeSphere}function NE(e,t,n,o,r,s,i=0){const a=u.height,c=QE(t,-o,-r),l=i?c:jQ(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=Xv(l),h=UE();return u.gcPremier.pieces.push({sorte:"eclat",p:$o(f+Q.origine.x,d+Q.origine.y,n,{sorte:"obstacle"},s,fo(a),oa(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:Qe.elan*o,encre:Iy(mj(e),h),terne:Iy(nt,h),trait:i}),!0}function gj(e,t,n,o,r){const s=UE(),i=Iy(ku,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:$o(n+Q.origine.x,o+Q.origine.y,t,{sorte:"obstacle"},r,fo(u.height)),rang:-1,larg:(e.s??0)*eM,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Li.large})}function yj(e){const[t,n,o,r]=kE(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function QE(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function bj(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=js();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=nl(c,"palit",t,t);else if(qE(c,n,o)&&cj(c,n,o))c.gc=_E(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-Ti(c);if(l.px=c.x,l.py=Ti(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!Nr(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=dj(c,a,t,!m,m?Ne.fleches/_:0);m?g-t<=Ne.fleches/_&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(Ne.fleches/_)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=uw(c,o,l.sorte==="entier"),p=s&&(aj(c,o)<gi.pres||f>0&&h<gi.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*_>=Qe.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*_>=gi.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&pj(c,l,e);const m=c.x-l.x0,g=Ti(c)-l.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const A=QE(M.poly,m,g),[w,k]=Xv(A);if(M.tb===1/0&&t>=l.tb&&(b||$d(a,w,k)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(qy(w,k))M.avale=t;else{const E=NE(c,A,t,f,d,e);M.cache=E?t+Qe.relais:t}}!(M.avale>=0&&(t-M.avale)*_>=gi.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!xj(c,l,t,f,d,e)&&f>0&&uw(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||Nr(c))&&(c.flash=(c.flash??0)-1)}function xj(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*eM/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(qy(e.x,i)?t.avale=n:(gj(e,n,e.x-o,i-r,s),t.cache=n+Qe.relais),!0)}const a=PE(e);return yj(a)?(qy(e.x,i)?t.avale=n:(NE(e,a,n,o,r,s,e.ar?Zv:0),t.cache=n+Qe.relais),!0):!1}function vj(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=nl(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function Mj(){for(const e of u.obs)e.gc&&(Nr(e)?e.dead=!0:delete e.gc)}function wj(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function tM(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*_/gi.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*_/Qe.palit)):1}function Aj(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*_/gi.avale))}function jE(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Ne.fleches/_,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const kf=(e,t,n)=>Math.max(t,Math.min(n,e)),ol=(e,t,n)=>e+(t-e)*n,nM=e=>{const t=kf(e,0,1);return t*t*(3-2*t)},Cj=Math.PI*2,Hh=6,qa=.001,Lf=.999,kj=Ye,Cl=Ct(mc),GE=Ct(Jr)+ct.reforme/_,Lj=Math.ceil(Jr+ct.reforme/_);function _y(e,t=!1){return 0}function Ej(e){const t=Ct(e);return t<Cl?t>=Br()?1:0:(1-kf((t-Cl)/(GE-Cl),0,1))**2}function dw(e,t=!1){return t?0:e>=mc?1:0}function zE(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const VE=(()=>{const{x0:e,x1:t,y0:n,y1:o}=ct.boite,r=ct.pas,{queue:s,bec:i}=ct.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=kf((d-s)/(i-s),0,1),m=kf(ct.hasard*H(Hh,l,f,0)+(1-ct.hasard)*p,.001,.999),g=zE(kj,mc,b=>Ej(b)>=m),y=Cl+(1-Math.sqrt(m))*(GE-Cl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=Ds,tr:y,an:Cj*H(Hh,l,f,1),loin:ct.loin+ct.plusLoin*H(Hh,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of VE){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function Sj(e){return[]}const JE=[0,1].map(e=>{const t=ct.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:ct.oeilDe+ct.oeilEn*H(Hh,100+e,o,r)});return n});function oM(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const yi=2/ct.oeil;function Pj(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Ds,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function Tj(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function Dj(e,t=!1){return[]}function rM(e){const t=dr(e).effondrement;return nM((t-Ne.zephyr.rouleDe-ct.detacheApres)/ct.detacheEn)}function Rj(e){const t=ct.rentre/_;return nM((Ct(e)-(Cl-t))/t)}const Oy=zE(Os,mc,e=>rM(e)>0);function Bj(e,t){const n=mc-Oy+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Jv(Oy+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function Fj(e,t){const n=kf(t-Oy,0,e.long.length-1);return e.long[Math.floor(n)]}function $j(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:ol(e.xs[r],e.xs[s],i),y:ol(e.ys[r],e.ys[s],i)}}const Gm=e=>3.5*(1+.75*e);function Ij(e,t,n,o){const r=rM(e),s=Rj(e);if(r<=.01||s>=Lf)return null;const i=Fj(o,e),a=Ds*t.echelle,c=Gm(t.peur)*t.echelle,l=ct.chevauche,f=1-nM(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=$j(o,m),[y,b]=n[h];return{x:ol(ol(g.x,y,f),t.x,s),y:ol(ol(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function hw(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const WE=2*Re.aller+Re.tenue,qj=Math.max(WE,Re.retard+1);function _j(e){return e<0||e>=WE?0:e<Re.aller?hw(e/Re.aller):e<Re.aller+Re.tenue?1:1-hw((e-Re.aller-Re.tenue)/Re.aller)}function Oj(e){const t=Math.hypot(1,Re.haut);return[e*Re.portee/t,-.35*Re.portee/t]}function tp(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=_j(s),[a,c]=Oj(r);return[e+(a-e)*i,t+(c-t)*i]}function HE(e){return e<0?Ui:Cu}const Uj=9;function Nj(e){u.smoke.push({x:u.birdX+e*Uj,y:u.birdY-2,vx:e*Re.elan,vy:-1.6*Re.monte,life:Re.vie,maxLife:Re.vie,r0:Re.taille,a:Re.encre,derive:Re.emporte,gonfle:Re.taille*Re.gonfle,pouvoir:e})}function pw(e,t){return e<0?-1:(e===Re.retard&&Nj(t),e+1>=qj?-1:e+1)}function Qj(){if(u.apercu)return;const e=Mv()||j1(u.pretBleu,u.slowGauge,u.slowActive),t=wv()||j1(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:pw(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:pw(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function sM(){return u.gcPhase==="montee"&&u.gcT>=Ye}const Ef=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Uy=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function YE(){return 1-(1-Qs())*Ss()}function XE(e,t,n,o,r,s,i,a){const c=o/2,l=xc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:$o(t+Q.origine.x,n+Q.origine.y,r,{sorte:"vol"},a,fo(u.height),oa(l)),poly:l,v:0,encre:s,terne:i})}function mw(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const gw=new Map;function KE(e){const t=gw.get(e);if(t)return t;const n=qh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;mw(c,l,e,n*.75)&&r.push({x:c,y:l,encre:mw(c,l,e)})}const s={pas:n,c:r};return gw.set(e,s),s}function jj(e,t,n=u.gcT,o=js(),r=Math.random){const{pas:s,c:i}=KE(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=Z(),f=Ef(Oi),d=Uy(Ef(nt),YE());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;$d(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&XE(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function ZE(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Qe.relais}function Gj(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!ZE(e,n,t))return!1;return!0}function zj(e){return e.porte?Ef(Ja):e.pouvoir!==void 0?Ef(HE(e.pouvoir)):ov(e.glycine??0)}function Vj(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%qh.fil!==0)return;const s=t.fil!==void 0?xM(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=zj(t),a=t.pouvoir!==void 0||!!t.porte;XE(e,t.x,t.y,Math.max(qh.grainMin,Math.min(qh.grainMax,s)),n,a?i:Uy(i,o),Uy(Ef(nt),o),r)}let Yu=new Uint8Array(64);function Jj(e,t=u.gcT,n=js(),o=Math.random){const r=u.smoke;if(!r.length)return;Yu.length<r.length&&(Yu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=$d(n,d.x,d.y)<=t?1:0;Yu[f]=h,s+=h}if(!s)return;const i=Z(),a=YE(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Yu[f]===1;if(h&&!i&&Vj(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>Yu[d]!==1)}const Wj=R0.bouchee/_;function Hj(e=Math.random){u.gcPremier=Xx(),u.gcPremier.heuresEclats=sF(e),u.gcPremier.bandeau=iF(Ok(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,ev,e),Yj(u.gcPremier)}function Yj(e){const t=js(),n=Gs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=rc(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>T1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=bd(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(Qm(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(yd(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,rc(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>T1?1/0:l}}function eS(){u.gcPremier=Xx()}function Xj(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?Kj(t,n,e):u.gcPhase==="effondrement"&&dG(t,n,e),u.gcPhase==="montee"&&mG(t),iG(t,n),sM()&&Jj(t,n),pG(t,n),aG(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of QQ(s,n))rG(t,s,a,i,n,e)}t.fils.some(sw)&&(t.fils=t.fils.filter(s=>!sw(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+Wj>=n&&(o[r++]=i)}o.length=r}function Kj(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=nG(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Xl(e,s)||Ny(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Xl(e,s)&&bd(s)&&Ny(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&yw(e,t,n,"tawFerveur")}else yw(e,t,n,"tawPauseBtn")}Zj(e,t,n),eG(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&nS(e,t,o);for(const o of e.heuresEclats)o===t&&sG(e,t,n)}function Zj(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=bd(i),f=l?Qm(l.n,l.i)?.boite:null,d=Gs();c=f&&f.width>0?rc(js(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Xl(e,i)&&Ny(e,t,n,i)}}}function eG(e,t,n){if(e.heuresCoeurs.size)for(const o of hC(Math.max(0,u.lives),iM(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=yd(o)?.getBoundingClientRect(),i=Gs();r=s&&s.width>0?rc(js(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&tS(e,t,n,o)}}function yw(e,t,n,o){const r={sorte:"case",id:o};if(!Xl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of rS(r,Gs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:$o(i,a,t,{sorte:"bandeau"},n,fo(u.height))})}}}function Gs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function tG(){return Su(u.gcT,!1)}function iM(e){const t=new Set(qq());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function nG(e,t,n){const o=hC(Math.max(0,u.lives),iM(e));return o.length?(tS(e,t,n,o[0]),!0):!1}function tS(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=yd(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Gs();e.pieces.push({sorte:"coeur",p:$o(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,fo(u.height)),rang:o,larg:s.width,couleur:sS(getComputedStyle(r).color)??ku})}function Ny(e,t,n,o){const r=bd(o);e.aCacher.push({piece:o,des:t});const s=r?Qm(r.n,r.i):null;if(!s)return;const i=Gs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:$o(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,fo(u.height)),ch:s.ch,police:Wv(s.st),couleur:Sf(Gi(s.st.color)??ao(W)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function nS(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<Qe.fil.vide)return;const f=Gs(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(UQ(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,tG(),fo(Q.hauteur),n==="bleue"?Ui:Cu,Q.largeur>0?oG(js()):void 0))}const oG=e=>(t,n)=>Math.min(T1,rc(e,t,n));function rG(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=AE(t,r)*Qe.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:$o(a,c,r,{sorte:"cadre"},s,t.s,oa(b)),poly:xc(b),v:0,encre:Gi(t.couleur)??ao(t.couleur),terne:ao(nt)})}function bw(e,t){return Nr(e)||!!e.gc&&t>=e.gc.tb}function sG(e,t,n){const o=Qe.eclats,r=be/o.mur,s=o.bout*r,i=fo(u.height),a=[],c=x=>x>o.marge&&x<u.width-o.marge;for(const x of u.obs)if(!(x.t!=="couloir"||x.dead||Ps(x)||bw(x,t)))for(const A of _s(x,u.height)){const[w,k,E,C]=A.rect;(c(w)||c(E))&&C-k>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of u.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||Ps(x)||x.bouncy||x.libre||bw(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[x,A,w,k]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,k-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*Nl(f.x)-(f.vx0??0))*u.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=Rd(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=Bd(f),w=Math.floor(n()*4),k=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:k),h=x+(w===2?-A:w===3?A:k)}p=(o.taille+o.tailleEnPlus*n())*i}const g=xc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Qs();e.pieces.push({sorte:"eclat",p:$o(y+Q.origine.x,b+Q.origine.y,t,{sorte:"bordDeMur"},n,i,oa(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Qe.elan*m,encre:kl(ao(W),M),terne:kl(ao(nt),M)})}function iG(e,t){const n=Sj();if(sM()&&ct.actif,!n.length||Z())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const C=Jv(t,{x:u.birdX,y:u.birdY},Iv(!1));if(!C)return;r=C.x,s=C.y,i=C.echelle,a=C.roule}const c=Tu(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=Pj(a,c.queue),g=Ss(),y=1-(1-Qs())*g,b=kl(ao(W),y),M=kl(ao(nt),y),x=Gi(Ul(Qr(),g))??ao(W),A=Sf(kl(x,y)),w=fo(u.height),k=(C,S)=>{const T=C*h,P=S*p;return[r+T*f-P*d,s+T*d+P*f]},E=C=>{if(!Tj(C.x,C.y,m))return;const[S,T]=k(C.x,C.y),P=S+Q.origine.x,R=T+Q.origine.y,F=C.s*i/2,I=xc([-F,-F,F,-F,F,F,-F,F]);let $=0;const B=()=>H(6,C.i,50,$++);e.pieces.push({sorte:"miette",p:$o(P,R,t,{sorte:"zephyr"},B,w,oa(I)),poly:I,encre:b,terne:M,lisere:A})};for(const C of n)e.noirZephyr.has(C.i)||E(C)}function aG(e,t,n){const o=oS(t);if(!(!o||Z()))for(const r of o.segs)r.vole&&r.tb===t&&lG(e,t,n,r,o)}function oS(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<xl-1)return null;const n=u.gcCadre,o=Q.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=cG(n,e)}function cG(e,t){const n=Q.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:QI),c=e?.encre??(s&&Gi(s.borderTopColor))??ao(W),l=kl(ao(nt),Qs()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Gs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=jI(m,Math.max(0,p-a/2),Qe.cadre.pas),y=js();d=zI(g,(b,M)=>rc(y,b,M),xl,Ck),e&&(d=VI(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function lG(e,t,n,o,r){const s=xc(JI(o,r.largeur));e.pieces.push({sorte:"eclat",p:$o((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,fo(u.height),oa(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function uG(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Xl(e,t){return Iq(t)||e.aCacher.some(n=>uG(n.piece,t))}function xw(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function vw(e,t,n){const o=Qm(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:Wv(o.st),couleur:Sf(Gi(o.st.color)??ao(W)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function rS(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=bd(e),o=n?vw(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=yd(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...xw(o,t),rang:e.rang,larg:o.width,couleur:sS(getComputedStyle(n).color)??ku}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=vw(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...xw(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:Sf(Gi(r.borderTopColor)??ao(W)),barres:Sf(Gi(r.color)??ao(W))}]}default:return[]}}function fG(e=Math.random){Lm();const t=u.gcPremier,n=Gs(),o=[],r=d=>{if(Xl(t,d))return;const h=rS(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=Ok();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=Ne.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:Os+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*oe.effondrement/_),fait:!1}))}function dG(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||nS(e,t,r.cote);continue}if(!Xl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:$o(i,a,t,{sorte:"bandeau"},n,fo(u.height))})}}}}function hG(){for(const e of u.gcPremier.restes)e.fait=!0}function pG(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Qe.relais?!0:(My(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function mG(e){const t=Math.max(0,u.lives);for(const n of iM(e))n>=t&&gG(e,n,!1)}function gG(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):_q(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Gi(e){return yE(e)}function sS(e){const t=Gi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function ao(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function kl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function Sf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const iS=["montee","effondrement","entree","tube","choix","retour"],Ko=e=>iS.indexOf(e),yG=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function bG(){if(!Us()){if(u.gcOuverture>=0){++u.gcOuverture>=_L&&vG();return}!u.gcGarde&&D1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&gc()),u.flightFrames>=u.gcA&&!Kx(u)&&xG()}}function xG(){Us()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&gc())}function vG(){Us()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=aE(Math.floor(M1("tube")()*2**32)),u.gcTube=zm(),u.gcTube.avance=uS(Os),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,Hj(),gc())}function zm(){const e=u.gcEssais??(u.gcEssais=aE(Math.floor(M1("tube")()*4294967296)));let n=ew(e,o=>m5(o,q1.actif,Ur.duree));if(Kl()==="retenir"){const o=n.chemin;n=ew({graine:(e.graine^1540483477)>>>0},r=>m5(r,q1.actif,Ur.duree,o))}return dE(Kl())||Hx(n),n}function aS(){const e=u.gcTube;return u.gcChoix?u.gcChoix:!e?.arret||!u.gcEssais||!Um(Kl())?null:(ng?.tube!==e&&(ng={tube:e,ch:jL(lE(e,u.gcEssais),!0)}),ng.ch)}let ng=null;function Kl(){return u.gcQuestion?.mode??null}function aM(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=yQ(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&MR(r.mode),n.attend=!1,r.mode==="retenir"){const s=zm();VB(n,s),s.attend=!1,u.gcTube=s}else dE(r.mode)||Hx(n)}const MG={effondrement:Os,entree:bk,tube:Jr};function wG(e){u.gcPhase=e;const t=MG[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{hj(),fG(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&km(),u.relic&&u.relic.trem===void 0&&gc(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,av(.4));break}case"entree":vj(),hG();for(const n of yG)My({sorte:"case",id:n});My({sorte:"nom"});break;case"tube":{eS(),wj();const n=u.gcTube??(u.gcTube=zm());if(gm(n,0),n.peur=Ne.zephyr.peurTube,u.gcQuestion=null,!Z()){const o={x:u.birdX,y:u.birdY};YB(n,mE(o,Iv(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&Um(Kl())&&(u.gcChoix=jL(lE(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,ym(),bv(),D("tawStick")?.classList.add("on");break}}function cS(e){D("taw")?.classList.toggle("cadre-casse",e)}function lS(){return D("taw")?.querySelector(".g-cadre")??null}let rl=-1;function AG(e){const t=lS();if(e>=1){rl>=0&&t?.style.removeProperty("border-color"),rl=-1;return}const n=Math.round(Math.max(0,e)*100);n!==rl&&(rl=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function Qy(){const e=Z();u.gcPhase==="retour"&&AG(Tk(br(),e)),cS(gq(u,e))}function CG(){cS(!1),rl>=0&&lS()?.style.removeProperty("border-color"),rl=-1}function sl(e){for(;Ko(u.gcPhase)<Ko(e);)wG(iS[Ko(u.gcPhase)+1])}function kG(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*_;return na(e)?t>=se.encre+Rs/1e3:Z()?t>=Fo.disperse:e.verdict>=LG}const LG=2;function Mw(e){const t=u.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,t.cartes=e?u.gcChoix:null,u.gcChoix=null,u.gcPhase="tube",u.gcTube=zm(),t.avance=u.gcTube.avance,Dd(t,u.gcT,Z())>=0&&(u.gcTube.retenue=0),D("tawStick")?.classList.add("on"))}function EG(){Vm();const e=F8*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const SG=Os;function uS(e){return(Ct(e)+1-Ct(Jr))*q.vitesse*_}function PG(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>SG||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function TG(){const e=u.gcChoix;if(Um(Kl())&&(!e||!na(e)))return;const t=se.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function DG(e){if(!Us())return;u.gcT++,PG(),Ko(u.gcPhase)<Ko("tube")&&(sl(OI(u.gcT).phase),Xj(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(gm(u.gcTube,uS(u.gcT)),u.gcTube.peur=gf(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")){const n=u.gcEssais;let o;t.chute>=0&&t.chute+1>=q.chute?Mw(!1):(o=Dd(n,u.gcT,Z()))>=0?ZN(o)&&b5(t,0):(n?.cartes&&(n.cartes=null),b5(t,e),t.sortie>=0&&sl("choix"),!Um(Kl())&&t.sortie*_>=Y8&&sl("retour"),u.gcChoix&&BN(u.gcChoix),kG()&&(na(u.gcChoix)?sl("retour"):Mw(!0)))}if(u.gcPhase==="retour"){const n=yy();if(++u.gcRetour,!n&&yy()&&TG(),u.gcRetour>=ZI){EG();return}}Qy()}function RG(e){if(!(!Us()||Ko(u.gcPhase)>=Ko(e))){if(e==="choix"){sl("tube"),Qy(),aM("deux",!1),oF(u.gcTube);return}sl(e),oS(),Qy()}}const BG=6;function mce(){!Us()||Ko(u.gcPhase)>Ko("tube")||(Ko(u.gcPhase)<Ko("tube")&&RG("tube"),aM("deux",!1),nF(u.gcTube,BG))}function Vm(){Mj(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,eS(),bv(),Nk(null),D("tawStick")?.style.removeProperty("opacity"),CG();for(const e of jy)e()}const jy=[];function Id(e){jy.includes(e)||jy.push(e)}const Gy=Math.PI*2,Yh=()=>(Q.hauteur||oe.ecranRef)/oe.ecranRef;function fS(e){const t=Su(0,e);return{x:t.x,y:t.y}}function FG(e,t){const n=Q.largeur,o=Q.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function cM(e){if(e)return null;const t=nN(u);if(t<0||!Q.largeur||!Q.hauteur)return null;const n=fS(e),o=FG(n.x,n.y),r=rN(t,o,Yh());return r?{o:r,x:n.x,y:n.y,anneaux:sN(r,o)}:null}function og(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const ww=new WeakMap;function $G(e){let t=ww.get(e);return t||(t=document.createElement("canvas"),ww.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function dS(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,Gy),o>0&&e.arc(t,n,o,0,Gy,!0)}function Aw(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),dS(e,r,s,a,l),e.clip();for(const[x,A,w,k]of c){const E=Math.max(x,g),C=Math.max(A,y),S=Math.min(w,b),T=Math.min(k,M);if(S-E<.5||T-C<.5)continue;const P=r+(E-r)/h,R=s+(C-s)/h;e.drawImage(t,P*p,R*m,(S-E)/h*p,(T-C)/h*m,E,C,S-E,T-C),qm(e.canvas,(S-E)*p,(T-C)*m)}e.restore()}function hS(e,t,n,o,r,s,i){if(!s.length)return;const a=RL(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];Aw(e,a,t,n,o,r,g,0,og(o,r,g.a,g.b,t,n))}e.restore();return}const c=$G(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=og(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)Aw(c,a,t,n,o,r,m,m.a,og(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",dS(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),qm(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function IG(e,t,n,o){const r=Et.point,s=aN(u,Yh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,Gy);const i=Math.min(1,s.coeur/(r.coeur*Yh()));e.lineWidth=2*r.contour*Yh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function qG(e,t,n,o=Z()){if(u.gcOuverture<0)return;const r=cM(o);r&&hS(e,t,n,r.x,r.y,r.anneaux,!1)}function _G(e,t,n){if(u.gcOuverture<0)return;const o=cM(Z());if(!o)return;const r=Q.origine;hS(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const OG="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",O0=new Map;function Cw(){for(const e of O0.keys())e.style.removeProperty("translate");O0.clear()}function UG(){const e=u.gcOuverture>=0?cM(Z()):null,t=e?D("lavisFond"):null;if(!e||!t){O0.size&&Cw();return}const n=t.getBoundingClientRect();for(const o of lo(OG)){let r=O0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},O0.set(o,r),Id(Cw)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?Wh(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function NG(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=Z(),n=fS(t);IG(e,n.x-Q.origine.x,n.y-Q.origine.y,t)}const QG=60,jG=5e3;let lM="",zy=null,zc=null,Er=null,st=null,uM=null,Pf=null,fM="",Zl=-1/0,Vy=-1/0,_a=null,Tf=!1,kw=0,Lw=0,Ew=!1;const Ao=[],il=[];function Jy(){st&&(st.width=0),st=null,uM=null,Pf=null,fM="",Er=null,zc=null,lM="",zy=null,Zl=-1/0,Vy=-1/0,_a=null,Ao.length=0,il.length=0}const GG=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function zG(){return GG()&&u.gcT>=Ye-QG?!0:(lM&&Jy(),!1)}const VG=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function pS(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function Sw(e,t,n){st||(st=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);st.width=Math.max(1,Math.ceil(e*o)),st.height=Math.max(1,Math.ceil(t*o));const r=st.getContext("2d");if(!r){st=null;return}r.setTransform(o,0,0,o,0,0),uM=n.peindre(r),Pf=n.teinte,fM=pS(Pf(e/2,t/2)),Er&&BI(Er,n.astres),Zl=Ye-1,Ao.length=0,il.length=0}const rn=new Float32Array(8),JG={};function WG(e,t){const n=Er,{i0:o,i1:r}=PI(n,Zl,e);if(Zl=e,r<=o||!st)return;const s=st.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=fo(t);for(let a=o;a<r;a++){const c=n.ordre[a];gk(n,c,rn),s.moveTo(rn[0],rn[1]);for(let y=2;y<8;y+=2)s.lineTo(rn[y],rn[y+1]);if(s.closePath(),!n.envol[c])continue;SI(n,c,rn);const l=(rn[0]+rn[2]+rn[4]+rn[6])/4,f=(rn[1]+rn[3]+rn[5]+rn[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=rn[y]-l,h[y+1]=rn[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=$o(l,f,d,{sorte:"ciel"},or(TI(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||Ao.push({p:m,poly:h,couleur:pS(Pf?Pf(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function HG(e){let t=0;for(const r of Ao)r.fin>e?Ao[t++]=r:il.push(r.p);Ao.length=t;const n=R0.bouchee/_;let o=0;for(const r of il)r.tb+r.T>e-n&&(il[o++]=r);il.length=o}function YG(e,t,n,o){Ew||(Id(Jy),Ew=!0);const r=u.gcT;if((zy!==u.gcDefile||e!==kw||t!==Lw)&&(Jy(),zy=u.gcDefile,kw=e,Lw=t,lM=`${e}x${t}`),!Er){if(zc||(zc=EI(e,t,Su(Ye),JG,nk(Ge.envol*Ge.densite),jG)),r>=Ye){for(let i=zc.next();;i=zc.next())if(i.done){Er=i.value;break}}else if(r!==Vy){Vy=r;const i=zc.next();i.done&&(Er=i.value)}}return _a=r,Tf=o,r<Ye||!Er?{pouls:0,peint:!1}:r>Br()&&!Ao.length?(st&&(st.width=0),st=null,{pouls:lw(),peint:!0}):((!st&&r<=Br()||st&&r<Zl)&&Sw(e,t,n()),!o&&st&&r>Zl&&WG(Math.min(r,Br()),t),HG(r),{pouls:lw(),peint:!0})}const XG=[...ks.echos,[0,Oo.opacite]],KG={x:0,y:0,e:0,rot:0,u:0,vers:0},Dc=new Map;function ZG(e,t,n,o,r){const s=o.e*(1+ks.etire*o.u*o.u)*n,i=o.e*(1-ks.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function Pw(e,t,n,o){const r=_a;let s=0;for(const i of t){if(o&&(r-i.p.tb<ks.echoDes*i.p.T||!$E(i.p)))continue;const a=IE(i.p,r-o*i.p.T,n.x,n.y,KG);a&&(s||e.beginPath(),ZG(e,i.poly,1,a,0),s++)}return s>0}function Tw(){return!Tf&&st?st:null}function ez(e,t,n,o){const r=_a??u.gcT;if(PU(e,t,n),st){const s=e.globalAlpha;Tf&&(e.globalAlpha=s*(1-VG((r-Ye)/(Br()-Ye)))),e.drawImage(st,0,0,st.width,st.height,0,0,t,n),e.globalAlpha=s}return o&&!Tf&&Ao.length&&tz(e,o),uM}function tz(e,t){for(const s of Dc.values())s.length=0;for(const s of Ao){let i=Dc.get(s.couleur);i||(i=[],Dc.set(s.couleur,i)),i.push(s)}for(const[s,i]of Dc)i.length||Dc.delete(s);const n=fM||Ao[Ao.length>>1].couleur,o=e.globalAlpha,r=iI();for(const[s,i]of XG)if(!(s&&!r)){if(e.globalAlpha=o*i,s){Pw(e,Ao,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of Dc)Pw(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function nz(){return!Er||_a===null?null:Tf?_a>=Br():RI(Er,_a)}const oz={x:0,y:0,e:0,rot:0,u:0,vers:0},Df=[...ks.echos,[0,Oo.opacite]],Dw=new WeakMap;function rz(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(R0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=ij(s.p))}return Math.min(R0.poulsMax,e+o*R0.pouls)}function sz(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)hz(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*_/Qe.palit;i<=0||(e.globalAlpha=i,rg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){az();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-nn((r-s.p.tb)*_/Qe.efface);if(i<=0)continue;e.globalAlpha=i,rg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}$E(s.p);for(let i=0;i<Df.length;i++){const[a,c]=Df[i];if(a)continue;const l=IE(s.p,r-a*s.p.T,t.x,t.y,oz);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){cz(i,a>0,s,l,f);continue}e.globalAlpha=c,rg(e,s,l,f)}}lz(e)}e.restore()}function iz(e,t){const n=u.gcCadre,o=u.gcT,r=u.gcPhase;if(!n||!n.segs.length||o<xl||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-nn((o-xl)/(Ck-xl)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const dM=Df.map(()=>[new Map,new Map,new Map]),mS=new WeakMap;function az(){for(const e of dM)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function cz(e,t,n,o,r){const s=fz(n),i=dz(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=dM[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&mS.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+ks.etire*o.u*o.u),d=o.e*(1-ks.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;l.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function lz(e){for(let t=0;t<Df.length;t++){const n=Df[t][1],o=dM[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=Zv,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?mS.get(s):void 0;l&&(e.globalAlpha=n*ct.lisereA,e.lineWidth=ct.lisere,e.strokeStyle=l,e.stroke())}}}}function rg(e,t,n,o){const r=n.e*(1+ks.etire*n.u*n.u),s=n.e*(1-ks.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=Dw.get(t);i===void 0&&(i=vE(e.measureText(t.ch),t.corps,-t.h/2,t.h),Dw.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":FE(e,0,0,t.larg,t.couleur,1,fm.cueilli,t.bord??Qe.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const sg=8,Rw=new WeakMap,yh=new Map,uz=512;function fz(e){let t=Rw.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},Rw.set(e,t)),t}function dz(e,t,n){const o=Math.max(0,Math.min(sg-1,Math.floor(n*sg)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=yh.get(s),r===void 0){const i=o/(sg-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,yh.size>=uz&&yh.clear(),yh.set(s,r)}t.crans[o]=r}return r}function hz(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*_/Qe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=AE(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Lt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],pe=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Dt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function sr(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function zi(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Ll=1-Jt.part,Bw=Math.min(Jt.passage,Jt.part/2),np={midi:Ll/2,crepuscule:Ll,minuit:Ll+Jt.part/2},bh=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:np.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:np.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Lt(e.haut),bas:Lt(e.bas),encre:Lt(e.encre),soleil:Lt(e.soleil)}));function gS(e){let t=0;for(;t<bh.length-2&&e>bh[t+1].h;)t++;const n=bh[t],o=bh[t+1],r=sr((e-n.h)/(o.h-n.h));return{haut:pe(n.haut,o.haut,r),bas:pe(n.bas,o.bas,r),encre:pe(n.encre,o.encre,r),soleil:pe(n.soleil,o.soleil,r)}}function qd(e){return e<=Ll?0:Math.min(sr((e-Ll)/Bw),sr((1-e)/Bw))}const yS=Lt("#EEF1F5"),bS=Lt("#1E2947"),pz=pe(yS,bS,Jt.haut),mz=pe(yS,bS,Jt.horizon),xS=Lt("#141A33");function eu(e,t,n,o=0){const r=bz(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Wy(r.haut,gz,It.fonceHaut*o,It.encreCiel),bas:Wy(r.bas,yz,It.fonceBas*o,It.encreCiel),contraste:r.contraste*(1+.15*o)}}const gz=Lt("#0F1426"),yz=Lt("#232B45"),Fw=Lt(W);function Wy(e,t,n,o){if($w(Fw,pe(e,t,n))>=o)return pe(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;$w(Fw,pe(e,t,a))>=o?r=a:s=a}return pe(e,t,r)}function vS(e){return Wy(e,xS,It.nuee,It.encreMin)}function MS(e,t){return t<=0||e.nuit<=0?e:{...e,haut:pe(e.haut,vS(e.haut),o$(t))}}function bz(e,t,n){const o=gS(e),{trou:r}=t;let s=pe(o.haut,Lt("#F2D6CC"),n*xs.force),i=pe(o.bas,Lt("#F7E4DC"),n*xs.force*.8),a=pe(o.encre,Lt("#5C1A10"),n*xs.encre);s=pe(s,Lt("#D9D7CF"),r*.9),i=pe(i,Lt("#E6E4DD"),r*.7),a=pe(a,Lt("#0B0B07"),r);const c=qd(e),l=$t.contraste*(1+.6*r)*(1-hM(t))*(1+(Jt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=pe(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,pz),bas:f(o.bas,i,mz),encre:f(o.encre,a,xS),soleil:o.soleil,contraste:l,hautJour:s}}function op(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function $w(e,t){const n=op(e),o=op(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const xz=gS(np.midi).haut;function Hy(e,t){const n=(op(e.haut)+.05)/(op(xz)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Jt.suit*(1-Iw(o)/Iw(t))}function Iw(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const wS=.28,vz=.163;function AS(e){return 1-Jt.teinte*Math.min(1,Math.max(0,e))}function Qr(){const e=md(),t=MS(eu(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e),n=Hy(t,wS)/AS(t.nuit);return Lt(He).map(o=>Math.min(255,Math.round(o*n)))}function Mz(e,t){const n=((e+t)/Jt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const To=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function wz(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function hM(e){const{paliDefi:t,paliDedale:n}=$t;return e.defi*(t+(n-t)*(e.dedale??0))}const pM=667,_d=375,CS=16,Sa=Math.ceil(Math.max(CS,he.trait.long)*he.rouge.couchee*1.3)+4,kS=4,Az=Math.max(CS,he.trait.long*1.5)+4;function Cz(e){return 1+he.profondeur*(e-.5)}const kz=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),Yy=10,rp=31,yo=(()=>{const e=zi(rp),t=zi(rp+2);return Array.from({length:kz},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:Cz(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function Lz(){const e=yo.length,t=zi(rp+1),n=zi(rp+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:LS(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function LS(e){return he.coups.tous*60*(.5+e())}const Q={defile:0,image:0,heure:$t.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:zi($t.graine+1),allure:$t.allureCalme,largeur:pM,hauteur:_d,pouvoirs:{bleu:0,rouge:0},pluie:Lz(),couloirs:_O(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function Xy(e=Date.now()){const t=e/1e3/$t.duree;Ky=Zy!==void 0?Zy:Ez()?np.minuit:null,Q.heure=Ky??t%1,Q.jours=Math.floor(t)%Jt.lunaison}let Ky=null,Zy;function gce(e,t=Date.now()){Zy=e,Xy(t)}function Ez(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function ES(e){const{monte:t,tient:n,retombe:o}=xs;return e<0?0:e<t?sr(e/t):e<t+n?1:1-sr((e-t-n)/o)}function Sz(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:K.active||K.injecting||u.injecting||B4()?1:0,dedale:B4()?1:0}}function Pz(){const e=Q.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});Q.vols.push({x:Q.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function Tz(e,t){const n=Q.hauteur,o=To[e],r=gM(n)[e].pts,s=FS(t+Q.defile*o.vit,yM(e,n))/(n/_d);return r[Math.min(r.length-1,Math.round(s/2))].y}function Dz(){const e=Q,t=zi($t.graine+2+u.defisGagnes),n=Mn.plan,o=[.7,1,1.4][n],r=e.largeur*Mn.depuis,s=Math.ceil((Mn.oiseaux-1)/2)*12*o,i=Array.from({length:Mn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:Tz(n+1,r-m*Mn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(pM*(1-Mn.depuis)+40+s),l=Math.round(Mn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*Mn.cime,duree:l,oiseaux:i}}function Rz(e,t,n){const o=n-t.rang*Mn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=sr(r*3),c=Mn.serre+(1-Mn.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(Mn.battement-1)*l*(1-Math.exp(-o/l))/6,encre:sr(o/14)*sr((e.duree-o)/10)}}function Bz(){const e=Q;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!Z()&&(e.feteAttente=Mn.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!Bv()?Dz():e.fete&&++e.fete.age>Mn.etale+e.fete.duree&&(e.fete=null)}function Fz(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:$t.allureCalme}function $z(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function SS(e,t){return{lx:e+2*Sa,ly:t+kS+Az}}function PS(){const e=Math.min(2,Q.largeur*Q.hauteur/(pM*_d));return Math.min(yo.length,Math.round(he.gouttes*e*(1+ZF())))}function Iz(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function eb(e,t){return sr((e-t*he.tour)/(1-he.tour))}function qz(){const e=Q.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:Q.largeur+Sa+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function TS(e){let t=0;for(const n of Q.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function DS(e){const t=he.rideaux.largeur,n=(e+Q.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+Q.image*7e-4)}function _z(e,t){let o=0;for(let r=0;r<48;r++)o+=DS(e+(r+.5)/48*t);return o/48}function ig(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function RS(){return Math.min(yo.length,Math.ceil(PS()*(1+he.rideaux.part))+Yy)}function Oz(e){const t=Q,n=t.pluie,o=1/(he.fondu*60),r=$z();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=Iz(t.image),i=.55+.45*EC(),a=(sv()-te.penteMin)/(te.penteMax-te.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=SS(t.largeur,t.hauteur),d=Z();!d&&--n.prochainCoup<=0&&(qz(),n.prochainCoup=LS(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-Sa)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=PS(),p=_z(-Sa,l),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=RS();for(let b=0;b<y;b++){const M=yo[b],x=eb(t.pouvoirs.bleu,M.tour),A=eb(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,k=n.x[b]*l-Sa,E=n.coups.length?TS(k):0,C=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),S=s+he.ecartPente*.3*M.dp+.9*E,T=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),P=1.2+M.v,R=w*C+A*i*P,F=w*(T-S*C)-A*i*c*P,I=w*(1+he.profondeur*(1.2*M.z-.6))+A,$=F+(x*he.bleu.remonte-I*he.emport)*e,B=n.x[b]+$/l,O=n.y[b]+R/f;n.x[b]=B-Math.floor(B),n.y[b]=O-Math.floor(O),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=R>.01?F/R:0;const U=he.rideaux.part*(DS(n.x[b]*l-Sa)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+U)+Yy/2-b)/Yy))}}function Uz(){const e=Q;e.image++;const t=1/($t.passage*60),n=Sz();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=xs.monte+xs.tient+xs.retombe&&(e.coupAge=-1)),e.allure+=(Fz()-e.allure)*$t.lissage;const o=e.allure*(1-$t.freinDefi*e.etats.defi);e.defile+=o,e.heure=Ky??e.heure+1/($t.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Jt.lunaison);const r=Bv();KF(qd(e.heure),e.largeur,e.defile,r),!Z()&&e.alea()<$t.vols/3600&&!r&&Pz();for(const s of e.vols)s.x-=.35+o*To[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),Bz(),Oz(o),NO(e.couloirs)}let Xr=null;function mM(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function qw(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let xh=null;function gM(e){if(xh&&xh.H===e)return xh.plans;const t=zi($t.graine),n=To.map((o,r)=>{const s=wz(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return xh={H:e,plans:n},n}const Nz=14,Qz=e=>(30+150*(1-$t.brume))*(e/375),jz=()=>.06+.3*(1-$t.brume);function Gz(e){return 1+$t.flou*e.flouMul*.5}function zz(e,t,n){const o=Gz(e),r=mM(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])qw(i,a,h,0,n),i.fill();const c=Nz,l=Qz(n),f=jz(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])qw(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function Vz(e,t){if(Xr&&Xr.W===e&&Xr.H===t)return Xr;const n=mM(e,t);if(!n)return null;let o=Xr&&Xr.H===t?Xr.masques:null;if(!o){const r=gM(t);o=[];for(let s=0;s<To.length;s++){const i=zz(To[s],r[s],t);if(!i)return null;o.push(i)}}return Xr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Xr}let vh=null;function BS(e){if(vh&&vh.H===e)return vh.m;const t=e/_d,n=gM(e),o={vit:To.map(r=>r.vit),periode:To.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return vh={H:e,m:o},o}function yM(e,t){return To[e].periode*(t/_d)}const FS=(e,t)=>(e%t+t)%t;function El(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:l,H:f,bx:d}=t,h=yM(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,l,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-FS(o,h);m<l;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Dt(r),d.fillRect(0,0,l,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,l,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,l,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,l,f)}let ag=null;const cg=new WeakMap;function $S(e){if(!cg.has(e)){if(!ag){const t=mM(160,160);if(!t)return null;const n=zi(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);ag=t[0]}cg.set(e,e.createPattern(ag,"repeat"))}return cg.get(e)??null}const Jz=Lt(Ui),Wz=Lt(Cu);function IS(e,t,n,o){const r=Q.pluie,s=RS(),{lx:i,ly:a}=SS(t,n),c=w=>r.x[w]*i-Sa,l=w=>r.y[w]*a-kS,f=(w,k,E=1)=>{const C=c(w),S=l(w);e.moveTo(C,S),e.lineTo(C-r.couche[w]*k*E,S-k)},d=$O(),{x:h,y:p}=Q.origine,m=w=>!!d?.dedans(c(w)-h,l(w)-p,yo[w].l*yo[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=SL();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-eb(y,yo[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<he.plans;w++){const{encre:k,epaisseur:E}=ig(w);e.lineWidth=E,e.strokeStyle=Dt(o,k),e.beginPath();for(let C=0;C<s;C++){const S=yo[C];S.plan===w&&b(C)===1&&g(C)&&!m(C)&&f(C,S.l*S.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Dt(o,k*(1-d.k)),e.beginPath();for(let C=0;C<s;C++){const S=yo[C];S.plan===w&&b(C)===1&&g(C)&&m(C)&&f(C,S.l*S.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const k=b(w);if(k<=0||k>=1||!g(w))continue;const E=yo[w],{encre:C,epaisseur:S}=ig(E.plan),T=m(w)?1-(d?.k??0):1;T<=0||(e.lineWidth=S,e.strokeStyle=Dt(o,C*k*T),e.beginPath(),f(w,E.l*E.kz,T),e.stroke())}if(Q.pouvoirs.bleu<=0&&Q.pouvoirs.rouge<=0)return;const M=pe(o,Jz,he.pigment),x=pe(o,Wz,he.pigment),A=he.bleu.point;e.strokeStyle=Dt(x,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,yo[w].l);e.stroke(),e.fillStyle=Dt(M,he.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const k=c(w),E=l(w);e.moveTo(k+A,E),e.arc(k,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const k=r.bleu[w],E=r.rouge[w],C=b(w);if(C<=0||k===0&&E===0||(k===1||E===1)&&C===1)continue;const S=yo[w],T=ig(S.plan),P=1-k-E,R=pe(pe(o,M,k),x,k<1?E/(1-k):0),F=C*(P*T.encre+k*he.bleu.encre+E*he.rouge.encre),I=S.l*(P*S.kz+E);I>.3&&(e.strokeStyle=Dt(R,F),e.lineWidth=P*T.epaisseur+k*.7+E*.9,e.beginPath(),f(w,I),e.stroke()),k>0&&(e.fillStyle=Dt(R,F),e.beginPath(),e.arc(c(w),l(w),Math.max(.35,A*k),0,7),e.fill())}}function Hz(e,t,n,o){const r=t.k;e.strokeStyle=Dt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=Q.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function Yz(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=Rz(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Dt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function qS(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/Ll));return{sx:e*.72,sy:t*(.42-.22*o+.3*qd(n)),mx:e*.2,my:t*.2}}function Xz(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function Kz(){return!!u.dlLab||Bv()||u.gcOuverture>=0}function Zz(){const e=Z()?0:ES(Q.coupAge),t=eu(Q.heure,Q.etats,e,md());return[...t.bas,...t.encre,255*hM(Q.etats),...CU(u,nz())]}function eV(e){return e<.7?sr(e/.7):sr((1-e)/.3)}function _S(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function Sl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=_S(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,Dt(r,.55*$t.brume*eV(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function tV(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),IS(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function nV(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=_S(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),Sl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function oV(e,t,n,o,r,s,i,a){const{W:c,H:l}=t,f=To[n],d=Q.defile*f.vit,h=pe(r,s,Math.min(1,i*f.prof));if(a){const A=sq(n,o);if(A<=0)return;El(e,t,n,d,h,0,A),Sl(e,f,c,l,r,A);return}const p=BS(l),m=l/Py,g=rq(n,o,c,l,pU(p,n)*m);if(!g)return;if(g.sec){El(e,t,n,d,h),Sl(e,f,c,l,r);return}const y=ve.monts,b=pe(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=pe(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:yM(n,l),crete:A=>hU(p,n,A/m)*m,perle:M,grain:null};El(e,t,n,d,b,0,1,A=>$U(A,c,l,{...x,grain:$S(A)},g)),Sl(e,f,c,l,r,g.brume)}function OS(e,t,n,o,r,s,i,a){const c=Q,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Dt(g)),A.addColorStop(1,Dt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=qd(c.heure),{sx:k,sy:E,mx:C,my:S}=qS(n,o,c.heure);if(w<.99&&(e.fillStyle=Dt(pe(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(k,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Jt.lueur>0){const P=Jt.lueurPortee*p,R=e.createRadialGradient(C,S,6*p,C,S,P);for(let F=0;F<=8;F++)R.addColorStop(F/8,Dt(Rf,.55*Jt.lueur*m*Math.pow(1-F/8,2)));e.fillStyle=R,e.fillRect(C-P,S-P,P*2,P*2)}const T=pe(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Dt(pe(T,Rf,m)),Xz(e,C,S,16*p,Mz(c.jours,c.heure)),e.fill(),ty(e,n,o,l,p,1),El(e,t,1,c.defile*.04,pe(y,b,Math.min(1,x*.35)),o*.7),f$(e,n,o,l,vS(g),a,c.defile,c.image),$C(e,l,p,0,y,c.defile,f),A}const lg=8;function rV(e,t,n,o,r,s,i){const a=Q,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=qd(a.heure),{sx:y,sy:b,mx:M,my:x}=qS(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,k=pe(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),C=pe(pe(f,d,Math.min(1,p*1.7)*(1-r*.7)),Rf,c),S=Jt.lueurPortee*m;return{peindre:T=>OS(T,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(T,P)=>{const R=(Math.min(lg-1,Math.floor(Math.max(0,P/n)*lg))+.5)/lg;let F=pe(l,f,R);A>0&&Math.hypot(T-y,P-b)<A&&(F=pe(F,k,E));const I=Math.hypot(T-M,P-x);return c>.01&&Jt.lueur>0&&I<S&&(F=pe(F,Rf,.55*Jt.lueur*c*Math.pow(1-I/S,2))),I<16*m&&(F=C),F},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function sV(e,t,n){if(t<1||n<1)return;const o=Vz(t,n);if(!o)return;const r=Q,s=Z(),{trou:i}=r.etats,a=hM(r.etats),c=a/$t.paliDedale,l=s?0:ES(r.coupAge),f=md(),d=eu(r.heure,r.etats,l,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=eN(n,r.defile,()=>BS(n),s),M=zG()?YG(t,n,()=>rV(o,t,n,l?eu(r.heure,r.etats,0,f):d,c,i,f),s):null,x=SU(e,t,n,r.origine,rz(M?.pouls??0,s));if(x?.couvre){e.save(),TU(e,x,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-It.defi*r.etats.defi),k=t$(w,A),E=M?.peint?ez(e,t,n,x?.sphere??null)??e.createLinearGradient(0,0,0,n):OS(e,o,t,n,d,{lueurs:k,attenue:w},{ef:c,et:i},f),C=u.gcPhase==="retour"?br():null;for(let P=0;P<To.length;P++){const R=To[P];if(C!==null)oV(e,o,P,C,m,g,y,s);else if(!b)El(e,o,P,r.defile*R.vit,pe(m,g,Math.min(1,y*R.prof))),Sl(e,R,t,n,m);else if(!b.parti[P]){const I=pe(m,g,Math.min(1,y*R.prof)),{dec:$,opacite:B}=b,O=Tw();El(e,o,P,$[P],I,0,B[P],null,O),O?nV(e,o,R,m,B[P],O):Sl(e,R,t,n,m,B[P])}const F=pe(m,g,Math.min(1,y*(R.prof+.25)));for(const I of r.vols)I.plan===P&&Hz(e,I,n,F);r.fete&&r.fete.plan===P&&Yz(e,r.fete,pe(m,g,Math.min(1,y*(R.prof+.25)*Mn.encre))),P===0?(ty(e,t,n,k,A,.35),$C(e,k,A,1,m,r.defile,w)):P===1&&ty(e,t,n,k,A,.12)}const S=y/(1-a)*kn.encre;if(WO(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:To.map(P=>Dt(pe(m,g,Math.min(1,S*P.prof)))),image:r.image}),!s){const P=pe(pe(m,g,Math.min(1,y*1.8)),I1,.5*n$(k)),R=b?Tw():null;R?SL()<1&&tV(e,o,P,R):IS(e,t,n,P);const F=pe(m,g,Math.min(1,y/(1-a)*1.8));HO(e,r.couloirs,r.origine.x,r.origine.y,I=>Dt(F,I))}const T=$S(e);if(T&&(e.fillStyle=T,e.fillRect(0,0,t,n)),x){iz(e,s),sz(e,x.sphere,s);const P=qv(u,s);WU(e,t,n,x.sphere,P),RU(e,x,t,n,Dt(g)),HU(e,t,n,x.sphere,P)}if(qG(e,t,n,s),i>.01){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(0,0,0,0)"),P.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}if(l*xs.bords>.005){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(150,30,20,0)"),P.addColorStop(1,`rgba(150,30,20,${(.18*l*xs.bords).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}C!==null&&x&&IU(e,t,n,C,p,m,Rf,s,P=>DU(P,x,t,n)),e.restore()}const Rf=Lt(He),$e={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Tu(){return xF(u.smokeTimer,u.agite,u.penche)}function iV(e){const t=Math.abs(e),{min:n}=$e.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function aV(e){const[t,n]=LF(e);return[t+$e.recul,n*(1-$e.recul/4)]}function cV(e){const t=Tu(),[n,o]=e==="queue"?aV(t.queue):EF[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function _w(e,t,n,o,r){const[s,i]=cV(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function lV(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),_w("queue",o.queue,$e.vie,$e.eventail,n);const r=iV(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=$e.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+($e.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);_w(r.de,o.filPointe,i,a,n)}function tu(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function bM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function US(e){const t=$e.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function NS(e){return 1-bM((tu(e)-US(e))/$e.bascule.fondu)}function QS(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function uV(e){return bM(QS(e))}function fV(){const e=$e.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=US(n);if(tu(n)<o)continue;n.defait=!0;const r=n.large??$e.eventail,s=e.chance*(r/$e.eventail)*(n.dePointe?$e.pointe.bouffees:1);if(Math.random()>=s)continue;const i=xM(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:$e.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/$e.eventail)*Math.max(e.col,jS(n))-i),a:bm*(n.life/n.maxLife)*e.densite,fondu:$e.bascule.fondu*n.maxLife,avance:(tu(n)-o)/$e.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function dV(e){return Math.min(1,(e.debut??$e.bascule.debut)+(e.avance??0)*$e.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function hV(e){return Q.pluie.coups.length?TS(e+(Q.largeur-u.width)/2):0}function pV(){if(Z())return;const e=$e.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?dV(n):tu(n),e.depart),r=hV(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+$e.coup.agite*r)*i*o,n.x-=$e.coup.etire*r*o,n.bulle){const a=bM(QS(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function xM(e){const t=e.large??$e.eventail,n=e.dePointe?$e.pointe.trait:$e.trait;return(n+(t-n)*Math.pow(tu(e),$e.courbe))*jS(e)*(1-$e.bascule.amincit*(1-NS(e)))}function mV(e,t){const n=$e.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function jS(e){const t=$e.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(tu(e),t.depart)*(2*r-1)}function gV(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=xM(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let qt=Rt;function GS(e,t){const n=qt;qt=e;const o=t();return qt=n,o}function Mr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=tv(e),s=nv(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=qt;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,qt=h/n;const p=t();return u.birdX=f,u.birdY=d,qt=h,p}function zS(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return R1(u.birdX,u.birdY,qt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return R1(u.birdX,u.birdY,qt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<(qt+n)*(qt+n)}function VS(){const{birdX:e,birdY:t}=u,n=qt*.7;return[[e,t],[e-qt,t],[e+qt,t],[e,t-qt],[e,t+qt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function vM(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??be,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of VS())if(Xg(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||Xg(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function yV(e){const t=yC(e);for(const[n,o]of VS())if(Xg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function MM(e){return hd(e,u.height).some(([t,n,o,r])=>R1(u.birdX,u.birdY,qt,t,n,o-t,r-n))}function Ow(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<(qt+t)*(qt+t)}function bV(e,t){return R1(u.birdX,u.birdY,qt,e.x-t,(e.y??0)-t,t*2,t*2)}function JS(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??be;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+_e()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+_e()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function xV(){Xi("ramassable");const e=u.width+22;u.relic={x:e,y:JS(e,13),s:13,bob:0,rot:0}}function vV(){Xi("ramassable");const e=u.width+22;u.braise={x:e,y:JS(e,11),s:11,bob:0,rot:0}}const tb={taille:15,pousse:2.4};function MV(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<tb.taille}function wV(e){if(!Mr(e,()=>zS(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Rt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Ts(e),e.vx0=r*tb.pousse,e.vy0=s*tb.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function AV(){if(u.svPhase==="none"){Zx(u)||(u.svTimer--,u.svTimer<=0&&CV());return}u.svT++,u.svPhase==="salve"&&u.svT>=wn.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=wn.repit&&(u.svPhase="none",u.svT=0,fd(u,"sv"))}function CV(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,gc(),km()}function kV(){return u.svPhase==="repit"}function LV(e){return Math.max(wn.intervalleMin,Math.round(e/wn.cadence))}function EV(){return Math.max(wn.mecheMin,HC(io(wn.pres,wn.loin)))}function SV(e){const t=e<wn.carrees,n=t?e/wn.carrees:(e-wn.carrees)/(1-wn.carrees),o=n<wn.gigognes?"gigogne":n<wn.gigognes+wn.muettes?"muette":"simple";return{carree:t,variante:o}}function PV(e,t,n,o,r=wn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function TV(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const Uw={meche:EV,hauteur:(e,t)=>PV(e,TV(),t,u.height-t)};function DV(){Xi("decor");const{carree:e,variante:t}=SV(_e());e?Nh(t,Uw):Uh(t,Uw)}function RV(){u.bouOn=!1,u.bouT=0,u.bouPh=0,NF()}function BV(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=te.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function WS(){wv()&&BV()}function nb(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function FV(e){return GS(te.r,()=>Mr(e,()=>e.t==="gate"?vM(e):MM(e)))}function HS(e){const t=e.w??be,n=z(u.birdX,e.x,e.x+t),o=e.t==="couloir"?hd(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=z(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function wM(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:oB})}function $V(e){const[t,n]=HS(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},rv(Math.atan2(n-u.birdY,t-u.birdX),.75),hf(t,n,Math.sign(t-u.birdX)||1,0,.35)}function IV(e,t){const n=e.w??be,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(Dk(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function YS(e,t){const[n,o]=HS(e),r=t.length;e.t==="couloir"?by(e,t):IV(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(te.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),C5(a.x,a.y??0),C5(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;hf(n,o,s,0,1),rv(Math.atan2(o-u.birdY,n-u.birdX),1),iv(n,o,te.trophMur),wM(te.ptsMur,n,o)}function qV(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Ts(e),e.tnTouche=1,e.vx0=t*te.push,e.vy0=n*te.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*te.r,s=u.birdY+n*te.r,i=!e.bouCompte&&e.bouLife===void 0;rv(Math.atan2(n,t),i?.6:.25),hf(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,iv(r,s,te.trophObjet),wM(te.ptsObjet,r,s))}function _V(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||Ps(t)||Nr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&FV(t)&&$V(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=te.r+nb(t);r>=s||qV(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function OV(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function UV(){const e=_F().length,t=Math.min(te.popRMax,te.popR0+te.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||Ps(o)||Nr(o)||!OV(o))continue;if(o.t==="couloir"||o.t==="gate"){GS(t,()=>Mr(o,()=>o.t==="gate"?vM(o):MM(o)))&&YS(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+nb(o))continue;if(i<t*te.popDetruit){o.dead=!0,hf(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(iv(o.x,o.y??0,te.trophObjet),wM(te.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Ts(o),o.tnTouche=1;const a=1-i/(t+nb(o));o.vx0=r/i*te.push*(.8+.9*a),o.vy0=s/i*te.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,te.popRepit),av(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;hf(u.birdX+Math.cos(r)*te.r,u.birdY+Math.sin(r)*te.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/te.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function NV(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,av(.4)):(u.bouPh+=te.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/te.dur),_V(),u.bouT<=0&&(u.bouOn=!1,UV())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=te.fisDur&&YS(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));UF()}function QV(){u.slowWave=Vt.dur,u.slowGraine=Math.random()}function nu(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function sp(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Vt,a=u.height,c=nu(e/i)*nu((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function XS(e){const{veines:t,veineL:n}=Vt,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function KS(){return Vt.dur-u.slowWave}const jV=new Set(["mote","dislo","bcercle","betoile","batt"]);function ZS(e,t,n,o){return nu((u.width-e)/n)*nu(t/o)}function GV(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||jV.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of _s(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??be),a=ZS(o.x,i,Vt.ecluseAmont,Vt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??be,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=Nw(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=Fa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:Nw(r,i,c)})}return{ecluses:t,cailloux:n}}function Nw(e,t,n){const o=n+Vt.caillouPad;return ZS(e,t,o*Vt.caillouAmont,o*Vt.caillouAval)}function ob(e,t,n,o,r){return e<t?nu(1-(t-e)/o):e>n?nu(1-(e-n)/r):1}function rb(e,t,n){const o=Vt;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*ob(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*ob(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:AM(t,r,n)}}function zV(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Vt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function AM(e,t,n){const o=Vt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-ob(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function e9(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Vt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function VV(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Vt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function JV(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Vt,r=VV(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=KS();let p=f;for(let b=0;b<3;b++)p=f-sp(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+sp(p,l,h),y=rb(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:e9(XS(p),m,h)*AM(l,f+y.y-g,e)})}}function WV(e,t){const{caillouPousse:n,caillouPousseR:o}=Vt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function HV(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=Vt,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=KS();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=XS(g.ligne),b=rb(g.ligne+sp(g.ligne,g.hx,m),g.hx,t),M=zV(h*(l+(f-l)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const k=A>u.width;k&&(A-=u.width,w-=u.width);const C=rb(g.ligne+sp(g.ligne,A,m),A,t).y-g.hy,S=k?C:Math.max(-2,Math.min(Vt.glisse,C));g.y+=S,g.x=w,g.hx=A,g.hy+=S,g.lum=e9(y,g.ph,m)/M.tasse;const T=g.x-u.birdX,P=g.y-u.birdY,R=T*T+P*P;if(e&&R<d&&R>.01){const F=Math.sqrt(R),I=(1-F/r)*s;g.vx+=T/F*I,g.vy+=P/F*I}e&&WV(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=AM(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function YV(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=GV();e&&(JV(t),u.slowWave--),HV(e,t)}const t9=Math.PI/180;function Zo(e,t=0,n=1){return e<t?t:e>n?n:e}function Qw(e){const t=Zo(e);return t*t*(3-2*t)}function Jm(e=et.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=en(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return Zo(1-(o-n)/Math.max(1,r-n))*t.fade}function XV(e){return et.loin*Math.pow(et.pres/et.loin,Zo(e))}function n9(){if(u.apercu)return 0;if(u.tnPhase==="warn")return et.pressent*Math.min(1,u.tnWarn/Ih);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(et.pressent+(1-et.pressent)*Jm())}function o9(e=!1){return e?n9():u.peur.effroi}function KV(e,t,n=!1){const o=o9(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+en()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return r9(e,t,a/l,c/l,o)}function r9(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const U0=["Non","!"],ip=.3,s9=5,i9=3.5,a9=Qx,Sr=3,jw=56,Gw=20;function sb(e,t,n,o){return e*(t+n+o*ip)+Math.max(0,e-1)*2*o*ip}function ZV(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*ip,i:1}),s+=t+n+3*o*ip;return r}function c9(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function zw(e){if(Math.cos(e)<-.9)return!1;const t=a9+c9(e,jw,Gw)+et.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=Sr+jw/2,s=Sr+Gw/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function eJ(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*et.eventail*t9;let c=a;if(!zw(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&zw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function tJ(e=Math.random){const{peur:t}=u;t.effroi+=(n9()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Jm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/XV(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<et.maxi&&eJ(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<et.duree)}}function nJ(e,t,n,o){const r=Zo(e.age/et.duree),s=1+et.grossit*e.p,i=et.corps*s,a=t*s+2*s9,c=i+2*i9,l=1-Math.pow(1-r,3),f=Qw(e.age/5),d=a9+c9(e.a,a,c)*f+et.elan*e.loin*l;return{x:Zo(e.x+Math.cos(e.a)*d,Sr+a/2,n-Sr-a/2),y:Zo(e.y+Math.sin(e.a)*d,Sr+c/2,o-Sr-c/2),l:a,h:c,corps:i,echelle:f*(1+et.rebond*Math.sin(Math.PI*Zo(e.age/11))),rot:e.penche*et.penche*t9*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-Qw((r-.6)/.4))}}function oJ(e){return e<=0?0:e<.34?1:e<.67?2:3}function l9(e,t,n,o){const r=et.corps+2*i9,s=t-18-r<Sr,i=e+12+n>o-Sr;return{x:Zo(i?e-12-n/2:e+12+n/2,Sr+n/2,o-Sr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const rJ=s9;function sJ(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=Zo(r-c-5,0,7);if(l<1.5)return null;const f=a?Zo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:Zo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function Bf(e,t=0,n=1){return e<t?t:e>n?n:e}function ug(e){const t=Bf(e);return t*t*(3-2*t)}function iJ(){return u.injecting||u.dlLock?0:Jm(jt.portee)}function aJ(e){return jt.videLoin*Math.pow(jt.videPres/jt.videLoin,Bf(e))}function cJ(e){return jt.cadLoin*Math.pow(jt.cadPres/jt.cadLoin,Bf(e))}function lJ(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(en()*1.5,r-Qx),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function uJ(){return Math.floor(jt.plafond*u.avale.entree)}function fJ(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=iJ();o>0&&n.entree===0&&(n.entree=u.souffle);const r=uJ(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/aJ(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=jt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/cJ(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<jt.maxi&&(n.charge=Math.max(0,n.charge-1),lJ(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<jt.chute)}function dJ(e){const t=Bf(e.age/jt.chute),n=en()*hn.dessin*.7,o=jt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+jt.tours*2*Math.PI*Math.pow(r,1.2),a=ug(e.age/5)*(1+.3*Math.sin(Math.PI*Bf(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=Qx+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:jt.corps*(1+jt.grossit*e.q),echelle:a*(1-.85*ug((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-ug((t-.82)/.18)}}function u9(e){return`−${e}`}function hJ(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-jt.corps,o),texte:u9(t.perdu)}}function CM(e,t=0,n=1){return e<t?t:e>n?n:e}function f9(){return en()*hn.dessin*1.3}function pJ(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=f9()+eo.plein,o=Math.max(n+1,eo.portee*en());return Math.pow(CM(1-(t-n)/(o-n)),eo.monte)*e.fade}function mJ(e){const t=u.happe;t.age++;const n=pJ(),o=n>t.e,r=o?eo.tension:eo.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-eo.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=CM(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const gJ=-3;function yJ(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-gJ,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),eo.partie)*Math.min(1,y/8);let M=o*eo.longueur*b;if(M>0){const w=Math.max(0,r-s-eo.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*l)*eo.pince*f*b*(.4+.6*CM(M/10));return A-=eo.courbe*M*M/28,a||(A+=eo.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+l*A]}}function bJ(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return yJ({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:f9(),age:o.age,reduit:t})}const xJ=9;function vJ(){u.serieAge=0,Nq()}function MJ(){u.smoke.push({x:u.birdX-xJ,y:u.birdY,vx:-1.6,vy:0,life:Re.vie,maxLife:Re.vie,r0:Re.taille,a:Re.encre,derive:Re.emporte,gonfle:Re.taille*Re.gonfle,porte:!0})}function wJ(){const e=u.serieAge;e<0||(e%R2.ecart===0&&MJ(),u.serieAge=e+1>(R2.bouffees-1)*R2.ecart?-1:e+1)}function AJ(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function CJ(e){const t=(e%fn.cadence+fn.cadence)%fn.cadence/fn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function kJ(e){return 1+fn.ampleur*CJ(e)}const Vw=8;function LJ(e){const t=[];for(const n of[0,fn.anneau*fn.second]){const o=(e-n)/fn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:Vw+(fn.rayon-Vw)*r,encre:fn.encre*(1-AJ(o)),trait:fn.trait*(1-.6*o)})}return t}const EJ=Math.ceil(fn.anneau*(1+fn.second));function d9(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Jw=8;function SJ(e){const t=e/oo.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:Jw+(oo.rayon-Jw)*n,encre:oo.encre*(1-d9(t)),trait:oo.trait*(1-.6*t)}}function PJ(e){return e<0||e>=oo.rentre?null:d9(e/oo.rentre)}function TJ(e){return e>=oo.yeuxApres&&e<oo.yeuxApres+oo.yeux}const DJ=Math.max(oo.anneau,EJ,oo.rentre,oo.yeuxApres+oo.yeux);function fg(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function h9(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=k1;if(e<t){const g=fg(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*fg(h),a:f*(h<d?1:1-fg((h-d)/(1-d)))}}function RJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function BJ(){if(RJ())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Vc=[];function FJ(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function p9(){const e=u.coeursPerdus;for(;Vc.length>e.length;)Vc.shift()?.remove();for(;Vc.length<e.length;)Vc.push(FJ());e.forEach((t,n)=>{const o=h9(t.age),r=Vc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function $J(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>k1.elan&&(t.glisse+=k1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>h9(t.age)!==null)}(Vc.length||u.coeursPerdus.length)&&p9()}function kM(){u.coeursPerdus=[],p9(),D$()}const IJ=8;function m9(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>IJ,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let k=Math.max(0,Math.floor(m-x));k<=Math.min(t-1,Math.ceil(m+x));k++){const E=w*t+k;(k-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),k=g-Math.floor(A/2);for(let E=Math.max(0,k);E<Math.min(n,k+A);E++)for(let C=Math.max(0,w);C<Math.min(t,w+x);C++){const S=E*t+C;c(S)&&(a[S]=y,b.push(S))}}l.push(b),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const C of h){const S=C%t,T=Math.floor(C/t);m+=S,g+=T,S<y&&(y=S),T<b&&(b=T),S>M&&(M=S),T>x&&(x=T)}const A=h.length||1,w=m/A+.5,k=g/A+.5;let E=0;for(const C of h){const S=Math.hypot(C%t+.5-w,Math.floor(C/t)+.5-k);S>E&&(E=S)}return{pixels:h,cx:w,cy:k,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function qJ(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const _J=2;function g9(e,t=1024){const n=_J,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function OJ(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function ib(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(OJ(e,t,n,o,r)),i.putImageData(a,0,0),s}function y9(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Xh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function UJ(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Xe.lancer*(1-Math.exp(-r/Xe.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=Xh(1-o/Xe.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(Xh(o/.14),Xh((1-o)/.45))}}function b9(e){return e*Xe.ecart}function NJ(e){return b9(Math.max(0,e-1))+Xe.effrite+Xe.vie[1]}const QJ={cote:40,haut:220,bas:20};function dg(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const ap=new Set;function jJ(){for(const e of ap)e.boucle.stop(),e.cv.remove();ap.clear()}function GJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function x9(e,t,n){if(GJ())return!1;const o=ME(e,QJ);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let T=0;T<c.length;T++)f.push(l[T]*i+c[T]);const{morceaux:d}=m9(a,i,o.ch,f,{forme:"rond",petite:Xe.petite*s,grande:Xe.grande*s},Math.random),h=y9(a,i,f,o);if(!h||!d.length)return!1;const p=g9(d),m=ib(a,i,d,p);if(!m)return!1;const g=[];d.forEach((T,P)=>{const R=T.cx/s,F=T.cy/s,I=qJ(T.cy,o.lignes),$=o.lignes[I],B=$?($.haut+$.bas)/2/s:F,O=(o.gauche+o.droite)/2/s,U=Math.atan2(F-B,R-O)+(Math.random()-.5)*.8,J=Xe.eclat[0]+Math.random()*(Xe.eclat[1]-Xe.eclat[0]),V=Math.max(1.2,2*T.rayon/s),Y=Xh((V-Xe.petite)/Math.max(.5,Xe.grande-Xe.petite));g.push({b:{x:R,y:F,d:V,depart:b9(I)+Math.random()*Xe.effrite,vie:Xe.vie[0]+Math.random()*(Xe.vie[1]-Xe.vie[0]),ex:Math.cos(U)*J,ey:Math.sin(U)*J,vitesse:Xe.montee*(.7+.6*Y)*(.85+.3*Math.random()),balance:Xe.balance*(.5+.5*Y)*(.7+.6*Math.random()),rythme:Xe.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:T,place:p.places[P]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=T=>T.pixels.length<s*s,b=Cn(dg("--muted"),Xe.cerne.gris),M=Cn(dg("--bad"),Xe.cerne.faux),x=dg("--surface"),A=Cn(x,Xe.reflet),w=Cn(x,0),k=NJ(o.lignes.length);let E=0;const C=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:T,m:P,place:R,faux:F}of g){const I=UJ(T,E);if(!I)continue;const $=T.d*I.s/2;if(I.encre>0){r.globalAlpha=I.encre;const J=P.x1-P.x0+1,V=P.y1-P.y0+1,Y=J/s*I.s,ne=V/s*I.s;r.drawImage(m,R.x,R.y,J,V,I.x+(P.x0/s-T.x)*I.s,I.y+(P.y0/s-T.y)*I.s,Y,ne)}if(y(P)||I.cerne<=0)continue;r.globalAlpha=.9*I.cerne;const B=I.x-.36*$,O=I.y-.4*$,U=r.createRadialGradient(B,O,0,B,O,$*.6);U.addColorStop(0,A),U.addColorStop(.6,A),U.addColorStop(1,w),r.fillStyle=U,r.beginPath(),r.arc(I.x,I.y,$,0,Math.PI*2),r.fill(),r.strokeStyle=F?M:b,r.lineWidth=.75,r.beginPath(),r.arc(I.x,I.y,Math.max(.1,$-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},S={boucle:null,cv:o.cv};return S.boucle=Zi({step(){E+=1e3/uo;for(const T of g)T.parti||E<T.b.depart||(T.parti=!0,h.retirer(T.m));return E<k?!0:(S.boucle.stop(),S.cv.remove(),ap.delete(S),!1)},draw:C}),wE(o,n),C(),ap.add(S),S.boucle.start(),!0}let Ae=null,v9=null,Wm=0,li=0,Hm=!1,cp=1,ab=[],Kh=0;const M9=560,w9=320,zJ=M9+w9,A9=1e3;function Ff(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function VJ(e,t){S9(),Wm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();v9=o,Ae=document.createElement("div"),Ae.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Ql(t),s.style.setProperty("--mult-l",`${HJ(t)}ch`),Ae.append(r,s),Ae.classList.add("descente"),t>1&&Ae.classList.add("withmult","porte");const i=Ae;setTimeout(()=>i.classList.remove("descente"),A1.descente+100),document.body.appendChild(Ae);const a=Ae.getBoundingClientRect().width;Ff(Ae,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function JJ(){return Ae}function C9(e,t){Ae&&(Ae.classList.add("en-paire"),Ff(Ae,e,t))}function WJ(e){if(!Ae)return;const t=e.getBoundingClientRect();t.width>0&&C9(t.left+t.width/2,t.top)}function HJ(e){return Math.max(Ql(Math.max(1,e)).length,...Ik.map(t=>Ql(t).length))}function YJ(e){if(!Ae)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Ae.offsetWidth,Ff(Ae,n.left+n.width/2,n.top)}function XJ(){return v9}function KJ(){Ae?.classList.add("withmult")}function k9(e){if(Hm){cp=e;return}const t=Ae,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Ql(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Ym()&&(n.offsetWidth,n.classList.add("saut"))}const L9=840;function Ym(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function ZJ(e){LM(),Ae&&(Hm=!0,ab=[setTimeout(()=>EM(e,!0),A1.descente+A1.lecture)])}function LM(){for(const e of ab)clearTimeout(e);ab=[],Hm=!1,cp=1}function eW(e){E9(e),LM();const t=Ae,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(EM(e),!0)}function EM(e,t=!1){const n=Ae,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Kh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Ae!==n||r!==Kh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Hm=!1;const f=cp;cp=1,f>1&&k9(f)};if(Ym()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(Ae!==n||r!==Kh)return;const f=Math.min(1,(performance.now()-c)/L9),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function tW(){Ae?.classList.add("acquis")}function E9(e){Wm=Math.max(0,Math.floor(e))}const nW=620;function oW(e){const t=Ae,n=t?.querySelector("b");if(!t||!n)return;const o=S8(Wm,e),r=parseInt(n.textContent??"",10)||0;if(li&&cancelAnimationFrame(li),li=0,Ym()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),Ww(n,{nombre:5,retard:80,teinte:"faux"}),Ww(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Ae!==t)return;const a=Math.min(1,(performance.now()-s)/nW),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),li=a<1?requestAnimationFrame(i):0};li=requestAnimationFrame(i)}function rW(e){const t=Ae?.querySelector("b");t&&(t.textContent=String(e))}const Jn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function Ww(e,t={}){if(Ym())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Jn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Jn.min+Math.pow(Math.random(),1.6)*(Jn.max-Jn.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Jn.eclatMin+Math.random()*(Jn.eclatMax-Jn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Jn.monteeMin+Math.random()*(Jn.monteeMax-Jn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Jn.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Jn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+Jn.etalement+50)}}function sW(){if(!Ae)return;const e=Ae;Ae=null,x9(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},A9)}function S9(){li&&cancelAnimationFrame(li),li=0,LM(),Kh++,Wm=0,Ae&&(Ae.remove(),Ae=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function iW(e){if(!Ae){e();return}const t=Ae;Ae=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,Ff(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,Ff(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},w9)},M9)}const dt={setMult:k9,start:VJ,toEl:YJ,origine:XJ,showMult:KJ,porterFerveur:ZJ,valider:eW,fondre:EM,miser:E9,entamer:oW,acquire:tW,setValue:rW,bloc:JJ,placer:C9,suivre:WJ,evaporate:sW,kill:S9,home:iW};function P9(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function Hw(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const T9=e=>Math.min(5,Math.max(1,e));function D9(e){return ad(Math.round(T9(e.p)))}function R9(e){return e.mode==="ressort"?e.cible:D9(e)}function aW(e,t,n){e.v=t,e.cible=ad(Math.round(T9(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function cW(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Xm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const Yw=4;function lW(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/Yw;for(let i=0;i<Yw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Xm(e,e.cible),!1):!0}function uW(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const fW=1/60;let Ve=P9(),cb=null,N0=!1,$f=!1,lb=1,Km=0,ub=[],B9=()=>{},al=null,hg=0,Xw=0,Rc=1,Ws=[],Pr=0;function SM(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const PM=()=>Km*at.repere,Q0=()=>at.ecart;function dW(e){ae(e),ub=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),ub.push({el:n,u:t})}}function hW(){const e=D("tiLuCorps");e&&!SM()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(at.vibre)}catch{}}function F9(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=I0(e)),n&&(n.textContent=Ql(yf(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${I0(e)}, mise ${Ql(yf(e))}`)}function If(){const e=PM();for(const n of ub){const o=uW(n.u,Ve.p,at.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/at.fondu),i=e-o.y*Q0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=D9(Ve);t!==lb&&(lb=t,F9(t),hW(),B9(t))}function Zh(){cb??=Zi({step:()=>lW(Ve,fW,at.raideur,at.amorti),draw:If}),cb.start()}function fb(e){if(aW(Ve,e,at.elan),SM()){Xm(Ve,Ve.cible),If();return}Zh()}function pW(e,t){const n=e-t.getBoundingClientRect().top,o=at.rayon,r=Math.max(-1,Math.min(1,(PM()-n)/(o*Q0())));return ad(Math.round(Math.min(5,Math.max(1,Ve.p+o*Math.asin(r)))))}function mW(e){e.addEventListener("pointerdown",n=>{if(!(!N0||$f)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}al=n.pointerId,Ve.mode="tire",Ve.v=0,Rc=Ve.p,hg=Xw=n.clientY,Ws=[{t:n.timeStamp,y:n.clientY}],Zh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==al||Ve.mode!=="tire")return;const o=n.clientY-hg;for(hg=n.clientY,Rc+=o*at.sensibilite/Q0(),Ve.p=Hw(Rc,at.elastique),Ws.push({t:n.timeStamp,y:n.clientY});Ws.length>2&&n.timeStamp-(Ws[0]?.t??0)>100;)Ws.shift()});const t=n=>{if(n.pointerId!==al||(al=null,Ve.mode!=="tire"))return;if(Math.abs(n.clientY-Xw)<4){cW(Ve,pW(n.clientY,e)),SM()?(Xm(Ve,Ve.cible),If()):Zh();return}const o=Ws[0],r=Ws[Ws.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),fb(s*at.sensibilite/Q0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{N0&&(Km=e.clientHeight,$9(),If())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!N0||$f)return;Ve.mode!=="tire"&&(Rc=Ve.p),Ve.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;Rc-=o*at.molette/Q0(),Ve.p=Hw(Rc,at.elastique),Zh(),Pr&&clearTimeout(Pr),Pr=setTimeout(()=>{Pr=0,fb(0)},130)},{passive:!1})}let Kw=!1;function $9(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${at.largeur}px`),t("--repere",`${PM()}px`),t("--lu-echelle",String(at.badge)),t("--cran-echelle",String(at.cranEchelle)),t("--cran-ms",`${at.cranMs}ms`),t("--jouer-d",`${at.bouton}px`),t("--jouer-y",`${Km*at.boutonHaut}px`),t("--jouer-bord",`${at.boutonBord}px`)}function gW(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(Kw||(Kw=!0,mW(t)),B9=e,Km=t.clientHeight,$9(),dW(n),Ve=P9(1),lb=1,$f=!1,N0=!0,F9(1),If(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function yW(){Pr&&(clearTimeout(Pr),Pr=0),Ve.mode==="tire"&&fb(0),$f=!0,al=null;const e=R9(Ve);return D("tiRoulette")?.classList.add("valide"),e}function bW(){return R9(Ve)}function xW(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function I9(){N0=!1,$f=!1,al=null,Pr&&clearTimeout(Pr),Pr=0,cb?.stop(),Xm(Ve,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=so.vitrail,Ue=uB,Vi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Qo=(e,[t,n])=>Vi((e-t)/(n-t)),ir=e=>{const t=Vi(e);return t*t*(3-2*t)},lp=e=>{const t=Vi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},db=e=>1-(1-Vi(e))**3;function pg(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function vW(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Vi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const Pa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function MW(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const Zw=(1+Math.sqrt(5))/2,wW=(()=>{const e=[];for(const t of[-1,1])for(const n of[-Zw,Zw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Di=e=>wW[e],TM=(()=>{const e=(r,s)=>{const i=Di(r),a=Di(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function q9(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Jc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Jo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ls=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],up=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],_9=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],j0=e=>ls(e,1/(Math.hypot(...e)||1));function eA(e,t,n,o){const r=Jc(e,t),s=Math.cos(o),i=Math.sin(o);return Jo(t,Jo(Jo(ls(r,s),ls(_9(n,r),i)),ls(n,up(n,r)*(1-s))))}function hb(e,t){const[n,o,r]=TM[e],s=[Di(n),Di(o),Di(r)].map(c=>q9(c,t.a)),i=j0(Jo(Jo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function AW(e,t,n,o,r,s){const i=Ue.petale,[a,c,l]=TM[e],[f,d,h]=[Di(a),Di(c),Di(l)].map(U=>q9(U,t.a)),p=(U,J)=>{const V=ls(Jo(U,J),.5);return ls(V,1+(1/Math.hypot(...V)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=U=>[t.cx+U[0]*t.r*t.sx,t.cy+U[1]*t.r*t.sy],M=(U,J,V)=>{const Y=j0(_9(Jc(J,U),Jc(V,U)));return up(Y,Jo(Jo(U,J),V))<0?ls(Y,-1):Y},x=Math.floor(Pa(e+.5)*3)%3,[A,w,k]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=j0(Jc(w,A)),C=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*Pa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*Pa(e+.8)));let S=i.angle*o+C;Math.hypot(...eA(k,A,E,.1))<Math.hypot(...k)&&(S=-S);const T=U=>{const J=Jc(U,A),V=Jc(J,ls(E,up(J,E)));return eA(Jo(U,ls(V,i.pointe*s+i.effile*o)),A,E,S)},[P,R,F,I,$,B]=[f,d,h,m,g,y].map(T),O=(U,J,V)=>({pts:[b(U),b(J),b(V)],n:M(U,J,V)});return{faces:[O(P,I,B),O(I,R,$),O(B,$,F),O(I,$,B)],bord:[P,I,R,$,F,B].map(b),bord0:[f,m,d,g,h,y].map(b),n:j0(Jo(Jo(f,d),h))}}function O9(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function tA(e){return 1-(1-ir(Qo(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function Du(e,t){const n=tA(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*lp(Qo(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*tA(r)}}function nA(e,t){if(t<0||t>=fe.casse)return null;const n=Du(e,t);return{x:n.cx,y:n.cy,r:n.r}}function oA(e,t){const n=Du(e,t);return[n.cx,n.cy]}const Zm=e=>e-fe.pose[0];function pb(e){const t=Zm(e);if(t<=0)return 0;const n=e-(fe.casse-2*Ue.souffle.periode);return ir(t/Ue.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Ue.souffle.periode))}function CW(e,t){const n=Zm(t),o=n<=0?0:ir(n/Ue.murmure.entree);let r=0,s=0,i=0;for(const a of Ue.murmure.vagues){const c=a.tour*n+a.ph,l=j0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=up(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Ue.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function kW(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function LW(e,t){const n=C1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function EW(e,t){const n=fe.escortes,[o,r]=e.p0,s=LW(n,t),i={...Du(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const l=hb(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return TM.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*l/(n-1),col:s[l]}))}function U9(e,t,n,o){const r=Zm(o),s=ir((o-t.arrivee)/12),i=.42+.58*lp(Qo(o,fe.ferme)),a=db((o-t.arrivee)/Ue.nait),c=(Ue.petale.min+(1-Ue.petale.min)*pb(o))*s,l=AW(t.f,n,s,c,r,s),f=l.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=CW(l.n,o),m=1+(Ue.souffle.ampl*pb(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Ue.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Ue.retrait*i*a+p*s*n.r*n.sy];if(e){const y=ir(r/Ue.chaos.entree)*s;l.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*Pa(A))+6.28*Pa(A+.3))+.4*Math.sin(r*(.11+.05*Pa(A+.7))+6.28*Pa(A+.9)),k=Math.max(0,w-Ue.chaos.seuil)/(1-Ue.chaos.seuil)*y*Ue.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let C=E[0]-f[0],S=E[1]-f[1];(M===3||Math.hypot(C,S)<.5)&&(C=f[0]-n.cx,S=f[1]-n.cy);const T=Math.hypot(C,S)||1,P=C/T*k,R=S/T*k;(x?e.dos:e.devant).push({pts:b.pts.flatMap(F=>{const I=g(F);return[I[0]+P,I[1]+R]}),col:t.col,a:Vi(2*a),dos:x})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function SW(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=Du(t,n);for(const s of e.escortes)n>=s.arrivee&&U9(o,s,r,n);return o}function PW(e,t,n){const o=fe.casse-1,r=Du(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=U9(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function TW(e){const t=Ue.feuille;e.t++;const n=ir(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Ue.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function N9(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function DW(e,t){const n=Ue.rond;e.touche&&(e.x-=e.vent*ir(e.t/45));const o=N9(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],k=o[(A+1)%r];o.push([(w[0]+k[0])/2,(w[1]+k[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*l+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function RW(e,t,n,o){const r=Zm(n);if(n>=fe.casse||r<=10)return;const s=Ue.miette,i=n-(fe.casse-2*Ue.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Ue.souffle.periode===Ue.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=Du(t,n),l=1+Ue.souffle.ampl*pb(n),f=e.escortes.filter(d=>n>=d.arrivee&&hb(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=hb(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function BW(e,t,n,o,r){Number.isFinite(o)&&RW(e,n,o,r),o===fe.casse&&e.escortes.length&&PW(e,n,r);for(const i of e.feuilles)TW(i),e.rond&&DW(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Ue.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function FW(e,t){const n=[];for(const o of e.feuilles){const r=N9(o).flat(),s=vW(o.teinte,o.col,ir(o.t/20));n.push({pts:r,col:s,a:Vi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:MW(o.x,o.y,o.s,o.rot),col:o.col,a:Vi((t.hauteur-6-o.y)/40)});return n}function $W(e,t,n,o){const r=O9(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=oA(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*Qo(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Qo(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=lp(Qo(t,fe.elan));s.th=n.th+pg(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let k=w;if(t>=fe.touche[0]){const E=db(Qo(t+1,fe.touche));k=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*ir(Qo(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:k,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=oA(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[l[0],l[1]+Ue.pese/2*f*f],p=b=>r.thTouche+pg(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=l[0],m.cy=l[1]+Ue.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),k=Math.exp(-b/14);let E=c+k*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const C=lp(Qo(t,fe.raccord));E+=(c-E)*C;const S=a+A*(1-C);m.cx=i[0]+S*Math.sin(E),m.cy=i[1]+S*Math.cos(E);const T=Math.PI/2-E;m.th=T+pg(T,p(f))*.65**b;const P=A*(1-C)/x;m.sx=1+.1*Math.max(0,P)-.05*Math.max(0,-P),m.sy=1-.06*Math.max(0,P)+.04*Math.max(0,-P)}const g={...o.q};if(t<fe.lance[1]){const b=db(Qo(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=ir(Qo(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-ir(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const qf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ft=(e,t,n)=>e+(t-e)*n,xt=e=>{const t=qf(e);return t*t*(3-2*t)},Pt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),cl=(e,t,n=10)=>e<=0||e>=t?0:Math.min(xt(e/n),xt((t-e)/n)),rA=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,IW=e=>Math.min(rA((e%197+197)%197),rA((e%431+431)%431-14)),e2=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function Q9(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function j9(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function sA(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Xu=3,Ku=20,fp=3.5,qW=so.debut,_W=so.arrivee,Bs=so.vitrail.debut,_f=Bs+so.vitrail.duree,OW=128,G9=e=>e>=_f?e-(_f-OW):e,DM=e=>e>=Bs&&e<_f;function t2(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function zo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:fp,ext:1,extTours:1,ondule:0,ph:0,...t}}function ei(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function Of(e,t){if(DM(t))return $W(e,t-Bs,Of(e,Bs-1),Of(e,_f));const n=G9(t),o=t2(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Pt(f,0,10);return ei(o,s,d,ft(24,i,xt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=zo(s,{tours:2.5,R:2.6-.5*Pt(f,0,12)}),o.peur=.3*(1-xt(f/30)),o.reg=e2(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=cl(f,20,6);return ei(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-xt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=zo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=xt(f/14);return ei(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=zo(s,{tours:ft(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*xt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=xt((f-9)/5);return o.q={...zo([ft(h[0],s[0],p),ft(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}ei(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=zo(s,{tours:1.5,extTours:xt(f/6),R:2.4}),o.peur=ft(.9,.2,xt(f/22)),o.reg=[0,-1],o.oG=1-.95*Pt(f,26,33),o.oD=1-.95*Pt(f,29,36),o}if(n<266+Xu*Ku){const f=n-266,d=Math.floor(f/Ku),h=f%Ku/Ku,p=d%2?1:-1,m=c-4,g=(m-i)/Xu,y=(fp-1.5)/Xu,b=xt(h/.6),M=m-g*(d+b);ei(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Pt(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=zo(s,{tours:1.5+y*(d+b),R:ft(2.4,2.1,(d+b)/Xu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+Xu*Ku);return ei(o,s,0,i),o.sx=1+.04*Pt(l,0,6)-.05*Pt(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Pt(l,1,14),o.q=zo(s),o.reg=[0,0],o}function UW(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=sA(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:qW,v:0,pose:t2(),fumee:[],rnd:o,vitrail:kW(),chemin:null,rndVerre:sA(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=ll(r),r}function NW(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<so.suitGeste?e.geste:e.geo.centre}function QW(e){let t=0;for(const n of e.inclins)t+=n.a*cl(e.v-n.v0,n.d,10);return t}function z9(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function jW(e){const t=t2(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=IW(n),t.reg=e.regard,e.reduit)return ei(t,r,0,o.tige),t.q=zo(r,{tours:fp}),t.rieur=e.content||e.reactions.some(g=>GW(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=QW(e),c=o.tige,l=2.1,f=fp,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Pt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=xt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-xt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Pt(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*qf(y/2)),c+=2*Pt(y,0,8),t.peur=Math.max(t.peur,.75*qf(y/2)*(1-xt((y-4)/18))),l-=.3*Pt(y,2,22);const b=cl(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,ft(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*cl(M,50,8),t.douteY=2*xt(M/12))}else if(g.type==="penche"&&y<80){const b=cl(y,76,16);a+=.22*b;const M=Pt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Pt(y,34,42)+Pt(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*cl(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Pt(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Pt(y,34,52)+Pt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=xt(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=ft(l,1.8,m),f+=.8*m,t.sx=ft(t.sx,.965,m),t.sy=ft(t.sy,1.02,m),t.oG=ft(t.oG,.72,m),t.oD=ft(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<z9(g.type))&&(t.rieur=1),ei(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=zo(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function GW(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function zW(e){const t=t2(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=xt(n/8);return t.cx=ft(r.cx,i[0],a),t.cy=ft(r.cy,i[1],a),t.th=ft(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=zo(s)),t.reg=e2(o[0]-t.cx,o[1]-t.cy),t}if(n<so.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=xt((n-8)/48),f=Q9(i,a,c,o,l),d=j9(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=ft(ft(Math.PI/2,h,xt((n-8)/10)),0,xt((l-.75)/.25));const p=Pt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-xt((n-10)/16);return s&&m>0&&(t.q=zo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function ll(e){if(e.mode==="arrivee"){const t=Of(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?zW(e):jW(e)}function Ri(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const mb=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Oa(e,t=.3){return(e.rnd()-.5)*2*t}function e1(e,t,n,o){Ri(e,[t.cx+Oa(e,3),t.cy+12],n+Oa(e),o+Oa(e),{vie:20,r0:2.2,a:.32})}function iA(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();Ri(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function VW(e,t){if(e.t<Bs&&e.t%3===0){const o=mb(t);Ri(e,[o[0],o[1]+Oa(e,1.5)],-.5,0)}if(DM(e.t))return;const n=G9(e.t);n===150&&Ri(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&e1(e,t,0,1.3),(n===328||n===332||n===336)&&Ri(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function JW(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?e1(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?iA(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?e1(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&e1(e,t,.2,1),o===76&&iA(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&Ri(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function WW(e,t){const n=e.retourU;if(n>=9&&n<13&&Ri(e,mb(t),-1.3*Math.cos(t.th)+Oa(e),-1.3*Math.sin(t.th)+Oa(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=mb(t);Ri(e,[o[0],o[1]+Oa(e,1.5)],-.6,0)}}function aA(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Bs:1/0;if(t===0&&!e.vitrail.choisi){const n=Of(e.geo,Bs-1),o=Of(e.geo,_f);e.chemin=O9(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=EW(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||BW(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function HW(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<z9(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=NW(e),o=e.pose,r=n==="joueur"?[0,0]:e2(n[0]-o.cx,n[1]-o.cy);e.regard=[ft(e.regard[0],r[0],.3),ft(e.regard[1],r[1],.3)]}function YW(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Bs;if(t<so.vitrail.ferme[1])return null;const n=nA(e.chemin,t);if(!n)return null;const o=nA(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function XW(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&aA(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=_W?(e.mode="vie",e.regard=[0,0],e.pose=ll(e)):(e.pose=ll(e),VW(e,e.pose)),aA(e)):e.mode==="vie"?(HW(e),e.pose=ll(e),JW(e,e.pose)):(e.retourU++,e.retourU>=so.retour&&(e.mode="fini"),e.pose=ll(e),e.mode==="retour"&&WW(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,V9(e)):e.attente--))}function V9(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=ll(e)}function KW(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function J9(e,t){e.geste=t,e.gesteDepuis=e.v}function ZW(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-so.retour-1;o<0?V9(e):e.attente=o}function eH(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=He,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=He,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=He,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function tH(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=W,xm(e,t.queue),e.fill(),eH(e,t),e.restore()}function nH(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=Q9(i,l,f,a,x),w=j9(i,l,f,a,Math.min(.999,Math.max(.001,x))),k=e2(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+k[0]*E,y:A[1]+k[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=qf(1-(c-13)/60,.55,1),y=M=>d[M].helice?ft(1.3,2.4,qf((m-1-M)/10)):ft(3,2.4,M/h)*ft(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],k=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(k.x,k.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),W)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Qr().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=W,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),W)}}function oH(e,t){e.fillStyle=nt;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function rH(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=W,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function mg(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=vv(t.col),e.fill(),e.globalAlpha=1}}function sH(e,t){const n=t.pose;oH(e,t);const o=t.mode==="arrivee"&&DM(t.t)&&t.chemin?SW(t.vitrail,t.chemin,t.t-Bs):null;if(o)for(const r of o.dos)mg(e,r);if(nH(e,n,t.geo.K0[1]),tH(e,n),rH(e,n),o)for(const r of o.devant)mg(e,r,q8.devant);for(const r of FW(t.vitrail,t.geo))mg(e,r)}const bi=16,iH=30,W9=e=>Math.max(bi,Math.min(iH,Math.floor(e)));let on=null,St=null,xi=null,gb=null,yb=[0,0];function aH(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Od(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function H9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function cH(){const e=Od();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function Y9(e,t){const n=Od();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function X9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?Y9(t.left+t.width/2,t.top+t.height/2):null}function dp(e){if(!on||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=Y9(e.clientX,e.clientY);t&&J9(on,t)}function K9(){if(!on)return;const e=X9(document.activeElement);e&&J9(on,e)}function lH(e){on&&KW(on,e.signal,X9(e.cible))}function uH(e){if(!St||!xi)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=W9(e.top),o=Math.round(e.width+2*bi),r=Math.round(e.height+bi+n),s=`${e.left-bi}px`,i=`${e.top-n}px`;St.style.left!==s&&(St.style.left=s),St.style.top!==i&&(St.style.top=i),(St.width!==Math.round(o*t)||St.height!==Math.round(r*t))&&(St.width=Math.round(o*t),St.height=Math.round(r*t),St.style.width=`${o}px`,St.style.height=`${r}px`),xi.setTransform(t,0,0,t,t*bi,t*n)}function fH(){const e=on;if(!e)return;const t=Od();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){Ru();return}if(xi&&St){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};uH(n);const o=W9(n.top);xi.clearRect(-bi,-o,n.width+2*bi,n.height+bi+o),sH(xi,e),xv(xi)}}function dH(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Od(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const Z9=Zi({step(){on&&(on.vitrail.rond=on.vitrail.feuilles.length?dH():null,XW(on))},draw:fH});function hH(){const e=on?YW(on):null;return e?{...e,x:e.x-yb[0],y:e.y-yb[1]}:null}function pH(e,t){Ru();const[n,o]=H9();yb=[n,o];const{w:r,h:s}=cH(),i=Lu()?so.coinTel:so.coin,a=Od()?.r.top??125;on=UW({F:[e+n,t+o],K0:[i,.75],tige:so.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:aH()}),u.spectateur=!0,St=document.createElement("canvas"),St.className="zspectateur",St.setAttribute("aria-hidden","true"),document.body.appendChild(St),xi=St.getContext("2d"),gb=K.ecouter(lH),document.addEventListener("pointerdown",dp,{capture:!0,passive:!0}),document.addEventListener("pointermove",dp,{capture:!0,passive:!0}),document.addEventListener("keydown",K9,{capture:!0}),Z9.start()}function mH(e,t,n){if(!on)return;if(!(n>0)){Ru();return}const[o,r]=H9();ZW(on,[e+o,t+r],n/1e3*60)}function Ru(){Z9.stop(),gb?.(),gb=null,document.removeEventListener("pointerdown",dp,{capture:!0}),document.removeEventListener("pointermove",dp,{capture:!0}),document.removeEventListener("keydown",K9,{capture:!0}),St?.remove(),St=null,xi=null,on=null,u.spectateur=!1}const un=lB;function cA(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const gg=e=>Math.abs(e)<.001?0:e;function yg(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=gg(t.bx*un.amorti),t.by=gg(t.by*un.amorti),t.bs=gg(t.bs*un.amorti))}function gH(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=un.amorti,n.by*=un.amorti,n.bs*=un.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function yH(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*un.biais*Math.abs(m)*i,f+=h*g*un.biais*Math.abs(m)*i,[l,f]}function bH(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<un.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+un.epaisseur+o.s*.5;if(a>=c+un.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=yH(d,h,l,f,a,c),g=cA(o);g.bx+=p*un.prise,g.by+=m*un.prise,g.bs+=z((p*-f+m*l)*un.prise*un.tour*.02,-.08,.08)}if(a<c){const p=Math.min(un.sortieMax,c-a);if(r!==null){const m=cA(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const Uf=e=>{const t=z(e,0,1);return t*t*(3-2*t)},bb=e=>1-(1-z(e,0,1))**3;function xH(e,t){const n=z(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const eP=2.5*gn.depassement;function vH(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(gn.etalement*z(o,0,1))}function MH(e){const t=gn.elan*gn.trajet/(3+eP),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function wH(e,t,n){const o=e.arc;if(!o)return;const r=z(t/gn.trajet,0,1),s=xH(r,eP),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*bb(r);const l=o.r0+(e.spin??.08)*gn.trajet*.6*bb(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*Uf((r-.6)/.4)}function tP(e){return 1-Uf(e/gn.trajet)}function xb(e){const t=(e+3)/gn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:gn.tache*bb(t),pigment:gn.pigment*.32*(1-Uf(t*.9-.1)),eclat:1-Uf(t*1.5)}}const nP=e=>e+gn.diffusion;function AH(e,t){const n=gn.diffusion*.35;return Uf((e-(t-n))/n)}function CH(e){const t=e/gn.bondPas;return t<=0||t>=1?1:1+gn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Bn=[],va=null,G0=null;function kH(){const e=new URLSearchParams(location.search).get("defi");return $l.find(t=>t===e)??null}function yce(e){G0=e}function oP(){Bn=[],va=null,G0=kH()}function LH(){Xi("sac"),Bn=Kt($l);const e=Bn[Bn.length-1];if(Bn.length>1&&e===va){const t=_e()*(Bn.length-1)|0;Bn[Bn.length-1]=Bn[t],Bn[t]=e}}function EH(){return Bn.length||LH(),G0?(va=G0,G0=null,Bn=Bn.filter(e=>e!==va),va):(va=Bn.pop(),va)}const vb={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let mo=null,_n=null,Kn=null,Hn=null,Ho=null,sn=null;const rP=1.2,sP=1.4;let hp=2.4,Mb=0,iP=0,wb=!1,aP={x:0,y:0};function SH(){_n=null}function PH(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function t1(e,t){return`${_8} ${e}px ${t}`}function Ab(e){try{e.letterSpacing=O8}catch{}}function TH(e,t,n,o){try{const r=PH(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,eB));Ab(i),i.font=t1(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*tB);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=t1(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Ab(i),i.font=t1(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function cP(){return C1[Math.random()*C1.length|0]}function DH(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,aP={x:e.x,y:e.y},u.shards=[])}function RH(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of hd(o,e))t.push([r,a,c,o.w??be]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??be]),t.push([r,s+i/2,s+a,o.w??be])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:cP()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function BH(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:z(m,c,n-c),y:z(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??cP()})}}function FH(){if(!mo)return;const e=z(u.shards.length,170,460),t=TH(u.injName,mo.w,mo.h,e);if(!t||!t.points.length){u.shards=[];return}hp=Math.max(1.6,t.step*.68),_n={cx:mo.cx,cy:mo.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{Kn=document.createElement("canvas"),Kn.width=Math.round(t.pw*rP*n),Kn.height=Math.round(t.ph*sP*n),Hn=Kn.getContext("2d"),Ho=document.createElement("canvas"),Ho.width=Kn.width,Ho.height=Kn.height,sn=Ho.getContext("2d")}catch{Kn=null,Hn=null,Ho=null,sn=null}BH(u.shards,t.points.length,u.width,u.height,aP);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=mo.cx+m[0],p.ty=mo.cy+m[1],p.keep=!0,p.cf=p.col??W,p.depart=vH(m[0],c,Math.random()),p.pose=p.depart+gn.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-mo.cy,d.x-mo.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}Mb=l.reduce((f,d)=>Math.max(f,d.pose??0),0),wb=hP(),iP=nP(Mb)+(wb?0:gn.bondPas)}const bg=new Map;function lA(e,t){const n=`${e}${t?"+":""}`;if(bg.has(n))return bg.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return bg.set(n,o),o}function lP(e,t,n,o){Ab(e),e.font=t1(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=W,e.fillText(t.txt,n,o)}function $H(e){if(_n){if(u.injPhase==="mot"){IH(e,_n);return}u.injPhase==="tirage"&&(e.save(),lP(e,_n,_n.cx,_n.cy),e.restore())}}function IH(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=xb(n-h.pose);if(p.pigment<=.005)continue;const m=lA(h.cf??W,!1);if(!m)continue;const g=hp*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=lA("#000000",!0);if(!sn||!Ho||!Hn||!Kn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*rP,i=t.ph*sP,a=t.cx-s/2,c=t.cy-i/2,l=nP(Mb);Hn.setTransform(1,0,0,1,0,0),Hn.clearRect(0,0,Kn.width,Kn.height),Hn.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=hp*xb(n-h.pose).rayon;p<=0||Hn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=AH(n,l);f>0&&(Hn.globalAlpha=f,Hn.fillStyle="#000",Hn.fillRect(0,0,s,i),Hn.globalAlpha=1),sn.setTransform(1,0,0,1,0,0),sn.globalCompositeOperation="source-over",sn.clearRect(0,0,Ho.width,Ho.height),sn.setTransform(r,0,0,r,0,0);const d=wb?1:CH(n-l);sn.translate(s/2,i/2),sn.scale(d,d),lP(sn,t,0,0),sn.globalCompositeOperation="destination-in",sn.setTransform(1,0,0,1,0,0),sn.drawImage(Kn,0,0),sn.globalCompositeOperation="source-over",e.drawImage(Ho,a,c,s,i)}function uP(){D("tiScoreSlot")?.classList.remove("on"),I9(),u.tapArm=!1}function qH(){D("tawInject")?.classList.add("on")}function _H(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function OH(){uP();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}mo={cx:r,cy:s,w:n,h:o}}let Ua=0,Pl=0,Nf=!1;const UH=A1.attente;function fP(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function NH(e,t,n){return Math.floor(fP(e,t)*yf(n))}function dP(){Ua&&clearTimeout(Ua),Pl&&clearTimeout(Pl),Ua=0,Pl=0}function hP(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function pP(){Ua&&clearTimeout(Ua),Ua=0,!(Nf||!u.injecting)&&(Nf=!0,D("tiScoreSlot")?.classList.add("on"),yc.onStake(Math.floor(u.souffle),Math.max(1,u.mult),yf(bW())))}function QH(e){Nf&&dt.setMult(yf(e))}function jH(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(gW(QH),dP(),Nf=!1,u.tapArm=!0,Ua=setTimeout(pP,UH))}function uA(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function GH(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=z((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function fA(e){const t=hH();t&&bH(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?tP(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function zH(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/KR);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=XR&&(u.relic=null,RH(),pH(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)uA(n,.994,e,t),yg(n);if(fA(null),u.injT>=ZR){OH();const n=EH();u.chosenKey=n,u.injName=vb[n].toUpperCase(),FH(),uP(),qH(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){GH(o,n),yg(o);continue}const r=o.depart??0;if(n<r){uA(o,.95,e,t),yg(o);continue}o.arc||MH(o),wH(o,n-r,hp),gH(o,tP(n-r)),o.a=xb(n-(o.pose??0)).eclat}fA(n),n>=iP&&(u.shards=[],Kn=null,Hn=null,Ho=null,sn=null,mo=null,jH())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<I8),u.injPhase!=="tirage"}function VH(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=yW();pP(),u.mise=NH(u.souffle,u.mult,e);const t=dt.valider(u.mise),n=u.chosenKey,o=()=>{if(Pl=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){Pl=setTimeout(o,400);return}yc.onLaunch(n,e)}},r=hP()?0:at.lancer+(t?L9:0);return r>0?Pl=setTimeout(o,r):o(),!0}function mP(){dP(),I9(),Nf=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,mo=null,_n=null,Kn=null,Hn=null,Ho=null,sn=null}function JH(){const e=D("tawCanvas");if(!_n||!e)return null;try{const t=e.getBoundingClientRect();return{txt:_n.txt,fs:_n.fs,fam:_n.fam,weight:_8,track:O8,x:t.left+_n.cx,y:t.top+_n.cy}}catch{return null}}const Ke={active:!1,dx:0,dy:0,cote:0},Qf=Math.PI/180;function gP(e,t){const n=e*Qf,o=t*Qf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function yP(e,t){const n=t*Qf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function bP(e){return{pitch:Math.atan2(e.y,e.z)/Qf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Qf}}function Cb(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function kb(e){const t=(Math.abs(e)-Ca.mort)/Ca.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Ca.courbe)}function WH(e,t){let n=kb(Cb(e.roll,t.roll)),o=kb(Cb(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function xP(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function vP(){return(Math.round(xP())%360+360)%360}const ou=new Map;let dA=null,Ma=[],hA=0;function MP(){ou.clear(),Ma=[],Ke.dx=0,Ke.dy=0,Ke.cote=0}function HH(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function n1(e){D("taw")?.classList.toggle("prise",e)}function YH(e,t,n=performance.now()){if(e===null||t===null)return;const o=vP(),r=bP(yP(gP(e,t),o));o!==dA&&(dA=o,Ma=[],Ke.dx=0,Ke.dy=0,Ke.cote=0,n1(!1));let s=ou.get(o);if(!s){if(Ma.length||(hA=n,n1(!0)),Ma.push(r),n-hA<Ca.prise){pA();return}s=HH(Ma),ou.set(o,s),Ma=[],n1(!1)}const i=WH(r,s);Ke.dx+=(i.dx-Ke.dx)*Ca.lissage,Ke.dy+=(i.dy-Ke.dy)*Ca.lissage,Ke.cote+=(kb(Cb(r.roll,s.roll))-Ke.cote)*Ca.lissage,Math.abs(Ke.dx)<.02&&(Ke.dx=0),Math.abs(Ke.dy)<.02&&(Ke.dy=0),Math.abs(Ke.cote)<.02&&(Ke.cote=0),pA()}function pA(){Ke.active||(Ke.active=!0,D("taw")?.classList.add("tilt"))}let mA=!1,gA=!1,ca=null;const pp=new Set;function yA(){gA||(gA=!0,window.addEventListener("deviceorientation",XH))}function XH(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(pp.size){const n=bP(yP(gP(e.beta,e.gamma),xP()));for(const o of pp)o(n,t)}YH(e.beta,e.gamma,t)}function mp(){if(ca)return ca;if(typeof matchMedia!="function"||!matchMedia(dd).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(yA(),ca=Promise.resolve(!0),ca):(ca=t.call(e).then(n=>(n==="granted"&&yA(),n==="granted")).catch(()=>(ca=null,!1)),ca)}function wP(e){return pp.add(e),()=>pp.delete(e)}function KH(e){ou.clear(),ou.set(vP(),{...e}),Ma=[],n1(!1)}function AP(){return ou.size>0}function ZH(){if(mA||(mA=!0,!matchMedia(dd).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){mp();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||mp().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const $n={u:!1,d:!1,l:!1,r:!1},In={active:!1,dx:0,dy:0};function eY(){let e=0,t=0,n=0;const o=$n.l||$n.r||$n.u||$n.d;return In.active?(e=In.dx,t=In.dy,n=e):o||!Ke.active?($n.l&&(e-=1),$n.r&&(e+=1),$n.u&&(t-=1),$n.d&&(t+=1),n=e):(e=Ke.dx,t=Ke.dy,n=Ke.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function n2(){$n.u=!1,$n.d=!1,$n.l=!1,$n.r=!1,In.active=!1,In.dx=0,In.dy=0}function bA(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let xA=!1;function tY(e){xA||(xA=!0,yr(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return WS(),t.preventDefault(),!0;const n=bA(t);return n?($n[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=bA(t);n&&($n[n]=!1)}),_x(n2),ZH(),oY(),nY(e),rY(e))}function nY(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function oY(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(In.dx=0,In.dy=0):(In.dx=l/d,In.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}In.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,In.active=!1,In.dx=0,In.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function rY(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():WS()})}function Bc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:IC()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(BJ(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,xd(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:Nx})),u.lives<=0?(yc.onDeath(),!0):!1)}function sY(){const e=Math.floor(u.souffle);u.souffle=0,l0(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:Nx}),u.mult>1&&(u.mult=1,xd(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,yc.onDeath()}function iY(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*pF(df())*pC(u.width)*mq(),u.targetGap=z(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function aY(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*Nl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function cY(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*Nl(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<dn+s?(a=2*(dn+s)-a,r<0&&(r=-r)):a>t-dn-s&&(a=2*(t-dn-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||Ps(l)||Nr(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??be;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=z(i,d[0],d[2]),p=z(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,k=a-d[1],E=d[3]-a,C=Math.min(A,w,k,E);C===A?(b=-1,M=0,i=d[0]-s):C===w?(b=1,M=0,i=d[2]+s):C===k?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&XC(e)}const ti={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function lY(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*ti.ecart+0,y:u.birdY+t*ti.ecart+o,vx:e*ti.elan,vy:t*ti.elan,life:ti.vie,maxLife:ti.vie,r0:2,a:.26,glycine:n})}function vA(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=eY();CO(e,t,n);const r=!u.apercu&&!u.dlLock&&(!ka()||yy())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=ki*(u.injecting?.45:1)*Math.min(1,n),k=x<0?dF(u.currentSpeed*u.slowMul):1,E=u.birdX,C=u.birdY;u.birdX=z(u.birdX+x*w*k,Fe,u.width-Fe),u.birdY=z(u.birdY+A*w,dn+Fe,u.height-dn-Fe),s=(u.birdX-E)/(ki*k),i=(u.birdY-C)/ki}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=vF(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=wF();r&&u.smokeTimer%ti.tous===0&&s<-.35&&lY(1,0,c),pV(),fV();for(const x of u.smoke)x.vx===void 0?x.x-=$e.derive:(x.x+=x.vx-(x.derive??ti.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;u.smoke=u.smoke.filter(x=>x.life>0),lV(r,i,c),YV(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/jx),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!Ol("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/aB)),!u.injecting&&!u.dlLock&&!Ol("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/cB)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?D0.relique:u.slowActive?D0.ralenti:1;if(u.frein=yF(u.frein,l),u.slowMul=u.frein*u.bouVit,iY(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(Aq(),Cq(sY))return!1;AV(),bG(),DG(o)}Lm(),Qk();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const x=z((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(OR-1)*x*u.tn.fade}const d=f*u.bouVit*uF(u.width,u.height)*(u.apercu?WR:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),Eq();const h=u.progress+fF(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*JR),g=!u.injecting&&!Kx(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!fw());g&&!D1(u)&&$k.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=YR&&(xV(),u.relicTimer=$8)),y&&u.mult<Gg&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(vV(),u.braiseTimer=GR)),u.spawnTimer<=0&&(!u.injecting&&X$()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!kV()&&!ka()&&!fw()&&(u.svPhase==="salve"?DV():eI()),u.spawnTimer=u.svPhase==="salve"?LV(m):m));for(const x of u.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)aY(x);else if(x.bouncy)cY(x);else if(x.libre){const A=(x.plaqT??0)>0?u.tnScroll:Nl(x.x);x.x+=((x.vx0??0)-u.currentSpeed*A)*u.slowMul,x.y=(x.y??0)+(x.vy0??0)*u.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*u.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*u.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*u.slowMul)}else{let A=-u.currentSpeed*(x.t==="couloir"?u.tnScroll:Nl(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*u.slowMul,x.y=(x.y??0)+w*u.slowMul}if(j$(),Lq(),kq(),NV(),pq()&&bj(),u.obs=u.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<u.width+80),!u.injecting&&!ka()){for(const x of u.obs)if(!(x.dead||x.inerte||Ps(x)||Nr(x))){if(x.t==="gate"){if(Mr(x,()=>vM(x))&&Bc())return!1;const A=x.cy??0,w=x.gap??0,k=x.w??be;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+k/2<=u.birdX)if(x.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>A-w/2&&u.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;u.progress+=E,u.souffle+=E,x.flash=16,u.floats.push({x:x.x+k/2,y:A,t:`+${E}`,life:42,col:Ja}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:x.x+k/2,y:A-22,t:"+50",life:60,col:Ja}),vJ()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(Mr(x,()=>yV(x))&&Bc())return!1}else if(x.t==="couloir"){if(Mr(x,()=>MM(x))&&Bc())return!1;!x.passe&&x.x+(x.w??be)<=u.birdX&&(x.passe=!0,u.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,Mr(x,()=>Ow(x,7))&&Bc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];Zg(x).map((k,E)=>[(A[E]??4)*Math.cos(k),(A[E]??4)*Math.sin(k)]).forEach((k,E)=>{x.nested&&E===1?u.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:N5(x.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,...F1("bomb")}):u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,Mr(x,()=>bV(x,8))&&Bc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];Zg(x).map((k,E)=>[(A[E]??8.5)*Math.cos(k),(A[E]??8.5)*Math.sin(k)]).forEach((k,E)=>{if(x.nested&&E===1){u.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:N5(x.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97,...F1("bombsq")});return}u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),Mr(x,()=>Ow(x,(x.s??0)*.5))){x.dead=!0;const A=u.lives<(x.rare?ev:Mo);A&&u.lives++,u.apercu||(u.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&Uq())}}else if(MV(x))wV(x);else if(Mr(x,()=>zS(x))&&Bc())return!1}}for(const x of u.floats)x.y-=.6,x.life--;u.floats=u.floats.filter(x=>x.life>0),$J(),T$(),u.cueillette&&++u.cueillette.age>=DJ&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!ka()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:b}=u;if(b&&!u.injecting){const x=u.currentSpeed*u.slowMul*u.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)u.braise=null;else if(sM()&&jj(b,x)||b.noir)Gj(b)&&(u.braise=null);else if(cy(b))b.trem=(b.trem??0)+1,b.rot+=Rr.vrille*b.trem/Math.max(1,Rr.tremble),b.trem>=Rr.tremble&&Rk();else{const A=u.birdX-b.x,w=u.birdY-b.y,k=Rt+b.s*.7;A*A+w*w<k*k&&(u.braise=null,u.mult=Math.min(Gg,u.mult+1),xd(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:Oi}))}}else b&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(cy(M))M.trem=(M.trem??0)+1,M.trem>=Vr.tremble&&Bk();else{const x=u.birdX-M.x,A=u.birdY-M.y,w=Rt+M.s*.7;x*x+A*A<w*w&&u.dlPhase==="none"&&!Us()&&!D1(u)&&yc.onRelicCaptured()}return oI(),Jq(),Qj(),wJ(),tJ(),fJ(Z()),mJ(Z()),l_(),G_(),zH()}let MA=null,wa=null,wA=!1;function AA(e,t){t!==wA&&(wA=t,e?.classList.toggle("plie",t))}function uY(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==MA&&(MA=e,wa=e.getContext("2d")),!wa)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return wa.setTransform(s,0,0,s,0,0),wa.clearRect(0,0,o.width,o.height),wa.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function ni(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function RM(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function CA(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function Lb(e,t,n,o){if(o<=n||e.length<2)return[];const r=[CA(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(CA(e,t,o)),r}function wr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function fY(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=RM(e);return Lb(e,r,0,r[r.length-1]*t)}function kA(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function LA(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:wr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function dY(e,t,n,o,r,s,i){const a=Math.min(o+We,t.boite.x1+r),c=Cd(e),l=[];for(let k=s;k<a;k+=3)l.push(k);for(const k of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])k+r>s&&k+r<a&&l.push(k+r);l.push(a),l.sort((k,E)=>k-E);const f=e.xBouche+r,d=z(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const k of l){const E=k-r;if(k>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...LA(h,r,d),...kA(h,r,a).slice(1)),g.push(...LA(p,r,d),...kA(p,r,a).slice(1));break}k>f-d||(m.push([k,wd(e,n,E)]),g.push([k,Ad(e,n,E)]))}const M=e.xPente-c+r,x=k=>k>=Dm?k:0,A=x(z(M-s,0,i)),w=x(z(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function hY(e,t,n,o,r,s,i){const a=l=>nL(t,l[0]-r,l[1]),c=t.grille?void 0:l=>rO(t,l[0]-r,l[1]);return V_(pY(dY(e,t,n,o,r,s,i)),Dm,!0,void 0,a,c)}function pY(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...wr(i,[0,-1],[1,0],o),...s(t,e.nH),...wr(a,[1,0],[0,1],r),...wr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...wr(c,[-1,0],[0,-1],o),wr(i,[0,-1],[1,0],o)[0]]}function mY(e,t,n){const o=-We,r=e+We,s=-We,i=t+We,a=Math.max(0,n-We),c=[[o,t/2],...wr([o,s],[0,-1],[1,0],a),...wr([r,s],[1,0],[0,1],a),[r,t/2]],l=RM(c),f=l[l.length-1];return c.push(...wr([r,i],[0,1],[-1,0],a),...wr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+We-a+Math.PI*a/2}}function gY(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=mY(t,n,o),c=RM(s),l=c[c.length-1],f=(1-r)*a,d=[Lb(s,c,f,i-f),Lb(s,c,i+f,l-f)];for(const h of d)ni(e,h)}function yY(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),AA(t,!1);return}e.style.display="block";const r=uY(e,t);if(!r||!wa)return;AA(t,!0);const s=wa,{width:i,height:a}=u;s.strokeStyle=W,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=kd(),h=o.ploie,p=Math.max(0,r.rayon-We);if(c==="arrivee"){const m=Z(),g=Math.min(u.dlXG,n.xBouche+u.dlS);ni(s,hY(n,o,a,i,u.dlS,g,p));const y=m?1:Ld(n);for(const b of o.murs){const M=cL(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,ni(s,fY(b.base,m?1:M).map(([x,A])=>[x+u.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of W1(o,d,f))ni(s,m);for(const m of o.murs)ni(s,nc(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)ni(s,Zk(g));const m=re.sortie;EA(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...W1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[nc(g.base,g.graine,d,f,h,10),g.graine])];if(l-re.effondre<bY)for(const[g,y]of m)ni(s,CP(g,y));u.lives>0&&l>=Cr.recadre&&EA(s,i,a,r.rayon,(l-Cr.recadre)/(Cr.recadreFin-Cr.recadre));return}}const bY=120;function EA(e,t,n,o,r){const s=hr(r/.45),i=hr((r-.4)/.45),a=Math.max(0,o-We);if(i<=0&&s>0){const c=(t/2+We-a)*s;for(const l of[-We,n+We])ni(e,[[t/2-c,l],[t/2+c,l]])}i>0&&gY(e,t,n,o,i)}function CP(e,t){const n=Math.max(0,u.dlT-re.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function xY(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){wY(e,t);return}let[o,r]=tc(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=Z()||!m?1:z(Ld(m)*1.5,0,1)}else n==="porte"?i=hr((u.dlT/re.porte-.35)/.65):n==="effondre"&&([o,r]=CP([[o,r]],.5)[0]);if(s<=.01)return;const a=Ia(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?W:He,p=h===W?He:W;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=He,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=W,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const vY=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function MY(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=nt,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function wY(e,t){const n=u.dlT,o=re.sortie,r=Z(),s=iL(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*hr(n/30):.7;MY(e,s.x,s.y,s.r,s.tourne,f,W,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...AY(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Ia(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=z(i.k,0,1),e.fillStyle=W,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Ia(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=Ia(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=nt;for(const d of vY){const h=f+2+d.v*(1-(1-z(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=nt,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function AY(e){const[t,n]=tc(e,e.sortie);return{x:t,y:n}}const CY=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function kY(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=W,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=W,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=nt;const i=a=>r[a];for(const[a,c,l]of CY){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Eb=Cr,Sb=pi,Dn=(e,t)=>e[t];function LY(e,t){return Li.large*(1-t*(1-z((1-e)/.2,.35,1)))}const Mh=new Float32Array(No),wh=new Float32Array(No);function EY(e,t,n){const o=t.t;if(o>=Sb.retraitFin)return;const r=Dn(t.qx,0),s=Dn(t.qy,0),i=Dn(t.qx,No-1),a=Dn(t.qy,No-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<Eb.accroche?1:Mt((o-Sb.lache)/8);for(let p=0;p<No;p++){const m=p/(No-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Mh[p]=Dn(t.qx,p)+l*g,wh[p]=Dn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(No-1,p+1),b=Dn(Mh,y)-Dn(Mh,g),M=Dn(wh,y)-Dn(wh,g),x=Math.hypot(b,M)||1,A=m*LY(p/(No-1),d)/2;return[Dn(Mh,p)-M/x*A,Dn(wh,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<No;p++)e.lineTo(...h(p,1));for(let p=No-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function SY(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function kP(e,t,n,o){if(t.t<Eb.accroche||t.t>=Sb.mue+Eb.efface)return;e.save(),e.globalAlpha*=1-y$(t.t);const r=Dn(t.qx,0)-t.vuX,s=Dn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])SY(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,Li.large,o);e.restore()}function PY(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,EY(e,t,n),kP(e,t,!1,n),e.restore())}function TY(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,kP(e,t,!0,n),e.restore())}function DY(e,t,n,o){const r=document.createElement("canvas"),s=r.getContext("2d",{willReadFrequently:!0});if(!s)return[];s.font=t;const i=Math.ceil(s.measureText(e).width);r.width=i+4,r.height=Math.ceil(n*1.4+4),s.font=t,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(e,r.width/2,r.height/2);const a=s.getImageData(0,0,r.width,r.height).data,c=[];for(let l=o/2;l<r.height;l+=o)for(let f=o/2;f<r.width;f+=o)a[(Math.floor(l)*r.width+Math.floor(f))*4+3]>60&&c.push([f-r.width/2,l-r.height/2]);return c}const Ah=new Map;function LP(e){const t=`${e.police}|${e.texte}`;let n=Ah.get(t);return n||(n=NL(DY(e.texte,e.police,e.corps,Math.max(2,e.corps*Fo.pas))),Ah.size>8&&Ah.clear(),Ah.set(t,n)),n}const SA=(e,t)=>(e%t+t)%t,Fc=8;function EP(e,t,n,o,r={dx:0,dy:0},s=!1){if(n<0)return;const i=Fo,a=LP(t);if(!a.length)return;const c=Array.from({length:Fc},()=>new Path2D),l=Array.from({length:Fc},()=>new Path2D);for(const d of a){const{part:h,eclat:p,alpha:m}=lN(d,n,!1,s);if(m<=.01)continue;const g=t.x+d.tx,y=t.y+d.ty,b=o.x+d.u*o.w,M=o.y+d.v*o.h,x=uN(d,h),A=g+(b-g)*h+Math.sin(h*Math.PI)*(d.v-.5)*40+x.dx,w=y+(M-y)*h+x.dy,k=h>0?o.x+SA(A+r.dx*h-o.x,o.w):A,E=h>0?o.y+SA(w+r.dy*h-o.y,o.h):w,C=.85+.15*Math.sin(n*5+d.phase),S=i.etoile.r*(.6+.8*d.taille)*h+i.eclat.r*p,T=(i.etoile.force*h+C*p)*m,P=Math.min(Fc-1,Math.floor(T*Fc));if(!(P<=0)&&(l[P].moveTo(k+S,E),l[P].arc(k,E,S,0,Math.PI*2),p>.05)){const R=i.eclat.halo*p;c[P].moveTo(k+R,E),c[P].arc(k,E,R,0,Math.PI*2)}}const f=Be.etoiles[0];for(let d=1;d<Fc;d++){const h=(d+.5)/Fc;e.fillStyle=`rgba(${f},${(h*i.eclat.force).toFixed(3)})`,e.fill(c[d]),e.fillStyle=`rgba(${f},${h.toFixed(3)})`,e.fill(l[d])}}let p0=null,m0=null;function RY(e,t,n){const o=Tv(e,t);return{x:(Z()?0:-n*_*q.derive)+o.x,y:o.y}}function BY(e,t,n,o,r){if(Z())return;const s=_v(),i=t.age*_,a=Math.round(s.lu/_),c=RY(t,n,t.age);(t.age<a||m0?.tube!==t)&&(m0={tube:t,...c}),!(i<s.lu)&&(p0?.tube!==t&&(p0={tube:t,texte:r()}),p0.texte&&EP(e,p0.texte,i-s.lu,o,{dx:c.x-m0.x,dy:c.y-m0.y}))}function FY(){p0=null,m0=null}let o1=null;function $Y(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=Vv({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*Ls.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*Ls.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:NL(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function IY(e,t){const n=Math.round(t.h*Ls.corps),o=`${e}|${n}`;return o1?.cle!==o&&(o1={cle:o,texte:$Y(e,n)}),o1.texte}let gp=[],Wn=null;function qY(){return gp}const PA=(e,t)=>(e%t+t)%t,Zu=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},$c=8;function _Y(e,t,n,o,r,s){if(gp=[],!n){Wn=null;return}const i=Fo,a=Ls,c=Z(),l=o*_,f=n.repondu>=0?n.repondu*_:1/0,d=Tv(t,r),h={x:(c?0:-t.age*_*q.derive)+d.x,y:d.y};l<f||!Wn?Wn={tube:t,x:h.x,y:h.y,dx:0,dy:0}:Wn.tube!==t?Object.assign(Wn,{tube:t,x:h.x,y:h.y}):(Wn.dx+=h.x-Wn.x,Wn.dy+=h.y-Wn.y,Wn.x=h.x,Wn.y=h.y);const{dx:p,dy:m}=Wn,g=IY(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=Vv(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=zn(r),k=M.map((P,R)=>vQ(n,R,o,c)),E=Array.from({length:$c},()=>new Path2D),C=Array.from({length:$c},()=>new Path2D);g.etoiles.forEach((P,R)=>{const F=k[g.ligne[R]];if(F<=0)return;const I=c?F:Zu((F-P.allume*.75)/.25);let $=0;if(l>=f){const ie=i.disperse*(1-i.ecart);$=c?1:Zu((l-f-P.depart*i.disperse*i.ecart)/ie)}if(I<=.01)return;const B=1-$,O=K2(x+P.tx,A+P.ty,x,y,w.cx,w.cy,a.fuite),U=s.x+P.u*s.w,J=s.y+P.v*s.h,V=O.x+(U-O.x)*$+Math.sin($*Math.PI)*(P.v-.5)*40,Y=O.y+(J-O.y)*$,ne=$>0?s.x+PA(V+p*$-s.x,s.w):V,ce=$>0?s.y+PA(Y+m*$-s.y,s.h):Y,G=.85+.15*Math.sin(l*5+P.phase),N=i.etoile.r*(.6+.8*P.taille)*$+i.eclat.r*O.s*B,X=(i.etoile.force*$+G*B)*I,ee=Math.min($c-1,Math.floor(X*$c));if(!(ee<=0)&&(C[ee].moveTo(ne+N,ce),C[ee].arc(ne,ce,N,0,Math.PI*2),B>.05)){const ie=i.eclat.halo*O.s*B;E[ee].moveTo(ne+ie,ce),E[ee].arc(ne,ce,ie,0,Math.PI*2)}});const S=UY(n),T=S&&l>=f?NY(Be.etoiles[0],tw(S,n.precedent),Zu((l-f)/a.teinte)):Be.etoiles[0];for(let P=1;P<$c;P++){const R=(P+.5)/$c;e.fillStyle=`rgba(${T},${(R*i.eclat.force).toFixed(3)})`,e.fill(E[P]),e.fillStyle=`rgba(${T},${R.toFixed(3)})`,e.fill(C[P])}l>=f+i.disperse||M.forEach((P,R)=>{if(!P.reponse)return;const F=k[R];if(F<=0)return;const I=g.lignes[R],$=K2(x+I.g-a.ecart*b,A+I.y,x,y,w.cx,w.cy,a.fuite),B=K2(x+I.d,A+I.y,x,y,w.cx,w.cy,a.fuite),O=P.reponse===S;let U=F,J=1;if(l>=f){const ie=(l-f)/i.disperse;O?(J=1+1.2*Math.sin(Math.min(1,ie*2)*Math.PI*.5),U*=1-Zu((ie-.4)/.6)):U*=1-Zu(ie*3)}const V=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+R),Y=Math.max(2.5,a.etoile.r*b*$.s)*V*J,ne=Math.max(8,a.etoile.halo*b*$.s)*V*J,ce=tw(P.reponse,n.precedent);U>.01&&OY(e,$.x,$.y,Y,ne,ce,U);const G=b*a.interligne*Math.min($.s,B.s),N=a.cible,X=Math.min($.x-ne,B.x)-N,ee=Math.max(B.x,$.x+ne)+N;gp.push({reponse:P.reponse,texte:P.texte,x:$.x,y:$.y,r:Y,boite:{x:X,y:($.y+B.y)/2-G/2,w:ee-X,h:G},ouverte:F>=1&&!n.mode})})}function OY(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=Ls.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${Be.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function UY(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function NY(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function QY(){o1=null,gp=[],Wn=null}const SP=Math.PI*2,{trait:z0,juste:TA,faux:Ch}=se.couleurs;function DA(e,t,n,o,r,s,i,a=1,c=1,l=1,f=!0){const d=t.pts[n],h=t.sols[n],p=Om(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[k,E]=p(d[w],h);w>0?e.lineTo(k,E):e.moveTo(k,E)}e.globalAlpha=g*se.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=se.filsPas){const k=d[w];if(k.z-h<.4)continue;const[E,C]=p(k,h),[S,T]=p(k,k.z);e.moveTo(E,C),e.lineTo(S,T)}e.globalAlpha=g*se.fils*c,e.lineWidth=se.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[k,E]=p(d[w],d[w].z);w>0?e.lineTo(k,E):e.moveTo(k,E)}e.globalAlpha=g*se.trainee*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*l,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,PP(e,y,b,r*1.6);const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,SP),e.fillStyle=o,e.fill(),e.globalAlpha=g}function PP(e,t,n,o){e.beginPath(),e.arc(t,n,o,0,SP),e.fillStyle=Be.fond,e.fill(),e.lineWidth=1.3,e.stroke()}function jY(e,t,n){const o=e.pts[t],r=o[o.length-1];return Om(e,t,n)(r,r.z)}function yp(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}const[GY,zY,VY]=Be.fondRgb,TP=`rgba(${GY},${zY},${VY},${se.carte.fond})`;function bp(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=se.carte,c=e.globalAlpha;for(let l=t.pts.length-1;l>=0;l--){const f=ta(t,l,n);if(f.alpha<=0||f.boite.x+f.boite.w<n.x-f.boite.h)continue;const d=i?i(l):{part:1,alpha:1,marques:1};if(d.alpha<=0)continue;const h=$N(t,l),p=s?s(l,f):0;if(p>=1)continue;const m=p>0?Math.pow(1-p,1.6):1,g=p>0?(1-p)*(1-p):1,y=p>0?1+(ve.page.bavure-1)*p:1,b=c*o*d.alpha*f.alpha;if(e.save(),!r&&d.alpha<1){const w=Ea(n);e.translate(0,-(1-d.alpha)*(f.cy-(w.y+w.h/2)))}f.angle&&(e.translate(f.cx,f.cy),e.rotate(f.angle),e.translate(-f.cx,-f.cy)),yp(e,f.boite,a.rayon*f.s),e.globalAlpha=b*g,e.fillStyle=TP,e.fill();const M=h.tenu,x=M&&t.verdict>=0?h.faux?Ch:TA:null;e.strokeStyle=x??z0,e.globalAlpha=b*g*(M?a.bordPris:a.bord),e.lineWidth=M?1.6:1,e.stroke(),f.trace>0&&(e.save(),e.clip(),e.globalAlpha=b*h.alpha*f.trace,DA(e,t,l,h.faux?Ch:z0,2.2,d.part,f,m,g,y,!0),l===t.iVrai&&YL(t)&&(e.globalAlpha=b*f.trace,DA(e,t,l,TA,3,FN(t,r),f,m,g,y,!1)),e.restore());const A=b*g*f.trace*(d.marques??1);if(A>0){const w=x===Ch?Ch:z0;HY(e,VL(f),M,w,A),JY(e,l+1,f,w,A),f.trace>0&&(e.save(),yp(e,f.boite,a.rayon*f.s),e.clip(),WY(e,t,l,f,w,A*f.trace),e.restore())}e.restore()}e.globalAlpha=c}function JY(e,t,n,o,r){const s=se.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function WY(e,t,n,o,r,s){const i=se.carte.depart,a=Math.round(i.corps*o.s);e.font=`500 ${a}px Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;const c=e.measureText(RA).width,l=wN(t,n,o,c,a);e.globalAlpha=s*i.force,e.fillStyle=r,e.textAlign="left",e.textBaseline="top",e.fillText(RA,l.x,l.y)}const RA="Départ";function HY(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:se.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,yp(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const e0=8;function xg(e,t,n,o=n,r=null,s=null){if(t.eclat<0)return;const i=t.eclat*_,a=UN(t,n,o,i,r);if(!a.length)return;const c=Gv(t.sortie),l=c<0?1:1-nE(c),f=[];for(const d of a){if(s&&s==="cadre"!==d.cadre)continue;const h=jN(d,i);f.push(d.cadre?{...h,alpha:h.alpha*l}:h)}BM(e,f)}function BM(e,t){const n=tn.depart.etoiles,o=Array.from({length:e0},()=>[]);for(const i of t){const a=Math.min(e0-1,Math.floor(i.alpha*e0));a<=0||o[a].push(i.x,i.y,i.r,i.eclat>.05?n.halo*i.eclat:0,i.lueur??0)}const r=Be.etoiles[0],s=(i,a)=>{e.beginPath();for(let c=0;c+4<i.length;c+=5){const l=i[c+a];l<=0||(e.moveTo(i[c]+l,i[c+1]),e.arc(i[c],i[c+1],l,0,Math.PI*2))}e.fill()};for(let i=1;i<e0;i++){const a=o[i];if(!a.length)continue;const c=(i+.5)/e0;e.fillStyle=`rgba(${r},${(c*Q8.lueurForce).toFixed(3)})`,s(a,4),e.fillStyle=`rgba(${r},${(c*.12).toFixed(3)})`,s(a,3),e.fillStyle=`rgba(${r},${c.toFixed(3)})`,s(a,2)}}const Pb=2.2*1.6;function YY(e,t,n,o,r,s=!1){const i=GN(t,s),a=Gv(t.sortie,s);if(i<0||a>=JN)return;const c=se.carte,l=ta(n,0,r),f=c.rayon*l.s,d=e.globalAlpha;e.save(),yp(e,l.boite,f);const h=VN(a)*l.alpha;h>0&&(e.globalAlpha=d*h,e.fillStyle=TP,e.fill());const p=nE(a)*l.alpha;p>0&&(e.globalAlpha=d*p*c.bord,e.strokeStyle=z0,e.lineWidth=1,e.stroke());const m=$m(t,zn(o)),g=tE(i,m,{x:l.ax,y:l.ay},Pb);g.point>0&&(e.globalAlpha=d*g.point*l.alpha,e.strokeStyle=z0,PP(e,l.ax,l.ay,Pb)),g.balle>0&&(e.globalAlpha=d*g.balle,Im(e,g.x,g.y,g.r,{balle:t.balle,w:Yx(t),contact:dm(t.roulis),lisere:He,liseA:Math.min(1,g.r/m.r)})),e.restore(),e.globalAlpha=d}function XY(e,t,n,o,r=!1){const s=zN(Gv(t.sortie,r));if(s<=0)return;const i=ta(n,0,o);DP(e,i.ax,i.ay,s,e.globalAlpha*i.alpha,Be.etoiles[0])}function DP(e,t,n,o,r,s){const i=tn.depart.carte.eclat;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=r*i.force;const a=i.halo*(.5+.5*o),c=e.createRadialGradient(t,n,0,t,n,a);c.addColorStop(0,`rgba(${s},${(.9*o).toFixed(3)})`),c.addColorStop(.25,`rgba(${s},${(.35*o).toFixed(3)})`),c.addColorStop(1,`rgba(${s},0)`),e.fillStyle=c,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill();const l=i.rais*o,f=1.6*o+.4;e.fillStyle=`rgba(${s},${(.85*o).toFixed(3)})`,e.beginPath(),e.moveTo(t-l,n),e.lineTo(t,n-f),e.lineTo(t+l,n),e.lineTo(t,n+f),e.closePath(),e.moveTo(t,n-l),e.lineTo(t+f,n),e.lineTo(t,n+l),e.lineTo(t-f,n),e.closePath(),e.fill(),e.restore()}let gs=null;function RP(e,t,n,o,r=!1){r||t.verdict<0||(gs?.ch!==t&&(gs={ch:t,texte:o()}),!(!gs.texte||!na(t))&&EP(e,gs.texte,t.verdict*_,n))}function KY(e){return gs?.ch!==e||!gs.texte?[]:fN(gs.texte,LP(gs.texte),ye.question.loin)}function ZY(){gs=null}const BP=ye.carte.de+ye.carte.en;let kh=null;function FP(e,t){const n=`${t.x}|${t.y}|${t.w}|${t.h}`;if(kh?.ch!==e||kh.cle!==n){const o=KY(e);kh={ch:e,cle:n,s:{trace:iQ(e,t),question:o}}}return kh.s}function eX(e,t,n,o){const r=eQ(o);bp(e,t,n,r.carte,!1,null,s=>s===t.ici?{part:r.trace,alpha:1,marques:r.marques}:s>t.ici?{part:1,alpha:r.pile,marques:r.pile}:{part:0,alpha:0,marques:0}),!(o>=BP)&&BM(e,FP(t,n).trace.map(s=>iE(aQ(s),o,s.x,s.y)))}function tX(e,t,n,o,r,s,i,a){const c=rQ(n,s),l=Td(t.avance,t),f=uQ(t,r,i,c,FP(n,s),a,l),d=[];for(const M of f){if(M.de==="trace"&&o<BP)continue;const x=fQ(t,r,l,M.cible);if(!x)continue;const A=iE(M,o,x.x,x.y);"rond"in M.cible&&(A.alpha*=.4+.6*Math.min(1,x.force*2)),d.push(A)}BM(e,d);const{x:h,y:p}=c.depart,m=oQ(o);m>0&&DP(e,h,p,m,e.globalAlpha,Be.etoiles[0]);const g=tQ(o);if(g<=0||g>=1)return;const y=$m(t,zn(r)),b=nQ(g,y,c.depart,Pb);Im(e,b.x,b.y,b.r,{balle:t.balle,w:Yx(t),contact:dm(t.roulis),lisere:He,liseA:Math.min(1,b.r/y.r)})}const nX=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},oX=8,rX=350,sX=.0015;function Hs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function iX(e){const t=Hs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Hs("div","tc-tete"),o=Hs("div","tc-textes"),r=Hs("p","tc-question",SN),s=Hs("p","tc-verdict");s.setAttribute("role","status");const i=Hs("p","tc-aide");o.append(r,s,i);const a=Hs("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Hs("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let l=null;c.addEventListener("click",()=>{l&&JL(l)}),a.addEventListener("click",()=>{l&&HL(l)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){l=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=na(g),k=A?g.verdict*_:-1,E=Z(),C=A?E?Math.max(0,1-k/Fo.disperse):0:1;m(r,C);const S=se.question,T=A?E?k>=S.verdictDe?1:0:nX((k-S.verdictDe)/S.verdictEn):0,P=TN(g);d(s,P,()=>{s.textContent=P}),m(s,T);const R=A?x:"";d(i,R,()=>{i.textContent=R}),m(i,T);const F=WL(g);d(a,`${A},${F},${M}`,()=>{h(a,M&&!A),a.disabled=!F});const I=A?g.choisi===g.ici:g.coche===g.ici,$=g.bascule<0&&g.glisse===0,B=VL(ta(g,g.ici,y)),O=$?`${B.x-y.x},${B.y-y.y},${B.w}`:"part";d(c,`${I},${A},${w},${O}`,()=>{c.setAttribute("aria-checked",String(I)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,$),$&&Object.assign(c.style,{left:`${B.x-y.x}px`,top:`${B.y-y.y}px`,width:`${B.w}px`,height:`${B.h}px`})})},mesurerQuestion(g){return UL(r,g)},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,ae(t),t.remove()}}}function aX(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},l=m=>{const g=Ea(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=l(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),K4(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,k]=l(y),E=r.z0*A.d/Math.max(r.d0,1);K1(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-k-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>oX&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){K1(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){K4(g,M/Ea(y).ecart);return}LN(g,(s.dernierY-m.clientY)/(Ea(y).h*se.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const k=Math.max(1,performance.now()-g.t)/1e3;CN(y,(m.clientX-g.x)/Ea(b).ecart/k);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!AN(y,b,x,A))return;const w=performance.now();w-i<rX?(EN(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),kN(g,Math.exp(-m.deltaY*sX)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const $P=.05;function xp(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of VE){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+$P;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function IP(e,t,n,o,r=$P,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=JE[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-yi/2)*o-r,c+(d.v-yi/2)*o-r,yi*o+2*r,yi*o+2*r)}}e.clip()}function cX(e,t,n,o,r){if(t.echelle<=.01)return;const s=Gm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>qa){e.beginPath();for(const c of JE[n])c.h<=r||e.rect(t.x+(c.u-yi/2)*s-.1,t.y+(c.v-yi/2)*s-.1,yi*s+.2,yi*s+.2);e.clip()}e.fillStyle=He,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=W,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=W,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function qP(e,t,n,o,r,s,i,a=!1){const c=Dj(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=W,e.fill(),e.globalAlpha*=ct.lisereA,e.lineWidth=ct.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let r1=null;function lX(e,t,n){const o=`${e.x}|${e.y}|${n}`;return r1?.cle!==o&&(r1={cle:o,ch:Bj(e,t)}),r1.ch}Id(()=>{r1=null});let Un=null,us=null,ul=null,Tb=null,V0=null;const Kr=(e,t)=>({x:0,y:0,w:e,h:t});function _P(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const OP=()=>_P().y;function UP(e,t){const{x:n,y:o}=_P();return{x:n,y:0,w:e,h:t+o}}const ys=(e,t)=>{const n=OP();return{x:0,y:-n,w:e,h:t+n}};function NP(){const e=u.gcTube,t=!!e&&!!e.arret&&!!aS()&&!Z(),n=Dd(u.gcEssais,u.gcT,Z());if(e&&n>=0)return{rogne:Vo(),rayonMax:1/0,zephyr:!1,lueur:1,reprise:KN(n,e,u.gcEssais?.avance??0)};const o={rogne:Vo(),rayonMax:1/0,zephyr:!t,lueur:1};return u.gcT<Lj&&!Z()?{...o,balle:uX}:o}function uX(e,t,n,o,r){const s=u.gcT,i=o/Ds;qP(e,s,t,n,i,u.height,He);const a=_y(s);if(!(a>=Lf)){if(a<=qa){r();return}e.save(),xp(e,a,t,n,i),r(),e.restore()}}let Rn=null;function fX(){const e=D("cassureFond"),t=Q.largeur,n=Q.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!Rn||Rn.canvas!==e){const s=e.getContext("2d");if(!s)return null;Rn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(Rn.l!==t||Rn.h!==n||Rn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),Rn.l=t,Rn.h=n,Rn.dpr=o);const{ctx:r}=Rn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function QP(){Rn&&(Rn.canvas.width=0,Rn.canvas.height=0,Rn=null)}function dX(e,t){const n=u.gcTube,o=u.gcPhase,r=Z(),s=!r&&!!n&&n.eclat>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(zx(n.sortie,r).verre>0||s||n.sortie*_<Y8)||o==="retour"&&s&&!!u.gcChoix&&!hX();if(!n||!i){QP();return}const a=fX();if(!a)return;if(a.translate(Q.origine.x,Q.origine.y),o==="effondrement"||o==="entree"){pX(a,e,t);return}if(o==="retour"){const p=FM(br()),m=Vo();a.save(),a.beginPath(),a.rect(m.x,p,m.w,m.y+m.h-p),a.clip(),xg(a,n,Kr(e,t),m,Z4(ys(e,t))),a.restore();return}const c=a.globalAlpha;a.globalAlpha=c*hQ(u.gcEssais,u.gcT,r),u.gcQuestion&&_Y(a,n,u.gcQuestion,u.gcT,Kr(e,t),Vo()),Ty(a,n,Kr(e,t),NP());const l=Dd(u.gcEssais,u.gcT,r),f=u.gcEssais?.cartes;l>=0&&f&&tX(a,n,f,l,Kr(e,t),ys(e,t),Vo(),u.gcEssais?.avance??0);const d=Z4(ys(e,t));r||xg(a,n,Kr(e,t),Vo(),d,"ciel");const h=aS();h&&YY(a,n,h,Kr(e,t),ys(e,t),r),r||xg(a,n,Kr(e,t),Vo(),d,"cadre"),!u.gcQuestion&&fE(u.gcEssais)&&BY(a,n,Kr(e,t),Vo(),()=>{const p=D("tawCanvas");return us&&p?us.mesurerAnnonce(p):null}),a.globalAlpha=c}Id(QP);function hX(){const e=Vo();return FM(br())>=e.y+e.h}function pX(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=Kr(t,n),i=e.globalAlpha;if(Z()){const P=dr(r).entree;if(P<=0)return;e.globalAlpha=i*P,Ty(e,o,s,NP()),e.globalAlpha=i;return}const a=Ak(r);if(a<mX)return;const c=Vl(r,!1),l=Vl(Math.max(Os,r-GU),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=zn(s),d=c.r/DL(),h=Vo(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const b=(P,R)=>[f.cx+(P-c.x)/d,f.cy+(R-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Ty(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:l.r/d*(1+gX),zephyr:!1,lueur:hE(r)}),e.restore();const k=h.x-l.x,E=h.x+h.w-l.x,C=h.y-l.y,S=h.y+h.h-l.y;Math.max(Math.hypot(k,C),Math.hypot(E,C),Math.hypot(k,S),Math.hypot(E,S))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const mX=.01,gX=.05;function FM(e){const t=D("lavisFond")?.clientHeight||u.height;return O1(e,t).y-Q.origine.y}function yX(e,t,n){const o=u.gcChoix;if(u.gcPhase!=="retour"||!o)return;const r=br();if(Z()){bp(e,o,ys(t,n),gy(r),!0);return}const i=D("lavisFond")?.clientHeight||u.height,a=Q.origine.y,c=ys(t,n),l=K5(r,a+c.y+se.haut/2,i,!1);if(l<1&&u.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-l),RP(e,o,c,jP),e.globalAlpha=f}bp(e,o,c,1,!1,(f,d)=>K5(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function bX(e,t){const n=u.gcChoix;if(!n)return null;const o=ta(n,n.iVrai,ys(e,t)),[r,s]=jY(n,n.iVrai,o);return{x:r,y:s}}let fa={masque:"",stick:"",bandeau:""};function xX(e,t,n){if(u.gcPhase!=="retour")return;const o=br(),r=Z(),s=u.gcChoix,i=D("tawCanvas");if(Un&&s&&i){const l=FM(o),f=ve.page.masque,d=r?gy(o)<=0:l-f>=n,h=OP();Un.poser(s,UP(t,n),d?0:r?Math.round(gy(o)*100)/100:1,!1);const p=r||d||l+h<=0?"":`linear-gradient(to bottom, transparent ${(l+h-f).toFixed(1)}px, #000 ${(l+h).toFixed(1)}px)`;p!==fa.masque&&(fa.masque=p,Un.racine.style.maskImage=p,Un.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==fa.bandeau&&(fa.bandeau=a,Nk((l,f)=>uq(l,f,o,r)));const c=(r?o>=Ek.main?1:0:fq(o)).toFixed(2);if(c!==fa.stick){fa.stick=c;const l=D("tawStick");l&&(l.style.opacity=c==="1.00"?"":c)}}function vX(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=ys(t,n),s=u.gcChoix,i=Z();if(wX(),MX(fE(u.gcEssais)?!u.gcQuestion&&!s?hN(o.age,i):0:null,pQ(u.gcEssais,u.gcT,i)),!s){Un?.cacher();const l=Dd(u.gcEssais,u.gcT,i),f=u.gcEssais?.cartes;return l>=0&&f&&eX(e,f,r,l),!0}const a=gN(o,i);RP(e,s,r,jP,i),bp(e,s,r,1,i,null,l=>bN(o,l,i)),XY(e,o,s,r,i);const c=D("tawCanvas");return c&&AX(c).poser(s,UP(t,n),a,s1()),!0}function jP(){const e=D("tawCanvas");return Un&&e?Un.mesurerQuestion(e):null}function MX(e,t){if(!(!us&&(e??0)<=0&&t.alpha<=0)){if(!us){const n=D("tawStage");if(!n)return;us=pN(n)}us.annonce(e),us.etiquette(t.texte,t.alpha,t)}}function wX(){const e=u.gcQuestion,t=qY(),n=D("tawCanvas");if(!e||!n||!t.length&&!ul)return;if(!ul){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),ul={racine:l,boutons:new Map,ecrit:""}}const o=ul,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",Vv(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),aM(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function AX(e){return Un||(Un=iX(D("tawStage")??e.parentElement??document.body),Tb=aX(e,()=>({ch:u.gcChoix,b:ys(u.width,u.height),ouvert:s1()})),V0=t=>{const n=u.gcChoix;if(!(!n||!s1())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")DN(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||RN(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",V0,!0),Un.racine.addEventListener("click",t=>{s1()||(t.preventDefault(),t.stopPropagation())},!0),Un)}function s1(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&xN(u.gcTube)}function CX(){Un?.retirer(),Un=null,ul?.racine.remove(),ul=null,us?.retirer(),us=null,FY(),ZY(),QY(),Tb?.(),Tb=null,V0&&window.removeEventListener("keydown",V0,!0),V0=null}function kX(){CX(),fa={masque:"",stick:"",bandeau:""}}Id(kX);let v,i1=null;function _o(e){return i1??e}function LX(e){v=e}let BA=!1,FA=!1;function EX(e,t){if(e===BA&&t===FA)return;BA=e,FA=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function vp(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function SX(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;vp(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;vp(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function GP(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function zP(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);GP(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function VP(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);GP(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Db(e,t){v.fillStyle=e;for(let n=0;n<4;n++)zP(t,n);v.fillStyle=Fd(e,.35);for(let n=0;n<4;n++)VP(t,n)}function PX(e,t,n){v.fillStyle=e,zP(t,n),v.fillStyle=Fd(e,.35),VP(t,n)}function JP(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function TX(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function Rb(e,t){if(e.muet)return;const n=Zg(e),o=(.3+.7*z((e.life??0)/Math.max(1,e.fuse??1),0,1))*Tl;v.save(),v.globalAlpha=o,v.strokeStyle=W,v.fillStyle=W,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*TX(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Lh(e){return e==="mote"?Wa:Oi}function DX(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-um/2)}function WP(e,t,n,o,r,s=fm.lavis){FE(v,e,t,n,o,r,s)}function HP(e){const{couleur:t,alpha:n}=Qh(e*Vr.terniT,ku);return{couleur:t,alpha:n,queue:Fd(t,Li.encre),alphaQueue:n*Li.opacite}}function RX(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=HP(e.terni);PY(v,e,t,n)}function BX(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=HP(e.terni);TY(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,WP(0,0,e.largeur,t,e.a*n),v.restore())}function Bb(e){const t=e.y??0;if(e.t==="bomb"){const o=Rd(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Bd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function FX(e){const t=e.gc,n=tM(e),o=u.gcT,r=e.x-t.x0,s=Ti(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Ja:_o(nt):_o(W),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&$A(a.poly,r,s);v.fill();for(let a=i?Na:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||YP(Aj(l))!==a||(c||v.beginPath(),$A(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/Na,v.fill())}v.globalAlpha=n,Tl=n*jE(e),(e.t==="bomb"||e.t==="bombsq")&&Tl>0&&Rb(e,Bb(e)),Tl=1,v.globalAlpha=1}const Na=8;function YP(e){return Math.max(0,Math.min(Na,Math.round(e*Na)))}function $A(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let Tl=1,g0=1;function Fb(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Ja:_o(nt);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??be;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Db(An(Lh("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Qh(e.terni,An(Oi),Rr),o=n?n.couleur:An(Lh("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Qh(e.terni,An(Oi),Rr),o=n?n.couleur:An(Lh("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?PX(o,s,e.branche):Db(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:An(Lh("mote")),alpha:1}:Qh(e.terni,An(Wa)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=um,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=_o(nt);const n=yC(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=_o(W);for(const{cote:n,rect:o}of _s(e,u.height)){const[r,s,i,a]=o,c=DE(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=_o(W),v.strokeStyle=_o(W),v.lineWidth=2;const n=Rd(e);v.beginPath(),v.arc(e.x,t,n,0,7),ep(e)?v.stroke():v.fill(),Rb(e,Bb(e));return}if(e.t==="bombsq"){v.fillStyle=_o(W),v.strokeStyle=_o(W),v.lineWidth=2;const n=Bd(e);vp(e.x-n,t-n,n*2,n*2,3),ep(e)?v.stroke():v.fill(),Rb(e,Bb(e));return}if(e.t==="heart"){const n=e.rare?Wa:ku,o=e.rare&&!Z()?kJ(e.battu??0):1,r=(e.s??0)*eM*o;WP(e.x,t,r,n,1,fm.cueilli),e.rare&&(v.globalAlpha=.75*g0,v.strokeStyle=Fd(n,.35),v.lineWidth=.8,v.beginPath(),BE(v,e.x,t,r+fn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=_o(W),v.strokeStyle=_o(W),v.lineWidth=2,SX(e)}function $X(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function IA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*$X(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const qA=new WeakMap;function IX(e){const t=en()*hn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*hn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=W;const i=t*QR+gv()*hn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(qA.get(e)??0)+1;qA.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,IA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,IA(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function _A(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=He,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=W,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=W,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function XP(e,t,n=1){_A(2,-5,e,t,n),_A(2,5,e,t,n)}function qX(){v.strokeStyle=He,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function OA(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=W,v.lineWidth=1,v.lineJoin="round",v.fillStyle=Cf(He,et.papier),vp(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=sJ(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=He,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=$M(r),v.fillStyle=W,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(U0[0]).width,M=v.measureText(U0[1]).width,x=-sb(s,b,M,r)/2;for(const A of ZV(s,b,M,r))v.fillText(U0[A.i],x+A.x,.5);v.restore()}function $M(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function _X(){if(u.apercu)return;const{bulles:e}=u.peur,t=Z(),n=t?oJ(Jm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=$M(et.corps);const o=v.measureText(U0[0]).width,r=v.measureText(U0[1]).width;if(t){const s=sb(n,o,r,et.corps)+2*rJ,i=l9(u.birdX,u.birdY,s,u.width);OA(i.x,i.y,s,i.h,et.corps,n,0,1,1,i.tx,i.ty)}else{const s=sb(1,o,r,et.corps);for(const i of e){const a=nJ(i,s,u.width,u.height);OA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function UA(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=$M(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=He,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=W,v.fillText(e,0,.5),v.restore()}function OX(){if(!u.apercu){if(Z()){const e=hJ(l9(u.birdX,u.birdY,0,u.width).h);e&&UA(e.texte,e.x,e.y,jt.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=dJ(e);UA(u9(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function UX(){const e=u.cueillette;if(!e||Z())return;const t=PJ(e.age);t!==null&&Fb({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Wa:ku,o=SJ(e.age);for(const r of e.rare?LJ(e.age):o?[o]:[])v.strokeStyle=Cf(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const Ic=[2,80,87],a1=[40,171,186],NX=[74,145,159],jf=()=>Em(NX),$b=[1,99,111],NA=[24,102,113],KP=[15,109,122],QX=[171,211,235],jX=[3,79,88],Ln=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,GX=18;function pn(e,t){const n=1/(Qs()||1),o=Math.min(255,(Ic[0]+(a1[0]-Ic[0])*e)*n),r=Math.min(255,(Ic[1]+(a1[1]-Ic[1])*e)*n),s=Math.min(255,(Ic[2]+(a1[2]-Ic[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function IM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function vi(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?FF(l,r,s):[0,0],h=e*(1+t*(.5+.5*IM(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function Mp(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function Mi(e,t=!0){const n=e.length,o=Mp(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=Mp(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function QA(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=z((.5+.5*IM(l-n*1.7,t*1.4))*o,0,1),d=Mp(e,a===0?i-1:a-1,a),h=Mp(e,a,c),p=e[a];v.strokeStyle=pn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let vg=null;function zX(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function VX(){if(u.bouOn){const e=u.bouPh,t=te.r,n=te.dur-u.bouT-(Z()?0:te.ondeImplo),o=z(n/GX,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=te.endWin){const x=u.bouT/te.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(u.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,Ln(jf(),0)),h.addColorStop(.66,Ln(jf(),(.06*r).toFixed(3))),h.addColorStop(.88,Ln($b,(.18*r).toFixed(3))),h.addColorStop(1,Ln($b,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=vi(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=pn(.06,.2*r),Mi(y),Mi(vi(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=vi(t*p,.3+a,e*.85+.6,m,g,f),M=vi(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=pn(.22,.42*r),Mi(b),Mi(M,!1),v.fill("evenodd"),QA(b,e*.85,m,i,r,1.1),QA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*IM(A,e*.7+x*.13),k=(.86+.04*Math.sin(e*.9+x))*t,E=k+(.1+.12*w)*t,C=.16*Math.sin(e*.6+x*1.7),S=z(w*i,0,1);v.strokeStyle=pn(S,(.1+.3*S)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*k,Math.sin(A)*k);const T=A+C,P=(k+E)/2;v.quadraticCurveTo(Math.cos(T)*P,Math.sin(T)*P,Math.cos(A+C*.4)*E,Math.sin(A+C*.4)*E),v.stroke()}vg??=zX();for(const x of vg){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=z((A-.76)/.4,0,1)*i;v.fillStyle=pn(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else vg=null;tK(),oK(),rK(),iK()}function JX(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!Z()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=Ln(jf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,Ln(NA,0)),r.addColorStop(1,Ln(NA,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const WX={bleue:Ui,rouge:Cu};function HX(){if(!Z())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=Cf(An(WX[e.cote]),Number((ut.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function YX(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,te.r*.8,u.birdX,u.birdY,te.chaleurR);return e.addColorStop(0,Ln(a1,.95)),e.addColorStop(.25,Ln(jf(),.8)),e.addColorStop(.6,Ln($b,.35)),e.addColorStop(1,Ln(KP,0)),e}function XX(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function KX(e){const t=te.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??be;return Math.abs(z(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function ZX(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function eK(e){const t=e.bouFis;if(!t)return;const n=z((t.t+1)/te.fisDur,0,1),o=e.w??be,r=ZX(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of _s(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=z(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=pn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function tK(){if(u.bouOnde<0||!u.bouOn||Z())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=te.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<te.ondeImplo){const a=u.bouOnde/te.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(Mi(vi(f,.08,s*.9,s*.3)),v.strokeStyle=pn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,Ln(QX,(.85*d).toFixed(3))),h.addColorStop(.5,Ln(jf(),(.45*d).toFixed(3))),h.addColorStop(1,Ln(KP,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-te.ondeImplo)/te.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;Mi(vi(l,.1,s*.9,s*.3)),v.fillStyle=pn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=pn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);Mi(vi(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=pn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function nK(e,t){if(e===0){JP(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function oK(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?z(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),nK(e.forme,e.s),v.globalAlpha=t,v.fillStyle=W,v.fill(),v.fillStyle=pn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function rK(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=z(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=pn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=nt):(v.globalAlpha=1,v.fillStyle=pn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function sK(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?Ln(jX,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function iK(){if(u.bouPop<0)return;const e=u.bouPop/kC,t=1-(1-e)*(1-e)*(1-e),n=te.r+(u.bouPopR*1.05-te.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=pn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),Mi(vi(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=pn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function aK(){const{braise:e}=u;if(!e)return;v.save();const t=An(Oi);v.fillStyle=t;const n=e.noir?[]:fv(e,Rr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!Z()?ek(e.trem,Rr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=KE(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{ZE(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}Db(t,e.s),v.restore()}function cK(){const{relic:e}=u;if(!e)return;v.save();const t=An(Wa);if(!u.injecting){v.fillStyle=t;for(const r of fv(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!Z()?ek(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=DX(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=um,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function lK(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=An(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=An(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function uK(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function fK(){if(u.shards.length){v.save();for(const e of u.shards){let t=z(e.s/6,.25,1);if(e.a!==void 0&&(t*=z(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of uK(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?vv(e.col):W,v.fill(),v.restore()}}v.restore()}}function dK(){if(u.pulses.length){v.save(),v.strokeStyle=W,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/I8;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function hK(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=z(z(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let Mg=!1;function pK(){v.globalAlpha=1;for(const e of gV(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>MC(i.glycine??0,i.life/i.maxLife*NS(i)*wC(bm,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function mK(){const e=u.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=DI(u.gcT);if(t<=.01)return;const n=Ul(Qr(),Ss()),o=Ge.lisere.largeur;for(let r=Na;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||Ps(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?YP(tM(a)):Na)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&ep(a))!==s)){for(const l of nj(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Ge.lisere.force*t*r/Na,v.lineWidth=s?Zv+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function ZP(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=W,v.strokeStyle=W,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(gK()||bK()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!Mg){Mg=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),ZP(e),v.restore(),Mg=!1;return}const n=hO();if(u.dlBoule>0||n>0){LK(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const x=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/x)%2===1}const r=u.rebuildT>0?1-u.rebuildT/B8:1;if(u.rebuildT>0){v.save(),v.fillStyle=W;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const k=2.2+x*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(A)*w,u.birdY+Math.sin(A)*w),v.rotate(A+r*3),JP(0,0,k),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=Tu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=Z(),a=u.gcPhase==="montee"?e7(u.gcT,i):0,c=u.gcPhase==="montee"?qM(u.gcT,i):0,l=u.gcPremier,f=u.gcT-Qe.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?x=>(l.noirZephyr.get(x)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(x,A)=>(l.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>qa||d;g&&(v.save(),xp(v,a,0,0,1,h));const y=bJ(s.rot,i);y?(v.beginPath(),SF(s.queue).forEach((x,A)=>{const[w,k]=y(x);A?v.lineTo(w,k):v.moveTo(w,k)}),v.closePath()):xm(v,s.queue),o?v.stroke():v.fill();const b=u.gcPhase==="montee"&&i?yk(u.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=Dv,v.strokeStyle=Ul(Qr(),Ss()),v.stroke(),v.globalAlpha=x,v.strokeStyle=W,v.lineWidth=1.5}g&&v.restore();const M=c>qa||p;if(M){v.save();const x=u.gcPhase==="montee"?gf(u.gcT):0;IP(v,c,oM(x),Gm(x),void 0,m)}if(u.stunTimer>0)v.strokeStyle=W,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=u.cueillette!==null&&TJ(u.cueillette.age),A=u.gcPhase==="montee",w=A?gf(u.gcT):o9(i);if(x)qX();else if(w>.01){const k=A?t7(Vl(u.gcT,i),u.birdX,u.birdY,1,w):KV(...tp(u.lookX,u.lookY),i),E=y?(C,S)=>{const[T,P]=y([C,S],eo.yeux);return[T-C,P-S]}:void 0;pd(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:et.yeux),k,E)}else{const[k,E]=tp(u.lookX,u.lookY);XP(k,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function e7(e,t){return e<mc?_y(Math.max(0,e-Qe.relais),t):_y(e,t)}function qM(e,t){return e<mc?dw(Math.max(0,e-Qe.relais),t):dw(e,t)}function gK(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=Z(),t={x:u.birdX,y:u.birdY},n=Iv(e),o=Jv(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&wg(o,0,o.alpha*(1-o.roule)),o.roule>0&&wg(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=Ul(Qr(),Ss());qP(v,r,o.x,o.y,o.echelle,u.height,s);const i=rM(r)>.01;return wg(o,o.roule,o.alpha,e7(r,!1),i),i&&yK(o,t,n),!0}function yK(e,t,n){const o=u.gcT,r=gf(o),s=Tu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=oM(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=lX(t,n,zU()),p=Ij(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=qM(o,!1);m>=Lf||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>cX(v,g,y,r,m)),v.restore())}function bK(){if(u.gcPhase!=="retour")return!1;const e=br(),t={x:u.width/3,y:u.height*.5},n={x:u.birdX,y:u.birdY},o=Z()?lq(e,t,n):cq(e,bX(u.width,u.height)??t,t,n);return o&&xK(o),!0}function xK(e){const t=Tu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),xm(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,uv(v,e.roule,Ds,t.queue)}v.fillStyle=W,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*ve.reserve.filLarg)/n,v.strokeStyle=W,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Qr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=tp(u.lookX,u.lookY);XP(r,s,t.ouv)}else pd(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function wg(e,t,n,o=0,r=!1){if(o>=Lf)return;const s=Tu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>qa;a&&(v.save(),xp(v,o)),v.fillStyle=W,uv(v,t,Ds,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=Dv/e.echelle,v.strokeStyle=Ul(Qr(),Ss()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:dr(u.gcT).entree,l=gf(u.gcT),f=e.croise?0:qM(u.gcT,!1);c<1&&!r&&f<Lf&&(v.globalAlpha=n*(1-c),f>qa&&(v.save(),IP(v,f,oM(l),Gm(l))),pd(v,Math.max(s.ouv,Math.min(1,l*3)),l,t7({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>qa&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&xp(v,o,e.x,e.y,e.echelle),Im(v,e.x,e.y,Ds*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Ul(Qr(),Ss()),liseA:e.lisere}),v.restore())}function t7(e,t,n,o,r){const[s,i]=tp(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return r9(s,i,a/l*o,c/l*o,r)}function Eh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const vK=[-2.05,-1.35,-.7,-.05,.6,1.25],MK=[-1.75,-.85,.25],wK=10,AK=8,CK=60;function kK(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=W,v.lineCap="round",v.lineWidth=1,vK.forEach((s,i)=>{if((Math.floor(o/AK)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,MK.forEach((s,i)=>{const a=CK,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=He,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function LK(e,t){const n=re.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=h$(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(Eh(p*1.3)-.5)*2.4*h,g=u.birdY-c+(Eh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/wK),b=Eh(y)*Math.PI*2,M=.55+.45*Eh(y+71),x=[u.lookX+(Math.cos(b)*M-u.lookX)*h,u.lookY+(Math.sin(b)*M-u.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),k=d*(1-.18*A);if(p$(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,k),v.rotate(l),v.fillStyle=W,uv(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),pd(v,1-o,h,x),v.restore()}v.restore(),kK(m,g,h),a>0&&kY(v,u.birdX,u.birdY,n*(1+.1*A),u.dlRot,a)}function o2(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),dX(e,t),vX(v,e,t)){p4();return}yX(v,e,t),JX(e,t),sK(),HX(),_X();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),mK();const o=YX();for(const r of u.obs){if(r.dead||Ps(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){FX(r);continue}r.gc&&(g0=tM(r),Tl=g0*jE(r),v.globalAlpha=g0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=tv(r),c=nv(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}Fb(r);const i=r.bouChaud??0;if(i>0||o&&XX(r)&&KX(r)){const a=v.globalAlpha;i>0?(i1=pn(i,1),v.globalAlpha=a*i):(i1=o,v.globalAlpha=a*u.bouFond),Fb(r),i1=null,v.globalAlpha=a}r.bouFis&&eK(r),s&&v.restore(),r.gc&&(g0=1,Tl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=z(r.life/ot.eclatVie,0,1),v.fillStyle=W,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&IX(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=An(Ui),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),EX(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),lK(),aK(),cK(),$H(v),fK(),dK(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=z(r.life/42,0,1),v.fillStyle=r.col||nB,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",pK();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Ja:r.pouvoir===void 0?kF(i):An(HE(r.pouvoir));const a=r.bulle?uV(r):1,c=r.life/r.maxLife*a*wC(r.a??bm,i);if(r.bulle){const l=mV(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,MC(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}hK(u.slowMotes,An(Ui)),xY(v),RX(),UX(),OX(),YU(v,e,t),ZP(n),BX(),VX(),p4(),_G(v,e,t),UG(),yY(),xv(v,Ss()),NG(v),xX(v,e,t)}const jA=24,GA=8;function EK(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Fe+jA,c=n-Fe-jA;for(let l=t*.2;l<=t*.4;l+=GA)for(let f=a;f<=c;f+=GA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,SK(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function SK(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of _s({...e,x:t},r))a=Math.min(a,PK(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-Fe,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/ki*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Fe}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Fe}function PK(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Fe}let la=null,zA=null;function n7(){if(la)return la;const e=L("tawCanvas");return la=qx(e,(t,n)=>{u.width=t,u.height=n,u.birdX=z(u.birdX,Fe,t-Fe),u.birdY=z(u.birdY,dn+Fe,n-dn-Fe)}),LX(la.ctx),u.width=la.width,u.height=la.height,la}const o7=qR(()=>r7());function TK(){const e=D8(),t=e?performance.now():0;o2(),e?.("vol",performance.now()-t)}function Bo(){return zA??=Zi({step:o7.pas,draw:TK}),zA}const VA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function r7(){if(!u.apercu)return vA();const e=VA.map(n=>u[n]),t=vA();return VA.forEach((n,o)=>{u[n]=e[o]}),t}const DK=40;function RK(e){NM({garderTenue:!0},!0),r2(),u.apercu=!0,e&&BK(e(u.width,u.height)),Bo().start()}function BK({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+DK)/t),o2()}function FK(e){if(!u.apercu)return;const t=EK(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function $K({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,f7(),(Ci.actif||OM!==null)&&(fd(u,null),oP()),(!e||!AP())&&MP(),UM(),Lm())}function _M(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function s7(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",Bo().stop(),n2(),D("tawPauseOverlay")?.classList.add("on"),_M(!0))}function i7(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),_M(!1),Bo().start())}function Ib(){u.injecting||u.apercu||(u.phase==="play"?s7():u.phase==="paused"&&i7())}function bce(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",Bo().stop(),n2(),!0)}function xce(){u.phase==="paused"&&(u.phase="play",Bo().start())}function vce(){return u.phase!=="paused"||(u.phase="play",r7(),o2(),u.phase!=="play")?!1:u.injecting?(Bo().start(),!1):(u.phase="paused",!0)}function Mce(e){o7.regler(e)}let OM=null;function wce(e){OM=e}function IK(){u.apercu||Mv()&&(u.slowActive=!0,u.slowTimer=jx,QV())}let c1=0;const qK=["left","top","width","height"];function a7(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function c7(e){for(const t of qK)e.style.removeProperty(t)}function wp(){c1&&window.clearTimeout(c1),c1=0;const e=L("tawStage");e.classList.remove("part","revient"),c7(e)}function _K(){wp();const e=L("tawStage"),t=()=>{wp(),e.classList.remove("show"),r2()};if(!a7(e))return t();e.classList.add("part");const n=Ix(e);if(!(n>1))return t();c1=window.setTimeout(t,n)}let l1=0;function J0(){l1&&window.clearTimeout(l1),l1=0;const e=L("tawResult");e.classList.remove("part"),c7(e)}function OK(){J0();const e=L("tawResult"),t=e.classList.contains("show")&&a7(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=Ix(e);return n>1?(l1=window.setTimeout(J0,n),!0):(J0(),!1)}const l7="distance",u7="duree",JA={libre:"Vol terminé",jour:"Vol du jour"};function UK(){u.phase="over",u.live=!1,Bo().stop(),kM(),Vm(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(L("tawScoreFinal").textContent=`Score ${e}`,Ci.actif){const n=Ci.finir(e);ur("#tawResult .g-over-title").textContent=JA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${Ci.resultat().meilleur}`)}else{const n=S2("zephyr",e);S2(l7,u.progress);const o=Math.floor(u.dureePas/uo);S2(u7,o),At.noterVol({duree:o,score:e,distance:u.progress}),ur("#tawResult .g-over-title").textContent=JA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${T0("zephyr")}`)}_K(),J0(),L("tawResult").classList.add("show")}function r2(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function UM(){D("tawStick")?.classList.add("on")}function NK(){Bo().stop(),Ru(),kM(),Vm(),$x(null),K.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,n2(),wp(),J0(),L("tawStage").classList.remove("show"),L("tawResult").classList.remove("show"),r2()}function f7(){const e=Ci.commencer();$x(e??OM),K.jour(e!==null),TR()}function QK(){$x(null)}function NM({garderTenue:e=!1}={},t=!1){const n=OK();wp();const o=L("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=n7();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Ru(),kM(),Vm(),t?QK():f7(),hF(),RV(),$q(),mP(),oP(),u.phase="play",u.live=!0,(!e||!AP())&&MP(),Fr("tawScore",0),Fr("tawSouffle",0),xd(!1),Qi(),Qk(),UM(),D("tawPauseOverlay")?.classList.remove("on"),_M(!1)}function d7(){Bo().start()}function h7(e={}){NM(e),d7()}function jK(){const e=L("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function GK(){SH(),o2()}function zK(){Bo().stop(),u.phase="suspended"}function VK(e,t=0,n=0,o=e){_H(),D("tiScoreSlot")?.classList.remove("on"),mP();const r=o?S8(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,Qi(),u.relicTimer=$8,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,ym(),mH(u.birdX,u.birdY,t);const i=Math.round(F8*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),L("tawStage").classList.add("show"),L("tawResult").classList.remove("show"),UM(),Bo().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,Bo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,xd(!1)),!o){l0(0),Fr("tawScore",Math.floor(u.score)),Qi(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");l0(r),m&&dt.suivre(m);const g=t>0?Math.max(200,t-zJ):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);Fr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(dt.setValue(w),l0(w),m&&dt.suivre(m),x<1){requestAnimationFrame(b);return}Fr("tawScore",p),dt.setValue(0),l0(0),dt.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let WA=!1;function JK(){if(WA)return;WA=!0,n7(),Fk({onDeath:UK,onRelicCaptured:DH,onStake:(t,n,o)=>{r2(),dt.start(t,n),requestAnimationFrame(()=>dt.toEl("tiScoreSlot")),n>1?dt.porterFerveur(fP(t,n)):dt.setMult(o)}}),tY({togglePause:Ib,activateSlow:IK,fireTirage:VH}),L("tawAgainBtn").addEventListener("click",()=>h7());const e=L("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),Ib()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),i7())}),_x(()=>{u.phase==="play"&&s7()}),Lm()}function WK(e){u.gaugesHeld=e}const Wt={install:JK,start:h7,preparer:NM,envol:d7,placeDeDepart:jK,apercu:RK,choisirDepart:FK,finApercu:$K,stop:NK,suspend:zK,togglePause:Ib,resumeFromInjection:VK,arreterSpectateur:Ru,holdGauges:WK,nameInfo:JH,hideName:GK,features:$k};function Nn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function qb(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function HK(e,t,n){return n?!!(Nn(e)===n||t.some(o=>Nn(o)===n)||n.length>=4&&(qb(n,Nn(e))<=2||t.some(o=>{const r=Nn(o);return r.length>=4&&qb(n,r)<=2}))):!1}function YK(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function p7(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const XK=5,KK=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function ra(e){return Math.max(1,Math.min(XK,e|0))}function ZK(e,t){e&&(t!=null&&(e.textContent=String(t)),Va(e,"juice-pop"))}function eZ(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function QM(e){return e?.querySelector(":scope > .juice-combo")??null}function Ud(e,t,n=!1){if(!e)return;let o=QM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=ra(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Va(o,"bump"),n&&Va(o,"shake")}function m7(e,t){QM(e)?.classList.toggle("warn",t)}function vc(e){const t=QM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function tZ(e){if(K.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Mc(e){const t=e.combo??0,n=ra(t);if(e.scoreEl&&e.scoreValue!=null&&ZK(e.scoreEl,e.scoreValue),e.host&&Ud(e.host,t,e.perfect??!1),K.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&eZ(o,r,s);const i=KK.find(a=>a.at===t);i&&tZ(i.label)}let Ag=null;function g7(){return Ag??=Fx(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Ag=null,e}),Ag}const nZ=`[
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
]`,oZ=`{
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
}`,rZ=`{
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
`,Ar=JSON.parse(nZ),sZ=JSON.parse(oZ),iZ=JSON.parse(rZ);function y7(e){return sZ[e]??null}function aZ(e){return iZ[e]??null}function y0(e){return e!==""&&e!=="—"}function cZ(e){return y0(e)?e.split(" et "):[]}const HA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function lZ(e,t){return HA[e.kind]===HA[t.kind]}function YA(e,t){return Nn(e.title)===t||e.accepted.some(n=>Nn(n)===t)}function uZ(e,t,n){return HK(e.title,e.accepted,t)?YA(e,t)?!0:!n.some(o=>o!==e&&YA(o,t)):!1}function wc(e,t){L(e).addEventListener("click",()=>{K.active||t()})}const Ap=new Set;function b7(e){return Ap.add(e),()=>Ap.delete(e)}function Ace(e){for(const t of Ap)e?t.figer():t.rendre()}function Cce(){for(const e of[...Ap])e.ecouler()}function Nd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}K.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return b7({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const Cg=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],fZ=["1","2","3","4","5","6","7","8","9","0"],dZ=["W","X","C","V","B","N","'","-"],jM="⌫",XA="123",hZ="ABC";function pZ(e,t){return t===jM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function qc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===jM&&n.setAttribute("aria-label","Effacer"),n}function Sh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function x7(e,t){const n=Sh(Cg[0].map(c=>qc(c))),o=qc(XA,"large");e.append(n,Sh(Cg[1].map(c=>qc(c))),Sh([...dZ.map(c=>qc(c)),qc(jM,"large")]),Sh([o,qc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?fZ:Cg[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?hZ:XA};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=pZ(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(dd),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const mZ="(orientation: landscape) and (max-height: 500px)",qr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},v7=42,gZ=24,Dl=e=>Math.min(1,Math.max(0,e)),_b=e=>e*e*(3-2*e),M7=e=>1-(1-e)**3;function Ta(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function w7(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function A7(){return matchMedia(mZ).matches}function yZ(e,t,n,o=qr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Dl((e-t*s)/r)}function bZ(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,v7-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function C7(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function k7(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function GM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function xZ(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function L7(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/qr.duree):Math.max(n,t-c/qr.retour)},i=Zi({step(){return s(1e3/uo),t!==n},draw:r}),a=c=>{n=c,w7()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){A7()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*qr.retour):0,pas(c){s(c),r()}}}function vZ(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Ta(e,s,1)*t,y:Ta(e,s,2)*n,rayon:n*.5+Ta(e,s,4)*n*.45,retard:Ta(e,s,3)*.32}))}function MZ(e,t){const{style:n}=e.el;if(t<=0){E7(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-_b(Dl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(qr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),GM(n);return}n.filter=`blur(${(_b(Dl(t*1.7))*qr.flou).toFixed(2)}px)`,k7(n,C7(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*M7(Dl((t-o.retard)/.62))}))))}function E7(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),GM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function S7(e,t){let n=[];return L7({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=bZ(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:vZ(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>MZ(r,yZ(o,s,n.length)))},rendre(){for(const o of n)E7(o),o.eau.remove();n=[]}})}function wZ(e,t,n=gZ){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+Ta(f,d,7)*.4)*a,p=r+(f+.3+Ta(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function AZ(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function CZ(e,t){let n=null,o=[];return L7({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=wZ(r,AZ(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,v7-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+Ta(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-qr.ecart);n.style.opacity=(1-_b(Dl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(qr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),k7(n.style,C7(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*M7(Dl((r-i.d*qr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),GM(n.style),delete n.dataset.eau),n=null,o=[]}})}const Cp=new WeakMap;function P7(e){const t=Cp.get(e);t!==void 0&&clearTimeout(t),Cp.delete(e)}function T7(e){P7(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function s2(e,t=!1){P7(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!A7()||w7()){e.classList.remove("part"),ae(e);return}e.classList.add("part"),Cp.set(e,setTimeout(()=>{Cp.delete(e),e.classList.remove("part"),ae(e)},qr.listePart))}const kZ={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function LZ(e,t,n,o=Math.random){const r=kZ,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const b=c(g,y,l);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-l.h-r.marge;b+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,b,l.w,l.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,l.w,l.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const Ph=2e4,D7=45e3,KA=4e3,ZA=.45,EZ=2400,SZ=2600,PZ=3800,TZ=2e3,DZ=2400,RZ=[0,.2,.4,.55,.7];let i2=!1,da=[],pr=null,W0=0,bs=0,co=!1,H0=0,ns=0,Y0=3,kp=0,er=!1,Tr=0,Lp=!0,zM=0,Ze=!1,wi=[],Ep=0,oi=0,Ob=[],a2=[],Gf=0,ri=[];const Sp=new Set,sc=S7(()=>L("stage"),()=>ri.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function BZ(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function FZ(){const e=Ze?RZ[Math.min(4,Math.max(0,K.level-1))]:Math.min(1,zM/8);return{cap:ZA-(ZA-.2)*e,start:KA+(8e3-KA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function $Z(){if(Ze){const t=Ar.filter(n=>n.tier===K.level);return w1("pixele",t.length?t:Ar,n=>n.title)}da.length||(da=Kt(Ar.map((t,n)=>n)));let e=da.pop();return pr&&Ar[e].title===pr.title&&da.length&&(da.unshift(e),e=da.pop()),Ar[e]}function IZ(e){const t=L("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=LZ(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const qZ=/[a-z0-9\u00c0-\u024f]/i;function R7(e){return qZ.test(e)}function _Z(e){const t=[...e].map(R7),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Kt(n.filter(i=>!o(i)));return r.concat(s)}function OZ(e,t){return t>0&&e>=t?1:0}function UZ(e){Ob=[...e].map(n=>({ch:n,letter:R7(n)})),a2=_Z(e),Gf=0;const t=L("amask");t.style.setProperty("--mask-n",String(Ob.length)),t.classList.remove("rate")}function Ub(){const e=new Set(a2.slice(0,Gf)),t=L("amask");ae(t),Ob.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function NZ(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),Sp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);Sp.add(a)})}function B7(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function VM(){for(const e of Sp)clearInterval(e);Sp.clear()}function QZ(e){const t=document.createElement("span");t.className="flag";const n=aZ(e);return n?(t.innerHTML=n,t):(g7().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function jZ(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=y7(e.val)??"";else if(e.kind==="pays")t.append(...cZ(e.val).map(QZ),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?p7(n):n}return t}function X0(){pr=$Z();const e=pr;cancelAnimationFrame(bs),co=!0,L("result").textContent="",L("result").className="result";const t=L("answer");t.value="",t.disabled=!1,L("go").disabled=!1,L("go").textContent="Valider",ic(),sc.oublier(),t.focus(),UZ(e.title),Ub();const n=YK(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(y0),r=[];n.forEach((y,b)=>{const M=n.length>1?EZ*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:SZ}),y0(e.year)&&r.push({kind:"year",val:e.year,at:PZ}),y0(e.studio)&&r.push({kind:"studio",val:e.studio,at:TZ}),y7(e.title)&&r.push({kind:"motif",val:e.title,at:DZ}),y0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Ph-6e3,a=Kt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),VM();const c=L("stage");ae(c),ri=[{kind:"categorie",val:p7(e.kind),at:0},...a].map(y=>{const b=jZ(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),IZ(ri);const f=FZ(),d=Ze?0:Math.floor(a2.length*f.cap);let h=!1;W0=performance.now();let p=0,m=W0;const g=y=>{if(oi){m=y,bs=requestAnimationFrame(g);return}const b=y-W0,M=Math.min(1,b/Ph),x=sc.enCours();x||(p+=y-m),m=y;let A=0;Ze?A=F7(y):L("timebar").style.width=`${100-M*100}%`;const w=L("score").parentElement;if(m7(w,co&&(Ze?A:M)>.82&&ns>=2),!x)if(b>=Ph-f.finalWin){if(!h){h=!0;for(const C of ri)C.shown=!0,C.gone=!1,C.el.classList.add("in"),C.kind==="year"&&B7(C.el,C.val)}}else for(const C of ri)!C.shown&&p>=C.at&&(C.shown=!0,C.el.classList.add("in"),C.hideAt=p+BZ(C.kind)*f.flashMul,C.kind==="year"&&NZ(C.el,C.val)),C.shown&&!C.gone&&p>=C.hideAt&&(C.gone=!0,C.el.classList.remove("in"));const k=p-f.start,E=Ze?OZ(ri.filter(C=>C.shown).length,ri.length):k<=0?0:Math.min(d,Math.floor(d*Math.min(1,k/(Ph-f.start))));if(E>Gf&&(Gf=E,Ub()),Ze?A>=1:M>=1){ru(!1);return}co&&(bs=requestAnimationFrame(g))};bs=requestAnimationFrame(g)}function F7(e){const t=Math.min(1,(e-Ep)/D7);return L("timebar").style.width=`${100-t*100}%`,K.showTime(1-t),t}function $7(e){!oi&&F7(e)>=1||(bs=requestAnimationFrame($7))}function e6(){if(Tr=0,Ze&&K.ecoule){er=!0,L("go").disabled=!0,jb();return}X0()}function ru(e){if(!pr)return;const t=pr;co=!1,cancelAnimationFrame(bs);const n=e&&sc.enCours();ic(e);const o=e?0:sc.retourRestant();K.signaler(e?"manche-gagnee":"manche-ratee",e?null:L("answer")),e&&(At.reconnaitre("pixele",t.title),At.mesurer("pixele",Math.round(performance.now()-W0)));const r=L("score").parentElement;m7(r,!1);let s=!1;const i=L("answer");i.disabled=!0,e&&(i.value=""),L("go").disabled=e||Ze,e||(L("go").textContent="Suivant"),VM();for(const a of n?[]:ri)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&B7(a.el,a.val);if(Gf=a2.length,Ub(),L("amask").classList.toggle("rate",!e),Ze||(L("timebar").style.width="0%"),e){ns++;const c=100*(Ze?1:ra(ns));H0+=c,zM++,ns>kp&&(kp=ns),Mc({scoreEl:L("score"),scoreValue:H0,gain:c,host:r,combo:ns,perfect:!0}),L("result").className="result bad",ae(L("result")),Ze&&(wi.push(!0),Qb(),Cs(wi)&&(er=!0,L("go").disabled=!0,jb())),er||(Tr=setTimeout(e6,o+Jl))}else ns=0,vc(r),Y0--,Ns("aLives",Y0,Ze?Qt:3),L("result").className="result bad",ae(L("result")),Ze?(wi.push(!1),Qb(),s=Cs(wi)||K.ecoule,s||(Tr=setTimeout(e6,o+Rs))):s=Y0<=0;L("score").textContent=String(H0),L("streak").textContent=String(ns),Ze&&!er&&!s&&(bs=requestAnimationFrame($7)),s&&(er=!0,L("go").disabled=!0,Tr=setTimeout(()=>{Tr=0,jb()},o+Rs))}function Nb(e){if(!co||!pr)return;const t=Nn(e);if(t){if(uZ(pr,t,Ar)){ru(!0);return}ru(!1)}}let Bi=[],jo=-1;function ic(e=!1){s2(L("sug")),Bi=[],jo=-1,e||sc.fermer()}function I7(){const e=L("sug");ae(e),Bi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===jo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function GZ(){const e=Nn(L("answer").value),t=pr;if(!co||!t||e.length<1){ic();return}if(Bi=Ar.filter(n=>lZ(n,t)&&Nn(n.title).includes(e)).slice(0,6),!Bi.length){ic();return}jo=-1,I7(),T7(L("sug")),sc.ouvrir()}function t6(e){const t=Bi[e];t&&(L("answer").value=t.title,ic(!0),Nb(t.title))}function Qb(){const e=D("aRemain");if(!e)return;if(!Ze){e.style.display="none";return}const t=hc(wi);e.textContent=pc(t),e.style.display="",K.showDiamonds(t)}function jb(){er=!0,co=!1,cancelAnimationFrame(bs),L("go").disabled=!0,L("answer").disabled=!0;const e=Ze&&!K.ecoule&&Au(wi);bc("aOver",e);const t=L("aOverSub");ae(t),Ze?(K.report(e),L("aOverScore").textContent=`${wi.filter(Boolean).length} / ${Ki}`,t.style.display="none"):(L("aOverScore").textContent=`Score ${H0}`,t.style.display="",t.append(`Série max ${kp}`)),Ze||L("aPlay").classList.add("aend"),L("aOver").classList.add("show")}function q7(){Tr&&clearTimeout(Tr),Tr=0}function _7(){q7(),Ze=K.active,wi=[],H0=0,ns=0,zM=0,Y0=Ze?Qt:3,kp=0,er=!1,L("score").textContent="0",L("streak").textContent="0",Ud(L("score").parentElement,0),Ns("aLives",Y0,Ze?Qt:3),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend"),L("go").disabled=!1,L("answer").disabled=!1,da=[],co=!1,L("result").textContent="",L("result").className="result",Qb()}function Gb(){i2=!0,_7(),Lp=!1,L("aIntro").classList.remove("show"),L("aPlay").style.display="",Ep=performance.now(),X0()}function zZ(){i2=!0,Lp=!0,_7(),L("aPlay").style.display="none",L("aIntro").classList.add("show")}function VZ(){q7(),i2=!1,co=!1,cancelAnimationFrame(bs),VM(),ic(),s2(L("sug"),!0),sc.oublier(),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend")}let n6=!1;function JZ(){if(n6)return;n6=!0;const e=L("answer");e.addEventListener("input",GZ),x7(L("aClavier"),e),L("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&t6(Number(n.dataset.i))}),L("go").addEventListener("click",()=>{er||Lp||Tr||(co?e.value.trim()?Nb(e.value):ru(!1):X0())}),L("aGoBtn").addEventListener("click",Gb),wc("aOverAgain",Gb),yr(t=>{if(!i2)return!1;if(Tr)return t.key==="Enter";if(er)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(Lp)return!1;const n=L("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),jo+=t.key==="ArrowDown"?1:-1,jo<0&&(jo=Bi.length-1),jo>=Bi.length&&(jo=0),e.value=Bi[jo].title,I7(),!0):t.key==="Escape"?(ic(),!0):t.key!=="Enter"?!1:n&&jo>=0?(t.preventDefault(),t6(jo),!0):co?(e.value.trim()?Nb(e.value):X0(),!0):(X0(),!0)},{section:"game",allowWhileTyping:!0})}function WZ(){er||!co||!pr||ru(!1)}function HZ(){er||!co||!pr||ru(!0)}b7({figer(){Ze&&!oi&&(oi=performance.now())},rendre(){if(!oi)return;const e=performance.now()-oi;oi=0,W0+=e,Ep+=e},ecouler(){if(!Ze)return;oi=0,Ep=performance.now()-D7-1}});const YZ={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:zZ,stop:VZ,begin:Gb,passer:WZ,reussir:HZ},Qd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],XZ=Qd.length,JM=3,O7=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],zb=O7.length,KZ=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],o6={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},ZZ=4e4;let b0=0,Da=1,Pp=JM,Aa=0,ht=!1,Ai=[],ar=2,ui=2,Qa=[],Fs=[],tr=0,pt="idle",U7=0;const Tp=new Set;function WM(e,t){const n=setTimeout(()=>{Tp.delete(n),e()},t);Tp.add(n)}function Bu(){for(const e of Tp)clearTimeout(e);Tp.clear()}const c2=Nd({fillId:"mtimeFill",duration:ZZ,onExpire:()=>{!ht||pt==="over"||Wb(!1)}}),N7=e=>O7[Math.min(e,zb)-1];function eee(e){const t=N7(e)[2];return e<=zb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-zb)))}const r6=e=>25*e;function tee(e){const t=K.level,n=KZ[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function nee(e){return cd([...Array(Qd.length).keys()]).slice(0,e)}const kg=e=>`var(${Qd[e].jeton})`;function Vb(){const e=L("mhud");ae(e);const t=hc(Ai);if(ht){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=pc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Ns("mLives",Pp,ht?Qt:JM),ht&&K.showDiamonds(t)}function oee(){const e=L("mgrid");ae(e),e.style.gridTemplateColumns=`repeat(${ui},1fr)`,e.style.width=o6[ui]??o6[4];for(let t=0;t<ar;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{pt==="recall"&&(tr=t,Ji())}),e.appendChild(n)}}function Ji(){Array.from(L("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),pt==="observe"){t.style.backgroundColor=kg(Qa[n]);return}if(pt==="reveal"){t.style.backgroundColor=kg(Qa[n]),Fs[n]===Qa[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=Fs[n];t.style.backgroundColor=r>=0?kg(r):"transparent",pt==="recall"&&n===tr&&t.classList.add("m-cur")})}function ree(){const e=L("mswatches");ae(e),Qd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>G7(n)),e.appendChild(o)})}function Q7(e){for(const t of lo("#mswatches button"))t.disabled=e}function Jb(){Bu();const e=ht?tee(Math.min(Ai.length,2)):N7(Da);ar=Math.min(e[0],XZ),ui=e[1],Qa=nee(ar),Fs=new Array(ar).fill(-1),tr=0,pt="idle",oee(),Vb(),Ji(),L("mrecall").classList.add("hidden"),L("mresult").classList.remove("show"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner")),WM(j7,950)}function j7(){if(L("mstartBtn").classList.add("hidden"),pt="observe",U7=performance.now(),Ji(),ae(L("mbanner")),ht){const e=L("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}WM(l2,eee(Da))}function s6(){pt==="observe"&&(L("mstartBtn").classList.add("hidden"),l2())}function l2(){pt="recall",Fs=new Array(ar).fill(-1),tr=0,L("mrecall").classList.remove("hidden"),L("mvalidBtn").disabled=!1,Q7(!1),ae(L("mbanner")),Ji()}function G7(e){pt==="recall"&&(Fs[tr]=e,tr=Math.min(ar-1,tr+1),Ji())}function Dp(){if(pt!=="recall")return;pt="reveal",L("mvalidBtn").disabled=!0,Q7(!0);let e=0;for(let r=0;r<ar;r++)Fs[r]===Qa[r]&&e++;Ji();const t=e===ar;t&&At.mesurer("memoire",Math.round(performance.now()-U7));const n=Qa.findIndex((r,s)=>Fs[s]!==r);K.signaler(t?"manche-gagnee":"manche-ratee",t?null:L("mgrid").children[n]??null);const o=L("mhud");if(t){b0++;const r=r6(Da)*e*(ht?1:ra(b0));Aa+=r,L("mtotal").textContent=String(Aa),Mc({scoreEl:L("mtotal"),scoreValue:Aa,gain:r,host:o,combo:b0,perfect:!0})}else b0=0,Aa+=r6(Da)*e,L("mtotal").textContent=String(Aa),vc(o),Pp--,Vb();if(ht&&(Ai.push(t),Vb()),!t){const r=L("mbanner");ae(r);const s=document.createElement("b");s.textContent=`${e}/${ar}`,r.append(s," cases")}ht&&Cs(Ai)&&c2.pause(),WM(()=>{if(ht){if(Cs(Ai)){Wb(Au(Ai));return}Da++,Jb();return}if(Pp<=0){Wb(!1);return}t&&Da++,Jb()},t?Jl:Rs)}function Wb(e){Bu(),c2.stop(),pt="over",ht||(L("mrecall").classList.add("hidden"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner"))),bc("mresult",e),ht?(K.report(e),L("mgain").textContent=`${Ai.filter(Boolean).length} / ${Ki}`):L("mgain").textContent=`Total ${Aa} points`,L("mroundName").textContent="",ht||L("mPlay").classList.add("mend"),L("mresult").classList.add("show")}function z7(){Bu(),ht=K.active,Ai=[],Da=ht?5:1,Pp=ht?Qt:JM,Aa=0,b0=0,Ud(L("mhud"),0),L("mtotal").textContent="0",L("mPlay").classList.remove("mend"),L("mPlay").classList.toggle("mdefi",ht),L("mresult").classList.remove("show"),ree(),L("mswatches").classList.remove("hidden"),Jb(),c2.start(ht)}function see(){L("mPlay").style.display="none",L("mTotalWrap").style.display="none",L("mIntro").classList.add("show")}function iee(){Bu(),c2.stop(),pt="idle",L("mrecall").classList.add("hidden");const e=L("mswatches");e.classList.add("hidden"),ae(e),L("mresult").classList.remove("show"),L("mPlay").classList.remove("mend")}function V7(){L("mIntro").classList.remove("show"),L("mPlay").style.display="",z7()}let i6=!1;function aee(){i6||(i6=!0,L("mstartBtn").addEventListener("click",()=>{ht?s6():j7()}),L("mvalidBtn").addEventListener("click",Dp),wc("mnextBtn",z7),L("mGoBtn").addEventListener("click",V7),yr(e=>{if(ht&&pt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),s6(),!0;if(pt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(ar/ui);let o=Math.floor(tr/ui),r=tr%ui;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(ui-1,r+1));const s=o*ui+r;return s<ar&&(tr=s),Ji(),!0}if(t==="Enter")return e.preventDefault(),Dp(),!0;if(t==="Backspace")return e.preventDefault(),Fs[tr]=-1,Ji(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Qd.length&&(e.preventDefault(),G7(n-1)),!0}return!1},{section:"memoire"}))}function cee(){!ht||pt==="over"||pt==="reveal"||(Bu(),L("mstartBtn").classList.add("hidden"),pt!=="recall"&&l2(),Dp())}function lee(){!ht||pt==="over"||pt==="reveal"||(Bu(),L("mstartBtn").classList.add("hidden"),pt!=="recall"&&l2(),Fs=[...Qa],Dp())}const uee={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:see,stop:iee,begin:V7,passer:cee,reussir:lee};let Lg=null;function J7(){return Lg??=Fx(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Lg=null,e}),Lg}function fee(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const dee=1.5,hee=1.04;function pee(e){const[t,n,o,r]=e,s=HM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function HM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*dee,Math.max(t,n)*hee)}const mee=.1,gee=.1,a6=new WeakMap;function W7(e){let t=a6.get(e);return t||(t=yee(e.d),a6.set(e,t)),t}function yee(e){const t=bee(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*mee),r=c6(o.map(c=>c.boite)),s=Mee(r),i=HM(r)*gee,a=t.filter(c=>o.includes(c)||wee(c.boite,s)||Aee(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:c6(a.map(c=>c.boite))}}function bee(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:vee(f),aire:xee(f)})}return t}function xee(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function vee(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function c6(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function Mee(e){const[t,n,o,r]=e,s=HM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function wee(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function Aee(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const H7=["contour","drapeau","capitale"],Y7=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),Cee=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function kee(e){return H7.filter(t=>!(t==="capitale"&&Y7.has(e.fr))&&!(t==="drapeau"&&Cee.has(e.fr)))}function Lee(){const e=new URLSearchParams(location.search).get("forme");return H7.find(t=>t===e)??null}function Eee(e,t=_e){const n=kee(e),o=Lee();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function See(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return Y7.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const l6=2,Pee=4;function Tee(e,t,n){const o=Nn(e);if(!o)return null;const r=t.find(c=>Nn(c.fr)===o);if(r)return r;if(o.length<Pee)return null;const s=c=>qb(o,Nn(c.fr));if(n&&s(n)<=l6)return n;let i=null,a=l6+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const YM=[1e3,750,500,300,150],Dee=45e3,u6="http://www.w3.org/2000/svg";let x0=0,mn=null,Ms=0,bn=!1,su=0,K0=0,XM=[],f6=null,iu=3,Ra=0,Do=!1,qe=!1,ac=[],jr=!1,X7=0,Co=[],Rp=new Map,K7={},Hb=0;const Bp=new Set;function Fp(e,t){const n=setTimeout(()=>{Bp.delete(n),e()},t);Bp.add(n)}function Z7(){for(const e of Bp)clearTimeout(e);Bp.clear()}const KM=Nd({fillId:"ctimeFill",duration:Dee,onExpire:()=>Ree()});function Ree(){!qe||Do||!mn||(bn=!0,Do=!0,L("canswer").disabled=!0,L("cgo").disabled=!0,Wi(),ZM(mn.fr,!0,!0),vc(ur("#carte .g-hud")),Fp(()=>{jr||f2()},Rs))}function Yb(){return ur("#carte .g-hud")}function u2(){L("cHudTotal").textContent=String(su),L("ctotal").textContent=String(su),Ns("cLives",iu,qe?Qt:3)}function eT(){const e=D("cRemain");if(!e)return;if(!qe){e.style.display="none",e.textContent="";return}const t=hc(ac);e.textContent=pc(t),e.style.display="block",K.showDiamonds(t)}function Bee(e){return Tee(e,Co,mn)}function ZM(e,t,n=!1){const o=L("cmask");ae(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let fs=[],Go=-1,tT=null;const jd=CZ(()=>L("cshape").querySelector("svg"),()=>tT),Gd=S7(()=>L("cshape"),()=>Array.from(L("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Wi(e=!1){s2(L("csug")),fs=[],Go=-1,!e&&(jd.fermer(),Gd.fermer())}function nT(){const e=L("csug");ae(e),fs.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Go&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function Fee(){const e=Nn(L("canswer").value);if(!qe||bn||e.length<1){Wi();return}if(fs=Co.filter(t=>Nn(t.fr).includes(e)).slice(0,6),!fs.length){Wi();return}Go=-1,nT(),T7(L("csug")),jd.ouvrir(),Gd.ouvrir()}function t0(e){if(!qe||bn)return;const t=Bee(e);t&&e3(t===mn)}function e3(e){Wi(e),bn=!0;const t=L("canswer");t.disabled=!0,e&&(t.value=""),L("cgo").disabled=!0,e?Ip(!0,YM[Ms]):(iu--,u2(),Ip(!1,0))}function $ee(){const e=Rp.get(K.level)??[];return w1("carte",e.length?e:Co,t=>t.fr)}function oT(){const e=L("cstages");ae(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Ms&&(r.className="on"),e.appendChild(r)}const t=L("chint");ae(t);const n=document.createElement("b");n.textContent=String(YM[Ms]),t.append(n," pts en jeu")}function Iee(e){const t=XM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),L("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function d6(e){const t=L("cchoices");ae(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>Qee(n,o)),t.appendChild(o)}}function qee(){if(!mn)return;const e=mn;if(qe){const o=Rp.get(e.tier)??[];let r=Kt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Kt(Co.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}d6(Kt([e,...r]));return}const t=Ra<=6?4:Ra<=9?5:6;let n;if(Ra<=3)n=Kt((Rp.get(e.tier)??[]).filter(o=>o!==e));else{let o=Kt(Co.filter(r=>r!==e&&r.cont===e.cont));if(Ra>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Kt(Co.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Kt(Co.filter(o=>o!==e&&!n.includes(o))))),d6(Kt([e,...n.slice(0,t-1)]))}function _ee(e){const t=W7(e),[n,o,r,s]=t.vb;tT=t.vb;let i;if(qe)i=pee(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=L("cshape");ae(a);const c=document.createElementNS(u6,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(u6,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function Oee(e){const t=L("cshape");ae(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(K7[e.fr]??"")}`,t.appendChild(n)}function Uee(e){const t=L("cshape");ae(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function Nee(e,t){jd.oublier(),Gd.oublier(),t==="drapeau"?Oee(e):t==="capitale"?Uee(e):_ee(e)}function rT(){const e=L("cmoreBtn").parentElement;e&&(e.style.visibility=K0<XM.length?"":"hidden")}function $p(){if(bn=!1,Ms=0,K0=0,Ra++,qe)mn=$ee();else do mn=hB(Co);while(Co.length>1&&mn.fr===f6);const e=mn;f6=e.fr;const t=Eee(e);if(XM=See(e,t),Nee(e,t),X7=performance.now(),ae(L("cclues")),oT(),qe){ZM(e.fr,!1),Wi(),ae(L("cchoices"));const o=L("canswer");o.value="",o.disabled=!1,L("cgo").disabled=!1,Fp(()=>{!jr&&qe&&!bn&&o.focus()},60)}else qee();L("cresult").classList.remove("show");const n=L("cmoreBtn").parentElement;n&&(n.style.display=""),rT(),L("cnextBtn").textContent="Suivant",u2()}function sT(){if(!(Ms>=4)){for(Ms++,oT();K0<Ms;)Iee(K0),K0++;rT()}}function Qee(e,t){if(!bn){if(e===mn){bn=!0,t.classList.add("right");for(const n of Array.from(L("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Ip(!0,YM[Ms]);return}t.classList.add("wrong"),t.disabled=!0,iu--,u2(),iu<=0||Ms>=4?(bn=!0,Ip(!1,0)):sT()}}function Ip(e,t){if(!mn)return;const n=mn,o=e?0:Math.max(jd.retourRestant(),Gd.retourRestant());if(K.signaler(e?"manche-gagnee":"manche-ratee"),e&&(At.reconnaitre("carte",n.fr),At.mesurer("carte",Math.round(performance.now()-X7))),!qe&&!e){const i=L("cmoreBtn").parentElement;i&&(i.style.display="none")}if(qe&&ZM(n.fr,!0,!e),!e&&!qe)for(const i of Array.from(L("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?qe||(x0++,r=t*ra(x0)):x0=0,su+=r,u2(),e?Mc({scoreEl:L("cHudTotal"),scoreValue:su,gain:r,host:Yb(),combo:qe?0:x0,perfect:!0}):vc(Yb()),qe){ac.push(e),eT(),Do=Cs(ac),Fp(()=>{jr||(Do?f2():$p())},o+(e?Jl:Rs));return}if(e){Fp(()=>{jr||$p()},o+Jl);return}L("cverdict").textContent="raté",L("canswerName").textContent=n.fr,L("canswerName").classList.add(tN);const s=L("cgain");ae(s),s.className="pts",iu<=0&&(Do=!0,L("cnextBtn").textContent="Voir le score"),L("cresult").classList.add("show")}function f2(){KM.stop(),Z7(),qe||L("cresult").classList.remove("show");const e=qe&&!K.ecoule&&Au(ac);bc("cOver",e),qe?(K.report(e),L("cOverScore").textContent=`${ac.filter(Boolean).length} / ${Ki}`,ae(L("cOverSub"))):(L("cOverScore").textContent=`Total ${su} points`,L("cOverSub").textContent=`${Ra} pays affrontés`),L("cOver").classList.add("show")}function Xb(){qe=K.active,ac=[],jr=!1,iu=qe?Qt:3,su=0,Ra=0,Do=!1,x0=0,L("cOver").classList.remove("show"),L("cPlay").classList.toggle("cdefi",qe),L("cTotalWrap").style.display=qe?"none":"",Wi();const e=L("canswer");e.value="",e.disabled=!1,L("cgo").disabled=!1,ae(L("cmask")),eT(),Ud(Yb(),0),$p(),KM.start(qe)}function iT(){return Promise.all([J7(),g7()]).then(([e,t])=>{Co.length||(Co=e,Rp=fee(e),K7=t)})}function aT(){if(L("cIntro").classList.remove("show"),L("cPlay").style.display="",L("cTotalWrap").style.display="",Co.length){Xb();return}const e=++Hb;qe=K.active,ac=[],mn=null,Do=!1,jr=!1,bn=!0,iT().then(()=>{e===Hb&&!jr&&!Do&&Xb()},()=>{})}function jee(){L("cPlay").style.display="none",L("cTotalWrap").style.display="none",L("cIntro").classList.add("show")}function Gee(){bn=!0,jr=!0,Hb++,Wi(),s2(L("csug"),!0),jd.oublier(),Gd.oublier(),KM.stop(),Z7(),L("cOver").classList.remove("show"),L("cresult").classList.remove("show")}let h6=!1;function zee(){if(h6)return;h6=!0;const e=L("canswer");e.addEventListener("input",Fee),x7(L("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=L("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Go+=t.key==="ArrowDown"?1:-1,Go<0&&(Go=fs.length-1),Go>=fs.length&&(Go=0),e.value=fs[Go].fr,nT();return}if(t.key==="Escape"){Wi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!qe||jr||bn))){if(o&&Go>=0){const r=fs[Go];e.value=r.fr,t0(r.fr);return}t0(e.value)}},!0),L("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=fs[Number(n.dataset.i)];o&&(e.value=o.fr,t0(o.fr))}),L("cgo").addEventListener("click",()=>{qe&&t0(e.value)}),L("cmoreBtn").addEventListener("click",()=>{bn||sT()}),L("cnextBtn").addEventListener("click",()=>{Do?f2():$p()}),wc("cOverAgain",Xb),L("cGoBtn").addEventListener("click",aT),yr(t=>t.key!=="Enter"?!1:L("cOver").classList.contains("show")?(t.preventDefault(),L("cOverAgain").click(),!0):!qe||jr||bn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),t0(e.value),!0),{section:"carte",allowWhileTyping:!0})}function Vee(){if(!(!qe||Do)){if(!mn){Do=!0,f2();return}bn||e3(!1)}}function Jee(){!qe||Do||!mn||bn||e3(!0)}const Wee={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:jee,stop:Gee,begin:aT,passer:Vee,reussir:Jee},Z0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],cT=e=>`var(${e.jeton})`,lT=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];lT.map(e=>e.tries);const uT=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],Hee=75e3;let v0=0,qp=0,_p=0,Ut=3,Hi=5,ja=6,Kb=!1,Op=[],nr=[],ro=[],Gn=!1,au=0,d2=!1,On=0,Up=3,$s=!1,Ot=!1,Ga=!1;const p6=e=>_e()*e|0,h2=Nd({fillId:"ktimeFill",duration:Hee,onExpire:()=>{!Ot||$s||(Gn=!0,Ga=!1,$s=!0,vc(ur("#code .g-hud")),t3(),o3())}});function t3(){const e=D("kRemain");if(!e)return;if(!Ot){e.style.display="none",e.textContent="";return}const t=hc($s?[Ga]:[],1);e.textContent=pc(t),e.style.display="",K.showDiamonds(t)}function Zb(){L("kHudTotal").textContent=String(au),L("ktotal").textContent=String(au);const e=D("kHudTotalWrap"),t=D("kLives");if(Ot){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Ns("kLives",Up,3)}function Yee(){if(Kb)return Array.from({length:Ut},()=>p6(Hi));const e=Array.from({length:Hi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=p6(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Ut)}function Xee(e){let t=0;const n=new Array(Z0.length).fill(0),o=new Array(Z0.length).fill(0);for(let s=0;s<Ut;s++)e[s]===Op[s]?t++:(n[Op[s]]++,o[e[s]]++);let r=0;for(let s=0;s<Z0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function zf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=Z0[e];n.style.backgroundColor=cT(o),n.setAttribute("aria-label",o.name)}return n}function Kee(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Ut;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function Zee(){return Ut<=3?38:Ut===4?36:Ut===5?34:30}function ete(){return Ut<=4?10:9}function m6(e){for(let t=0;t<Ut;t++){const n=ro[t],o=n!=null?zf(n):zf(-1,"slot");t===On&&o.classList.add("sel"),o.addEventListener("click",()=>{Gn||(On=t,zd())}),e.appendChild(o)}}function zd(){const e=L("kboard");ae(e),Ot?(e.style.setProperty("--kpeg",`${Zee()}px`),e.style.setProperty("--kgap",`${ete()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=L("kPlayArea");t.style.setProperty("--k-rangs",String(ja)),t.style.setProperty("--k-long",String(Ut)),t.style.setProperty("--k-couleurs",String(Hi));for(let o=0;o<ja;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<nr.length){const a=nr[o];r.classList.add("done");for(const c of a.g)i.appendChild(zf(c));r.appendChild(i),r.appendChild(Kee(a.fb.ex,a.fb.co))}else if(o===nr.length&&!Gn)r.classList.add("active"),m6(i),r.appendChild(i);else{for(let a=0;a<Ut;a++)i.appendChild(zf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=L("kcur");if(ae(n),!Gn&&nr.length<ja){const o=document.createElement("div");o.className="k-pegs",m6(o),n.appendChild(o)}L("kokBtn").disabled=Gn||ro.includes(null)||ro.length!==Ut}function tte(){const e=L("kpalette");ae(e);for(let t=0;t<Hi;t++){const n=Z0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=cT(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>fT(t)),e.appendChild(o)}}function g6(){for(let e=0;e<Ut;e++)if(ro[e]==null)return e;return-1}function fT(e){if(Gn||e>=Hi||((On<0||On>=Ut)&&(On=g6()),On<0))return;ro[On]=e;const t=g6();t>=0&&(On=t),zd()}function y6(){if(!Gn){if(ro[On]!=null)ro[On]=null;else for(let e=On-1;e>=0;e--)if(ro[e]!=null){ro[e]=null,On=e;break}zd()}}function b6(){if(Gn||ro.includes(null))return;const e=ro.map(o=>o),t=Xee(e);nr.push({g:e,fb:t});const n=t.ex===Ut;ro=new Array(Ut).fill(null),On=0,(n||nr.length>=ja)&&n3(n),zd()}function dT(){const e=Ot?lT[Math.min(4,Math.max(0,K.level-1))]:uT[qp];Ut=e.len,Hi=e.colors,ja=e.tries,Kb=e.repeats,!Ot&&_p>0&&(ja=Math.max(7,ja-_p)),Op=Yee(),nr=[],ro=new Array(Ut).fill(null),On=0,Gn=!1,L("kresult").classList.remove("show"),L("kplay").style.display="",L("knextBtn").textContent="Suivant";const t=L("kbanner");if(ae(t),!Ot){const n=document.createElement("b");n.textContent=String(Ut);const o=document.createElement("b");o.textContent=String(Hi),t.append(n," cases · ",o,Kb?" couleurs · répétitions":" couleurs · sans répétition")}tte(),zd(),h2.start(Ot)}function n3(e){h2.stop(),Gn=!0,K.signaler(e?"manche-gagnee":"manche-ratee",null,Qt),e&&At.mesurer("code",nr.length),Ot||(L("kplay").style.display="none");let t=e?Math.max(100,1e3-(nr.length-1)*120):0;e?(v0++,t*=Ot?1:ra(v0)):v0=0,au+=t,Zb();const n=ur("#code .g-hud");if(e?Mc({scoreEl:L("kHudTotal"),scoreValue:au,gain:t,host:n,combo:Ot?0:v0,perfect:!0}):vc(n),Ot){Ga=e,$s=!0,t3(),o3();return}L("kverdict").textContent=e?`résolu en ${nr.length} essai${nr.length>1?"s":""}`:"perdu";const o=L("kcodeReveal");ae(o);for(const s of Op)o.appendChild(zf(s));const r=L("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(Up--,Zb()),e&&(qp<uT.length-1?qp++:_p++),Up<=0&&($s=!0,L("knextBtn").textContent="Voir le score"),L("kresult").classList.add("show")}function o3(){h2.stop(),Ot||L("kresult").classList.remove("show"),bc("kOver",Ga),Ot?(K.report(Ga),L("kOverScore").textContent=`${Ga?1:0} / 1`,L("kOverSub").textContent=""):(L("kOverScore").textContent=`Total ${au} points`,L("kOverSub").textContent=""),L("kOver").classList.add("show")}function hT(){Ot=K.active,Ga=!1,qp=0,_p=0,au=0,Up=3,$s=!1,d2=!0,v0=0,L("kPlayArea").classList.toggle("kdefi",Ot),L("kOver").classList.remove("show"),Ud(ur("#code .g-hud"),0),t3(),Zb(),dT()}function pT(){L("kIntro").classList.remove("show"),L("kPlayArea").style.display="",hT(),L("kTotalWrap").style.display=Ot?"none":""}function nte(){d2=!1;const e=L("kPlayArea");e.style.display="none",L("kTotalWrap").style.display="none",L("kIntro").classList.add("show")}function ote(){d2=!1,Gn=!0,h2.stop(),L("kOver").classList.remove("show"),L("kresult").classList.remove("show")}let x6=!1;function rte(){x6||(x6=!0,L("keraseBtn").addEventListener("click",y6),L("kokBtn").addEventListener("click",b6),L("knextBtn").addEventListener("click",()=>{$s?o3():dT()}),wc("kOverAgain",hT),L("kGoBtn").addEventListener("click",pT),yr(e=>!d2||Gn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Hi?(fT(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),y6(),!0):e.key==="Enter"?(b6(),!0):!1,{section:"code"}))}function ste(){!Ot||Gn||$s||n3(!1)}function ite(){!Ot||Gn||$s||n3(!0)}const ate={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:nte,stop:ote,begin:pT,passer:ste,reussir:ite},cte=["+","−","×","÷"],lte=3,Eg=["calcul","voles","symboles"],r3=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],ute=r3.length;function p2(e){return r3[mT(e)-1]}function mT(e){return Math.min(ute,Math.max(1,Math.floor(e)||1))}function fte(e,t="calcul"){const n=p2(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function dte(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const gT=Math.max(...r3.map(e=>String(dte(e)).length));function Ys(e,t){return Uo(Math.min(e,t),Math.max(e,t))}function ex(e,t){const n=p2(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Ys(o,n.addMax-o),s=Ys(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Ys(Math.min(2*o,n.addMax),n.addMax),s=Ys(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Ys(n.tableMin,n.tableMax),s=Ys(n.multMin,n.multMax);return Uo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Ys(n.tableMin,n.tableMax),s=Ys(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function yT(){let e=[];return()=>(e.length===0&&(e=Kt(cte)),e.pop())}function hte(e){return`${e.a} ${e.op} ${e.b}`}const pte=400,mte=200;function bT(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const Sg=e=>String(e).split("").map(Number);function gte(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(bT(l,t,f)===d&&++o>1)return o}return o}function v6(e,t){const n=t.map((o,r)=>[e,r]);return Kt(n).slice(0,Math.max(1,t.length-1))}function M6(e,t){const n=[Sg(e.a),Sg(e.b),Sg(e.answer)],o=[v6(0,n[0]),v6(1,n[1])],r=Kt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),gte(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function yte(e,t){const n=p2(e).trous;for(let o=0;o<pte;o++){const r=o<mte?n:Uo(1,n),s=M6(ex(e,t),r);if(s)return s}for(;;){const o=M6(ex(e,t),1);if(o)return o}}function bte(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const xT=["rond","triangle","carre","etoile"],w6=["+","−","×"],A6=999,xte=400;function C6(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=bT(n,o,t[e.symboles[r+1]])}),n}function vte(e,t,n){const o=Array.from({length:e},()=>Uo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Uo(0,2)]];for(let b=1;b<e;b++){const M=Uo(0,b-1),x=w6[Uo(0,2)],A=Uo(0,1)?[b,M]:[M,b],w=C6({symboles:A,ops:[x]},o);if(!(w>=1)||w>A6)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const l=c.filter(b=>b.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[Uo(0,f.length-1)],p=w6.filter(b=>!a(d,h,b)),m=p[Uo(0,p.length-1)],g={symboles:Uo(0,1)?[d,h]:[h,d],ops:[m]},y=C6(g,o);return!(y>=0)||y>A6?null:{valeurs:o,formes:Kt(xT).slice(0,e),indices:i,question:g,reponse:y}}function Mte(e){const t=p2(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,xT.length);r>=2;r--)for(let s=0;s<xte;s++){const i=vte(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const wte={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function Ate(e){const t=o=>o.symboles.map((r,s)=>wte[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function Cte(e,t,n){switch(e){case"calcul":{const o=ex(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=yte(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=Mte(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function kte(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function s3(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function Lte(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function Ete(e){switch(e.epreuve){case"calcul":return hte(e.calcul);case"voles":return bte(e.voles);case"symboles":return Ate(e.symboles)}}const Ste=" ";function _r(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function Vf(e,t,n=!1){const o=_r(e||Ste,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function vT(e,t,n){const o=n?Vf(e.reponse,n,!0):Vf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(MT)),o}const MT=gT,n0="http://www.w3.org/2000/svg";function wT(e){const t=document.createElementNS(n0,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(n0,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(n0,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(n0,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(n0,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function AT(e){const t=_r("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function Pte(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=AT(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(Vf(String(a),n));else{const f=t[l];r.append(Vf(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(_r(` ${e.calcul.op} `,"co-op")),i===1&&r.append(_r(" = ","co-op"))}),r}function k6(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(wT(e.formes[o]));const s=t.ops[r];s&&n.append(_r(s,"co-op"))}),n}function Tte(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(k6(o,a),_r("=","co-op"),_r(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(vT(e,t,n)),r.append(k6(o,o.question),_r("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(wT(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function Dte(e,t,n,o){switch(ae(e),t.epreuve){case"calcul":{const r=t.calcul,s=AT(`${r.a}${r.b}`.length+6+MT);s.append(String(r.a),_r(` ${r.op} `,"co-op"),String(r.b),_r(" = ","co-op"),vT(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(Pte(t.voles,n,o));return;case"symboles":e.appendChild(Tte(t,n,o))}}function Rte(e,t,n){if(ae(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(Vf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const Bte=120,L6=700,Fte=75e3;let M0=0,Ht=!1,cc=1,m2=0,Jf=3,Gt=!1,lc=[],tx=0,it=null,mr=!1,g2=null,nx=0,CT=yT(),Dr="",ox=0,i3=0;const Np=new Set;function y2(e,t){const n=setTimeout(()=>{Np.delete(n),e()},t);return Np.add(n),n}function Vd(){for(const e of Np)clearTimeout(e);Np.clear(),Fi=null,w0=null}const b2=Nd({duration:Fte,onExpire:()=>{Ht&&Jd(!1)}});function Wf(){return L("co_frame")}function kT(){Wf().classList.remove("on")}function a3(){if(!it)return;const e=Wf();Dte(e,it,Dr,g2),e.setAttribute("aria-label",Ete(it)),e.classList.add("on")}function LT(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function ET(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Fi=null,w0=null,ST=0,PT=0,c3=0;function TT(e,t=e){Gt||(ET(e,!1,t>0?e/t:1),Fi&&clearTimeout(Fi),ST=t,PT=Date.now()+e,Fi=y2(()=>{Ht&&Jd(!1)},e))}function $te(){Fi&&(clearTimeout(Fi),c3=Math.max(0,PT-Date.now())),Fi=null}const Ite=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function qte(){L("co_pad").classList.remove("hidden"),L("co_entry").classList.remove("hidden");const e=L("co_keys");ae(e);for(const t of Ite){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>rx(t)),e.appendChild(n)}Qp("")}function Qp(e){Dr=e,Rte(L("co_entry"),Ht?it:null,e),it&&Wf().classList.contains("on")&&a3()}function rx(e){if(!(!Ht||mr||!it)){if(i3=performance.now(),e==="⏎"){s3(it,Dr)&&l3();return}if(e==="⌫")Qp(Dr.slice(0,-1));else if(Dr.length<kte(it,gT))Qp(Dr+e);else return;_te()}}function _te(){if(w0&&clearTimeout(w0),w0=null,!it||!s3(it,Dr)){!Fi&&!Gt&&Ht&&!mr&&TT(Math.max(c3,1),ST);return}$te(),ET(L6,!0),w0=y2(l3,L6)}function l3(){!Ht||mr||!it||Jd(Lte(it,Dr))}function u3(e){L("co_ask").textContent=e}function Ote(){const e=D("co_remain");if(!e)return;if(!Gt){e.style.display="none";return}const t=hc(lc);e.textContent=pc(t),e.style.display="",K.showDiamonds(t)}function f3(){Ns("co_lives",Jf,Gt?Qt:3),Ote()}function DT(){if(!Ht)return;Vd();const e=Eg[Gt?Math.min(lc.length,Eg.length-1):nx%Eg.length];nx++;const t=Cte(e??"calcul",cc,CT);it=null,mr=!1,g2=null,kT(),u3(""),L("co_entry").classList.remove("right","wrong"),L("co_entry").classList.add("hidden"),L("co_pad").classList.add("hidden"),Gt||LT(),y2(()=>Ute(t),Bte)}function Ute(e){Ht&&(it=e,ox=performance.now(),i3=ox,c3=0,qte(),a3(),TT(fte(cc,e.epreuve)))}function Nte(e){const t=L("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&it&&(t.textContent=`${Dr||"—"} → ${it.reponse}`)}function Jd(e){if(!(!Ht||mr)){mr=!0,Vd(),LT(),K.signaler(e?"manche-gagnee":"manche-ratee"),e&&At.mesurer("compte",Math.round(i3-ox)),it&&(g2=e?"juste":"faux",Nte(e),a3());for(const t of lo("#co_keys .co-key"))t.style.pointerEvents="none";if(u3(""),e){M0++;const t=cc*(Gt?1:ra(M0));m2+=t,Gt||tx++,Mc({gain:t,anchor:L("co_stage"),combo:M0,perfect:!0})}else M0=0,Jf--;Gt&&lc.push(e),f3(),Gt||(cc=mT(1+Math.floor(tx/lte))),y2(()=>{if(!Ht)return;(Gt?Cs(lc)||K.ecoule:Jf<=0)?Qte():DT()},e?Jl:Rs)}}function Qte(){Ht=!1,b2.stop(),Vd(),Gt||L("co_zone").classList.remove("show");const e=Gt&&!K.ecoule&&Au(lc);bc("co_result",e),Gt?(K.report(e),L("co_finalScore").textContent=`${lc.filter(Boolean).length} / ${Ki}`,L("co_finalLevel").textContent=""):(L("co_finalScore").textContent=`Score ${m2}`,L("co_finalLevel").textContent=`Niveau ${cc}`),L("co_result").classList.add("show")}function RT(){kT(),ae(Wf()),Wf().removeAttribute("aria-label"),u3(""),Qp(""),L("co_pad").classList.add("hidden"),L("co_entry").classList.add("hidden"),L("co_entry").classList.remove("right","wrong"),ae(L("co_keys"))}function sx(){Gt=K.active,lc=[],tx=0,cc=Gt?K.level:1,m2=0,Jf=Gt?Qt:3,Ht=!0,M0=0,it=null,mr=!1,g2=null,nx=0,CT=yT(),RT(),L("co_intro").classList.remove("show"),L("co_play").style.display="",L("co_result").classList.remove("show"),L("co_zone").classList.add("show"),f3(),b2.start(Gt),DT()}function jte(){Ht=!1,b2.stop(),Vd(),L("co_play").style.display="none",L("co_intro").classList.add("show"),L("co_zone").classList.remove("show"),L("co_result").classList.remove("show"),RT(),cc=1,m2=0,Jf=3,f3()}function Gte(){Ht=!1,b2.stop(),Vd(),L("co_result").classList.remove("show")}let E6=!1;function zte(){E6||(E6=!0,L("co_goBtn").addEventListener("click",sx),wc("co_againBtn",sx),yr(e=>e.key==="Enter"||e.code==="NumpadEnter"?L("co_result").classList.contains("show")?(e.preventDefault(),L("co_againBtn").click(),!0):L("co_intro").classList.contains("show")?(e.preventDefault(),L("co_goBtn").click(),!0):Ht&&!mr&&it&&s3(it,Dr)?(e.preventDefault(),l3(),!0):!1:!Ht||mr||!it?!1:e.key==="Backspace"?(e.preventDefault(),rx("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),rx(e.key),!0):!1,{section:"compte"}))}function Vte(){!Ht||mr||!it||Jd(!1)}function Jte(){!Ht||mr||!it||Jd(!0)}const Wte={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:jte,stop:Gte,begin:sx,passer:Vte,reussir:Jte},Hte=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,Yte=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,Xte=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,Kte=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,Zte="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",ene=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,tne=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,nne=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,one=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,rne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",sne=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,ine="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",ane=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,cne=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,lne=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,une=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,fne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",dne=""+new URL("ori-rvMasorS.svg",import.meta.url).href,hne=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,pne=""+new URL("per-C3XGuirF.svg",import.meta.url).href,mne=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,gne=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,yne=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,bne=""+new URL("uma-CazFfclM.svg",import.meta.url).href,xne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",vne=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,Mne=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,wne=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,Ane=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,Cne=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,kne=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,Lne=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,Ene=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,Sne=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,Pne=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,Tne=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,Dne=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,Rne=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,Bne=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,Fne=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,$ne=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,Ine=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,qne=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,_ne=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,One=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Une=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,Nne=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,Qne=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,jne=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,Gne=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,zne=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Vne=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Jne=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,Wne=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Hne=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,Yne=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,Xne=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,Kne=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Zne=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,eoe=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,toe=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,noe=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,ooe=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,roe=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,soe=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,ioe=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,aoe=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,coe=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,loe=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,uoe=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,foe=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,doe=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,hoe=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,poe=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,moe=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,goe=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,yoe=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,boe=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,xoe=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,voe=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,Moe=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,woe=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,Aoe=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,Coe=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,koe=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,Loe=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,Eoe=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Soe=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Poe=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,Toe=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,Doe=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,Roe=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,Boe=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,Foe=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,$oe=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Ioe=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,qoe=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,_oe=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,Ooe=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Uoe=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Noe=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,Qoe=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,joe=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Goe=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,zoe=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Voe=Object.assign({"../assets/constellations/and.svg":Hte,"../assets/constellations/aql.svg":Yte,"../assets/constellations/aur.svg":Xte,"../assets/constellations/boo.svg":Kte,"../assets/constellations/cas.svg":Zte,"../assets/constellations/cep.svg":ene,"../assets/constellations/cma.svg":tne,"../assets/constellations/crb.svg":nne,"../assets/constellations/cru.svg":one,"../assets/constellations/crv.svg":rne,"../assets/constellations/cyg.svg":sne,"../assets/constellations/del.svg":ine,"../assets/constellations/dra.svg":ane,"../assets/constellations/gem.svg":cne,"../assets/constellations/her.svg":lne,"../assets/constellations/leo.svg":une,"../assets/constellations/lyr.svg":fne,"../assets/constellations/ori.svg":dne,"../assets/constellations/peg.svg":hne,"../assets/constellations/per.svg":pne,"../assets/constellations/sco.svg":mne,"../assets/constellations/sgr.svg":gne,"../assets/constellations/tau.svg":yne,"../assets/constellations/uma.svg":bne,"../assets/constellations/umi.svg":xne,"../assets/monuments/aboussimbel.webp":vne,"../assets/monuments/alhambra.webp":Mne,"../assets/monuments/angkor.webp":wne,"../assets/monuments/arc.webp":Ane,"../assets/monuments/basile.webp":Cne,"../assets/monuments/bigben.webp":kne,"../assets/monuments/borobudur.webp":Lne,"../assets/monuments/brandebourg.webp":Ene,"../assets/monuments/carcassonne.webp":Sne,"../assets/monuments/chambord.webp":Pne,"../assets/monuments/chichen.webp":Tne,"../assets/monuments/citeinterdite.webp":Dne,"../assets/monuments/colisee.webp":Rne,"../assets/monuments/djenne.webp":Bne,"../assets/monuments/eiffel.webp":Fne,"../assets/monuments/gizeh.webp":$ne,"../assets/monuments/goldengate.webp":Ine,"../assets/monuments/himeji.webp":qne,"../assets/monuments/liberte.webp":_ne,"../assets/monuments/machupicchu.webp":One,"../assets/monuments/moais.webp":Une,"../assets/monuments/msm.webp":Nne,"../assets/monuments/muraille.webp":Qne,"../assets/monuments/neuschwanstein.webp":jne,"../assets/monuments/notredame.webp":Gne,"../assets/monuments/pantheon.webp":zne,"../assets/monuments/parthenon.webp":Vne,"../assets/monuments/persepolis.webp":Jne,"../assets/monuments/petra.webp":Wne,"../assets/monuments/pise.webp":Hne,"../assets/monuments/pontcharles.webp":Yne,"../assets/monuments/pontdugard.webp":Xne,"../assets/monuments/potala.webp":Kne,"../assets/monuments/sagrada.webp":Zne,"../assets/monuments/saintesophie.webp":eoe,"../assets/monuments/shwedagon.webp":toe,"../assets/monuments/stonehenge.webp":noe,"../assets/monuments/tajmahal.webp":ooe,"../assets/monuments/templeduciel.webp":roe,"../assets/monuments/towerbridge.webp":soe,"../assets/portraits/bach.webp":ioe,"../assets/portraits/balzac.webp":aoe,"../assets/portraits/baudelaire.webp":coe,"../assets/portraits/beethoven.webp":loe,"../assets/portraits/berlioz.webp":uoe,"../assets/portraits/bernhardt.webp":foe,"../assets/portraits/catherine2.webp":doe,"../assets/portraits/chopin.webp":hoe,"../assets/portraits/curie.webp":poe,"../assets/portraits/darwin.webp":moe,"../assets/portraits/dumas.webp":goe,"../assets/portraits/eiffel.webp":yoe,"../assets/portraits/einstein.webp":boe,"../assets/portraits/elisabeth1.webp":xoe,"../assets/portraits/freud.webp":voe,"../assets/portraits/galilee.webp":Moe,"../assets/portraits/hugo.webp":woe,"../assets/portraits/lavoisier.webp":Aoe,"../assets/portraits/lincoln.webp":Coe,"../assets/portraits/liszt.webp":koe,"../assets/portraits/louis14.webp":Loe,"../assets/portraits/lovelace.webp":Eoe,"../assets/portraits/marie-antoinette.webp":Soe,"../assets/portraits/marx.webp":Poe,"../assets/portraits/mendeleiev.webp":Toe,"../assets/portraits/mozart.webp":Doe,"../assets/portraits/napoleon.webp":Roe,"../assets/portraits/newton.webp":Boe,"../assets/portraits/nightingale.webp":Foe,"../assets/portraits/pasteur.webp":$oe,"../assets/portraits/rembrandt.webp":Ioe,"../assets/portraits/rousseau.webp":qoe,"../assets/portraits/sand.webp":_oe,"../assets/portraits/shakespeare.webp":Ooe,"../assets/portraits/sissi.webp":Uoe,"../assets/portraits/tesla.webp":Noe,"../assets/portraits/tolstoi.webp":Qoe,"../assets/portraits/van-gogh.webp":joe,"../assets/portraits/verne.webp":Goe,"../assets/portraits/voltaire.webp":zoe}),Joe={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Woe=(()=>{const e={};for(const[t,n]of Object.entries(Voe)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Hoe(e){const t=Joe[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Yoe(e){const t=Hoe(e);return t?Woe[t]??null:null}function Xoe(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const BT=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Koe(e,t,n=BT){const o=Zoe(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return w1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return w1("pansophie",a.length?a:i,c=>c.id)}function Zoe(){const e=new URLSearchParams(location.search).get("famille");return BT.find(t=>t.famille===e)?.famille??null}function ere(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(_e()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const tre=3,nre=5,ore=45e3;let zs=!1,Qn=!1,cu=1,Wd=3,d3=0,A0=0,lu=[],ix=0,uu=null,uc=!1,ax=null,FT=0;const jp=new Set;function rre(e,t){const n=setTimeout(()=>{jp.delete(n),e()},t);jp.add(n)}function Hd(){for(const e of jp)clearTimeout(e);jp.clear()}const Fu=Nd({duration:ore,onExpire:()=>{zs&&!uc&&Yd(null)}});function sre(){const e=L("pa_remain");if(!Qn){e.style.display="none";return}const t=hc(lu);e.textContent=pc(t),e.style.display="",K.showDiamonds(t)}function h3(){Ns("pa_lives",Wd,Qn?Qt:3),sre()}function p3(){return lo("#pa_props .pa-prop")}function $T(e){const t=e?Yoe(e):null,n=t?.cadre===!0;L("pa_play").classList.toggle("avec-portrait",t!==null),L("pa_portrait").classList.toggle("encadre",n),L("pa_question").classList.toggle("sr-only",n);const o=L("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Xoe(e.famille)}function IT(){if(!zs)return;Hd();const e=Koe(cu,ax);uu=e,ax=e.famille,uc=!1,L("pa_question").textContent=e.question,$T(e);const t=L("pa_props");ae(t),ere(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Yd(r)),t.append(r)}),FT=performance.now(),Fu.resume()}function Yd(e){if(!zs||uc||!uu)return;uc=!0,Fu.pause();const t=uu,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of p3())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(K.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&At.mesurer("pansophie",Math.round(performance.now()-FT)),n){A0++;const r=cu*(Qn?1:ra(A0));d3+=r,Qn||ix++,Mc({gain:r,anchor:L("pa_lecture"),combo:A0,perfect:!0})}else A0=0,Wd--;Qn&&lu.push(n),h3(),Qn||(cu=Math.min(nre,1+Math.floor(ix/tre))),rre(ire,n?Jl:Rs)}function ire(){if(!zs||!uc)return;(Qn?Cs(lu)||K.ecoule:Wd<=0)?are():IT()}function are(){zs=!1,Fu.stop(),Hd();const e=Qn&&!K.ecoule&&Au(lu);bc("pa_result",e),Qn?(K.report(e),L("pa_finalScore").textContent=`${lu.filter(Boolean).length} / ${Ki}`,L("pa_finalLevel").textContent=""):(L("pa_finalScore").textContent=`Score ${d3}`,L("pa_finalLevel").textContent=`Niveau ${cu}`),L("pa_result").classList.add("show")}function qT(){L("pa_question").textContent="",ae(L("pa_props")),$T(null)}function cx(){Hd(),Qn=K.active,cu=Qn?K.level:1,Wd=Qn?Qt:3,d3=0,A0=0,lu=[],ix=0,uu=null,uc=!1,ax=null,zs=!0,qT(),L("pa_intro").classList.remove("show"),L("pa_play").style.display="",L("pa_result").classList.remove("show"),h3(),Fu.start(Qn),IT()}function cre(){zs=!1,Fu.stop(),Hd(),L("pa_play").style.display="none",L("pa_intro").classList.add("show"),L("pa_result").classList.remove("show"),qT(),cu=1,Wd=3,Qn=!1,h3()}function lre(){zs=!1,Fu.stop(),Hd(),L("pa_result").classList.remove("show")}function ure(){Yd(null)}function fre(){if(!uu)return;const e=p3().find(t=>t.textContent===uu?.bonne)??null;e&&Yd(e)}let S6=!1;function dre(){S6||(S6=!0,L("pa_goBtn").addEventListener("click",cx),wc("pa_againBtn",cx),yr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return L("pa_result").classList.contains("show")?(e.preventDefault(),L("pa_againBtn").click(),!0):L("pa_intro").classList.contains("show")?(e.preventDefault(),L("pa_goBtn").click(),!0):!1;if(!zs||uc||!/^[1-4]$/.test(e.key))return!1;const t=p3().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Yd(t),!0):!1},{section:"pansophie"}))}const hre={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:cre,stop:lre,begin:cx,passer:ure,reussir:fre},Ce={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},pre=-Math.SQRT1_2,mre=-Math.SQRT1_2,C0=Ce.vitesse*Ce.duree+1;function gre(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<C0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const k=-x-Math.sqrt(w);k>1e-6&&k<g&&(g=k,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=C0){g=C0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(C0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const w=(s-e.cx)/e.R,k=(i-e.cy)/e.R,E=a*w+c*k;a-=2*E*w,c-=2*E*k,l.coups.push({s:f,ang:Math.atan2(k,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function _T(e,t=Ce.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=gre(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function yre(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function OT(e){return e<0||e>=Ce.duree?0:Math.pow(1-e/Ce.duree,1.6)}function UT(e){const t=Ce.clapotis;return[{delai:0,nb:Ce.anneaux,ecart:Ce.ecart,amp0:1,k0:0},{delai:e.retour/Ce.vitesse,nb:t.anneaux,ecart:Ce.ecart*t.ecart,amp0:t.part*(1-Ce.amorti),k0:2}]}function NT(e,t){const n=OT(t);if(n<=0)return[];const o=[],r=Ce.vitesse;for(const s of UT(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>C0)continue;const l=Ce.encre*s.amp0*Math.pow(Ce.decroit,i)*n;if(l<.004)continue;const f=Math.max(Ce.traitMin,Ce.trait*(1-Ce.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function bre(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ce.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of NT(e,t)){for(let m=0;m<r;m++)c[m]=yre(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*pre+y.uy*mre;if(x*=1-Ce.reflets*.5*A,A>.15){const w=Ce.filet;n(!0,d*.9,Math.min(1,Ce.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function xre(e,t){const n=Ce.cases,o=Ce.tau,r=Ce.vitesse,s=1-Ce.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of NT(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ce.encre*.3)))*Ce.flex;return i}function vre(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function Mre(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/Ce.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,k,E,C,S)=>{h[w]=k-t/2,p[w]=E-t/2,m[w]=C,g[w]=S},b=(w,k,E,C)=>y(w,k+s*Math.cos(C),E+s*Math.sin(C),-Math.cos(C),-Math.sin(C)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let k=w*d,E=0;for(;E<7&&k>=M[E];)k-=M[E++];E===0?y(w,s+k,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+k/s):E===2?y(w,o,s+k,-1,0):E===3?b(w,o-s,r-s,k/s):E===4?y(w,o-s-k,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+k/s):E===6?y(w,0,r-s-k,1,0):b(w,s,s,Math.PI+k/s)}const x=(w,k,E)=>w<s?-c*(s-w)/s:w>k-s?E+c*(w-(k-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const k=w.x+t/2,E=w.y+t/2,C=w.cote===0?x(k,o,i):w.cote===1?i+c+x(E,r,a):w.cote===2?i+a+2*c+x(o-k,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(C/l*f)%f+f)%f}}}const o0=1e3/240;function wre(e,t){const n=Ce.cadre,{n:o,pas:r}=t,s=Math.ceil(Ce.duree/o0),i=new Float32Array((s+1)*o),a=1-Ce.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let w=-l;w<=l;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of UT(e))if(Number.isFinite(w.delai))for(let k=0;k<w.nb;k++){const E=w.amp0*Math.pow(Ce.decroit,k),C=w.delai+k*w.ecart;for(const S of e.rais)for(const T of S.bords){const P=C+T.s/Ce.vitesse;if(P>=Ce.duree)break;const R=Math.round(P/o0)*o,F=t.indice(T),I=E*OT(P)*Math.pow(a,T.b);for(let $=-l;$<=l;$++){const B=R+(F+$+o)%o;i[B]=i[B]+I*f[$+l]}}}const d=o0/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let T=0;T<o;T++){const P=y[T],R=(y[(T+o-1)%o]-2*P+y[(T+1)%o])/(r*r);b[T]=(2*P-g[T]*(1-m)+d*d*(h*R-p*p*P))/(1+m)+i[(w-1)*o+T]*d}const k=Math.min(1,Math.max(0,(Ce.duree-w*o0)/n.fin)),E=k*k*(3-2*k),C=w%2===0;for(let T=0;T<o;T++){const P=b[T]*E;Math.abs(P)>A&&(A=Math.abs(P)),C&&(x[w/2*o+T]=P)}const S=g;g=y,y=b,b=S}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:o0*2,lignes:M,table:x}}function Are(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let ef=0,u1=!1;function QT(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function m3(){u1=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function jT(){ef&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(ef),ef=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),m3()}function GT(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let Th=null;function zT(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Th?.cle===i)return Th;const a=Mre(e,r,s);return Th={cle:i,contour:a,ondulation:wre(n??_T(e),a)},Th}function Cre(){if(QT())return;const e=GT();e&&zT(e.scene,e.cadre)}function kre(){if(jT(),QT())return!1;const e=GT();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=_T(e.scene),{contour:p,ondulation:m}=zT(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,k=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),u1=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const C=()=>{d.beginPath();for(let F=0;F<p.n;F++){const I=g[F],$=p.x[F]+p.nx[F]*I,B=p.y[F]+p.ny[F]*I;F===0?d.moveTo($,B):d.lineTo($,B)}d.closePath()},S=new Map,T=(F,I,$,B,O,U,J)=>{if($<.004)return;const V=Math.min(1,Math.round($*48)/48);if(V<=0)return;const Y=`${F?1:0}|${I.toFixed(2)}|${V}`;let ne=S.get(Y);ne||(ne={papier:F,w:I,a:V,pts:[]},S.set(Y,ne)),ne.pts.push(B,O,U,J)},P=performance.now(),R=()=>{const F=performance.now()-P;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),F>=Ce.duree){ef=0,n.classList.remove("sur-echo"),m3();return}d.setTransform(E,0,0,E,l*E,f*E),d.save(),u1&&(Are(m,F,g),C(),d.clip()),S.clear(),bre(h,F,T),d.lineCap="butt",d.lineJoin="round";for(const Y of S.values()){d.strokeStyle=Y.papier?Cn(k,Y.a):Cn(b,Y.a),d.lineWidth=Y.w,d.beginPath();const ne=Y.pts;let ce=NaN,G=NaN;for(let N=0;N<ne.length;N+=4)(ne[N]!==ce||ne[N+1]!==G)&&d.moveTo(ne[N],ne[N+1]),ce=ne[N+2],G=ne[N+3],d.lineTo(ce,G);d.stroke()}d.restore(),u1&&(C(),d.strokeStyle=Cn(A,1),d.lineWidth=w,d.stroke());const I=n.getBoundingClientRect(),$=I.width/s.width||1,B=(I.left+I.width/2-r.left)*c-l,O=(I.top+I.height/2-r.top)*c-f,U=(I.width-M*$)/2*c,J=xre(h,F),V=Ce.contour;d.beginPath();for(let Y=0;Y<=V;Y++){const ne=-Math.PI+2*Math.PI*Y/V,ce=U-vre(J,ne)*$;Y===0?d.moveTo(B+ce*Math.cos(ne),O+ce*Math.sin(ne)):d.lineTo(B+ce*Math.cos(ne),O+ce*Math.sin(ne))}d.closePath(),d.strokeStyle=Cn(b,1),d.lineWidth=M*$*c,d.stroke(),ef=requestAnimationFrame(R)};return R(),!0}const Lre=[[2e3,3200],[3400,5e3],[5200,6800]],P6=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let Gp="A",Is=0,Or="idle";function Gr(e){Or=e,L("pstage").dataset.phase=e}let T6=0,fu=3,ws=0,zt=!1,k0=1,ha=0,f1=0,fc=[],lx=[];const zp=new Set;function g3(e,t){const n=setTimeout(()=>{zp.delete(n),e()},t);zp.add(n)}let d1=null;function VT(e,t){y3(),d1=setInterval(e,t)}function y3(){d1!==null&&(clearInterval(d1),d1=null)}function Vs(){for(const e of zp)clearTimeout(e);zp.clear(),y3()}function Ere(){if(zt){const e=P6[K.level-1]??P6[0],t=lx[Math.min(lx.length-1,ws)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return ws<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:ws<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Sre(){const e=D("pRemain");if(!e)return;if(!zt){e.style.display="none",e.textContent="";return}const t=hc(fc);e.textContent=pc(t),e.style.display="",K.showDiamonds(t)}function b3(){L("pHudRounds").textContent=String(ws);const e=D("pHudRoundsWrap");e&&(e.style.display=zt?"none":""),Ns("pLives",fu,zt?Qt:3),Sre()}function JT(){kre()||Va(L("pwave"),"go")}function Pre(){Va(L("psquare"),"pulse")}function Rl(e){return(e/1e3).toFixed(2).replace(".",",")}function x3(){Vs(),Gr("countdown");const e=Ere();Gp=e.blind?"B":"A",k0=e.mul,ha=e.tol,Is=e.lo+Math.floor(_e()*(e.hi-e.lo+1)),L("pstart").style.display="none",L("pHud").style.display="",L("presult").classList.remove("show"),L("pstage").classList.add("show"),L("psquare").classList.remove("pulse"),L("pinstr").textContent=zt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;L("pnum").textContent=String(t),VT(()=>{t--,t>=1?(L("pnum").textContent=String(t),Cre()):(y3(),Tre())},zt?1e3:760)}function Tre(){Gr("target"),L("pinstr").textContent="",L("psquare").classList.remove("pulse"),L("pnum").textContent=Gp==="A"?Rl(0):"",JT();const e=Date.now();Gp==="A"&&VT(()=>{const t=Date.now()-e;t<Is&&(L("pnum").textContent=Rl(t))},40),g3(Dre,Is)}function Dre(){Vs(),Gr("wait"),Gp==="A"&&(L("pnum").textContent=Rl(Is)),Pre(),g3(()=>{L("pnum").textContent="",Gr("ready")},600)}function D6(){if(Or==="ready")Gr("running"),L("pnum").textContent="",JT(),T6=Date.now();else if(Or==="running")Gr("result"),v3(Date.now()-T6);else return!1;return!0}function Rre(e,t){const n=L("prows");ae(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function Bre(e,t,n,o){const r=L("prows");ae(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${Rl(Is)} s · toi ${Rl(n)} s · écart ${i}${Rl(Math.abs(o))} s${a}`,r.append(s,c)}function v3(e){Vs();const t=e-Is,n=Math.abs(t)/Is;let o,r="";if(ha>0){const i=Math.abs(t);i<=ha*.2?(o="Parfait",r="good"):i<=ha*.4?(o="Excellent",r="good"):i<=ha*.7?o="Bien":i<=ha?o="Presque":o="Loin"}else n<=.04*k0?(o="Parfait",r="good"):n<=.08*k0?(o="Excellent",r="good"):n<=.15*k0?o="Bien":n<=.25*k0?o="Presque":o="Loin";ws++;const s=o!=="Loin";if(K.signaler(s?"manche-gagnee":"manche-ratee"),s&&At.mesurer("parfait",Math.abs(t)),s?(f1++,Mc({scoreEl:L("pHudRounds"),scoreValue:ws,host:L("pHud"),combo:zt?0:f1,anchor:L("psquare"),perfect:o==="Parfait",tone:"good"})):(f1=0,fu--,vc(L("pHud"))),zt&&fc.push(s),b3(),zt){const i=ha*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));Rre(s,a)}else Bre(o,r,e,t);if(L("pstage").classList.remove("show"),L("presult").classList.add("show"),L("pinstr").textContent="",zt){g3(()=>{Cs(fc)?WT():x3()},Rs);return}L("pnextBtn").textContent=fu<=0?"Voir le score":"Suivant"}function WT(){Vs(),m3(),zt||L("presult").classList.remove("show");const e=zt&&Au(fc);bc("pOver",e),zt?(K.report(e),L("pOverScore").textContent=`${fc.filter(Boolean).length} / ${Ki}`):L("pOverScore").textContent=`${ws} instants saisis`,L("pOver").classList.add("show")}function Fre(){Vs(),Gr("idle"),fu=3,ws=0,fc=[],b3(),L("pHud").style.display="none",L("pOver").classList.remove("show"),L("pstart").style.display="",L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pnum").textContent="",L("pinstr").textContent="",L("psquare").classList.remove("pulse")}function $re(){Vs(),jT(),Gr("idle"),L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pOver").classList.remove("show"),L("pHud").style.display="none",L("pstart").style.display="",L("pnum").textContent="",L("pinstr").textContent="",L("parfait").classList.remove("pdefi")}function ux(){zt=K.active,fc=[],fu=zt?Qt:3,ws=0,f1=0,lx=Kt(Lre),L("parfait").classList.toggle("pdefi",zt),b3(),x3()}let R6=!1;function Ire(){R6||(R6=!0,L("pgoBtn").addEventListener("click",ux),L("pnextBtn").addEventListener("click",()=>{fu<=0?WT():x3()}),wc("pOverAgain",()=>{L("pOver").classList.remove("show"),ux()}),ur("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||D6()&&e.preventDefault()}),yr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Or!=="ready"&&Or!=="running"?!1:(e.preventDefault(),D6(),!0),{section:"parfait",allowWhileTyping:!0}),_x(()=>{Or!=="idle"&&Vs()}))}function qre(){!zt||Or==="idle"||Or==="result"||(Vs(),Gr("result"),v3(Is*3))}function _re(){!zt||Or==="idle"||Or==="result"||(Vs(),Gr("result"),v3(Is))}const Ore={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:Fre,stop:$re,begin:ux,passer:qre,reussir:_re},Ure=.995,fx=e=>parseFloat(e)||0;function Vp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){Vp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&Vp(n,t))}return t}function Nre(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+fx(t.borderTopWidth),{bas:o}=Vp(e,{haut:1/0,bas:n});return o>n?o-n+fx(t.paddingBottom):0}function Qre(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?fx(getComputedStyle(n).paddingBottom):0)}function jre(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=Vp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Gre(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=Qre(e),o=Nre(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Ure)return;const s=Math.round(jre(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let B6=!1;function zre(){if(B6)return;B6=!0;const e=lo(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Gre(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||xZ(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const qn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},ua=1/240,F6=.25,Vre=12;class HT{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=qn.longueur*o/qn.segments;this.reprendre(Array.from({length:qn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>F6&&(this.t=t-F6);this.t+ua<=t;)this.t+=ua,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=qn.segments,i=qn.longueur*n/s,a=Math.max(0,1-qn.air*ua),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?qn.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*ua*ua,f.y+=h+qn.poids*n*ua*ua}for(let l=0;l<Vre;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Xs=e=>Math.round(e*100)/100;function YT(e){if(e.length<2)return"";const t=e;let n=`M${Xs(t[0].x)} ${Xs(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Xs(t[r].x)} ${Xs(t[r].y)} ${Xs(s.x)} ${Xs(s.y)}`}const o=t[t.length-1];return`${n}L${Xs(o.x)} ${Xs(o.y)}`}function Jre(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=qn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(YT(t))),e.beginPath(),e.arc(r.x,r.y,qn.epais*qn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const fl={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},h1={tenu:0,souplesse:.5,suit:1.4},L0=[12,18.5],Wre=12-2.6,bo={trait:1,tranche:.7,ecrit:.6},Jp=new WeakSet,dx=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return Jp.add(n),n},Dh=([e,t])=>[24-e,t],M3=e=>{const t=[Dh(e[0]),Dh(e[1]),Dh(e[2]),Dh(e[3])];return Jp.has(e)&&Jp.add(t),t},Hre=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],$6=[Hre,dx([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],dx([12,20.8],[12,16.2])],I6=[dx([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],Wp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],q6=[M3(Wp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Yre=[[12,20.8],[12,22.4]],Xre=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],XT=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Kre=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},KT=e=>e*e*(3-2*e),_6=e=>Math.max(0,Math.min(1,e));function Pg(e,t){const n=[];for(const o of e){const r=Jp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(XT(o,s/r))}return t&&n.pop(),n}function ZT(e){const t=_6(Math.abs(e-L0[0])/Wre);return KT(_6((t-h1.tenu)/(1-h1.tenu)))**h1.souplesse}function eD([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-L0[0],s=t-L0[1],i=Math.cos(o),a=Math.sin(o);return[L0[0]+r*i-s*a,L0[1]+r*a+s*i]}const Tg=(e,t)=>eD(e,t*ZT(e[0]));function Zre(){const e=Wp[0],t=e[3],n=Kre(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+fl.descente];return[r,[r[0],r[1]+fl.galbeCol],[t[0]+n[0]/o*fl.galbeEcrit,t[1]+n[1]/o*fl.galbeEcrit],t]}const tD=Zre(),ese=M3(tD);function O6(e,t){const n=t*ZT(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(eD(XT(e,s),n*s**h1.suit))}return o}function nD(e,t){const n=(c,l,f=!1)=>({pts:Pg(c,f).map(d=>Tg(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:Pg(c.map(M3),f).map(d=>Tg(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:Pg([c],!1).map(f=>Tg(f,-t)),k:l,ferme:!1}),s=[n($6,bo.trait,!0),o($6,bo.trait,!0),...I6.map(c=>n([c],bo.tranche)),...I6.map(c=>o([c],bo.tranche)),...Wp.slice(1).map(c=>n([c],bo.ecrit)),...q6.slice(1).map(c=>r(c,bo.ecrit))],i=O6(tD,e),a=O6(ese,-t);return{pages:s,ecrits:[n([Wp[0]],bo.ecrit),r(q6[0],bo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function oD(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*KT(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const U6=e=>Math.round(e*1e3)/1e3;function ds(e,t=!1){return"M"+e.map(n=>`${U6(n[0])} ${U6(n[1])}`).join("L")+(t?"Z":"")}const os={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},N6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],Q6=1.5*24/os.taille,j6=[12,22.4],tse=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,nse=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function G6(e,t=!1){const n={dy:0,aile:0,reflets:N6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/os.soufflePeriode)*nse(0,.8,e);n.dy=-3*o,n.aile=os.pages*o;const r=e-os.premierReflet;if(r>=0){const s=r%os.periode;N6.forEach((i,a)=>{const c=(s-a*os.refletEcart)/os.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+tse(c)*(i.a-i.de),long:os.refletLong*i.l})})}return n}let hx=!1,z6=0,Rh=!1;const Bh=new HT;let p1=null;function ose(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/os.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),rse(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let V6=0;function rse(e,t){if(t===V6)return;V6=t;const n=nD(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",ds(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",ds(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",ds(oD(i,Q6,Q6*bo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",ds(n.gomme,!0))}function sse(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:j6[0]+a.x*o,y:j6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",YT(r)),s?.setAttribute("stroke-width",String(qn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(qn.epais*qn.noeud*o))}function ise(e){p1=e}function ase(e,t){if(e&&!hx&&(z6=t,Rh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,p1&&!Rh?Bh.reprendre(p1,{x:0,y:0},0):Bh.pendre({x:0,y:0},0),p1=null),hx=e,!e)return;const n=(t-z6)/1e3;ose(G6(n,Rh)),Rh||Bh.avancer(n,o=>({x:0,y:G6(o).dy})),sse(Bh.points())}function cse(){hx=!1}const cr={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},rD="http://www.w3.org/2000/svg",lse="retour",r0="RETOUR",dc=11,J6=1.3,use=.2*11,fse=[3.7,13,22.1,32.1,42.5,52.5],dse=56.2,sD=e=>e*e*(3-2*e),W6=e=>1-(1-e)**3,dl=e=>Math.max(0,Math.min(1,e)),px=e=>e*Math.PI/180;function hse(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function pse(){return Math.min(cr.largeur,cr.largeur*(1-Math.cos(px(cr.ouverture))))}function H6(e,t){const n=cr,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=dc+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*pse(),vy:a+n.fuiteY*n.hauteur}}function mse(e,t){const n=cr,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:dc};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:dc};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function gse(e,t,n,o){const r=cr;if(o<0)return{x:e.lettres[t],y:dc,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=dl((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-sD(dl((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function E0(e){return{angle:cr.ouverture,lettres:e.lettres.map(t=>({x:t,y:dc,sx:1,sy:1,opacite:1,dedans:!1}))}}function iD(e){return Math.max(...e.map((t,n)=>n*cr.decalage+t.duree))}function yse(e){const t=cr;return iD(e)+t.fermeture*1.9+t.tenue+t.reouverture}function bse(e,t,n){const o=cr,r=iD(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return E0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>gse(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:dc,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-dl((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*dl((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=dl((n-a)/o.reouverture);return{angle:o.ouverture*W6(l),lettres:e.lettres.map(f=>({x:f,y:dc-o.revient*(1-W6(l)),sx:1,sy:1,opacite:sD(dl(l*1.4-.25)),dedans:!1}))}}function qo(e,t){const n=document.createElementNS(rD,e);return n.setAttribute("class",t),n}function Ks(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const xse=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function vse(e){const t=cr;ae(e),e.setAttribute("aria-label",lse);const n=document.createElementNS(rD,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=qo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=qo("rect","");o.append(s);const i=qo("rect","porte-embrasure"),a=qo("g","porte-lettres"),c=qo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...r0].map(S=>{const T=qo("text","porte-lettre");return T.textContent=S,T}),f=qo("path","porte-trait"),d=qo("path","porte-trait"),h=qo("circle","porte-poignee"),p=qo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=fse,g=dse;function y(){const S=qo("text","porte-lettre porte-mesure");n.append(S);const T=R=>(S.textContent=R,S.getComputedTextLength?.()??0),P=T(r0);if(P>0){const R=Number.parseFloat(getComputedStyle(S).letterSpacing),F=Number.isFinite(R)?R:use;g=P-F,m=[...r0].map((I,$)=>T(r0.slice(0,$))+(T(r0[$])-F)/2)}S.remove()}let b=H6(g,m),M=[],x=0;function A(){b=H6(g,m),M=b.lettres.map((P,R)=>mse(b,R)),x=yse(M);const S=t.perspective*t.largeur*Math.sin(px(t.ouverture)),T=b.yB+S+t.trait;Ks(n,{viewBox:`0 0 ${b.large} ${T}`,width:b.large*J6,height:T*J6})}function w(S){const{x0:T,xR:P,yT:R,yB:F}=b,I=px(S.angle),$=P-t.largeur*Math.cos(I),B=t.perspective*t.largeur*Math.sin(I),O=Math.max(0,Math.min($,P)-T);Ks(i,{x:T,y:R,width:O,height:t.hauteur}),Ks(s,{x:T-30,y:R-3,width:O+30,height:t.hauteur+6}),Ks(d,{d:`M${P} ${R}L${P} ${F}L${$} ${F+B}L${$} ${R-B}Z`}),Ks(f,{d:hse(T,P,$,R,F)});const U=Math.abs(P-$)/t.largeur,J=.2,V=$+(P-$)*J,Y=R-B*(1-J),ne=Y+(F+B*(1-J)-Y)*t.poigneeY,ce=U>=.2;Ks(h,{cx:V,cy:ne,r:t.poigneeEpais*.75,opacity:ce?1:0}),Ks(p,{x1:V,y1:ne,x2:V+(Math.sign(P-$)||1)*t.poignee*U,y2:ne,"stroke-width":t.poigneeEpais,opacity:ce?1:0}),l.forEach((G,N)=>{const X=S.lettres[N],ee=X.dedans?c:a;G.parentNode!==ee&&ee.append(G),Ks(G,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let k=0,E=!1;const C=Zi({step(){k+=1},draw(){const S=k*1e3/uo-t.premier,T=S<0?-1:S%t.periode,P=T<0||T>=x;P&&E||(E=P,w(P?E0(b):bse(b,M,T)))}});return A(),w(E0(b)),{demarrer(){y(),A(),w(E0(b)),k=0,E=!0,!xse()&&!C.running&&C.start()},arreter(){C.stop(),w(E0(b))}}}const Hp="http://www.w3.org/2000/svg",Hf=" ",As={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Mse={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},S0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let $i=!1,Yf=null,du="pixele",si=null,Ba="",w3=null,aD=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function s0(e,t,n){const o=document.createElementNS(Hp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const jn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Yi=(e,t,n)=>`${jn(e)} ${e>1?n:t}`;function Yp(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const wse=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Ase(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const Cse=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function kse(){const e=ue("div","carnet-vol"),t={duree:T0(u7),score:T0("zephyr"),distance:T0(l7)},n=At.dernierVol;for(const[o,r]of wse){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Ase(a,s):o==="distance"?a.append(jn(s),ue("small","","m")):a.textContent=jn(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=ue("div",l?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Cse(c):o==="distance"?`${jn(c)} m`:jn(c);f.append(d,ue("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${Hf}: ${p}`)),i.append(f)}e.append(i)}return e}function Lse(){const{n:e,nuls:t}=At.vols;if(e===0)return null;const n=`sur${Hf}${jn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${jn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function cD(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&Ba&&(Ba="",Xp()),A3(e),L("carnetFermer").focus({preventScroll:!0})}),o}function lD(){const e=new Map(Ar.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:At.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Ese(e){if(e==="pixele"){const t=lD().titres.length;return["films",t>0?Yi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=At.reconnus("carte").length;return["pays",t>0?Yi(t,"pays","pays"):"pays"]}return null}const Sse=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Pse(){const e=ue("div","carnet-liste");for(const t of $l){const n=At.niveaux(t),o=ue("div",t===du?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",vb[t]);r.type="button",r.setAttribute("aria-pressed",String(t===du));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${vb[t]}, ${Yi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=Ese(t);a&&i.append(cD(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(ue("i",Sse(l)));o.append(i,c),o.addEventListener("click",()=>Rse(t)),e.append(o)}return e}function Tse(e,t){const{haut:n,rayon:o,bord:r}=S0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*S0.pas],c=document.createElementNS(Hp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(s0("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(s0("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/S0.grains-.1}`}));else{const m=l.gagnes>0;c.append(s0("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(s0("circle","carnet-coeur",{cx:d,cy:h,r:S0.coeur}))}const p=s0("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function uD(){const e=D("carnetMontee");e&&(ae(e),e.append(Tse(At.niveaux(du),e.clientWidth||S0.largeur)))}const i0=e=>`moy. ${jn(e/1e3,1)}${Hf}s`,Dse={pixele:i0,memoire:i0,carte:i0,compte:i0,pansophie:i0,code:e=>`${jn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Hf}${jn(e/1e3,2)}${Hf}s`};function fD(){const e=L("carnetDetail");ae(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of At.niveaux(du)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",Yi(o.joues,"joué","joués")),ue("span","",Yi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",Dse[du](o.moyenne)))),n.append(r)}e.append(t,n),uD()}function Rse(e){du=e;for(const t of lo(".carnet-jeu",L(As.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}fD()}function Bse(){const e=L(As.stats);ae(e);const t=ue("div","carnet-sous-vol"),n=Lse();n&&t.append(n),t.append(cD("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(kse(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(Pse(),s),e.append(o,r),fD()}function Fse(){const e=L(As.films);ae(e);const{titres:t,annees:n}=lD();if(t.length===0){Yp(e,"Aucun titre",` reconnu sur ${jn(Ar.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}Yp(e,Yi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${jn(Ar.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function $se(e){const t=W7(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(Hp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(Hp,"path");return c.setAttribute("d",t.d),a.append(c),a}function Xp(){const e=L(As.pays);ae(e);const t=new Set(At.reconnus("carte")),n=si?si.filter(i=>t.has(i.fr)).length:t.size,o=si?` sur ${jn(si.length)}`:"",r=n>0?Yp(e,Yi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):Yp(e,"Aucun pays",` reconnu${o}`);if(Ba&&t.has(Ba)&&r.append(` · ${Ba}`),!si)return;const s=ue("div","carnet-pays carnet-corps");for(const i of si){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append($se(i)),a.addEventListener("click",()=>{Ba=i.fr;const c=e.scrollTop;Xp(),e.scrollTop=c}),s.append(a)}e.append(s)}function Ise(){const e=L(As.jour);ae(e);const t=ue("div","carnet-jour"),n=Ci.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${jn(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${Yi(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{Kp(),Ci.armer(),aD()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function A3(e,t=!0){const n=As[e??"stats"],o=As[Yf??"stats"],r=L(n);if(!(n===o&&r.classList.contains("ouverte"))){L("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(As)){const i=L(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Yf=e,L("carnetTitre").textContent=Mse[e??"stats"]}}function Y6(){const e=Yf;e&&(A3(null),L(As.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function qse(){return $i}function C3(e){ase(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function _se(){const e=D("carnet");$i||!e||($i=!0,Ba="",Bse(),Fse(),Xp(),Ise(),si||J7().then(t=>{si=t,$i&&Xp()},()=>{}),A3(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),w3?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function Kp(e=!1){if(!$i)return;$i=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),w3?.arreter(),cse(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Ose(e){aD=e;const t=L("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&_se()}),w3=vse(L("carnetFermer")),L("carnetFermer").addEventListener("click",()=>{Yf?Y6():Kp(!0)}),window.addEventListener("resize",()=>{$i&&uD()}),yr(n=>!$i||n.key!=="Escape"?!1:(Yf?Y6():Kp(!0),!0),{section:"home",priority:1})}const Fh={fenetre:450,appui:120,lent:400};function X6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Use{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Fh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Fh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Fh.fenetre&&r.t<=t-Fh.appui);return o.length?X6(o):n.length?X6(n):null}}const m1=3e3,dD=1.2,mx=60,Zs=20,ss=.75,Xf=42*ss,hD=23*ss;function Nse(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Qse=(()=>{const e=Nse(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<m1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Xf/ss;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*ss});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*ss});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*ss});else{const c=(25+e()*33)*ss,l=(9+e()*9)*ss;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function jse(e,t){return((e.x-t)%m1+m1)%m1-mx}function pD(e,t){const n=[];for(const o of Qse){const r=jse(o,e);r<-mx||r>t+mx||n.push({...o,x:r})}return n}function K6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function Z6(e,t,n,o){for(const r of pD(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+hD;e.fillStyle=nt;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Xf,i+c*a),e.lineTo(s+Xf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=W,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")K6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*ss);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&K6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const _c=.5;class Gse{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Zs)*_c),l=Math.ceil((n+2*Zs)*_c);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(_c,0,0,_c,Zs*_c,Zs*_c),a.globalAlpha=1,a.clearRect(-Zs,-Zs,t+2*Zs,n+2*Zs),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),Z6(a,n,t,o)):Z6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const je=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},hu=e=>1-(1-Math.max(0,Math.min(1,e)))**3,pu=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},zse=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function mD(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const ko={descente:56,remontee:38,pose:40},Xd=(()=>{let e=0;const t={};for(const n of Object.keys(ko))t[n]=e,e+=ko[n];return t.fin=e,t})(),Vse=Xd.fin,e8=440,t8=22,Jse=.82;function gD(e,t){const n=Xd,o=-t*Jse;if(e<n.remontee){const r=e/ko.descente;return e8+(o-e8)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/ko.remontee;return o+(t8-o)*pu(r)}if(e<n.fin){const r=(e-n.pose)/ko.pose;return t8*(1-pu(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Wse(e,t){const n=mD(),o=Xd;if(n.saut=gD(e,t),e<o.remontee){const r=e/ko.descente,s=je((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/ko.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*je(r),n.sy=.96+.04*je(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/ko.pose,s=1-je(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Hse(e,t){const n=Xd,o=[],r=gD(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?je(e/ko.descente*1.6):1-je((e-n.remontee)/ko.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(ko.remontee+ko.pose);o.push([0,1/(1+Math.max(0,r)/70),je((s-.4)/.6)])}return o}const Oc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Yse(e){const t=(e%400+400)%400;let n=0;for(;n+1<Oc.length&&Oc[n+1][0]<=t;)n++;const o=Oc[(n+Oc.length-1)%Oc.length][1],[r,s]=Oc[n],i=je((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function n8(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const gx=170,yD=300,g1=34;function Xse(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(n8(e%197),n8(e%431-14)),peur:0,regard:Yse(e),rieur:!1};if(t&&e>=gx){const r=(e-gx)%yD;if(r<10){const s=je(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<g1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<g1+10){const s=Math.sin(Math.PI*(r-g1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const Fn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},k3=Math.PI/2;function Kse(e){return-k3*zse((e-Fn.rotation)/Fn.rotationDuree)}const Zse=!1;function bD(e,t){return 0}function eie(e){const t=(n,o)=>({k:hu(n/Fn.flecheTrace),alpha:1-je((n-o)/14)});if(e>=Fn.fleche&&e<Fn.flecheFin+14)return t(e-Fn.fleche,Fn.flecheFin-Fn.fleche);if(e>=Fn.rappel){const n=(e-Fn.rappel)%Fn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function xD(e){return e===270||e===-90?1:-1}const pa={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function vD(e,t=Math.random){const n=()=>({tours:Math.min(pa.toursMax,Math.floor(t()*(pa.toursMax+1)))+.25,duree:Math.round(pa.dureeMin+t()*(pa.dureeMax-pa.dureeMin))});return{oiseau:{...n(),tours:pa.oiseau},lettres:Array.from({length:e},n)}}function tie(e){return 1-(1-Math.max(0,Math.min(1,e)))**pa.freinage}function MD(e,t,n=.25){return t*n*4*k3*(1-tie(e))}const wD={ecart:5};function nie(e){return Math.max(0,...e.lettres.map((t,n)=>n*wD.ecart+t.duree))}function oie(e,t,n,o){return MD((t-e*wD.ecart)/o.duree,n,o.tours)}const yx=34;function rie(e,t,n){return(e+t*k3)*(1-pu(n/yx))}const sie=34;function iie(e,t,n){if(!(n||!(t>=0&&t<sie))){if(t<7){const o=hu(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const Zp=60;function aie(e){return e===null||e<=0?1:1-2*je((e-10)/35)}function L3(e,t){return t.h>0?e.h/t.h:1}function cie(e,t,n,o){const r=L3(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of pD(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Xf):d.x;f.push({t:"gate",x:i(p),w:Xf/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+hD)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function lie(e,t){return dD/L3(e,t)}function uie(e,t,n){const o=L3(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function fie(e){return pu(e/Zp)}function die(e){return je((e-Zp*.4)/(Zp*.6))}const Ft={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function AD(){const e=Ft.touche-Ft.entre,t=Ft.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Ft.entre,plane:Ft.entre+e*.38,freine:Ft.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const CD=(22.4-12)/24,ho=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function Dg(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function $h(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function o8(e){const t=Ft.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Ft.ecart+n:e.oiseau.gauche-Ft.ecart-n,a={x:e.cible.x+8*Ft.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function hie(e){return[[e.entre,Ft.battements],[e.plane-.06,Ft.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function pie(e){return[[e.entre,Ft.ailes],[e.plane-.06,Ft.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Ft.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function mie(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Uc=1/240;class gie{constructor(t){this.scene=t}horaire=AD();signature="";phases=[];parcours=[];longueurs=[];ficelle=new HT;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+CD*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=hie(n),r=Math.ceil((n.fin-n.entre)/Uc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Uc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*ho(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Uc,a+=2*Math.PI*Dg(o,g)*Uc}const l=i[Math.round((n.touche-n.entre)/Uc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=o8(this.scene),d=[0];let h=$h(f,0);for(let m=1;m<=400;m++){const g=$h(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Uc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=o8(o),i=Ft.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=$h(r,c);const d=$h(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=Dg(pie(n),t);t>n.freine+.08&&t<n.touche&&(p=Ft.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=Dg(mie(n),t)+p*Math.sin(h);const g=i*26*ho(n.touche-.02,n.touche+.06,t)*(1-ho(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*ho(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-ho(n.freine-.1,n.freine+.1,t)),b+=-13*ho(n.freine-.06,n.freine+.2,t)*(1-ho(n.touche-.1,n.touche,t));const w=ho(n.plane-.05,n.plane+.15,t)*(1-ho(n.freine-.15,n.freine,t))*ho(o.nom.bas+20,o.nom.bas+110,f),k=2*Math.PI*(t-n.plane)/1.4;l+=Ft.balance*Math.sin(k)*w,b+=7*Math.cos(k)*w,y+=5*Math.cos(k)*w,m-=5*Math.cos(k)*w}else{const A=(C,S)=>t>=C?S*Math.exp(-(t-C)/.08)*Math.cos((t-C)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const k=(C,S,T)=>t>=C?S*Math.exp(-(t-C)/.28)*Math.sin((t-C)*T):0;if(b=k(n.touche,-11*i,13)+k(n.reTouche,Ft.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const C=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*C*C*(3-2*C),f=o.cible.y-9*i*4*C*(1-C)}else l=o.cible.x,f=o.cible.y;const E=ho(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=ho(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:l,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let r8=null;function yie(){return typeof Path2D>"u"?null:(r8??=Xre.map(e=>new Path2D(e)),r8)}let Nc=null;function bie(e){return Nc??=document.createElement("canvas"),(Nc.width!==e.width||Nc.height!==e.height)&&(Nc.width=e.width,Nc.height=e.height),Nc.getContext("2d")}function xie(e,t,n,o,r){const s=yie();if(!s||t.fini)return;const i=bie(e.canvas);if(!i)return;const a=n/24,c=o/a,l=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+CD*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),l(i);const M=nD(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(ds(A.pts,A.ferme)));i.lineWidth=c*bo.tranche,i.stroke(new Path2D(ds(Yre))),i.globalCompositeOperation="destination-out";const x=new Path2D(ds(M.gomme,!0));i.lineWidth=c+2*fl.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),l(e),e.lineWidth=c*bo.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(ds(A.pts)));for(const A of M.bords)e.fill(new Path2D(ds(oD(A,c,c*bo.ecrit),!0)));e.translate(0,fl.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const vo={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},vie='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Mie=44,kD=30,LD=34,ED=9;(vo.texte.length-1)*ED+kD+LD;function wie(e,t){return`${e.poids} ${t}px ${vie}`}function SD(e,t,n){e.font=wie(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function s8(e,t,n,o,r){const s=SD(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function i8(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=SD(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*ED,p=Math.max(0,Math.min(1,h/Mie)),m=Math.max(0,Math.min(1,(h-kD)/LD)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=l,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=W,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=W,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(l+y/2,n-A),e.rotate(b),e.translate(-(l+y/2),-(n-A))}x(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const hs=3,Kf=20,a8=Kf+Xd.remontee,mu=Kf+Vse,Rg=AD().fin*60,PD=mu-30,Aie=12,Cie=72,TD=60,kie=40,Lie=90,ze={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Ii=null,zr=null,bx=null,DD=0,le=0,Me="repos",Ie=!1,em=0;const Nt=1/0;let gu=Nt,yu=Nt,gr=Nt,tf=-1,tm=0,RD=Math.random,za=vD([...vo.texte].length,RD),Zf=0,nm=0,Bg=null,lr=Nt,x2=Nt,Kd=Nt,Zd=Nt,om=Nt,v2=!1,rm=null,Zn=null,qi=null,Lo=null,Yo={x:0,y:0},ed=!1,td=!1,to=null,nf=!1,Eo=!1,E3=Nt,M2=0,y1=1,xx=0,of=null,nd=!1,_i=null,od=!1;function qs(){return typeof matchMedia=="function"&&matchMedia(dd).matches}function Eie(){if(!Eo)return null;if(_i)return _i.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Sie=56;function En(){const e=zr?.width??0,t=zr?.height??0,n=t>e,o=t/2,r=Eie();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Sie:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function BD(e){return e.h/2-11*hs-(e.port?56:22)}function FD(e){const t=D("accueilCarnet")?.querySelector("svg");if(!zr||!t)return null;const n=zr.ctx,o=vo.taille*e.titreEch,r=s8(n,e.cx,vo,o,0),s=s8(n,e.cx,vo,o,[...vo.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*hs;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function c8(e,t){if(!Ie&&e<Kf)return null;let n=t.cx,o=t.cy,r=hs,s;Ie?s=mD():e<mu?s=Wse(e-Kf,BD(t)):s=Xse(e-mu,Me==="repos"),n+=s.dx,Ie||iie(s,e-gu,qs());let i=0;if(e>=yu&&e<gr){const h=e-yu;i=bD();const p=(h-Fn.rotation)/Fn.rotationDuree;!Ie&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-gr;if(a>=0&&!Ie&&Zse){i=rie(tm,tf,a);const h=Math.abs(tm+tf*(Math.PI/2));if(h>.1&&a<yx){const p=a/yx;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-je(p*1.4)))}}else if(a>=0&&!Ie&&a<za.oiseau.duree){const h=a/za.oiseau.duree;i=MD(h,tf,za.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*je((h-.75)/.25))}Me==="calibre"&&e>=lr&&(n+=Yo.x,o+=Yo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Yo.x,Yo.y)/12)));const c=e-Kd;!Ie&&c>=0&&c<TD&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-Zd;if(f>=0&&Zn)if(f<ze.elan){const h=je(f/ze.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-ze.elan)/(ze.pose-ze.elan)),p=pu(h);n=Zn.de.x+(Zn.vers.x-Zn.de.x)*p,o=Zn.de.y+(Zn.vers.y-Zn.de.y)*p,r=hs+(1-hs)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-je(h*2)}let d=o+s.dy*(r/hs)-s.saut*(r/hs)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function Pie(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=W,xm(e,t.o.queue),e.fill(),t.o.rieur?PF(e):pd(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Tie(e,t,n){if(t.ombre<=0)return;const o=le-Kf;if(!Ie&&o>=0&&le<mu){for(const[i,a,c]of Hse(o,BD(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/hs),3.6*s*(t.s/hs),0,0,7),e.fill(),e.restore()}function Die(){const e=[],t=Math.min(gu,le);for(let n=mu+gx+g1;n<t;n+=yD)e.push([n,.45]);return qs()||e.push([gu+24,.35]),e}function Rie(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Die()){const s=le-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=nt;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*hu(i)*(.6+l*.3)),n-2-6*hu(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function Bie(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function Fie(e,t){if(le<yu)return;const n=(1-Zf)*(1-Math.min(1,Math.max(0,le-gr)/10));if(n<=0)return;const o=le-yu,r=Ie?-Math.PI/2:Kse(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=W,e.lineWidth=1,e.lineCap="round";const a=Ie?1:Math.min(1,o/Fn.trace);if(e.setLineDash([a*640,9999]),Bie(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Ie?1:je((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),le>=gr)return;const c=Ie?{k:1,alpha:1}:eie(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=W,e.fillStyle=W,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*je((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function $ie(e,t){if(Me==="calibre"&&le>=lr){const r=le-lr;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=W,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*hu(a),0,7),e.stroke(),e.restore()}return}const o=le-Kd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-je(r),e.strokeStyle=W,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*hu(r),0,7),e.stroke(),e.restore()}}function Iie(e,t){const n=Zn?.cadre;if(!n)return;const o=je(t/.5),r=je((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=W,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let hl=0,l8=-1;function $D(e){Math.abs(e-l8)<.004||(l8=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function u8(e,t,n){hl=1-(1-hl)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function S3(){if(!zr)return;const e=zr.ctx,t=En();e.clearRect(0,0,t.w,t.h),hl=0;const n=le-Zd;let o=n>=0?1-je((n-ze.voile[0])/(ze.voile[1]-ze.voile[0])):1;if(Eo){o=Math.min(o,1-je((le-x2)/Lie));const i=1-je((le-E3)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,hl=1-(1-hl)*(1-i*o),e.fillStyle=He,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&u8(e,t,o),bx?.cacher()}else{const i=Ie?1:je(le/50);nd=t.port&&qs(),bx?.dessiner(t.w,t.h,M2,i*.85,o,nd?"couche":"droit"),o>0&&u8(e,t,o)}n>=0&&!Eo&&Iie(e,(n-ze.cadre[0])/(ze.cadre[1]-ze.cadre[0]));const r=to&&n<0?to.etat(le/60):null;if(Ie||le>=a8){const i=vo.taille*t.titreEch;if(n<ze.titre[0]||!Zn?.titre)n<ze.titre[0]&&i8(e,t.cx,t.titreY,vo,i,Ie?1/0:le-a8,nf?0:1,qie());else{const a=pu((n-ze.titre[0])/(ze.titre[1]-ze.titre[0])),c=Zn.titre,l={...vo,esp:vo.esp+(c.esp-vo.esp)*a};i8(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,nf?0:1-je((a-.7)/.3))}}const s=c8(le,t);if(s&&ed===!1){if(Tie(e,s,t),n<0&&Rie(e,s),Fie(e,t),$ie(e,t),n>=ze.elan&&n<ze.pose+12){e.save(),e.fillStyle=nt;for(let i=1;i<=5;i++){const a=c8(le-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-je((n-ze.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Pie(e,s)}r&&to&&!r.fini&&!nf&&(Jre(e,to.ficelle.points(),to.scene.taille/48,W),xie(e,r,to.scene.taille,1.5,W)),$D(hl)}function qie(){const e=le-gr;if(!(Ie||!(e>=0)||e>nie(za)))return t=>oie(t,e,tf,za.lettres[t])}let vx="";function ID(e){const t=D("accueilMot");if(!t)return;let n="",o="";Me==="tourne"?n="Tourne ton téléphone":Me==="calibre"&&le>=lr?(n="Calibre ton téléphone",o="Appuie sur l’écran"):Me==="note"&&(n="C’est noté"),t.classList.toggle("attend",Me==="calibre"&&!Ie&&le-lr<kie);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===vx)return;vx=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function _ie(){if(En().port&&qs()){qD();return}_D()}function qD(){Me="tourne",yu=le,x2=Nt,gr=Nt,Zf=nm=0,Bg=null,of=null,Lo?.(),Lo=v2?wP(e=>{if(Me!=="tourne")return;Bg??=e.roll,of=e.roll-Bg;const t=Math.abs(of);nm=Math.max(0,Math.min(1,(t-12)/30))}):null}function _D(){if(!v2||od){Ax(d8());return}Me="calibre",lr=le+d8(),x2=lr,qi=new Use,om=Nt,Lo?.(),Lo=wP((e,t)=>{Me!=="calibre"||!qi||le<lr||(qi.ajouter(e,t),om=le)})}function OD(e){if(!Ii||!zr||Me==="depart"||Me==="parti")return;const t=!Ie&&qs()&&!e.port;if(t&&!Eo){const n=nd;nd=!1;const o=xD(zD());Ii.ouvrirApercu(n?(r,s)=>Oie(e,o,r,s):void 0),Eo=!0,E3=n?-Nt:le,D("taw")?.classList.add("apercu","entree-titre"),ND()}else!t&&Eo&&(w2(),D("taw")?.classList.remove("apercu","entree-titre"),Ii.fermerApercu(),Eo=!1)}function f8(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Oie(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=f8("#tawCanvas",s,i),l=f8("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return _i={t:le,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:cie(M2,a,f,t),allure:lie(a,f)}}const P3=()=>document.querySelector("#taw .g-cadre"),UD=()=>document.querySelector("#taw .g-bande");function ND(){if(!_i)return;const e=le-_i.t,t=P3(),n=UD();if(e>=Zp||!t){w2();return}const{canevas:o,ecran:r,origine:s}=_i,i=fie(e),a=uie(i,r,o),c=die(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function w2(){_i=null,D("taw")?.classList.remove("liaison");const e=P3();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=UD();t&&(t.style.opacity="")}function Uie(e){const t=P3();if(!_i||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Nie(){const e=Math.max(0,le-xx);if(xx=le,Ie)return;const t=Me==="tourne"&&v2?aie(of):1;y1+=(t-y1)*.3,M2+=dD*y1*e}let Mx=!1;function QD(e){const t=Mx&&!e.port;Mx=e.port,!(!t||!qs())&&(Me==="repos"||Me==="demande"||Me==="tourne")&&jD()}function jD(){tm=Me==="tourne"?bD():0,gr=le,tf=xD(zD()),za=vD([...vo.texte].length,RD)}function d8(){return gr===Nt?0:Math.max(0,gr+za.oiseau.duree+Aie-le)}function GD(e){nf=qs()&&!e.port&&Me!=="repos"&&Me!=="demande"}function wx(){Nie(),QD(En()),OD(En()),ND(),td&&Me==="repos"&&le>=PD&&sm();const e=En();if(Me==="demande")rm!==null&&(Ie||qs()||le-gu>=24)&&_ie();else if(Me==="tourne")Zf+=(nm-Zf)*.3,e.port||(gr===Nt&&jD(),Lo?.(),Lo=null,_D());else if(Me==="calibre"&&qi){if(e.port&&qs()){qD();return}const t=qi.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Yo={x:Yo.x+(n.x-Yo.x)*.3,y:Yo.y+(n.y-Yo.y)*.3},le-lr>Cie&&om===Nt&&(Lo?.(),Lo=null,Ax())}else if(Me==="note")le-Kd>=(Ie?20:TD)&&Ax();else if(Me==="depart"){const t=le-Zd,n=D("taw");Eo&&t>=ze.voile[0]&&n?.classList.remove("apercu"),t>=ze.titreReel&&n?.classList.remove("entree-titre"),t>=ze.bande&&n?.classList.remove("entree-bande"),t>=ze.pose&&!ed&&(ed=!0,Eo?Wt.finApercu({garderTenue:od}):Wt.envol()),t>=ze.cadre[1]&&n?.classList.remove("entree-cadre"),t>=ze.fin&&VD()}}function zD(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Qie(){if(Me!=="calibre"||!qi||le<lr)return;const e=qi.reference(performance.now());e&&KH(e),od=!0,Lo?.(),Lo=null,Me="note",Kd=le,Yo={x:0,y:0}}function Ax(e=0){if(!Ii)return;if(Me="depart",Zd=le+e,Eo){Wt.choisirDepart(ze.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Zn=Uie(h8);return}if(Ie){Ii.ouvrirVol(od),Wt.envol(),ed=!0,VD();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Ii.ouvrirVol(od),Zn=h8()}function h8(){const e=En(),t=Wt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function VD(){Me="parti",$D(0),w2(),Eo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(em),Lo?.(),Lo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Ii?.fermerAccueil()}function JD(e){if(Me==="parti"||(le=Ie?le+1:(e-DD)/1e3*60,wx(),Me==="parti"))return;if(GD(En()),to&&le<Rg&&(to.scene=FD(En())??to.scene),to?.avancerFicelle(le/60),to&&le>=Rg){const n=to.relaisFicelle();n&&ise(n)}S3(),ID(En());const t=D("accueilJouer");t&&(t.disabled=Me!=="repos"),C3(Me==="repos"&&!td&&(Ie||le>=Math.max(mu,Rg))),em=requestAnimationFrame(JD)}function sm(){if(!(Me!=="repos"||qse())){if(C3(!1),!Ie&&le<PD){td=!0,mp();return}td=!1,gu=le,Me="demande",rm=null,mp().then(e=>{v2=e,rm=e,Ie&&wx()}),Ie&&wx()}}function jie(){if(!zr)return;zr.measure(),Mx=En().port,cancelAnimationFrame(em),Ie=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,DD=performance.now(),le=0,Me="repos",gu=yu=gr=lr=x2=Kd=Zd=Nt,Zf=nm=0,tm=0,nf=!1,om=Nt,rm=null,Zn=null,qi=null,ed=!1,td=!1,Eo=!1,E3=Nt,w2(),M2=0,y1=1,xx=0,of=null,nd=!1,D("taw")?.classList.remove("apercu"),Yo={x:0,y:0},vx="",D("accueilMot")?.classList.remove("on"),Ci.quitter(),Kp();const e=Ie?null:FD(En());to=e?new gie(e):null,C3(Ie),S3(),em=requestAnimationFrame(JD)}function Gie(e){Ii=e,bx=new Gse(L("accueilFond")),zr=qx(L("accueilCanvas"),()=>{Me!=="parti"&&(OD(En()),GD(En()),QD(En()),S3(),ID(En()))}),L("home").addEventListener("click",sm),L("home").addEventListener("pointerdown",Qie),yr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(sm(),!0),{section:"home"})}const zie=new Set(["parfait"]),Vie=8e3;let bu=null,rf=0,po=null;function WD(){return bu?D(bu.section):null}function HD(){return!!WD()?.querySelector(".g-over.show")}function Jie(){po?.classList.remove("on")}function Wie(){if(rf=0,!bu||HD())return;const e=WD()?.querySelector(".g-cadre");e&&(po||(po=document.createElement("button"),po.type="button",po.className="link g-passe",po.textContent="Je passe",po.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Hie()})),po.parentElement!==e&&e.appendChild(po),po.offsetWidth,po.classList.add("on"))}function Hie(){const e=bu;!e||HD()||e.passer()}function Yie(e){T3(),!zie.has(e.key)&&(bu=e,rf=setTimeout(Wie,Vie))}function T3(){rf&&clearTimeout(rf),rf=0,Jie(),po?.remove(),bu=null}const im=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Xie(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=yt.vie[0]+(yt.vie[1]-yt.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=yt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(yt.monte[0]+(yt.monte[1]-yt.monte[0])*a),M=yt.frein,x=yt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*yt.flotte*im(f*2),k=t/l;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:k<.75?1:1-(k-.75)/.25}}const Kie=yt.effrite+yt.vie[1],Zie={cote:150,haut:140,bas:260};let b1=null;function Cx(){b1?.boucle.stop(),b1?.cv.remove(),b1=null}function eae(){return C1.map(e=>vv(e,1))}function tae(e,t){return yt.effrite*im(e+(t-.5)*.25)}function nae(e,t){const n=im(e/(t*yt.vert));return{vire:n*n*(3-2*n),installe:im(e/yt.installe)}}const oae=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function rae(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function sae(e){if(Cx(),rae())return!1;const t=ME(e,Zie);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let T=0;T<i.length;T++)m.push(a[T]*r+i[T]);const{morceaux:g}=m9(s,r,t.ch,m,{forme:"papier",petite:yt.petit*o,grande:yt.grand*o,long:yt.long},Math.random),y=y9(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const T of g)b=Math.max(b,Math.hypot(T.cx/o-h,(T.cy/o-p)*2));const M=g9(g),x=eae(),A=g.map((T,P)=>{const R=T.cx/o,F=T.cy/o,I=[0,0,0,0,0,0,0].map(()=>Math.random()),$=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:R,y:F,ox:h,oy:p,h:I},m:T,place:M.places[P]??{x:0,y:0},depart:tae(Math.hypot(R-h,(F-p)*2)/b,Math.random()),teinte:$,papier:T.pixels.length>=o*o,parti:!1}}),w=ib(s,r,g,M),k=ib(s,r,g,M,T=>oae(A[T]?.teinte??"#16160F"));if(!w||!k)return!1;let E=0;const C=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const T of A){const P=Xie(T.p,E-T.depart);if(!P)continue;const R=yt.vie[0]+(yt.vie[1]-yt.vie[0])*T.p.h[2],{vire:F,installe:I}=nae(E-T.depart,R),$=T.m,B=$.x1-$.x0+1,O=$.y1-$.y0+1,U=B/o,J=O/o,V=$.x0/o-T.p.x,Y=$.y0/o-T.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(P.x,P.y),n.rotate(P.rot*I),n.scale(1,1-(1-Math.max(.12,Math.abs(P.bascule)))*I),F<1&&(n.globalAlpha=P.alpha*(1-F),n.drawImage(w,T.place.x,T.place.y,B,O,V,Y,U,J)),!(F<=0))if(T.papier){n.globalAlpha=P.alpha*F*(1-F),n.drawImage(k,T.place.x,T.place.y,B,O,V,Y,U,J),n.globalAlpha=P.alpha*F,n.fillStyle=T.teinte;const ne=$.long?2:3,ce=$.long?4.5:3,G=U+(ne-U)*F,N=J+(ce-J)*F;n.fillRect(-G/2,-N/2,G,N)}else n.globalAlpha=P.alpha*F,n.drawImage(k,T.place.x,T.place.y,B,O,V,Y,U,J)}n.globalAlpha=1},S=Zi({step(){E+=1e3/uo;for(const T of A)T.parti||E<T.depart||(T.parti=!0,y.retirer(T.m));return E<Kie?!0:(Cx(),!1)},draw:C});return wE(t,"zconfettis"),C(),b1={boucle:S,cv:t.cv},S.start(),!0}const iae=420,p8=280,aae=50,A2=380,D3=160,Qc=560,YD=180,XD=D3+20+A2,Fg=XD+YD,ii=D3+20+A2,kx=iae,cae=380,$g=170,a0=1900,KD="rgba(22,22,15,0.08)",ZD="var(--slow)",eR="var(--bouclier)",Ac=new Map,Lx=new Map;let Ro=null,tR=null;function lae(e,t){for(const n of e)Ac.set(n.key,n);tR=t}function Ex(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function R3(){D("defiBanner")?.classList.remove("on")}let fi=null,xu=!1,sf=null,ai=null,B3="0%",am="0%",Sx=0;function uae(){xu&&C2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),sf=e.parentElement,!sf))return;ai=document.createElement("div"),ai.dataset.zspacer="1",ai.style.height=`${o.bottom-n.top}px`,ai.style.width="100%",ai.style.pointerEvents="none",sf.insertBefore(ai,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=KD};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Sx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";B3=a(s),am=a(i),s&&(s.style.height="100%",s.style.background=ZD),i&&(i.style.height="100%",i.style.background=eR,i.style.marginLeft="auto"),document.body.append(e,t),fi=e,xu=!0,Wt.holdGauges(!0)}function C2(){if(xu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",B3],["tawWipeFill",am]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??sf;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}ai?.remove()}D("zTimebar")?.remove(),Wt.holdGauges(!1),fi=null,xu=!1,sf=null,ai=null}let vt=null,no=null,P0=null,Bl=null;function fae(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(k2(),vt=document.createElement("div"),vt.id="zHud",vt.style.left=`${o.left}px`,vt.style.top=`${o.top}px`,vt.style.width=`${o.width}px`,vt.style.height=`${o.height}px`,no=t.cloneNode(!0),no.removeAttribute("id"),no.removeAttribute("aria-live"),no.style.left=`${r.left+r.width/2-o.left}px`,P0=n.cloneNode(!0),P0.removeAttribute("id"),P0.style.left=`${s.left+s.width/2-o.left}px`,vt.append(no,P0),document.body.appendChild(vt),document.body.classList.add("zhud"),Bl=e,e.style.visibility="hidden")}let F3=!1,af=null;function dae(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function rd(){if(!F3||!vt||!no)return;const e=parseFloat(vt.style.left)||0,t=parseFloat(vt.style.top)||0,n=e+(parseFloat(vt.style.width)||0)/2,o=no.getBoundingClientRect().width,r=dt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?dae():0,a=s+i+o;no.style.left=`${n+a/2-o/2-e}px`,r&&dt.placer(n-a/2+s/2,t)}function hae(){if($3(),!(!vt||!no)){if(F3=!0,typeof ResizeObserver=="function"){af=new ResizeObserver(()=>rd()),af.observe(no);const e=dt.bloc();e&&af.observe(e)}rd()}}function $3(){af?.disconnect(),af=null,F3=!1}function pae(){const e=Bl,t=vt;Cae(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${$g}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${$g}ms ease`,t.style.opacity="0"),Bl=null,window.setTimeout(()=>{k2(),e&&(e.style.transition="",e.style.opacity="")},$g)}function k2(){$3(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Bl&&(Bl.style.visibility=""),Bl=null,vt=null,no=null,P0=null}function I3(){return Ro?Ac.get(Ro)??null:null}function q3(){const e=I3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Px(e){if(!fi||!Ro||q3())return;const t=I3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(fi.style.transition="top .30s cubic-bezier(.42,0,.18,1)",fi.offsetWidth):fi.style.transition="none",fi.style.top=`${r.top}px`)}function Tx(e){if(!vt||!Ro||q3())return;const t=I3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(vt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",vt.offsetWidth):vt.style.transition="none",vt.style.top=`${o.top}px`,rd())}function m8(){Px(!1),Tx(!1)}function g8(e){return e.filter(t=>t==="plein").length}function y8(e,t){ae(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function mae(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function gae(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const yae={diamonds(e){if(!no)return;const t=no;if(t.classList.contains("dia")){const n=g8(mae(t));y8(t,e),g8(e)>n&&gae(t),rd();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),y8(t,e),t.style.opacity="1",rd()},170)},entame(e){dt.entamer(e)},time(e){const t=fi?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||K.miseGardee)&&dt.acquire(),$ae()}};function bae(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function xae(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function vae(){const e=Wt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Wt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Qc}ms ${s}`,`top ${Qc}ms ${s}`,`font-size ${Qc}ms ${s}`,`letter-spacing ${Qc}ms ${s}`,`text-indent ${Qc}ms ${s}`,`font-weight ${Qc}ms ${s}`].join(", "),r.style.left=`${xae(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Mae(){const e=D("tawLives");e&&lo(".heart",e).forEach((t,n)=>{const o=90+n*aae;t.style.transition=[`transform ${p8}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${p8}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function wae(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=D3+20+A2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Aae(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Sx>0?Sx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${ii}ms ease`,f.style.backgroundColor=KD;n.style.transition=`background-color ${ii}ms ease, width ${ii}ms ${r}`,n.style.backgroundColor=ZD,n.style.width=B3,o.style.transition=[`background-color ${ii*.6}ms ease`,`width ${ii}ms ${r}`,`margin-left ${ii}ms ${r}`].join(", "),o.style.backgroundColor=eR,o.style.width=am,o.style.marginLeft=`calc(100% - ${am})`}function Cae(){const e=D("tawLives");if(e)for(const t of lo(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function kae(){const e=D("tawLives");if(e)for(const t of lo(".heart",e))t.style.transition=[`transform ${kx}ms cubic-bezier(.42,0,.2,1)`,`opacity ${kx*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function Lae(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${A2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Eae(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${ii}ms ease`,t.style.opacity="1")}}function vu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of lo(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(xu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of lo(".zmorph-title"))o.remove()}let Dx=null;function nR(e="taw"){sd();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Dx=o}function sd(){Dx?.remove(),Dx=null}let Rx=null;function Sae(e,t,n){if(_3(),!e||!t||!(t.width>0))return;const o=Pae(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),Rx=o,n?sae(o):x9(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${cae}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Pae(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of lo("[id]",t))n.removeAttribute("id");for(const n of lo("button",t))n.remove();return t.className="zover",Fq(t),t}function _3(){Rx?.remove(),Rx=null}function Tae(){C2(),k2(),sd(),_3(),vu(),document.body.classList.remove("zdefi")}let pl=null;const Dae="(orientation: landscape) and (max-height: 500px)";function Rae(e){const t=Ac.get(e);if(!t)return;if(O3(),vt){hae();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;pl=document.createElement("div"),pl.className="zscore-slot",n.insertAdjacentElement("afterend",pl);const o=pl,r=dt.origine();window.matchMedia(Dae).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>dt.toEl(o))}function O3(){$3(),pl?.remove(),pl=null}function Bae(e){if(Lx.has(e.key))return;const t=D(e.againButtonId);Lx.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function oR(e){const t=Ac.get(e),n=Lx.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function Fae(e,t=1){const n=Ac.get(e),o=tR;if(!n||!o)return;Ro=n.key,Bae(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),N3()},r.style.display="none"),Xi("defi"),K.begin(n.key,t),At.ramasser(n.key,t),K.setPresenter(yae),document.body.classList.add("zdefi"),R3();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),K.setInjecting(!0),o(n.key),K.setInjecting(!1),n.begin(),Yie(n);const l=D(n.section);l&&!Ex()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),Rae(n.key),requestAnimationFrame(()=>{Px(!0),Tx(!0)}),setTimeout(()=>{Px(!1),Tx(!1)},430)};if(Ex()){i();return}id(!0),setTimeout(()=>id(!1),Fg+480),uae(),nR(),xW(),bae();const a=vae();Mae(),n.key==="parfait"?Lae():wae();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{fae(),s&&(s.style.transition=`opacity ${YD}ms ease`,s.style.opacity="0")},XD),setTimeout(sd,Fg+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(vu,320)):setTimeout(vu,120)},Fg)}let cf=0;function U3(){cf&&window.clearTimeout(cf),cf=0}function $ae(){U3(),cf=window.setTimeout(()=>{cf=0,N3()},Dq)}function id(e){document.body.classList.toggle("zbascule",e)}let cm=!1,Bx=[];function Iae(){for(const e of Bx)clearTimeout(e);Bx=[],cm=!1}function N3(){if(U3(),!Ro||cm)return;const e=Ro,t=Ac.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;T3(),t?.stop(),oR(e);const r=K.erreurs,s=K.miseGardee,i=K.end();if(At.clore(i&&r===0),K.setPresenter(null),R3(),Ex()||!xu){sd(),b8(e,i,0,r,s),C2(),k2(),vu();return}cm=!0,id(!0),nR(t?.section),Sae(n,o,i),b8(e,i,a0,r,s),vu(),pae(),Bx=[window.setTimeout(()=>{e==="parfait"?Eae():Aae()},a0-ii),window.setTimeout(kae,a0-kx),window.setTimeout(()=>qae(),a0),window.setTimeout(sd,a0+380)]}function b8(e,t,n,o=0,r=t){const s=Ac.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(L("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-A9):0;a>0?window.setTimeout(()=>dt.evaporate(),a):dt.evaporate()}O3(),Ro=null,Wt.resumeFromInjection(t,n,o,r)}function qae(){cm=!1,id(!1),C2(),_3(),vu()}function _ae(){Iae(),jJ(),Cx(),Wt.arreterSpectateur(),U3(),id(!1),T3(),Tae(),dt.kill(),O3(),Ro&&(oR(Ro),Ro=null),K.end(),At.clore(!1),K.setPresenter(null),R3()}let x8=!1;function Oae(){x8||(x8=!0,IQ(),window.addEventListener("resize",m8),window.addEventListener("scroll",m8,{passive:!0}),yr(e=>e.key!=="Enter"||!Ro||!q3()?!1:(e.preventDefault(),e.stopPropagation(),N3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const L2=[YZ,uee,Wee,ate,Wte,Ore,hre],Q3=["home","taw",...L2.map(e=>e.section)],rR={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Uae(){for(const e of Q3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function E2(){Nae();for(const e of L2)e.stop();K.injecting?Wt.suspend():(Wt.stop(),dt.kill())}function sR(e){Uae(),e==="home"?L("home").style.display="":L(e).classList.add("show"),document.title=rR[e]??"Déclic"}function x1(){_ae(),E2(),sR("home"),jie()}let lf=0;function Nae(){lf&&window.clearTimeout(lf),lf=0,ur("main").classList.remove("cede")}function Qae(){if(lf)return;const e=ur("main");if(K.injecting||document.body.classList.contains("zbascule"))return x1();e.classList.remove("monte"),e.classList.add("cede");const t=Ix(e);if(!(t>1))return x1();lf=window.setTimeout(()=>{x1(),e.classList.add("monte")},t)}function jae(e){E2();for(const t of Q3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Wt.preparer({garderTenue:e})}function Gae(e){E2();for(const t of Q3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Wt.apercu(e)}function zae(){Wt.stop(),L("taw").classList.remove("show")}function Vae(){L("home").style.display="none",document.title=rR.taw??"Déclic"}function Jae(e){const t=L2.find(n=>n.key===e);t&&(E2(),sR(t.section),t.begin())}function Wae(){Gie({ouvrirVol:jae,ouvrirApercu:Gae,fermerApercu:zae,fermerAccueil:Vae}),lae(L2,Jae);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Qae);const e=ur("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let is=null,Ig=null;function Hae(e){if(!Kz()||XU())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();Q.origine.x=n.left+t.clientLeft-o.left,Q.origine.y=n.top+t.clientTop-o.top}function Yae(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Xae(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const iR=30,Kae=3;let v8=iR,M8="",w8=null;function Zae(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Kae)}function ece(e){if(++v8<iR)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...Zz(),n,t.width,t.height];if(!Zae(w8,o)||e$())return;v8=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Xae(t.height,n,i);r=Yae(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(w8=o,r!==M8&&(M8=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function qg(){if(is){Hae(is.ctx.canvas);const e=D8(),t=e?performance.now():0;sV(is.ctx,is.width,is.height),e?.("lavis",performance.now()-t),KU(),ece(is.ctx)}Gq()}function tce(){if(Ig)return;const e=L("lavisFond");is=qx(e,(t,n)=>{Q.largeur=t,Q.hauteur=n,qg()}),Q.largeur=is.width,Q.hauteur=is.height,Xy(),document.addEventListener("visibilitychange",()=>{document.hidden||Xy()}),Ig=Zi({step:Uz,draw:qg}),Ig.start(),qg()}const nce=8,oce=90;function rce(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=nce&&n<=oce?n:0}function sce(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function A8(e=sce()){document.documentElement.classList.toggle("ampute",rce(e)>0)}let C8=!1;function ice(){C8||(C8=!0,A8(),window.addEventListener("resize",()=>A8()))}function ace(){fR(),Wt.install(),JZ(),aee(),zee(),rte(),zte(),dre(),Ire(),Fk({onLaunch:Fae}),Wt.features.relics=!0,Oae(),zre(),tce(),ice(),Wae(),Ose(sm),x1(),document.documentElement.classList.add("pret"),iT().catch(()=>{})}ace();Fx(()=>import("./essai-BiA7hv47.js"),[],import.meta.url).then(e=>e.installEssai());export{Q5 as A,z5 as B,Ge as C,xV as D,aI as E,vV as F,$l as G,np as H,cce as I,Kx as J,Bc as K,Qi as L,yc as M,vb as N,Zx as O,h7 as P,lce as Q,vce as R,uo as S,yce as T,pce as U,Mo as V,dce as a,hce as b,rI as c,q1 as d,K as e,bce as f,Ace as g,xce as h,gce as i,ae as j,RG as k,mce as l,uce as m,iI as n,rk as o,fce as p,L2 as q,Mce as r,wce as s,tc as t,sm as u,D as v,u as w,vG as x,Cce as y,N3 as z};
