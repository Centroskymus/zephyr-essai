(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const _R="modulepreload",qR=function(e,t){return new URL(e,t).href},f5={},Xx=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=qR(f,o),f in f5)return;f5[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":_R,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},f0=[];function UR(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function OR(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function Ar(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&OR(i.target)?!1:e(i),priority:n};return f0.push(s),f0.sort((i,a)=>a.priority-i.priority),()=>{const i=f0.indexOf(s);i>=0&&f0.splice(i,1)}}let d5=!1;function NR(){d5||(d5=!0,document.addEventListener("keydown",e=>{for(const t of f0)if(!(t.section!==null&&!UR(t.section))&&t.handler(e)===!0)return},!0))}function cr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function ym(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let Ul=null,L1=null;const hf=new Map;function Kx(e){Ul=e,hf.clear(),L1=e===null?null:cr(ym(`${e}:depart`))}function h5(){return Ul!==null}function ra(e){if(Ul===null)return;const t=hf.get(e)??0;hf.set(e,t+1),L1=cr(ym(`${Ul}:${e}:${t}`))}function E1(e){if(Ul===null)return Math.random;const t=hf.get(e)??0;return hf.set(e,t+1),cr(ym(`${Ul}:${e}:${t}`))}function _e(){return L1?L1():Math.random()}const Y8="zephyr:",X8=new Map;function ku(e){try{return localStorage.getItem(Y8+e)}catch{return X8.get(e)??null}}function Lu(e,t){try{localStorage.setItem(Y8+e,t)}catch{X8.set(e,t)}}function F0(e){const t=ku(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function _2(e,t){const n=Math.max(0,Math.floor(t));return n<=F0(e)?!1:(Lu(`best:${e}`,String(n)),!0)}function K8(e){const t=ku(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function QR(){return K8("reussis")}function jR(e){Lu("reussis",JSON.stringify(e))}function GR(){return ku("reussis")!==null}function zR(){return K8("bandes")}function VR(e){const t=ku(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function JR(e,t){Lu(`vus:${e}`,JSON.stringify(t))}function WR(){const e=ku("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function HR(e){Lu("carnet",JSON.stringify(e))}function YR(){const e=ku("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function p5(e){Lu("jour",JSON.stringify(e))}function XR(e){Lu("modeTube",e)}const Ol=["pixele","memoire","carte","code","compte","parfait","pansophie"];function fd(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const KR=.2,Nt=3;function Z8(e,t){const n=Math.max(0,Nt-Math.max(0,Math.floor(t)));return Math.round(e*n/Nt)}const sa=Nt;function xc(e,t=sa){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function vc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function Ls(e){return e.length>=sa}function Eu(e){return Ls(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Nu=null;const Jg=new Set;function q2(e,t=null){if(de.active)for(const n of Jg)n({signal:e,cible:t})}const Zc=new Map;function m5(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Ol.includes(n)||o-t<1||Zc.set(n,fd(o-t))}GR()?m5(QR(),0):m5(zR(),1);function g5(){jR(Object.fromEntries(Zc))}let U2=!1;const K={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return Zc.get(e)??0},jour(e){U2=e},get duJour(){return U2},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<Nt},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&Nu?.verdict(e),q2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min(Nt,de.erreurs+Math.max(1,Math.floor(n))),Nu?.entame(de.erreurs)),q2(e,t)},ecouter(e){return Jg.add(e),()=>Jg.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!U2&&de.level>(Zc.get(de.game)??0)&&(Zc.set(de.game,de.level),g5()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){Zc.clear(),g5()},setPresenter(e){Nu=e},showDiamonds(e){de.active&&Nu?.diamonds(e)},showTime(e){if(!de.active)return;Nu?.time(e),e<=0&&(de.ecoule=!0);const t=e<=KR;t!==de.chronoBas&&(de.chronoBas=t,q2(t?"chrono-bas":"chrono-repris"))}},eC=["pixele","carte"],ZR=5,Wg=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),Hg=()=>Array.from({length:ZR},Wg),rs=new Map,el=new Map,xa={pixele:[],carte:[]};let ys=null,yi={n:0,nuls:0},ua=null;function Xn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function y5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function eB(e){if(!Array.isArray(e))return Wg();const t=Xn(e[0]);if(t===0)return Wg();const n=Xn(e[2]),o=n>0?y5(e[3]):0;return{joues:t,gagnes:Math.min(t,Xn(e[1])),n,somme:o,meilleur:n>0?Math.min(y5(e[4]),o/n):0}}function tB(){const e=WR(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Ol.includes(i)||!Array.isArray(a))continue;const c=Xn(a[0]);c!==0&&rs.set(i,{ramassees:c,gagnees:Math.min(c,Xn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Ol.includes(i)||!Array.isArray(a))continue;const c=Hg().map((l,f)=>eB(a[f]));c.some(l=>l.joues>0)&&el.set(i,c)}const o=e.vol;Array.isArray(o)&&(ys={duree:Xn(o[0]),score:Xn(o[1]),distance:Xn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Xn(r[0]);yi={n:i,nuls:Math.min(i,Xn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of eC){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");xa[i]=[...new Set(c)].slice(-600)}}tB();function Tc(){HR({reliques:Object.fromEntries([...rs].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...el].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...ys?{vol:[ys.duree,ys.score,ys.distance]}:{},...yi.n>0?{vols:[yi.n,yi.nuls]}:{},reconnus:xa})}const kt={ramasser(e,t=1){const n=rs.get(e)??{ramassees:0,gagnees:0};n.ramassees++,rs.set(e,n);let o=null;if(!K.duJour){const r=el.get(e)??Hg();el.set(e,r),o=r[fd(t)-1]??null,o&&o.joues++}ua={jeu:e,cumul:o},Tc()},clore(e){const t=ua;if(ua=null,!t||!e)return;const n=rs.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),Tc()},mesurer(e,t){const n=ua?.jeu===e?ua.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,Tc())},reconnaitre(e,t){ua?.jeu!==e||xa[e].includes(t)||(xa[e]=[...xa[e],t].slice(-600),Tc())},compte(e){return rs.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(el.get(e)??Hg()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(rs.get(e)?.ramassees??0)>0},noterVol(e){ys={duree:Xn(e.duree),score:Xn(e.score),distance:Xn(e.distance)},yi.n++,ys.score===0&&yi.nuls++,Tc()},get vols(){return{...yi}},get dernierVol(){return ys},get ramassees(){let e=0;for(const t of rs.values())e+=t.ramassees;return e},reconnus(e){return xa[e]},oublier(){rs.clear(),el.clear(),ys=null,yi={n:0,nuls:0};for(const e of eC)xa[e]=[];ua=null,Tc()}};function L(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function mr(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function lo(e,t=document){return Array.from(t.querySelectorAll(e))}function Xa(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function Zx(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ae(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function b5(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function nB(e){return ym(`zephyr:${e}`)}function x5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function O2(e){const t=YR();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:x5(t.meilleur),essais:x5(t.essais)}}let ts=null;const Pi={get actif(){return ts!==null},armer(e=new Date){ts=b5(e)},quitter(){ts=null},commencer(){if(ts===null)return null;const e=O2(ts);return p5({...e,essais:e.essais+1}),nB(ts)},finir(e){if(ts===null)return!1;const t=O2(ts),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(p5({...t,meilleur:n}),!0)},resultat(e=new Date){return O2(ts??b5(e))}},oB=.5;function rB(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*oB));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function sB(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function S1(e,t,n,o=_e){const r=VR(e),s=rB(t,n,h5()?v5(e):r,o);return h5()&&v5(e).push(n(s)),JR(e,sB(r,n(s))),s}const Yg=new Map;function v5(e){let t=Yg.get(e);return t||Yg.set(e,t=[]),t}function iB(){Yg.clear()}const aB=520,cB=460;function ev(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||aB,d=e.clientHeight||cB,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let tC=null;function ole(e){tC=e}function nC(){return tC}const uo=60,tl=1e3/uo,M5=5,lB=600,w5=.01,uB=1e-6;function fB(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function dB(e){const t=fB(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=tl/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<w5*i)return tl/i;const a=r/tl,c=Math.round(a);return c>=2&&Math.abs(a-c)<w5*c?tl*c:r}function ia(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=lB;)s-=r.shift();const h=dB(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/tl+uB);g>M5?(g=M5,o=0):o=Math.max(0,o-g*tl);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function hB(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const Xg=new Set;let A5=!1;function C5(){for(const e of Xg)e()}function tv(e){return Xg.add(e),pB(),()=>Xg.delete(e)}function pB(){A5||(A5=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&C5()}),window.addEventListener("blur",C5))}const Re=7,Bt=4,ye=36,bn=0,Ti=3,oC=.7,pf={largeur:655,hauteur:323,min:.85,max:1.5},Sa={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},nv={reaction:12,allure:.8},Kg={garde:40},ot={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},P1={attente:300,descente:800,lecture:700},ut={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},rC=58,ov=460,xn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},k5={pas:30,devant:40},L5=.35,mB=1.6,gB=6,Qh=70,yB=55,bB=1.4,ih={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},sC=6,En={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},ie={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},rn={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},fa={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ne={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},Zg=5,xB=1500,vB=2400,MB=1e3,wB=1300,AB=1.2,CB=.82,kB=1200,iC=1200,LB=60,EB=60,SB=8,PB=80,wn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},aC=26,T1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],cC={devant:.55,teinte:.87},Xe={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},xt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},lC="500",TB=46,DB=.78,uC="0.022em",H="#16160F",He="#FBFBF9",RB="#0F6435",rv="#962F11",BB="#006467",zi="#9468BF",Vi="#12649A",Su="#008A8E",Ka="#44A766",Za="#BB8D0C",bm=1.9,Zr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},Or={...Zr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Pu="#AF484D",Di={large:.9,encre:.25,opacite:.6},xm={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},E5=14.4,FB=240,$B=2700,ey={jusqua:25,ecart:.15,voisins:2},IB=25,gn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},Dr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},D1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},oo={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},bi={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Te={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},N2={bouffees:3,ecart:6},et={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},zt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},sv=22,eo={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},nt="#9A9A90",iv=360,$0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},_B=1800,qB=2700,Yt={dur:iv,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},tt={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Le={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ht={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},so={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},UB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},OB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},$t={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},Tn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Xt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},It={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},Ln={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},vs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},re={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},bt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},fC={a:360,garde:40},St={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},S5={debut:1.85,echelon:.8,fondu:.3},xe={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:S5,cadre:{debut:S5.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Nl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},Es={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},NB={irregulier:.45,lent:1.6},Ge={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},I0={bouchee:.35,pouls:.012,poulsMax:1.2},Go={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Oe={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Ue={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Jr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},jh={braise:.25,fil:3,grainMin:1.5,grainMax:6},ft={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Jr.reforme*Jr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},_={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,lisere:.22,paroi:{joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:0,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.3,filets:7,morsures:{nombre:3,profondeur:.22,points:16},cristal:[240,248,255],cristalForce:.6,brumeTeinte:[232,238,244]},dn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},QB=42,Ro={evenements:3,pentes:.4,douceur:11,droit:QB,courbe:.5,glisse:0,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},Ao={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},Ji={pas:.16,fond:.08,brille:.08},Uo={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,souffle:18,courbe:12,pas:.12,fuite:.6,eclat:{r:.95,halo:1.2,force:.1},etoile:{r:.7,force:.7}},Ss={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},av={fondu:.4,etiquette:{vient:.25,tenue:1.5,part:.6,pres:6,roule:{de:.4,duree:.5}}},jB={r:{min:.85,max:1.25,courbe:1.5},a:{min:.72,max:1,courbe:1},scint:{lent:1.5,vite:5,min:.08,max:.22}},Ce={rassemble:{de:4.2,en:.7,eparpille:3,portee:.6},fin:8,trace:{pas:6,inegal:.45,hors:1.6},rond:{etoiles:48},change:{de:.15,en:2.4,fond:.35},tour:{morceaux:20,departs:4,mele:1.2},question:{morceaux:10,cadre:12,mele:3},brille:.25,valider:{morceaux:3,cadre:6,mele:2},cartes:{rentrent:1,marques:.67},carte:{de:1.7,en:1.1},balle:{de:4.2,eclat:{avant:.05,haut:.03,apres:.8}},verre:{en:2},trait:.4,fond:.5},Jt={avant:2.2,etoilesAvant:4,envol:.6,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:6,max:480,allume:.2,entre:.4,long:.7,defait:.9,tenue:.35,vol:1.9,r:.6,vif:.55,calme:.4,joints:{etale:1.2,pres:3}},carte:{pose:1.3,etoiles:{pas:5,arrivee:.9,vol:1.2,volMin:.45,vif:.85,r:.9,ciel:80,attend:.4,eparpille:3,portee:.5,rassemble:.7},trait:{de:.95,en:.35},eclat:{de:1.3,haut:1.38,en:2.8,halo:12,rais:14,force:.55}}}},oe={prime:240,parait:1.3,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},depart:{corps:11,ecart:6,garde:5,force:.8},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,bord:.9,bordPris:.95},couleurs:{trait:"#F5F2E8",juste:"#5FC98C",faux:"#E8795A"},eclatFaux:{monte:.12,tient:.12,descend:.4},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},De={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function dd(e,t=_e){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function on(e){return dd(e.slice())}function GB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[_e()*e.length|0]}function zo(e,t){return e+(_e()*(t-e+1)|0)}function io(e,t){return e+_e()*(t-e)}const zB=Math.PI*2,dC=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],R1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function hC(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function pC(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return hC();const o=R1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function mC(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function VB(e){const t=R1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=R1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=dC(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function vm(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Mm(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=dC(r,s);return[i[0]/_.boule,i[1]/_.boule,i[2]/_.boule]}function ty(e,t,n,o=0){mC(pC(t,n),e,e),o%60===0&&VB(e)}function JB(e,t,n){const o=new Float64Array(9);return mC(pC(t,-n),e,o),o}function P5(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const Q2=(()=>{const e=dn.couture.forme,t=1-e,n=[];for(let o=0;o<dn.points;o++){const r=o/dn.points*zB;n.push(R1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function WB(e){return e<.25?0:e<.55?1:2}function HB(e,t){const n=[[],[],[]],o=Q2.length;let r=P5(e,Q2[o-1]);for(let s=0;s<o;s++){const i=P5(e,Q2[s]);i[2]>0&&r[2]>0&&n[WB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function z(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const vl=Jt,ec=vl.depart.etoiles,hd=1/60,gC=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function yC(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function YB(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function cv(e,t){return Math.max(0,Math.ceil((t-vl.avant-e.s0)/(e.v0*hd)-1e-9))}function bC(e){return YB(e,e.pas*hd).s-_.profondeur}function lv(e,t=!1){if(e<0)return{verre:1};const n=e*hd,{verre:o,efface:r}=vl.depart;if(t)return{verre:1-gC((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function uv(e){return Math.round(e.fin*997)+31*e.iVrai}const T5=ec.allume+ec.joints.etale;function _0(e,t){const n=z(12,e,21,t);let o=0;for(let r=0;r<_.paroi.lignes.n;r++){if(r===e)continue;const s=z(12,r,21,t);(s<n||s===n&&r<e)&&o++}return Math.max(T5,T5+ec.entre*(o+(z(12,e,22,t)-.5)*.6))}function XB(e,t,n,o,r=!1){return r?lv(t,!0).verre:e<0?1:1-gC((e*hd-_0(n,o))/ec.defait)}const xC=Math.max(vl.depart.efface.de+vl.depart.efface.en,vl.depart.verre);function KB(e,t){const n=Math.max(0,Math.min(1,(t-e)*_.longueur/_.loin));return ec.allume+ec.joints.etale*(1-n)}function vC(e,t,n,o,r=!1){return r||e<0?"la":n>t?"jamais":e*hd>=KB(n,t)||o<ec.joints.pres?"parti":"la"}function nl(e,t,n,o){if(o<=0||o>=1)return 0;const r=_.morsures,s=n?60:61,i=1+Math.floor(Rr(e,t,s,0)*r.nombre),a=1/i;let c=0;for(let l=0;l<i;l++){const f=a/2*(.6+.4*Rr(e,t,s,3*l+1)),d=a*(l+.5)+(a/2-f)*(2*Rr(e,t,s,3*l+2)-1),h=(o-d)/f;if(h<=-1||h>=1)continue;const p=r.profondeur*(.45+.55*Rr(e,t,s,3*l+3));c=Math.max(c,p*Math.sqrt(1-h*h))}return c}function ZB(e){return e<3?_.morsures.points:e<7?Math.ceil(_.morsures.points/2):1}const D5=2;function Rr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const eF=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],MC=(e,t)=>(e%t+t)%t;function tF(e,t,n,o,r){return n===0?[0,-1,nl(e,t,!0,o)]:n===1?[0,1,nl(e+1,t,!0,1-o)]:n===2?[-1,0,nl(e,t,!1,1-o)]:[1,0,nl(e,MC(t+1,r),!1,o)]}function nF(e,t,n,o){const r=t.length,s=[],i=(a,c)=>{const l=a<0?n:a>0?o:t;return!!l&&l[MC(c,r)]===1};for(let a=0;a<r;a++)t[a]===1&&eF.forEach(([c,l,f,d,h,p],m)=>{if(i(h,a+p))return;const g=b=>a+c+(f-c)*b,y=b=>l+(d-l)*b;for(let b=0;b<D5;b++){const M=(b+Rr(e,a,m+30,b))/D5,[x,A,w]=tF(e,a,m,M,r),C=g(M)+x*w,E=y(M)+A*w,k=a+.5-C,S=.5-E,T=Math.hypot(k,S)||1,P=(Rr(e,a,m+40,b)-.5)*1.1,B=Math.cos(P),F=Math.sin(P),I=(k*B-S*F)/T,$=(k*F+S*B)/T,R=.06+.12*Rr(e,a,m+50,b);s.push(C,E,C+I*R,E+$*R);for(const U of[.4,.7]){const O=C+I*R*U,J=E+$*R*U;for(const W of[-.7,.7]){const Y=Math.cos(W),ee=Math.sin(W);s.push(O,J,O+(I*Y-$*ee)*R*.35,J+(I*ee+$*Y)*R*.35)}}}});return s.length?{cristaux:Float32Array.from(s)}:null}const fv=Math.PI/2,dv=Math.PI/4,wC=e=>Ro.douceur*Math.abs(e)/fv;function oF(e){return e.k==="g"?wC(e.a):e.a>0?Ao.bosseLong:Ao.plongeLong}function AC(e){return(e.a>0?Ao.bosse+Ao.fond:-8)*Math.PI/180}const ah=12;function CC(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*oe.droit/Ro.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=wC(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=oe.relief,a=(t?i.long:oF(s))/ah,c=t?Math.sign(s.a)*i.angle*Math.PI/180:AC(s);for(let l=0;l<ah;l++){const f=c*(Math.sin(Math.PI*(l+1)/ah)-Math.sin(Math.PI*l/ah));n.push({len:a,dth:0,dps:f/a})}}}return n}function rF(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:l,dth:f,dps:d}of CC(e,o)){const h=Math.max(1,Math.ceil(l/t)),p=l/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function hv(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return rF(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function kC(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const sF=()=>[dv,fv];function LC(e){const t=sF();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function EC(e){const t={k:"p",a:e()<Ao.bosses?1:-1};return t.a=AC(t),t}const SC=e=>e()<Ro.pentes?EC(e):LC(e);function iF(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function R5(e,t,n){const o=t?.evenements??Ro.evenements,r=i=>t&&i>0?t.droit:Ro.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(SC(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=EC(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=LC(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!kC(hv(s,.5,!0)))return s}return iF(s),s}const ny=e=>e.k==="g"?`g${Math.round(e.a/dv)}`:e.a>0?"m":"d";function B5(e){return e.v.map(ny).join(",")}const Qu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Gh=(e,t)=>e[Math.floor(t()*e.length)];function j2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function F5(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const $5=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function aF(e,t,n){switch(e){case"miroir":{const o=Qu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>ny(t.v[s])!==ny(t.v[s+1]));if(!o.length)return null;const r=Gh(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(j2(t,Math.floor(n()*t.v.length)),t);case"plus":return F5(t,Math.floor(n()*(t.v.length+1)),SC(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=Qu(t,"g");if(!o.length)return null;const r=t.v[Gh(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?dv:fv),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=Qu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=Qu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())j2(t,r);return t}case"deplacee":{const o=Qu(t,"p");if(!o.length||t.v.length<2)return null;const r=Gh(o,n),s=t.v[r];j2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return F5(t,i,s),t}}}const cF=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function lF(e,t){const n=new Set([B5(e)]),o=[],r=dd([...$5],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Gh($5,t),a=aF(i,cF(e),t);if(!a)continue;const c=B5(a);n.has(c)||kC(hv(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const ch=.05;function uF(e){const t=CC(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/ch)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*ch<=a+f;i++){const p=Math.max(0,i*ch-a);r[i]=c+d*p,s[i]=l+h*p}a+=f,c+=d*f,l+=h*f}for(;i<o;i++)r[i]=c,s[i]=l;return{caps:r,pentes:s,ds:ch,longueur:n}}function PC(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function oy(e,t){return PC(e.caps,e.ds,t)}function B1(e,t){return PC(e.pentes,e.ds,t)}const TC=Math.PI/180,G2=.05;function fF(e,t){return B1(e,t)-Ao.fond*TC}function dF(e,t){const n=_.vitesse,o=Ao.allureFond*n,r=Ao.gravite*Math.sin(Ao.fond*TC)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=Ao.plancher*n,a=Ao.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function hF(e,t,n){const o=t-_.profondeur,r=Math.max(2,Math.ceil(o/G2)+2),s=new Float64Array(r);let i=0,a=_.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+dF(a,fF(e,f+_.profondeur-_.entree))*n);for(;c+1<r&&(c+1)*G2<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:G2,pas:l}}function tc(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const q=1/60,F1=Math.PI*2,Ms=(e,t)=>(e%t+t)%t,wm=(e,t,n)=>Math.max(t,Math.min(n,e)),pF=.02,mF=.05;function gF(e,t){const n=t-Jt.avant;for(let o=_.entree;o<n;o+=pF)if(o+tc(e,o-_.profondeur)*Jt.etoilesAvant>=n)return o-mF;return n}function yF(e=_.vitesse){const t=e/_.longueur;return _.rotation*_.cases/t*_.marge}function I5(e,t=!1,n=0,o=null){const r=o?R5(e,Ro.retenir,o):R5(e),s=lF(r,e).map(p=>p.chemin),i=dd([r,...s],e),a=uF(r),c=_.entree+a.longueur,l=hF(a,c,q);let f=_.sansTrou;for(let p=Math.round(n/q);p>0;p--)f+=tc(l,f-_.sansTrou)*q;const d=gF(l,c),h={avance:0,vitesse:_.vitesse,tour:0,vitesseTour:0,roulis:0,balle:hC(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,eclat:-1,jointsAvant:1/0,sansTrou:f,finDesTrous:d,elan:null,attend:!1,retenue:1,sansTrous:!1};return h.sure=h.sureCible=Math.floor(DC(h)),pd(h),h}function Nr(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function Dc(e,t,n){const o=Nr(e,t);return!!o&&o.trous[Ms(Math.floor(n),_.cases)]===1}function DC(e){return Ms(-Math.PI/2+e.roulis-e.tour,F1)/(F1/_.cases)}function RC(e){return(e.avance+_.profondeur)/_.longueur}function BC(e){return e.avance+_.profondeur-_.entree}function bF(e,t){const n=_.densite,o=wF(n),r=MF(n),s=kF(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<_.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<_.parts.epars+_.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=_5(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max(_.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:_5(e,l)*f});const d=vF(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const xF=.7;function vF(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function MF(e){return(.08+.22*e)*_.epars}function wF(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function AF(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||CF(n))return;const o=_.cases,r=Math.floor(o/2),s=1+_.ecart,i=Math.round(e.sure),a=Ms(i-t+r,o)-r,c=Ms(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function _5(e,t){const n=e.ouvertes[0],o=_.cases,r=Math.floor(o/2),s=n?Ms(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function CF(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function kF(e){return wm(Math.round(1.6-1.2*(e-.5)),0,3)}function LF(e,t){const n=_.cases,o=new Uint8Array(n),r=t*_.longueur;if(e.sansTrous||r<Math.max(_.entree,e.sansTrou)||r>e.fin-Ro.finSansTrou||r+_.longueur>e.finDesTrous)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=tc(e.allure,r-_.profondeur),i=yF(s);e.motifs.length||bF(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<_.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=_.immobile-_.prevenance&&AF(e,l.c);const f=a.motif.type==="epars"?i*xF:i;if(e.sure+=wm(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=Ms(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=_.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[Ms(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=Ms(c+b,n);e.ouvertes.some(x=>x.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=_.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function FC(e,t){const n=Nr(e,t);n&&(n.givre=nF(t,n.trous,Nr(e,t-1)?.trous??null,Nr(e,t+1)?.trous??null))}function pd(e){const t=_.longueur;for(;e.suivante*t<e.avance+_.loin+t;)e.rangees.push(LF(e,e.suivante)),e.suivante++,FC(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+_.proche;)e.rangees.shift(),e.base++}function EF(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),Am(t,e.avance)}function pv(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function Am(e,t){t>e.avance&&(e.avance=t,pd(e))}function SF(e,t=_.roulis){return Math.max(-.5,Math.min(_.roulisMax,e*t))}const Br=1-_.boule,PF=Math.round(Jr.duree/q),TF=e=>{const t=wm(e,0,1);return t*t*(3-2*t)};function DF(e,t){const n=-Math.PI/2+t*q;e.elan={x:Br*Math.cos(n),y:Br*Math.sin(n),vx:t*Br*Math.sin(n),vy:-t*Br*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function ry(e){const t=Jr,n=TF((e.pas*q-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-Br-e.y)*n}}function RF(e,t){const n=Jr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<Br)return;const r=e.x/o,s=e.y/o;e.x=r*Br,e.y=s*Br;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const BF=.03;function FF(e,t){const n=ry(t),o=Math.max(1,Math.round(q/Jr.pas));for(let i=0;i<o;i++)RF(t,q/o);t.pas++;const r=ry(t),s=Math.hypot(r.x,r.y);if(e.roulis=Ms(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,F1)-Math.PI,s>Br-BF){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/q;t.w=Mm(e.vitesse,-i,e.roulis)}t.pas>=PF&&(e.elan=null,e.roulis=0)}function $F(e){if(!e.elan)return Br;const t=ry(e.elan);return Math.hypot(t.x,t.y)}function mv(e){return e.elan?e.elan.w:Mm(e.vitesse,e.vitesseTour,e.roulis)}function IF(e,t){t.pas++,e.avance=Math.max(e.avance,bC(t)),pd(e),e.vitesse=t.v0;const n=1-Math.exp(-q/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*q,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,ty(e.balle,Mm(t.v0,e.vitesseTour,e.roulis),q,e.age),e.sortie=Math.max(-1,t.pas-1-cv(t,e.fin)),e.eclat<0?$C(e):e.eclat++}function $C(e){e.eclat=0,e.jointsAvant=Math.ceil((e.avance+_.loin)/_.longueur)}function _F(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-Jt.avant-_.profondeur;const o=Math.round(t/q);for(let r=0;r<o;r++)n-=tc(e.allure,n)*q;pv(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.eclat=-1,e.jointsAvant=1/0,e.age=Math.max(e.age,Math.round(n/_.vitesse/q)),Am(e,n),e.vitesse=tc(e.allure,e.avance)}function qF(e){if(e.sortie>=0)return;const t=Math.max(e.fin-Jt.avant,e.avance+_.profondeur);e.arret??=yC(t,tc(e.allure,t-_.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,bC(e.arret)),pd(e),e.eclat<0&&(e.jointsAvant=-1/0),e.eclat=Math.max(e.eclat,Math.round(Jt.etoilesAvant/q))}const q5=Math.ceil(_.grace*_.vitesse*Ao.plafond*q/_.longueur)+2;function UF(e,t){for(let n=t-1;n<=t+q5;n++)Nr(e,n)?.trous.fill(0);for(let n=t-2;n<=t+q5+1;n++)FC(e,n)}function U5(e,t){const n=wm(t,-1,1);if(e.age++,e.arret){IF(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?Ss.arret:Ss.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-q/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=tc(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*q,pd(e),e.eclat>=0?e.eclat++:!e.elan&&e.avance+_.profondeur+e.vitesse*Jt.etoilesAvant>=e.fin-Jt.avant&&$C(e),!e.elan&&(e.eclat>=0&&e.eclat*q>=Jt.envol||e.avance+_.profondeur>=e.fin-Jt.avant)){e.arret=yC(e.avance+_.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*_.rotation*F1,i=1-Math.exp(-q/_.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*q,r?(ty(e.balle,r.w,q,e.age),FF(e,r)):(e.roulis+=(SF(e.vitesseTour)-e.roulis)*(1-Math.exp(-q/.15)),ty(e.balle,Mm(e.vitesse,e.vitesseTour,e.roulis),q,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=RC(e),c=Math.floor(a),l=a-c,f=DC(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=_.peur;y++)if(Dc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-q/.12)),e.elan)return;if(e.chute>=0){++e.chute>=_.chute&&(UF(e,c),e.chute=-1,e.grace=_.grace);return}if(e.grace>0||!Dc(e,c,d))return;const m=_.tolerance;h<m&&!Dc(e,c,d-1)||h>1-m&&!Dc(e,c,d+1)||l<m&&!Dc(e,c-1,d)||l>1-m&&!Dc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=_.eclair,e.grace=_.graceImmortel):e.chute=0)}function gv(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:$1(Oe.fils.bleue),rouge:$1(Oe.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function $1(e){return Math.round(e*re.montee/q)}const I1=$1(1)-1;function IC(e){return Math.min(I1,$1(e))}function OF(e){const t=Oe.eclats,n=[];for(let o=0;o<t.n;o++)n.push(IC(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function NF(e,t,n,o,r){const s=Oe.bandeau,i=[],a=c=>{i.push({c,t:IC(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function _C(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const QF=["tn","dl","sv"];function yv(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function _1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-fC.garde*uo}function bv(e){return yv(e)||_1(e)}function jF(e,t){const n=QF.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function GF(e,t=!1){const[n,o]=t?[ih.premierMin,ih.premierMax]:[ih.ecartMin,ih.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function md(e,t,n=_e){ra("evenement");const o=jF(t,n),r=GF(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const gd="(hover: none) and (pointer: coarse)";let z2=null;function Tu(){return z2===null&&(z2=typeof matchMedia=="function"&&matchMedia(gd).matches),z2}function sy(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(pf.max,Math.max(pf.min,n)):1}function qC(e){return Tu()?oC*sy(e,pf.largeur):1}function zF(e,t){return Tu()?oC*sy(e,pf.largeur)*sy(t,pf.hauteur):1}function VF(){return Tu()?wB:MB}function JF(e){return Tu()?1+2*e/Ti:1}const ko=3,xv=4,u=UC();function UC(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:ko,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:kB,motesRejetees:[],ondes:[],braise:null,braiseTimer:xB,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:fC.a*uo,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:gv(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return md(e,null),e}function Cm(){u.birdX=u.width/3,u.birdY=u.height*.5}function WF(){const{width:e,height:t}=u;Object.assign(u,UC()),u.width=e,u.height=t,Cm(),u.currentSpeed=u.targetSpeed=2.4*qC(e)}function V(e,t,n){return e<t?t:e>n?n:e}function q1(e,t,n,o,r,s,i){const a=V(e,o,o+s),c=V(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function iy(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function vv(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ye)/2:e.x}function Mv(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function OC(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function qa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ye;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function Os(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ye,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,bn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-bn]}),s}function yd(e,t){return Os(e,t).map(n=>n.rect)}function NC(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const QC={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function mf(){return u.flightFrames/uo}function jC(e){return u.flightFrames>=QC[e]*uo}const U1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},rle=Math.max(...Object.values(QC),...U1.paliers.map(e=>e.a+U1.montee))*uo;function HF(e){let t=1;for(const n of U1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/U1.montee);t+=(n.vitesse-t)*o}return t}const No=e=>e*Math.PI/180,ay=[[No(-60),0,No(60)],[0,No(120),No(240)],[No(90),No(180),No(270)],[0,No(75),No(165)],[0,No(100),No(195)]],YF=Math.PI*(3-Math.sqrt(5)),XF=7,O5=4;function O1(e){const t=u.fuseTurn++,n=ay[t%ay.length],o=t%XF*YF,r=jC(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%O5===O5-1}}function cy(e){return e.dirs??ay[0]}function KF(e,t){const n=t-e;return Math.abs(n)<$0.seuil?t:e+n*(n<0?$0.entree:$0.sortie)}function N5(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const ZF=1.4;function e$(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-ZF*Math.max(-1,Math.min(1,n)),ouv:Math.min(N5(e%197),N5(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function t$(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const km=.4;function Q5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function n$(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(Zg-2));return bi.premier+(bi.plafond-bi.premier)*t}function j5(e,t,n){const o=n$(n),r=o>=e?bi.montee:bi.retour;return(e+(o-e)*(r<=0?1:Q5(t/r)))*(1-Q5((t-bi.tenue)/bi.effacement))}function o$(){return u.mult!==u.traineeMult?(u.traineeDe=j5(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,j5(u.traineeDe,u.traineeAge,u.traineeMult)}const GC=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),r$=GC(nt),s$=GC(zi);function i$(e){return e<=0?nt:`rgb(${wv(e).join(",")})`}function wv(e){const t=Math.max(0,Math.min(1,e));return r$.map((n,o)=>Math.round(n+((s$[o]??n)-n)*t))}function zC(e,t){return`rgba(${wv(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function VC(e,t){return e*(1+(bi.encre/km-1)*Math.max(0,Math.min(1,t)))}function a$(e=0){return[-11,.75*e]}const c$={haut:[-3,-10],bas:[-3,10]};function Lm(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function l$(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function bd(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=He,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=He,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function u$(e){e.strokeStyle=He,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const JC=800,f$=1.3,d$=8,h$=46,WC=54,HC=36;function G5(e){const t=V(e,0,1);return t*t*(3-2*t)}function V2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function Z(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function p$(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=ne.dur-u.bouT-ne.ondeImplo,t=G5(e/ne.vitIn),n=G5((u.bouT-(ne.endWin-ne.vitOut))/ne.vitOut);return 1+(ne.vit-1)*t*n}function Av(e,t){u.bouChocs.push({an:e,t:0,f:V(t,0,1)}),u.bouChocs.length>d$&&u.bouChocs.shift()}function m$(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=V2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=V2(e,i+l),h=V2(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function q0(e,t,n,o,r,s,i){u.bouParts.length>=JC||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function gf(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);q0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;q0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;q0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function z5(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;q0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function g$(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ne.r*(1+Math.random()*.15);q0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function YC(){return ne.dur-u.bouT}function XC(){const e=YC(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return V(.5+.5*t,0,1)}function Cv(){const e=YC(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ne.penteMin+(ne.penteMax-ne.penteMin)*V(.5+.5*t,0,1)}function y$(){if(u.bouOnde>=0&&u.bouOnde<ne.ondeImplo)return;const e=XC(),t=V((u.bouVit-1)/(ne.vit-1),0,1),n=ne.pluie*f$*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=Cv(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=JC)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function b$(){const e=u.currentSpeed*u.slowMul,t=Cv();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function kv(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=ne.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:ne.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:WC})}}function x$(){return u.bouTroph.filter(e=>!e.lache)}function Lv(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=WC}}function v$(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function M$(){const e=p$();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(g$(),y$()),b$(),v$();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<h$);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>ne.ondeImplo+ne.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>HC&&(u.bouPop=-1)}function w$(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const A$=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Ql=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function Ri(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Ev=e=>Math.max(0,Math.min(1,e)),N1=(e,t)=>(e%t+t)%t,Q1=[228,233,246],C$=[174,185,224],k$=[185,166,204],Ps=375,L$=[.05,.15],ly={retard:30,duree:300},nc={alea:cr(It.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function E$(e){return Ri((e-.3)/.6)}function xd(){return nc.presence*It.charge}function S$(e,t){return e<0?0:e<t.monte?Ri((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function zh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*S$(e.age-o.d,o));return n}function Em(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function V5(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),Em(e)}function P$(e,t){const n=Ps*.27,o=Ps*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const x=e()<.5?-1:1,A=(l?25:45)+e()*(l?40:110);s(h,p,m+x*(.45+e()*.6),l+1,A,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function T$(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:Ps*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=P$(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*It.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return Em(s)}function D$(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:Ps*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return Em(o)}function R$(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*It.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return Em({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:Ps*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function B$(e,t,n,o=!1){const r=nc;r.presence=E$(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<ly.retard+ly.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=Z(),c=i(),l=i(),f=i();if(!o&&c<It.lointains/3600*s){const d=D$(i,t,n);r.eclairs.push(a?V5(d):d)}if(!o&&r.calme>It.ecart&&l<It.eclairs/3600*s*s*1.6){const d=T$(i,t,f<It.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(V5(d));else{r.eclairs.push(d);const h=Math.round(It.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(R$(i,d,t))}}}function F$(){let e=0;for(const t of nc.traits){const n=(t-ly.retard)/60;n>0&&(e+=.6*Ri(n/.8)*(1-Ri((n-1.5)/3.5)))}return It.pluie*(.8*nc.presence+Math.min(1,e))}function $$(){return nc.eclairs.length>0}function I$(e,t){const n=[];if(e<=0)return n;for(const o of nc.eclairs){const r=zh(o)*It.force*e;if(r<.002)continue;const s=o.x+o.dx*t*Ri(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function _$(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Sv=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function q$(e){return 1-Sv.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const ol=3;function U$(e,t,n){const o=cr(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(Ps/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Ev(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=N1(h,r),x=N1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function J2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([U$(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return Ev((l/i-.5)*2.4+.5)}}function O$(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=Ps*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=Ri(a)*Math.min(1,.45+.75*r),l=1-Ri((i-o)/120),f=Ri(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function N$(e){return{corps:J2(e.graine,e.periode,260,5),detail:J2(e.graine+7,e.periode,70,4),bord:J2(e.graine+13,e.periode,340,3)}}let lh=null,J5=!1;function Q$(){if(lh||J5)return lh;const e=[];for(const t of Sv){const n=Math.ceil(Ps*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/ol),r=Math.ceil(n/ol),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return J5=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=N$(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=O$(t,f,h*ol,d*ol),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return lh=e,lh}let Rc=null;function KC(e,t){if(Rc&&Rc.W===e&&Rc.H===t)return Rc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/ol),a.height=Math.ceil(t/ol);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(Rc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},Rc)}function ZC(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function ek(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let W5=[];function j$(e,t,n){const o=Ql(n),r=W5[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),nk(i,t.width,t.height,n),W5[e]={cle:o,toile:s},s):null}let H5=null,ju=null,uh=0;const G$=.5/255;function uy(e,t,n,o,r,s){if(!o.length)return;const i=KC(t,n);if(i){if(H5!==o){H5=o,ju=null,uh=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?k$:C$;uh=Math.min(1,uh+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);ju=ZC(ju,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,Ql(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}ju&&uh*s>=G$&&ek(e,i.c,t,n,ju,s)}}function z$(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),tk(e,t,n,o,r,s,i,a)}function tk(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-N1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function nk(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Ql(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function V$(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=Q$(),l=KC(t,n);if(!c||!l)return;const f=n/Ps,d=-(1-nc.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,C=y.r*f;h=ZC(h,{x0:M-C,y0:w-C,x1:M+C,y1:w+C});const E=p.createRadialGradient(M,w,0,M,w,C);for(let k=0;k<=6;k++)E.addColorStop(k/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-k/6,1.6))})`);p.fillStyle=E,p.fillRect(M-C,w-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),Sv.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=j$(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-N1(A,x);E<t;E+=x)e.drawImage(w,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,tk(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),z$(l.bx,t,n,M.clair,x,M.haut*f,A,d);const C=l.bx;C.globalCompositeOperation="source-in",C.drawImage(l.a,0,0),nk(C,l.b.width,l.b.height,Q1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&ek(e,l.d,t,n,h)}function J$(e){const t=zh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*zh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*zh(e,n=>!!n.premier)+3*t),avance:e.age<0?Ev((e.age+5)/5):1}}const ok=[[9,.05],[4,.13],[1.5,.9]];function rk(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of ok)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Ql(r,0)),d.addColorStop(1,Ql(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let Y5=new WeakMap;function X5(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=ok[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),rk(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function sk(e,t,n,o,r,s,i){const a=Math.min(1,It.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=J$(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?A$(Q1,r,.25):Q1;if(e.save(),e.translate(f.x-(s-f.defile0)*L$[o],0),e.scale(n,n),d.avance<1||!(l>0)){const b=m.y0+(m.y1-m.y0)*d.avance;rk(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=l*n,M=`${Ql(y)}|${b}|${g}`;let x=Y5.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:X5(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:X5(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},Y5.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,C]of[[x.branches,p],[x.tronc,h]])!w||C<.01||(e.globalAlpha=C,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const j1={actif:!1};function ik(){return j1.actif&&u.lives<=1}const Gu=.17,W2=.43,Xs=.83,U0=e=>Math.max(0,Math.min(1,e)),At=e=>{const t=U0(e);return t*t*(3-2*t)},K5=e=>{const t=U0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function W$(e){const t=At(e/Gu),n=U0((e-Gu)/(Xs-Gu)),o=.8*At((e-Gu)/(W2-Gu))+.2*At((e-Xs)/((1-Xs)*.7)),r=1-At((e-Xs)/((1-Xs)*.6)),s=U0((e-W2)/(Xs-W2)),i=U0((e-Xs)/(1-Xs)),c=-.3*t*(1-K5(n*3))+3*Math.PI*K5(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function Pv(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function H$(e,t,n,o,r,s){if(r<=0||r>=1||Z())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*At(r);e.save(),e.strokeStyle=nt,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const j=Dr,Vo=26,nn=Vo,bs=j.detache+j.elan,rl=j.hisse+j.coups*j.coup,Wi=rl+j.pose,ak=Wi+j.formation,gr=ak+j.tient,ck=gr+j.retrait,Ml=ck,va=Ml+j.fane,xi={mue:Wi,mueFin:ak,lache:gr,retraitFin:ck,vol:gr+j.reprise,feuille:va,fin:va+j.feuille},Y$=(()=>{const e=Array.from({length:j.coups},(o,r)=>r===0?.55:r===j.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),be=(e,t)=>e[t];function X$(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function lk(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*j.vaEtVient*n;return{dx:j.balance*Math.sin(r)*o,dy:j.chute*Math.pow(n,1.3),rot:j.incline*Math.cos(r)*o,a:n<.5?1:1-At((n-.5)/.5),u:n}}const K$=e=>At((e-Wi)/j.efface);function Z$(e){return e<gr||e>=xi.vol?0:-3*Math.sin(Math.PI*(e-gr)/j.reprise)}function Z5(e,t,n,o,r,s){return{t:j.detache-1,e:s/j.cadreRef,x0:e,y0:t,large0:n,xBille:V(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(nn),qy:new Float32Array(nn),qxAvant:new Float32Array(nn),qyAvant:new Float32Array(nn),nee:!1,chute:null,glisse:0}}function uk(e,t){const n=j.queue*e,o=j.masse*j.pesanteur*e,r=o/j.raideur,s=t/2-n-j.pointe-o/j.raideurQueue-r;return{L:n,poids:o,bas0:t-j.tenue*e,haut:s}}function eI(e,t,n,o){const{poids:r,bas0:s,haut:i}=uk(e.e,o),a=r/j.raideur,c=C=>{const E=Y$[C];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<j.hisse)return{x:e.xBille,y:s,k:j.raideur,ecrase:0,effort:0};if(t>=rl){const C=t>=Ml?i+j.descend*At((t-Ml)/j.fane):i;return{x:n/3,y:C,k:j.raideur,ecrase:0,effort:0}}const l=Math.min(j.coups-1,Math.floor((t-j.hisse)/j.coup)),f=(t-j.hisse-l*j.coup)/j.coup,d=c(l),h=c(l+1),p=C=>C>0&&C<j.coups?j.cede*e.e:0,m=d.y+p(l),g=j.creux*e.e,y=h.y-j.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=At(f/.2),b=m+g*A,M=d.x,x=j.raideur*.85;else if(f<.74){const C=(f-.2)/.54;w=Math.sin(Math.PI*C),A=1-At(C/.3);const E=At(C);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=j.raideur*1.5}else b=y+(h.y+p(l+1)-y)*At((f-.74)/.26),M=h.x,x=j.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function tI(e,t,n,o){const{L:r,poids:s}=uk(e.e,n),i=t>=j.accroche&&t<gr;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-j.freinCoeur*e.vx,f=o.k*(o.y-e.y)-j.freinCoeur*e.vy;if(i&&t<Wi){const d=e.bx-(e.x-Math.sin(e.rot)*j.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*j.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,j.raideurQueue*(p-r)+j.freinQueue*y):0;l+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/j.masse*.25)*j.freinBalance,e.bvy=(e.bvy+(-(b*g)/j.masse+j.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function nI(e,t){return e<j.arret?t*At((e-bs)/(j.arret-bs)):e<gr?t-7:Math.max(.01,(t-7)*(1-At((e-gr)/j.retrait)))}function oI(e,t,n,o,r,s){if(t<j.accroche||t>=gr)return null;if(t<Wi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*At((t-Wi)/j.formation)]}function rI(e,t,n,o,r,s){if(t<bs)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=j.queue*e.e,d=nI(t,f)/(nn-1),h=oI(e,t,n,o,r,s);for(let p=1;p<nn;p++){const m=(be(i,p)-be(c,p))*.985,g=(be(a,p)-be(l,p))*.985;c[p]=be(i,p),l[p]=be(a,p),i[p]=be(i,p)+m,a[p]=be(a,p)+g+.12}if(t>=j.arret-4&&t<j.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=nn-7;g<nn;g++){const y=(g-(nn-8))/7;i[g]=be(i,g)+V((p-be(i,g))*.05,-3,3)*y,a[g]=be(a,g)+V((m-be(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[nn-1]=h[0],a[nn-1]=h[1];else for(let p=1;p<nn-1;p++)i[p]=be(i,p)+(be(i,p-1)+be(i,p+1)-2*be(i,p))*.3,a[p]=be(a,p)+(be(a,p-1)+be(a,p+1)-2*be(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<nn-1;m++){const g=be(i,m+1)-be(i,m),y=be(a,m+1)-be(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===nn-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=be(i,m)+g*w*M,a[m]=be(a,m)+y*w*M,i[m+1]=be(i,m+1)-g*w*x,a[m+1]=be(a,m+1)-y*w*x}if(!(t<gr))for(let p=1;p<nn;p++){const m=be(i,p)-be(i,p-1),g=be(a,p)-be(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=be(i,p-1)+m/y*d,a[p]=be(a,p-1)+g/y*d)}}function e4(e,t,n){const o=V((t-bs)/(j.arret-bs),0,1),r=n-j.tenue*e.e;return X$([e.x0,e.y0-6*j.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function fk(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===j.accroche&&(e.bx=be(e.qx,nn-1),e.by=be(e.qy,nn-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<bs){const g=At((o-j.detache)/j.elan);e.y=e.y0-6*j.gonfle*g,e.largeur=e.large0*(1+j.gonfle*g)}else if(o<j.arret-6){const[g,y]=e4(e,o,n),[b,M]=e4(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=V(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+j.gonfle);e.largeur=x+(j.largeur-x)*At((o-bs)/(j.arret-bs))}else if(o<va){const g=eI(e,o,t,n);r=g.ecrase,s=g.effort,tI(e,o,n,g),e.largeur=j.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=lk(o-va,j.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=j.masse*j.pesanteur*e.e,c=o>=j.accroche&&o<gr,l=c?V((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=At((o-Ml)/j.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Ml&&o<va&&(e.largeur=j.largeur*(1-.12*f));const d=V((o-j.hisse)/(rl-j.hisse),0,1)*j.coute;if(o<Ml?e.terni=d:o<va?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=j.arret-6&&o<va){const g=-Math.atan2(be(e.qx,4)-be(e.qx,0),Math.max(1,be(e.qy,4)-be(e.qy,0)))*.7;e.vise+=(V(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+j.penche*f;const h=o>=rl?At((o-rl)/(Wi-rl)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/j.largeur;rI(e,o,t,n,e.x-Math.sin(e.rot)*j.pointe*e.sy*p,e.y+Math.cos(e.rot)*j.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=bs&&e.y>=j.largeur*.75&&(e.relais=o)}function sI(e,t,n){return e.t<Wi?[e.vuX,e.vuY]:[t/3,n/2+Z$(e.t)]}const vt=Dr;function fy(e,t,n){return Math.max(t,Math.min(n,e))}function dy(e){const t=fy(e,0,1);return t*t*(3-2*t)}function t4(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const iI=vt.dessous-vt.detache-vt.elan;function H2(e,t,n,o){const r=fy((e-vt.elan)/iI,0,1),s=r*r,i=[0,-6*vt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=t4(i,a,c,l,s),[h,p]=t4(i,a,c,l,Math.max(0,s-.03)),m=fy(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+vt.gonfle+(o-1-vt.gonfle)*dy(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function aI(e,t,n,o){if(e<vt.elan){const m=dy(e/vt.elan),g=1+vt.gonfle*m;return{dx:0,dy:-6*vt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=vt.flanche-vt.detache;if(e<r)return H2(e,t,n,o);const s=H2(r,t,n,o),i=H2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=vt.tombeDernier-vt.detache,l=Math.min(e,c)-r,f=dy(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+vt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=lk(e-c,vt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function cI(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/vt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function lI(e,t){if(Z())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=Z5(u.width-30,-20,vt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+vt.sous-c,bas:i.bottom,porte:vt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=Z5(a-i.left,c-i.top,s.width,t,u.width,u.height))}let Wc=null;function uI(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function dk(e){return e.dernier?aI(e.age,e.cx,e.cy,e.porte):cI(e)}function hk(){const e=u.sauveur,t=e?dk(e):null;if(!e||!t){Wc?.remove(),Wc=null;return}Wc??=uI(),Wc.style.height=`${e.bas}px`;const n=Wc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function fI(){const e=u.sauveur;e&&(e.age++,dk(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||fk(t,u.width,u.height),t.t>xi.feuille&&(t.glisse+=D1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=xi.fin&&(u.porteur=null)),(Wc||u.sauveur)&&hk()}function dI(){u.sauveur=null,u.porteur=null,hk()}const yf=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],n4=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function hI(e){let t=n4[0]?.parts??{};for(const n of n4)e>=n.a&&(t=n.parts);return t}function pI(e,t){const n=yf.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of yf){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function o4(e,t){const n=yf.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of yf){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const Y2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",r4=e=>e==="porte"||e==="serie";function Sm(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function pk(e){return Math.max(0,e-Bt)/2}function mI(e,t){return Math.max(0,e)*Ti*nv.allure+pk(t)}function gI(e,t){return Math.max(0,e-pk(t))/(Ti*nv.allure)}function yI(e){return e==="haut"?"bas":"haut"}function hy(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function bI(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<ot.apres||n)return!1;u.dernierFendu=!0;const o=_e()<.5?"haut":"bas",r=t===1?io(ot.distMin,ot.distMax):io(ot.foncerMin,ot.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function xI(e,t){if(e.x-t.dist<=u.birdX+Bt+ot.gardeFonce)return!1;const n=e.x-t.dist-ot.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ye;if(o.x<e.x&&o.x+r>n)return!1}return!0}function vI(e,t){const n=e.x+(e.w??ye),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-ot.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=gI(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Bt-c*Sm())}return r}function s4(e,t){return t.sens===-1&&!xI(e,t)&&(t.sens=1,t.dist=io(ot.distMin,ot.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,vI(e,t)),t.dist>=ot.reculMin)}function MI(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-hy(t.t/ot.recul))*t.dist}function i4(e){return e.x>u.birdX+Bt+ot.garde}function a4(){return!u.injecting&&u.tnPhase==="none"}function wI(e,t){const n=e.w??ye,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<ot.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:ot.eclatVie})}}function AI(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ye,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=yI(t.cote),t.etat="fini",wI(e,t.cote)}function CI(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ye,r=n.sens===-1?ot.declicFonce:ot.declic;if(t.x+o/2>u.width*r)continue;a4()&&i4(t)&&s4(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<ot.presage)continue;a4()&&i4(t)&&s4(t,n)?AI(t,n,e):n.etat="fini"}else{const o=hy(n.t/ot.recul);n.t=Math.min(ot.recul,n.t+u.slowMul),t.x+=(hy(n.t/ot.recul)-o)*n.dist*(n.sens??1),n.t>=ot.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const py=["dot","square","diamond","bar"];function mk(e,t){const n=py[_e()*py.length|0];if(n==="bar"){const o=io(22,50),r=io(8,16);return _e()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function kI(e=!1){const t=8+Math.min(8,u.progress*.015)+_e()*12,n=22,o=mk(n+_e()*(u.height-2*n),t);SI(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function LI(e,t){const{width:n,height:o}=u,r=Sm();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ye)<=u.birdX-Bt)continue;const y=MI(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+Bt))/r,c=s?Math.max(0,i+(s.w??ye)-(u.birdX-Bt))/r:0,l=a-Math.max(nv.reaction,c),f=s?s.cy??o/2:u.birdY,d=mI(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=V(f,t,o-t);return[m,m]}function my(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function gk(e){return!e.dead&&!e.bouncy&&py.includes(e.t)}function EI(e,t,n){const o=Kg.garde;return n>e.x-o&&t<e.x+(e.w??ye)+o}function SI(e,t){const[n,o,r,s]=qa(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!EI(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Bt,g+y/2+i+Bt])}const c=mf()<ey.jusqua?PI():[];if(!a.length&&!c.length)return;const l=u.height,f=ey.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=my(d,t,l-t,[...a,...h])??my(d,t,l-t,a);p!==null&&(e.y=p)}function PI(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<ey.voisins;t--){const n=u.obs[t];!n||!gk(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function gy(e,t){const[n,o]=LI(e,t),r=_e(),s=u.width,i=u.obs.filter(l=>{if(!gk(l))return!1;const[f,,d]=qa(l);return d>s-Kg.garde&&f<s+ye+Kg.garde}),a=i.map(l=>{const[,f,,d]=qa(l);return[f-e-Bt,d+e+Bt]}),c=my(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=qa(l);if(d<=c-e-Bt||f>=c+e+Bt)continue;const h=c-e-Bt-d,p=c+e+Bt-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function TI(e=null){const t=V(u.currentGap+(_e()-.5)*20,60,180),o=gy(t/2,t/2+8),r={t:"couloir",x:u.width,w:ye,cy:o,gap:t},s=bI(r,e);return u.obs.push(r),s}function DI(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=io(50,100),m=h/2+20,g=f===null?gy(h/2,m+o):V(f+(_e()<.5?-1:1)*io(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:ye,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=FB,u.serieCD=$B;return}let r=130-Math.min(70,u.progress*.05)-_e()*55;r=V(r,40,130);const i=r/2+20,a=gy(r/2,i+o);u.obs.push({t:"gate",x:t,w:ye,cy:a,gap:r,half:i,scored:!1,flash:0})}const yk=2;function bk(){const e=V(xk(40),50,110),t=Math.max(40,e-60);return io(t,e)}function xk(e){return(u.width-(u.birdX+e))/Sm()-yk}function c4(e,t){return Math.max(1,Math.min(io(45,90),vk(e,t)))}function vk(e,t){const n=Sm()+Math.max(0,-t);return(e-(u.birdX+40))/n-yk}function Mk(e){const t=Math.max(1,vk(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function wk(e,t){const n=e+_e()*(u.height-2*e);return t?t.hauteur(n,e):n}function Vh(e="simple",t){const{dirs:o}=O1("bomb");u.obs.push({t:"bomb",x:u.width,y:wk(22,t),life:0,fuse:t?t.meche():bk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Jh(e="simple",t){const{dirs:o}=O1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:wk(30,t),life:0,fuse:t?t.meche():bk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function l4(e=!1){u.obs.push({t:"heart",x:u.width,y:22+_e()*(u.height-44),s:e?E5*gn.taille:E5,...e?{rare:!0,battu:0}:{}})}function RI(){const e=ye+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const X2=.02,BI=.03*gn.part;function FI(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=mf()+IB),mf()<u.coeurApres}function $I(){ra("decor");const e=_e(),t=FI();if(e<X2)return u.lives<ko&&!t?l4():u.lives===ko&&e<BI&&jC("coeurRare")?l4(!0):d4(f4(e/X2));d4(f4(Ak(e,X2,1)))}function Ak(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const u4=3;function f4(e){const t=hI(mf()),n=o4(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return Y2(n)&&u.mursDus.length<u4&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=r4(n)&&!r(n)?n:null,l}const s=l=>Y2(l)&&u.couloirCD>0||r4(l)&&u.porteCD>0||r(l);if(!s(n))return n;Y2(n)?u.mursDus.length<u4&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of yf)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=pI(n,t);return o4(Ak(e,a,c),i)}function d4(e){switch(e){case"flottant":case"retour":return kI(e==="retour");case"porte":case"serie":return DI(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=TI(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return Vh("simple");case"gigogne":return Vh("gigogne");case"muette":return Vh("muette");case"carree":return Jh("simple");case"carreeGigogne":return Jh("gigogne");case"carreeMuette":return Jh("muette")}}function II(e){const{tn:t}=u;if(!t)return;ra("afflux");const n=26,o=n+_e()*(u.height-2*n),r=mk(o,e*io(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(_e()<.5?-1:1)*io(.42,.84),c=Math.atan2(i,s)+a,l=io(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function yy(e){return e.trem!==void 0}function Tv(e,t=Zr){const n=yy(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function Ck(e,t=Zr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Wh(e,t=Za,n=Zr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(nt.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function kk(e,t=Zr,n=Za){for(const o of Tv(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const _I=Math.max(Zr.terniT,Or.terniT);function qI(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<_I&&t.terni++}const UI=[1,1.5,2];let Pm=1;function sle(){return Pm}function ile(e){UI.includes(e)&&(Pm=e)}function Lk(e){return e*Pm}function OI(e){return e/Math.sqrt(Pm)}let Ek=Ge.echos;function NI(){return Ek}function ale(e){Ek=e}const QI={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let by={...QI};function Sk(){return by}function cle(e){by={...by,...e}}const Pk=4,wl=512,xo=96,Tk=1.5,h4=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],jI=7,GI=9.4,Dk=.9,Rk=1.6,p4=Math.PI*2,Tm=NB;function zI(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function VI(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const JI=1+Tm.irregulier*(Dk+Rk),m4=new Map;function WI(e){let t=m4.get(e);if(t)return t;t=new Float32Array(wl*xo);const n=h4.map(([s,i],a)=>({m:s,a:i,p:z(7,e,a,0)*p4,w:(z(7,e,a,1)-.5)*GI})),o=h4.reduce((s,[,i])=>s+i,0),r=Array.from({length:jI},(s,i)=>({th:z(7,e,10+i,0)*p4,l:.12+z(7,e,10+i,1)*.25,u0:z(7,e,10+i,2),ul:.25+z(7,e,10+i,3)*.4}));for(let s=0;s<wl;s++){const i=VI(s/wl*4);for(let a=0;a<xo;a++){const c=a/(xo-1)*Tk;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*xo+a]=1+Tm.irregulier*(Dk*l/o+Rk*f)}}return m4.set(e,t),t}function HI(e,t,n,o){const r=WI(e),s=zI(t,n)/4*wl,i=Math.min(xo-1.001,Math.max(0,o/Tk*(xo-1))),a=Math.floor(s)%wl,c=(a+1)%wl,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*xo+l]+(r[c*xo+l]-r[a*xo+l])*f,p=r[a*xo+l+1]+(r[c*xo+l+1]-r[a*xo+l+1])*f;return h+(p-h)*d}function YI(e,t,n,o){return Math.min(1,Bk(e,t,n,o))**(1/Tm.lent)}function Bk(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(HI(o,e,t,r/n)*n)}function XI(e,t){return Math.min(1,Math.max(0,e)/(JI*t))**(1/Tm.lent)}const KI=32,bf=4,Ye=Math.round(Ge.de/q),ZI=Math.round(Ge.fin/q)-Ye,vi=(()=>{const e=Ge.accelere,t=Math.max(q,e.fin-Ye*q),n=ZI*q,o=Math.LN2/e.doublement,r=c=>Ge.elan.part*-Math.expm1(-c/Ge.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*q);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function Fk(e){const t=Math.min(1,Math.max(0,e));let n=0,o=vi.length-1;for(;o-n>1;){const i=n+o>>1;vi[i]<=t?n=i:o=i}const r=vi[n],s=vi[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function e_(e){const t=e-Ye;if(t<=0)return 0;const n=vi.length-1;if(t>=n)return 1;const o=Math.floor(t);return vi[o]+(vi[o+1]-vi[o])*(t-o)}function $k(e){return Ye+Math.round(Fk(e))}function t_(e){return Ye+Math.floor(Fk(e)-1e-6)}function Qr(){return $k(1)}const Ik=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function _k(e){return Ge.pas*e/375}function qk(e,t,n,o,r){const s=e>0&&e<n?(z(bf,e,t,0)-.5)*Ge.bouge*r:0,i=t>0&&t<o?(z(bf,e,t,1)-.5)*Ge.bouge*r:0;return[e*r+s,t*r+i]}function n_(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const zu=new Map;function Dv(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=zu.get(o);if(r!==void 0)return r;let s=n_(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,Bk(l-n.x,f-n.y,s,Pk))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return zu.size>=4&&zu.delete(zu.keys().next().value),zu.set(o,s),s}function g4(e,t,n){const o=Math.min(1,e/Ge.elan.part),r=Ge.proche*e+(1-Ge.proche)*o*z(bf,t,n,2);return $k(r)}function Rv(e){return St.point.coeur*e/re.ecranRef}function y4(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return YI(g*M,y*M,i,Pk)}function*Uk(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Ge.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=y4(e,t,l,f,c,n,o,r);if(d>=Ge.morceaux){const h=g4(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,g4(y4(e,t,h,p,1,n,o,r),h,p),1)}}}function o_(e){for(;;){const t=e.next();if(t.done)return t.value}}const Vu=new Map,r_=4;function s_(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Vu.get(o);if(r)return r;const s=_k(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Dv(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=qk(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);o_(Uk({ny:a,sx:l,sy:f},i,n,c,Rv(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Vu.size>=r_&&Vu.delete(Vu.keys().next().value),Vu.set(o,h),h}function i_(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function a_(e,t,n,o,r,s=!1){const i=s_(n,o,r),a=i_(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*c_(e,t,n,o,r,s=2e3){const i=_k(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let k=0;k<=a;k++){k&&k%h===0&&(yield);for(let S=0;S<=c;S++){const[T,P]=qk(k,S,a,c,i);f[k*(c+1)+S]=T,d[k*(c+1)+S]=P}}const p=Ye,m=Qr()-p,g=Dv(e,t,n),y=new Int32Array(l),b=new Uint8Array(l);yield*Uk({ny:c,sx:f,sy:d},a,n,g,Rv(t),(k,S,T,P)=>{y[k*c+S]=T,b[k*c+S]=P},Math.max(1,Math.floor(s/(Ge.bloc*c))));const M=new Uint8Array(l),x=Math.min(1,r);let A=p;for(let k=0;k<l;k++){k&&k%s===0&&(yield);const S=Math.floor(k/c),T=k-S*c,P=S*(c+1)+T,B=(S+1)*(c+1)+T,F=(f[P]+f[B]+f[B+1]+f[P+1])/4;(d[P]+d[B]+d[B+1]+d[P+1])/4;const I=y[k];if(b[k]){const $=b[k]===1?x*Ge.envolFin:x;M[k]=z(bf,S,T,3)<$?1:0}T===c-1&&Math.abs(F-e/2)<KI+i&&(A=Math.max(A,I))}const w=new Int32Array(m+2);for(let k=0;k<l;k++)w[y[k]-p+1]++;for(let k=1;k<w.length;k++)w[k]+=w[k-1];const C=w.slice(0,m+1),E=new Uint32Array(l);for(let k=0;k<l;k++)E[C[y[k]-p]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function Ok(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function l_(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function u_(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ye+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function f_(e,t){const n=Math.floor(t/e.ny);return Math.floor(z(bf,n,t-n*e.ny,4)*4294967296)}function d_(e){if(e<Ye)return 0;const t=Math.max(Ge.lisere.min/q,Ge.lisere.part*(Qr()-Ye));return Ik((e-Ye)/t)}function Nk(e){return e<Ye?0:Ik((e-Ye)/(Ge.zephyr/q))}function h_(e,t){return t>=e.basFini}function p_(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;Ok(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const Al=(e,t,n)=>Math.max(t,Math.min(n,e)),Ju=(e,t,n)=>e+(t-e)*n,G1=e=>{const t=Al(e,0,1);return t*t*(3-2*t)},Ns=Math.round(re.montee/q),Qk=Math.round((re.montee+re.effondrement)/q);function m_(e){const t=1-re.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(re.accel*o)-1)/(Math.exp(re.accel)-1)}const b4=(()=>{const t=1-(1-(1-re.douceur))/2;return re.accel/(Math.expm1(re.accel)*t)})(),g_=Math.round(Ge.de/q)*q/re.montee,jk=1.3;function Gk(e,t){const o=jk*(1-t)/((1-g_)*re.montee)*oc/Math.max(1e-6,e);return Al((o-b4)/(1-b4),0,1)}function zk(e,t){return t*e+(1-t)*m_(e)}function y_(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;zk(s,t)<e?n=s:o=s}return(n+o)/2}const oc=re.effondrement+re.entree;function b_(){const e=re.seuil,t=re.ecranRef,n=vd({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/re.rMontee),r=Math.log(e.r*n/re.rMontee)/o,s=re.montee+oc,i=Gk(o,St.point.coeur/re.rMontee),a=Math.min(re.montee+y_(r,i)*oc,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/q);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*q,ajout:c}}const Dt=b_(),es=Math.round((re.montee+oc)/q)+Dt.ajout;function Lt(e){const t=e*q;if(t<=Dt.a)return e;const n=t-Dt.a;if(n>=Dt.horloge)return e-Dt.ajout;const o=Dt.duree/Dt.horloge,r=Math.PI*n/Dt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Dt.a+Dt.duree*i/Math.PI)/q}const Bc={milieu:Dt.milieu,b:Dt.a+Dt.duree};function x_(e){const t=Lt(e)*q-Dt.a;return t>0&&t<Dt.duree?Math.sin(Math.PI*t/Dt.duree)**2:0}const Mc=Math.round((Dt.a+Dt.horloge/2)/q);function Vk(e){const t=Lt(e)*q;return 1-G1((t-(Dt.milieu-re.seuil.eteint))/re.seuil.eteint)}const xy=Math.round(Ge.de/q);function Jk(e){return G1((Lt(e)*q-re.montee)/oc)}function v_(e){const t=Lt(e)*q;if(t<re.montee)return{phase:"montee",part:Math.max(0,t/re.montee)};const n=t-re.montee;if(n<re.effondrement)return{phase:"effondrement",part:n/re.effondrement};const o=n-re.effondrement;return o<re.entree?{phase:"entree",part:o/re.entree}:{phase:"tube",part:0}}function yr(e){const t=Lt(e)*q;return{montee:Al(t/re.montee,0,1),effondrement:Al((t-re.montee)/re.effondrement,0,1),entree:Al((t-re.montee-re.effondrement)/re.entree,0,1)}}function vd(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function M_(e,t,n){const o=yr(e).montee,r=t.h/re.ecranRef,s=re.rMontee*r,i=vd(t,n),a=yr(xy).montee;let c=e>=xy?Ju(St.point.coeur*r,s,((o-a)/(1-a))**jk):0;const l=Al((Lt(e)*q-re.montee)/oc,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*zk(l,Gk(g,St.point.coeur/re.rMontee)))}const f=G1(e_(e))**2,d=Ju(t.x+t.w*re.x,t.x+t.w/2,f),h=Ju(t.y+t.h*re.y,t.y+t.h/2,f),p=Qr()*q,m=G1((Lt(e)*q-p)/Math.max(q,re.montee+oc-p));return{x:Ju(d,n.x,m),y:Ju(h,n.y,m),r:c}}const vy=Oe.cadre,w_=(e,t,n)=>Math.max(t,Math.min(n,e)),fh=(e,t,n)=>e+(t-e)*n,Cl=Ye,Wk=es-Math.round(vy.avance/q),Hk=es-1,A_=1.5;function C_(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=w_(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:fh(d,p,y/g),y0:fh(h,m,y/g),x1:fh(d,p,(y+1)/g),y1:fh(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function k_(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function L_(e,t,n,o){return e.map((r,s)=>{const i=k_(r);return{...r,tb:Math.min(Hk,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:z(5,s,0,1)<Math.min(1,vy.envol*Lk(vy.densite))}})}function E_(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(Hk,Math.max(i.tb,n))}})}function S_(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const aa=(e,t,n)=>Math.max(t,Math.min(n,e)),P_=(e,t,n)=>e+(t-e)*n,an=e=>{const t=aa(e,0,1);return t*t*(3-2*t)};function T_(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const D_=T_(.2,.7,.3,1),Bi=xe.monts,Yn=xe.zephyr,My=Bi.traversee+Bi.descente,Bv=[0,1,2,3].map(e=>Bi.debut+e*Bi.ecart),wy=Yn.naissanceDebut,Ay=wy+Yn.naissanceDuree,Cy=Ay+Yn.voyage,Yk=Cy+Yn.deroule,Du=Yk+Yn.plane,R_=xe.ciel.debut+xe.ciel.duree,Fr=Math.max(Bv[3]+My+Bi.sechage,xe.bandeau.debut+xe.bandeau.echelon+xe.bandeau.fondu,xe.cadre.debut+xe.cadre.fondu,Du+.3,R_+xe.page.lavage+xe.page.retardVrai),B_=aa(xe.reserve.extinction,Du,Fr-.3),Xk={main:Du},F_=Math.round(Fr*60);function z1(e,t){const n=xe.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=aa((e-n.debut)/n.duree,0,1),a=.7*i+.3*an(i);return{y:r+(s-r)*a,e:a}}function $_(e,t){const n=xe.ciel;let o=n.debut,r=n.debut+n.duree;if(z1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;z1(i,t).y<e?o=i:r=i}return r}function Fv(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const V1=Math.PI*2,I_=V1*Fv(5,1,2,3),__=V1*Fv(5,4,5,6);function q_(e,t){return xe.ciel.ondulation*t*(1/3*Math.sin(V1*e/(60*t)+I_)+2/3*Math.sin(V1*e/(220*t)+__))}function Kk(e){return an((e-xe.ciel.debut)/xe.ciel.duree)}function Zk(e){return 1-Kk(e)}function U_(e,t,n,o,r){const s=Bv[e];if(t<s)return null;const i=(t-s-My)/Bi.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=aa((t-s)/My,0,1),l=a*Bi.traversee/Bi.descente,f={D:(a+l)*(1-Math.pow(1-c,1.6)),K:l/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:an(i),seche:!0}}function O_(e,t){return aa((t-Bv[e])/.5,0,1)}function x4(e,t,n,o){const r=$_(t,n)+(o?xe.page.retardVrai:0);return aa((e-r)/xe.page.lavage,0,1)}function ky(e){return 1-an((e-.15)/.4)}const N_=10.5;function Q_(e){if(e>=Fr)return null;const t=B_,n=1-an((e-t)/(.6*(Fr-t))),o=1-an((e-(t+.3*(Fr-t)))/(.7*(Fr-t))),r=xe.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function j_(e,t,n,o,r=1){if(e<wy)return null;const s=Yn.naissanceRayon/N_,i=Q_(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),l={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Yn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-l.x),y=a.y-m+.3*(a.y-l.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<Ay){const p=an((e-wy)/Yn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=an(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Yn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<Cy){const p=an((e-Ay)/Yn.voyage),m=1-p,g=m*m*t.x+2*m*p*l.x+p*p*a.x,y=m*m*t.y+2*m*p*l.y+p*p*a.y;return{...d,x:g,y,echelle:P_(s,1,p),peur:Yn.peur*(1-p),regard:f(g,y)}}if(e<Yk){const p=(e-Cy)/Yn.deroule,m=an(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Yn.souffle*r*Math.sin(Math.PI*aa(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<Du?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function G_(e,t,n){const o=an((e-.6)/.4);if(o<=0)return null;const r=1-an((e-(Fr-.3))/.3),s=xe.reserve,i=e<Du?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=Fr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function z_(e,t,n,o=!1){const r=xe.bandeau;return o?n>=r.debut?1:0:D_((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function eL(e,t=!1){const n=xe.cadre;return t?e>=n.debut?1:0:an((e-n.debut)/n.fondu)}function V_(e){return aa((e-Du)/xe.stick,0,1)}function J_(e){return e<xe.rampe?0:an((e-xe.rampe)/(Fr-xe.rampe))}function W_(e){return 1-an((e-(Fr-xe.pluie))/xe.pluie)}function Qs(e=u){return e.gcPhase!=="none"}function Pa(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function H_(e=u){return e.gcPhase==="montee"&&e.gcT>=xy||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Wr(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function Cr(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*q:0}function Ly(e=u){return e.gcPhase==="retour"&&Cr(e)>=Xk.main}const K2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function xf(e){const t=yr(e),n=Ue.zephyr,o=Math.max(K2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,K2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*K2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function Y_(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return J_(Cr(e));case"effondrement":return 1-yr(e.gcT).effondrement;default:return 0}}function Ts(e=u){return e.gcPhase==="retour"?Kk(Cr(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-Jk(e.gcT)}function X_(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Cl+Oe.relais;case"retour":return eL(Cr(e),t)<1;default:return!0}}function jl(e,t=u){return Pa(t)||Qs(t)&&t.gcPremier.coupe[e]}function K_(e,t=u){const n=t.gcPremier.depart[e];if(!Qs(t)||n<0)return null;const o=(t.gcT-n)*q/Oe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Gl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(He.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Dm(){return Math.min(u.width,u.height)}function sn(){return Dm()*xn.coeur/ov}function Z_(){return Dm()*.174}function $v(){return Dm()*xn.portee/ov}function v4(){return Dm()*xn.rupture/ov}function eq(){return u.currentSpeed*(xn.vit/2.4)}function zl(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=V((e-t.x)/Z_(),0,1);return n+(1-n)*o}function Ds(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function tq(e,t,n){OC(e,t,n)}function tL(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Ey(e,t){const n=e.w??ye,o=yd(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(tL(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function Rs(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function M4(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ye)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*zl(e.x),y=(l-(e.pvy??l))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),Rs(x)}function nq(e,t){const n=e.x+(e.w??ye)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(M4(e,n,(i+a)/2,e.w??ye,a-i,1)),l-c>3&&t.push(M4(e,n,(c+l)/2,e.w??ye,l-c,-1))}function Rm(){const{braise:e}=u;e&&(Or.tremble>0?e.trem=0:nL())}function nL(){const{braise:e}=u;if(!e)return;const t=Or,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Rs({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(Rs({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}kk(e,t,zi),u.braise=null}function oq(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Rs({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function wc(){const{relic:e}=u;e&&(Zr.tremble>0?e.trem=0:oL())}function oL(){const{relic:e}=u;if(!e)return;const t=Zr,n=e.s*.6-bm/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Rs({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(Rs({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}kk(e),u.relic=null}function rq(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!bv(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,wc(),Rm())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/Qh),s=e+sn()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=xn.fond*r*u.slowMul;u.birdX=Math.min(e-Re,u.birdX+a/l*f),u.birdY=V(u.birdY+c/l*f,bn+Re,t-bn-Re);const d=Math.min(1,u.tnWarn/Qh);u.tnScroll=1-(1-L5)*(1-(1-d)*(1-d)),u.tnWarn>=Qh&&(u.tn={x:e+sn()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=eq()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=V(o,-.5,xn.chase)*u.slowMul,n.y=V(n.y,sn(),t-sn()),n.ring+=.05*u.slowMul,n.x<-sn()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/yB)),u.tnScroll=1-(1-L5)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",md(u,"tn"))}function sq(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/$v()),c=Math.max(0,xn.force-xn.fond),l=(xn.fond+c*Math.pow(a,xn.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=V(u.birdX,Re,n-Re),u.birdY=V(u.birdY,bn+Re,o-bn-Re),i<sn()?u.invulnTimer>0||j1.actif?(u.birdX=V(u.birdX-r/i*(sn()+6),Re,n-Re),u.birdY=V(u.birdY-s/i*(sn()+6),bn+Re,o-bn-Re),!1):(e(),!0):!1}function w4(e,t,n){OC(e,t,n)}function iq(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||Wr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=qa(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||Wr(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of yd(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(w4(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&Mk(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(w4(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=qa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function aq(){const{tn:e}=u;if(!e)return;const t=$v()*1.1,n=sn(),o=[];for(const r of u.obs){if(r.dead||Ds(r))continue;const s=e.x-vv(r),i=e.y-Mv(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){A4(r)&&(Ey(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*xn.frag*.06*u.slowMul,(a<v4()||r.fat>=1||A4(r))&&(Ey(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){oq(r,o),r.dead=!0;continue}}}else tq(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<v4()){nq(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function A4(e){const t=e.w??ye;return e.x+t>u.width||e.x<u.birdX+k5.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=k5.pas)}function cq(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(II(sn()),u.tnAffluxT=gB):u.tnAffluxT=0}const dh=()=>{},Ac={onDeath:dh,onLaunch:dh,onRelicCaptured:dh,onStake:dh};function rL(e){Object.assign(Ac,e)}const sL={relics:!1};function O0(e){return`Niveau ${e}`}const iL=[1,1.5,2,2.5,3];function vf(e){return iL[e-1]??1}function Vl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const lq=120,aL=lq+350,uq=600,fq=1e3,dq=aL+uq+fq,hh=new WeakMap;function hq(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function pq(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&hh.set(e,(hh.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=O0(t),o.append(r),o.setAttribute("aria-label",n?`${O0(t)} réussi`:O0(t)),!(e instanceof HTMLElement))return;const s=e,i=hh.get(s)??0,a=()=>hh.get(s)===i&&s.isConnected;hq(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},aL)})}function mq(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function js(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function Cc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=K.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&pq(o,K.active?K.level:null,t)}let Sy=-1,J1=-1,Mf=-1,Py=null,sl=ko;const Ee={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let Lo=null;const rc=()=>D("taw")?.querySelector(".g-head h2")??null;function jr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Ee.chiffres.get(e);if(r?.size){ae(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function gq(){Sy=-1,J1=-1,Mf=-1,Py=null,sl=ko,_v()}function Bm(){const e=Math.floor(u.score);e!==Sy&&(Sy=e,jr("tawScore",e));const t=Math.floor(u.souffle);t!==J1&&(J1=t,jr("tawSouffle",t));const n=u.avale.rougit>0;n!==Py&&(Py=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==Mf&&(Mf=o,Hi())}function Hi(){const e=Math.max(0,u.lives);e>ko&&(sl=xv),js("tawLives",e,sl,sl-ko),Iv(),sl>ko&&e<=ko&&vq()}function Iv(){const e=D("tawLives");if(!e||!Ee.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Ee.coeurs.has(t.length-1-o)))}function cL(){const e=rc();if(!e)return[];if(Lo===null){Lo=e.textContent??"",e.setAttribute("aria-label",Lo),ae(e);for(const t of Lo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Ty(e){switch(e.sorte){case"coeur":Ee.coeurs.add(e.rang),Iv();return;case"lettre":{Ee.lettres.add(e.rang),cL()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Ee.chiffres.get(e.id)??new Set;t.add(e.rang),Ee.chiffres.set(e.id,t);const n=D(e.id);n&&jr(e.id,n.textContent??"");return}case"case":Ee.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Ee.nom=!0,rc()?.classList.add("parti");return}}function lL(){return[...Lo??rc()?.textContent??""].length}function yq(e){switch(e.sorte){case"coeur":return Ee.coeurs.has(e.rang);case"lettre":return Ee.nom||Ee.lettres.has(e.rang);case"chiffre":return Ee.cases.has(e.id)||!!Ee.chiffres.get(e.id)?.has(e.rang);case"case":return Ee.cases.has(e.id);case"nom":return Ee.nom}}function bq(){return Ee.coeurs}function Md(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function wd(e){if(e.sorte==="lettre"){const t=rc();if(!t||e.rang<0)return null;if(Lo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Ee.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function xq(e,t=!0){if(!Ee.coeurs.delete(e)||(Mf=Math.max(0,u.lives),Hi(),!t))return;const n=Md(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function C4(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function uL(){return Ee.coeurs.size>0||Ee.lettres.size>0||Ee.chiffres.size>0||Ee.cases.size>0||Ee.nom}function _v(){if(!uL())return;const e=Ee.coeurs.size>0,t=[...Ee.chiffres.keys()];if(Ee.coeurs.clear(),Ee.lettres.clear(),Ee.chiffres.clear(),e&&Iv(),Lo!==null){const n=rc();n&&(n.textContent=Lo,n.removeAttribute("aria-label")),Lo=null}for(const n of t){const o=D(n);o&&jr(n,o.textContent??"")}for(const n of Ee.cases)C4(D(n));Ee.cases.clear(),Ee.nom&&C4(rc()),Ee.nom=!1}const Z2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let eg=!1;function fL(e){if(e===null){if(!eg)return;eg=!1;for(const s of Z2)D(s)?.style.removeProperty("opacity");const r=rc();r&&Lo!==null&&!uL()&&(r.textContent=Lo,r.removeAttribute("aria-label"),Lo=null);return}eg=!0;const t=cL(),n=t.length+Z2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),Z2.forEach((r,s)=>o(D(r),t.length+s))}function vq(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{sl=ko,Hi()},{once:!0}))}function Mq(){Mf=Math.max(0,u.lives),Hi();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>ko?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function d0(e){J1=e,jr("tawSouffle",e)}function wq(){const e=D("tawSouffle");e&&(Xa(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function Ad(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&Xa(t,"bump"))}function dL(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||Pa(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!jl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!jl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const Aq=60;function Cq(){const e=xd(),t=YS(ou(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e);return{jour:ub(t,XS),gris:ub(t,rV),nuit:t.nuit,teinte:KS(t.nuit)}}let wf=1;function Gs(){return wf}function qv(e,t=1){const n=e.canvas;wf>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-wf)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let k4=-1;function kq(e=document.documentElement){const t=Cq(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*Aq),r=t.nuit>0;if(o===k4&&r===e.classList.contains("nuit"))return;if(k4=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);wf=1;return}const s=ou(Q.heure,{trou:0,defi:Q.etats.defi},0,xd()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),wf=Number((t.teinte*100).toFixed(1))/100}const W1=new Map;function Uv(e,t=Gs()){const n=Math.min(1,cC.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=W1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,W1.set(o,r)),r}function Fm(e,t=Gs()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function Sn(e,t=Gs()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=W1.get(n);return o||(o=`#${Fm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,W1.set(n,o)),o}function Ov(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!jl("bleue")}function Nv(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!jl("rouge")}function H1(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function ph(e,t){return e+Math.random()*(t-e)}function Lq(e){if(e<0||e>=ht.duree)return 0;if(e<ht.montee)return e/ht.montee;const t=(e-ht.montee)/(ht.duree-ht.montee);return 1-t*t*(3-2*t)}function Eq(e){const t=Math.round(ph(ht.vieMin,ht.vieMax)),n=ph(ht.elanMin,ht.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:ph(-.15,.15),vie:t,vieMax:t,r:ph(ht.rMin,ht.rMax),cote:e}}function kl(e){if(e<0)return 0;const t=Math.min(1,e/ht.course);return(1-Math.cos(Math.PI*t))/2}function L4(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ht.course&&(r=-1,o=0)):o>=0&&(o++,n=Lq(o),o>=ht.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ht.tombe)),{presence:n,t:o,pret:t,c:r}}function E4(e,t){if(!(t<0||t>=ht.emission))for(let n=0;n<ht.debit;n++)u.nueeGrains.push(Eq(e))}function Sq(){const e=Tu(),t=L4({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(Ov()||H1(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=L4({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(Nv()||H1(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,E4("bleue",u.nueeBleueT),E4("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ht.frein,s.vy=Math.max(-.35,Math.min(ht.erranceMax,s.vy+(Math.random()-.5)*ht.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const S4=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Pq={bleue:S4(Vi),rouge:S4(Su)};function Ma(e,t=1){const[n,o,r]=Fm(Pq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Dy=tt.coudeTrait,Wu=Dy*.9;function tg(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function P4(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(sc(e,t+(n-t)*i/s,o));return r}function Tq(e,t,n){const o=Qv(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(tg(e,P4(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),Ma(t.cote),Dy),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));tg(e,P4(t,t.sBas,i,o),Ma(t.cote),Dy)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=il(t,i,n),l=il(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?sc(t,t.sBas,o):[a.x,a.y],h=l?sc(t,t.sHaut,o):[f.x,f.y];let p=Ma(t.cote),m=Wu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=Ma(t.cote,1-.75*Math.min(1,g)),m=Wu+(.5-Wu)*Math.min(1,g)}else{const g=bL(t,i,n);g>0&&(p=Ma(t.cote,1-.5*g),m=Wu+(.6-Wu)*g)}tg(e,[d,h],p,m)}}function Dq(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)Tq(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=Ma(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=Ma(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function dt(e,t){return e+Math.random()*(t-e)}const rt={w:tt.ref,bord:0,r:tt.coudeR,cote:tt.coudeCote,rb:tt.coinBas,bas:tt.basLong};function Rq(e){Object.assign(rt,e)}function Cd(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function hL(e=rt){const t=Cd(e);return t.total>0?t.droit/t.total:1}function Bq(e=rt){const t=Cd(e);return t.total>0?(t.droit+t.arc)/t.total:1}function Fq(e,t=rt){const n=Cd(t),o=n.droit+n.arc+n.cote*tt.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function Ua(e,t,n=rt){const o=Cd(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function $q(e,t){return Ua(e,kl(t)).x/rt.w}function Iq(e,t){return Ua(e,kl(t)).y}function $m(e){u.filetGrains.length<tt.max&&u.filetGrains.push(e)}function _q(e,t){const n=$q(e,t),o=Iq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<tt.traineeDebit;s++){const i=Math.round(dt(22,46));$m({cote:e,u:n,y:o+dt(-1,1),vx:r*dt(0,.35),vy:dt(-.25,.45),vie:i,vieMax:i,r:dt(.6,1.5)})}}function qq(e){const t=Ua(e,1),n=t.x/rt.w,o=e==="bleue"?1:-1;for(let r=0;r<tt.bris;r++){const s=Math.round(dt(20,40));$m({cote:e,u:n,y:t.y,vx:o*dt(.2,1.4),vy:dt(-.8,1.4),vie:s,vieMax:s,r:dt(.8,1.8)})}}function Uq(e){if(Nq(e),Math.random()>tt.fumee)return;const t=Math.round(dt(50,95)),n=dt(.01,.49);$m({cote:e,u:e==="bleue"?n:1-n,y:dt(-1,1),vx:dt(-.12,.12),vy:dt(-.22,.22),vie:t,vieMax:t,r:dt(.6,1.7)})}function Oq(e,t){const n=rt.bord+t;return{u:(e==="bleue"?n:rt.w-n)/rt.w,y:rt.r+Math.random()*rt.cote}}function Nq(e){if(rt.cote<=0||Math.random()>tt.fumeeCote)return;const t=Math.random()<.5,n=Oq(e,t?-dt(1,3):dt(1,4)),o=Math.round(dt(50,95)),r=e==="bleue"?1:-1;$m({cote:e,u:n.u,y:n.y,vx:r*(t?-dt(.02,.1):dt(.05,.3)),vy:dt(-.15,.15),vie:o,vieMax:o,r:dt(.6,1.7),pale:t?1:tt.dedans})}function Qq(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,kl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-tt.coudeTombe),r.a===0&&(r.e=0))}function jq(e){if(u.injecting)return null;const t=K_(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function Gq(){const e=Z();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(Qq(n,o,r,jq(n)),e)continue;o>0&&_q(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&qq(n),r&&o<0&&Uq(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/tt.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const T4=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),zq={bleue:T4(Vi),rouge:T4(Su)};function Ta(e,t){const[n,o,r]=Fm(zq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let D4=null,pL=0,fs=null,Y1=!1;function Vq(){if(!fs)return null;const e=fs.y0-fs.oy;return{yF:e,r:rt.r,haut:e+rt.r,bas:e+rt.r+rt.cote,xG:rt.bord-fs.ox,xD:rt.w-rt.bord-fs.ox}}let mh=null;function Jq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;pL=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(fs={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return Rq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(tt.basLong,(t/2-m-f)/2))}),d}function Wq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=Jq(e,t,n);if(e!==D4&&(D4=e,mh=e.getContext("2d"),Y1=!1),!mh)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,Y1=!1),mh.setTransform(r,0,0,r,0,0),{c:mh,w:t,h:n,y0:o}}function R4(e,t,n,o){const r=Ua(t,kl(n)),s=r.x,i=o+r.y,a=kl(n),c=kl(Math.max(0,n-tt.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const b=Ua(t,c+(a-c)*y/l),M=Ua(t,c+(a-c)*(y+1)/l),x=(y+1)/l;e.strokeStyle=Ta(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Hr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,Ta(t,1)),h.addColorStop(.45,Ta(t,.55)),h.addColorStop(1,Ta(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function X1(e){const t=u.coudes[e];return t.a>0&&t.e>hL()}function Hq(){return!X1("bleue")&&!X1("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function B4(e,t,n){const o=u.coudes[t],r=hL();if(!X1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=Bq(),c=Cd(rt),l=(c.droit+c.arc+c.cote*tt.fonduDepuis)/c.total,f=(A,w,C)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/C)),k=[];for(let S=0;S<=E;S++){const T=Ua(t,A+(w-A)*S/E);k.push({x:T.x,y:n+T.y})}return k},d=A=>{e.beginPath(),A.forEach((w,C)=>C===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Hr(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,l),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=tt.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=Ta(t,s),e.lineWidth=tt.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=l)return;const x=f(l,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=l+(i-l)*(A+.5)/(x.length-1),C=1-Fq(w),E=[x[A],x[A+1]];e.strokeStyle=g(o.a*C),e.lineWidth=tt.coudeGomme,d(E),e.stroke(),e.strokeStyle=Ta(t,s*C),e.lineWidth=tt.coudeTrait,d(E),e.stroke()}}function F4(e,t){if(!e)return;const n=X1(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(rt.bord+rt.r-pL).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function $4(){const e=Wq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");F4(s,"bleue"),F4(i,"rouge");const a=Hq()||Pa();if(!(a&&!Y1)&&(t.clearRect(0,0,n,o),Y1=!a,!a)){B4(t,"bleue",r),B4(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*tt.grainAlpha*(c.pale??1);t.fillStyle=Ta(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&R4(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&R4(t,"rouge",u.nueeRougeC,r),fs&&Dq(t,fs.ox,fs.oy),qv(t)}}function Yq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Ry(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[C,E]=kd(M,x,A,w,s,i),k=Math.hypot(C-s,E-i);k<c&&(c=k,a=b)}const[l,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const C=e[A],E=x[x.length-1];if((C[0]!==E[0]||C[1]!==E[1])&&x.push(C),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Im(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function By(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function Af(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function kd(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function ng(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),b=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const Xq=[];function mL(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:Xq}function N0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function Kq(e,t,n){const o=e/2,r=t/2;let s=t*rn.hauteur/2,i=s*rn.rapport;i>e*rn.largeur/2&&(i=e*rn.largeur/2,s=i/rn.rapport);const a=[];for(let p=2;p<=rn.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+rn.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function Zq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function eU(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)l.push(h),f.push(M);else if(p<=0){const x=p/(p-b);l.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);l.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[l,f]}function I4(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const _4=(e,t)=>(e+1048576)*2097152+(t+1048576);function tU(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function nU(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*rn.desordre)*t,i+(y+.5+(n()-.5)*rn.desordre)*t])}const d=rn.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[k,S]of f)y=Math.min(y,Math.floor(k/d)),b=Math.min(b,Math.floor(S/d)),M=Math.max(M,Math.floor(k/d)),x=Math.max(x,Math.floor(S/d));const A=M-y+1,w=x-b+1,C=Array.from({length:A*w},()=>[]);f.forEach(([k,S],T)=>{C[(Math.floor(S/d)-b)*A+Math.floor(k/d)-y].push(T)});const E=[];return f.map((k,S)=>{let T=[[r,i],[s,i],[s,a],[r,a]],P=[-1,-1,-1,-1];const B=Math.floor(k[0]/d),F=Math.floor(k[1]/d);E.length=0;for(let $=-1;$<=1;$++)for(let R=-1;R<=1;R++){const U=B+$-y,O=F+R-b;if(U<0||O<0||U>=A||O>=w)continue;const J=C[O*A+U];for(const W of J){const Y=f[W];W!==S&&Math.abs(Y[0]-k[0])<=d&&Math.abs(Y[1]-k[1])<=d&&E.push(W)}}E.sort(($,R)=>$-R);let I=I4(T,k);for(const $ of E){const R=f[$];if(T.length<3||Math.hypot(R[0]-k[0],R[1]-k[1])<1e-6)continue;const U=R[0]-k[0],O=R[1]-k[1];U*U+O*O>4*I*(1+1e-9)+1e-6||([T,P]=eU(T,P,k,R,$),I=I4(T,k))}return{x:k[0],y:k[1],poly:T,nb:P}})};let p=h();for(let y=0;y<rn.detente;y++)f=p.map((b,M)=>b.poly.length>=3?tU(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let C=-1;C<=1;C++){const E=m.get(_4(M+w,x+C));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(_4(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function oU(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function gL(e,t){return Math.max(rn.passage*e,2*t+1+2*rn.ploieMin)}const yL=e=>e/2-1,gh=3;function q4(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function rU(e,t,n,o,r,s,i,a=rn.voronoi){const c=Kq(e,t,r),l=o==="voronoi"?nU(c,n*a,r):Zq(c,e,t,n),f=l.map(G=>G.poly.length>=3&&c.dedans(G.x,G.y)),d=gL(o==="voronoi"?n*a:n,s),h=(G,N)=>{const X=l[G],te=X.nb[N];return te>=0&&!!f[te]&&oU(X,N)>=d},p=(G,N)=>{const X=l[G].nb[N];return X<0||!f[X]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((G,N)=>{if(!f[N]||m[N]>=0)return;const X=g.length;let te=0;m[N]=X;for(const se=[N];se.length;te++){const pe=se.pop();l[pe].nb.forEach((ve,Ne)=>{h(pe,Ne)&&m[ve]<0&&(m[ve]=X,se.push(ve))})}g.push(te)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],C=0;if(l.forEach((G,N)=>{if(!f[N]||m[N]!==y)return;const X=G.poly.length,te=se=>{const[pe,ve]=G.poly[se],[Ne,ze]=G.poly[(se+1)%X];return p(N,se)&&ve-ze>=Math.abs(Ne-pe)&&ve>ze};for(let se=0;se<X;se++){if(!te(se)||te((se-1+X)%X))continue;let pe=se;for(;te((pe+1)%X)&&(pe+1)%X!==se;)pe=(pe+1)%X;const ve=G.poly[se],Ne=G.poly[(pe+1)%X],ze=ve[1]-Ne[1],ke=yL(n);if(ke<i+2||ze<2*ke+2||Math.abs(Ne[0]-ve[0])>.6*ze)continue;const Cn=Math.min(Math.max(G.y,Ne[1]+ke+1),ve[1]-ke-1),Ie=(ve[0]+Ne[0])/2+Math.abs(Cn-t/2)*3;if(Ie>=A)continue;const Se=ct=>[ve[0]+(Ne[0]-ve[0])*(ve[1]-ct)/ze,ct],en=Se(Cn-ke),tn=Se(Cn+ke),Qt=Math.max(en[0],tn[0])+ke+1;P(G.poly,Qt,en[1],tn[1])&&T(N,se,pe,Math.min(en[0],tn[0])-.5,Cn-ke-gh,Cn+ke+gh)&&(A=Ie,b=N,M=se,x=pe,w=[en,tn],C=Qt)}}),b<0)return null;{const G=l[b],N=G.poly.length;if(x!==M){const X=[];for(let pe=0;pe<N;pe++)(M<=x?pe>M&&pe<=x:pe>M||pe<=x)||X.push(pe);const te=X.map(pe=>G.poly[pe]),se=X.map(pe=>pe===M?-1:G.nb[pe]);M=X.indexOf(M),G.poly=te,G.nb=se}}const E=new Uint8Array(l.length);E[b]=1;for(const G=[b];G.length;){const N=G.pop();l[N].nb.forEach((te,se)=>{h(N,se)&&!E[te]&&(E[te]=1,G.push(te))})}l.forEach((G,N)=>{E[N]||(f[N]=!1)});const k=new Int32Array(l.length).fill(-1),S=[];l.forEach((G,N)=>{f[N]&&(k[N]=S.length,S.push({x:G.x,y:G.y,poly:G.poly,nb:[]}))});function T(G,N,X,te,se,pe){for(let ve=0;ve<l.length;ve++){if(!f[ve]||m[ve]!==y)continue;const Ne=l[ve],ze=Ne.poly.length;for(let ke=0;ke<ze;ke++)if(!h(ve,ke)&&!(ve===G&&(N<=X?ke>=N&&ke<=X:ke>=N||ke<=X))&&q4(Ne.poly[ke],Ne.poly[(ke+1)%ze],te,se,pe))return!1}return!0}function P(G,N,X,te){return[X+s,(X+te)/2,te-s].every(se=>Af(G,N,se)&&iU(G,N,se)>=s)}const B=[];l.forEach((G,N)=>{if(!f[N])return;const X=k[N];S[X].nb=G.nb.map((te,se)=>h(N,se)?k[te]:(te>=0&&f[te]&&te>N&&B.push({base:[G.poly[se],G.poly[(se+1)%G.poly.length]],cases:[X,k[te]]}),-1))});const F=[],I=l[b],$=I.poly[M],R=I.poly[(M+1)%I.poly.length];l.forEach((G,N)=>{f[N]&&G.poly.forEach((X,te)=>{!p(N,te)||N===b&&te===M||F.push({a:X,b:G.poly[(te+1)%G.poly.length],i:k[N],pris:!1})})});const U=(G,N)=>Math.abs(G[0]-N[0])<.01&&Math.abs(G[1]-N[1])<.01,O=[$,R];let J=R,W=[R[0]-$[0],R[1]-$[1]];for(let G=0;G<=F.length&&!U(J,$);G++){let N=null,X=1/0;for(const te of F){if(te.pris||!U(te.a,J))continue;const se=[te.b[0]-te.a[0],te.b[1]-te.a[1]],pe=Math.atan2(W[0]*se[1]-W[1]*se[0],W[0]*se[0]+W[1]*se[1]);pe<X&&(X=pe,N=te)}if(!N)return null;N.pris=!0,O.push(N.b),J=N.b,W=[N.b[0]-N.a[0],N.b[1]-N.a[1]]}if(!U(J,$))return null;O[O.length-1]=$;for(const G of F)G.pris||B.push({base:[G.a,G.b],cases:[G.i,G.i]});const{haut:Y,bas:ee}=Ry(O,w),le=[Y,ee].map(G=>{const[N,X,te]=G,se=Math.hypot(X[0]-N[0],X[1]-N[1])<rn.recolle,[pe,ve]=se?[X,te]:[N,X];return ve&&ve[0]-pe[0]<-.5*Math.abs(ve[1]-pe[1])?null:pe});if(!le[0]||!le[1]||(w=[le[0],le[1]],!P(I.poly,C,w[0][1],w[1][1])))return null;{const G=Math.min(w[0][0],w[1][0])-.5,N=w[0][1]-gh,X=w[1][1]+gh;for(let te=1;te<O.length;te++)if(q4(O[te-1],O[te],G,N,X))return null}return{cases:S,cote:n,entree:k[b],contour:aU(O,r),bouche:w,xEntree:C,fixes:B,grille:null,creusage:{suite:rn.suite,porte:rn.porte}}}function sU(e,t,n,o,r,s){const i=n,a=yL(n);if(a<r+2)return null;const c=gL(n,o),l=Math.min(t*fa.hauteur/2,e*fa.largeur/2),f=Math.max(2,Math.floor(l/i-fa.coeur)),d=R=>(fa.coeur+R-1)*i,h=[1,fa.premier];for(let R=2;R<=f;R++){const U=h[R-1],O=2*Math.PI*(d(R)+i/2)/U,J=2*d(R)*Math.sin(Math.PI/(2*U));h.push(O>fa.dedouble*i&&J>=c?U*2:U)}const p=[0];for(let R=1;R<=f;R++)p.push(p[R-1]+h[R-1]);const m=h[f],g=(R,U)=>{const O=h[R];return p[R]+(U%O+O)%O},y=R=>m/h[R],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=R=>A+(R%m+m)%m*x,C=(R,U)=>{const O=w(U);return[b+R*Math.cos(O),M+R*Math.sin(O)]},E=(R,U)=>[b+R*Math.cos(U),M+R*Math.sin(U)],k=(R,U,O)=>{const J=Math.max(2,Math.ceil((O-U)*x*R/4)),W=w(U),Y=[C(R,U)];for(let ee=1;ee<J;ee++)Y.push(E(R,W+(O-U)*x*ee/J));return Y.push(C(R,O)),Y},S=d(f+1),T=Math.asin(a/S),P=E(S,Math.PI-T),B=E(S,Math.PI+T),F=()=>{const R=Math.max(1,Math.ceil((x/2-T)*S/4)),U=w(0),O=w(1),J=[C(S,0)];for(let W=1;W<R;W++)J.push(E(S,U+(Math.PI-T-U)*W/R));J.push(P,B);for(let W=1;W<R;W++)J.push(E(S,Math.PI+T+(O-Math.PI-T)*W/R));return J.push(C(S,1)),J},I=[];{const R=d(1),U=y(1),O=Array.from({length:fa.premier},(J,W)=>k(R,W*U,(W+1)*U));I.push({x:b,y:M,poly:O.map(J=>J[0]),nb:O.map((J,W)=>g(1,W)),arcs:O,fin:O.flatMap(J=>J.slice(0,-1))})}for(let R=1;R<=f;R++){const U=h[R],O=y(R),J=d(R),W=d(R+1);for(let Y=0;Y<U;Y++){const ee=Y*O,le=ee+O,G=[],N=[],X=[];if(R===f){const Ne=R===f&&Y===0?F():k(W,ee,le);G.push(Ne[0]),N.push(-1),X.push(Ne)}else{const Ne=h[R+1]/U,ze=y(R+1);for(let ke=0;ke<Ne;ke++){const Cn=k(W,ee+ke*ze,ee+(ke+1)*ze);G.push(Cn[0]),N.push(g(R+1,Y*Ne+ke)),X.push(Cn)}}G.push(C(W,le)),N.push(g(R,Y+1)),X.push(null),G.push(C(J,le)),N.push(R===1?0:g(R-1,Math.floor(Y*h[R-1]/U))),X.push(k(J,ee,le).reverse()),G.push(C(J,ee)),N.push(g(R,Y-1)),X.push(null);const te=[];G.forEach((Ne,ze)=>{const ke=X[ze];ke?te.push(...ke.slice(0,-1)):te.push(Ne)});const se=w(ee)+O*x/2,[pe,ve]=E((J+W)/2,se);I.push({x:pe,y:ve,poly:G,nb:N,arcs:X,fin:te})}}const $=[];for(let R=0;R<m;R++){const U=I[g(f,R)].arcs?.[0];$.push({base:U,graine:s(),chute:s(),rebours:!1})}return{cases:I,cote:n,entree:g(f,0),contour:$,bouche:[B,P],xEntree:Math.max(B[0],P[0])+a+1,fixes:[],grille:null}}function iU(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=kd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function aU(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function cU(){const e=Vq();if(e)return e;const t=u.width,n=u.height,o=tt.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-We,xD:t+We}}let K1=0;const Fy=(e,t,n)=>e+(t-e)*n,lU=(e,t,n)=>{const o=V((n-e)/(t-e),0,1);return o*o*(3-2*o)},Ct=(e,t)=>e+Math.random()*(t-e),ge=(e,t)=>e.pts[t],Jl=e=>e.cote==="bleue"?-1:1;function uU(e){const t=V(e,0,1);return V(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function fU(e){let t=Wl(e);const n=zv(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Vv(t,n),o++;return Math.max(1,o)}function Qv(e){if(e.cote==="bleue")return e.bord0+u.dlXG+We;const t=u.dlLab,n=u.width+We;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function sc(e,t,n){if(t<e.arc){const o=-Math.PI/2+Jl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function il(e,t,n){const o=ge(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function dU(e,t){return lU(e.necrose,e.cede,t)}function bL(e,t,n){return t>=Le.jonction||n>=e.cede?0:dU(e,n)*(1-t/Le.jonction*.6)}function hU(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Le.points,c=u.dlFilD,l=Math.round((o<0?Le.cedeBleue:Le.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-Le.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=sc(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=V(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(Ct(Le.boutMin,Le.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ge(f,g-1).coupe=0),p=g-1}}return f}function pU(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=fU(e),u.dlRetrait={bleue:!1,rouge:!1},K1=u.dlS,Z())return;const t=cU();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(hU(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function mU(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function _m(e){u.dlGrains.length<Le.grains&&u.dlGrains.push(e)}function U4(e,t,n){_m({k:"fibre",cote:e.cote,x:t-Jl(e),y:n,vx:-Jl(e)*Ct(15,65)/60,vy:Ct(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function xL(e,t,n,o,r){const s=Math.round(Ct(30,42));_m({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:Ct(.6,1.3)})}function $y(e,t,n,o){_m({k:"cendre",cote:e.cote,x:t,y:n,vx:Ct(o?-30:-18,o?30:18)/60,vy:(Ct(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:Ct(.45,1)})}function gU(e,t,n,o){const r=Math.round(Ct(Le.poussiereTientMin,Le.poussiereTientMax)),s=r+36;_m({k:"cendre",cote:e.cote,x:t,y:n,vx:Ct(-6,6)/60,vy:(Ct(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:Ct(.5,1.1),tient:r,suit:o})}function Iy(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)vL(e,r,s,t);e.cote==="rouge"&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,t));const n=1/(60*Le.sous),o=ge(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ge(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Jl(e):-Jl(e);s.px=s.x-a*Le.fouet*i*n}}function vL(e,t,n,o){if(ge(e,t).chute===1/0){for(let r=t;r<=n;r++)ge(e,r).chute=o;for(let r=t;r<n;r++)ge(e,r).mort=o+Ct(Le.boutVieMin,Le.boutVieMax);t-1===e.iM&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,o))}}function yU(e,t,n){const o=u.height,r=u.dlS,s=Qv(e),i=t.xPente-Sd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*V(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=V((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:Fy(Ld(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Fy(Ed(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,V(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,V(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ge(e,h).s&&vL(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ge(e,e.iM).s,Iy(e,n))}function bU(e,t){for(let s=0;s<=e.fin;s++)ge(e,s).chute=Math.min(ge(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(Ct(3,e.fin-3));ge(e,i).coupe=Math.min(ge(e,i).coupe,t+Math.round(Ct(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ge(e,s).mort=t+Fy(Le.defaitMin,Le.defaitMax,V(i,0,1))*Ct(.85,1)}}function xU(e,t){const n=u.dlS,o=u.dlXG,r=u.width+We,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-Sd(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[Ld,Ed]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function vU(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function MU(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=K1-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+We;for(let f=3;c&&f<=e.fin;f++){const d=ge(e,f);if(d.x<l&&Af(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of xU(t,c))for(let p=3;p<=e.fin;p++){const m=ge(e,p),g=n[p];if(vU([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ge(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ge(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ge(e,f),h=ge(e,f+1);f>=s&&(d.mort=o);const p=f-s<Le.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?gU(e,y+Ct(-1.2,1.2),b+Ct(-1.2,1.2),a):$y(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ge(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=Ct(10,50)/60;xL(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function wU(e,t,n){const o=e.pts.length-1,r=Jl(e),s=1/(60*Le.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<Le.sous;f++){for(let d=0;d<=o;d++){if(il(e,d,t))continue;const h=ge(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Le.bombe:-r*Le.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,C]=h.ph;g+=Le.tord*(Math.sin(7.3*l+A)+.7*Math.sin(12.9*l+w)),y+=Le.tordY*Math.sin(9.1*l+C)}const b=p?Le.amortiChute:Le.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Le.g+y)*i}for(let d=0;d<Le.iterations;d++){if(a){const h=ge(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ge(e,h);if(p.coupe<=t)continue;const m=ge(e,h+1),g=c*(1+.9*bL(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Le.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=ge(e,h);il(e,h,t)?[p.x,p.y]=sc(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(il(e,f,t)||ge(e,f-1).coupe<=t||ge(e,f).coupe<=t)continue;const d=ge(e,f-1),h=ge(e,f),p=ge(e,f+1),m=((d.x+p.x)/2-h.x)*Le.lisse,g=((d.y+p.y)/2-h.y)*Le.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ge(e,f);il(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ge(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function AU(e,t,n){const o=Qv(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*uU(t/Math.max(1,Le.decolle*u.dlFilD)),e.sHaut>=e.long&&Iy(e,t)):n?yU(e,n,t):Iy(e,t),e.lache<0)){const[s,i]=sc(e,e.sHaut,o);if(e.sHaut>0&&U4(e,s,i),e.sBas<e.long){const[a,c]=sc(e,e.sBas,o);U4(e,a,c)}}t>=e.cede&&ge(e,0).chute===1/0&&bU(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(wU(e,t,o),e.cote==="rouge"&&n&&MU(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ge(e,Math.floor(Math.random()*Le.jonction));xL(e,s.x,s.y,Ct(-18,18)/60,Ct(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ge(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ge(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&$y(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)$y(e,c,l,!0)}}function CU(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ge(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function kU(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)AU(r,e,t);u.dlFils=u.dlFils.filter(r=>!CU(r,e));const n=u.dlS-K1;K1=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const qm=6,ML=Math.PI/6,O4=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Hh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function N4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function Q4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function wL(e,t,n,o,r){const s=N4(e,t,n),i=N4(e,t,o),a=Q4(e,t,n),c=Q4(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function jv(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const LU=Math.PI/9;function Z1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=jv(e[a-n],e[a],e[a+n]),s>LU))break}return r}function j4(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=jv(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Hh(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(Z1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(Z1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)l.push(e[f++]);for(l.push(...wL(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)l.push(e[f++]);return l}function G4(e,t,n=qm){const o=Hh(e),r=Hh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,Z1(a,c,-1,l),Z1(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=Hh(a),h=wL(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const z4=()=>!1;function EU(e,t=qm,n=!1,o=ML,r=z4,s=z4){const i=[];for(const a of e){const c=i[i.length-1];(!c||!O4(c,a))&&i.push(a)}if(n){for(;i.length>2&&O4(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return j4([d,...h,d],t,o,r,s)}return i.length<3?i:j4(i,t,o,r,s)}const SU=.12,V4=.14;function J4(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function AL(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function PU(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function TU(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=PU(AL(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-V4,Math.min(V4,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*SU}}}const We=.75,br=e=>{const t=V(e,0,1);return t*t*(3-2*t)};function ic(){return ie.boule+.75}function DU(e){return Math.max(0,(e-2*ic()-1)/2)}function RU(e,t,n){let o=Math.max(5,Math.floor(t*ie.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*ie.largeur,r*ie.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-ie.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+We,xPente:Math.min(l-n,Math.max(n,e*ie.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function W4(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=N0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-ie.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+We,xPente:Math.min(f-n.cote,Math.max(n.cote,e*ie.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const BU=["rectangle","grille","voronoi","rond"];function FU(e,t=_e){const n=BU.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*$U(e,t,n,o,r){if(o==="rond"){const i=sU(e,t,n,ic(),Re,r);if(i)return{plan:W4(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=rU(e,t,n,o,r,ic(),Re);if(a)return{plan:W4(e,t,a),forme:a};yield}const s=RU(e,t,n);return{plan:s,forme:Yq(s)}}let CL=null;function lle(e){CL=e}function Ld(e,t,n){return n>=e.xBouche?null:kL(e,n,t/2-e.demi,e.milieu-e.g)}function Ed(e,t,n){return n>=e.xBouche?null:kL(e,n,t/2+e.demi,e.milieu+e.g)}function Sd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function kL(e,t,n,o){const r=Sd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Ll=e=>1<<e;function Gv(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function H4(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Gv(e,s))e.ouvert[s]&Ll(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function ac(e,t){const n=e.cases[t];return[n.x,n.y]}function IU(e,t){return Gv(e,t).filter(([,n])=>e.ouvert[t]&Ll(n)).length}function _U(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const k=t()<o?f.length-1:Math.floor(t()*f.length),S=f[k],T=Gv(e,S).filter(([F])=>!l[F]);if(!T.length){f.splice(k,1);continue}const[P,B]=T[Math.floor(t()*T.length)];c[S]=c[S]|Ll(B),c[P]=c[P]|Ll(s[P].nb.indexOf(S)),l[P]=1,f.push(P)}const d=H4({cases:s,ouvert:c},i),h=Array.from({length:a},(k,S)=>S).filter(k=>k!==i&&IU({cases:s,ouvert:c},k)===1).sort((k,S)=>d[S]-d[k]),p=h[Math.floor(h.length*r)]??a-1,m=H4({cases:s,ouvert:c},p),g=By(e.contour.map(k=>k.base),e.contour.map(k=>k.rebours)),[y,b,M,x]=N0(g),A={x0:y,y0:b,x1:M,y1:x},w=Ry(g,e.bouche);let C=e.cote;s.forEach((k,S)=>{k.poly.forEach((T,P)=>{if(!(c[S]&Ll(P)))return;const B=k.poly[(P+1)%k.poly.length];C=Math.min(C,Math.hypot(B[0]-T[0],B[1]-T[1]))})});const E={cases:s,cote:e.cote,ploie:DU(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:ng(s.map(k=>N0(k.fin??k.poly)),A,e.cote,0),seauxMurs:ng([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=NU(E,e.fixes,t),E.joints=qU(E.murs,g),e.grille||(E.contour=OU(e.contour,E.joints),E.enroule=Ry(By(E.contour.map(k=>k.base),E.contour.map(k=>k.rebours)),e.bouche)),E.seauxMurs=ng(E.murs.map(k=>N0(k.base)),A,e.cote,2*ic()+E.ploie),E}function qU(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=kd(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function UU(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function LL(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function OU(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function NU(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=ac(e,e.entree),[d,h]=ac(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-l,x-f)<=Math.hypot(A-l,w-f)?b:[...b].reverse(),[k,S]=E[0],[T,P]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(k-d,S-h)<=Math.hypot(T-d,P-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&Ll(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function cc(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+l)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=S=>{const T=Math.pow(Math.sin(Math.PI*S),1.3),P=Math.sin(Math.PI*S+o*.03+t*6);return r*n*T*(.8*x+.2*P)},w=[];if(e.length===2){for(let S=0;S<=s;S++){const T=S/s,P=A(T);w.push([i+f*T+p*P,a+d*T+m*P])}return w}const C=[0];for(let S=1;S<e.length;S++){const[T,P]=e[S-1],[B,F]=e[S];C.push(C[S-1]+Math.hypot(B-T,F-P))}const E=C[C.length-1];let k=1;for(let S=0;S<=s;S++){const T=S/s,P=T*E;for(;k<e.length-1&&C[k]<P;)k++;const[B,F]=e[k-1],[I,$]=e[k],R=Math.hypot(I-B,$-F)||1,U=S===s?1:(P-C[k-1])/R,O=A(T);w.push([B+(I-B)*U-($-F)/R*O,F+($-F)*U+(I-B)/R*O])}return w}function Pd(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(V((e-ie.mouDebut)/(1-ie.mouDebut),0,1),1.2)}function EL(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=V(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function Y4(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=EL(e,t,s,i,a,c);l&&o(l)}}function SL(e){return Math.ceil(Im(e)/4)}function QU(e,t,n,o,r){const s=ic(),i=e.ploie,a=mL(e.seauxMurs,t.x,t.y);for(const c of e.contour)Y4(t,s,cc(c.base,c.graine,n,o,i,SL(c.base)),r);for(const c of a){const l=e.murs[c];Y4(t,s,cc(l.base,l.graine,n,o,i),r)}jU(e,t,s)}function jU(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=kd(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=Af(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function GU(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*ie.elan)*(1-ie.frottement),i.vy=(i.vy+o*ie.elan)*(1-ie.frottement);const a=Math.hypot(i.vx,i.vy);a>ie.vMax&&(i.vx*=ie.vMax/a,i.vy*=ie.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,QU(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+ie.rebond)*d*l,i.vy-=(1+ie.rebond)*d*f)});return i}function Oa(e){return e.cote*.42}function zU(e,t,n){const[o,r]=ac(e,e.sortie);return Math.hypot(t-o,n-r)<Oa(e)}function ep(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>cc(l.base,l.graine,t,n,o,SL(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(LL(e,g[0],g[1])||jv(p[p.length-2],g,m[1])<=ML)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=G4(s[f],s[l]);continue}const[y,b]=G4(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function PL(e,t,n){return By(ep(e,t,n),e.contour.map(o=>o.rebours))}function TL(e,t,n){const o=ie.sortie,r=Oa(e);if(n<o.effaceFin){const[a,c]=ac(e,e.sortie),l=V((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=V((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*br((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=V((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=V((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=V((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Um(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return VU(h)}function VU(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function JU(e,t,n){return t+n>=e.xGoulot}function WU(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return br(Math.min(1,e/ie.paniqueMonte))}return 0}function HU(e){return e.xEntree-ic()+.5}function DL(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Ld(e,t,f+m),y=Ed(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=V(s,d+i,Math.max(d+i,h-i));return[l,p]}function zv(e,t){const n=e/(ie.arriveeMax-ie.freinage/2);return Math.max(.5,t,n)}function Vv(e,t){const n=Math.max(.5,t),o=n*ie.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Td(e){const t=1-u.dlS/Wl(e);return V((t-.45)/.5,0,1)}function RL(e,t){return br((e-.1-.6*t)/.3)}function YU(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,kn=null,wc(),Rm()}let kn=null;function XU(){const e=u.width,t=u.height;if(kn&&(kn.W!==e||kn.H!==t)&&(kn=null),!kn){const n=E1("formeDedale"),o=CL??FU(u.dlForme,n),r=E1("dedale");kn={W:e,H:t,forme:o,rng:r,essais:$U(e,t,BL(ie.cases),o,r),trace:null}}if(!kn.trace){const n=kn.essais.next();return n.done&&(kn.trace=n.value),!1}return!0}function BL(e){return e[Math.min(u.dlCompte,e.length-1)]}function KU(){const e=XU(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<ie.blanc||!e||!kn?.trace)return;const{plan:o,forme:r}=kn.trace;u.dlForme=kn.forme,u.dlPlan=o,u.dlLab=_U(r,kn.rng),kn=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=Wl(o),u.dlXG=-We,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(BL(ie.chrono)*60),u.dlChrono=u.dlChronoMax,pU(o)}function Wl(e){return u.width+We-e.xPente+Sd(e)+10}function Dd(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,mU(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,md(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=rC,u.invulnTimer=90)}function ZU(e){(u.dlBoule>0||eO(u.dlS,zv(Wl(e),u.currentSpeed))<=ie.mue+ie.roulade||JU(e,u.birdX-u.dlS,Re))&&FL()}function eO(e,t){let n=0;for(;e>0&&n<1e4;)e=Vv(e,t),n++;return n}function FL(){const e=u.dlBoule+1/ie.mue;u.dlBoule=e>1-1e-9?1:e}function tO(){return Re+(ic()-Re)*u.dlBoule}function nO(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:Ld(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Ed(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function oO(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*ie.elan)*(1-ie.frottement),c.vy=(c.vy+i*ie.elan)*(1-ie.frottement);const l=Math.hypot(c.vx,c.vy);l>ie.vMax&&(c.vx*=ie.vMax/l,c.vy*=ie.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+ie.rebond)*p*d,c.vy-=(1+ie.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of nO(e,t,n,o,c.x,a)){const w=EL(c,a,b,M,x,A);w&&f(w)}const[h,p]=DL(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function rO(e,t,n,o){const r=u.birdX,s=u.birdY;ZU(e);const i=tO();if(u.dlBoule>0){const a=o>1?1/o:1,c=oO(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=Um(u.dlRot,c.x-r,c.y-s,ie.boule);return}if(o>.001){const a=Ti*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=DL(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function sO(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!bv(u)&&(u.dlTimer--,u.dlTimer<=0&&YU());return}if(u.dlPeurT++,u.dlPhase==="calme"){KU();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){Dd(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=Vv(u.dlS,zv(Wl(o),u.currentSpeed));const i=1-u.dlS/Wl(o);u.dlXG=-We+(HU(o)+We)*i,rO(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/ie.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){FL(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=GU(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,Pd(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=Um(u.dlRot,l.x-a,l.y-c,ie.boule),zU(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*ie.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=ac(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-br((s/ie.porte-.05)/.4),s>=ie.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,lO(r));return}if(u.dlPhase==="teleporte"){uO(r,s);return}iO(s)}function iO(e){const t=Dr;if(e===t.detache&&(ik()||(u.lives--,u.lives>0&&u.coups++),lI(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){Jv(e),e>=t.finPartie&&(u.lives=0,Hi(),Dd(!1),Ac.onDeath());return}e>=t.detache&&!Z()&&u.porteur?aO(e):cO(e)}function aO(e){const t=Dr,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)fk(n,o,r);if(e<t.accroche){Jv(e);return}const[s,i]=sI(n,o,r);e>t.accroche&&(u.dlRot=Um(u.dlRot,s-u.birdX,i-u.birdY,ie.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+ie.boule*3?0:1,e>=xi.mue&&(u.dlBoule=Math.max(0,1-(e-xi.mue)/t.formation)),e>=xi.mueFin&&(u.lookX=0,u.lookY=-1),e>=xi.vol&&Dd(!0)}function cO(e){const t=Dr.repli;if(e<t.remonte){Jv(e);return}u.dlEchelle=1,Cm(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Dd(!0)}function Jv(e){e<=ie.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+ie.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function lO(e){const t=Pd(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...ep(e,t,n).map((r,s)=>J4(r,e.contour[s].chute)),...e.murs.map(r=>J4(cc(r.base,r.graine,t,n,o,10),r.graine))]}function uO(e,t){const n=ie.sortie,o=TL(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+We+.5}:null;for(const a of u.dlDebris)TU(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=Oa(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=V((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=Um(u.dlRot,c-u.birdX,0,ie.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-V(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Dd(!0)}const Om=-1,$L=-2,X4=new WeakMap;function Yi(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function fO(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const yh=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function dO(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=kd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function hO(e,t){const n=t[0],o=t[t.length-1],r=fO(t);for(const a of mL(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(yh(l,n)&&yh(f,o)||yh(l,o)&&yh(f,n))return a}let s=$L,i=.05;return e.contour.forEach((a,c)=>{const l=dO(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function pO(e,t){const n=Im(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function IL(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Yi(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function _L(e,t,n,o){const r=IL(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function qL(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function UL(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function K4(e,t,n){const o=Yi(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const mO=.7;function Z4(e,t,n){const o=Yi(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>mO*Math.abs(i-r)}function Rd(e){const t=X4.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(Im(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?Om:hO(e,Yi(l,b));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=N0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,b=l.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=_L(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:pO(Yi(l,h[1].k),1.5),yc:h[1].y})}),X4.set(e,a),a}function Bd(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-ie.effondre):0}function ew(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return Td(e)>0;case"jeu":case"porte":return!0;case"effondre":return Bd()===0;default:return!1}}function Nm(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return br(Td(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-br(Bd()/(Tn.retombee*60));default:return 0}}function gO(){const e=u.dlLab,t=Nm();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=Rd(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||Af(l,f-n,d)||Af(l,f-n,d-h))}}const bh=0,_y=1,h0=2,El=3,Lr=Tn.gouttes*2,yO=169,tw=1.2,bO=.035;function OL(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const NL=(()=>{const e=OL(53);return Array.from({length:Lr},()=>({l:4+e()*5,v:e()}))})();function xO(){return{lab:null,alea:OL(4321),x:new Float32Array(Lr),y:new Float32Array(Lr),al:new Float32Array(Lr),mode:new Uint8Array(Lr).fill(El),dir:new Int8Array(Lr),cible:new Float32Array(Lr),ici:new Int16Array(Lr),bord:new Int16Array(Lr)}}function QL(e){return Math.min(Lr,Math.round(Tn.gouttes*e.cases.length/yO))}function jL(e,t,n,o){return cc(e.base,e.graine,t,n,o,e.n)}function GL(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=jL(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:qL(h,t)}function zL(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(K4(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Om)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return K4(f,p,d)?{i:l,k:p,passe:!0}:null}function vO(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(Z4(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=zL(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(Z4(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===Om)return{d:b,ligne:Yi(A,x.k)};if(w===$L)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=MO(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const nw=1.5;function MO(e,t){const[n,o]=UL(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-nw){a=d;continue}a=f===h?l:l+(d-l)*(i-nw-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function ow(e){e.lab=null,e.mode.fill(El),e.al.fill(0)}function wO(e){const t=u.dlLab;if(!t){e.lab&&ow(e);return}e.lab!==t&&(ow(e),e.lab=t);const n=Nm(),o=Bd()>0,r=Rd(t),{cases:s}=t,i=QL(t),a=Pd(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>GL(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+NL[p].v*.8)*Tn.chute;if(m===El){if(n<=0||o||e.alea()>bO)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),C=x+w+e.alea()*(A-2*w),E=IL(s[M],C)[0];if(!E)continue;const k=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(k>=0?h(k,C,E.y):E.y)+2,e.mode[p]=bh,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?El:bh;continue}if(m===bh){const M=e.x[p];let x=e.y[p]+y;const A=_L(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=h0;else{const w=r.bords[b]?.[A.k];if(w>=0){const C=h(w,M,A.y)-tw;if(x>=C){x=C;const E=vO(t,r,b,A.k,e.alea);E?(e.mode[p]=_y,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=h0}}else x>=A.y&&(w===Om?e.ici[p]=s[b].nb[A.k]:e.mode[p]=h0)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===_y){const M=e.dir[p],x=e.x[p]+M*Tn.glisse;let A=b,w=e.bord[p],C=!1;for(let E=0;E<32;E++){const[k,S]=UL(Yi(s[A],w));if(M<0?x>=k:x<S)break;const T=zL(t,r,A,w,M);if(!T){C=!0;break}A=T.i,w=T.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,C)e.mode[p]=h0;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,x,qL(Yi(s[A],w),x))-tw);const k=e.cible[p];(M>0?x>=k:x<=k)&&(e.mode[p]=bh)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=El)}}}function AO(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?Td(e):1,s:t?u.dlS:0,tau:Bd(),mol:Pd(),q:u.dlJeuT,reduit:Z()}}const rw=14;function CO(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Im(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function kO(e,t){const n=Rd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:RL(t.f,a.rang);d>.001&&i.push(CO(a.base,d));continue}const c=jL(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=rw*(1-Math.exp(-l/rw));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const VL=5;function LO(e,t,n,o){const r=Rd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:GL(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+Tn.respire*.35*Math.sin(n*.021+i*1.7),p=Tn.brumeHaut*e.cote*h*(1-o/VL),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function EO(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[PL(e,t.mol,t.q)]}const Bn=16,og=8,rg=4;let ss=null;function SO(e,t){if(!ss){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;ss={c:n,x:o}}return(ss.c.width!==e||ss.c.height!==t)&&(ss.c.width=e,ss.c.height=t),ss.x}function Hu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function PO(e,t){const n=u.dlLab,o=u.dlPlan,r=Nm();if(!n||!o||r<=.001)return;const s=Rd(n),i=AO(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?PL(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const F of y?[y]:EO(n,i))Hu(e,[F],m,g),e.fill();e.globalAlpha=1;const b=c>0?br(c/(Tn.retombee*60)):0,M=l?1:1+(Tn.resserre-1)*(1-r),x=Tn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/Tn.flou,C=Math.ceil((h+2*Bn)*w),E=Math.ceil((p+2*Bn)*w),k=SO(C,E);if(!k||!ss)return;k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.globalAlpha=1,k.clearRect(0,0,C,E),k.setTransform(w,0,0,w,(Bn-f)*w,(Bn-d)*w);const S=s.droit||c>0?null:y??n.tour;S&&(k.save(),Hu(k,[S]),k.clip()),k.strokeStyle="#000",k.fillStyle="#000",k.lineCap="butt",k.lineJoin="round";const{couches:T,debout:P}=kO(n,i);for(let F=0;F<og;F++){const I=(F+1)*x/og;k.globalAlpha=.04+.42*(1-F/og),k.lineWidth=I,Hu(k,T,0,I/2),k.stroke()}for(let F=0;F<rg;F++){const I=(F+1)*x*.5/rg;k.globalAlpha=(.06+.5*(1-F/rg))*Tn.debout,k.lineWidth=I,Hu(k,P,-I/2,0),k.stroke()}for(let F=0;F<VL;F++)k.globalAlpha=Tn.brume*.24*(a?r:1),Hu(k,LO(n,i,t.image,F)),k.fill();S&&k.restore();const B=k.createLinearGradient(0,d,0,d+p);t.teintes.forEach((F,I)=>B.addColorStop(I/Math.max(1,t.teintes.length-1),F)),k.globalCompositeOperation="source-in",k.globalAlpha=1,k.fillStyle=B,k.fillRect(f-Bn,d-Bn,h+2*Bn,p+2*Bn),e.globalAlpha=A,e.drawImage(ss.c,0,0,(h+2*Bn)*w,(p+2*Bn)*w,m+f-Bn+i.s,g+d-Bn,h+2*Bn,p+2*Bn),e.globalAlpha=1}function TO(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Bd()>0?1:Nm();if(a<=0)return;const c=QL(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===El||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,b=NL[p].l;e.moveTo(g,y),t.mode[p]===_y?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===h0?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(Tn.encreGouttes*a*d/f),e.stroke())}}const sg=2026,DO=7e3,RO=2200,xh=1500,sw=10,Sl=.4,BO=2,FO=8e6;function $O(e,t,n){return n*Sl+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function IO(e,t,n){const o=e*2*t*(1+2*Sl),r=Math.min(BO,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(FO/o)):r}function*_O(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Sl),i=IO(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=cr(sg),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=De.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const C of[0,-s,s])if(!(C&&(M+C+x<=0||M+C-x>=s)))for(const E of[-r,0,r]){const k=c.createRadialGradient(b+E,M+C,0,b+E,M+C,x);k.addColorStop(0,`rgba(${A},${w})`),k.addColorStop(1,`rgba(${A},0)`),c.fillStyle=k,c.fillRect(b+E-x,M+C-x,2*x,2*x)}},h=b=>$O(b,r,n);for(let b=0;b<6;b++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?De.nebuleuses[0]:De.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?De.lueurs[0]:De.lueurs[1],.07),b%sw===sw-1&&(yield)}for(let b=0;b<DO;b++){const M=l()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?De.etoiles[0]:De.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,x,l()<.94?.8:1.5,l()<.94?.8:1.5),b%xh===xh-1&&(yield)}for(let b=0;b<40;b++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,De.poussiere,.5)}yield;for(let b=0;b<RO;b++){c.fillStyle=`rgba(${De.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),b%xh===xh-1&&(yield)}const p=r*.3,m=n*Sl+n*.22,g=n*.07;qO(c,r,s,{x:p,y:m,r:g},cr(sg+1)),yield,UO(c,p,m,g,i,cr(sg+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*Sl,densite:i}:null}function qO(e,t,n,o,r){const s=De.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?De.etoiles[0]:De.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function UO(e,t,n,o,r,s){const i=De.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=De.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=De.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,C]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,C*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-C)*o,(w-C)*o,2*C*o,2*C*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,C=Math.sqrt(s())*.9,E=Math.cos(w)*C*o,k=Math.sin(w)*C*o,S=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,k,S,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,S*.35),h.beginPath(),h.arc(E,k,S*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,k,S*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const is=De.filantes;function JL(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/is.periode),r=Math.max(0,is.periode-is.duree),s=o*is.periode+z(8,o,0,0)*r,i=(e-s)/is.duree;if(i<0||i>1)return null;const a=z(8,o,1,0)<.5?-1:1,c=.25+z(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=is.course*t,h=a>0?t*(.08+z(8,o,3,0)*.55):t*(.37+z(8,o,3,0)*.55),p=n*(.06+z(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,b=is.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function OO(e,t,n,o,r,s){const i=JL(t,r,s);if(!i||i.eclat<=.01)return;const a=De.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=is.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=is.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const qy=375,NO=(e,t,n)=>e+(t-e)*n,QO=(e,t)=>(e%t+t)%t,tp=4;function WL(){return{debut:Ye,fin:Qr()}}const jO=Array.from({length:tp},WL);function Wv(e){return jO[e]??WL()}function GO(e,t){const{debut:n,fin:o}=Wv(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function zO(e,t){return t>=Wv(e).fin}function HL(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function VO(e,t,n,o,r){return r.vit[e]*(n.d0+HL(o,t))/n.s0}function JO(e,t,n){const o=e.cretes[t],r=QO(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return NO(o[s],o[s+1],r-s)}function WO(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function fo(e){const t=e.y+e.h*_.horizon,n=e.y+e.h*_.bas,o=_.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-_.boule),zb:o}}function Fi(e,t){const n=(t-e.za)/_.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Qm(e,t){const n=_.longueur,o=Math.floor((e+_.proche)/n-1)+1,r=Math.ceil((e+_.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,l=e+_.profondeur,f=BC({avance:e}),d=oy(c,f),h=B1(c,f),p=Math.max(o,Math.min(r,Math.floor(l/n))),m=M=>M*n+n/2-_.entree,g=M=>Ro.courbe*(oy(c,m(M))-d),y=M=>Ro.courbe*(B1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(l-p*n),i[b(p)]=-y(p)*(l-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const l=c*n-e,f=Math.max(_.proche,l),d=Math.min(_.loin,l+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/_.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:l,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function Cf(e,t){const n=BC(e),o=-(oy(e.table,n)/(Math.PI/2)*t.w*Ro.glisse),r=B1(e.table,n)/(Math.PI/4)*t.h*Ro.leve*Ro.glisse,s=Sl*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function jm(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*q:0,r=$F(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*_.boule/s}}function HO(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*q):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Gt=(e,t)=>`rgba(${e.join(",")},${t})`,iw=4,aw=.03,Yu=3,YO=.012,p0=(e,t)=>(e%t+t)%t,Bs=10.5,Hv=.4,YL=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Yv=YL(H),wa=YL(He),XO=Yv.map((e,t)=>Math.round(e+(wa[t]-e)*.42)),KO=Yv.map((e,t)=>Math.round(e+(wa[t]-e)*.21));function Gm(e,t,n,o,r){const s=Z(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-dn.ecrase,1+dn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(H);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,Gt(XO,.85*dn.volume)),l.addColorStop(.45,Gt(KO,.5*dn.volume)),l.addColorStop(1,Gt(Yv,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?JB(r.balle,r.w,q*dn.flou*y):r.balle,M=dn.couture.force*(y?.4:1)/(f>1?1.25:1);HB(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=dn.couture.large*o*[.55,.8,1][A],e.strokeStyle=Gt(wa,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,Gt(_.sombre,0)),l.addColorStop(1,Gt(_.sombre,.85*dn.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,Gt(_.lumiere,.55*dn.verre)),l.addColorStop(1,Gt(_.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,Gt(wa,.35*dn.reflet)),l.addColorStop(1,Gt(wa,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,Gt(wa,.9*dn.reflet)),l.addColorStop(1,Gt(wa,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Hv,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function ZO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=vm(e.roulis),s=RC(e)%1*_.longueur/e.vitesse,i=Math.max(0,1-9*s),a=dn.cahots*t*Math.sin(Math.PI*i),c=dn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function eN(e,t,n){return new DOMMatrix().translateSelf(t.x+p0(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function Uy(e,t,n,o){const r=Z(),s=o?.reprise,i=s?s.verre:lv(t.sortie,r).verre,a=uv(t),c=s?[...s.lignes]:Array.from({length:_.paroi.lignes.n},($,R)=>XB(t.eclat,t.sortie,R,a,r)),l=Math.max(i,...c);if(l<=0)return;const f=i/l,d=c.map($=>$/l),h=d.every($=>$===d[0]),p=t,m=fo(n),{cx:g,cy:y,f:b}=m,M=_.cases,x=_.longueur,A=Math.PI*2/M,w=o?.rogne??n,C=_.paroi,E=C.lignes;e.save(),e.globalAlpha*=l,e.beginPath(),e.rect(w.x,w.y,w.w,w.h),e.clip();const k=($,R,U,O=1)=>g+b*(O*Math.cos($)+U)/R,S=($,R,U,O=1)=>y-b*(O*Math.sin($)+U)/R,T=[],P=Qm(p.avance,p);for(const $ of P){const{k:R,z0:U,z1:O,fondu:J}=$;if(o&&b/O>o.rayonMax)continue;const[W,Y]=Fi($,U),[ee,le]=Fi($,O),G=Nr(p,R),N=Nr(p,R-1),X=Ie=>!!G&&G.trous[p0(Ie,M)]===1,te=Ie=>!!N&&N.trous[p0(Ie,M)]===1,se=Math.pow(Math.max(0,1-U/_.loin),E.fuite)*J;for(const Ie of h?[-1]:d.map((Se,en)=>en)){const Se=d[Math.max(0,Ie)];if(se*Se<=.01)continue;const en=Qt=>{e.beginPath();for(let ct=0;ct<E.n;ct++){if(Ie>=0&&ct!==Ie)continue;const jt=p.tour+(ct+.5)*Math.PI*2/E.n+Qt;X(Math.floor(p0(jt-p.tour,Math.PI*2)/A))||(e.moveTo(k(jt,U,W),S(jt,U,Y)),e.lineTo(k(jt,O,ee),S(jt,O,le)))}},tn=Math.max(E.fine,Math.min(E.epaisse,E.largeur/U));en(0),e.lineWidth=tn,e.strokeStyle=Gt(_.clair,E.force*se*Se),e.stroke(),en(E.filet.ecart),e.lineWidth=Math.max(E.fine*.7,tn*E.filet.largeur),e.strokeStyle=Gt(_.clair,E.filet.force*se*Se),e.stroke()}const pe=R*x-p.avance,ve=(U+O)/2;if(G?.givre&&pe>_.proche&&ve<_.givre){const Ie=Math.min(1,(_.givre-ve)/2)*J*f,Se=1/pe,en=1/(pe+x),tn=($.xb-$.xa)/x,Qt=($.yb-$.ya)/x,ct=$.xa-tn*$.za,jt=$.ya-Qt*$.za,po=(ln,Ou)=>g+b*tn+b*(Math.cos(ln*A+p.tour)+ct)*(Se+(en-Se)*Ou),Uu=(ln,Ou)=>y-b*Qt-b*(Math.sin(ln*A+p.tour)+jt)*(Se+(en-Se)*Ou),{cristaux:mo}=G.givre;e.beginPath();for(let ln=0;ln+3<mo.length;ln+=4)e.moveTo(po(mo[ln],mo[ln+1]),Uu(mo[ln],mo[ln+1])),e.lineTo(po(mo[ln+2],mo[ln+3]),Uu(mo[ln+2],mo[ln+3]));if(e.lineWidth=.8,e.strokeStyle=Gt(_.cristal,_.cristalForce*Ie),e.stroke(),ve>.5){const[ln,Ou]=Fi($,ve);for(let sh=0;sh<M;sh++)X(sh)&&T.push([R,sh,ve,ln,Ou])}}const Ne=p0(R,C.joint)===0&&(s?s.joint(R):vC(p.eclat,p.jointsAvant,R,$.za,r)==="la"),ze=ZB(U),ke=Ie=>{e.beginPath();for(let Se=0;Se<M;Se++){const en=Se*A+p.tour;if(!Ie&&X(Se)!==X(Se-1)){const Qt=X(Se)?-1:1;for(let ct=0;ct<=ze;ct++){const jt=U+(O-U)*ct/ze,po=en+Qt*nl(R,Se,!1,(jt-pe)/x)*A,Uu=W+(ee-W)*ct/ze,mo=Y+(le-Y)*ct/ze;ct===0?e.moveTo(k(po,jt,Uu),S(po,jt,mo)):e.lineTo(k(po,jt,Uu),S(po,jt,mo))}}const tn=X(Se)!==te(Se);if(!(Ie&&s?.jointEn&&!s.jointEn(R,Se))&&(Ie?!(X(Se)&&te(Se)):tn)){const Qt=tn?X(Se)?-1:1:0;for(let ct=0;ct<=ze;ct++){const jt=en+A*ct/ze,po=Math.max(_.proche,U+Qt*nl(R,Se,!0,ct/ze)*x);ct===0?e.moveTo(k(jt,po,W),S(jt,po,Y)):e.lineTo(k(jt,po,W),S(jt,po,Y))}}}},Cn=Math.max(.3,Math.min(2.4,1.4/U));for(const Ie of Ne?[!1,!0]:[!1]){const Se=Ie?C.jointForce:1;ke(Ie),e.lineWidth=(Ie?Cn*.6:Cn)+1.4,e.strokeStyle=Gt(_.clair,_.lisere*Se*J*f),e.stroke(),e.lineWidth=Ie?Cn*.6:Cn,e.strokeStyle=Gt(_.sombre,.95*Se*J*f),e.stroke()}}if(T.length&&!Z()){const $=p.age*q,R=Array.from({length:iw*Yu},()=>[]);let U=0,O=0;const J=(Y,ee,le,G)=>{const N=Math.max(_.proche,ee);G.push(k(Y,N,U,le),S(Y,N,O,le))};for(const[Y,ee,le,G,N]of T){U=G,O=N;const X=(ee+.5)*A+p.tour,te=Math.pow(Math.max(0,1-le/_.loin),1.2)*.45*_.brume;for(let se=0;se<_.filets;se++){const pe=Rr(Y,ee,20,se),ve=Rr(Y,ee,21,se),Ne=Rr(Y,ee,22,se),ze=($*.42+se/_.filets+Ne)%1,ke=.42*Math.sin(Math.PI*ze)*te*Math.min(1,le/3);if(ke<YO)continue;const Cn=Math.max(.8,Math.min(3.5,5/le))*(.6+ve),Ie=[];for(const tn of[Math.max(0,ze-.05),ze])if(tn<.72){const Qt=At(tn/.72);J(X+(pe-.5)*A*5*(1-Qt),le+(ve*1.6-.3)*x*5*(1-Qt),.97,Ie)}else{const Qt=(tn-.72)/.28;J(X+(Ne-.5)*A*.8*Qt,le+(Ne-.5)*x*Qt,1+Qt*.9,Ie)}if(Math.hypot(Ie[2]-Ie[0],Ie[3]-Ie[1])<1)continue;const Se=Math.min(iw-1,Math.floor(ke/aw)),en=Math.min(Yu-1,Math.floor(Cn/1.4));R[Se*Yu+en].push(...Ie)}}e.lineCap="round",e.strokeStyle=Gt(_.brumeTeinte,1);const W=e.globalAlpha;R.forEach((Y,ee)=>{if(Y.length){e.globalAlpha=W*f*(Math.floor(ee/Yu)+.5)*aw,e.lineWidth=(ee%Yu+.5)*1.4,e.beginPath();for(let le=0;le+3<Y.length;le+=4)e.moveTo(Y[le],Y[le+1]),e.lineTo(Y[le+2],Y[le+3]);e.stroke()}}),e.globalAlpha=W,e.lineCap="butt"}const B=jm(p,m),F=HO(p,Z()),I=e.globalAlpha;if(e.globalAlpha=I*F*f,F>0&&(o?.zephyr??!0)){const $=Z(),R=ZO(p,B.r,$||p.chute>=0),U=B.x+R.x,O=B.y+R.y,J=B.r,W=()=>Gm(e,U,O,J,{balle:p.balle,w:mv(p),contact:vm(p.roulis),lisere:p.eclair>0?rv:He});o?.balle?o.balle(e,U,O,J,W):W()}e.globalAlpha=I,e.restore()}const kf=Math.PI*2,XL=(e,t,n)=>Math.max(t,Math.min(n,e)),Oy=e=>{const t=XL(e,0,1);return t*t*(3-2*t)};function tN(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function KL(e,t,n,o=!1){const r=fo(n);return M_(o?Math.min(e,Qk):e,t,{x:r.cx,y:r.cy})}function nN(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=fo(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-es)*q;return{...a,couvre:!0,decal:cw(e,n,o),ciel:c}}case"retour":return{...a,decal:cw(e,n,o)};default:{const c=yr(e.gcT),l=KL(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=l.r>0?(1-Oy((l.r-.85*d)/(.25*d)))*Vk(e.gcT)*(1-c.entree):0;return{...a,sphere:l.r>0?l:null,echelle:l.r/vd(t,i),couvre:f>=1||l.r>0&&tN(l,t),fondu:f,anneau:Math.min(1,Nl.anneau*h*(1+r)),largeur:St.point.contour*t.h/re.ecranRef,fil:Nl.fil*(1-Oy(c.entree/.6))}}}}function cw(e,t,n){const o=e.gcTube,r=o?Cf(o,t):{x:0,y:0},s=e.gcEssais?.ciel??{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-es)*q*_.derive)+r.x+s.x*t.w,y:r.y+s.y*t.h}}const lw={w:1,h:1};function oN(e,t,n){const o=Cf(t,lw),r=Cf(n,lw);return{x:e.x+o.x-r.x,y:e.y+o.y-r.y}}function ZL(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Nl.pluie;return Oy((e.gcT*q-t)/(n-t))}case"retour":return W_(Math.max(0,e.gcRetour)*q);default:return 1}}function Xv(e=u){return e.gcPhase!=="none"}const Xu=3;function rN(e=u,t=null){const n=o=>Math.round(XL(o,0,1)*8)*Xu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Xu]:zO(tp-1,e.gcT)?[3*Xu]:[];case"tube":case"choix":return[Xu];case"retour":return[2*Xu,n(Zk(Math.max(0,e.gcRetour)*q))];default:return[]}}const eE=[1024,512,256,128,64];let Bo=null,m0=null,np="",Hl=[],Yh="",Hc=null,op=null;function Kv(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(eN(e,{x:0,y:0},r)))}function*sN(e,t,n){const o=[];let r=null;for(const s of eE){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);Kv(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,kf),a.fill(),r=i,o.unshift(i),yield}tE(Hl),Hl=o}function tE(e){for(const t of e)t.width=0}function iN(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==np&&(np=r,Yh="",Hc=null,m0=_O(e,t.w,t.h,o)),m0){const a=m0.next();a.done&&(Bo=a.value,m0=null);return}if(!Bo||!n.sphere)return;const s=vd(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Yh&&(Yh=i,Hc=sN(Bo,n.fond,s)),Hc&&Hc.next().done&&(Hc=null)}function aN(){Bo=null,m0=null,np="",tE(Hl),Hl=[],Yh="",Hc=null}function cN(e,t,n,o,r=0){if(u.gcPhase==="none")return np&&aN(),op=null,null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=nN(u,s,i,Z(),r);return a&&iN(e,s,a),a?.couvre||(op=null),a}function Zv(e,t,n,o,r,s,i,a){Bo?(Kv(Bo,n,o,t.fond,t.decal),e.fillStyle=Bo.motif):e.fillStyle=De.fond,e.fillRect(r,s,i,a)}function lN(e,t,n){e.fillStyle=De.fond,e.fillRect(0,0,t,n)}function uN(e,t,n,o){const r=t.sphere,s=t.ciel>=0&&(JL(t.ciel,n,o)?.eclat??0)>.01,i=hN(t,n,o,s);i===op&&!s||(op=i,Zv(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),s&&OO(e,t.ciel,0,0,n,o))}const uw=new WeakMap;let fN=0;const dN=e=>{let t=uw.get(e);return t===void 0&&uw.set(e,t=++fN),t};function hN(e,t,n,o){const r=e.sphere,s=r??e.fond;return[t,n,Bo?dN(Bo):0,s.x,s.y,r?e.echelle:1,e.fond.x,e.fond.y,e.decal.x,e.decal.y,o?1:0].join(",")}function pN(e,t,n,o){Zv(e,t,t.fond,1,0,0,n,o)}function mN(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Hl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=eE[0]&&!Hl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,kf),Bo&&!c?(Kv(Bo,s,t.echelle,t.fond,t.decal),e.fillStyle=Bo.motif):e.fillStyle=De.fond,e.fill()}if(t.anneau>.004&&gN(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Nl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,kf),e.lineWidth=Nl.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,Zv(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function gN(e,t,n,o){const[r,s,i]=Nl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,kf),e.arc(t.x,t.y,t.r,0,kf,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const fw=Math.PI*2,Xh=(e,t,n)=>Math.max(t,Math.min(n,e)),dw=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Kh=(e,t=1)=>`rgba(${Math.round(Xh(e[0],0,255))},${Math.round(Xh(e[1],0,255))},${Math.round(Xh(e[2],0,255))},${t})`,pn=4,ig=3;function yN(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const l=fw*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(l*t+fw*Fv(e,c,31,7))}),r*xe.monts.ondulation*o}function bN(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-pn;f<=t+pn;f+=pn){const d=f+o.dec;c.push(o.crete(d)+yN(o.i,d,o.per,s)+i-a*f)}const l=(f,d)=>{e.beginPath(),d&&e.moveTo(-pn,n+20),c.forEach((h,p)=>e.lineTo(-pn+p*pn,h+f)),d&&(e.lineTo(t+pn,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=xe.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<ig;h++){const p=1-(h+1)/ig;e.globalAlpha=d>0?1-p/d:1,d=p,l(f*(h/(ig-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=xe.monts.perleLarg*s,d=xe.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=Kh(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,l(h,!1),e.stroke();o.grain&&xe.monts.granulation>0&&(e.globalAlpha=xe.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function xN(e,t,n,o,r,s,i,a,c){const l=e.globalAlpha;if(a){const C=Zk(o);if(C<=0)return;e.globalAlpha=l*C,c(e),e.globalAlpha=l;return}const f=n/375,d=z1(o,n),h=xe.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=C=>{const E=[];for(let k=-pn;k<=t+pn;k+=pn)E.push(d.y+q_(k,f)+C);return E},y=(C,E)=>{if(e.beginPath(),C.forEach((k,S)=>e.lineTo(-pn+S*pn,k)),E)for(let k=E.length-1;k>=0;k--)e.lineTo(-pn+k*pn,E[k]);else e.lineTo(t+pn,n+2),e.lineTo(-pn,n+2);e.closePath()},b=dw(r,s,Xh(d.y/n,0,1)),M=dw(b,i,-.6),x=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,Kh(M,0)),A.addColorStop(1,Kh(M,1)),e.fillStyle=A,y(g(-p-m),x),e.fill();const w=g(0);e.fillStyle=Kh(M),y(x,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const hw=Math.PI*2,vN=(e,t,n)=>Math.max(t,Math.min(n,e)),Fc=e=>{const t=vN(e,0,1);return t*t*(3-2*t)},vh=re.montee+re.effondrement+re.entree;function MN(e,t=!1){const n=Lt(e)*q,o=re.montee,r=yr(e).montee,s=x_(e),i=n>=0&&n<vh,a=1-Fc((n-Bc.b)/Math.max(.05,vh-Bc.b)),c=Fc((n-o)/Math.max(.1,Bc.milieu-o)),l=(.25*Fc((r-.3)/.7)+.75*c)*a,f=i?bt.noircit*(1-Vk(e)):0,d=i?bt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,bt.ondule/3),p=vh-bt.tourDuree,m=(n-p)/bt.tourDuree,g=m>0&&m<1&&bt.tours>0,y=re.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:bt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:bt.allonge*Fc((n-(Bc.milieu-y))/y)*(1-Fc((n-Bc.milieu)/Math.max(.1,vh-Bc.milieu))),angle:g?bt.tours*hw*Fc(m):0,vit:g?bt.tours*hw*6*m*(1-m)/bt.tourDuree:0}}function wN(e,t,n,o,r=bt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function AN(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}function CN(){return{x:0,y:0,w:Q.largeur,h:Q.hauteur}}function kN(){return{x:Q.origine.x,y:Q.origine.y,w:u.width,h:u.height}}function Ru(e=u.gcT,t=Z()){const n=Q.origine,o=`${e}|${+t}|${Q.largeur}|${Q.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=Ku.get(o);if(r)return r;const s=KL(e,CN(),kN(),t);return Ku.size>=LN&&Ku.delete(Ku.keys().next().value),Ku.set(o,s),s}const LN=8,Ku=new Map;function Yl(e=u.gcT,t=Z()){const n=Ru(e,t);return{x:n.x-Q.origine.x,y:n.y-Q.origine.y,r:n.r}}const EN=2;function wo(){return{x:-Q.origine.x,y:-Q.origine.y,w:Q.largeur,h:Q.hauteur}}function nE(){const e=fo({x:0,y:0,w:u.width,h:u.height});return vd(wo(),{x:e.cx,y:e.cy})}function eM(e=Z()){return{sphere:t=>Yl(t,e),rFin:nE(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function SN(){const e=Q.origine;return`${Q.largeur}|${Q.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const PN=Math.PI*2,$c=De.fondRgb.join(","),TN=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function tM(e=u,t=Z()){if(!TN(e))return null;const n=MN(e.gcT,t),o=Sk(),r=Math.max(0,Math.min(1,(n.t-re.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const rp={copie:0,pose:0,appels:0};function zm(e,t,n){rp.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),rp.appels++}const pw=new WeakMap;function oE(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=pw.get(t);n||(n=document.createElement("canvas"),pw.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),rp.copie+=n.width*n.height,n):null}function rE(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const sE=()=>(Q.hauteur||375)/re.ecranRef;function iE(e,t,n,o,r,s,i){const a=sE();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=oE(e);if(!c)return;const l=c.height/n,f=Q.hauteur||n,d=s.ondule*a,h=wN(f,o.y+r,d,s.t,d<bt.onduleFine?bt.bandes/2:bt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),rE(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*l,M=Math.min(c.height-b,(y-g)*l+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/l),zm(e.canvas,c.width,M))}e.restore()}const mw=new WeakMap;function aE(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=mw.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},mw.set(s,i));const a=Math.max(1,Math.round(s.width*bt.traineReduite)),c=Math.max(1,Math.round(s.height*bt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),rE(l,o.x,o.y,-r.vit*.025,1+r.allonge/bt.echos),l.globalAlpha=.24*(1-1/(bt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=bt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),rp.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),zm(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function gw(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function DN(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=sE();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${$c},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${$c},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${$c},0)`),e.fillStyle=a,gw(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${$c},${i})`),c.addColorStop(.6,`rgba(${$c},${.6*i})`),c.addColorStop(1,`rgba(${$c},0)`),e.fillStyle=c,gw(e,t,n,o,a)}}function RN(e,t,n,o,r){!o||!r||o.r<=0||(iE(e,t,n,o,0,r,!1),aE(e,t,n,o,r))}function BN(e,t,n){const o=tM();if(!o||!Sk().surLeVol)return;const r=Ru();if(r.r<=0)return;const s=Q.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,iE(e,t,n,i,s.y,o,!0),aE(e,t,n,i,o),e.restore()}let g0=!1;function FN(){return g0}function $N(e=document.body){const t=tM(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-PN*bt.tours)<1e-4){g0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),g0=!1);return}const o=Ru(),r=Q.largeur,s=Q.hauteur,i=AN(n,o.x,o.y,r,s);g0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,g0=!0}let Ny=null,Zh=null;function yw(){Ny=null,Zh=null}const IN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function _N(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Zh&&yw(),null;const s=u.gcDefile;Zh!==s&&(yw(),Zh=s);const i=u.gcT,a=n();Ny??={d0:t-HL(s,i),s0:e/qy};const c=Ny,l=e/qy,f=Array.from({length:tp},(h,p)=>VO(p,i,c,s,a)*l),d=i>=Wv(tp-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-IN(GO(p,i)):1)}}const qN="nom-juste",Fs=1200,Xl=1e3,cE=Math.round(Ge.de*uo),lE=Math.round(St.duree*uo)-cE,hi=[0,1,2].map(e=>St.calme+e*(St.onde.fin+St.entre)-(e===2?St.point.monte:0));function uE(e){for(let t=0;t<hi.length-1;t++)if(e<hi[t]+St.onde.fin)return hi[t];return hi[hi.length-1]}function UN(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*q;return t-uE(t)}const bw=Math.atan(Math.PI)/Math.PI,ON=1/(Math.sin(Math.PI*bw)*Math.exp(-bw));function NN(e,t,n){const o=St.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function e1(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=St.onde.queue||t<=0)return 0;const o=e.creux*ON*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function QN(e,t,n=St.onde.couture){const o=[],r=Math.max(0,e.R-St.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=e1(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=e1(e,y);if(Math.max(l,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=e1(e,f);c=Math.min(M,b),l=Math.max(M,b)}else c=Math.min(c,b),l=Math.max(l,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const Q0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};hi[1]+St.onde.fin;function jN(e,t=St.point.coeurAcoup){const n=St.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*Q0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*Q0(e/n.monte):t+(1-t)*Q0((e-n.monte)/n.retombe)}function GN(e,t,n=!1){const o=St.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<cE?lE+(e.gcT??0):-1;if(r<0)return null;const s=r*q,i=Q0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*Q0(s/o.grandit),c=uE(s),l=c===hi[hi.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*jN(s-c,l)}}function sp(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16,a=s.textTransform==="uppercase"?n.toLocaleUpperCase("fr"):n,c=parseFloat(s.letterSpacing)||0;return{texte:a,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,couleur:s.color,...c?{espace:c}:{},x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}function fE(e,t,n=0){const o=[...e];let r=0;return o.map((s,i)=>{const a=t(o.slice(0,i+1).join("")),c={x0:r+i*n,x1:a+i*n,signe:s};return r=a,c})}function nM(e,t,n=0){return t(e)+Math.max(0,[...e].length-1)*n}function zN(e,t,n,o=0){const r=t-nM(e,n,o)/2;return fE(e,n,o).filter(s=>s.signe.trim()).map(s=>({x0:r+s.x0,x1:r+s.x1}))}function dE(e){return e.map((t,n)=>({x0:n===0?-1e6:(e[n-1].x1+t.x0)/2,x1:n===e.length-1?1e6:(t.x1+e[n+1].x0)/2}))}function hE(e,t){const n=e.findIndex(o=>t<o.x1);return n<0?e.length-1:n}function VN(e){return[...e].filter(t=>t.trim()).length}function Vm(e){return e*Ji.pas}function pE(e,t){return 1-mE((t-e)/Ji.fond)}function oM(e){return e+Ji.fond+Ji.brille}function JN(e){const t=Uo;return oM(Vm(Math.max(0,e-1)))+t.disperse*(1-t.ecart)}function xw(e,t){const n=sp(e,t);if(!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.borderTopWidth)||0;return{texte:n,couleur:s.color,cadre:{boite:{x:o.left-r.left-t.clientLeft+i/2,y:o.top-r.top-t.clientTop+i/2,w:o.width-i,h:o.height-i},rayon:Math.max(0,(parseFloat(s.borderTopLeftRadius)||0)-i/2)},trait:i,bord:s.borderTopColor}}const mE=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function WN(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=Uo,s=Vm(e),i=1-pE(s,t),a=mE((t-oM(s))/(r.disperse*(1-r.ecart)));return{part:a,eclat:1-a,alpha:i*(o?1-a:1)}}function HN(e,t){const n=Math.max(0,Math.min(1,t)),o=Uo.souffle*(.5+e.elan)*6.75*n*(1-n)*(1-n);return{dx:Math.cos(e.angle)*o,dy:Math.sin(e.angle)*o}}function YN(e,t,n){const o=Math.max(0,Math.min(1,t)),r=n*(.5+.5*e.elan)*o;return{dx:Math.cos(e.angle)*r,dy:Math.sin(e.angle)*r}}function XN(e,t){return t.map(n=>({x:e.x+n.tx,y:e.y+n.ty,taille:n.taille,phase:n.phase}))}const KN={beta:0,el:oe.regard};function gE(e){return{beta:oe.tour.cote*e,el:oe.regard*(1-e)}}const Jm=(e,t,n)=>Math.max(t,Math.min(n,e)),Na=e=>{const t=Jm(e,0,1);return t*t*(3-2*t)};function yE(e,t=!1){const n=e.traces.map(o=>hv(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const rM=e=>e.sortie<0?-1/0:e.sortie*q,sM=oe.parait+oe.couche+oe.coucheEn;function ZN(e,t=!1){const n=rM(e);return t?n>=sM?1:0:Na((n-oe.parait-oe.couche)/oe.coucheEn)}const eQ=.12;function tQ(e,t,n=!1){const o=rM(e);if(n)return o>=sM?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-oe.parait;return i<0?{part:0,alpha:0,marques:0}:{part:1,alpha:1,marques:Na(i/oe.vient)}}const r=o-oe.parait-eQ-(t-1)*oe.decale,s=Na(r/oe.vient);return{part:Na((r-oe.vient*.6)/oe.ecrit),alpha:s,marques:s}}function nQ(e){return rM(e)>=sM}function vw(e,t,n,o=KN){return bE(o)(e,t,n)}function bE(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function Da(e){const t=oe.carte,n=e.y+oe.haut+t.dessus,o=Math.max(t.hMin,e.h-oe.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const Mw=new WeakMap,oQ=24;function rQ(e,t,n,o=0){let r=Mw.get(e);r||Mw.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=gE(o);let c=1/0;const l=e.pts.map((d,h)=>{const p=e.sols[h],m=vw(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=vw(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*oe.carte.remplit/Math.max(y-g,1),n*oe.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:l};return r.size>=oQ&&r.clear(),r.set(s,f),f}function xE(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*Na(e.bascule*q/oe.carte.bascule))-e.glisse}function zs(e,t,n){const o=oe.carte,r=Da(n),s=t-xE(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,l=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),l=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=rQ(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:l,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function sQ(e,t,n,o,r){const s=oe.carte.depart,i=n.s,a=2.2*1.6+s.ecart*i,c=s.garde*i,l=Fd(e,t,n),f=e.pts[t],d=e.sols[t],h=[];for(const B of f)h.push(l(B,B.z),l(B,d));const p=h.reduce((B,F)=>B+F[0]-n.ax,0)>0,[m,g]=[n.ax,n.ay],y={x:m-o/2,y:g+a,w:o,h:r},b={x:m-a-o,y:g-r/2,w:o,h:r},M={x:m+a,y:g-r/2,w:o,h:r},x={x:m-a-o,y:g+a*.6,w:o,h:r},A={x:m+a,y:g+a*.6,w:o,h:r},w={x:m-o/2,y:g-a-r,w:o,h:r},E=[y,...p?[b,x,M,A]:[M,A,b,x],w],k=n.boite,S=oe.carte.numero.marge*i;let T=y,P=1/0;for(const B of E){let I=B.x<k.x+S||B.y<k.y+S||B.x+B.w>k.x+k.w-S||B.y+B.h>k.y+k.h-S?1e3:0;for(const[$,R]of h)$>B.x-c&&$<B.x+B.w+c&&R>B.y-c&&R<B.y+B.h+c&&I++;if(I===0)return B;I<P&&([T,P]=[B,I])}return T}function vE(e){const t=oe.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function Fd(e,t,n){const o=e.pts[t],r=e.sols[t],s=bE(gE(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function iQ(e,t,n,o){const r=zs(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const iM=e=>e.pts.length;function aM(e,t){const n=Jm(Math.round(t),0,iM(e)-1);e.de=xE(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function ww(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===iM(e)-1&&t<0;e.glisse=n?t*oe.carte.resiste:t}function aQ(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>oe.carte.seuil||Math.abs(t)>oe.carte.vite?n<0?1:-1:0;aM(e,e.ici+o)}function ip(e,t,n=e.pan){e.zoom=Jm(t,oe.zoomMin,oe.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function cQ(e,t){const n=Jm(e.zoom*t,oe.zoomMin,oe.zoomMax),o=n/e.zoom;ip(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function lQ(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function uQ(e){ip(e,1)}function ME(e,t=e.ici){e.verdict>=0||t<0||t>=iM(e)||(e.coche=e.coche===t?-1:t)}function wE(e){return e.verdict<0&&e.coche>=0}function AE(e){return wE(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&aM(e,e.choisi),!0):!1}const CE="Quel tunnel as-tu parcouru ?",fQ="Non : c’était celui en vert.";function dQ(e){return e.verdict<0||Vs(e)||e.cache?"":fQ}function Vs(e){return e.choisi>=0&&e.choisi===e.iVrai}function hQ(e,t){aM(e,e.ici+t)}function pQ(e){e.verdict>=0||(e.coche>=0?AE(e):ME(e))}function mQ(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*q>=oe.carte.bascule&&(e.bascule=-1)}function gQ(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*q/oe.encre)}const yQ=oe.eclatFaux.monte+oe.eclatFaux.tient+oe.eclatFaux.descend;function bQ(e,t=!1){if(e.verdict<0||Vs(e))return 0;if(t)return 1;const n=oe.eclatFaux,o=e.verdict*q;return o<n.monte?Na(o/n.monte):o<n.monte+n.tient?1:1-Na((o-n.monte-n.tient)/n.descend)}function kE(e){return e.verdict>=0&&!Vs(e)&&!e.cache}function LE(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&kE(e)?1:.45,faux:t===e.choisi&&!Vs(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const it=Jt.depart.etoiles,Wt=Jt.depart.carte,Fo=Math.PI*2,lr=(e,t)=>(e%t+t)%t,Lf=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Pe=12;function EE(e,t,n=t,o=-1){const{cx:r,cy:s,f:i}=fo(t),a=_.cases,c=Fo/a,l=_.paroi.lignes,f=[],d=(m,g)=>m>=n.x&&m<=n.x+n.w&&g>=n.y&&g<=n.y+n.h,h=(m,g,y)=>r+i*(Math.cos(m)+y)/g,p=(m,g,y)=>s-i*(Math.sin(m)+y)/g;for(const m of Qm(e.avance,e)){const{k:g,z0:y,z1:b,fondu:M}=m,x=Nr(e,g),A=C=>!!x&&x.trous[lr(C,a)]===1,w=Math.pow(Math.max(0,1-y/_.loin),l.fuite)*M;if(!(w<=.02))for(let C=0;C<l.n;C++){if(o>=0&&C!==o)continue;const E=e.tour+(C+.5)*Fo/l.n;if(A(Math.floor(lr(E-e.tour,Fo)/c)))continue;const[k,S]=Fi(m,y),[T,P]=Fi(m,b),B=Math.hypot(h(E,b,T)-h(E,y,k),p(E,b,P)-p(E,y,S)),F=Math.max(1,Math.round(B/it.ligne));for(let I=0;I<F;I++){const $=(I+z(Pe,g,C,I))/F,R=1/(1/y+(1/b-1/y)*$),[U,O]=Fi(m,R),J=h(E,R,U),W=p(E,R,O);d(J,W)&&f.push({x:J,y:W,force:w,ligne:C,z:R})}}}return f}function xQ(e,t,n,o=0,r=it.max){let s=e.map((c,l)=>({...c,i:c.ligne*10007+l}));if(s.length>r){const c=r/s.length;s=s.filter(l=>z(Pe,l.i,7,0)<c).slice(0,r)}const i=new Map,a=c=>Math.hypot(c.x-t.x,c.y-t.y);for(const c of s)i.set(c.ligne,Math.max(i.get(c.ligne)??1,a(c)));return s.map(c=>{const l=c.i,f=1-a(c)/(i.get(c.ligne)??1),d=_0(c.ligne,o)+it.long*Math.min(1,.85*f+.15*z(Pe,l,11,0));return{x0:c.x,y0:c.y,x1:n.x+z(Pe,l,8,0)*n.w,y1:n.y+z(Pe,l,9,0)*n.h,allume:d,depart:d+it.tenue*(.6+.8*z(Pe,l,14,0)),vol:it.vol,cadre:!1,force:.4+.6*Math.min(1,c.force*2),taille:z(Pe,l,12,0),phase:z(Pe,l,13,0)*Fo}})}function vQ(e,t,n,o,r,s=Math.ceil(it.max/_.paroi.lignes.n)){const{cx:i,cy:a,f:c}=fo(t),l=_.cases,{k:f,z0:d,fondu:h}=o;if(h<=.02)return[];const p=Nr(e,f),m=Nr(e,f-1),g=w=>!!p&&p.trous[lr(w,l)]===1&&!!m&&m.trous[lr(w,l)]===1,[y,b]=Fi(o,d),M=Math.max(1,Math.round(Fo*c/d/it.ligne));let x=[];for(let w=0;w<M;w++){const C=(w+z(Pe,f,30,w))/M;if(g(Math.floor(C*l)))continue;const E=e.tour+C*Fo,k=i+c*(Math.cos(E)+y)/d,S=a-c*(Math.sin(E)+b)/d;k<n.x||k>n.x+n.w||S<n.y||S>n.y+n.h||x.push({x:k,y:S,i:1e6+lr(f,4096)*1009+w})}if(x.length>s){const w=s/x.length;x=x.filter(C=>z(Pe,C.i,7,0)<w).slice(0,s)}const A=.4+.6*Math.min(1,h*2);return x.map(w=>({x0:w.x,y0:w.y,x1:n.x+z(Pe,w.i,8,0)*n.w,y1:n.y+z(Pe,w.i,9,0)*n.h,allume:r-.3,depart:r+it.tenue*(.6+.8*z(Pe,w.i,14,0)),vol:it.vol,cadre:!1,force:A,taille:z(Pe,w.i,12,0),phase:z(Pe,w.i,13,0)*Fo}))}function Aw(e,t=null){const n=Da(e),o={boite:{x:n.x,y:n.y,w:n.w,h:n.h},rayon:oe.carte.rayon},r=t?.pts[0];if(!t||!r||r.length<2)return o;const s=Fd(t,0,zs(t,0,e));return{...o,trace:r.map(i=>s(i,i.z))}}function Qy(e){const t=$d(e),n=e.trace??[],o=[0];for(let i=1;i<n.length;i++)o.push(o[i-1]+Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]));const r=n.length>1?o[o.length-1]:0,s=t.long+r;return{long:s,point:i=>{const a=lr(i,1)*s;if(a<t.long||r<=0)return t.point(a/t.long);const c=a-t.long;let l=1;for(;l<o.length-1&&o[l]<c;)l++;const f=n[l-1],d=n[l],h=o[l]-o[l-1],p=h>0?Math.min(1,Math.max(0,(c-o[l-1])/h)):0;return{x:f[0]+(d[0]-f[0])*p,y:f[1]+(d[1]-f[1])*p}}}}function $d(e){const t=e.boite,n=Math.max(0,Math.min(e.rayon,t.w/2,t.h/2)),o=t.w-2*n,r=t.h-2*n,s=Math.PI/2*n,i=2*o+2*r+4*s,a=(l,f,d)=>[l+n*Math.cos(d),f+n*Math.sin(d)],c=[[o,l=>[t.x+n+l*o,t.y]],[s,l=>a(t.x+t.w-n,t.y+n,-Math.PI/2+l*Math.PI/2)],[r,l=>[t.x+t.w,t.y+n+l*r]],[s,l=>a(t.x+t.w-n,t.y+t.h-n,l*Math.PI/2)],[o,l=>[t.x+t.w-n-l*o,t.y+t.h]],[s,l=>a(t.x+n,t.y+t.h-n,Math.PI/2+l*Math.PI/2)],[r,l=>[t.x,t.y+t.h-n-l*r]],[s,l=>a(t.x+n,t.y+n,Math.PI+l*Math.PI/2)]];return{long:i,point:l=>{let f=lr(l,1)*i;for(let d=0;d<c.length;d++){const[h,p]=c[d];if(f<=h||d===c.length-1){const[m,g]=p(h>0?Math.min(1,f/h):0);return{x:m,y:g}}f-=h}return{x:t.x,y:t.y}}}}function Cw(e){return Math.max(8,Math.round(Qy(e).long/Wt.etoiles.pas))}function MQ(e,t){return lr(z(Pe,0,35,t)+e*.6180339887498949,1)}function SE(e){return(e.arret?(e.eclat+cv(e.arret,e.fin)+1-e.arret.pas)*q:Jt.etoilesAvant)+Wt.etoiles.arrivee}function wQ(e,t){return Math.max(Wt.etoiles.volMin,t-e)}let lt=null;function AQ(e,t,n=t,o=e.eclat*q,r=null){const s=r?.boite,i=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${s?`${s.x}|${s.y}|${s.w}|${s.h}|${r.rayon}`:""}`,a=uv(e);(!lt||lt.tube!==e||lt.cle!==i)&&(lt={tube:e,cle:i,lignes:new Map,joints:new Map,cadre:r?{point:Qy(r).point,graine:a,auMoins:Cw(r),avecTrace:!!r.trace,pris:0,extra:[],ciel:CQ(e)}:null}),lt.cadre&&r?.trace&&!lt.cadre.avecTrace&&(lt.cadre.point=Qy(r).point,lt.cadre.auMoins=Cw(r),lt.cadre.avecTrace=!0);const{cx:c,cy:l}=fo(t),f=_.paroi.lignes.n,d=Array.from({length:f},(p,m)=>m).sort((p,m)=>_0(p,a)-_0(m,a)||p-m);for(const p of d){if(lt.lignes.has(p)||o<_0(p,a))continue;const m=EE(e,t,n,p);let g=xQ(m,{x:c,y:l},n,a,Math.ceil(it.max/f));const y=lt.lignes.size>=f-1;lt.cadre&&(g=ag(lt.cadre,g,y,e,n,o)),lt.lignes.set(p,g)}for(const p of Qm(e.avance,e)){if(lr(p.k,_.paroi.joint)!==0||lt.joints.has(p.k)||vC(e.eclat,e.jointsAvant,p.k,p.za)!=="parti")continue;const m=vQ(e,t,n,p,o);lt.joints.set(p.k,lt.cadre?ag(lt.cadre,m,!1,e,n,o):m)}const h=[];for(const p of lt.lignes.values())h.push(...p);for(const p of lt.joints.values())h.push(...p);if(lt.cadre){const p=lt.cadre;for(;p.ciel.length&&p.ciel[0].allume<=o;){const{i:m,allume:g}=p.ciel.shift();p.extra.push(...ag(p,[kQ(m,g,n)],!1,e,n,o))}h.push(...p.extra)}return h}function CQ(e){const t=Math.max(it.allume,SE(e)-Wt.etoiles.vol-Wt.etoiles.attend);return Array.from({length:Wt.etoiles.ciel},(n,o)=>{const r=3e6+o;return{i:r,allume:it.allume+(t-it.allume)*z(Pe,r,36,0)}}).sort((n,o)=>n.allume-o.allume||n.i-o.i)}function kQ(e,t,n){return{x0:n.x+z(Pe,e,8,0)*n.w,y0:n.y+z(Pe,e,9,0)*n.h,x1:0,y1:0,xe:n.x+z(Pe,e,8,0)*n.w,ye:n.y+z(Pe,e,9,0)*n.h,allume:t,depart:t+Wt.etoiles.attend,vol:it.vol,cadre:!0,force:1,taille:z(Pe,e,12,0),phase:z(Pe,e,13,0)*Fo}}function ag(e,t,n,o,r,s){const i=SE(o),a=l=>{const f=e.pris++,d=e.point(MQ(f,e.graine)),h=l.xe===void 0?Wt.etoiles.portee:0,p=l.x0+(r.x+z(Pe,f,37,e.graine)*r.w-l.x0)*h,m=l.y0+(r.y+z(Pe,f,38,e.graine)*r.h-l.y0)*h;return{...l,x1:d.x,y1:d.y,xe:p,ye:m,cadre:!0,force:1,vol:wQ(l.depart,i)}},c=t.map(a);if(n)for(let l=0;e.pris<e.auMoins;l++){const f=2e6+l;e.extra.push(a({x0:r.x+z(Pe,f,8,0)*r.w,y0:r.y+z(Pe,f,9,0)*r.h,x1:0,y1:0,xe:r.x+z(Pe,f,8,0)*r.w,ye:r.y+z(Pe,f,9,0)*r.h,allume:s,depart:s+.15,vol:it.vol,cadre:!0,force:1,taille:z(Pe,f,12,0),phase:z(Pe,f,13,0)*Fo}))}return c}function cM(e,t,n){const o=jB,r=Math.max(0,Math.min(1,e)),s=lr(t/Fo*7.31,1),i=o.scint.lent+(o.scint.vite-o.scint.lent)*s,c=1-(o.scint.min+(o.scint.max-o.scint.min)*lr(s*3.7,1))*(.5+.5*Math.sin(n*i+t));return{r:o.r.min+(o.r.max-o.r.min)*Math.pow(r,o.r.courbe),a:(o.a.min+(o.a.max-o.a.min)*Math.pow(r,o.a.courbe))*c}}function LQ(e,t){const n=Lf((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};if(e.cadre&&e.xe!==void 0&&e.ye!==void 0)return EQ(e,e.xe,e.ye,t,n);const o=Lf((t-e.depart)/e.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/Fo-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,l=cM(e.taille,e.phase,t);let f=it.r*(.9+.2*r),d=it.calme+(it.vif-it.calme)*r;return e.cadre&&(f+=(Wt.etoiles.r-f)*o,d+=(Wt.etoiles.vif-d)*o),{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:f*l.r,alpha:n*e.force*d*l.a,eclat:r}}function EQ(e,t,n,o,r){const s=e.depart+e.vol,i=Math.max(e.depart,s-Wt.etoiles.rassemble),a=Math.max(0,Math.min(1,(Math.min(o,i)-e.depart)/Wt.etoiles.eparpille)),c=1-(1-a)*(1-a),l=e.x0+(t-e.x0)*c,f=e.y0+(n-e.y0)*c,d=Lf((o-i)/Math.max(1e-6,s-i)),h=(1-c)*(1-d),p=cM(e.taille,e.phase,o);let m=it.r*(.9+.2*h),g=it.calme+(it.vif-it.calme)*h;m+=(Wt.etoiles.r-m)*d,g+=(Wt.etoiles.vif-g)*d;const y=Math.sin(d*Math.PI)*(e.phase/Fo-.5)*40,b=e.x1-l,M=e.y1-f,x=Math.hypot(b,M)||1;return{x:l+b*d-M/x*y,y:f+M*d+b/x*y,r:m*p.r,alpha:r*e.force*g*p.a,eclat:h}}function lM(e,t=!1){return e<0||t?-1:e*q}function SQ(e,t=!1){if(!e.arret||t)return-1;const n=(cv(e.arret,e.fin)+1)*q;return Math.min(1,e.arret.pas*q/(n+Wt.pose))}function PE(e,t,n,o){e=Math.max(0,Math.min(1,e));const r=.35*e+.65*e*e,s=(t.x+n.x)/2,i=(t.y+n.y)/2-.25*Math.hypot(n.x-t.x,n.y-t.y),a=1-r,c=Math.max(0,o);return{x:a*a*t.x+2*a*r*s+r*r*n.x,y:a*a*t.y+2*a*r*i+r*r*n.y,r:c+(t.r-c)*Math.pow(1-e,1.6),balle:e<1?1:0,point:e<1?0:1}}function PQ(e){const t=Wt.eclat;return e<=t.de||e>=t.en?0:e<t.haut?Lf((e-t.de)/(t.haut-t.de)):Math.pow(1-(e-t.haut)/(t.en-t.haut),2)}function jy(e){return Lf((e-Wt.trait.de)/Wt.trait.en)}const TQ=oe.parait,Kl=Math.PI*2,ap=_.paroi.lignes.n,nr=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Qe=13,xr=Ce.change,uM=Ce.carte.de+Ce.carte.en;function fM(e,t){return xr.de+xr.en*e/Math.max(1,t)}function Gy(e,t){return 1-nr((t-e)/xr.fond)}const TE=Ce.rassemble.de,Wm=Ce.rassemble.de+Ce.rassemble.en,dM=Ce.fin;function Id(e,t,n=!1){if(!e||n||!e.apresUnFaux||!e.cartes||e.depuis<0)return-1;const o=Math.max(0,t-e.depuis)*q;return o<dM?o:-1}function DQ(e){return nr((e-Wm)/Ce.trait)}function RQ(e){return nr((e-Wm)/Ce.verre.en)}function BQ(e){const t=DQ(e),n=e>=Wm;return{verre:RQ(e),lignes:Array.from({length:ap},()=>t),joint:()=>n,jointEn:()=>n}}function FQ(e){return e>=TE}function $Q(e){const t=Ce.cartes;return{carte:1-nr((e-Ce.carte.de)/Ce.carte.en),trace:1-nr((e-xr.de)/xr.en),marques:1-nr(e/t.marques),pile:1-nr(e/t.rentrent)}}function IQ(e){return e<Ce.balle.de?-1:Math.min(1,(e-Ce.balle.de)/(dM-Ce.balle.de))}function _Q(e,t,n,o){const r=PE(1-Math.max(0,Math.min(1,e)),t,n,o);return{x:r.x,y:r.y,r:r.r}}function qQ(e){const{de:t}=Ce.balle,{avant:n,haut:o,apres:r}=Ce.balle.eclat,s=t-n,i=t+o,a=t+r;return e<=s||e>=a?0:e<i?nr((e-s)/(i-s)):Math.pow(1-(e-i)/(a-i),2)}function DE(e,t){const n=zs(e,e.ici,t);return{boite:n.boite,rayon:oe.carte.rayon*n.s,depart:{x:n.ax,y:n.ay}}}const UQ=e=>.5-Math.sin(Math.asin(1-2*Math.max(0,Math.min(1,e)))/3);function OQ(e,t){const n=e.ici,o=e.pts[n];if(!o||o.length<2)return[];const r=Fd(e,n,zs(e,n,t)),s=o.map(f=>r(f,f.z)),i=o.length,a=[];let c=0,l=0;for(let f=1;f<i;f++){const[d,h]=s[f-1],[p,m]=s[f],g=Math.hypot(p-d,m-h);for(;c<=l+g;){const y=g>0?(c-l)/g:0,b=(f-1+y)/i,M=a.length,x=Ce.trace.pas*(1-Ce.trace.inegal+2*Ce.trace.inegal*z(Qe,M,24,0));c+=x,a.push({x:d+(p-d)*y+(z(Qe,M,25,0)-.5)*2*Ce.trace.hors,y:h+(m-h)*y+(z(Qe,M,26,0)-.5)*2*Ce.trace.hors,allume:Math.max(0,xr.de+xr.en*UQ(1-b)-.12),taille:z(Qe,M,20,0),phase:z(Qe,M,21,0)*Kl})}l+=g}return a}function NQ(e){const t=Jt.depart.carte.etoiles;return{x0:e.x,y0:e.y,xe:e.x,ye:e.y,cible:{ligne:0,z:1},de:"trace",allume:e.allume,depart:1e6,arrivee:1000001,r0:t.r,a0:t.vif,taille:e.taille,phase:e.phase}}function QQ(e,t,n,o){return Array.from({length:e},(r,s)=>s).sort((r,s)=>r+t*z(Qe,r,o,n)-(s+t*z(Qe,s,o,n)))}function jQ(e){const t=_.longueur,n=_.paroi.joint,o=Math.ceil((e+_.proche)/t/n)*n,r=Math.floor((e+_.loin)/t),s=[];for(let i=o;i<=r;i+=n)s.push(i);return s}function GQ(e,t,n,o,r){const s=e/Math.max(1,t),i=a=>(a%s+s)%s+n*z(Qe,a,r,o);return Array.from({length:e},(a,c)=>c).sort((a,c)=>i(a)-i(c)||a-c)}const RE=GQ(Ce.tour.morceaux,Ce.tour.departs,Ce.tour.mele,0,27),zy=z(Qe,0,35,0);function zQ(){const e=[];return RE.forEach((t,n)=>e[t]=fM(n,Ce.tour.morceaux)),e}function BE(e){const t=e.lettres;if(!t.length){const n=e.reglage.morceaux,{x0:o,large:r}=VQ(e.points);return Array.from({length:n},(s,i)=>({x0:i===0?-1e6:o+i*r/n,x1:i===n-1?1e6:o+(i+1)*r/n}))}return dE(t)}function VQ(e){const t=e.map(o=>o.x),n=t.length?Math.min(...t):0;return{x0:n,large:Math.max(1e-6,(t.length?Math.max(...t):0)-n)}}function FE(e){return Math.min(Ji.pas,xr.en/Math.max(1,e-1))}function $E(e){const t=(r,s)=>{const i=[];return QQ(r,e.reglage.mele,0,s).forEach((a,c)=>i[a]=fM(c,r)),i},n=e.lettres.length||e.reglage.morceaux,o=FE(n);return{texte:Array.from({length:n},(r,s)=>xr.de+Vm(s)*(o/Ji.pas)),cadre:t(e.reglage.cadre,e.slot+1)}}function JQ(e){const t=$E(e),n=BE(e),o=(l,f)=>xr.fond*.6*z(Qe,l,f,e.slot),r=FE(e.lettres.length||e.reglage.morceaux)/Ji.pas,s=e.points.map((l,f)=>{const d=t.texte[hE(n,l.x)];return{...l,allume:d+Ji.fond*.6*r*z(Qe,f,36,e.slot),depart:d+(oM(d)-d)*r}}),i=$d(e.plaque.cadre),a=e.reglage.cadre,c=Ce.trace;for(let l=0,f=0;l<i.long;f++){const d=l/i.long,h=i.point(d),p=t.cadre[Math.min(a-1,Math.floor(d*a))]+o(f,41);s.push({x:h.x+(z(Qe,f,37,e.slot)-.5)*2*c.hors,y:h.y+(z(Qe,f,38,e.slot)-.5)*2*c.hors,taille:z(Qe,f,39,e.slot),phase:z(Qe,f,40,e.slot)*Kl,allume:p,depart:p+Ce.brille}),l+=c.pas*(1-c.inegal+2*c.inegal*z(Qe,f,42,e.slot))}return s}const WQ={trace:[],tete:[]};let Ic=null;function HQ(e,t,n,o,r=WQ,s=e.avance){const i=o.boite,a=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${i.x}|${i.y}|${i.w}|${i.h}|${o.rayon}|${s}`;if(Ic&&Ic.tube===e&&Ic.cle===a&&Ic.sources===r)return Ic.etoiles;const c=uv(e),l=$d(o).point,f=Jt.depart.carte.etoiles,d=Math.ceil(Jt.depart.etoiles.max/ap),h=[],p=(C,E)=>({i:C,x0:0,y0:0,cible:E,de:"tour",allume:0,depart:0,arrivee:Wm,r0:f.r,a0:f.vif,taille:z(Qe,C,3,0),phase:z(Qe,C,4,0)*Kl});for(let C=0;C<ap;C++){let E=EE(e,t,n,C);if(E.length>d){const k=d/E.length;E=E.filter((S,T)=>z(Qe,C*10007+T,5,0)<k).slice(0,d)}E.forEach((k,S)=>h.push(p(C*10007+S,{ligne:C,z:k.z})))}const m=h.slice(),g=Ce.rond.etoiles;for(const C of jQ(s))for(let E=0;E<g;E++){const k=1e6+(C&4095)*1009+E;h.push(p(k,{rond:C,u:(E+z(Qe,k,8,0))/g}))}const y=Ce.tour,b=h.slice().sort((C,E)=>z(Qe,C.i,29,c)-z(Qe,E.i,29,c)||C.i-E.i);b.forEach((C,E)=>{const k=Math.min(y.morceaux-1,Math.floor(E*y.morceaux/b.length)),S=RE[k],T=l(zy+(S+z(Qe,C.i,28,c))/y.morceaux);C.x0=T.x,C.y0=T.y,C.allume=fM(k,y.morceaux)+xr.fond*.6*z(Qe,C.i,2,c),C.depart=C.allume+Ce.brille});const M=[],x=(C,E)=>m[Math.floor(z(Qe,C,E,c)*m.length)%m.length];m.length&&r.trace.forEach((C,E)=>{M.push({...x(E,22),i:2e6+E,x0:C.x,y0:C.y,de:"trace",allume:C.allume,depart:Math.max(C.allume+Ce.brille,uM+.1),r0:f.r,a0:f.vif,taille:C.taille,phase:C.phase})}),m.length&&r.tete.flatMap(C=>JQ(C)).forEach((C,E)=>{M.push({...x(E,23),i:3e6+E,x0:C.x,y0:C.y,de:"tete",allume:C.allume,depart:C.depart,r0:Uo.eclat.r,a0:1,taille:C.taille,phase:C.phase})});const A=Ce.rassemble.portee,w=[...h,...M].map(({i:C,...E})=>({...E,xe:E.x0+(n.x+z(Qe,C,30,c)*n.w-E.x0)*A,ye:E.y0+(n.y+z(Qe,C,31,c)*n.h-E.y0)*A}));return Ic={tube:e,cle:a,sources:r,etoiles:w},w}function YQ(e,t,n,o){if(!n.length)return null;const{cx:r,cy:s,f:i}=fo(t),a="ligne"in o?o.z:Math.max(_.proche,Math.min(_.loin,o.rond*_.longueur-e.avance));let c=n[0];for(const h of n)if(c=h,a>=h.z0)break;const[l,f]=Fi(c,a),d="ligne"in o?e.tour+(o.ligne+.5)*Kl/ap:e.tour+o.u*Kl;return{x:r+i*(Math.cos(d)+l)/a,y:s-i*(Math.sin(d)+f)/a,force:Math.pow(Math.max(0,1-a/_.loin),1.2)}}function IE(e,t,n,o){const r=Jt.depart.etoiles,s=nr((t-e.allume)/Math.max(.05,Math.min(.3,e.depart-e.allume))),i=nr((t-e.arrivee)/Ce.fond);if(s<=0||i>=1)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:0,pris:0};const a=Math.max(e.depart,Math.min(TE,e.arrivee-.001)),c=Math.max(0,Math.min(1,(Math.min(t,a)-e.depart)/Ce.rassemble.eparpille)),l=1-(1-c)*(1-c),f=e.x0+(e.xe-e.x0)*l,d=e.y0+(e.ye-e.y0)*l,h=nr((t-a)/Math.max(1e-6,e.arrivee-a)),p=cM(e.taille,e.phase,t);let m=e.r0+(r.r*.9-e.r0)*l,g=e.a0+(r.calme-e.a0)*l;m+=(r.r-m)*h,g+=(r.vif-g)*h;const y=Math.sin(h*Math.PI)*(e.phase/Kl-.5)*40,b=n-f,M=o-d,x=Math.hypot(b,M)||1;return{x:f+b*h-M/x*y,y:d+M*h+b/x*y,r:m*p.r,alpha:s*g*p.a*(1-i),eclat:h*(1-i),pris:h}}function _E(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1,cartes:null,avance:0,ciel:{x:0,y:0}}}function kw(e,t){return t(cr(e.graine))}function qE(e){return 1+e.chutes+e.refaits}function UE(e,t){const n=qE(t);if(n<=1)return e;const o=dd(e.traces.map((r,s)=>s),cr((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function OE(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*q}function XQ(e,t,n=!1){return!e||n||e.apresUnFaux?1:Math.min(1,OE(e,t)/av.fondu)}function Vy(e){return!e||e.depuis<0}function NE(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0,avant:"",roule:1,brise:-1};const o=OE(e,t)-(e.apresUnFaux&&!n?dM:0),{vient:r,tenue:s,part:i,roule:a}=av.etiquette,c=qE(e),l=`Essai ${c}`,f=String(c-1);if(o<0)return{texte:l,alpha:0,avant:f,roule:1,brise:-1};if(n){const p=o<s?1:1-(o-s)/i;return{texte:l,alpha:Math.max(0,p),avant:f,roule:1,brise:-1}}if(o>=s)return{texte:l,alpha:0,avant:f,roule:1,brise:o-s};const d=o<r?o/r:1,h=Math.max(0,Math.min(1,(o-a.de)/a.duree));return{texte:l,alpha:Math.max(0,Math.min(1,d)),avant:f,roule:1-(1-h)*(1-h)*(1-h),brise:o-s}}const KQ=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],ZQ=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function hM(e){return e.etape==="meme"?ZQ:KQ}function Lw(e,t){const n=Ss.couleurs;return e==="meme"&&t?n[t]:n[e]}function ej(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function QE(e){return e!=="retenir"}function Hm(e){return e!=="esquiver"}const tj=1/60,nj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function oj(e,t,n,o=!1){const r=Ss,s=((n-e.debut)*tj-t*r.entre)/r.allume;return o?s>=0?1:0:nj(s)}const Ym=(e,t,n)=>Math.max(t,Math.min(n,e)),Aa=(e,t,n)=>e+(t-e)*n,Ef=e=>{const t=Ym(e,0,1);return t*t*(3-2*t)},cg=Math.PI*2,rj=(e,t)=>(e%t+t)%t,lc=Ns+Math.round(Ue.zephyr.spirale*re.effondrement/q);function jE(e){return 1-(1-Ym((Lt(e)-lc)/(Lt(es)-lc),0,1))**2}function sj(e){const t=yr(e).effondrement,n=Ue.zephyr;return Ef((t-n.rouleDe)/n.rouleEn)}function lg(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function GE(e){const t=fo(e);return{...jm({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function ij(e,t){const n=t.sphere(e),o=GE(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Bs,s:n}}function aj(e,t,n){const o=Ue.zephyr,r=GE(n.cadre).r/Bs,s=Ef((Lt(e)-lc)*q/o.retrecit),i=n.sphere(Ns).r,a=i>0&&n.rFin>i&&t.r>0?Ym(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return Aa(Aa(1,o.fond,s),r,Ef((a-.25)/.75))}function zE(e,t){const n=Ue.zephyr,o=t.sphere(lc),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=rj(Math.PI/2-i,cg)+cg*n.tours,l=cj,f=Math.min(n.prise,l),[d,h]=VE(f,l,l);let p=2*cg*Jr.elan/Jr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const cj=Math.max(.1,(Lt(es)-Lt(lc))*q);function VE(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function lj(e,t){const n=Ym((Lt(t)-Lt(lc))*q,0,e.duree),[o,r]=VE(Math.min(Ue.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function Ew(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function pM(e,t,n,o=!1){const r=yr(e);if(e<Ns||r.entree>=1)return null;const s=Ue.zephyr,i=sj(e);if(o){const I=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:Nk(e),regard:1,alpha:1-r.entree,croise:!0,sx:I.x,sy:I.y}}const a=jE(e),c=n.sphere(e),l=Ef((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=zE(t,n),d=ij(e,n),h=Aa(s.plat,1,a),p=Aa(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+lj(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=aj(e,c,n),M=Ef(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=I=>Aa(Math.min(Math.max(0,I),x),x,M),C=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),k=A.y+w(t.y-A.y),S=A.y+A.h-w(A.y+A.h-t.y);let T=p;if(c.x>C&&c.x<E&&c.y>k&&c.y<S){const I=Ew(c,g,y,C,E,k,S),$=n.sphere(lc),R=Math.min(Math.max(0,t.x-A.x),x),U=Math.min(Math.max(0,A.x+A.w-t.x),x),O=Math.min(Math.max(0,t.y-A.y),x),J=Math.min(Math.max(0,A.y+A.h-t.y),x),W=Ew($,Math.cos(f.a0),Math.sin(f.a0),A.x+R,A.x+A.w-U,A.y+O,A.y+A.h-J),Y=Aa(Math.max(1,f.d0/W),1,M);T=Math.max(0,lg(p,-1e9,I*Y,s.borneDouce*M))}const P=lg(c.x+g*T,C,E,s.borneDouce*M),B=lg(c.y+y*T,k,S,s.borneDouce*M),F=Aa(1,s.regardTube,r.entree);return{x:P,y:B,echelle:b,roule:i,lisere:l,regard:F,alpha:1,croise:!1,sx:c.x,sy:c.y}}const Ko={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function uj(e,t,n){const o=e-t<Ko.memoire,r=e-n<Ko.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const fj=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],ds=[];let kr=null,Sw=!1;function dj(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function hj(){kr||(kr=document.createElement("canvas"),kr.className="etincelles",kr.setAttribute("aria-hidden","true"),document.body.appendChild(kr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(kr.width!==Math.round(t*e)||kr.height!==Math.round(n*e))&&(kr.width=Math.round(t*e),kr.height=Math.round(n*e));const o=kr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function pj(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function hn(e,t){return e+Math.random()*(t-e)}function Pn(e,t){const[n,o,r]=JE(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function JE(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function mj(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Ko.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,Pn(o,.85*r)),l.addColorStop(.35,Pn(o,.35*r)),l.addColorStop(1,Pn(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Ko.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,Pn(o,.45*r)),h.addColorStop(1,Pn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,Pn(o,.9*r)),p.addColorStop(1,Pn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function gj(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+hn(-.4,.4),n+hn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function Pw(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function yj(e,t,n,o){const r=n?1:-1,s=Math.floor(Ko.debit*o+Math.random());for(let i=0;i<s&&ds.length<Ko.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?hn(30,48):c==="gerbe"?hn(16,26):hn(Ko.vieMin,Ko.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;ds.push({x:e,y:t,vx:d?hn(-.4,.9)*r:hn(1.2,3.4)*r*f,vy:d?h*hn(1.1,2.3)*f:hn(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&ds.length<Ko.max+8){const i=Math.round(hn(34,56));ds.push({x:e,y:t-1,vx:hn(.15,.35)*r,vy:hn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function bj(e){e.lineCap="round";const t=[];for(let n=ds.length-1;n>=0;n--){const o=ds[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=hn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){ds.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=Pw(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(hn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+hn(-.5,.5),vy:o.vy*.5+hn(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=Pw(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)ds.length<Ko.max+12&&ds.push(n);e.globalAlpha=1}function WE(e){requestAnimationFrame(WE);const t=hj();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of fj){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&pj(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Ko.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=uj(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;mj(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(gj(t,l,f,o.meche),yj(l,f,o.bout==="droite",o.meche))}bj(t)}function xj(){Sw||dj()||typeof requestAnimationFrame!="function"||(Sw=!0,requestAnimationFrame(WE))}function vj(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function HE(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function mM(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function Mj(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function YE(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function wj(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:HE(r,i).trim(),boite:c,st:i})}return t}function Xm(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:HE(n,i),boite:s,st:i}}function XE(e,t){if(typeof requestAnimationFrame!="function")return null;const n=wj(e);if(!n.length)return null;const o=Math.min(...n.map(P=>P.boite.left)),r=Math.max(...n.map(P=>P.boite.right)),s=Math.min(...n.map(P=>P.boite.top)),i=Math.max(...n.map(P=>P.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const P of[y,M.canvas])P.width=f,P.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:P,boite:B,st:F}of n){M.font=mM(F),"letterSpacing"in M&&(M.letterSpacing=Mj(F)),M.fillStyle=F.color;const I=M.measureText(P),$=parseFloat(F.fontSize)||16;M.fillText(P,B.left,YE(I,$,B.top,B.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let C=1/0,E=-1/0,k=1/0,S=-1/0;for(let P=0;P<d;P++)for(let B=0;B<f;B++)(x[(P*f+B)*4+3]??0)<=8||(A.push(B),w.push(P),P<C&&(C=P),P>E&&(E=P),B<k&&(k=B),B>S&&(S=B));if(!A.length)return null;const T=vj(n.map(({boite:P})=>({haut:(P.top-p)*a,bas:(P.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:C,bas:E,gauche:k,droite:S,lignes:T}}function KE(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Zl=Oe.fil;function Aj(e,t,n,o,r,s,i,a,c,l){const f=Zl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function Cj(e){const t=Zl.effrite;return t.de+e/Math.max(1,Zl.points-1)*t.duree}function kj(e,t){const n=(t-1-e.tb)*q;if(n<0)return[];const o=[];for(let r=0;r<Zl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<Cj(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function Tw(e){return e.manges.every(Boolean)}function ZE(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*q/Zl.minceEn));return e.larg*(1+(Zl.mince-1)*n)}const eS=Math.PI*2;function gM(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function ca(e){return Math.abs(gM(e))}function kc(e){if(gM(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function yM(e){return Math.max(Ue.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function bM(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function Lj(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&l.push(d,h),y>=0!=b>=0){const M=y/(y-b);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function tS(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function xM(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*eS;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function cp(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function Ej(e){return OI(Ue.pas)*e}function nS(e,t){return{parts:Math.max(Ue.partsMin.rond,Math.round(eS*e/t)),anneaux:Math.max(Ue.anneauxMin,Math.round(e/t))}}function Sj(e,t,n,o){const{parts:r}=nS(n,o);return xM(e,t,n,Math.max(yM(n),3*r))}function oS(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Ue.bougeX*a:0,m=h%s?(i()-.5)*Ue.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function rS(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function Pj(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const Tj=1e-6;function Dj(e,t){const n=t.length/2,o=gM(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<Tj)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const Rj=1e-6,Bj=64;function Jy(e,t,n,o){const[r,s,i,a]=tS(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of oS(r,s,i,a,c,l,o)){const h=Dj(d,e);h.length&&ca(h)>Rj&&f.push(h)}if(f.length>=n||c*l>=Bj)return f;c++,l++}}function Fj(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function Dw(e,t,n,o){if(Pj(e))return Jy(e,t,n,o);const[r,s]=bM(e),i=Math.max(n,Math.round(Fj(e)/t)),a=Math.max(Ue.anneauxMin,Math.round(Math.sqrt(ca(e)/Math.PI)/t));return rS(r,s,e,i,a,o)}function Rw(e,t,n,o,r){const{parts:s,anneaux:i}=nS(n,o);return rS(e,t,Sj(e,t,n,o),s,i,r)}function Km(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function $j(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Km(e)&&!e.ar}function Ij(e){return Km(e)&&!!e.ar||e.t==="heart"}const vM=2;function lp(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function _d(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function qd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function _j(e,t,n,o){return qj(e,t,Ej(n),o).map(kc)}function qj(e,t,n,o){const r=e.y??0,s=Ue.partsMin;if(e.t==="dot"&&!e.ar)return Rw(e.x,r,(e.s??0)*.5,n,o);if(Km(e)&&!e.ar)return Dw(sS(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Os(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...oS(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??ye,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...Jy(f,n,s.forme,o),...Jy(d,n,s.forme,o)]}case"bomb":return Rw(e.x,r,_d(e),n,o);case"bombsq":{const i=qd(e),a=cp(e.x-i,r-i,2*i,2*i,3,Ue.pointsCoin);return Dw(a,n,s.carre,o)}default:return[]}}function sS(e){return kc(iS(e))}function iS(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return xM(e.x,t,n*.5,yM(n*.5));case"square":return cp(e.x-n/2,t-n/2,n,n,4,Ue.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return cp(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Ue.pointsCoin)}default:return[]}}function Uj(e,t){const n=e.y??0;if(Km(e))return[iS(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Os(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=aS(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ye;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=_d(e);return[xM(e.x,n,o,yM(o))]}case"bombsq":{const o=qd(e);return[cp(e.x-o,n-o,2*o,2*o,3,Ue.pointsCoin)]}default:return[]}}function aS(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const Bw=24,Oj=22,Wy=[12,21],cS=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${Wy.join(" ")}${cS.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function lS(e,t,n,o){const r=o/Bw,s=a=>t+(a[0]-Bw/2)*r,i=a=>n+(a[1]-Oj/2)*r;e.moveTo(s(Wy),i(Wy));for(const[a,c,l]of cS)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const MM=1.2;function Sf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Ud(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(H.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function uS(e,t,n,o,r,s,i=xm.lavis,a=Di.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,Sf(r,i.centre)),f.addColorStop(.75,Sf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),lS(e,t,n,o),e.fill(),e.globalAlpha=l*s*Di.opacite,e.strokeStyle=Ud(r,Di.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const Nj=(e,t,n)=>e+(t-e)*n,Qj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Oo(e,t,n,o,r,s,i){const a=Go.duree/q*(.7+.6*r())*(o.sorte==="obstacle"?Go.obstacle:1),c=(r()-.5)*2*Go.ecart,l=Go.loin*s*(.4+.6*r()),f=(r()-.5)*2*Go.tourne,d=n*q/Go.grandit,h=i===void 0?1:Go.grain*Nj(Go.petit,1,Qj(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function fS(e){return!1}function dS(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**Go.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function jj(e,t){return 0}function Fw(e,t){return 0}function ho(e){return e/re.ecranRef}const Mi=Ue.obstacles;function $i(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function Bu(e,t){if(e.t==="couloir")return Os(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ye;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function hS(e,t,n){return Bu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function Gj(e,t){let n=1/0;for(const[o,r,s,i]of Bu(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function $w(e,t,n){let o=n?1/0:-1/0;for(const r of Bu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function zj(e,t,n){return Bu(e,n).every(o=>o[2]<=t)}function Js(){const e=Yl(Ye,!1),t=Q.origine,n=Q.largeur||u.width,o=Q.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Dv(n,o,{x:e.x+t.x,y:e.y+t.y})}}function Od(e,t,n){return uc(e,t+e.ox,n+e.oy)}function uc(e,t,n){return a_(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const Hy=3;let Mh=null;function Vj(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Mh&&Mh.cle===o)return Mh.t;const r=Math.max(1,Math.ceil(n/Hy)),s=[];for(let a=0;a<=r;a++)s.push(Od(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Ue.bordNoir*s.length)-1)];return Mh={cle:o,t:i},i}function Iw(){return u.gcPhase!=="montee"||u.gcT<Ye?!1:u.gcT>=Vj(Js())}function Jj(e,t,n){const o=[];for(const[r,s,i,a]of Bu(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/Hy)),p=Math.max(1,Math.ceil((d-l)/Hy));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function Wj(e,t){let n=1/0;for(const[r,s,i,a]of Bu(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=Ge.proche*XI(n-Rv(t.H),t.dmax);return t_(o)}function Hj(e,t,n=u.gcT,o=!1,r=0){const s=Wj(e,t);if(s>n+r)return s;const i=Jj(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=Od(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function al(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:$i(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??$i(e):$i(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function pS(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),Z()?al(e,"palit",o,o,n):$j(e)?al(e,"fendu",o,-1,n):Ij(e)&&!(e.t==="heart"&&e.rare)?al(e,"entier",o,-1,n):al(e,"palit",o,o,n)}function mS(e){if((e.t==="bomb"||e.t==="bombsq")&&lp(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function Yj(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||mS(o),!o.gc)){if(!hS(o,e,t)){o.dead=!0;continue}o.gc=pS(o,n,!1)}}function Xj(e,t,n){mS(e),t.x0=e.x,t.y0=$i(e);for(const o of _j(e,u.height,ho(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function gS(){return 1-(1-Gs())*Ts()}function Yy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function Kj(e){return e.t==="gate"?(e.flash??0)>0?Ka:nt:H}function Xy(e,t){const n=Yl(u.gcT,!1);return n.r>Mi.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-Mi.margeSphere}function yS(e,t,n,o,r,s,i=0){const a=u.height,c=bS(t,-o,-r),l=i?c:Lj(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=bM(l),h=gS();return u.gcPremier.pieces.push({sorte:"eclat",p:Oo(f+Q.origine.x,d+Q.origine.y,n,{sorte:"obstacle"},s,ho(a),ca(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:Oe.elan*o,encre:Yy(Kj(e),h),terne:Yy(nt,h),trait:i}),!0}function Zj(e,t,n,o,r){const s=gS(),i=Yy(Pu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:Oo(n+Q.origine.x,o+Q.origine.y,t,{sorte:"obstacle"},r,ho(u.height)),rang:-1,larg:(e.s??0)*MM,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Di.large})}function eG(e){const[t,n,o,r]=tS(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function bS(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function tG(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=Js();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=al(c,"palit",t,t);else if(hS(c,n,o)&&zj(c,n,o))c.gc=pS(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-$i(c);if(l.px=c.x,l.py=$i(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!Wr(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=Hj(c,a,t,!m,m?Ue.fleches/q:0);m?g-t<=Ue.fleches/q&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(Ue.fleches/q)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=$w(c,o,l.sorte==="entier"),p=s&&(Gj(c,o)<Mi.pres||f>0&&h<Mi.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*q>=Oe.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*q>=Mi.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&Xj(c,l,e);const m=c.x-l.x0,g=$i(c)-l.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const A=bS(M.poly,m,g),[w,C]=bM(A);if(M.tb===1/0&&t>=l.tb&&(b||Od(a,w,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(Xy(w,C))M.avale=t;else{const E=yS(c,A,t,f,d,e);M.cache=E?t+Oe.relais:t}}!(M.avale>=0&&(t-M.avale)*q>=Mi.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!nG(c,l,t,f,d,e)&&f>0&&$w(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||Wr(c))&&(c.flash=(c.flash??0)-1)}function nG(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*MM/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(Xy(e.x,i)?t.avale=n:(Zj(e,n,e.x-o,i-r,s),t.cache=n+Oe.relais),!0)}const a=sS(e);return eG(a)?(Xy(e.x,i)?t.avale=n:(yS(e,a,n,o,r,s,e.ar?vM:0),t.cache=n+Oe.relais),!0):!1}function oG(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=al(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function rG(){for(const e of u.obs)e.gc&&(Wr(e)?e.dead=!0:delete e.gc)}function sG(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function wM(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*q/Mi.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*q/Oe.palit)):1}function iG(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*q/Mi.avale))}function xS(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Ue.fleches/q,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const Pf=(e,t,n)=>Math.max(t,Math.min(n,e)),cl=(e,t,n)=>e+(t-e)*n,AM=e=>{const t=Pf(e,0,1);return t*t*(3-2*t)},aG=Math.PI*2,t1=6,Qa=.001,Tf=.999,cG=Ye,Pl=Lt(Mc),vS=Lt(es)+ft.reforme/q,lG=Math.ceil(es+ft.reforme/q);function Ky(e,t=!1){return 0}function uG(e){const t=Lt(e);return t<Pl?t>=Qr()?1:0:(1-Pf((t-Pl)/(vS-Pl),0,1))**2}function _w(e,t=!1){return t?0:e>=Mc?1:0}function MS(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const wS=(()=>{const{x0:e,x1:t,y0:n,y1:o}=ft.boite,r=ft.pas,{queue:s,bec:i}=ft.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=Pf((d-s)/(i-s),0,1),m=Pf(ft.hasard*z(t1,l,f,0)+(1-ft.hasard)*p,.001,.999),g=MS(cG,Mc,b=>uG(b)>=m),y=Pl+(1-Math.sqrt(m))*(vS-Pl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=Bs,tr:y,an:aG*z(t1,l,f,1),loin:ft.loin+ft.plusLoin*z(t1,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of wS){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function fG(e){return[]}const AS=[0,1].map(e=>{const t=ft.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:ft.oeilDe+ft.oeilEn*z(t1,100+e,o,r)});return n});function CM(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const wi=2/ft.oeil;function dG(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Bs,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function hG(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function pG(e,t=!1){return[]}function kM(e){const t=yr(e).effondrement;return AM((t-Ue.zephyr.rouleDe-ft.detacheApres)/ft.detacheEn)}function mG(e){const t=ft.rentre/q;return AM((Lt(e)-(Pl-t))/t)}const Zy=MS(Ns,Mc,e=>kM(e)>0);function gG(e,t){const n=Mc-Zy+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=pM(Zy+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function yG(e,t){const n=Pf(t-Zy,0,e.long.length-1);return e.long[Math.floor(n)]}function bG(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:cl(e.xs[r],e.xs[s],i),y:cl(e.ys[r],e.ys[s],i)}}const Zm=e=>3.5*(1+.75*e);function xG(e,t,n,o){const r=kM(e),s=mG(e);if(r<=.01||s>=Tf)return null;const i=yG(o,e),a=Bs*t.echelle,c=Zm(t.peur)*t.echelle,l=ft.chevauche,f=1-AM(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=bG(o,m),[y,b]=n[h];return{x:cl(cl(g.x,y,f),t.x,s),y:cl(cl(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function qw(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const CS=2*Te.aller+Te.tenue,vG=Math.max(CS,Te.retard+1);function MG(e){return e<0||e>=CS?0:e<Te.aller?qw(e/Te.aller):e<Te.aller+Te.tenue?1:1-qw((e-Te.aller-Te.tenue)/Te.aller)}function wG(e){const t=Math.hypot(1,Te.haut);return[e*Te.portee/t,-.35*Te.portee/t]}function up(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=MG(s),[a,c]=wG(r);return[e+(a-e)*i,t+(c-t)*i]}function kS(e){return e<0?Vi:Su}const AG=9;function CG(e){u.smoke.push({x:u.birdX+e*AG,y:u.birdY-2,vx:e*Te.elan,vy:-1.6*Te.monte,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,pouvoir:e})}function Uw(e,t){return e<0?-1:(e===Te.retard&&CG(t),e+1>=vG?-1:e+1)}function kG(){if(u.apercu)return;const e=Ov()||H1(u.pretBleu,u.slowGauge,u.slowActive),t=Nv()||H1(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:Uw(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:Uw(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function LM(){return u.gcPhase==="montee"&&u.gcT>=Ye}const Df=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),eb=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function LS(){return 1-(1-Gs())*Ts()}function ES(e,t,n,o,r,s,i,a){const c=o/2,l=kc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Oo(t+Q.origine.x,n+Q.origine.y,r,{sorte:"vol"},a,ho(u.height),ca(l)),poly:l,v:0,encre:s,terne:i})}function Ow(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const Nw=new Map;function SS(e){const t=Nw.get(e);if(t)return t;const n=jh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;Ow(c,l,e,n*.75)&&r.push({x:c,y:l,encre:Ow(c,l,e)})}const s={pas:n,c:r};return Nw.set(e,s),s}function LG(e,t,n=u.gcT,o=Js(),r=Math.random){const{pas:s,c:i}=SS(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=Z(),f=Df(zi),d=eb(Df(nt),LS());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;Od(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&ES(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function PS(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Oe.relais}function EG(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!PS(e,n,t))return!1;return!0}function SG(e){return e.porte?Df(Ka):e.pouvoir!==void 0?Df(kS(e.pouvoir)):wv(e.glycine??0)}function PG(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%jh.fil!==0)return;const s=t.fil!==void 0?OM(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=SG(t),a=t.pouvoir!==void 0||!!t.porte;ES(e,t.x,t.y,Math.max(jh.grainMin,Math.min(jh.grainMax,s)),n,a?i:eb(i,o),eb(Df(nt),o),r)}let Zu=new Uint8Array(64);function TG(e,t=u.gcT,n=Js(),o=Math.random){const r=u.smoke;if(!r.length)return;Zu.length<r.length&&(Zu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=Od(n,d.x,d.y)<=t?1:0;Zu[f]=h,s+=h}if(!s)return;const i=Z(),a=LS(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Zu[f]===1;if(h&&!i&&PG(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>Zu[d]!==1)}const DG=I0.bouchee/q;function RG(e=Math.random){u.gcPremier=gv(),u.gcPremier.heuresEclats=OF(e),u.gcPremier.bandeau=NF(lL(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,xv,e),BG(u.gcPremier)}function BG(e){const t=Js(),n=Ws(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=uc(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>I1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=wd(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(Xm(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Md(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,uc(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>I1?1/0:l}}function TS(){u.gcPremier=gv()}function FG(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?$G(t,n,e):u.gcPhase==="effondrement"&&HG(t,n,e),u.gcPhase==="montee"&&KG(t),jG(t,n),LM()&&TG(t,n),XG(t,n),GG(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of kj(s,n))NG(t,s,a,i,n,e)}t.fils.some(Tw)&&(t.fils=t.fils.filter(s=>!Tw(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+DG>=n&&(o[r++]=i)}o.length=r}function $G(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=UG(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};eu(e,s)||tb(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!eu(e,s)&&wd(s)&&tb(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&Qw(e,t,n,"tawFerveur")}else Qw(e,t,n,"tawPauseBtn")}IG(e,t,n),_G(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&RS(e,t,o);for(const o of e.heuresEclats)o===t&&QG(e,t,n)}function IG(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=wd(i),f=l?Xm(l.n,l.i)?.boite:null,d=Ws();c=f&&f.width>0?uc(Js(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!eu(e,i)&&tb(e,t,n,i)}}}function _G(e,t,n){if(e.heuresCoeurs.size)for(const o of _C(Math.max(0,u.lives),EM(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Md(o)?.getBoundingClientRect(),i=Ws();r=s&&s.width>0?uc(Js(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&DS(e,t,n,o)}}function Qw(e,t,n,o){const r={sorte:"case",id:o};if(!eu(e,r)){e.aCacher.push({piece:r,des:t});for(const s of FS(r,Ws())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Oo(i,a,t,{sorte:"bandeau"},n,ho(u.height))})}}}function Ws(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function qG(){return Ru(u.gcT,!1)}function EM(e){const t=new Set(bq());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function UG(e,t,n){const o=_C(Math.max(0,u.lives),EM(e));return o.length?(DS(e,t,n,o[0]),!0):!1}function DS(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Md(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Ws();e.pieces.push({sorte:"coeur",p:Oo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,ho(u.height)),rang:o,larg:s.width,couleur:$S(getComputedStyle(r).color)??Pu})}function tb(e,t,n,o){const r=wd(o);e.aCacher.push({piece:o,des:t});const s=r?Xm(r.n,r.i):null;if(!s)return;const i=Ws(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Oo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,ho(u.height)),ch:s.ch,police:mM(s.st),couleur:Rf(Xi(s.st.color)??ao(H)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function RS(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<Oe.fil.vide)return;const f=Ws(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(Aj(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,qG(),ho(Q.hauteur),n==="bleue"?Vi:Su,Q.largeur>0?OG(Js()):void 0))}const OG=e=>(t,n)=>Math.min(I1,uc(e,t,n));function NG(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=ZE(t,r)*Oe.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Oo(a,c,r,{sorte:"cadre"},s,t.s,ca(b)),poly:kc(b),v:0,encre:Xi(t.couleur)??ao(t.couleur),terne:ao(nt)})}function jw(e,t){return Wr(e)||!!e.gc&&t>=e.gc.tb}function QG(e,t,n){const o=Oe.eclats,r=ye/o.mur,s=o.bout*r,i=ho(u.height),a=[],c=x=>x>o.marge&&x<u.width-o.marge;for(const x of u.obs)if(!(x.t!=="couloir"||x.dead||Ds(x)||jw(x,t)))for(const A of Os(x,u.height)){const[w,C,E,k]=A.rect;(c(w)||c(E))&&k-C>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of u.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||Ds(x)||x.bouncy||x.libre||jw(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[x,A,w,C]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,C-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*zl(f.x)-(f.vx0??0))*u.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=_d(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=qd(f),w=Math.floor(n()*4),C=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:C),h=x+(w===2?-A:w===3?A:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=kc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Gs();e.pieces.push({sorte:"eclat",p:Oo(y+Q.origine.x,b+Q.origine.y,t,{sorte:"bordDeMur"},n,i,ca(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Oe.elan*m,encre:Tl(ao(H),M),terne:Tl(ao(nt),M)})}function jG(e,t){const n=fG();if(LM()&&ft.actif,!n.length||Z())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const k=pM(t,{x:u.birdX,y:u.birdY},eM(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=Fu(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=dG(a,c.queue),g=Ts(),y=1-(1-Gs())*g,b=Tl(ao(H),y),M=Tl(ao(nt),y),x=Xi(Gl(Hr(),g))??ao(H),A=Rf(Tl(x,y)),w=ho(u.height),C=(k,S)=>{const T=k*h,P=S*p;return[r+T*f-P*d,s+T*d+P*f]},E=k=>{if(!hG(k.x,k.y,m))return;const[S,T]=C(k.x,k.y),P=S+Q.origine.x,B=T+Q.origine.y,F=k.s*i/2,I=kc([-F,-F,F,-F,F,F,-F,F]);let $=0;const R=()=>z(6,k.i,50,$++);e.pieces.push({sorte:"miette",p:Oo(P,B,t,{sorte:"zephyr"},R,w,ca(I)),poly:I,encre:b,terne:M,lisere:A})};for(const k of n)e.noirZephyr.has(k.i)||E(k)}function GG(e,t,n){const o=BS(t);if(!(!o||Z()))for(const r of o.segs)r.vole&&r.tb===t&&VG(e,t,n,r,o)}function BS(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Cl-1)return null;const n=u.gcCadre,o=Q.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=zG(n,e)}function zG(e,t){const n=Q.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:A_),c=e?.encre??(s&&Xi(s.borderTopColor))??ao(H),l=Tl(ao(nt),Gs()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Ws(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=C_(m,Math.max(0,p-a/2),Oe.cadre.pas),y=Js();d=L_(g,(b,M)=>uc(y,b,M),Cl,Wk),e&&(d=E_(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function VG(e,t,n,o,r){const s=kc(S_(o,r.largeur));e.pieces.push({sorte:"eclat",p:Oo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,ho(u.height),ca(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function JG(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function eu(e,t){return yq(t)||e.aCacher.some(n=>JG(n.piece,t))}function Gw(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function zw(e,t,n){const o=Xm(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:mM(o.st),couleur:Rf(Xi(o.st.color)??ao(H)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function FS(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=wd(e),o=n?zw(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Md(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...Gw(o,t),rang:e.rang,larg:o.width,couleur:$S(getComputedStyle(n).color)??Pu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=zw(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...Gw(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:Rf(Xi(r.borderTopColor)??ao(H)),barres:Rf(Xi(r.color)??ao(H))}]}default:return[]}}function WG(e=Math.random){Bm();const t=u.gcPremier,n=Ws(),o=[],r=d=>{if(eu(t,d))return;const h=FS(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=lL();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=Ue.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:Ns+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*re.effondrement/q),fait:!1}))}function HG(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||RS(e,t,r.cote);continue}if(!eu(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Oo(i,a,t,{sorte:"bandeau"},n,ho(u.height))})}}}}function YG(){for(const e of u.gcPremier.restes)e.fait=!0}function XG(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Oe.relais?!0:(Ty(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function KG(e){const t=Math.max(0,u.lives);for(const n of EM(e))n>=t&&ZG(e,n,!1)}function ZG(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):xq(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Xi(e){return JE(e)}function $S(e){const t=Xi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function ao(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Tl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function Rf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const IS=["montee","effondrement","entree","tube","choix","retour"],or=e=>IS.indexOf(e),ez=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function tz(){if(!Qs()){if(u.gcOuverture>=0){++u.gcOuverture>=lE&&oz();return}!u.gcGarde&&_1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&wc()),u.flightFrames>=u.gcA&&!yv(u)&&nz()}}function nz(){Qs()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&wc())}function oz(){Qs()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=_E(Math.floor(E1("tube")()*2**32)),u.gcTube=e2(),u.gcTube.avance=US(Ns),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,RG(),wc())}function e2(){const e=u.gcEssais??(u.gcEssais=_E(Math.floor(E1("tube")()*4294967296)));let n=kw(e,o=>I5(o,j1.actif,Jr.duree));if(tu()==="retenir"){const o=n.chemin;n=kw({graine:(e.graine^1540483477)>>>0},r=>I5(r,j1.actif,Jr.duree,o))}return QE(tu())||pv(n),n}function nb(){const e=u.gcTube;return u.gcChoix?u.gcChoix:!e?.arret||!u.gcEssais||!Hm(tu())?null:(ug?.tube!==e&&(ug={tube:e,ch:yE(UE(e,u.gcEssais),!0)}),ug.ch)}let ug=null;function tu(){return u.gcQuestion?.mode??null}function SM(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=ej(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&XR(r.mode),n.attend=!1,r.mode==="retenir"){const s=e2();EF(n,s),s.attend=!1,u.gcTube=s}else QE(r.mode)||pv(n)}const rz={effondrement:Ns,entree:Qk,tube:es};function sz(e){u.gcPhase=e;const t=rz[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{Yj(),WG(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&Rm(),u.relic&&u.relic.trem===void 0&&wc(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,Lv(.4));break}case"entree":oG(),YG();for(const n of ez)Ty({sorte:"case",id:n});Ty({sorte:"nom"});break;case"tube":{TS(),sG();const n=u.gcTube??(u.gcTube=e2());if(Am(n,0),n.peur=Ue.zephyr.peurTube,u.gcQuestion=null,!Z()){const o={x:u.birdX,y:u.birdY};DF(n,zE(o,eM(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&Hm(tu())&&(u.gcChoix=yE(UE(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,Cm(),_v(),D("tawStick")?.classList.add("on");break}}function _S(e){D("taw")?.classList.toggle("cadre-casse",e)}function qS(){return D("taw")?.querySelector(".g-cadre")??null}let ll=-1;function iz(e){const t=qS();if(e>=1){ll>=0&&t?.style.removeProperty("border-color"),ll=-1;return}const n=Math.round(Math.max(0,e)*100);n!==ll&&(ll=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function ob(){const e=Z();u.gcPhase==="retour"&&iz(eL(Cr(),e)),_S(X_(u,e))}function az(){_S(!1),ll>=0&&qS()?.style.removeProperty("border-color"),ll=-1}function ul(e){for(;or(u.gcPhase)<or(e);)sz(IS[or(u.gcPhase)+1])}function cz(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*q;return Vs(e)?t>=Math.max(oe.encre+Fs/1e3,lz):Z()?t>=Uo.disperse:e.verdict>=uz}const lz=JN(VN(CE)),uz=Math.max(2,Math.ceil(yQ/q));function Vw(e){const t=u.gcEssais;if(!t)return;e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,t.cartes=e?u.gcChoix:null,u.gcChoix=null,u.gcPhase="tube";const n=u.gcTube;u.gcTube=e2(),n&&(t.ciel=oN(t.ciel,n,u.gcTube)),t.avance=u.gcTube.avance,Id(t,u.gcT,Z())>=0&&(u.gcTube.retenue=0),D("tawStick")?.classList.add("on")}function fz(){t2();const e=sC*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const dz=Ns;function US(e){return(Lt(e)+1-Lt(es))*_.vitesse*q}function hz(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>dz||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function pz(){const e=u.gcChoix;if(Hm(tu())&&(!e||!Vs(e)))return;const t=oe.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function mz(e){if(!Qs())return;u.gcT++,hz(),or(u.gcPhase)<or("tube")&&(ul(v_(u.gcT).phase),FG(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(Am(u.gcTube,US(u.gcT)),u.gcTube.peur=xf(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")){const n=u.gcEssais;let o;t.chute>=0&&t.chute+1>=_.chute?Vw(!1):(o=Id(n,u.gcT,Z()))>=0?FQ(o)&&U5(t,0):(n?.cartes&&(n.cartes=null),U5(t,e),t.sortie>=0&&ul("choix"),!Hm(tu())&&t.sortie*q>=xC&&ul("retour"),u.gcChoix&&mQ(u.gcChoix),cz()&&(Vs(u.gcChoix)?ul("retour"):Vw(!0)))}if(u.gcPhase==="retour"){const n=Ly();if(++u.gcRetour,!n&&Ly()&&pz(),u.gcRetour>=F_){fz();return}}ob()}function gz(e){if(!(!Qs()||or(u.gcPhase)>=or(e))){if(e==="choix"){ul("tube"),ob(),SM("deux",!1),qF(u.gcTube);return}ul(e),BS(),ob()}}const yz=6;function ule(){!Qs()||or(u.gcPhase)>or("tube")||(or(u.gcPhase)<or("tube")&&gz("tube"),SM("deux",!1),_F(u.gcTube,yz))}function t2(){rG(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,TS(),_v(),fL(null),D("tawStick")?.style.removeProperty("opacity"),az();for(const e of rb)e()}const rb=[];function Nd(e){rb.includes(e)||rb.push(e)}const sb=Math.PI*2,n1=()=>(Q.hauteur||re.ecranRef)/re.ecranRef;function OS(e){const t=Ru(0,e);return{x:t.x,y:t.y}}function bz(e,t){const n=Q.largeur,o=Q.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function PM(e){if(e)return null;const t=UN(u);if(t<0||!Q.largeur||!Q.hauteur)return null;const n=OS(e),o=bz(n.x,n.y),r=NN(t,o,n1());return r?{o:r,x:n.x,y:n.y,anneaux:QN(r,o)}:null}function fg(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const Jw=new WeakMap;function xz(e){let t=Jw.get(e);return t||(t=document.createElement("canvas"),Jw.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function NS(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,sb),o>0&&e.arc(t,n,o,0,sb,!0)}function Ww(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),NS(e,r,s,a,l),e.clip();for(const[x,A,w,C]of c){const E=Math.max(x,g),k=Math.max(A,y),S=Math.min(w,b),T=Math.min(C,M);if(S-E<.5||T-k<.5)continue;const P=r+(E-r)/h,B=s+(k-s)/h;e.drawImage(t,P*p,B*m,(S-E)/h*p,(T-k)/h*m,E,k,S-E,T-k),zm(e.canvas,(S-E)*p,(T-k)*m)}e.restore()}function QS(e,t,n,o,r,s,i){if(!s.length)return;const a=oE(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];Ww(e,a,t,n,o,r,g,0,fg(o,r,g.a,g.b,t,n))}e.restore();return}const c=xz(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=fg(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)Ww(c,a,t,n,o,r,m,m.a,fg(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",NS(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),zm(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function vz(e,t,n,o){const r=St.point,s=GN(u,n1(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,sb);const i=Math.min(1,s.coeur/(r.coeur*n1()));e.lineWidth=2*r.contour*n1()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function Mz(e,t,n,o=Z()){if(u.gcOuverture<0)return;const r=PM(o);r&&QS(e,t,n,r.x,r.y,r.anneaux,!1)}function wz(e,t,n){if(u.gcOuverture<0)return;const o=PM(Z());if(!o)return;const r=Q.origine;QS(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const Az="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",j0=new Map;function Hw(){for(const e of j0.keys())e.style.removeProperty("translate");j0.clear()}function Cz(){const e=u.gcOuverture>=0?PM(Z()):null,t=e?D("lavisFond"):null;if(!e||!t){j0.size&&Hw();return}const n=t.getBoundingClientRect();for(const o of lo(Az)){let r=j0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},j0.set(o,r),Nd(Hw)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?e1(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function kz(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=Z(),n=OS(t);vz(e,n.x-Q.origine.x,n.y-Q.origine.y,t)}const Lz=60,Ez=5e3;let TM="",ib=null,Yc=null,$r=null,st=null,DM=null,Bf=null,RM="",nu=-1/0,ab=-1/0,ja=null,Ff=!1,Yw=0,Xw=0,Kw=!1;const Eo=[],fl=[];function cb(){st&&(st.width=0),st=null,DM=null,Bf=null,RM="",$r=null,Yc=null,TM="",ib=null,nu=-1/0,ab=-1/0,ja=null,Eo.length=0,fl.length=0}const Sz=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function Pz(){return Sz()&&u.gcT>=Ye-Lz?!0:(TM&&cb(),!1)}const Tz=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function jS(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function Zw(e,t,n){st||(st=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);st.width=Math.max(1,Math.ceil(e*o)),st.height=Math.max(1,Math.ceil(t*o));const r=st.getContext("2d");if(!r){st=null;return}r.setTransform(o,0,0,o,0,0),DM=n.peindre(r),Bf=n.teinte,RM=jS(Bf(e/2,t/2)),$r&&p_($r,n.astres),nu=Ye-1,Eo.length=0,fl.length=0}const un=new Float32Array(8),Dz={};function Rz(e,t){const n=$r,{i0:o,i1:r}=u_(n,nu,e);if(nu=e,r<=o||!st)return;const s=st.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=ho(t);for(let a=o;a<r;a++){const c=n.ordre[a];Ok(n,c,un),s.moveTo(un[0],un[1]);for(let y=2;y<8;y+=2)s.lineTo(un[y],un[y+1]);if(s.closePath(),!n.envol[c])continue;l_(n,c,un);const l=(un[0]+un[2]+un[4]+un[6])/4,f=(un[1]+un[3]+un[5]+un[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=un[y]-l,h[y+1]=un[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=Oo(l,f,d,{sorte:"ciel"},cr(f_(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||Eo.push({p:m,poly:h,couleur:jS(Bf?Bf(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function Bz(e){let t=0;for(const r of Eo)r.fin>e?Eo[t++]=r:fl.push(r.p);Eo.length=t;const n=I0.bouchee/q;let o=0;for(const r of fl)r.tb+r.T>e-n&&(fl[o++]=r);fl.length=o}function Fz(e,t,n,o){Kw||(Nd(cb),Kw=!0);const r=u.gcT;if((ib!==u.gcDefile||e!==Yw||t!==Xw)&&(cb(),ib=u.gcDefile,Yw=e,Xw=t,TM=`${e}x${t}`),!$r){if(Yc||(Yc=c_(e,t,Ru(Ye),Dz,Lk(Ge.envol*Ge.densite),Ez)),r>=Ye){for(let i=Yc.next();;i=Yc.next())if(i.done){$r=i.value;break}}else if(r!==ab){ab=r;const i=Yc.next();i.done&&($r=i.value)}}return ja=r,Ff=o,r<Ye||!$r?{pouls:0,peint:!1}:r>Qr()&&!Eo.length?(st&&(st.width=0),st=null,{pouls:Fw(),peint:!0}):((!st&&r<=Qr()||st&&r<nu)&&Zw(e,t,n()),!o&&st&&r>nu&&Rz(Math.min(r,Qr()),t),Bz(r),{pouls:Fw(),peint:!0})}const $z=[...Es.echos,[0,Go.opacite]],Iz={x:0,y:0,e:0,rot:0,u:0,vers:0},_c=new Map;function _z(e,t,n,o,r){const s=o.e*(1+Es.etire*o.u*o.u)*n,i=o.e*(1-Es.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function eA(e,t,n,o){const r=ja;let s=0;for(const i of t){if(o&&(r-i.p.tb<Es.echoDes*i.p.T||!fS(i.p)))continue;const a=dS(i.p,r-o*i.p.T,n.x,n.y,Iz);a&&(s||e.beginPath(),_z(e,i.poly,1,a,0),s++)}return s>0}function tA(){return!Ff&&st?st:null}function qz(e,t,n,o){const r=ja??u.gcT;if(lN(e,t,n),st){const s=e.globalAlpha;Ff&&(e.globalAlpha=s*(1-Tz((r-Ye)/(Qr()-Ye)))),e.drawImage(st,0,0,st.width,st.height,0,0,t,n),e.globalAlpha=s}return o&&!Ff&&Eo.length&&Uz(e,o),DM}function Uz(e,t){for(const s of _c.values())s.length=0;for(const s of Eo){let i=_c.get(s.couleur);i||(i=[],_c.set(s.couleur,i)),i.push(s)}for(const[s,i]of _c)i.length||_c.delete(s);const n=RM||Eo[Eo.length>>1].couleur,o=e.globalAlpha,r=NI();for(const[s,i]of $z)if(!(s&&!r)){if(e.globalAlpha=o*i,s){eA(e,Eo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of _c)eA(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function Oz(){return!$r||ja===null?null:Ff?ja>=Qr():h_($r,ja)}const Nz={x:0,y:0,e:0,rot:0,u:0,vers:0},$f=[...Es.echos,[0,Go.opacite]],nA=new WeakMap;function Qz(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(I0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=jj(s.p))}return Math.min(I0.poulsMax,e+o*I0.pouls)}function jz(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)Xz(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*q/Oe.palit;i<=0||(e.globalAlpha=i,dg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){zz();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-an((r-s.p.tb)*q/Oe.efface);if(i<=0)continue;e.globalAlpha=i,dg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}fS(s.p);for(let i=0;i<$f.length;i++){const[a,c]=$f[i];if(a)continue;const l=dS(s.p,r-a*s.p.T,t.x,t.y,Nz);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){Vz(i,a>0,s,l,f);continue}e.globalAlpha=c,dg(e,s,l,f)}}Jz(e)}e.restore()}function Gz(e,t){const n=u.gcCadre,o=u.gcT,r=u.gcPhase;if(!n||!n.segs.length||o<Cl||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-an((o-Cl)/(Wk-Cl)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const BM=$f.map(()=>[new Map,new Map,new Map]),GS=new WeakMap;function zz(){for(const e of BM)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function Vz(e,t,n,o,r){const s=Hz(n),i=Yz(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=BM[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&GS.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+Es.etire*o.u*o.u),d=o.e*(1-Es.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;l.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function Jz(e){for(let t=0;t<$f.length;t++){const n=$f[t][1],o=BM[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=vM,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?GS.get(s):void 0;l&&(e.globalAlpha=n*ft.lisereA,e.lineWidth=ft.lisere,e.strokeStyle=l,e.stroke())}}}}function dg(e,t,n,o){const r=n.e*(1+Es.etire*n.u*n.u),s=n.e*(1-Es.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=nA.get(t);i===void 0&&(i=YE(e.measureText(t.ch),t.corps,-t.h/2,t.h),nA.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":uS(e,0,0,t.larg,t.couleur,1,xm.cueilli,t.bord??Oe.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const hg=8,oA=new WeakMap,wh=new Map,Wz=512;function Hz(e){let t=oA.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},oA.set(e,t)),t}function Yz(e,t,n){const o=Math.max(0,Math.min(hg-1,Math.floor(n*hg)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=wh.get(s),r===void 0){const i=o/(hg-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,wh.size>=Wz&&wh.clear(),wh.set(s,r)}t.crans[o]=r}return r}function Xz(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*q/Oe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=ZE(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Et=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],me=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Rt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function ur(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Ki(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Dl=1-Xt.part,rA=Math.min(Xt.passage,Xt.part/2),fp={midi:Dl/2,crepuscule:Dl,minuit:Dl+Xt.part/2},Ah=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:fp.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:fp.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Et(e.haut),bas:Et(e.bas),encre:Et(e.encre),soleil:Et(e.soleil)}));function zS(e){let t=0;for(;t<Ah.length-2&&e>Ah[t+1].h;)t++;const n=Ah[t],o=Ah[t+1],r=ur((e-n.h)/(o.h-n.h));return{haut:me(n.haut,o.haut,r),bas:me(n.bas,o.bas,r),encre:me(n.encre,o.encre,r),soleil:me(n.soleil,o.soleil,r)}}function Qd(e){return e<=Dl?0:Math.min(ur((e-Dl)/rA),ur((1-e)/rA))}const VS=Et("#EEF1F5"),JS=Et("#1E2947"),Kz=me(VS,JS,Xt.haut),Zz=me(VS,JS,Xt.horizon),WS=Et("#141A33");function ou(e,t,n,o=0){const r=nV(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:lb(r.haut,eV,It.fonceHaut*o,It.encreCiel),bas:lb(r.bas,tV,It.fonceBas*o,It.encreCiel),contraste:r.contraste*(1+.15*o)}}const eV=Et("#0F1426"),tV=Et("#232B45"),sA=Et(H);function lb(e,t,n,o){if(iA(sA,me(e,t,n))>=o)return me(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;iA(sA,me(e,t,a))>=o?r=a:s=a}return me(e,t,r)}function HS(e){return lb(e,WS,It.nuee,It.encreMin)}function YS(e,t){return t<=0||e.nuit<=0?e:{...e,haut:me(e.haut,HS(e.haut),q$(t))}}function nV(e,t,n){const o=zS(e),{trou:r}=t;let s=me(o.haut,Et("#F2D6CC"),n*vs.force),i=me(o.bas,Et("#F7E4DC"),n*vs.force*.8),a=me(o.encre,Et("#5C1A10"),n*vs.encre);s=me(s,Et("#D9D7CF"),r*.9),i=me(i,Et("#E6E4DD"),r*.7),a=me(a,Et("#0B0B07"),r);const c=Qd(e),l=$t.contraste*(1+.6*r)*(1-FM(t))*(1+(Xt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=me(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,Kz),bas:f(o.bas,i,Zz),encre:f(o.encre,a,WS),soleil:o.soleil,contraste:l,hautJour:s}}function dp(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function iA(e,t){const n=dp(e),o=dp(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const oV=zS(fp.midi).haut;function ub(e,t){const n=(dp(e.haut)+.05)/(dp(oV)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Xt.suit*(1-aA(o)/aA(t))}function aA(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const XS=.28,rV=.163;function KS(e){return 1-Xt.teinte*Math.min(1,Math.max(0,e))}function Hr(){const e=xd(),t=YS(ou(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e),n=ub(t,XS)/KS(t.nuit);return Et(He).map(o=>Math.min(255,Math.round(o*n)))}function sV(e,t){const n=((e+t)/Xt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const $o=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function iV(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function FM(e){const{paliDefi:t,paliDedale:n}=$t;return e.defi*(t+(n-t)*(e.dedale??0))}const $M=667,jd=375,ZS=16,Ra=Math.ceil(Math.max(ZS,he.trait.long)*he.rouge.couchee*1.3)+4,e9=4,aV=Math.max(ZS,he.trait.long*1.5)+4;function cV(e){return 1+he.profondeur*(e-.5)}const lV=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),fb=10,hp=31,vo=(()=>{const e=Ki(hp),t=Ki(hp+2);return Array.from({length:lV},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:cV(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function uV(){const e=vo.length,t=Ki(hp+1),n=Ki(hp+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:t9(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function t9(e){return he.coups.tous*60*(.5+e())}const Q={defile:0,image:0,heure:$t.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Ki($t.graine+1),allure:$t.allureCalme,largeur:$M,hauteur:jd,pouvoirs:{bleu:0,rouge:0},pluie:uV(),couloirs:xO(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function db(e=Date.now()){const t=e/1e3/$t.duree;hb=pb!==void 0?pb:fV()?fp.minuit:null,Q.heure=hb??t%1,Q.jours=Math.floor(t)%Xt.lunaison}let hb=null,pb;function fle(e,t=Date.now()){pb=e,db(t)}function fV(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function n9(e){const{monte:t,tient:n,retombe:o}=vs;return e<0?0:e<t?ur(e/t):e<t+n?1:1-ur((e-t-n)/o)}function dV(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:K.active||K.injecting||u.injecting||ew()?1:0,dedale:ew()?1:0}}function hV(){const e=Q.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});Q.vols.push({x:Q.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function pV(e,t){const n=Q.hauteur,o=$o[e],r=_M(n)[e].pts,s=l9(t+Q.defile*o.vit,qM(e,n))/(n/jd);return r[Math.min(r.length-1,Math.round(s/2))].y}function mV(){const e=Q,t=Ki($t.graine+2+u.defisGagnes),n=Ln.plan,o=[.7,1,1.4][n],r=e.largeur*Ln.depuis,s=Math.ceil((Ln.oiseaux-1)/2)*12*o,i=Array.from({length:Ln.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:pV(n+1,r-m*Ln.serre)+4}}),a=e.largeur+40+s,c=(a-r)/($M*(1-Ln.depuis)+40+s),l=Math.round(Ln.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*Ln.cime,duree:l,oiseaux:i}}function gV(e,t,n){const o=n-t.rang*Ln.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=ur(r*3),c=Ln.serre+(1-Ln.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(Ln.battement-1)*l*(1-Math.exp(-o/l))/6,encre:ur(o/14)*ur((e.duree-o)/10)}}function yV(){const e=Q;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!Z()&&(e.feteAttente=Ln.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!Xv()?mV():e.fete&&++e.fete.age>Ln.etale+e.fete.duree&&(e.fete=null)}function bV(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:$t.allureCalme}function xV(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function o9(e,t){return{lx:e+2*Ra,ly:t+e9+aV}}function r9(){const e=Math.min(2,Q.largeur*Q.hauteur/($M*jd));return Math.min(vo.length,Math.round(he.gouttes*e*(1+F$())))}function vV(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function mb(e,t){return ur((e-t*he.tour)/(1-he.tour))}function MV(){const e=Q.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:Q.largeur+Ra+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function s9(e){let t=0;for(const n of Q.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function i9(e){const t=he.rideaux.largeur,n=(e+Q.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+Q.image*7e-4)}function wV(e,t){let o=0;for(let r=0;r<48;r++)o+=i9(e+(r+.5)/48*t);return o/48}function pg(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function a9(){return Math.min(vo.length,Math.ceil(r9()*(1+he.rideaux.part))+fb)}function AV(e){const t=Q,n=t.pluie,o=1/(he.fondu*60),r=xV();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=vV(t.image),i=.55+.45*XC(),a=(Cv()-ne.penteMin)/(ne.penteMax-ne.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=o9(t.largeur,t.hauteur),d=Z();!d&&--n.prochainCoup<=0&&(MV(),n.prochainCoup=t9(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-Ra)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=r9(),p=wV(-Ra,l),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=a9();for(let b=0;b<y;b++){const M=vo[b],x=mb(t.pouvoirs.bleu,M.tour),A=mb(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,C=n.x[b]*l-Ra,E=n.coups.length?s9(C):0,k=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),S=s+he.ecartPente*.3*M.dp+.9*E,T=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),P=1.2+M.v,B=w*k+A*i*P,F=w*(T-S*k)-A*i*c*P,I=w*(1+he.profondeur*(1.2*M.z-.6))+A,$=F+(x*he.bleu.remonte-I*he.emport)*e,R=n.x[b]+$/l,U=n.y[b]+B/f;n.x[b]=R-Math.floor(R),n.y[b]=U-Math.floor(U),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=B>.01?F/B:0;const O=he.rideaux.part*(i9(n.x[b]*l-Ra)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+O)+fb/2-b)/fb))}}function CV(){const e=Q;e.image++;const t=1/($t.passage*60),n=dV();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=vs.monte+vs.tient+vs.retombe&&(e.coupAge=-1)),e.allure+=(bV()-e.allure)*$t.lissage;const o=e.allure*(1-$t.freinDefi*e.etats.defi);e.defile+=o,e.heure=hb??e.heure+1/($t.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Xt.lunaison);const r=Xv();B$(Qd(e.heure),e.largeur,e.defile,r),!Z()&&e.alea()<$t.vols/3600&&!r&&hV();for(const s of e.vols)s.x-=.35+o*$o[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),yV(),AV(o),wO(e.couloirs)}let ns=null;function IM(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function cA(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Ch=null;function _M(e){if(Ch&&Ch.H===e)return Ch.plans;const t=Ki($t.graine),n=$o.map((o,r)=>{const s=iV(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Ch={H:e,plans:n},n}const kV=14,LV=e=>(30+150*(1-$t.brume))*(e/375),EV=()=>.06+.3*(1-$t.brume);function SV(e){return 1+$t.flou*e.flouMul*.5}function PV(e,t,n){const o=SV(e),r=IM(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])cA(i,a,h,0,n),i.fill();const c=kV,l=LV(n),f=EV(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])cA(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function TV(e,t){if(ns&&ns.W===e&&ns.H===t)return ns;const n=IM(e,t);if(!n)return null;let o=ns&&ns.H===t?ns.masques:null;if(!o){const r=_M(t);o=[];for(let s=0;s<$o.length;s++){const i=PV($o[s],r[s],t);if(!i)return null;o.push(i)}}return ns={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},ns}let kh=null;function c9(e){if(kh&&kh.H===e)return kh.m;const t=e/jd,n=_M(e),o={vit:$o.map(r=>r.vit),periode:$o.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return kh={H:e,m:o},o}function qM(e,t){return $o[e].periode*(t/jd)}const l9=(e,t)=>(e%t+t)%t;function Rl(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:l,H:f,bx:d}=t,h=qM(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,l,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-l9(o,h);m<l;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Rt(r),d.fillRect(0,0,l,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,l,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,l,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,l,f)}let mg=null;const gg=new WeakMap;function u9(e){if(!gg.has(e)){if(!mg){const t=IM(160,160);if(!t)return null;const n=Ki(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);mg=t[0]}gg.set(e,e.createPattern(mg,"repeat"))}return gg.get(e)??null}const DV=Et(Vi),RV=Et(Su);function f9(e,t,n,o){const r=Q.pluie,s=a9(),{lx:i,ly:a}=o9(t,n),c=w=>r.x[w]*i-Ra,l=w=>r.y[w]*a-e9,f=(w,C,E=1)=>{const k=c(w),S=l(w);e.moveTo(k,S),e.lineTo(k-r.couche[w]*C*E,S-C)},d=gO(),{x:h,y:p}=Q.origine,m=w=>!!d?.dedans(c(w)-h,l(w)-p,vo[w].l*vo[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=ZL();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-mb(y,vo[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<he.plans;w++){const{encre:C,epaisseur:E}=pg(w);e.lineWidth=E,e.strokeStyle=Rt(o,C),e.beginPath();for(let k=0;k<s;k++){const S=vo[k];S.plan===w&&b(k)===1&&g(k)&&!m(k)&&f(k,S.l*S.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Rt(o,C*(1-d.k)),e.beginPath();for(let k=0;k<s;k++){const S=vo[k];S.plan===w&&b(k)===1&&g(k)&&m(k)&&f(k,S.l*S.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const C=b(w);if(C<=0||C>=1||!g(w))continue;const E=vo[w],{encre:k,epaisseur:S}=pg(E.plan),T=m(w)?1-(d?.k??0):1;T<=0||(e.lineWidth=S,e.strokeStyle=Rt(o,k*C*T),e.beginPath(),f(w,E.l*E.kz,T),e.stroke())}if(Q.pouvoirs.bleu<=0&&Q.pouvoirs.rouge<=0)return;const M=me(o,DV,he.pigment),x=me(o,RV,he.pigment),A=he.bleu.point;e.strokeStyle=Rt(x,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,vo[w].l);e.stroke(),e.fillStyle=Rt(M,he.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const C=c(w),E=l(w);e.moveTo(C+A,E),e.arc(C,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const C=r.bleu[w],E=r.rouge[w],k=b(w);if(k<=0||C===0&&E===0||(C===1||E===1)&&k===1)continue;const S=vo[w],T=pg(S.plan),P=1-C-E,B=me(me(o,M,C),x,C<1?E/(1-C):0),F=k*(P*T.encre+C*he.bleu.encre+E*he.rouge.encre),I=S.l*(P*S.kz+E);I>.3&&(e.strokeStyle=Rt(B,F),e.lineWidth=P*T.epaisseur+C*.7+E*.9,e.beginPath(),f(w,I),e.stroke()),C>0&&(e.fillStyle=Rt(B,F),e.beginPath(),e.arc(c(w),l(w),Math.max(.35,A*C),0,7),e.fill())}}function BV(e,t,n,o){const r=t.k;e.strokeStyle=Rt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=Q.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function FV(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=gV(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Rt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function d9(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/Dl));return{sx:e*.72,sy:t*(.42-.22*o+.3*Qd(n)),mx:e*.2,my:t*.2}}function $V(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function IV(){return!!u.dlLab||Xv()||u.gcOuverture>=0}function _V(){const e=Z()?0:n9(Q.coupAge),t=ou(Q.heure,Q.etats,e,xd());return[...t.bas,...t.encre,255*FM(Q.etats),...rN(u,Oz())]}function qV(e){return e<.7?ur(e/.7):ur((1-e)/.3)}function h9(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function Bl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=h9(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,Rt(r,.55*$t.brume*qV(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function UV(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),f9(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function OV(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=h9(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),Bl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function NV(e,t,n,o,r,s,i,a){const{W:c,H:l}=t,f=$o[n],d=Q.defile*f.vit,h=me(r,s,Math.min(1,i*f.prof));if(a){const A=O_(n,o);if(A<=0)return;Rl(e,t,n,d,h,0,A),Bl(e,f,c,l,r,A);return}const p=c9(l),m=l/qy,g=U_(n,o,c,l,WO(p,n)*m);if(!g)return;if(g.sec){Rl(e,t,n,d,h),Bl(e,f,c,l,r);return}const y=xe.monts,b=me(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=me(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:qM(n,l),crete:A=>JO(p,n,A/m)*m,perle:M,grain:null};Rl(e,t,n,d,b,0,1,A=>bN(A,c,l,{...x,grain:u9(A)},g)),Bl(e,f,c,l,r,g.brume)}function p9(e,t,n,o,r,s,i,a){const c=Q,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Rt(g)),A.addColorStop(1,Rt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=Qd(c.heure),{sx:C,sy:E,mx:k,my:S}=d9(n,o,c.heure);if(w<.99&&(e.fillStyle=Rt(me(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(C,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Xt.lueur>0){const P=Xt.lueurPortee*p,B=e.createRadialGradient(k,S,6*p,k,S,P);for(let F=0;F<=8;F++)B.addColorStop(F/8,Rt(If,.55*Xt.lueur*m*Math.pow(1-F/8,2)));e.fillStyle=B,e.fillRect(k-P,S-P,P*2,P*2)}const T=me(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Rt(me(T,If,m)),$V(e,k,S,16*p,sV(c.jours,c.heure)),e.fill(),uy(e,n,o,l,p,1),Rl(e,t,1,c.defile*.04,me(y,b,Math.min(1,x*.35)),o*.7),V$(e,n,o,l,HS(g),a,c.defile,c.image),sk(e,l,p,0,y,c.defile,f),A}const yg=8;function QV(e,t,n,o,r,s,i){const a=Q,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Qd(a.heure),{sx:y,sy:b,mx:M,my:x}=d9(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,C=me(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),k=me(me(f,d,Math.min(1,p*1.7)*(1-r*.7)),If,c),S=Xt.lueurPortee*m;return{peindre:T=>p9(T,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(T,P)=>{const B=(Math.min(yg-1,Math.floor(Math.max(0,P/n)*yg))+.5)/yg;let F=me(l,f,B);A>0&&Math.hypot(T-y,P-b)<A&&(F=me(F,C,E));const I=Math.hypot(T-M,P-x);return c>.01&&Xt.lueur>0&&I<S&&(F=me(F,If,.55*Xt.lueur*c*Math.pow(1-I/S,2))),I<16*m&&(F=k),F},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function jV(e,t,n){if(t<1||n<1)return;const o=TV(t,n);if(!o)return;const r=Q,s=Z(),{trou:i}=r.etats,a=FM(r.etats),c=a/$t.paliDedale,l=s?0:n9(r.coupAge),f=xd(),d=ou(r.heure,r.etats,l,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=_N(n,r.defile,()=>c9(n),s),M=Pz()?Fz(t,n,()=>QV(o,t,n,l?ou(r.heure,r.etats,0,f):d,c,i,f),s):null,x=cN(e,t,n,r.origine,Qz(M?.pouls??0,s));if(x?.couvre){e.save(),uN(e,x,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-It.defi*r.etats.defi),C=I$(w,A),E=M?.peint?qz(e,t,n,x?.sphere??null)??e.createLinearGradient(0,0,0,n):p9(e,o,t,n,d,{lueurs:C,attenue:w},{ef:c,et:i},f),k=u.gcPhase==="retour"?Cr():null;for(let P=0;P<$o.length;P++){const B=$o[P];if(k!==null)NV(e,o,P,k,m,g,y,s);else if(!b)Rl(e,o,P,r.defile*B.vit,me(m,g,Math.min(1,y*B.prof))),Bl(e,B,t,n,m);else if(!b.parti[P]){const I=me(m,g,Math.min(1,y*B.prof)),{dec:$,opacite:R}=b,U=tA();Rl(e,o,P,$[P],I,0,R[P],null,U),U?OV(e,o,B,m,R[P],U):Bl(e,B,t,n,m,R[P])}const F=me(m,g,Math.min(1,y*(B.prof+.25)));for(const I of r.vols)I.plan===P&&BV(e,I,n,F);r.fete&&r.fete.plan===P&&FV(e,r.fete,me(m,g,Math.min(1,y*(B.prof+.25)*Ln.encre))),P===0?(uy(e,t,n,C,A,.35),sk(e,C,A,1,m,r.defile,w)):P===1&&uy(e,t,n,C,A,.12)}const S=y/(1-a)*Tn.encre;if(PO(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:$o.map(P=>Rt(me(m,g,Math.min(1,S*P.prof)))),image:r.image}),!s){const P=me(me(m,g,Math.min(1,y*1.8)),Q1,.5*_$(C)),B=b?tA():null;B?ZL()<1&&UV(e,o,P,B):f9(e,t,n,P);const F=me(m,g,Math.min(1,y/(1-a)*1.8));TO(e,r.couloirs,r.origine.x,r.origine.y,I=>Rt(F,I))}const T=u9(e);if(T&&(e.fillStyle=T,e.fillRect(0,0,t,n)),x){Gz(e,s),jz(e,x.sphere,s);const P=tM(u,s);DN(e,t,n,x.sphere,P),mN(e,x,t,n,Rt(g)),RN(e,t,n,x.sphere,P)}if(Mz(e,t,n,s),i>.01){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(0,0,0,0)"),P.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}if(l*vs.bords>.005){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(150,30,20,0)"),P.addColorStop(1,`rgba(150,30,20,${(.18*l*vs.bords).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}k!==null&&x&&xN(e,t,n,k,p,m,If,s,P=>pN(P,x,t,n)),e.restore()}const If=Et(He),Be={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Fu(){return e$(u.smokeTimer,u.agite,u.penche)}function GV(e){const t=Math.abs(e),{min:n}=Be.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function zV(e){const[t,n]=a$(e);return[t+Be.recul,n*(1-Be.recul/4)]}function VV(e){const t=Fu(),[n,o]=e==="queue"?zV(t.queue):c$[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function lA(e,t,n,o,r){const[s,i]=VV(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function JV(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),lA("queue",o.queue,Be.vie,Be.eventail,n);const r=GV(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Be.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Be.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);lA(r.de,o.filPointe,i,a,n)}function ru(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function UM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function m9(e){const t=Be.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function g9(e){return 1-UM((ru(e)-m9(e))/Be.bascule.fondu)}function y9(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function WV(e){return UM(y9(e))}function HV(){const e=Be.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=m9(n);if(ru(n)<o)continue;n.defait=!0;const r=n.large??Be.eventail,s=e.chance*(r/Be.eventail)*(n.dePointe?Be.pointe.bouffees:1);if(Math.random()>=s)continue;const i=OM(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Be.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Be.eventail)*Math.max(e.col,b9(n))-i),a:km*(n.life/n.maxLife)*e.densite,fondu:Be.bascule.fondu*n.maxLife,avance:(ru(n)-o)/Be.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function YV(e){return Math.min(1,(e.debut??Be.bascule.debut)+(e.avance??0)*Be.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function XV(e){return Q.pluie.coups.length?s9(e+(Q.largeur-u.width)/2):0}function KV(){if(Z())return;const e=Be.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?YV(n):ru(n),e.depart),r=XV(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Be.coup.agite*r)*i*o,n.x-=Be.coup.etire*r*o,n.bulle){const a=UM(y9(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function OM(e){const t=e.large??Be.eventail,n=e.dePointe?Be.pointe.trait:Be.trait;return(n+(t-n)*Math.pow(ru(e),Be.courbe))*b9(e)*(1-Be.bascule.amincit*(1-g9(e)))}function ZV(e,t){const n=Be.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function b9(e){const t=Be.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(ru(e),t.depart)*(2*r-1)}function eJ(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=OM(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let _t=Bt;function x9(e,t){const n=_t;_t=e;const o=t();return _t=n,o}function Er(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=vv(e),s=Mv(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=_t;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,_t=h/n;const p=t();return u.birdX=f,u.birdY=d,_t=h,p}function v9(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return q1(u.birdX,u.birdY,_t,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return q1(u.birdX,u.birdY,_t,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<(_t+n)*(_t+n)}function M9(){const{birdX:e,birdY:t}=u,n=_t*.7;return[[e,t],[e-_t,t],[e+_t,t],[e,t-_t],[e,t+_t],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function NM(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ye,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of M9())if(iy(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||iy(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function tJ(e){const t=NC(e);for(const[n,o]of M9())if(iy(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function QM(e){return yd(e,u.height).some(([t,n,o,r])=>q1(u.birdX,u.birdY,_t,t,n,o-t,r-n))}function uA(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<(_t+t)*(_t+t)}function nJ(e,t){return q1(u.birdX,u.birdY,_t,e.x-t,(e.y??0)-t,t*2,t*2)}function w9(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??ye;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+_e()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+_e()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function oJ(){ra("ramassable");const e=u.width+22;u.relic={x:e,y:w9(e,13),s:13,bob:0,rot:0}}function rJ(){ra("ramassable");const e=u.width+22;u.braise={x:e,y:w9(e,11),s:11,bob:0,rot:0}}const gb={taille:15,pousse:2.4};function sJ(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<gb.taille}function iJ(e){if(!Er(e,()=>v9(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Bt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Rs(e),e.vx0=r*gb.pousse,e.vy0=s*gb.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function aJ(){if(u.svPhase==="none"){bv(u)||(u.svTimer--,u.svTimer<=0&&cJ());return}u.svT++,u.svPhase==="salve"&&u.svT>=En.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=En.repit&&(u.svPhase="none",u.svT=0,md(u,"sv"))}function cJ(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,wc(),Rm()}function lJ(){return u.svPhase==="repit"}function uJ(e){return Math.max(En.intervalleMin,Math.round(e/En.cadence))}function fJ(){return Math.max(En.mecheMin,xk(io(En.pres,En.loin)))}function dJ(e){const t=e<En.carrees,n=t?e/En.carrees:(e-En.carrees)/(1-En.carrees),o=n<En.gigognes?"gigogne":n<En.gigognes+En.muettes?"muette":"simple";return{carree:t,variante:o}}function hJ(e,t,n,o,r=En.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function pJ(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const fA={meche:fJ,hauteur:(e,t)=>hJ(e,pJ(),t,u.height-t)};function mJ(){ra("decor");const{carree:e,variante:t}=dJ(_e());e?Jh(t,fA):Vh(t,fA)}function gJ(){u.bouOn=!1,u.bouT=0,u.bouPh=0,w$()}function yJ(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=ne.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function A9(){Nv()&&yJ()}function yb(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function bJ(e){return x9(ne.r,()=>Er(e,()=>e.t==="gate"?NM(e):QM(e)))}function C9(e){const t=e.w??ye,n=V(u.birdX,e.x,e.x+t),o=e.t==="couloir"?yd(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=V(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function jM(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:BB})}function xJ(e){const[t,n]=C9(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},Av(Math.atan2(n-u.birdY,t-u.birdX),.75),gf(t,n,Math.sign(t-u.birdX)||1,0,.35)}function vJ(e,t){const n=e.w??ye,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(tL(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function k9(e,t){const[n,o]=C9(e),r=t.length;e.t==="couloir"?Ey(e,t):vJ(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ne.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),z5(a.x,a.y??0),z5(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;gf(n,o,s,0,1),Av(Math.atan2(o-u.birdY,n-u.birdX),1),kv(n,o,ne.trophMur),jM(ne.ptsMur,n,o)}function MJ(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Rs(e),e.tnTouche=1,e.vx0=t*ne.push,e.vy0=n*ne.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*ne.r,s=u.birdY+n*ne.r,i=!e.bouCompte&&e.bouLife===void 0;Av(Math.atan2(n,t),i?.6:.25),gf(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,kv(r,s,ne.trophObjet),jM(ne.ptsObjet,r,s))}function wJ(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||Ds(t)||Wr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&bJ(t)&&xJ(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=ne.r+yb(t);r>=s||MJ(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function AJ(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function CJ(){const e=x$().length,t=Math.min(ne.popRMax,ne.popR0+ne.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||Ds(o)||Wr(o)||!AJ(o))continue;if(o.t==="couloir"||o.t==="gate"){x9(t,()=>Er(o,()=>o.t==="gate"?NM(o):QM(o)))&&k9(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+yb(o))continue;if(i<t*ne.popDetruit){o.dead=!0,gf(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(kv(o.x,o.y??0,ne.trophObjet),jM(ne.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Rs(o),o.tnTouche=1;const a=1-i/(t+yb(o));o.vx0=r/i*ne.push*(.8+.9*a),o.vy0=s/i*ne.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,ne.popRepit),Lv(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;gf(u.birdX+Math.cos(r)*ne.r,u.birdY+Math.sin(r)*ne.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ne.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function kJ(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,Lv(.4)):(u.bouPh+=ne.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/ne.dur),wJ(),u.bouT<=0&&(u.bouOn=!1,CJ())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=ne.fisDur&&k9(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));M$()}function LJ(){u.slowWave=Yt.dur,u.slowGraine=Math.random()}function su(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function pp(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Yt,a=u.height,c=su(e/i)*su((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function L9(e){const{veines:t,veineL:n}=Yt,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function E9(){return Yt.dur-u.slowWave}const EJ=new Set(["mote","dislo","bcercle","betoile","batt"]);function S9(e,t,n,o){return su((u.width-e)/n)*su(t/o)}function SJ(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||EJ.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Os(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ye),a=S9(o.x,i,Yt.ecluseAmont,Yt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ye,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=dA(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=qa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:dA(r,i,c)})}return{ecluses:t,cailloux:n}}function dA(e,t,n){const o=n+Yt.caillouPad;return S9(e,t,o*Yt.caillouAmont,o*Yt.caillouAval)}function bb(e,t,n,o,r){return e<t?su(1-(t-e)/o):e>n?su(1-(e-n)/r):1}function xb(e,t,n){const o=Yt;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*bb(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*bb(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:GM(t,r,n)}}function PJ(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Yt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function GM(e,t,n){const o=Yt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-bb(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function P9(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Yt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function TJ(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Yt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function DJ(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Yt,r=TJ(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=E9();let p=f;for(let b=0;b<3;b++)p=f-pp(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+pp(p,l,h),y=xb(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:P9(L9(p),m,h)*GM(l,f+y.y-g,e)})}}function RJ(e,t){const{caillouPousse:n,caillouPousseR:o}=Yt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function BJ(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=Yt,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=E9();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=L9(g.ligne),b=xb(g.ligne+pp(g.ligne,g.hx,m),g.hx,t),M=PJ(h*(l+(f-l)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const C=A>u.width;C&&(A-=u.width,w-=u.width);const k=xb(g.ligne+pp(g.ligne,A,m),A,t).y-g.hy,S=C?k:Math.max(-2,Math.min(Yt.glisse,k));g.y+=S,g.x=w,g.hx=A,g.hy+=S,g.lum=P9(y,g.ph,m)/M.tasse;const T=g.x-u.birdX,P=g.y-u.birdY,B=T*T+P*P;if(e&&B<d&&B>.01){const F=Math.sqrt(B),I=(1-F/r)*s;g.vx+=T/F*I,g.vy+=P/F*I}e&&RJ(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=GM(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function FJ(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=SJ();e&&(DJ(t),u.slowWave--),BJ(e,t)}const T9=Math.PI/180;function rr(e,t=0,n=1){return e<t?t:e>n?n:e}function hA(e){const t=rr(e);return t*t*(3-2*t)}function n2(e=et.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=sn(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return rr(1-(o-n)/Math.max(1,r-n))*t.fade}function $J(e){return et.loin*Math.pow(et.pres/et.loin,rr(e))}function D9(){if(u.apercu)return 0;if(u.tnPhase==="warn")return et.pressent*Math.min(1,u.tnWarn/Qh);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(et.pressent+(1-et.pressent)*n2())}function R9(e=!1){return e?D9():u.peur.effroi}function IJ(e,t,n=!1){const o=R9(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+sn()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return B9(e,t,a/l,c/l,o)}function B9(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const G0=["Non","!"],mp=.3,F9=5,$9=3.5,I9=sv,Ir=3,pA=56,mA=20;function vb(e,t,n,o){return e*(t+n+o*mp)+Math.max(0,e-1)*2*o*mp}function _J(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*mp,i:1}),s+=t+n+3*o*mp;return r}function _9(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function gA(e){if(Math.cos(e)<-.9)return!1;const t=I9+_9(e,pA,mA)+et.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=Ir+pA/2,s=Ir+mA/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function qJ(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*et.eventail*T9;let c=a;if(!gA(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&gA(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function UJ(e=Math.random){const{peur:t}=u;t.effroi+=(D9()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=n2();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/$J(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<et.maxi&&qJ(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<et.duree)}}function OJ(e,t,n,o){const r=rr(e.age/et.duree),s=1+et.grossit*e.p,i=et.corps*s,a=t*s+2*F9,c=i+2*$9,l=1-Math.pow(1-r,3),f=hA(e.age/5),d=I9+_9(e.a,a,c)*f+et.elan*e.loin*l;return{x:rr(e.x+Math.cos(e.a)*d,Ir+a/2,n-Ir-a/2),y:rr(e.y+Math.sin(e.a)*d,Ir+c/2,o-Ir-c/2),l:a,h:c,corps:i,echelle:f*(1+et.rebond*Math.sin(Math.PI*rr(e.age/11))),rot:e.penche*et.penche*T9*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-hA((r-.6)/.4))}}function NJ(e){return e<=0?0:e<.34?1:e<.67?2:3}function q9(e,t,n,o){const r=et.corps+2*$9,s=t-18-r<Ir,i=e+12+n>o-Ir;return{x:rr(i?e-12-n/2:e+12+n/2,Ir+n/2,o-Ir-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const QJ=F9;function jJ(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=rr(r-c-5,0,7);if(l<1.5)return null;const f=a?rr(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:rr(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function _f(e,t=0,n=1){return e<t?t:e>n?n:e}function bg(e){const t=_f(e);return t*t*(3-2*t)}function GJ(){return u.injecting||u.dlLock?0:n2(zt.portee)}function zJ(e){return zt.videLoin*Math.pow(zt.videPres/zt.videLoin,_f(e))}function VJ(e){return zt.cadLoin*Math.pow(zt.cadPres/zt.cadLoin,_f(e))}function JJ(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(sn()*1.5,r-sv),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function WJ(){return Math.floor(zt.plafond*u.avale.entree)}function HJ(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=GJ();o>0&&n.entree===0&&(n.entree=u.souffle);const r=WJ(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/zJ(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=zt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/VJ(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<zt.maxi&&(n.charge=Math.max(0,n.charge-1),JJ(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<zt.chute)}function YJ(e){const t=_f(e.age/zt.chute),n=sn()*xn.dessin*.7,o=zt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+zt.tours*2*Math.PI*Math.pow(r,1.2),a=bg(e.age/5)*(1+.3*Math.sin(Math.PI*_f(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=sv+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:zt.corps*(1+zt.grossit*e.q),echelle:a*(1-.85*bg((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-bg((t-.82)/.18)}}function U9(e){return`−${e}`}function XJ(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-zt.corps,o),texte:U9(t.perdu)}}function zM(e,t=0,n=1){return e<t?t:e>n?n:e}function O9(){return sn()*xn.dessin*1.3}function KJ(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=O9()+eo.plein,o=Math.max(n+1,eo.portee*sn());return Math.pow(zM(1-(t-n)/(o-n)),eo.monte)*e.fade}function ZJ(e){const t=u.happe;t.age++;const n=KJ(),o=n>t.e,r=o?eo.tension:eo.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-eo.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=zM(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const eW=-3;function tW(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-eW,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),eo.partie)*Math.min(1,y/8);let M=o*eo.longueur*b;if(M>0){const w=Math.max(0,r-s-eo.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*l)*eo.pince*f*b*(.4+.6*zM(M/10));return A-=eo.courbe*M*M/28,a||(A+=eo.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+l*A]}}function nW(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return tW({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:O9(),age:o.age,reduit:t})}const oW=9;function rW(){u.serieAge=0,wq()}function sW(){u.smoke.push({x:u.birdX-oW,y:u.birdY,vx:-1.6,vy:0,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,porte:!0})}function iW(){const e=u.serieAge;e<0||(e%N2.ecart===0&&sW(),u.serieAge=e+1>(N2.bouffees-1)*N2.ecart?-1:e+1)}function aW(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function cW(e){const t=(e%gn.cadence+gn.cadence)%gn.cadence/gn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function lW(e){return 1+gn.ampleur*cW(e)}const yA=8;function uW(e){const t=[];for(const n of[0,gn.anneau*gn.second]){const o=(e-n)/gn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:yA+(gn.rayon-yA)*r,encre:gn.encre*(1-aW(o)),trait:gn.trait*(1-.6*o)})}return t}const fW=Math.ceil(gn.anneau*(1+gn.second));function N9(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const bA=8;function dW(e){const t=e/oo.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:bA+(oo.rayon-bA)*n,encre:oo.encre*(1-N9(t)),trait:oo.trait*(1-.6*t)}}function hW(e){return e<0||e>=oo.rentre?null:N9(e/oo.rentre)}function pW(e){return e>=oo.yeuxApres&&e<oo.yeuxApres+oo.yeux}const mW=Math.max(oo.anneau,fW,oo.rentre,oo.yeuxApres+oo.yeux);function xg(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Q9(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=D1;if(e<t){const g=xg(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*xg(h),a:f*(h<d?1:1-xg((h-d)/(1-d)))}}function gW(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function yW(){if(gW())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Xc=[];function bW(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function j9(){const e=u.coeursPerdus;for(;Xc.length>e.length;)Xc.shift()?.remove();for(;Xc.length<e.length;)Xc.push(bW());e.forEach((t,n)=>{const o=Q9(t.age),r=Xc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function xW(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>D1.elan&&(t.glisse+=D1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>Q9(t.age)!==null)}(Xc.length||u.coeursPerdus.length)&&j9()}function VM(){u.coeursPerdus=[],j9(),dI()}const vW=8;function G9(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>vW,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let C=Math.max(0,Math.floor(m-x));C<=Math.min(t-1,Math.ceil(m+x));C++){const E=w*t+C;(C-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),C=g-Math.floor(A/2);for(let E=Math.max(0,C);E<Math.min(n,C+A);E++)for(let k=Math.max(0,w);k<Math.min(t,w+x);k++){const S=E*t+k;c(S)&&(a[S]=y,b.push(S))}}l.push(b),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const k of h){const S=k%t,T=Math.floor(k/t);m+=S,g+=T,S<y&&(y=S),T<b&&(b=T),S>M&&(M=S),T>x&&(x=T)}const A=h.length||1,w=m/A+.5,C=g/A+.5;let E=0;for(const k of h){const S=Math.hypot(k%t+.5-w,Math.floor(k/t)+.5-C);S>E&&(E=S)}return{pixels:h,cx:w,cy:C,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function MW(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const wW=2;function z9(e,t=1024){const n=wW,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function AW(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Mb(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(AW(e,t,n,o,r)),i.putImageData(a,0,0),s}function V9(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const o1=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function CW(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Xe.lancer*(1-Math.exp(-r/Xe.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=o1(1-o/Xe.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(o1(o/.14),o1((1-o)/.45))}}function J9(e){return e*Xe.ecart}function kW(e){return J9(Math.max(0,e-1))+Xe.effrite+Xe.vie[1]}const LW={cote:40,haut:220,bas:20};function vg(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const gp=new Set;function EW(){for(const e of gp)e.boucle.stop(),e.cv.remove();gp.clear()}function SW(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function W9(e,t,n){if(SW())return!1;const o=XE(e,LW);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let T=0;T<c.length;T++)f.push(l[T]*i+c[T]);const{morceaux:d}=G9(a,i,o.ch,f,{forme:"rond",petite:Xe.petite*s,grande:Xe.grande*s},Math.random),h=V9(a,i,f,o);if(!h||!d.length)return!1;const p=z9(d),m=Mb(a,i,d,p);if(!m)return!1;const g=[];d.forEach((T,P)=>{const B=T.cx/s,F=T.cy/s,I=MW(T.cy,o.lignes),$=o.lignes[I],R=$?($.haut+$.bas)/2/s:F,U=(o.gauche+o.droite)/2/s,O=Math.atan2(F-R,B-U)+(Math.random()-.5)*.8,J=Xe.eclat[0]+Math.random()*(Xe.eclat[1]-Xe.eclat[0]),W=Math.max(1.2,2*T.rayon/s),Y=o1((W-Xe.petite)/Math.max(.5,Xe.grande-Xe.petite));g.push({b:{x:B,y:F,d:W,depart:J9(I)+Math.random()*Xe.effrite,vie:Xe.vie[0]+Math.random()*(Xe.vie[1]-Xe.vie[0]),ex:Math.cos(O)*J,ey:Math.sin(O)*J,vitesse:Xe.montee*(.7+.6*Y)*(.85+.3*Math.random()),balance:Xe.balance*(.5+.5*Y)*(.7+.6*Math.random()),rythme:Xe.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:T,place:p.places[P]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=T=>T.pixels.length<s*s,b=Pn(vg("--muted"),Xe.cerne.gris),M=Pn(vg("--bad"),Xe.cerne.faux),x=vg("--surface"),A=Pn(x,Xe.reflet),w=Pn(x,0),C=kW(o.lignes.length);let E=0;const k=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:T,m:P,place:B,faux:F}of g){const I=CW(T,E);if(!I)continue;const $=T.d*I.s/2;if(I.encre>0){r.globalAlpha=I.encre;const J=P.x1-P.x0+1,W=P.y1-P.y0+1,Y=J/s*I.s,ee=W/s*I.s;r.drawImage(m,B.x,B.y,J,W,I.x+(P.x0/s-T.x)*I.s,I.y+(P.y0/s-T.y)*I.s,Y,ee)}if(y(P)||I.cerne<=0)continue;r.globalAlpha=.9*I.cerne;const R=I.x-.36*$,U=I.y-.4*$,O=r.createRadialGradient(R,U,0,R,U,$*.6);O.addColorStop(0,A),O.addColorStop(.6,A),O.addColorStop(1,w),r.fillStyle=O,r.beginPath(),r.arc(I.x,I.y,$,0,Math.PI*2),r.fill(),r.strokeStyle=F?M:b,r.lineWidth=.75,r.beginPath(),r.arc(I.x,I.y,Math.max(.1,$-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},S={boucle:null,cv:o.cv};return S.boucle=ia({step(){E+=1e3/uo;for(const T of g)T.parti||E<T.b.depart||(T.parti=!0,h.retirer(T.m));return E<C?!0:(S.boucle.stop(),S.cv.remove(),gp.delete(S),!1)},draw:k}),KE(o,n),k(),gp.add(S),S.boucle.start(),!0}let we=null,H9=null,o2=0,pi=0,r2=!1,yp=1,wb=[],r1=0;const Y9=560,X9=320,PW=Y9+X9,K9=1e3;function qf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function TW(e,t){oP(),o2=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();H9=o,we=document.createElement("div"),we.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Vl(t),s.style.setProperty("--mult-l",`${BW(t)}ch`),we.append(r,s),we.classList.add("descente"),t>1&&we.classList.add("withmult","porte");const i=we;setTimeout(()=>i.classList.remove("descente"),P1.descente+100),document.body.appendChild(we);const a=we.getBoundingClientRect().width;qf(we,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function DW(){return we}function Z9(e,t){we&&(we.classList.add("en-paire"),qf(we,e,t))}function RW(e){if(!we)return;const t=e.getBoundingClientRect();t.width>0&&Z9(t.left+t.width/2,t.top)}function BW(e){return Math.max(Vl(Math.max(1,e)).length,...iL.map(t=>Vl(t).length))}function FW(e){if(!we)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();we.offsetWidth,qf(we,n.left+n.width/2,n.top)}function $W(){return H9}function IW(){we?.classList.add("withmult")}function eP(e){if(r2){yp=e;return}const t=we,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Vl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!s2()&&(n.offsetWidth,n.classList.add("saut"))}const tP=840;function s2(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function _W(e){JM(),we&&(r2=!0,wb=[setTimeout(()=>WM(e,!0),P1.descente+P1.lecture)])}function JM(){for(const e of wb)clearTimeout(e);wb=[],r2=!1,yp=1}function qW(e){nP(e),JM();const t=we,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(WM(e),!0)}function WM(e,t=!1){const n=we,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++r1,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(we!==n||r!==r1)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),r2=!1;const f=yp;yp=1,f>1&&eP(f)};if(s2()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(we!==n||r!==r1)return;const f=Math.min(1,(performance.now()-c)/tP),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function UW(){we?.classList.add("acquis")}function nP(e){o2=Math.max(0,Math.floor(e))}const OW=620;function NW(e){const t=we,n=t?.querySelector("b");if(!t||!n)return;const o=Z8(o2,e),r=parseInt(n.textContent??"",10)||0;if(pi&&cancelAnimationFrame(pi),pi=0,s2()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),xA(n,{nombre:5,retard:80,teinte:"faux"}),xA(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(we!==t)return;const a=Math.min(1,(performance.now()-s)/OW),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),pi=a<1?requestAnimationFrame(i):0};pi=requestAnimationFrame(i)}function QW(e){const t=we?.querySelector("b");t&&(t.textContent=String(e))}const Jn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function xA(e,t={}){if(s2())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Jn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Jn.min+Math.pow(Math.random(),1.6)*(Jn.max-Jn.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Jn.eclatMin+Math.random()*(Jn.eclatMax-Jn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Jn.monteeMin+Math.random()*(Jn.monteeMax-Jn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Jn.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Jn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+Jn.etalement+50)}}function jW(){if(!we)return;const e=we;we=null,W9(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},K9)}function oP(){pi&&cancelAnimationFrame(pi),pi=0,JM(),r1++,o2=0,we&&(we.remove(),we=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function GW(e){if(!we){e();return}const t=we;we=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,qf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,qf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},X9)},Y9)}const mt={setMult:eP,start:TW,toEl:FW,origine:$W,showMult:IW,porterFerveur:_W,valider:qW,fondre:WM,miser:nP,entamer:NW,acquire:UW,setValue:QW,bloc:DW,placer:Z9,suivre:RW,evaporate:jW,kill:oP,home:GW};function rP(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function vA(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const sP=e=>Math.min(5,Math.max(1,e));function iP(e){return fd(Math.round(sP(e.p)))}function aP(e){return e.mode==="ressort"?e.cible:iP(e)}function zW(e,t,n){e.v=t,e.cible=fd(Math.round(sP(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function VW(e,t){e.v=0,e.cible=t,e.mode="ressort"}function i2(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const MA=4;function JW(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/MA;for(let i=0;i<MA;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(i2(e,e.cible),!1):!0}function WW(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const HW=1/60;let Je=rP(),Ab=null,z0=!1,Uf=!1,Cb=1,a2=0,kb=[],cP=()=>{},dl=null,Mg=0,wA=0,qc=1,Ks=[],_r=0;function HM(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const YM=()=>a2*ut.repere,V0=()=>ut.ecart;function YW(e){ae(e),kb=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),kb.push({el:n,u:t})}}function XW(){const e=D("tiLuCorps");e&&!HM()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(ut.vibre)}catch{}}function lP(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=O0(e)),n&&(n.textContent=Vl(vf(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${O0(e)}, mise ${Vl(vf(e))}`)}function Of(){const e=YM();for(const n of kb){const o=WW(n.u,Je.p,ut.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/ut.fondu),i=e-o.y*V0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=iP(Je);t!==Cb&&(Cb=t,lP(t),XW(),cP(t))}function s1(){Ab??=ia({step:()=>JW(Je,HW,ut.raideur,ut.amorti),draw:Of}),Ab.start()}function Lb(e){if(zW(Je,e,ut.elan),HM()){i2(Je,Je.cible),Of();return}s1()}function KW(e,t){const n=e-t.getBoundingClientRect().top,o=ut.rayon,r=Math.max(-1,Math.min(1,(YM()-n)/(o*V0())));return fd(Math.round(Math.min(5,Math.max(1,Je.p+o*Math.asin(r)))))}function ZW(e){e.addEventListener("pointerdown",n=>{if(!(!z0||Uf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}dl=n.pointerId,Je.mode="tire",Je.v=0,qc=Je.p,Mg=wA=n.clientY,Ks=[{t:n.timeStamp,y:n.clientY}],s1()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==dl||Je.mode!=="tire")return;const o=n.clientY-Mg;for(Mg=n.clientY,qc+=o*ut.sensibilite/V0(),Je.p=vA(qc,ut.elastique),Ks.push({t:n.timeStamp,y:n.clientY});Ks.length>2&&n.timeStamp-(Ks[0]?.t??0)>100;)Ks.shift()});const t=n=>{if(n.pointerId!==dl||(dl=null,Je.mode!=="tire"))return;if(Math.abs(n.clientY-wA)<4){VW(Je,KW(n.clientY,e)),HM()?(i2(Je,Je.cible),Of()):s1();return}const o=Ks[0],r=Ks[Ks.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Lb(s*ut.sensibilite/V0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{z0&&(a2=e.clientHeight,uP(),Of())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!z0||Uf)return;Je.mode!=="tire"&&(qc=Je.p),Je.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;qc-=o*ut.molette/V0(),Je.p=vA(qc,ut.elastique),s1(),_r&&clearTimeout(_r),_r=setTimeout(()=>{_r=0,Lb(0)},130)},{passive:!1})}let AA=!1;function uP(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${ut.largeur}px`),t("--repere",`${YM()}px`),t("--lu-echelle",String(ut.badge)),t("--cran-echelle",String(ut.cranEchelle)),t("--cran-ms",`${ut.cranMs}ms`),t("--jouer-d",`${ut.bouton}px`),t("--jouer-y",`${a2*ut.boutonHaut}px`),t("--jouer-bord",`${ut.boutonBord}px`)}function eH(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(AA||(AA=!0,ZW(t)),cP=e,a2=t.clientHeight,uP(),YW(n),Je=rP(1),Cb=1,Uf=!1,z0=!0,lP(1),Of(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function tH(){_r&&(clearTimeout(_r),_r=0),Je.mode==="tire"&&Lb(0),Uf=!0,dl=null;const e=aP(Je);return D("tiRoulette")?.classList.add("valide"),e}function nH(){return aP(Je)}function oH(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function fP(){z0=!1,Uf=!1,dl=null,_r&&clearTimeout(_r),_r=0,Ab?.stop(),i2(Je,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=so.vitrail,qe=OB,Zi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Jo=(e,[t,n])=>Zi((e-t)/(n-t)),fr=e=>{const t=Zi(e);return t*t*(3-2*t)},bp=e=>{const t=Zi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Eb=e=>1-(1-Zi(e))**3;function wg(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function rH(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Zi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const Ba=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function sH(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const CA=(1+Math.sqrt(5))/2,iH=(()=>{const e=[];for(const t of[-1,1])for(const n of[-CA,CA])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Ii=e=>iH[e],XM=(()=>{const e=(r,s)=>{const i=Ii(r),a=Ii(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function dP(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Kc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Xo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],hs=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],xp=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],hP=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],J0=e=>hs(e,1/(Math.hypot(...e)||1));function kA(e,t,n,o){const r=Kc(e,t),s=Math.cos(o),i=Math.sin(o);return Xo(t,Xo(Xo(hs(r,s),hs(hP(n,r),i)),hs(n,xp(n,r)*(1-s))))}function Sb(e,t){const[n,o,r]=XM[e],s=[Ii(n),Ii(o),Ii(r)].map(c=>dP(c,t.a)),i=J0(Xo(Xo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function aH(e,t,n,o,r,s){const i=qe.petale,[a,c,l]=XM[e],[f,d,h]=[Ii(a),Ii(c),Ii(l)].map(O=>dP(O,t.a)),p=(O,J)=>{const W=hs(Xo(O,J),.5);return hs(W,1+(1/Math.hypot(...W)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=O=>[t.cx+O[0]*t.r*t.sx,t.cy+O[1]*t.r*t.sy],M=(O,J,W)=>{const Y=J0(hP(Kc(J,O),Kc(W,O)));return xp(Y,Xo(Xo(O,J),W))<0?hs(Y,-1):Y},x=Math.floor(Ba(e+.5)*3)%3,[A,w,C]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=J0(Kc(w,A)),k=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*Ba(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*Ba(e+.8)));let S=i.angle*o+k;Math.hypot(...kA(C,A,E,.1))<Math.hypot(...C)&&(S=-S);const T=O=>{const J=Kc(O,A),W=Kc(J,hs(E,xp(J,E)));return kA(Xo(O,hs(W,i.pointe*s+i.effile*o)),A,E,S)},[P,B,F,I,$,R]=[f,d,h,m,g,y].map(T),U=(O,J,W)=>({pts:[b(O),b(J),b(W)],n:M(O,J,W)});return{faces:[U(P,I,R),U(I,B,$),U(R,$,F),U(I,$,R)],bord:[P,I,B,$,F,R].map(b),bord0:[f,m,d,g,h,y].map(b),n:J0(Xo(Xo(f,d),h))}}function pP(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function LA(e){return 1-(1-fr(Jo(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function $u(e,t){const n=LA(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*bp(Jo(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*LA(r)}}function EA(e,t){if(t<0||t>=fe.casse)return null;const n=$u(e,t);return{x:n.cx,y:n.cy,r:n.r}}function SA(e,t){const n=$u(e,t);return[n.cx,n.cy]}const c2=e=>e-fe.pose[0];function Pb(e){const t=c2(e);if(t<=0)return 0;const n=e-(fe.casse-2*qe.souffle.periode);return fr(t/qe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/qe.souffle.periode))}function cH(e,t){const n=c2(t),o=n<=0?0:fr(n/qe.murmure.entree);let r=0,s=0,i=0;for(const a of qe.murmure.vagues){const c=a.tour*n+a.ph,l=J0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=xp(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=qe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function lH(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function uH(e,t){const n=T1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function fH(e,t){const n=fe.escortes,[o,r]=e.p0,s=uH(n,t),i={...$u(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const l=Sb(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return XM.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*l/(n-1),col:s[l]}))}function mP(e,t,n,o){const r=c2(o),s=fr((o-t.arrivee)/12),i=.42+.58*bp(Jo(o,fe.ferme)),a=Eb((o-t.arrivee)/qe.nait),c=(qe.petale.min+(1-qe.petale.min)*Pb(o))*s,l=aH(t.f,n,s,c,r,s),f=l.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=cH(l.n,o),m=1+(qe.souffle.ampl*Pb(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*qe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*qe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=fr(r/qe.chaos.entree)*s;l.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*Ba(A))+6.28*Ba(A+.3))+.4*Math.sin(r*(.11+.05*Ba(A+.7))+6.28*Ba(A+.9)),C=Math.max(0,w-qe.chaos.seuil)/(1-qe.chaos.seuil)*y*qe.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let k=E[0]-f[0],S=E[1]-f[1];(M===3||Math.hypot(k,S)<.5)&&(k=f[0]-n.cx,S=f[1]-n.cy);const T=Math.hypot(k,S)||1,P=k/T*C,B=S/T*C;(x?e.dos:e.devant).push({pts:b.pts.flatMap(F=>{const I=g(F);return[I[0]+P,I[1]+B]}),col:t.col,a:Zi(2*a),dos:x})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function dH(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=$u(t,n);for(const s of e.escortes)n>=s.arrivee&&mP(o,s,r,n);return o}function hH(e,t,n){const o=fe.casse-1,r=$u(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=mP(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function pH(e){const t=qe.feuille;e.t++;const n=fr(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=qe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function gP(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function mH(e,t){const n=qe.rond;e.touche&&(e.x-=e.vent*fr(e.t/45));const o=gP(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],C=o[(A+1)%r];o.push([(w[0]+C[0])/2,(w[1]+C[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*l+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function gH(e,t,n,o){const r=c2(n);if(n>=fe.casse||r<=10)return;const s=qe.miette,i=n-(fe.casse-2*qe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%qe.souffle.periode===qe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=$u(t,n),l=1+qe.souffle.ampl*Pb(n),f=e.escortes.filter(d=>n>=d.arrivee&&Sb(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Sb(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function yH(e,t,n,o,r){Number.isFinite(o)&&gH(e,n,o,r),o===fe.casse&&e.escortes.length&&hH(e,n,r);for(const i of e.feuilles)pH(i),e.rond&&mH(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=qe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function bH(e,t){const n=[];for(const o of e.feuilles){const r=gP(o).flat(),s=rH(o.teinte,o.col,fr(o.t/20));n.push({pts:r,col:s,a:Zi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:sH(o.x,o.y,o.s,o.rot),col:o.col,a:Zi((t.hauteur-6-o.y)/40)});return n}function xH(e,t,n,o){const r=pP(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=SA(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*Jo(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Jo(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=bp(Jo(t,fe.elan));s.th=n.th+wg(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let C=w;if(t>=fe.touche[0]){const E=Eb(Jo(t+1,fe.touche));C=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*fr(Jo(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=SA(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[l[0],l[1]+qe.pese/2*f*f],p=b=>r.thTouche+wg(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=l[0],m.cy=l[1]+qe.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-b/14);let E=c+C*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const k=bp(Jo(t,fe.raccord));E+=(c-E)*k;const S=a+A*(1-k);m.cx=i[0]+S*Math.sin(E),m.cy=i[1]+S*Math.cos(E);const T=Math.PI/2-E;m.th=T+wg(T,p(f))*.65**b;const P=A*(1-k)/x;m.sx=1+.1*Math.max(0,P)-.05*Math.max(0,-P),m.sy=1-.06*Math.max(0,P)+.04*Math.max(0,-P)}const g={...o.q};if(t<fe.lance[1]){const b=Eb(Jo(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=fr(Jo(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-fr(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const Nf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),pt=(e,t,n)=>e+(t-e)*n,Mt=e=>{const t=Nf(e);return t*t*(3-2*t)},Tt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),hl=(e,t,n=10)=>e<=0||e>=t?0:Math.min(Mt(e/n),Mt((t-e)/n)),PA=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,vH=e=>Math.min(PA((e%197+197)%197),PA((e%431+431)%431-14)),l2=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function yP(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function bP(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function TA(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const e0=3,t0=20,vp=3.5,MH=so.debut,wH=so.arrivee,$s=so.vitrail.debut,Qf=$s+so.vitrail.duree,AH=128,xP=e=>e>=Qf?e-(Qf-AH):e,KM=e=>e>=$s&&e<Qf;function u2(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Yo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:vp,ext:1,extTours:1,ondule:0,ph:0,...t}}function si(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function jf(e,t){if(KM(t))return xH(e,t-$s,jf(e,$s-1),jf(e,Qf));const n=xP(t),o=u2(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Tt(f,0,10);return si(o,s,d,pt(24,i,Mt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Yo(s,{tours:2.5,R:2.6-.5*Tt(f,0,12)}),o.peur=.3*(1-Mt(f/30)),o.reg=l2(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=hl(f,20,6);return si(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-Mt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Yo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=Mt(f/14);return si(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Yo(s,{tours:pt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*Mt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=Mt((f-9)/5);return o.q={...Yo([pt(h[0],s[0],p),pt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}si(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Yo(s,{tours:1.5,extTours:Mt(f/6),R:2.4}),o.peur=pt(.9,.2,Mt(f/22)),o.reg=[0,-1],o.oG=1-.95*Tt(f,26,33),o.oD=1-.95*Tt(f,29,36),o}if(n<266+e0*t0){const f=n-266,d=Math.floor(f/t0),h=f%t0/t0,p=d%2?1:-1,m=c-4,g=(m-i)/e0,y=(vp-1.5)/e0,b=Mt(h/.6),M=m-g*(d+b);si(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Tt(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=Yo(s,{tours:1.5+y*(d+b),R:pt(2.4,2.1,(d+b)/e0)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+e0*t0);return si(o,s,0,i),o.sx=1+.04*Tt(l,0,6)-.05*Tt(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Tt(l,1,14),o.q=Yo(s),o.reg=[0,0],o}function CH(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=TA(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:MH,v:0,pose:u2(),fumee:[],rnd:o,vitrail:lH(),chemin:null,rndVerre:TA(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=pl(r),r}function kH(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<so.suitGeste?e.geste:e.geo.centre}function LH(e){let t=0;for(const n of e.inclins)t+=n.a*hl(e.v-n.v0,n.d,10);return t}function vP(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function EH(e){const t=u2(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=vH(n),t.reg=e.regard,e.reduit)return si(t,r,0,o.tige),t.q=Yo(r,{tours:vp}),t.rieur=e.content||e.reactions.some(g=>SH(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=LH(e),c=o.tige,l=2.1,f=vp,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Tt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=Mt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-Mt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Tt(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*Nf(y/2)),c+=2*Tt(y,0,8),t.peur=Math.max(t.peur,.75*Nf(y/2)*(1-Mt((y-4)/18))),l-=.3*Tt(y,2,22);const b=hl(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,pt(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*hl(M,50,8),t.douteY=2*Mt(M/12))}else if(g.type==="penche"&&y<80){const b=hl(y,76,16);a+=.22*b;const M=Tt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Tt(y,34,42)+Tt(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*hl(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Tt(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Tt(y,34,52)+Tt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=Mt(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=pt(l,1.8,m),f+=.8*m,t.sx=pt(t.sx,.965,m),t.sy=pt(t.sy,1.02,m),t.oG=pt(t.oG,.72,m),t.oD=pt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<vP(g.type))&&(t.rieur=1),si(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Yo(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function SH(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function PH(e){const t=u2(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=Mt(n/8);return t.cx=pt(r.cx,i[0],a),t.cy=pt(r.cy,i[1],a),t.th=pt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Yo(s)),t.reg=l2(o[0]-t.cx,o[1]-t.cy),t}if(n<so.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=Mt((n-8)/48),f=yP(i,a,c,o,l),d=bP(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=pt(pt(Math.PI/2,h,Mt((n-8)/10)),0,Mt((l-.75)/.25));const p=Tt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-Mt((n-10)/16);return s&&m>0&&(t.q=Yo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function pl(e){if(e.mode==="arrivee"){const t=jf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?PH(e):EH(e)}function _i(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Tb=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Ga(e,t=.3){return(e.rnd()-.5)*2*t}function i1(e,t,n,o){_i(e,[t.cx+Ga(e,3),t.cy+12],n+Ga(e),o+Ga(e),{vie:20,r0:2.2,a:.32})}function DA(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();_i(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function TH(e,t){if(e.t<$s&&e.t%3===0){const o=Tb(t);_i(e,[o[0],o[1]+Ga(e,1.5)],-.5,0)}if(KM(e.t))return;const n=xP(e.t);n===150&&_i(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&i1(e,t,0,1.3),(n===328||n===332||n===336)&&_i(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function DH(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?i1(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?DA(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?i1(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&i1(e,t,.2,1),o===76&&DA(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&_i(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function RH(e,t){const n=e.retourU;if(n>=9&&n<13&&_i(e,Tb(t),-1.3*Math.cos(t.th)+Ga(e),-1.3*Math.sin(t.th)+Ga(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Tb(t);_i(e,[o[0],o[1]+Ga(e,1.5)],-.6,0)}}function RA(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-$s:1/0;if(t===0&&!e.vitrail.choisi){const n=jf(e.geo,$s-1),o=jf(e.geo,Qf);e.chemin=pP(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=fH(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||yH(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function BH(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<vP(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=kH(e),o=e.pose,r=n==="joueur"?[0,0]:l2(n[0]-o.cx,n[1]-o.cy);e.regard=[pt(e.regard[0],r[0],.3),pt(e.regard[1],r[1],.3)]}function FH(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-$s;if(t<so.vitrail.ferme[1])return null;const n=EA(e.chemin,t);if(!n)return null;const o=EA(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function $H(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&RA(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=wH?(e.mode="vie",e.regard=[0,0],e.pose=pl(e)):(e.pose=pl(e),TH(e,e.pose)),RA(e)):e.mode==="vie"?(BH(e),e.pose=pl(e),DH(e,e.pose)):(e.retourU++,e.retourU>=so.retour&&(e.mode="fini"),e.pose=pl(e),e.mode==="retour"&&RH(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,MP(e)):e.attente--))}function MP(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=pl(e)}function IH(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function wP(e,t){e.geste=t,e.gesteDepuis=e.v}function _H(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-so.retour-1;o<0?MP(e):e.attente=o}function qH(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=He,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=He,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=He,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function UH(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=H,Lm(e,t.queue),e.fill(),qH(e,t),e.restore()}function OH(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=yP(i,l,f,a,x),w=bP(i,l,f,a,Math.min(.999,Math.max(.001,x))),C=l2(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+C[0]*E,y:A[1]+C[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=Nf(1-(c-13)/60,.55,1),y=M=>d[M].helice?pt(1.3,2.4,Nf((m-1-M)/10)):pt(3,2.4,M/h)*pt(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],C=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),H)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Hr().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=H,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),H)}}function NH(e,t){e.fillStyle=nt;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function QH(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=H,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function Ag(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Uv(t.col),e.fill(),e.globalAlpha=1}}function jH(e,t){const n=t.pose;NH(e,t);const o=t.mode==="arrivee"&&KM(t.t)&&t.chemin?dH(t.vitrail,t.chemin,t.t-$s):null;if(o)for(const r of o.dos)Ag(e,r);if(OH(e,n,t.geo.K0[1]),UH(e,n),QH(e,n),o)for(const r of o.devant)Ag(e,r,cC.devant);for(const r of bH(t.vitrail,t.geo))Ag(e,r)}const Ai=16,GH=30,AP=e=>Math.max(Ai,Math.min(GH,Math.floor(e)));let cn=null,Pt=null,Ci=null,Db=null,Rb=[0,0];function zH(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Gd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function CP(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function VH(){const e=Gd();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function kP(e,t){const n=Gd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function LP(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?kP(t.left+t.width/2,t.top+t.height/2):null}function Mp(e){if(!cn||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=kP(e.clientX,e.clientY);t&&wP(cn,t)}function EP(){if(!cn)return;const e=LP(document.activeElement);e&&wP(cn,e)}function JH(e){cn&&IH(cn,e.signal,LP(e.cible))}function WH(e){if(!Pt||!Ci)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=AP(e.top),o=Math.round(e.width+2*Ai),r=Math.round(e.height+Ai+n),s=`${e.left-Ai}px`,i=`${e.top-n}px`;Pt.style.left!==s&&(Pt.style.left=s),Pt.style.top!==i&&(Pt.style.top=i),(Pt.width!==Math.round(o*t)||Pt.height!==Math.round(r*t))&&(Pt.width=Math.round(o*t),Pt.height=Math.round(r*t),Pt.style.width=`${o}px`,Pt.style.height=`${r}px`),Ci.setTransform(t,0,0,t,t*Ai,t*n)}function HH(){const e=cn;if(!e)return;const t=Gd();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){Iu();return}if(Ci&&Pt){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};WH(n);const o=AP(n.top);Ci.clearRect(-Ai,-o,n.width+2*Ai,n.height+Ai+o),jH(Ci,e),qv(Ci)}}function YH(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Gd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const SP=ia({step(){cn&&(cn.vitrail.rond=cn.vitrail.feuilles.length?YH():null,$H(cn))},draw:HH});function XH(){const e=cn?FH(cn):null;return e?{...e,x:e.x-Rb[0],y:e.y-Rb[1]}:null}function KH(e,t){Iu();const[n,o]=CP();Rb=[n,o];const{w:r,h:s}=VH(),i=Tu()?so.coinTel:so.coin,a=Gd()?.r.top??125;cn=CH({F:[e+n,t+o],K0:[i,.75],tige:so.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:zH()}),u.spectateur=!0,Pt=document.createElement("canvas"),Pt.className="zspectateur",Pt.setAttribute("aria-hidden","true"),document.body.appendChild(Pt),Ci=Pt.getContext("2d"),Db=K.ecouter(JH),document.addEventListener("pointerdown",Mp,{capture:!0,passive:!0}),document.addEventListener("pointermove",Mp,{capture:!0,passive:!0}),document.addEventListener("keydown",EP,{capture:!0}),SP.start()}function ZH(e,t,n){if(!cn)return;if(!(n>0)){Iu();return}const[o,r]=CP();_H(cn,[e+o,t+r],n/1e3*60)}function Iu(){SP.stop(),Db?.(),Db=null,document.removeEventListener("pointerdown",Mp,{capture:!0}),document.removeEventListener("pointermove",Mp,{capture:!0}),document.removeEventListener("keydown",EP,{capture:!0}),Pt?.remove(),Pt=null,Ci=null,cn=null,u.spectateur=!1}const mn=UB;function BA(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const Cg=e=>Math.abs(e)<.001?0:e;function kg(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=Cg(t.bx*mn.amorti),t.by=Cg(t.by*mn.amorti),t.bs=Cg(t.bs*mn.amorti))}function eY(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=mn.amorti,n.by*=mn.amorti,n.bs*=mn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function tY(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*mn.biais*Math.abs(m)*i,f+=h*g*mn.biais*Math.abs(m)*i,[l,f]}function nY(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<mn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+mn.epaisseur+o.s*.5;if(a>=c+mn.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=tY(d,h,l,f,a,c),g=BA(o);g.bx+=p*mn.prise,g.by+=m*mn.prise,g.bs+=V((p*-f+m*l)*mn.prise*mn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(mn.sortieMax,c-a);if(r!==null){const m=BA(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const Gf=e=>{const t=V(e,0,1);return t*t*(3-2*t)},Bb=e=>1-(1-V(e,0,1))**3;function oY(e,t){const n=V(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const PP=2.5*wn.depassement;function rY(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(wn.etalement*V(o,0,1))}function sY(e){const t=wn.elan*wn.trajet/(3+PP),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function iY(e,t,n){const o=e.arc;if(!o)return;const r=V(t/wn.trajet,0,1),s=oY(r,PP),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Bb(r);const l=o.r0+(e.spin??.08)*wn.trajet*.6*Bb(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*Gf((r-.6)/.4)}function TP(e){return 1-Gf(e/wn.trajet)}function Fb(e){const t=(e+3)/wn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:wn.tache*Bb(t),pigment:wn.pigment*.32*(1-Gf(t*.9-.1)),eclat:1-Gf(t*1.5)}}const DP=e=>e+wn.diffusion;function aY(e,t){const n=wn.diffusion*.35;return Gf((e-(t-n))/n)}function cY(e){const t=e/wn.bondPas;return t<=0||t>=1?1:1+wn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let In=[],Ca=null,W0=null;function lY(){const e=new URLSearchParams(location.search).get("defi");return Ol.find(t=>t===e)??null}function dle(e){W0=e}function RP(){In=[],Ca=null,W0=lY()}function uY(){ra("sac"),In=on(Ol);const e=In[In.length-1];if(In.length>1&&e===Ca){const t=_e()*(In.length-1)|0;In[In.length-1]=In[t],In[t]=e}}function fY(){return In.length||uY(),W0?(Ca=W0,W0=null,In=In.filter(e=>e!==Ca),Ca):(Ca=In.pop(),Ca)}const $b={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let bo=null,Nn=null,Kn=null,Hn=null,Zo=null,fn=null;const BP=1.2,FP=1.4;let wp=2.4,Ib=0,$P=0,_b=!1,IP={x:0,y:0};function dY(){Nn=null}function hY(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function a1(e,t){return`${lC} ${e}px ${t}`}function qb(e){try{e.letterSpacing=uC}catch{}}function pY(e,t,n,o){try{const r=hY(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,TB));qb(i),i.font=a1(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*DB);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=a1(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;qb(i),i.font=a1(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function _P(){return T1[Math.random()*T1.length|0]}function mY(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,IP={x:e.x,y:e.y},u.shards=[])}function gY(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of yd(o,e))t.push([r,a,c,o.w??ye]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ye]),t.push([r,s+i/2,s+a,o.w??ye])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:_P()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function yY(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:V(m,c,n-c),y:V(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??_P()})}}function bY(){if(!bo)return;const e=V(u.shards.length,170,460),t=pY(u.injName,bo.w,bo.h,e);if(!t||!t.points.length){u.shards=[];return}wp=Math.max(1.6,t.step*.68),Nn={cx:bo.cx,cy:bo.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{Kn=document.createElement("canvas"),Kn.width=Math.round(t.pw*BP*n),Kn.height=Math.round(t.ph*FP*n),Hn=Kn.getContext("2d"),Zo=document.createElement("canvas"),Zo.width=Kn.width,Zo.height=Kn.height,fn=Zo.getContext("2d")}catch{Kn=null,Hn=null,Zo=null,fn=null}yY(u.shards,t.points.length,u.width,u.height,IP);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=bo.cx+m[0],p.ty=bo.cy+m[1],p.keep=!0,p.cf=p.col??H,p.depart=rY(m[0],c,Math.random()),p.pose=p.depart+wn.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-bo.cy,d.x-bo.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}Ib=l.reduce((f,d)=>Math.max(f,d.pose??0),0),_b=QP(),$P=DP(Ib)+(_b?0:wn.bondPas)}const Lg=new Map;function FA(e,t){const n=`${e}${t?"+":""}`;if(Lg.has(n))return Lg.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return Lg.set(n,o),o}function qP(e,t,n,o){qb(e),e.font=a1(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=H,e.fillText(t.txt,n,o)}function xY(e){if(Nn){if(u.injPhase==="mot"){vY(e,Nn);return}u.injPhase==="tirage"&&(e.save(),qP(e,Nn,Nn.cx,Nn.cy),e.restore())}}function vY(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Fb(n-h.pose);if(p.pigment<=.005)continue;const m=FA(h.cf??H,!1);if(!m)continue;const g=wp*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=FA("#000000",!0);if(!fn||!Zo||!Hn||!Kn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*BP,i=t.ph*FP,a=t.cx-s/2,c=t.cy-i/2,l=DP(Ib);Hn.setTransform(1,0,0,1,0,0),Hn.clearRect(0,0,Kn.width,Kn.height),Hn.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=wp*Fb(n-h.pose).rayon;p<=0||Hn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=aY(n,l);f>0&&(Hn.globalAlpha=f,Hn.fillStyle="#000",Hn.fillRect(0,0,s,i),Hn.globalAlpha=1),fn.setTransform(1,0,0,1,0,0),fn.globalCompositeOperation="source-over",fn.clearRect(0,0,Zo.width,Zo.height),fn.setTransform(r,0,0,r,0,0);const d=_b?1:cY(n-l);fn.translate(s/2,i/2),fn.scale(d,d),qP(fn,t,0,0),fn.globalCompositeOperation="destination-in",fn.setTransform(1,0,0,1,0,0),fn.drawImage(Kn,0,0),fn.globalCompositeOperation="source-over",e.drawImage(Zo,a,c,s,i)}function UP(){D("tiScoreSlot")?.classList.remove("on"),fP(),u.tapArm=!1}function MY(){D("tawInject")?.classList.add("on")}function wY(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function AY(){UP();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}bo={cx:r,cy:s,w:n,h:o}}let za=0,Fl=0,zf=!1;const CY=P1.attente;function OP(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function kY(e,t,n){return Math.floor(OP(e,t)*vf(n))}function NP(){za&&clearTimeout(za),Fl&&clearTimeout(Fl),za=0,Fl=0}function QP(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function jP(){za&&clearTimeout(za),za=0,!(zf||!u.injecting)&&(zf=!0,D("tiScoreSlot")?.classList.add("on"),Ac.onStake(Math.floor(u.souffle),Math.max(1,u.mult),vf(nH())))}function LY(e){zf&&mt.setMult(vf(e))}function EY(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(eH(LY),NP(),zf=!1,u.tapArm=!0,za=setTimeout(jP,CY))}function $A(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function SY(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=V((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function IA(e){const t=XH();t&&nY(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?TP(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function PY(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/SB);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=EB&&(u.relic=null,gY(),KH(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)$A(n,.994,e,t),kg(n);if(IA(null),u.injT>=PB){AY();const n=fY();u.chosenKey=n,u.injName=$b[n].toUpperCase(),bY(),UP(),MY(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){SY(o,n),kg(o);continue}const r=o.depart??0;if(n<r){$A(o,.95,e,t),kg(o);continue}o.arc||sY(o),iY(o,n-r,wp),eY(o,TP(n-r)),o.a=Fb(n-(o.pose??0)).eclat}IA(n),n>=$P&&(u.shards=[],Kn=null,Hn=null,Zo=null,fn=null,bo=null,EY())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<aC),u.injPhase!=="tirage"}function TY(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=tH();jP(),u.mise=kY(u.souffle,u.mult,e);const t=mt.valider(u.mise),n=u.chosenKey,o=()=>{if(Fl=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){Fl=setTimeout(o,400);return}Ac.onLaunch(n,e)}},r=QP()?0:ut.lancer+(t?tP:0);return r>0?Fl=setTimeout(o,r):o(),!0}function GP(){NP(),fP(),zf=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,bo=null,Nn=null,Kn=null,Hn=null,Zo=null,fn=null}function DY(){const e=D("tawCanvas");if(!Nn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Nn.txt,fs:Nn.fs,fam:Nn.fam,weight:lC,track:uC,x:t.left+Nn.cx,y:t.top+Nn.cy}}catch{return null}}const Ke={active:!1,dx:0,dy:0,cote:0},Vf=Math.PI/180;function zP(e,t){const n=e*Vf,o=t*Vf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function VP(e,t){const n=t*Vf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function JP(e){return{pitch:Math.atan2(e.y,e.z)/Vf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Vf}}function Ub(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Ob(e){const t=(Math.abs(e)-Sa.mort)/Sa.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Sa.courbe)}function RY(e,t){let n=Ob(Ub(e.roll,t.roll)),o=Ob(Ub(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function WP(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function HP(){return(Math.round(WP())%360+360)%360}const iu=new Map;let _A=null,ka=[],qA=0;function YP(){iu.clear(),ka=[],Ke.dx=0,Ke.dy=0,Ke.cote=0}function BY(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function c1(e){D("taw")?.classList.toggle("prise",e)}function FY(e,t,n=performance.now()){if(e===null||t===null)return;const o=HP(),r=JP(VP(zP(e,t),o));o!==_A&&(_A=o,ka=[],Ke.dx=0,Ke.dy=0,Ke.cote=0,c1(!1));let s=iu.get(o);if(!s){if(ka.length||(qA=n,c1(!0)),ka.push(r),n-qA<Sa.prise){UA();return}s=BY(ka),iu.set(o,s),ka=[],c1(!1)}const i=RY(r,s);Ke.dx+=(i.dx-Ke.dx)*Sa.lissage,Ke.dy+=(i.dy-Ke.dy)*Sa.lissage,Ke.cote+=(Ob(Ub(r.roll,s.roll))-Ke.cote)*Sa.lissage,Math.abs(Ke.dx)<.02&&(Ke.dx=0),Math.abs(Ke.dy)<.02&&(Ke.dy=0),Math.abs(Ke.cote)<.02&&(Ke.cote=0),UA()}function UA(){Ke.active||(Ke.active=!0,D("taw")?.classList.add("tilt"))}let OA=!1,NA=!1,da=null;const Ap=new Set;function QA(){NA||(NA=!0,window.addEventListener("deviceorientation",$Y))}function $Y(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(Ap.size){const n=JP(VP(zP(e.beta,e.gamma),WP()));for(const o of Ap)o(n,t)}FY(e.beta,e.gamma,t)}function Cp(){if(da)return da;if(typeof matchMedia!="function"||!matchMedia(gd).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(QA(),da=Promise.resolve(!0),da):(da=t.call(e).then(n=>(n==="granted"&&QA(),n==="granted")).catch(()=>(da=null,!1)),da)}function XP(e){return Ap.add(e),()=>Ap.delete(e)}function IY(e){iu.clear(),iu.set(HP(),{...e}),ka=[],c1(!1)}function KP(){return iu.size>0}function _Y(){if(OA||(OA=!0,!matchMedia(gd).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){Cp();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||Cp().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const qn={u:!1,d:!1,l:!1,r:!1},Un={active:!1,dx:0,dy:0};function qY(){let e=0,t=0,n=0;const o=qn.l||qn.r||qn.u||qn.d;return Un.active?(e=Un.dx,t=Un.dy,n=e):o||!Ke.active?(qn.l&&(e-=1),qn.r&&(e+=1),qn.u&&(t-=1),qn.d&&(t+=1),n=e):(e=Ke.dx,t=Ke.dy,n=Ke.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function f2(){qn.u=!1,qn.d=!1,qn.l=!1,qn.r=!1,Un.active=!1,Un.dx=0,Un.dy=0}function jA(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let GA=!1;function UY(e){GA||(GA=!0,Ar(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return A9(),t.preventDefault(),!0;const n=jA(t);return n?(qn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=jA(t);n&&(qn[n]=!1)}),tv(f2),_Y(),NY(),OY(e),QY(e))}function OY(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function NY(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(Un.dx=0,Un.dy=0):(Un.dx=l/d,Un.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}Un.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,Un.active=!1,Un.dx=0,Un.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function QY(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():A9()})}function Uc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:ik()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(yW(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,Ad(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:rv})),u.lives<=0?(Ac.onDeath(),!0):!1)}function jY(){const e=Math.floor(u.souffle);u.souffle=0,d0(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:rv}),u.mult>1&&(u.mult=1,Ad(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,Ac.onDeath()}function GY(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*HF(mf())*qC(u.width)*Y_(),u.targetGap=V(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function zY(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*zl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function VY(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*zl(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<bn+s?(a=2*(bn+s)-a,r<0&&(r=-r)):a>t-bn-s&&(a=2*(t-bn-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||Ds(l)||Wr(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??ye;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=V(i,d[0],d[2]),p=V(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,C=a-d[1],E=d[3]-a,k=Math.min(A,w,C,E);k===A?(b=-1,M=0,i=d[0]-s):k===w?(b=1,M=0,i=d[2]+s):k===C?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&Mk(e)}const ii={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function JY(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*ii.ecart+0,y:u.birdY+t*ii.ecart+o,vx:e*ii.elan,vy:t*ii.elan,life:ii.vie,maxLife:ii.vie,r0:2,a:.26,glycine:n})}function zA(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=qY();sO(e,t,n);const r=!u.apercu&&!u.dlLock&&(!Pa()||Ly())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=Ti*(u.injecting?.45:1)*Math.min(1,n),C=x<0?JF(u.currentSpeed*u.slowMul):1,E=u.birdX,k=u.birdY;u.birdX=V(u.birdX+x*w*C,Re,u.width-Re),u.birdY=V(u.birdY+A*w,bn+Re,u.height-bn-Re),s=(u.birdX-E)/(Ti*C),i=(u.birdY-k)/Ti}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=t$(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=o$();r&&u.smokeTimer%ii.tous===0&&s<-.35&&JY(1,0,c),KV(),HV();for(const x of u.smoke)x.vx===void 0?x.x-=Be.derive:(x.x+=x.vx-(x.derive??ii.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;u.smoke=u.smoke.filter(x=>x.life>0),JV(r,i,c),FJ(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/iv),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!jl("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/_B)),!u.injecting&&!u.dlLock&&!jl("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/qB)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?$0.relique:u.slowActive?$0.ralenti:1;if(u.frein=KF(u.frein,l),u.slowMul=u.frein*u.bouVit,GY(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(rq(),sq(jY))return!1;aJ(),tz(),mz(o)}Bm(),dL();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const x=V((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(mB-1)*x*u.tn.fade}const d=f*u.bouVit*zF(u.width,u.height)*(u.apercu?CB:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),cq();const h=u.progress+VF(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*AB),g=!u.injecting&&!yv(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!Iw());g&&!_1(u)&&sL.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=LB&&(oJ(),u.relicTimer=iC)),y&&u.mult<Zg&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(rJ(),u.braiseTimer=vB)),u.spawnTimer<=0&&(!u.injecting&&RI()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!lJ()&&!Pa()&&!Iw()&&(u.svPhase==="salve"?mJ():$I()),u.spawnTimer=u.svPhase==="salve"?uJ(m):m));for(const x of u.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)zY(x);else if(x.bouncy)VY(x);else if(x.libre){const A=(x.plaqT??0)>0?u.tnScroll:zl(x.x);x.x+=((x.vx0??0)-u.currentSpeed*A)*u.slowMul,x.y=(x.y??0)+(x.vy0??0)*u.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*u.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*u.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*u.slowMul)}else{let A=-u.currentSpeed*(x.t==="couloir"?u.tnScroll:zl(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*u.slowMul,x.y=(x.y??0)+w*u.slowMul}if(CI(),aq(),iq(),kJ(),H_()&&tG(),u.obs=u.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<u.width+80),!u.injecting&&!Pa()){for(const x of u.obs)if(!(x.dead||x.inerte||Ds(x)||Wr(x))){if(x.t==="gate"){if(Er(x,()=>NM(x))&&Uc())return!1;const A=x.cy??0,w=x.gap??0,C=x.w??ye;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+C/2<=u.birdX)if(x.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>A-w/2&&u.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;u.progress+=E,u.souffle+=E,x.flash=16,u.floats.push({x:x.x+C/2,y:A,t:`+${E}`,life:42,col:Ka}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:x.x+C/2,y:A-22,t:"+50",life:60,col:Ka}),rW()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(Er(x,()=>tJ(x))&&Uc())return!1}else if(x.t==="couloir"){if(Er(x,()=>QM(x))&&Uc())return!1;!x.passe&&x.x+(x.w??ye)<=u.birdX&&(x.passe=!0,u.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,Er(x,()=>uA(x,7))&&Uc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];cy(x).map((C,E)=>[(A[E]??4)*Math.cos(C),(A[E]??4)*Math.sin(C)]).forEach((C,E)=>{x.nested&&E===1?u.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:c4(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...O1("bomb")}):u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,Er(x,()=>nJ(x,8))&&Uc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];cy(x).map((C,E)=>[(A[E]??8.5)*Math.cos(C),(A[E]??8.5)*Math.sin(C)]).forEach((C,E)=>{if(x.nested&&E===1){u.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:c4(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...O1("bombsq")});return}u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),Er(x,()=>uA(x,(x.s??0)*.5))){x.dead=!0;const A=u.lives<(x.rare?xv:ko);A&&u.lives++,u.apercu||(u.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&Mq())}}else if(sJ(x))iJ(x);else if(Er(x,()=>v9(x))&&Uc())return!1}}for(const x of u.floats)x.y-=.6,x.life--;u.floats=u.floats.filter(x=>x.life>0),xW(),fI(),u.cueillette&&++u.cueillette.age>=mW&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!Pa()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:b}=u;if(b&&!u.injecting){const x=u.currentSpeed*u.slowMul*u.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)u.braise=null;else if(LM()&&LG(b,x)||b.noir)EG(b)&&(u.braise=null);else if(yy(b))b.trem=(b.trem??0)+1,b.rot+=Or.vrille*b.trem/Math.max(1,Or.tremble),b.trem>=Or.tremble&&nL();else{const A=u.birdX-b.x,w=u.birdY-b.y,C=Bt+b.s*.7;A*A+w*w<C*C&&(u.braise=null,u.mult=Math.min(Zg,u.mult+1),Ad(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:zi}))}}else b&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(yy(M))M.trem=(M.trem??0)+1,M.trem>=Zr.tremble&&oL();else{const x=u.birdX-M.x,A=u.birdY-M.y,w=Bt+M.s*.7;x*x+A*A<w*w&&u.dlPhase==="none"&&!Qs()&&!_1(u)&&Ac.onRelicCaptured()}return qI(),Sq(),kG(),iW(),UJ(),HJ(Z()),ZJ(Z()),Gq(),kU(),PY()}let VA=null,La=null,JA=!1;function WA(e,t){t!==JA&&(JA=t,e?.classList.toggle("plie",t))}function WY(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==VA&&(VA=e,La=e.getContext("2d")),!La)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return La.setTransform(s,0,0,s,0,0),La.clearRect(0,0,o.width,o.height),La.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function ai(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function ZM(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function HA(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function Nb(e,t,n,o){if(o<=n||e.length<2)return[];const r=[HA(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(HA(e,t,o)),r}function Sr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function HY(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=ZM(e);return Nb(e,r,0,r[r.length-1]*t)}function YA(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function XA(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:Sr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function YY(e,t,n,o,r,s,i){const a=Math.min(o+We,t.boite.x1+r),c=Sd(e),l=[];for(let C=s;C<a;C+=3)l.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&l.push(C+r);l.push(a),l.sort((C,E)=>C-E);const f=e.xBouche+r,d=V(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const C of l){const E=C-r;if(C>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...XA(h,r,d),...YA(h,r,a).slice(1)),g.push(...XA(p,r,d),...YA(p,r,a).slice(1));break}C>f-d||(m.push([C,Ld(e,n,E)]),g.push([C,Ed(e,n,E)]))}const M=e.xPente-c+r,x=C=>C>=qm?C:0,A=x(V(M-s,0,i)),w=x(V(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function XY(e,t,n,o,r,s,i){const a=l=>LL(t,l[0]-r,l[1]),c=t.grille?void 0:l=>UU(t,l[0]-r,l[1]);return EU(KY(YY(e,t,n,o,r,s,i)),qm,!0,void 0,a,c)}function KY(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...Sr(i,[0,-1],[1,0],o),...s(t,e.nH),...Sr(a,[1,0],[0,1],r),...Sr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...Sr(c,[-1,0],[0,-1],o),Sr(i,[0,-1],[1,0],o)[0]]}function ZY(e,t,n){const o=-We,r=e+We,s=-We,i=t+We,a=Math.max(0,n-We),c=[[o,t/2],...Sr([o,s],[0,-1],[1,0],a),...Sr([r,s],[1,0],[0,1],a),[r,t/2]],l=ZM(c),f=l[l.length-1];return c.push(...Sr([r,i],[0,1],[-1,0],a),...Sr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+We-a+Math.PI*a/2}}function eX(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=ZY(t,n,o),c=ZM(s),l=c[c.length-1],f=(1-r)*a,d=[Nb(s,c,f,i-f),Nb(s,c,i+f,l-f)];for(const h of d)ai(e,h)}function tX(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),WA(t,!1);return}e.style.display="block";const r=WY(e,t);if(!r||!La)return;WA(t,!0);const s=La,{width:i,height:a}=u;s.strokeStyle=H,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=Pd(),h=o.ploie,p=Math.max(0,r.rayon-We);if(c==="arrivee"){const m=Z(),g=Math.min(u.dlXG,n.xBouche+u.dlS);ai(s,XY(n,o,a,i,u.dlS,g,p));const y=m?1:Td(n);for(const b of o.murs){const M=RL(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,ai(s,HY(b.base,m?1:M).map(([x,A])=>[x+u.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of ep(o,d,f))ai(s,m);for(const m of o.murs)ai(s,cc(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)ai(s,AL(g));const m=ie.sortie;KA(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...ep(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[cc(g.base,g.graine,d,f,h,10),g.graine])];if(l-ie.effondre<nX)for(const[g,y]of m)ai(s,ZP(g,y));u.lives>0&&l>=Dr.recadre&&KA(s,i,a,r.rayon,(l-Dr.recadre)/(Dr.recadreFin-Dr.recadre));return}}const nX=120;function KA(e,t,n,o,r){const s=br(r/.45),i=br((r-.4)/.45),a=Math.max(0,o-We);if(i<=0&&s>0){const c=(t/2+We-a)*s;for(const l of[-We,n+We])ai(e,[[t/2-c,l],[t/2+c,l]])}i>0&&eX(e,t,n,o,i)}function ZP(e,t){const n=Math.max(0,u.dlT-ie.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function oX(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){iX(e,t);return}let[o,r]=ac(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=Z()||!m?1:V(Td(m)*1.5,0,1)}else n==="porte"?i=br((u.dlT/ie.porte-.35)/.65):n==="effondre"&&([o,r]=ZP([[o,r]],.5)[0]);if(s<=.01)return;const a=Oa(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?H:He,p=h===H?He:H;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=He,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=H,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const rX=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function sX(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=nt,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function iX(e,t){const n=u.dlT,o=ie.sortie,r=Z(),s=TL(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*br(n/30):.7;sX(e,s.x,s.y,s.r,s.tourne,f,H,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...aX(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Oa(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=V(i.k,0,1),e.fillStyle=H,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Oa(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=Oa(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=nt;for(const d of rX){const h=f+2+d.v*(1-(1-V(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=nt,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function aX(e){const[t,n]=ac(e,e.sortie);return{x:t,y:n}}const cX=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function lX(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=H,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=H,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=nt;const i=a=>r[a];for(const[a,c,l]of cX){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Qb=Dr,jb=xi,Fn=(e,t)=>e[t];function uX(e,t){return Di.large*(1-t*(1-V((1-e)/.2,.35,1)))}const Lh=new Float32Array(Vo),Eh=new Float32Array(Vo);function fX(e,t,n){const o=t.t;if(o>=jb.retraitFin)return;const r=Fn(t.qx,0),s=Fn(t.qy,0),i=Fn(t.qx,Vo-1),a=Fn(t.qy,Vo-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<Qb.accroche?1:At((o-jb.lache)/8);for(let p=0;p<Vo;p++){const m=p/(Vo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Lh[p]=Fn(t.qx,p)+l*g,Eh[p]=Fn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Vo-1,p+1),b=Fn(Lh,y)-Fn(Lh,g),M=Fn(Eh,y)-Fn(Eh,g),x=Math.hypot(b,M)||1,A=m*uX(p/(Vo-1),d)/2;return[Fn(Lh,p)-M/x*A,Fn(Eh,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Vo;p++)e.lineTo(...h(p,1));for(let p=Vo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function dX(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function e7(e,t,n,o){if(t.t<Qb.accroche||t.t>=jb.mue+Qb.efface)return;e.save(),e.globalAlpha*=1-K$(t.t);const r=Fn(t.qx,0)-t.vuX,s=Fn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])dX(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,Di.large,o);e.restore()}function hX(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,fX(e,t,n),e7(e,t,!1,n),e.restore())}function pX(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,e7(e,t,!0,n),e.restore())}const mX="Esquive et retiens le chemin.";function t7(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:z(11,o,1,0),v:z(11,o,2,0),allume:z(11,o,3,0),depart:z(11,o,4,0),phase:z(11,o,5,0)*Math.PI*2,taille:z(11,o,6,0),angle:z(11,o,7,0)*Math.PI*2,elan:z(11,o,8,0)}))}function n7(){const e=Uo,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function gX(e,t=!1){const n=Uo,o=e*q,r=n7();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function Eg(e,t,n,o,r,s,i=Uo.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function yX(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(d,h,p,m=!0)=>{const g=Math.round(Math.max(0,Math.min(1,p))*100)/100,y=g>0?h:m&&d.textContent||"",b=`${y}|${g}`;r.get(d)!==b&&(r.set(d,b),d.textContent!==y&&(d.textContent=y),d.style.opacity=String(g),d.style.visibility=g>0?"":"hidden")},i=document.createTextNode(""),a=document.createElement("span");a.className="te-roue";const c=document.createElement("span");c.className="te-neuf",a.append(c),o.append(i,a);let l="";const f=(d,h,p,m)=>{const g=Math.round(Math.max(0,Math.min(1,h))*100)/100,y=Math.round(Math.max(0,Math.min(1,m))*100)/100,b=g>0?d:o.textContent||"",M=`${b}|${g}|${p}|${y}`;if(l===M)return;l=M;const x=b.lastIndexOf(" "),[A,w]=x<0?[b,""]:[b.slice(0,x+1),b.slice(x+1)];i.data!==A&&(i.data=A),c.textContent!==w&&(c.textContent=w),a.dataset.avant!==p&&(a.dataset.avant=p),a.style.setProperty("--roule",String(y)),o.style.opacity=String(g),o.style.visibility=g>0?"":"hidden"};return{annonce(d){s(n,mX,d??0,d!==null)},etiquette(d,h,p){f(d,h,p?.avant??"",p?.roule??1)},mesurerAnnonce(d){return sp(n,d)},mesurerEtiquette(d){return sp(o,d)},retirer(){t.remove()}}}function o7(e,t,n,o,r=0){if(!r){e.textAlign="center",e.fillText(t,n,o);return}const s=a=>e.measureText(a).width,i=n-nM(t,s,r)/2;e.textAlign="left";for(const a of fE(t,s,r))a.signe.trim()&&e.fillText(a.signe,i+a.x0,o)}function bX(e,t,n,o,r=0){const s=document.createElement("canvas"),i=s.getContext("2d",{willReadFrequently:!0});if(!i)return[];i.font=t;const a=Math.ceil(nM(e,f=>i.measureText(f).width,r));s.width=a+4,s.height=Math.ceil(n*1.4+4),i.font=t,i.textBaseline="middle",i.fillStyle="#000",o7(i,e,s.width/2,s.height/2,r);const c=i.getImageData(0,0,s.width,s.height).data,l=[];for(let f=o/2;f<s.height;f+=o)for(let d=o/2;d<s.width;d+=o)c[(Math.floor(f)*s.width+Math.floor(d))*4+3]>60&&l.push([d-s.width/2,f-s.height/2]);return l}const Sh=new Map;function r7(e){const t=`${e.police}|${e.texte}|${e.espace??0}`;let n=Sh.get(t);return n||(n=t7(bX(e.texte,e.police,e.corps,Math.max(2,e.corps*Uo.pas),e.espace)),Sh.size>8&&Sh.clear(),Sh.set(t,n)),n}function s7(e,t){if(typeof e.measureText!="function")return[];e.save(),e.font=t.police;const n=zN(t.texte,t.x,o=>e.measureText(o).width,t.espace);return e.restore(),n.every(o=>o.x1>=o.x0)&&n.some(o=>o.x1>o.x0)?n:[]}const Ph=new Map;function xX(e,t){const n=`${t.police}|${t.texte}|${t.x}|${t.espace??0}`;let o=Ph.get(n);return o||(o=dE(s7(e,t)),Ph.size>8&&Ph.clear(),Ph.set(n,o)),o}function vX(e,t,n,o){const r=e.globalAlpha;e.save(),e.font=t.police,e.textBaseline="middle",e.fillStyle=t.couleur??`rgb(${De.etoiles[0]})`,n.forEach((s,i)=>{const a=pE(Vm(i),o);a<=.01||(e.save(),e.beginPath(),e.rect(Math.max(s.x0,t.x-1e4),t.y-2*t.corps,Math.min(s.x1,t.x+1e4)-Math.max(s.x0,t.x-1e4),4*t.corps),e.clip(),e.globalAlpha=r*a,o7(e,t.texte,t.x,t.y,t.espace),e.restore())}),e.restore(),e.globalAlpha=r}const ZA=(e,t)=>(e%t+t)%t,Zs=8;function e3(e,t,n,o,r={dx:0,dy:0},s=!1,i=0){if(n<0)return;const a=i>0,c=Uo,l=r7(t);if(!l.length)return;const f=xX(e,t);f.length&&vX(e,t,f,n);const d=Array.from({length:Zs},()=>new Path2D),h=Array.from({length:Zs},()=>new Path2D);for(const m of l){const g=t.x+m.tx,y=f.length?hE(f,g):0,{part:b,eclat:M,alpha:x}=WN(y,n,!1,s||a);if(x<=.01)continue;const A=t.y+m.ty;if(a){const R=YN(m,b,i),U=c.etoile.r*(.6+.8*m.taille)*b+c.eclat.r*M,O=(c.etoile.force*b+c.etoile.force*M)*x,J=Math.min(Zs-1,Math.floor(O*Zs));if(J<=0)continue;h[J].moveTo(g+R.dx+U,A+R.dy),h[J].arc(g+R.dx,A+R.dy,U,0,Math.PI*2);continue}const w=o.x+m.u*o.w,C=o.y+m.v*o.h,E=HN(m,b),k=g+(w-g)*b+Math.sin(b*Math.PI)*(m.v-.5)*c.courbe+E.dx,S=A+(C-A)*b+E.dy,T=b>0?o.x+ZA(k+r.dx*b-o.x,o.w):k,P=b>0?o.y+ZA(S+r.dy*b-o.y,o.h):S,B=.85+.15*Math.sin(n*5+m.phase),F=c.etoile.r*(.6+.8*m.taille)*b+c.eclat.r*M,I=(c.etoile.force*b+B*M)*x,$=Math.min(Zs-1,Math.floor(I*Zs));if(!($<=0)&&(h[$].moveTo(T+F,P),h[$].arc(T,P,F,0,Math.PI*2),M>.05)){const R=c.eclat.halo*M;d[$].moveTo(T+R,P),d[$].arc(T,P,R,0,Math.PI*2)}}const p=De.etoiles[0];for(let m=1;m<Zs;m++){const g=(m+.5)/Zs;e.fillStyle=`rgba(${p},${(g*c.eclat.force).toFixed(3)})`,e.fill(d[m]),e.fillStyle=`rgba(${p},${g.toFixed(3)})`,e.fill(h[m])}}let y0=null,b0=null;function MX(e,t,n){const o=Cf(e,t);return{x:(Z()?0:-n*q*_.derive)+o.x,y:o.y}}function wX(e,t,n,o,r){if(Z())return;const s=n7(),i=t.age*q,a=Math.round(s.lu/q),c=MX(t,n,t.age);(t.age<a||b0?.tube!==t)&&(b0={tube:t,...c}),!(i<s.lu)&&(y0?.tube!==t&&(y0={tube:t,texte:r()}),y0.texte&&e3(e,y0.texte,i-s.lu,o,{dx:c.x-b0.x,dy:c.y-b0.y}))}let x0=null;function AX(e,t,n,o,r){Z()||t<0||(x0?.cle!==n&&(x0={cle:n,texte:r()}),x0.texte&&e3(e,x0.texte,t,o,void 0,!0,av.etiquette.pres))}function CX(){y0=null,b0=null,x0=null}let l1=null;function kX(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=hM({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*Ss.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*Ss.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:t7(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function LX(e,t){const n=Math.round(t.h*Ss.corps),o=`${e}|${n}`;return l1?.cle!==o&&(l1={cle:o,texte:kX(e,n)}),l1.texte}let kp=[],Wn=null;function EX(){return kp}const e6=(e,t)=>(e%t+t)%t,n0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Oc=8;function SX(e,t,n,o,r,s){if(kp=[],!n){Wn=null;return}const i=Uo,a=Ss,c=Z(),l=o*q,f=n.repondu>=0?n.repondu*q:1/0,d=Cf(t,r),h={x:(c?0:-t.age*q*_.derive)+d.x,y:d.y};l<f||!Wn?Wn={tube:t,x:h.x,y:h.y,dx:0,dy:0}:Wn.tube!==t?Object.assign(Wn,{tube:t,x:h.x,y:h.y}):(Wn.dx+=h.x-Wn.x,Wn.dy+=h.y-Wn.y,Wn.x=h.x,Wn.y=h.y);const{dx:p,dy:m}=Wn,g=LX(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=hM(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=fo(r),C=M.map((P,B)=>oj(n,B,o,c)),E=Array.from({length:Oc},()=>new Path2D),k=Array.from({length:Oc},()=>new Path2D);g.etoiles.forEach((P,B)=>{const F=C[g.ligne[B]];if(F<=0)return;const I=c?F:n0((F-P.allume*.75)/.25);let $=0;if(l>=f){const se=i.disperse*(1-i.ecart);$=c?1:n0((l-f-P.depart*i.disperse*i.ecart)/se)}if(I<=.01)return;const R=1-$,U=Eg(x+P.tx,A+P.ty,x,y,w.cx,w.cy,a.fuite),O=s.x+P.u*s.w,J=s.y+P.v*s.h,W=U.x+(O-U.x)*$+Math.sin($*Math.PI)*(P.v-.5)*40,Y=U.y+(J-U.y)*$,ee=$>0?s.x+e6(W+p*$-s.x,s.w):W,le=$>0?s.y+e6(Y+m*$-s.y,s.h):Y,G=.85+.15*Math.sin(l*5+P.phase),N=i.etoile.r*(.6+.8*P.taille)*$+i.eclat.r*U.s*R,X=(i.etoile.force*$+G*R)*I,te=Math.min(Oc-1,Math.floor(X*Oc));if(!(te<=0)&&(k[te].moveTo(ee+N,le),k[te].arc(ee,le,N,0,Math.PI*2),R>.05)){const se=i.eclat.halo*U.s*R;E[te].moveTo(ee+se,le),E[te].arc(ee,le,se,0,Math.PI*2)}});const S=TX(n),T=S&&l>=f?DX(De.etoiles[0],Lw(S,n.precedent),n0((l-f)/a.teinte)):De.etoiles[0];for(let P=1;P<Oc;P++){const B=(P+.5)/Oc;e.fillStyle=`rgba(${T},${(B*i.eclat.force).toFixed(3)})`,e.fill(E[P]),e.fillStyle=`rgba(${T},${B.toFixed(3)})`,e.fill(k[P])}l>=f+i.disperse||M.forEach((P,B)=>{if(!P.reponse)return;const F=C[B];if(F<=0)return;const I=g.lignes[B],$=Eg(x+I.g-a.ecart*b,A+I.y,x,y,w.cx,w.cy,a.fuite),R=Eg(x+I.d,A+I.y,x,y,w.cx,w.cy,a.fuite),U=P.reponse===S;let O=F,J=1;if(l>=f){const se=(l-f)/i.disperse;U?(J=1+1.2*Math.sin(Math.min(1,se*2)*Math.PI*.5),O*=1-n0((se-.4)/.6)):O*=1-n0(se*3)}const W=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+B),Y=Math.max(2.5,a.etoile.r*b*$.s)*W*J,ee=Math.max(8,a.etoile.halo*b*$.s)*W*J,le=Lw(P.reponse,n.precedent);O>.01&&PX(e,$.x,$.y,Y,ee,le,O);const G=b*a.interligne*Math.min($.s,R.s),N=a.cible,X=Math.min($.x-ee,R.x)-N,te=Math.max(R.x,$.x+ee)+N;kp.push({reponse:P.reponse,texte:P.texte,x:$.x,y:$.y,r:Y,boite:{x:X,y:($.y+R.y)/2-G/2,w:te-X,h:G},ouverte:F>=1&&!n.mode})})}function PX(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=Ss.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${De.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function TX(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function DX(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function RX(){l1=null,kp=[],Wn=null}const i7=Math.PI*2,{trait:ws,juste:t6,faux:n6}=oe.couleurs;function Gb(e,t,n,o,r,s,i,a=1,c=1,l=1,f=!0){const d=t.pts[n],h=t.sols[n],p=Fd(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],h);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*oe.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=oe.filsPas){const C=d[w];if(C.z-h<.4)continue;const[E,k]=p(C,h),[S,T]=p(C,C.z);e.moveTo(E,k),e.lineTo(S,T)}e.globalAlpha=g*oe.fils*c,e.lineWidth=oe.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],d[w].z);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*oe.trainee*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*l,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,a7(e,y,b,r*1.6);const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,i7),e.fillStyle=o,e.fill(),e.globalAlpha=g}function BX(e,t,n,o,r){if(r<=0||o.trace<=0)return;const s=e.globalAlpha;e.save(),au(e,o.boite,oe.carte.rayon*o.s),e.clip(),e.globalAlpha=s*r*LE(t,n).alpha*o.trace,Gb(e,t,n,ws,2.2,1,o),e.restore(),e.globalAlpha=s}function a7(e,t,n,o){e.beginPath(),e.arc(t,n,o,0,i7),e.fillStyle=De.fond,e.fill(),e.lineWidth=1.3,e.stroke()}function FX(e,t,n){const o=e.pts[t],r=o[o.length-1];return Fd(e,t,n)(r,r.z)}function au(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}function zb(e,t,n=!1){const{pl:o,dy:r}=t,s=i=>{e.translate(o.cx,o.cy),e.rotate(i),e.translate(-o.cx,-o.cy)};if(n){o.angle&&s(-o.angle),r&&e.translate(0,-r);return}r&&e.translate(0,r),o.angle&&s(o.angle)}const Th=1e5;function $X(e,t){zb(e,t),au(e,t.pl.boite,oe.carte.rayon*t.pl.s),e.rect(-Th,-Th,2*Th,2*Th),zb(e,t,!0),e.clip("evenodd")}function Lp(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=oe.carte,c=e.globalAlpha,l=t.pts.map((f,d)=>{const h=zs(t,d,n);if(h.alpha<=0||h.boite.x+h.boite.w<n.x-h.boite.h)return null;const p=i?i(d):{part:1,alpha:1,marques:1};if(p.alpha<=0)return null;const m=s?s(d,h):0;if(m>=1)return null;let g=0;if(!r&&p.alpha<1){const y=Da(n);g=-(1-p.alpha)*(h.cy-(y.y+y.h/2))}return{pl:h,e:p,l:m,dy:g}});for(let f=t.pts.length-1;f>=0;f--){const d=l[f];if(!d)continue;const{pl:h,e:p,l:m}=d,g=LE(t,f),y=m>0?Math.pow(1-m,1.6):1,b=m>0?(1-m)*(1-m):1,M=m>0?1+(xe.page.bavure-1)*m:1,x=c*o*p.alpha*h.alpha;e.save();for(let k=0;k<f;k++){const S=l[k];S&&$X(e,S)}zb(e,d),au(e,h.boite,a.rayon*h.s);const A=g.tenu,w=g.faux?IX(bQ(t,r)):ws,C=A&&t.verdict>=0?g.faux?w:t6:null;e.strokeStyle=C??ws,e.globalAlpha=x*b*(A?a.bordPris:a.bord)*(p.bord??1),e.lineWidth=A?1.6:1,p.bord!==0&&e.stroke(),h.trace>0&&(e.save(),e.clip(),e.globalAlpha=x*g.alpha*h.trace,Gb(e,t,f,w,2.2,p.part,h,y,b,M,!0),f===t.iVrai&&kE(t)&&(e.globalAlpha=x*h.trace,Gb(e,t,f,t6,3,gQ(t,r),h,y,b,M,!1)),e.restore());const E=x*b*h.trace*(p.marques??1);if(E>0){const k=g.faux&&A&&t.verdict>=0?w:ws;UX(e,vE(h),A,k,E),_X(e,f+1,h,k,E),h.trace>0&&(e.save(),au(e,h.boite,a.rayon*h.s),e.clip(),qX(e,t,f,h,k,E*h.trace),e.restore())}e.restore()}e.globalAlpha=c}function IX(e){if(e<=0)return ws;if(e>=1)return n6;const t=parseInt(ws.slice(1),16),n=parseInt(n6.slice(1),16);let o="#";for(const r of[16,8,0]){const s=Math.round((t>>r&255)+((n>>r&255)-(t>>r&255))*e);o+=s.toString(16).padStart(2,"0")}return o.toUpperCase()}function _X(e,t,n,o,r){const s=oe.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function qX(e,t,n,o,r,s){const i=oe.carte.depart,a=Math.round(i.corps*o.s);e.font=`500 ${a}px Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;const c=e.measureText(o6).width,l=sQ(t,n,o,c,a);e.globalAlpha=s*i.force,e.fillStyle=r,e.textAlign="left",e.textBaseline="top",e.fillText(o6,l.x,l.y)}const o6="Départ";function UX(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:oe.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,au(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const o0=8;function Sg(e,t,n,o=n,r=null,s=null){if(t.eclat<0)return;const i=t.eclat*q,a=AQ(t,n,o,i,r);if(!a.length)return;const c=lM(t.sortie),l=c<0?1:1-jy(c),f=[];for(const d of a){if(s&&s==="cadre"!==d.cadre)continue;const h=LQ(d,i);f.push(d.cadre?{...h,alpha:h.alpha*l}:h)}t3(e,f)}function t3(e,t){const n=Array.from({length:o0},()=>[]);for(const r of t){const s=Math.min(o0-1,Math.floor(r.alpha*o0));s<=0||r.r<=0||n[s].push(r.x,r.y,r.r)}const o=De.etoiles[0];for(let r=1;r<o0;r++){const s=n[r];if(s.length){e.fillStyle=`rgba(${o},${((r+.5)/o0).toFixed(3)})`,e.beginPath();for(let i=0;i+2<s.length;i+=3)e.moveTo(s[i]+s[i+2],s[i+1]),e.arc(s[i],s[i+1],s[i+2],0,Math.PI*2);e.fill()}}}const Vb=2.2*1.6;function OX(e,t,n,o,r,s=!1){const i=SQ(t,s),a=lM(t.sortie,s);if(i<0||a>=TQ)return;const c=oe.carte,l=zs(n,0,r),f=c.rayon*l.s,d=e.globalAlpha;e.save(),au(e,l.boite,f);const h=jy(a)*l.alpha;h>0&&(e.globalAlpha=d*h*c.bord,e.strokeStyle=ws,e.lineWidth=1,e.stroke(),e.globalAlpha=d,BX(e,n,0,l,jy(a)));const p=jm(t,fo(o)),m=PE(i,p,{x:l.ax,y:l.ay},Vb);m.point>0&&(e.globalAlpha=d*m.point*l.alpha,e.strokeStyle=ws,a7(e,l.ax,l.ay,Vb)),m.balle>0&&(e.globalAlpha=d*m.balle,Gm(e,m.x,m.y,m.r,{balle:t.balle,w:mv(t),contact:vm(t.roulis),lisere:He,liseA:Math.min(1,m.r/p.r)})),e.restore(),e.globalAlpha=d}function NX(e,t,n,o,r=!1){const s=PQ(lM(t.sortie,r));if(s<=0)return;const i=zs(n,0,o);c7(e,i.ax,i.ay,s,e.globalAlpha*i.alpha,De.etoiles[0])}function c7(e,t,n,o,r,s){const i=Jt.depart.carte.eclat;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=r*i.force;const a=i.halo*(.5+.5*o),c=e.createRadialGradient(t,n,0,t,n,a);c.addColorStop(0,`rgba(${s},${(.9*o).toFixed(3)})`),c.addColorStop(.25,`rgba(${s},${(.35*o).toFixed(3)})`),c.addColorStop(1,`rgba(${s},0)`),e.fillStyle=c,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill();const l=i.rais*o,f=1.6*o+.4;e.fillStyle=`rgba(${s},${(.85*o).toFixed(3)})`,e.beginPath(),e.moveTo(t-l,n),e.lineTo(t,n-f),e.lineTo(t+l,n),e.lineTo(t,n+f),e.closePath(),e.moveTo(t,n-l),e.lineTo(t+f,n),e.lineTo(t,n+l),e.lineTo(t-f,n),e.closePath(),e.fill(),e.restore()}let qi=null;function QX(e,t,n,o=!1,r=()=>[]){o||t.verdict<0||qi?.ch!==t&&(qi={ch:t,texte:n(),tete:jX(e,r())})}function l7(e,t,n,o=!1){o||t.verdict<0||qi?.ch!==t||!qi.texte||!Vs(t)||e3(e,qi.texte,t.verdict*q,n)}function jX(e,t){return t.map((n,o)=>({plaque:n,points:XN(n.texte,r7(n.texte)),lettres:s7(e,n.texte),reglage:o===0?Ce.question:Ce.valider,slot:31+2*o}))}function GX(e){return qi?.ch===e?qi.tete:[]}function zX(){qi=null}let Dh=null;function u7(e,t){const n=`${t.x}|${t.y}|${t.w}|${t.h}`;return(Dh?.ch!==e||Dh.cle!==n)&&(Dh={ch:e,cle:n,s:{trace:OQ(e,t),tete:GX(e)}}),Dh.s}function f7(e,t,n,o){e.beginPath();for(let r=0;r<=24;r++){const s=t(n+(o-n)*r/24);r?e.lineTo(s.x,s.y):e.moveTo(s.x,s.y)}}function VX(e,t,n,o){const r=$Q(o);Lp(e,t,n,r.carte,!1,null,l=>l===t.ici?{part:r.trace,alpha:1,marques:r.marques,bord:0}:l>t.ici?{part:1,alpha:r.pile,marques:r.pile}:{part:0,alpha:0,marques:0});const s=$d(DE(t,n)).point,i=zQ(),a=i.length,c=e.globalAlpha;e.strokeStyle=ws,e.lineWidth=1.6,e.lineCap="round",i.forEach((l,f)=>{const d=Gy(l,o);d<=.01||(e.globalAlpha=c*oe.carte.bordPris*d,f7(e,s,zy+f/a,zy+(f+1)/a),e.stroke())}),e.globalAlpha=c,!(o>=uM)&&t3(e,u7(t,n).trace.map(l=>IE(NQ(l),o,l.x,l.y)))}function JX(e,t,n){const o=e.globalAlpha;for(const r of t){const s=$E(r),i=r.plaque,a=i.texte,c=BE(r);if(e.font=a.police,e.textAlign="center",e.textBaseline="middle",e.fillStyle=i.couleur,s.texte.forEach((d,h)=>{const p=Gy(d,n);if(p<=.01)return;const m=Math.max(c[h].x0,a.x-1e4),g=Math.min(c[h].x1,a.x+1e4);e.save(),e.beginPath(),e.rect(m,a.y-2*a.corps,g-m,4*a.corps),e.clip(),e.globalAlpha=o*p,e.fillText(a.texte,a.x,a.y),e.restore()}),i.trait<=0)continue;const l=$d(i.cadre).point,f=s.cadre.length;e.strokeStyle=i.bord,e.lineWidth=i.trait,e.lineCap="butt",s.cadre.forEach((d,h)=>{const p=Gy(d,n);p<=.01||(e.globalAlpha=o*p,f7(e,l,h/f,(h+1)/f),e.stroke())})}e.globalAlpha=o}function WX(e,t,n,o,r,s,i,a){const c=DE(n,s),l=Qm(t.avance,t),f=u7(n,s);JX(e,f.tete,o);const d=HQ(t,r,i,c,f,a),h=[];for(const x of d){if(x.de==="trace"&&o<uM)continue;const A=YQ(t,r,l,x.cible);if(!A)continue;const w=IE(x,o,A.x,A.y);"rond"in x.cible&&(w.alpha*=1-w.pris+w.pris*A.force),h.push(w)}t3(e,h);const{x:p,y:m}=c.depart,g=qQ(o);g>0&&c7(e,p,m,g,e.globalAlpha,De.etoiles[0]);const y=IQ(o);if(y<=0||y>=1)return;const b=jm(t,fo(r)),M=_Q(y,b,c.depart,Vb);Gm(e,M.x,M.y,M.r,{balle:t.balle,w:mv(t),contact:vm(t.roulis),lisere:He,liseA:Math.min(1,M.r/b.r)})}const HX=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},YX=8,XX=350,KX=.0015;function ei(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function ZX(e){const t=ei("div","tc");t.style.visibility="hidden",t.inert=!0;const n=ei("div","tc-tete"),o=ei("div","tc-textes"),r=ei("p","tc-question",CE),s=ei("p","tc-verdict");s.setAttribute("role","status");const i=ei("p","tc-aide");o.append(r,s,i);const a=ei("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=ei("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let l=null;c.addEventListener("click",()=>{l&&ME(l)}),a.addEventListener("click",()=>{l&&AE(l)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){l=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Vs(g),C=A?g.verdict*q:-1,E=Z(),k=A?E?Math.max(0,1-C/Uo.disperse):w?0:1:1;m(r,k);const S=oe.question,T=A?E?C>=S.verdictDe?1:0:HX((C-S.verdictDe)/S.verdictEn):0,P=dQ(g);d(s,P,()=>{s.textContent=P}),m(s,T);const B=A?x:"";d(i,B,()=>{i.textContent=B}),m(i,T);const F=wE(g),I=A&&!w&&!E;d(a,`${A},${F},${M},${I}`,()=>{h(a,M&&!A||I),a.disabled=!F});const $=A?g.choisi===g.ici:g.coche===g.ici,R=g.bascule<0&&g.glisse===0,U=vE(zs(g,g.ici,y)),O=R?`${U.x-y.x},${U.y-y.y},${U.w}`:"part";d(c,`${$},${A},${w},${O}`,()=>{c.setAttribute("aria-checked",String($)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,R),R&&Object.assign(c.style,{left:`${U.x-y.x}px`,top:`${U.y-y.y}px`,width:`${U.w}px`,height:`${U.h}px`})})},mesurerQuestion(g){return sp(r,g)},mesurerPlaques(g){return[xw(r,g),xw(a,g)].filter(y=>y!==null)},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,ae(t),t.remove()}}}function eK(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},l=m=>{const g=Da(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=l(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),ww(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,C]=l(y),E=r.z0*A.d/Math.max(r.d0,1);ip(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-C-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>YX&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){ip(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){ww(g,M/Da(y).ecart);return}lQ(g,(s.dernierY-m.clientY)/(Da(y).h*oe.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const C=Math.max(1,performance.now()-g.t)/1e3;aQ(y,(m.clientX-g.x)/Da(b).ecart/C);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!iQ(y,b,x,A))return;const w=performance.now();w-i<XX?(uQ(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),cQ(g,Math.exp(-m.deltaY*KX)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const d7=.05;function Ep(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of wS){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+d7;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function h7(e,t,n,o,r=d7,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=AS[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-wi/2)*o-r,c+(d.v-wi/2)*o-r,wi*o+2*r,wi*o+2*r)}}e.clip()}function tK(e,t,n,o,r){if(t.echelle<=.01)return;const s=Zm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>Qa){e.beginPath();for(const c of AS[n])c.h<=r||e.rect(t.x+(c.u-wi/2)*s-.1,t.y+(c.v-wi/2)*s-.1,wi*s+.2,wi*s+.2);e.clip()}e.fillStyle=He,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=H,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=H,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function p7(e,t,n,o,r,s,i,a=!1){const c=pG(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=H,e.fill(),e.globalAlpha*=ft.lisereA,e.lineWidth=ft.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let u1=null;function nK(e,t,n){const o=`${e.x}|${e.y}|${n}`;return u1?.cle!==o&&(u1={cle:o,ch:gG(e,t)}),u1.ch}Nd(()=>{u1=null});let yn=null,er=null,ml=null,Jb=null,H0=null;const os=(e,t)=>({x:0,y:0,w:e,h:t});function m7(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const g7=()=>m7().y;function y7(e,t){const{x:n,y:o}=m7();return{x:n,y:0,w:e,h:t+o}}const Pr=(e,t)=>{const n=g7();return{x:0,y:-n,w:e,h:t+n}};function b7(){const e=u.gcTube,t=!!e&&!!e.arret&&!!nb()&&!Z(),n=Id(u.gcEssais,u.gcT,Z());if(e&&n>=0)return{rogne:wo(),rayonMax:1/0,zephyr:!1,lueur:1,reprise:BQ(n)};const o={rogne:wo(),rayonMax:1/0,zephyr:!t,lueur:1};return u.gcT<lG&&!Z()?{...o,balle:oK}:o}function oK(e,t,n,o,r){const s=u.gcT,i=o/Bs;p7(e,s,t,n,i,u.height,He);const a=Ky(s);if(!(a>=Tf)){if(a<=Qa){r();return}e.save(),Ep(e,a,t,n,i),r(),e.restore()}}let $n=null;function rK(){const e=D("cassureFond"),t=Q.largeur,n=Q.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!$n||$n.canvas!==e){const s=e.getContext("2d");if(!s)return null;$n={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;($n.l!==t||$n.h!==n||$n.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),$n.l=t,$n.h=n,$n.dpr=o);const{ctx:r}=$n;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function x7(){$n&&($n.canvas.width=0,$n.canvas.height=0,$n=null)}function sK(e,t){const n=u.gcTube,o=u.gcPhase,r=Z(),s=!r&&!!n&&n.eclat>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(lv(n.sortie,r).verre>0||s||n.sortie*q<xC)||o==="retour"&&s&&!!u.gcChoix&&!iK();if(!n||!i){x7();return}const a=rK();if(!a)return;if(a.translate(Q.origine.x,Q.origine.y),o==="effondrement"||o==="entree"){aK(a,e,t);return}if(o==="retour"){const p=n3(Cr()),m=wo();a.save(),a.beginPath(),a.rect(m.x,p,m.w,m.y+m.h-p),a.clip(),Sg(a,n,os(e,t),m,Aw(Pr(e,t),nb())),a.restore();return}const c=a.globalAlpha;a.globalAlpha=c*XQ(u.gcEssais,u.gcT,r),u.gcQuestion&&SX(a,n,u.gcQuestion,u.gcT,os(e,t),wo()),Uy(a,n,os(e,t),b7());const l=Id(u.gcEssais,u.gcT,r),f=u.gcEssais?.cartes;l>=0&&f&&WX(a,n,f,l,os(e,t),Pr(e,t),wo(),u.gcEssais?.avance??0);const d=nb(),h=Aw(Pr(e,t),d);if(r||Sg(a,n,os(e,t),wo(),h,"ciel"),u.gcChoix&&l7(a,u.gcChoix,Pr(e,t),r),d&&OX(a,n,d,os(e,t),Pr(e,t),r),r||Sg(a,n,os(e,t),wo(),h,"cadre"),!u.gcQuestion&&Vy(u.gcEssais)&&wX(a,n,os(e,t),wo(),()=>{const p=D("tawCanvas");return er&&p?er.mesurerAnnonce(p):null}),!u.gcQuestion&&!Vy(u.gcEssais)&&u.gcEssais){const p=NE(u.gcEssais,u.gcT,r);AX(a,p.brise,`${u.gcEssais.depuis}|${p.texte}`,wo(),()=>{const m=D("tawCanvas");return er&&m?er.mesurerEtiquette(m):null})}a.globalAlpha=c}Nd(x7);function iK(){const e=wo();return n3(Cr())>=e.y+e.h}function aK(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=os(t,n),i=e.globalAlpha;if(Z()){const P=yr(r).entree;if(P<=0)return;e.globalAlpha=i*P,Uy(e,o,s,b7()),e.globalAlpha=i;return}const a=Jk(r);if(a<cK)return;const c=Yl(r,!1),l=Yl(Math.max(Ns,r-EN),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=fo(s),d=c.r/nE(),h=wo(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const b=(P,B)=>[f.cx+(P-c.x)/d,f.cy+(B-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Uy(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:l.r/d*(1+lK),zephyr:!1,lueur:jE(r)}),e.restore();const C=h.x-l.x,E=h.x+h.w-l.x,k=h.y-l.y,S=h.y+h.h-l.y;Math.max(Math.hypot(C,k),Math.hypot(E,k),Math.hypot(C,S),Math.hypot(E,S))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const cK=.01,lK=.05;function n3(e){const t=D("lavisFond")?.clientHeight||u.height;return z1(e,t).y-Q.origine.y}function uK(e,t,n){const o=u.gcChoix;if(u.gcPhase!=="retour"||!o)return;const r=Cr();if(Z()){Lp(e,o,Pr(t,n),ky(r),!0);return}const i=D("lavisFond")?.clientHeight||u.height,a=Q.origine.y,c=Pr(t,n),l=x4(r,a+c.y+oe.haut/2,i,!1);if(l<1&&u.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-l),l7(e,o,c),e.globalAlpha=f}Lp(e,o,c,1,!1,(f,d)=>x4(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function fK(e,t){const n=u.gcChoix;if(!n)return null;const o=zs(n,n.iVrai,Pr(e,t)),[r,s]=FX(n,n.iVrai,o);return{x:r,y:s}}let ma={masque:"",stick:"",bandeau:""};function dK(e,t,n){if(u.gcPhase!=="retour")return;const o=Cr(),r=Z(),s=u.gcChoix,i=D("tawCanvas");if(yn&&s&&i){const l=n3(o),f=xe.page.masque,d=r?ky(o)<=0:l-f>=n,h=g7();yn.poser(s,y7(t,n),d?0:r?Math.round(ky(o)*100)/100:1,!1);const p=r||d||l+h<=0?"":`linear-gradient(to bottom, transparent ${(l+h-f).toFixed(1)}px, #000 ${(l+h).toFixed(1)}px)`;p!==ma.masque&&(ma.masque=p,yn.racine.style.maskImage=p,yn.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==ma.bandeau&&(ma.bandeau=a,fL((l,f)=>z_(l,f,o,r)));const c=(r?o>=Xk.main?1:0:V_(o)).toFixed(2);if(c!==ma.stick){ma.stick=c;const l=D("tawStick");l&&(l.style.opacity=c==="1.00"?"":c)}}function hK(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=Pr(t,n),s=u.gcChoix,i=Z();if(yK(),gK(Vy(u.gcEssais)?!u.gcQuestion&&!s?gX(o.age,i):0:null,NE(u.gcEssais,u.gcT,i)),!s){yn?.cacher();const l=Id(u.gcEssais,u.gcT,i),f=u.gcEssais?.cartes;return l>=0&&f&&VX(e,f,r,l),!0}const a=ZN(o,i);QX(e,s,pK,i,mK),Lp(e,s,r,1,i,null,l=>tQ(o,l,i)),NX(e,o,s,r,i);const c=D("tawCanvas");return c&&bK(c).poser(s,y7(t,n),a,f1()),!0}function pK(){const e=D("tawCanvas");return yn&&e?yn.mesurerQuestion(e):null}function mK(){const e=D("tawCanvas");return yn&&e?yn.mesurerPlaques(e):[]}function gK(e,t){if(!(!er&&(e??0)<=0&&t.alpha<=0)){if(!er){const n=D("tawStage");if(!n)return;er=yX(n)}er.annonce(e),er.etiquette(t.texte,t.alpha,t)}}function yK(){const e=u.gcQuestion,t=EX(),n=D("tawCanvas");if(!e||!n||!t.length&&!ml)return;if(!ml){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),ml={racine:l,boutons:new Map,ecrit:""}}const o=ml,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",hM(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),SM(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function bK(e){return yn||(yn=ZX(D("tawStage")??e.parentElement??document.body),Jb=eK(e,()=>({ch:u.gcChoix,b:Pr(u.width,u.height),ouvert:f1()})),H0=t=>{const n=u.gcChoix;if(!(!n||!f1())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")hQ(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||pQ(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",H0,!0),yn.racine.addEventListener("click",t=>{f1()||(t.preventDefault(),t.stopPropagation())},!0),yn)}function f1(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&nQ(u.gcTube)}function xK(){yn?.retirer(),yn=null,ml?.racine.remove(),ml=null,er?.retirer(),er=null,CX(),zX(),RX(),Jb?.(),Jb=null,H0&&window.removeEventListener("keydown",H0,!0),H0=null}function vK(){xK(),ma={masque:"",stick:"",bandeau:""}}Nd(vK);let v,d1=null;function jo(e){return d1??e}function MK(e){v=e}let r6=!1,s6=!1;function wK(e,t){if(e===r6&&t===s6)return;r6=e,s6=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function Sp(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function AK(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;Sp(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;Sp(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function v7(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function M7(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);v7(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function w7(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);v7(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Wb(e,t){v.fillStyle=e;for(let n=0;n<4;n++)M7(t,n);v.fillStyle=Ud(e,.35);for(let n=0;n<4;n++)w7(t,n)}function CK(e,t,n){v.fillStyle=e,M7(t,n),v.fillStyle=Ud(e,.35),w7(t,n)}function A7(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function kK(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function Hb(e,t){if(e.muet)return;const n=cy(e),o=(.3+.7*V((e.life??0)/Math.max(1,e.fuse??1),0,1))*$l;v.save(),v.globalAlpha=o,v.strokeStyle=H,v.fillStyle=H,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*kK(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Rh(e){return e==="mote"?Za:zi}function LK(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-bm/2)}function C7(e,t,n,o,r,s=xm.lavis){uS(v,e,t,n,o,r,s)}function k7(e){const{couleur:t,alpha:n}=Wh(e*Zr.terniT,Pu);return{couleur:t,alpha:n,queue:Ud(t,Di.encre),alphaQueue:n*Di.opacite}}function EK(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=k7(e.terni);hX(v,e,t,n)}function SK(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=k7(e.terni);pX(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,C7(0,0,e.largeur,t,e.a*n),v.restore())}function Yb(e){const t=e.y??0;if(e.t==="bomb"){const o=_d(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=qd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function PK(e){const t=e.gc,n=wM(e),o=u.gcT,r=e.x-t.x0,s=$i(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Ka:jo(nt):jo(H),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&i6(a.poly,r,s);v.fill();for(let a=i?Va:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||L7(iG(l))!==a||(c||v.beginPath(),i6(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/Va,v.fill())}v.globalAlpha=n,$l=n*xS(e),(e.t==="bomb"||e.t==="bombsq")&&$l>0&&Hb(e,Yb(e)),$l=1,v.globalAlpha=1}const Va=8;function L7(e){return Math.max(0,Math.min(Va,Math.round(e*Va)))}function i6(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let $l=1,v0=1;function Xb(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Ka:jo(nt);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ye;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Wb(Sn(Rh("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Wh(e.terni,Sn(zi),Or),o=n?n.couleur:Sn(Rh("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Wh(e.terni,Sn(zi),Or),o=n?n.couleur:Sn(Rh("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?CK(o,s,e.branche):Wb(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:Sn(Rh("mote")),alpha:1}:Wh(e.terni,Sn(Za)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=bm,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=jo(nt);const n=NC(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=jo(H);for(const{cote:n,rect:o}of Os(e,u.height)){const[r,s,i,a]=o,c=aS(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=jo(H),v.strokeStyle=jo(H),v.lineWidth=2;const n=_d(e);v.beginPath(),v.arc(e.x,t,n,0,7),lp(e)?v.stroke():v.fill(),Hb(e,Yb(e));return}if(e.t==="bombsq"){v.fillStyle=jo(H),v.strokeStyle=jo(H),v.lineWidth=2;const n=qd(e);Sp(e.x-n,t-n,n*2,n*2,3),lp(e)?v.stroke():v.fill(),Hb(e,Yb(e));return}if(e.t==="heart"){const n=e.rare?Za:Pu,o=e.rare&&!Z()?lW(e.battu??0):1,r=(e.s??0)*MM*o;C7(e.x,t,r,n,1,xm.cueilli),e.rare&&(v.globalAlpha=.75*v0,v.strokeStyle=Ud(n,.35),v.lineWidth=.8,v.beginPath(),lS(v,e.x,t,r+gn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=jo(H),v.strokeStyle=jo(H),v.lineWidth=2,AK(e)}function TK(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function a6(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*TK(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const c6=new WeakMap;function DK(e){const t=sn()*xn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*xn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=H;const i=t*bB+$v()*xn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(c6.get(e)??0)+1;c6.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,a6(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,a6(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function l6(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=He,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=H,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=H,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function E7(e,t,n=1){l6(2,-5,e,t,n),l6(2,5,e,t,n)}function RK(){v.strokeStyle=He,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function u6(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=H,v.lineWidth=1,v.lineJoin="round",v.fillStyle=Sf(He,et.papier),Sp(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=jJ(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=He,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=o3(r),v.fillStyle=H,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(G0[0]).width,M=v.measureText(G0[1]).width,x=-vb(s,b,M,r)/2;for(const A of _J(s,b,M,r))v.fillText(G0[A.i],x+A.x,.5);v.restore()}function o3(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function BK(){if(u.apercu)return;const{bulles:e}=u.peur,t=Z(),n=t?NJ(n2()):0;if(t?n===0:e.length===0)return;v.save(),v.font=o3(et.corps);const o=v.measureText(G0[0]).width,r=v.measureText(G0[1]).width;if(t){const s=vb(n,o,r,et.corps)+2*QJ,i=q9(u.birdX,u.birdY,s,u.width);u6(i.x,i.y,s,i.h,et.corps,n,0,1,1,i.tx,i.ty)}else{const s=vb(1,o,r,et.corps);for(const i of e){const a=OJ(i,s,u.width,u.height);u6(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function f6(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=o3(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=He,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=H,v.fillText(e,0,.5),v.restore()}function FK(){if(!u.apercu){if(Z()){const e=XJ(q9(u.birdX,u.birdY,0,u.width).h);e&&f6(e.texte,e.x,e.y,zt.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=YJ(e);f6(U9(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function $K(){const e=u.cueillette;if(!e||Z())return;const t=hW(e.age);t!==null&&Xb({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Za:Pu,o=dW(e.age);for(const r of e.rare?uW(e.age):o?[o]:[])v.strokeStyle=Sf(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const Nc=[2,80,87],h1=[40,171,186],IK=[74,145,159],Jf=()=>Fm(IK),Kb=[1,99,111],d6=[24,102,113],S7=[15,109,122],_K=[171,211,235],qK=[3,79,88],Dn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,UK=18;function vn(e,t){const n=1/(Gs()||1),o=Math.min(255,(Nc[0]+(h1[0]-Nc[0])*e)*n),r=Math.min(255,(Nc[1]+(h1[1]-Nc[1])*e)*n),s=Math.min(255,(Nc[2]+(h1[2]-Nc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function r3(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function ki(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?m$(l,r,s):[0,0],h=e*(1+t*(.5+.5*r3(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function Pp(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function Li(e,t=!0){const n=e.length,o=Pp(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=Pp(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function h6(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=V((.5+.5*r3(l-n*1.7,t*1.4))*o,0,1),d=Pp(e,a===0?i-1:a-1,a),h=Pp(e,a,c),p=e[a];v.strokeStyle=vn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let Pg=null;function OK(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function NK(){if(u.bouOn){const e=u.bouPh,t=ne.r,n=ne.dur-u.bouT-(Z()?0:ne.ondeImplo),o=V(n/UK,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=ne.endWin){const x=u.bouT/ne.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(u.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,Dn(Jf(),0)),h.addColorStop(.66,Dn(Jf(),(.06*r).toFixed(3))),h.addColorStop(.88,Dn(Kb,(.18*r).toFixed(3))),h.addColorStop(1,Dn(Kb,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=ki(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=vn(.06,.2*r),Li(y),Li(ki(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=ki(t*p,.3+a,e*.85+.6,m,g,f),M=ki(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=vn(.22,.42*r),Li(b),Li(M,!1),v.fill("evenodd"),h6(b,e*.85,m,i,r,1.1),h6(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*r3(A,e*.7+x*.13),C=(.86+.04*Math.sin(e*.9+x))*t,E=C+(.1+.12*w)*t,k=.16*Math.sin(e*.6+x*1.7),S=V(w*i,0,1);v.strokeStyle=vn(S,(.1+.3*S)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*C,Math.sin(A)*C);const T=A+k,P=(C+E)/2;v.quadraticCurveTo(Math.cos(T)*P,Math.sin(T)*P,Math.cos(A+k*.4)*E,Math.sin(A+k*.4)*E),v.stroke()}Pg??=OK();for(const x of Pg){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=V((A-.76)/.4,0,1)*i;v.fillStyle=vn(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else Pg=null;YK(),KK(),ZK(),tZ()}function QK(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!Z()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=Dn(Jf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,Dn(d6,0)),r.addColorStop(1,Dn(d6,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const jK={bleue:Vi,rouge:Su};function GK(){if(!Z())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=Sf(Sn(jK[e.cote]),Number((ht.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function zK(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,ne.r*.8,u.birdX,u.birdY,ne.chaleurR);return e.addColorStop(0,Dn(h1,.95)),e.addColorStop(.25,Dn(Jf(),.8)),e.addColorStop(.6,Dn(Kb,.35)),e.addColorStop(1,Dn(S7,0)),e}function VK(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function JK(e){const t=ne.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ye;return Math.abs(V(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function WK(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function HK(e){const t=e.bouFis;if(!t)return;const n=V((t.t+1)/ne.fisDur,0,1),o=e.w??ye,r=WK(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Os(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=V(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=vn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function YK(){if(u.bouOnde<0||!u.bouOn||Z())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=ne.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<ne.ondeImplo){const a=u.bouOnde/ne.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(Li(ki(f,.08,s*.9,s*.3)),v.strokeStyle=vn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,Dn(_K,(.85*d).toFixed(3))),h.addColorStop(.5,Dn(Jf(),(.45*d).toFixed(3))),h.addColorStop(1,Dn(S7,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-ne.ondeImplo)/ne.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;Li(ki(l,.1,s*.9,s*.3)),v.fillStyle=vn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=vn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);Li(ki(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=vn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function XK(e,t){if(e===0){A7(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function KK(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?V(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),XK(e.forme,e.s),v.globalAlpha=t,v.fillStyle=H,v.fill(),v.fillStyle=vn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function ZK(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=V(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=vn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=nt):(v.globalAlpha=1,v.fillStyle=vn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function eZ(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?Dn(qK,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function tZ(){if(u.bouPop<0)return;const e=u.bouPop/HC,t=1-(1-e)*(1-e)*(1-e),n=ne.r+(u.bouPopR*1.05-ne.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=vn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),Li(ki(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=vn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function nZ(){const{braise:e}=u;if(!e)return;v.save();const t=Sn(zi);v.fillStyle=t;const n=e.noir?[]:Tv(e,Or);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!Z()?Ck(e.trem,Or):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=SS(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{PS(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}Wb(t,e.s),v.restore()}function oZ(){const{relic:e}=u;if(!e)return;v.save();const t=Sn(Za);if(!u.injecting){v.fillStyle=t;for(const r of Tv(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!Z()?Ck(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=LK(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=bm,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function rZ(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=Sn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=Sn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function sZ(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function iZ(){if(u.shards.length){v.save();for(const e of u.shards){let t=V(e.s/6,.25,1);if(e.a!==void 0&&(t*=V(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of sZ(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?Uv(e.col):H,v.fill(),v.restore()}}v.restore()}}function aZ(){if(u.pulses.length){v.save(),v.strokeStyle=H,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/aC;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function cZ(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=V(V(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let Tg=!1;function lZ(){v.globalAlpha=1;for(const e of eJ(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>zC(i.glycine??0,i.life/i.maxLife*g9(i)*VC(km,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function uZ(){const e=u.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=d_(u.gcT);if(t<=.01)return;const n=Gl(Hr(),Ts()),o=Ge.lisere.largeur;for(let r=Va;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||Ds(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?L7(wM(a)):Va)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&lp(a))!==s)){for(const l of Uj(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Ge.lisere.force*t*r/Va,v.lineWidth=s?vM+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function P7(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=H,v.strokeStyle=H,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(fZ()||hZ()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!Tg){Tg=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),P7(e),v.restore(),Tg=!1;return}const n=WU();if(u.dlBoule>0||n>0){MZ(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const x=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/x)%2===1}const r=u.rebuildT>0?1-u.rebuildT/rC:1;if(u.rebuildT>0){v.save(),v.fillStyle=H;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+x*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(A)*w,u.birdY+Math.sin(A)*w),v.rotate(A+r*3),A7(0,0,C),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=Fu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=Z(),a=u.gcPhase==="montee"?T7(u.gcT,i):0,c=u.gcPhase==="montee"?s3(u.gcT,i):0,l=u.gcPremier,f=u.gcT-Oe.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?x=>(l.noirZephyr.get(x)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(x,A)=>(l.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>Qa||d;g&&(v.save(),Ep(v,a,0,0,1,h));const y=nW(s.rot,i);y?(v.beginPath(),l$(s.queue).forEach((x,A)=>{const[w,C]=y(x);A?v.lineTo(w,C):v.moveTo(w,C)}),v.closePath()):Lm(v,s.queue),o?v.stroke():v.fill();const b=u.gcPhase==="montee"&&i?Nk(u.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=Hv,v.strokeStyle=Gl(Hr(),Ts()),v.stroke(),v.globalAlpha=x,v.strokeStyle=H,v.lineWidth=1.5}g&&v.restore();const M=c>Qa||p;if(M){v.save();const x=u.gcPhase==="montee"?xf(u.gcT):0;h7(v,c,CM(x),Zm(x),void 0,m)}if(u.stunTimer>0)v.strokeStyle=H,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=u.cueillette!==null&&pW(u.cueillette.age),A=u.gcPhase==="montee",w=A?xf(u.gcT):R9(i);if(x)RK();else if(w>.01){const C=A?D7(Yl(u.gcT,i),u.birdX,u.birdY,1,w):IJ(...up(u.lookX,u.lookY),i),E=y?(k,S)=>{const[T,P]=y([k,S],eo.yeux);return[T-k,P-S]}:void 0;bd(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:et.yeux),C,E)}else{const[C,E]=up(u.lookX,u.lookY);E7(C,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function T7(e,t){return e<Mc?Ky(Math.max(0,e-Oe.relais),t):Ky(e,t)}function s3(e,t){return e<Mc?_w(Math.max(0,e-Oe.relais),t):_w(e,t)}function fZ(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=Z(),t={x:u.birdX,y:u.birdY},n=eM(e),o=pM(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&Dg(o,0,o.alpha*(1-o.roule)),o.roule>0&&Dg(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=Gl(Hr(),Ts());p7(v,r,o.x,o.y,o.echelle,u.height,s);const i=kM(r)>.01;return Dg(o,o.roule,o.alpha,T7(r,!1),i),i&&dZ(o,t,n),!0}function dZ(e,t,n){const o=u.gcT,r=xf(o),s=Fu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=CM(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=nK(t,n,SN()),p=xG(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=s3(o,!1);m>=Tf||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>tK(v,g,y,r,m)),v.restore())}function hZ(){if(u.gcPhase!=="retour")return!1;const e=Cr(),t={x:u.width/3,y:u.height*.5},n={x:u.birdX,y:u.birdY},o=Z()?G_(e,t,n):j_(e,fK(u.width,u.height)??t,t,n);return o&&pZ(o),!0}function pZ(e){const t=Fu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),Lm(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,Pv(v,e.roule,Bs,t.queue)}v.fillStyle=H,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*xe.reserve.filLarg)/n,v.strokeStyle=H,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Hr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=up(u.lookX,u.lookY);E7(r,s,t.ouv)}else bd(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function Dg(e,t,n,o=0,r=!1){if(o>=Tf)return;const s=Fu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>Qa;a&&(v.save(),Ep(v,o)),v.fillStyle=H,Pv(v,t,Bs,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=Hv/e.echelle,v.strokeStyle=Gl(Hr(),Ts()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:yr(u.gcT).entree,l=xf(u.gcT),f=e.croise?0:s3(u.gcT,!1);c<1&&!r&&f<Tf&&(v.globalAlpha=n*(1-c),f>Qa&&(v.save(),h7(v,f,CM(l),Zm(l))),bd(v,Math.max(s.ouv,Math.min(1,l*3)),l,D7({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>Qa&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&Ep(v,o,e.x,e.y,e.echelle),Gm(v,e.x,e.y,Bs*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Gl(Hr(),Ts()),liseA:e.lisere}),v.restore())}function D7(e,t,n,o,r){const[s,i]=up(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return B9(s,i,a/l*o,c/l*o,r)}function Bh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const mZ=[-2.05,-1.35,-.7,-.05,.6,1.25],gZ=[-1.75,-.85,.25],yZ=10,bZ=8,xZ=60;function vZ(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=H,v.lineCap="round",v.lineWidth=1,mZ.forEach((s,i)=>{if((Math.floor(o/bZ)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,gZ.forEach((s,i)=>{const a=xZ,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=He,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function MZ(e,t){const n=ie.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=W$(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(Bh(p*1.3)-.5)*2.4*h,g=u.birdY-c+(Bh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/yZ),b=Bh(y)*Math.PI*2,M=.55+.45*Bh(y+71),x=[u.lookX+(Math.cos(b)*M-u.lookX)*h,u.lookY+(Math.sin(b)*M-u.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),C=d*(1-.18*A);if(H$(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,C),v.rotate(l),v.fillStyle=H,Pv(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),bd(v,1-o,h,x),v.restore()}v.restore(),vZ(m,g,h),a>0&&lX(v,u.birdX,u.birdY,n*(1+.1*A),u.dlRot,a)}function d2(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),sK(e,t),hK(v,e,t)){$4();return}uK(v,e,t),QK(e,t),eZ(),GK(),BK();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),uZ();const o=zK();for(const r of u.obs){if(r.dead||Ds(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){PK(r);continue}r.gc&&(v0=wM(r),$l=v0*xS(r),v.globalAlpha=v0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=vv(r),c=Mv(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}Xb(r);const i=r.bouChaud??0;if(i>0||o&&VK(r)&&JK(r)){const a=v.globalAlpha;i>0?(d1=vn(i,1),v.globalAlpha=a*i):(d1=o,v.globalAlpha=a*u.bouFond),Xb(r),d1=null,v.globalAlpha=a}r.bouFis&&HK(r),s&&v.restore(),r.gc&&(v0=1,$l=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=V(r.life/ot.eclatVie,0,1),v.fillStyle=H,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&DK(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=Sn(Vi),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),wK(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),rZ(),nZ(),oZ(),xY(v),iZ(),aZ(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=V(r.life/42,0,1),v.fillStyle=r.col||RB,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",lZ();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Ka:r.pouvoir===void 0?i$(i):Sn(kS(r.pouvoir));const a=r.bulle?WV(r):1,c=r.life/r.maxLife*a*VC(r.a??km,i);if(r.bulle){const l=ZV(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,zC(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}cZ(u.slowMotes,Sn(Vi)),oX(v),EK(),$K(),FK(),BN(v,e,t),P7(n),SK(),NK(),$4(),wz(v,e,t),Cz(),tX(),qv(v,Ts()),kz(v),dK(v,e,t)}const p6=24,m6=8;function wZ(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Re+p6,c=n-Re-p6;for(let l=t*.2;l<=t*.4;l+=m6)for(let f=a;f<=c;f+=m6){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,AZ(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function AZ(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Os({...e,x:t},r))a=Math.min(a,CZ(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-Re,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/Ti*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Re}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Re}function CZ(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Re}let ha=null,g6=null;function R7(){if(ha)return ha;const e=L("tawCanvas");return ha=ev(e,(t,n)=>{u.width=t,u.height=n,u.birdX=V(u.birdX,Re,t-Re),u.birdY=V(u.birdY,bn+Re,n-bn-Re)}),MK(ha.ctx),u.width=ha.width,u.height=ha.height,ha}const B7=hB(()=>F7());function kZ(){const e=nC(),t=e?performance.now():0;d2(),e?.("vol",performance.now()-t)}function qo(){return g6??=ia({step:B7.pas,draw:kZ}),g6}const y6=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function F7(){if(!u.apercu)return zA();const e=y6.map(n=>u[n]),t=zA();return y6.forEach((n,o)=>{u[n]=e[o]}),t}const LZ=40;function EZ(e){l3({garderTenue:!0},!0),h2(),u.apercu=!0,e&&SZ(e(u.width,u.height)),qo().start()}function SZ({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+LZ)/t),d2()}function PZ(e){if(!u.apercu)return;const t=wZ(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function TZ({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,N7(),(Pi.actif||a3!==null)&&(md(u,null),RP()),(!e||!KP())&&YP(),c3(),Bm())}function i3(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function $7(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",qo().stop(),f2(),D("tawPauseOverlay")?.classList.add("on"),i3(!0))}function I7(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),i3(!1),qo().start())}function Zb(){u.injecting||u.apercu||(u.phase==="play"?$7():u.phase==="paused"&&I7())}function hle(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",qo().stop(),f2(),!0)}function ple(){u.phase==="paused"&&(u.phase="play",qo().start())}function mle(){return u.phase!=="paused"||(u.phase="play",F7(),d2(),u.phase!=="play")?!1:u.injecting?(qo().start(),!1):(u.phase="paused",!0)}function gle(e){B7.regler(e)}let a3=null;function yle(e){a3=e}function DZ(){u.apercu||Ov()&&(u.slowActive=!0,u.slowTimer=iv,LJ())}let p1=0;const RZ=["left","top","width","height"];function _7(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function q7(e){for(const t of RZ)e.style.removeProperty(t)}function Tp(){p1&&window.clearTimeout(p1),p1=0;const e=L("tawStage");e.classList.remove("part","revient"),q7(e)}function BZ(){Tp();const e=L("tawStage"),t=()=>{Tp(),e.classList.remove("show"),h2()};if(!_7(e))return t();e.classList.add("part");const n=Zx(e);if(!(n>1))return t();p1=window.setTimeout(t,n)}let m1=0;function Y0(){m1&&window.clearTimeout(m1),m1=0;const e=L("tawResult");e.classList.remove("part"),q7(e)}function FZ(){Y0();const e=L("tawResult"),t=e.classList.contains("show")&&_7(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=Zx(e);return n>1?(m1=window.setTimeout(Y0,n),!0):(Y0(),!1)}const U7="distance",O7="duree",b6={libre:"Vol terminé",jour:"Vol du jour"};function $Z(){u.phase="over",u.live=!1,qo().stop(),VM(),t2(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(L("tawScoreFinal").textContent=`Score ${e}`,Pi.actif){const n=Pi.finir(e);mr("#tawResult .g-over-title").textContent=b6.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${Pi.resultat().meilleur}`)}else{const n=_2("zephyr",e);_2(U7,u.progress);const o=Math.floor(u.dureePas/uo);_2(O7,o),kt.noterVol({duree:o,score:e,distance:u.progress}),mr("#tawResult .g-over-title").textContent=b6.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${F0("zephyr")}`)}BZ(),Y0(),L("tawResult").classList.add("show")}function h2(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function c3(){D("tawStick")?.classList.add("on")}function IZ(){qo().stop(),Iu(),VM(),t2(),Kx(null),K.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,f2(),Tp(),Y0(),L("tawStage").classList.remove("show"),L("tawResult").classList.remove("show"),h2()}function N7(){const e=Pi.commencer();Kx(e??a3),K.jour(e!==null),iB()}function _Z(){Kx(null)}function l3({garderTenue:e=!1}={},t=!1){const n=FZ();Tp();const o=L("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=R7();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Iu(),VM(),t2(),t?_Z():N7(),WF(),gJ(),gq(),GP(),RP(),u.phase="play",u.live=!0,(!e||!KP())&&YP(),jr("tawScore",0),jr("tawSouffle",0),Ad(!1),Hi(),dL(),c3(),D("tawPauseOverlay")?.classList.remove("on"),i3(!1)}function Q7(){qo().start()}function j7(e={}){l3(e),Q7()}function qZ(){const e=L("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function UZ(){dY(),d2()}function OZ(){qo().stop(),u.phase="suspended"}function NZ(e,t=0,n=0,o=e){wY(),D("tiScoreSlot")?.classList.remove("on"),GP();const r=o?Z8(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,Hi(),u.relicTimer=iC,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,Cm(),ZH(u.birdX,u.birdY,t);const i=Math.round(sC*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),L("tawStage").classList.add("show"),L("tawResult").classList.remove("show"),c3(),qo().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,qo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,Ad(!1)),!o){d0(0),jr("tawScore",Math.floor(u.score)),Hi(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");d0(r),m&&mt.suivre(m);const g=t>0?Math.max(200,t-PW):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);jr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(mt.setValue(w),d0(w),m&&mt.suivre(m),x<1){requestAnimationFrame(b);return}jr("tawScore",p),mt.setValue(0),d0(0),mt.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let x6=!1;function QZ(){if(x6)return;x6=!0,R7(),rL({onDeath:$Z,onRelicCaptured:mY,onStake:(t,n,o)=>{h2(),mt.start(t,n),requestAnimationFrame(()=>mt.toEl("tiScoreSlot")),n>1?mt.porterFerveur(OP(t,n)):mt.setMult(o)}}),UY({togglePause:Zb,activateSlow:DZ,fireTirage:TY}),L("tawAgainBtn").addEventListener("click",()=>j7());const e=L("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),Zb()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),I7())}),tv(()=>{u.phase==="play"&&$7()}),Bm()}function jZ(e){u.gaugesHeld=e}const Kt={install:QZ,start:j7,preparer:l3,envol:Q7,placeDeDepart:qZ,apercu:EZ,choisirDepart:PZ,finApercu:TZ,stop:IZ,suspend:OZ,togglePause:Zb,resumeFromInjection:NZ,arreterSpectateur:Iu,holdGauges:jZ,nameInfo:DY,hideName:UZ,features:sL};function jn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function ex(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function GZ(e,t,n){return n?!!(jn(e)===n||t.some(o=>jn(o)===n)||n.length>=4&&(ex(n,jn(e))<=2||t.some(o=>{const r=jn(o);return r.length>=4&&ex(n,r)<=2}))):!1}function zZ(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function G7(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const VZ=5,JZ=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function la(e){return Math.max(1,Math.min(VZ,e|0))}function WZ(e,t){e&&(t!=null&&(e.textContent=String(t)),Xa(e,"juice-pop"))}function HZ(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function u3(e){return e?.querySelector(":scope > .juice-combo")??null}function zd(e,t,n=!1){if(!e)return;let o=u3(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=la(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Xa(o,"bump"),n&&Xa(o,"shake")}function z7(e,t){u3(e)?.classList.toggle("warn",t)}function Lc(e){const t=u3(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function YZ(e){if(K.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Ec(e){const t=e.combo??0,n=la(t);if(e.scoreEl&&e.scoreValue!=null&&WZ(e.scoreEl,e.scoreValue),e.host&&zd(e.host,t,e.perfect??!1),K.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&HZ(o,r,s);const i=JZ.find(a=>a.at===t);i&&YZ(i.label)}let Rg=null;function V7(){return Rg??=Xx(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Rg=null,e}),Rg}const XZ=`[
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
]`,KZ=`{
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
}`,ZZ=`{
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
`,Tr=JSON.parse(XZ),eee=JSON.parse(KZ),tee=JSON.parse(ZZ);function J7(e){return eee[e]??null}function nee(e){return tee[e]??null}function M0(e){return e!==""&&e!=="—"}function oee(e){return M0(e)?e.split(" et "):[]}const v6={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function ree(e,t){return v6[e.kind]===v6[t.kind]}function M6(e,t){return jn(e.title)===t||e.accepted.some(n=>jn(n)===t)}function see(e,t,n){return GZ(e.title,e.accepted,t)?M6(e,t)?!0:!n.some(o=>o!==e&&M6(o,t)):!1}function Sc(e,t){L(e).addEventListener("click",()=>{K.active||t()})}const Dp=new Set;function W7(e){return Dp.add(e),()=>Dp.delete(e)}function ble(e){for(const t of Dp)e?t.figer():t.rendre()}function xle(){for(const e of[...Dp])e.ecouler()}function Vd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}K.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return W7({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const Bg=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],iee=["1","2","3","4","5","6","7","8","9","0"],aee=["W","X","C","V","B","N","'","-"],f3="⌫",w6="123",cee="ABC";function lee(e,t){return t===f3?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Qc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===f3&&n.setAttribute("aria-label","Effacer"),n}function Fh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function H7(e,t){const n=Fh(Bg[0].map(c=>Qc(c))),o=Qc(w6,"large");e.append(n,Fh(Bg[1].map(c=>Qc(c))),Fh([...aee.map(c=>Qc(c)),Qc(f3,"large")]),Fh([o,Qc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?iee:Bg[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?cee:w6};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=lee(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(gd),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const uee="(orientation: landscape) and (max-height: 500px)",Gr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},Y7=42,fee=24,Il=e=>Math.min(1,Math.max(0,e)),tx=e=>e*e*(3-2*e),X7=e=>1-(1-e)**3;function Fa(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function K7(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function Z7(){return matchMedia(uee).matches}function dee(e,t,n,o=Gr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Il((e-t*s)/r)}function hee(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,Y7-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function eT(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function tT(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function d3(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function pee(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function nT(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Gr.duree):Math.max(n,t-c/Gr.retour)},i=ia({step(){return s(1e3/uo),t!==n},draw:r}),a=c=>{n=c,K7()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){Z7()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Gr.retour):0,pas(c){s(c),r()}}}function mee(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Fa(e,s,1)*t,y:Fa(e,s,2)*n,rayon:n*.5+Fa(e,s,4)*n*.45,retard:Fa(e,s,3)*.32}))}function gee(e,t){const{style:n}=e.el;if(t<=0){oT(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-tx(Il((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Gr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),d3(n);return}n.filter=`blur(${(tx(Il(t*1.7))*Gr.flou).toFixed(2)}px)`,tT(n,eT(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*X7(Il((t-o.retard)/.62))}))))}function oT(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),d3(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function rT(e,t){let n=[];return nT({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=hee(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:mee(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>gee(r,dee(o,s,n.length)))},rendre(){for(const o of n)oT(o),o.eau.remove();n=[]}})}function yee(e,t,n=fee){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+Fa(f,d,7)*.4)*a,p=r+(f+.3+Fa(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function bee(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function xee(e,t){let n=null,o=[];return nT({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=yee(r,bee(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,Y7-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+Fa(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Gr.ecart);n.style.opacity=(1-tx(Il((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Gr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),tT(n.style,eT(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*X7(Il((r-i.d*Gr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),d3(n.style),delete n.dataset.eau),n=null,o=[]}})}const Rp=new WeakMap;function sT(e){const t=Rp.get(e);t!==void 0&&clearTimeout(t),Rp.delete(e)}function iT(e){sT(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function p2(e,t=!1){sT(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!Z7()||K7()){e.classList.remove("part"),ae(e);return}e.classList.add("part"),Rp.set(e,setTimeout(()=>{Rp.delete(e),e.classList.remove("part"),ae(e)},Gr.listePart))}const vee={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function Mee(e,t,n,o=Math.random){const r=vee,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const b=c(g,y,l);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-l.h-r.marge;b+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,b,l.w,l.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,l.w,l.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const $h=2e4,aT=45e3,A6=4e3,C6=.45,wee=2400,Aee=2600,Cee=3800,kee=2e3,Lee=2400,Eee=[0,.2,.4,.55,.7];let m2=!1,ga=[],vr=null,X0=0,xs=0,co=!1,K0=0,as=0,Z0=3,Bp=0,sr=!1,qr=0,Fp=!0,h3=0,Ze=!1,Ei=[],$p=0,ci=0,nx=[],g2=[],Wf=0,li=[];const Ip=new Set,fc=rT(()=>L("stage"),()=>li.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function See(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function Pee(){const e=Ze?Eee[Math.min(4,Math.max(0,K.level-1))]:Math.min(1,h3/8);return{cap:C6-(C6-.2)*e,start:A6+(8e3-A6)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function Tee(){if(Ze){const t=Tr.filter(n=>n.tier===K.level);return S1("pixele",t.length?t:Tr,n=>n.title)}ga.length||(ga=on(Tr.map((t,n)=>n)));let e=ga.pop();return vr&&Tr[e].title===vr.title&&ga.length&&(ga.unshift(e),e=ga.pop()),Tr[e]}function Dee(e){const t=L("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=Mee(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const Ree=/[a-z0-9\u00c0-\u024f]/i;function cT(e){return Ree.test(e)}function Bee(e){const t=[...e].map(cT),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=on(n.filter(i=>!o(i)));return r.concat(s)}function Fee(e,t){return t>0&&e>=t?1:0}function $ee(e){nx=[...e].map(n=>({ch:n,letter:cT(n)})),g2=Bee(e),Wf=0;const t=L("amask");t.style.setProperty("--mask-n",String(nx.length)),t.classList.remove("rate")}function ox(){const e=new Set(g2.slice(0,Wf)),t=L("amask");ae(t),nx.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function Iee(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),Ip.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);Ip.add(a)})}function lT(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function p3(){for(const e of Ip)clearInterval(e);Ip.clear()}function _ee(e){const t=document.createElement("span");t.className="flag";const n=nee(e);return n?(t.innerHTML=n,t):(V7().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function qee(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=J7(e.val)??"";else if(e.kind==="pays")t.append(...oee(e.val).map(_ee),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?G7(n):n}return t}function ef(){vr=Tee();const e=vr;cancelAnimationFrame(xs),co=!0,L("result").textContent="",L("result").className="result";const t=L("answer");t.value="",t.disabled=!1,L("go").disabled=!1,L("go").textContent="Valider",dc(),fc.oublier(),t.focus(),$ee(e.title),ox();const n=zZ(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(M0),r=[];n.forEach((y,b)=>{const M=n.length>1?wee*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:Aee}),M0(e.year)&&r.push({kind:"year",val:e.year,at:Cee}),M0(e.studio)&&r.push({kind:"studio",val:e.studio,at:kee}),J7(e.title)&&r.push({kind:"motif",val:e.title,at:Lee}),M0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=$h-6e3,a=on(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),p3();const c=L("stage");ae(c),li=[{kind:"categorie",val:G7(e.kind),at:0},...a].map(y=>{const b=qee(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),Dee(li);const f=Pee(),d=Ze?0:Math.floor(g2.length*f.cap);let h=!1;X0=performance.now();let p=0,m=X0;const g=y=>{if(ci){m=y,xs=requestAnimationFrame(g);return}const b=y-X0,M=Math.min(1,b/$h),x=fc.enCours();x||(p+=y-m),m=y;let A=0;Ze?A=uT(y):L("timebar").style.width=`${100-M*100}%`;const w=L("score").parentElement;if(z7(w,co&&(Ze?A:M)>.82&&as>=2),!x)if(b>=$h-f.finalWin){if(!h){h=!0;for(const k of li)k.shown=!0,k.gone=!1,k.el.classList.add("in"),k.kind==="year"&&lT(k.el,k.val)}}else for(const k of li)!k.shown&&p>=k.at&&(k.shown=!0,k.el.classList.add("in"),k.hideAt=p+See(k.kind)*f.flashMul,k.kind==="year"&&Iee(k.el,k.val)),k.shown&&!k.gone&&p>=k.hideAt&&(k.gone=!0,k.el.classList.remove("in"));const C=p-f.start,E=Ze?Fee(li.filter(k=>k.shown).length,li.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/($h-f.start))));if(E>Wf&&(Wf=E,ox()),Ze?A>=1:M>=1){cu(!1);return}co&&(xs=requestAnimationFrame(g))};xs=requestAnimationFrame(g)}function uT(e){const t=Math.min(1,(e-$p)/aT);return L("timebar").style.width=`${100-t*100}%`,K.showTime(1-t),t}function fT(e){!ci&&uT(e)>=1||(xs=requestAnimationFrame(fT))}function k6(){if(qr=0,Ze&&K.ecoule){sr=!0,L("go").disabled=!0,ix();return}ef()}function cu(e){if(!vr)return;const t=vr;co=!1,cancelAnimationFrame(xs);const n=e&&fc.enCours();dc(e);const o=e?0:fc.retourRestant();K.signaler(e?"manche-gagnee":"manche-ratee",e?null:L("answer")),e&&(kt.reconnaitre("pixele",t.title),kt.mesurer("pixele",Math.round(performance.now()-X0)));const r=L("score").parentElement;z7(r,!1);let s=!1;const i=L("answer");i.disabled=!0,e&&(i.value=""),L("go").disabled=e||Ze,e||(L("go").textContent="Suivant"),p3();for(const a of n?[]:li)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&lT(a.el,a.val);if(Wf=g2.length,ox(),L("amask").classList.toggle("rate",!e),Ze||(L("timebar").style.width="0%"),e){as++;const c=100*(Ze?1:la(as));K0+=c,h3++,as>Bp&&(Bp=as),Ec({scoreEl:L("score"),scoreValue:K0,gain:c,host:r,combo:as,perfect:!0}),L("result").className="result bad",ae(L("result")),Ze&&(Ei.push(!0),sx(),Ls(Ei)&&(sr=!0,L("go").disabled=!0,ix())),sr||(qr=setTimeout(k6,o+Xl))}else as=0,Lc(r),Z0--,js("aLives",Z0,Ze?Nt:3),L("result").className="result bad",ae(L("result")),Ze?(Ei.push(!1),sx(),s=Ls(Ei)||K.ecoule,s||(qr=setTimeout(k6,o+Fs))):s=Z0<=0;L("score").textContent=String(K0),L("streak").textContent=String(as),Ze&&!sr&&!s&&(xs=requestAnimationFrame(fT)),s&&(sr=!0,L("go").disabled=!0,qr=setTimeout(()=>{qr=0,ix()},o+Fs))}function rx(e){if(!co||!vr)return;const t=jn(e);if(t){if(see(vr,t,Tr)){cu(!0);return}cu(!1)}}let Ui=[],Wo=-1;function dc(e=!1){p2(L("sug")),Ui=[],Wo=-1,e||fc.fermer()}function dT(){const e=L("sug");ae(e),Ui.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Wo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function Uee(){const e=jn(L("answer").value),t=vr;if(!co||!t||e.length<1){dc();return}if(Ui=Tr.filter(n=>ree(n,t)&&jn(n.title).includes(e)).slice(0,6),!Ui.length){dc();return}Wo=-1,dT(),iT(L("sug")),fc.ouvrir()}function L6(e){const t=Ui[e];t&&(L("answer").value=t.title,dc(!0),rx(t.title))}function sx(){const e=D("aRemain");if(!e)return;if(!Ze){e.style.display="none";return}const t=xc(Ei);e.textContent=vc(t),e.style.display="",K.showDiamonds(t)}function ix(){sr=!0,co=!1,cancelAnimationFrame(xs),L("go").disabled=!0,L("answer").disabled=!0;const e=Ze&&!K.ecoule&&Eu(Ei);Cc("aOver",e);const t=L("aOverSub");ae(t),Ze?(K.report(e),L("aOverScore").textContent=`${Ei.filter(Boolean).length} / ${sa}`,t.style.display="none"):(L("aOverScore").textContent=`Score ${K0}`,t.style.display="",t.append(`Série max ${Bp}`)),Ze||L("aPlay").classList.add("aend"),L("aOver").classList.add("show")}function hT(){qr&&clearTimeout(qr),qr=0}function pT(){hT(),Ze=K.active,Ei=[],K0=0,as=0,h3=0,Z0=Ze?Nt:3,Bp=0,sr=!1,L("score").textContent="0",L("streak").textContent="0",zd(L("score").parentElement,0),js("aLives",Z0,Ze?Nt:3),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend"),L("go").disabled=!1,L("answer").disabled=!1,ga=[],co=!1,L("result").textContent="",L("result").className="result",sx()}function ax(){m2=!0,pT(),Fp=!1,L("aIntro").classList.remove("show"),L("aPlay").style.display="",$p=performance.now(),ef()}function Oee(){m2=!0,Fp=!0,pT(),L("aPlay").style.display="none",L("aIntro").classList.add("show")}function Nee(){hT(),m2=!1,co=!1,cancelAnimationFrame(xs),p3(),dc(),p2(L("sug"),!0),fc.oublier(),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend")}let E6=!1;function Qee(){if(E6)return;E6=!0;const e=L("answer");e.addEventListener("input",Uee),H7(L("aClavier"),e),L("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&L6(Number(n.dataset.i))}),L("go").addEventListener("click",()=>{sr||Fp||qr||(co?e.value.trim()?rx(e.value):cu(!1):ef())}),L("aGoBtn").addEventListener("click",ax),Sc("aOverAgain",ax),Ar(t=>{if(!m2)return!1;if(qr)return t.key==="Enter";if(sr)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(Fp)return!1;const n=L("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Wo+=t.key==="ArrowDown"?1:-1,Wo<0&&(Wo=Ui.length-1),Wo>=Ui.length&&(Wo=0),e.value=Ui[Wo].title,dT(),!0):t.key==="Escape"?(dc(),!0):t.key!=="Enter"?!1:n&&Wo>=0?(t.preventDefault(),L6(Wo),!0):co?(e.value.trim()?rx(e.value):ef(),!0):(ef(),!0)},{section:"game",allowWhileTyping:!0})}function jee(){sr||!co||!vr||cu(!1)}function Gee(){sr||!co||!vr||cu(!0)}W7({figer(){Ze&&!ci&&(ci=performance.now())},rendre(){if(!ci)return;const e=performance.now()-ci;ci=0,X0+=e,$p+=e},ecouler(){if(!Ze)return;ci=0,$p=performance.now()-aT-1}});const zee={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:Oee,stop:Nee,begin:ax,passer:jee,reussir:Gee},Jd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],Vee=Jd.length,m3=3,mT=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],cx=mT.length,Jee=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],S6={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},Wee=4e4;let w0=0,$a=1,_p=m3,Ea=0,gt=!1,Si=[],dr=2,mi=2,Ja=[],Is=[],ir=0,yt="idle",gT=0;const qp=new Set;function g3(e,t){const n=setTimeout(()=>{qp.delete(n),e()},t);qp.add(n)}function _u(){for(const e of qp)clearTimeout(e);qp.clear()}const y2=Vd({fillId:"mtimeFill",duration:Wee,onExpire:()=>{!gt||yt==="over"||fx(!1)}}),yT=e=>mT[Math.min(e,cx)-1];function Hee(e){const t=yT(e)[2];return e<=cx?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-cx)))}const P6=e=>25*e;function Yee(e){const t=K.level,n=Jee[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function Xee(e){return dd([...Array(Jd.length).keys()]).slice(0,e)}const Fg=e=>`var(${Jd[e].jeton})`;function lx(){const e=L("mhud");ae(e);const t=xc(Si);if(gt){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=vc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),js("mLives",_p,gt?Nt:m3),gt&&K.showDiamonds(t)}function Kee(){const e=L("mgrid");ae(e),e.style.gridTemplateColumns=`repeat(${mi},1fr)`,e.style.width=S6[mi]??S6[4];for(let t=0;t<dr;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{yt==="recall"&&(ir=t,ea())}),e.appendChild(n)}}function ea(){Array.from(L("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),yt==="observe"){t.style.backgroundColor=Fg(Ja[n]);return}if(yt==="reveal"){t.style.backgroundColor=Fg(Ja[n]),Is[n]===Ja[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=Is[n];t.style.backgroundColor=r>=0?Fg(r):"transparent",yt==="recall"&&n===ir&&t.classList.add("m-cur")})}function Zee(){const e=L("mswatches");ae(e),Jd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>vT(n)),e.appendChild(o)})}function bT(e){for(const t of lo("#mswatches button"))t.disabled=e}function ux(){_u();const e=gt?Yee(Math.min(Si.length,2)):yT($a);dr=Math.min(e[0],Vee),mi=e[1],Ja=Xee(dr),Is=new Array(dr).fill(-1),ir=0,yt="idle",Kee(),lx(),ea(),L("mrecall").classList.add("hidden"),L("mresult").classList.remove("show"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner")),g3(xT,950)}function xT(){if(L("mstartBtn").classList.add("hidden"),yt="observe",gT=performance.now(),ea(),ae(L("mbanner")),gt){const e=L("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}g3(b2,Hee($a))}function T6(){yt==="observe"&&(L("mstartBtn").classList.add("hidden"),b2())}function b2(){yt="recall",Is=new Array(dr).fill(-1),ir=0,L("mrecall").classList.remove("hidden"),L("mvalidBtn").disabled=!1,bT(!1),ae(L("mbanner")),ea()}function vT(e){yt==="recall"&&(Is[ir]=e,ir=Math.min(dr-1,ir+1),ea())}function Up(){if(yt!=="recall")return;yt="reveal",L("mvalidBtn").disabled=!0,bT(!0);let e=0;for(let r=0;r<dr;r++)Is[r]===Ja[r]&&e++;ea();const t=e===dr;t&&kt.mesurer("memoire",Math.round(performance.now()-gT));const n=Ja.findIndex((r,s)=>Is[s]!==r);K.signaler(t?"manche-gagnee":"manche-ratee",t?null:L("mgrid").children[n]??null);const o=L("mhud");if(t){w0++;const r=P6($a)*e*(gt?1:la(w0));Ea+=r,L("mtotal").textContent=String(Ea),Ec({scoreEl:L("mtotal"),scoreValue:Ea,gain:r,host:o,combo:w0,perfect:!0})}else w0=0,Ea+=P6($a)*e,L("mtotal").textContent=String(Ea),Lc(o),_p--,lx();if(gt&&(Si.push(t),lx()),!t){const r=L("mbanner");ae(r);const s=document.createElement("b");s.textContent=`${e}/${dr}`,r.append(s," cases")}gt&&Ls(Si)&&y2.pause(),g3(()=>{if(gt){if(Ls(Si)){fx(Eu(Si));return}$a++,ux();return}if(_p<=0){fx(!1);return}t&&$a++,ux()},t?Xl:Fs)}function fx(e){_u(),y2.stop(),yt="over",gt||(L("mrecall").classList.add("hidden"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner"))),Cc("mresult",e),gt?(K.report(e),L("mgain").textContent=`${Si.filter(Boolean).length} / ${sa}`):L("mgain").textContent=`Total ${Ea} points`,L("mroundName").textContent="",gt||L("mPlay").classList.add("mend"),L("mresult").classList.add("show")}function MT(){_u(),gt=K.active,Si=[],$a=gt?5:1,_p=gt?Nt:m3,Ea=0,w0=0,zd(L("mhud"),0),L("mtotal").textContent="0",L("mPlay").classList.remove("mend"),L("mPlay").classList.toggle("mdefi",gt),L("mresult").classList.remove("show"),Zee(),L("mswatches").classList.remove("hidden"),ux(),y2.start(gt)}function ete(){L("mPlay").style.display="none",L("mTotalWrap").style.display="none",L("mIntro").classList.add("show")}function tte(){_u(),y2.stop(),yt="idle",L("mrecall").classList.add("hidden");const e=L("mswatches");e.classList.add("hidden"),ae(e),L("mresult").classList.remove("show"),L("mPlay").classList.remove("mend")}function wT(){L("mIntro").classList.remove("show"),L("mPlay").style.display="",MT()}let D6=!1;function nte(){D6||(D6=!0,L("mstartBtn").addEventListener("click",()=>{gt?T6():xT()}),L("mvalidBtn").addEventListener("click",Up),Sc("mnextBtn",MT),L("mGoBtn").addEventListener("click",wT),Ar(e=>{if(gt&&yt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),T6(),!0;if(yt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(dr/mi);let o=Math.floor(ir/mi),r=ir%mi;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(mi-1,r+1));const s=o*mi+r;return s<dr&&(ir=s),ea(),!0}if(t==="Enter")return e.preventDefault(),Up(),!0;if(t==="Backspace")return e.preventDefault(),Is[ir]=-1,ea(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Jd.length&&(e.preventDefault(),vT(n-1)),!0}return!1},{section:"memoire"}))}function ote(){!gt||yt==="over"||yt==="reveal"||(_u(),L("mstartBtn").classList.add("hidden"),yt!=="recall"&&b2(),Up())}function rte(){!gt||yt==="over"||yt==="reveal"||(_u(),L("mstartBtn").classList.add("hidden"),yt!=="recall"&&b2(),Is=[...Ja],Up())}const ste={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:ete,stop:tte,begin:wT,passer:ote,reussir:rte};let $g=null;function AT(){return $g??=Xx(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw $g=null,e}),$g}function ite(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const ate=1.5,cte=1.04;function lte(e){const[t,n,o,r]=e,s=y3(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function y3(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*ate,Math.max(t,n)*cte)}const ute=.1,fte=.1,R6=new WeakMap;function CT(e){let t=R6.get(e);return t||(t=dte(e.d),R6.set(e,t)),t}function dte(e){const t=hte(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*ute),r=B6(o.map(c=>c.boite)),s=gte(r),i=y3(r)*fte,a=t.filter(c=>o.includes(c)||yte(c.boite,s)||bte(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:B6(a.map(c=>c.boite))}}function hte(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:mte(f),aire:pte(f)})}return t}function pte(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function mte(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function B6(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function gte(e){const[t,n,o,r]=e,s=y3(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function yte(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function bte(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const kT=["contour","drapeau","capitale"],LT=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),xte=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function vte(e){return kT.filter(t=>!(t==="capitale"&&LT.has(e.fr))&&!(t==="drapeau"&&xte.has(e.fr)))}function Mte(){const e=new URLSearchParams(location.search).get("forme");return kT.find(t=>t===e)??null}function wte(e,t=_e){const n=vte(e),o=Mte();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function Ate(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return LT.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const F6=2,Cte=4;function kte(e,t,n){const o=jn(e);if(!o)return null;const r=t.find(c=>jn(c.fr)===o);if(r)return r;if(o.length<Cte)return null;const s=c=>ex(o,jn(c.fr));if(n&&s(n)<=F6)return n;let i=null,a=F6+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const b3=[1e3,750,500,300,150],Lte=45e3,$6="http://www.w3.org/2000/svg";let A0=0,Mn=null,As=0,An=!1,lu=0,tf=0,x3=[],I6=null,uu=3,Ia=0,Io=!1,$e=!1,hc=[],Yr=!1,ET=0,So=[],Op=new Map,ST={},dx=0;const Np=new Set;function Qp(e,t){const n=setTimeout(()=>{Np.delete(n),e()},t);Np.add(n)}function PT(){for(const e of Np)clearTimeout(e);Np.clear()}const v3=Vd({fillId:"ctimeFill",duration:Lte,onExpire:()=>Ete()});function Ete(){!$e||Io||!Mn||(An=!0,Io=!0,L("canswer").disabled=!0,L("cgo").disabled=!0,ta(),M3(Mn.fr,!0,!0),Lc(mr("#carte .g-hud")),Qp(()=>{Yr||v2()},Fs))}function hx(){return mr("#carte .g-hud")}function x2(){L("cHudTotal").textContent=String(lu),L("ctotal").textContent=String(lu),js("cLives",uu,$e?Nt:3)}function TT(){const e=D("cRemain");if(!e)return;if(!$e){e.style.display="none",e.textContent="";return}const t=xc(hc);e.textContent=vc(t),e.style.display="block",K.showDiamonds(t)}function Ste(e){return kte(e,So,Mn)}function M3(e,t,n=!1){const o=L("cmask");ae(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let ps=[],Ho=-1,DT=null;const Wd=xee(()=>L("cshape").querySelector("svg"),()=>DT),Hd=rT(()=>L("cshape"),()=>Array.from(L("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function ta(e=!1){p2(L("csug")),ps=[],Ho=-1,!e&&(Wd.fermer(),Hd.fermer())}function RT(){const e=L("csug");ae(e),ps.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Ho&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function Pte(){const e=jn(L("canswer").value);if(!$e||An||e.length<1){ta();return}if(ps=So.filter(t=>jn(t.fr).includes(e)).slice(0,6),!ps.length){ta();return}Ho=-1,RT(),iT(L("csug")),Wd.ouvrir(),Hd.ouvrir()}function r0(e){if(!$e||An)return;const t=Ste(e);t&&w3(t===Mn)}function w3(e){ta(e),An=!0;const t=L("canswer");t.disabled=!0,e&&(t.value=""),L("cgo").disabled=!0,e?Gp(!0,b3[As]):(uu--,x2(),Gp(!1,0))}function Tte(){const e=Op.get(K.level)??[];return S1("carte",e.length?e:So,t=>t.fr)}function BT(){const e=L("cstages");ae(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=As&&(r.className="on"),e.appendChild(r)}const t=L("chint");ae(t);const n=document.createElement("b");n.textContent=String(b3[As]),t.append(n," pts en jeu")}function Dte(e){const t=x3[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),L("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function _6(e){const t=L("cchoices");ae(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>_te(n,o)),t.appendChild(o)}}function Rte(){if(!Mn)return;const e=Mn;if($e){const o=Op.get(e.tier)??[];let r=on(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=on(So.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}_6(on([e,...r]));return}const t=Ia<=6?4:Ia<=9?5:6;let n;if(Ia<=3)n=on((Op.get(e.tier)??[]).filter(o=>o!==e));else{let o=on(So.filter(r=>r!==e&&r.cont===e.cont));if(Ia>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(on(So.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(on(So.filter(o=>o!==e&&!n.includes(o))))),_6(on([e,...n.slice(0,t-1)]))}function Bte(e){const t=CT(e),[n,o,r,s]=t.vb;DT=t.vb;let i;if($e)i=lte(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=L("cshape");ae(a);const c=document.createElementNS($6,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS($6,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function Fte(e){const t=L("cshape");ae(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(ST[e.fr]??"")}`,t.appendChild(n)}function $te(e){const t=L("cshape");ae(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function Ite(e,t){Wd.oublier(),Hd.oublier(),t==="drapeau"?Fte(e):t==="capitale"?$te(e):Bte(e)}function FT(){const e=L("cmoreBtn").parentElement;e&&(e.style.visibility=tf<x3.length?"":"hidden")}function jp(){if(An=!1,As=0,tf=0,Ia++,$e)Mn=Tte();else do Mn=GB(So);while(So.length>1&&Mn.fr===I6);const e=Mn;I6=e.fr;const t=wte(e);if(x3=Ate(e,t),Ite(e,t),ET=performance.now(),ae(L("cclues")),BT(),$e){M3(e.fr,!1),ta(),ae(L("cchoices"));const o=L("canswer");o.value="",o.disabled=!1,L("cgo").disabled=!1,Qp(()=>{!Yr&&$e&&!An&&o.focus()},60)}else Rte();L("cresult").classList.remove("show");const n=L("cmoreBtn").parentElement;n&&(n.style.display=""),FT(),L("cnextBtn").textContent="Suivant",x2()}function $T(){if(!(As>=4)){for(As++,BT();tf<As;)Dte(tf),tf++;FT()}}function _te(e,t){if(!An){if(e===Mn){An=!0,t.classList.add("right");for(const n of Array.from(L("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Gp(!0,b3[As]);return}t.classList.add("wrong"),t.disabled=!0,uu--,x2(),uu<=0||As>=4?(An=!0,Gp(!1,0)):$T()}}function Gp(e,t){if(!Mn)return;const n=Mn,o=e?0:Math.max(Wd.retourRestant(),Hd.retourRestant());if(K.signaler(e?"manche-gagnee":"manche-ratee"),e&&(kt.reconnaitre("carte",n.fr),kt.mesurer("carte",Math.round(performance.now()-ET))),!$e&&!e){const i=L("cmoreBtn").parentElement;i&&(i.style.display="none")}if($e&&M3(n.fr,!0,!e),!e&&!$e)for(const i of Array.from(L("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?$e||(A0++,r=t*la(A0)):A0=0,lu+=r,x2(),e?Ec({scoreEl:L("cHudTotal"),scoreValue:lu,gain:r,host:hx(),combo:$e?0:A0,perfect:!0}):Lc(hx()),$e){hc.push(e),TT(),Io=Ls(hc),Qp(()=>{Yr||(Io?v2():jp())},o+(e?Xl:Fs));return}if(e){Qp(()=>{Yr||jp()},o+Xl);return}L("cverdict").textContent="raté",L("canswerName").textContent=n.fr,L("canswerName").classList.add(qN);const s=L("cgain");ae(s),s.className="pts",uu<=0&&(Io=!0,L("cnextBtn").textContent="Voir le score"),L("cresult").classList.add("show")}function v2(){v3.stop(),PT(),$e||L("cresult").classList.remove("show");const e=$e&&!K.ecoule&&Eu(hc);Cc("cOver",e),$e?(K.report(e),L("cOverScore").textContent=`${hc.filter(Boolean).length} / ${sa}`,ae(L("cOverSub"))):(L("cOverScore").textContent=`Total ${lu} points`,L("cOverSub").textContent=`${Ia} pays affrontés`),L("cOver").classList.add("show")}function px(){$e=K.active,hc=[],Yr=!1,uu=$e?Nt:3,lu=0,Ia=0,Io=!1,A0=0,L("cOver").classList.remove("show"),L("cPlay").classList.toggle("cdefi",$e),L("cTotalWrap").style.display=$e?"none":"",ta();const e=L("canswer");e.value="",e.disabled=!1,L("cgo").disabled=!1,ae(L("cmask")),TT(),zd(hx(),0),jp(),v3.start($e)}function IT(){return Promise.all([AT(),V7()]).then(([e,t])=>{So.length||(So=e,Op=ite(e),ST=t)})}function _T(){if(L("cIntro").classList.remove("show"),L("cPlay").style.display="",L("cTotalWrap").style.display="",So.length){px();return}const e=++dx;$e=K.active,hc=[],Mn=null,Io=!1,Yr=!1,An=!0,IT().then(()=>{e===dx&&!Yr&&!Io&&px()},()=>{})}function qte(){L("cPlay").style.display="none",L("cTotalWrap").style.display="none",L("cIntro").classList.add("show")}function Ute(){An=!0,Yr=!0,dx++,ta(),p2(L("csug"),!0),Wd.oublier(),Hd.oublier(),v3.stop(),PT(),L("cOver").classList.remove("show"),L("cresult").classList.remove("show")}let q6=!1;function Ote(){if(q6)return;q6=!0;const e=L("canswer");e.addEventListener("input",Pte),H7(L("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=L("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Ho+=t.key==="ArrowDown"?1:-1,Ho<0&&(Ho=ps.length-1),Ho>=ps.length&&(Ho=0),e.value=ps[Ho].fr,RT();return}if(t.key==="Escape"){ta(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!$e||Yr||An))){if(o&&Ho>=0){const r=ps[Ho];e.value=r.fr,r0(r.fr);return}r0(e.value)}},!0),L("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=ps[Number(n.dataset.i)];o&&(e.value=o.fr,r0(o.fr))}),L("cgo").addEventListener("click",()=>{$e&&r0(e.value)}),L("cmoreBtn").addEventListener("click",()=>{An||$T()}),L("cnextBtn").addEventListener("click",()=>{Io?v2():jp()}),Sc("cOverAgain",px),L("cGoBtn").addEventListener("click",_T),Ar(t=>t.key!=="Enter"?!1:L("cOver").classList.contains("show")?(t.preventDefault(),L("cOverAgain").click(),!0):!$e||Yr||An||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),r0(e.value),!0),{section:"carte",allowWhileTyping:!0})}function Nte(){if(!(!$e||Io)){if(!Mn){Io=!0,v2();return}An||w3(!1)}}function Qte(){!$e||Io||!Mn||An||w3(!0)}const jte={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:qte,stop:Ute,begin:_T,passer:Nte,reussir:Qte},nf=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],qT=e=>`var(${e.jeton})`,UT=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];UT.map(e=>e.tries);const OT=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],Gte=75e3;let C0=0,zp=0,Vp=0,Ut=3,na=5,Wa=6,mx=!1,Jp=[],ar=[],ro=[],Vn=!1,fu=0,M2=!1,Qn=0,Wp=3,_s=!1,qt=!1,Ha=!1;const U6=e=>_e()*e|0,w2=Vd({fillId:"ktimeFill",duration:Gte,onExpire:()=>{!qt||_s||(Vn=!0,Ha=!1,_s=!0,Lc(mr("#code .g-hud")),A3(),k3())}});function A3(){const e=D("kRemain");if(!e)return;if(!qt){e.style.display="none",e.textContent="";return}const t=xc(_s?[Ha]:[],1);e.textContent=vc(t),e.style.display="",K.showDiamonds(t)}function gx(){L("kHudTotal").textContent=String(fu),L("ktotal").textContent=String(fu);const e=D("kHudTotalWrap"),t=D("kLives");if(qt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),js("kLives",Wp,3)}function zte(){if(mx)return Array.from({length:Ut},()=>U6(na));const e=Array.from({length:na},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=U6(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Ut)}function Vte(e){let t=0;const n=new Array(nf.length).fill(0),o=new Array(nf.length).fill(0);for(let s=0;s<Ut;s++)e[s]===Jp[s]?t++:(n[Jp[s]]++,o[e[s]]++);let r=0;for(let s=0;s<nf.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function Hf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=nf[e];n.style.backgroundColor=qT(o),n.setAttribute("aria-label",o.name)}return n}function Jte(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Ut;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function Wte(){return Ut<=3?38:Ut===4?36:Ut===5?34:30}function Hte(){return Ut<=4?10:9}function O6(e){for(let t=0;t<Ut;t++){const n=ro[t],o=n!=null?Hf(n):Hf(-1,"slot");t===Qn&&o.classList.add("sel"),o.addEventListener("click",()=>{Vn||(Qn=t,Yd())}),e.appendChild(o)}}function Yd(){const e=L("kboard");ae(e),qt?(e.style.setProperty("--kpeg",`${Wte()}px`),e.style.setProperty("--kgap",`${Hte()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=L("kPlayArea");t.style.setProperty("--k-rangs",String(Wa)),t.style.setProperty("--k-long",String(Ut)),t.style.setProperty("--k-couleurs",String(na));for(let o=0;o<Wa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<ar.length){const a=ar[o];r.classList.add("done");for(const c of a.g)i.appendChild(Hf(c));r.appendChild(i),r.appendChild(Jte(a.fb.ex,a.fb.co))}else if(o===ar.length&&!Vn)r.classList.add("active"),O6(i),r.appendChild(i);else{for(let a=0;a<Ut;a++)i.appendChild(Hf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=L("kcur");if(ae(n),!Vn&&ar.length<Wa){const o=document.createElement("div");o.className="k-pegs",O6(o),n.appendChild(o)}L("kokBtn").disabled=Vn||ro.includes(null)||ro.length!==Ut}function Yte(){const e=L("kpalette");ae(e);for(let t=0;t<na;t++){const n=nf[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=qT(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>NT(t)),e.appendChild(o)}}function N6(){for(let e=0;e<Ut;e++)if(ro[e]==null)return e;return-1}function NT(e){if(Vn||e>=na||((Qn<0||Qn>=Ut)&&(Qn=N6()),Qn<0))return;ro[Qn]=e;const t=N6();t>=0&&(Qn=t),Yd()}function Q6(){if(!Vn){if(ro[Qn]!=null)ro[Qn]=null;else for(let e=Qn-1;e>=0;e--)if(ro[e]!=null){ro[e]=null,Qn=e;break}Yd()}}function j6(){if(Vn||ro.includes(null))return;const e=ro.map(o=>o),t=Vte(e);ar.push({g:e,fb:t});const n=t.ex===Ut;ro=new Array(Ut).fill(null),Qn=0,(n||ar.length>=Wa)&&C3(n),Yd()}function QT(){const e=qt?UT[Math.min(4,Math.max(0,K.level-1))]:OT[zp];Ut=e.len,na=e.colors,Wa=e.tries,mx=e.repeats,!qt&&Vp>0&&(Wa=Math.max(7,Wa-Vp)),Jp=zte(),ar=[],ro=new Array(Ut).fill(null),Qn=0,Vn=!1,L("kresult").classList.remove("show"),L("kplay").style.display="",L("knextBtn").textContent="Suivant";const t=L("kbanner");if(ae(t),!qt){const n=document.createElement("b");n.textContent=String(Ut);const o=document.createElement("b");o.textContent=String(na),t.append(n," cases · ",o,mx?" couleurs · répétitions":" couleurs · sans répétition")}Yte(),Yd(),w2.start(qt)}function C3(e){w2.stop(),Vn=!0,K.signaler(e?"manche-gagnee":"manche-ratee",null,Nt),e&&kt.mesurer("code",ar.length),qt||(L("kplay").style.display="none");let t=e?Math.max(100,1e3-(ar.length-1)*120):0;e?(C0++,t*=qt?1:la(C0)):C0=0,fu+=t,gx();const n=mr("#code .g-hud");if(e?Ec({scoreEl:L("kHudTotal"),scoreValue:fu,gain:t,host:n,combo:qt?0:C0,perfect:!0}):Lc(n),qt){Ha=e,_s=!0,A3(),k3();return}L("kverdict").textContent=e?`résolu en ${ar.length} essai${ar.length>1?"s":""}`:"perdu";const o=L("kcodeReveal");ae(o);for(const s of Jp)o.appendChild(Hf(s));const r=L("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(Wp--,gx()),e&&(zp<OT.length-1?zp++:Vp++),Wp<=0&&(_s=!0,L("knextBtn").textContent="Voir le score"),L("kresult").classList.add("show")}function k3(){w2.stop(),qt||L("kresult").classList.remove("show"),Cc("kOver",Ha),qt?(K.report(Ha),L("kOverScore").textContent=`${Ha?1:0} / 1`,L("kOverSub").textContent=""):(L("kOverScore").textContent=`Total ${fu} points`,L("kOverSub").textContent=""),L("kOver").classList.add("show")}function jT(){qt=K.active,Ha=!1,zp=0,Vp=0,fu=0,Wp=3,_s=!1,M2=!0,C0=0,L("kPlayArea").classList.toggle("kdefi",qt),L("kOver").classList.remove("show"),zd(mr("#code .g-hud"),0),A3(),gx(),QT()}function GT(){L("kIntro").classList.remove("show"),L("kPlayArea").style.display="",jT(),L("kTotalWrap").style.display=qt?"none":""}function Xte(){M2=!1;const e=L("kPlayArea");e.style.display="none",L("kTotalWrap").style.display="none",L("kIntro").classList.add("show")}function Kte(){M2=!1,Vn=!0,w2.stop(),L("kOver").classList.remove("show"),L("kresult").classList.remove("show")}let G6=!1;function Zte(){G6||(G6=!0,L("keraseBtn").addEventListener("click",Q6),L("kokBtn").addEventListener("click",j6),L("knextBtn").addEventListener("click",()=>{_s?k3():QT()}),Sc("kOverAgain",jT),L("kGoBtn").addEventListener("click",GT),Ar(e=>!M2||Vn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=na?(NT(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),Q6(),!0):e.key==="Enter"?(j6(),!0):!1,{section:"code"}))}function ene(){!qt||Vn||_s||C3(!1)}function tne(){!qt||Vn||_s||C3(!0)}const nne={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:Xte,stop:Kte,begin:GT,passer:ene,reussir:tne},one=["+","−","×","÷"],rne=3,Ig=["calcul","voles","symboles"],L3=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],sne=L3.length;function A2(e){return L3[zT(e)-1]}function zT(e){return Math.min(sne,Math.max(1,Math.floor(e)||1))}function ine(e,t="calcul"){const n=A2(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function ane(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const VT=Math.max(...L3.map(e=>String(ane(e)).length));function ti(e,t){return zo(Math.min(e,t),Math.max(e,t))}function yx(e,t){const n=A2(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=ti(o,n.addMax-o),s=ti(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=ti(Math.min(2*o,n.addMax),n.addMax),s=ti(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=ti(n.tableMin,n.tableMax),s=ti(n.multMin,n.multMax);return zo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=ti(n.tableMin,n.tableMax),s=ti(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function JT(){let e=[];return()=>(e.length===0&&(e=on(one)),e.pop())}function cne(e){return`${e.a} ${e.op} ${e.b}`}const lne=400,une=200;function WT(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const _g=e=>String(e).split("").map(Number);function fne(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(WT(l,t,f)===d&&++o>1)return o}return o}function z6(e,t){const n=t.map((o,r)=>[e,r]);return on(n).slice(0,Math.max(1,t.length-1))}function V6(e,t){const n=[_g(e.a),_g(e.b),_g(e.answer)],o=[z6(0,n[0]),z6(1,n[1])],r=on([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),fne(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function dne(e,t){const n=A2(e).trous;for(let o=0;o<lne;o++){const r=o<une?n:zo(1,n),s=V6(yx(e,t),r);if(s)return s}for(;;){const o=V6(yx(e,t),1);if(o)return o}}function hne(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const HT=["rond","triangle","carre","etoile"],J6=["+","−","×"],W6=999,pne=400;function H6(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=WT(n,o,t[e.symboles[r+1]])}),n}function mne(e,t,n){const o=Array.from({length:e},()=>zo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][zo(0,2)]];for(let b=1;b<e;b++){const M=zo(0,b-1),x=J6[zo(0,2)],A=zo(0,1)?[b,M]:[M,b],w=H6({symboles:A,ops:[x]},o);if(!(w>=1)||w>W6)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const l=c.filter(b=>b.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[zo(0,f.length-1)],p=J6.filter(b=>!a(d,h,b)),m=p[zo(0,p.length-1)],g={symboles:zo(0,1)?[d,h]:[h,d],ops:[m]},y=H6(g,o);return!(y>=0)||y>W6?null:{valeurs:o,formes:on(HT).slice(0,e),indices:i,question:g,reponse:y}}function gne(e){const t=A2(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,HT.length);r>=2;r--)for(let s=0;s<pne;s++){const i=mne(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const yne={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function bne(e){const t=o=>o.symboles.map((r,s)=>yne[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function xne(e,t,n){switch(e){case"calcul":{const o=yx(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=dne(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=gne(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function vne(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function E3(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function Mne(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function wne(e){switch(e.epreuve){case"calcul":return cne(e.calcul);case"voles":return hne(e.voles);case"symboles":return bne(e.symboles)}}const Ane=" ";function zr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function Yf(e,t,n=!1){const o=zr(e||Ane,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function YT(e,t,n){const o=n?Yf(e.reponse,n,!0):Yf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(XT)),o}const XT=VT,s0="http://www.w3.org/2000/svg";function KT(e){const t=document.createElementNS(s0,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(s0,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(s0,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(s0,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(s0,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function ZT(e){const t=zr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function Cne(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=ZT(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(Yf(String(a),n));else{const f=t[l];r.append(Yf(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(zr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(zr(" = ","co-op"))}),r}function Y6(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(KT(e.formes[o]));const s=t.ops[r];s&&n.append(zr(s,"co-op"))}),n}function kne(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(Y6(o,a),zr("=","co-op"),zr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(YT(e,t,n)),r.append(Y6(o,o.question),zr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(KT(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function Lne(e,t,n,o){switch(ae(e),t.epreuve){case"calcul":{const r=t.calcul,s=ZT(`${r.a}${r.b}`.length+6+XT);s.append(String(r.a),zr(` ${r.op} `,"co-op"),String(r.b),zr(" = ","co-op"),YT(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(Cne(t.voles,n,o));return;case"symboles":e.appendChild(kne(t,n,o))}}function Ene(e,t,n){if(ae(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(Yf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const Sne=120,X6=700,Pne=75e3;let k0=0,Zt=!1,pc=1,C2=0,Xf=3,Vt=!1,mc=[],bx=0,at=null,Mr=!1,k2=null,xx=0,eD=JT(),Ur="",vx=0,S3=0;const Hp=new Set;function L2(e,t){const n=setTimeout(()=>{Hp.delete(n),e()},t);return Hp.add(n),n}function Xd(){for(const e of Hp)clearTimeout(e);Hp.clear(),Oi=null,L0=null}const E2=Vd({duration:Pne,onExpire:()=>{Zt&&Kd(!1)}});function Kf(){return L("co_frame")}function tD(){Kf().classList.remove("on")}function P3(){if(!at)return;const e=Kf();Lne(e,at,Ur,k2),e.setAttribute("aria-label",wne(at)),e.classList.add("on")}function nD(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function oD(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Oi=null,L0=null,rD=0,sD=0,T3=0;function iD(e,t=e){Vt||(oD(e,!1,t>0?e/t:1),Oi&&clearTimeout(Oi),rD=t,sD=Date.now()+e,Oi=L2(()=>{Zt&&Kd(!1)},e))}function Tne(){Oi&&(clearTimeout(Oi),T3=Math.max(0,sD-Date.now())),Oi=null}const Dne=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function Rne(){L("co_pad").classList.remove("hidden"),L("co_entry").classList.remove("hidden");const e=L("co_keys");ae(e);for(const t of Dne){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Mx(t)),e.appendChild(n)}Yp("")}function Yp(e){Ur=e,Ene(L("co_entry"),Zt?at:null,e),at&&Kf().classList.contains("on")&&P3()}function Mx(e){if(!(!Zt||Mr||!at)){if(S3=performance.now(),e==="⏎"){E3(at,Ur)&&D3();return}if(e==="⌫")Yp(Ur.slice(0,-1));else if(Ur.length<vne(at,VT))Yp(Ur+e);else return;Bne()}}function Bne(){if(L0&&clearTimeout(L0),L0=null,!at||!E3(at,Ur)){!Oi&&!Vt&&Zt&&!Mr&&iD(Math.max(T3,1),rD);return}Tne(),oD(X6,!0),L0=L2(D3,X6)}function D3(){!Zt||Mr||!at||Kd(Mne(at,Ur))}function R3(e){L("co_ask").textContent=e}function Fne(){const e=D("co_remain");if(!e)return;if(!Vt){e.style.display="none";return}const t=xc(mc);e.textContent=vc(t),e.style.display="",K.showDiamonds(t)}function B3(){js("co_lives",Xf,Vt?Nt:3),Fne()}function aD(){if(!Zt)return;Xd();const e=Ig[Vt?Math.min(mc.length,Ig.length-1):xx%Ig.length];xx++;const t=xne(e??"calcul",pc,eD);at=null,Mr=!1,k2=null,tD(),R3(""),L("co_entry").classList.remove("right","wrong"),L("co_entry").classList.add("hidden"),L("co_pad").classList.add("hidden"),Vt||nD(),L2(()=>$ne(t),Sne)}function $ne(e){Zt&&(at=e,vx=performance.now(),S3=vx,T3=0,Rne(),P3(),iD(ine(pc,e.epreuve)))}function Ine(e){const t=L("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&at&&(t.textContent=`${Ur||"—"} → ${at.reponse}`)}function Kd(e){if(!(!Zt||Mr)){Mr=!0,Xd(),nD(),K.signaler(e?"manche-gagnee":"manche-ratee"),e&&kt.mesurer("compte",Math.round(S3-vx)),at&&(k2=e?"juste":"faux",Ine(e),P3());for(const t of lo("#co_keys .co-key"))t.style.pointerEvents="none";if(R3(""),e){k0++;const t=pc*(Vt?1:la(k0));C2+=t,Vt||bx++,Ec({gain:t,anchor:L("co_stage"),combo:k0,perfect:!0})}else k0=0,Xf--;Vt&&mc.push(e),B3(),Vt||(pc=zT(1+Math.floor(bx/rne))),L2(()=>{if(!Zt)return;(Vt?Ls(mc)||K.ecoule:Xf<=0)?_ne():aD()},e?Xl:Fs)}}function _ne(){Zt=!1,E2.stop(),Xd(),Vt||L("co_zone").classList.remove("show");const e=Vt&&!K.ecoule&&Eu(mc);Cc("co_result",e),Vt?(K.report(e),L("co_finalScore").textContent=`${mc.filter(Boolean).length} / ${sa}`,L("co_finalLevel").textContent=""):(L("co_finalScore").textContent=`Score ${C2}`,L("co_finalLevel").textContent=`Niveau ${pc}`),L("co_result").classList.add("show")}function cD(){tD(),ae(Kf()),Kf().removeAttribute("aria-label"),R3(""),Yp(""),L("co_pad").classList.add("hidden"),L("co_entry").classList.add("hidden"),L("co_entry").classList.remove("right","wrong"),ae(L("co_keys"))}function wx(){Vt=K.active,mc=[],bx=0,pc=Vt?K.level:1,C2=0,Xf=Vt?Nt:3,Zt=!0,k0=0,at=null,Mr=!1,k2=null,xx=0,eD=JT(),cD(),L("co_intro").classList.remove("show"),L("co_play").style.display="",L("co_result").classList.remove("show"),L("co_zone").classList.add("show"),B3(),E2.start(Vt),aD()}function qne(){Zt=!1,E2.stop(),Xd(),L("co_play").style.display="none",L("co_intro").classList.add("show"),L("co_zone").classList.remove("show"),L("co_result").classList.remove("show"),cD(),pc=1,C2=0,Xf=3,B3()}function Une(){Zt=!1,E2.stop(),Xd(),L("co_result").classList.remove("show")}let K6=!1;function One(){K6||(K6=!0,L("co_goBtn").addEventListener("click",wx),Sc("co_againBtn",wx),Ar(e=>e.key==="Enter"||e.code==="NumpadEnter"?L("co_result").classList.contains("show")?(e.preventDefault(),L("co_againBtn").click(),!0):L("co_intro").classList.contains("show")?(e.preventDefault(),L("co_goBtn").click(),!0):Zt&&!Mr&&at&&E3(at,Ur)?(e.preventDefault(),D3(),!0):!1:!Zt||Mr||!at?!1:e.key==="Backspace"?(e.preventDefault(),Mx("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Mx(e.key),!0):!1,{section:"compte"}))}function Nne(){!Zt||Mr||!at||Kd(!1)}function Qne(){!Zt||Mr||!at||Kd(!0)}const jne={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:qne,stop:Une,begin:wx,passer:Nne,reussir:Qne},Gne=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,zne=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,Vne=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,Jne=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,Wne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Hne=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,Yne=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,Xne=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,Kne=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,Zne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",eoe=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,toe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",noe=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,ooe=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,roe=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,soe=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,ioe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",aoe=""+new URL("ori-rvMasorS.svg",import.meta.url).href,coe=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,loe=""+new URL("per-C3XGuirF.svg",import.meta.url).href,uoe=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,foe=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,doe=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,hoe=""+new URL("uma-CazFfclM.svg",import.meta.url).href,poe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",moe=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,goe=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,yoe=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,boe=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,xoe=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,voe=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,Moe=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,woe=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,Aoe=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,Coe=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,koe=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,Loe=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,Eoe=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,Soe=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,Poe=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,Toe=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,Doe=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,Roe=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,Boe=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,Foe=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,$oe=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,Ioe=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,_oe=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,qoe=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,Uoe=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,Ooe=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Noe=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Qoe=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,joe=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Goe=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,zoe=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,Voe=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,Joe=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Woe=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,Hoe=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,Yoe=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,Xoe=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Koe=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,Zoe=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,ere=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,tre=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,nre=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,ore=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,rre=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,sre=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,ire=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,are=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,cre=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,lre=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,ure=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,fre=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,dre=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,hre=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,pre=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,mre=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,gre=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,yre=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,bre=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,xre=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,vre=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,Mre=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,wre=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Are=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Cre=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,kre=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,Lre=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,Ere=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,Sre=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,Pre=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,Tre=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Dre=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Rre=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Bre=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,Fre=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,$re=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Ire=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,_re=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,qre=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Ure=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Ore=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Nre=Object.assign({"../assets/constellations/and.svg":Gne,"../assets/constellations/aql.svg":zne,"../assets/constellations/aur.svg":Vne,"../assets/constellations/boo.svg":Jne,"../assets/constellations/cas.svg":Wne,"../assets/constellations/cep.svg":Hne,"../assets/constellations/cma.svg":Yne,"../assets/constellations/crb.svg":Xne,"../assets/constellations/cru.svg":Kne,"../assets/constellations/crv.svg":Zne,"../assets/constellations/cyg.svg":eoe,"../assets/constellations/del.svg":toe,"../assets/constellations/dra.svg":noe,"../assets/constellations/gem.svg":ooe,"../assets/constellations/her.svg":roe,"../assets/constellations/leo.svg":soe,"../assets/constellations/lyr.svg":ioe,"../assets/constellations/ori.svg":aoe,"../assets/constellations/peg.svg":coe,"../assets/constellations/per.svg":loe,"../assets/constellations/sco.svg":uoe,"../assets/constellations/sgr.svg":foe,"../assets/constellations/tau.svg":doe,"../assets/constellations/uma.svg":hoe,"../assets/constellations/umi.svg":poe,"../assets/monuments/aboussimbel.webp":moe,"../assets/monuments/alhambra.webp":goe,"../assets/monuments/angkor.webp":yoe,"../assets/monuments/arc.webp":boe,"../assets/monuments/basile.webp":xoe,"../assets/monuments/bigben.webp":voe,"../assets/monuments/borobudur.webp":Moe,"../assets/monuments/brandebourg.webp":woe,"../assets/monuments/carcassonne.webp":Aoe,"../assets/monuments/chambord.webp":Coe,"../assets/monuments/chichen.webp":koe,"../assets/monuments/citeinterdite.webp":Loe,"../assets/monuments/colisee.webp":Eoe,"../assets/monuments/djenne.webp":Soe,"../assets/monuments/eiffel.webp":Poe,"../assets/monuments/gizeh.webp":Toe,"../assets/monuments/goldengate.webp":Doe,"../assets/monuments/himeji.webp":Roe,"../assets/monuments/liberte.webp":Boe,"../assets/monuments/machupicchu.webp":Foe,"../assets/monuments/moais.webp":$oe,"../assets/monuments/msm.webp":Ioe,"../assets/monuments/muraille.webp":_oe,"../assets/monuments/neuschwanstein.webp":qoe,"../assets/monuments/notredame.webp":Uoe,"../assets/monuments/pantheon.webp":Ooe,"../assets/monuments/parthenon.webp":Noe,"../assets/monuments/persepolis.webp":Qoe,"../assets/monuments/petra.webp":joe,"../assets/monuments/pise.webp":Goe,"../assets/monuments/pontcharles.webp":zoe,"../assets/monuments/pontdugard.webp":Voe,"../assets/monuments/potala.webp":Joe,"../assets/monuments/sagrada.webp":Woe,"../assets/monuments/saintesophie.webp":Hoe,"../assets/monuments/shwedagon.webp":Yoe,"../assets/monuments/stonehenge.webp":Xoe,"../assets/monuments/tajmahal.webp":Koe,"../assets/monuments/templeduciel.webp":Zoe,"../assets/monuments/towerbridge.webp":ere,"../assets/portraits/bach.webp":tre,"../assets/portraits/balzac.webp":nre,"../assets/portraits/baudelaire.webp":ore,"../assets/portraits/beethoven.webp":rre,"../assets/portraits/berlioz.webp":sre,"../assets/portraits/bernhardt.webp":ire,"../assets/portraits/catherine2.webp":are,"../assets/portraits/chopin.webp":cre,"../assets/portraits/curie.webp":lre,"../assets/portraits/darwin.webp":ure,"../assets/portraits/dumas.webp":fre,"../assets/portraits/eiffel.webp":dre,"../assets/portraits/einstein.webp":hre,"../assets/portraits/elisabeth1.webp":pre,"../assets/portraits/freud.webp":mre,"../assets/portraits/galilee.webp":gre,"../assets/portraits/hugo.webp":yre,"../assets/portraits/lavoisier.webp":bre,"../assets/portraits/lincoln.webp":xre,"../assets/portraits/liszt.webp":vre,"../assets/portraits/louis14.webp":Mre,"../assets/portraits/lovelace.webp":wre,"../assets/portraits/marie-antoinette.webp":Are,"../assets/portraits/marx.webp":Cre,"../assets/portraits/mendeleiev.webp":kre,"../assets/portraits/mozart.webp":Lre,"../assets/portraits/napoleon.webp":Ere,"../assets/portraits/newton.webp":Sre,"../assets/portraits/nightingale.webp":Pre,"../assets/portraits/pasteur.webp":Tre,"../assets/portraits/rembrandt.webp":Dre,"../assets/portraits/rousseau.webp":Rre,"../assets/portraits/sand.webp":Bre,"../assets/portraits/shakespeare.webp":Fre,"../assets/portraits/sissi.webp":$re,"../assets/portraits/tesla.webp":Ire,"../assets/portraits/tolstoi.webp":_re,"../assets/portraits/van-gogh.webp":qre,"../assets/portraits/verne.webp":Ure,"../assets/portraits/voltaire.webp":Ore}),Qre={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},jre=(()=>{const e={};for(const[t,n]of Object.entries(Nre)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Gre(e){const t=Qre[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function zre(e){const t=Gre(e);return t?jre[t]??null:null}function Vre(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const lD=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Jre(e,t,n=lD){const o=Wre(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return S1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return S1("pansophie",a.length?a:i,c=>c.id)}function Wre(){const e=new URLSearchParams(location.search).get("famille");return lD.find(t=>t.famille===e)?.famille??null}function Hre(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(_e()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Yre=3,Xre=5,Kre=45e3;let Hs=!1,Gn=!1,du=1,Zd=3,F3=0,E0=0,hu=[],Ax=0,pu=null,gc=!1,Cx=null,uD=0;const Xp=new Set;function Zre(e,t){const n=setTimeout(()=>{Xp.delete(n),e()},t);Xp.add(n)}function eh(){for(const e of Xp)clearTimeout(e);Xp.clear()}const qu=Vd({duration:Kre,onExpire:()=>{Hs&&!gc&&th(null)}});function ese(){const e=L("pa_remain");if(!Gn){e.style.display="none";return}const t=xc(hu);e.textContent=vc(t),e.style.display="",K.showDiamonds(t)}function $3(){js("pa_lives",Zd,Gn?Nt:3),ese()}function I3(){return lo("#pa_props .pa-prop")}function fD(e){const t=e?zre(e):null,n=t?.cadre===!0;L("pa_play").classList.toggle("avec-portrait",t!==null),L("pa_portrait").classList.toggle("encadre",n),L("pa_question").classList.toggle("sr-only",n);const o=L("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Vre(e.famille)}function dD(){if(!Hs)return;eh();const e=Jre(du,Cx);pu=e,Cx=e.famille,gc=!1,L("pa_question").textContent=e.question,fD(e);const t=L("pa_props");ae(t),Hre(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>th(r)),t.append(r)}),uD=performance.now(),qu.resume()}function th(e){if(!Hs||gc||!pu)return;gc=!0,qu.pause();const t=pu,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of I3())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(K.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&kt.mesurer("pansophie",Math.round(performance.now()-uD)),n){E0++;const r=du*(Gn?1:la(E0));F3+=r,Gn||Ax++,Ec({gain:r,anchor:L("pa_lecture"),combo:E0,perfect:!0})}else E0=0,Zd--;Gn&&hu.push(n),$3(),Gn||(du=Math.min(Xre,1+Math.floor(Ax/Yre))),Zre(tse,n?Xl:Fs)}function tse(){if(!Hs||!gc)return;(Gn?Ls(hu)||K.ecoule:Zd<=0)?nse():dD()}function nse(){Hs=!1,qu.stop(),eh();const e=Gn&&!K.ecoule&&Eu(hu);Cc("pa_result",e),Gn?(K.report(e),L("pa_finalScore").textContent=`${hu.filter(Boolean).length} / ${sa}`,L("pa_finalLevel").textContent=""):(L("pa_finalScore").textContent=`Score ${F3}`,L("pa_finalLevel").textContent=`Niveau ${du}`),L("pa_result").classList.add("show")}function hD(){L("pa_question").textContent="",ae(L("pa_props")),fD(null)}function kx(){eh(),Gn=K.active,du=Gn?K.level:1,Zd=Gn?Nt:3,F3=0,E0=0,hu=[],Ax=0,pu=null,gc=!1,Cx=null,Hs=!0,hD(),L("pa_intro").classList.remove("show"),L("pa_play").style.display="",L("pa_result").classList.remove("show"),$3(),qu.start(Gn),dD()}function ose(){Hs=!1,qu.stop(),eh(),L("pa_play").style.display="none",L("pa_intro").classList.add("show"),L("pa_result").classList.remove("show"),hD(),du=1,Zd=3,Gn=!1,$3()}function rse(){Hs=!1,qu.stop(),eh(),L("pa_result").classList.remove("show")}function sse(){th(null)}function ise(){if(!pu)return;const e=I3().find(t=>t.textContent===pu?.bonne)??null;e&&th(e)}let Z6=!1;function ase(){Z6||(Z6=!0,L("pa_goBtn").addEventListener("click",kx),Sc("pa_againBtn",kx),Ar(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return L("pa_result").classList.contains("show")?(e.preventDefault(),L("pa_againBtn").click(),!0):L("pa_intro").classList.contains("show")?(e.preventDefault(),L("pa_goBtn").click(),!0):!1;if(!Hs||gc||!/^[1-4]$/.test(e.key))return!1;const t=I3().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),th(t),!0):!1},{section:"pansophie"}))}const cse={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:ose,stop:rse,begin:kx,passer:sse,reussir:ise},Ae={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},lse=-Math.SQRT1_2,use=-Math.SQRT1_2,S0=Ae.vitesse*Ae.duree+1;function fse(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<S0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const C=-x-Math.sqrt(w);C>1e-6&&C<g&&(g=C,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=S0){g=S0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(S0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const w=(s-e.cx)/e.R,C=(i-e.cy)/e.R,E=a*w+c*C;a-=2*E*w,c-=2*E*C,l.coups.push({s:f,ang:Math.atan2(C,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function pD(e,t=Ae.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=fse(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function dse(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function mD(e){return e<0||e>=Ae.duree?0:Math.pow(1-e/Ae.duree,1.6)}function gD(e){const t=Ae.clapotis;return[{delai:0,nb:Ae.anneaux,ecart:Ae.ecart,amp0:1,k0:0},{delai:e.retour/Ae.vitesse,nb:t.anneaux,ecart:Ae.ecart*t.ecart,amp0:t.part*(1-Ae.amorti),k0:2}]}function yD(e,t){const n=mD(t);if(n<=0)return[];const o=[],r=Ae.vitesse;for(const s of gD(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>S0)continue;const l=Ae.encre*s.amp0*Math.pow(Ae.decroit,i)*n;if(l<.004)continue;const f=Math.max(Ae.traitMin,Ae.trait*(1-Ae.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function hse(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ae.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of yD(e,t)){for(let m=0;m<r;m++)c[m]=dse(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*lse+y.uy*use;if(x*=1-Ae.reflets*.5*A,A>.15){const w=Ae.filet;n(!0,d*.9,Math.min(1,Ae.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function pse(e,t){const n=Ae.cases,o=Ae.tau,r=Ae.vitesse,s=1-Ae.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of yD(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ae.encre*.3)))*Ae.flex;return i}function mse(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function gse(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/Ae.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,C,E,k,S)=>{h[w]=C-t/2,p[w]=E-t/2,m[w]=k,g[w]=S},b=(w,C,E,k)=>y(w,C+s*Math.cos(k),E+s*Math.sin(k),-Math.cos(k),-Math.sin(k)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let C=w*d,E=0;for(;E<7&&C>=M[E];)C-=M[E++];E===0?y(w,s+C,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+C/s):E===2?y(w,o,s+C,-1,0):E===3?b(w,o-s,r-s,C/s):E===4?y(w,o-s-C,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+C/s):E===6?y(w,0,r-s-C,1,0):b(w,s,s,Math.PI+C/s)}const x=(w,C,E)=>w<s?-c*(s-w)/s:w>C-s?E+c*(w-(C-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const C=w.x+t/2,E=w.y+t/2,k=w.cote===0?x(C,o,i):w.cote===1?i+c+x(E,r,a):w.cote===2?i+a+2*c+x(o-C,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(k/l*f)%f+f)%f}}}const i0=1e3/240;function yse(e,t){const n=Ae.cadre,{n:o,pas:r}=t,s=Math.ceil(Ae.duree/i0),i=new Float32Array((s+1)*o),a=1-Ae.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let w=-l;w<=l;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of gD(e))if(Number.isFinite(w.delai))for(let C=0;C<w.nb;C++){const E=w.amp0*Math.pow(Ae.decroit,C),k=w.delai+C*w.ecart;for(const S of e.rais)for(const T of S.bords){const P=k+T.s/Ae.vitesse;if(P>=Ae.duree)break;const B=Math.round(P/i0)*o,F=t.indice(T),I=E*mD(P)*Math.pow(a,T.b);for(let $=-l;$<=l;$++){const R=B+(F+$+o)%o;i[R]=i[R]+I*f[$+l]}}}const d=i0/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let T=0;T<o;T++){const P=y[T],B=(y[(T+o-1)%o]-2*P+y[(T+1)%o])/(r*r);b[T]=(2*P-g[T]*(1-m)+d*d*(h*B-p*p*P))/(1+m)+i[(w-1)*o+T]*d}const C=Math.min(1,Math.max(0,(Ae.duree-w*i0)/n.fin)),E=C*C*(3-2*C),k=w%2===0;for(let T=0;T<o;T++){const P=b[T]*E;Math.abs(P)>A&&(A=Math.abs(P)),k&&(x[w/2*o+T]=P)}const S=g;g=y,y=b,b=S}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:i0*2,lignes:M,table:x}}function bse(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let of=0,g1=!1;function bD(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function _3(){g1=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function xD(){of&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(of),of=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),_3()}function vD(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let Ih=null;function MD(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Ih?.cle===i)return Ih;const a=gse(e,r,s);return Ih={cle:i,contour:a,ondulation:yse(n??pD(e),a)},Ih}function xse(){if(bD())return;const e=vD();e&&MD(e.scene,e.cadre)}function vse(){if(xD(),bD())return!1;const e=vD();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=pD(e.scene),{contour:p,ondulation:m}=MD(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),g1=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const k=()=>{d.beginPath();for(let F=0;F<p.n;F++){const I=g[F],$=p.x[F]+p.nx[F]*I,R=p.y[F]+p.ny[F]*I;F===0?d.moveTo($,R):d.lineTo($,R)}d.closePath()},S=new Map,T=(F,I,$,R,U,O,J)=>{if($<.004)return;const W=Math.min(1,Math.round($*48)/48);if(W<=0)return;const Y=`${F?1:0}|${I.toFixed(2)}|${W}`;let ee=S.get(Y);ee||(ee={papier:F,w:I,a:W,pts:[]},S.set(Y,ee)),ee.pts.push(R,U,O,J)},P=performance.now(),B=()=>{const F=performance.now()-P;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),F>=Ae.duree){of=0,n.classList.remove("sur-echo"),_3();return}d.setTransform(E,0,0,E,l*E,f*E),d.save(),g1&&(bse(m,F,g),k(),d.clip()),S.clear(),hse(h,F,T),d.lineCap="butt",d.lineJoin="round";for(const Y of S.values()){d.strokeStyle=Y.papier?Pn(C,Y.a):Pn(b,Y.a),d.lineWidth=Y.w,d.beginPath();const ee=Y.pts;let le=NaN,G=NaN;for(let N=0;N<ee.length;N+=4)(ee[N]!==le||ee[N+1]!==G)&&d.moveTo(ee[N],ee[N+1]),le=ee[N+2],G=ee[N+3],d.lineTo(le,G);d.stroke()}d.restore(),g1&&(k(),d.strokeStyle=Pn(A,1),d.lineWidth=w,d.stroke());const I=n.getBoundingClientRect(),$=I.width/s.width||1,R=(I.left+I.width/2-r.left)*c-l,U=(I.top+I.height/2-r.top)*c-f,O=(I.width-M*$)/2*c,J=pse(h,F),W=Ae.contour;d.beginPath();for(let Y=0;Y<=W;Y++){const ee=-Math.PI+2*Math.PI*Y/W,le=O-mse(J,ee)*$;Y===0?d.moveTo(R+le*Math.cos(ee),U+le*Math.sin(ee)):d.lineTo(R+le*Math.cos(ee),U+le*Math.sin(ee))}d.closePath(),d.strokeStyle=Pn(b,1),d.lineWidth=M*$*c,d.stroke(),of=requestAnimationFrame(B)};return B(),!0}const Mse=[[2e3,3200],[3400,5e3],[5200,6800]],e8=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let Kp="A",qs=0,Vr="idle";function Xr(e){Vr=e,L("pstage").dataset.phase=e}let t8=0,mu=3,Cs=0,Ht=!1,P0=1,ya=0,y1=0,yc=[],Lx=[];const Zp=new Set;function q3(e,t){const n=setTimeout(()=>{Zp.delete(n),e()},t);Zp.add(n)}let b1=null;function wD(e,t){U3(),b1=setInterval(e,t)}function U3(){b1!==null&&(clearInterval(b1),b1=null)}function Ys(){for(const e of Zp)clearTimeout(e);Zp.clear(),U3()}function wse(){if(Ht){const e=e8[K.level-1]??e8[0],t=Lx[Math.min(Lx.length-1,Cs)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return Cs<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:Cs<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Ase(){const e=D("pRemain");if(!e)return;if(!Ht){e.style.display="none",e.textContent="";return}const t=xc(yc);e.textContent=vc(t),e.style.display="",K.showDiamonds(t)}function O3(){L("pHudRounds").textContent=String(Cs);const e=D("pHudRoundsWrap");e&&(e.style.display=Ht?"none":""),js("pLives",mu,Ht?Nt:3),Ase()}function AD(){vse()||Xa(L("pwave"),"go")}function Cse(){Xa(L("psquare"),"pulse")}function _l(e){return(e/1e3).toFixed(2).replace(".",",")}function N3(){Ys(),Xr("countdown");const e=wse();Kp=e.blind?"B":"A",P0=e.mul,ya=e.tol,qs=e.lo+Math.floor(_e()*(e.hi-e.lo+1)),L("pstart").style.display="none",L("pHud").style.display="",L("presult").classList.remove("show"),L("pstage").classList.add("show"),L("psquare").classList.remove("pulse"),L("pinstr").textContent=Ht?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;L("pnum").textContent=String(t),wD(()=>{t--,t>=1?(L("pnum").textContent=String(t),xse()):(U3(),kse())},Ht?1e3:760)}function kse(){Xr("target"),L("pinstr").textContent="",L("psquare").classList.remove("pulse"),L("pnum").textContent=Kp==="A"?_l(0):"",AD();const e=Date.now();Kp==="A"&&wD(()=>{const t=Date.now()-e;t<qs&&(L("pnum").textContent=_l(t))},40),q3(Lse,qs)}function Lse(){Ys(),Xr("wait"),Kp==="A"&&(L("pnum").textContent=_l(qs)),Cse(),q3(()=>{L("pnum").textContent="",Xr("ready")},600)}function n8(){if(Vr==="ready")Xr("running"),L("pnum").textContent="",AD(),t8=Date.now();else if(Vr==="running")Xr("result"),Q3(Date.now()-t8);else return!1;return!0}function Ese(e,t){const n=L("prows");ae(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function Sse(e,t,n,o){const r=L("prows");ae(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${_l(qs)} s · toi ${_l(n)} s · écart ${i}${_l(Math.abs(o))} s${a}`,r.append(s,c)}function Q3(e){Ys();const t=e-qs,n=Math.abs(t)/qs;let o,r="";if(ya>0){const i=Math.abs(t);i<=ya*.2?(o="Parfait",r="good"):i<=ya*.4?(o="Excellent",r="good"):i<=ya*.7?o="Bien":i<=ya?o="Presque":o="Loin"}else n<=.04*P0?(o="Parfait",r="good"):n<=.08*P0?(o="Excellent",r="good"):n<=.15*P0?o="Bien":n<=.25*P0?o="Presque":o="Loin";Cs++;const s=o!=="Loin";if(K.signaler(s?"manche-gagnee":"manche-ratee"),s&&kt.mesurer("parfait",Math.abs(t)),s?(y1++,Ec({scoreEl:L("pHudRounds"),scoreValue:Cs,host:L("pHud"),combo:Ht?0:y1,anchor:L("psquare"),perfect:o==="Parfait",tone:"good"})):(y1=0,mu--,Lc(L("pHud"))),Ht&&yc.push(s),O3(),Ht){const i=ya*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));Ese(s,a)}else Sse(o,r,e,t);if(L("pstage").classList.remove("show"),L("presult").classList.add("show"),L("pinstr").textContent="",Ht){q3(()=>{Ls(yc)?CD():N3()},Fs);return}L("pnextBtn").textContent=mu<=0?"Voir le score":"Suivant"}function CD(){Ys(),_3(),Ht||L("presult").classList.remove("show");const e=Ht&&Eu(yc);Cc("pOver",e),Ht?(K.report(e),L("pOverScore").textContent=`${yc.filter(Boolean).length} / ${sa}`):L("pOverScore").textContent=`${Cs} instants saisis`,L("pOver").classList.add("show")}function Pse(){Ys(),Xr("idle"),mu=3,Cs=0,yc=[],O3(),L("pHud").style.display="none",L("pOver").classList.remove("show"),L("pstart").style.display="",L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pnum").textContent="",L("pinstr").textContent="",L("psquare").classList.remove("pulse")}function Tse(){Ys(),xD(),Xr("idle"),L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pOver").classList.remove("show"),L("pHud").style.display="none",L("pstart").style.display="",L("pnum").textContent="",L("pinstr").textContent="",L("parfait").classList.remove("pdefi")}function Ex(){Ht=K.active,yc=[],mu=Ht?Nt:3,Cs=0,y1=0,Lx=on(Mse),L("parfait").classList.toggle("pdefi",Ht),O3(),N3()}let o8=!1;function Dse(){o8||(o8=!0,L("pgoBtn").addEventListener("click",Ex),L("pnextBtn").addEventListener("click",()=>{mu<=0?CD():N3()}),Sc("pOverAgain",()=>{L("pOver").classList.remove("show"),Ex()}),mr("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||n8()&&e.preventDefault()}),Ar(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Vr!=="ready"&&Vr!=="running"?!1:(e.preventDefault(),n8(),!0),{section:"parfait",allowWhileTyping:!0}),tv(()=>{Vr!=="idle"&&Ys()}))}function Rse(){!Ht||Vr==="idle"||Vr==="result"||(Ys(),Xr("result"),Q3(qs*3))}function Bse(){!Ht||Vr==="idle"||Vr==="result"||(Ys(),Xr("result"),Q3(qs))}const Fse={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:Pse,stop:Tse,begin:Ex,passer:Rse,reussir:Bse},$se=.995,Sx=e=>parseFloat(e)||0;function em(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){em(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&em(n,t))}return t}function Ise(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Sx(t.borderTopWidth),{bas:o}=em(e,{haut:1/0,bas:n});return o>n?o-n+Sx(t.paddingBottom):0}function _se(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Sx(getComputedStyle(n).paddingBottom):0)}function qse(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=em(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Use(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=_se(e),o=Ise(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=$se)return;const s=Math.round(qse(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let r8=!1;function Ose(){if(r8)return;r8=!0;const e=lo(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Use(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||pee(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const On={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},pa=1/240,s8=.25,Nse=12;class kD{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=On.longueur*o/On.segments;this.reprendre(Array.from({length:On.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>s8&&(this.t=t-s8);this.t+pa<=t;)this.t+=pa,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=On.segments,i=On.longueur*n/s,a=Math.max(0,1-On.air*pa),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?On.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*pa*pa,f.y+=h+On.poids*n*pa*pa}for(let l=0;l<Nse;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const ni=e=>Math.round(e*100)/100;function LD(e){if(e.length<2)return"";const t=e;let n=`M${ni(t[0].x)} ${ni(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${ni(t[r].x)} ${ni(t[r].y)} ${ni(s.x)} ${ni(s.y)}`}const o=t[t.length-1];return`${n}L${ni(o.x)} ${ni(o.y)}`}function Qse(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=On.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(LD(t))),e.beginPath(),e.arc(r.x,r.y,On.epais*On.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const gl={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},x1={tenu:0,souplesse:.5,suit:1.4},T0=[12,18.5],jse=12-2.6,Mo={trait:1,tranche:.7,ecrit:.6},tm=new WeakSet,Px=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return tm.add(n),n},_h=([e,t])=>[24-e,t],j3=e=>{const t=[_h(e[0]),_h(e[1]),_h(e[2]),_h(e[3])];return tm.has(e)&&tm.add(t),t},Gse=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],i8=[Gse,Px([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Px([12,20.8],[12,16.2])],a8=[Px([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],nm=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],c8=[j3(nm[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],zse=[[12,20.8],[12,22.4]],Vse=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],ED=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Jse=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},SD=e=>e*e*(3-2*e),l8=e=>Math.max(0,Math.min(1,e));function qg(e,t){const n=[];for(const o of e){const r=tm.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(ED(o,s/r))}return t&&n.pop(),n}function PD(e){const t=l8(Math.abs(e-T0[0])/jse);return SD(l8((t-x1.tenu)/(1-x1.tenu)))**x1.souplesse}function TD([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-T0[0],s=t-T0[1],i=Math.cos(o),a=Math.sin(o);return[T0[0]+r*i-s*a,T0[1]+r*a+s*i]}const Ug=(e,t)=>TD(e,t*PD(e[0]));function Wse(){const e=nm[0],t=e[3],n=Jse(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+gl.descente];return[r,[r[0],r[1]+gl.galbeCol],[t[0]+n[0]/o*gl.galbeEcrit,t[1]+n[1]/o*gl.galbeEcrit],t]}const DD=Wse(),Hse=j3(DD);function u8(e,t){const n=t*PD(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(TD(ED(e,s),n*s**x1.suit))}return o}function RD(e,t){const n=(c,l,f=!1)=>({pts:qg(c,f).map(d=>Ug(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:qg(c.map(j3),f).map(d=>Ug(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:qg([c],!1).map(f=>Ug(f,-t)),k:l,ferme:!1}),s=[n(i8,Mo.trait,!0),o(i8,Mo.trait,!0),...a8.map(c=>n([c],Mo.tranche)),...a8.map(c=>o([c],Mo.tranche)),...nm.slice(1).map(c=>n([c],Mo.ecrit)),...c8.slice(1).map(c=>r(c,Mo.ecrit))],i=u8(DD,e),a=u8(Hse,-t);return{pages:s,ecrits:[n([nm[0]],Mo.ecrit),r(c8[0],Mo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function BD(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*SD(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const f8=e=>Math.round(e*1e3)/1e3;function ms(e,t=!1){return"M"+e.map(n=>`${f8(n[0])} ${f8(n[1])}`).join("L")+(t?"Z":"")}const cs={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},d8=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],h8=1.5*24/cs.taille,p8=[12,22.4],Yse=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Xse=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function m8(e,t=!1){const n={dy:0,aile:0,reflets:d8.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/cs.soufflePeriode)*Xse(0,.8,e);n.dy=-3*o,n.aile=cs.pages*o;const r=e-cs.premierReflet;if(r>=0){const s=r%cs.periode;d8.forEach((i,a)=>{const c=(s-a*cs.refletEcart)/cs.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Yse(c)*(i.a-i.de),long:cs.refletLong*i.l})})}return n}let Tx=!1,g8=0,qh=!1;const Uh=new kD;let v1=null;function Kse(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/cs.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Zse(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let y8=0;function Zse(e,t){if(t===y8)return;y8=t;const n=RD(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",ms(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",ms(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",ms(BD(i,h8,h8*Mo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",ms(n.gomme,!0))}function eie(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:p8[0]+a.x*o,y:p8[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",LD(r)),s?.setAttribute("stroke-width",String(On.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(On.epais*On.noeud*o))}function tie(e){v1=e}function nie(e,t){if(e&&!Tx&&(g8=t,qh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,v1&&!qh?Uh.reprendre(v1,{x:0,y:0},0):Uh.pendre({x:0,y:0},0),v1=null),Tx=e,!e)return;const n=(t-g8)/1e3;Kse(m8(n,qh)),qh||Uh.avancer(n,o=>({x:0,y:m8(o).dy})),eie(Uh.points())}function oie(){Tx=!1}const hr={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},FD="http://www.w3.org/2000/svg",rie="retour",a0="RETOUR",bc=11,b8=1.3,sie=.2*11,iie=[3.7,13,22.1,32.1,42.5,52.5],aie=56.2,$D=e=>e*e*(3-2*e),x8=e=>1-(1-e)**3,yl=e=>Math.max(0,Math.min(1,e)),Dx=e=>e*Math.PI/180;function cie(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function lie(){return Math.min(hr.largeur,hr.largeur*(1-Math.cos(Dx(hr.ouverture))))}function v8(e,t){const n=hr,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=bc+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*lie(),vy:a+n.fuiteY*n.hauteur}}function uie(e,t){const n=hr,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:bc};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:bc};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function fie(e,t,n,o){const r=hr;if(o<0)return{x:e.lettres[t],y:bc,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=yl((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-$D(yl((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function D0(e){return{angle:hr.ouverture,lettres:e.lettres.map(t=>({x:t,y:bc,sx:1,sy:1,opacite:1,dedans:!1}))}}function ID(e){return Math.max(...e.map((t,n)=>n*hr.decalage+t.duree))}function die(e){const t=hr;return ID(e)+t.fermeture*1.9+t.tenue+t.reouverture}function hie(e,t,n){const o=hr,r=ID(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return D0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>fie(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:bc,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-yl((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*yl((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=yl((n-a)/o.reouverture);return{angle:o.ouverture*x8(l),lettres:e.lettres.map(f=>({x:f,y:bc-o.revient*(1-x8(l)),sx:1,sy:1,opacite:$D(yl(l*1.4-.25)),dedans:!1}))}}function Qo(e,t){const n=document.createElementNS(FD,e);return n.setAttribute("class",t),n}function oi(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const pie=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function mie(e){const t=hr;ae(e),e.setAttribute("aria-label",rie);const n=document.createElementNS(FD,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Qo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Qo("rect","");o.append(s);const i=Qo("rect","porte-embrasure"),a=Qo("g","porte-lettres"),c=Qo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...a0].map(S=>{const T=Qo("text","porte-lettre");return T.textContent=S,T}),f=Qo("path","porte-trait"),d=Qo("path","porte-trait"),h=Qo("circle","porte-poignee"),p=Qo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=iie,g=aie;function y(){const S=Qo("text","porte-lettre porte-mesure");n.append(S);const T=B=>(S.textContent=B,S.getComputedTextLength?.()??0),P=T(a0);if(P>0){const B=Number.parseFloat(getComputedStyle(S).letterSpacing),F=Number.isFinite(B)?B:sie;g=P-F,m=[...a0].map((I,$)=>T(a0.slice(0,$))+(T(a0[$])-F)/2)}S.remove()}let b=v8(g,m),M=[],x=0;function A(){b=v8(g,m),M=b.lettres.map((P,B)=>uie(b,B)),x=die(M);const S=t.perspective*t.largeur*Math.sin(Dx(t.ouverture)),T=b.yB+S+t.trait;oi(n,{viewBox:`0 0 ${b.large} ${T}`,width:b.large*b8,height:T*b8})}function w(S){const{x0:T,xR:P,yT:B,yB:F}=b,I=Dx(S.angle),$=P-t.largeur*Math.cos(I),R=t.perspective*t.largeur*Math.sin(I),U=Math.max(0,Math.min($,P)-T);oi(i,{x:T,y:B,width:U,height:t.hauteur}),oi(s,{x:T-30,y:B-3,width:U+30,height:t.hauteur+6}),oi(d,{d:`M${P} ${B}L${P} ${F}L${$} ${F+R}L${$} ${B-R}Z`}),oi(f,{d:cie(T,P,$,B,F)});const O=Math.abs(P-$)/t.largeur,J=.2,W=$+(P-$)*J,Y=B-R*(1-J),ee=Y+(F+R*(1-J)-Y)*t.poigneeY,le=O>=.2;oi(h,{cx:W,cy:ee,r:t.poigneeEpais*.75,opacity:le?1:0}),oi(p,{x1:W,y1:ee,x2:W+(Math.sign(P-$)||1)*t.poignee*O,y2:ee,"stroke-width":t.poigneeEpais,opacity:le?1:0}),l.forEach((G,N)=>{const X=S.lettres[N],te=X.dedans?c:a;G.parentNode!==te&&te.append(G),oi(G,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let C=0,E=!1;const k=ia({step(){C+=1},draw(){const S=C*1e3/uo-t.premier,T=S<0?-1:S%t.periode,P=T<0||T>=x;P&&E||(E=P,w(P?D0(b):hie(b,M,T)))}});return A(),w(D0(b)),{demarrer(){y(),A(),w(D0(b)),C=0,E=!0,!pie()&&!k.running&&k.start()},arreter(){k.stop(),w(D0(b))}}}const om="http://www.w3.org/2000/svg",Zf=" ",ks={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},gie={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},R0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let Ni=!1,ed=null,gu="pixele",ui=null,_a="",G3=null,_D=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function c0(e,t,n){const o=document.createElementNS(om,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const zn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),oa=(e,t,n)=>`${zn(e)} ${e>1?n:t}`;function rm(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const yie=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function bie(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const xie=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function vie(){const e=ue("div","carnet-vol"),t={duree:F0(O7),score:F0("zephyr"),distance:F0(U7)},n=kt.dernierVol;for(const[o,r]of yie){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?bie(a,s):o==="distance"?a.append(zn(s),ue("small","","m")):a.textContent=zn(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=ue("div",l?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?xie(c):o==="distance"?`${zn(c)} m`:zn(c);f.append(d,ue("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${Zf}: ${p}`)),i.append(f)}e.append(i)}return e}function Mie(){const{n:e,nuls:t}=kt.vols;if(e===0)return null;const n=`sur${Zf}${zn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${zn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function qD(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&_a&&(_a="",sm()),z3(e),L("carnetFermer").focus({preventScroll:!0})}),o}function UD(){const e=new Map(Tr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:kt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function wie(e){if(e==="pixele"){const t=UD().titres.length;return["films",t>0?oa(t,"titre","titres"):"titres"]}if(e==="carte"){const t=kt.reconnus("carte").length;return["pays",t>0?oa(t,"pays","pays"):"pays"]}return null}const Aie=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Cie(){const e=ue("div","carnet-liste");for(const t of Ol){const n=kt.niveaux(t),o=ue("div",t===gu?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",$b[t]);r.type="button",r.setAttribute("aria-pressed",String(t===gu));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${$b[t]}, ${oa(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=wie(t);a&&i.append(qD(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(ue("i",Aie(l)));o.append(i,c),o.addEventListener("click",()=>Eie(t)),e.append(o)}return e}function kie(e,t){const{haut:n,rayon:o,bord:r}=R0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*R0.pas],c=document.createElementNS(om,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(c0("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(c0("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/R0.grains-.1}`}));else{const m=l.gagnes>0;c.append(c0("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(c0("circle","carnet-coeur",{cx:d,cy:h,r:R0.coeur}))}const p=c0("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function OD(){const e=D("carnetMontee");e&&(ae(e),e.append(kie(kt.niveaux(gu),e.clientWidth||R0.largeur)))}const l0=e=>`moy. ${zn(e/1e3,1)}${Zf}s`,Lie={pixele:l0,memoire:l0,carte:l0,compte:l0,pansophie:l0,code:e=>`${zn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Zf}${zn(e/1e3,2)}${Zf}s`};function ND(){const e=L("carnetDetail");ae(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of kt.niveaux(gu)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",oa(o.joues,"joué","joués")),ue("span","",oa(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",Lie[gu](o.moyenne)))),n.append(r)}e.append(t,n),OD()}function Eie(e){gu=e;for(const t of lo(".carnet-jeu",L(ks.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}ND()}function Sie(){const e=L(ks.stats);ae(e);const t=ue("div","carnet-sous-vol"),n=Mie();n&&t.append(n),t.append(qD("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(vie(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(Cie(),s),e.append(o,r),ND()}function Pie(){const e=L(ks.films);ae(e);const{titres:t,annees:n}=UD();if(t.length===0){rm(e,"Aucun titre",` reconnu sur ${zn(Tr.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}rm(e,oa(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${zn(Tr.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Tie(e){const t=CT(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(om,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(om,"path");return c.setAttribute("d",t.d),a.append(c),a}function sm(){const e=L(ks.pays);ae(e);const t=new Set(kt.reconnus("carte")),n=ui?ui.filter(i=>t.has(i.fr)).length:t.size,o=ui?` sur ${zn(ui.length)}`:"",r=n>0?rm(e,oa(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):rm(e,"Aucun pays",` reconnu${o}`);if(_a&&t.has(_a)&&r.append(` · ${_a}`),!ui)return;const s=ue("div","carnet-pays carnet-corps");for(const i of ui){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Tie(i)),a.addEventListener("click",()=>{_a=i.fr;const c=e.scrollTop;sm(),e.scrollTop=c}),s.append(a)}e.append(s)}function Die(){const e=L(ks.jour);ae(e);const t=ue("div","carnet-jour"),n=Pi.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${zn(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${oa(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{im(),Pi.armer(),_D()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function z3(e,t=!0){const n=ks[e??"stats"],o=ks[ed??"stats"],r=L(n);if(!(n===o&&r.classList.contains("ouverte"))){L("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(ks)){const i=L(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,ed=e,L("carnetTitre").textContent=gie[e??"stats"]}}function M8(){const e=ed;e&&(z3(null),L(ks.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Rie(){return Ni}function V3(e){nie(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Bie(){const e=D("carnet");Ni||!e||(Ni=!0,_a="",Sie(),Pie(),sm(),Die(),ui||AT().then(t=>{ui=t,Ni&&sm()},()=>{}),z3(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),G3?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function im(e=!1){if(!Ni)return;Ni=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),G3?.arreter(),oie(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Fie(e){_D=e;const t=L("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Bie()}),G3=mie(L("carnetFermer")),L("carnetFermer").addEventListener("click",()=>{ed?M8():im(!0)}),window.addEventListener("resize",()=>{Ni&&OD()}),Ar(n=>!Ni||n.key!=="Escape"?!1:(ed?M8():im(!0),!0),{section:"home",priority:1})}const Oh={fenetre:450,appui:120,lent:400};function w8(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class $ie{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Oh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Oh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Oh.fenetre&&r.t<=t-Oh.appui);return o.length?w8(o):n.length?w8(n):null}}const M1=3e3,QD=1.2,Rx=60,ri=20,ls=.75,td=42*ls,jD=23*ls;function Iie(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const _ie=(()=>{const e=Iie(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<M1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=td/ls;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*ls});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*ls});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*ls});else{const c=(25+e()*33)*ls,l=(9+e()*9)*ls;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function qie(e,t){return((e.x-t)%M1+M1)%M1-Rx}function GD(e,t){const n=[];for(const o of _ie){const r=qie(o,e);r<-Rx||r>t+Rx||n.push({...o,x:r})}return n}function A8(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function C8(e,t,n,o){for(const r of GD(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+jD;e.fillStyle=nt;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+td,i+c*a),e.lineTo(s+td/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=H,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")A8(e,s-r.s/2,i-r.s/2,r.s,r.s,4*ls);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&A8(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const jc=.5;class Uie{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*ri)*jc),l=Math.ceil((n+2*ri)*jc);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(jc,0,0,jc,ri*jc,ri*jc),a.globalAlpha=1,a.clearRect(-ri,-ri,t+2*ri,n+2*ri),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),C8(a,n,t,o)):C8(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const je=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},yu=e=>1-(1-Math.max(0,Math.min(1,e)))**3,bu=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Oie=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function zD(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const Po={descente:56,remontee:38,pose:40},nh=(()=>{let e=0;const t={};for(const n of Object.keys(Po))t[n]=e,e+=Po[n];return t.fin=e,t})(),Nie=nh.fin,k8=440,L8=22,Qie=.82;function VD(e,t){const n=nh,o=-t*Qie;if(e<n.remontee){const r=e/Po.descente;return k8+(o-k8)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/Po.remontee;return o+(L8-o)*bu(r)}if(e<n.fin){const r=(e-n.pose)/Po.pose;return L8*(1-bu(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function jie(e,t){const n=zD(),o=nh;if(n.saut=VD(e,t),e<o.remontee){const r=e/Po.descente,s=je((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/Po.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*je(r),n.sy=.96+.04*je(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/Po.pose,s=1-je(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Gie(e,t){const n=nh,o=[],r=VD(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?je(e/Po.descente*1.6):1-je((e-n.remontee)/Po.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(Po.remontee+Po.pose);o.push([0,1/(1+Math.max(0,r)/70),je((s-.4)/.6)])}return o}const Gc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function zie(e){const t=(e%400+400)%400;let n=0;for(;n+1<Gc.length&&Gc[n+1][0]<=t;)n++;const o=Gc[(n+Gc.length-1)%Gc.length][1],[r,s]=Gc[n],i=je((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function E8(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Bx=170,JD=300,w1=34;function Vie(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(E8(e%197),E8(e%431-14)),peur:0,regard:zie(e),rieur:!1};if(t&&e>=Bx){const r=(e-Bx)%JD;if(r<10){const s=je(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<w1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<w1+10){const s=Math.sin(Math.PI*(r-w1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const _n={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},J3=Math.PI/2;function Jie(e){return-J3*Oie((e-_n.rotation)/_n.rotationDuree)}const Wie=!1;function WD(e,t){return 0}function Hie(e){const t=(n,o)=>({k:yu(n/_n.flecheTrace),alpha:1-je((n-o)/14)});if(e>=_n.fleche&&e<_n.flecheFin+14)return t(e-_n.fleche,_n.flecheFin-_n.fleche);if(e>=_n.rappel){const n=(e-_n.rappel)%_n.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function HD(e){return e===270||e===-90?1:-1}const ba={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function YD(e,t=Math.random){const n=()=>({tours:Math.min(ba.toursMax,Math.floor(t()*(ba.toursMax+1)))+.25,duree:Math.round(ba.dureeMin+t()*(ba.dureeMax-ba.dureeMin))});return{oiseau:{...n(),tours:ba.oiseau},lettres:Array.from({length:e},n)}}function Yie(e){return 1-(1-Math.max(0,Math.min(1,e)))**ba.freinage}function XD(e,t,n=.25){return t*n*4*J3*(1-Yie(e))}const KD={ecart:5};function Xie(e){return Math.max(0,...e.lettres.map((t,n)=>n*KD.ecart+t.duree))}function Kie(e,t,n,o){return XD((t-e*KD.ecart)/o.duree,n,o.tours)}const Fx=34;function Zie(e,t,n){return(e+t*J3)*(1-bu(n/Fx))}const eae=34;function tae(e,t,n){if(!(n||!(t>=0&&t<eae))){if(t<7){const o=yu(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const am=60;function nae(e){return e===null||e<=0?1:1-2*je((e-10)/35)}function W3(e,t){return t.h>0?e.h/t.h:1}function oae(e,t,n,o){const r=W3(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of GD(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+td):d.x;f.push({t:"gate",x:i(p),w:td/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+jD)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function rae(e,t){return QD/W3(e,t)}function sae(e,t,n){const o=W3(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function iae(e){return bu(e/am)}function aae(e){return je((e-am*.4)/(am*.6))}const Ft={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function ZD(){const e=Ft.touche-Ft.entre,t=Ft.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Ft.entre,plane:Ft.entre+e*.38,freine:Ft.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const eR=(22.4-12)/24,go=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function Og(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function Nh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function S8(e){const t=Ft.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Ft.ecart+n:e.oiseau.gauche-Ft.ecart-n,a={x:e.cible.x+8*Ft.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function cae(e){return[[e.entre,Ft.battements],[e.plane-.06,Ft.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function lae(e){return[[e.entre,Ft.ailes],[e.plane-.06,Ft.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Ft.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function uae(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const zc=1/240;class fae{constructor(t){this.scene=t}horaire=ZD();signature="";phases=[];parcours=[];longueurs=[];ficelle=new kD;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+eR*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=cae(n),r=Math.ceil((n.fin-n.entre)/zc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*zc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*go(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*zc,a+=2*Math.PI*Og(o,g)*zc}const l=i[Math.round((n.touche-n.entre)/zc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=S8(this.scene),d=[0];let h=Nh(f,0);for(let m=1;m<=400;m++){const g=Nh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/zc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=S8(o),i=Ft.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=Nh(r,c);const d=Nh(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=Og(lae(n),t);t>n.freine+.08&&t<n.touche&&(p=Ft.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=Og(uae(n),t)+p*Math.sin(h);const g=i*26*go(n.touche-.02,n.touche+.06,t)*(1-go(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*go(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-go(n.freine-.1,n.freine+.1,t)),b+=-13*go(n.freine-.06,n.freine+.2,t)*(1-go(n.touche-.1,n.touche,t));const w=go(n.plane-.05,n.plane+.15,t)*(1-go(n.freine-.15,n.freine,t))*go(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;l+=Ft.balance*Math.sin(C)*w,b+=7*Math.cos(C)*w,y+=5*Math.cos(C)*w,m-=5*Math.cos(C)*w}else{const A=(k,S)=>t>=k?S*Math.exp(-(t-k)/.08)*Math.cos((t-k)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const C=(k,S,T)=>t>=k?S*Math.exp(-(t-k)/.28)*Math.sin((t-k)*T):0;if(b=C(n.touche,-11*i,13)+C(n.reTouche,Ft.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const k=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*k*k*(3-2*k),f=o.cible.y-9*i*4*k*(1-k)}else l=o.cible.x,f=o.cible.y;const E=go(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=go(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:l,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let P8=null;function dae(){return typeof Path2D>"u"?null:(P8??=Vse.map(e=>new Path2D(e)),P8)}let Vc=null;function hae(e){return Vc??=document.createElement("canvas"),(Vc.width!==e.width||Vc.height!==e.height)&&(Vc.width=e.width,Vc.height=e.height),Vc.getContext("2d")}function pae(e,t,n,o,r){const s=dae();if(!s||t.fini)return;const i=hae(e.canvas);if(!i)return;const a=n/24,c=o/a,l=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+eR*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),l(i);const M=RD(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(ms(A.pts,A.ferme)));i.lineWidth=c*Mo.tranche,i.stroke(new Path2D(ms(zse))),i.globalCompositeOperation="destination-out";const x=new Path2D(ms(M.gomme,!0));i.lineWidth=c+2*gl.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),l(e),e.lineWidth=c*Mo.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(ms(A.pts)));for(const A of M.bords)e.fill(new Path2D(ms(BD(A,c,c*Mo.ecrit),!0)));e.translate(0,gl.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const Co={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},mae='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',gae=44,tR=30,nR=34,oR=9;(Co.texte.length-1)*oR+tR+nR;function yae(e,t){return`${e.poids} ${t}px ${mae}`}function rR(e,t,n){e.font=yae(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function T8(e,t,n,o,r){const s=rR(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function D8(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=rR(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*oR,p=Math.max(0,Math.min(1,h/gae)),m=Math.max(0,Math.min(1,(h-tR)/nR)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=l,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=H,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=H,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(l+y/2,n-A),e.rotate(b),e.translate(-(l+y/2),-(n-A))}x(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const gs=3,nd=20,R8=nd+nh.remontee,xu=nd+Nie,Ng=ZD().fin*60,sR=xu-30,bae=12,xae=72,iR=60,vae=40,Mae=90,Ve={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Qi=null,Kr=null,$x=null,aR=0,ce=0,Me="repos",Fe=!1,cm=0;const Ot=1/0;let vu=Ot,Mu=Ot,wr=Ot,rf=-1,lm=0,cR=Math.random,Ya=YD([...Co.texte].length,cR),od=0,um=0,Qg=null,pr=Ot,S2=Ot,oh=Ot,rh=Ot,fm=Ot,P2=!1,dm=null,Zn=null,ji=null,To=null,tr={x:0,y:0},rd=!1,sd=!1,to=null,sf=!1,Do=!1,H3=Ot,T2=0,A1=1,Ix=0,af=null,id=!1,Gi=null,ad=!1;function Us(){return typeof matchMedia=="function"&&matchMedia(gd).matches}function wae(){if(!Do)return null;if(Gi)return Gi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Aae=56;function Rn(){const e=Kr?.width??0,t=Kr?.height??0,n=t>e,o=t/2,r=wae();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Aae:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function lR(e){return e.h/2-11*gs-(e.port?56:22)}function uR(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Kr||!t)return null;const n=Kr.ctx,o=Co.taille*e.titreEch,r=T8(n,e.cx,Co,o,0),s=T8(n,e.cx,Co,o,[...Co.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*gs;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function B8(e,t){if(!Fe&&e<nd)return null;let n=t.cx,o=t.cy,r=gs,s;Fe?s=zD():e<xu?s=jie(e-nd,lR(t)):s=Vie(e-xu,Me==="repos"),n+=s.dx,Fe||tae(s,e-vu,Us());let i=0;if(e>=Mu&&e<wr){const h=e-Mu;i=WD();const p=(h-_n.rotation)/_n.rotationDuree;!Fe&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-wr;if(a>=0&&!Fe&&Wie){i=Zie(lm,rf,a);const h=Math.abs(lm+rf*(Math.PI/2));if(h>.1&&a<Fx){const p=a/Fx;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-je(p*1.4)))}}else if(a>=0&&!Fe&&a<Ya.oiseau.duree){const h=a/Ya.oiseau.duree;i=XD(h,rf,Ya.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*je((h-.75)/.25))}Me==="calibre"&&e>=pr&&(n+=tr.x,o+=tr.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(tr.x,tr.y)/12)));const c=e-oh;!Fe&&c>=0&&c<iR&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-rh;if(f>=0&&Zn)if(f<Ve.elan){const h=je(f/Ve.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ve.elan)/(Ve.pose-Ve.elan)),p=bu(h);n=Zn.de.x+(Zn.vers.x-Zn.de.x)*p,o=Zn.de.y+(Zn.vers.y-Zn.de.y)*p,r=gs+(1-gs)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-je(h*2)}let d=o+s.dy*(r/gs)-s.saut*(r/gs)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function Cae(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=H,Lm(e,t.o.queue),e.fill(),t.o.rieur?u$(e):bd(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function kae(e,t,n){if(t.ombre<=0)return;const o=ce-nd;if(!Fe&&o>=0&&ce<xu){for(const[i,a,c]of Gie(o,lR(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/gs),3.6*s*(t.s/gs),0,0,7),e.fill(),e.restore()}function Lae(){const e=[],t=Math.min(vu,ce);for(let n=xu+Bx+w1;n<t;n+=JD)e.push([n,.45]);return Us()||e.push([vu+24,.35]),e}function Eae(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Lae()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=nt;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*yu(i)*(.6+l*.3)),n-2-6*yu(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function Sae(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function Pae(e,t){if(ce<Mu)return;const n=(1-od)*(1-Math.min(1,Math.max(0,ce-wr)/10));if(n<=0)return;const o=ce-Mu,r=Fe?-Math.PI/2:Jie(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=H,e.lineWidth=1,e.lineCap="round";const a=Fe?1:Math.min(1,o/_n.trace);if(e.setLineDash([a*640,9999]),Sae(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Fe?1:je((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=wr)return;const c=Fe?{k:1,alpha:1}:Hie(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=H,e.fillStyle=H,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*je((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function Tae(e,t){if(Me==="calibre"&&ce>=pr){const r=ce-pr;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=H,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*yu(a),0,7),e.stroke(),e.restore()}return}const o=ce-oh;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-je(r),e.strokeStyle=H,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*yu(r),0,7),e.stroke(),e.restore()}}function Dae(e,t){const n=Zn?.cadre;if(!n)return;const o=je(t/.5),r=je((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=H,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let bl=0,F8=-1;function fR(e){Math.abs(e-F8)<.004||(F8=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function $8(e,t,n){bl=1-(1-bl)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function Y3(){if(!Kr)return;const e=Kr.ctx,t=Rn();e.clearRect(0,0,t.w,t.h),bl=0;const n=ce-rh;let o=n>=0?1-je((n-Ve.voile[0])/(Ve.voile[1]-Ve.voile[0])):1;if(Do){o=Math.min(o,1-je((ce-S2)/Mae));const i=1-je((ce-H3)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,bl=1-(1-bl)*(1-i*o),e.fillStyle=He,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&$8(e,t,o),$x?.cacher()}else{const i=Fe?1:je(ce/50);id=t.port&&Us(),$x?.dessiner(t.w,t.h,T2,i*.85,o,id?"couche":"droit"),o>0&&$8(e,t,o)}n>=0&&!Do&&Dae(e,(n-Ve.cadre[0])/(Ve.cadre[1]-Ve.cadre[0]));const r=to&&n<0?to.etat(ce/60):null;if(Fe||ce>=R8){const i=Co.taille*t.titreEch;if(n<Ve.titre[0]||!Zn?.titre)n<Ve.titre[0]&&D8(e,t.cx,t.titreY,Co,i,Fe?1/0:ce-R8,sf?0:1,Rae());else{const a=bu((n-Ve.titre[0])/(Ve.titre[1]-Ve.titre[0])),c=Zn.titre,l={...Co,esp:Co.esp+(c.esp-Co.esp)*a};D8(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,sf?0:1-je((a-.7)/.3))}}const s=B8(ce,t);if(s&&rd===!1){if(kae(e,s,t),n<0&&Eae(e,s),Pae(e,t),Tae(e,t),n>=Ve.elan&&n<Ve.pose+12){e.save(),e.fillStyle=nt;for(let i=1;i<=5;i++){const a=B8(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-je((n-Ve.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Cae(e,s)}r&&to&&!r.fini&&!sf&&(Qse(e,to.ficelle.points(),to.scene.taille/48,H),pae(e,r,to.scene.taille,1.5,H)),fR(bl)}function Rae(){const e=ce-wr;if(!(Fe||!(e>=0)||e>Xie(Ya)))return t=>Kie(t,e,rf,Ya.lettres[t])}let _x="";function dR(e){const t=D("accueilMot");if(!t)return;let n="",o="";Me==="tourne"?n="Tourne ton téléphone":Me==="calibre"&&ce>=pr?(n="Calibre ton téléphone",o="Appuie sur l’écran"):Me==="note"&&(n="C’est noté"),t.classList.toggle("attend",Me==="calibre"&&!Fe&&ce-pr<vae);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===_x)return;_x=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Bae(){if(Rn().port&&Us()){hR();return}pR()}function hR(){Me="tourne",Mu=ce,S2=Ot,wr=Ot,od=um=0,Qg=null,af=null,To?.(),To=P2?XP(e=>{if(Me!=="tourne")return;Qg??=e.roll,af=e.roll-Qg;const t=Math.abs(af);um=Math.max(0,Math.min(1,(t-12)/30))}):null}function pR(){if(!P2||ad){Ox(_8());return}Me="calibre",pr=ce+_8(),S2=pr,ji=new $ie,fm=Ot,To?.(),To=XP((e,t)=>{Me!=="calibre"||!ji||ce<pr||(ji.ajouter(e,t),fm=ce)})}function mR(e){if(!Qi||!Kr||Me==="depart"||Me==="parti")return;const t=!Fe&&Us()&&!e.port;if(t&&!Do){const n=id;id=!1;const o=HD(MR());Qi.ouvrirApercu(n?(r,s)=>Fae(e,o,r,s):void 0),Do=!0,H3=n?-Ot:ce,D("taw")?.classList.add("apercu","entree-titre"),yR()}else!t&&Do&&(D2(),D("taw")?.classList.remove("apercu","entree-titre"),Qi.fermerApercu(),Do=!1)}function I8(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Fae(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=I8("#tawCanvas",s,i),l=I8("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return Gi={t:ce,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:oae(T2,a,f,t),allure:rae(a,f)}}const X3=()=>document.querySelector("#taw .g-cadre"),gR=()=>document.querySelector("#taw .g-bande");function yR(){if(!Gi)return;const e=ce-Gi.t,t=X3(),n=gR();if(e>=am||!t){D2();return}const{canevas:o,ecran:r,origine:s}=Gi,i=iae(e),a=sae(i,r,o),c=aae(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function D2(){Gi=null,D("taw")?.classList.remove("liaison");const e=X3();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=gR();t&&(t.style.opacity="")}function $ae(e){const t=X3();if(!Gi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Iae(){const e=Math.max(0,ce-Ix);if(Ix=ce,Fe)return;const t=Me==="tourne"&&P2?nae(af):1;A1+=(t-A1)*.3,T2+=QD*A1*e}let qx=!1;function bR(e){const t=qx&&!e.port;qx=e.port,!(!t||!Us())&&(Me==="repos"||Me==="demande"||Me==="tourne")&&xR()}function xR(){lm=Me==="tourne"?WD():0,wr=ce,rf=HD(MR()),Ya=YD([...Co.texte].length,cR)}function _8(){return wr===Ot?0:Math.max(0,wr+Ya.oiseau.duree+bae-ce)}function vR(e){sf=Us()&&!e.port&&Me!=="repos"&&Me!=="demande"}function Ux(){Iae(),bR(Rn()),mR(Rn()),yR(),sd&&Me==="repos"&&ce>=sR&&hm();const e=Rn();if(Me==="demande")dm!==null&&(Fe||Us()||ce-vu>=24)&&Bae();else if(Me==="tourne")od+=(um-od)*.3,e.port||(wr===Ot&&xR(),To?.(),To=null,pR());else if(Me==="calibre"&&ji){if(e.port&&Us()){hR();return}const t=ji.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};tr={x:tr.x+(n.x-tr.x)*.3,y:tr.y+(n.y-tr.y)*.3},ce-pr>xae&&fm===Ot&&(To?.(),To=null,Ox())}else if(Me==="note")ce-oh>=(Fe?20:iR)&&Ox();else if(Me==="depart"){const t=ce-rh,n=D("taw");Do&&t>=Ve.voile[0]&&n?.classList.remove("apercu"),t>=Ve.titreReel&&n?.classList.remove("entree-titre"),t>=Ve.bande&&n?.classList.remove("entree-bande"),t>=Ve.pose&&!rd&&(rd=!0,Do?Kt.finApercu({garderTenue:ad}):Kt.envol()),t>=Ve.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ve.fin&&wR()}}function MR(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function _ae(){if(Me!=="calibre"||!ji||ce<pr)return;const e=ji.reference(performance.now());e&&IY(e),ad=!0,To?.(),To=null,Me="note",oh=ce,tr={x:0,y:0}}function Ox(e=0){if(!Qi)return;if(Me="depart",rh=ce+e,Do){Kt.choisirDepart(Ve.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Zn=$ae(q8);return}if(Fe){Qi.ouvrirVol(ad),Kt.envol(),rd=!0,wR();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Qi.ouvrirVol(ad),Zn=q8()}function q8(){const e=Rn(),t=Kt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function wR(){Me="parti",fR(0),D2(),Do=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(cm),To?.(),To=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Qi?.fermerAccueil()}function AR(e){if(Me==="parti"||(ce=Fe?ce+1:(e-aR)/1e3*60,Ux(),Me==="parti"))return;if(vR(Rn()),to&&ce<Ng&&(to.scene=uR(Rn())??to.scene),to?.avancerFicelle(ce/60),to&&ce>=Ng){const n=to.relaisFicelle();n&&tie(n)}Y3(),dR(Rn());const t=D("accueilJouer");t&&(t.disabled=Me!=="repos"),V3(Me==="repos"&&!sd&&(Fe||ce>=Math.max(xu,Ng))),cm=requestAnimationFrame(AR)}function hm(){if(!(Me!=="repos"||Rie())){if(V3(!1),!Fe&&ce<sR){sd=!0,Cp();return}sd=!1,vu=ce,Me="demande",dm=null,Cp().then(e=>{P2=e,dm=e,Fe&&Ux()}),Fe&&Ux()}}function qae(){if(!Kr)return;Kr.measure(),qx=Rn().port,cancelAnimationFrame(cm),Fe=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,aR=performance.now(),ce=0,Me="repos",vu=Mu=wr=pr=S2=oh=rh=Ot,od=um=0,lm=0,sf=!1,fm=Ot,dm=null,Zn=null,ji=null,rd=!1,sd=!1,Do=!1,H3=Ot,D2(),T2=0,A1=1,Ix=0,af=null,id=!1,D("taw")?.classList.remove("apercu"),tr={x:0,y:0},_x="",D("accueilMot")?.classList.remove("on"),Pi.quitter(),im();const e=Fe?null:uR(Rn());to=e?new fae(e):null,V3(Fe),Y3(),cm=requestAnimationFrame(AR)}function Uae(e){Qi=e,$x=new Uie(L("accueilFond")),Kr=ev(L("accueilCanvas"),()=>{Me!=="parti"&&(mR(Rn()),vR(Rn()),bR(Rn()),Y3(),dR(Rn()))}),L("home").addEventListener("click",hm),L("home").addEventListener("pointerdown",_ae),Ar(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(hm(),!0),{section:"home"})}const Oae=new Set(["parfait"]),Nae=8e3;let wu=null,cf=0,yo=null;function CR(){return wu?D(wu.section):null}function kR(){return!!CR()?.querySelector(".g-over.show")}function Qae(){yo?.classList.remove("on")}function jae(){if(cf=0,!wu||kR())return;const e=CR()?.querySelector(".g-cadre");e&&(yo||(yo=document.createElement("button"),yo.type="button",yo.className="link g-passe",yo.textContent="Je passe",yo.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Gae()})),yo.parentElement!==e&&e.appendChild(yo),yo.offsetWidth,yo.classList.add("on"))}function Gae(){const e=wu;!e||kR()||e.passer()}function zae(e){K3(),!Oae.has(e.key)&&(wu=e,cf=setTimeout(jae,Nae))}function K3(){cf&&clearTimeout(cf),cf=0,Qae(),yo?.remove(),wu=null}const pm=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Vae(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=xt.vie[0]+(xt.vie[1]-xt.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=xt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(xt.monte[0]+(xt.monte[1]-xt.monte[0])*a),M=xt.frein,x=xt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*xt.flotte*pm(f*2),C=t/l;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const Jae=xt.effrite+xt.vie[1],Wae={cote:150,haut:140,bas:260};let C1=null;function Nx(){C1?.boucle.stop(),C1?.cv.remove(),C1=null}function Hae(){return T1.map(e=>Uv(e,1))}function Yae(e,t){return xt.effrite*pm(e+(t-.5)*.25)}function Xae(e,t){const n=pm(e/(t*xt.vert));return{vire:n*n*(3-2*n),installe:pm(e/xt.installe)}}const Kae=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Zae(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function ece(e){if(Nx(),Zae())return!1;const t=XE(e,Wae);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let T=0;T<i.length;T++)m.push(a[T]*r+i[T]);const{morceaux:g}=G9(s,r,t.ch,m,{forme:"papier",petite:xt.petit*o,grande:xt.grand*o,long:xt.long},Math.random),y=V9(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const T of g)b=Math.max(b,Math.hypot(T.cx/o-h,(T.cy/o-p)*2));const M=z9(g),x=Hae(),A=g.map((T,P)=>{const B=T.cx/o,F=T.cy/o,I=[0,0,0,0,0,0,0].map(()=>Math.random()),$=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:B,y:F,ox:h,oy:p,h:I},m:T,place:M.places[P]??{x:0,y:0},depart:Yae(Math.hypot(B-h,(F-p)*2)/b,Math.random()),teinte:$,papier:T.pixels.length>=o*o,parti:!1}}),w=Mb(s,r,g,M),C=Mb(s,r,g,M,T=>Kae(A[T]?.teinte??"#16160F"));if(!w||!C)return!1;let E=0;const k=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const T of A){const P=Vae(T.p,E-T.depart);if(!P)continue;const B=xt.vie[0]+(xt.vie[1]-xt.vie[0])*T.p.h[2],{vire:F,installe:I}=Xae(E-T.depart,B),$=T.m,R=$.x1-$.x0+1,U=$.y1-$.y0+1,O=R/o,J=U/o,W=$.x0/o-T.p.x,Y=$.y0/o-T.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(P.x,P.y),n.rotate(P.rot*I),n.scale(1,1-(1-Math.max(.12,Math.abs(P.bascule)))*I),F<1&&(n.globalAlpha=P.alpha*(1-F),n.drawImage(w,T.place.x,T.place.y,R,U,W,Y,O,J)),!(F<=0))if(T.papier){n.globalAlpha=P.alpha*F*(1-F),n.drawImage(C,T.place.x,T.place.y,R,U,W,Y,O,J),n.globalAlpha=P.alpha*F,n.fillStyle=T.teinte;const ee=$.long?2:3,le=$.long?4.5:3,G=O+(ee-O)*F,N=J+(le-J)*F;n.fillRect(-G/2,-N/2,G,N)}else n.globalAlpha=P.alpha*F,n.drawImage(C,T.place.x,T.place.y,R,U,W,Y,O,J)}n.globalAlpha=1},S=ia({step(){E+=1e3/uo;for(const T of A)T.parti||E<T.depart||(T.parti=!0,y.retirer(T.m));return E<Jae?!0:(Nx(),!1)},draw:k});return KE(t,"zconfettis"),k(),C1={boucle:S,cv:t.cv},S.start(),!0}const tce=420,U8=280,nce=50,R2=380,Z3=160,Jc=560,LR=180,ER=Z3+20+R2,jg=ER+LR,fi=Z3+20+R2,Qx=tce,oce=380,Gg=170,u0=1900,SR="rgba(22,22,15,0.08)",PR="var(--slow)",TR="var(--bouclier)",Pc=new Map,jx=new Map;let _o=null,DR=null;function rce(e,t){for(const n of e)Pc.set(n.key,n);DR=t}function Gx(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function e5(){D("defiBanner")?.classList.remove("on")}let gi=null,Au=!1,lf=null,di=null,t5="0%",mm="0%",zx=0;function sce(){Au&&B2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),lf=e.parentElement,!lf))return;di=document.createElement("div"),di.dataset.zspacer="1",di.style.height=`${o.bottom-n.top}px`,di.style.width="100%",di.style.pointerEvents="none",lf.insertBefore(di,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=SR};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),zx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";t5=a(s),mm=a(i),s&&(s.style.height="100%",s.style.background=PR),i&&(i.style.height="100%",i.style.background=TR,i.style.marginLeft="auto"),document.body.append(e,t),gi=e,Au=!0,Kt.holdGauges(!0)}function B2(){if(Au){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",t5],["tawWipeFill",mm]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??lf;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}di?.remove()}D("zTimebar")?.remove(),Kt.holdGauges(!1),gi=null,Au=!1,lf=null,di=null}let wt=null,no=null,B0=null,ql=null;function ice(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(F2(),wt=document.createElement("div"),wt.id="zHud",wt.style.left=`${o.left}px`,wt.style.top=`${o.top}px`,wt.style.width=`${o.width}px`,wt.style.height=`${o.height}px`,no=t.cloneNode(!0),no.removeAttribute("id"),no.removeAttribute("aria-live"),no.style.left=`${r.left+r.width/2-o.left}px`,B0=n.cloneNode(!0),B0.removeAttribute("id"),B0.style.left=`${s.left+s.width/2-o.left}px`,wt.append(no,B0),document.body.appendChild(wt),document.body.classList.add("zhud"),ql=e,e.style.visibility="hidden")}let n5=!1,uf=null;function ace(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function cd(){if(!n5||!wt||!no)return;const e=parseFloat(wt.style.left)||0,t=parseFloat(wt.style.top)||0,n=e+(parseFloat(wt.style.width)||0)/2,o=no.getBoundingClientRect().width,r=mt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?ace():0,a=s+i+o;no.style.left=`${n+a/2-o/2-e}px`,r&&mt.placer(n-a/2+s/2,t)}function cce(){if(o5(),!(!wt||!no)){if(n5=!0,typeof ResizeObserver=="function"){uf=new ResizeObserver(()=>cd()),uf.observe(no);const e=mt.bloc();e&&uf.observe(e)}cd()}}function o5(){uf?.disconnect(),uf=null,n5=!1}function lce(){const e=ql,t=wt;xce(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${Gg}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${Gg}ms ease`,t.style.opacity="0"),ql=null,window.setTimeout(()=>{F2(),e&&(e.style.transition="",e.style.opacity="")},Gg)}function F2(){o5(),D("zHud")?.remove(),document.body.classList.remove("zhud"),ql&&(ql.style.visibility=""),ql=null,wt=null,no=null,B0=null}function r5(){return _o?Pc.get(_o)??null:null}function s5(){const e=r5();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Vx(e){if(!gi||!_o||s5())return;const t=r5();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(gi.style.transition="top .30s cubic-bezier(.42,0,.18,1)",gi.offsetWidth):gi.style.transition="none",gi.style.top=`${r.top}px`)}function Jx(e){if(!wt||!_o||s5())return;const t=r5();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(wt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",wt.offsetWidth):wt.style.transition="none",wt.style.top=`${o.top}px`,cd())}function O8(){Vx(!1),Jx(!1)}function N8(e){return e.filter(t=>t==="plein").length}function Q8(e,t){ae(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function uce(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function fce(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const dce={diamonds(e){if(!no)return;const t=no;if(t.classList.contains("dia")){const n=N8(uce(t));Q8(t,e),N8(e)>n&&fce(t),cd();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),Q8(t,e),t.style.opacity="1",cd()},170)},entame(e){mt.entamer(e)},time(e){const t=gi?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||K.miseGardee)&&mt.acquire(),Tce()}};function hce(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function pce(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function mce(){const e=Kt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Kt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Jc}ms ${s}`,`top ${Jc}ms ${s}`,`font-size ${Jc}ms ${s}`,`letter-spacing ${Jc}ms ${s}`,`text-indent ${Jc}ms ${s}`,`font-weight ${Jc}ms ${s}`].join(", "),r.style.left=`${pce(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function gce(){const e=D("tawLives");e&&lo(".heart",e).forEach((t,n)=>{const o=90+n*nce;t.style.transition=[`transform ${U8}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${U8}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function yce(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=Z3+20+R2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function bce(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=zx>0?zx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${fi}ms ease`,f.style.backgroundColor=SR;n.style.transition=`background-color ${fi}ms ease, width ${fi}ms ${r}`,n.style.backgroundColor=PR,n.style.width=t5,o.style.transition=[`background-color ${fi*.6}ms ease`,`width ${fi}ms ${r}`,`margin-left ${fi}ms ${r}`].join(", "),o.style.backgroundColor=TR,o.style.width=mm,o.style.marginLeft=`calc(100% - ${mm})`}function xce(){const e=D("tawLives");if(e)for(const t of lo(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function vce(){const e=D("tawLives");if(e)for(const t of lo(".heart",e))t.style.transition=[`transform ${Qx}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Qx*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function Mce(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${R2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function wce(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${fi}ms ease`,t.style.opacity="1")}}function Cu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of lo(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Au&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of lo(".zmorph-title"))o.remove()}let Wx=null;function RR(e="taw"){ld();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Wx=o}function ld(){Wx?.remove(),Wx=null}let Hx=null;function Ace(e,t,n){if(i5(),!e||!t||!(t.width>0))return;const o=Cce(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),Hx=o,n?ece(o):W9(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${oce}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Cce(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of lo("[id]",t))n.removeAttribute("id");for(const n of lo("button",t))n.remove();return t.className="zover",mq(t),t}function i5(){Hx?.remove(),Hx=null}function kce(){B2(),F2(),ld(),i5(),Cu(),document.body.classList.remove("zdefi")}let xl=null;const Lce="(orientation: landscape) and (max-height: 500px)";function Ece(e){const t=Pc.get(e);if(!t)return;if(a5(),wt){cce();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;xl=document.createElement("div"),xl.className="zscore-slot",n.insertAdjacentElement("afterend",xl);const o=xl,r=mt.origine();window.matchMedia(Lce).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>mt.toEl(o))}function a5(){o5(),xl?.remove(),xl=null}function Sce(e){if(jx.has(e.key))return;const t=D(e.againButtonId);jx.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function BR(e){const t=Pc.get(e),n=jx.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function Pce(e,t=1){const n=Pc.get(e),o=DR;if(!n||!o)return;_o=n.key,Sce(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),l5()},r.style.display="none"),ra("defi"),K.begin(n.key,t),kt.ramasser(n.key,t),K.setPresenter(dce),document.body.classList.add("zdefi"),e5();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),K.setInjecting(!0),o(n.key),K.setInjecting(!1),n.begin(),zae(n);const l=D(n.section);l&&!Gx()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),Ece(n.key),requestAnimationFrame(()=>{Vx(!0),Jx(!0)}),setTimeout(()=>{Vx(!1),Jx(!1)},430)};if(Gx()){i();return}ud(!0),setTimeout(()=>ud(!1),jg+480),sce(),RR(),oH(),hce();const a=mce();gce(),n.key==="parfait"?Mce():yce();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{ice(),s&&(s.style.transition=`opacity ${LR}ms ease`,s.style.opacity="0")},ER),setTimeout(ld,jg+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(Cu,320)):setTimeout(Cu,120)},jg)}let ff=0;function c5(){ff&&window.clearTimeout(ff),ff=0}function Tce(){c5(),ff=window.setTimeout(()=>{ff=0,l5()},dq)}function ud(e){document.body.classList.toggle("zbascule",e)}let gm=!1,Yx=[];function Dce(){for(const e of Yx)clearTimeout(e);Yx=[],gm=!1}function l5(){if(c5(),!_o||gm)return;const e=_o,t=Pc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;K3(),t?.stop(),BR(e);const r=K.erreurs,s=K.miseGardee,i=K.end();if(kt.clore(i&&r===0),K.setPresenter(null),e5(),Gx()||!Au){ld(),j8(e,i,0,r,s),B2(),F2(),Cu();return}gm=!0,ud(!0),RR(t?.section),Ace(n,o,i),j8(e,i,u0,r,s),Cu(),lce(),Yx=[window.setTimeout(()=>{e==="parfait"?wce():bce()},u0-fi),window.setTimeout(vce,u0-Qx),window.setTimeout(()=>Rce(),u0),window.setTimeout(ld,u0+380)]}function j8(e,t,n,o=0,r=t){const s=Pc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(L("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-K9):0;a>0?window.setTimeout(()=>mt.evaporate(),a):mt.evaporate()}a5(),_o=null,Kt.resumeFromInjection(t,n,o,r)}function Rce(){gm=!1,ud(!1),B2(),i5(),Cu()}function Bce(){Dce(),EW(),Nx(),Kt.arreterSpectateur(),c5(),ud(!1),K3(),kce(),mt.kill(),a5(),_o&&(BR(_o),_o=null),K.end(),kt.clore(!1),K.setPresenter(null),e5()}let G8=!1;function Fce(){G8||(G8=!0,xj(),window.addEventListener("resize",O8),window.addEventListener("scroll",O8,{passive:!0}),Ar(e=>e.key!=="Enter"||!_o||!s5()?!1:(e.preventDefault(),e.stopPropagation(),l5(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const $2=[zee,ste,jte,nne,jne,Fse,cse],u5=["home","taw",...$2.map(e=>e.section)],FR={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function $ce(){for(const e of u5){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function I2(){Ice();for(const e of $2)e.stop();K.injecting?Kt.suspend():(Kt.stop(),mt.kill())}function $R(e){$ce(),e==="home"?L("home").style.display="":L(e).classList.add("show"),document.title=FR[e]??"Déclic"}function k1(){Bce(),I2(),$R("home"),qae()}let df=0;function Ice(){df&&window.clearTimeout(df),df=0,mr("main").classList.remove("cede")}function _ce(){if(df)return;const e=mr("main");if(K.injecting||document.body.classList.contains("zbascule"))return k1();e.classList.remove("monte"),e.classList.add("cede");const t=Zx(e);if(!(t>1))return k1();df=window.setTimeout(()=>{k1(),e.classList.add("monte")},t)}function qce(e){I2();for(const t of u5)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Kt.preparer({garderTenue:e})}function Uce(e){I2();for(const t of u5)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Kt.apercu(e)}function Oce(){Kt.stop(),L("taw").classList.remove("show")}function Nce(){L("home").style.display="none",document.title=FR.taw??"Déclic"}function Qce(e){const t=$2.find(n=>n.key===e);t&&(I2(),$R(t.section),t.begin())}function jce(){Uae({ouvrirVol:qce,ouvrirApercu:Uce,fermerApercu:Oce,fermerAccueil:Nce}),rce($2,Qce);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",_ce);const e=mr("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let us=null,zg=null;function Gce(e){if(!IV()||FN())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();Q.origine.x=n.left+t.clientLeft-o.left,Q.origine.y=n.top+t.clientTop-o.top}function zce(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Vce(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const IR=30,Jce=3;let z8=IR,V8="",J8=null;function Wce(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Jce)}function Hce(e){if(++z8<IR)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[..._V(),n,t.width,t.height];if(!Wce(J8,o)||$$())return;z8=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Vce(t.height,n,i);r=zce(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(J8=o,r!==V8&&(V8=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function Vg(){if(us){Gce(us.ctx.canvas);const e=nC(),t=e?performance.now():0;jV(us.ctx,us.width,us.height),e?.("lavis",performance.now()-t),$N(),Hce(us.ctx)}kq()}function Yce(){if(zg)return;const e=L("lavisFond");us=ev(e,(t,n)=>{Q.largeur=t,Q.hauteur=n,Vg()}),Q.largeur=us.width,Q.hauteur=us.height,db(),document.addEventListener("visibilitychange",()=>{document.hidden||db()}),zg=ia({step:CV,draw:Vg}),zg.start(),Vg()}const Xce=8,Kce=90;function Zce(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Xce&&n<=Kce?n:0}function ele(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function W8(e=ele()){document.documentElement.classList.toggle("ampute",Zce(e)>0)}let H8=!1;function tle(){H8||(H8=!0,W8(),window.addEventListener("resize",()=>W8()))}function nle(){NR(),Kt.install(),Qee(),nte(),Ote(),Zte(),One(),ase(),Dse(),rL({onLaunch:Pce}),Kt.features.relics=!0,Fce(),Ose(),Yce(),tle(),jce(),Fie(hm),k1(),document.documentElement.classList.add("pret"),IT().catch(()=>{})}nle();Xx(()=>import("./essai-Qhu9lysv.js"),[],import.meta.url).then(e=>e.installEssai());export{l4 as A,d4 as B,Ge as C,oJ as D,QI as E,rJ as F,Ol as G,fp as H,ole as I,yv as J,Uc as K,Hi as L,Ac as M,$b as N,bv as O,j7 as P,rle as Q,mle as R,uo as S,dle as T,lle as U,ko as V,ale as a,cle as b,UI as c,j1 as d,K as e,hle as f,ble as g,ple as h,fle as i,ae as j,gz as k,ule as l,sle as m,NI as n,Sk as o,ile as p,$2 as q,gle as r,yle as s,ac as t,hm as u,D as v,u as w,oz as x,xle as y,l5 as z};
