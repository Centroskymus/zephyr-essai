(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const LD="modulepreload",ED=function(e,t){return new URL(e,t).href},C3={},px=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=ED(f,o),f in C3)return;C3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":LD,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Ku=[];function SD(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function PD(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function ir(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&PD(i.target)?!1:e(i),priority:n};return Ku.push(s),Ku.sort((i,a)=>a.priority-i.priority),()=>{const i=Ku.indexOf(s);i>=0&&Ku.splice(i,1)}}let k3=!1;function TD(){k3||(k3=!0,document.addEventListener("keydown",e=>{for(const t of Ku)if(!(t.section!==null&&!SD(t.section))&&t.handler(e)===!0)return},!0))}function Jo(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Xp(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let El=null,l1=null;const ef=new Map;function mx(e){El=e,ef.clear(),l1=e===null?null:Jo(Xp(`${e}:depart`))}function L3(){return El!==null}function zi(e){if(El===null)return;const t=ef.get(e)??0;ef.set(e,t+1),l1=Jo(Xp(`${El}:${e}:${t}`))}function u1(e){if(El===null)return Math.random;const t=ef.get(e)??0;return ef.set(e,t+1),Jo(Xp(`${El}:${e}:${t}`))}function Ie(){return l1?l1():Math.random()}const s8="zephyr:",i8=new Map;function du(e){try{return localStorage.getItem(s8+e)}catch{return i8.get(e)??null}}function hu(e,t){try{localStorage.setItem(s8+e,t)}catch{i8.set(e,t)}}function M0(e){const t=du(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function f2(e,t){const n=Math.max(0,Math.floor(t));return n<=M0(e)?!1:(hu(`best:${e}`,String(n)),!0)}function a8(e){const t=du(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function DD(){return a8("reussis")}function BD(e){hu("reussis",JSON.stringify(e))}function RD(){return du("reussis")!==null}function FD(){return a8("bandes")}function $D(e){const t=du(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function ID(e,t){hu(`vus:${e}`,JSON.stringify(t))}function qD(){const e=du("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function _D(e){hu("carnet",JSON.stringify(e))}function OD(){const e=du("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function E3(e){hu("jour",JSON.stringify(e))}function UD(e){hu("modeTube",e)}const Sl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Kf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const ND=.2,Ot=3;function c8(e,t){const n=Math.max(0,Ot-Math.max(0,Math.floor(t)));return Math.round(e*n/Ot)}const Vi=Ot;function ic(e,t=Vi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function ac(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function xs(e){return e.length>=Vi}function pu(e){return xs(e)&&e.every(t=>t)}const fe={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Pu=null;const bg=new Set;function d2(e,t=null){if(fe.active)for(const n of bg)n({signal:e,cible:t})}const Uc=new Map;function S3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Sl.includes(n)||o-t<1||Uc.set(n,Kf(o-t))}RD()?S3(DD(),0):S3(FD(),1);function P3(){BD(Object.fromEntries(Uc))}let h2=!1;const H={get active(){return fe.active},get injecting(){return fe.injecting},get level(){return fe.level},meilleur(e){return Uc.get(e)??0},jour(e){h2=e},get duJour(){return h2},get game(){return fe.game},get erreurs(){return fe.erreurs},get ecoule(){return fe.ecoule},get miseGardee(){return fe.outcome!==null&&!fe.ecoule&&fe.erreurs<Ot},get outcome(){return fe.outcome},begin(e,t=1){fe.active=!0,fe.game=e,fe.outcome=null,fe.level=t,fe.chronoBas=!1,fe.erreurs=0,fe.ecoule=!1},setInjecting(e){fe.injecting=e},report(e){fe.outcome=e,fe.active&&Pu?.verdict(e),d2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&fe.active&&!fe.ecoule&&fe.outcome===null&&(fe.erreurs=Math.min(Ot,fe.erreurs+Math.max(1,Math.floor(n))),Pu?.entame(fe.erreurs)),d2(e,t)},ecouter(e){return bg.add(e),()=>bg.delete(e)},end(){const e=fe.outcome===!0;return e&&fe.erreurs===0&&fe.game&&!h2&&fe.level>(Uc.get(fe.game)??0)&&(Uc.set(fe.game,fe.level),P3()),fe.active=!1,fe.injecting=!1,fe.outcome=null,fe.game=null,fe.level=1,fe.erreurs=0,fe.ecoule=!1,e},oublierReussis(){Uc.clear(),P3()},setPresenter(e){Pu=e},showDiamonds(e){fe.active&&Pu?.diamonds(e)},showTime(e){if(!fe.active)return;Pu?.time(e),e<=0&&(fe.ecoule=!0);const t=e<=ND;t!==fe.chronoBas&&(fe.chronoBas=t,d2(t?"chrono-bas":"chrono-repris"))}},l8=["pixele","carte"],QD=5,xg=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),vg=()=>Array.from({length:QD},xg),Hr=new Map,Nc=new Map,ca={pixele:[],carte:[]};let fs=null,ai={n:0,nuls:0},Ki=null;function jn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function T3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function jD(e){if(!Array.isArray(e))return xg();const t=jn(e[0]);if(t===0)return xg();const n=jn(e[2]),o=n>0?T3(e[3]):0;return{joues:t,gagnes:Math.min(t,jn(e[1])),n,somme:o,meilleur:n>0?Math.min(T3(e[4]),o/n):0}}function GD(){const e=qD(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Sl.includes(i)||!Array.isArray(a))continue;const c=jn(a[0]);c!==0&&Hr.set(i,{ramassees:c,gagnees:Math.min(c,jn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Sl.includes(i)||!Array.isArray(a))continue;const c=vg().map((l,f)=>jD(a[f]));c.some(l=>l.joues>0)&&Nc.set(i,c)}const o=e.vol;Array.isArray(o)&&(fs={duree:jn(o[0]),score:jn(o[1]),distance:jn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=jn(r[0]);ai={n:i,nuls:Math.min(i,jn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of l8){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");ca[i]=[...new Set(c)].slice(-600)}}GD();function yc(){_D({reliques:Object.fromEntries([...Hr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Nc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...fs?{vol:[fs.duree,fs.score,fs.distance]}:{},...ai.n>0?{vols:[ai.n,ai.nuls]}:{},reconnus:ca})}const Mt={ramasser(e,t=1){const n=Hr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Hr.set(e,n);let o=null;if(!H.duJour){const r=Nc.get(e)??vg();Nc.set(e,r),o=r[Kf(t)-1]??null,o&&o.joues++}Ki={jeu:e,cumul:o},yc()},clore(e){const t=Ki;if(Ki=null,!t||!e)return;const n=Hr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),yc()},mesurer(e,t){const n=Ki?.jeu===e?Ki.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,yc())},reconnaitre(e,t){Ki?.jeu!==e||ca[e].includes(t)||(ca[e]=[...ca[e],t].slice(-600),yc())},compte(e){return Hr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Nc.get(e)??vg()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Hr.get(e)?.ramassees??0)>0},noterVol(e){fs={duree:jn(e.duree),score:jn(e.score),distance:jn(e.distance)},ai.n++,fs.score===0&&ai.nuls++,yc()},get vols(){return{...ai}},get dernierVol(){return fs},get ramassees(){let e=0;for(const t of Hr.values())e+=t.ramassees;return e},reconnus(e){return ca[e]},oublier(){Hr.clear(),Nc.clear(),fs=null,ai={n:0,nuls:0};for(const e of l8)ca[e]=[];Ki=null,yc()}};function L(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Zo(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function no(e,t=document){return Array.from(t.querySelectorAll(e))}function Ua(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function gx(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function se(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function D3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function zD(e){return Xp(`zephyr:${e}`)}function B3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function p2(e){const t=OD();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:B3(t.meilleur),essais:B3(t.essais)}}let Jr=null;const xi={get actif(){return Jr!==null},armer(e=new Date){Jr=D3(e)},quitter(){Jr=null},commencer(){if(Jr===null)return null;const e=p2(Jr);return E3({...e,essais:e.essais+1}),zD(Jr)},finir(e){if(Jr===null)return!1;const t=p2(Jr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(E3({...t,meilleur:n}),!0)},resultat(e=new Date){return p2(Jr??D3(e))}},VD=.5;function JD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*VD));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function WD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function f1(e,t,n,o=Ie){const r=$D(e),s=JD(t,n,L3()?R3(e):r,o);return L3()&&R3(e).push(n(s)),ID(e,WD(r,n(s))),s}const Mg=new Map;function R3(e){let t=Mg.get(e);return t||Mg.set(e,t=[]),t}function HD(){Mg.clear()}const YD=520,XD=460;function yx(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||YD,d=e.clientHeight||XD,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let u8=null;function aae(e){u8=e}function f8(){return u8}const oo=60,Qc=1e3/oo,F3=5,KD=600,$3=.01,ZD=1e-6;function eB(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function tB(e){const t=eB(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=Qc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<$3*i)return Qc/i;const a=r/Qc,c=Math.round(a);return c>=2&&Math.abs(a-c)<$3*c?Qc*c:r}function Ji(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=KD;)s-=r.shift();const h=tB(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Qc+ZD);g>F3?(g=F3,o=0):o=Math.max(0,o-g*Qc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function nB(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const wg=new Set;let I3=!1;function q3(){for(const e of wg)e()}function bx(e){return wg.add(e),oB(),()=>wg.delete(e)}function oB(){I3||(I3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&q3()}),window.addEventListener("blur",q3))}const De=7,Dt=4,ye=36,cn=0,vi=3,d8=.7,tf={largeur:655,hauteur:323,min:.85,max:1.5},ya={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},xx={reaction:12,allure:.8},Ag={garde:40},tt={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},d1={attente:300,descente:800,lecture:700},st={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},h8=58,vx=460,ln={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},_3={pas:30,devant:40},O3=.35,rB=1.6,sB=6,kh=70,iB=55,aB=1.4,Gd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},p8=6,gn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},oe={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Ht={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Zi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ee={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},Cg=5,cB=1500,lB=2400,uB=1e3,fB=1300,dB=1.2,hB=.82,pB=1200,m8=1200,mB=60,gB=60,yB=8,bB=80,dn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},g8=26,h1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],y8={devant:.55,teinte:.87},We={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},mt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},b8="500",xB=46,vB=.78,x8="0.022em",W="#16160F",Ze="#FBFBF9",MB="#0F6435",Mx="#962F11",wB="#006467",Ri="#9468BF",Fi="#12649A",mu="#008A8E",Na="#44A766",Qa="#BB8D0C",Kp=1.9,Qr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},kr={...Qr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},gu="#AF484D",Mi={large:.9,encre:.25,opacite:.6},Zp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},U3=14.4,AB=240,CB=2700,kg={jusqua:25,ecart:.15,voisins:2},kB=25,an={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},yr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},p1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Yn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},ci={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Te={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},m2={bouffees:3,ecart:6},Xe={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Ut={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},wx=22,Vn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},et="#9A9A90",Ax=360,w0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},LB=1800,EB=2700,jt={dur:Ax,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Ke={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ee={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ct={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Kn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},SB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},PB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Rt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},xn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Gt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Ft={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},mn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},ps={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},de={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},ne={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},pt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},v8={a:360,garde:40},Ct={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},N3={debut:1.85,echelon:.8,fondu:.3},xe={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:N3,cadre:{debut:N3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Pl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},vs={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},TB={irregulier:.45,lent:1.6},Qe={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},A0={bouchee:.35,pouls:.012,poulsMax:1.2},Do={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Oe={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},_e={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Ir={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Lh={braise:.25,fil:3,grainMin:1.5,grainMax:6},it={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Ir.reforme*Ir.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},q={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},nn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},DB=42,Mo={evenements:3,pentes:.4,douceur:11,droit:DB,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},fo={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},jr={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,souffle:70,pas:.12,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},Ms={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},M8={fondu:.4,etiquette:{vient:.25,part:.6,roule:{de:.4,duree:.5}}},wo={avant:2.2,etoilesAvant:4,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:9,max:320,allume:.2,entre:.75,long:.7,defait:.9,tenue:.35,vol:1.9,r:.6,halo:1.6,vif:.55,calme:.4,joints:{etale:2.2,pres:3}},carte:{pose:1.3,etoiles:{pas:14,de:.05,etale:.4,vol:.7},trait:{de:.95,en:.35},fond:{de:.75,en:.55},eclat:{de:1.06,haut:1.17,en:1.3,halo:12,rais:14,force:.55}}}},re={prime:240,parait:1.3,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},depart:{corps:11,ecart:6,garde:5,force:.8},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,fond:.92,bord:.3,bordPris:.95},couleurs:{trait:"#C4D4F0",juste:"#5FC98C",faux:"#E8795A"},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},$e={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function Zf(e,t=Ie){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Wt(e){return Zf(e.slice())}function BB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Ie()*e.length|0]}function Bo(e,t){return e+(Ie()*(t-e+1)|0)}function Zn(e,t){return e+Ie()*(t-e)}const RB=Math.PI*2,w8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],m1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function A8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function C8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return A8();const o=m1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function k8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function FB(e){const t=m1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=m1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=w8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function Cx(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function em(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=w8(r,s);return[i[0]/q.boule,i[1]/q.boule,i[2]/q.boule]}function Lg(e,t,n,o=0){k8(C8(t,n),e,e),o%60===0&&FB(e)}function $B(e,t,n){const o=new Float64Array(9);return k8(C8(t,-n),e,o),o}function Q3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const g2=(()=>{const e=nn.couture.forme,t=1-e,n=[];for(let o=0;o<nn.points;o++){const r=o/nn.points*RB;n.push(m1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function IB(e){return e<.25?0:e<.55?1:2}function qB(e,t){const n=[[],[],[]],o=g2.length;let r=Q3(e,g2[o-1]);for(let s=0;s<o;s++){const i=Q3(e,g2[s]);i[2]>0&&r[2]>0&&n[IB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function ae(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const C0=wo,La=C0.depart.etoiles,tm=1/60,L8=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function E8(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function _B(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function S8(e){return _B(e,e.pas*tm).s-q.profondeur}function kx(e,t=!1){if(e<0)return{verre:1};const n=e*tm,{verre:o,efface:r}=C0.depart;if(t)return{verre:1-L8((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function P8(e){return Math.round(e.fin*997)+31*e.iVrai}function Lx(e,t){const n=ae(12,e,21,t);let o=0;for(let r=0;r<q.paroi.lignes.n;r++){if(r===e)continue;const s=ae(12,r,21,t);(s<n||s===n&&r<e)&&o++}return Math.max(La.allume/2,La.allume+La.entre*(o+(ae(12,e,22,t)-.5)*.6))}function OB(e,t,n,o,r=!1){return r?kx(t,!0).verre:e<0?1:1-L8((e*tm-Lx(n,o))/La.defait)}const T8=Math.max(C0.depart.efface.de+C0.depart.efface.en,C0.depart.verre);function UB(e,t){return La.allume+La.joints.etale*ae(12,e,24,t)}function D8(e,t,n,o,r,s=!1){return s||e<0?"la":n>t?"jamais":e*tm>=UB(n,r)||o<La.joints.pres?"parti":"la"}const j3=1,G3=5;function es(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const NB=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],QB=(e,t)=>(e%t+t)%t;function jB(e,t,n,o){const r=t.length,s=[],i=[],a=(c,l)=>{const f=c<0?n:c>0?o:t;return!!f&&f[QB(l,r)]===1};for(let c=0;c<r;c++)t[c]===1&&NB.forEach(([l,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+l+(d-l)*M,b=M=>f+(h-f)*M;for(let M=0;M<j3;M++){const x=(M+.25+.5*es(e,c,g,M))/j3,A=.06+.05*es(e,c,g,M+7),w=.12+.2*es(e,c,g,M+3),C=y(x)+(c+.5-y(x))*w*2,E=b(x)+(.5-b(x))*w*2;s.push(y(x-A),b(x-A),C,E,y(x+A),b(x+A))}for(let M=0;M<G3;M++){const x=(M+es(e,c,g+30,M))/G3,A=y(x),w=b(x),C=c+.5-A,E=.5-w,k=Math.hypot(C,E)||1,P=(es(e,c,g+40,M)-.5)*1.1,T=Math.cos(P),S=Math.sin(P),F=(C*T-E*S)/k,$=(C*S+E*T)/k,R=.06+.12*es(e,c,g+50,M);i.push(A,w,A+F*R,w+$*R);for(const I of[.4,.7]){const B=A+F*R*I,O=w+$*R*I;for(const U of[-.7,.7]){const J=Math.cos(U),j=Math.sin(U);i.push(B,O,B+(F*J-$*j)*R*.35,O+(F*j+$*J)*R*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const Ex=Math.PI/2,Sx=Math.PI/4,B8=e=>Mo.douceur*Math.abs(e)/Ex;function GB(e){return e.k==="g"?B8(e.a):e.a>0?fo.bosseLong:fo.plongeLong}function R8(e){return(e.a>0?fo.bosse+fo.fond:-8)*Math.PI/180}const zd=12;function F8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*re.droit/Mo.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=B8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=re.relief,a=(t?i.long:GB(s))/zd,c=t?Math.sign(s.a)*i.angle*Math.PI/180:R8(s);for(let l=0;l<zd;l++){const f=c*(Math.sin(Math.PI*(l+1)/zd)-Math.sin(Math.PI*l/zd));n.push({len:a,dth:0,dps:f/a})}}}return n}function zB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:l,dth:f,dps:d}of F8(e,o)){const h=Math.max(1,Math.ceil(l/t)),p=l/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function Px(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return zB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function $8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const VB=()=>[Sx,Ex];function I8(e){const t=VB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function q8(e){const t={k:"p",a:e()<fo.bosses?1:-1};return t.a=R8(t),t}const _8=e=>e()<Mo.pentes?q8(e):I8(e);function JB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function z3(e,t,n){const o=t?.evenements??Mo.evenements,r=i=>t&&i>0?t.droit:Mo.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(_8(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=q8(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=I8(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!$8(Px(s,.5,!0)))return s}return JB(s),s}const Eg=e=>e.k==="g"?`g${Math.round(e.a/Sx)}`:e.a>0?"m":"d";function V3(e){return e.v.map(Eg).join(",")}const Tu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Eh=(e,t)=>e[Math.floor(t()*e.length)];function y2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function J3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const W3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function WB(e,t,n){switch(e){case"miroir":{const o=Tu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>Eg(t.v[s])!==Eg(t.v[s+1]));if(!o.length)return null;const r=Eh(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(y2(t,Math.floor(n()*t.v.length)),t);case"plus":return J3(t,Math.floor(n()*(t.v.length+1)),_8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=Tu(t,"g");if(!o.length)return null;const r=t.v[Eh(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Sx:Ex),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=Tu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=Tu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())y2(t,r);return t}case"deplacee":{const o=Tu(t,"p");if(!o.length||t.v.length<2)return null;const r=Eh(o,n),s=t.v[r];y2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return J3(t,i,s),t}}}const HB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function YB(e,t){const n=new Set([V3(e)]),o=[],r=Zf([...W3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Eh(W3,t),a=WB(i,HB(e),t);if(!a)continue;const c=V3(a);n.has(c)||$8(Px(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const Vd=.05;function XB(e){const t=F8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/Vd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*Vd<=a+f;i++){const p=Math.max(0,i*Vd-a);r[i]=c+d*p,s[i]=l+h*p}a+=f,c+=d*f,l+=h*f}for(;i<o;i++)r[i]=c,s[i]=l;return{caps:r,pentes:s,ds:Vd,longueur:n}}function O8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function Sg(e,t){return O8(e.caps,e.ds,t)}function g1(e,t){return O8(e.pentes,e.ds,t)}const U8=Math.PI/180,b2=.05;function KB(e,t){return g1(e,t)-fo.fond*U8}function ZB(e,t){const n=q.vitesse,o=fo.allureFond*n,r=fo.gravite*Math.sin(fo.fond*U8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=fo.plancher*n,a=fo.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function eR(e,t,n){const o=t-q.profondeur,r=Math.max(2,Math.ceil(o/b2)+2),s=new Float64Array(r);let i=0,a=q.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+ZB(a,KB(e,f+q.profondeur-q.entree))*n);for(;c+1<r&&(c+1)*b2<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:b2,pas:l}}function Tl(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const _=1/60,y1=Math.PI*2,ms=(e,t)=>(e%t+t)%t,nm=(e,t,n)=>Math.max(t,Math.min(n,e));function tR(e=q.vitesse){const t=e/q.longueur;return q.rotation*q.cases/t*q.marge}function H3(e,t=!1,n=0,o=null){const r=o?z3(e,Mo.retenir,o):z3(e),s=YB(r,e).map(h=>h.chemin),i=Zf([r,...s],e),a=XB(r),c=q.entree+a.longueur,l=eR(a,c,_);let f=q.sansTrou;for(let h=Math.round(n/_);h>0;h--)f+=Tl(l,f-q.sansTrou)*_;const d={avance:0,vitesse:q.vitesse,tour:0,vitesseTour:0,roulis:0,balle:A8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,eclat:-1,jointsAvant:1/0,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(N8(d)),ed(d),d}function Lr(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function bc(e,t,n){const o=Lr(e,t);return!!o&&o.trous[ms(Math.floor(n),q.cases)]===1}function N8(e){return ms(-Math.PI/2+e.roulis-e.tour,y1)/(y1/q.cases)}function Q8(e){return(e.avance+q.profondeur)/q.longueur}function j8(e){return e.avance+q.profondeur-q.entree}function nR(e,t){const n=q.densite,o=iR(n),r=sR(n),s=lR(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<q.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<q.parts.epars+q.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=Y3(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max(q.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:Y3(e,l)*f});const d=rR(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const oR=.7;function rR(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function sR(e){return(.08+.22*e)*q.epars}function iR(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function aR(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||cR(n))return;const o=q.cases,r=Math.floor(o/2),s=1+q.ecart,i=Math.round(e.sure),a=ms(i-t+r,o)-r,c=ms(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function Y3(e,t){const n=e.ouvertes[0],o=q.cases,r=Math.floor(o/2),s=n?ms(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function cR(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function lR(e){return nm(Math.round(1.6-1.2*(e-.5)),0,3)}function uR(e,t){const n=q.cases,o=new Uint8Array(n),r=t*q.longueur;if(e.sansTrous||r<Math.max(q.entree,e.sansTrou)||r>e.fin-Mo.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=Tl(e.allure,r-q.profondeur),i=tR(s);e.motifs.length||nR(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<q.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=q.immobile-q.prevenance&&aR(e,l.c);const f=a.motif.type==="epars"?i*oR:i;if(e.sure+=nm(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=ms(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=q.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[ms(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=ms(c+b,n);e.ouvertes.some(x=>x.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=q.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function G8(e,t){const n=Lr(e,t);n&&(n.givre=jB(t,n.trous,Lr(e,t-1)?.trous??null,Lr(e,t+1)?.trous??null))}function ed(e){const t=q.longueur;for(;e.suivante*t<e.avance+q.loin+t;)e.rangees.push(uR(e,e.suivante)),e.suivante++,G8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+q.proche;)e.rangees.shift(),e.base++}function fR(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),om(t,e.avance)}function Tx(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function om(e,t){t>e.avance&&(e.avance=t,ed(e))}function dR(e,t=q.roulis){return Math.max(-.5,Math.min(q.roulisMax,e*t))}const br=1-q.boule,hR=Math.round(Ir.duree/_),pR=e=>{const t=nm(e,0,1);return t*t*(3-2*t)};function mR(e,t){const n=-Math.PI/2+t*_;e.elan={x:br*Math.cos(n),y:br*Math.sin(n),vx:t*br*Math.sin(n),vy:-t*br*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function Pg(e){const t=Ir,n=pR((e.pas*_-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-br-e.y)*n}}function gR(e,t){const n=Ir;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<br)return;const r=e.x/o,s=e.y/o;e.x=r*br,e.y=s*br;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const yR=.03;function bR(e,t){const n=Pg(t),o=Math.max(1,Math.round(_/Ir.pas));for(let i=0;i<o;i++)gR(t,_/o);t.pas++;const r=Pg(t),s=Math.hypot(r.x,r.y);if(e.roulis=ms(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,y1)-Math.PI,s>br-yR){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/_;t.w=em(e.vitesse,-i,e.roulis)}t.pas>=hR&&(e.elan=null,e.roulis=0)}function xR(e){if(!e.elan)return br;const t=Pg(e.elan);return Math.hypot(t.x,t.y)}function z8(e){return e.elan?e.elan.w:em(e.vitesse,e.vitesseTour,e.roulis)}function vR(e,t){t.pas++,e.avance=Math.max(e.avance,S8(t)),ed(e),e.vitesse=t.v0;const n=1-Math.exp(-_/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*_,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,Lg(e.balle,em(t.v0,e.vitesseTour,e.roulis),_,e.age),e.sortie++,e.eclat<0?V8(e):e.eclat++}function V8(e){e.eclat=0,e.jointsAvant=Math.ceil((e.avance+q.loin)/q.longueur)}function MR(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-wo.avant-q.profondeur;const o=Math.round(t/_);for(let r=0;r<o;r++)n-=Tl(e.allure,n)*_;Tx(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.eclat=-1,e.jointsAvant=1/0,e.age=Math.max(e.age,Math.round(n/q.vitesse/_)),om(e,n),e.vitesse=Tl(e.allure,e.avance)}function wR(e){if(e.sortie>=0)return;const t=Math.max(e.fin-wo.avant,e.avance+q.profondeur);e.arret??=E8(t,Tl(e.allure,t-q.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,S8(e.arret)),ed(e),e.eclat<0&&(e.jointsAvant=-1/0),e.eclat=Math.max(e.eclat,Math.round(wo.etoilesAvant/_))}const X3=Math.ceil(q.grace*q.vitesse*fo.plafond*_/q.longueur)+2;function AR(e,t){for(let n=t-1;n<=t+X3;n++)Lr(e,n)?.trous.fill(0);for(let n=t-2;n<=t+X3+1;n++)G8(e,n)}function CR(e,t){const n=nm(t,-1,1);if(e.age++,e.arret){vR(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?Ms.arret:Ms.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-_/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=Tl(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*_,ed(e),e.eclat>=0?e.eclat++:!e.elan&&e.avance+q.profondeur+e.vitesse*wo.etoilesAvant>=e.fin-wo.avant&&V8(e),!e.elan&&e.avance+q.profondeur>=e.fin-wo.avant){e.arret=E8(e.avance+q.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*q.rotation*y1,i=1-Math.exp(-_/q.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*_,r?(Lg(e.balle,r.w,_,e.age),bR(e,r)):(e.roulis+=(dR(e.vitesseTour)-e.roulis)*(1-Math.exp(-_/.15)),Lg(e.balle,em(e.vitesse,e.vitesseTour,e.roulis),_,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=Q8(e),c=Math.floor(a),l=a-c,f=N8(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=q.peur;y++)if(bc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-_/.12)),e.elan)return;if(e.chute>=0){++e.chute>=q.chute&&(AR(e,c),e.chute=-1,e.grace=q.grace);return}if(e.grace>0||!bc(e,c,d))return;const m=q.tolerance;h<m&&!bc(e,c,d-1)||h>1-m&&!bc(e,c,d+1)||l<m&&!bc(e,c-1,d)||l>1-m&&!bc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=q.eclair,e.grace=q.graceImmortel):e.chute=0)}function Dx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:b1(Oe.fils.bleue),rouge:b1(Oe.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function b1(e){return Math.round(e*ne.montee/_)}const x1=b1(1)-1;function J8(e){return Math.min(x1,b1(e))}function kR(e){const t=Oe.eclats,n=[];for(let o=0;o<t.n;o++)n.push(J8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function LR(e,t,n,o,r){const s=Oe.bandeau,i=[],a=c=>{i.push({c,t:J8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function W8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const ER=["tn","dl","sv"];function Bx(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function v1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-v8.garde*oo}function Rx(e){return Bx(e)||v1(e)}function SR(e,t){const n=ER.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function PR(e,t=!1){const[n,o]=t?[Gd.premierMin,Gd.premierMax]:[Gd.ecartMin,Gd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function td(e,t,n=Ie){zi("evenement");const o=SR(t,n),r=PR(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const nd="(hover: none) and (pointer: coarse)";let x2=null;function yu(){return x2===null&&(x2=typeof matchMedia=="function"&&matchMedia(nd).matches),x2}function Tg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(tf.max,Math.max(tf.min,n)):1}function H8(e){return yu()?d8*Tg(e,tf.largeur):1}function TR(e,t){return yu()?d8*Tg(e,tf.largeur)*Tg(t,tf.hauteur):1}function DR(){return yu()?fB:uB}function BR(e){return yu()?1+2*e/vi:1}const po=3,Fx=4,u=Y8();function Y8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:po,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:pB,motesRejetees:[],ondes:[],braise:null,braiseTimer:cB,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:v8.a*oo,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:Dx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return td(e,null),e}function rm(){u.birdX=u.width/3,u.birdY=u.height*.5}function RR(){const{width:e,height:t}=u;Object.assign(u,Y8()),u.width=e,u.height=t,rm(),u.currentSpeed=u.targetSpeed=2.4*H8(e)}function V(e,t,n){return e<t?t:e>n?n:e}function M1(e,t,n,o,r,s,i){const a=V(e,o,o+s),c=V(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function Dg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function $x(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ye)/2:e.x}function Ix(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function X8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function Ea(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ye;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function Rs(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ye,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,cn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-cn]}),s}function od(e,t){return Rs(e,t).map(n=>n.rect)}function K8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const Z8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function nf(){return u.flightFrames/oo}function eC(e){return u.flightFrames>=Z8[e]*oo}const w1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},cae=Math.max(...Object.values(Z8),...w1.paliers.map(e=>e.a+w1.montee))*oo;function FR(e){let t=1;for(const n of w1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/w1.montee);t+=(n.vitesse-t)*o}return t}const So=e=>e*Math.PI/180,Bg=[[So(-60),0,So(60)],[0,So(120),So(240)],[So(90),So(180),So(270)],[0,So(75),So(165)],[0,So(100),So(195)]],$R=Math.PI*(3-Math.sqrt(5)),IR=7,K3=4;function A1(e){const t=u.fuseTurn++,n=Bg[t%Bg.length],o=t%IR*$R,r=eC(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%K3===K3-1}}function Rg(e){return e.dirs??Bg[0]}function qR(e,t){const n=t-e;return Math.abs(n)<w0.seuil?t:e+n*(n<0?w0.entree:w0.sortie)}function Z3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const _R=1.4;function OR(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-_R*Math.max(-1,Math.min(1,n)),ouv:Math.min(Z3(e%197),Z3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function UR(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const sm=.4;function e5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function NR(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(Cg-2));return ci.premier+(ci.plafond-ci.premier)*t}function t5(e,t,n){const o=NR(n),r=o>=e?ci.montee:ci.retour;return(e+(o-e)*(r<=0?1:e5(t/r)))*(1-e5((t-ci.tenue)/ci.effacement))}function QR(){return u.mult!==u.traineeMult?(u.traineeDe=t5(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,t5(u.traineeDe,u.traineeAge,u.traineeMult)}const tC=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),jR=tC(et),GR=tC(Ri);function zR(e){return e<=0?et:`rgb(${qx(e).join(",")})`}function qx(e){const t=Math.max(0,Math.min(1,e));return jR.map((n,o)=>Math.round(n+((GR[o]??n)-n)*t))}function nC(e,t){return`rgba(${qx(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function oC(e,t){return e*(1+(ci.encre/sm-1)*Math.max(0,Math.min(1,t)))}function VR(e=0){return[-11,.75*e]}const JR={haut:[-3,-10],bas:[-3,10]};function im(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function WR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function rd(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ze,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ze,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function HR(e){e.strokeStyle=Ze,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const rC=800,YR=1.3,XR=8,KR=46,sC=54,iC=36;function n5(e){const t=V(e,0,1);return t*t*(3-2*t)}function v2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function te(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function ZR(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=ee.dur-u.bouT-ee.ondeImplo,t=n5(e/ee.vitIn),n=n5((u.bouT-(ee.endWin-ee.vitOut))/ee.vitOut);return 1+(ee.vit-1)*t*n}function _x(e,t){u.bouChocs.push({an:e,t:0,f:V(t,0,1)}),u.bouChocs.length>XR&&u.bouChocs.shift()}function eF(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=v2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=v2(e,i+l),h=v2(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function k0(e,t,n,o,r,s,i){u.bouParts.length>=rC||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function of(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);k0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;k0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;k0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function o5(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;k0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function tF(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ee.r*(1+Math.random()*.15);k0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function aC(){return ee.dur-u.bouT}function cC(){const e=aC(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return V(.5+.5*t,0,1)}function Ox(){const e=aC(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ee.penteMin+(ee.penteMax-ee.penteMin)*V(.5+.5*t,0,1)}function nF(){if(u.bouOnde>=0&&u.bouOnde<ee.ondeImplo)return;const e=cC(),t=V((u.bouVit-1)/(ee.vit-1),0,1),n=ee.pluie*YR*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=Ox(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=rC)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function oF(){const e=u.currentSpeed*u.slowMul,t=Ox();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function Ux(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=ee.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:ee.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:sC})}}function rF(){return u.bouTroph.filter(e=>!e.lache)}function Nx(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=sC}}function sF(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function iF(){const e=ZR();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(tF(),nF()),oF(),sF();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<KR);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>ee.ondeImplo+ee.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>iC&&(u.bouPop=-1)}function aF(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const cF=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Dl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function wi(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Qx=e=>Math.max(0,Math.min(1,e)),C1=(e,t)=>(e%t+t)%t,k1=[228,233,246],lF=[174,185,224],uF=[185,166,204],ws=375,fF=[.05,.15],Fg={retard:30,duree:300},ja={alea:Jo(Ft.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function dF(e){return wi((e-.3)/.6)}function sd(){return ja.presence*Ft.charge}function hF(e,t){return e<0?0:e<t.monte?wi((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Sh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*hF(e.age-o.d,o));return n}function am(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function r5(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),am(e)}function pF(e,t){const n=ws*.27,o=ws*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const x=e()<.5?-1:1,A=(l?25:45)+e()*(l?40:110);s(h,p,m+x*(.45+e()*.6),l+1,A,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function mF(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:ws*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=pF(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Ft.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return am(s)}function gF(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:ws*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return am(o)}function yF(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Ft.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return am({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:ws*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function bF(e,t,n,o=!1){const r=ja;r.presence=dF(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<Fg.retard+Fg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=te(),c=i(),l=i(),f=i();if(!o&&c<Ft.lointains/3600*s){const d=gF(i,t,n);r.eclairs.push(a?r5(d):d)}if(!o&&r.calme>Ft.ecart&&l<Ft.eclairs/3600*s*s*1.6){const d=mF(i,t,f<Ft.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(r5(d));else{r.eclairs.push(d);const h=Math.round(Ft.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(yF(i,d,t))}}}function xF(){let e=0;for(const t of ja.traits){const n=(t-Fg.retard)/60;n>0&&(e+=.6*wi(n/.8)*(1-wi((n-1.5)/3.5)))}return Ft.pluie*(.8*ja.presence+Math.min(1,e))}function vF(){return ja.eclairs.length>0}function MF(e,t){const n=[];if(e<=0)return n;for(const o of ja.eclairs){const r=Sh(o)*Ft.force*e;if(r<.002)continue;const s=o.x+o.dx*t*wi(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function wF(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const jx=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function AF(e){return 1-jx.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const jc=3;function CF(e,t,n){const o=Jo(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(ws/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Qx(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=C1(h,r),x=C1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function M2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([CF(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return Qx((l/i-.5)*2.4+.5)}}function kF(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=ws*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=wi(a)*Math.min(1,.45+.75*r),l=1-wi((i-o)/120),f=wi(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function LF(e){return{corps:M2(e.graine,e.periode,260,5),detail:M2(e.graine+7,e.periode,70,4),bord:M2(e.graine+13,e.periode,340,3)}}let Jd=null,s5=!1;function EF(){if(Jd||s5)return Jd;const e=[];for(const t of jx){const n=Math.ceil(ws*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/jc),r=Math.ceil(n/jc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return s5=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=LF(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=kF(t,f,h*jc,d*jc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return Jd=e,Jd}let xc=null;function lC(e,t){if(xc&&xc.W===e&&xc.H===t)return xc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/jc),a.height=Math.ceil(t/jc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(xc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},xc)}function uC(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function fC(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let i5=[];function SF(e,t,n){const o=Dl(n),r=i5[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),hC(i,t.width,t.height,n),i5[e]={cle:o,toile:s},s):null}let a5=null,Du=null,Wd=0;const PF=.5/255;function $g(e,t,n,o,r,s){if(!o.length)return;const i=lC(t,n);if(i){if(a5!==o){a5=o,Du=null,Wd=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?uF:lF;Wd=Math.min(1,Wd+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);Du=uC(Du,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,Dl(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Du&&Wd*s>=PF&&fC(e,i.c,t,n,Du,s)}}function TF(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),dC(e,t,n,o,r,s,i,a)}function dC(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-C1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function hC(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Dl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function DF(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=EF(),l=lC(t,n);if(!c||!l)return;const f=n/ws,d=-(1-ja.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,C=y.r*f;h=uC(h,{x0:M-C,y0:w-C,x1:M+C,y1:w+C});const E=p.createRadialGradient(M,w,0,M,w,C);for(let k=0;k<=6;k++)E.addColorStop(k/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-k/6,1.6))})`);p.fillStyle=E,p.fillRect(M-C,w-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),jx.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=SF(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-C1(A,x);E<t;E+=x)e.drawImage(w,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,dC(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),TF(l.bx,t,n,M.clair,x,M.haut*f,A,d);const C=l.bx;C.globalCompositeOperation="source-in",C.drawImage(l.a,0,0),hC(C,l.b.width,l.b.height,k1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&fC(e,l.d,t,n,h)}function BF(e){const t=Sh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Sh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Sh(e,n=>!!n.premier)+3*t),avance:e.age<0?Qx((e.age+5)/5):1}}const pC=[[9,.05],[4,.13],[1.5,.9]];function mC(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of pC)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Dl(r,0)),d.addColorStop(1,Dl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let c5=new WeakMap;function l5(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=pC[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),mC(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function gC(e,t,n,o,r,s,i){const a=Math.min(1,Ft.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=BF(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?cF(k1,r,.25):k1;if(e.save(),e.translate(f.x-(s-f.defile0)*fF[o],0),e.scale(n,n),d.avance<1||!(l>0)){const b=m.y0+(m.y1-m.y0)*d.avance;mC(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=l*n,M=`${Dl(y)}|${b}|${g}`;let x=c5.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:l5(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:l5(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},c5.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,C]of[[x.branches,p],[x.tronc,h]])!w||C<.01||(e.globalAlpha=C,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const L1={actif:!1};function yC(){return L1.actif&&u.lives<=1}const Bu=.17,w2=.43,Qs=.83,L0=e=>Math.max(0,Math.min(1,e)),xt=e=>{const t=L0(e);return t*t*(3-2*t)},u5=e=>{const t=L0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function RF(e){const t=xt(e/Bu),n=L0((e-Bu)/(Qs-Bu)),o=.8*xt((e-Bu)/(w2-Bu))+.2*xt((e-Qs)/((1-Qs)*.7)),r=1-xt((e-Qs)/((1-Qs)*.6)),s=L0((e-w2)/(Qs-w2)),i=L0((e-Qs)/(1-Qs)),c=-.3*t*(1-u5(n*3))+3*Math.PI*u5(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function Gx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function FF(e,t,n,o,r,s){if(r<=0||r>=1||te())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*xt(r);e.save(),e.strokeStyle=et,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const G=yr,Ro=26,Jt=Ro,ds=G.detache+G.elan,Gc=G.hisse+G.coups*G.coup,$i=Gc+G.pose,bC=$i+G.formation,er=bC+G.tient,xC=er+G.retrait,cl=xC,la=cl+G.fane,li={mue:$i,mueFin:bC,lache:er,retraitFin:xC,vol:er+G.reprise,feuille:la,fin:la+G.feuille},$F=(()=>{const e=Array.from({length:G.coups},(o,r)=>r===0?.55:r===G.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),be=(e,t)=>e[t];function IF(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function vC(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*G.vaEtVient*n;return{dx:G.balance*Math.sin(r)*o,dy:G.chute*Math.pow(n,1.3),rot:G.incline*Math.cos(r)*o,a:n<.5?1:1-xt((n-.5)/.5),u:n}}const qF=e=>xt((e-$i)/G.efface);function _F(e){return e<er||e>=li.vol?0:-3*Math.sin(Math.PI*(e-er)/G.reprise)}function f5(e,t,n,o,r,s){return{t:G.detache-1,e:s/G.cadreRef,x0:e,y0:t,large0:n,xBille:V(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Jt),qy:new Float32Array(Jt),qxAvant:new Float32Array(Jt),qyAvant:new Float32Array(Jt),nee:!1,chute:null,glisse:0}}function MC(e,t){const n=G.queue*e,o=G.masse*G.pesanteur*e,r=o/G.raideur,s=t/2-n-G.pointe-o/G.raideurQueue-r;return{L:n,poids:o,bas0:t-G.tenue*e,haut:s}}function OF(e,t,n,o){const{poids:r,bas0:s,haut:i}=MC(e.e,o),a=r/G.raideur,c=C=>{const E=$F[C];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<G.hisse)return{x:e.xBille,y:s,k:G.raideur,ecrase:0,effort:0};if(t>=Gc){const C=t>=cl?i+G.descend*xt((t-cl)/G.fane):i;return{x:n/3,y:C,k:G.raideur,ecrase:0,effort:0}}const l=Math.min(G.coups-1,Math.floor((t-G.hisse)/G.coup)),f=(t-G.hisse-l*G.coup)/G.coup,d=c(l),h=c(l+1),p=C=>C>0&&C<G.coups?G.cede*e.e:0,m=d.y+p(l),g=G.creux*e.e,y=h.y-G.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=xt(f/.2),b=m+g*A,M=d.x,x=G.raideur*.85;else if(f<.74){const C=(f-.2)/.54;w=Math.sin(Math.PI*C),A=1-xt(C/.3);const E=xt(C);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=G.raideur*1.5}else b=y+(h.y+p(l+1)-y)*xt((f-.74)/.26),M=h.x,x=G.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function UF(e,t,n,o){const{L:r,poids:s}=MC(e.e,n),i=t>=G.accroche&&t<er;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-G.freinCoeur*e.vx,f=o.k*(o.y-e.y)-G.freinCoeur*e.vy;if(i&&t<$i){const d=e.bx-(e.x-Math.sin(e.rot)*G.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*G.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,G.raideurQueue*(p-r)+G.freinQueue*y):0;l+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/G.masse*.25)*G.freinBalance,e.bvy=(e.bvy+(-(b*g)/G.masse+G.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function NF(e,t){return e<G.arret?t*xt((e-ds)/(G.arret-ds)):e<er?t-7:Math.max(.01,(t-7)*(1-xt((e-er)/G.retrait)))}function QF(e,t,n,o,r,s){if(t<G.accroche||t>=er)return null;if(t<$i){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*xt((t-$i)/G.formation)]}function jF(e,t,n,o,r,s){if(t<ds)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=G.queue*e.e,d=NF(t,f)/(Jt-1),h=QF(e,t,n,o,r,s);for(let p=1;p<Jt;p++){const m=(be(i,p)-be(c,p))*.985,g=(be(a,p)-be(l,p))*.985;c[p]=be(i,p),l[p]=be(a,p),i[p]=be(i,p)+m,a[p]=be(a,p)+g+.12}if(t>=G.arret-4&&t<G.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Jt-7;g<Jt;g++){const y=(g-(Jt-8))/7;i[g]=be(i,g)+V((p-be(i,g))*.05,-3,3)*y,a[g]=be(a,g)+V((m-be(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Jt-1]=h[0],a[Jt-1]=h[1];else for(let p=1;p<Jt-1;p++)i[p]=be(i,p)+(be(i,p-1)+be(i,p+1)-2*be(i,p))*.3,a[p]=be(a,p)+(be(a,p-1)+be(a,p+1)-2*be(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Jt-1;m++){const g=be(i,m+1)-be(i,m),y=be(a,m+1)-be(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===Jt-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=be(i,m)+g*w*M,a[m]=be(a,m)+y*w*M,i[m+1]=be(i,m+1)-g*w*x,a[m+1]=be(a,m+1)-y*w*x}if(!(t<er))for(let p=1;p<Jt;p++){const m=be(i,p)-be(i,p-1),g=be(a,p)-be(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=be(i,p-1)+m/y*d,a[p]=be(a,p-1)+g/y*d)}}function d5(e,t,n){const o=V((t-ds)/(G.arret-ds),0,1),r=n-G.tenue*e.e;return IF([e.x0,e.y0-6*G.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function wC(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===G.accroche&&(e.bx=be(e.qx,Jt-1),e.by=be(e.qy,Jt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<ds){const g=xt((o-G.detache)/G.elan);e.y=e.y0-6*G.gonfle*g,e.largeur=e.large0*(1+G.gonfle*g)}else if(o<G.arret-6){const[g,y]=d5(e,o,n),[b,M]=d5(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=V(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+G.gonfle);e.largeur=x+(G.largeur-x)*xt((o-ds)/(G.arret-ds))}else if(o<la){const g=OF(e,o,t,n);r=g.ecrase,s=g.effort,UF(e,o,n,g),e.largeur=G.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=vC(o-la,G.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=G.masse*G.pesanteur*e.e,c=o>=G.accroche&&o<er,l=c?V((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=xt((o-cl)/G.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=cl&&o<la&&(e.largeur=G.largeur*(1-.12*f));const d=V((o-G.hisse)/(Gc-G.hisse),0,1)*G.coute;if(o<cl?e.terni=d:o<la?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=G.arret-6&&o<la){const g=-Math.atan2(be(e.qx,4)-be(e.qx,0),Math.max(1,be(e.qy,4)-be(e.qy,0)))*.7;e.vise+=(V(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+G.penche*f;const h=o>=Gc?xt((o-Gc)/($i-Gc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/G.largeur;jF(e,o,t,n,e.x-Math.sin(e.rot)*G.pointe*e.sy*p,e.y+Math.cos(e.rot)*G.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=ds&&e.y>=G.largeur*.75&&(e.relais=o)}function GF(e,t,n){return e.t<$i?[e.vuX,e.vuY]:[t/3,n/2+_F(e.t)]}const gt=yr;function Ig(e,t,n){return Math.max(t,Math.min(n,e))}function qg(e){const t=Ig(e,0,1);return t*t*(3-2*t)}function h5(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const zF=gt.dessous-gt.detache-gt.elan;function A2(e,t,n,o){const r=Ig((e-gt.elan)/zF,0,1),s=r*r,i=[0,-6*gt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=h5(i,a,c,l,s),[h,p]=h5(i,a,c,l,Math.max(0,s-.03)),m=Ig(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+gt.gonfle+(o-1-gt.gonfle)*qg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function VF(e,t,n,o){if(e<gt.elan){const m=qg(e/gt.elan),g=1+gt.gonfle*m;return{dx:0,dy:-6*gt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=gt.flanche-gt.detache;if(e<r)return A2(e,t,n,o);const s=A2(r,t,n,o),i=A2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=gt.tombeDernier-gt.detache,l=Math.min(e,c)-r,f=qg(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+gt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=vC(e-c,gt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function JF(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/gt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function WF(e,t){if(te())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=f5(u.width-30,-20,gt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+gt.sous-c,bas:i.bottom,porte:gt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=f5(a-i.left,c-i.top,s.width,t,u.width,u.height))}let $c=null;function HF(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function AC(e){return e.dernier?VF(e.age,e.cx,e.cy,e.porte):JF(e)}function CC(){const e=u.sauveur,t=e?AC(e):null;if(!e||!t){$c?.remove(),$c=null;return}$c??=HF(),$c.style.height=`${e.bas}px`;const n=$c.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function YF(){const e=u.sauveur;e&&(e.age++,AC(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||wC(t,u.width,u.height),t.t>li.feuille&&(t.glisse+=p1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=li.fin&&(u.porteur=null)),($c||u.sauveur)&&CC()}function XF(){u.sauveur=null,u.porteur=null,CC()}const rf=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],p5=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function KF(e){let t=p5[0]?.parts??{};for(const n of p5)e>=n.a&&(t=n.parts);return t}function ZF(e,t){const n=rf.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of rf){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function m5(e,t){const n=rf.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of rf){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const C2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",g5=e=>e==="porte"||e==="serie";function cm(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function kC(e){return Math.max(0,e-Dt)/2}function e$(e,t){return Math.max(0,e)*vi*xx.allure+kC(t)}function t$(e,t){return Math.max(0,e-kC(t))/(vi*xx.allure)}function n$(e){return e==="haut"?"bas":"haut"}function _g(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function o$(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<tt.apres||n)return!1;u.dernierFendu=!0;const o=Ie()<.5?"haut":"bas",r=t===1?Zn(tt.distMin,tt.distMax):Zn(tt.foncerMin,tt.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function r$(e,t){if(e.x-t.dist<=u.birdX+Dt+tt.gardeFonce)return!1;const n=e.x-t.dist-tt.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ye;if(o.x<e.x&&o.x+r>n)return!1}return!0}function s$(e,t){const n=e.x+(e.w??ye),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-tt.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=t$(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Dt-c*cm())}return r}function y5(e,t){return t.sens===-1&&!r$(e,t)&&(t.sens=1,t.dist=Zn(tt.distMin,tt.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,s$(e,t)),t.dist>=tt.reculMin)}function i$(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-_g(t.t/tt.recul))*t.dist}function b5(e){return e.x>u.birdX+Dt+tt.garde}function x5(){return!u.injecting&&u.tnPhase==="none"}function a$(e,t){const n=e.w??ye,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<tt.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:tt.eclatVie})}}function c$(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ye,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=n$(t.cote),t.etat="fini",a$(e,t.cote)}function l$(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ye,r=n.sens===-1?tt.declicFonce:tt.declic;if(t.x+o/2>u.width*r)continue;x5()&&b5(t)&&y5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<tt.presage)continue;x5()&&b5(t)&&y5(t,n)?c$(t,n,e):n.etat="fini"}else{const o=_g(n.t/tt.recul);n.t=Math.min(tt.recul,n.t+u.slowMul),t.x+=(_g(n.t/tt.recul)-o)*n.dist*(n.sens??1),n.t>=tt.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const Og=["dot","square","diamond","bar"];function LC(e,t){const n=Og[Ie()*Og.length|0];if(n==="bar"){const o=Zn(22,50),r=Zn(8,16);return Ie()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function u$(e=!1){const t=8+Math.min(8,u.progress*.015)+Ie()*12,n=22,o=LC(n+Ie()*(u.height-2*n),t);h$(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function f$(e,t){const{width:n,height:o}=u,r=cm();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ye)<=u.birdX-Dt)continue;const y=i$(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+Dt))/r,c=s?Math.max(0,i+(s.w??ye)-(u.birdX-Dt))/r:0,l=a-Math.max(xx.reaction,c),f=s?s.cy??o/2:u.birdY,d=e$(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=V(f,t,o-t);return[m,m]}function Ug(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function EC(e){return!e.dead&&!e.bouncy&&Og.includes(e.t)}function d$(e,t,n){const o=Ag.garde;return n>e.x-o&&t<e.x+(e.w??ye)+o}function h$(e,t){const[n,o,r,s]=Ea(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!d$(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Dt,g+y/2+i+Dt])}const c=nf()<kg.jusqua?p$():[];if(!a.length&&!c.length)return;const l=u.height,f=kg.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=Ug(d,t,l-t,[...a,...h])??Ug(d,t,l-t,a);p!==null&&(e.y=p)}function p$(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<kg.voisins;t--){const n=u.obs[t];!n||!EC(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function Ng(e,t){const[n,o]=f$(e,t),r=Ie(),s=u.width,i=u.obs.filter(l=>{if(!EC(l))return!1;const[f,,d]=Ea(l);return d>s-Ag.garde&&f<s+ye+Ag.garde}),a=i.map(l=>{const[,f,,d]=Ea(l);return[f-e-Dt,d+e+Dt]}),c=Ug(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=Ea(l);if(d<=c-e-Dt||f>=c+e+Dt)continue;const h=c-e-Dt-d,p=c+e+Dt-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function m$(e=null){const t=V(u.currentGap+(Ie()-.5)*20,60,180),o=Ng(t/2,t/2+8),r={t:"couloir",x:u.width,w:ye,cy:o,gap:t},s=o$(r,e);return u.obs.push(r),s}function g$(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=Zn(50,100),m=h/2+20,g=f===null?Ng(h/2,m+o):V(f+(Ie()<.5?-1:1)*Zn(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:ye,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=AB,u.serieCD=CB;return}let r=130-Math.min(70,u.progress*.05)-Ie()*55;r=V(r,40,130);const i=r/2+20,a=Ng(r/2,i+o);u.obs.push({t:"gate",x:t,w:ye,cy:a,gap:r,half:i,scored:!1,flash:0})}const SC=2;function PC(){const e=V(TC(40),50,110),t=Math.max(40,e-60);return Zn(t,e)}function TC(e){return(u.width-(u.birdX+e))/cm()-SC}function v5(e,t){return Math.max(1,Math.min(Zn(45,90),DC(e,t)))}function DC(e,t){const n=cm()+Math.max(0,-t);return(e-(u.birdX+40))/n-SC}function BC(e){const t=Math.max(1,DC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function RC(e,t){const n=e+Ie()*(u.height-2*e);return t?t.hauteur(n,e):n}function Ph(e="simple",t){const{dirs:o}=A1("bomb");u.obs.push({t:"bomb",x:u.width,y:RC(22,t),life:0,fuse:t?t.meche():PC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Th(e="simple",t){const{dirs:o}=A1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:RC(30,t),life:0,fuse:t?t.meche():PC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function M5(e=!1){u.obs.push({t:"heart",x:u.width,y:22+Ie()*(u.height-44),s:e?U3*an.taille:U3,...e?{rare:!0,battu:0}:{}})}function y$(){const e=ye+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const k2=.02,b$=.03*an.part;function x$(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=nf()+kB),nf()<u.coeurApres}function v$(){zi("decor");const e=Ie(),t=x$();if(e<k2)return u.lives<po&&!t?M5():u.lives===po&&e<b$&&eC("coeurRare")?M5(!0):C5(A5(e/k2));C5(A5(FC(e,k2,1)))}function FC(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const w5=3;function A5(e){const t=KF(nf()),n=m5(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return C2(n)&&u.mursDus.length<w5&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=g5(n)&&!r(n)?n:null,l}const s=l=>C2(l)&&u.couloirCD>0||g5(l)&&u.porteCD>0||r(l);if(!s(n))return n;C2(n)?u.mursDus.length<w5&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of rf)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=ZF(n,t);return m5(FC(e,a,c),i)}function C5(e){switch(e){case"flottant":case"retour":return u$(e==="retour");case"porte":case"serie":return g$(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=m$(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return Ph("simple");case"gigogne":return Ph("gigogne");case"muette":return Ph("muette");case"carree":return Th("simple");case"carreeGigogne":return Th("gigogne");case"carreeMuette":return Th("muette")}}function M$(e){const{tn:t}=u;if(!t)return;zi("afflux");const n=26,o=n+Ie()*(u.height-2*n),r=LC(o,e*Zn(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Ie()<.5?-1:1)*Zn(.42,.84),c=Math.atan2(i,s)+a,l=Zn(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function Qg(e){return e.trem!==void 0}function zx(e,t=Qr){const n=Qg(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function $C(e,t=Qr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Dh(e,t=Qa,n=Qr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(et.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function IC(e,t=Qr,n=Qa){for(const o of zx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const w$=Math.max(Qr.terniT,kr.terniT);function A$(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<w$&&t.terni++}const C$=[1,1.5,2];let lm=1;function lae(){return lm}function uae(e){C$.includes(e)&&(lm=e)}function qC(e){return e*lm}function k$(e){return e/Math.sqrt(lm)}let _C=Qe.echos;function L$(){return _C}function fae(e){_C=e}const E$={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let jg={...E$};function OC(){return jg}function dae(e){jg={...jg,...e}}const UC=4,ll=512,co=96,NC=1.5,k5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],S$=7,P$=9.4,QC=.9,jC=1.6,L5=Math.PI*2,um=TB;function T$(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function D$(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const B$=1+um.irregulier*(QC+jC),E5=new Map;function R$(e){let t=E5.get(e);if(t)return t;t=new Float32Array(ll*co);const n=k5.map(([s,i],a)=>({m:s,a:i,p:ae(7,e,a,0)*L5,w:(ae(7,e,a,1)-.5)*P$})),o=k5.reduce((s,[,i])=>s+i,0),r=Array.from({length:S$},(s,i)=>({th:ae(7,e,10+i,0)*L5,l:.12+ae(7,e,10+i,1)*.25,u0:ae(7,e,10+i,2),ul:.25+ae(7,e,10+i,3)*.4}));for(let s=0;s<ll;s++){const i=D$(s/ll*4);for(let a=0;a<co;a++){const c=a/(co-1)*NC;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*co+a]=1+um.irregulier*(QC*l/o+jC*f)}}return E5.set(e,t),t}function F$(e,t,n,o){const r=R$(e),s=T$(t,n)/4*ll,i=Math.min(co-1.001,Math.max(0,o/NC*(co-1))),a=Math.floor(s)%ll,c=(a+1)%ll,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*co+l]+(r[c*co+l]-r[a*co+l])*f,p=r[a*co+l+1]+(r[c*co+l+1]-r[a*co+l+1])*f;return h+(p-h)*d}function $$(e,t,n,o){return Math.min(1,GC(e,t,n,o))**(1/um.lent)}function GC(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(F$(o,e,t,r/n)*n)}function I$(e,t){return Math.min(1,Math.max(0,e)/(B$*t))**(1/um.lent)}const q$=32,sf=4,Je=Math.round(Qe.de/_),_$=Math.round(Qe.fin/_)-Je,ui=(()=>{const e=Qe.accelere,t=Math.max(_,e.fin-Je*_),n=_$*_,o=Math.LN2/e.doublement,r=c=>Qe.elan.part*-Math.expm1(-c/Qe.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*_);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function zC(e){const t=Math.min(1,Math.max(0,e));let n=0,o=ui.length-1;for(;o-n>1;){const i=n+o>>1;ui[i]<=t?n=i:o=i}const r=ui[n],s=ui[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function O$(e){const t=e-Je;if(t<=0)return 0;const n=ui.length-1;if(t>=n)return 1;const o=Math.floor(t);return ui[o]+(ui[o+1]-ui[o])*(t-o)}function VC(e){return Je+Math.round(zC(e))}function U$(e){return Je+Math.floor(zC(e)-1e-6)}function Er(){return VC(1)}const JC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function WC(e){return Qe.pas*e/375}function HC(e,t,n,o,r){const s=e>0&&e<n?(ae(sf,e,t,0)-.5)*Qe.bouge*r:0,i=t>0&&t<o?(ae(sf,e,t,1)-.5)*Qe.bouge*r:0;return[e*r+s,t*r+i]}function N$(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Ru=new Map;function Vx(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Ru.get(o);if(r!==void 0)return r;let s=N$(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,GC(l-n.x,f-n.y,s,UC))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return Ru.size>=4&&Ru.delete(Ru.keys().next().value),Ru.set(o,s),s}function S5(e,t,n){const o=Math.min(1,e/Qe.elan.part),r=Qe.proche*e+(1-Qe.proche)*o*ae(sf,t,n,2);return VC(r)}function Jx(e){return Ct.point.coeur*e/ne.ecranRef}function P5(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return $$(g*M,y*M,i,UC)}function*YC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Qe.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=P5(e,t,l,f,c,n,o,r);if(d>=Qe.morceaux){const h=S5(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,S5(P5(e,t,h,p,1,n,o,r),h,p),1)}}}function Q$(e){for(;;){const t=e.next();if(t.done)return t.value}}const Fu=new Map,j$=4;function G$(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Fu.get(o);if(r)return r;const s=WC(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Vx(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=HC(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);Q$(YC({ny:a,sx:l,sy:f},i,n,c,Jx(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Fu.size>=j$&&Fu.delete(Fu.keys().next().value),Fu.set(o,h),h}function z$(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function V$(e,t,n,o,r,s=!1){const i=G$(n,o,r),a=z$(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*J$(e,t,n,o,r,s=2e3){const i=WC(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let k=0;k<=a;k++){k&&k%h===0&&(yield);for(let P=0;P<=c;P++){const[T,S]=HC(k,P,a,c,i);f[k*(c+1)+P]=T,d[k*(c+1)+P]=S}}const p=Je,m=Er()-p,g=Vx(e,t,n),y=new Int32Array(l),b=new Uint8Array(l);yield*YC({ny:c,sx:f,sy:d},a,n,g,Jx(t),(k,P,T,S)=>{y[k*c+P]=T,b[k*c+P]=S},Math.max(1,Math.floor(s/(Qe.bloc*c))));const M=new Uint8Array(l),x=Math.min(1,r);let A=p;for(let k=0;k<l;k++){k&&k%s===0&&(yield);const P=Math.floor(k/c),T=k-P*c,S=P*(c+1)+T,F=(P+1)*(c+1)+T,$=(f[S]+f[F]+f[F+1]+f[S+1])/4;(d[S]+d[F]+d[F+1]+d[S+1])/4;const R=y[k];if(b[k]){const I=b[k]===1?x*Qe.envolFin:x;M[k]=ae(sf,P,T,3)<I?1:0}T===c-1&&Math.abs($-e/2)<q$+i&&(A=Math.max(A,R))}const w=new Int32Array(m+2);for(let k=0;k<l;k++)w[y[k]-p+1]++;for(let k=1;k<w.length;k++)w[k]+=w[k-1];const C=w.slice(0,m+1),E=new Uint32Array(l);for(let k=0;k<l;k++)E[C[y[k]-p]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function XC(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function W$(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function H$(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Je+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function Y$(e,t){const n=Math.floor(t/e.ny);return Math.floor(ae(sf,n,t-n*e.ny,4)*4294967296)}function X$(e){if(e<Je)return 0;const t=Math.max(Qe.lisere.min/_,Qe.lisere.part*(Er()-Je));return JC((e-Je)/t)}function KC(e){return e<Je?0:JC((e-Je)/(Qe.zephyr/_))}function K$(e,t){return t>=e.basFini}function Z$(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;XC(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const ul=(e,t,n)=>Math.max(t,Math.min(n,e)),$u=(e,t,n)=>e+(t-e)*n,E1=e=>{const t=ul(e,0,1);return t*t*(3-2*t)},Fs=Math.round(ne.montee/_),ZC=Math.round((ne.montee+ne.effondrement)/_);function eI(e){const t=1-ne.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(ne.accel*o)-1)/(Math.exp(ne.accel)-1)}const T5=(()=>{const t=1-(1-(1-ne.douceur))/2;return ne.accel/(Math.expm1(ne.accel)*t)})(),tI=Math.round(Qe.de/_)*_/ne.montee,ek=1.3;function tk(e,t){const o=ek*(1-t)/((1-tI)*ne.montee)*Ga/Math.max(1e-6,e);return ul((o-T5)/(1-T5),0,1)}function nk(e,t){return t*e+(1-t)*eI(e)}function nI(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;nk(s,t)<e?n=s:o=s}return(n+o)/2}const Ga=ne.effondrement+ne.entree;function oI(){const e=ne.seuil,t=ne.ecranRef,n=id({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/ne.rMontee),r=Math.log(e.r*n/ne.rMontee)/o,s=ne.montee+Ga,i=tk(o,Ct.point.coeur/ne.rMontee),a=Math.min(ne.montee+nI(r,i)*Ga,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/_);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*_,ajout:c}}const St=oI(),Gr=Math.round((ne.montee+Ga)/_)+St.ajout;function wt(e){const t=e*_;if(t<=St.a)return e;const n=t-St.a;if(n>=St.horloge)return e-St.ajout;const o=St.duree/St.horloge,r=Math.PI*n/St.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(St.a+St.duree*i/Math.PI)/_}const vc={milieu:St.milieu,b:St.a+St.duree};function rI(e){const t=wt(e)*_-St.a;return t>0&&t<St.duree?Math.sin(Math.PI*t/St.duree)**2:0}const cc=Math.round((St.a+St.horloge/2)/_);function ok(e){const t=wt(e)*_;return 1-E1((t-(St.milieu-ne.seuil.eteint))/ne.seuil.eteint)}const Gg=Math.round(Qe.de/_);function rk(e){return E1((wt(e)*_-ne.montee)/Ga)}function sI(e){const t=wt(e)*_;if(t<ne.montee)return{phase:"montee",part:Math.max(0,t/ne.montee)};const n=t-ne.montee;if(n<ne.effondrement)return{phase:"effondrement",part:n/ne.effondrement};const o=n-ne.effondrement;return o<ne.entree?{phase:"entree",part:o/ne.entree}:{phase:"tube",part:0}}function tr(e){const t=wt(e)*_;return{montee:ul(t/ne.montee,0,1),effondrement:ul((t-ne.montee)/ne.effondrement,0,1),entree:ul((t-ne.montee-ne.effondrement)/ne.entree,0,1)}}function id(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function iI(e,t,n){const o=tr(e).montee,r=t.h/ne.ecranRef,s=ne.rMontee*r,i=id(t,n),a=tr(Gg).montee;let c=e>=Gg?$u(Ct.point.coeur*r,s,((o-a)/(1-a))**ek):0;const l=ul((wt(e)*_-ne.montee)/Ga,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*nk(l,tk(g,Ct.point.coeur/ne.rMontee)))}const f=E1(O$(e))**2,d=$u(t.x+t.w*ne.x,t.x+t.w/2,f),h=$u(t.y+t.h*ne.y,t.y+t.h/2,f),p=Er()*_,m=E1((wt(e)*_-p)/Math.max(_,ne.montee+Ga-p));return{x:$u(d,n.x,m),y:$u(h,n.y,m),r:c}}const zg=Oe.cadre,aI=(e,t,n)=>Math.max(t,Math.min(n,e)),Hd=(e,t,n)=>e+(t-e)*n,fl=Je,sk=Gr-Math.round(zg.avance/_),ik=Gr-1,cI=1.5;function lI(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=aI(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:Hd(d,p,y/g),y0:Hd(h,m,y/g),x1:Hd(d,p,(y+1)/g),y1:Hd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function uI(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function fI(e,t,n,o){return e.map((r,s)=>{const i=uI(r);return{...r,tb:Math.min(ik,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:ae(5,s,0,1)<Math.min(1,zg.envol*qC(zg.densite))}})}function dI(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(ik,Math.max(i.tb,n))}})}function hI(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Wi=(e,t,n)=>Math.max(t,Math.min(n,e)),pI=(e,t,n)=>e+(t-e)*n,Xt=e=>{const t=Wi(e,0,1);return t*t*(3-2*t)};function mI(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const gI=mI(.2,.7,.3,1),Ai=xe.monts,Qn=xe.zephyr,Vg=Ai.traversee+Ai.descente,Wx=[0,1,2,3].map(e=>Ai.debut+e*Ai.ecart),Jg=Qn.naissanceDebut,Wg=Jg+Qn.naissanceDuree,Hg=Wg+Qn.voyage,ak=Hg+Qn.deroule,bu=ak+Qn.plane,yI=xe.ciel.debut+xe.ciel.duree,xr=Math.max(Wx[3]+Vg+Ai.sechage,xe.bandeau.debut+xe.bandeau.echelon+xe.bandeau.fondu,xe.cadre.debut+xe.cadre.fondu,bu+.3,yI+xe.page.lavage+xe.page.retardVrai),bI=Wi(xe.reserve.extinction,bu,xr-.3),ck={main:bu},xI=Math.round(xr*60);function S1(e,t){const n=xe.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Wi((e-n.debut)/n.duree,0,1),a=.7*i+.3*Xt(i);return{y:r+(s-r)*a,e:a}}function vI(e,t){const n=xe.ciel;let o=n.debut,r=n.debut+n.duree;if(S1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;S1(i,t).y<e?o=i:r=i}return r}function Hx(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const P1=Math.PI*2,MI=P1*Hx(5,1,2,3),wI=P1*Hx(5,4,5,6);function AI(e,t){return xe.ciel.ondulation*t*(1/3*Math.sin(P1*e/(60*t)+MI)+2/3*Math.sin(P1*e/(220*t)+wI))}function lk(e){return Xt((e-xe.ciel.debut)/xe.ciel.duree)}function uk(e){return 1-lk(e)}function CI(e,t,n,o,r){const s=Wx[e];if(t<s)return null;const i=(t-s-Vg)/Ai.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Wi((t-s)/Vg,0,1),l=a*Ai.traversee/Ai.descente,f={D:(a+l)*(1-Math.pow(1-c,1.6)),K:l/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Xt(i),seche:!0}}function kI(e,t){return Wi((t-Wx[e])/.5,0,1)}function D5(e,t,n,o){const r=vI(t,n)+(o?xe.page.retardVrai:0);return Wi((e-r)/xe.page.lavage,0,1)}function Yg(e){return 1-Xt((e-.15)/.4)}const LI=10.5;function EI(e){if(e>=xr)return null;const t=bI,n=1-Xt((e-t)/(.6*(xr-t))),o=1-Xt((e-(t+.3*(xr-t)))/(.7*(xr-t))),r=xe.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function SI(e,t,n,o,r=1){if(e<Jg)return null;const s=Qn.naissanceRayon/LI,i=EI(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),l={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Qn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-l.x),y=a.y-m+.3*(a.y-l.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<Wg){const p=Xt((e-Jg)/Qn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Xt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Qn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<Hg){const p=Xt((e-Wg)/Qn.voyage),m=1-p,g=m*m*t.x+2*m*p*l.x+p*p*a.x,y=m*m*t.y+2*m*p*l.y+p*p*a.y;return{...d,x:g,y,echelle:pI(s,1,p),peur:Qn.peur*(1-p),regard:f(g,y)}}if(e<ak){const p=(e-Hg)/Qn.deroule,m=Xt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Qn.souffle*r*Math.sin(Math.PI*Wi(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<bu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function PI(e,t,n){const o=Xt((e-.6)/.4);if(o<=0)return null;const r=1-Xt((e-(xr-.3))/.3),s=xe.reserve,i=e<bu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=xr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function TI(e,t,n,o=!1){const r=xe.bandeau;return o?n>=r.debut?1:0:gI((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function fk(e,t=!1){const n=xe.cadre;return t?e>=n.debut?1:0:Xt((e-n.debut)/n.fondu)}function DI(e){return Wi((e-bu)/xe.stick,0,1)}function BI(e){return e<xe.rampe?0:Xt((e-xe.rampe)/(xr-xe.rampe))}function RI(e){return 1-Xt((e-(xr-xe.pluie))/xe.pluie)}function $s(e=u){return e.gcPhase!=="none"}function ba(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function FI(e=u){return e.gcPhase==="montee"&&e.gcT>=Gg||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function qr(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function ar(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*_:0}function Xg(e=u){return e.gcPhase==="retour"&&ar(e)>=ck.main}const L2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function af(e){const t=tr(e),n=_e.zephyr,o=Math.max(L2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,L2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*L2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function $I(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return BI(ar(e));case"effondrement":return 1-tr(e.gcT).effondrement;default:return 0}}function As(e=u){return e.gcPhase==="retour"?lk(ar(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-rk(e.gcT)}function II(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=fl+Oe.relais;case"retour":return fk(ar(e),t)<1;default:return!0}}function Bl(e,t=u){return ba(t)||$s(t)&&t.gcPremier.coupe[e]}function qI(e,t=u){const n=t.gcPremier.depart[e];if(!$s(t)||n<0)return null;const o=(t.gcT-n)*_/Oe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Rl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ze.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function fm(){return Math.min(u.width,u.height)}function Yt(){return fm()*ln.coeur/vx}function _I(){return fm()*.174}function Yx(){return fm()*ln.portee/vx}function B5(){return fm()*ln.rupture/vx}function OI(){return u.currentSpeed*(ln.vit/2.4)}function Fl(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=V((e-t.x)/_I(),0,1);return n+(1-n)*o}function Cs(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function UI(e,t,n){X8(e,t,n)}function dk(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Kg(e,t){const n=e.w??ye,o=od(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(dk(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function ks(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function R5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ye)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*Fl(e.x),y=(l-(e.pvy??l))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),ks(x)}function NI(e,t){const n=e.x+(e.w??ye)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(R5(e,n,(i+a)/2,e.w??ye,a-i,1)),l-c>3&&t.push(R5(e,n,(c+l)/2,e.w??ye,l-c,-1))}function dm(){const{braise:e}=u;e&&(kr.tremble>0?e.trem=0:hk())}function hk(){const{braise:e}=u;if(!e)return;const t=kr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(ks({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(ks({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}IC(e,t,Ri),u.braise=null}function QI(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(ks({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function lc(){const{relic:e}=u;e&&(Qr.tremble>0?e.trem=0:pk())}function pk(){const{relic:e}=u;if(!e)return;const t=Qr,n=e.s*.6-Kp/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(ks({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(ks({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}IC(e),u.relic=null}function jI(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!Rx(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,lc(),dm())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/kh),s=e+Yt()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=ln.fond*r*u.slowMul;u.birdX=Math.min(e-De,u.birdX+a/l*f),u.birdY=V(u.birdY+c/l*f,cn+De,t-cn-De);const d=Math.min(1,u.tnWarn/kh);u.tnScroll=1-(1-O3)*(1-(1-d)*(1-d)),u.tnWarn>=kh&&(u.tn={x:e+Yt()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=OI()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=V(o,-.5,ln.chase)*u.slowMul,n.y=V(n.y,Yt(),t-Yt()),n.ring+=.05*u.slowMul,n.x<-Yt()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/iB)),u.tnScroll=1-(1-O3)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",td(u,"tn"))}function GI(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Yx()),c=Math.max(0,ln.force-ln.fond),l=(ln.fond+c*Math.pow(a,ln.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=V(u.birdX,De,n-De),u.birdY=V(u.birdY,cn+De,o-cn-De),i<Yt()?u.invulnTimer>0||L1.actif?(u.birdX=V(u.birdX-r/i*(Yt()+6),De,n-De),u.birdY=V(u.birdY-s/i*(Yt()+6),cn+De,o-cn-De),!1):(e(),!0):!1}function F5(e,t,n){X8(e,t,n)}function zI(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||qr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=Ea(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||qr(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of od(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(F5(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&BC(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(F5(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=Ea(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function VI(){const{tn:e}=u;if(!e)return;const t=Yx()*1.1,n=Yt(),o=[];for(const r of u.obs){if(r.dead||Cs(r))continue;const s=e.x-$x(r),i=e.y-Ix(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){$5(r)&&(Kg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*ln.frag*.06*u.slowMul,(a<B5()||r.fat>=1||$5(r))&&(Kg(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){QI(r,o),r.dead=!0;continue}}}else UI(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<B5()){NI(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function $5(e){const t=e.w??ye;return e.x+t>u.width||e.x<u.birdX+_3.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=_3.pas)}function JI(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(M$(Yt()),u.tnAffluxT=sB):u.tnAffluxT=0}const Yd=()=>{},uc={onDeath:Yd,onLaunch:Yd,onRelicCaptured:Yd,onStake:Yd};function mk(e){Object.assign(uc,e)}const gk={relics:!1};function E0(e){return`Niveau ${e}`}const yk=[1,1.5,2,2.5,3];function cf(e){return yk[e-1]??1}function $l(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const WI=120,bk=WI+350,HI=600,YI=1e3,XI=bk+HI+YI,Xd=new WeakMap;function KI(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function ZI(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Xd.set(e,(Xd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=E0(t),o.append(r),o.setAttribute("aria-label",n?`${E0(t)} réussi`:E0(t)),!(e instanceof HTMLElement))return;const s=e,i=Xd.get(s)??0,a=()=>Xd.get(s)===i&&s.isConnected;KI(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},bk)})}function eq(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Is(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function fc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=H.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&ZI(o,H.active?H.level:null,t)}let Zg=-1,T1=-1,lf=-1,ey=null,zc=po;const Se={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let mo=null;const za=()=>D("taw")?.querySelector(".g-head h2")??null;function Sr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Se.chiffres.get(e);if(r?.size){se(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function tq(){Zg=-1,T1=-1,lf=-1,ey=null,zc=po,Kx()}function hm(){const e=Math.floor(u.score);e!==Zg&&(Zg=e,Sr("tawScore",e));const t=Math.floor(u.souffle);t!==T1&&(T1=t,Sr("tawSouffle",t));const n=u.avale.rougit>0;n!==ey&&(ey=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==lf&&(lf=o,Ii())}function Ii(){const e=Math.max(0,u.lives);e>po&&(zc=Fx),Is("tawLives",e,zc,zc-po),Xx(),zc>po&&e<=po&&sq()}function Xx(){const e=D("tawLives");if(!e||!Se.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Se.coeurs.has(t.length-1-o)))}function xk(){const e=za();if(!e)return[];if(mo===null){mo=e.textContent??"",e.setAttribute("aria-label",mo),se(e);for(const t of mo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function ty(e){switch(e.sorte){case"coeur":Se.coeurs.add(e.rang),Xx();return;case"lettre":{Se.lettres.add(e.rang),xk()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Se.chiffres.get(e.id)??new Set;t.add(e.rang),Se.chiffres.set(e.id,t);const n=D(e.id);n&&Sr(e.id,n.textContent??"");return}case"case":Se.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Se.nom=!0,za()?.classList.add("parti");return}}function vk(){return[...mo??za()?.textContent??""].length}function nq(e){switch(e.sorte){case"coeur":return Se.coeurs.has(e.rang);case"lettre":return Se.nom||Se.lettres.has(e.rang);case"chiffre":return Se.cases.has(e.id)||!!Se.chiffres.get(e.id)?.has(e.rang);case"case":return Se.cases.has(e.id);case"nom":return Se.nom}}function oq(){return Se.coeurs}function ad(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function cd(e){if(e.sorte==="lettre"){const t=za();if(!t||e.rang<0)return null;if(mo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Se.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function rq(e,t=!0){if(!Se.coeurs.delete(e)||(lf=Math.max(0,u.lives),Ii(),!t))return;const n=ad(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function I5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function Mk(){return Se.coeurs.size>0||Se.lettres.size>0||Se.chiffres.size>0||Se.cases.size>0||Se.nom}function Kx(){if(!Mk())return;const e=Se.coeurs.size>0,t=[...Se.chiffres.keys()];if(Se.coeurs.clear(),Se.lettres.clear(),Se.chiffres.clear(),e&&Xx(),mo!==null){const n=za();n&&(n.textContent=mo,n.removeAttribute("aria-label")),mo=null}for(const n of t){const o=D(n);o&&Sr(n,o.textContent??"")}for(const n of Se.cases)I5(D(n));Se.cases.clear(),Se.nom&&I5(za()),Se.nom=!1}const E2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let S2=!1;function wk(e){if(e===null){if(!S2)return;S2=!1;for(const s of E2)D(s)?.style.removeProperty("opacity");const r=za();r&&mo!==null&&!Mk()&&(r.textContent=mo,r.removeAttribute("aria-label"),mo=null);return}S2=!0;const t=xk(),n=t.length+E2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),E2.forEach((r,s)=>o(D(r),t.length+s))}function sq(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{zc=po,Ii()},{once:!0}))}function iq(){lf=Math.max(0,u.lives),Ii();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>po?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Zu(e){T1=e,Sr("tawSouffle",e)}function aq(){const e=D("tawSouffle");e&&(Ua(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function ld(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&Ua(t,"bump"))}function Ak(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||ba(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!Bl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!Bl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const cq=60;function lq(){const e=sd(),t=jE(Gl(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e);return{jour:Py(t,GE),gris:Py(t,lG),nuit:t.nuit,teinte:zE(t.nuit)}}let uf=1;function qs(){return uf}function Zx(e,t=1){const n=e.canvas;uf>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-uf)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let q5=-1;function uq(e=document.documentElement){const t=lq(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*cq),r=t.nuit>0;if(o===q5&&r===e.classList.contains("nuit"))return;if(q5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);uf=1;return}const s=Gl(Q.heure,{trou:0,defi:Q.etats.defi},0,sd()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),uf=Number((t.teinte*100).toFixed(1))/100}const D1=new Map;function ev(e,t=qs()){const n=Math.min(1,y8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=D1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,D1.set(o,r)),r}function pm(e,t=qs()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function yn(e,t=qs()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=D1.get(n);return o||(o=`#${pm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,D1.set(n,o)),o}function tv(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!Bl("bleue")}function nv(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!Bl("rouge")}function B1(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function Kd(e,t){return e+Math.random()*(t-e)}function fq(e){if(e<0||e>=ct.duree)return 0;if(e<ct.montee)return e/ct.montee;const t=(e-ct.montee)/(ct.duree-ct.montee);return 1-t*t*(3-2*t)}function dq(e){const t=Math.round(Kd(ct.vieMin,ct.vieMax)),n=Kd(ct.elanMin,ct.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:Kd(-.15,.15),vie:t,vieMax:t,r:Kd(ct.rMin,ct.rMax),cote:e}}function dl(e){if(e<0)return 0;const t=Math.min(1,e/ct.course);return(1-Math.cos(Math.PI*t))/2}function _5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ct.course&&(r=-1,o=0)):o>=0&&(o++,n=fq(o),o>=ct.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ct.tombe)),{presence:n,t:o,pret:t,c:r}}function O5(e,t){if(!(t<0||t>=ct.emission))for(let n=0;n<ct.debit;n++)u.nueeGrains.push(dq(e))}function hq(){const e=yu(),t=_5({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(tv()||B1(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=_5({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(nv()||B1(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,O5("bleue",u.nueeBleueT),O5("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ct.frein,s.vy=Math.max(-.35,Math.min(ct.erranceMax,s.vy+(Math.random()-.5)*ct.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const U5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],pq={bleue:U5(Fi),rouge:U5(mu)};function ua(e,t=1){const[n,o,r]=pm(pq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const ny=Ke.coudeTrait,Iu=ny*.9;function P2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function N5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Va(e,t+(n-t)*i/s,o));return r}function mq(e,t,n){const o=ov(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(P2(e,N5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),ua(t.cote),ny),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));P2(e,N5(t,t.sBas,i,o),ua(t.cote),ny)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Vc(t,i,n),l=Vc(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?Va(t,t.sBas,o):[a.x,a.y],h=l?Va(t,t.sHaut,o):[f.x,f.y];let p=ua(t.cote),m=Iu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=ua(t.cote,1-.75*Math.min(1,g)),m=Iu+(.5-Iu)*Math.min(1,g)}else{const g=Pk(t,i,n);g>0&&(p=ua(t.cote,1-.5*g),m=Iu+(.6-Iu)*g)}P2(e,[d,h],p,m)}}function gq(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)mq(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=ua(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=ua(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function at(e,t){return e+Math.random()*(t-e)}const nt={w:Ke.ref,bord:0,r:Ke.coudeR,cote:Ke.coudeCote,rb:Ke.coinBas,bas:Ke.basLong};function yq(e){Object.assign(nt,e)}function ud(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function Ck(e=nt){const t=ud(e);return t.total>0?t.droit/t.total:1}function bq(e=nt){const t=ud(e);return t.total>0?(t.droit+t.arc)/t.total:1}function xq(e,t=nt){const n=ud(t),o=n.droit+n.arc+n.cote*Ke.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function Sa(e,t,n=nt){const o=ud(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function vq(e,t){return Sa(e,dl(t)).x/nt.w}function Mq(e,t){return Sa(e,dl(t)).y}function mm(e){u.filetGrains.length<Ke.max&&u.filetGrains.push(e)}function wq(e,t){const n=vq(e,t),o=Mq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Ke.traineeDebit;s++){const i=Math.round(at(22,46));mm({cote:e,u:n,y:o+at(-1,1),vx:r*at(0,.35),vy:at(-.25,.45),vie:i,vieMax:i,r:at(.6,1.5)})}}function Aq(e){const t=Sa(e,1),n=t.x/nt.w,o=e==="bleue"?1:-1;for(let r=0;r<Ke.bris;r++){const s=Math.round(at(20,40));mm({cote:e,u:n,y:t.y,vx:o*at(.2,1.4),vy:at(-.8,1.4),vie:s,vieMax:s,r:at(.8,1.8)})}}function Cq(e){if(Lq(e),Math.random()>Ke.fumee)return;const t=Math.round(at(50,95)),n=at(.01,.49);mm({cote:e,u:e==="bleue"?n:1-n,y:at(-1,1),vx:at(-.12,.12),vy:at(-.22,.22),vie:t,vieMax:t,r:at(.6,1.7)})}function kq(e,t){const n=nt.bord+t;return{u:(e==="bleue"?n:nt.w-n)/nt.w,y:nt.r+Math.random()*nt.cote}}function Lq(e){if(nt.cote<=0||Math.random()>Ke.fumeeCote)return;const t=Math.random()<.5,n=kq(e,t?-at(1,3):at(1,4)),o=Math.round(at(50,95)),r=e==="bleue"?1:-1;mm({cote:e,u:n.u,y:n.y,vx:r*(t?-at(.02,.1):at(.05,.3)),vy:at(-.15,.15),vie:o,vieMax:o,r:at(.6,1.7),pale:t?1:Ke.dedans})}function Eq(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,dl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Ke.coudeTombe),r.a===0&&(r.e=0))}function Sq(e){if(u.injecting)return null;const t=qI(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function Pq(){const e=te();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(Eq(n,o,r,Sq(n)),e)continue;o>0&&wq(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&Aq(n),r&&o<0&&Cq(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Ke.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const Q5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Tq={bleue:Q5(Fi),rouge:Q5(mu)};function xa(e,t){const[n,o,r]=pm(Tq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let j5=null,kk=0,os=null,R1=!1;function Dq(){if(!os)return null;const e=os.y0-os.oy;return{yF:e,r:nt.r,haut:e+nt.r,bas:e+nt.r+nt.cote,xG:nt.bord-os.ox,xD:nt.w-nt.bord-os.ox}}let Zd=null;function Bq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;kk=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(os={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return yq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Ke.basLong,(t/2-m-f)/2))}),d}function Rq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=Bq(e,t,n);if(e!==j5&&(j5=e,Zd=e.getContext("2d"),R1=!1),!Zd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,R1=!1),Zd.setTransform(r,0,0,r,0,0),{c:Zd,w:t,h:n,y0:o}}function G5(e,t,n,o){const r=Sa(t,dl(n)),s=r.x,i=o+r.y,a=dl(n),c=dl(Math.max(0,n-Ke.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const b=Sa(t,c+(a-c)*y/l),M=Sa(t,c+(a-c)*(y+1)/l),x=(y+1)/l;e.strokeStyle=xa(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=_r();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,xa(t,1)),h.addColorStop(.45,xa(t,.55)),h.addColorStop(1,xa(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function F1(e){const t=u.coudes[e];return t.a>0&&t.e>Ck()}function Fq(){return!F1("bleue")&&!F1("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function z5(e,t,n){const o=u.coudes[t],r=Ck();if(!F1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=bq(),c=ud(nt),l=(c.droit+c.arc+c.cote*Ke.fonduDepuis)/c.total,f=(A,w,C)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/C)),k=[];for(let P=0;P<=E;P++){const T=Sa(t,A+(w-A)*P/E);k.push({x:T.x,y:n+T.y})}return k},d=A=>{e.beginPath(),A.forEach((w,C)=>C===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=_r(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,l),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Ke.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=xa(t,s),e.lineWidth=Ke.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=l)return;const x=f(l,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=l+(i-l)*(A+.5)/(x.length-1),C=1-xq(w),E=[x[A],x[A+1]];e.strokeStyle=g(o.a*C),e.lineWidth=Ke.coudeGomme,d(E),e.stroke(),e.strokeStyle=xa(t,s*C),e.lineWidth=Ke.coudeTrait,d(E),e.stroke()}}function V5(e,t){if(!e)return;const n=F1(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(nt.bord+nt.r-kk).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function J5(){const e=Rq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");V5(s,"bleue"),V5(i,"rouge");const a=Fq()||ba();if(!(a&&!R1)&&(t.clearRect(0,0,n,o),R1=!a,!a)){z5(t,"bleue",r),z5(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Ke.grainAlpha*(c.pale??1);t.fillStyle=xa(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&G5(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&G5(t,"rouge",u.nueeRougeC,r),os&&gq(t,os.ox,os.oy),Zx(t)}}function $q(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function oy(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[C,E]=fd(M,x,A,w,s,i),k=Math.hypot(C-s,E-i);k<c&&(c=k,a=b)}const[l,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const C=e[A],E=x[x.length-1];if((C[0]!==E[0]||C[1]!==E[1])&&x.push(C),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function gm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function ry(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function ff(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function fd(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function T2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),b=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const Iq=[];function Lk(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:Iq}function S0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function qq(e,t,n){const o=e/2,r=t/2;let s=t*Ht.hauteur/2,i=s*Ht.rapport;i>e*Ht.largeur/2&&(i=e*Ht.largeur/2,s=i/Ht.rapport);const a=[];for(let p=2;p<=Ht.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+Ht.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function _q(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function Oq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)l.push(h),f.push(M);else if(p<=0){const x=p/(p-b);l.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);l.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[l,f]}function W5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const H5=(e,t)=>(e+1048576)*2097152+(t+1048576);function Uq(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function Nq(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Ht.desordre)*t,i+(y+.5+(n()-.5)*Ht.desordre)*t])}const d=Ht.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[k,P]of f)y=Math.min(y,Math.floor(k/d)),b=Math.min(b,Math.floor(P/d)),M=Math.max(M,Math.floor(k/d)),x=Math.max(x,Math.floor(P/d));const A=M-y+1,w=x-b+1,C=Array.from({length:A*w},()=>[]);f.forEach(([k,P],T)=>{C[(Math.floor(P/d)-b)*A+Math.floor(k/d)-y].push(T)});const E=[];return f.map((k,P)=>{let T=[[r,i],[s,i],[s,a],[r,a]],S=[-1,-1,-1,-1];const F=Math.floor(k[0]/d),$=Math.floor(k[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let B=-1;B<=1;B++){const O=F+I-y,U=$+B-b;if(O<0||U<0||O>=A||U>=w)continue;const J=C[U*A+O];for(const j of J){const Y=f[j];j!==P&&Math.abs(Y[0]-k[0])<=d&&Math.abs(Y[1]-k[1])<=d&&E.push(j)}}E.sort((I,B)=>I-B);let R=W5(T,k);for(const I of E){const B=f[I];if(T.length<3||Math.hypot(B[0]-k[0],B[1]-k[1])<1e-6)continue;const O=B[0]-k[0],U=B[1]-k[1];O*O+U*U>4*R*(1+1e-9)+1e-6||([T,S]=Oq(T,S,k,B,I),R=W5(T,k))}return{x:k[0],y:k[1],poly:T,nb:S}})};let p=h();for(let y=0;y<Ht.detente;y++)f=p.map((b,M)=>b.poly.length>=3?Uq(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let C=-1;C<=1;C++){const E=m.get(H5(M+w,x+C));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(H5(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function Qq(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function Ek(e,t){return Math.max(Ht.passage*e,2*t+1+2*Ht.ploieMin)}const Sk=e=>e/2-1,eh=3;function Y5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function jq(e,t,n,o,r,s,i,a=Ht.voronoi){const c=qq(e,t,r),l=o==="voronoi"?Nq(c,n*a,r):_q(c,e,t,n),f=l.map(z=>z.poly.length>=3&&c.dedans(z.x,z.y)),d=Ek(o==="voronoi"?n*a:n,s),h=(z,N)=>{const K=l[z],Z=K.nb[N];return Z>=0&&!!f[Z]&&Qq(K,N)>=d},p=(z,N)=>{const K=l[z].nb[N];return K<0||!f[K]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((z,N)=>{if(!f[N]||m[N]>=0)return;const K=g.length;let Z=0;m[N]=K;for(const ie=[N];ie.length;Z++){const he=ie.pop();l[he].nb.forEach((Me,Ue)=>{h(he,Ue)&&m[Me]<0&&(m[Me]=K,ie.push(Me))})}g.push(Z)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],C=0;if(l.forEach((z,N)=>{if(!f[N]||m[N]!==y)return;const K=z.poly.length,Z=ie=>{const[he,Me]=z.poly[ie],[Ue,kt]=z.poly[(ie+1)%K];return p(N,ie)&&Me-kt>=Math.abs(Ue-he)&&Me>kt};for(let ie=0;ie<K;ie++){if(!Z(ie)||Z((ie-1+K)%K))continue;let he=ie;for(;Z((he+1)%K)&&(he+1)%K!==ie;)he=(he+1)%K;const Me=z.poly[ie],Ue=z.poly[(he+1)%K],kt=Me[1]-Ue[1],ke=Sk(n);if(ke<i+2||kt<2*ke+2||Math.abs(Ue[0]-Me[0])>.6*kt)continue;const pe=Math.min(Math.max(z.y,Ue[1]+ke+1),Me[1]-ke-1),Le=(Me[0]+Ue[0])/2+Math.abs(pe-t/2)*3;if(Le>=A)continue;const je=lr=>[Me[0]+(Ue[0]-Me[0])*(Me[1]-lr)/kt,lr],wn=je(pe-ke),Zt=je(pe+ke),zr=Math.max(wn[0],Zt[0])+ke+1;S(z.poly,zr,wn[1],Zt[1])&&T(N,ie,he,Math.min(wn[0],Zt[0])-.5,pe-ke-eh,pe+ke+eh)&&(A=Le,b=N,M=ie,x=he,w=[wn,Zt],C=zr)}}),b<0)return null;{const z=l[b],N=z.poly.length;if(x!==M){const K=[];for(let he=0;he<N;he++)(M<=x?he>M&&he<=x:he>M||he<=x)||K.push(he);const Z=K.map(he=>z.poly[he]),ie=K.map(he=>he===M?-1:z.nb[he]);M=K.indexOf(M),z.poly=Z,z.nb=ie}}const E=new Uint8Array(l.length);E[b]=1;for(const z=[b];z.length;){const N=z.pop();l[N].nb.forEach((Z,ie)=>{h(N,ie)&&!E[Z]&&(E[Z]=1,z.push(Z))})}l.forEach((z,N)=>{E[N]||(f[N]=!1)});const k=new Int32Array(l.length).fill(-1),P=[];l.forEach((z,N)=>{f[N]&&(k[N]=P.length,P.push({x:z.x,y:z.y,poly:z.poly,nb:[]}))});function T(z,N,K,Z,ie,he){for(let Me=0;Me<l.length;Me++){if(!f[Me]||m[Me]!==y)continue;const Ue=l[Me],kt=Ue.poly.length;for(let ke=0;ke<kt;ke++)if(!h(Me,ke)&&!(Me===z&&(N<=K?ke>=N&&ke<=K:ke>=N||ke<=K))&&Y5(Ue.poly[ke],Ue.poly[(ke+1)%kt],Z,ie,he))return!1}return!0}function S(z,N,K,Z){return[K+s,(K+Z)/2,Z-s].every(ie=>ff(z,N,ie)&&zq(z,N,ie)>=s)}const F=[];l.forEach((z,N)=>{if(!f[N])return;const K=k[N];P[K].nb=z.nb.map((Z,ie)=>h(N,ie)?k[Z]:(Z>=0&&f[Z]&&Z>N&&F.push({base:[z.poly[ie],z.poly[(ie+1)%z.poly.length]],cases:[K,k[Z]]}),-1))});const $=[],R=l[b],I=R.poly[M],B=R.poly[(M+1)%R.poly.length];l.forEach((z,N)=>{f[N]&&z.poly.forEach((K,Z)=>{!p(N,Z)||N===b&&Z===M||$.push({a:K,b:z.poly[(Z+1)%z.poly.length],i:k[N],pris:!1})})});const O=(z,N)=>Math.abs(z[0]-N[0])<.01&&Math.abs(z[1]-N[1])<.01,U=[I,B];let J=B,j=[B[0]-I[0],B[1]-I[1]];for(let z=0;z<=$.length&&!O(J,I);z++){let N=null,K=1/0;for(const Z of $){if(Z.pris||!O(Z.a,J))continue;const ie=[Z.b[0]-Z.a[0],Z.b[1]-Z.a[1]],he=Math.atan2(j[0]*ie[1]-j[1]*ie[0],j[0]*ie[0]+j[1]*ie[1]);he<K&&(K=he,N=Z)}if(!N)return null;N.pris=!0,U.push(N.b),J=N.b,j=[N.b[0]-N.a[0],N.b[1]-N.a[1]]}if(!O(J,I))return null;U[U.length-1]=I;for(const z of $)z.pris||F.push({base:[z.a,z.b],cases:[z.i,z.i]});const{haut:Y,bas:X}=oy(U,w),ve=[Y,X].map(z=>{const[N,K,Z]=z,ie=Math.hypot(K[0]-N[0],K[1]-N[1])<Ht.recolle,[he,Me]=ie?[K,Z]:[N,K];return Me&&Me[0]-he[0]<-.5*Math.abs(Me[1]-he[1])?null:he});if(!ve[0]||!ve[1]||(w=[ve[0],ve[1]],!S(R.poly,C,w[0][1],w[1][1])))return null;{const z=Math.min(w[0][0],w[1][0])-.5,N=w[0][1]-eh,K=w[1][1]+eh;for(let Z=1;Z<U.length;Z++)if(Y5(U[Z-1],U[Z],z,N,K))return null}return{cases:P,cote:n,entree:k[b],contour:Vq(U,r),bouche:w,xEntree:C,fixes:F,grille:null,creusage:{suite:Ht.suite,porte:Ht.porte}}}function Gq(e,t,n,o,r,s){const i=n,a=Sk(n);if(a<r+2)return null;const c=Ek(n,o),l=Math.min(t*Zi.hauteur/2,e*Zi.largeur/2),f=Math.max(2,Math.floor(l/i-Zi.coeur)),d=B=>(Zi.coeur+B-1)*i,h=[1,Zi.premier];for(let B=2;B<=f;B++){const O=h[B-1],U=2*Math.PI*(d(B)+i/2)/O,J=2*d(B)*Math.sin(Math.PI/(2*O));h.push(U>Zi.dedouble*i&&J>=c?O*2:O)}const p=[0];for(let B=1;B<=f;B++)p.push(p[B-1]+h[B-1]);const m=h[f],g=(B,O)=>{const U=h[B];return p[B]+(O%U+U)%U},y=B=>m/h[B],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=B=>A+(B%m+m)%m*x,C=(B,O)=>{const U=w(O);return[b+B*Math.cos(U),M+B*Math.sin(U)]},E=(B,O)=>[b+B*Math.cos(O),M+B*Math.sin(O)],k=(B,O,U)=>{const J=Math.max(2,Math.ceil((U-O)*x*B/4)),j=w(O),Y=[C(B,O)];for(let X=1;X<J;X++)Y.push(E(B,j+(U-O)*x*X/J));return Y.push(C(B,U)),Y},P=d(f+1),T=Math.asin(a/P),S=E(P,Math.PI-T),F=E(P,Math.PI+T),$=()=>{const B=Math.max(1,Math.ceil((x/2-T)*P/4)),O=w(0),U=w(1),J=[C(P,0)];for(let j=1;j<B;j++)J.push(E(P,O+(Math.PI-T-O)*j/B));J.push(S,F);for(let j=1;j<B;j++)J.push(E(P,Math.PI+T+(U-Math.PI-T)*j/B));return J.push(C(P,1)),J},R=[];{const B=d(1),O=y(1),U=Array.from({length:Zi.premier},(J,j)=>k(B,j*O,(j+1)*O));R.push({x:b,y:M,poly:U.map(J=>J[0]),nb:U.map((J,j)=>g(1,j)),arcs:U,fin:U.flatMap(J=>J.slice(0,-1))})}for(let B=1;B<=f;B++){const O=h[B],U=y(B),J=d(B),j=d(B+1);for(let Y=0;Y<O;Y++){const X=Y*U,ve=X+U,z=[],N=[],K=[];if(B===f){const Ue=B===f&&Y===0?$():k(j,X,ve);z.push(Ue[0]),N.push(-1),K.push(Ue)}else{const Ue=h[B+1]/O,kt=y(B+1);for(let ke=0;ke<Ue;ke++){const pe=k(j,X+ke*kt,X+(ke+1)*kt);z.push(pe[0]),N.push(g(B+1,Y*Ue+ke)),K.push(pe)}}z.push(C(j,ve)),N.push(g(B,Y+1)),K.push(null),z.push(C(J,ve)),N.push(B===1?0:g(B-1,Math.floor(Y*h[B-1]/O))),K.push(k(J,X,ve).reverse()),z.push(C(J,X)),N.push(g(B,Y-1)),K.push(null);const Z=[];z.forEach((Ue,kt)=>{const ke=K[kt];ke?Z.push(...ke.slice(0,-1)):Z.push(Ue)});const ie=w(X)+U*x/2,[he,Me]=E((J+j)/2,ie);R.push({x:he,y:Me,poly:z,nb:N,arcs:K,fin:Z})}}const I=[];for(let B=0;B<m;B++){const O=R[g(f,B)].arcs?.[0];I.push({base:O,graine:s(),chute:s(),rebours:!1})}return{cases:R,cote:n,entree:g(f,0),contour:I,bouche:[F,S],xEntree:Math.max(F[0],S[0])+a+1,fixes:[],grille:null}}function zq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=fd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function Vq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function Jq(){const e=Dq();if(e)return e;const t=u.width,n=u.height,o=Ke.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Ve,xD:t+Ve}}let $1=0;const sy=(e,t,n)=>e+(t-e)*n,Wq=(e,t,n)=>{const o=V((n-e)/(t-e),0,1);return o*o*(3-2*o)},vt=(e,t)=>e+Math.random()*(t-e),ge=(e,t)=>e.pts[t],Il=e=>e.cote==="bleue"?-1:1;function Hq(e){const t=V(e,0,1);return V(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function Yq(e){let t=ql(e);const n=iv(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=av(t,n),o++;return Math.max(1,o)}function ov(e){if(e.cote==="bleue")return e.bord0+u.dlXG+Ve;const t=u.dlLab,n=u.width+Ve;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function Va(e,t,n){if(t<e.arc){const o=-Math.PI/2+Il(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Vc(e,t,n){const o=ge(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function Xq(e,t){return Wq(e.necrose,e.cede,t)}function Pk(e,t,n){return t>=Ee.jonction||n>=e.cede?0:Xq(e,n)*(1-t/Ee.jonction*.6)}function Kq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ee.points,c=u.dlFilD,l=Math.round((o<0?Ee.cedeBleue:Ee.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-Ee.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Va(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=V(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(vt(Ee.boutMin,Ee.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ge(f,g-1).coupe=0),p=g-1}}return f}function Zq(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=Yq(e),u.dlRetrait={bleue:!1,rouge:!1},$1=u.dlS,te())return;const t=Jq();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(Kq(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function e_(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function ym(e){u.dlGrains.length<Ee.grains&&u.dlGrains.push(e)}function X5(e,t,n){ym({k:"fibre",cote:e.cote,x:t-Il(e),y:n,vx:-Il(e)*vt(15,65)/60,vy:vt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function Tk(e,t,n,o,r){const s=Math.round(vt(30,42));ym({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:vt(.6,1.3)})}function iy(e,t,n,o){ym({k:"cendre",cote:e.cote,x:t,y:n,vx:vt(o?-30:-18,o?30:18)/60,vy:(vt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:vt(.45,1)})}function t_(e,t,n,o){const r=Math.round(vt(Ee.poussiereTientMin,Ee.poussiereTientMax)),s=r+36;ym({k:"cendre",cote:e.cote,x:t,y:n,vx:vt(-6,6)/60,vy:(vt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:vt(.5,1.1),tient:r,suit:o})}function ay(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)Dk(e,r,s,t);e.cote==="rouge"&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,t));const n=1/(60*Ee.sous),o=ge(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ge(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Il(e):-Il(e);s.px=s.x-a*Ee.fouet*i*n}}function Dk(e,t,n,o){if(ge(e,t).chute===1/0){for(let r=t;r<=n;r++)ge(e,r).chute=o;for(let r=t;r<n;r++)ge(e,r).mort=o+vt(Ee.boutVieMin,Ee.boutVieMax);t-1===e.iM&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,o))}}function n_(e,t,n){const o=u.height,r=u.dlS,s=ov(e),i=t.xPente-pd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*V(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=V((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:sy(dd(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:sy(hd(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,V(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,V(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ge(e,h).s&&Dk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ge(e,e.iM).s,ay(e,n))}function o_(e,t){for(let s=0;s<=e.fin;s++)ge(e,s).chute=Math.min(ge(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(vt(3,e.fin-3));ge(e,i).coupe=Math.min(ge(e,i).coupe,t+Math.round(vt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ge(e,s).mort=t+sy(Ee.defaitMin,Ee.defaitMax,V(i,0,1))*vt(.85,1)}}function r_(e,t){const n=u.dlS,o=u.dlXG,r=u.width+Ve,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-pd(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[dd,hd]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function s_(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function i_(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=$1-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+Ve;for(let f=3;c&&f<=e.fin;f++){const d=ge(e,f);if(d.x<l&&ff(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of r_(t,c))for(let p=3;p<=e.fin;p++){const m=ge(e,p),g=n[p];if(s_([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ge(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ge(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ge(e,f),h=ge(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ee.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?t_(e,y+vt(-1.2,1.2),b+vt(-1.2,1.2),a):iy(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ge(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=vt(10,50)/60;Tk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function a_(e,t,n){const o=e.pts.length-1,r=Il(e),s=1/(60*Ee.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<Ee.sous;f++){for(let d=0;d<=o;d++){if(Vc(e,d,t))continue;const h=ge(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ee.bombe:-r*Ee.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,C]=h.ph;g+=Ee.tord*(Math.sin(7.3*l+A)+.7*Math.sin(12.9*l+w)),y+=Ee.tordY*Math.sin(9.1*l+C)}const b=p?Ee.amortiChute:Ee.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Ee.g+y)*i}for(let d=0;d<Ee.iterations;d++){if(a){const h=ge(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ge(e,h);if(p.coupe<=t)continue;const m=ge(e,h+1),g=c*(1+.9*Pk(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Ee.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=ge(e,h);Vc(e,h,t)?[p.x,p.y]=Va(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Vc(e,f,t)||ge(e,f-1).coupe<=t||ge(e,f).coupe<=t)continue;const d=ge(e,f-1),h=ge(e,f),p=ge(e,f+1),m=((d.x+p.x)/2-h.x)*Ee.lisse,g=((d.y+p.y)/2-h.y)*Ee.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ge(e,f);Vc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ge(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function c_(e,t,n){const o=ov(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*Hq(t/Math.max(1,Ee.decolle*u.dlFilD)),e.sHaut>=e.long&&ay(e,t)):n?n_(e,n,t):ay(e,t),e.lache<0)){const[s,i]=Va(e,e.sHaut,o);if(e.sHaut>0&&X5(e,s,i),e.sBas<e.long){const[a,c]=Va(e,e.sBas,o);X5(e,a,c)}}t>=e.cede&&ge(e,0).chute===1/0&&o_(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(a_(e,t,o),e.cote==="rouge"&&n&&i_(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ge(e,Math.floor(Math.random()*Ee.jonction));Tk(e,s.x,s.y,vt(-18,18)/60,vt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ge(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ge(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&iy(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)iy(e,c,l,!0)}}function l_(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ge(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function u_(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)c_(r,e,t);u.dlFils=u.dlFils.filter(r=>!l_(r,e));const n=u.dlS-$1;$1=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const bm=6,Bk=Math.PI/6,K5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Bh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function Z5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function e4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function Rk(e,t,n,o,r){const s=Z5(e,t,n),i=Z5(e,t,o),a=e4(e,t,n),c=e4(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function rv(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const f_=Math.PI/9;function I1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=rv(e[a-n],e[a],e[a+n]),s>f_))break}return r}function t4(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=rv(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Bh(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(I1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(I1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)l.push(e[f++]);for(l.push(...Rk(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)l.push(e[f++]);return l}function n4(e,t,n=bm){const o=Bh(e),r=Bh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,I1(a,c,-1,l),I1(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=Bh(a),h=Rk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const o4=()=>!1;function d_(e,t=bm,n=!1,o=Bk,r=o4,s=o4){const i=[];for(const a of e){const c=i[i.length-1];(!c||!K5(c,a))&&i.push(a)}if(n){for(;i.length>2&&K5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return t4([d,...h,d],t,o,r,s)}return i.length<3?i:t4(i,t,o,r,s)}const h_=.12,r4=.14;function s4(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function Fk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function p_(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function m_(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=p_(Fk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-r4,Math.min(r4,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*h_}}}const Ve=.75,nr=e=>{const t=V(e,0,1);return t*t*(3-2*t)};function Ja(){return oe.boule+.75}function g_(e){return Math.max(0,(e-2*Ja()-1)/2)}function y_(e,t,n){let o=Math.max(5,Math.floor(t*oe.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*oe.largeur,r*oe.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-oe.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Ve,xPente:Math.min(l-n,Math.max(n,e*oe.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function i4(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=S0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-oe.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Ve,xPente:Math.min(f-n.cote,Math.max(n.cote,e*oe.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const b_=["rectangle","grille","voronoi","rond"];function x_(e,t=Ie){const n=b_.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*v_(e,t,n,o,r){if(o==="rond"){const i=Gq(e,t,n,Ja(),De,r);if(i)return{plan:i4(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=jq(e,t,n,o,r,Ja(),De);if(a)return{plan:i4(e,t,a),forme:a};yield}const s=y_(e,t,n);return{plan:s,forme:$q(s)}}let $k=null;function hae(e){$k=e}function dd(e,t,n){return n>=e.xBouche?null:Ik(e,n,t/2-e.demi,e.milieu-e.g)}function hd(e,t,n){return n>=e.xBouche?null:Ik(e,n,t/2+e.demi,e.milieu+e.g)}function pd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function Ik(e,t,n,o){const r=pd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const hl=e=>1<<e;function sv(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function a4(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of sv(e,s))e.ouvert[s]&hl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Wa(e,t){const n=e.cases[t];return[n.x,n.y]}function M_(e,t){return sv(e,t).filter(([,n])=>e.ouvert[t]&hl(n)).length}function w_(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const k=t()<o?f.length-1:Math.floor(t()*f.length),P=f[k],T=sv(e,P).filter(([$])=>!l[$]);if(!T.length){f.splice(k,1);continue}const[S,F]=T[Math.floor(t()*T.length)];c[P]=c[P]|hl(F),c[S]=c[S]|hl(s[S].nb.indexOf(P)),l[S]=1,f.push(S)}const d=a4({cases:s,ouvert:c},i),h=Array.from({length:a},(k,P)=>P).filter(k=>k!==i&&M_({cases:s,ouvert:c},k)===1).sort((k,P)=>d[P]-d[k]),p=h[Math.floor(h.length*r)]??a-1,m=a4({cases:s,ouvert:c},p),g=ry(e.contour.map(k=>k.base),e.contour.map(k=>k.rebours)),[y,b,M,x]=S0(g),A={x0:y,y0:b,x1:M,y1:x},w=oy(g,e.bouche);let C=e.cote;s.forEach((k,P)=>{k.poly.forEach((T,S)=>{if(!(c[P]&hl(S)))return;const F=k.poly[(S+1)%k.poly.length];C=Math.min(C,Math.hypot(F[0]-T[0],F[1]-T[1]))})});const E={cases:s,cote:e.cote,ploie:g_(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:T2(s.map(k=>S0(k.fin??k.poly)),A,e.cote,0),seauxMurs:T2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=L_(E,e.fixes,t),E.joints=A_(E.murs,g),e.grille||(E.contour=k_(e.contour,E.joints),E.enroule=oy(ry(E.contour.map(k=>k.base),E.contour.map(k=>k.rebours)),e.bouche)),E.seauxMurs=T2(E.murs.map(k=>S0(k.base)),A,e.cote,2*Ja()+E.ploie),E}function A_(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=fd(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function C_(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function qk(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function k_(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function L_(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=Wa(e,e.entree),[d,h]=Wa(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-l,x-f)<=Math.hypot(A-l,w-f)?b:[...b].reverse(),[k,P]=E[0],[T,S]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(k-d,P-h)<=Math.hypot(T-d,S-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&hl(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function Ha(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+l)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=P=>{const T=Math.pow(Math.sin(Math.PI*P),1.3),S=Math.sin(Math.PI*P+o*.03+t*6);return r*n*T*(.8*x+.2*S)},w=[];if(e.length===2){for(let P=0;P<=s;P++){const T=P/s,S=A(T);w.push([i+f*T+p*S,a+d*T+m*S])}return w}const C=[0];for(let P=1;P<e.length;P++){const[T,S]=e[P-1],[F,$]=e[P];C.push(C[P-1]+Math.hypot(F-T,$-S))}const E=C[C.length-1];let k=1;for(let P=0;P<=s;P++){const T=P/s,S=T*E;for(;k<e.length-1&&C[k]<S;)k++;const[F,$]=e[k-1],[R,I]=e[k],B=Math.hypot(R-F,I-$)||1,O=P===s?1:(S-C[k-1])/B,U=A(T);w.push([F+(R-F)*O-(I-$)/B*U,$+(I-$)*O+(R-F)/B*U])}return w}function md(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(V((e-oe.mouDebut)/(1-oe.mouDebut),0,1),1.2)}function _k(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=V(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function c4(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=_k(e,t,s,i,a,c);l&&o(l)}}function Ok(e){return Math.ceil(gm(e)/4)}function E_(e,t,n,o,r){const s=Ja(),i=e.ploie,a=Lk(e.seauxMurs,t.x,t.y);for(const c of e.contour)c4(t,s,Ha(c.base,c.graine,n,o,i,Ok(c.base)),r);for(const c of a){const l=e.murs[c];c4(t,s,Ha(l.base,l.graine,n,o,i),r)}S_(e,t,s)}function S_(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=fd(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=ff(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function P_(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*oe.elan)*(1-oe.frottement),i.vy=(i.vy+o*oe.elan)*(1-oe.frottement);const a=Math.hypot(i.vx,i.vy);a>oe.vMax&&(i.vx*=oe.vMax/a,i.vy*=oe.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,E_(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+oe.rebond)*d*l,i.vy-=(1+oe.rebond)*d*f)});return i}function Pa(e){return e.cote*.42}function T_(e,t,n){const[o,r]=Wa(e,e.sortie);return Math.hypot(t-o,n-r)<Pa(e)}function q1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>Ha(l.base,l.graine,t,n,o,Ok(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(qk(e,g[0],g[1])||rv(p[p.length-2],g,m[1])<=Bk)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=n4(s[f],s[l]);continue}const[y,b]=n4(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function Uk(e,t,n){return ry(q1(e,t,n),e.contour.map(o=>o.rebours))}function Nk(e,t,n){const o=oe.sortie,r=Pa(e);if(n<o.effaceFin){const[a,c]=Wa(e,e.sortie),l=V((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=V((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*nr((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=V((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=V((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=V((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function xm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return D_(h)}function D_(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function B_(e,t,n){return t+n>=e.xGoulot}function R_(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return nr(Math.min(1,e/oe.paniqueMonte))}return 0}function F_(e){return e.xEntree-Ja()+.5}function Qk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=dd(e,t,f+m),y=hd(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=V(s,d+i,Math.max(d+i,h-i));return[l,p]}function iv(e,t){const n=e/(oe.arriveeMax-oe.freinage/2);return Math.max(.5,t,n)}function av(e,t){const n=Math.max(.5,t),o=n*oe.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function gd(e){const t=1-u.dlS/ql(e);return V((t-.45)/.5,0,1)}function jk(e,t){return nr((e-.1-.6*t)/.3)}function $_(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,pn=null,lc(),dm()}let pn=null;function I_(){const e=u.width,t=u.height;if(pn&&(pn.W!==e||pn.H!==t)&&(pn=null),!pn){const n=u1("formeDedale"),o=$k??x_(u.dlForme,n),r=u1("dedale");pn={W:e,H:t,forme:o,rng:r,essais:v_(e,t,Gk(oe.cases),o,r),trace:null}}if(!pn.trace){const n=pn.essais.next();return n.done&&(pn.trace=n.value),!1}return!0}function Gk(e){return e[Math.min(u.dlCompte,e.length-1)]}function q_(){const e=I_(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<oe.blanc||!e||!pn?.trace)return;const{plan:o,forme:r}=pn.trace;u.dlForme=pn.forme,u.dlPlan=o,u.dlLab=w_(r,pn.rng),pn=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=ql(o),u.dlXG=-Ve,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(Gk(oe.chrono)*60),u.dlChrono=u.dlChronoMax,Zq(o)}function ql(e){return u.width+Ve-e.xPente+pd(e)+10}function yd(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,e_(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,td(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=h8,u.invulnTimer=90)}function __(e){(u.dlBoule>0||O_(u.dlS,iv(ql(e),u.currentSpeed))<=oe.mue+oe.roulade||B_(e,u.birdX-u.dlS,De))&&zk()}function O_(e,t){let n=0;for(;e>0&&n<1e4;)e=av(e,t),n++;return n}function zk(){const e=u.dlBoule+1/oe.mue;u.dlBoule=e>1-1e-9?1:e}function U_(){return De+(Ja()-De)*u.dlBoule}function N_(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:dd(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:hd(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function Q_(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*oe.elan)*(1-oe.frottement),c.vy=(c.vy+i*oe.elan)*(1-oe.frottement);const l=Math.hypot(c.vx,c.vy);l>oe.vMax&&(c.vx*=oe.vMax/l,c.vy*=oe.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+oe.rebond)*p*d,c.vy-=(1+oe.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of N_(e,t,n,o,c.x,a)){const w=_k(c,a,b,M,x,A);w&&f(w)}const[h,p]=Qk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function j_(e,t,n,o){const r=u.birdX,s=u.birdY;__(e);const i=U_();if(u.dlBoule>0){const a=o>1?1/o:1,c=Q_(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=xm(u.dlRot,c.x-r,c.y-s,oe.boule);return}if(o>.001){const a=vi*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=Qk(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function G_(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!Rx(u)&&(u.dlTimer--,u.dlTimer<=0&&$_());return}if(u.dlPeurT++,u.dlPhase==="calme"){q_();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){yd(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=av(u.dlS,iv(ql(o),u.currentSpeed));const i=1-u.dlS/ql(o);u.dlXG=-Ve+(F_(o)+Ve)*i,j_(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/oe.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){zk(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=P_(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,md(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=xm(u.dlRot,l.x-a,l.y-c,oe.boule),T_(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*oe.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=Wa(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-nr((s/oe.porte-.05)/.4),s>=oe.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,W_(r));return}if(u.dlPhase==="teleporte"){H_(r,s);return}z_(s)}function z_(e){const t=yr;if(e===t.detache&&(yC()||(u.lives--,u.lives>0&&u.coups++),WF(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){cv(e),e>=t.finPartie&&(u.lives=0,Ii(),yd(!1),uc.onDeath());return}e>=t.detache&&!te()&&u.porteur?V_(e):J_(e)}function V_(e){const t=yr,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)wC(n,o,r);if(e<t.accroche){cv(e);return}const[s,i]=GF(n,o,r);e>t.accroche&&(u.dlRot=xm(u.dlRot,s-u.birdX,i-u.birdY,oe.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+oe.boule*3?0:1,e>=li.mue&&(u.dlBoule=Math.max(0,1-(e-li.mue)/t.formation)),e>=li.mueFin&&(u.lookX=0,u.lookY=-1),e>=li.vol&&yd(!0)}function J_(e){const t=yr.repli;if(e<t.remonte){cv(e);return}u.dlEchelle=1,rm(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&yd(!0)}function cv(e){e<=oe.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+oe.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function W_(e){const t=md(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...q1(e,t,n).map((r,s)=>s4(r,e.contour[s].chute)),...e.murs.map(r=>s4(Ha(r.base,r.graine,t,n,o,10),r.graine))]}function H_(e,t){const n=oe.sortie,o=Nk(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Ve+.5}:null;for(const a of u.dlDebris)m_(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=Pa(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=V((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=xm(u.dlRot,c-u.birdX,0,oe.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-V(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&yd(!0)}const vm=-1,Vk=-2,l4=new WeakMap;function qi(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function Y_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const th=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function X_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=fd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function K_(e,t){const n=t[0],o=t[t.length-1],r=Y_(t);for(const a of Lk(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(th(l,n)&&th(f,o)||th(l,o)&&th(f,n))return a}let s=Vk,i=.05;return e.contour.forEach((a,c)=>{const l=X_(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function Z_(e,t){const n=gm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function Jk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=qi(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function Wk(e,t,n,o){const r=Jk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function Hk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function Yk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function u4(e,t,n){const o=qi(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const eO=.7;function f4(e,t,n){const o=qi(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>eO*Math.abs(i-r)}function bd(e){const t=l4.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(gm(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?vm:K_(e,qi(l,b));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=S0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,b=l.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=Wk(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:Z_(qi(l,h[1].k),1.5),yc:h[1].y})}),l4.set(e,a),a}function xd(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-oe.effondre):0}function d4(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return gd(e)>0;case"jeu":case"porte":return!0;case"effondre":return xd()===0;default:return!1}}function Mm(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return nr(gd(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-nr(xd()/(xn.retombee*60));default:return 0}}function tO(){const e=u.dlLab,t=Mm();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=bd(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||ff(l,f-n,d)||ff(l,f-n,d-h))}}const nh=0,cy=1,e0=2,pl=3,dr=xn.gouttes*2,nO=169,h4=1.2,oO=.035;function Xk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Kk=(()=>{const e=Xk(53);return Array.from({length:dr},()=>({l:4+e()*5,v:e()}))})();function rO(){return{lab:null,alea:Xk(4321),x:new Float32Array(dr),y:new Float32Array(dr),al:new Float32Array(dr),mode:new Uint8Array(dr).fill(pl),dir:new Int8Array(dr),cible:new Float32Array(dr),ici:new Int16Array(dr),bord:new Int16Array(dr)}}function Zk(e){return Math.min(dr,Math.round(xn.gouttes*e.cases.length/nO))}function eL(e,t,n,o){return Ha(e.base,e.graine,t,n,o,e.n)}function tL(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=eL(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:Hk(h,t)}function nL(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(u4(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==vm)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return u4(f,p,d)?{i:l,k:p,passe:!0}:null}function sO(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(f4(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=nL(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(f4(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===vm)return{d:b,ligne:qi(A,x.k)};if(w===Vk)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=iO(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const p4=1.5;function iO(e,t){const[n,o]=Yk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-p4){a=d;continue}a=f===h?l:l+(d-l)*(i-p4-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function m4(e){e.lab=null,e.mode.fill(pl),e.al.fill(0)}function aO(e){const t=u.dlLab;if(!t){e.lab&&m4(e);return}e.lab!==t&&(m4(e),e.lab=t);const n=Mm(),o=xd()>0,r=bd(t),{cases:s}=t,i=Zk(t),a=md(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>tL(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+Kk[p].v*.8)*xn.chute;if(m===pl){if(n<=0||o||e.alea()>oO)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),C=x+w+e.alea()*(A-2*w),E=Jk(s[M],C)[0];if(!E)continue;const k=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(k>=0?h(k,C,E.y):E.y)+2,e.mode[p]=nh,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?pl:nh;continue}if(m===nh){const M=e.x[p];let x=e.y[p]+y;const A=Wk(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=e0;else{const w=r.bords[b]?.[A.k];if(w>=0){const C=h(w,M,A.y)-h4;if(x>=C){x=C;const E=sO(t,r,b,A.k,e.alea);E?(e.mode[p]=cy,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=e0}}else x>=A.y&&(w===vm?e.ici[p]=s[b].nb[A.k]:e.mode[p]=e0)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===cy){const M=e.dir[p],x=e.x[p]+M*xn.glisse;let A=b,w=e.bord[p],C=!1;for(let E=0;E<32;E++){const[k,P]=Yk(qi(s[A],w));if(M<0?x>=k:x<P)break;const T=nL(t,r,A,w,M);if(!T){C=!0;break}A=T.i,w=T.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,C)e.mode[p]=e0;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,x,Hk(qi(s[A],w),x))-h4);const k=e.cible[p];(M>0?x>=k:x<=k)&&(e.mode[p]=nh)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=pl)}}}function cO(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?gd(e):1,s:t?u.dlS:0,tau:xd(),mol:md(),q:u.dlJeuT,reduit:te()}}const g4=14;function lO(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*gm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function uO(e,t){const n=bd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:jk(t.f,a.rang);d>.001&&i.push(lO(a.base,d));continue}const c=eL(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=g4*(1-Math.exp(-l/g4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const oL=5;function fO(e,t,n,o){const r=bd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:tL(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+xn.respire*.35*Math.sin(n*.021+i*1.7),p=xn.brumeHaut*e.cote*h*(1-o/oL),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function dO(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[Uk(e,t.mol,t.q)]}const An=16,D2=8,B2=4;let Yr=null;function hO(e,t){if(!Yr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Yr={c:n,x:o}}return(Yr.c.width!==e||Yr.c.height!==t)&&(Yr.c.width=e,Yr.c.height=t),Yr.x}function qu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function pO(e,t){const n=u.dlLab,o=u.dlPlan,r=Mm();if(!n||!o||r<=.001)return;const s=bd(n),i=cO(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?Uk(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const $ of y?[y]:dO(n,i))qu(e,[$],m,g),e.fill();e.globalAlpha=1;const b=c>0?nr(c/(xn.retombee*60)):0,M=l?1:1+(xn.resserre-1)*(1-r),x=xn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/xn.flou,C=Math.ceil((h+2*An)*w),E=Math.ceil((p+2*An)*w),k=hO(C,E);if(!k||!Yr)return;k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.globalAlpha=1,k.clearRect(0,0,C,E),k.setTransform(w,0,0,w,(An-f)*w,(An-d)*w);const P=s.droit||c>0?null:y??n.tour;P&&(k.save(),qu(k,[P]),k.clip()),k.strokeStyle="#000",k.fillStyle="#000",k.lineCap="butt",k.lineJoin="round";const{couches:T,debout:S}=uO(n,i);for(let $=0;$<D2;$++){const R=($+1)*x/D2;k.globalAlpha=.04+.42*(1-$/D2),k.lineWidth=R,qu(k,T,0,R/2),k.stroke()}for(let $=0;$<B2;$++){const R=($+1)*x*.5/B2;k.globalAlpha=(.06+.5*(1-$/B2))*xn.debout,k.lineWidth=R,qu(k,S,-R/2,0),k.stroke()}for(let $=0;$<oL;$++)k.globalAlpha=xn.brume*.24*(a?r:1),qu(k,fO(n,i,t.image,$)),k.fill();P&&k.restore();const F=k.createLinearGradient(0,d,0,d+p);t.teintes.forEach(($,R)=>F.addColorStop(R/Math.max(1,t.teintes.length-1),$)),k.globalCompositeOperation="source-in",k.globalAlpha=1,k.fillStyle=F,k.fillRect(f-An,d-An,h+2*An,p+2*An),e.globalAlpha=A,e.drawImage(Yr.c,0,0,(h+2*An)*w,(p+2*An)*w,m+f-An+i.s,g+d-An,h+2*An,p+2*An),e.globalAlpha=1}function mO(e,t,n,o,r){const s=t.lab;if(!s)return;const a=xd()>0?1:Mm();if(a<=0)return;const c=Zk(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===pl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,b=Kk[p].l;e.moveTo(g,y),t.mode[p]===cy?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===e0?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(xn.encreGouttes*a*d/f),e.stroke())}}const R2=2026,gO=7e3,yO=2200,oh=1500,y4=10,ml=.4,bO=2,xO=8e6;function vO(e,t,n){return n*ml+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function MO(e,t,n){const o=e*2*t*(1+2*ml),r=Math.min(bO,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(xO/o)):r}function*wO(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*ml),i=MO(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=Jo(R2),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=$e.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const C of[0,-s,s])if(!(C&&(M+C+x<=0||M+C-x>=s)))for(const E of[-r,0,r]){const k=c.createRadialGradient(b+E,M+C,0,b+E,M+C,x);k.addColorStop(0,`rgba(${A},${w})`),k.addColorStop(1,`rgba(${A},0)`),c.fillStyle=k,c.fillRect(b+E-x,M+C-x,2*x,2*x)}},h=b=>vO(b,r,n);for(let b=0;b<6;b++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?$e.nebuleuses[0]:$e.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?$e.lueurs[0]:$e.lueurs[1],.07),b%y4===y4-1&&(yield)}for(let b=0;b<gO;b++){const M=l()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?$e.etoiles[0]:$e.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,x,l()<.94?.8:1.5,l()<.94?.8:1.5),b%oh===oh-1&&(yield)}for(let b=0;b<40;b++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,$e.poussiere,.5)}yield;for(let b=0;b<yO;b++){c.fillStyle=`rgba(${$e.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),b%oh===oh-1&&(yield)}const p=r*.3,m=n*ml+n*.22,g=n*.07;AO(c,r,s,{x:p,y:m,r:g},Jo(R2+1)),yield,CO(c,p,m,g,i,Jo(R2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*ml,densite:i}:null}function AO(e,t,n,o,r){const s=$e.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?$e.etoiles[0]:$e.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function CO(e,t,n,o,r,s){const i=$e.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=$e.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=$e.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,C]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,C*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-C)*o,(w-C)*o,2*C*o,2*C*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,C=Math.sqrt(s())*.9,E=Math.cos(w)*C*o,k=Math.sin(w)*C*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,k,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(E,k,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,k,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const Xr=$e.filantes;function kO(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Xr.periode),r=Math.max(0,Xr.periode-Xr.duree),s=o*Xr.periode+ae(8,o,0,0)*r,i=(e-s)/Xr.duree;if(i<0||i>1)return null;const a=ae(8,o,1,0)<.5?-1:1,c=.25+ae(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Xr.course*t,h=a>0?t*(.08+ae(8,o,3,0)*.55):t*(.37+ae(8,o,3,0)*.55),p=n*(.06+ae(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,b=Xr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function LO(e,t,n,o,r,s){const i=kO(t,r,s);if(!i||i.eclat<=.01)return;const a=$e.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Xr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=Xr.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const ly=375,EO=(e,t,n)=>e+(t-e)*n,SO=(e,t)=>(e%t+t)%t,_1=4;function rL(){return{debut:Je,fin:Er()}}const PO=Array.from({length:_1},rL);function lv(e){return PO[e]??rL()}function TO(e,t){const{debut:n,fin:o}=lv(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function DO(e,t){return t>=lv(e).fin}function sL(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function BO(e,t,n,o,r){return r.vit[e]*(n.d0+sL(o,t))/n.s0}function RO(e,t,n){const o=e.cretes[t],r=SO(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return EO(o[s],o[s+1],r-s)}function FO(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function cr(e){const t=e.y+e.h*q.horizon,n=e.y+e.h*q.bas,o=q.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-q.boule),zb:o}}function Ta(e,t){const n=(t-e.za)/q.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function uv(e,t){const n=q.longueur,o=Math.floor((e+q.proche)/n-1)+1,r=Math.ceil((e+q.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,l=e+q.profondeur,f=j8({avance:e}),d=Sg(c,f),h=g1(c,f),p=Math.max(o,Math.min(r,Math.floor(l/n))),m=M=>M*n+n/2-q.entree,g=M=>Mo.courbe*(Sg(c,m(M))-d),y=M=>Mo.courbe*(g1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(l-p*n),i[b(p)]=-y(p)*(l-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const l=c*n-e,f=Math.max(q.proche,l),d=Math.min(q.loin,l+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/q.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:l,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function fv(e,t){const n=j8(e),o=-(Sg(e.table,n)/(Math.PI/2)*t.w*Mo.glisse),r=g1(e.table,n)/(Math.PI/4)*t.h*Mo.leve*Mo.glisse,s=ml*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function dv(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*_:0,r=xR(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*q.boule/s}}function $O(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*_):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const ht=(e,t)=>`rgba(${e.join(",")},${t})`,b4=4,x4=.03,_u=3,IO=.012,t0=(e,t)=>(e%t+t)%t,Ls=10.5,hv=.4,iL=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],pv=iL(W),fa=iL(Ze),qO=pv.map((e,t)=>Math.round(e+(fa[t]-e)*.42)),_O=pv.map((e,t)=>Math.round(e+(fa[t]-e)*.21));function mv(e,t,n,o,r){const s=te(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-nn.ecrase,1+nn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(W);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,ht(qO,.85*nn.volume)),l.addColorStop(.45,ht(_O,.5*nn.volume)),l.addColorStop(1,ht(pv,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?$B(r.balle,r.w,_*nn.flou*y):r.balle,M=nn.couture.force*(y?.4:1)/(f>1?1.25:1);qB(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=nn.couture.large*o*[.55,.8,1][A],e.strokeStyle=ht(fa,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,ht(q.sombre,0)),l.addColorStop(1,ht(q.sombre,.85*nn.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,ht(q.lumiere,.55*nn.verre)),l.addColorStop(1,ht(q.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,ht(fa,.35*nn.reflet)),l.addColorStop(1,ht(fa,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,ht(fa,.9*nn.reflet)),l.addColorStop(1,ht(fa,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=hv,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function OO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=Cx(e.roulis),s=Q8(e)%1*q.longueur/e.vitesse,i=Math.max(0,1-9*s),a=nn.cahots*t*Math.sin(Math.PI*i),c=nn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function UO(e,t,n){return new DOMMatrix().translateSelf(t.x+t0(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function NO(){return q.voile*q.paroi.voile}function uy(e,t,n,o){const r=te(),s=kx(t.sortie,r).verre,i=P8(t),a=Array.from({length:q.paroi.lignes.n},(R,I)=>OB(t.eclat,t.sortie,I,i,r)),c=Math.max(s,...a);if(c<=0)return;const l=s/c,f=a.map(R=>R/c),d=f.every(R=>R===f[0]),h=t,p=cr(n),{cx:m,cy:g,f:y}=p,b=q.cases,M=q.longueur,x=Math.PI*2/b,A=o?.rogne??n,w=q.paroi,C=w.lignes;e.save(),e.globalAlpha*=c,e.beginPath(),e.rect(A.x,A.y,A.w,A.h),e.clip();const E=(R,I,B,O=1)=>m+y*(O*Math.cos(R)+B)/I,k=(R,I,B,O=1)=>g-y*(O*Math.sin(R)+B)/I,P=[],T=uv(h.avance,h);for(const R of T){const{k:I,z0:B,z1:O,fondu:U}=R;if(o&&y/O>o.rayonMax)continue;const[J,j]=Ta(R,B),[Y,X]=Ta(R,O),ve=Lr(h,I),z=Lr(h,I-1),N=pe=>!!ve&&ve.trous[t0(pe,b)]===1,K=pe=>!!z&&z.trous[t0(pe,b)]===1,Z=pe=>{const Le=pe*x+h.tour,je=Le+x;e.moveTo(E(Le,B,J),k(Le,B,j)),e.lineTo(E(je,B,J),k(je,B,j)),e.lineTo(E(je,O,Y),k(je,O,X)),e.lineTo(E(Le,O,Y),k(Le,O,X)),e.closePath()};e.beginPath();for(let pe=0;pe<b;pe++)N(pe)||Z(pe);e.fillStyle=ht(q.verre,NO()*U*l),e.fill();const ie=Math.pow(Math.max(0,1-B/q.loin),C.fuite)*U;for(const pe of d?[-1]:f.map((Le,je)=>je)){const Le=f[Math.max(0,pe)];if(ie*Le<=.01)continue;const je=Zt=>{e.beginPath();for(let zr=0;zr<C.n;zr++){if(pe>=0&&zr!==pe)continue;const lr=h.tour+(zr+.5)*Math.PI*2/C.n+Zt;N(Math.floor(t0(lr-h.tour,Math.PI*2)/x))||(e.moveTo(E(lr,B,J),k(lr,B,j)),e.lineTo(E(lr,O,Y),k(lr,O,X)))}},wn=Math.max(C.fine,Math.min(C.epaisse,C.largeur/B));je(0),e.lineWidth=wn,e.strokeStyle=ht(q.clair,C.force*ie*Le),e.stroke(),je(C.filet.ecart),e.lineWidth=Math.max(C.fine*.7,wn*C.filet.largeur),e.strokeStyle=ht(q.clair,C.filet.force*ie*Le),e.stroke()}const he=I*M-h.avance,Me=(B+O)/2;if(ve?.givre&&he>q.proche&&Me<q.givre){const pe=Math.min(1,(q.givre-Me)/2)*U*l,Le=1/he,je=1/(he+M),wn=(R.xb-R.xa)/M,Zt=(R.yb-R.ya)/M,zr=R.xa-wn*R.za,lr=R.ya-Zt*R.za,Lu=(Pe,Su)=>m+y*wn+y*(Math.cos(Pe*x+h.tour)+zr)*(Le+(je-Le)*Su),Eu=(Pe,Su)=>g-y*Zt-y*(Math.sin(Pe*x+h.tour)+lr)*(Le+(je-Le)*Su),{pointes:_n,cristaux:Vr}=ve.givre;e.beginPath();for(let Pe=0;Pe+5<_n.length;Pe+=6)e.moveTo(Lu(_n[Pe],_n[Pe+1]),Eu(_n[Pe],_n[Pe+1])),e.lineTo(Lu(_n[Pe+2],_n[Pe+3]),Eu(_n[Pe+2],_n[Pe+3])),e.lineTo(Lu(_n[Pe+4],_n[Pe+5]),Eu(_n[Pe+4],_n[Pe+5])),e.closePath();e.fillStyle=ht(q.pointe,.18*pe),e.fill(),e.lineWidth=.8,e.strokeStyle=ht(q.pointeTrait,.6*pe),e.stroke(),e.beginPath();for(let Pe=0;Pe+3<Vr.length;Pe+=4)e.moveTo(Lu(Vr[Pe],Vr[Pe+1]),Eu(Vr[Pe],Vr[Pe+1])),e.lineTo(Lu(Vr[Pe+2],Vr[Pe+3]),Eu(Vr[Pe+2],Vr[Pe+3]));if(e.strokeStyle=ht(q.cristal,.85*pe),e.stroke(),Me>.5){const[Pe,Su]=Ta(R,Me);for(let jd=0;jd<b;jd++)N(jd)&&P.push([I,jd,Me,Pe,Su])}}const Ue=t0(I,w.joint)===0&&D8(h.eclat,h.jointsAvant,I,R.za,i,r)==="la",kt=pe=>{e.beginPath();for(let Le=0;Le<b;Le++){const je=Le*x+h.tour;!pe&&N(Le)!==N(Le-1)&&(e.moveTo(E(je,B,J),k(je,B,j)),e.lineTo(E(je,O,Y),k(je,O,X))),(pe?!(N(Le)&&K(Le)):N(Le)!==K(Le))&&(e.moveTo(E(je,B,J),k(je,B,j)),e.lineTo(E(je+x,B,J),k(je+x,B,j)))}},ke=Math.max(.3,Math.min(2.4,1.4/B));for(const pe of Ue?[!1,!0]:[!1]){const Le=pe?w.jointForce:1;kt(pe),e.lineWidth=(pe?ke*.6:ke)+1.4,e.strokeStyle=ht(q.clair,q.lisere*Le*U*l),e.stroke(),e.lineWidth=pe?ke*.6:ke,e.strokeStyle=ht(q.sombre,.95*Le*U*l),e.stroke()}}if(P.length&&!te()){const R=h.age*_,I=Array.from({length:b4*_u},()=>[]);let B=0,O=0;const U=(j,Y,X,ve)=>{const z=Math.max(q.proche,Y);ve.push(E(j,z,B,X),k(j,z,O,X))};for(const[j,Y,X,ve,z]of P){B=ve,O=z;const N=(Y+.5)*x+h.tour,K=Math.pow(Math.max(0,1-X/q.loin),1.2)*.45*q.brume;for(let Z=0;Z<q.filets;Z++){const ie=es(j,Y,20,Z),he=es(j,Y,21,Z),Me=es(j,Y,22,Z),Ue=(R*.42+Z/q.filets+Me)%1,kt=.42*Math.sin(Math.PI*Ue)*K*Math.min(1,X/3);if(kt<IO)continue;const ke=Math.max(.8,Math.min(3.5,5/X))*(.6+he),pe=[];for(const wn of[Math.max(0,Ue-.05),Ue])if(wn<.72){const Zt=xt(wn/.72);U(N+(ie-.5)*x*5*(1-Zt),X+(he*1.6-.3)*M*5*(1-Zt),.97,pe)}else{const Zt=(wn-.72)/.28;U(N+(Me-.5)*x*.8*Zt,X+(Me-.5)*M*Zt,1+Zt*.9,pe)}if(Math.hypot(pe[2]-pe[0],pe[3]-pe[1])<1)continue;const Le=Math.min(b4-1,Math.floor(kt/x4)),je=Math.min(_u-1,Math.floor(ke/1.4));I[Le*_u+je].push(...pe)}}e.lineCap="round",e.strokeStyle=ht(q.brumeTeinte,1);const J=e.globalAlpha;I.forEach((j,Y)=>{if(j.length){e.globalAlpha=J*l*(Math.floor(Y/_u)+.5)*x4,e.lineWidth=(Y%_u+.5)*1.4,e.beginPath();for(let X=0;X+3<j.length;X+=4)e.moveTo(j[X],j[X+1]),e.lineTo(j[X+2],j[X+3]);e.stroke()}}),e.globalAlpha=J,e.lineCap="butt"}const S=dv(h,p),F=$O(h,te()),$=e.globalAlpha;if(e.globalAlpha=$*F*l,F>0&&(o?.zephyr??!0)){const R=te(),I=OO(h,S.r,R||h.chute>=0),B=S.x+I.x,O=S.y+I.y,U=S.r,J=()=>mv(e,B,O,U,{balle:h.balle,w:z8(h),contact:Cx(h.roulis),lisere:h.eclair>0?Mx:Ze});o?.balle?o.balle(e,B,O,U,J):J()}e.globalAlpha=$,e.restore()}const df=Math.PI*2,aL=(e,t,n)=>Math.max(t,Math.min(n,e)),fy=e=>{const t=aL(e,0,1);return t*t*(3-2*t)};function QO(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function cL(e,t,n,o=!1){const r=cr(n);return iI(o?Math.min(e,ZC):e,t,{x:r.cx,y:r.cy})}function jO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=cr(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Gr)*_;return{...a,couvre:!0,decal:v4(e,n,o),ciel:c}}case"retour":return{...a,decal:v4(e,n,o)};default:{const c=tr(e.gcT),l=cL(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=l.r>0?(1-fy((l.r-.85*d)/(.25*d)))*ok(e.gcT)*(1-c.entree):0;return{...a,sphere:l.r>0?l:null,echelle:l.r/id(t,i),couvre:f>=1||l.r>0&&QO(l,t),fondu:f,anneau:Math.min(1,Pl.anneau*h*(1+r)),largeur:Ct.point.contour*t.h/ne.ecranRef,fil:Pl.fil*(1-fy(c.entree/.6))}}}}function v4(e,t,n){const o=e.gcTube,r=o?fv(o,t):{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Gr)*_*q.derive)+r.x,y:r.y}}function lL(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Pl.pluie;return fy((e.gcT*_-t)/(n-t))}case"retour":return RI(Math.max(0,e.gcRetour)*_);default:return 1}}function gv(e=u){return e.gcPhase!=="none"}const Ou=3;function GO(e=u,t=null){const n=o=>Math.round(aL(o,0,1)*8)*Ou;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Ou]:DO(_1-1,e.gcT)?[3*Ou]:[];case"tube":case"choix":return[Ou];case"retour":return[2*Ou,n(uk(Math.max(0,e.gcRetour)*_))];default:return[]}}const uL=[1024,512,256,128,64];let Pr=null,n0=null,O1="",_l=[],Rh="",Ic=null;function yv(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(UO(e,{x:0,y:0},r)))}function*zO(e,t,n){const o=[];let r=null;for(const s of uL){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);yv(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,df),a.fill(),r=i,o.unshift(i),yield}fL(_l),_l=o}function fL(e){for(const t of e)t.width=0}function VO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==O1&&(O1=r,Rh="",Ic=null,n0=wO(e,t.w,t.h,o)),n0){const a=n0.next();a.done&&(Pr=a.value,n0=null);return}if(!Pr||!n.sphere)return;const s=id(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Rh&&(Rh=i,Ic=zO(Pr,n.fond,s)),Ic&&Ic.next().done&&(Ic=null)}function JO(){Pr=null,n0=null,O1="",fL(_l),_l=[],Rh="",Ic=null}function WO(e,t,n,o,r=0){if(u.gcPhase==="none")return O1&&JO(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=jO(u,s,i,te(),r);return a&&VO(e,s,a),a}function bv(e,t,n,o,r,s,i,a){Pr?(yv(Pr,n,o,t.fond,t.decal),e.fillStyle=Pr.motif):e.fillStyle=$e.fond,e.fillRect(r,s,i,a)}function HO(e,t,n){e.fillStyle=$e.fond,e.fillRect(0,0,t,n)}function YO(e,t,n,o){const r=t.sphere;bv(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&LO(e,t.ciel,0,0,n,o)}function XO(e,t,n,o){bv(e,t,t.fond,1,0,0,n,o)}function KO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=_l.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=uL[0]&&!_l.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,df),Pr&&!c?(yv(Pr,s,t.echelle,t.fond,t.decal),e.fillStyle=Pr.motif):e.fillStyle=$e.fond,e.fill()}if(t.anneau>.004&&ZO(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Pl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,df),e.lineWidth=Pl.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,bv(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function ZO(e,t,n,o){const[r,s,i]=Pl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,df),e.arc(t.x,t.y,t.r,0,df,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const M4=Math.PI*2,Fh=(e,t,n)=>Math.max(t,Math.min(n,e)),w4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],$h=(e,t=1)=>`rgba(${Math.round(Fh(e[0],0,255))},${Math.round(Fh(e[1],0,255))},${Math.round(Fh(e[2],0,255))},${t})`,rn=4,F2=3;function eU(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const l=M4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(l*t+M4*Hx(e,c,31,7))}),r*xe.monts.ondulation*o}function tU(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-rn;f<=t+rn;f+=rn){const d=f+o.dec;c.push(o.crete(d)+eU(o.i,d,o.per,s)+i-a*f)}const l=(f,d)=>{e.beginPath(),d&&e.moveTo(-rn,n+20),c.forEach((h,p)=>e.lineTo(-rn+p*rn,h+f)),d&&(e.lineTo(t+rn,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=xe.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<F2;h++){const p=1-(h+1)/F2;e.globalAlpha=d>0?1-p/d:1,d=p,l(f*(h/(F2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=xe.monts.perleLarg*s,d=xe.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=$h(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,l(h,!1),e.stroke();o.grain&&xe.monts.granulation>0&&(e.globalAlpha=xe.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function nU(e,t,n,o,r,s,i,a,c){const l=e.globalAlpha;if(a){const C=uk(o);if(C<=0)return;e.globalAlpha=l*C,c(e),e.globalAlpha=l;return}const f=n/375,d=S1(o,n),h=xe.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=C=>{const E=[];for(let k=-rn;k<=t+rn;k+=rn)E.push(d.y+AI(k,f)+C);return E},y=(C,E)=>{if(e.beginPath(),C.forEach((k,P)=>e.lineTo(-rn+P*rn,k)),E)for(let k=E.length-1;k>=0;k--)e.lineTo(-rn+k*rn,E[k]);else e.lineTo(t+rn,n+2),e.lineTo(-rn,n+2);e.closePath()},b=w4(r,s,Fh(d.y/n,0,1)),M=w4(b,i,-.6),x=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,$h(M,0)),A.addColorStop(1,$h(M,1)),e.fillStyle=A,y(g(-p-m),x),e.fill();const w=g(0);e.fillStyle=$h(M),y(x,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const A4=Math.PI*2,oU=(e,t,n)=>Math.max(t,Math.min(n,e)),Mc=e=>{const t=oU(e,0,1);return t*t*(3-2*t)},rh=ne.montee+ne.effondrement+ne.entree;function rU(e,t=!1){const n=wt(e)*_,o=ne.montee,r=tr(e).montee,s=rI(e),i=n>=0&&n<rh,a=1-Mc((n-vc.b)/Math.max(.05,rh-vc.b)),c=Mc((n-o)/Math.max(.1,vc.milieu-o)),l=(.25*Mc((r-.3)/.7)+.75*c)*a,f=i?pt.noircit*(1-ok(e)):0,d=i?pt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,pt.ondule/3),p=rh-pt.tourDuree,m=(n-p)/pt.tourDuree,g=m>0&&m<1&&pt.tours>0,y=ne.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:pt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:pt.allonge*Mc((n-(vc.milieu-y))/y)*(1-Mc((n-vc.milieu)/Math.max(.1,rh-vc.milieu))),angle:g?pt.tours*A4*Mc(m):0,vit:g?pt.tours*A4*6*m*(1-m)/pt.tourDuree:0}}function sU(e,t,n,o,r=pt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function iU(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}function aU(){return{x:0,y:0,w:Q.largeur,h:Q.hauteur}}function cU(){return{x:Q.origine.x,y:Q.origine.y,w:u.width,h:u.height}}function xu(e=u.gcT,t=te()){const n=Q.origine,o=`${e}|${+t}|${Q.largeur}|${Q.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=Uu.get(o);if(r)return r;const s=cL(e,aU(),cU(),t);return Uu.size>=lU&&Uu.delete(Uu.keys().next().value),Uu.set(o,s),s}const lU=8,Uu=new Map;function Ol(e=u.gcT,t=te()){const n=xu(e,t);return{x:n.x-Q.origine.x,y:n.y-Q.origine.y,r:n.r}}const uU=2;function rs(){return{x:-Q.origine.x,y:-Q.origine.y,w:Q.largeur,h:Q.hauteur}}function dL(){const e=cr({x:0,y:0,w:u.width,h:u.height});return id(rs(),{x:e.cx,y:e.cy})}function xv(e=te()){return{sphere:t=>Ol(t,e),rFin:dL(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function fU(){const e=Q.origine;return`${Q.largeur}|${Q.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const dU=Math.PI*2,wc=$e.fondRgb.join(","),hU=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function vv(e=u,t=te()){if(!hU(e))return null;const n=rU(e.gcT,t),o=OC(),r=Math.max(0,Math.min(1,(n.t-ne.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const U1={copie:0,pose:0,appels:0};function wm(e,t,n){U1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),U1.appels++}const C4=new WeakMap;function hL(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=C4.get(t);n||(n=document.createElement("canvas"),C4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),U1.copie+=n.width*n.height,n):null}function pL(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const mL=()=>(Q.hauteur||375)/ne.ecranRef;function gL(e,t,n,o,r,s,i){const a=mL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=hL(e);if(!c)return;const l=c.height/n,f=Q.hauteur||n,d=s.ondule*a,h=sU(f,o.y+r,d,s.t,d<pt.onduleFine?pt.bandes/2:pt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),pL(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*l,M=Math.min(c.height-b,(y-g)*l+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/l),wm(e.canvas,c.width,M))}e.restore()}const k4=new WeakMap;function yL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=k4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},k4.set(s,i));const a=Math.max(1,Math.round(s.width*pt.traineReduite)),c=Math.max(1,Math.round(s.height*pt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),pL(l,o.x,o.y,-r.vit*.025,1+r.allonge/pt.echos),l.globalAlpha=.24*(1-1/(pt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=pt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),U1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),wm(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function L4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function pU(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=mL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${wc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${wc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${wc},0)`),e.fillStyle=a,L4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${wc},${i})`),c.addColorStop(.6,`rgba(${wc},${.6*i})`),c.addColorStop(1,`rgba(${wc},0)`),e.fillStyle=c,L4(e,t,n,o,a)}}function mU(e,t,n,o,r){!o||!r||o.r<=0||(gL(e,t,n,o,0,r,!1),yL(e,t,n,o,r))}function gU(e,t,n){const o=vv();if(!o||!OC().surLeVol)return;const r=xu();if(r.r<=0)return;const s=Q.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,gL(e,t,n,i,s.y,o,!0),yL(e,t,n,i,o),e.restore()}let o0=!1;function yU(){return o0}function bU(e=document.body){const t=vv(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-dU*pt.tours)<1e-4){o0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),o0=!1);return}const o=xu(),r=Q.largeur,s=Q.hauteur,i=iU(n,o.x,o.y,r,s);o0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,o0=!0}let dy=null,Ih=null;function E4(){dy=null,Ih=null}const xU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function vU(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Ih&&E4(),null;const s=u.gcDefile;Ih!==s&&(E4(),Ih=s);const i=u.gcT,a=n();dy??={d0:t-sL(s,i),s0:e/ly};const c=dy,l=e/ly,f=Array.from({length:_1},(h,p)=>BO(p,i,c,s,a)*l),d=i>=lv(_1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-xU(TO(p,i)):1)}}const MU="nom-juste",Es=1200,Ul=1e3,bL=Math.round(Qe.de*oo),xL=Math.round(Ct.duree*oo)-bL,oi=[0,1,2].map(e=>Ct.calme+e*(Ct.onde.fin+Ct.entre)-(e===2?Ct.point.monte:0));function vL(e){for(let t=0;t<oi.length-1;t++)if(e<oi[t]+Ct.onde.fin)return oi[t];return oi[oi.length-1]}function wU(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*_;return t-vL(t)}const S4=Math.atan(Math.PI)/Math.PI,AU=1/(Math.sin(Math.PI*S4)*Math.exp(-S4));function CU(e,t,n){const o=Ct.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function qh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Ct.onde.queue||t<=0)return 0;const o=e.creux*AU*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function kU(e,t,n=Ct.onde.couture){const o=[],r=Math.max(0,e.R-Ct.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=qh(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=qh(e,y);if(Math.max(l,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=qh(e,f);c=Math.min(M,b),l=Math.max(M,b)}else c=Math.min(c,b),l=Math.max(l,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const P0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};oi[1]+Ct.onde.fin;function LU(e,t=Ct.point.coeurAcoup){const n=Ct.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*P0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*P0(e/n.monte):t+(1-t)*P0((e-n.monte)/n.retombe)}function EU(e,t,n=!1){const o=Ct.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<bL?xL+(e.gcT??0):-1;if(r<0)return null;const s=r*_,i=P0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*P0(s/o.grandit),c=vL(s),l=c===oi[oi.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*LU(s-c,l)}}function ML(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16;return{texte:n,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}const SU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function PU(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=jr,s=r.disperse*(1-r.ecart),i=SU((t-e.depart*r.disperse*r.ecart)/s);return{part:i,eclat:1-i,alpha:o?1-i:1}}function TU(e,t){const n=Math.max(0,Math.min(1,t)),o=jr.souffle*(.5+e.elan)*6.75*n*(1-n)*(1-n);return{dx:Math.cos(e.angle)*o,dy:Math.sin(e.angle)*o}}const DU="Esquive et retiens le chemin.";function wL(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:ae(11,o,1,0),v:ae(11,o,2,0),allume:ae(11,o,3,0),depart:ae(11,o,4,0),phase:ae(11,o,5,0)*Math.PI*2,taille:ae(11,o,6,0),angle:ae(11,o,7,0)*Math.PI*2,elan:ae(11,o,8,0)}))}function Mv(){const e=jr,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function BU(e,t=!1){const n=jr,o=e*_,r=Mv();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function $2(e,t,n,o,r,s,i=jr.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function RU(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(d,h,p,m=!0)=>{const g=Math.round(Math.max(0,Math.min(1,p))*100)/100,y=g>0?h:m&&d.textContent||"",b=`${y}|${g}`;r.get(d)!==b&&(r.set(d,b),d.textContent!==y&&(d.textContent=y),d.style.opacity=String(g),d.style.visibility=g>0?"":"hidden")},i=document.createTextNode(""),a=document.createElement("span");a.className="te-roue";const c=document.createElement("span");c.className="te-neuf",a.append(c),o.append(i,a);let l="";const f=(d,h,p,m)=>{const g=Math.round(Math.max(0,Math.min(1,h))*100)/100,y=Math.round(Math.max(0,Math.min(1,m))*100)/100,b=g>0?d:o.textContent||"",M=`${b}|${g}|${p}|${y}`;if(l===M)return;l=M;const x=b.lastIndexOf(" "),[A,w]=x<0?[b,""]:[b.slice(0,x+1),b.slice(x+1)];i.data!==A&&(i.data=A),c.textContent!==w&&(c.textContent=w),a.dataset.avant!==p&&(a.dataset.avant=p),a.style.setProperty("--roule",String(y)),o.style.opacity=String(g),o.style.visibility=g>0?"":"hidden"};return{annonce(d){s(n,DU,d??0,d!==null)},etiquette(d,h,p){f(d,h,p?.avant??"",p?.roule??1)},mesurerAnnonce(d){return ML(n,d)},retirer(){t.remove()}}}function AL(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1}}function P4(e,t){return t(Jo(e.graine))}function CL(e){return 1+e.chutes+e.refaits}function FU(e,t){const n=CL(t);if(n<=1)return e;const o=Zf(e.traces.map((r,s)=>s),Jo((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function kL(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*_}function $U(e,t,n=!1){return!e||n?1:Math.min(1,kL(e,t)/M8.fondu)}function LL(e){return!e||e.depuis<0}function IU(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0,avant:"",roule:1};const o=kL(e,t),{vient:r,part:s,roule:i}=M8.etiquette,a=Mv().lu,c=CL(e),l=`Essai ${c}`,f=String(c-1);if(o>=a+s)return{texte:l,alpha:0,avant:f,roule:1};if(n)return{texte:l,alpha:1,avant:f,roule:1};const d=o<r?o/r:o<=a?1:1-(o-a)/s,h=Math.max(0,Math.min(1,(o-i.de)/i.duree));return{texte:l,alpha:Math.max(0,Math.min(1,d)),avant:f,roule:1-(1-h)*(1-h)*(1-h)}}const qU=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],_U=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function wv(e){return e.etape==="meme"?_U:qU}function T4(e,t){const n=Ms.couleurs;return e==="meme"&&t?n[t]:n[e]}function OU(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function EL(e){return e!=="retenir"}function Av(e){return e!=="esquiver"}const UU=1/60,NU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function QU(e,t,n,o=!1){const r=Ms,s=((n-e.debut)*UU-t*r.entre)/r.allume;return o?s>=0?1:0:NU(s)}const Am=(e,t,n)=>Math.max(t,Math.min(n,e)),da=(e,t,n)=>e+(t-e)*n,hf=e=>{const t=Am(e,0,1);return t*t*(3-2*t)},I2=Math.PI*2,jU=(e,t)=>(e%t+t)%t,Ya=Fs+Math.round(_e.zephyr.spirale*ne.effondrement/_);function SL(e){return 1-(1-Am((wt(e)-Ya)/(wt(Gr)-Ya),0,1))**2}function GU(e){const t=tr(e).effondrement,n=_e.zephyr;return hf((t-n.rouleDe)/n.rouleEn)}function q2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function PL(e){const t=cr(e);return{...dv({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function zU(e,t){const n=t.sphere(e),o=PL(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Ls,s:n}}function VU(e,t,n){const o=_e.zephyr,r=PL(n.cadre).r/Ls,s=hf((wt(e)-Ya)*_/o.retrecit),i=n.sphere(Fs).r,a=i>0&&n.rFin>i&&t.r>0?Am(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return da(da(1,o.fond,s),r,hf((a-.25)/.75))}function TL(e,t){const n=_e.zephyr,o=t.sphere(Ya),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=jU(Math.PI/2-i,I2)+I2*n.tours,l=JU,f=Math.min(n.prise,l),[d,h]=DL(f,l,l);let p=2*I2*Ir.elan/Ir.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const JU=Math.max(.1,(wt(Gr)-wt(Ya))*_);function DL(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function WU(e,t){const n=Am((wt(t)-wt(Ya))*_,0,e.duree),[o,r]=DL(Math.min(_e.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function D4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function Cv(e,t,n,o=!1){const r=tr(e);if(e<Fs||r.entree>=1)return null;const s=_e.zephyr,i=GU(e);if(o){const R=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:KC(e),regard:1,alpha:1-r.entree,croise:!0,sx:R.x,sy:R.y}}const a=SL(e),c=n.sphere(e),l=hf((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=TL(t,n),d=zU(e,n),h=da(s.plat,1,a),p=da(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+WU(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=VU(e,c,n),M=hf(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=R=>da(Math.min(Math.max(0,R),x),x,M),C=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),k=A.y+w(t.y-A.y),P=A.y+A.h-w(A.y+A.h-t.y);let T=p;if(c.x>C&&c.x<E&&c.y>k&&c.y<P){const R=D4(c,g,y,C,E,k,P),I=n.sphere(Ya),B=Math.min(Math.max(0,t.x-A.x),x),O=Math.min(Math.max(0,A.x+A.w-t.x),x),U=Math.min(Math.max(0,t.y-A.y),x),J=Math.min(Math.max(0,A.y+A.h-t.y),x),j=D4(I,Math.cos(f.a0),Math.sin(f.a0),A.x+B,A.x+A.w-O,A.y+U,A.y+A.h-J),Y=da(Math.max(1,f.d0/j),1,M);T=Math.max(0,q2(p,-1e9,R*Y,s.borneDouce*M))}const S=q2(c.x+g*T,C,E,s.borneDouce*M),F=q2(c.y+y*T,k,P,s.borneDouce*M),$=da(1,s.regardTube,r.entree);return{x:S,y:F,echelle:b,roule:i,lisere:l,regard:$,alpha:1,croise:!1,sx:c.x,sy:c.y}}const HU={beta:0,el:re.regard};function BL(e){return{beta:re.tour.cote*e,el:re.regard*(1-e)}}const Cm=(e,t,n)=>Math.max(t,Math.min(n,e)),Jc=e=>{const t=Cm(e,0,1);return t*t*(3-2*t)};function YU(e,t=!1){const n=e.traces.map(o=>Px(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const kv=e=>e.sortie<0?-1/0:e.sortie*_,Lv=re.parait+re.couche+re.coucheEn;function XU(e,t=!1){const n=kv(e);return t?n>=Lv?1:0:Jc((n-re.parait-re.couche)/re.coucheEn)}const KU=.12;function ZU(e,t,n=!1){const o=kv(e);if(n)return o>=Lv?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-re.parait;return i<0?{part:0,alpha:0,marques:0}:{part:Jc((i-.1)/re.ecrit),alpha:1,marques:Jc(i/re.vient)}}const r=o-re.parait-KU-(t-1)*re.decale,s=Jc(r/re.vient);return{part:Jc((r-re.vient*.6)/re.ecrit),alpha:s,marques:s}}function eN(e){return kv(e)>=Lv}function B4(e,t,n,o=HU){return RL(o)(e,t,n)}function RL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function Wc(e){const t=re.carte,n=e.y+re.haut+t.dessus,o=Math.max(t.hMin,e.h-re.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const R4=new WeakMap,tN=24;function nN(e,t,n,o=0){let r=R4.get(e);r||R4.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=BL(o);let c=1/0;const l=e.pts.map((d,h)=>{const p=e.sols[h],m=B4(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=B4(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*re.carte.remplit/Math.max(y-g,1),n*re.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:l};return r.size>=tN&&r.clear(),r.set(s,f),f}function FL(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*Jc(e.bascule*_/re.carte.bascule))-e.glisse}function vd(e,t,n){const o=re.carte,r=Wc(n),s=t-FL(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,l=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),l=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=nN(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:l,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function oN(e,t,n,o,r){const s=re.carte.depart,i=n.s,a=2.2*1.6+s.ecart*i,c=s.garde*i,l=Ev(e,t,n),f=e.pts[t],d=e.sols[t],h=[];for(const F of f)h.push(l(F,F.z),l(F,d));const p=h.reduce((F,$)=>F+$[0]-n.ax,0)>0,[m,g]=[n.ax,n.ay],y={x:m-o/2,y:g+a,w:o,h:r},b={x:m-a-o,y:g-r/2,w:o,h:r},M={x:m+a,y:g-r/2,w:o,h:r},x={x:m-a-o,y:g+a*.6,w:o,h:r},A={x:m+a,y:g+a*.6,w:o,h:r},w={x:m-o/2,y:g-a-r,w:o,h:r},E=[y,...p?[b,x,M,A]:[M,A,b,x],w],k=n.boite,P=re.carte.numero.marge*i;let T=y,S=1/0;for(const F of E){let R=F.x<k.x+P||F.y<k.y+P||F.x+F.w>k.x+k.w-P||F.y+F.h>k.y+k.h-P?1e3:0;for(const[I,B]of h)I>F.x-c&&I<F.x+F.w+c&&B>F.y-c&&B<F.y+F.h+c&&R++;if(R===0)return F;R<S&&([T,S]=[F,R])}return T}function $L(e){const t=re.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function Ev(e,t,n){const o=e.pts[t],r=e.sols[t],s=RL(BL(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function rN(e,t,n,o){const r=vd(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const Sv=e=>e.pts.length;function Pv(e,t){const n=Cm(Math.round(t),0,Sv(e)-1);e.de=FL(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function F4(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===Sv(e)-1&&t<0;e.glisse=n?t*re.carte.resiste:t}function sN(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>re.carte.seuil||Math.abs(t)>re.carte.vite?n<0?1:-1:0;Pv(e,e.ici+o)}function N1(e,t,n=e.pan){e.zoom=Cm(t,re.zoomMin,re.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function iN(e,t){const n=Cm(e.zoom*t,re.zoomMin,re.zoomMax),o=n/e.zoom;N1(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function aN(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function cN(e){N1(e,1)}function IL(e,t=e.ici){e.verdict>=0||t<0||t>=Sv(e)||(e.coche=e.coche===t?-1:t)}function qL(e){return e.verdict<0&&e.coche>=0}function _L(e){return qL(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&Pv(e,e.choisi),!0):!1}const lN="Quel tunnel as-tu parcouru ?",uN="Non : c’était celui en vert.";function fN(e){return e.verdict<0||Hi(e)||e.cache?"":uN}function Hi(e){return e.choisi>=0&&e.choisi===e.iVrai}function dN(e,t){Pv(e,e.ici+t)}function hN(e){e.verdict>=0||(e.coche>=0?_L(e):IL(e))}function pN(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*_>=re.carte.bascule&&(e.bascule=-1)}function mN(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*_/re.encre)}function OL(e){return e.verdict>=0&&!Hi(e)&&!e.cache}function gN(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&OL(e)?1:.45,faux:t===e.choisi&&!Hi(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const Oo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function yN(e,t,n){const o=e-t<Oo.memoire,r=e-n<Oo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const bN=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],ss=[];let ur=null,$4=!1;function xN(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function vN(){ur||(ur=document.createElement("canvas"),ur.className="etincelles",ur.setAttribute("aria-hidden","true"),document.body.appendChild(ur));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(ur.width!==Math.round(t*e)||ur.height!==Math.round(n*e))&&(ur.width=Math.round(t*e),ur.height=Math.round(n*e));const o=ur.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function MN(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function on(e,t){return e+Math.random()*(t-e)}function bn(e,t){const[n,o,r]=UL(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function UL(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function wN(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Oo.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,bn(o,.85*r)),l.addColorStop(.35,bn(o,.35*r)),l.addColorStop(1,bn(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Oo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,bn(o,.45*r)),h.addColorStop(1,bn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,bn(o,.9*r)),p.addColorStop(1,bn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function AN(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+on(-.4,.4),n+on(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function I4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function CN(e,t,n,o){const r=n?1:-1,s=Math.floor(Oo.debit*o+Math.random());for(let i=0;i<s&&ss.length<Oo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?on(30,48):c==="gerbe"?on(16,26):on(Oo.vieMin,Oo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;ss.push({x:e,y:t,vx:d?on(-.4,.9)*r:on(1.2,3.4)*r*f,vy:d?h*on(1.1,2.3)*f:on(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&ss.length<Oo.max+8){const i=Math.round(on(34,56));ss.push({x:e,y:t-1,vx:on(.15,.35)*r,vy:on(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function kN(e){e.lineCap="round";const t=[];for(let n=ss.length-1;n>=0;n--){const o=ss[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=on(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){ss.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=I4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(on(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+on(-.5,.5),vy:o.vy*.5+on(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=I4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)ss.length<Oo.max+12&&ss.push(n);e.globalAlpha=1}function NL(e){requestAnimationFrame(NL);const t=vN();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of bN){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&MN(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Oo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=yN(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;wN(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(AN(t,l,f,o.meche),CN(l,f,o.bout==="droite",o.meche))}kN(t)}function LN(){$4||xN()||typeof requestAnimationFrame!="function"||($4=!0,requestAnimationFrame(NL))}function EN(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function QL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function Tv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function SN(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function jL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function PN(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:QL(r,i).trim(),boite:c,st:i})}return t}function km(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:QL(n,i),boite:s,st:i}}function GL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=PN(e);if(!n.length)return null;const o=Math.min(...n.map(S=>S.boite.left)),r=Math.max(...n.map(S=>S.boite.right)),s=Math.min(...n.map(S=>S.boite.top)),i=Math.max(...n.map(S=>S.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const S of[y,M.canvas])S.width=f,S.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:S,boite:F,st:$}of n){M.font=Tv($),"letterSpacing"in M&&(M.letterSpacing=SN($)),M.fillStyle=$.color;const R=M.measureText(S),I=parseFloat($.fontSize)||16;M.fillText(S,F.left,jL(R,I,F.top,F.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let C=1/0,E=-1/0,k=1/0,P=-1/0;for(let S=0;S<d;S++)for(let F=0;F<f;F++)(x[(S*f+F)*4+3]??0)<=8||(A.push(F),w.push(S),S<C&&(C=S),S>E&&(E=S),F<k&&(k=F),F>P&&(P=F));if(!A.length)return null;const T=EN(n.map(({boite:S})=>({haut:(S.top-p)*a,bas:(S.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:C,bas:E,gauche:k,droite:P,lignes:T}}function zL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Nl=Oe.fil;function TN(e,t,n,o,r,s,i,a,c,l){const f=Nl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function DN(e){const t=Nl.effrite;return t.de+e/Math.max(1,Nl.points-1)*t.duree}function BN(e,t){const n=(t-1-e.tb)*_;if(n<0)return[];const o=[];for(let r=0;r<Nl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<DN(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function q4(e){return e.manges.every(Boolean)}function VL(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*_/Nl.minceEn));return e.larg*(1+(Nl.mince-1)*n)}const JL=Math.PI*2;function Dv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Yi(e){return Math.abs(Dv(e))}function dc(e){if(Dv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function Bv(e){return Math.max(_e.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Rv(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function RN(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&l.push(d,h),y>=0!=b>=0){const M=y/(y-b);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function WL(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Fv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*JL;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function Q1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function FN(e){return k$(_e.pas)*e}function HL(e,t){return{parts:Math.max(_e.partsMin.rond,Math.round(JL*e/t)),anneaux:Math.max(_e.anneauxMin,Math.round(e/t))}}function $N(e,t,n,o){const{parts:r}=HL(n,o);return Fv(e,t,n,Math.max(Bv(n),3*r))}function YL(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*_e.bougeX*a:0,m=h%s?(i()-.5)*_e.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function XL(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function IN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const qN=1e-6;function _N(e,t){const n=t.length/2,o=Dv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<qN)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const ON=1e-6,UN=64;function hy(e,t,n,o){const[r,s,i,a]=WL(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of YL(r,s,i,a,c,l,o)){const h=_N(d,e);h.length&&Yi(h)>ON&&f.push(h)}if(f.length>=n||c*l>=UN)return f;c++,l++}}function NN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function _4(e,t,n,o){if(IN(e))return hy(e,t,n,o);const[r,s]=Rv(e),i=Math.max(n,Math.round(NN(e)/t)),a=Math.max(_e.anneauxMin,Math.round(Math.sqrt(Yi(e)/Math.PI)/t));return XL(r,s,e,i,a,o)}function O4(e,t,n,o,r){const{parts:s,anneaux:i}=HL(n,o);return XL(e,t,$N(e,t,n,o),s,i,r)}function Lm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function QN(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Lm(e)&&!e.ar}function jN(e){return Lm(e)&&!!e.ar||e.t==="heart"}const $v=2;function j1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Md(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function wd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function GN(e,t,n,o){return zN(e,t,FN(n),o).map(dc)}function zN(e,t,n,o){const r=e.y??0,s=_e.partsMin;if(e.t==="dot"&&!e.ar)return O4(e.x,r,(e.s??0)*.5,n,o);if(Lm(e)&&!e.ar)return _4(KL(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Rs(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...YL(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??ye,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...hy(f,n,s.forme,o),...hy(d,n,s.forme,o)]}case"bomb":return O4(e.x,r,Md(e),n,o);case"bombsq":{const i=wd(e),a=Q1(e.x-i,r-i,2*i,2*i,3,_e.pointsCoin);return _4(a,n,s.carre,o)}default:return[]}}function KL(e){return dc(ZL(e))}function ZL(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Fv(e.x,t,n*.5,Bv(n*.5));case"square":return Q1(e.x-n/2,t-n/2,n,n,4,_e.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return Q1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,_e.pointsCoin)}default:return[]}}function VN(e,t){const n=e.y??0;if(Lm(e))return[ZL(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Rs(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=eE(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ye;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Md(e);return[Fv(e.x,n,o,Bv(o))]}case"bombsq":{const o=wd(e);return[Q1(e.x-o,n-o,2*o,2*o,3,_e.pointsCoin)]}default:return[]}}function eE(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const U4=24,JN=22,py=[12,21],tE=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${py.join(" ")}${tE.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function nE(e,t,n,o){const r=o/U4,s=a=>t+(a[0]-U4/2)*r,i=a=>n+(a[1]-JN/2)*r;e.moveTo(s(py),i(py));for(const[a,c,l]of tE)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const Iv=1.2;function pf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Ad(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(W.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function oE(e,t,n,o,r,s,i=Zp.lavis,a=Mi.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,pf(r,i.centre)),f.addColorStop(.75,pf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),nE(e,t,n,o),e.fill(),e.globalAlpha=l*s*Mi.opacite,e.strokeStyle=Ad(r,Mi.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const WN=(e,t,n)=>e+(t-e)*n,HN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Eo(e,t,n,o,r,s,i){const a=Do.duree/_*(.7+.6*r())*(o.sorte==="obstacle"?Do.obstacle:1),c=(r()-.5)*2*Do.ecart,l=Do.loin*s*(.4+.6*r()),f=(r()-.5)*2*Do.tourne,d=n*_/Do.grandit,h=i===void 0?1:Do.grain*WN(Do.petit,1,HN(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function rE(e){return!1}function sE(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**Do.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function YN(e,t){return 0}function N4(e,t){return 0}function ro(e){return e/ne.ecranRef}const fi=_e.obstacles;function Ci(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function vu(e,t){if(e.t==="couloir")return Rs(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ye;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function iE(e,t,n){return vu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function XN(e,t){let n=1/0;for(const[o,r,s,i]of vu(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function Q4(e,t,n){let o=n?1/0:-1/0;for(const r of vu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function KN(e,t,n){return vu(e,n).every(o=>o[2]<=t)}function _s(){const e=Ol(Je,!1),t=Q.origine,n=Q.largeur||u.width,o=Q.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Vx(n,o,{x:e.x+t.x,y:e.y+t.y})}}function Cd(e,t,n){return Xa(e,t+e.ox,n+e.oy)}function Xa(e,t,n){return V$(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const my=3;let sh=null;function ZN(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(sh&&sh.cle===o)return sh.t;const r=Math.max(1,Math.ceil(n/my)),s=[];for(let a=0;a<=r;a++)s.push(Cd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(_e.bordNoir*s.length)-1)];return sh={cle:o,t:i},i}function j4(){return u.gcPhase!=="montee"||u.gcT<Je?!1:u.gcT>=ZN(_s())}function eQ(e,t,n){const o=[];for(const[r,s,i,a]of vu(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/my)),p=Math.max(1,Math.ceil((d-l)/my));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function tQ(e,t){let n=1/0;for(const[r,s,i,a]of vu(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=Qe.proche*I$(n-Jx(t.H),t.dmax);return U$(o)}function nQ(e,t,n=u.gcT,o=!1,r=0){const s=tQ(e,t);if(s>n+r)return s;const i=eQ(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=Cd(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function Hc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:Ci(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Ci(e):Ci(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function aE(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),te()?Hc(e,"palit",o,o,n):QN(e)?Hc(e,"fendu",o,-1,n):jN(e)&&!(e.t==="heart"&&e.rare)?Hc(e,"entier",o,-1,n):Hc(e,"palit",o,o,n)}function cE(e){if((e.t==="bomb"||e.t==="bombsq")&&j1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function oQ(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||cE(o),!o.gc)){if(!iE(o,e,t)){o.dead=!0;continue}o.gc=aE(o,n,!1)}}function rQ(e,t,n){cE(e),t.x0=e.x,t.y0=Ci(e);for(const o of GN(e,u.height,ro(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function lE(){return 1-(1-qs())*As()}function gy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function sQ(e){return e.t==="gate"?(e.flash??0)>0?Na:et:W}function yy(e,t){const n=Ol(u.gcT,!1);return n.r>fi.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-fi.margeSphere}function uE(e,t,n,o,r,s,i=0){const a=u.height,c=fE(t,-o,-r),l=i?c:RN(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=Rv(l),h=lE();return u.gcPremier.pieces.push({sorte:"eclat",p:Eo(f+Q.origine.x,d+Q.origine.y,n,{sorte:"obstacle"},s,ro(a),Yi(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:Oe.elan*o,encre:gy(sQ(e),h),terne:gy(et,h),trait:i}),!0}function iQ(e,t,n,o,r){const s=lE(),i=gy(gu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:Eo(n+Q.origine.x,o+Q.origine.y,t,{sorte:"obstacle"},r,ro(u.height)),rang:-1,larg:(e.s??0)*Iv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Mi.large})}function aQ(e){const[t,n,o,r]=WL(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function fE(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function cQ(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=_s();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Hc(c,"palit",t,t);else if(iE(c,n,o)&&KN(c,n,o))c.gc=aE(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-Ci(c);if(l.px=c.x,l.py=Ci(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!qr(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=nQ(c,a,t,!m,m?_e.fleches/_:0);m?g-t<=_e.fleches/_&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(_e.fleches/_)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=Q4(c,o,l.sorte==="entier"),p=s&&(XN(c,o)<fi.pres||f>0&&h<fi.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*_>=Oe.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*_>=fi.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&rQ(c,l,e);const m=c.x-l.x0,g=Ci(c)-l.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const A=fE(M.poly,m,g),[w,C]=Rv(A);if(M.tb===1/0&&t>=l.tb&&(b||Cd(a,w,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(yy(w,C))M.avale=t;else{const E=uE(c,A,t,f,d,e);M.cache=E?t+Oe.relais:t}}!(M.avale>=0&&(t-M.avale)*_>=fi.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!lQ(c,l,t,f,d,e)&&f>0&&Q4(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||qr(c))&&(c.flash=(c.flash??0)-1)}function lQ(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Iv/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(yy(e.x,i)?t.avale=n:(iQ(e,n,e.x-o,i-r,s),t.cache=n+Oe.relais),!0)}const a=KL(e);return aQ(a)?(yy(e.x,i)?t.avale=n:(uE(e,a,n,o,r,s,e.ar?$v:0),t.cache=n+Oe.relais),!0):!1}function uQ(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=Hc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function fQ(){for(const e of u.obs)e.gc&&(qr(e)?e.dead=!0:delete e.gc)}function dQ(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function qv(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*_/fi.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*_/Oe.palit)):1}function hQ(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*_/fi.avale))}function dE(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(_e.fleches/_,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const mf=(e,t,n)=>Math.max(t,Math.min(n,e)),Yc=(e,t,n)=>e+(t-e)*n,_v=e=>{const t=mf(e,0,1);return t*t*(3-2*t)},pQ=Math.PI*2,_h=6,Da=.001,gf=.999,mQ=Je,gl=wt(cc),hE=wt(Gr)+it.reforme/_,gQ=Math.ceil(Gr+it.reforme/_);function by(e,t=!1){return 0}function yQ(e){const t=wt(e);return t<gl?t>=Er()?1:0:(1-mf((t-gl)/(hE-gl),0,1))**2}function G4(e,t=!1){return t?0:e>=cc?1:0}function pE(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const mE=(()=>{const{x0:e,x1:t,y0:n,y1:o}=it.boite,r=it.pas,{queue:s,bec:i}=it.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=mf((d-s)/(i-s),0,1),m=mf(it.hasard*ae(_h,l,f,0)+(1-it.hasard)*p,.001,.999),g=pE(mQ,cc,b=>yQ(b)>=m),y=gl+(1-Math.sqrt(m))*(hE-gl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=Ls,tr:y,an:pQ*ae(_h,l,f,1),loin:it.loin+it.plusLoin*ae(_h,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of mE){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function bQ(e){return[]}const gE=[0,1].map(e=>{const t=it.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:it.oeilDe+it.oeilEn*ae(_h,100+e,o,r)});return n});function Ov(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const di=2/it.oeil;function xQ(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Ls,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function vQ(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function MQ(e,t=!1){return[]}function Uv(e){const t=tr(e).effondrement;return _v((t-_e.zephyr.rouleDe-it.detacheApres)/it.detacheEn)}function wQ(e){const t=it.rentre/_;return _v((wt(e)-(gl-t))/t)}const xy=pE(Fs,cc,e=>Uv(e)>0);function AQ(e,t){const n=cc-xy+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Cv(xy+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function CQ(e,t){const n=mf(t-xy,0,e.long.length-1);return e.long[Math.floor(n)]}function kQ(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Yc(e.xs[r],e.xs[s],i),y:Yc(e.ys[r],e.ys[s],i)}}const Em=e=>3.5*(1+.75*e);function LQ(e,t,n,o){const r=Uv(e),s=wQ(e);if(r<=.01||s>=gf)return null;const i=CQ(o,e),a=Ls*t.echelle,c=Em(t.peur)*t.echelle,l=it.chevauche,f=1-_v(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=kQ(o,m),[y,b]=n[h];return{x:Yc(Yc(g.x,y,f),t.x,s),y:Yc(Yc(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function z4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const yE=2*Te.aller+Te.tenue,EQ=Math.max(yE,Te.retard+1);function SQ(e){return e<0||e>=yE?0:e<Te.aller?z4(e/Te.aller):e<Te.aller+Te.tenue?1:1-z4((e-Te.aller-Te.tenue)/Te.aller)}function PQ(e){const t=Math.hypot(1,Te.haut);return[e*Te.portee/t,-.35*Te.portee/t]}function G1(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=SQ(s),[a,c]=PQ(r);return[e+(a-e)*i,t+(c-t)*i]}function bE(e){return e<0?Fi:mu}const TQ=9;function DQ(e){u.smoke.push({x:u.birdX+e*TQ,y:u.birdY-2,vx:e*Te.elan,vy:-1.6*Te.monte,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,pouvoir:e})}function V4(e,t){return e<0?-1:(e===Te.retard&&DQ(t),e+1>=EQ?-1:e+1)}function BQ(){if(u.apercu)return;const e=tv()||B1(u.pretBleu,u.slowGauge,u.slowActive),t=nv()||B1(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:V4(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:V4(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function Nv(){return u.gcPhase==="montee"&&u.gcT>=Je}const yf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),vy=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function xE(){return 1-(1-qs())*As()}function vE(e,t,n,o,r,s,i,a){const c=o/2,l=dc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Eo(t+Q.origine.x,n+Q.origine.y,r,{sorte:"vol"},a,ro(u.height),Yi(l)),poly:l,v:0,encre:s,terne:i})}function J4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const W4=new Map;function ME(e){const t=W4.get(e);if(t)return t;const n=Lh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;J4(c,l,e,n*.75)&&r.push({x:c,y:l,encre:J4(c,l,e)})}const s={pas:n,c:r};return W4.set(e,s),s}function RQ(e,t,n=u.gcT,o=_s(),r=Math.random){const{pas:s,c:i}=ME(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=te(),f=yf(Ri),d=vy(yf(et),xE());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;Cd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&vE(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function wE(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Oe.relais}function FQ(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!wE(e,n,t))return!1;return!0}function $Q(e){return e.porte?yf(Na):e.pouvoir!==void 0?yf(bE(e.pouvoir)):qx(e.glycine??0)}function IQ(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Lh.fil!==0)return;const s=t.fil!==void 0?tM(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=$Q(t),a=t.pouvoir!==void 0||!!t.porte;vE(e,t.x,t.y,Math.max(Lh.grainMin,Math.min(Lh.grainMax,s)),n,a?i:vy(i,o),vy(yf(et),o),r)}let Nu=new Uint8Array(64);function qQ(e,t=u.gcT,n=_s(),o=Math.random){const r=u.smoke;if(!r.length)return;Nu.length<r.length&&(Nu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=Cd(n,d.x,d.y)<=t?1:0;Nu[f]=h,s+=h}if(!s)return;const i=te(),a=xE(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Nu[f]===1;if(h&&!i&&IQ(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>Nu[d]!==1)}const _Q=A0.bouchee/_;function OQ(e=Math.random){u.gcPremier=Dx(),u.gcPremier.heuresEclats=kR(e),u.gcPremier.bandeau=LR(vk(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,Fx,e),UQ(u.gcPremier)}function UQ(e){const t=_s(),n=Os(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Xa(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>x1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=cd(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(km(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(ad(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,Xa(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>x1?1/0:l}}function AE(){u.gcPremier=Dx()}function NQ(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?QQ(t,n,e):u.gcPhase==="effondrement"&&nj(t,n,e),u.gcPhase==="montee"&&sj(t),YQ(t,n),Nv()&&qQ(t,n),rj(t,n),XQ(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of BN(s,n))WQ(t,s,a,i,n,e)}t.fils.some(q4)&&(t.fils=t.fils.filter(s=>!q4(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+_Q>=n&&(o[r++]=i)}o.length=r}function QQ(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=VQ(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Ql(e,s)||My(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Ql(e,s)&&cd(s)&&My(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&H4(e,t,n,"tawFerveur")}else H4(e,t,n,"tawPauseBtn")}jQ(e,t,n),GQ(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&kE(e,t,o);for(const o of e.heuresEclats)o===t&&HQ(e,t,n)}function jQ(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=cd(i),f=l?km(l.n,l.i)?.boite:null,d=Os();c=f&&f.width>0?Xa(_s(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Ql(e,i)&&My(e,t,n,i)}}}function GQ(e,t,n){if(e.heuresCoeurs.size)for(const o of W8(Math.max(0,u.lives),Qv(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=ad(o)?.getBoundingClientRect(),i=Os();r=s&&s.width>0?Xa(_s(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&CE(e,t,n,o)}}function H4(e,t,n,o){const r={sorte:"case",id:o};if(!Ql(e,r)){e.aCacher.push({piece:r,des:t});for(const s of EE(r,Os())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Eo(i,a,t,{sorte:"bandeau"},n,ro(u.height))})}}}function Os(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function zQ(){return xu(u.gcT,!1)}function Qv(e){const t=new Set(oq());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function VQ(e,t,n){const o=W8(Math.max(0,u.lives),Qv(e));return o.length?(CE(e,t,n,o[0]),!0):!1}function CE(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=ad(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Os();e.pieces.push({sorte:"coeur",p:Eo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,ro(u.height)),rang:o,larg:s.width,couleur:SE(getComputedStyle(r).color)??gu})}function My(e,t,n,o){const r=cd(o);e.aCacher.push({piece:o,des:t});const s=r?km(r.n,r.i):null;if(!s)return;const i=Os(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Eo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,ro(u.height)),ch:s.ch,police:Tv(s.st),couleur:bf(_i(s.st.color)??eo(W)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function kE(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<Oe.fil.vide)return;const f=Os(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(TN(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,zQ(),ro(Q.hauteur),n==="bleue"?Fi:mu,Q.largeur>0?JQ(_s()):void 0))}const JQ=e=>(t,n)=>Math.min(x1,Xa(e,t,n));function WQ(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=VL(t,r)*Oe.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Eo(a,c,r,{sorte:"cadre"},s,t.s,Yi(b)),poly:dc(b),v:0,encre:_i(t.couleur)??eo(t.couleur),terne:eo(et)})}function Y4(e,t){return qr(e)||!!e.gc&&t>=e.gc.tb}function HQ(e,t,n){const o=Oe.eclats,r=ye/o.mur,s=o.bout*r,i=ro(u.height),a=[],c=x=>x>o.marge&&x<u.width-o.marge;for(const x of u.obs)if(!(x.t!=="couloir"||x.dead||Cs(x)||Y4(x,t)))for(const A of Rs(x,u.height)){const[w,C,E,k]=A.rect;(c(w)||c(E))&&k-C>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of u.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||Cs(x)||x.bouncy||x.libre||Y4(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[x,A,w,C]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,C-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*Fl(f.x)-(f.vx0??0))*u.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=Md(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=wd(f),w=Math.floor(n()*4),C=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:C),h=x+(w===2?-A:w===3?A:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=dc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=qs();e.pieces.push({sorte:"eclat",p:Eo(y+Q.origine.x,b+Q.origine.y,t,{sorte:"bordDeMur"},n,i,Yi(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Oe.elan*m,encre:yl(eo(W),M),terne:yl(eo(et),M)})}function YQ(e,t){const n=bQ();if(Nv()&&it.actif,!n.length||te())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const k=Cv(t,{x:u.birdX,y:u.birdY},xv(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=Mu(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=xQ(a,c.queue),g=As(),y=1-(1-qs())*g,b=yl(eo(W),y),M=yl(eo(et),y),x=_i(Rl(_r(),g))??eo(W),A=bf(yl(x,y)),w=ro(u.height),C=(k,P)=>{const T=k*h,S=P*p;return[r+T*f-S*d,s+T*d+S*f]},E=k=>{if(!vQ(k.x,k.y,m))return;const[P,T]=C(k.x,k.y),S=P+Q.origine.x,F=T+Q.origine.y,$=k.s*i/2,R=dc([-$,-$,$,-$,$,$,-$,$]);let I=0;const B=()=>ae(6,k.i,50,I++);e.pieces.push({sorte:"miette",p:Eo(S,F,t,{sorte:"zephyr"},B,w,Yi(R)),poly:R,encre:b,terne:M,lisere:A})};for(const k of n)e.noirZephyr.has(k.i)||E(k)}function XQ(e,t,n){const o=LE(t);if(!(!o||te()))for(const r of o.segs)r.vole&&r.tb===t&&ZQ(e,t,n,r,o)}function LE(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<fl-1)return null;const n=u.gcCadre,o=Q.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=KQ(n,e)}function KQ(e,t){const n=Q.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:cI),c=e?.encre??(s&&_i(s.borderTopColor))??eo(W),l=yl(eo(et),qs()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Os(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=lI(m,Math.max(0,p-a/2),Oe.cadre.pas),y=_s();d=fI(g,(b,M)=>Xa(y,b,M),fl,sk),e&&(d=dI(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function ZQ(e,t,n,o,r){const s=dc(hI(o,r.largeur));e.pieces.push({sorte:"eclat",p:Eo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,ro(u.height),Yi(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function ej(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Ql(e,t){return nq(t)||e.aCacher.some(n=>ej(n.piece,t))}function X4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function K4(e,t,n){const o=km(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:Tv(o.st),couleur:bf(_i(o.st.color)??eo(W)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function EE(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=cd(e),o=n?K4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=ad(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...X4(o,t),rang:e.rang,larg:o.width,couleur:SE(getComputedStyle(n).color)??gu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=K4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...X4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:bf(_i(r.borderTopColor)??eo(W)),barres:bf(_i(r.color)??eo(W))}]}default:return[]}}function tj(e=Math.random){hm();const t=u.gcPremier,n=Os(),o=[],r=d=>{if(Ql(t,d))return;const h=EE(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=vk();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=_e.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:Fs+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*ne.effondrement/_),fait:!1}))}function nj(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||kE(e,t,r.cote);continue}if(!Ql(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Eo(i,a,t,{sorte:"bandeau"},n,ro(u.height))})}}}}function oj(){for(const e of u.gcPremier.restes)e.fait=!0}function rj(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Oe.relais?!0:(ty(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function sj(e){const t=Math.max(0,u.lives);for(const n of Qv(e))n>=t&&ij(e,n,!1)}function ij(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):rq(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function _i(e){return UL(e)}function SE(e){const t=_i(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function eo(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function yl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function bf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const PE=["montee","effondrement","entree","tube","choix","retour"],Qo=e=>PE.indexOf(e),aj=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function cj(){if(!$s()){if(u.gcOuverture>=0){++u.gcOuverture>=xL&&uj();return}!u.gcGarde&&v1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&lc()),u.flightFrames>=u.gcA&&!Bx(u)&&lj()}}function lj(){$s()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&lc())}function uj(){$s()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=AL(Math.floor(u1("tube")()*2**32)),u.gcTube=Sm(),u.gcTube.avance=BE(Fs),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,OQ(),lc())}function Sm(){const e=u.gcEssais??(u.gcEssais=AL(Math.floor(u1("tube")()*4294967296)));let n=P4(e,o=>H3(o,L1.actif,Ir.duree));if(xf()==="retenir"){const o=n.chemin;n=P4({graine:(e.graine^1540483477)>>>0},r=>H3(r,L1.actif,Ir.duree,o))}return EL(xf())||Tx(n),n}function xf(){return u.gcQuestion?.mode??null}function jv(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=OU(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&UD(r.mode),n.attend=!1,r.mode==="retenir"){const s=Sm();fR(n,s),s.attend=!1,u.gcTube=s}else EL(r.mode)||Tx(n)}const fj={effondrement:Fs,entree:ZC,tube:Gr};function dj(e){u.gcPhase=e;const t=fj[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{oQ(),tj(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&dm(),u.relic&&u.relic.trem===void 0&&lc(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,Nx(.4));break}case"entree":uQ(),oj();for(const n of aj)ty({sorte:"case",id:n});ty({sorte:"nom"});break;case"tube":{AE(),dQ();const n=u.gcTube??(u.gcTube=Sm());if(om(n,0),n.peur=_e.zephyr.peurTube,u.gcQuestion=null,!te()){const o={x:u.birdX,y:u.birdY};mR(n,TL(o,xv(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&Av(xf())&&(u.gcChoix=YU(FU(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,rm(),Kx(),D("tawStick")?.classList.add("on");break}}function TE(e){D("taw")?.classList.toggle("cadre-casse",e)}function DE(){return D("taw")?.querySelector(".g-cadre")??null}let Xc=-1;function hj(e){const t=DE();if(e>=1){Xc>=0&&t?.style.removeProperty("border-color"),Xc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Xc&&(Xc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function wy(){const e=te();u.gcPhase==="retour"&&hj(fk(ar(),e)),TE(II(u,e))}function pj(){TE(!1),Xc>=0&&DE()?.style.removeProperty("border-color"),Xc=-1}function Kc(e){for(;Qo(u.gcPhase)<Qo(e);)dj(PE[Qo(u.gcPhase)+1])}function mj(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*_;return Hi(e)?t>=re.encre+Es/1e3:t>=jr.disperse}function Z4(e){const t=u.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,u.gcChoix=null,u.gcPhase="tube",u.gcTube=Sm(),D("tawStick")?.classList.add("on"))}function gj(){Pm();const e=p8*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const yj=Fs;function BE(e){return(wt(e)+1-wt(Gr))*q.vitesse*_}function bj(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>yj||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function xj(){const e=u.gcChoix;if(Av(xf())&&(!e||!Hi(e)))return;const t=re.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function vj(e){if(!$s())return;u.gcT++,bj(),Qo(u.gcPhase)<Qo("tube")&&(Kc(sI(u.gcT).phase),NQ(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(om(u.gcTube,BE(u.gcT)),u.gcTube.peur=af(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")&&(t.chute>=0&&t.chute+1>=q.chute?Z4(!1):(CR(t,e),t.sortie>=0&&Kc("choix"),!Av(xf())&&t.sortie*_>=T8&&Kc("retour"),u.gcChoix&&pN(u.gcChoix),mj()&&(Hi(u.gcChoix)?Kc("retour"):Z4(!0)))),u.gcPhase==="retour"){const n=Xg();if(++u.gcRetour,!n&&Xg()&&xj(),u.gcRetour>=xI){gj();return}}wy()}function Mj(e){if(!(!$s()||Qo(u.gcPhase)>=Qo(e))){if(e==="choix"){Kc("tube"),wy(),jv("deux",!1),wR(u.gcTube);return}Kc(e),LE(),wy()}}const wj=6;function pae(){!$s()||Qo(u.gcPhase)>Qo("tube")||(Qo(u.gcPhase)<Qo("tube")&&Mj("tube"),jv("deux",!1),MR(u.gcTube,wj))}function Pm(){fQ(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,AE(),Kx(),wk(null),D("tawStick")?.style.removeProperty("opacity"),pj();for(const e of Ay)e()}const Ay=[];function kd(e){Ay.includes(e)||Ay.push(e)}const Cy=Math.PI*2,Oh=()=>(Q.hauteur||ne.ecranRef)/ne.ecranRef;function RE(e){const t=xu(0,e);return{x:t.x,y:t.y}}function Aj(e,t){const n=Q.largeur,o=Q.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function Gv(e){if(e)return null;const t=wU(u);if(t<0||!Q.largeur||!Q.hauteur)return null;const n=RE(e),o=Aj(n.x,n.y),r=CU(t,o,Oh());return r?{o:r,x:n.x,y:n.y,anneaux:kU(r,o)}:null}function _2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const ew=new WeakMap;function Cj(e){let t=ew.get(e);return t||(t=document.createElement("canvas"),ew.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function FE(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,Cy),o>0&&e.arc(t,n,o,0,Cy,!0)}function tw(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),FE(e,r,s,a,l),e.clip();for(const[x,A,w,C]of c){const E=Math.max(x,g),k=Math.max(A,y),P=Math.min(w,b),T=Math.min(C,M);if(P-E<.5||T-k<.5)continue;const S=r+(E-r)/h,F=s+(k-s)/h;e.drawImage(t,S*p,F*m,(P-E)/h*p,(T-k)/h*m,E,k,P-E,T-k),wm(e.canvas,(P-E)*p,(T-k)*m)}e.restore()}function $E(e,t,n,o,r,s,i){if(!s.length)return;const a=hL(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];tw(e,a,t,n,o,r,g,0,_2(o,r,g.a,g.b,t,n))}e.restore();return}const c=Cj(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=_2(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)tw(c,a,t,n,o,r,m,m.a,_2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",FE(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),wm(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function kj(e,t,n,o){const r=Ct.point,s=EU(u,Oh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,Cy);const i=Math.min(1,s.coeur/(r.coeur*Oh()));e.lineWidth=2*r.contour*Oh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function Lj(e,t,n,o=te()){if(u.gcOuverture<0)return;const r=Gv(o);r&&$E(e,t,n,r.x,r.y,r.anneaux,!1)}function Ej(e,t,n){if(u.gcOuverture<0)return;const o=Gv(te());if(!o)return;const r=Q.origine;$E(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const Sj="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",T0=new Map;function nw(){for(const e of T0.keys())e.style.removeProperty("translate");T0.clear()}function Pj(){const e=u.gcOuverture>=0?Gv(te()):null,t=e?D("lavisFond"):null;if(!e||!t){T0.size&&nw();return}const n=t.getBoundingClientRect();for(const o of no(Sj)){let r=T0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},T0.set(o,r),kd(nw)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?qh(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function Tj(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=te(),n=RE(t);kj(e,n.x-Q.origine.x,n.y-Q.origine.y,t)}const Dj=60,Bj=5e3;let zv="",ky=null,qc=null,vr=null,ot=null,Vv=null,vf=null,Jv="",jl=-1/0,Ly=-1/0,Ba=null,Mf=!1,ow=0,rw=0,sw=!1;const go=[],Zc=[];function Ey(){ot&&(ot.width=0),ot=null,Vv=null,vf=null,Jv="",vr=null,qc=null,zv="",ky=null,jl=-1/0,Ly=-1/0,Ba=null,go.length=0,Zc.length=0}const Rj=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function Fj(){return Rj()&&u.gcT>=Je-Dj?!0:(zv&&Ey(),!1)}const $j=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function IE(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function iw(e,t,n){ot||(ot=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);ot.width=Math.max(1,Math.ceil(e*o)),ot.height=Math.max(1,Math.ceil(t*o));const r=ot.getContext("2d");if(!r){ot=null;return}r.setTransform(o,0,0,o,0,0),Vv=n.peindre(r),vf=n.teinte,Jv=IE(vf(e/2,t/2)),vr&&Z$(vr,n.astres),jl=Je-1,go.length=0,Zc.length=0}const en=new Float32Array(8),Ij={};function qj(e,t){const n=vr,{i0:o,i1:r}=H$(n,jl,e);if(jl=e,r<=o||!ot)return;const s=ot.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=ro(t);for(let a=o;a<r;a++){const c=n.ordre[a];XC(n,c,en),s.moveTo(en[0],en[1]);for(let y=2;y<8;y+=2)s.lineTo(en[y],en[y+1]);if(s.closePath(),!n.envol[c])continue;W$(n,c,en);const l=(en[0]+en[2]+en[4]+en[6])/4,f=(en[1]+en[3]+en[5]+en[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=en[y]-l,h[y+1]=en[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=Eo(l,f,d,{sorte:"ciel"},Jo(Y$(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||go.push({p:m,poly:h,couleur:IE(vf?vf(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function _j(e){let t=0;for(const r of go)r.fin>e?go[t++]=r:Zc.push(r.p);go.length=t;const n=A0.bouchee/_;let o=0;for(const r of Zc)r.tb+r.T>e-n&&(Zc[o++]=r);Zc.length=o}function Oj(e,t,n,o){sw||(kd(Ey),sw=!0);const r=u.gcT;if((ky!==u.gcDefile||e!==ow||t!==rw)&&(Ey(),ky=u.gcDefile,ow=e,rw=t,zv=`${e}x${t}`),!vr){if(qc||(qc=J$(e,t,xu(Je),Ij,qC(Qe.envol*Qe.densite),Bj)),r>=Je){for(let i=qc.next();;i=qc.next())if(i.done){vr=i.value;break}}else if(r!==Ly){Ly=r;const i=qc.next();i.done&&(vr=i.value)}}return Ba=r,Mf=o,r<Je||!vr?{pouls:0,peint:!1}:r>Er()&&!go.length?(ot&&(ot.width=0),ot=null,{pouls:N4(),peint:!0}):((!ot&&r<=Er()||ot&&r<jl)&&iw(e,t,n()),!o&&ot&&r>jl&&qj(Math.min(r,Er()),t),_j(r),{pouls:N4(),peint:!0})}const Uj=[...vs.echos,[0,Do.opacite]],Nj={x:0,y:0,e:0,rot:0,u:0,vers:0},Ac=new Map;function Qj(e,t,n,o,r){const s=o.e*(1+vs.etire*o.u*o.u)*n,i=o.e*(1-vs.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function aw(e,t,n,o){const r=Ba;let s=0;for(const i of t){if(o&&(r-i.p.tb<vs.echoDes*i.p.T||!rE(i.p)))continue;const a=sE(i.p,r-o*i.p.T,n.x,n.y,Nj);a&&(s||e.beginPath(),Qj(e,i.poly,1,a,0),s++)}return s>0}function cw(){return!Mf&&ot?ot:null}function jj(e,t,n,o){const r=Ba??u.gcT;if(HO(e,t,n),ot){const s=e.globalAlpha;Mf&&(e.globalAlpha=s*(1-$j((r-Je)/(Er()-Je)))),e.drawImage(ot,0,0,ot.width,ot.height,0,0,t,n),e.globalAlpha=s}return o&&!Mf&&go.length&&Gj(e,o),Vv}function Gj(e,t){for(const s of Ac.values())s.length=0;for(const s of go){let i=Ac.get(s.couleur);i||(i=[],Ac.set(s.couleur,i)),i.push(s)}for(const[s,i]of Ac)i.length||Ac.delete(s);const n=Jv||go[go.length>>1].couleur,o=e.globalAlpha,r=L$();for(const[s,i]of Uj)if(!(s&&!r)){if(e.globalAlpha=o*i,s){aw(e,go,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of Ac)aw(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function zj(){return!vr||Ba===null?null:Mf?Ba>=Er():K$(vr,Ba)}const Vj={x:0,y:0,e:0,rot:0,u:0,vers:0},wf=[...vs.echos,[0,Do.opacite]],lw=new WeakMap;function Jj(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(A0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=YN(s.p))}return Math.min(A0.poulsMax,e+o*A0.pouls)}function Wj(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)nG(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*_/Oe.palit;i<=0||(e.globalAlpha=i,O2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){Yj();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Xt((r-s.p.tb)*_/Oe.efface);if(i<=0)continue;e.globalAlpha=i,O2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}rE(s.p);for(let i=0;i<wf.length;i++){const[a,c]=wf[i];if(a)continue;const l=sE(s.p,r-a*s.p.T,t.x,t.y,Vj);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){Xj(i,a>0,s,l,f);continue}e.globalAlpha=c,O2(e,s,l,f)}}Kj(e)}e.restore()}function Hj(e,t){const n=u.gcCadre,o=u.gcT,r=u.gcPhase;if(!n||!n.segs.length||o<fl||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Xt((o-fl)/(sk-fl)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Wv=wf.map(()=>[new Map,new Map,new Map]),qE=new WeakMap;function Yj(){for(const e of Wv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function Xj(e,t,n,o,r){const s=eG(n),i=tG(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=Wv[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&qE.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+vs.etire*o.u*o.u),d=o.e*(1-vs.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;l.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function Kj(e){for(let t=0;t<wf.length;t++){const n=wf[t][1],o=Wv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=$v,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?qE.get(s):void 0;l&&(e.globalAlpha=n*it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=l,e.stroke())}}}}function O2(e,t,n,o){const r=n.e*(1+vs.etire*n.u*n.u),s=n.e*(1-vs.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=lw.get(t);i===void 0&&(i=jL(e.measureText(t.ch),t.corps,-t.h/2,t.h),lw.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":oE(e,0,0,t.larg,t.couleur,1,Zp.cueilli,t.bord??Oe.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const U2=8,uw=new WeakMap,ih=new Map,Zj=512;function eG(e){let t=uw.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},uw.set(e,t)),t}function tG(e,t,n){const o=Math.max(0,Math.min(U2-1,Math.floor(n*U2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=ih.get(s),r===void 0){const i=o/(U2-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,ih.size>=Zj&&ih.clear(),ih.set(s,r)}t.crans[o]=r}return r}function nG(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*_/Oe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=VL(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const At=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],me=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Pt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Wo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Oi(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const bl=1-Gt.part,fw=Math.min(Gt.passage,Gt.part/2),z1={midi:bl/2,crepuscule:bl,minuit:bl+Gt.part/2},ah=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:z1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:z1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:At(e.haut),bas:At(e.bas),encre:At(e.encre),soleil:At(e.soleil)}));function _E(e){let t=0;for(;t<ah.length-2&&e>ah[t+1].h;)t++;const n=ah[t],o=ah[t+1],r=Wo((e-n.h)/(o.h-n.h));return{haut:me(n.haut,o.haut,r),bas:me(n.bas,o.bas,r),encre:me(n.encre,o.encre,r),soleil:me(n.soleil,o.soleil,r)}}function Ld(e){return e<=bl?0:Math.min(Wo((e-bl)/fw),Wo((1-e)/fw))}const OE=At("#EEF1F5"),UE=At("#1E2947"),oG=me(OE,UE,Gt.haut),rG=me(OE,UE,Gt.horizon),NE=At("#141A33");function Gl(e,t,n,o=0){const r=aG(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Sy(r.haut,sG,Ft.fonceHaut*o,Ft.encreCiel),bas:Sy(r.bas,iG,Ft.fonceBas*o,Ft.encreCiel),contraste:r.contraste*(1+.15*o)}}const sG=At("#0F1426"),iG=At("#232B45"),dw=At(W);function Sy(e,t,n,o){if(hw(dw,me(e,t,n))>=o)return me(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;hw(dw,me(e,t,a))>=o?r=a:s=a}return me(e,t,r)}function QE(e){return Sy(e,NE,Ft.nuee,Ft.encreMin)}function jE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:me(e.haut,QE(e.haut),AF(t))}}function aG(e,t,n){const o=_E(e),{trou:r}=t;let s=me(o.haut,At("#F2D6CC"),n*ps.force),i=me(o.bas,At("#F7E4DC"),n*ps.force*.8),a=me(o.encre,At("#5C1A10"),n*ps.encre);s=me(s,At("#D9D7CF"),r*.9),i=me(i,At("#E6E4DD"),r*.7),a=me(a,At("#0B0B07"),r);const c=Ld(e),l=Rt.contraste*(1+.6*r)*(1-Hv(t))*(1+(Gt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=me(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,oG),bas:f(o.bas,i,rG),encre:f(o.encre,a,NE),soleil:o.soleil,contraste:l,hautJour:s}}function V1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function hw(e,t){const n=V1(e),o=V1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const cG=_E(z1.midi).haut;function Py(e,t){const n=(V1(e.haut)+.05)/(V1(cG)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Gt.suit*(1-pw(o)/pw(t))}function pw(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const GE=.28,lG=.163;function zE(e){return 1-Gt.teinte*Math.min(1,Math.max(0,e))}function _r(){const e=sd(),t=jE(Gl(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e),n=Py(t,GE)/zE(t.nuit);return At(Ze).map(o=>Math.min(255,Math.round(o*n)))}function uG(e,t){const n=((e+t)/Gt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const Ao=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function fG(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function Hv(e){const{paliDefi:t,paliDedale:n}=Rt;return e.defi*(t+(n-t)*(e.dedale??0))}const Yv=667,Ed=375,VE=16,va=Math.ceil(Math.max(VE,de.trait.long)*de.rouge.couchee*1.3)+4,JE=4,dG=Math.max(VE,de.trait.long*1.5)+4;function hG(e){return 1+de.profondeur*(e-.5)}const pG=Math.ceil(de.gouttes*2*(1+de.rideaux.part)),Ty=10,J1=31,lo=(()=>{const e=Oi(J1),t=Oi(J1+2);return Array.from({length:pG},()=>{const n=de.trait.court+e()*(de.trait.long-de.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(de.plans-1,Math.floor(s*de.plans)),kz:hG(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function mG(){const e=lo.length,t=Oi(J1+1),n=Oi(J1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:WE(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function WE(e){return de.coups.tous*60*(.5+e())}const Q={defile:0,image:0,heure:Rt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Oi(Rt.graine+1),allure:Rt.allureCalme,largeur:Yv,hauteur:Ed,pouvoirs:{bleu:0,rouge:0},pluie:mG(),couloirs:rO(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function Dy(e=Date.now()){const t=e/1e3/Rt.duree;By=Ry!==void 0?Ry:gG()?z1.minuit:null,Q.heure=By??t%1,Q.jours=Math.floor(t)%Gt.lunaison}let By=null,Ry;function mae(e,t=Date.now()){Ry=e,Dy(t)}function gG(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function HE(e){const{monte:t,tient:n,retombe:o}=ps;return e<0?0:e<t?Wo(e/t):e<t+n?1:1-Wo((e-t-n)/o)}function yG(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:H.active||H.injecting||u.injecting||d4()?1:0,dedale:d4()?1:0}}function bG(){const e=Q.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});Q.vols.push({x:Q.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function xG(e,t){const n=Q.hauteur,o=Ao[e],r=Kv(n)[e].pts,s=nS(t+Q.defile*o.vit,Zv(e,n))/(n/Ed);return r[Math.min(r.length-1,Math.round(s/2))].y}function vG(){const e=Q,t=Oi(Rt.graine+2+u.defisGagnes),n=mn.plan,o=[.7,1,1.4][n],r=e.largeur*mn.depuis,s=Math.ceil((mn.oiseaux-1)/2)*12*o,i=Array.from({length:mn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:xG(n+1,r-m*mn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(Yv*(1-mn.depuis)+40+s),l=Math.round(mn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*mn.cime,duree:l,oiseaux:i}}function MG(e,t,n){const o=n-t.rang*mn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Wo(r*3),c=mn.serre+(1-mn.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(mn.battement-1)*l*(1-Math.exp(-o/l))/6,encre:Wo(o/14)*Wo((e.duree-o)/10)}}function wG(){const e=Q;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!te()&&(e.feteAttente=mn.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!gv()?vG():e.fete&&++e.fete.age>mn.etale+e.fete.duree&&(e.fete=null)}function AG(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:Rt.allureCalme}function CG(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function YE(e,t){return{lx:e+2*va,ly:t+JE+dG}}function XE(){const e=Math.min(2,Q.largeur*Q.hauteur/(Yv*Ed));return Math.min(lo.length,Math.round(de.gouttes*e*(1+xF())))}function kG(e){const t=e/de.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return de.penche+de.sautes*n}function Fy(e,t){return Wo((e-t*de.tour)/(1-de.tour))}function LG(){const e=Q.pluie,t=de.coups.largeur*(.7+.6*e.alea());e.coups.push({x:Q.largeur+va+t*.5,w:t,a:de.coups.force*(.6+.4*e.alea()),v:de.coups.vitesse*(.8+.4*e.alea())})}function KE(e){let t=0;for(const n of Q.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function ZE(e){const t=de.rideaux.largeur,n=(e+Q.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+Q.image*7e-4)}function EG(e,t){let o=0;for(let r=0;r<48;r++)o+=ZE(e+(r+.5)/48*t);return o/48}function N2(e){const t=(e+.5)/de.plans,n=de.profondeur;return{encre:Math.min(.95,de.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function eS(){return Math.min(lo.length,Math.ceil(XE()*(1+de.rideaux.part))+Ty)}function SG(e){const t=Q,n=t.pluie,o=1/(de.fondu*60),r=CG();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=kG(t.image),i=.55+.45*cC(),a=(Ox()-ee.penteMin)/(ee.penteMax-ee.penteMin),c=de.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=YE(t.largeur,t.hauteur),d=te();!d&&--n.prochainCoup<=0&&(LG(),n.prochainCoup=WE(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-va)),d&&(n.coups=[]),n.rideau+=s*1.7+de.emport*e;const h=XE(),p=EG(-va,l),m=d?0:de.flotte.ampleur*.55,g=Math.PI*2/(de.flotte.rythme*60),y=eS();for(let b=0;b<y;b++){const M=lo[b],x=Fy(t.pouvoirs.bleu,M.tour),A=Fy(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,C=n.x[b]*l-va,E=n.coups.length?KE(C):0,k=1.7*(1+2*de.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),P=s+de.ecartPente*.3*M.dp+.9*E,T=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),S=1.2+M.v,F=w*k+A*i*S,$=w*(T-P*k)-A*i*c*S,R=w*(1+de.profondeur*(1.2*M.z-.6))+A,I=$+(x*de.bleu.remonte-R*de.emport)*e,B=n.x[b]+I/l,O=n.y[b]+F/f;n.x[b]=B-Math.floor(B),n.y[b]=O-Math.floor(O),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=F>.01?$/F:0;const U=de.rideaux.part*(ZE(n.x[b]*l-va)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+U)+Ty/2-b)/Ty))}}function PG(){const e=Q;e.image++;const t=1/(Rt.passage*60),n=yG();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=ps.monte+ps.tient+ps.retombe&&(e.coupAge=-1)),e.allure+=(AG()-e.allure)*Rt.lissage;const o=e.allure*(1-Rt.freinDefi*e.etats.defi);e.defile+=o,e.heure=By??e.heure+1/(Rt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Gt.lunaison);const r=gv();bF(Ld(e.heure),e.largeur,e.defile,r),!te()&&e.alea()<Rt.vols/3600&&!r&&bG();for(const s of e.vols)s.x-=.35+o*Ao[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),wG(),SG(o),aO(e.couloirs)}let Wr=null;function Xv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function mw(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let ch=null;function Kv(e){if(ch&&ch.H===e)return ch.plans;const t=Oi(Rt.graine),n=Ao.map((o,r)=>{const s=fG(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return ch={H:e,plans:n},n}const TG=14,DG=e=>(30+150*(1-Rt.brume))*(e/375),BG=()=>.06+.3*(1-Rt.brume);function RG(e){return 1+Rt.flou*e.flouMul*.5}function FG(e,t,n){const o=RG(e),r=Xv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])mw(i,a,h,0,n),i.fill();const c=TG,l=DG(n),f=BG(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])mw(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function $G(e,t){if(Wr&&Wr.W===e&&Wr.H===t)return Wr;const n=Xv(e,t);if(!n)return null;let o=Wr&&Wr.H===t?Wr.masques:null;if(!o){const r=Kv(t);o=[];for(let s=0;s<Ao.length;s++){const i=FG(Ao[s],r[s],t);if(!i)return null;o.push(i)}}return Wr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Wr}let lh=null;function tS(e){if(lh&&lh.H===e)return lh.m;const t=e/Ed,n=Kv(e),o={vit:Ao.map(r=>r.vit),periode:Ao.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return lh={H:e,m:o},o}function Zv(e,t){return Ao[e].periode*(t/Ed)}const nS=(e,t)=>(e%t+t)%t;function xl(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:l,H:f,bx:d}=t,h=Zv(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,l,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-nS(o,h);m<l;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Pt(r),d.fillRect(0,0,l,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,l,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,l,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,l,f)}let Q2=null;const j2=new WeakMap;function oS(e){if(!j2.has(e)){if(!Q2){const t=Xv(160,160);if(!t)return null;const n=Oi(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);Q2=t[0]}j2.set(e,e.createPattern(Q2,"repeat"))}return j2.get(e)??null}const IG=At(Fi),qG=At(mu);function rS(e,t,n,o){const r=Q.pluie,s=eS(),{lx:i,ly:a}=YE(t,n),c=w=>r.x[w]*i-va,l=w=>r.y[w]*a-JE,f=(w,C,E=1)=>{const k=c(w),P=l(w);e.moveTo(k,P),e.lineTo(k-r.couche[w]*C*E,P-C)},d=tO(),{x:h,y:p}=Q.origine,m=w=>!!d?.dedans(c(w)-h,l(w)-p,lo[w].l*lo[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=lL();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-Fy(y,lo[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<de.plans;w++){const{encre:C,epaisseur:E}=N2(w);e.lineWidth=E,e.strokeStyle=Pt(o,C),e.beginPath();for(let k=0;k<s;k++){const P=lo[k];P.plan===w&&b(k)===1&&g(k)&&!m(k)&&f(k,P.l*P.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Pt(o,C*(1-d.k)),e.beginPath();for(let k=0;k<s;k++){const P=lo[k];P.plan===w&&b(k)===1&&g(k)&&m(k)&&f(k,P.l*P.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const C=b(w);if(C<=0||C>=1||!g(w))continue;const E=lo[w],{encre:k,epaisseur:P}=N2(E.plan),T=m(w)?1-(d?.k??0):1;T<=0||(e.lineWidth=P,e.strokeStyle=Pt(o,k*C*T),e.beginPath(),f(w,E.l*E.kz,T),e.stroke())}if(Q.pouvoirs.bleu<=0&&Q.pouvoirs.rouge<=0)return;const M=me(o,IG,de.pigment),x=me(o,qG,de.pigment),A=de.bleu.point;e.strokeStyle=Pt(x,de.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,lo[w].l);e.stroke(),e.fillStyle=Pt(M,de.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const C=c(w),E=l(w);e.moveTo(C+A,E),e.arc(C,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const C=r.bleu[w],E=r.rouge[w],k=b(w);if(k<=0||C===0&&E===0||(C===1||E===1)&&k===1)continue;const P=lo[w],T=N2(P.plan),S=1-C-E,F=me(me(o,M,C),x,C<1?E/(1-C):0),$=k*(S*T.encre+C*de.bleu.encre+E*de.rouge.encre),R=P.l*(S*P.kz+E);R>.3&&(e.strokeStyle=Pt(F,$),e.lineWidth=S*T.epaisseur+C*.7+E*.9,e.beginPath(),f(w,R),e.stroke()),C>0&&(e.fillStyle=Pt(F,$),e.beginPath(),e.arc(c(w),l(w),Math.max(.35,A*C),0,7),e.fill())}}function _G(e,t,n,o){const r=t.k;e.strokeStyle=Pt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=Q.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function OG(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=MG(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Pt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function sS(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/bl));return{sx:e*.72,sy:t*(.42-.22*o+.3*Ld(n)),mx:e*.2,my:t*.2}}function UG(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function NG(){return!!u.dlLab||gv()||u.gcOuverture>=0}function QG(){const e=te()?0:HE(Q.coupAge),t=Gl(Q.heure,Q.etats,e,sd());return[...t.bas,...t.encre,255*Hv(Q.etats),...GO(u,zj())]}function jG(e){return e<.7?Wo(e/.7):Wo((1-e)/.3)}function iS(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function vl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=iS(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,Pt(r,.55*Rt.brume*jG(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function GG(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),rS(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function zG(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=iS(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),vl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function VG(e,t,n,o,r,s,i,a){const{W:c,H:l}=t,f=Ao[n],d=Q.defile*f.vit,h=me(r,s,Math.min(1,i*f.prof));if(a){const A=kI(n,o);if(A<=0)return;xl(e,t,n,d,h,0,A),vl(e,f,c,l,r,A);return}const p=tS(l),m=l/ly,g=CI(n,o,c,l,FO(p,n)*m);if(!g)return;if(g.sec){xl(e,t,n,d,h),vl(e,f,c,l,r);return}const y=xe.monts,b=me(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=me(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:Zv(n,l),crete:A=>RO(p,n,A/m)*m,perle:M,grain:null};xl(e,t,n,d,b,0,1,A=>tU(A,c,l,{...x,grain:oS(A)},g)),vl(e,f,c,l,r,g.brume)}function aS(e,t,n,o,r,s,i,a){const c=Q,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Pt(g)),A.addColorStop(1,Pt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=Ld(c.heure),{sx:C,sy:E,mx:k,my:P}=sS(n,o,c.heure);if(w<.99&&(e.fillStyle=Pt(me(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(C,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Gt.lueur>0){const S=Gt.lueurPortee*p,F=e.createRadialGradient(k,P,6*p,k,P,S);for(let $=0;$<=8;$++)F.addColorStop($/8,Pt(Af,.55*Gt.lueur*m*Math.pow(1-$/8,2)));e.fillStyle=F,e.fillRect(k-S,P-S,S*2,S*2)}const T=me(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Pt(me(T,Af,m)),UG(e,k,P,16*p,uG(c.jours,c.heure)),e.fill(),$g(e,n,o,l,p,1),xl(e,t,1,c.defile*.04,me(y,b,Math.min(1,x*.35)),o*.7),DF(e,n,o,l,QE(g),a,c.defile,c.image),gC(e,l,p,0,y,c.defile,f),A}const G2=8;function JG(e,t,n,o,r,s,i){const a=Q,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Ld(a.heure),{sx:y,sy:b,mx:M,my:x}=sS(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,C=me(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),k=me(me(f,d,Math.min(1,p*1.7)*(1-r*.7)),Af,c),P=Gt.lueurPortee*m;return{peindre:T=>aS(T,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(T,S)=>{const F=(Math.min(G2-1,Math.floor(Math.max(0,S/n)*G2))+.5)/G2;let $=me(l,f,F);A>0&&Math.hypot(T-y,S-b)<A&&($=me($,C,E));const R=Math.hypot(T-M,S-x);return c>.01&&Gt.lueur>0&&R<P&&($=me($,Af,.55*Gt.lueur*c*Math.pow(1-R/P,2))),R<16*m&&($=k),$},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function WG(e,t,n){if(t<1||n<1)return;const o=$G(t,n);if(!o)return;const r=Q,s=te(),{trou:i}=r.etats,a=Hv(r.etats),c=a/Rt.paliDedale,l=s?0:HE(r.coupAge),f=sd(),d=Gl(r.heure,r.etats,l,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=vU(n,r.defile,()=>tS(n),s),M=Fj()?Oj(t,n,()=>JG(o,t,n,l?Gl(r.heure,r.etats,0,f):d,c,i,f),s):null,x=WO(e,t,n,r.origine,Jj(M?.pouls??0,s));if(x?.couvre){e.save(),YO(e,x,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-Ft.defi*r.etats.defi),C=MF(w,A),E=M?.peint?jj(e,t,n,x?.sphere??null)??e.createLinearGradient(0,0,0,n):aS(e,o,t,n,d,{lueurs:C,attenue:w},{ef:c,et:i},f),k=u.gcPhase==="retour"?ar():null;for(let S=0;S<Ao.length;S++){const F=Ao[S];if(k!==null)VG(e,o,S,k,m,g,y,s);else if(!b)xl(e,o,S,r.defile*F.vit,me(m,g,Math.min(1,y*F.prof))),vl(e,F,t,n,m);else if(!b.parti[S]){const R=me(m,g,Math.min(1,y*F.prof)),{dec:I,opacite:B}=b,O=cw();xl(e,o,S,I[S],R,0,B[S],null,O),O?zG(e,o,F,m,B[S],O):vl(e,F,t,n,m,B[S])}const $=me(m,g,Math.min(1,y*(F.prof+.25)));for(const R of r.vols)R.plan===S&&_G(e,R,n,$);r.fete&&r.fete.plan===S&&OG(e,r.fete,me(m,g,Math.min(1,y*(F.prof+.25)*mn.encre))),S===0?($g(e,t,n,C,A,.35),gC(e,C,A,1,m,r.defile,w)):S===1&&$g(e,t,n,C,A,.12)}const P=y/(1-a)*xn.encre;if(pO(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:Ao.map(S=>Pt(me(m,g,Math.min(1,P*S.prof)))),image:r.image}),!s){const S=me(me(m,g,Math.min(1,y*1.8)),k1,.5*wF(C)),F=b?cw():null;F?lL()<1&&GG(e,o,S,F):rS(e,t,n,S);const $=me(m,g,Math.min(1,y/(1-a)*1.8));mO(e,r.couloirs,r.origine.x,r.origine.y,R=>Pt($,R))}const T=oS(e);if(T&&(e.fillStyle=T,e.fillRect(0,0,t,n)),x){Hj(e,s),Wj(e,x.sphere,s);const S=vv(u,s);pU(e,t,n,x.sphere,S),KO(e,x,t,n,Pt(g)),mU(e,t,n,x.sphere,S)}if(Lj(e,t,n,s),i>.01){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}if(l*ps.bords>.005){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(150,30,20,0)"),S.addColorStop(1,`rgba(150,30,20,${(.18*l*ps.bords).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}k!==null&&x&&nU(e,t,n,k,p,m,Af,s,S=>XO(S,x,t,n)),e.restore()}const Af=At(Ze),Be={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Mu(){return OR(u.smokeTimer,u.agite,u.penche)}function HG(e){const t=Math.abs(e),{min:n}=Be.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function YG(e){const[t,n]=VR(e);return[t+Be.recul,n*(1-Be.recul/4)]}function XG(e){const t=Mu(),[n,o]=e==="queue"?YG(t.queue):JR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function gw(e,t,n,o,r){const[s,i]=XG(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function KG(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),gw("queue",o.queue,Be.vie,Be.eventail,n);const r=HG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Be.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Be.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);gw(r.de,o.filPointe,i,a,n)}function zl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function eM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function cS(e){const t=Be.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function lS(e){return 1-eM((zl(e)-cS(e))/Be.bascule.fondu)}function uS(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function ZG(e){return eM(uS(e))}function ez(){const e=Be.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=cS(n);if(zl(n)<o)continue;n.defait=!0;const r=n.large??Be.eventail,s=e.chance*(r/Be.eventail)*(n.dePointe?Be.pointe.bouffees:1);if(Math.random()>=s)continue;const i=tM(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Be.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Be.eventail)*Math.max(e.col,fS(n))-i),a:sm*(n.life/n.maxLife)*e.densite,fondu:Be.bascule.fondu*n.maxLife,avance:(zl(n)-o)/Be.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function tz(e){return Math.min(1,(e.debut??Be.bascule.debut)+(e.avance??0)*Be.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function nz(e){return Q.pluie.coups.length?KE(e+(Q.largeur-u.width)/2):0}function oz(){if(te())return;const e=Be.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?tz(n):zl(n),e.depart),r=nz(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Be.coup.agite*r)*i*o,n.x-=Be.coup.etire*r*o,n.bulle){const a=eM(uS(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function tM(e){const t=e.large??Be.eventail,n=e.dePointe?Be.pointe.trait:Be.trait;return(n+(t-n)*Math.pow(zl(e),Be.courbe))*fS(e)*(1-Be.bascule.amincit*(1-lS(e)))}function rz(e,t){const n=Be.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function fS(e){const t=Be.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(zl(e),t.depart)*(2*r-1)}function sz(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=tM(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let $t=Dt;function dS(e,t){const n=$t;$t=e;const o=t();return $t=n,o}function hr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=$x(e),s=Ix(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=$t;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,$t=h/n;const p=t();return u.birdX=f,u.birdY=d,$t=h,p}function hS(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return M1(u.birdX,u.birdY,$t,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return M1(u.birdX,u.birdY,$t,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<($t+n)*($t+n)}function pS(){const{birdX:e,birdY:t}=u,n=$t*.7;return[[e,t],[e-$t,t],[e+$t,t],[e,t-$t],[e,t+$t],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function nM(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ye,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of pS())if(Dg(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||Dg(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function iz(e){const t=K8(e);for(const[n,o]of pS())if(Dg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function oM(e){return od(e,u.height).some(([t,n,o,r])=>M1(u.birdX,u.birdY,$t,t,n,o-t,r-n))}function yw(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<($t+t)*($t+t)}function az(e,t){return M1(u.birdX,u.birdY,$t,e.x-t,(e.y??0)-t,t*2,t*2)}function mS(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??ye;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Ie()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+Ie()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function cz(){zi("ramassable");const e=u.width+22;u.relic={x:e,y:mS(e,13),s:13,bob:0,rot:0}}function lz(){zi("ramassable");const e=u.width+22;u.braise={x:e,y:mS(e,11),s:11,bob:0,rot:0}}const $y={taille:15,pousse:2.4};function uz(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<$y.taille}function fz(e){if(!hr(e,()=>hS(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Dt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||ks(e),e.vx0=r*$y.pousse,e.vy0=s*$y.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function dz(){if(u.svPhase==="none"){Rx(u)||(u.svTimer--,u.svTimer<=0&&hz());return}u.svT++,u.svPhase==="salve"&&u.svT>=gn.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=gn.repit&&(u.svPhase="none",u.svT=0,td(u,"sv"))}function hz(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,lc(),dm()}function pz(){return u.svPhase==="repit"}function mz(e){return Math.max(gn.intervalleMin,Math.round(e/gn.cadence))}function gz(){return Math.max(gn.mecheMin,TC(Zn(gn.pres,gn.loin)))}function yz(e){const t=e<gn.carrees,n=t?e/gn.carrees:(e-gn.carrees)/(1-gn.carrees),o=n<gn.gigognes?"gigogne":n<gn.gigognes+gn.muettes?"muette":"simple";return{carree:t,variante:o}}function bz(e,t,n,o,r=gn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function xz(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const bw={meche:gz,hauteur:(e,t)=>bz(e,xz(),t,u.height-t)};function vz(){zi("decor");const{carree:e,variante:t}=yz(Ie());e?Th(t,bw):Ph(t,bw)}function Mz(){u.bouOn=!1,u.bouT=0,u.bouPh=0,aF()}function wz(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=ee.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function gS(){nv()&&wz()}function Iy(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function Az(e){return dS(ee.r,()=>hr(e,()=>e.t==="gate"?nM(e):oM(e)))}function yS(e){const t=e.w??ye,n=V(u.birdX,e.x,e.x+t),o=e.t==="couloir"?od(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=V(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function rM(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:wB})}function Cz(e){const[t,n]=yS(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},_x(Math.atan2(n-u.birdY,t-u.birdX),.75),of(t,n,Math.sign(t-u.birdX)||1,0,.35)}function kz(e,t){const n=e.w??ye,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(dk(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function bS(e,t){const[n,o]=yS(e),r=t.length;e.t==="couloir"?Kg(e,t):kz(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ee.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),o5(a.x,a.y??0),o5(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;of(n,o,s,0,1),_x(Math.atan2(o-u.birdY,n-u.birdX),1),Ux(n,o,ee.trophMur),rM(ee.ptsMur,n,o)}function Lz(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||ks(e),e.tnTouche=1,e.vx0=t*ee.push,e.vy0=n*ee.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*ee.r,s=u.birdY+n*ee.r,i=!e.bouCompte&&e.bouLife===void 0;_x(Math.atan2(n,t),i?.6:.25),of(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Ux(r,s,ee.trophObjet),rM(ee.ptsObjet,r,s))}function Ez(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||Cs(t)||qr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&Az(t)&&Cz(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=ee.r+Iy(t);r>=s||Lz(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function Sz(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function Pz(){const e=rF().length,t=Math.min(ee.popRMax,ee.popR0+ee.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||Cs(o)||qr(o)||!Sz(o))continue;if(o.t==="couloir"||o.t==="gate"){dS(t,()=>hr(o,()=>o.t==="gate"?nM(o):oM(o)))&&bS(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Iy(o))continue;if(i<t*ee.popDetruit){o.dead=!0,of(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Ux(o.x,o.y??0,ee.trophObjet),rM(ee.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||ks(o),o.tnTouche=1;const a=1-i/(t+Iy(o));o.vx0=r/i*ee.push*(.8+.9*a),o.vy0=s/i*ee.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,ee.popRepit),Nx(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;of(u.birdX+Math.cos(r)*ee.r,u.birdY+Math.sin(r)*ee.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ee.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function Tz(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,Nx(.4)):(u.bouPh+=ee.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/ee.dur),Ez(),u.bouT<=0&&(u.bouOn=!1,Pz())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=ee.fisDur&&bS(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));iF()}function Dz(){u.slowWave=jt.dur,u.slowGraine=Math.random()}function Vl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function W1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=jt,a=u.height,c=Vl(e/i)*Vl((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function xS(e){const{veines:t,veineL:n}=jt,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function vS(){return jt.dur-u.slowWave}const Bz=new Set(["mote","dislo","bcercle","betoile","batt"]);function MS(e,t,n,o){return Vl((u.width-e)/n)*Vl(t/o)}function Rz(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||Bz.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Rs(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ye),a=MS(o.x,i,jt.ecluseAmont,jt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ye,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=xw(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=Ea(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:xw(r,i,c)})}return{ecluses:t,cailloux:n}}function xw(e,t,n){const o=n+jt.caillouPad;return MS(e,t,o*jt.caillouAmont,o*jt.caillouAval)}function qy(e,t,n,o,r){return e<t?Vl(1-(t-e)/o):e>n?Vl(1-(e-n)/r):1}function _y(e,t,n){const o=jt;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*qy(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*qy(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:sM(t,r,n)}}function Fz(e,t,n){const o=(e+t)/n-t,r=Math.min(o,jt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function sM(e,t,n){const o=jt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-qy(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function wS(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=jt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function $z(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=jt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function Iz(e){const{seedRate:t,moteMax:n,seedSpeed:o}=jt,r=$z(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=vS();let p=f;for(let b=0;b<3;b++)p=f-W1(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+W1(p,l,h),y=_y(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:wS(xS(p),m,h)*sM(l,f+y.y-g,e)})}}function qz(e,t){const{caillouPousse:n,caillouPousseR:o}=jt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function _z(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=jt,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=vS();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=xS(g.ligne),b=_y(g.ligne+W1(g.ligne,g.hx,m),g.hx,t),M=Fz(h*(l+(f-l)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const C=A>u.width;C&&(A-=u.width,w-=u.width);const k=_y(g.ligne+W1(g.ligne,A,m),A,t).y-g.hy,P=C?k:Math.max(-2,Math.min(jt.glisse,k));g.y+=P,g.x=w,g.hx=A,g.hy+=P,g.lum=wS(y,g.ph,m)/M.tasse;const T=g.x-u.birdX,S=g.y-u.birdY,F=T*T+S*S;if(e&&F<d&&F>.01){const $=Math.sqrt(F),R=(1-$/r)*s;g.vx+=T/$*R,g.vy+=S/$*R}e&&qz(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=sM(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function Oz(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=Rz();e&&(Iz(t),u.slowWave--),_z(e,t)}const AS=Math.PI/180;function jo(e,t=0,n=1){return e<t?t:e>n?n:e}function vw(e){const t=jo(e);return t*t*(3-2*t)}function Tm(e=Xe.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=Yt(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return jo(1-(o-n)/Math.max(1,r-n))*t.fade}function Uz(e){return Xe.loin*Math.pow(Xe.pres/Xe.loin,jo(e))}function CS(){if(u.apercu)return 0;if(u.tnPhase==="warn")return Xe.pressent*Math.min(1,u.tnWarn/kh);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(Xe.pressent+(1-Xe.pressent)*Tm())}function kS(e=!1){return e?CS():u.peur.effroi}function Nz(e,t,n=!1){const o=kS(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+Yt()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return LS(e,t,a/l,c/l,o)}function LS(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const D0=["Non","!"],H1=.3,ES=5,SS=3.5,PS=wx,Mr=3,Mw=56,ww=20;function Oy(e,t,n,o){return e*(t+n+o*H1)+Math.max(0,e-1)*2*o*H1}function Qz(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*H1,i:1}),s+=t+n+3*o*H1;return r}function TS(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function Aw(e){if(Math.cos(e)<-.9)return!1;const t=PS+TS(e,Mw,ww)+Xe.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=Mr+Mw/2,s=Mr+ww/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function jz(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Xe.eventail*AS;let c=a;if(!Aw(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&Aw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function Gz(e=Math.random){const{peur:t}=u;t.effroi+=(CS()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Tm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/Uz(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Xe.maxi&&jz(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Xe.duree)}}function zz(e,t,n,o){const r=jo(e.age/Xe.duree),s=1+Xe.grossit*e.p,i=Xe.corps*s,a=t*s+2*ES,c=i+2*SS,l=1-Math.pow(1-r,3),f=vw(e.age/5),d=PS+TS(e.a,a,c)*f+Xe.elan*e.loin*l;return{x:jo(e.x+Math.cos(e.a)*d,Mr+a/2,n-Mr-a/2),y:jo(e.y+Math.sin(e.a)*d,Mr+c/2,o-Mr-c/2),l:a,h:c,corps:i,echelle:f*(1+Xe.rebond*Math.sin(Math.PI*jo(e.age/11))),rot:e.penche*Xe.penche*AS*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-vw((r-.6)/.4))}}function Vz(e){return e<=0?0:e<.34?1:e<.67?2:3}function DS(e,t,n,o){const r=Xe.corps+2*SS,s=t-18-r<Mr,i=e+12+n>o-Mr;return{x:jo(i?e-12-n/2:e+12+n/2,Mr+n/2,o-Mr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const Jz=ES;function Wz(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=jo(r-c-5,0,7);if(l<1.5)return null;const f=a?jo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:jo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function Cf(e,t=0,n=1){return e<t?t:e>n?n:e}function z2(e){const t=Cf(e);return t*t*(3-2*t)}function Hz(){return u.injecting||u.dlLock?0:Tm(Ut.portee)}function Yz(e){return Ut.videLoin*Math.pow(Ut.videPres/Ut.videLoin,Cf(e))}function Xz(e){return Ut.cadLoin*Math.pow(Ut.cadPres/Ut.cadLoin,Cf(e))}function Kz(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Yt()*1.5,r-wx),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function Zz(){return Math.floor(Ut.plafond*u.avale.entree)}function eV(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=Hz();o>0&&n.entree===0&&(n.entree=u.souffle);const r=Zz(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/Yz(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=Ut.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/Xz(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<Ut.maxi&&(n.charge=Math.max(0,n.charge-1),Kz(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Ut.chute)}function tV(e){const t=Cf(e.age/Ut.chute),n=Yt()*ln.dessin*.7,o=Ut.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Ut.tours*2*Math.PI*Math.pow(r,1.2),a=z2(e.age/5)*(1+.3*Math.sin(Math.PI*Cf(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=wx+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:Ut.corps*(1+Ut.grossit*e.q),echelle:a*(1-.85*z2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-z2((t-.82)/.18)}}function BS(e){return`−${e}`}function nV(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-Ut.corps,o),texte:BS(t.perdu)}}function iM(e,t=0,n=1){return e<t?t:e>n?n:e}function RS(){return Yt()*ln.dessin*1.3}function oV(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=RS()+Vn.plein,o=Math.max(n+1,Vn.portee*Yt());return Math.pow(iM(1-(t-n)/(o-n)),Vn.monte)*e.fade}function rV(e){const t=u.happe;t.age++;const n=oV(),o=n>t.e,r=o?Vn.tension:Vn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Vn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=iM(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const sV=-3;function iV(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-sV,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),Vn.partie)*Math.min(1,y/8);let M=o*Vn.longueur*b;if(M>0){const w=Math.max(0,r-s-Vn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*l)*Vn.pince*f*b*(.4+.6*iM(M/10));return A-=Vn.courbe*M*M/28,a||(A+=Vn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+l*A]}}function aV(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return iV({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:RS(),age:o.age,reduit:t})}const cV=9;function lV(){u.serieAge=0,aq()}function uV(){u.smoke.push({x:u.birdX-cV,y:u.birdY,vx:-1.6,vy:0,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,porte:!0})}function fV(){const e=u.serieAge;e<0||(e%m2.ecart===0&&uV(),u.serieAge=e+1>(m2.bouffees-1)*m2.ecart?-1:e+1)}function dV(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function hV(e){const t=(e%an.cadence+an.cadence)%an.cadence/an.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function pV(e){return 1+an.ampleur*hV(e)}const Cw=8;function mV(e){const t=[];for(const n of[0,an.anneau*an.second]){const o=(e-n)/an.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:Cw+(an.rayon-Cw)*r,encre:an.encre*(1-dV(o)),trait:an.trait*(1-.6*o)})}return t}const gV=Math.ceil(an.anneau*(1+an.second));function FS(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const kw=8;function yV(e){const t=e/Yn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:kw+(Yn.rayon-kw)*n,encre:Yn.encre*(1-FS(t)),trait:Yn.trait*(1-.6*t)}}function bV(e){return e<0||e>=Yn.rentre?null:FS(e/Yn.rentre)}function xV(e){return e>=Yn.yeuxApres&&e<Yn.yeuxApres+Yn.yeux}const vV=Math.max(Yn.anneau,gV,Yn.rentre,Yn.yeuxApres+Yn.yeux);function V2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function $S(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=p1;if(e<t){const g=V2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*V2(h),a:f*(h<d?1:1-V2((h-d)/(1-d)))}}function MV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function wV(){if(MV())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const _c=[];function AV(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function IS(){const e=u.coeursPerdus;for(;_c.length>e.length;)_c.shift()?.remove();for(;_c.length<e.length;)_c.push(AV());e.forEach((t,n)=>{const o=$S(t.age),r=_c[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function CV(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>p1.elan&&(t.glisse+=p1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>$S(t.age)!==null)}(_c.length||u.coeursPerdus.length)&&IS()}function aM(){u.coeursPerdus=[],IS(),XF()}const kV=8;function qS(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>kV,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let C=Math.max(0,Math.floor(m-x));C<=Math.min(t-1,Math.ceil(m+x));C++){const E=w*t+C;(C-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),C=g-Math.floor(A/2);for(let E=Math.max(0,C);E<Math.min(n,C+A);E++)for(let k=Math.max(0,w);k<Math.min(t,w+x);k++){const P=E*t+k;c(P)&&(a[P]=y,b.push(P))}}l.push(b),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const k of h){const P=k%t,T=Math.floor(k/t);m+=P,g+=T,P<y&&(y=P),T<b&&(b=T),P>M&&(M=P),T>x&&(x=T)}const A=h.length||1,w=m/A+.5,C=g/A+.5;let E=0;for(const k of h){const P=Math.hypot(k%t+.5-w,Math.floor(k/t)+.5-C);P>E&&(E=P)}return{pixels:h,cx:w,cy:C,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function LV(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const EV=2;function _S(e,t=1024){const n=EV,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function SV(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Uy(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(SV(e,t,n,o,r)),i.putImageData(a,0,0),s}function OS(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Uh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function PV(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-We.lancer*(1-Math.exp(-r/We.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=Uh(1-o/We.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(Uh(o/.14),Uh((1-o)/.45))}}function US(e){return e*We.ecart}function TV(e){return US(Math.max(0,e-1))+We.effrite+We.vie[1]}const DV={cote:40,haut:220,bas:20};function J2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const Y1=new Set;function BV(){for(const e of Y1)e.boucle.stop(),e.cv.remove();Y1.clear()}function RV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function NS(e,t,n){if(RV())return!1;const o=GL(e,DV);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let T=0;T<c.length;T++)f.push(l[T]*i+c[T]);const{morceaux:d}=qS(a,i,o.ch,f,{forme:"rond",petite:We.petite*s,grande:We.grande*s},Math.random),h=OS(a,i,f,o);if(!h||!d.length)return!1;const p=_S(d),m=Uy(a,i,d,p);if(!m)return!1;const g=[];d.forEach((T,S)=>{const F=T.cx/s,$=T.cy/s,R=LV(T.cy,o.lignes),I=o.lignes[R],B=I?(I.haut+I.bas)/2/s:$,O=(o.gauche+o.droite)/2/s,U=Math.atan2($-B,F-O)+(Math.random()-.5)*.8,J=We.eclat[0]+Math.random()*(We.eclat[1]-We.eclat[0]),j=Math.max(1.2,2*T.rayon/s),Y=Uh((j-We.petite)/Math.max(.5,We.grande-We.petite));g.push({b:{x:F,y:$,d:j,depart:US(R)+Math.random()*We.effrite,vie:We.vie[0]+Math.random()*(We.vie[1]-We.vie[0]),ex:Math.cos(U)*J,ey:Math.sin(U)*J,vitesse:We.montee*(.7+.6*Y)*(.85+.3*Math.random()),balance:We.balance*(.5+.5*Y)*(.7+.6*Math.random()),rythme:We.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:T,place:p.places[S]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=T=>T.pixels.length<s*s,b=bn(J2("--muted"),We.cerne.gris),M=bn(J2("--bad"),We.cerne.faux),x=J2("--surface"),A=bn(x,We.reflet),w=bn(x,0),C=TV(o.lignes.length);let E=0;const k=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:T,m:S,place:F,faux:$}of g){const R=PV(T,E);if(!R)continue;const I=T.d*R.s/2;if(R.encre>0){r.globalAlpha=R.encre;const J=S.x1-S.x0+1,j=S.y1-S.y0+1,Y=J/s*R.s,X=j/s*R.s;r.drawImage(m,F.x,F.y,J,j,R.x+(S.x0/s-T.x)*R.s,R.y+(S.y0/s-T.y)*R.s,Y,X)}if(y(S)||R.cerne<=0)continue;r.globalAlpha=.9*R.cerne;const B=R.x-.36*I,O=R.y-.4*I,U=r.createRadialGradient(B,O,0,B,O,I*.6);U.addColorStop(0,A),U.addColorStop(.6,A),U.addColorStop(1,w),r.fillStyle=U,r.beginPath(),r.arc(R.x,R.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=$?M:b,r.lineWidth=.75,r.beginPath(),r.arc(R.x,R.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=Ji({step(){E+=1e3/oo;for(const T of g)T.parti||E<T.b.depart||(T.parti=!0,h.retirer(T.m));return E<C?!0:(P.boucle.stop(),P.cv.remove(),Y1.delete(P),!1)},draw:k}),zL(o,n),k(),Y1.add(P),P.boucle.start(),!0}let Ae=null,QS=null,Dm=0,ri=0,Bm=!1,X1=1,Ny=[],Nh=0;const jS=560,GS=320,FV=jS+GS,zS=1e3;function kf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function $V(e,t){YS(),Dm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();QS=o,Ae=document.createElement("div"),Ae.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=$l(t),s.style.setProperty("--mult-l",`${_V(t)}ch`),Ae.append(r,s),Ae.classList.add("descente"),t>1&&Ae.classList.add("withmult","porte");const i=Ae;setTimeout(()=>i.classList.remove("descente"),d1.descente+100),document.body.appendChild(Ae);const a=Ae.getBoundingClientRect().width;kf(Ae,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function IV(){return Ae}function VS(e,t){Ae&&(Ae.classList.add("en-paire"),kf(Ae,e,t))}function qV(e){if(!Ae)return;const t=e.getBoundingClientRect();t.width>0&&VS(t.left+t.width/2,t.top)}function _V(e){return Math.max($l(Math.max(1,e)).length,...yk.map(t=>$l(t).length))}function OV(e){if(!Ae)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Ae.offsetWidth,kf(Ae,n.left+n.width/2,n.top)}function UV(){return QS}function NV(){Ae?.classList.add("withmult")}function JS(e){if(Bm){X1=e;return}const t=Ae,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=$l(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Rm()&&(n.offsetWidth,n.classList.add("saut"))}const WS=840;function Rm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function QV(e){cM(),Ae&&(Bm=!0,Ny=[setTimeout(()=>lM(e,!0),d1.descente+d1.lecture)])}function cM(){for(const e of Ny)clearTimeout(e);Ny=[],Bm=!1,X1=1}function jV(e){HS(e),cM();const t=Ae,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(lM(e),!0)}function lM(e,t=!1){const n=Ae,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Nh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Ae!==n||r!==Nh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Bm=!1;const f=X1;X1=1,f>1&&JS(f)};if(Rm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(Ae!==n||r!==Nh)return;const f=Math.min(1,(performance.now()-c)/WS),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function GV(){Ae?.classList.add("acquis")}function HS(e){Dm=Math.max(0,Math.floor(e))}const zV=620;function VV(e){const t=Ae,n=t?.querySelector("b");if(!t||!n)return;const o=c8(Dm,e),r=parseInt(n.textContent??"",10)||0;if(ri&&cancelAnimationFrame(ri),ri=0,Rm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),Lw(n,{nombre:5,retard:80,teinte:"faux"}),Lw(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Ae!==t)return;const a=Math.min(1,(performance.now()-s)/zV),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),ri=a<1?requestAnimationFrame(i):0};ri=requestAnimationFrame(i)}function JV(e){const t=Ae?.querySelector("b");t&&(t.textContent=String(e))}const On={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function Lw(e,t={}){if(Rm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??On.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=On.min+Math.pow(Math.random(),1.6)*(On.max-On.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=On.eclatMin+Math.random()*(On.eclatMax-On.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(On.monteeMin+Math.random()*(On.monteeMax-On.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*On.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*On.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+On.etalement+50)}}function WV(){if(!Ae)return;const e=Ae;Ae=null,NS(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},zS)}function YS(){ri&&cancelAnimationFrame(ri),ri=0,cM(),Nh++,Dm=0,Ae&&(Ae.remove(),Ae=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function HV(e){if(!Ae){e();return}const t=Ae;Ae=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,kf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,kf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},GS)},jS)}const ut={setMult:JS,start:$V,toEl:OV,origine:UV,showMult:NV,porterFerveur:QV,valider:jV,fondre:lM,miser:HS,entamer:VV,acquire:GV,setValue:JV,bloc:IV,placer:VS,suivre:qV,evaporate:WV,kill:YS,home:HV};function XS(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function Ew(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const KS=e=>Math.min(5,Math.max(1,e));function ZS(e){return Kf(Math.round(KS(e.p)))}function e9(e){return e.mode==="ressort"?e.cible:ZS(e)}function YV(e,t,n){e.v=t,e.cible=Kf(Math.round(KS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function XV(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Fm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const Sw=4;function KV(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/Sw;for(let i=0;i<Sw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Fm(e,e.cible),!1):!0}function ZV(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const eJ=1/60;let ze=XS(),Qy=null,B0=!1,Lf=!1,jy=1,$m=0,Gy=[],t9=()=>{},el=null,W2=0,Pw=0,Cc=1,js=[],wr=0;function uM(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const fM=()=>$m*st.repere,R0=()=>st.ecart;function tJ(e){se(e),Gy=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Gy.push({el:n,u:t})}}function nJ(){const e=D("tiLuCorps");e&&!uM()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(st.vibre)}catch{}}function n9(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=E0(e)),n&&(n.textContent=$l(cf(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${E0(e)}, mise ${$l(cf(e))}`)}function Ef(){const e=fM();for(const n of Gy){const o=ZV(n.u,ze.p,st.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/st.fondu),i=e-o.y*R0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=ZS(ze);t!==jy&&(jy=t,n9(t),nJ(),t9(t))}function Qh(){Qy??=Ji({step:()=>KV(ze,eJ,st.raideur,st.amorti),draw:Ef}),Qy.start()}function zy(e){if(YV(ze,e,st.elan),uM()){Fm(ze,ze.cible),Ef();return}Qh()}function oJ(e,t){const n=e-t.getBoundingClientRect().top,o=st.rayon,r=Math.max(-1,Math.min(1,(fM()-n)/(o*R0())));return Kf(Math.round(Math.min(5,Math.max(1,ze.p+o*Math.asin(r)))))}function rJ(e){e.addEventListener("pointerdown",n=>{if(!(!B0||Lf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}el=n.pointerId,ze.mode="tire",ze.v=0,Cc=ze.p,W2=Pw=n.clientY,js=[{t:n.timeStamp,y:n.clientY}],Qh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==el||ze.mode!=="tire")return;const o=n.clientY-W2;for(W2=n.clientY,Cc+=o*st.sensibilite/R0(),ze.p=Ew(Cc,st.elastique),js.push({t:n.timeStamp,y:n.clientY});js.length>2&&n.timeStamp-(js[0]?.t??0)>100;)js.shift()});const t=n=>{if(n.pointerId!==el||(el=null,ze.mode!=="tire"))return;if(Math.abs(n.clientY-Pw)<4){XV(ze,oJ(n.clientY,e)),uM()?(Fm(ze,ze.cible),Ef()):Qh();return}const o=js[0],r=js[js.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),zy(s*st.sensibilite/R0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{B0&&($m=e.clientHeight,o9(),Ef())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!B0||Lf)return;ze.mode!=="tire"&&(Cc=ze.p),ze.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;Cc-=o*st.molette/R0(),ze.p=Ew(Cc,st.elastique),Qh(),wr&&clearTimeout(wr),wr=setTimeout(()=>{wr=0,zy(0)},130)},{passive:!1})}let Tw=!1;function o9(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${st.largeur}px`),t("--repere",`${fM()}px`),t("--lu-echelle",String(st.badge)),t("--cran-echelle",String(st.cranEchelle)),t("--cran-ms",`${st.cranMs}ms`),t("--jouer-d",`${st.bouton}px`),t("--jouer-y",`${$m*st.boutonHaut}px`),t("--jouer-bord",`${st.boutonBord}px`)}function sJ(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(Tw||(Tw=!0,rJ(t)),t9=e,$m=t.clientHeight,o9(),tJ(n),ze=XS(1),jy=1,Lf=!1,B0=!0,n9(1),Ef(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function iJ(){wr&&(clearTimeout(wr),wr=0),ze.mode==="tire"&&zy(0),Lf=!0,el=null;const e=e9(ze);return D("tiRoulette")?.classList.add("valide"),e}function aJ(){return e9(ze)}function cJ(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function r9(){B0=!1,Lf=!1,el=null,wr&&clearTimeout(wr),wr=0,Qy?.stop(),Fm(ze,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const ue=Kn.vitrail,qe=PB,Ui=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Fo=(e,[t,n])=>Ui((e-t)/(n-t)),Ho=e=>{const t=Ui(e);return t*t*(3-2*t)},K1=e=>{const t=Ui(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Vy=e=>1-(1-Ui(e))**3;function H2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function lJ(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Ui(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const Ma=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function uJ(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const Dw=(1+Math.sqrt(5))/2,fJ=(()=>{const e=[];for(const t of[-1,1])for(const n of[-Dw,Dw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),ki=e=>fJ[e],dM=(()=>{const e=(r,s)=>{const i=ki(r),a=ki(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function s9(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Oc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],_o=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],is=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Z1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],i9=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],F0=e=>is(e,1/(Math.hypot(...e)||1));function Bw(e,t,n,o){const r=Oc(e,t),s=Math.cos(o),i=Math.sin(o);return _o(t,_o(_o(is(r,s),is(i9(n,r),i)),is(n,Z1(n,r)*(1-s))))}function Jy(e,t){const[n,o,r]=dM[e],s=[ki(n),ki(o),ki(r)].map(c=>s9(c,t.a)),i=F0(_o(_o(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function dJ(e,t,n,o,r,s){const i=qe.petale,[a,c,l]=dM[e],[f,d,h]=[ki(a),ki(c),ki(l)].map(U=>s9(U,t.a)),p=(U,J)=>{const j=is(_o(U,J),.5);return is(j,1+(1/Math.hypot(...j)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=U=>[t.cx+U[0]*t.r*t.sx,t.cy+U[1]*t.r*t.sy],M=(U,J,j)=>{const Y=F0(i9(Oc(J,U),Oc(j,U)));return Z1(Y,_o(_o(U,J),j))<0?is(Y,-1):Y},x=Math.floor(Ma(e+.5)*3)%3,[A,w,C]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=F0(Oc(w,A)),k=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*Ma(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*Ma(e+.8)));let P=i.angle*o+k;Math.hypot(...Bw(C,A,E,.1))<Math.hypot(...C)&&(P=-P);const T=U=>{const J=Oc(U,A),j=Oc(J,is(E,Z1(J,E)));return Bw(_o(U,is(j,i.pointe*s+i.effile*o)),A,E,P)},[S,F,$,R,I,B]=[f,d,h,m,g,y].map(T),O=(U,J,j)=>({pts:[b(U),b(J),b(j)],n:M(U,J,j)});return{faces:[O(S,R,B),O(R,F,I),O(B,I,$),O(R,I,B)],bord:[S,R,F,I,$,B].map(b),bord0:[f,m,d,g,h,y].map(b),n:F0(_o(_o(f,d),h))}}function a9(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function Rw(e){return 1-(1-Ho(Fo(Math.min(e,ue.monte[1]),ue.monte)))**1.65}function wu(e,t){const n=Rw(t),o=1-n,r=Math.min(t,ue.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:ue.rayonLache+(e.rayon-ue.rayonLache)*K1(Fo(t,ue.serre)),sx:1,sy:1,a:.03*r+2.4*Rw(r)}}function Fw(e,t){if(t<0||t>=ue.casse)return null;const n=wu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function $w(e,t){const n=wu(e,t);return[n.cx,n.cy]}const Im=e=>e-ue.pose[0];function Wy(e){const t=Im(e);if(t<=0)return 0;const n=e-(ue.casse-2*qe.souffle.periode);return Ho(t/qe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/qe.souffle.periode))}function hJ(e,t){const n=Im(t),o=n<=0?0:Ho(n/qe.murmure.entree);let r=0,s=0,i=0;for(const a of qe.murmure.vagues){const c=a.tour*n+a.ph,l=F0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=Z1(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=qe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function pJ(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function mJ(e,t){const n=h1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function gJ(e,t){const n=ue.escortes,[o,r]=e.p0,s=mJ(n,t),i={...wu(e,ue.pose[1]),cx:o,cy:r,r:ue.rayonLache},a=c=>{const l=Jy(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return dM.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:ue.pose[0]+(ue.pose[1]-ue.pose[0])*l/(n-1),col:s[l]}))}function c9(e,t,n,o){const r=Im(o),s=Ho((o-t.arrivee)/12),i=.42+.58*K1(Fo(o,ue.ferme)),a=Vy((o-t.arrivee)/qe.nait),c=(qe.petale.min+(1-qe.petale.min)*Wy(o))*s,l=dJ(t.f,n,s,c,r,s),f=l.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=hJ(l.n,o),m=1+(qe.souffle.ampl*Wy(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*qe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*qe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Ho(r/qe.chaos.entree)*s;l.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*Ma(A))+6.28*Ma(A+.3))+.4*Math.sin(r*(.11+.05*Ma(A+.7))+6.28*Ma(A+.9)),C=Math.max(0,w-qe.chaos.seuil)/(1-qe.chaos.seuil)*y*qe.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let k=E[0]-f[0],P=E[1]-f[1];(M===3||Math.hypot(k,P)<.5)&&(k=f[0]-n.cx,P=f[1]-n.cy);const T=Math.hypot(k,P)||1,S=k/T*C,F=P/T*C;(x?e.dos:e.devant).push({pts:b.pts.flatMap($=>{const R=g($);return[R[0]+S,R[1]+F]}),col:t.col,a:Ui(2*a),dos:x})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function yJ(e,t,n){const o={dos:[],devant:[]};if(n>=ue.casse||!e.escortes.length)return o;const r=wu(t,n);for(const s of e.escortes)n>=s.arrivee&&c9(o,s,r,n);return o}function bJ(e,t,n){const o=ue.casse-1,r=wu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=c9(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function xJ(e){const t=qe.feuille;e.t++;const n=Ho(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=qe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function l9(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function vJ(e,t){const n=qe.rond;e.touche&&(e.x-=e.vent*Ho(e.t/45));const o=l9(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],C=o[(A+1)%r];o.push([(w[0]+C[0])/2,(w[1]+C[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*l+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function MJ(e,t,n,o){const r=Im(n);if(n>=ue.casse||r<=10)return;const s=qe.miette,i=n-(ue.casse-2*qe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%qe.souffle.periode===qe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=wu(t,n),l=1+qe.souffle.ampl*Wy(n),f=e.escortes.filter(d=>n>=d.arrivee&&Jy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Jy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function wJ(e,t,n,o,r){Number.isFinite(o)&&MJ(e,n,o,r),o===ue.casse&&e.escortes.length&&bJ(e,n,r);for(const i of e.feuilles)xJ(i),e.rond&&vJ(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=qe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function AJ(e,t){const n=[];for(const o of e.feuilles){const r=l9(o).flat(),s=lJ(o.teinte,o.col,Ho(o.t/20));n.push({pts:r,col:s,a:Ui((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:uJ(o.x,o.y,o.s,o.rot),col:o.col,a:Ui((t.hauteur-6-o.y)/40)});return n}function CJ(e,t,n,o){const r=a9(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<ue.casse){if([s.cx,s.cy]=$w(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<ue.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<ue.monte[0]?[0,0]:[-.3,-.9],s.peur=t<ue.monte[0]?.35*Fo(t,[0,ue.ferme[1]]):0,t>=ue.monte[0]&&t<ue.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Fo(t,[ue.monte[0],ue.arret[0]]))),t>=ue.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=ue.elan[0]){const b=K1(Fo(t,ue.elan));s.th=n.th+H2(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let C=w;if(t>=ue.touche[0]){const E=Vy(Fo(t+1,ue.touche));C=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=ue.touche[1]&&(s.peur=.6*Ho(Fo(t,[ue.touche[1],ue.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=$w(r,ue.casse),f=ue.lance[1]-ue.casse,d=ue.casse+f,h=[l[0],l[1]+qe.pese/2*f*f],p=b=>r.thTouche+H2(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-ue.casse;m.cx=l[0],m.cy=l[1]+qe.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-b/14);let E=c+C*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const k=K1(Fo(t,ue.raccord));E+=(c-E)*k;const P=a+A*(1-k);m.cx=i[0]+P*Math.sin(E),m.cy=i[1]+P*Math.cos(E);const T=Math.PI/2-E;m.th=T+H2(T,p(f))*.65**b;const S=A*(1-k)/x;m.sx=1+.1*Math.max(0,S)-.05*Math.max(0,-S),m.sy=1-.06*Math.max(0,S)+.04*Math.max(0,-S)}const g={...o.q};if(t<ue.lance[1]){const b=Vy(Fo(t+1,ue.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Ho(Fo(t,ue.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Ho(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const Sf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),lt=(e,t,n)=>e+(t-e)*n,yt=e=>{const t=Sf(e);return t*t*(3-2*t)},Et=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),tl=(e,t,n=10)=>e<=0||e>=t?0:Math.min(yt(e/n),yt((t-e)/n)),Iw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,kJ=e=>Math.min(Iw((e%197+197)%197),Iw((e%431+431)%431-14)),qm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function u9(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function f9(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function qw(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Qu=3,ju=20,ep=3.5,LJ=Kn.debut,EJ=Kn.arrivee,Ss=Kn.vitrail.debut,Pf=Ss+Kn.vitrail.duree,SJ=128,d9=e=>e>=Pf?e-(Pf-SJ):e,hM=e=>e>=Ss&&e<Pf;function _m(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function qo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:ep,ext:1,extTours:1,ondule:0,ph:0,...t}}function Hs(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function Tf(e,t){if(hM(t))return CJ(e,t-Ss,Tf(e,Ss-1),Tf(e,Pf));const n=d9(t),o=_m(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Et(f,0,10);return Hs(o,s,d,lt(24,i,yt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=qo(s,{tours:2.5,R:2.6-.5*Et(f,0,12)}),o.peur=.3*(1-yt(f/30)),o.reg=qm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=tl(f,20,6);return Hs(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-yt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=qo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=yt(f/14);return Hs(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=qo(s,{tours:lt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*yt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=yt((f-9)/5);return o.q={...qo([lt(h[0],s[0],p),lt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Hs(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=qo(s,{tours:1.5,extTours:yt(f/6),R:2.4}),o.peur=lt(.9,.2,yt(f/22)),o.reg=[0,-1],o.oG=1-.95*Et(f,26,33),o.oD=1-.95*Et(f,29,36),o}if(n<266+Qu*ju){const f=n-266,d=Math.floor(f/ju),h=f%ju/ju,p=d%2?1:-1,m=c-4,g=(m-i)/Qu,y=(ep-1.5)/Qu,b=yt(h/.6),M=m-g*(d+b);Hs(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Et(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=qo(s,{tours:1.5+y*(d+b),R:lt(2.4,2.1,(d+b)/Qu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+Qu*ju);return Hs(o,s,0,i),o.sx=1+.04*Et(l,0,6)-.05*Et(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Et(l,1,14),o.q=qo(s),o.reg=[0,0],o}function PJ(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=qw(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:LJ,v:0,pose:_m(),fumee:[],rnd:o,vitrail:pJ(),chemin:null,rndVerre:qw(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=nl(r),r}function TJ(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Kn.suitGeste?e.geste:e.geo.centre}function DJ(e){let t=0;for(const n of e.inclins)t+=n.a*tl(e.v-n.v0,n.d,10);return t}function h9(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function BJ(e){const t=_m(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=kJ(n),t.reg=e.regard,e.reduit)return Hs(t,r,0,o.tige),t.q=qo(r,{tours:ep}),t.rieur=e.content||e.reactions.some(g=>RJ(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=DJ(e),c=o.tige,l=2.1,f=ep,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Et(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=yt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-yt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Et(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*Sf(y/2)),c+=2*Et(y,0,8),t.peur=Math.max(t.peur,.75*Sf(y/2)*(1-yt((y-4)/18))),l-=.3*Et(y,2,22);const b=tl(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,lt(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*tl(M,50,8),t.douteY=2*yt(M/12))}else if(g.type==="penche"&&y<80){const b=tl(y,76,16);a+=.22*b;const M=Et(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Et(y,34,42)+Et(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*tl(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Et(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Et(y,34,52)+Et(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=yt(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=lt(l,1.8,m),f+=.8*m,t.sx=lt(t.sx,.965,m),t.sy=lt(t.sy,1.02,m),t.oG=lt(t.oG,.72,m),t.oD=lt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<h9(g.type))&&(t.rieur=1),Hs(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=qo(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function RJ(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function FJ(e){const t=_m(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=yt(n/8);return t.cx=lt(r.cx,i[0],a),t.cy=lt(r.cy,i[1],a),t.th=lt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=qo(s)),t.reg=qm(o[0]-t.cx,o[1]-t.cy),t}if(n<Kn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=yt((n-8)/48),f=u9(i,a,c,o,l),d=f9(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=lt(lt(Math.PI/2,h,yt((n-8)/10)),0,yt((l-.75)/.25));const p=Et(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-yt((n-10)/16);return s&&m>0&&(t.q=qo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function nl(e){if(e.mode==="arrivee"){const t=Tf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?FJ(e):BJ(e)}function Li(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Hy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Ra(e,t=.3){return(e.rnd()-.5)*2*t}function jh(e,t,n,o){Li(e,[t.cx+Ra(e,3),t.cy+12],n+Ra(e),o+Ra(e),{vie:20,r0:2.2,a:.32})}function _w(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();Li(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function $J(e,t){if(e.t<Ss&&e.t%3===0){const o=Hy(t);Li(e,[o[0],o[1]+Ra(e,1.5)],-.5,0)}if(hM(e.t))return;const n=d9(e.t);n===150&&Li(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&jh(e,t,0,1.3),(n===328||n===332||n===336)&&Li(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function IJ(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?jh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?_w(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?jh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&jh(e,t,.2,1),o===76&&_w(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&Li(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function qJ(e,t){const n=e.retourU;if(n>=9&&n<13&&Li(e,Hy(t),-1.3*Math.cos(t.th)+Ra(e),-1.3*Math.sin(t.th)+Ra(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Hy(t);Li(e,[o[0],o[1]+Ra(e,1.5)],-.6,0)}}function Ow(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Ss:1/0;if(t===0&&!e.vitrail.choisi){const n=Tf(e.geo,Ss-1),o=Tf(e.geo,Pf);e.chemin=a9(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=gJ(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||wJ(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function _J(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<h9(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=TJ(e),o=e.pose,r=n==="joueur"?[0,0]:qm(n[0]-o.cx,n[1]-o.cy);e.regard=[lt(e.regard[0],r[0],.3),lt(e.regard[1],r[1],.3)]}function OJ(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Ss;if(t<Kn.vitrail.ferme[1])return null;const n=Fw(e.chemin,t);if(!n)return null;const o=Fw(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function UJ(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&Ow(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=EJ?(e.mode="vie",e.regard=[0,0],e.pose=nl(e)):(e.pose=nl(e),$J(e,e.pose)),Ow(e)):e.mode==="vie"?(_J(e),e.pose=nl(e),IJ(e,e.pose)):(e.retourU++,e.retourU>=Kn.retour&&(e.mode="fini"),e.pose=nl(e),e.mode==="retour"&&qJ(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,p9(e)):e.attente--))}function p9(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=nl(e)}function NJ(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function m9(e,t){e.geste=t,e.gesteDepuis=e.v}function QJ(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Kn.retour-1;o<0?p9(e):e.attente=o}function jJ(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ze,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ze,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ze,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function GJ(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=W,im(e,t.queue),e.fill(),jJ(e,t),e.restore()}function zJ(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=u9(i,l,f,a,x),w=f9(i,l,f,a,Math.min(.999,Math.max(.001,x))),C=qm(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+C[0]*E,y:A[1]+C[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=Sf(1-(c-13)/60,.55,1),y=M=>d[M].helice?lt(1.3,2.4,Sf((m-1-M)/10)):lt(3,2.4,M/h)*lt(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],C=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),W)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${_r().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=W,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),W)}}function VJ(e,t){e.fillStyle=et;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function JJ(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=W,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function Y2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=ev(t.col),e.fill(),e.globalAlpha=1}}function WJ(e,t){const n=t.pose;VJ(e,t);const o=t.mode==="arrivee"&&hM(t.t)&&t.chemin?yJ(t.vitrail,t.chemin,t.t-Ss):null;if(o)for(const r of o.dos)Y2(e,r);if(zJ(e,n,t.geo.K0[1]),GJ(e,n),JJ(e,n),o)for(const r of o.devant)Y2(e,r,y8.devant);for(const r of AJ(t.vitrail,t.geo))Y2(e,r)}const hi=16,HJ=30,g9=e=>Math.max(hi,Math.min(HJ,Math.floor(e)));let Kt=null,Lt=null,pi=null,Yy=null,Xy=[0,0];function YJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Sd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function y9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function XJ(){const e=Sd();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function b9(e,t){const n=Sd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function x9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?b9(t.left+t.width/2,t.top+t.height/2):null}function tp(e){if(!Kt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=b9(e.clientX,e.clientY);t&&m9(Kt,t)}function v9(){if(!Kt)return;const e=x9(document.activeElement);e&&m9(Kt,e)}function KJ(e){Kt&&NJ(Kt,e.signal,x9(e.cible))}function ZJ(e){if(!Lt||!pi)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=g9(e.top),o=Math.round(e.width+2*hi),r=Math.round(e.height+hi+n),s=`${e.left-hi}px`,i=`${e.top-n}px`;Lt.style.left!==s&&(Lt.style.left=s),Lt.style.top!==i&&(Lt.style.top=i),(Lt.width!==Math.round(o*t)||Lt.height!==Math.round(r*t))&&(Lt.width=Math.round(o*t),Lt.height=Math.round(r*t),Lt.style.width=`${o}px`,Lt.style.height=`${r}px`),pi.setTransform(t,0,0,t,t*hi,t*n)}function eW(){const e=Kt;if(!e)return;const t=Sd();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){Au();return}if(pi&&Lt){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};ZJ(n);const o=g9(n.top);pi.clearRect(-hi,-o,n.width+2*hi,n.height+hi+o),WJ(pi,e),Zx(pi)}}function tW(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Sd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const M9=Ji({step(){Kt&&(Kt.vitrail.rond=Kt.vitrail.feuilles.length?tW():null,UJ(Kt))},draw:eW});function nW(){const e=Kt?OJ(Kt):null;return e?{...e,x:e.x-Xy[0],y:e.y-Xy[1]}:null}function oW(e,t){Au();const[n,o]=y9();Xy=[n,o];const{w:r,h:s}=XJ(),i=yu()?Kn.coinTel:Kn.coin,a=Sd()?.r.top??125;Kt=PJ({F:[e+n,t+o],K0:[i,.75],tige:Kn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:YJ()}),u.spectateur=!0,Lt=document.createElement("canvas"),Lt.className="zspectateur",Lt.setAttribute("aria-hidden","true"),document.body.appendChild(Lt),pi=Lt.getContext("2d"),Yy=H.ecouter(KJ),document.addEventListener("pointerdown",tp,{capture:!0,passive:!0}),document.addEventListener("pointermove",tp,{capture:!0,passive:!0}),document.addEventListener("keydown",v9,{capture:!0}),M9.start()}function rW(e,t,n){if(!Kt)return;if(!(n>0)){Au();return}const[o,r]=y9();QJ(Kt,[e+o,t+r],n/1e3*60)}function Au(){M9.stop(),Yy?.(),Yy=null,document.removeEventListener("pointerdown",tp,{capture:!0}),document.removeEventListener("pointermove",tp,{capture:!0}),document.removeEventListener("keydown",v9,{capture:!0}),Lt?.remove(),Lt=null,pi=null,Kt=null,u.spectateur=!1}const sn=SB;function Uw(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const X2=e=>Math.abs(e)<.001?0:e;function K2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=X2(t.bx*sn.amorti),t.by=X2(t.by*sn.amorti),t.bs=X2(t.bs*sn.amorti))}function sW(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=sn.amorti,n.by*=sn.amorti,n.bs*=sn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function iW(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*sn.biais*Math.abs(m)*i,f+=h*g*sn.biais*Math.abs(m)*i,[l,f]}function aW(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<sn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+sn.epaisseur+o.s*.5;if(a>=c+sn.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=iW(d,h,l,f,a,c),g=Uw(o);g.bx+=p*sn.prise,g.by+=m*sn.prise,g.bs+=V((p*-f+m*l)*sn.prise*sn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(sn.sortieMax,c-a);if(r!==null){const m=Uw(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const Df=e=>{const t=V(e,0,1);return t*t*(3-2*t)},Ky=e=>1-(1-V(e,0,1))**3;function cW(e,t){const n=V(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const w9=2.5*dn.depassement;function lW(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(dn.etalement*V(o,0,1))}function uW(e){const t=dn.elan*dn.trajet/(3+w9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function fW(e,t,n){const o=e.arc;if(!o)return;const r=V(t/dn.trajet,0,1),s=cW(r,w9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Ky(r);const l=o.r0+(e.spin??.08)*dn.trajet*.6*Ky(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*Df((r-.6)/.4)}function A9(e){return 1-Df(e/dn.trajet)}function Zy(e){const t=(e+3)/dn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:dn.tache*Ky(t),pigment:dn.pigment*.32*(1-Df(t*.9-.1)),eclat:1-Df(t*1.5)}}const C9=e=>e+dn.diffusion;function dW(e,t){const n=dn.diffusion*.35;return Df((e-(t-n))/n)}function hW(e){const t=e/dn.bondPas;return t<=0||t>=1?1:1+dn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Ln=[],ha=null,$0=null;function pW(){const e=new URLSearchParams(location.search).get("defi");return Sl.find(t=>t===e)??null}function gae(e){$0=e}function k9(){Ln=[],ha=null,$0=pW()}function mW(){zi("sac"),Ln=Wt(Sl);const e=Ln[Ln.length-1];if(Ln.length>1&&e===ha){const t=Ie()*(Ln.length-1)|0;Ln[Ln.length-1]=Ln[t],Ln[t]=e}}function gW(){return Ln.length||mW(),$0?(ha=$0,$0=null,Ln=Ln.filter(e=>e!==ha),ha):(ha=Ln.pop(),ha)}const eb={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let ao=null,Dn=null,Gn=null,Nn=null,Uo=null,tn=null;const L9=1.2,E9=1.4;let np=2.4,tb=0,S9=0,nb=!1,P9={x:0,y:0};function yW(){Dn=null}function bW(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Gh(e,t){return`${b8} ${e}px ${t}`}function ob(e){try{e.letterSpacing=x8}catch{}}function xW(e,t,n,o){try{const r=bW(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,xB));ob(i),i.font=Gh(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*vB);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=Gh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;ob(i),i.font=Gh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function T9(){return h1[Math.random()*h1.length|0]}function vW(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,P9={x:e.x,y:e.y},u.shards=[])}function MW(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of od(o,e))t.push([r,a,c,o.w??ye]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ye]),t.push([r,s+i/2,s+a,o.w??ye])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:T9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function wW(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:V(m,c,n-c),y:V(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??T9()})}}function AW(){if(!ao)return;const e=V(u.shards.length,170,460),t=xW(u.injName,ao.w,ao.h,e);if(!t||!t.points.length){u.shards=[];return}np=Math.max(1.6,t.step*.68),Dn={cx:ao.cx,cy:ao.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{Gn=document.createElement("canvas"),Gn.width=Math.round(t.pw*L9*n),Gn.height=Math.round(t.ph*E9*n),Nn=Gn.getContext("2d"),Uo=document.createElement("canvas"),Uo.width=Gn.width,Uo.height=Gn.height,tn=Uo.getContext("2d")}catch{Gn=null,Nn=null,Uo=null,tn=null}wW(u.shards,t.points.length,u.width,u.height,P9);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=ao.cx+m[0],p.ty=ao.cy+m[1],p.keep=!0,p.cf=p.col??W,p.depart=lW(m[0],c,Math.random()),p.pose=p.depart+dn.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-ao.cy,d.x-ao.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}tb=l.reduce((f,d)=>Math.max(f,d.pose??0),0),nb=$9(),S9=C9(tb)+(nb?0:dn.bondPas)}const Z2=new Map;function Nw(e,t){const n=`${e}${t?"+":""}`;if(Z2.has(n))return Z2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return Z2.set(n,o),o}function D9(e,t,n,o){ob(e),e.font=Gh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=W,e.fillText(t.txt,n,o)}function CW(e){if(Dn){if(u.injPhase==="mot"){kW(e,Dn);return}u.injPhase==="tirage"&&(e.save(),D9(e,Dn,Dn.cx,Dn.cy),e.restore())}}function kW(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Zy(n-h.pose);if(p.pigment<=.005)continue;const m=Nw(h.cf??W,!1);if(!m)continue;const g=np*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=Nw("#000000",!0);if(!tn||!Uo||!Nn||!Gn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*L9,i=t.ph*E9,a=t.cx-s/2,c=t.cy-i/2,l=C9(tb);Nn.setTransform(1,0,0,1,0,0),Nn.clearRect(0,0,Gn.width,Gn.height),Nn.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=np*Zy(n-h.pose).rayon;p<=0||Nn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=dW(n,l);f>0&&(Nn.globalAlpha=f,Nn.fillStyle="#000",Nn.fillRect(0,0,s,i),Nn.globalAlpha=1),tn.setTransform(1,0,0,1,0,0),tn.globalCompositeOperation="source-over",tn.clearRect(0,0,Uo.width,Uo.height),tn.setTransform(r,0,0,r,0,0);const d=nb?1:hW(n-l);tn.translate(s/2,i/2),tn.scale(d,d),D9(tn,t,0,0),tn.globalCompositeOperation="destination-in",tn.setTransform(1,0,0,1,0,0),tn.drawImage(Gn,0,0),tn.globalCompositeOperation="source-over",e.drawImage(Uo,a,c,s,i)}function B9(){D("tiScoreSlot")?.classList.remove("on"),r9(),u.tapArm=!1}function LW(){D("tawInject")?.classList.add("on")}function EW(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function SW(){B9();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}ao={cx:r,cy:s,w:n,h:o}}let Fa=0,Ml=0,Bf=!1;const PW=d1.attente;function R9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function TW(e,t,n){return Math.floor(R9(e,t)*cf(n))}function F9(){Fa&&clearTimeout(Fa),Ml&&clearTimeout(Ml),Fa=0,Ml=0}function $9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function I9(){Fa&&clearTimeout(Fa),Fa=0,!(Bf||!u.injecting)&&(Bf=!0,D("tiScoreSlot")?.classList.add("on"),uc.onStake(Math.floor(u.souffle),Math.max(1,u.mult),cf(aJ())))}function DW(e){Bf&&ut.setMult(cf(e))}function BW(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(sJ(DW),F9(),Bf=!1,u.tapArm=!0,Fa=setTimeout(I9,PW))}function Qw(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function RW(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=V((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function jw(e){const t=nW();t&&aW(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?A9(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function FW(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/yB);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=gB&&(u.relic=null,MW(),oW(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)Qw(n,.994,e,t),K2(n);if(jw(null),u.injT>=bB){SW();const n=gW();u.chosenKey=n,u.injName=eb[n].toUpperCase(),AW(),B9(),LW(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){RW(o,n),K2(o);continue}const r=o.depart??0;if(n<r){Qw(o,.95,e,t),K2(o);continue}o.arc||uW(o),fW(o,n-r,np),sW(o,A9(n-r)),o.a=Zy(n-(o.pose??0)).eclat}jw(n),n>=S9&&(u.shards=[],Gn=null,Nn=null,Uo=null,tn=null,ao=null,BW())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<g8),u.injPhase!=="tirage"}function $W(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=iJ();I9(),u.mise=TW(u.souffle,u.mult,e);const t=ut.valider(u.mise),n=u.chosenKey,o=()=>{if(Ml=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){Ml=setTimeout(o,400);return}uc.onLaunch(n,e)}},r=$9()?0:st.lancer+(t?WS:0);return r>0?Ml=setTimeout(o,r):o(),!0}function q9(){F9(),r9(),Bf=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,ao=null,Dn=null,Gn=null,Nn=null,Uo=null,tn=null}function IW(){const e=D("tawCanvas");if(!Dn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Dn.txt,fs:Dn.fs,fam:Dn.fam,weight:b8,track:x8,x:t.left+Dn.cx,y:t.top+Dn.cy}}catch{return null}}const He={active:!1,dx:0,dy:0,cote:0},Rf=Math.PI/180;function _9(e,t){const n=e*Rf,o=t*Rf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function O9(e,t){const n=t*Rf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function U9(e){return{pitch:Math.atan2(e.y,e.z)/Rf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Rf}}function rb(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function sb(e){const t=(Math.abs(e)-ya.mort)/ya.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),ya.courbe)}function qW(e,t){let n=sb(rb(e.roll,t.roll)),o=sb(rb(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function N9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function Q9(){return(Math.round(N9())%360+360)%360}const Jl=new Map;let Gw=null,pa=[],zw=0;function j9(){Jl.clear(),pa=[],He.dx=0,He.dy=0,He.cote=0}function _W(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function zh(e){D("taw")?.classList.toggle("prise",e)}function OW(e,t,n=performance.now()){if(e===null||t===null)return;const o=Q9(),r=U9(O9(_9(e,t),o));o!==Gw&&(Gw=o,pa=[],He.dx=0,He.dy=0,He.cote=0,zh(!1));let s=Jl.get(o);if(!s){if(pa.length||(zw=n,zh(!0)),pa.push(r),n-zw<ya.prise){Vw();return}s=_W(pa),Jl.set(o,s),pa=[],zh(!1)}const i=qW(r,s);He.dx+=(i.dx-He.dx)*ya.lissage,He.dy+=(i.dy-He.dy)*ya.lissage,He.cote+=(sb(rb(r.roll,s.roll))-He.cote)*ya.lissage,Math.abs(He.dx)<.02&&(He.dx=0),Math.abs(He.dy)<.02&&(He.dy=0),Math.abs(He.cote)<.02&&(He.cote=0),Vw()}function Vw(){He.active||(He.active=!0,D("taw")?.classList.add("tilt"))}let Jw=!1,Ww=!1,ea=null;const op=new Set;function Hw(){Ww||(Ww=!0,window.addEventListener("deviceorientation",UW))}function UW(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(op.size){const n=U9(O9(_9(e.beta,e.gamma),N9()));for(const o of op)o(n,t)}OW(e.beta,e.gamma,t)}function rp(){if(ea)return ea;if(typeof matchMedia!="function"||!matchMedia(nd).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(Hw(),ea=Promise.resolve(!0),ea):(ea=t.call(e).then(n=>(n==="granted"&&Hw(),n==="granted")).catch(()=>(ea=null,!1)),ea)}function G9(e){return op.add(e),()=>op.delete(e)}function NW(e){Jl.clear(),Jl.set(Q9(),{...e}),pa=[],zh(!1)}function z9(){return Jl.size>0}function QW(){if(Jw||(Jw=!0,!matchMedia(nd).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){rp();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||rp().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Sn={u:!1,d:!1,l:!1,r:!1},Pn={active:!1,dx:0,dy:0};function jW(){let e=0,t=0,n=0;const o=Sn.l||Sn.r||Sn.u||Sn.d;return Pn.active?(e=Pn.dx,t=Pn.dy,n=e):o||!He.active?(Sn.l&&(e-=1),Sn.r&&(e+=1),Sn.u&&(t-=1),Sn.d&&(t+=1),n=e):(e=He.dx,t=He.dy,n=He.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Om(){Sn.u=!1,Sn.d=!1,Sn.l=!1,Sn.r=!1,Pn.active=!1,Pn.dx=0,Pn.dy=0}function Yw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let Xw=!1;function GW(e){Xw||(Xw=!0,ir(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return gS(),t.preventDefault(),!0;const n=Yw(t);return n?(Sn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=Yw(t);n&&(Sn[n]=!1)}),bx(Om),QW(),VW(),zW(e),JW(e))}function zW(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function VW(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(Pn.dx=0,Pn.dy=0):(Pn.dx=l/d,Pn.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}Pn.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,Pn.active=!1,Pn.dx=0,Pn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function JW(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():gS()})}function kc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:yC()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(wV(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,ld(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:Mx})),u.lives<=0?(uc.onDeath(),!0):!1)}function WW(){const e=Math.floor(u.souffle);u.souffle=0,Zu(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:Mx}),u.mult>1&&(u.mult=1,ld(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,uc.onDeath()}function HW(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*FR(nf())*H8(u.width)*$I(),u.targetGap=V(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function YW(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*Fl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function XW(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*Fl(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<cn+s?(a=2*(cn+s)-a,r<0&&(r=-r)):a>t-cn-s&&(a=2*(t-cn-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||Cs(l)||qr(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??ye;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=V(i,d[0],d[2]),p=V(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,C=a-d[1],E=d[3]-a,k=Math.min(A,w,C,E);k===A?(b=-1,M=0,i=d[0]-s):k===w?(b=1,M=0,i=d[2]+s):k===C?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&BC(e)}const Ys={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function KW(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*Ys.ecart+0,y:u.birdY+t*Ys.ecart+o,vx:e*Ys.elan,vy:t*Ys.elan,life:Ys.vie,maxLife:Ys.vie,r0:2,a:.26,glycine:n})}function Kw(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=jW();G_(e,t,n);const r=!u.apercu&&!u.dlLock&&(!ba()||Xg())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=vi*(u.injecting?.45:1)*Math.min(1,n),C=x<0?BR(u.currentSpeed*u.slowMul):1,E=u.birdX,k=u.birdY;u.birdX=V(u.birdX+x*w*C,De,u.width-De),u.birdY=V(u.birdY+A*w,cn+De,u.height-cn-De),s=(u.birdX-E)/(vi*C),i=(u.birdY-k)/vi}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=UR(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=QR();r&&u.smokeTimer%Ys.tous===0&&s<-.35&&KW(1,0,c),oz(),ez();for(const x of u.smoke)x.vx===void 0?x.x-=Be.derive:(x.x+=x.vx-(x.derive??Ys.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;u.smoke=u.smoke.filter(x=>x.life>0),KG(r,i,c),Oz(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/Ax),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!Bl("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/LB)),!u.injecting&&!u.dlLock&&!Bl("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/EB)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?w0.relique:u.slowActive?w0.ralenti:1;if(u.frein=qR(u.frein,l),u.slowMul=u.frein*u.bouVit,HW(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(jI(),GI(WW))return!1;dz(),cj(),vj(o)}hm(),Ak();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const x=V((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(rB-1)*x*u.tn.fade}const d=f*u.bouVit*TR(u.width,u.height)*(u.apercu?hB:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),JI();const h=u.progress+DR(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*dB),g=!u.injecting&&!Bx(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!j4());g&&!v1(u)&&gk.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=mB&&(cz(),u.relicTimer=m8)),y&&u.mult<Cg&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(lz(),u.braiseTimer=lB)),u.spawnTimer<=0&&(!u.injecting&&y$()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!pz()&&!ba()&&!j4()&&(u.svPhase==="salve"?vz():v$()),u.spawnTimer=u.svPhase==="salve"?mz(m):m));for(const x of u.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)YW(x);else if(x.bouncy)XW(x);else if(x.libre){const A=(x.plaqT??0)>0?u.tnScroll:Fl(x.x);x.x+=((x.vx0??0)-u.currentSpeed*A)*u.slowMul,x.y=(x.y??0)+(x.vy0??0)*u.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*u.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*u.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*u.slowMul)}else{let A=-u.currentSpeed*(x.t==="couloir"?u.tnScroll:Fl(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*u.slowMul,x.y=(x.y??0)+w*u.slowMul}if(l$(),VI(),zI(),Tz(),FI()&&cQ(),u.obs=u.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<u.width+80),!u.injecting&&!ba()){for(const x of u.obs)if(!(x.dead||x.inerte||Cs(x)||qr(x))){if(x.t==="gate"){if(hr(x,()=>nM(x))&&kc())return!1;const A=x.cy??0,w=x.gap??0,C=x.w??ye;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+C/2<=u.birdX)if(x.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>A-w/2&&u.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;u.progress+=E,u.souffle+=E,x.flash=16,u.floats.push({x:x.x+C/2,y:A,t:`+${E}`,life:42,col:Na}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:x.x+C/2,y:A-22,t:"+50",life:60,col:Na}),lV()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(hr(x,()=>iz(x))&&kc())return!1}else if(x.t==="couloir"){if(hr(x,()=>oM(x))&&kc())return!1;!x.passe&&x.x+(x.w??ye)<=u.birdX&&(x.passe=!0,u.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,hr(x,()=>yw(x,7))&&kc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];Rg(x).map((C,E)=>[(A[E]??4)*Math.cos(C),(A[E]??4)*Math.sin(C)]).forEach((C,E)=>{x.nested&&E===1?u.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:v5(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...A1("bomb")}):u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,hr(x,()=>az(x,8))&&kc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];Rg(x).map((C,E)=>[(A[E]??8.5)*Math.cos(C),(A[E]??8.5)*Math.sin(C)]).forEach((C,E)=>{if(x.nested&&E===1){u.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:v5(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...A1("bombsq")});return}u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),hr(x,()=>yw(x,(x.s??0)*.5))){x.dead=!0;const A=u.lives<(x.rare?Fx:po);A&&u.lives++,u.apercu||(u.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&iq())}}else if(uz(x))fz(x);else if(hr(x,()=>hS(x))&&kc())return!1}}for(const x of u.floats)x.y-=.6,x.life--;u.floats=u.floats.filter(x=>x.life>0),CV(),YF(),u.cueillette&&++u.cueillette.age>=vV&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!ba()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:b}=u;if(b&&!u.injecting){const x=u.currentSpeed*u.slowMul*u.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)u.braise=null;else if(Nv()&&RQ(b,x)||b.noir)FQ(b)&&(u.braise=null);else if(Qg(b))b.trem=(b.trem??0)+1,b.rot+=kr.vrille*b.trem/Math.max(1,kr.tremble),b.trem>=kr.tremble&&hk();else{const A=u.birdX-b.x,w=u.birdY-b.y,C=Dt+b.s*.7;A*A+w*w<C*C&&(u.braise=null,u.mult=Math.min(Cg,u.mult+1),ld(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:Ri}))}}else b&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(Qg(M))M.trem=(M.trem??0)+1,M.trem>=Qr.tremble&&pk();else{const x=u.birdX-M.x,A=u.birdY-M.y,w=Dt+M.s*.7;x*x+A*A<w*w&&u.dlPhase==="none"&&!$s()&&!v1(u)&&uc.onRelicCaptured()}return A$(),hq(),BQ(),fV(),Gz(),eV(te()),rV(te()),Pq(),u_(),FW()}let Zw=null,ma=null,eA=!1;function tA(e,t){t!==eA&&(eA=t,e?.classList.toggle("plie",t))}function ZW(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==Zw&&(Zw=e,ma=e.getContext("2d")),!ma)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return ma.setTransform(s,0,0,s,0,0),ma.clearRect(0,0,o.width,o.height),ma.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Xs(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function pM(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function nA(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function ib(e,t,n,o){if(o<=n||e.length<2)return[];const r=[nA(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(nA(e,t,o)),r}function pr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function eH(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=pM(e);return ib(e,r,0,r[r.length-1]*t)}function oA(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function rA(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:pr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function tH(e,t,n,o,r,s,i){const a=Math.min(o+Ve,t.boite.x1+r),c=pd(e),l=[];for(let C=s;C<a;C+=3)l.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&l.push(C+r);l.push(a),l.sort((C,E)=>C-E);const f=e.xBouche+r,d=V(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const C of l){const E=C-r;if(C>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...rA(h,r,d),...oA(h,r,a).slice(1)),g.push(...rA(p,r,d),...oA(p,r,a).slice(1));break}C>f-d||(m.push([C,dd(e,n,E)]),g.push([C,hd(e,n,E)]))}const M=e.xPente-c+r,x=C=>C>=bm?C:0,A=x(V(M-s,0,i)),w=x(V(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function nH(e,t,n,o,r,s,i){const a=l=>qk(t,l[0]-r,l[1]),c=t.grille?void 0:l=>C_(t,l[0]-r,l[1]);return d_(oH(tH(e,t,n,o,r,s,i)),bm,!0,void 0,a,c)}function oH(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...pr(i,[0,-1],[1,0],o),...s(t,e.nH),...pr(a,[1,0],[0,1],r),...pr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...pr(c,[-1,0],[0,-1],o),pr(i,[0,-1],[1,0],o)[0]]}function rH(e,t,n){const o=-Ve,r=e+Ve,s=-Ve,i=t+Ve,a=Math.max(0,n-Ve),c=[[o,t/2],...pr([o,s],[0,-1],[1,0],a),...pr([r,s],[1,0],[0,1],a),[r,t/2]],l=pM(c),f=l[l.length-1];return c.push(...pr([r,i],[0,1],[-1,0],a),...pr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Ve-a+Math.PI*a/2}}function sH(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=rH(t,n,o),c=pM(s),l=c[c.length-1],f=(1-r)*a,d=[ib(s,c,f,i-f),ib(s,c,i+f,l-f)];for(const h of d)Xs(e,h)}function iH(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),tA(t,!1);return}e.style.display="block";const r=ZW(e,t);if(!r||!ma)return;tA(t,!0);const s=ma,{width:i,height:a}=u;s.strokeStyle=W,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=md(),h=o.ploie,p=Math.max(0,r.rayon-Ve);if(c==="arrivee"){const m=te(),g=Math.min(u.dlXG,n.xBouche+u.dlS);Xs(s,nH(n,o,a,i,u.dlS,g,p));const y=m?1:gd(n);for(const b of o.murs){const M=jk(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,Xs(s,eH(b.base,m?1:M).map(([x,A])=>[x+u.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of q1(o,d,f))Xs(s,m);for(const m of o.murs)Xs(s,Ha(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)Xs(s,Fk(g));const m=oe.sortie;sA(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...q1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Ha(g.base,g.graine,d,f,h,10),g.graine])];if(l-oe.effondre<aH)for(const[g,y]of m)Xs(s,V9(g,y));u.lives>0&&l>=yr.recadre&&sA(s,i,a,r.rayon,(l-yr.recadre)/(yr.recadreFin-yr.recadre));return}}const aH=120;function sA(e,t,n,o,r){const s=nr(r/.45),i=nr((r-.4)/.45),a=Math.max(0,o-Ve);if(i<=0&&s>0){const c=(t/2+Ve-a)*s;for(const l of[-Ve,n+Ve])Xs(e,[[t/2-c,l],[t/2+c,l]])}i>0&&sH(e,t,n,o,i)}function V9(e,t){const n=Math.max(0,u.dlT-oe.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function cH(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){fH(e,t);return}let[o,r]=Wa(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=te()||!m?1:V(gd(m)*1.5,0,1)}else n==="porte"?i=nr((u.dlT/oe.porte-.35)/.65):n==="effondre"&&([o,r]=V9([[o,r]],.5)[0]);if(s<=.01)return;const a=Pa(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?W:Ze,p=h===W?Ze:W;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ze,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=W,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const lH=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function uH(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=et,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function fH(e,t){const n=u.dlT,o=oe.sortie,r=te(),s=Nk(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*nr(n/30):.7;uH(e,s.x,s.y,s.r,s.tourne,f,W,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...dH(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Pa(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=V(i.k,0,1),e.fillStyle=W,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Pa(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=Pa(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=et;for(const d of lH){const h=f+2+d.v*(1-(1-V(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=et,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function dH(e){const[t,n]=Wa(e,e.sortie);return{x:t,y:n}}const hH=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function pH(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=W,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=W,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=et;const i=a=>r[a];for(const[a,c,l]of hH){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const ab=yr,cb=li,Cn=(e,t)=>e[t];function mH(e,t){return Mi.large*(1-t*(1-V((1-e)/.2,.35,1)))}const uh=new Float32Array(Ro),fh=new Float32Array(Ro);function gH(e,t,n){const o=t.t;if(o>=cb.retraitFin)return;const r=Cn(t.qx,0),s=Cn(t.qy,0),i=Cn(t.qx,Ro-1),a=Cn(t.qy,Ro-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<ab.accroche?1:xt((o-cb.lache)/8);for(let p=0;p<Ro;p++){const m=p/(Ro-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);uh[p]=Cn(t.qx,p)+l*g,fh[p]=Cn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Ro-1,p+1),b=Cn(uh,y)-Cn(uh,g),M=Cn(fh,y)-Cn(fh,g),x=Math.hypot(b,M)||1,A=m*mH(p/(Ro-1),d)/2;return[Cn(uh,p)-M/x*A,Cn(fh,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Ro;p++)e.lineTo(...h(p,1));for(let p=Ro-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function yH(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function J9(e,t,n,o){if(t.t<ab.accroche||t.t>=cb.mue+ab.efface)return;e.save(),e.globalAlpha*=1-qF(t.t);const r=Cn(t.qx,0)-t.vuX,s=Cn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])yH(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,Mi.large,o);e.restore()}function bH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,gH(e,t,n),J9(e,t,!1,n),e.restore())}function xH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,J9(e,t,!0,n),e.restore())}function vH(e,t,n,o){const r=document.createElement("canvas"),s=r.getContext("2d",{willReadFrequently:!0});if(!s)return[];s.font=t;const i=Math.ceil(s.measureText(e).width);r.width=i+4,r.height=Math.ceil(n*1.4+4),s.font=t,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(e,r.width/2,r.height/2);const a=s.getImageData(0,0,r.width,r.height).data,c=[];for(let l=o/2;l<r.height;l+=o)for(let f=o/2;f<r.width;f+=o)a[(Math.floor(l)*r.width+Math.floor(f))*4+3]>60&&c.push([f-r.width/2,l-r.height/2]);return c}const dh=new Map;function MH(e){const t=`${e.police}|${e.texte}`;let n=dh.get(t);return n||(n=wL(vH(e.texte,e.police,e.corps,Math.max(2,e.corps*jr.pas))),dh.size>8&&dh.clear(),dh.set(t,n)),n}const iA=(e,t)=>(e%t+t)%t,Lc=8;function W9(e,t,n,o,r={dx:0,dy:0},s=!1){if(n<0)return;const i=jr,a=MH(t);if(!a.length)return;const c=Array.from({length:Lc},()=>new Path2D),l=Array.from({length:Lc},()=>new Path2D);for(const d of a){const{part:h,eclat:p,alpha:m}=PU(d,n,!1,s);if(m<=.01)continue;const g=t.x+d.tx,y=t.y+d.ty,b=o.x+d.u*o.w,M=o.y+d.v*o.h,x=TU(d,h),A=g+(b-g)*h+Math.sin(h*Math.PI)*(d.v-.5)*40+x.dx,w=y+(M-y)*h+x.dy,C=h>0?o.x+iA(A+r.dx*h-o.x,o.w):A,E=h>0?o.y+iA(w+r.dy*h-o.y,o.h):w,k=.85+.15*Math.sin(n*5+d.phase),P=i.etoile.r*(.6+.8*d.taille)*h+i.eclat.r*p,T=(i.etoile.force*h+k*p)*m,S=Math.min(Lc-1,Math.floor(T*Lc));if(!(S<=0)&&(l[S].moveTo(C+P,E),l[S].arc(C,E,P,0,Math.PI*2),p>.05)){const F=i.eclat.halo*p;c[S].moveTo(C+F,E),c[S].arc(C,E,F,0,Math.PI*2)}}const f=$e.etoiles[0];for(let d=1;d<Lc;d++){const h=(d+.5)/Lc;e.fillStyle=`rgba(${f},${(h*i.eclat.force).toFixed(3)})`,e.fill(c[d]),e.fillStyle=`rgba(${f},${h.toFixed(3)})`,e.fill(l[d])}}let r0=null,s0=null;function wH(e,t,n){const o=fv(e,t);return{x:(te()?0:-n*_*q.derive)+o.x,y:o.y}}function AH(e,t,n,o,r){if(te())return;const s=Mv(),i=t.age*_,a=Math.round(s.lu/_),c=wH(t,n,t.age);(t.age<a||s0?.tube!==t)&&(s0={tube:t,...c}),!(i<s.lu)&&(r0?.tube!==t&&(r0={tube:t,texte:r()}),r0.texte&&W9(e,r0.texte,i-s.lu,o,{dx:c.x-s0.x,dy:c.y-s0.y}))}function CH(){r0=null,s0=null}let Vh=null;function kH(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=wv({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*Ms.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*Ms.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:wL(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function LH(e,t){const n=Math.round(t.h*Ms.corps),o=`${e}|${n}`;return Vh?.cle!==o&&(Vh={cle:o,texte:kH(e,n)}),Vh.texte}let sp=[],Un=null;function EH(){return sp}const aA=(e,t)=>(e%t+t)%t,Gu=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Ec=8;function SH(e,t,n,o,r,s){if(sp=[],!n){Un=null;return}const i=jr,a=Ms,c=te(),l=o*_,f=n.repondu>=0?n.repondu*_:1/0,d=fv(t,r),h={x:(c?0:-t.age*_*q.derive)+d.x,y:d.y};l<f||!Un?Un={tube:t,x:h.x,y:h.y,dx:0,dy:0}:Un.tube!==t?Object.assign(Un,{tube:t,x:h.x,y:h.y}):(Un.dx+=h.x-Un.x,Un.dy+=h.y-Un.y,Un.x=h.x,Un.y=h.y);const{dx:p,dy:m}=Un,g=LH(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=wv(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=cr(r),C=M.map((S,F)=>QU(n,F,o,c)),E=Array.from({length:Ec},()=>new Path2D),k=Array.from({length:Ec},()=>new Path2D);g.etoiles.forEach((S,F)=>{const $=C[g.ligne[F]];if($<=0)return;const R=c?$:Gu(($-S.allume*.75)/.25);let I=0;if(l>=f){const ie=i.disperse*(1-i.ecart);I=c?1:Gu((l-f-S.depart*i.disperse*i.ecart)/ie)}if(R<=.01)return;const B=1-I,O=$2(x+S.tx,A+S.ty,x,y,w.cx,w.cy,a.fuite),U=s.x+S.u*s.w,J=s.y+S.v*s.h,j=O.x+(U-O.x)*I+Math.sin(I*Math.PI)*(S.v-.5)*40,Y=O.y+(J-O.y)*I,X=I>0?s.x+aA(j+p*I-s.x,s.w):j,ve=I>0?s.y+aA(Y+m*I-s.y,s.h):Y,z=.85+.15*Math.sin(l*5+S.phase),N=i.etoile.r*(.6+.8*S.taille)*I+i.eclat.r*O.s*B,K=(i.etoile.force*I+z*B)*R,Z=Math.min(Ec-1,Math.floor(K*Ec));if(!(Z<=0)&&(k[Z].moveTo(X+N,ve),k[Z].arc(X,ve,N,0,Math.PI*2),B>.05)){const ie=i.eclat.halo*O.s*B;E[Z].moveTo(X+ie,ve),E[Z].arc(X,ve,ie,0,Math.PI*2)}});const P=TH(n),T=P&&l>=f?DH($e.etoiles[0],T4(P,n.precedent),Gu((l-f)/a.teinte)):$e.etoiles[0];for(let S=1;S<Ec;S++){const F=(S+.5)/Ec;e.fillStyle=`rgba(${T},${(F*i.eclat.force).toFixed(3)})`,e.fill(E[S]),e.fillStyle=`rgba(${T},${F.toFixed(3)})`,e.fill(k[S])}l>=f+i.disperse||M.forEach((S,F)=>{if(!S.reponse)return;const $=C[F];if($<=0)return;const R=g.lignes[F],I=$2(x+R.g-a.ecart*b,A+R.y,x,y,w.cx,w.cy,a.fuite),B=$2(x+R.d,A+R.y,x,y,w.cx,w.cy,a.fuite),O=S.reponse===P;let U=$,J=1;if(l>=f){const ie=(l-f)/i.disperse;O?(J=1+1.2*Math.sin(Math.min(1,ie*2)*Math.PI*.5),U*=1-Gu((ie-.4)/.6)):U*=1-Gu(ie*3)}const j=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+F),Y=Math.max(2.5,a.etoile.r*b*I.s)*j*J,X=Math.max(8,a.etoile.halo*b*I.s)*j*J,ve=T4(S.reponse,n.precedent);U>.01&&PH(e,I.x,I.y,Y,X,ve,U);const z=b*a.interligne*Math.min(I.s,B.s),N=a.cible,K=Math.min(I.x-X,B.x)-N,Z=Math.max(B.x,I.x+X)+N;sp.push({reponse:S.reponse,texte:S.texte,x:I.x,y:I.y,r:Y,boite:{x:K,y:(I.y+B.y)/2-z/2,w:Z-K,h:z},ouverte:$>=1&&!n.mode})})}function PH(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=Ms.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${$e.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function TH(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function DH(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function BH(){Vh=null,sp=[],Un=null}const Wn=wo.depart.etoiles,Tr=Math.PI*2,wl=(e,t)=>(e%t+t)%t,Dr=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Tt=12;function RH(e,t,n=t,o=-1){const{cx:r,cy:s,f:i}=cr(t),a=q.cases,c=Tr/a,l=q.paroi.lignes,f=[],d=(m,g)=>m>=n.x&&m<=n.x+n.w&&g>=n.y&&g<=n.y+n.h,h=(m,g,y)=>r+i*(Math.cos(m)+y)/g,p=(m,g,y)=>s-i*(Math.sin(m)+y)/g;for(const m of uv(e.avance,e)){const{k:g,z0:y,z1:b,fondu:M}=m,x=Lr(e,g),A=C=>!!x&&x.trous[wl(C,a)]===1,w=Math.pow(Math.max(0,1-y/q.loin),l.fuite)*M;if(!(w<=.02))for(let C=0;C<l.n;C++){if(o>=0&&C!==o)continue;const E=e.tour+(C+.5)*Tr/l.n;if(A(Math.floor(wl(E-e.tour,Tr)/c)))continue;const[k,P]=Ta(m,y),[T,S]=Ta(m,b),F=Math.hypot(h(E,b,T)-h(E,y,k),p(E,b,S)-p(E,y,P)),$=Math.max(1,Math.round(F/Wn.ligne));for(let R=0;R<$;R++){const I=(R+ae(Tt,g,C,R))/$,B=1/(1/y+(1/b-1/y)*I),[O,U]=Ta(m,B),J=h(E,B,O),j=p(E,B,U);d(J,j)&&f.push({x:J,y:j,force:w,ligne:C})}}}return f}function FH(e,t,n,o=0,r=Wn.max){let s=e.map((c,l)=>({...c,i:c.ligne*10007+l}));if(s.length>r){const c=r/s.length;s=s.filter(l=>ae(Tt,l.i,7,0)<c).slice(0,r)}const i=new Map,a=c=>Math.hypot(c.x-t.x,c.y-t.y);for(const c of s)i.set(c.ligne,Math.max(i.get(c.ligne)??1,a(c)));return s.map(c=>{const l=c.i,f=1-a(c)/(i.get(c.ligne)??1),d=Lx(c.ligne,o)+Wn.long*Math.min(1,.85*f+.15*ae(Tt,l,11,0));return{x0:c.x,y0:c.y,x1:n.x+ae(Tt,l,8,0)*n.w,y1:n.y+ae(Tt,l,9,0)*n.h,allume:d,depart:d+Wn.tenue*(.6+.8*ae(Tt,l,14,0)),force:.4+.6*Math.min(1,c.force*2),taille:ae(Tt,l,12,0),phase:ae(Tt,l,13,0)*Tr}})}function $H(e,t,n,o,r,s=Math.ceil(Wn.max/q.paroi.lignes.n)){const{cx:i,cy:a,f:c}=cr(t),l=q.cases,{k:f,z0:d,fondu:h}=o;if(h<=.02)return[];const p=Lr(e,f),m=Lr(e,f-1),g=w=>!!p&&p.trous[wl(w,l)]===1&&!!m&&m.trous[wl(w,l)]===1,[y,b]=Ta(o,d),M=Math.max(1,Math.round(Tr*c/d/Wn.ligne));let x=[];for(let w=0;w<M;w++){const C=(w+ae(Tt,f,30,w))/M;if(g(Math.floor(C*l)))continue;const E=e.tour+C*Tr,k=i+c*(Math.cos(E)+y)/d,P=a-c*(Math.sin(E)+b)/d;k<n.x||k>n.x+n.w||P<n.y||P>n.y+n.h||x.push({x:k,y:P,i:1e6+wl(f,4096)*1009+w})}if(x.length>s){const w=s/x.length;x=x.filter(C=>ae(Tt,C.i,7,0)<w).slice(0,s)}const A=.4+.6*Math.min(1,h*2);return x.map(w=>({x0:w.x,y0:w.y,x1:n.x+ae(Tt,w.i,8,0)*n.w,y1:n.y+ae(Tt,w.i,9,0)*n.h,allume:r-.3,depart:r+Wn.tenue*(.6+.8*ae(Tt,w.i,14,0)),force:A,taille:ae(Tt,w.i,12,0),phase:ae(Tt,w.i,13,0)*Tr}))}let fr=null;function IH(e,t,n=t,o=e.eclat*_){const r=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}`;(!fr||fr.tube!==e||fr.cle!==r)&&(fr={tube:e,cle:r,lignes:new Map,joints:new Map});const s=P8(e),{cx:i,cy:a}=cr(t),c=q.paroi.lignes.n;for(let f=0;f<c;f++){if(fr.lignes.has(f)||o<Lx(f,s))continue;const d=RH(e,t,n,f);fr.lignes.set(f,FH(d,{x:i,y:a},n,s,Math.ceil(Wn.max/c)))}for(const f of uv(e.avance,e))wl(f.k,q.paroi.joint)!==0||fr.joints.has(f.k)||D8(e.eclat,e.jointsAvant,f.k,f.za,s)==="parti"&&fr.joints.set(f.k,$H(e,t,n,f,o));const l=[];for(const f of fr.lignes.values())l.push(...f);for(const f of fr.joints.values())l.push(...f);return l}function qH(e,t){const n=Dr((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};const o=Dr((t-e.depart)/Wn.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/Tr-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,l=.85+.15*Math.sin(t*3+e.phase);return{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:Wn.r*(.7+.8*e.taille)*(.9+.2*r),alpha:n*e.force*(Wn.calme+(Wn.vif-Wn.calme)*r)*l,eclat:r}}const Br=wo.depart.carte;function _H(e,t=!1){return e<0||t?-1:e*_}function OH(e,t,n,o){const r=Math.max(0,Math.min(1,e/Br.pose)),s=Dr(r),i=(t.x+n.x)/2,a=(t.y+n.y)/2-.25*Math.hypot(n.x-t.x,n.y-t.y),c=1-s,l=Math.max(0,o);return{x:c*c*t.x+2*c*s*i+s*s*n.x,y:c*c*t.y+2*c*s*a+s*s*n.y,r:l+(t.r-l)*Math.pow(1-r,1.6),balle:1-Dr((r-.8)/.2),point:Dr((r-.8)/.2)}}function UH(e){const t=Br.eclat;return e<=t.de||e>=t.en?0:e<t.haut?Dr((e-t.de)/(t.haut-t.de)):Math.pow(1-(e-t.haut)/(t.en-t.haut),2)}function NH(e,t,n){const o=Math.max(0,Math.min(t,e.w/2,e.h/2)),r=e.w-2*o,s=e.h-2*o,i=Math.PI/2*o,a=2*r+2*s+4*i,c=Math.max(8,Math.round(a/Br.etoiles.pas)),l=(h,p,m)=>[h+o*Math.cos(m),p+o*Math.sin(m)],f=[[r,h=>[e.x+o+h*r,e.y]],[i,h=>l(e.x+e.w-o,e.y+o,-Math.PI/2+h*Math.PI/2)],[s,h=>[e.x+e.w,e.y+o+h*s]],[i,h=>l(e.x+e.w-o,e.y+e.h-o,h*Math.PI/2)],[r,h=>[e.x+e.w-o-h*r,e.y+e.h]],[i,h=>l(e.x+o,e.y+e.h-o,Math.PI/2+h*Math.PI/2)],[s,h=>[e.x,e.y+e.h-o-h*s]],[i,h=>l(e.x+o,e.y+o,Math.PI+h*Math.PI/2)]],d=h=>{for(let p=0;p<f.length;p++){const[m,g]=f[p];if(h<=m||p===f.length-1)return g(m>0?Math.min(1,h/m):0);h-=m}return[e.x,e.y]};return Array.from({length:c},(h,p)=>{const[m,g]=d((p+.5)/c*a);return{x0:n.x+ae(Tt,p,31,0)*n.w,y0:n.y+ae(Tt,p,32,0)*n.h,x1:m,y1:g,vient:Br.etoiles.de+Br.etoiles.etale*ae(Tt,p,33,0),phase:ae(Tt,p,34,0)*Tr}})}function QH(e,t){const n=Dr((t-e.vient)/Br.etoiles.vol),o=Dr((t-e.vient)/.3),r=1-n,s=Math.sin(n*Math.PI)*(e.phase/Tr-.5)*50,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1;return{x:e.x0*r+e.x1*n-a/c*s,y:e.y0*r+e.y1*n+i/c*s,alpha:o*(.55+.35*n)*(1-H9(t))}}function H9(e){return Dr((e-Br.trait.de)/Br.trait.en)}function jH(e){return Dr((e-Br.fond.de)/Br.fond.en)}const GH=re.parait,Y9=Math.PI*2,{trait:I0,juste:cA,faux:hh}=re.couleurs;function lA(e,t,n,o,r,s,i,a=1,c=1,l=1,f=!0){const d=t.pts[n],h=t.sols[n],p=Ev(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],h);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*re.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=re.filsPas){const C=d[w];if(C.z-h<.4)continue;const[E,k]=p(C,h),[P,T]=p(C,C.z);e.moveTo(E,k),e.lineTo(P,T)}e.globalAlpha=g*re.fils*c,e.lineWidth=re.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],d[w].z);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*re.trainee*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*l,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,X9(e,y,b,r*1.6);const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,Y9),e.fillStyle=o,e.fill(),e.globalAlpha=g}function X9(e,t,n,o){e.beginPath(),e.arc(t,n,o,0,Y9),e.fillStyle=$e.fond,e.fill(),e.lineWidth=1.3,e.stroke()}function zH(e,t,n){const o=e.pts[t],r=o[o.length-1];return Ev(e,t,n)(r,r.z)}function ip(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}const[VH,JH,WH]=$e.fondRgb,K9=`rgba(${VH},${JH},${WH},${re.carte.fond})`;function lb(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=re.carte,c=e.globalAlpha;for(let l=t.pts.length-1;l>=0;l--){const f=vd(t,l,n);if(f.alpha<=0||f.boite.x+f.boite.w<n.x-f.boite.h)continue;const d=i?i(l):{part:1,alpha:1,marques:1};if(d.alpha<=0)continue;const h=gN(t,l),p=s?s(l,f):0;if(p>=1)continue;const m=p>0?Math.pow(1-p,1.6):1,g=p>0?(1-p)*(1-p):1,y=p>0?1+(xe.page.bavure-1)*p:1,b=c*o*d.alpha*f.alpha;if(e.save(),!r&&d.alpha<1){const w=Wc(n);e.translate(0,-(1-d.alpha)*(f.cy-(w.y+w.h/2)))}f.angle&&(e.translate(f.cx,f.cy),e.rotate(f.angle),e.translate(-f.cx,-f.cy)),ip(e,f.boite,a.rayon*f.s),e.globalAlpha=b*g,e.fillStyle=K9,e.fill();const M=h.tenu,x=M&&t.verdict>=0?h.faux?hh:cA:null;e.strokeStyle=x??I0,e.globalAlpha=b*g*(M?a.bordPris:a.bord),e.lineWidth=M?1.6:1,e.stroke(),f.trace>0&&(e.save(),e.clip(),e.globalAlpha=b*h.alpha*f.trace,lA(e,t,l,h.faux?hh:I0,2.2,d.part,f,m,g,y,!0),l===t.iVrai&&OL(t)&&(e.globalAlpha=b*f.trace,lA(e,t,l,cA,3,mN(t,r),f,m,g,y,!1)),e.restore());const A=b*g*f.trace*(d.marques??1);if(A>0){const w=x===hh?hh:I0;XH(e,$L(f),M,w,A),HH(e,l+1,f,w,A),f.trace>0&&(e.save(),ip(e,f.boite,a.rayon*f.s),e.clip(),YH(e,t,l,f,w,A*f.trace),e.restore())}e.restore()}e.globalAlpha=c}function HH(e,t,n,o,r){const s=re.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function YH(e,t,n,o,r,s){const i=re.carte.depart,a=Math.round(i.corps*o.s);e.font=`500 ${a}px Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;const c=e.measureText(uA).width,l=oN(t,n,o,c,a);e.globalAlpha=s*i.force,e.fillStyle=r,e.textAlign="left",e.textBaseline="top",e.fillText(uA,l.x,l.y)}const uA="Départ";function XH(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:re.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,ip(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const mr=8;function fA(e,t,n,o=n){if(t.eclat<0)return;const r=t.eclat*_,s=wo.depart.etoiles,i=IH(t,n,o);if(!i.length)return;const a=Array.from({length:mr},()=>[]);for(const f of i){const d=qH(f,r),h=Math.min(mr-1,Math.floor(d.alpha*mr));h<=0||a[h].push(d.x,d.y,d.r,d.eclat>.05?s.halo*d.eclat:0)}const c=$e.etoiles[0],l=(f,d)=>{e.beginPath();for(let h=0;h+3<f.length;h+=4){const p=d?f[h+3]:f[h+2];p<=0||(e.moveTo(f[h]+p,f[h+1]),e.arc(f[h],f[h+1],p,0,Math.PI*2))}e.fill()};for(let f=1;f<mr;f++){const d=a[f];if(!d.length)continue;const h=(f+.5)/mr;e.fillStyle=`rgba(${c},${(h*.12).toFixed(3)})`,l(d,!0),e.fillStyle=`rgba(${c},${h.toFixed(3)})`,l(d,!1)}}let ph=null;const dA=2.2*1.6;function KH(e,t,n,o,r,s,i=!1){const a=_H(t.sortie,i);if(a<0||a>=GH)return;const c=re.carte,l=vd(n,0,r),f=c.rayon*l.s,d=e.globalAlpha;e.save(),ip(e,l.boite,f);const h=jH(a)*l.alpha;h>0&&(e.globalAlpha=d*h,e.fillStyle=K9,e.fill());const p=H9(a)*l.alpha;p>0&&(e.globalAlpha=d*p*c.bord,e.strokeStyle=I0,e.lineWidth=1,e.stroke());const m=l.boite,g=`${m.x}|${m.y}|${m.w}|${m.h}|${f}|${s.x}|${s.y}|${s.w}|${s.h}`;(!ph||ph.cle!==g)&&(ph={cle:g,etoiles:NH(m,f,s)});const y=Array.from({length:mr},()=>[]);for(const C of ph.etoiles){const E=QH(C,a),k=Math.min(mr-1,Math.floor(E.alpha*mr));k>0&&y[k].push(E.x,E.y)}const b=$e.etoiles[0],M=wo.depart.etoiles.r*1.7;for(let C=1;C<mr;C++){const E=y[C];if(E.length){e.globalAlpha=d,e.fillStyle=`rgba(${b},${((C+.5)/mr).toFixed(3)})`,e.beginPath();for(let k=0;k+1<E.length;k+=2)e.moveTo(E[k]+M,E[k+1]),e.arc(E[k],E[k+1],M,0,Math.PI*2);e.fill()}}const x=dv(t,cr(o)),A=OH(a,x,{x:l.ax,y:l.ay},dA);A.point>0&&(e.globalAlpha=d*A.point*l.alpha,e.strokeStyle=I0,X9(e,l.ax,l.ay,dA)),A.balle>0&&(e.globalAlpha=d*A.balle,mv(e,A.x,A.y,A.r,{balle:t.balle,w:z8(t),contact:Cx(t.roulis),lisere:Ze,liseA:Math.min(1,A.r/x.r)}));const w=UH(a);w>0&&ZH(e,l.ax,l.ay,w,d*l.alpha,b),e.restore(),e.globalAlpha=d}function ZH(e,t,n,o,r,s){const i=wo.depart.carte.eclat;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=r*i.force;const a=i.halo*(.5+.5*o),c=e.createRadialGradient(t,n,0,t,n,a);c.addColorStop(0,`rgba(${s},${(.9*o).toFixed(3)})`),c.addColorStop(.25,`rgba(${s},${(.35*o).toFixed(3)})`),c.addColorStop(1,`rgba(${s},0)`),e.fillStyle=c,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill();const l=i.rais*o,f=1.6*o+.4;e.fillStyle=`rgba(${s},${(.85*o).toFixed(3)})`,e.beginPath(),e.moveTo(t-l,n),e.lineTo(t,n-f),e.lineTo(t+l,n),e.lineTo(t,n+f),e.closePath(),e.moveTo(t,n-l),e.lineTo(t+f,n),e.lineTo(t,n+l),e.lineTo(t-f,n),e.closePath(),e.fill(),e.restore()}let i0=null;function Z9(e,t,n,o,r=!1){r||t.verdict<0||(i0?.ch!==t&&(i0={ch:t,texte:o()}),i0.texte&&W9(e,i0.texte,t.verdict*_,n,void 0,t.cache&&!Hi(t)))}function eY(){i0=null}const tY=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},nY=8,oY=350,rY=.0015;function Gs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function sY(e){const t=Gs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Gs("div","tc-tete"),o=Gs("div","tc-textes"),r=Gs("p","tc-question",lN),s=Gs("p","tc-verdict");s.setAttribute("role","status");const i=Gs("p","tc-aide");o.append(r,s,i);const a=Gs("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Gs("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let l=null;c.addEventListener("click",()=>{l&&IL(l)}),a.addEventListener("click",()=>{l&&_L(l)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){l=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Hi(g),C=A?g.verdict*_:-1,E=te(),k=A?E?Math.max(0,1-C/jr.disperse):0:1;m(r,k);const P=re.question,T=A?E?C>=P.verdictDe?1:0:tY((C-P.verdictDe)/P.verdictEn):0,S=fN(g);d(s,S,()=>{s.textContent=S}),m(s,T);const F=A?x:"";d(i,F,()=>{i.textContent=F}),m(i,T);const $=qL(g);d(a,`${A},${$},${M}`,()=>{h(a,M&&!A),a.disabled=!$});const R=A?g.choisi===g.ici:g.coche===g.ici,I=g.bascule<0&&g.glisse===0,B=$L(vd(g,g.ici,y)),O=I?`${B.x-y.x},${B.y-y.y},${B.w}`:"part";d(c,`${R},${A},${w},${O}`,()=>{c.setAttribute("aria-checked",String(R)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,I),I&&Object.assign(c.style,{left:`${B.x-y.x}px`,top:`${B.y-y.y}px`,width:`${B.w}px`,height:`${B.h}px`})})},mesurerQuestion(g){return ML(r,g)},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,se(t),t.remove()}}}function iY(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},l=m=>{const g=Wc(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=l(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),F4(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,C]=l(y),E=r.z0*A.d/Math.max(r.d0,1);N1(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-C-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>nY&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){N1(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){F4(g,M/Wc(y).ecart);return}aN(g,(s.dernierY-m.clientY)/(Wc(y).h*re.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const C=Math.max(1,performance.now()-g.t)/1e3;sN(y,(m.clientX-g.x)/Wc(b).ecart/C);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!rN(y,b,x,A))return;const w=performance.now();w-i<oY?(cN(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),iN(g,Math.exp(-m.deltaY*rY)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const eP=.05;function ap(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of mE){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+eP;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function tP(e,t,n,o,r=eP,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=gE[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-di/2)*o-r,c+(d.v-di/2)*o-r,di*o+2*r,di*o+2*r)}}e.clip()}function aY(e,t,n,o,r){if(t.echelle<=.01)return;const s=Em(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>Da){e.beginPath();for(const c of gE[n])c.h<=r||e.rect(t.x+(c.u-di/2)*s-.1,t.y+(c.v-di/2)*s-.1,di*s+.2,di*s+.2);e.clip()}e.fillStyle=Ze,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=W,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=W,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function nP(e,t,n,o,r,s,i,a=!1){const c=MQ(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=W,e.fill(),e.globalAlpha*=it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let Jh=null;function cY(e,t,n){const o=`${e.x}|${e.y}|${n}`;return Jh?.cle!==o&&(Jh={cle:o,ch:AQ(e,t)}),Jh.ch}kd(()=>{Jh=null});let Rn=null,as=null,ol=null,ub=null,q0=null;const oa=(e,t)=>({x:0,y:0,w:e,h:t});function oP(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const rP=()=>oP().y;function sP(e,t){const{x:n,y:o}=oP();return{x:n,y:0,w:e,h:t+o}}const Wl=(e,t)=>{const n=rP();return{x:0,y:-n,w:e,h:t+n}};function iP(){const e=u.gcTube,t=!!e&&e.sortie>=0&&!!u.gcChoix&&!te(),n={rogne:rs(),rayonMax:1/0,zephyr:!t,lueur:1};return u.gcT<gQ&&!te()?{...n,balle:lY}:n}function lY(e,t,n,o,r){const s=u.gcT,i=o/Ls;nP(e,s,t,n,i,u.height,Ze);const a=by(s);if(!(a>=gf)){if(a<=Da){r();return}e.save(),ap(e,a,t,n,i),r(),e.restore()}}let kn=null;function uY(){const e=D("cassureFond"),t=Q.largeur,n=Q.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!kn||kn.canvas!==e){const s=e.getContext("2d");if(!s)return null;kn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(kn.l!==t||kn.h!==n||kn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),kn.l=t,kn.h=n,kn.dpr=o);const{ctx:r}=kn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function aP(){kn&&(kn.canvas.width=0,kn.canvas.height=0,kn=null)}function fY(e,t){const n=u.gcTube,o=u.gcPhase,r=te(),s=!r&&!!n&&n.eclat>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(kx(n.sortie,r).verre>0||s||n.sortie*_<T8)||o==="retour"&&s&&!!u.gcChoix&&!dY();if(!n||!i){aP();return}const a=uY();if(!a)return;if(a.translate(Q.origine.x,Q.origine.y),o==="effondrement"||o==="entree"){hY(a,e,t);return}if(o==="retour"){const l=mM(ar()),f=rs();a.save(),a.beginPath(),a.rect(f.x,l,f.w,f.y+f.h-l),a.clip(),fA(a,n,oa(e,t),f),a.restore();return}const c=a.globalAlpha;a.globalAlpha=c*$U(u.gcEssais,u.gcT,r),u.gcQuestion&&SH(a,n,u.gcQuestion,u.gcT,oa(e,t),rs()),uy(a,n,oa(e,t),iP()),r||fA(a,n,oa(e,t),rs()),u.gcChoix&&KH(a,n,u.gcChoix,oa(e,t),Wl(e,t),rs(),r),!u.gcQuestion&&LL(u.gcEssais)&&AH(a,n,oa(e,t),rs(),()=>{const l=D("tawCanvas");return as&&l?as.mesurerAnnonce(l):null}),a.globalAlpha=c}kd(aP);function dY(){const e=rs();return mM(ar())>=e.y+e.h}function hY(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=oa(t,n),i=e.globalAlpha;if(te()){const S=tr(r).entree;if(S<=0)return;e.globalAlpha=i*S,uy(e,o,s,iP()),e.globalAlpha=i;return}const a=rk(r);if(a<pY)return;const c=Ol(r,!1),l=Ol(Math.max(Fs,r-uU),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=cr(s),d=c.r/dL(),h=rs(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const b=(S,F)=>[f.cx+(S-c.x)/d,f.cy+(F-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),uy(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:l.r/d*(1+mY),zephyr:!1,lueur:SL(r)}),e.restore();const C=h.x-l.x,E=h.x+h.w-l.x,k=h.y-l.y,P=h.y+h.h-l.y;Math.max(Math.hypot(C,k),Math.hypot(E,k),Math.hypot(C,P),Math.hypot(E,P))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const pY=.01,mY=.05;function mM(e){const t=D("lavisFond")?.clientHeight||u.height;return S1(e,t).y-Q.origine.y}function gY(e,t,n){const o=u.gcChoix;if(u.gcPhase!=="retour"||!o)return;const r=ar();if(te()){lb(e,o,Wl(t,n),Yg(r),!0);return}const i=D("lavisFond")?.clientHeight||u.height,a=Q.origine.y,c=Wl(t,n),l=D5(r,a+c.y+re.haut/2,i,!1);if(l<1&&u.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-l),Z9(e,o,c,cP),e.globalAlpha=f}lb(e,o,c,1,!1,(f,d)=>D5(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function yY(e,t){const n=u.gcChoix;if(!n)return null;const o=vd(n,n.iVrai,Wl(e,t)),[r,s]=zH(n,n.iVrai,o);return{x:r,y:s}}let ra={masque:"",stick:"",bandeau:""};function bY(e,t,n){if(u.gcPhase!=="retour")return;const o=ar(),r=te(),s=u.gcChoix,i=D("tawCanvas");if(Rn&&s&&i){const l=mM(o),f=xe.page.masque,d=r?Yg(o)<=0:l-f>=n,h=rP();Rn.poser(s,sP(t,n),d?0:r?Math.round(Yg(o)*100)/100:1,!1);const p=r||d||l+h<=0?"":`linear-gradient(to bottom, transparent ${(l+h-f).toFixed(1)}px, #000 ${(l+h).toFixed(1)}px)`;p!==ra.masque&&(ra.masque=p,Rn.racine.style.maskImage=p,Rn.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==ra.bandeau&&(ra.bandeau=a,wk((l,f)=>TI(l,f,o,r)));const c=(r?o>=ck.main?1:0:DI(o)).toFixed(2);if(c!==ra.stick){ra.stick=c;const l=D("tawStick");l&&(l.style.opacity=c==="1.00"?"":c)}}function xY(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=Wl(t,n),s=u.gcChoix,i=te();if(MY(),vY(LL(u.gcEssais)?!u.gcQuestion&&!s?BU(o.age,i):0:null,IU(u.gcEssais,u.gcT,i)),!s)return Rn?.cacher(),!0;const a=XU(o,i);Z9(e,s,r,cP,i),lb(e,s,r,1,i,null,l=>ZU(o,l,i));const c=D("tawCanvas");return c&&wY(c).poser(s,sP(t,n),a,Wh()),!0}function cP(){const e=D("tawCanvas");return Rn&&e?Rn.mesurerQuestion(e):null}function vY(e,t){if(!(!as&&(e??0)<=0&&t.alpha<=0)){if(!as){const n=D("tawStage");if(!n)return;as=RU(n)}as.annonce(e),as.etiquette(t.texte,t.alpha,t)}}function MY(){const e=u.gcQuestion,t=EH(),n=D("tawCanvas");if(!e||!n||!t.length&&!ol)return;if(!ol){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),ol={racine:l,boutons:new Map,ecrit:""}}const o=ol,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",wv(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),jv(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function wY(e){return Rn||(Rn=sY(D("tawStage")??e.parentElement??document.body),ub=iY(e,()=>({ch:u.gcChoix,b:Wl(u.width,u.height),ouvert:Wh()})),q0=t=>{const n=u.gcChoix;if(!(!n||!Wh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")dN(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||hN(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",q0,!0),Rn.racine.addEventListener("click",t=>{Wh()||(t.preventDefault(),t.stopPropagation())},!0),Rn)}function Wh(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&eN(u.gcTube)}function AY(){Rn?.retirer(),Rn=null,ol?.racine.remove(),ol=null,as?.retirer(),as=null,CH(),eY(),BH(),ub?.(),ub=null,q0&&window.removeEventListener("keydown",q0,!0),q0=null}function CY(){AY(),ra={masque:"",stick:"",bandeau:""}}kd(CY);let v,Hh=null;function To(e){return Hh??e}function kY(e){v=e}let hA=!1,pA=!1;function LY(e,t){if(e===hA&&t===pA)return;hA=e,pA=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function cp(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function EY(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;cp(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;cp(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function lP(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function uP(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);lP(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function fP(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);lP(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function fb(e,t){v.fillStyle=e;for(let n=0;n<4;n++)uP(t,n);v.fillStyle=Ad(e,.35);for(let n=0;n<4;n++)fP(t,n)}function SY(e,t,n){v.fillStyle=e,uP(t,n),v.fillStyle=Ad(e,.35),fP(t,n)}function dP(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function PY(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function db(e,t){if(e.muet)return;const n=Rg(e),o=(.3+.7*V((e.life??0)/Math.max(1,e.fuse??1),0,1))*Al;v.save(),v.globalAlpha=o,v.strokeStyle=W,v.fillStyle=W,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*PY(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function mh(e){return e==="mote"?Qa:Ri}function TY(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Kp/2)}function hP(e,t,n,o,r,s=Zp.lavis){oE(v,e,t,n,o,r,s)}function pP(e){const{couleur:t,alpha:n}=Dh(e*Qr.terniT,gu);return{couleur:t,alpha:n,queue:Ad(t,Mi.encre),alphaQueue:n*Mi.opacite}}function DY(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=pP(e.terni);bH(v,e,t,n)}function BY(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=pP(e.terni);xH(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,hP(0,0,e.largeur,t,e.a*n),v.restore())}function hb(e){const t=e.y??0;if(e.t==="bomb"){const o=Md(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=wd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function RY(e){const t=e.gc,n=qv(e),o=u.gcT,r=e.x-t.x0,s=Ci(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Na:To(et):To(W),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&mA(a.poly,r,s);v.fill();for(let a=i?$a:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||mP(hQ(l))!==a||(c||v.beginPath(),mA(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/$a,v.fill())}v.globalAlpha=n,Al=n*dE(e),(e.t==="bomb"||e.t==="bombsq")&&Al>0&&db(e,hb(e)),Al=1,v.globalAlpha=1}const $a=8;function mP(e){return Math.max(0,Math.min($a,Math.round(e*$a)))}function mA(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let Al=1,a0=1;function pb(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Na:To(et);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ye;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),fb(yn(mh("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Dh(e.terni,yn(Ri),kr),o=n?n.couleur:yn(mh("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Dh(e.terni,yn(Ri),kr),o=n?n.couleur:yn(mh("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?SY(o,s,e.branche):fb(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:yn(mh("mote")),alpha:1}:Dh(e.terni,yn(Qa)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=Kp,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=To(et);const n=K8(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=To(W);for(const{cote:n,rect:o}of Rs(e,u.height)){const[r,s,i,a]=o,c=eE(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=To(W),v.strokeStyle=To(W),v.lineWidth=2;const n=Md(e);v.beginPath(),v.arc(e.x,t,n,0,7),j1(e)?v.stroke():v.fill(),db(e,hb(e));return}if(e.t==="bombsq"){v.fillStyle=To(W),v.strokeStyle=To(W),v.lineWidth=2;const n=wd(e);cp(e.x-n,t-n,n*2,n*2,3),j1(e)?v.stroke():v.fill(),db(e,hb(e));return}if(e.t==="heart"){const n=e.rare?Qa:gu,o=e.rare&&!te()?pV(e.battu??0):1,r=(e.s??0)*Iv*o;hP(e.x,t,r,n,1,Zp.cueilli),e.rare&&(v.globalAlpha=.75*a0,v.strokeStyle=Ad(n,.35),v.lineWidth=.8,v.beginPath(),nE(v,e.x,t,r+an.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=To(W),v.strokeStyle=To(W),v.lineWidth=2,EY(e)}function FY(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function gA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*FY(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const yA=new WeakMap;function $Y(e){const t=Yt()*ln.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*ln.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=W;const i=t*aB+Yx()*ln.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(yA.get(e)??0)+1;yA.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,gA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,gA(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function bA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ze,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=W,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=W,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function gP(e,t,n=1){bA(2,-5,e,t,n),bA(2,5,e,t,n)}function IY(){v.strokeStyle=Ze,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function xA(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=W,v.lineWidth=1,v.lineJoin="round",v.fillStyle=pf(Ze,Xe.papier),cp(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=Wz(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ze,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=gM(r),v.fillStyle=W,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(D0[0]).width,M=v.measureText(D0[1]).width,x=-Oy(s,b,M,r)/2;for(const A of Qz(s,b,M,r))v.fillText(D0[A.i],x+A.x,.5);v.restore()}function gM(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function qY(){if(u.apercu)return;const{bulles:e}=u.peur,t=te(),n=t?Vz(Tm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=gM(Xe.corps);const o=v.measureText(D0[0]).width,r=v.measureText(D0[1]).width;if(t){const s=Oy(n,o,r,Xe.corps)+2*Jz,i=DS(u.birdX,u.birdY,s,u.width);xA(i.x,i.y,s,i.h,Xe.corps,n,0,1,1,i.tx,i.ty)}else{const s=Oy(1,o,r,Xe.corps);for(const i of e){const a=zz(i,s,u.width,u.height);xA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function vA(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=gM(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ze,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=W,v.fillText(e,0,.5),v.restore()}function _Y(){if(!u.apercu){if(te()){const e=nV(DS(u.birdX,u.birdY,0,u.width).h);e&&vA(e.texte,e.x,e.y,Ut.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=tV(e);vA(BS(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function OY(){const e=u.cueillette;if(!e||te())return;const t=bV(e.age);t!==null&&pb({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Qa:gu,o=yV(e.age);for(const r of e.rare?mV(e.age):o?[o]:[])v.strokeStyle=pf(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const Sc=[2,80,87],Yh=[40,171,186],UY=[74,145,159],Ff=()=>pm(UY),mb=[1,99,111],MA=[24,102,113],yP=[15,109,122],NY=[171,211,235],QY=[3,79,88],vn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,jY=18;function un(e,t){const n=1/(qs()||1),o=Math.min(255,(Sc[0]+(Yh[0]-Sc[0])*e)*n),r=Math.min(255,(Sc[1]+(Yh[1]-Sc[1])*e)*n),s=Math.min(255,(Sc[2]+(Yh[2]-Sc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function yM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function mi(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?eF(l,r,s):[0,0],h=e*(1+t*(.5+.5*yM(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function lp(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function gi(e,t=!0){const n=e.length,o=lp(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=lp(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function wA(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=V((.5+.5*yM(l-n*1.7,t*1.4))*o,0,1),d=lp(e,a===0?i-1:a-1,a),h=lp(e,a,c),p=e[a];v.strokeStyle=un(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let eg=null;function GY(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function zY(){if(u.bouOn){const e=u.bouPh,t=ee.r,n=ee.dur-u.bouT-(te()?0:ee.ondeImplo),o=V(n/jY,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=ee.endWin){const x=u.bouT/ee.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(u.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,vn(Ff(),0)),h.addColorStop(.66,vn(Ff(),(.06*r).toFixed(3))),h.addColorStop(.88,vn(mb,(.18*r).toFixed(3))),h.addColorStop(1,vn(mb,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=mi(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=un(.06,.2*r),gi(y),gi(mi(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=mi(t*p,.3+a,e*.85+.6,m,g,f),M=mi(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=un(.22,.42*r),gi(b),gi(M,!1),v.fill("evenodd"),wA(b,e*.85,m,i,r,1.1),wA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*yM(A,e*.7+x*.13),C=(.86+.04*Math.sin(e*.9+x))*t,E=C+(.1+.12*w)*t,k=.16*Math.sin(e*.6+x*1.7),P=V(w*i,0,1);v.strokeStyle=un(P,(.1+.3*P)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*C,Math.sin(A)*C);const T=A+k,S=(C+E)/2;v.quadraticCurveTo(Math.cos(T)*S,Math.sin(T)*S,Math.cos(A+k*.4)*E,Math.sin(A+k*.4)*E),v.stroke()}eg??=GY();for(const x of eg){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=V((A-.76)/.4,0,1)*i;v.fillStyle=un(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else eg=null;eX(),nX(),oX(),sX()}function VY(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!te()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=vn(Ff(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,vn(MA,0)),r.addColorStop(1,vn(MA,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const JY={bleue:Fi,rouge:mu};function WY(){if(!te())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=pf(yn(JY[e.cote]),Number((ct.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function HY(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,ee.r*.8,u.birdX,u.birdY,ee.chaleurR);return e.addColorStop(0,vn(Yh,.95)),e.addColorStop(.25,vn(Ff(),.8)),e.addColorStop(.6,vn(mb,.35)),e.addColorStop(1,vn(yP,0)),e}function YY(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function XY(e){const t=ee.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ye;return Math.abs(V(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function KY(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function ZY(e){const t=e.bouFis;if(!t)return;const n=V((t.t+1)/ee.fisDur,0,1),o=e.w??ye,r=KY(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Rs(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=V(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=un(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function eX(){if(u.bouOnde<0||!u.bouOn||te())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=ee.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<ee.ondeImplo){const a=u.bouOnde/ee.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(gi(mi(f,.08,s*.9,s*.3)),v.strokeStyle=un(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,vn(NY,(.85*d).toFixed(3))),h.addColorStop(.5,vn(Ff(),(.45*d).toFixed(3))),h.addColorStop(1,vn(yP,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-ee.ondeImplo)/ee.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;gi(mi(l,.1,s*.9,s*.3)),v.fillStyle=un(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=un(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);gi(mi(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=un(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function tX(e,t){if(e===0){dP(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function nX(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?V(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),tX(e.forme,e.s),v.globalAlpha=t,v.fillStyle=W,v.fill(),v.fillStyle=un(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function oX(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=V(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=un(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=et):(v.globalAlpha=1,v.fillStyle=un(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function rX(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?vn(QY,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function sX(){if(u.bouPop<0)return;const e=u.bouPop/iC,t=1-(1-e)*(1-e)*(1-e),n=ee.r+(u.bouPopR*1.05-ee.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=un(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),gi(mi(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=un(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function iX(){const{braise:e}=u;if(!e)return;v.save();const t=yn(Ri);v.fillStyle=t;const n=e.noir?[]:zx(e,kr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!te()?$C(e.trem,kr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=ME(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{wE(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}fb(t,e.s),v.restore()}function aX(){const{relic:e}=u;if(!e)return;v.save();const t=yn(Qa);if(!u.injecting){v.fillStyle=t;for(const r of zx(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!te()?$C(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=TY(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=Kp,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function cX(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=yn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=yn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function lX(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function uX(){if(u.shards.length){v.save();for(const e of u.shards){let t=V(e.s/6,.25,1);if(e.a!==void 0&&(t*=V(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of lX(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?ev(e.col):W,v.fill(),v.restore()}}v.restore()}}function fX(){if(u.pulses.length){v.save(),v.strokeStyle=W,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/g8;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function dX(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=V(V(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let tg=!1;function hX(){v.globalAlpha=1;for(const e of sz(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>nC(i.glycine??0,i.life/i.maxLife*lS(i)*oC(sm,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function pX(){const e=u.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=X$(u.gcT);if(t<=.01)return;const n=Rl(_r(),As()),o=Qe.lisere.largeur;for(let r=$a;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||Cs(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?mP(qv(a)):$a)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&j1(a))!==s)){for(const l of VN(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Qe.lisere.force*t*r/$a,v.lineWidth=s?$v+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function bP(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=W,v.strokeStyle=W,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(mX()||yX()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!tg){tg=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),bP(e),v.restore(),tg=!1;return}const n=R_();if(u.dlBoule>0||n>0){kX(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const x=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/x)%2===1}const r=u.rebuildT>0?1-u.rebuildT/h8:1;if(u.rebuildT>0){v.save(),v.fillStyle=W;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+x*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(A)*w,u.birdY+Math.sin(A)*w),v.rotate(A+r*3),dP(0,0,C),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=Mu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=te(),a=u.gcPhase==="montee"?xP(u.gcT,i):0,c=u.gcPhase==="montee"?bM(u.gcT,i):0,l=u.gcPremier,f=u.gcT-Oe.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?x=>(l.noirZephyr.get(x)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(x,A)=>(l.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>Da||d;g&&(v.save(),ap(v,a,0,0,1,h));const y=aV(s.rot,i);y?(v.beginPath(),WR(s.queue).forEach((x,A)=>{const[w,C]=y(x);A?v.lineTo(w,C):v.moveTo(w,C)}),v.closePath()):im(v,s.queue),o?v.stroke():v.fill();const b=u.gcPhase==="montee"&&i?KC(u.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=hv,v.strokeStyle=Rl(_r(),As()),v.stroke(),v.globalAlpha=x,v.strokeStyle=W,v.lineWidth=1.5}g&&v.restore();const M=c>Da||p;if(M){v.save();const x=u.gcPhase==="montee"?af(u.gcT):0;tP(v,c,Ov(x),Em(x),void 0,m)}if(u.stunTimer>0)v.strokeStyle=W,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=u.cueillette!==null&&xV(u.cueillette.age),A=u.gcPhase==="montee",w=A?af(u.gcT):kS(i);if(x)IY();else if(w>.01){const C=A?vP(Ol(u.gcT,i),u.birdX,u.birdY,1,w):Nz(...G1(u.lookX,u.lookY),i),E=y?(k,P)=>{const[T,S]=y([k,P],Vn.yeux);return[T-k,S-P]}:void 0;rd(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:Xe.yeux),C,E)}else{const[C,E]=G1(u.lookX,u.lookY);gP(C,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function xP(e,t){return e<cc?by(Math.max(0,e-Oe.relais),t):by(e,t)}function bM(e,t){return e<cc?G4(Math.max(0,e-Oe.relais),t):G4(e,t)}function mX(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=te(),t={x:u.birdX,y:u.birdY},n=xv(e),o=Cv(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&ng(o,0,o.alpha*(1-o.roule)),o.roule>0&&ng(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=Rl(_r(),As());nP(v,r,o.x,o.y,o.echelle,u.height,s);const i=Uv(r)>.01;return ng(o,o.roule,o.alpha,xP(r,!1),i),i&&gX(o,t,n),!0}function gX(e,t,n){const o=u.gcT,r=af(o),s=Mu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Ov(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=cY(t,n,fU()),p=LQ(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=bM(o,!1);m>=gf||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>aY(v,g,y,r,m)),v.restore())}function yX(){if(u.gcPhase!=="retour")return!1;const e=ar(),t={x:u.width/3,y:u.height*.5},n={x:u.birdX,y:u.birdY},o=te()?PI(e,t,n):SI(e,yY(u.width,u.height)??t,t,n);return o&&bX(o),!0}function bX(e){const t=Mu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),im(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,Gx(v,e.roule,Ls,t.queue)}v.fillStyle=W,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*xe.reserve.filLarg)/n,v.strokeStyle=W,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=_r();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=G1(u.lookX,u.lookY);gP(r,s,t.ouv)}else rd(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function ng(e,t,n,o=0,r=!1){if(o>=gf)return;const s=Mu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>Da;a&&(v.save(),ap(v,o)),v.fillStyle=W,Gx(v,t,Ls,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=hv/e.echelle,v.strokeStyle=Rl(_r(),As()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:tr(u.gcT).entree,l=af(u.gcT),f=e.croise?0:bM(u.gcT,!1);c<1&&!r&&f<gf&&(v.globalAlpha=n*(1-c),f>Da&&(v.save(),tP(v,f,Ov(l),Em(l))),rd(v,Math.max(s.ouv,Math.min(1,l*3)),l,vP({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>Da&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&ap(v,o,e.x,e.y,e.echelle),mv(v,e.x,e.y,Ls*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Rl(_r(),As()),liseA:e.lisere}),v.restore())}function vP(e,t,n,o,r){const[s,i]=G1(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return LS(s,i,a/l*o,c/l*o,r)}function gh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const xX=[-2.05,-1.35,-.7,-.05,.6,1.25],vX=[-1.75,-.85,.25],MX=10,wX=8,AX=60;function CX(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=W,v.lineCap="round",v.lineWidth=1,xX.forEach((s,i)=>{if((Math.floor(o/wX)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,vX.forEach((s,i)=>{const a=AX,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ze,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function kX(e,t){const n=oe.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=RF(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(gh(p*1.3)-.5)*2.4*h,g=u.birdY-c+(gh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/MX),b=gh(y)*Math.PI*2,M=.55+.45*gh(y+71),x=[u.lookX+(Math.cos(b)*M-u.lookX)*h,u.lookY+(Math.sin(b)*M-u.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),C=d*(1-.18*A);if(FF(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,C),v.rotate(l),v.fillStyle=W,Gx(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),rd(v,1-o,h,x),v.restore()}v.restore(),CX(m,g,h),a>0&&pH(v,u.birdX,u.birdY,n*(1+.1*A),u.dlRot,a)}function Um(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),fY(e,t),xY(v,e,t)){J5();return}gY(v,e,t),VY(e,t),rX(),WY(),qY();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),pX();const o=HY();for(const r of u.obs){if(r.dead||Cs(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){RY(r);continue}r.gc&&(a0=qv(r),Al=a0*dE(r),v.globalAlpha=a0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=$x(r),c=Ix(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}pb(r);const i=r.bouChaud??0;if(i>0||o&&YY(r)&&XY(r)){const a=v.globalAlpha;i>0?(Hh=un(i,1),v.globalAlpha=a*i):(Hh=o,v.globalAlpha=a*u.bouFond),pb(r),Hh=null,v.globalAlpha=a}r.bouFis&&ZY(r),s&&v.restore(),r.gc&&(a0=1,Al=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=V(r.life/tt.eclatVie,0,1),v.fillStyle=W,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&$Y(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=yn(Fi),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),LY(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),cX(),iX(),aX(),CW(v),uX(),fX(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=V(r.life/42,0,1),v.fillStyle=r.col||MB,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",hX();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Na:r.pouvoir===void 0?zR(i):yn(bE(r.pouvoir));const a=r.bulle?ZG(r):1,c=r.life/r.maxLife*a*oC(r.a??sm,i);if(r.bulle){const l=rz(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,nC(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}dX(u.slowMotes,yn(Fi)),cH(v),DY(),OY(),_Y(),gU(v,e,t),bP(n),BY(),zY(),J5(),Ej(v,e,t),Pj(),iH(),Zx(v,As()),Tj(v),bY(v,e,t)}const AA=24,CA=8;function LX(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=De+AA,c=n-De-AA;for(let l=t*.2;l<=t*.4;l+=CA)for(let f=a;f<=c;f+=CA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,EX(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function EX(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Rs({...e,x:t},r))a=Math.min(a,SX(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-De,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/vi*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-De}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-De}function SX(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-De}let ta=null,kA=null;function MP(){if(ta)return ta;const e=L("tawCanvas");return ta=yx(e,(t,n)=>{u.width=t,u.height=n,u.birdX=V(u.birdX,De,t-De),u.birdY=V(u.birdY,cn+De,n-cn-De)}),kY(ta.ctx),u.width=ta.width,u.height=ta.height,ta}const wP=nB(()=>AP());function PX(){const e=f8(),t=e?performance.now():0;Um(),e?.("vol",performance.now()-t)}function Lo(){return kA??=Ji({step:wP.pas,draw:PX}),kA}const LA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function AP(){if(!u.apercu)return Kw();const e=LA.map(n=>u[n]),t=Kw();return LA.forEach((n,o)=>{u[n]=e[o]}),t}const TX=40;function DX(e){wM({garderTenue:!0},!0),Nm(),u.apercu=!0,e&&BX(e(u.width,u.height)),Lo().start()}function BX({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+TX)/t),Um()}function RX(e){if(!u.apercu)return;const t=LX(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function FX({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,TP(),(xi.actif||vM!==null)&&(td(u,null),k9()),(!e||!z9())&&j9(),MM(),hm())}function xM(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function CP(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",Lo().stop(),Om(),D("tawPauseOverlay")?.classList.add("on"),xM(!0))}function kP(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),xM(!1),Lo().start())}function gb(){u.injecting||u.apercu||(u.phase==="play"?CP():u.phase==="paused"&&kP())}function yae(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",Lo().stop(),Om(),!0)}function bae(){u.phase==="paused"&&(u.phase="play",Lo().start())}function xae(){return u.phase!=="paused"||(u.phase="play",AP(),Um(),u.phase!=="play")?!1:u.injecting?(Lo().start(),!1):(u.phase="paused",!0)}function vae(e){wP.regler(e)}let vM=null;function Mae(e){vM=e}function $X(){u.apercu||tv()&&(u.slowActive=!0,u.slowTimer=Ax,Dz())}let Xh=0;const IX=["left","top","width","height"];function LP(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function EP(e){for(const t of IX)e.style.removeProperty(t)}function up(){Xh&&window.clearTimeout(Xh),Xh=0;const e=L("tawStage");e.classList.remove("part","revient"),EP(e)}function qX(){up();const e=L("tawStage"),t=()=>{up(),e.classList.remove("show"),Nm()};if(!LP(e))return t();e.classList.add("part");const n=gx(e);if(!(n>1))return t();Xh=window.setTimeout(t,n)}let Kh=0;function _0(){Kh&&window.clearTimeout(Kh),Kh=0;const e=L("tawResult");e.classList.remove("part"),EP(e)}function _X(){_0();const e=L("tawResult"),t=e.classList.contains("show")&&LP(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=gx(e);return n>1?(Kh=window.setTimeout(_0,n),!0):(_0(),!1)}const SP="distance",PP="duree",EA={libre:"Vol terminé",jour:"Vol du jour"};function OX(){u.phase="over",u.live=!1,Lo().stop(),aM(),Pm(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(L("tawScoreFinal").textContent=`Score ${e}`,xi.actif){const n=xi.finir(e);Zo("#tawResult .g-over-title").textContent=EA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${xi.resultat().meilleur}`)}else{const n=f2("zephyr",e);f2(SP,u.progress);const o=Math.floor(u.dureePas/oo);f2(PP,o),Mt.noterVol({duree:o,score:e,distance:u.progress}),Zo("#tawResult .g-over-title").textContent=EA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${M0("zephyr")}`)}qX(),_0(),L("tawResult").classList.add("show")}function Nm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function MM(){D("tawStick")?.classList.add("on")}function UX(){Lo().stop(),Au(),aM(),Pm(),mx(null),H.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,Om(),up(),_0(),L("tawStage").classList.remove("show"),L("tawResult").classList.remove("show"),Nm()}function TP(){const e=xi.commencer();mx(e??vM),H.jour(e!==null),HD()}function NX(){mx(null)}function wM({garderTenue:e=!1}={},t=!1){const n=_X();up();const o=L("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=MP();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Au(),aM(),Pm(),t?NX():TP(),RR(),Mz(),tq(),q9(),k9(),u.phase="play",u.live=!0,(!e||!z9())&&j9(),Sr("tawScore",0),Sr("tawSouffle",0),ld(!1),Ii(),Ak(),MM(),D("tawPauseOverlay")?.classList.remove("on"),xM(!1)}function DP(){Lo().start()}function BP(e={}){wM(e),DP()}function QX(){const e=L("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function jX(){yW(),Um()}function GX(){Lo().stop(),u.phase="suspended"}function zX(e,t=0,n=0,o=e){EW(),D("tiScoreSlot")?.classList.remove("on"),q9();const r=o?c8(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,Ii(),u.relicTimer=m8,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,rm(),rW(u.birdX,u.birdY,t);const i=Math.round(p8*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),L("tawStage").classList.add("show"),L("tawResult").classList.remove("show"),MM(),Lo().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,Lo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,ld(!1)),!o){Zu(0),Sr("tawScore",Math.floor(u.score)),Ii(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");Zu(r),m&&ut.suivre(m);const g=t>0?Math.max(200,t-FV):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);Sr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(ut.setValue(w),Zu(w),m&&ut.suivre(m),x<1){requestAnimationFrame(b);return}Sr("tawScore",p),ut.setValue(0),Zu(0),ut.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let SA=!1;function VX(){if(SA)return;SA=!0,MP(),mk({onDeath:OX,onRelicCaptured:vW,onStake:(t,n,o)=>{Nm(),ut.start(t,n),requestAnimationFrame(()=>ut.toEl("tiScoreSlot")),n>1?ut.porterFerveur(R9(t,n)):ut.setMult(o)}}),GW({togglePause:gb,activateSlow:$X,fireTirage:$W}),L("tawAgainBtn").addEventListener("click",()=>BP());const e=L("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),gb()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),kP())}),bx(()=>{u.phase==="play"&&CP()}),hm()}function JX(e){u.gaugesHeld=e}const zt={install:VX,start:BP,preparer:wM,envol:DP,placeDeDepart:QX,apercu:DX,choisirDepart:RX,finApercu:FX,stop:UX,suspend:GX,togglePause:gb,resumeFromInjection:zX,arreterSpectateur:Au,holdGauges:JX,nameInfo:IW,hideName:jX,features:gk};function Fn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function yb(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function WX(e,t,n){return n?!!(Fn(e)===n||t.some(o=>Fn(o)===n)||n.length>=4&&(yb(n,Fn(e))<=2||t.some(o=>{const r=Fn(o);return r.length>=4&&yb(n,r)<=2}))):!1}function HX(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function RP(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const YX=5,XX=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Xi(e){return Math.max(1,Math.min(YX,e|0))}function KX(e,t){e&&(t!=null&&(e.textContent=String(t)),Ua(e,"juice-pop"))}function ZX(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function AM(e){return e?.querySelector(":scope > .juice-combo")??null}function Pd(e,t,n=!1){if(!e)return;let o=AM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Xi(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Ua(o,"bump"),n&&Ua(o,"shake")}function FP(e,t){AM(e)?.classList.toggle("warn",t)}function hc(e){const t=AM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function eK(e){if(H.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function pc(e){const t=e.combo??0,n=Xi(t);if(e.scoreEl&&e.scoreValue!=null&&KX(e.scoreEl,e.scoreValue),e.host&&Pd(e.host,t,e.perfect??!1),H.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&ZX(o,r,s);const i=XX.find(a=>a.at===t);i&&eK(i.label)}let og=null;function $P(){return og??=px(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw og=null,e}),og}const tK=`[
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
]`,nK=`{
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
}`,oK=`{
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
`,gr=JSON.parse(tK),rK=JSON.parse(nK),sK=JSON.parse(oK);function IP(e){return rK[e]??null}function iK(e){return sK[e]??null}function c0(e){return e!==""&&e!=="—"}function aK(e){return c0(e)?e.split(" et "):[]}const PA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function cK(e,t){return PA[e.kind]===PA[t.kind]}function TA(e,t){return Fn(e.title)===t||e.accepted.some(n=>Fn(n)===t)}function lK(e,t,n){return WX(e.title,e.accepted,t)?TA(e,t)?!0:!n.some(o=>o!==e&&TA(o,t)):!1}function mc(e,t){L(e).addEventListener("click",()=>{H.active||t()})}const fp=new Set;function qP(e){return fp.add(e),()=>fp.delete(e)}function wae(e){for(const t of fp)e?t.figer():t.rendre()}function Aae(){for(const e of[...fp])e.ecouler()}function Td({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}H.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return qP({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const rg=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],uK=["1","2","3","4","5","6","7","8","9","0"],fK=["W","X","C","V","B","N","'","-"],CM="⌫",DA="123",dK="ABC";function hK(e,t){return t===CM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Pc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===CM&&n.setAttribute("aria-label","Effacer"),n}function yh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function _P(e,t){const n=yh(rg[0].map(c=>Pc(c))),o=Pc(DA,"large");e.append(n,yh(rg[1].map(c=>Pc(c))),yh([...fK.map(c=>Pc(c)),Pc(CM,"large")]),yh([o,Pc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?uK:rg[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?dK:DA};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=hK(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(nd),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const pK="(orientation: landscape) and (max-height: 500px)",Rr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},OP=42,mK=24,Cl=e=>Math.min(1,Math.max(0,e)),bb=e=>e*e*(3-2*e),UP=e=>1-(1-e)**3;function wa(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function NP(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function QP(){return matchMedia(pK).matches}function gK(e,t,n,o=Rr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Cl((e-t*s)/r)}function yK(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,OP-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function jP(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function GP(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function kM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function bK(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function zP(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Rr.duree):Math.max(n,t-c/Rr.retour)},i=Ji({step(){return s(1e3/oo),t!==n},draw:r}),a=c=>{n=c,NP()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){QP()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Rr.retour):0,pas(c){s(c),r()}}}function xK(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:wa(e,s,1)*t,y:wa(e,s,2)*n,rayon:n*.5+wa(e,s,4)*n*.45,retard:wa(e,s,3)*.32}))}function vK(e,t){const{style:n}=e.el;if(t<=0){VP(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-bb(Cl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Rr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),kM(n);return}n.filter=`blur(${(bb(Cl(t*1.7))*Rr.flou).toFixed(2)}px)`,GP(n,jP(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*UP(Cl((t-o.retard)/.62))}))))}function VP(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),kM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function JP(e,t){let n=[];return zP({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=yK(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:xK(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>vK(r,gK(o,s,n.length)))},rendre(){for(const o of n)VP(o),o.eau.remove();n=[]}})}function MK(e,t,n=mK){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+wa(f,d,7)*.4)*a,p=r+(f+.3+wa(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function wK(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function AK(e,t){let n=null,o=[];return zP({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=MK(r,wK(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,OP-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+wa(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Rr.ecart);n.style.opacity=(1-bb(Cl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Rr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),GP(n.style,jP(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*UP(Cl((r-i.d*Rr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),kM(n.style),delete n.dataset.eau),n=null,o=[]}})}const dp=new WeakMap;function WP(e){const t=dp.get(e);t!==void 0&&clearTimeout(t),dp.delete(e)}function HP(e){WP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Qm(e,t=!1){WP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!QP()||NP()){e.classList.remove("part"),se(e);return}e.classList.add("part"),dp.set(e,setTimeout(()=>{dp.delete(e),e.classList.remove("part"),se(e)},Rr.listePart))}const CK={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function kK(e,t,n,o=Math.random){const r=CK,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const b=c(g,y,l);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-l.h-r.marge;b+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,b,l.w,l.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,l.w,l.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const bh=2e4,YP=45e3,BA=4e3,RA=.45,LK=2400,EK=2600,SK=3800,PK=2e3,TK=2400,DK=[0,.2,.4,.55,.7];let jm=!1,sa=[],or=null,O0=0,hs=0,to=!1,U0=0,Kr=0,N0=3,hp=0,Go=!1,Ar=0,pp=!0,LM=0,Ye=!1,yi=[],mp=0,Ks=0,xb=[],Gm=[],$f=0,Zs=[];const gp=new Set,Ka=JP(()=>L("stage"),()=>Zs.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function BK(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function RK(){const e=Ye?DK[Math.min(4,Math.max(0,H.level-1))]:Math.min(1,LM/8);return{cap:RA-(RA-.2)*e,start:BA+(8e3-BA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function FK(){if(Ye){const t=gr.filter(n=>n.tier===H.level);return f1("pixele",t.length?t:gr,n=>n.title)}sa.length||(sa=Wt(gr.map((t,n)=>n)));let e=sa.pop();return or&&gr[e].title===or.title&&sa.length&&(sa.unshift(e),e=sa.pop()),gr[e]}function $K(e){const t=L("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=kK(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const IK=/[a-z0-9\u00c0-\u024f]/i;function XP(e){return IK.test(e)}function qK(e){const t=[...e].map(XP),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Wt(n.filter(i=>!o(i)));return r.concat(s)}function _K(e,t){return t>0&&e>=t?1:0}function OK(e){xb=[...e].map(n=>({ch:n,letter:XP(n)})),Gm=qK(e),$f=0;const t=L("amask");t.style.setProperty("--mask-n",String(xb.length)),t.classList.remove("rate")}function vb(){const e=new Set(Gm.slice(0,$f)),t=L("amask");se(t),xb.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function UK(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),gp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);gp.add(a)})}function KP(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function EM(){for(const e of gp)clearInterval(e);gp.clear()}function NK(e){const t=document.createElement("span");t.className="flag";const n=iK(e);return n?(t.innerHTML=n,t):($P().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function QK(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=IP(e.val)??"";else if(e.kind==="pays")t.append(...aK(e.val).map(NK),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?RP(n):n}return t}function Q0(){or=FK();const e=or;cancelAnimationFrame(hs),to=!0,L("result").textContent="",L("result").className="result";const t=L("answer");t.value="",t.disabled=!1,L("go").disabled=!1,L("go").textContent="Valider",Za(),Ka.oublier(),t.focus(),OK(e.title),vb();const n=HX(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(c0),r=[];n.forEach((y,b)=>{const M=n.length>1?LK*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:EK}),c0(e.year)&&r.push({kind:"year",val:e.year,at:SK}),c0(e.studio)&&r.push({kind:"studio",val:e.studio,at:PK}),IP(e.title)&&r.push({kind:"motif",val:e.title,at:TK}),c0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=bh-6e3,a=Wt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),EM();const c=L("stage");se(c),Zs=[{kind:"categorie",val:RP(e.kind),at:0},...a].map(y=>{const b=QK(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),$K(Zs);const f=RK(),d=Ye?0:Math.floor(Gm.length*f.cap);let h=!1;O0=performance.now();let p=0,m=O0;const g=y=>{if(Ks){m=y,hs=requestAnimationFrame(g);return}const b=y-O0,M=Math.min(1,b/bh),x=Ka.enCours();x||(p+=y-m),m=y;let A=0;Ye?A=ZP(y):L("timebar").style.width=`${100-M*100}%`;const w=L("score").parentElement;if(FP(w,to&&(Ye?A:M)>.82&&Kr>=2),!x)if(b>=bh-f.finalWin){if(!h){h=!0;for(const k of Zs)k.shown=!0,k.gone=!1,k.el.classList.add("in"),k.kind==="year"&&KP(k.el,k.val)}}else for(const k of Zs)!k.shown&&p>=k.at&&(k.shown=!0,k.el.classList.add("in"),k.hideAt=p+BK(k.kind)*f.flashMul,k.kind==="year"&&UK(k.el,k.val)),k.shown&&!k.gone&&p>=k.hideAt&&(k.gone=!0,k.el.classList.remove("in"));const C=p-f.start,E=Ye?_K(Zs.filter(k=>k.shown).length,Zs.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(bh-f.start))));if(E>$f&&($f=E,vb()),Ye?A>=1:M>=1){Hl(!1);return}to&&(hs=requestAnimationFrame(g))};hs=requestAnimationFrame(g)}function ZP(e){const t=Math.min(1,(e-mp)/YP);return L("timebar").style.width=`${100-t*100}%`,H.showTime(1-t),t}function e7(e){!Ks&&ZP(e)>=1||(hs=requestAnimationFrame(e7))}function FA(){if(Ar=0,Ye&&H.ecoule){Go=!0,L("go").disabled=!0,Ab();return}Q0()}function Hl(e){if(!or)return;const t=or;to=!1,cancelAnimationFrame(hs);const n=e&&Ka.enCours();Za(e);const o=e?0:Ka.retourRestant();H.signaler(e?"manche-gagnee":"manche-ratee",e?null:L("answer")),e&&(Mt.reconnaitre("pixele",t.title),Mt.mesurer("pixele",Math.round(performance.now()-O0)));const r=L("score").parentElement;FP(r,!1);let s=!1;const i=L("answer");i.disabled=!0,e&&(i.value=""),L("go").disabled=e||Ye,e||(L("go").textContent="Suivant"),EM();for(const a of n?[]:Zs)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&KP(a.el,a.val);if($f=Gm.length,vb(),L("amask").classList.toggle("rate",!e),Ye||(L("timebar").style.width="0%"),e){Kr++;const c=100*(Ye?1:Xi(Kr));U0+=c,LM++,Kr>hp&&(hp=Kr),pc({scoreEl:L("score"),scoreValue:U0,gain:c,host:r,combo:Kr,perfect:!0}),L("result").className="result bad",se(L("result")),Ye&&(yi.push(!0),wb(),xs(yi)&&(Go=!0,L("go").disabled=!0,Ab())),Go||(Ar=setTimeout(FA,o+Ul))}else Kr=0,hc(r),N0--,Is("aLives",N0,Ye?Ot:3),L("result").className="result bad",se(L("result")),Ye?(yi.push(!1),wb(),s=xs(yi)||H.ecoule,s||(Ar=setTimeout(FA,o+Es))):s=N0<=0;L("score").textContent=String(U0),L("streak").textContent=String(Kr),Ye&&!Go&&!s&&(hs=requestAnimationFrame(e7)),s&&(Go=!0,L("go").disabled=!0,Ar=setTimeout(()=>{Ar=0,Ab()},o+Es))}function Mb(e){if(!to||!or)return;const t=Fn(e);if(t){if(lK(or,t,gr)){Hl(!0);return}Hl(!1)}}let Ei=[],$o=-1;function Za(e=!1){Qm(L("sug")),Ei=[],$o=-1,e||Ka.fermer()}function t7(){const e=L("sug");se(e),Ei.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===$o&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function jK(){const e=Fn(L("answer").value),t=or;if(!to||!t||e.length<1){Za();return}if(Ei=gr.filter(n=>cK(n,t)&&Fn(n.title).includes(e)).slice(0,6),!Ei.length){Za();return}$o=-1,t7(),HP(L("sug")),Ka.ouvrir()}function $A(e){const t=Ei[e];t&&(L("answer").value=t.title,Za(!0),Mb(t.title))}function wb(){const e=D("aRemain");if(!e)return;if(!Ye){e.style.display="none";return}const t=ic(yi);e.textContent=ac(t),e.style.display="",H.showDiamonds(t)}function Ab(){Go=!0,to=!1,cancelAnimationFrame(hs),L("go").disabled=!0,L("answer").disabled=!0;const e=Ye&&!H.ecoule&&pu(yi);fc("aOver",e);const t=L("aOverSub");se(t),Ye?(H.report(e),L("aOverScore").textContent=`${yi.filter(Boolean).length} / ${Vi}`,t.style.display="none"):(L("aOverScore").textContent=`Score ${U0}`,t.style.display="",t.append(`Série max ${hp}`)),Ye||L("aPlay").classList.add("aend"),L("aOver").classList.add("show")}function n7(){Ar&&clearTimeout(Ar),Ar=0}function o7(){n7(),Ye=H.active,yi=[],U0=0,Kr=0,LM=0,N0=Ye?Ot:3,hp=0,Go=!1,L("score").textContent="0",L("streak").textContent="0",Pd(L("score").parentElement,0),Is("aLives",N0,Ye?Ot:3),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend"),L("go").disabled=!1,L("answer").disabled=!1,sa=[],to=!1,L("result").textContent="",L("result").className="result",wb()}function Cb(){jm=!0,o7(),pp=!1,L("aIntro").classList.remove("show"),L("aPlay").style.display="",mp=performance.now(),Q0()}function GK(){jm=!0,pp=!0,o7(),L("aPlay").style.display="none",L("aIntro").classList.add("show")}function zK(){n7(),jm=!1,to=!1,cancelAnimationFrame(hs),EM(),Za(),Qm(L("sug"),!0),Ka.oublier(),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend")}let IA=!1;function VK(){if(IA)return;IA=!0;const e=L("answer");e.addEventListener("input",jK),_P(L("aClavier"),e),L("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&$A(Number(n.dataset.i))}),L("go").addEventListener("click",()=>{Go||pp||Ar||(to?e.value.trim()?Mb(e.value):Hl(!1):Q0())}),L("aGoBtn").addEventListener("click",Cb),mc("aOverAgain",Cb),ir(t=>{if(!jm)return!1;if(Ar)return t.key==="Enter";if(Go)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(pp)return!1;const n=L("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),$o+=t.key==="ArrowDown"?1:-1,$o<0&&($o=Ei.length-1),$o>=Ei.length&&($o=0),e.value=Ei[$o].title,t7(),!0):t.key==="Escape"?(Za(),!0):t.key!=="Enter"?!1:n&&$o>=0?(t.preventDefault(),$A($o),!0):to?(e.value.trim()?Mb(e.value):Q0(),!0):(Q0(),!0)},{section:"game",allowWhileTyping:!0})}function JK(){Go||!to||!or||Hl(!1)}function WK(){Go||!to||!or||Hl(!0)}qP({figer(){Ye&&!Ks&&(Ks=performance.now())},rendre(){if(!Ks)return;const e=performance.now()-Ks;Ks=0,O0+=e,mp+=e},ecouler(){if(!Ye)return;Ks=0,mp=performance.now()-YP-1}});const HK={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:GK,stop:zK,begin:Cb,passer:JK,reussir:WK},Dd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],YK=Dd.length,SM=3,r7=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],kb=r7.length,XK=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],qA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},KK=4e4;let l0=0,Aa=1,yp=SM,ga=0,ft=!1,bi=[],Yo=2,si=2,Ia=[],Ps=[],zo=0,dt="idle",s7=0;const bp=new Set;function PM(e,t){const n=setTimeout(()=>{bp.delete(n),e()},t);bp.add(n)}function Cu(){for(const e of bp)clearTimeout(e);bp.clear()}const zm=Td({fillId:"mtimeFill",duration:KK,onExpire:()=>{!ft||dt==="over"||Sb(!1)}}),i7=e=>r7[Math.min(e,kb)-1];function ZK(e){const t=i7(e)[2];return e<=kb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-kb)))}const _A=e=>25*e;function eZ(e){const t=H.level,n=XK[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function tZ(e){return Zf([...Array(Dd.length).keys()]).slice(0,e)}const sg=e=>`var(${Dd[e].jeton})`;function Lb(){const e=L("mhud");se(e);const t=ic(bi);if(ft){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=ac(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Is("mLives",yp,ft?Ot:SM),ft&&H.showDiamonds(t)}function nZ(){const e=L("mgrid");se(e),e.style.gridTemplateColumns=`repeat(${si},1fr)`,e.style.width=qA[si]??qA[4];for(let t=0;t<Yo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{dt==="recall"&&(zo=t,Ni())}),e.appendChild(n)}}function Ni(){Array.from(L("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),dt==="observe"){t.style.backgroundColor=sg(Ia[n]);return}if(dt==="reveal"){t.style.backgroundColor=sg(Ia[n]),Ps[n]===Ia[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=Ps[n];t.style.backgroundColor=r>=0?sg(r):"transparent",dt==="recall"&&n===zo&&t.classList.add("m-cur")})}function oZ(){const e=L("mswatches");se(e),Dd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>l7(n)),e.appendChild(o)})}function a7(e){for(const t of no("#mswatches button"))t.disabled=e}function Eb(){Cu();const e=ft?eZ(Math.min(bi.length,2)):i7(Aa);Yo=Math.min(e[0],YK),si=e[1],Ia=tZ(Yo),Ps=new Array(Yo).fill(-1),zo=0,dt="idle",nZ(),Lb(),Ni(),L("mrecall").classList.add("hidden"),L("mresult").classList.remove("show"),L("mstartBtn").classList.add("hidden"),se(L("mbanner")),PM(c7,950)}function c7(){if(L("mstartBtn").classList.add("hidden"),dt="observe",s7=performance.now(),Ni(),se(L("mbanner")),ft){const e=L("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}PM(Vm,ZK(Aa))}function OA(){dt==="observe"&&(L("mstartBtn").classList.add("hidden"),Vm())}function Vm(){dt="recall",Ps=new Array(Yo).fill(-1),zo=0,L("mrecall").classList.remove("hidden"),L("mvalidBtn").disabled=!1,a7(!1),se(L("mbanner")),Ni()}function l7(e){dt==="recall"&&(Ps[zo]=e,zo=Math.min(Yo-1,zo+1),Ni())}function xp(){if(dt!=="recall")return;dt="reveal",L("mvalidBtn").disabled=!0,a7(!0);let e=0;for(let r=0;r<Yo;r++)Ps[r]===Ia[r]&&e++;Ni();const t=e===Yo;t&&Mt.mesurer("memoire",Math.round(performance.now()-s7));const n=Ia.findIndex((r,s)=>Ps[s]!==r);H.signaler(t?"manche-gagnee":"manche-ratee",t?null:L("mgrid").children[n]??null);const o=L("mhud");if(t){l0++;const r=_A(Aa)*e*(ft?1:Xi(l0));ga+=r,L("mtotal").textContent=String(ga),pc({scoreEl:L("mtotal"),scoreValue:ga,gain:r,host:o,combo:l0,perfect:!0})}else l0=0,ga+=_A(Aa)*e,L("mtotal").textContent=String(ga),hc(o),yp--,Lb();if(ft&&(bi.push(t),Lb()),!t){const r=L("mbanner");se(r);const s=document.createElement("b");s.textContent=`${e}/${Yo}`,r.append(s," cases")}ft&&xs(bi)&&zm.pause(),PM(()=>{if(ft){if(xs(bi)){Sb(pu(bi));return}Aa++,Eb();return}if(yp<=0){Sb(!1);return}t&&Aa++,Eb()},t?Ul:Es)}function Sb(e){Cu(),zm.stop(),dt="over",ft||(L("mrecall").classList.add("hidden"),L("mstartBtn").classList.add("hidden"),se(L("mbanner"))),fc("mresult",e),ft?(H.report(e),L("mgain").textContent=`${bi.filter(Boolean).length} / ${Vi}`):L("mgain").textContent=`Total ${ga} points`,L("mroundName").textContent="",ft||L("mPlay").classList.add("mend"),L("mresult").classList.add("show")}function u7(){Cu(),ft=H.active,bi=[],Aa=ft?5:1,yp=ft?Ot:SM,ga=0,l0=0,Pd(L("mhud"),0),L("mtotal").textContent="0",L("mPlay").classList.remove("mend"),L("mPlay").classList.toggle("mdefi",ft),L("mresult").classList.remove("show"),oZ(),L("mswatches").classList.remove("hidden"),Eb(),zm.start(ft)}function rZ(){L("mPlay").style.display="none",L("mTotalWrap").style.display="none",L("mIntro").classList.add("show")}function sZ(){Cu(),zm.stop(),dt="idle",L("mrecall").classList.add("hidden");const e=L("mswatches");e.classList.add("hidden"),se(e),L("mresult").classList.remove("show"),L("mPlay").classList.remove("mend")}function f7(){L("mIntro").classList.remove("show"),L("mPlay").style.display="",u7()}let UA=!1;function iZ(){UA||(UA=!0,L("mstartBtn").addEventListener("click",()=>{ft?OA():c7()}),L("mvalidBtn").addEventListener("click",xp),mc("mnextBtn",u7),L("mGoBtn").addEventListener("click",f7),ir(e=>{if(ft&&dt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),OA(),!0;if(dt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Yo/si);let o=Math.floor(zo/si),r=zo%si;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(si-1,r+1));const s=o*si+r;return s<Yo&&(zo=s),Ni(),!0}if(t==="Enter")return e.preventDefault(),xp(),!0;if(t==="Backspace")return e.preventDefault(),Ps[zo]=-1,Ni(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Dd.length&&(e.preventDefault(),l7(n-1)),!0}return!1},{section:"memoire"}))}function aZ(){!ft||dt==="over"||dt==="reveal"||(Cu(),L("mstartBtn").classList.add("hidden"),dt!=="recall"&&Vm(),xp())}function cZ(){!ft||dt==="over"||dt==="reveal"||(Cu(),L("mstartBtn").classList.add("hidden"),dt!=="recall"&&Vm(),Ps=[...Ia],xp())}const lZ={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:rZ,stop:sZ,begin:f7,passer:aZ,reussir:cZ};let ig=null;function d7(){return ig??=px(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw ig=null,e}),ig}function uZ(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const fZ=1.5,dZ=1.04;function hZ(e){const[t,n,o,r]=e,s=TM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function TM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*fZ,Math.max(t,n)*dZ)}const pZ=.1,mZ=.1,NA=new WeakMap;function h7(e){let t=NA.get(e);return t||(t=gZ(e.d),NA.set(e,t)),t}function gZ(e){const t=yZ(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*pZ),r=QA(o.map(c=>c.boite)),s=vZ(r),i=TM(r)*mZ,a=t.filter(c=>o.includes(c)||MZ(c.boite,s)||wZ(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:QA(a.map(c=>c.boite))}}function yZ(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:xZ(f),aire:bZ(f)})}return t}function bZ(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function xZ(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function QA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function vZ(e){const[t,n,o,r]=e,s=TM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function MZ(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function wZ(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const p7=["contour","drapeau","capitale"],m7=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),AZ=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function CZ(e){return p7.filter(t=>!(t==="capitale"&&m7.has(e.fr))&&!(t==="drapeau"&&AZ.has(e.fr)))}function kZ(){const e=new URLSearchParams(location.search).get("forme");return p7.find(t=>t===e)??null}function LZ(e,t=Ie){const n=CZ(e),o=kZ();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function EZ(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return m7.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const jA=2,SZ=4;function PZ(e,t,n){const o=Fn(e);if(!o)return null;const r=t.find(c=>Fn(c.fr)===o);if(r)return r;if(o.length<SZ)return null;const s=c=>yb(o,Fn(c.fr));if(n&&s(n)<=jA)return n;let i=null,a=jA+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const DM=[1e3,750,500,300,150],TZ=45e3,GA="http://www.w3.org/2000/svg";let u0=0,fn=null,gs=0,hn=!1,Yl=0,j0=0,BM=[],zA=null,Xl=3,Ca=0,Co=!1,Fe=!1,ec=[],Or=!1,g7=0,yo=[],vp=new Map,y7={},Pb=0;const Mp=new Set;function wp(e,t){const n=setTimeout(()=>{Mp.delete(n),e()},t);Mp.add(n)}function b7(){for(const e of Mp)clearTimeout(e);Mp.clear()}const RM=Td({fillId:"ctimeFill",duration:TZ,onExpire:()=>DZ()});function DZ(){!Fe||Co||!fn||(hn=!0,Co=!0,L("canswer").disabled=!0,L("cgo").disabled=!0,Qi(),FM(fn.fr,!0,!0),hc(Zo("#carte .g-hud")),wp(()=>{Or||Wm()},Es))}function Tb(){return Zo("#carte .g-hud")}function Jm(){L("cHudTotal").textContent=String(Yl),L("ctotal").textContent=String(Yl),Is("cLives",Xl,Fe?Ot:3)}function x7(){const e=D("cRemain");if(!e)return;if(!Fe){e.style.display="none",e.textContent="";return}const t=ic(ec);e.textContent=ac(t),e.style.display="block",H.showDiamonds(t)}function BZ(e){return PZ(e,yo,fn)}function FM(e,t,n=!1){const o=L("cmask");se(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let cs=[],Io=-1,v7=null;const Bd=AK(()=>L("cshape").querySelector("svg"),()=>v7),Rd=JP(()=>L("cshape"),()=>Array.from(L("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Qi(e=!1){Qm(L("csug")),cs=[],Io=-1,!e&&(Bd.fermer(),Rd.fermer())}function M7(){const e=L("csug");se(e),cs.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Io&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function RZ(){const e=Fn(L("canswer").value);if(!Fe||hn||e.length<1){Qi();return}if(cs=yo.filter(t=>Fn(t.fr).includes(e)).slice(0,6),!cs.length){Qi();return}Io=-1,M7(),HP(L("csug")),Bd.ouvrir(),Rd.ouvrir()}function zu(e){if(!Fe||hn)return;const t=BZ(e);t&&$M(t===fn)}function $M(e){Qi(e),hn=!0;const t=L("canswer");t.disabled=!0,e&&(t.value=""),L("cgo").disabled=!0,e?Cp(!0,DM[gs]):(Xl--,Jm(),Cp(!1,0))}function FZ(){const e=vp.get(H.level)??[];return f1("carte",e.length?e:yo,t=>t.fr)}function w7(){const e=L("cstages");se(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=gs&&(r.className="on"),e.appendChild(r)}const t=L("chint");se(t);const n=document.createElement("b");n.textContent=String(DM[gs]),t.append(n," pts en jeu")}function $Z(e){const t=BM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),L("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function VA(e){const t=L("cchoices");se(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>NZ(n,o)),t.appendChild(o)}}function IZ(){if(!fn)return;const e=fn;if(Fe){const o=vp.get(e.tier)??[];let r=Wt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Wt(yo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}VA(Wt([e,...r]));return}const t=Ca<=6?4:Ca<=9?5:6;let n;if(Ca<=3)n=Wt((vp.get(e.tier)??[]).filter(o=>o!==e));else{let o=Wt(yo.filter(r=>r!==e&&r.cont===e.cont));if(Ca>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Wt(yo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Wt(yo.filter(o=>o!==e&&!n.includes(o))))),VA(Wt([e,...n.slice(0,t-1)]))}function qZ(e){const t=h7(e),[n,o,r,s]=t.vb;v7=t.vb;let i;if(Fe)i=hZ(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=L("cshape");se(a);const c=document.createElementNS(GA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(GA,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function _Z(e){const t=L("cshape");se(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(y7[e.fr]??"")}`,t.appendChild(n)}function OZ(e){const t=L("cshape");se(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function UZ(e,t){Bd.oublier(),Rd.oublier(),t==="drapeau"?_Z(e):t==="capitale"?OZ(e):qZ(e)}function A7(){const e=L("cmoreBtn").parentElement;e&&(e.style.visibility=j0<BM.length?"":"hidden")}function Ap(){if(hn=!1,gs=0,j0=0,Ca++,Fe)fn=FZ();else do fn=BB(yo);while(yo.length>1&&fn.fr===zA);const e=fn;zA=e.fr;const t=LZ(e);if(BM=EZ(e,t),UZ(e,t),g7=performance.now(),se(L("cclues")),w7(),Fe){FM(e.fr,!1),Qi(),se(L("cchoices"));const o=L("canswer");o.value="",o.disabled=!1,L("cgo").disabled=!1,wp(()=>{!Or&&Fe&&!hn&&o.focus()},60)}else IZ();L("cresult").classList.remove("show");const n=L("cmoreBtn").parentElement;n&&(n.style.display=""),A7(),L("cnextBtn").textContent="Suivant",Jm()}function C7(){if(!(gs>=4)){for(gs++,w7();j0<gs;)$Z(j0),j0++;A7()}}function NZ(e,t){if(!hn){if(e===fn){hn=!0,t.classList.add("right");for(const n of Array.from(L("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Cp(!0,DM[gs]);return}t.classList.add("wrong"),t.disabled=!0,Xl--,Jm(),Xl<=0||gs>=4?(hn=!0,Cp(!1,0)):C7()}}function Cp(e,t){if(!fn)return;const n=fn,o=e?0:Math.max(Bd.retourRestant(),Rd.retourRestant());if(H.signaler(e?"manche-gagnee":"manche-ratee"),e&&(Mt.reconnaitre("carte",n.fr),Mt.mesurer("carte",Math.round(performance.now()-g7))),!Fe&&!e){const i=L("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Fe&&FM(n.fr,!0,!e),!e&&!Fe)for(const i of Array.from(L("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Fe||(u0++,r=t*Xi(u0)):u0=0,Yl+=r,Jm(),e?pc({scoreEl:L("cHudTotal"),scoreValue:Yl,gain:r,host:Tb(),combo:Fe?0:u0,perfect:!0}):hc(Tb()),Fe){ec.push(e),x7(),Co=xs(ec),wp(()=>{Or||(Co?Wm():Ap())},o+(e?Ul:Es));return}if(e){wp(()=>{Or||Ap()},o+Ul);return}L("cverdict").textContent="raté",L("canswerName").textContent=n.fr,L("canswerName").classList.add(MU);const s=L("cgain");se(s),s.className="pts",Xl<=0&&(Co=!0,L("cnextBtn").textContent="Voir le score"),L("cresult").classList.add("show")}function Wm(){RM.stop(),b7(),Fe||L("cresult").classList.remove("show");const e=Fe&&!H.ecoule&&pu(ec);fc("cOver",e),Fe?(H.report(e),L("cOverScore").textContent=`${ec.filter(Boolean).length} / ${Vi}`,se(L("cOverSub"))):(L("cOverScore").textContent=`Total ${Yl} points`,L("cOverSub").textContent=`${Ca} pays affrontés`),L("cOver").classList.add("show")}function Db(){Fe=H.active,ec=[],Or=!1,Xl=Fe?Ot:3,Yl=0,Ca=0,Co=!1,u0=0,L("cOver").classList.remove("show"),L("cPlay").classList.toggle("cdefi",Fe),L("cTotalWrap").style.display=Fe?"none":"",Qi();const e=L("canswer");e.value="",e.disabled=!1,L("cgo").disabled=!1,se(L("cmask")),x7(),Pd(Tb(),0),Ap(),RM.start(Fe)}function k7(){return Promise.all([d7(),$P()]).then(([e,t])=>{yo.length||(yo=e,vp=uZ(e),y7=t)})}function L7(){if(L("cIntro").classList.remove("show"),L("cPlay").style.display="",L("cTotalWrap").style.display="",yo.length){Db();return}const e=++Pb;Fe=H.active,ec=[],fn=null,Co=!1,Or=!1,hn=!0,k7().then(()=>{e===Pb&&!Or&&!Co&&Db()},()=>{})}function QZ(){L("cPlay").style.display="none",L("cTotalWrap").style.display="none",L("cIntro").classList.add("show")}function jZ(){hn=!0,Or=!0,Pb++,Qi(),Qm(L("csug"),!0),Bd.oublier(),Rd.oublier(),RM.stop(),b7(),L("cOver").classList.remove("show"),L("cresult").classList.remove("show")}let JA=!1;function GZ(){if(JA)return;JA=!0;const e=L("canswer");e.addEventListener("input",RZ),_P(L("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=L("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Io+=t.key==="ArrowDown"?1:-1,Io<0&&(Io=cs.length-1),Io>=cs.length&&(Io=0),e.value=cs[Io].fr,M7();return}if(t.key==="Escape"){Qi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Fe||Or||hn))){if(o&&Io>=0){const r=cs[Io];e.value=r.fr,zu(r.fr);return}zu(e.value)}},!0),L("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=cs[Number(n.dataset.i)];o&&(e.value=o.fr,zu(o.fr))}),L("cgo").addEventListener("click",()=>{Fe&&zu(e.value)}),L("cmoreBtn").addEventListener("click",()=>{hn||C7()}),L("cnextBtn").addEventListener("click",()=>{Co?Wm():Ap()}),mc("cOverAgain",Db),L("cGoBtn").addEventListener("click",L7),ir(t=>t.key!=="Enter"?!1:L("cOver").classList.contains("show")?(t.preventDefault(),L("cOverAgain").click(),!0):!Fe||Or||hn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),zu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function zZ(){if(!(!Fe||Co)){if(!fn){Co=!0,Wm();return}hn||$M(!1)}}function VZ(){!Fe||Co||!fn||hn||$M(!0)}const JZ={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:QZ,stop:jZ,begin:L7,passer:zZ,reussir:VZ},G0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],E7=e=>`var(${e.jeton})`,S7=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];S7.map(e=>e.tries);const P7=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],WZ=75e3;let f0=0,kp=0,Lp=0,qt=3,ji=5,qa=6,Bb=!1,Ep=[],Vo=[],Xn=[],qn=!1,Kl=0,Hm=!1,Bn=0,Sp=3,Ts=!1,It=!1,_a=!1;const WA=e=>Ie()*e|0,Ym=Td({fillId:"ktimeFill",duration:WZ,onExpire:()=>{!It||Ts||(qn=!0,_a=!1,Ts=!0,hc(Zo("#code .g-hud")),IM(),_M())}});function IM(){const e=D("kRemain");if(!e)return;if(!It){e.style.display="none",e.textContent="";return}const t=ic(Ts?[_a]:[],1);e.textContent=ac(t),e.style.display="",H.showDiamonds(t)}function Rb(){L("kHudTotal").textContent=String(Kl),L("ktotal").textContent=String(Kl);const e=D("kHudTotalWrap"),t=D("kLives");if(It){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Is("kLives",Sp,3)}function HZ(){if(Bb)return Array.from({length:qt},()=>WA(ji));const e=Array.from({length:ji},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=WA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,qt)}function YZ(e){let t=0;const n=new Array(G0.length).fill(0),o=new Array(G0.length).fill(0);for(let s=0;s<qt;s++)e[s]===Ep[s]?t++:(n[Ep[s]]++,o[e[s]]++);let r=0;for(let s=0;s<G0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function If(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=G0[e];n.style.backgroundColor=E7(o),n.setAttribute("aria-label",o.name)}return n}function XZ(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<qt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function KZ(){return qt<=3?38:qt===4?36:qt===5?34:30}function ZZ(){return qt<=4?10:9}function HA(e){for(let t=0;t<qt;t++){const n=Xn[t],o=n!=null?If(n):If(-1,"slot");t===Bn&&o.classList.add("sel"),o.addEventListener("click",()=>{qn||(Bn=t,Fd())}),e.appendChild(o)}}function Fd(){const e=L("kboard");se(e),It?(e.style.setProperty("--kpeg",`${KZ()}px`),e.style.setProperty("--kgap",`${ZZ()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=L("kPlayArea");t.style.setProperty("--k-rangs",String(qa)),t.style.setProperty("--k-long",String(qt)),t.style.setProperty("--k-couleurs",String(ji));for(let o=0;o<qa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Vo.length){const a=Vo[o];r.classList.add("done");for(const c of a.g)i.appendChild(If(c));r.appendChild(i),r.appendChild(XZ(a.fb.ex,a.fb.co))}else if(o===Vo.length&&!qn)r.classList.add("active"),HA(i),r.appendChild(i);else{for(let a=0;a<qt;a++)i.appendChild(If(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=L("kcur");if(se(n),!qn&&Vo.length<qa){const o=document.createElement("div");o.className="k-pegs",HA(o),n.appendChild(o)}L("kokBtn").disabled=qn||Xn.includes(null)||Xn.length!==qt}function eee(){const e=L("kpalette");se(e);for(let t=0;t<ji;t++){const n=G0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=E7(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>T7(t)),e.appendChild(o)}}function YA(){for(let e=0;e<qt;e++)if(Xn[e]==null)return e;return-1}function T7(e){if(qn||e>=ji||((Bn<0||Bn>=qt)&&(Bn=YA()),Bn<0))return;Xn[Bn]=e;const t=YA();t>=0&&(Bn=t),Fd()}function XA(){if(!qn){if(Xn[Bn]!=null)Xn[Bn]=null;else for(let e=Bn-1;e>=0;e--)if(Xn[e]!=null){Xn[e]=null,Bn=e;break}Fd()}}function KA(){if(qn||Xn.includes(null))return;const e=Xn.map(o=>o),t=YZ(e);Vo.push({g:e,fb:t});const n=t.ex===qt;Xn=new Array(qt).fill(null),Bn=0,(n||Vo.length>=qa)&&qM(n),Fd()}function D7(){const e=It?S7[Math.min(4,Math.max(0,H.level-1))]:P7[kp];qt=e.len,ji=e.colors,qa=e.tries,Bb=e.repeats,!It&&Lp>0&&(qa=Math.max(7,qa-Lp)),Ep=HZ(),Vo=[],Xn=new Array(qt).fill(null),Bn=0,qn=!1,L("kresult").classList.remove("show"),L("kplay").style.display="",L("knextBtn").textContent="Suivant";const t=L("kbanner");if(se(t),!It){const n=document.createElement("b");n.textContent=String(qt);const o=document.createElement("b");o.textContent=String(ji),t.append(n," cases · ",o,Bb?" couleurs · répétitions":" couleurs · sans répétition")}eee(),Fd(),Ym.start(It)}function qM(e){Ym.stop(),qn=!0,H.signaler(e?"manche-gagnee":"manche-ratee",null,Ot),e&&Mt.mesurer("code",Vo.length),It||(L("kplay").style.display="none");let t=e?Math.max(100,1e3-(Vo.length-1)*120):0;e?(f0++,t*=It?1:Xi(f0)):f0=0,Kl+=t,Rb();const n=Zo("#code .g-hud");if(e?pc({scoreEl:L("kHudTotal"),scoreValue:Kl,gain:t,host:n,combo:It?0:f0,perfect:!0}):hc(n),It){_a=e,Ts=!0,IM(),_M();return}L("kverdict").textContent=e?`résolu en ${Vo.length} essai${Vo.length>1?"s":""}`:"perdu";const o=L("kcodeReveal");se(o);for(const s of Ep)o.appendChild(If(s));const r=L("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(Sp--,Rb()),e&&(kp<P7.length-1?kp++:Lp++),Sp<=0&&(Ts=!0,L("knextBtn").textContent="Voir le score"),L("kresult").classList.add("show")}function _M(){Ym.stop(),It||L("kresult").classList.remove("show"),fc("kOver",_a),It?(H.report(_a),L("kOverScore").textContent=`${_a?1:0} / 1`,L("kOverSub").textContent=""):(L("kOverScore").textContent=`Total ${Kl} points`,L("kOverSub").textContent=""),L("kOver").classList.add("show")}function B7(){It=H.active,_a=!1,kp=0,Lp=0,Kl=0,Sp=3,Ts=!1,Hm=!0,f0=0,L("kPlayArea").classList.toggle("kdefi",It),L("kOver").classList.remove("show"),Pd(Zo("#code .g-hud"),0),IM(),Rb(),D7()}function R7(){L("kIntro").classList.remove("show"),L("kPlayArea").style.display="",B7(),L("kTotalWrap").style.display=It?"none":""}function tee(){Hm=!1;const e=L("kPlayArea");e.style.display="none",L("kTotalWrap").style.display="none",L("kIntro").classList.add("show")}function nee(){Hm=!1,qn=!0,Ym.stop(),L("kOver").classList.remove("show"),L("kresult").classList.remove("show")}let ZA=!1;function oee(){ZA||(ZA=!0,L("keraseBtn").addEventListener("click",XA),L("kokBtn").addEventListener("click",KA),L("knextBtn").addEventListener("click",()=>{Ts?_M():D7()}),mc("kOverAgain",B7),L("kGoBtn").addEventListener("click",R7),ir(e=>!Hm||qn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=ji?(T7(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),XA(),!0):e.key==="Enter"?(KA(),!0):!1,{section:"code"}))}function ree(){!It||qn||Ts||qM(!1)}function see(){!It||qn||Ts||qM(!0)}const iee={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:tee,stop:nee,begin:R7,passer:ree,reussir:see},aee=["+","−","×","÷"],cee=3,ag=["calcul","voles","symboles"],OM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],lee=OM.length;function Xm(e){return OM[F7(e)-1]}function F7(e){return Math.min(lee,Math.max(1,Math.floor(e)||1))}function uee(e,t="calcul"){const n=Xm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function fee(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const $7=Math.max(...OM.map(e=>String(fee(e)).length));function zs(e,t){return Bo(Math.min(e,t),Math.max(e,t))}function Fb(e,t){const n=Xm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=zs(o,n.addMax-o),s=zs(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=zs(Math.min(2*o,n.addMax),n.addMax),s=zs(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=zs(n.tableMin,n.tableMax),s=zs(n.multMin,n.multMax);return Bo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=zs(n.tableMin,n.tableMax),s=zs(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function I7(){let e=[];return()=>(e.length===0&&(e=Wt(aee)),e.pop())}function dee(e){return`${e.a} ${e.op} ${e.b}`}const hee=400,pee=200;function q7(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const cg=e=>String(e).split("").map(Number);function mee(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(q7(l,t,f)===d&&++o>1)return o}return o}function e6(e,t){const n=t.map((o,r)=>[e,r]);return Wt(n).slice(0,Math.max(1,t.length-1))}function t6(e,t){const n=[cg(e.a),cg(e.b),cg(e.answer)],o=[e6(0,n[0]),e6(1,n[1])],r=Wt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),mee(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function gee(e,t){const n=Xm(e).trous;for(let o=0;o<hee;o++){const r=o<pee?n:Bo(1,n),s=t6(Fb(e,t),r);if(s)return s}for(;;){const o=t6(Fb(e,t),1);if(o)return o}}function yee(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const _7=["rond","triangle","carre","etoile"],n6=["+","−","×"],o6=999,bee=400;function r6(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=q7(n,o,t[e.symboles[r+1]])}),n}function xee(e,t,n){const o=Array.from({length:e},()=>Bo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Bo(0,2)]];for(let b=1;b<e;b++){const M=Bo(0,b-1),x=n6[Bo(0,2)],A=Bo(0,1)?[b,M]:[M,b],w=r6({symboles:A,ops:[x]},o);if(!(w>=1)||w>o6)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const l=c.filter(b=>b.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[Bo(0,f.length-1)],p=n6.filter(b=>!a(d,h,b)),m=p[Bo(0,p.length-1)],g={symboles:Bo(0,1)?[d,h]:[h,d],ops:[m]},y=r6(g,o);return!(y>=0)||y>o6?null:{valeurs:o,formes:Wt(_7).slice(0,e),indices:i,question:g,reponse:y}}function vee(e){const t=Xm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,_7.length);r>=2;r--)for(let s=0;s<bee;s++){const i=xee(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const Mee={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function wee(e){const t=o=>o.symboles.map((r,s)=>Mee[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function Aee(e,t,n){switch(e){case"calcul":{const o=Fb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=gee(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=vee(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function Cee(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function UM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function kee(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function Lee(e){switch(e.epreuve){case"calcul":return dee(e.calcul);case"voles":return yee(e.voles);case"symboles":return wee(e.symboles)}}const Eee=" ";function Fr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function qf(e,t,n=!1){const o=Fr(e||Eee,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function O7(e,t,n){const o=n?qf(e.reponse,n,!0):qf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(U7)),o}const U7=$7,Vu="http://www.w3.org/2000/svg";function N7(e){const t=document.createElementNS(Vu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(Vu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(Vu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(Vu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(Vu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function Q7(e){const t=Fr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function See(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=Q7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(qf(String(a),n));else{const f=t[l];r.append(qf(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(Fr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Fr(" = ","co-op"))}),r}function s6(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(N7(e.formes[o]));const s=t.ops[r];s&&n.append(Fr(s,"co-op"))}),n}function Pee(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(s6(o,a),Fr("=","co-op"),Fr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(O7(e,t,n)),r.append(s6(o,o.question),Fr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(N7(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function Tee(e,t,n,o){switch(se(e),t.epreuve){case"calcul":{const r=t.calcul,s=Q7(`${r.a}${r.b}`.length+6+U7);s.append(String(r.a),Fr(` ${r.op} `,"co-op"),String(r.b),Fr(" = ","co-op"),O7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(See(t.voles,n,o));return;case"symboles":e.appendChild(Pee(t,n,o))}}function Dee(e,t,n){if(se(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(qf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const Bee=120,i6=700,Ree=75e3;let d0=0,Vt=!1,tc=1,Km=0,_f=3,Nt=!1,nc=[],$b=0,rt=null,rr=!1,Zm=null,Ib=0,j7=I7(),Cr="",qb=0,NM=0;const Pp=new Set;function e2(e,t){const n=setTimeout(()=>{Pp.delete(n),e()},t);return Pp.add(n),n}function $d(){for(const e of Pp)clearTimeout(e);Pp.clear(),Si=null,h0=null}const t2=Td({duration:Ree,onExpire:()=>{Vt&&Id(!1)}});function Of(){return L("co_frame")}function G7(){Of().classList.remove("on")}function QM(){if(!rt)return;const e=Of();Tee(e,rt,Cr,Zm),e.setAttribute("aria-label",Lee(rt)),e.classList.add("on")}function z7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function V7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Si=null,h0=null,J7=0,W7=0,jM=0;function H7(e,t=e){Nt||(V7(e,!1,t>0?e/t:1),Si&&clearTimeout(Si),J7=t,W7=Date.now()+e,Si=e2(()=>{Vt&&Id(!1)},e))}function Fee(){Si&&(clearTimeout(Si),jM=Math.max(0,W7-Date.now())),Si=null}const $ee=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function Iee(){L("co_pad").classList.remove("hidden"),L("co_entry").classList.remove("hidden");const e=L("co_keys");se(e);for(const t of $ee){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>_b(t)),e.appendChild(n)}Tp("")}function Tp(e){Cr=e,Dee(L("co_entry"),Vt?rt:null,e),rt&&Of().classList.contains("on")&&QM()}function _b(e){if(!(!Vt||rr||!rt)){if(NM=performance.now(),e==="⏎"){UM(rt,Cr)&&GM();return}if(e==="⌫")Tp(Cr.slice(0,-1));else if(Cr.length<Cee(rt,$7))Tp(Cr+e);else return;qee()}}function qee(){if(h0&&clearTimeout(h0),h0=null,!rt||!UM(rt,Cr)){!Si&&!Nt&&Vt&&!rr&&H7(Math.max(jM,1),J7);return}Fee(),V7(i6,!0),h0=e2(GM,i6)}function GM(){!Vt||rr||!rt||Id(kee(rt,Cr))}function zM(e){L("co_ask").textContent=e}function _ee(){const e=D("co_remain");if(!e)return;if(!Nt){e.style.display="none";return}const t=ic(nc);e.textContent=ac(t),e.style.display="",H.showDiamonds(t)}function VM(){Is("co_lives",_f,Nt?Ot:3),_ee()}function Y7(){if(!Vt)return;$d();const e=ag[Nt?Math.min(nc.length,ag.length-1):Ib%ag.length];Ib++;const t=Aee(e??"calcul",tc,j7);rt=null,rr=!1,Zm=null,G7(),zM(""),L("co_entry").classList.remove("right","wrong"),L("co_entry").classList.add("hidden"),L("co_pad").classList.add("hidden"),Nt||z7(),e2(()=>Oee(t),Bee)}function Oee(e){Vt&&(rt=e,qb=performance.now(),NM=qb,jM=0,Iee(),QM(),H7(uee(tc,e.epreuve)))}function Uee(e){const t=L("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&rt&&(t.textContent=`${Cr||"—"} → ${rt.reponse}`)}function Id(e){if(!(!Vt||rr)){rr=!0,$d(),z7(),H.signaler(e?"manche-gagnee":"manche-ratee"),e&&Mt.mesurer("compte",Math.round(NM-qb)),rt&&(Zm=e?"juste":"faux",Uee(e),QM());for(const t of no("#co_keys .co-key"))t.style.pointerEvents="none";if(zM(""),e){d0++;const t=tc*(Nt?1:Xi(d0));Km+=t,Nt||$b++,pc({gain:t,anchor:L("co_stage"),combo:d0,perfect:!0})}else d0=0,_f--;Nt&&nc.push(e),VM(),Nt||(tc=F7(1+Math.floor($b/cee))),e2(()=>{if(!Vt)return;(Nt?xs(nc)||H.ecoule:_f<=0)?Nee():Y7()},e?Ul:Es)}}function Nee(){Vt=!1,t2.stop(),$d(),Nt||L("co_zone").classList.remove("show");const e=Nt&&!H.ecoule&&pu(nc);fc("co_result",e),Nt?(H.report(e),L("co_finalScore").textContent=`${nc.filter(Boolean).length} / ${Vi}`,L("co_finalLevel").textContent=""):(L("co_finalScore").textContent=`Score ${Km}`,L("co_finalLevel").textContent=`Niveau ${tc}`),L("co_result").classList.add("show")}function X7(){G7(),se(Of()),Of().removeAttribute("aria-label"),zM(""),Tp(""),L("co_pad").classList.add("hidden"),L("co_entry").classList.add("hidden"),L("co_entry").classList.remove("right","wrong"),se(L("co_keys"))}function Ob(){Nt=H.active,nc=[],$b=0,tc=Nt?H.level:1,Km=0,_f=Nt?Ot:3,Vt=!0,d0=0,rt=null,rr=!1,Zm=null,Ib=0,j7=I7(),X7(),L("co_intro").classList.remove("show"),L("co_play").style.display="",L("co_result").classList.remove("show"),L("co_zone").classList.add("show"),VM(),t2.start(Nt),Y7()}function Qee(){Vt=!1,t2.stop(),$d(),L("co_play").style.display="none",L("co_intro").classList.add("show"),L("co_zone").classList.remove("show"),L("co_result").classList.remove("show"),X7(),tc=1,Km=0,_f=3,VM()}function jee(){Vt=!1,t2.stop(),$d(),L("co_result").classList.remove("show")}let a6=!1;function Gee(){a6||(a6=!0,L("co_goBtn").addEventListener("click",Ob),mc("co_againBtn",Ob),ir(e=>e.key==="Enter"||e.code==="NumpadEnter"?L("co_result").classList.contains("show")?(e.preventDefault(),L("co_againBtn").click(),!0):L("co_intro").classList.contains("show")?(e.preventDefault(),L("co_goBtn").click(),!0):Vt&&!rr&&rt&&UM(rt,Cr)?(e.preventDefault(),GM(),!0):!1:!Vt||rr||!rt?!1:e.key==="Backspace"?(e.preventDefault(),_b("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),_b(e.key),!0):!1,{section:"compte"}))}function zee(){!Vt||rr||!rt||Id(!1)}function Vee(){!Vt||rr||!rt||Id(!0)}const Jee={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:Qee,stop:jee,begin:Ob,passer:zee,reussir:Vee},Wee=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,Hee=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,Yee=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,Xee=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,Kee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Zee=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,ete=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,tte=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,nte=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,ote="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",rte=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,ste="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",ite=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,ate=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,cte=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,lte=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,ute="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",fte=""+new URL("ori-rvMasorS.svg",import.meta.url).href,dte=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,hte=""+new URL("per-C3XGuirF.svg",import.meta.url).href,pte=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,mte=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,gte=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,yte=""+new URL("uma-CazFfclM.svg",import.meta.url).href,bte="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",xte=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,vte=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,Mte=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,wte=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,Ate=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,Cte=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,kte=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,Lte=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,Ete=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,Ste=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,Pte=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,Tte=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,Dte=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,Bte=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,Rte=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,Fte=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,$te=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,Ite=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,qte=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,_te=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Ote=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,Ute=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,Nte=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,Qte=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,jte=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,Gte=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,zte=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Vte=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,Jte=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Wte=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,Hte=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,Yte=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,Xte=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Kte=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,Zte=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,ene=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,tne=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,nne=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,one=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,rne=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,sne=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,ine=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,ane=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,cne=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,lne=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,une=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,fne=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,dne=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,hne=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,pne=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,mne=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,gne=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,yne=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,bne=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,xne=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,vne=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Mne=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,wne=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,Ane=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,Cne=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,kne=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,Lne=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Ene=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Sne=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,Pne=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,Tne=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,Dne=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,Bne=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,Rne=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,Fne=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,$ne=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Ine=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,qne=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,_ne=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,One=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Une=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,Nne=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,Qne=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,jne=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Gne=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,zne=Object.assign({"../assets/constellations/and.svg":Wee,"../assets/constellations/aql.svg":Hee,"../assets/constellations/aur.svg":Yee,"../assets/constellations/boo.svg":Xee,"../assets/constellations/cas.svg":Kee,"../assets/constellations/cep.svg":Zee,"../assets/constellations/cma.svg":ete,"../assets/constellations/crb.svg":tte,"../assets/constellations/cru.svg":nte,"../assets/constellations/crv.svg":ote,"../assets/constellations/cyg.svg":rte,"../assets/constellations/del.svg":ste,"../assets/constellations/dra.svg":ite,"../assets/constellations/gem.svg":ate,"../assets/constellations/her.svg":cte,"../assets/constellations/leo.svg":lte,"../assets/constellations/lyr.svg":ute,"../assets/constellations/ori.svg":fte,"../assets/constellations/peg.svg":dte,"../assets/constellations/per.svg":hte,"../assets/constellations/sco.svg":pte,"../assets/constellations/sgr.svg":mte,"../assets/constellations/tau.svg":gte,"../assets/constellations/uma.svg":yte,"../assets/constellations/umi.svg":bte,"../assets/monuments/aboussimbel.webp":xte,"../assets/monuments/alhambra.webp":vte,"../assets/monuments/angkor.webp":Mte,"../assets/monuments/arc.webp":wte,"../assets/monuments/basile.webp":Ate,"../assets/monuments/bigben.webp":Cte,"../assets/monuments/borobudur.webp":kte,"../assets/monuments/brandebourg.webp":Lte,"../assets/monuments/carcassonne.webp":Ete,"../assets/monuments/chambord.webp":Ste,"../assets/monuments/chichen.webp":Pte,"../assets/monuments/citeinterdite.webp":Tte,"../assets/monuments/colisee.webp":Dte,"../assets/monuments/djenne.webp":Bte,"../assets/monuments/eiffel.webp":Rte,"../assets/monuments/gizeh.webp":Fte,"../assets/monuments/goldengate.webp":$te,"../assets/monuments/himeji.webp":Ite,"../assets/monuments/liberte.webp":qte,"../assets/monuments/machupicchu.webp":_te,"../assets/monuments/moais.webp":Ote,"../assets/monuments/msm.webp":Ute,"../assets/monuments/muraille.webp":Nte,"../assets/monuments/neuschwanstein.webp":Qte,"../assets/monuments/notredame.webp":jte,"../assets/monuments/pantheon.webp":Gte,"../assets/monuments/parthenon.webp":zte,"../assets/monuments/persepolis.webp":Vte,"../assets/monuments/petra.webp":Jte,"../assets/monuments/pise.webp":Wte,"../assets/monuments/pontcharles.webp":Hte,"../assets/monuments/pontdugard.webp":Yte,"../assets/monuments/potala.webp":Xte,"../assets/monuments/sagrada.webp":Kte,"../assets/monuments/saintesophie.webp":Zte,"../assets/monuments/shwedagon.webp":ene,"../assets/monuments/stonehenge.webp":tne,"../assets/monuments/tajmahal.webp":nne,"../assets/monuments/templeduciel.webp":one,"../assets/monuments/towerbridge.webp":rne,"../assets/portraits/bach.webp":sne,"../assets/portraits/balzac.webp":ine,"../assets/portraits/baudelaire.webp":ane,"../assets/portraits/beethoven.webp":cne,"../assets/portraits/berlioz.webp":lne,"../assets/portraits/bernhardt.webp":une,"../assets/portraits/catherine2.webp":fne,"../assets/portraits/chopin.webp":dne,"../assets/portraits/curie.webp":hne,"../assets/portraits/darwin.webp":pne,"../assets/portraits/dumas.webp":mne,"../assets/portraits/eiffel.webp":gne,"../assets/portraits/einstein.webp":yne,"../assets/portraits/elisabeth1.webp":bne,"../assets/portraits/freud.webp":xne,"../assets/portraits/galilee.webp":vne,"../assets/portraits/hugo.webp":Mne,"../assets/portraits/lavoisier.webp":wne,"../assets/portraits/lincoln.webp":Ane,"../assets/portraits/liszt.webp":Cne,"../assets/portraits/louis14.webp":kne,"../assets/portraits/lovelace.webp":Lne,"../assets/portraits/marie-antoinette.webp":Ene,"../assets/portraits/marx.webp":Sne,"../assets/portraits/mendeleiev.webp":Pne,"../assets/portraits/mozart.webp":Tne,"../assets/portraits/napoleon.webp":Dne,"../assets/portraits/newton.webp":Bne,"../assets/portraits/nightingale.webp":Rne,"../assets/portraits/pasteur.webp":Fne,"../assets/portraits/rembrandt.webp":$ne,"../assets/portraits/rousseau.webp":Ine,"../assets/portraits/sand.webp":qne,"../assets/portraits/shakespeare.webp":_ne,"../assets/portraits/sissi.webp":One,"../assets/portraits/tesla.webp":Une,"../assets/portraits/tolstoi.webp":Nne,"../assets/portraits/van-gogh.webp":Qne,"../assets/portraits/verne.webp":jne,"../assets/portraits/voltaire.webp":Gne}),Vne={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Jne=(()=>{const e={};for(const[t,n]of Object.entries(zne)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Wne(e){const t=Vne[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Hne(e){const t=Wne(e);return t?Jne[t]??null:null}function Yne(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const K7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Xne(e,t,n=K7){const o=Kne(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return f1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return f1("pansophie",a.length?a:i,c=>c.id)}function Kne(){const e=new URLSearchParams(location.search).get("famille");return K7.find(t=>t.famille===e)?.famille??null}function Zne(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Ie()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const eoe=3,toe=5,noe=45e3;let Us=!1,$n=!1,Zl=1,qd=3,JM=0,p0=0,eu=[],Ub=0,tu=null,oc=!1,Nb=null,Z7=0;const Dp=new Set;function ooe(e,t){const n=setTimeout(()=>{Dp.delete(n),e()},t);Dp.add(n)}function _d(){for(const e of Dp)clearTimeout(e);Dp.clear()}const ku=Td({duration:noe,onExpire:()=>{Us&&!oc&&Od(null)}});function roe(){const e=L("pa_remain");if(!$n){e.style.display="none";return}const t=ic(eu);e.textContent=ac(t),e.style.display="",H.showDiamonds(t)}function WM(){Is("pa_lives",qd,$n?Ot:3),roe()}function HM(){return no("#pa_props .pa-prop")}function eT(e){const t=e?Hne(e):null,n=t?.cadre===!0;L("pa_play").classList.toggle("avec-portrait",t!==null),L("pa_portrait").classList.toggle("encadre",n),L("pa_question").classList.toggle("sr-only",n);const o=L("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Yne(e.famille)}function tT(){if(!Us)return;_d();const e=Xne(Zl,Nb);tu=e,Nb=e.famille,oc=!1,L("pa_question").textContent=e.question,eT(e);const t=L("pa_props");se(t),Zne(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Od(r)),t.append(r)}),Z7=performance.now(),ku.resume()}function Od(e){if(!Us||oc||!tu)return;oc=!0,ku.pause();const t=tu,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of HM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(H.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&Mt.mesurer("pansophie",Math.round(performance.now()-Z7)),n){p0++;const r=Zl*($n?1:Xi(p0));JM+=r,$n||Ub++,pc({gain:r,anchor:L("pa_lecture"),combo:p0,perfect:!0})}else p0=0,qd--;$n&&eu.push(n),WM(),$n||(Zl=Math.min(toe,1+Math.floor(Ub/eoe))),ooe(soe,n?Ul:Es)}function soe(){if(!Us||!oc)return;($n?xs(eu)||H.ecoule:qd<=0)?ioe():tT()}function ioe(){Us=!1,ku.stop(),_d();const e=$n&&!H.ecoule&&pu(eu);fc("pa_result",e),$n?(H.report(e),L("pa_finalScore").textContent=`${eu.filter(Boolean).length} / ${Vi}`,L("pa_finalLevel").textContent=""):(L("pa_finalScore").textContent=`Score ${JM}`,L("pa_finalLevel").textContent=`Niveau ${Zl}`),L("pa_result").classList.add("show")}function nT(){L("pa_question").textContent="",se(L("pa_props")),eT(null)}function Qb(){_d(),$n=H.active,Zl=$n?H.level:1,qd=$n?Ot:3,JM=0,p0=0,eu=[],Ub=0,tu=null,oc=!1,Nb=null,Us=!0,nT(),L("pa_intro").classList.remove("show"),L("pa_play").style.display="",L("pa_result").classList.remove("show"),WM(),ku.start($n),tT()}function aoe(){Us=!1,ku.stop(),_d(),L("pa_play").style.display="none",L("pa_intro").classList.add("show"),L("pa_result").classList.remove("show"),nT(),Zl=1,qd=3,$n=!1,WM()}function coe(){Us=!1,ku.stop(),_d(),L("pa_result").classList.remove("show")}function loe(){Od(null)}function uoe(){if(!tu)return;const e=HM().find(t=>t.textContent===tu?.bonne)??null;e&&Od(e)}let c6=!1;function foe(){c6||(c6=!0,L("pa_goBtn").addEventListener("click",Qb),mc("pa_againBtn",Qb),ir(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return L("pa_result").classList.contains("show")?(e.preventDefault(),L("pa_againBtn").click(),!0):L("pa_intro").classList.contains("show")?(e.preventDefault(),L("pa_goBtn").click(),!0):!1;if(!Us||oc||!/^[1-4]$/.test(e.key))return!1;const t=HM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Od(t),!0):!1},{section:"pansophie"}))}const doe={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:aoe,stop:coe,begin:Qb,passer:loe,reussir:uoe},Ce={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},hoe=-Math.SQRT1_2,poe=-Math.SQRT1_2,m0=Ce.vitesse*Ce.duree+1;function moe(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<m0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const C=-x-Math.sqrt(w);C>1e-6&&C<g&&(g=C,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=m0){g=m0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(m0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const w=(s-e.cx)/e.R,C=(i-e.cy)/e.R,E=a*w+c*C;a-=2*E*w,c-=2*E*C,l.coups.push({s:f,ang:Math.atan2(C,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function oT(e,t=Ce.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=moe(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function goe(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function rT(e){return e<0||e>=Ce.duree?0:Math.pow(1-e/Ce.duree,1.6)}function sT(e){const t=Ce.clapotis;return[{delai:0,nb:Ce.anneaux,ecart:Ce.ecart,amp0:1,k0:0},{delai:e.retour/Ce.vitesse,nb:t.anneaux,ecart:Ce.ecart*t.ecart,amp0:t.part*(1-Ce.amorti),k0:2}]}function iT(e,t){const n=rT(t);if(n<=0)return[];const o=[],r=Ce.vitesse;for(const s of sT(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>m0)continue;const l=Ce.encre*s.amp0*Math.pow(Ce.decroit,i)*n;if(l<.004)continue;const f=Math.max(Ce.traitMin,Ce.trait*(1-Ce.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function yoe(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ce.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of iT(e,t)){for(let m=0;m<r;m++)c[m]=goe(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*hoe+y.uy*poe;if(x*=1-Ce.reflets*.5*A,A>.15){const w=Ce.filet;n(!0,d*.9,Math.min(1,Ce.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function boe(e,t){const n=Ce.cases,o=Ce.tau,r=Ce.vitesse,s=1-Ce.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of iT(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ce.encre*.3)))*Ce.flex;return i}function xoe(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function voe(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/Ce.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,C,E,k,P)=>{h[w]=C-t/2,p[w]=E-t/2,m[w]=k,g[w]=P},b=(w,C,E,k)=>y(w,C+s*Math.cos(k),E+s*Math.sin(k),-Math.cos(k),-Math.sin(k)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let C=w*d,E=0;for(;E<7&&C>=M[E];)C-=M[E++];E===0?y(w,s+C,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+C/s):E===2?y(w,o,s+C,-1,0):E===3?b(w,o-s,r-s,C/s):E===4?y(w,o-s-C,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+C/s):E===6?y(w,0,r-s-C,1,0):b(w,s,s,Math.PI+C/s)}const x=(w,C,E)=>w<s?-c*(s-w)/s:w>C-s?E+c*(w-(C-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const C=w.x+t/2,E=w.y+t/2,k=w.cote===0?x(C,o,i):w.cote===1?i+c+x(E,r,a):w.cote===2?i+a+2*c+x(o-C,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(k/l*f)%f+f)%f}}}const Ju=1e3/240;function Moe(e,t){const n=Ce.cadre,{n:o,pas:r}=t,s=Math.ceil(Ce.duree/Ju),i=new Float32Array((s+1)*o),a=1-Ce.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let w=-l;w<=l;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of sT(e))if(Number.isFinite(w.delai))for(let C=0;C<w.nb;C++){const E=w.amp0*Math.pow(Ce.decroit,C),k=w.delai+C*w.ecart;for(const P of e.rais)for(const T of P.bords){const S=k+T.s/Ce.vitesse;if(S>=Ce.duree)break;const F=Math.round(S/Ju)*o,$=t.indice(T),R=E*rT(S)*Math.pow(a,T.b);for(let I=-l;I<=l;I++){const B=F+($+I+o)%o;i[B]=i[B]+R*f[I+l]}}}const d=Ju/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let T=0;T<o;T++){const S=y[T],F=(y[(T+o-1)%o]-2*S+y[(T+1)%o])/(r*r);b[T]=(2*S-g[T]*(1-m)+d*d*(h*F-p*p*S))/(1+m)+i[(w-1)*o+T]*d}const C=Math.min(1,Math.max(0,(Ce.duree-w*Ju)/n.fin)),E=C*C*(3-2*C),k=w%2===0;for(let T=0;T<o;T++){const S=b[T]*E;Math.abs(S)>A&&(A=Math.abs(S)),k&&(x[w/2*o+T]=S)}const P=g;g=y,y=b,b=P}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:Ju*2,lignes:M,table:x}}function woe(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let z0=0,Zh=!1;function aT(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function YM(){Zh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function cT(){z0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(z0),z0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),YM()}function lT(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let xh=null;function uT(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(xh?.cle===i)return xh;const a=voe(e,r,s);return xh={cle:i,contour:a,ondulation:Moe(n??oT(e),a)},xh}function Aoe(){if(aT())return;const e=lT();e&&uT(e.scene,e.cadre)}function Coe(){if(cT(),aT())return!1;const e=lT();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=oT(e.scene),{contour:p,ondulation:m}=uT(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Zh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const k=()=>{d.beginPath();for(let $=0;$<p.n;$++){const R=g[$],I=p.x[$]+p.nx[$]*R,B=p.y[$]+p.ny[$]*R;$===0?d.moveTo(I,B):d.lineTo(I,B)}d.closePath()},P=new Map,T=($,R,I,B,O,U,J)=>{if(I<.004)return;const j=Math.min(1,Math.round(I*48)/48);if(j<=0)return;const Y=`${$?1:0}|${R.toFixed(2)}|${j}`;let X=P.get(Y);X||(X={papier:$,w:R,a:j,pts:[]},P.set(Y,X)),X.pts.push(B,O,U,J)},S=performance.now(),F=()=>{const $=performance.now()-S;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),$>=Ce.duree){z0=0,n.classList.remove("sur-echo"),YM();return}d.setTransform(E,0,0,E,l*E,f*E),d.save(),Zh&&(woe(m,$,g),k(),d.clip()),P.clear(),yoe(h,$,T),d.lineCap="butt",d.lineJoin="round";for(const Y of P.values()){d.strokeStyle=Y.papier?bn(C,Y.a):bn(b,Y.a),d.lineWidth=Y.w,d.beginPath();const X=Y.pts;let ve=NaN,z=NaN;for(let N=0;N<X.length;N+=4)(X[N]!==ve||X[N+1]!==z)&&d.moveTo(X[N],X[N+1]),ve=X[N+2],z=X[N+3],d.lineTo(ve,z);d.stroke()}d.restore(),Zh&&(k(),d.strokeStyle=bn(A,1),d.lineWidth=w,d.stroke());const R=n.getBoundingClientRect(),I=R.width/s.width||1,B=(R.left+R.width/2-r.left)*c-l,O=(R.top+R.height/2-r.top)*c-f,U=(R.width-M*I)/2*c,J=boe(h,$),j=Ce.contour;d.beginPath();for(let Y=0;Y<=j;Y++){const X=-Math.PI+2*Math.PI*Y/j,ve=U-xoe(J,X)*I;Y===0?d.moveTo(B+ve*Math.cos(X),O+ve*Math.sin(X)):d.lineTo(B+ve*Math.cos(X),O+ve*Math.sin(X))}d.closePath(),d.strokeStyle=bn(b,1),d.lineWidth=M*I*c,d.stroke(),z0=requestAnimationFrame(F)};return F(),!0}const koe=[[2e3,3200],[3400,5e3],[5200,6800]],l6=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let Bp="A",Ds=0,$r="idle";function Ur(e){$r=e,L("pstage").dataset.phase=e}let u6=0,nu=3,ys=0,Qt=!1,g0=1,ia=0,e1=0,rc=[],jb=[];const Rp=new Set;function XM(e,t){const n=setTimeout(()=>{Rp.delete(n),e()},t);Rp.add(n)}let t1=null;function fT(e,t){KM(),t1=setInterval(e,t)}function KM(){t1!==null&&(clearInterval(t1),t1=null)}function Ns(){for(const e of Rp)clearTimeout(e);Rp.clear(),KM()}function Loe(){if(Qt){const e=l6[H.level-1]??l6[0],t=jb[Math.min(jb.length-1,ys)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return ys<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:ys<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Eoe(){const e=D("pRemain");if(!e)return;if(!Qt){e.style.display="none",e.textContent="";return}const t=ic(rc);e.textContent=ac(t),e.style.display="",H.showDiamonds(t)}function ZM(){L("pHudRounds").textContent=String(ys);const e=D("pHudRoundsWrap");e&&(e.style.display=Qt?"none":""),Is("pLives",nu,Qt?Ot:3),Eoe()}function dT(){Coe()||Ua(L("pwave"),"go")}function Soe(){Ua(L("psquare"),"pulse")}function kl(e){return(e/1e3).toFixed(2).replace(".",",")}function e3(){Ns(),Ur("countdown");const e=Loe();Bp=e.blind?"B":"A",g0=e.mul,ia=e.tol,Ds=e.lo+Math.floor(Ie()*(e.hi-e.lo+1)),L("pstart").style.display="none",L("pHud").style.display="",L("presult").classList.remove("show"),L("pstage").classList.add("show"),L("psquare").classList.remove("pulse"),L("pinstr").textContent=Qt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;L("pnum").textContent=String(t),fT(()=>{t--,t>=1?(L("pnum").textContent=String(t),Aoe()):(KM(),Poe())},Qt?1e3:760)}function Poe(){Ur("target"),L("pinstr").textContent="",L("psquare").classList.remove("pulse"),L("pnum").textContent=Bp==="A"?kl(0):"",dT();const e=Date.now();Bp==="A"&&fT(()=>{const t=Date.now()-e;t<Ds&&(L("pnum").textContent=kl(t))},40),XM(Toe,Ds)}function Toe(){Ns(),Ur("wait"),Bp==="A"&&(L("pnum").textContent=kl(Ds)),Soe(),XM(()=>{L("pnum").textContent="",Ur("ready")},600)}function f6(){if($r==="ready")Ur("running"),L("pnum").textContent="",dT(),u6=Date.now();else if($r==="running")Ur("result"),t3(Date.now()-u6);else return!1;return!0}function Doe(e,t){const n=L("prows");se(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function Boe(e,t,n,o){const r=L("prows");se(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${kl(Ds)} s · toi ${kl(n)} s · écart ${i}${kl(Math.abs(o))} s${a}`,r.append(s,c)}function t3(e){Ns();const t=e-Ds,n=Math.abs(t)/Ds;let o,r="";if(ia>0){const i=Math.abs(t);i<=ia*.2?(o="Parfait",r="good"):i<=ia*.4?(o="Excellent",r="good"):i<=ia*.7?o="Bien":i<=ia?o="Presque":o="Loin"}else n<=.04*g0?(o="Parfait",r="good"):n<=.08*g0?(o="Excellent",r="good"):n<=.15*g0?o="Bien":n<=.25*g0?o="Presque":o="Loin";ys++;const s=o!=="Loin";if(H.signaler(s?"manche-gagnee":"manche-ratee"),s&&Mt.mesurer("parfait",Math.abs(t)),s?(e1++,pc({scoreEl:L("pHudRounds"),scoreValue:ys,host:L("pHud"),combo:Qt?0:e1,anchor:L("psquare"),perfect:o==="Parfait",tone:"good"})):(e1=0,nu--,hc(L("pHud"))),Qt&&rc.push(s),ZM(),Qt){const i=ia*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));Doe(s,a)}else Boe(o,r,e,t);if(L("pstage").classList.remove("show"),L("presult").classList.add("show"),L("pinstr").textContent="",Qt){XM(()=>{xs(rc)?hT():e3()},Es);return}L("pnextBtn").textContent=nu<=0?"Voir le score":"Suivant"}function hT(){Ns(),YM(),Qt||L("presult").classList.remove("show");const e=Qt&&pu(rc);fc("pOver",e),Qt?(H.report(e),L("pOverScore").textContent=`${rc.filter(Boolean).length} / ${Vi}`):L("pOverScore").textContent=`${ys} instants saisis`,L("pOver").classList.add("show")}function Roe(){Ns(),Ur("idle"),nu=3,ys=0,rc=[],ZM(),L("pHud").style.display="none",L("pOver").classList.remove("show"),L("pstart").style.display="",L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pnum").textContent="",L("pinstr").textContent="",L("psquare").classList.remove("pulse")}function Foe(){Ns(),cT(),Ur("idle"),L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pOver").classList.remove("show"),L("pHud").style.display="none",L("pstart").style.display="",L("pnum").textContent="",L("pinstr").textContent="",L("parfait").classList.remove("pdefi")}function Gb(){Qt=H.active,rc=[],nu=Qt?Ot:3,ys=0,e1=0,jb=Wt(koe),L("parfait").classList.toggle("pdefi",Qt),ZM(),e3()}let d6=!1;function $oe(){d6||(d6=!0,L("pgoBtn").addEventListener("click",Gb),L("pnextBtn").addEventListener("click",()=>{nu<=0?hT():e3()}),mc("pOverAgain",()=>{L("pOver").classList.remove("show"),Gb()}),Zo("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||f6()&&e.preventDefault()}),ir(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||$r!=="ready"&&$r!=="running"?!1:(e.preventDefault(),f6(),!0),{section:"parfait",allowWhileTyping:!0}),bx(()=>{$r!=="idle"&&Ns()}))}function Ioe(){!Qt||$r==="idle"||$r==="result"||(Ns(),Ur("result"),t3(Ds*3))}function qoe(){!Qt||$r==="idle"||$r==="result"||(Ns(),Ur("result"),t3(Ds))}const _oe={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:Roe,stop:Foe,begin:Gb,passer:Ioe,reussir:qoe},Ooe=.995,zb=e=>parseFloat(e)||0;function Fp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){Fp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&Fp(n,t))}return t}function Uoe(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+zb(t.borderTopWidth),{bas:o}=Fp(e,{haut:1/0,bas:n});return o>n?o-n+zb(t.paddingBottom):0}function Noe(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?zb(getComputedStyle(n).paddingBottom):0)}function Qoe(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=Fp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function joe(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=Noe(e),o=Uoe(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Ooe)return;const s=Math.round(Qoe(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let h6=!1;function Goe(){if(h6)return;h6=!0;const e=no(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=joe(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||bK(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Tn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},na=1/240,p6=.25,zoe=12;class pT{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Tn.longueur*o/Tn.segments;this.reprendre(Array.from({length:Tn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>p6&&(this.t=t-p6);this.t+na<=t;)this.t+=na,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Tn.segments,i=Tn.longueur*n/s,a=Math.max(0,1-Tn.air*na),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Tn.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*na*na,f.y+=h+Tn.poids*n*na*na}for(let l=0;l<zoe;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Vs=e=>Math.round(e*100)/100;function mT(e){if(e.length<2)return"";const t=e;let n=`M${Vs(t[0].x)} ${Vs(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Vs(t[r].x)} ${Vs(t[r].y)} ${Vs(s.x)} ${Vs(s.y)}`}const o=t[t.length-1];return`${n}L${Vs(o.x)} ${Vs(o.y)}`}function Voe(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Tn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(mT(t))),e.beginPath(),e.arc(r.x,r.y,Tn.epais*Tn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const rl={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},n1={tenu:0,souplesse:.5,suit:1.4},y0=[12,18.5],Joe=12-2.6,uo={trait:1,tranche:.7,ecrit:.6},$p=new WeakSet,Vb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return $p.add(n),n},vh=([e,t])=>[24-e,t],n3=e=>{const t=[vh(e[0]),vh(e[1]),vh(e[2]),vh(e[3])];return $p.has(e)&&$p.add(t),t},Woe=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],m6=[Woe,Vb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Vb([12,20.8],[12,16.2])],g6=[Vb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],Ip=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],y6=[n3(Ip[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Hoe=[[12,20.8],[12,22.4]],Yoe=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],gT=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Xoe=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},yT=e=>e*e*(3-2*e),b6=e=>Math.max(0,Math.min(1,e));function lg(e,t){const n=[];for(const o of e){const r=$p.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(gT(o,s/r))}return t&&n.pop(),n}function bT(e){const t=b6(Math.abs(e-y0[0])/Joe);return yT(b6((t-n1.tenu)/(1-n1.tenu)))**n1.souplesse}function xT([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-y0[0],s=t-y0[1],i=Math.cos(o),a=Math.sin(o);return[y0[0]+r*i-s*a,y0[1]+r*a+s*i]}const ug=(e,t)=>xT(e,t*bT(e[0]));function Koe(){const e=Ip[0],t=e[3],n=Xoe(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+rl.descente];return[r,[r[0],r[1]+rl.galbeCol],[t[0]+n[0]/o*rl.galbeEcrit,t[1]+n[1]/o*rl.galbeEcrit],t]}const vT=Koe(),Zoe=n3(vT);function x6(e,t){const n=t*bT(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(xT(gT(e,s),n*s**n1.suit))}return o}function MT(e,t){const n=(c,l,f=!1)=>({pts:lg(c,f).map(d=>ug(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:lg(c.map(n3),f).map(d=>ug(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:lg([c],!1).map(f=>ug(f,-t)),k:l,ferme:!1}),s=[n(m6,uo.trait,!0),o(m6,uo.trait,!0),...g6.map(c=>n([c],uo.tranche)),...g6.map(c=>o([c],uo.tranche)),...Ip.slice(1).map(c=>n([c],uo.ecrit)),...y6.slice(1).map(c=>r(c,uo.ecrit))],i=x6(vT,e),a=x6(Zoe,-t);return{pages:s,ecrits:[n([Ip[0]],uo.ecrit),r(y6[0],uo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function wT(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*yT(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const v6=e=>Math.round(e*1e3)/1e3;function ls(e,t=!1){return"M"+e.map(n=>`${v6(n[0])} ${v6(n[1])}`).join("L")+(t?"Z":"")}const Zr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},M6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],w6=1.5*24/Zr.taille,A6=[12,22.4],ere=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,tre=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function C6(e,t=!1){const n={dy:0,aile:0,reflets:M6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Zr.soufflePeriode)*tre(0,.8,e);n.dy=-3*o,n.aile=Zr.pages*o;const r=e-Zr.premierReflet;if(r>=0){const s=r%Zr.periode;M6.forEach((i,a)=>{const c=(s-a*Zr.refletEcart)/Zr.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+ere(c)*(i.a-i.de),long:Zr.refletLong*i.l})})}return n}let Jb=!1,k6=0,Mh=!1;const wh=new pT;let o1=null;function nre(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Zr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),ore(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let L6=0;function ore(e,t){if(t===L6)return;L6=t;const n=MT(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",ls(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",ls(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",ls(wT(i,w6,w6*uo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",ls(n.gomme,!0))}function rre(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:A6[0]+a.x*o,y:A6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",mT(r)),s?.setAttribute("stroke-width",String(Tn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Tn.epais*Tn.noeud*o))}function sre(e){o1=e}function ire(e,t){if(e&&!Jb&&(k6=t,Mh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,o1&&!Mh?wh.reprendre(o1,{x:0,y:0},0):wh.pendre({x:0,y:0},0),o1=null),Jb=e,!e)return;const n=(t-k6)/1e3;nre(C6(n,Mh)),Mh||wh.avancer(n,o=>({x:0,y:C6(o).dy})),rre(wh.points())}function are(){Jb=!1}const Xo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},AT="http://www.w3.org/2000/svg",cre="retour",Wu="RETOUR",sc=11,E6=1.3,lre=.2*11,ure=[3.7,13,22.1,32.1,42.5,52.5],fre=56.2,CT=e=>e*e*(3-2*e),S6=e=>1-(1-e)**3,sl=e=>Math.max(0,Math.min(1,e)),Wb=e=>e*Math.PI/180;function dre(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function hre(){return Math.min(Xo.largeur,Xo.largeur*(1-Math.cos(Wb(Xo.ouverture))))}function P6(e,t){const n=Xo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=sc+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*hre(),vy:a+n.fuiteY*n.hauteur}}function pre(e,t){const n=Xo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:sc};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:sc};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function mre(e,t,n,o){const r=Xo;if(o<0)return{x:e.lettres[t],y:sc,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=sl((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-CT(sl((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function b0(e){return{angle:Xo.ouverture,lettres:e.lettres.map(t=>({x:t,y:sc,sx:1,sy:1,opacite:1,dedans:!1}))}}function kT(e){return Math.max(...e.map((t,n)=>n*Xo.decalage+t.duree))}function gre(e){const t=Xo;return kT(e)+t.fermeture*1.9+t.tenue+t.reouverture}function yre(e,t,n){const o=Xo,r=kT(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return b0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>mre(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:sc,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-sl((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*sl((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=sl((n-a)/o.reouverture);return{angle:o.ouverture*S6(l),lettres:e.lettres.map(f=>({x:f,y:sc-o.revient*(1-S6(l)),sx:1,sy:1,opacite:CT(sl(l*1.4-.25)),dedans:!1}))}}function Po(e,t){const n=document.createElementNS(AT,e);return n.setAttribute("class",t),n}function Js(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const bre=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function xre(e){const t=Xo;se(e),e.setAttribute("aria-label",cre);const n=document.createElementNS(AT,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Po("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Po("rect","");o.append(s);const i=Po("rect","porte-embrasure"),a=Po("g","porte-lettres"),c=Po("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...Wu].map(P=>{const T=Po("text","porte-lettre");return T.textContent=P,T}),f=Po("path","porte-trait"),d=Po("path","porte-trait"),h=Po("circle","porte-poignee"),p=Po("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=ure,g=fre;function y(){const P=Po("text","porte-lettre porte-mesure");n.append(P);const T=F=>(P.textContent=F,P.getComputedTextLength?.()??0),S=T(Wu);if(S>0){const F=Number.parseFloat(getComputedStyle(P).letterSpacing),$=Number.isFinite(F)?F:lre;g=S-$,m=[...Wu].map((R,I)=>T(Wu.slice(0,I))+(T(Wu[I])-$)/2)}P.remove()}let b=P6(g,m),M=[],x=0;function A(){b=P6(g,m),M=b.lettres.map((S,F)=>pre(b,F)),x=gre(M);const P=t.perspective*t.largeur*Math.sin(Wb(t.ouverture)),T=b.yB+P+t.trait;Js(n,{viewBox:`0 0 ${b.large} ${T}`,width:b.large*E6,height:T*E6})}function w(P){const{x0:T,xR:S,yT:F,yB:$}=b,R=Wb(P.angle),I=S-t.largeur*Math.cos(R),B=t.perspective*t.largeur*Math.sin(R),O=Math.max(0,Math.min(I,S)-T);Js(i,{x:T,y:F,width:O,height:t.hauteur}),Js(s,{x:T-30,y:F-3,width:O+30,height:t.hauteur+6}),Js(d,{d:`M${S} ${F}L${S} ${$}L${I} ${$+B}L${I} ${F-B}Z`}),Js(f,{d:dre(T,S,I,F,$)});const U=Math.abs(S-I)/t.largeur,J=.2,j=I+(S-I)*J,Y=F-B*(1-J),X=Y+($+B*(1-J)-Y)*t.poigneeY,ve=U>=.2;Js(h,{cx:j,cy:X,r:t.poigneeEpais*.75,opacity:ve?1:0}),Js(p,{x1:j,y1:X,x2:j+(Math.sign(S-I)||1)*t.poignee*U,y2:X,"stroke-width":t.poigneeEpais,opacity:ve?1:0}),l.forEach((z,N)=>{const K=P.lettres[N],Z=K.dedans?c:a;z.parentNode!==Z&&Z.append(z),Js(z,{transform:`translate(${K.x} ${K.y}) scale(${K.sx} ${K.sy})`,opacity:K.opacite})})}let C=0,E=!1;const k=Ji({step(){C+=1},draw(){const P=C*1e3/oo-t.premier,T=P<0?-1:P%t.periode,S=T<0||T>=x;S&&E||(E=S,w(S?b0(b):yre(b,M,T)))}});return A(),w(b0(b)),{demarrer(){y(),A(),w(b0(b)),C=0,E=!0,!bre()&&!k.running&&k.start()},arreter(){k.stop(),w(b0(b))}}}const qp="http://www.w3.org/2000/svg",Uf=" ",bs={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},vre={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},x0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let Pi=!1,Nf=null,ou="pixele",ei=null,ka="",o3=null,LT=()=>{};function le(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Hu(e,t,n){const o=document.createElementNS(qp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const In=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Gi=(e,t,n)=>`${In(e)} ${e>1?n:t}`;function _p(e,t,n){const o=le("p","carnet-legende");return o.append(le("b","",t),n),e.append(o),o}const Mre=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function wre(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),le("small","","min")),e.append(o,le("small","","s"))}const Are=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Cre(){const e=le("div","carnet-vol"),t={duree:M0(PP),score:M0("zephyr"),distance:M0(SP)},n=Mt.dernierVol;for(const[o,r]of Mre){const s=t[o],i=le("div","carnet-vol-case");i.append(le("div","carnet-etq",r));const a=le("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?wre(a,s):o==="distance"?a.append(In(s),le("small","","m")):a.textContent=In(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=le("div",l?"carnet-suite battu":"carnet-suite"),d=le("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=le("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Are(c):o==="distance"?`${In(c)} m`:In(c);f.append(d,le("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${Uf}: ${p}`)),i.append(f)}e.append(i)}return e}function kre(){const{n:e,nuls:t}=Mt.vols;if(e===0)return null;const n=`sur${Uf}${In(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${In(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return le("div","carnet-nuls",o)}function ET(e,t,n=!1){const o=le("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=le("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(le("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&ka&&(ka="",Op()),r3(e),L("carnetFermer").focus({preventScroll:!0})}),o}function ST(){const e=new Map(gr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:Mt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Lre(e){if(e==="pixele"){const t=ST().titres.length;return["films",t>0?Gi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=Mt.reconnus("carte").length;return["pays",t>0?Gi(t,"pays","pays"):"pays"]}return null}const Ere=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Sre(){const e=le("div","carnet-liste");for(const t of Sl){const n=Mt.niveaux(t),o=le("div",t===ou?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=le("button","carnet-jeu-nom",eb[t]);r.type="button",r.setAttribute("aria-pressed",String(t===ou));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${eb[t]}, ${Gi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=le("span","carnet-jeu-tete");i.append(r);const a=Lre(t);a&&i.append(ET(a[0],a[1]));const c=le("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(le("i",Ere(l)));o.append(i,c),o.addEventListener("click",()=>Dre(t)),e.append(o)}return e}function Pre(e,t){const{haut:n,rayon:o,bord:r}=x0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*x0.pas],c=document.createElementNS(qp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(Hu("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(Hu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/x0.grains-.1}`}));else{const m=l.gagnes>0;c.append(Hu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Hu("circle","carnet-coeur",{cx:d,cy:h,r:x0.coeur}))}const p=Hu("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function PT(){const e=D("carnetMontee");e&&(se(e),e.append(Pre(Mt.niveaux(ou),e.clientWidth||x0.largeur)))}const Yu=e=>`moy. ${In(e/1e3,1)}${Uf}s`,Tre={pixele:Yu,memoire:Yu,carte:Yu,compte:Yu,pansophie:Yu,code:e=>`${In(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Uf}${In(e/1e3,2)}${Uf}s`};function TT(){const e=L("carnetDetail");se(e);const t=le("div","carnet-anneaux");t.id="carnetMontee";const n=le("div","carnet-chiffres");for(const o of Mt.niveaux(ou)){const r=le("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(le("span","",Gi(o.joues,"joué","joués")),le("span","",Gi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(le("b","",Tre[ou](o.moyenne)))),n.append(r)}e.append(t,n),PT()}function Dre(e){ou=e;for(const t of no(".carnet-jeu",L(bs.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}TT()}function Bre(){const e=L(bs.stats);se(e);const t=le("div","carnet-sous-vol"),n=kre();n&&t.append(n),t.append(ET("jour","vol du jour",!0));const o=le("div","carnet-tete-vol");o.append(Cre(),t);const r=le("div","carnet-jeux"),s=le("div","carnet-detail");s.id="carnetDetail",r.append(Sre(),s),e.append(o,r),TT()}function Rre(){const e=L(bs.films);se(e);const{titres:t,annees:n}=ST();if(t.length===0){_p(e,"Aucun titre",` reconnu sur ${In(gr.length)}`),e.append(le("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}_p(e,Gi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${In(gr.length)}`);const o=le("div","carnet-films");for(const r of t.slice().reverse()){const s=le("div","carnet-film");s.append(le("span","carnet-titre",r),le("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Fre(e){const t=h7(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(qp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(qp,"path");return c.setAttribute("d",t.d),a.append(c),a}function Op(){const e=L(bs.pays);se(e);const t=new Set(Mt.reconnus("carte")),n=ei?ei.filter(i=>t.has(i.fr)).length:t.size,o=ei?` sur ${In(ei.length)}`:"",r=n>0?_p(e,Gi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):_p(e,"Aucun pays",` reconnu${o}`);if(ka&&t.has(ka)&&r.append(` · ${ka}`),!ei)return;const s=le("div","carnet-pays carnet-corps");for(const i of ei){if(!t.has(i.fr)){const c=le("div","carnet-case");c.append(le("span","carnet-point")),s.append(c);continue}const a=le("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Fre(i)),a.addEventListener("click",()=>{ka=i.fr;const c=e.scrollTop;Op(),e.scrollTop=c}),s.append(a)}e.append(s)}function $re(){const e=L(bs.jour);se(e);const t=le("div","carnet-jour"),n=xi.resultat(),o=le("div","carnet-ligne");n.essais===0?o.append(le("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${In(n.meilleur)}`:"Aucun vol fini",le("span","",` · ${Gi(n.essais,"essai","essais")}`));const r=le("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{Up(),xi.armer(),LT()}),t.append(le("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function r3(e,t=!0){const n=bs[e??"stats"],o=bs[Nf??"stats"],r=L(n);if(!(n===o&&r.classList.contains("ouverte"))){L("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(bs)){const i=L(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Nf=e,L("carnetTitre").textContent=vre[e??"stats"]}}function T6(){const e=Nf;e&&(r3(null),L(bs.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Ire(){return Pi}function s3(e){ire(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function qre(){const e=D("carnet");Pi||!e||(Pi=!0,ka="",Bre(),Rre(),Op(),$re(),ei||d7().then(t=>{ei=t,Pi&&Op()},()=>{}),r3(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),o3?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function Up(e=!1){if(!Pi)return;Pi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),o3?.arreter(),are(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function _re(e){LT=e;const t=L("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&qre()}),o3=xre(L("carnetFermer")),L("carnetFermer").addEventListener("click",()=>{Nf?T6():Up(!0)}),window.addEventListener("resize",()=>{Pi&&PT()}),ir(n=>!Pi||n.key!=="Escape"?!1:(Nf?T6():Up(!0),!0),{section:"home",priority:1})}const Ah={fenetre:450,appui:120,lent:400};function D6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Ore{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Ah.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Ah.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Ah.fenetre&&r.t<=t-Ah.appui);return o.length?D6(o):n.length?D6(n):null}}const r1=3e3,DT=1.2,Hb=60,Ws=20,ts=.75,Qf=42*ts,BT=23*ts;function Ure(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Nre=(()=>{const e=Ure(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<r1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Qf/ts;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*ts});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*ts});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*ts});else{const c=(25+e()*33)*ts,l=(9+e()*9)*ts;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function Qre(e,t){return((e.x-t)%r1+r1)%r1-Hb}function RT(e,t){const n=[];for(const o of Nre){const r=Qre(o,e);r<-Hb||r>t+Hb||n.push({...o,x:r})}return n}function B6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function R6(e,t,n,o){for(const r of RT(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+BT;e.fillStyle=et;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Qf,i+c*a),e.lineTo(s+Qf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=W,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")B6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*ts);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&B6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Tc=.5;class jre{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Ws)*Tc),l=Math.ceil((n+2*Ws)*Tc);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(Tc,0,0,Tc,Ws*Tc,Ws*Tc),a.globalAlpha=1,a.clearRect(-Ws,-Ws,t+2*Ws,n+2*Ws),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),R6(a,n,t,o)):R6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Ne=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},ru=e=>1-(1-Math.max(0,Math.min(1,e)))**3,su=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Gre=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function FT(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const bo={descente:56,remontee:38,pose:40},Ud=(()=>{let e=0;const t={};for(const n of Object.keys(bo))t[n]=e,e+=bo[n];return t.fin=e,t})(),zre=Ud.fin,F6=440,$6=22,Vre=.82;function $T(e,t){const n=Ud,o=-t*Vre;if(e<n.remontee){const r=e/bo.descente;return F6+(o-F6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/bo.remontee;return o+($6-o)*su(r)}if(e<n.fin){const r=(e-n.pose)/bo.pose;return $6*(1-su(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Jre(e,t){const n=FT(),o=Ud;if(n.saut=$T(e,t),e<o.remontee){const r=e/bo.descente,s=Ne((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/bo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Ne(r),n.sy=.96+.04*Ne(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/bo.pose,s=1-Ne(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Wre(e,t){const n=Ud,o=[],r=$T(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Ne(e/bo.descente*1.6):1-Ne((e-n.remontee)/bo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(bo.remontee+bo.pose);o.push([0,1/(1+Math.max(0,r)/70),Ne((s-.4)/.6)])}return o}const Dc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Hre(e){const t=(e%400+400)%400;let n=0;for(;n+1<Dc.length&&Dc[n+1][0]<=t;)n++;const o=Dc[(n+Dc.length-1)%Dc.length][1],[r,s]=Dc[n],i=Ne((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function I6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Yb=170,IT=300,s1=34;function Yre(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(I6(e%197),I6(e%431-14)),peur:0,regard:Hre(e),rieur:!1};if(t&&e>=Yb){const r=(e-Yb)%IT;if(r<10){const s=Ne(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<s1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<s1+10){const s=Math.sin(Math.PI*(r-s1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const En={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},i3=Math.PI/2;function Xre(e){return-i3*Gre((e-En.rotation)/En.rotationDuree)}const Kre=!1;function qT(e,t){return 0}function Zre(e){const t=(n,o)=>({k:ru(n/En.flecheTrace),alpha:1-Ne((n-o)/14)});if(e>=En.fleche&&e<En.flecheFin+14)return t(e-En.fleche,En.flecheFin-En.fleche);if(e>=En.rappel){const n=(e-En.rappel)%En.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function _T(e){return e===270||e===-90?1:-1}const aa={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function OT(e,t=Math.random){const n=()=>({tours:Math.min(aa.toursMax,Math.floor(t()*(aa.toursMax+1)))+.25,duree:Math.round(aa.dureeMin+t()*(aa.dureeMax-aa.dureeMin))});return{oiseau:{...n(),tours:aa.oiseau},lettres:Array.from({length:e},n)}}function ese(e){return 1-(1-Math.max(0,Math.min(1,e)))**aa.freinage}function UT(e,t,n=.25){return t*n*4*i3*(1-ese(e))}const NT={ecart:5};function tse(e){return Math.max(0,...e.lettres.map((t,n)=>n*NT.ecart+t.duree))}function nse(e,t,n,o){return UT((t-e*NT.ecart)/o.duree,n,o.tours)}const Xb=34;function ose(e,t,n){return(e+t*i3)*(1-su(n/Xb))}const rse=34;function sse(e,t,n){if(!(n||!(t>=0&&t<rse))){if(t<7){const o=ru(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const Np=60;function ise(e){return e===null||e<=0?1:1-2*Ne((e-10)/35)}function a3(e,t){return t.h>0?e.h/t.h:1}function ase(e,t,n,o){const r=a3(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of RT(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Qf):d.x;f.push({t:"gate",x:i(p),w:Qf/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+BT)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function cse(e,t){return DT/a3(e,t)}function lse(e,t,n){const o=a3(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function use(e){return su(e/Np)}function fse(e){return Ne((e-Np*.4)/(Np*.6))}const Bt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function QT(){const e=Bt.touche-Bt.entre,t=Bt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Bt.entre,plane:Bt.entre+e*.38,freine:Bt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const jT=(22.4-12)/24,so=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function fg(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function Ch(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function q6(e){const t=Bt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Bt.ecart+n:e.oiseau.gauche-Bt.ecart-n,a={x:e.cible.x+8*Bt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function dse(e){return[[e.entre,Bt.battements],[e.plane-.06,Bt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function hse(e){return[[e.entre,Bt.ailes],[e.plane-.06,Bt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Bt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function pse(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Bc=1/240;class mse{constructor(t){this.scene=t}horaire=QT();signature="";phases=[];parcours=[];longueurs=[];ficelle=new pT;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+jT*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=dse(n),r=Math.ceil((n.fin-n.entre)/Bc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Bc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*so(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Bc,a+=2*Math.PI*fg(o,g)*Bc}const l=i[Math.round((n.touche-n.entre)/Bc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=q6(this.scene),d=[0];let h=Ch(f,0);for(let m=1;m<=400;m++){const g=Ch(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Bc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=q6(o),i=Bt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=Ch(r,c);const d=Ch(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=fg(hse(n),t);t>n.freine+.08&&t<n.touche&&(p=Bt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=fg(pse(n),t)+p*Math.sin(h);const g=i*26*so(n.touche-.02,n.touche+.06,t)*(1-so(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*so(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-so(n.freine-.1,n.freine+.1,t)),b+=-13*so(n.freine-.06,n.freine+.2,t)*(1-so(n.touche-.1,n.touche,t));const w=so(n.plane-.05,n.plane+.15,t)*(1-so(n.freine-.15,n.freine,t))*so(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;l+=Bt.balance*Math.sin(C)*w,b+=7*Math.cos(C)*w,y+=5*Math.cos(C)*w,m-=5*Math.cos(C)*w}else{const A=(k,P)=>t>=k?P*Math.exp(-(t-k)/.08)*Math.cos((t-k)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const C=(k,P,T)=>t>=k?P*Math.exp(-(t-k)/.28)*Math.sin((t-k)*T):0;if(b=C(n.touche,-11*i,13)+C(n.reTouche,Bt.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const k=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*k*k*(3-2*k),f=o.cible.y-9*i*4*k*(1-k)}else l=o.cible.x,f=o.cible.y;const E=so(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=so(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:l,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let _6=null;function gse(){return typeof Path2D>"u"?null:(_6??=Yoe.map(e=>new Path2D(e)),_6)}let Rc=null;function yse(e){return Rc??=document.createElement("canvas"),(Rc.width!==e.width||Rc.height!==e.height)&&(Rc.width=e.width,Rc.height=e.height),Rc.getContext("2d")}function bse(e,t,n,o,r){const s=gse();if(!s||t.fini)return;const i=yse(e.canvas);if(!i)return;const a=n/24,c=o/a,l=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+jT*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),l(i);const M=MT(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(ls(A.pts,A.ferme)));i.lineWidth=c*uo.tranche,i.stroke(new Path2D(ls(Hoe))),i.globalCompositeOperation="destination-out";const x=new Path2D(ls(M.gomme,!0));i.lineWidth=c+2*rl.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),l(e),e.lineWidth=c*uo.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(ls(A.pts)));for(const A of M.bords)e.fill(new Path2D(ls(wT(A,c,c*uo.ecrit),!0)));e.translate(0,rl.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const ho={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},xse='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',vse=44,GT=30,zT=34,VT=9;(ho.texte.length-1)*VT+GT+zT;function Mse(e,t){return`${e.poids} ${t}px ${xse}`}function JT(e,t,n){e.font=Mse(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function O6(e,t,n,o,r){const s=JT(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function U6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=JT(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*VT,p=Math.max(0,Math.min(1,h/vse)),m=Math.max(0,Math.min(1,(h-GT)/zT)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=l,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=W,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=W,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(l+y/2,n-A),e.rotate(b),e.translate(-(l+y/2),-(n-A))}x(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const us=3,jf=20,N6=jf+Ud.remontee,iu=jf+zre,dg=QT().fin*60,WT=iu-30,wse=12,Ase=72,HT=60,Cse=40,kse=90,Ge={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Ti=null,Nr=null,Kb=null,YT=0,ce=0,we="repos",Re=!1,Qp=0;const _t=1/0;let au=_t,cu=_t,sr=_t,V0=-1,jp=0,XT=Math.random,Oa=OT([...ho.texte].length,XT),Gf=0,Gp=0,hg=null,Ko=_t,n2=_t,Nd=_t,Qd=_t,zp=_t,o2=!1,Vp=null,zn=null,Di=null,xo=null,No={x:0,y:0},zf=!1,Vf=!1,Jn=null,J0=!1,vo=!1,c3=_t,r2=0,i1=1,Zb=0,W0=null,Jf=!1,Bi=null,Wf=!1;function Bs(){return typeof matchMedia=="function"&&matchMedia(nd).matches}function Lse(){if(!vo)return null;if(Bi)return Bi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Ese=56;function Mn(){const e=Nr?.width??0,t=Nr?.height??0,n=t>e,o=t/2,r=Lse();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Ese:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function KT(e){return e.h/2-11*us-(e.port?56:22)}function ZT(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Nr||!t)return null;const n=Nr.ctx,o=ho.taille*e.titreEch,r=O6(n,e.cx,ho,o,0),s=O6(n,e.cx,ho,o,[...ho.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*us;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function Q6(e,t){if(!Re&&e<jf)return null;let n=t.cx,o=t.cy,r=us,s;Re?s=FT():e<iu?s=Jre(e-jf,KT(t)):s=Yre(e-iu,we==="repos"),n+=s.dx,Re||sse(s,e-au,Bs());let i=0;if(e>=cu&&e<sr){const h=e-cu;i=qT();const p=(h-En.rotation)/En.rotationDuree;!Re&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-sr;if(a>=0&&!Re&&Kre){i=ose(jp,V0,a);const h=Math.abs(jp+V0*(Math.PI/2));if(h>.1&&a<Xb){const p=a/Xb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Ne(p*1.4)))}}else if(a>=0&&!Re&&a<Oa.oiseau.duree){const h=a/Oa.oiseau.duree;i=UT(h,V0,Oa.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Ne((h-.75)/.25))}we==="calibre"&&e>=Ko&&(n+=No.x,o+=No.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(No.x,No.y)/12)));const c=e-Nd;!Re&&c>=0&&c<HT&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-Qd;if(f>=0&&zn)if(f<Ge.elan){const h=Ne(f/Ge.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ge.elan)/(Ge.pose-Ge.elan)),p=su(h);n=zn.de.x+(zn.vers.x-zn.de.x)*p,o=zn.de.y+(zn.vers.y-zn.de.y)*p,r=us+(1-us)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-Ne(h*2)}let d=o+s.dy*(r/us)-s.saut*(r/us)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function Sse(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=W,im(e,t.o.queue),e.fill(),t.o.rieur?HR(e):rd(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Pse(e,t,n){if(t.ombre<=0)return;const o=ce-jf;if(!Re&&o>=0&&ce<iu){for(const[i,a,c]of Wre(o,KT(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/us),3.6*s*(t.s/us),0,0,7),e.fill(),e.restore()}function Tse(){const e=[],t=Math.min(au,ce);for(let n=iu+Yb+s1;n<t;n+=IT)e.push([n,.45]);return Bs()||e.push([au+24,.35]),e}function Dse(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Tse()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=et;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*ru(i)*(.6+l*.3)),n-2-6*ru(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function Bse(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function Rse(e,t){if(ce<cu)return;const n=(1-Gf)*(1-Math.min(1,Math.max(0,ce-sr)/10));if(n<=0)return;const o=ce-cu,r=Re?-Math.PI/2:Xre(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=W,e.lineWidth=1,e.lineCap="round";const a=Re?1:Math.min(1,o/En.trace);if(e.setLineDash([a*640,9999]),Bse(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Re?1:Ne((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=sr)return;const c=Re?{k:1,alpha:1}:Zre(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=W,e.fillStyle=W,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*Ne((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function Fse(e,t){if(we==="calibre"&&ce>=Ko){const r=ce-Ko;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=W,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*ru(a),0,7),e.stroke(),e.restore()}return}const o=ce-Nd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Ne(r),e.strokeStyle=W,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*ru(r),0,7),e.stroke(),e.restore()}}function $se(e,t){const n=zn?.cadre;if(!n)return;const o=Ne(t/.5),r=Ne((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=W,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let il=0,j6=-1;function eD(e){Math.abs(e-j6)<.004||(j6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function G6(e,t,n){il=1-(1-il)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function l3(){if(!Nr)return;const e=Nr.ctx,t=Mn();e.clearRect(0,0,t.w,t.h),il=0;const n=ce-Qd;let o=n>=0?1-Ne((n-Ge.voile[0])/(Ge.voile[1]-Ge.voile[0])):1;if(vo){o=Math.min(o,1-Ne((ce-n2)/kse));const i=1-Ne((ce-c3)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,il=1-(1-il)*(1-i*o),e.fillStyle=Ze,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&G6(e,t,o),Kb?.cacher()}else{const i=Re?1:Ne(ce/50);Jf=t.port&&Bs(),Kb?.dessiner(t.w,t.h,r2,i*.85,o,Jf?"couche":"droit"),o>0&&G6(e,t,o)}n>=0&&!vo&&$se(e,(n-Ge.cadre[0])/(Ge.cadre[1]-Ge.cadre[0]));const r=Jn&&n<0?Jn.etat(ce/60):null;if(Re||ce>=N6){const i=ho.taille*t.titreEch;if(n<Ge.titre[0]||!zn?.titre)n<Ge.titre[0]&&U6(e,t.cx,t.titreY,ho,i,Re?1/0:ce-N6,J0?0:1,Ise());else{const a=su((n-Ge.titre[0])/(Ge.titre[1]-Ge.titre[0])),c=zn.titre,l={...ho,esp:ho.esp+(c.esp-ho.esp)*a};U6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,J0?0:1-Ne((a-.7)/.3))}}const s=Q6(ce,t);if(s&&zf===!1){if(Pse(e,s,t),n<0&&Dse(e,s),Rse(e,t),Fse(e,t),n>=Ge.elan&&n<Ge.pose+12){e.save(),e.fillStyle=et;for(let i=1;i<=5;i++){const a=Q6(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Ne((n-Ge.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Sse(e,s)}r&&Jn&&!r.fini&&!J0&&(Voe(e,Jn.ficelle.points(),Jn.scene.taille/48,W),bse(e,r,Jn.scene.taille,1.5,W)),eD(il)}function Ise(){const e=ce-sr;if(!(Re||!(e>=0)||e>tse(Oa)))return t=>nse(t,e,V0,Oa.lettres[t])}let ex="";function tD(e){const t=D("accueilMot");if(!t)return;let n="",o="";we==="tourne"?n="Tourne ton téléphone":we==="calibre"&&ce>=Ko?(n="Calibre ton téléphone",o="Appuie sur l’écran"):we==="note"&&(n="C’est noté"),t.classList.toggle("attend",we==="calibre"&&!Re&&ce-Ko<Cse);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===ex)return;ex=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function qse(){if(Mn().port&&Bs()){nD();return}oD()}function nD(){we="tourne",cu=ce,n2=_t,sr=_t,Gf=Gp=0,hg=null,W0=null,xo?.(),xo=o2?G9(e=>{if(we!=="tourne")return;hg??=e.roll,W0=e.roll-hg;const t=Math.abs(W0);Gp=Math.max(0,Math.min(1,(t-12)/30))}):null}function oD(){if(!o2||Wf){ox(V6());return}we="calibre",Ko=ce+V6(),n2=Ko,Di=new Ore,zp=_t,xo?.(),xo=G9((e,t)=>{we!=="calibre"||!Di||ce<Ko||(Di.ajouter(e,t),zp=ce)})}function rD(e){if(!Ti||!Nr||we==="depart"||we==="parti")return;const t=!Re&&Bs()&&!e.port;if(t&&!vo){const n=Jf;Jf=!1;const o=_T(uD());Ti.ouvrirApercu(n?(r,s)=>_se(e,o,r,s):void 0),vo=!0,c3=n?-_t:ce,D("taw")?.classList.add("apercu","entree-titre"),iD()}else!t&&vo&&(s2(),D("taw")?.classList.remove("apercu","entree-titre"),Ti.fermerApercu(),vo=!1)}function z6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function _se(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=z6("#tawCanvas",s,i),l=z6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return Bi={t:ce,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:ase(r2,a,f,t),allure:cse(a,f)}}const u3=()=>document.querySelector("#taw .g-cadre"),sD=()=>document.querySelector("#taw .g-bande");function iD(){if(!Bi)return;const e=ce-Bi.t,t=u3(),n=sD();if(e>=Np||!t){s2();return}const{canevas:o,ecran:r,origine:s}=Bi,i=use(e),a=lse(i,r,o),c=fse(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function s2(){Bi=null,D("taw")?.classList.remove("liaison");const e=u3();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=sD();t&&(t.style.opacity="")}function Ose(e){const t=u3();if(!Bi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Use(){const e=Math.max(0,ce-Zb);if(Zb=ce,Re)return;const t=we==="tourne"&&o2?ise(W0):1;i1+=(t-i1)*.3,r2+=DT*i1*e}let tx=!1;function aD(e){const t=tx&&!e.port;tx=e.port,!(!t||!Bs())&&(we==="repos"||we==="demande"||we==="tourne")&&cD()}function cD(){jp=we==="tourne"?qT():0,sr=ce,V0=_T(uD()),Oa=OT([...ho.texte].length,XT)}function V6(){return sr===_t?0:Math.max(0,sr+Oa.oiseau.duree+wse-ce)}function lD(e){J0=Bs()&&!e.port&&we!=="repos"&&we!=="demande"}function nx(){Use(),aD(Mn()),rD(Mn()),iD(),Vf&&we==="repos"&&ce>=WT&&Jp();const e=Mn();if(we==="demande")Vp!==null&&(Re||Bs()||ce-au>=24)&&qse();else if(we==="tourne")Gf+=(Gp-Gf)*.3,e.port||(sr===_t&&cD(),xo?.(),xo=null,oD());else if(we==="calibre"&&Di){if(e.port&&Bs()){nD();return}const t=Di.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};No={x:No.x+(n.x-No.x)*.3,y:No.y+(n.y-No.y)*.3},ce-Ko>Ase&&zp===_t&&(xo?.(),xo=null,ox())}else if(we==="note")ce-Nd>=(Re?20:HT)&&ox();else if(we==="depart"){const t=ce-Qd,n=D("taw");vo&&t>=Ge.voile[0]&&n?.classList.remove("apercu"),t>=Ge.titreReel&&n?.classList.remove("entree-titre"),t>=Ge.bande&&n?.classList.remove("entree-bande"),t>=Ge.pose&&!zf&&(zf=!0,vo?zt.finApercu({garderTenue:Wf}):zt.envol()),t>=Ge.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ge.fin&&fD()}}function uD(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Nse(){if(we!=="calibre"||!Di||ce<Ko)return;const e=Di.reference(performance.now());e&&NW(e),Wf=!0,xo?.(),xo=null,we="note",Nd=ce,No={x:0,y:0}}function ox(e=0){if(!Ti)return;if(we="depart",Qd=ce+e,vo){zt.choisirDepart(Ge.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),zn=Ose(J6);return}if(Re){Ti.ouvrirVol(Wf),zt.envol(),zf=!0,fD();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Ti.ouvrirVol(Wf),zn=J6()}function J6(){const e=Mn(),t=zt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function fD(){we="parti",eD(0),s2(),vo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(Qp),xo?.(),xo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Ti?.fermerAccueil()}function dD(e){if(we==="parti"||(ce=Re?ce+1:(e-YT)/1e3*60,nx(),we==="parti"))return;if(lD(Mn()),Jn&&ce<dg&&(Jn.scene=ZT(Mn())??Jn.scene),Jn?.avancerFicelle(ce/60),Jn&&ce>=dg){const n=Jn.relaisFicelle();n&&sre(n)}l3(),tD(Mn());const t=D("accueilJouer");t&&(t.disabled=we!=="repos"),s3(we==="repos"&&!Vf&&(Re||ce>=Math.max(iu,dg))),Qp=requestAnimationFrame(dD)}function Jp(){if(!(we!=="repos"||Ire())){if(s3(!1),!Re&&ce<WT){Vf=!0,rp();return}Vf=!1,au=ce,we="demande",Vp=null,rp().then(e=>{o2=e,Vp=e,Re&&nx()}),Re&&nx()}}function Qse(){if(!Nr)return;Nr.measure(),tx=Mn().port,cancelAnimationFrame(Qp),Re=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,YT=performance.now(),ce=0,we="repos",au=cu=sr=Ko=n2=Nd=Qd=_t,Gf=Gp=0,jp=0,J0=!1,zp=_t,Vp=null,zn=null,Di=null,zf=!1,Vf=!1,vo=!1,c3=_t,s2(),r2=0,i1=1,Zb=0,W0=null,Jf=!1,D("taw")?.classList.remove("apercu"),No={x:0,y:0},ex="",D("accueilMot")?.classList.remove("on"),xi.quitter(),Up();const e=Re?null:ZT(Mn());Jn=e?new mse(e):null,s3(Re),l3(),Qp=requestAnimationFrame(dD)}function jse(e){Ti=e,Kb=new jre(L("accueilFond")),Nr=yx(L("accueilCanvas"),()=>{we!=="parti"&&(rD(Mn()),lD(Mn()),aD(Mn()),l3(),tD(Mn()))}),L("home").addEventListener("click",Jp),L("home").addEventListener("pointerdown",Nse),ir(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(Jp(),!0),{section:"home"})}const Gse=new Set(["parfait"]),zse=8e3;let lu=null,H0=0,io=null;function hD(){return lu?D(lu.section):null}function pD(){return!!hD()?.querySelector(".g-over.show")}function Vse(){io?.classList.remove("on")}function Jse(){if(H0=0,!lu||pD())return;const e=hD()?.querySelector(".g-cadre");e&&(io||(io=document.createElement("button"),io.type="button",io.className="link g-passe",io.textContent="Je passe",io.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Wse()})),io.parentElement!==e&&e.appendChild(io),io.offsetWidth,io.classList.add("on"))}function Wse(){const e=lu;!e||pD()||e.passer()}function Hse(e){f3(),!Gse.has(e.key)&&(lu=e,H0=setTimeout(Jse,zse))}function f3(){H0&&clearTimeout(H0),H0=0,Vse(),io?.remove(),lu=null}const Wp=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Yse(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=mt.vie[0]+(mt.vie[1]-mt.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=mt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(mt.monte[0]+(mt.monte[1]-mt.monte[0])*a),M=mt.frein,x=mt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*mt.flotte*Wp(f*2),C=t/l;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const Xse=mt.effrite+mt.vie[1],Kse={cote:150,haut:140,bas:260};let a1=null;function rx(){a1?.boucle.stop(),a1?.cv.remove(),a1=null}function Zse(){return h1.map(e=>ev(e,1))}function eie(e,t){return mt.effrite*Wp(e+(t-.5)*.25)}function tie(e,t){const n=Wp(e/(t*mt.vert));return{vire:n*n*(3-2*n),installe:Wp(e/mt.installe)}}const nie=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function oie(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function rie(e){if(rx(),oie())return!1;const t=GL(e,Kse);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let T=0;T<i.length;T++)m.push(a[T]*r+i[T]);const{morceaux:g}=qS(s,r,t.ch,m,{forme:"papier",petite:mt.petit*o,grande:mt.grand*o,long:mt.long},Math.random),y=OS(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const T of g)b=Math.max(b,Math.hypot(T.cx/o-h,(T.cy/o-p)*2));const M=_S(g),x=Zse(),A=g.map((T,S)=>{const F=T.cx/o,$=T.cy/o,R=[0,0,0,0,0,0,0].map(()=>Math.random()),I=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:F,y:$,ox:h,oy:p,h:R},m:T,place:M.places[S]??{x:0,y:0},depart:eie(Math.hypot(F-h,($-p)*2)/b,Math.random()),teinte:I,papier:T.pixels.length>=o*o,parti:!1}}),w=Uy(s,r,g,M),C=Uy(s,r,g,M,T=>nie(A[T]?.teinte??"#16160F"));if(!w||!C)return!1;let E=0;const k=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const T of A){const S=Yse(T.p,E-T.depart);if(!S)continue;const F=mt.vie[0]+(mt.vie[1]-mt.vie[0])*T.p.h[2],{vire:$,installe:R}=tie(E-T.depart,F),I=T.m,B=I.x1-I.x0+1,O=I.y1-I.y0+1,U=B/o,J=O/o,j=I.x0/o-T.p.x,Y=I.y0/o-T.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(S.x,S.y),n.rotate(S.rot*R),n.scale(1,1-(1-Math.max(.12,Math.abs(S.bascule)))*R),$<1&&(n.globalAlpha=S.alpha*(1-$),n.drawImage(w,T.place.x,T.place.y,B,O,j,Y,U,J)),!($<=0))if(T.papier){n.globalAlpha=S.alpha*$*(1-$),n.drawImage(C,T.place.x,T.place.y,B,O,j,Y,U,J),n.globalAlpha=S.alpha*$,n.fillStyle=T.teinte;const X=I.long?2:3,ve=I.long?4.5:3,z=U+(X-U)*$,N=J+(ve-J)*$;n.fillRect(-z/2,-N/2,z,N)}else n.globalAlpha=S.alpha*$,n.drawImage(C,T.place.x,T.place.y,B,O,j,Y,U,J)}n.globalAlpha=1},P=Ji({step(){E+=1e3/oo;for(const T of A)T.parti||E<T.depart||(T.parti=!0,y.retirer(T.m));return E<Xse?!0:(rx(),!1)},draw:k});return zL(t,"zconfettis"),k(),a1={boucle:P,cv:t.cv},P.start(),!0}const sie=420,W6=280,iie=50,i2=380,d3=160,Fc=560,mD=180,gD=d3+20+i2,pg=gD+mD,ti=d3+20+i2,sx=sie,aie=380,mg=170,Xu=1900,yD="rgba(22,22,15,0.08)",bD="var(--slow)",xD="var(--bouclier)",gc=new Map,ix=new Map;let ko=null,vD=null;function cie(e,t){for(const n of e)gc.set(n.key,n);vD=t}function ax(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function h3(){D("defiBanner")?.classList.remove("on")}let ii=null,uu=!1,Y0=null,ni=null,p3="0%",Hp="0%",cx=0;function lie(){uu&&a2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),Y0=e.parentElement,!Y0))return;ni=document.createElement("div"),ni.dataset.zspacer="1",ni.style.height=`${o.bottom-n.top}px`,ni.style.width="100%",ni.style.pointerEvents="none",Y0.insertBefore(ni,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=yD};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),cx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";p3=a(s),Hp=a(i),s&&(s.style.height="100%",s.style.background=bD),i&&(i.style.height="100%",i.style.background=xD,i.style.marginLeft="auto"),document.body.append(e,t),ii=e,uu=!0,zt.holdGauges(!0)}function a2(){if(uu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",p3],["tawWipeFill",Hp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??Y0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}ni?.remove()}D("zTimebar")?.remove(),zt.holdGauges(!1),ii=null,uu=!1,Y0=null,ni=null}let bt=null,Hn=null,v0=null,Ll=null;function uie(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(c2(),bt=document.createElement("div"),bt.id="zHud",bt.style.left=`${o.left}px`,bt.style.top=`${o.top}px`,bt.style.width=`${o.width}px`,bt.style.height=`${o.height}px`,Hn=t.cloneNode(!0),Hn.removeAttribute("id"),Hn.removeAttribute("aria-live"),Hn.style.left=`${r.left+r.width/2-o.left}px`,v0=n.cloneNode(!0),v0.removeAttribute("id"),v0.style.left=`${s.left+s.width/2-o.left}px`,bt.append(Hn,v0),document.body.appendChild(bt),document.body.classList.add("zhud"),Ll=e,e.style.visibility="hidden")}let m3=!1,X0=null;function fie(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Hf(){if(!m3||!bt||!Hn)return;const e=parseFloat(bt.style.left)||0,t=parseFloat(bt.style.top)||0,n=e+(parseFloat(bt.style.width)||0)/2,o=Hn.getBoundingClientRect().width,r=ut.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?fie():0,a=s+i+o;Hn.style.left=`${n+a/2-o/2-e}px`,r&&ut.placer(n-a/2+s/2,t)}function die(){if(g3(),!(!bt||!Hn)){if(m3=!0,typeof ResizeObserver=="function"){X0=new ResizeObserver(()=>Hf()),X0.observe(Hn);const e=ut.bloc();e&&X0.observe(e)}Hf()}}function g3(){X0?.disconnect(),X0=null,m3=!1}function hie(){const e=Ll,t=bt;Aie(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${mg}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${mg}ms ease`,t.style.opacity="0"),Ll=null,window.setTimeout(()=>{c2(),e&&(e.style.transition="",e.style.opacity="")},mg)}function c2(){g3(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Ll&&(Ll.style.visibility=""),Ll=null,bt=null,Hn=null,v0=null}function y3(){return ko?gc.get(ko)??null:null}function b3(){const e=y3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function lx(e){if(!ii||!ko||b3())return;const t=y3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(ii.style.transition="top .30s cubic-bezier(.42,0,.18,1)",ii.offsetWidth):ii.style.transition="none",ii.style.top=`${r.top}px`)}function ux(e){if(!bt||!ko||b3())return;const t=y3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(bt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",bt.offsetWidth):bt.style.transition="none",bt.style.top=`${o.top}px`,Hf())}function H6(){lx(!1),ux(!1)}function Y6(e){return e.filter(t=>t==="plein").length}function X6(e,t){se(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function pie(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function mie(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const gie={diamonds(e){if(!Hn)return;const t=Hn;if(t.classList.contains("dia")){const n=Y6(pie(t));X6(t,e),Y6(e)>n&&mie(t),Hf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),X6(t,e),t.style.opacity="1",Hf()},170)},entame(e){ut.entamer(e)},time(e){const t=ii?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||H.miseGardee)&&ut.acquire(),Fie()}};function yie(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function bie(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function xie(){const e=zt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),zt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Fc}ms ${s}`,`top ${Fc}ms ${s}`,`font-size ${Fc}ms ${s}`,`letter-spacing ${Fc}ms ${s}`,`text-indent ${Fc}ms ${s}`,`font-weight ${Fc}ms ${s}`].join(", "),r.style.left=`${bie(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function vie(){const e=D("tawLives");e&&no(".heart",e).forEach((t,n)=>{const o=90+n*iie;t.style.transition=[`transform ${W6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${W6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Mie(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=d3+20+i2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function wie(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=cx>0?cx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${ti}ms ease`,f.style.backgroundColor=yD;n.style.transition=`background-color ${ti}ms ease, width ${ti}ms ${r}`,n.style.backgroundColor=bD,n.style.width=p3,o.style.transition=[`background-color ${ti*.6}ms ease`,`width ${ti}ms ${r}`,`margin-left ${ti}ms ${r}`].join(", "),o.style.backgroundColor=xD,o.style.width=Hp,o.style.marginLeft=`calc(100% - ${Hp})`}function Aie(){const e=D("tawLives");if(e)for(const t of no(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Cie(){const e=D("tawLives");if(e)for(const t of no(".heart",e))t.style.transition=[`transform ${sx}ms cubic-bezier(.42,0,.2,1)`,`opacity ${sx*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function kie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${i2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Lie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${ti}ms ease`,t.style.opacity="1")}}function fu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of no(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(uu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of no(".zmorph-title"))o.remove()}let fx=null;function MD(e="taw"){Yf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),fx=o}function Yf(){fx?.remove(),fx=null}let dx=null;function Eie(e,t,n){if(x3(),!e||!t||!(t.width>0))return;const o=Sie(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),dx=o,n?rie(o):NS(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${aie}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Sie(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of no("[id]",t))n.removeAttribute("id");for(const n of no("button",t))n.remove();return t.className="zover",eq(t),t}function x3(){dx?.remove(),dx=null}function Pie(){a2(),c2(),Yf(),x3(),fu(),document.body.classList.remove("zdefi")}let al=null;const Tie="(orientation: landscape) and (max-height: 500px)";function Die(e){const t=gc.get(e);if(!t)return;if(v3(),bt){die();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;al=document.createElement("div"),al.className="zscore-slot",n.insertAdjacentElement("afterend",al);const o=al,r=ut.origine();window.matchMedia(Tie).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>ut.toEl(o))}function v3(){g3(),al?.remove(),al=null}function Bie(e){if(ix.has(e.key))return;const t=D(e.againButtonId);ix.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function wD(e){const t=gc.get(e),n=ix.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function Rie(e,t=1){const n=gc.get(e),o=vD;if(!n||!o)return;ko=n.key,Bie(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),w3()},r.style.display="none"),zi("defi"),H.begin(n.key,t),Mt.ramasser(n.key,t),H.setPresenter(gie),document.body.classList.add("zdefi"),h3();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),H.setInjecting(!0),o(n.key),H.setInjecting(!1),n.begin(),Hse(n);const l=D(n.section);l&&!ax()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),Die(n.key),requestAnimationFrame(()=>{lx(!0),ux(!0)}),setTimeout(()=>{lx(!1),ux(!1)},430)};if(ax()){i();return}Xf(!0),setTimeout(()=>Xf(!1),pg+480),lie(),MD(),cJ(),yie();const a=xie();vie(),n.key==="parfait"?kie():Mie();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{uie(),s&&(s.style.transition=`opacity ${mD}ms ease`,s.style.opacity="0")},gD),setTimeout(Yf,pg+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(fu,320)):setTimeout(fu,120)},pg)}let K0=0;function M3(){K0&&window.clearTimeout(K0),K0=0}function Fie(){M3(),K0=window.setTimeout(()=>{K0=0,w3()},XI)}function Xf(e){document.body.classList.toggle("zbascule",e)}let Yp=!1,hx=[];function $ie(){for(const e of hx)clearTimeout(e);hx=[],Yp=!1}function w3(){if(M3(),!ko||Yp)return;const e=ko,t=gc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;f3(),t?.stop(),wD(e);const r=H.erreurs,s=H.miseGardee,i=H.end();if(Mt.clore(i&&r===0),H.setPresenter(null),h3(),ax()||!uu){Yf(),K6(e,i,0,r,s),a2(),c2(),fu();return}Yp=!0,Xf(!0),MD(t?.section),Eie(n,o,i),K6(e,i,Xu,r,s),fu(),hie(),hx=[window.setTimeout(()=>{e==="parfait"?Lie():wie()},Xu-ti),window.setTimeout(Cie,Xu-sx),window.setTimeout(()=>Iie(),Xu),window.setTimeout(Yf,Xu+380)]}function K6(e,t,n,o=0,r=t){const s=gc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(L("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-zS):0;a>0?window.setTimeout(()=>ut.evaporate(),a):ut.evaporate()}v3(),ko=null,zt.resumeFromInjection(t,n,o,r)}function Iie(){Yp=!1,Xf(!1),a2(),x3(),fu()}function qie(){$ie(),BV(),rx(),zt.arreterSpectateur(),M3(),Xf(!1),f3(),Pie(),ut.kill(),v3(),ko&&(wD(ko),ko=null),H.end(),Mt.clore(!1),H.setPresenter(null),h3()}let Z6=!1;function _ie(){Z6||(Z6=!0,LN(),window.addEventListener("resize",H6),window.addEventListener("scroll",H6,{passive:!0}),ir(e=>e.key!=="Enter"||!ko||!b3()?!1:(e.preventDefault(),e.stopPropagation(),w3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const l2=[HK,lZ,JZ,iee,Jee,_oe,doe],A3=["home","taw",...l2.map(e=>e.section)],AD={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Oie(){for(const e of A3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function u2(){Uie();for(const e of l2)e.stop();H.injecting?zt.suspend():(zt.stop(),ut.kill())}function CD(e){Oie(),e==="home"?L("home").style.display="":L(e).classList.add("show"),document.title=AD[e]??"Déclic"}function c1(){qie(),u2(),CD("home"),Qse()}let Z0=0;function Uie(){Z0&&window.clearTimeout(Z0),Z0=0,Zo("main").classList.remove("cede")}function Nie(){if(Z0)return;const e=Zo("main");if(H.injecting||document.body.classList.contains("zbascule"))return c1();e.classList.remove("monte"),e.classList.add("cede");const t=gx(e);if(!(t>1))return c1();Z0=window.setTimeout(()=>{c1(),e.classList.add("monte")},t)}function Qie(e){u2();for(const t of A3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),zt.preparer({garderTenue:e})}function jie(e){u2();for(const t of A3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),zt.apercu(e)}function Gie(){zt.stop(),L("taw").classList.remove("show")}function zie(){L("home").style.display="none",document.title=AD.taw??"Déclic"}function Vie(e){const t=l2.find(n=>n.key===e);t&&(u2(),CD(t.section),t.begin())}function Jie(){jse({ouvrirVol:Qie,ouvrirApercu:jie,fermerApercu:Gie,fermerAccueil:zie}),cie(l2,Vie);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Nie);const e=Zo("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let ns=null,gg=null;function Wie(e){if(!NG()||yU())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();Q.origine.x=n.left+t.clientLeft-o.left,Q.origine.y=n.top+t.clientTop-o.top}function Hie(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Yie(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const kD=30,Xie=3;let e8=kD,t8="",n8=null;function Kie(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Xie)}function Zie(e){if(++e8<kD)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...QG(),n,t.width,t.height];if(!Kie(n8,o)||vF())return;e8=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Yie(t.height,n,i);r=Hie(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(n8=o,r!==t8&&(t8=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function yg(){if(ns){Wie(ns.ctx.canvas);const e=f8(),t=e?performance.now():0;WG(ns.ctx,ns.width,ns.height),e?.("lavis",performance.now()-t),bU(),Zie(ns.ctx)}uq()}function eae(){if(gg)return;const e=L("lavisFond");ns=yx(e,(t,n)=>{Q.largeur=t,Q.hauteur=n,yg()}),Q.largeur=ns.width,Q.hauteur=ns.height,Dy(),document.addEventListener("visibilitychange",()=>{document.hidden||Dy()}),gg=Ji({step:PG,draw:yg}),gg.start(),yg()}const tae=8,nae=90;function oae(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=tae&&n<=nae?n:0}function rae(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function o8(e=rae()){document.documentElement.classList.toggle("ampute",oae(e)>0)}let r8=!1;function sae(){r8||(r8=!0,o8(),window.addEventListener("resize",()=>o8()))}function iae(){TD(),zt.install(),VK(),iZ(),GZ(),oee(),Gee(),foe(),$oe(),mk({onLaunch:Rie}),zt.features.relics=!0,_ie(),Goe(),eae(),sae(),Jie(),_re(Jp),c1(),document.documentElement.classList.add("pret"),k7().catch(()=>{})}iae();px(()=>import("./essai-CZnKs8pD.js"),[],import.meta.url).then(e=>e.installEssai());export{M5 as A,C5 as B,Qe as C,cz as D,E$ as E,lz as F,Sl as G,z1 as H,aae as I,Bx as J,kc as K,Ii as L,uc as M,eb as N,Rx as O,BP as P,cae as Q,xae as R,oo as S,gae as T,hae as U,po as V,fae as a,dae as b,C$ as c,L1 as d,H as e,yae as f,wae as g,bae as h,mae as i,se as j,Mj as k,pae as l,lae as m,L$ as n,OC as o,uae as p,l2 as q,vae as r,Mae as s,Wa as t,Jp as u,D as v,u as w,uj as x,Aae as y,w3 as z};
