(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const zR="modulepreload",VR=function(e,t){return new URL(e,t).href},p5={},ev=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=VR(f,o),f in p5)return;p5[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":zR,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},f0=[];function JR(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function WR(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function Cr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&WR(i.target)?!1:e(i),priority:n};return f0.push(s),f0.sort((i,a)=>a.priority-i.priority),()=>{const i=f0.indexOf(s);i>=0&&f0.splice(i,1)}}let m5=!1;function HR(){m5||(m5=!0,document.addEventListener("keydown",e=>{for(const t of f0)if(!(t.section!==null&&!JR(t.section))&&t.handler(e)===!0)return},!0))}function ir(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Mm(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let Nl=null,T1=null;const pf=new Map;function tv(e){Nl=e,pf.clear(),T1=e===null?null:ir(Mm(`${e}:depart`))}function g5(){return Nl!==null}function ta(e){if(Nl===null)return;const t=pf.get(e)??0;pf.set(e,t+1),T1=ir(Mm(`${Nl}:${e}:${t}`))}function D1(e){if(Nl===null)return Math.random;const t=pf.get(e)??0;return pf.set(e,t+1),ir(Mm(`${Nl}:${e}:${t}`))}function _e(){return T1?T1():Math.random()}const oC="zephyr:",rC=new Map;function Lu(e){try{return localStorage.getItem(oC+e)}catch{return rC.get(e)??null}}function Eu(e,t){try{localStorage.setItem(oC+e,t)}catch{rC.set(e,t)}}function F0(e){const t=Lu(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function z2(e,t){const n=Math.max(0,Math.floor(t));return n<=F0(e)?!1:(Eu(`best:${e}`,String(n)),!0)}function sC(e){const t=Lu(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function YR(){return sC("reussis")}function XR(e){Eu("reussis",JSON.stringify(e))}function KR(){return Lu("reussis")!==null}function ZR(){return sC("bandes")}function eB(e){const t=Lu(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function tB(e,t){Eu(`vus:${e}`,JSON.stringify(t))}function nB(){const e=Lu("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function oB(e){Eu("carnet",JSON.stringify(e))}function rB(){const e=Lu("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function y5(e){Eu("jour",JSON.stringify(e))}function sB(e){Eu("modeTube",e)}const Ql=["pixele","memoire","carte","code","compte","parfait","pansophie"];function hd(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const iB=.2,Ut=3;function iC(e,t){const n=Math.max(0,Ut-Math.max(0,Math.floor(t)));return Math.round(e*n/Ut)}const na=Ut;function vc(e,t=na){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Mc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function ks(e){return e.length>=na}function Su(e){return ks(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Uu=null;const ty=new Set;function V2(e,t=null){if(de.active)for(const n of ty)n({signal:e,cible:t})}const nl=new Map;function b5(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Ql.includes(n)||o-t<1||nl.set(n,hd(o-t))}KR()?b5(YR(),0):b5(ZR(),1);function x5(){XR(Object.fromEntries(nl))}let J2=!1;const K={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return nl.get(e)??0},jour(e){J2=e},get duJour(){return J2},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<Ut},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&Uu?.verdict(e),V2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min(Ut,de.erreurs+Math.max(1,Math.floor(n))),Uu?.entame(de.erreurs)),V2(e,t)},ecouter(e){return ty.add(e),()=>ty.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!J2&&de.level>(nl.get(de.game)??0)&&(nl.set(de.game,de.level),x5()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){nl.clear(),x5()},setPresenter(e){Uu=e},showDiamonds(e){de.active&&Uu?.diamonds(e)},showTime(e){if(!de.active)return;Uu?.time(e),e<=0&&(de.ecoule=!0);const t=e<=iB;t!==de.chronoBas&&(de.chronoBas=t,V2(t?"chrono-bas":"chrono-repris"))}},aC=["pixele","carte"],aB=5,ny=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),oy=()=>Array.from({length:aB},ny),rs=new Map,ol=new Map,ga={pixele:[],carte:[]};let ys=null,hi={n:0,nuls:0},aa=null;function Yn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function v5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function cB(e){if(!Array.isArray(e))return ny();const t=Yn(e[0]);if(t===0)return ny();const n=Yn(e[2]),o=n>0?v5(e[3]):0;return{joues:t,gagnes:Math.min(t,Yn(e[1])),n,somme:o,meilleur:n>0?Math.min(v5(e[4]),o/n):0}}function lB(){const e=nB(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Ql.includes(i)||!Array.isArray(a))continue;const c=Yn(a[0]);c!==0&&rs.set(i,{ramassees:c,gagnees:Math.min(c,Yn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Ql.includes(i)||!Array.isArray(a))continue;const c=oy().map((l,f)=>cB(a[f]));c.some(l=>l.joues>0)&&ol.set(i,c)}const o=e.vol;Array.isArray(o)&&(ys={duree:Yn(o[0]),score:Yn(o[1]),distance:Yn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Yn(r[0]);hi={n:i,nuls:Math.min(i,Yn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of aC){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");ga[i]=[...new Set(c)].slice(-600)}}lB();function Rc(){oB({reliques:Object.fromEntries([...rs].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...ol].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...ys?{vol:[ys.duree,ys.score,ys.distance]}:{},...hi.n>0?{vols:[hi.n,hi.nuls]}:{},reconnus:ga})}const Ct={ramasser(e,t=1){const n=rs.get(e)??{ramassees:0,gagnees:0};n.ramassees++,rs.set(e,n);let o=null;if(!K.duJour){const r=ol.get(e)??oy();ol.set(e,r),o=r[hd(t)-1]??null,o&&o.joues++}aa={jeu:e,cumul:o},Rc()},clore(e){const t=aa;if(aa=null,!t||!e)return;const n=rs.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),Rc()},mesurer(e,t){const n=aa?.jeu===e?aa.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,Rc())},reconnaitre(e,t){aa?.jeu!==e||ga[e].includes(t)||(ga[e]=[...ga[e],t].slice(-600),Rc())},compte(e){return rs.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(ol.get(e)??oy()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(rs.get(e)?.ramassees??0)>0},noterVol(e){ys={duree:Yn(e.duree),score:Yn(e.score),distance:Yn(e.distance)},hi.n++,ys.score===0&&hi.nuls++,Rc()},get vols(){return{...hi}},get dernierVol(){return ys},get ramassees(){let e=0;for(const t of rs.values())e+=t.ramassees;return e},reconnus(e){return ga[e]},oublier(){rs.clear(),ol.clear(),ys=null,hi={n:0,nuls:0};for(const e of aC)ga[e]=[];aa=null,Rc()}};function L(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function mr(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function co(e,t=document){return Array.from(t.querySelectorAll(e))}function Ya(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function nv(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ae(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function M5(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function uB(e){return Mm(`zephyr:${e}`)}function w5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function W2(e){const t=rB();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:w5(t.meilleur),essais:w5(t.essais)}}let ns=null;const ki={get actif(){return ns!==null},armer(e=new Date){ns=M5(e)},quitter(){ns=null},commencer(){if(ns===null)return null;const e=W2(ns);return y5({...e,essais:e.essais+1}),uB(ns)},finir(e){if(ns===null)return!1;const t=W2(ns),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(y5({...t,meilleur:n}),!0)},resultat(e=new Date){return W2(ns??M5(e))}},fB=.5;function dB(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*fB));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function hB(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function R1(e,t,n,o=_e){const r=eB(e),s=dB(t,n,g5()?A5(e):r,o);return g5()&&A5(e).push(n(s)),tB(e,hB(r,n(s))),s}const ry=new Map;function A5(e){let t=ry.get(e);return t||ry.set(e,t=[]),t}function pB(){ry.clear()}const mB=520,gB=460;function ov(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||mB,d=e.clientHeight||gB,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let cC=null;function nle(e){cC=e}function lC(){return cC}const uo=60,rl=1e3/uo,C5=5,yB=600,k5=.01,bB=1e-6;function xB(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function vB(e){const t=xB(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=rl/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<k5*i)return rl/i;const a=r/rl,c=Math.round(a);return c>=2&&Math.abs(a-c)<k5*c?rl*c:r}function oa(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=yB;)s-=r.shift();const h=vB(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/rl+bB);g>C5?(g=C5,o=0):o=Math.max(0,o-g*rl);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function MB(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const sy=new Set;let L5=!1;function E5(){for(const e of sy)e()}function rv(e){return sy.add(e),wB(),()=>sy.delete(e)}function wB(){L5||(L5=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&E5()}),window.addEventListener("blur",E5))}const Re=7,Rt=4,ye=36,gn=0,Li=3,uC=.7,mf={largeur:655,hauteur:323,min:.85,max:1.5},ka={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},sv={reaction:12,allure:.8},iy={garde:40},nt={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},B1={attente:300,descente:800,lecture:700},lt={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},fC=58,iv=460,yn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},S5={pas:30,devant:40},P5=.35,AB=1.6,CB=6,Gh=70,kB=55,LB=1.4,ch={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},dC=6,kn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},ie={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},nn={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},ca={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ne={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},ay=5,EB=1500,SB=2400,PB=1e3,TB=1300,DB=1.2,RB=.82,BB=1200,hC=1200,FB=60,$B=60,IB=8,_B=80,vn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},pC=26,F1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],mC={devant:.55,teinte:.87},Ye={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},bt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},gC="500",qB=46,OB=.78,yC="0.022em",H="#16160F",He="#FBFBF9",UB="#0F6435",av="#962F11",NB="#006467",Oi="#9468BF",Ui="#12649A",Pu="#008A8E",Xa="#44A766",Ka="#BB8D0C",wm=1.9,Zr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},Qr={...Zr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Tu="#AF484D",Ei={large:.9,encre:.25,opacite:.6},Am={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},T5=14.4,QB=240,jB=2700,cy={jusqua:25,ecart:.15,voisins:2},GB=25,pn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},Br={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},$1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},no={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},pi={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Te={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},H2={bouffees:3,ecart:6},Ze={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Gt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},cv=22,Zn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},tt="#9A9A90",lv=360,$0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},zB=1800,VB=2700,Wt={dur:lv,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},et={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},ke={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},dt={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},ro={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},JB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},WB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Ft={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},Sn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Ht={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},$t={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},Cn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},vs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},re={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},yt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},bC={a:360,garde:40},Et={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},rn={attente:.3,recul:2.5,monde:5,dernierNoir:.15,noirRestant:.02,fermeture:.4,duree:10,piece:.25,lisere:.3,parait:.3,stick:.3},Za={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},Ls={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},HB={irregulier:.45,lent:1.6},Ge={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},I0={bouchee:.35,pouls:.012,poulsMax:1.2},Qo={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Ue={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Oe={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Wr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},zh={braise:.25,fil:3,grainMin:1.5,grainMax:6},ut={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Wr.reforme*Wr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},_={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,lisere:.22,paroi:{joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:0,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.3,filets:7,morsures:{nombre:3,profondeur:.22,points:16},cristal:[240,248,255],cristalForce:.6,brumeTeinte:[232,238,244]},fn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},YB=42,Do={evenements:3,pentes:.4,douceur:11,droit:YB,courbe:1.8,glisse:0,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},wo={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},Ni={pas:.16,fond:.08,brille:.08},_o={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,souffle:18,courbe:12,pas:.12,fuite:.6,eclat:{r:.95,halo:1.2,force:.1},etoile:{r:.7,force:.7}},Es={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},I1={fondu:.4,etiquette:{vient:.25,tenue:1.5,part:.6,nuage:{large:1.5,haut:2.6,bas:.4,eteint:.45},roule:{de:.4,duree:.5}}},XB={r:{min:.85,max:1.25,courbe:1.5},a:{min:.72,max:1,courbe:1},scint:{lent:1.5,vite:5,min:.08,max:.22}},Ae={rassemble:{de:5,en:.7,eparpille:3,portee:.6},fin:8.8,trace:{pas:6,inegal:.45,hors:1.6},rond:{etoiles:96,pale:.5},change:{de:.15,en:2.4,fond:.35},tour:{morceaux:20,departs:4,mele:1.2},question:{morceaux:10,cadre:12,mele:3},brille:.25,valider:{morceaux:3,cadre:6,mele:2},cartes:{rentrent:1,marques:.67},carte:{de:1.7,en:1.1},balle:{de:5,eclat:{avant:.05,haut:.03,apres:.8}},verre:{en:2},trait:.4,fond:.5},da=2,sn={avant:2.2,etoilesAvant:4,envol:.6,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:6,max:480,allume:.2,entre:.4,long:.7,defait:.9,tenue:.35,vol:1.9,r:.6,vif:.55,calme:.4,joints:{etale:1.2,pres:3}},carte:{pose:1.3+da,etoiles:{pas:5,arrivee:.9+da,vol:1.2,volMin:.45,vif:.85,r:.9,ciel:80,attend:.4,eparpille:3,portee:.5,rassemble:.7},trait:{de:.95+da,en:.35},eclat:{de:1.3+da,haut:1.38+da,en:2.8+da,halo:12,rais:14,force:.55}}}},oe={prime:240,parait:1.3+da,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},depart:{corps:11,ecart:6,garde:5,force:.8},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,bord:.9,bordPris:.95},couleurs:{trait:"#F5F2E8",juste:"#5FC98C",faux:"#E8795A"},eclatFaux:{monte:.12,tient:.12,descend:.4},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},De={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function pd(e,t=_e){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function tn(e){return pd(e.slice())}function KB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[_e()*e.length|0]}function jo(e,t){return e+(_e()*(t-e+1)|0)}function so(e,t){return e+_e()*(t-e)}const ZB=Math.PI*2,xC=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],_1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function vC(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function MC(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return vC();const o=_1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function wC(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function eF(e){const t=_1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=_1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=xC(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function Cm(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function km(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=xC(r,s);return[i[0]/_.boule,i[1]/_.boule,i[2]/_.boule]}function ly(e,t,n,o=0){wC(MC(t,n),e,e),o%60===0&&eF(e)}function tF(e,t,n){const o=new Float64Array(9);return wC(MC(t,-n),e,o),o}function D5(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const Y2=(()=>{const e=fn.couture.forme,t=1-e,n=[];for(let o=0;o<fn.points;o++){const r=o/fn.points*ZB;n.push(_1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function nF(e){return e<.25?0:e<.55?1:2}function oF(e,t){const n=[[],[],[]],o=Y2.length;let r=D5(e,Y2[o-1]);for(let s=0;s<o;s++){const i=D5(e,Y2[s]);i[2]>0&&r[2]>0&&n[nF(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function V(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const Al=sn,ec=Al.depart.etoiles,md=1/60,AC=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function CC(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function rF(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function uv(e,t){return Math.max(0,Math.ceil((t-Al.avant-e.s0)/(e.v0*md)-1e-9))}function kC(e){return rF(e,e.pas*md).s-_.profondeur}function fv(e,t=!1){if(e<0)return{verre:1};const n=e*md,{verre:o,efface:r}=Al.depart;if(t)return{verre:1-AC((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function dv(e){return Math.round(e.fin*997)+31*e.iVrai}const R5=ec.allume+ec.joints.etale;function _0(e,t){const n=V(12,e,21,t);let o=0;for(let r=0;r<_.paroi.lignes.n;r++){if(r===e)continue;const s=V(12,r,21,t);(s<n||s===n&&r<e)&&o++}return Math.max(R5,R5+ec.entre*(o+(V(12,e,22,t)-.5)*.6))}function sF(e,t,n,o,r=!1){return r?fv(t,!0).verre:e<0?1:1-AC((e*md-_0(n,o))/ec.defait)}const LC=Math.max(Al.depart.efface.de+Al.depart.efface.en,Al.depart.verre);function iF(e,t){const n=Math.max(0,Math.min(1,(t-e)*_.longueur/_.loin));return ec.allume+ec.joints.etale*(1-n)}function EC(e,t,n,o,r=!1){return r||e<0?"la":n>t?"jamais":e*md>=iF(n,t)||o<ec.joints.pres?"parti":"la"}function sl(e,t,n,o){if(o<=0||o>=1)return 0;const r=_.morsures,s=n?60:61,i=1+Math.floor(Fr(e,t,s,0)*r.nombre),a=1/i;let c=0;for(let l=0;l<i;l++){const f=a/2*(.6+.4*Fr(e,t,s,3*l+1)),d=a*(l+.5)+(a/2-f)*(2*Fr(e,t,s,3*l+2)-1),h=(o-d)/f;if(h<=-1||h>=1)continue;const p=r.profondeur*(.45+.55*Fr(e,t,s,3*l+3));c=Math.max(c,p*Math.sqrt(1-h*h))}return c}function aF(e){return e<3?_.morsures.points:e<7?Math.ceil(_.morsures.points/2):1}const B5=2;function Fr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const cF=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],SC=(e,t)=>(e%t+t)%t;function lF(e,t,n,o,r){return n===0?[0,-1,sl(e,t,!0,o)]:n===1?[0,1,sl(e+1,t,!0,1-o)]:n===2?[-1,0,sl(e,t,!1,1-o)]:[1,0,sl(e,SC(t+1,r),!1,o)]}function uF(e,t,n,o){const r=t.length,s=[],i=(a,c)=>{const l=a<0?n:a>0?o:t;return!!l&&l[SC(c,r)]===1};for(let a=0;a<r;a++)t[a]===1&&cF.forEach(([c,l,f,d,h,p],m)=>{if(i(h,a+p))return;const g=b=>a+c+(f-c)*b,y=b=>l+(d-l)*b;for(let b=0;b<B5;b++){const M=(b+Fr(e,a,m+30,b))/B5,[x,A,w]=lF(e,a,m,M,r),C=g(M)+x*w,E=y(M)+A*w,k=a+.5-C,S=.5-E,P=Math.hypot(k,S)||1,T=(Fr(e,a,m+40,b)-.5)*1.1,B=Math.cos(T),F=Math.sin(T),I=(k*B-S*F)/P,$=(k*F+S*B)/P,R=.06+.12*Fr(e,a,m+50,b);s.push(C,E,C+I*R,E+$*R);for(const U of[.4,.7]){const O=C+I*R*U,W=E+$*R*U;for(const j of[-.7,.7]){const Y=Math.cos(j),ee=Math.sin(j);s.push(O,W,O+(I*Y-$*ee)*R*.35,W+(I*ee+$*Y)*R*.35)}}}});return s.length?{cristaux:Float32Array.from(s)}:null}const hv=Math.PI/2,pv=Math.PI/4,PC=e=>Do.douceur*Math.abs(e)/hv;function fF(e){return e.k==="g"?PC(e.a):e.a>0?wo.bosseLong:wo.plongeLong}function TC(e){return(e.a>0?wo.bosse+wo.fond:-8)*Math.PI/180}const lh=12;function DC(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*oe.droit/Do.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=PC(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=oe.relief,a=(t?i.long:fF(s))/lh,c=t?Math.sign(s.a)*i.angle*Math.PI/180:TC(s);for(let l=0;l<lh;l++){const f=c*(Math.sin(Math.PI*(l+1)/lh)-Math.sin(Math.PI*l/lh));n.push({len:a,dth:0,dps:f/a})}}}return n}function dF(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:l,dth:f,dps:d}of DC(e,o)){const h=Math.max(1,Math.ceil(l/t)),p=l/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function mv(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return dF(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function RC(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const hF=()=>[pv,hv];function BC(e){const t=hF();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function FC(e){const t={k:"p",a:e()<wo.bosses?1:-1};return t.a=TC(t),t}const $C=e=>e()<Do.pentes?FC(e):BC(e);function pF(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function F5(e,t,n){const o=t?.evenements??Do.evenements,r=i=>t&&i>0?t.droit:Do.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push($C(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=FC(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=BC(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!RC(mv(s,.5,!0)))return s}return pF(s),s}const uy=e=>e.k==="g"?`g${Math.round(e.a/pv)}`:e.a>0?"m":"d";function $5(e){return e.v.map(uy).join(",")}const Nu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Vh=(e,t)=>e[Math.floor(t()*e.length)];function X2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function I5(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const _5=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function mF(e,t,n){switch(e){case"miroir":{const o=Nu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>uy(t.v[s])!==uy(t.v[s+1]));if(!o.length)return null;const r=Vh(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(X2(t,Math.floor(n()*t.v.length)),t);case"plus":return I5(t,Math.floor(n()*(t.v.length+1)),$C(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=Nu(t,"g");if(!o.length)return null;const r=t.v[Vh(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?pv:hv),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=Nu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=Nu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())X2(t,r);return t}case"deplacee":{const o=Nu(t,"p");if(!o.length||t.v.length<2)return null;const r=Vh(o,n),s=t.v[r];X2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return I5(t,i,s),t}}}const gF=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function yF(e,t){const n=new Set([$5(e)]),o=[],r=pd([..._5],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Vh(_5,t),a=mF(i,gF(e),t);if(!a)continue;const c=$5(a);n.has(c)||RC(mv(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const uh=.05;function bF(e){const t=DC(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/uh)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*uh<=a+f;i++){const p=Math.max(0,i*uh-a);r[i]=c+d*p,s[i]=l+h*p}a+=f,c+=d*f,l+=h*f}for(;i<o;i++)r[i]=c,s[i]=l;return{caps:r,pentes:s,ds:uh,longueur:n}}function IC(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function fy(e,t){return IC(e.caps,e.ds,t)}function q1(e,t){return IC(e.pentes,e.ds,t)}const _C=Math.PI/180,K2=.05;function xF(e,t){return q1(e,t)-wo.fond*_C}function vF(e,t){const n=_.vitesse,o=wo.allureFond*n,r=wo.gravite*Math.sin(wo.fond*_C)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=wo.plancher*n,a=wo.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function MF(e,t,n){const o=t-_.profondeur,r=Math.max(2,Math.ceil(o/K2)+2),s=new Float64Array(r);let i=0,a=_.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+vF(a,xF(e,f+_.profondeur-_.entree))*n);for(;c+1<r&&(c+1)*K2<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:K2,pas:l}}function tc(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const q=1/60,O1=Math.PI*2,Ms=(e,t)=>(e%t+t)%t,Lm=(e,t,n)=>Math.max(t,Math.min(n,e)),wF=.02,AF=.05;function CF(e,t){const n=t-sn.avant;for(let o=_.entree;o<n;o+=wF)if(o+tc(e,o-_.profondeur)*sn.etoilesAvant>=n)return o-AF;return n}function kF(e=_.vitesse){const t=e/_.longueur;return _.rotation*_.cases/t*_.marge}function q5(e,t=!1,n=0,o=null){const r=o?F5(e,Do.retenir,o):F5(e),s=yF(r,e).map(p=>p.chemin),i=pd([r,...s],e),a=bF(r),c=_.entree+a.longueur,l=MF(a,c,q);let f=_.sansTrou;for(let p=Math.round(n/q);p>0;p--)f+=tc(l,f-_.sansTrou)*q;const d=CF(l,c),h={avance:0,vitesse:_.vitesse,tour:0,vitesseTour:0,roulis:0,balle:vC(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,eclat:-1,jointsAvant:1/0,sansTrou:f,finDesTrous:d,elan:null,attend:!1,retenue:1,sansTrous:!1};return h.sure=h.sureCible=Math.floor(qC(h)),gd(h),h}function jr(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function Bc(e,t,n){const o=jr(e,t);return!!o&&o.trous[Ms(Math.floor(n),_.cases)]===1}function qC(e){return Ms(-Math.PI/2+e.roulis-e.tour,O1)/(O1/_.cases)}function OC(e){return(e.avance+_.profondeur)/_.longueur}function UC(e){return e.avance+_.profondeur-_.entree}function LF(e,t){const n=_.densite,o=TF(n),r=PF(n),s=BF(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<_.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<_.parts.epars+_.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=O5(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max(_.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:O5(e,l)*f});const d=SF(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const EF=.7;function SF(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function PF(e){return(.08+.22*e)*_.epars}function TF(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function DF(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||RF(n))return;const o=_.cases,r=Math.floor(o/2),s=1+_.ecart,i=Math.round(e.sure),a=Ms(i-t+r,o)-r,c=Ms(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function O5(e,t){const n=e.ouvertes[0],o=_.cases,r=Math.floor(o/2),s=n?Ms(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function RF(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function BF(e){return Lm(Math.round(1.6-1.2*(e-.5)),0,3)}function FF(e,t){const n=_.cases,o=new Uint8Array(n),r=t*_.longueur;if(e.sansTrous||r<Math.max(_.entree,e.sansTrou)||r>e.fin-Do.finSansTrou||r+_.longueur>e.finDesTrous)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=tc(e.allure,r-_.profondeur),i=kF(s);e.motifs.length||LF(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<_.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=_.immobile-_.prevenance&&DF(e,l.c);const f=a.motif.type==="epars"?i*EF:i;if(e.sure+=Lm(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=Ms(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=_.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[Ms(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=Ms(c+b,n);e.ouvertes.some(x=>x.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=_.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function NC(e,t){const n=jr(e,t);n&&(n.givre=uF(t,n.trous,jr(e,t-1)?.trous??null,jr(e,t+1)?.trous??null))}function gd(e){const t=_.longueur;for(;e.suivante*t<e.avance+_.loin+t;)e.rangees.push(FF(e,e.suivante)),e.suivante++,NC(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+_.proche;)e.rangees.shift(),e.base++}function $F(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),Em(t,e.avance)}function gv(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function Em(e,t){t>e.avance&&(e.avance=t,gd(e))}function IF(e,t=_.roulis){return Math.max(-.5,Math.min(_.roulisMax,e*t))}const $r=1-_.boule,_F=Math.round(Wr.duree/q),qF=e=>{const t=Lm(e,0,1);return t*t*(3-2*t)};function OF(e,t){const n=-Math.PI/2+t*q;e.elan={x:$r*Math.cos(n),y:$r*Math.sin(n),vx:t*$r*Math.sin(n),vy:-t*$r*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function dy(e){const t=Wr,n=qF((e.pas*q-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-$r-e.y)*n}}function UF(e,t){const n=Wr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<$r)return;const r=e.x/o,s=e.y/o;e.x=r*$r,e.y=s*$r;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const NF=.03;function QF(e,t){const n=dy(t),o=Math.max(1,Math.round(q/Wr.pas));for(let i=0;i<o;i++)UF(t,q/o);t.pas++;const r=dy(t),s=Math.hypot(r.x,r.y);if(e.roulis=Ms(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,O1)-Math.PI,s>$r-NF){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/q;t.w=km(e.vitesse,-i,e.roulis)}t.pas>=_F&&(e.elan=null,e.roulis=0)}function jF(e){if(!e.elan)return $r;const t=dy(e.elan);return Math.hypot(t.x,t.y)}function yv(e){return e.elan?e.elan.w:km(e.vitesse,e.vitesseTour,e.roulis)}function GF(e,t){t.pas++,e.avance=Math.max(e.avance,kC(t)),gd(e),e.vitesse=t.v0;const n=1-Math.exp(-q/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*q,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,ly(e.balle,km(t.v0,e.vitesseTour,e.roulis),q,e.age),e.sortie=Math.max(-1,t.pas-1-uv(t,e.fin)),e.eclat<0?QC(e):e.eclat++}function QC(e){e.eclat=0,e.jointsAvant=Math.ceil((e.avance+_.loin)/_.longueur)}function zF(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-sn.avant-_.profondeur;const o=Math.round(t/q);for(let r=0;r<o;r++)n-=tc(e.allure,n)*q;gv(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.eclat=-1,e.jointsAvant=1/0,e.age=Math.max(e.age,Math.round(n/_.vitesse/q)),Em(e,n),e.vitesse=tc(e.allure,e.avance)}function VF(e){if(e.sortie>=0)return;const t=Math.max(e.fin-sn.avant,e.avance+_.profondeur);e.arret??=CC(t,tc(e.allure,t-_.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,kC(e.arret)),gd(e),e.eclat<0&&(e.jointsAvant=-1/0),e.eclat=Math.max(e.eclat,Math.round(sn.etoilesAvant/q))}const U5=Math.ceil(_.grace*_.vitesse*wo.plafond*q/_.longueur)+2;function JF(e,t){for(let n=t-1;n<=t+U5;n++)jr(e,n)?.trous.fill(0);for(let n=t-2;n<=t+U5+1;n++)NC(e,n)}function N5(e,t){const n=Lm(t,-1,1);if(e.age++,e.arret){GF(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?Es.arret:Es.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-q/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=tc(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*q,gd(e),e.eclat>=0?e.eclat++:!e.elan&&e.avance+_.profondeur+e.vitesse*sn.etoilesAvant>=e.fin-sn.avant&&QC(e),!e.elan&&(e.eclat>=0&&e.eclat*q>=sn.envol||e.avance+_.profondeur>=e.fin-sn.avant)){e.arret=CC(e.avance+_.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*_.rotation*O1,i=1-Math.exp(-q/_.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*q,r?(ly(e.balle,r.w,q,e.age),QF(e,r)):(e.roulis+=(IF(e.vitesseTour)-e.roulis)*(1-Math.exp(-q/.15)),ly(e.balle,km(e.vitesse,e.vitesseTour,e.roulis),q,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=OC(e),c=Math.floor(a),l=a-c,f=qC(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=_.peur;y++)if(Bc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-q/.12)),e.elan)return;if(e.chute>=0){++e.chute>=_.chute&&(JF(e,c),e.chute=-1,e.grace=_.grace);return}if(e.grace>0||!Bc(e,c,d))return;const m=_.tolerance;h<m&&!Bc(e,c,d-1)||h>1-m&&!Bc(e,c,d+1)||l<m&&!Bc(e,c-1,d)||l>1-m&&!Bc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=_.eclair,e.grace=_.graceImmortel):e.chute=0)}function bv(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:U1(Ue.fils.bleue),rouge:U1(Ue.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function U1(e){return Math.round(e*re.montee/q)}const N1=U1(1)-1;function jC(e){return Math.min(N1,U1(e))}function WF(e){const t=Ue.eclats,n=[];for(let o=0;o<t.n;o++)n.push(jC(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function HF(e,t,n,o,r){const s=Ue.bandeau,i=[],a=c=>{i.push({c,t:jC(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function GC(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const YF=["tn","dl","sv"];function xv(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function Q1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-bC.garde*uo}function vv(e){return xv(e)||Q1(e)}function XF(e,t){const n=YF.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function KF(e,t=!1){const[n,o]=t?[ch.premierMin,ch.premierMax]:[ch.ecartMin,ch.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function yd(e,t,n=_e){ta("evenement");const o=XF(t,n),r=KF(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const bd="(hover: none) and (pointer: coarse)";let Z2=null;function Du(){return Z2===null&&(Z2=typeof matchMedia=="function"&&matchMedia(bd).matches),Z2}function hy(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(mf.max,Math.max(mf.min,n)):1}function zC(e){return Du()?uC*hy(e,mf.largeur):1}function ZF(e,t){return Du()?uC*hy(e,mf.largeur)*hy(t,mf.hauteur):1}function e$(){return Du()?TB:PB}function t$(e){return Du()?1+2*e/Li:1}const Co=3,Mv=4,u=VC();function VC(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:Co,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:BB,motesRejetees:[],ondes:[],braise:null,braiseTimer:EB,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:bC.a*uo,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:bv(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return yd(e,null),e}function Sm(){u.birdX=u.width/3,u.birdY=u.height*.5}function n$(){const{width:e,height:t}=u;Object.assign(u,VC()),u.width=e,u.height=t,Sm(),u.currentSpeed=u.targetSpeed=2.4*zC(e)}function J(e,t,n){return e<t?t:e>n?n:e}function j1(e,t,n,o,r,s,i){const a=J(e,o,o+s),c=J(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function py(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function wv(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ye)/2:e.x}function Av(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function JC(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function $a(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ye;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function qs(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ye,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,gn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-gn]}),s}function xd(e,t){return qs(e,t).map(n=>n.rect)}function WC(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const HC={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function gf(){return u.flightFrames/uo}function YC(e){return u.flightFrames>=HC[e]*uo}const G1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},ole=Math.max(...Object.values(HC),...G1.paliers.map(e=>e.a+G1.montee))*uo;function o$(e){let t=1;for(const n of G1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/G1.montee);t+=(n.vitesse-t)*o}return t}const Oo=e=>e*Math.PI/180,my=[[Oo(-60),0,Oo(60)],[0,Oo(120),Oo(240)],[Oo(90),Oo(180),Oo(270)],[0,Oo(75),Oo(165)],[0,Oo(100),Oo(195)]],r$=Math.PI*(3-Math.sqrt(5)),s$=7,Q5=4;function z1(e){const t=u.fuseTurn++,n=my[t%my.length],o=t%s$*r$,r=YC(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%Q5===Q5-1}}function gy(e){return e.dirs??my[0]}function i$(e,t){const n=t-e;return Math.abs(n)<$0.seuil?t:e+n*(n<0?$0.entree:$0.sortie)}function j5(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const a$=1.4;function c$(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-a$*Math.max(-1,Math.min(1,n)),ouv:Math.min(j5(e%197),j5(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function l$(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const Pm=.4;function G5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function u$(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(ay-2));return pi.premier+(pi.plafond-pi.premier)*t}function z5(e,t,n){const o=u$(n),r=o>=e?pi.montee:pi.retour;return(e+(o-e)*(r<=0?1:G5(t/r)))*(1-G5((t-pi.tenue)/pi.effacement))}function f$(){return u.mult!==u.traineeMult?(u.traineeDe=z5(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,z5(u.traineeDe,u.traineeAge,u.traineeMult)}const XC=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),d$=XC(tt),h$=XC(Oi);function p$(e){return e<=0?tt:`rgb(${Cv(e).join(",")})`}function Cv(e){const t=Math.max(0,Math.min(1,e));return d$.map((n,o)=>Math.round(n+((h$[o]??n)-n)*t))}function KC(e,t){return`rgba(${Cv(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function ZC(e,t){return e*(1+(pi.encre/Pm-1)*Math.max(0,Math.min(1,t)))}function m$(e=0){return[-11,.75*e]}const g$={haut:[-3,-10],bas:[-3,10]};function Tm(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function y$(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function vd(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=He,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=He,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function b$(e){e.strokeStyle=He,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const ek=800,x$=1.3,v$=8,M$=46,tk=54,nk=36;function V5(e){const t=J(e,0,1);return t*t*(3-2*t)}function eg(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function Z(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function w$(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=ne.dur-u.bouT-ne.ondeImplo,t=V5(e/ne.vitIn),n=V5((u.bouT-(ne.endWin-ne.vitOut))/ne.vitOut);return 1+(ne.vit-1)*t*n}function kv(e,t){u.bouChocs.push({an:e,t:0,f:J(t,0,1)}),u.bouChocs.length>v$&&u.bouChocs.shift()}function A$(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=eg(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=eg(e,i+l),h=eg(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function q0(e,t,n,o,r,s,i){u.bouParts.length>=ek||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function yf(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);q0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;q0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;q0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function J5(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;q0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function C$(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ne.r*(1+Math.random()*.15);q0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function ok(){return ne.dur-u.bouT}function rk(){const e=ok(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return J(.5+.5*t,0,1)}function Lv(){const e=ok(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ne.penteMin+(ne.penteMax-ne.penteMin)*J(.5+.5*t,0,1)}function k$(){if(u.bouOnde>=0&&u.bouOnde<ne.ondeImplo)return;const e=rk(),t=J((u.bouVit-1)/(ne.vit-1),0,1),n=ne.pluie*x$*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=Lv(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=ek)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function L$(){const e=u.currentSpeed*u.slowMul,t=Lv();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function Ev(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=ne.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:ne.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:tk})}}function E$(){return u.bouTroph.filter(e=>!e.lache)}function Sv(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=tk}}function S$(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function P$(){const e=w$();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(C$(),k$()),L$(),S$();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<M$);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>ne.ondeImplo+ne.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>nk&&(u.bouPop=-1)}function T$(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const D$=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],jl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function Si(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Pv=e=>Math.max(0,Math.min(1,e)),V1=(e,t)=>(e%t+t)%t,J1=[228,233,246],R$=[174,185,224],B$=[185,166,204],Ss=375,F$=[.05,.15],yy={retard:30,duree:300},nc={alea:ir($t.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function $$(e){return Si((e-.3)/.6)}function Md(){return nc.presence*$t.charge}function I$(e,t){return e<0?0:e<t.monte?Si((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Jh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*I$(e.age-o.d,o));return n}function Dm(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function W5(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),Dm(e)}function _$(e,t){const n=Ss*.27,o=Ss*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const x=e()<.5?-1:1,A=(l?25:45)+e()*(l?40:110);s(h,p,m+x*(.45+e()*.6),l+1,A,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function q$(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:Ss*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=_$(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*$t.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return Dm(s)}function O$(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:Ss*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return Dm(o)}function U$(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*$t.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return Dm({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:Ss*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function N$(e,t,n,o=!1){const r=nc;r.presence=$$(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<yy.retard+yy.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=Z(),c=i(),l=i(),f=i();if(!o&&c<$t.lointains/3600*s){const d=O$(i,t,n);r.eclairs.push(a?W5(d):d)}if(!o&&r.calme>$t.ecart&&l<$t.eclairs/3600*s*s*1.6){const d=q$(i,t,f<$t.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(W5(d));else{r.eclairs.push(d);const h=Math.round($t.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(U$(i,d,t))}}}function Q$(){let e=0;for(const t of nc.traits){const n=(t-yy.retard)/60;n>0&&(e+=.6*Si(n/.8)*(1-Si((n-1.5)/3.5)))}return $t.pluie*(.8*nc.presence+Math.min(1,e))}function j$(){return nc.eclairs.length>0}function G$(e,t){const n=[];if(e<=0)return n;for(const o of nc.eclairs){const r=Jh(o)*$t.force*e;if(r<.002)continue;const s=o.x+o.dx*t*Si(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function z$(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Tv=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function V$(e){return 1-Tv.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const il=3;function J$(e,t,n){const o=ir(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(Ss/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Pv(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=V1(h,r),x=V1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function tg(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([J$(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return Pv((l/i-.5)*2.4+.5)}}function W$(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=Ss*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=Si(a)*Math.min(1,.45+.75*r),l=1-Si((i-o)/120),f=Si(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function H$(e){return{corps:tg(e.graine,e.periode,260,5),detail:tg(e.graine+7,e.periode,70,4),bord:tg(e.graine+13,e.periode,340,3)}}let fh=null,H5=!1;function Y$(){if(fh||H5)return fh;const e=[];for(const t of Tv){const n=Math.ceil(Ss*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/il),r=Math.ceil(n/il),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return H5=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=H$(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=W$(t,f,h*il,d*il),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return fh=e,fh}let Fc=null;function sk(e,t){if(Fc&&Fc.W===e&&Fc.H===t)return Fc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/il),a.height=Math.ceil(t/il);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(Fc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},Fc)}function ik(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function ak(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let Y5=[];function X$(e,t,n){const o=jl(n),r=Y5[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),lk(i,t.width,t.height,n),Y5[e]={cle:o,toile:s},s):null}let X5=null,Qu=null,dh=0;const K$=.5/255;function by(e,t,n,o,r,s){if(!o.length)return;const i=sk(t,n);if(i){if(X5!==o){X5=o,Qu=null,dh=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?B$:R$;dh=Math.min(1,dh+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);Qu=ik(Qu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,jl(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Qu&&dh*s>=K$&&ak(e,i.c,t,n,Qu,s)}}function Z$(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),ck(e,t,n,o,r,s,i,a)}function ck(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-V1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function lk(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=jl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function eI(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=Y$(),l=sk(t,n);if(!c||!l)return;const f=n/Ss,d=-(1-nc.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,C=y.r*f;h=ik(h,{x0:M-C,y0:w-C,x1:M+C,y1:w+C});const E=p.createRadialGradient(M,w,0,M,w,C);for(let k=0;k<=6;k++)E.addColorStop(k/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-k/6,1.6))})`);p.fillStyle=E,p.fillRect(M-C,w-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),Tv.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=X$(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-V1(A,x);E<t;E+=x)e.drawImage(w,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,ck(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),Z$(l.bx,t,n,M.clair,x,M.haut*f,A,d);const C=l.bx;C.globalCompositeOperation="source-in",C.drawImage(l.a,0,0),lk(C,l.b.width,l.b.height,J1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&ak(e,l.d,t,n,h)}function tI(e){const t=Jh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Jh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Jh(e,n=>!!n.premier)+3*t),avance:e.age<0?Pv((e.age+5)/5):1}}const uk=[[9,.05],[4,.13],[1.5,.9]];function fk(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of uk)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,jl(r,0)),d.addColorStop(1,jl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let K5=new WeakMap;function Z5(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=uk[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),fk(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function dk(e,t,n,o,r,s,i){const a=Math.min(1,$t.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=tI(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?D$(J1,r,.25):J1;if(e.save(),e.translate(f.x-(s-f.defile0)*F$[o],0),e.scale(n,n),d.avance<1||!(l>0)){const b=m.y0+(m.y1-m.y0)*d.avance;fk(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=l*n,M=`${jl(y)}|${b}|${g}`;let x=K5.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:Z5(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:Z5(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},K5.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,C]of[[x.branches,p],[x.tronc,h]])!w||C<.01||(e.globalAlpha=C,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const W1={actif:!1};function hk(){return W1.actif&&u.lives<=1}const ju=.17,ng=.43,Ws=.83,O0=e=>Math.max(0,Math.min(1,e)),wt=e=>{const t=O0(e);return t*t*(3-2*t)},e4=e=>{const t=O0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function nI(e){const t=wt(e/ju),n=O0((e-ju)/(Ws-ju)),o=.8*wt((e-ju)/(ng-ju))+.2*wt((e-Ws)/((1-Ws)*.7)),r=1-wt((e-Ws)/((1-Ws)*.6)),s=O0((e-ng)/(Ws-ng)),i=O0((e-Ws)/(1-Ws)),c=-.3*t*(1-e4(n*3))+3*Math.PI*e4(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function Dv(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function oI(e,t,n,o,r,s){if(r<=0||r>=1||Z())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*wt(r);e.save(),e.strokeStyle=tt,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const G=Br,Go=26,en=Go,bs=G.detache+G.elan,al=G.hisse+G.coups*G.coup,Qi=al+G.pose,pk=Qi+G.formation,gr=pk+G.tient,mk=gr+G.retrait,Cl=mk,ya=Cl+G.fane,mi={mue:Qi,mueFin:pk,lache:gr,retraitFin:mk,vol:gr+G.reprise,feuille:ya,fin:ya+G.feuille},rI=(()=>{const e=Array.from({length:G.coups},(o,r)=>r===0?.55:r===G.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),be=(e,t)=>e[t];function sI(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function gk(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*G.vaEtVient*n;return{dx:G.balance*Math.sin(r)*o,dy:G.chute*Math.pow(n,1.3),rot:G.incline*Math.cos(r)*o,a:n<.5?1:1-wt((n-.5)/.5),u:n}}const iI=e=>wt((e-Qi)/G.efface);function aI(e){return e<gr||e>=mi.vol?0:-3*Math.sin(Math.PI*(e-gr)/G.reprise)}function t4(e,t,n,o,r,s){return{t:G.detache-1,e:s/G.cadreRef,x0:e,y0:t,large0:n,xBille:J(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(en),qy:new Float32Array(en),qxAvant:new Float32Array(en),qyAvant:new Float32Array(en),nee:!1,chute:null,glisse:0}}function yk(e,t){const n=G.queue*e,o=G.masse*G.pesanteur*e,r=o/G.raideur,s=t/2-n-G.pointe-o/G.raideurQueue-r;return{L:n,poids:o,bas0:t-G.tenue*e,haut:s}}function cI(e,t,n,o){const{poids:r,bas0:s,haut:i}=yk(e.e,o),a=r/G.raideur,c=C=>{const E=rI[C];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<G.hisse)return{x:e.xBille,y:s,k:G.raideur,ecrase:0,effort:0};if(t>=al){const C=t>=Cl?i+G.descend*wt((t-Cl)/G.fane):i;return{x:n/3,y:C,k:G.raideur,ecrase:0,effort:0}}const l=Math.min(G.coups-1,Math.floor((t-G.hisse)/G.coup)),f=(t-G.hisse-l*G.coup)/G.coup,d=c(l),h=c(l+1),p=C=>C>0&&C<G.coups?G.cede*e.e:0,m=d.y+p(l),g=G.creux*e.e,y=h.y-G.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=wt(f/.2),b=m+g*A,M=d.x,x=G.raideur*.85;else if(f<.74){const C=(f-.2)/.54;w=Math.sin(Math.PI*C),A=1-wt(C/.3);const E=wt(C);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=G.raideur*1.5}else b=y+(h.y+p(l+1)-y)*wt((f-.74)/.26),M=h.x,x=G.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function lI(e,t,n,o){const{L:r,poids:s}=yk(e.e,n),i=t>=G.accroche&&t<gr;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-G.freinCoeur*e.vx,f=o.k*(o.y-e.y)-G.freinCoeur*e.vy;if(i&&t<Qi){const d=e.bx-(e.x-Math.sin(e.rot)*G.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*G.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,G.raideurQueue*(p-r)+G.freinQueue*y):0;l+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/G.masse*.25)*G.freinBalance,e.bvy=(e.bvy+(-(b*g)/G.masse+G.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function uI(e,t){return e<G.arret?t*wt((e-bs)/(G.arret-bs)):e<gr?t-7:Math.max(.01,(t-7)*(1-wt((e-gr)/G.retrait)))}function fI(e,t,n,o,r,s){if(t<G.accroche||t>=gr)return null;if(t<Qi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*wt((t-Qi)/G.formation)]}function dI(e,t,n,o,r,s){if(t<bs)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=G.queue*e.e,d=uI(t,f)/(en-1),h=fI(e,t,n,o,r,s);for(let p=1;p<en;p++){const m=(be(i,p)-be(c,p))*.985,g=(be(a,p)-be(l,p))*.985;c[p]=be(i,p),l[p]=be(a,p),i[p]=be(i,p)+m,a[p]=be(a,p)+g+.12}if(t>=G.arret-4&&t<G.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=en-7;g<en;g++){const y=(g-(en-8))/7;i[g]=be(i,g)+J((p-be(i,g))*.05,-3,3)*y,a[g]=be(a,g)+J((m-be(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[en-1]=h[0],a[en-1]=h[1];else for(let p=1;p<en-1;p++)i[p]=be(i,p)+(be(i,p-1)+be(i,p+1)-2*be(i,p))*.3,a[p]=be(a,p)+(be(a,p-1)+be(a,p+1)-2*be(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<en-1;m++){const g=be(i,m+1)-be(i,m),y=be(a,m+1)-be(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===en-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=be(i,m)+g*w*M,a[m]=be(a,m)+y*w*M,i[m+1]=be(i,m+1)-g*w*x,a[m+1]=be(a,m+1)-y*w*x}if(!(t<gr))for(let p=1;p<en;p++){const m=be(i,p)-be(i,p-1),g=be(a,p)-be(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=be(i,p-1)+m/y*d,a[p]=be(a,p-1)+g/y*d)}}function n4(e,t,n){const o=J((t-bs)/(G.arret-bs),0,1),r=n-G.tenue*e.e;return sI([e.x0,e.y0-6*G.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function bk(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===G.accroche&&(e.bx=be(e.qx,en-1),e.by=be(e.qy,en-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<bs){const g=wt((o-G.detache)/G.elan);e.y=e.y0-6*G.gonfle*g,e.largeur=e.large0*(1+G.gonfle*g)}else if(o<G.arret-6){const[g,y]=n4(e,o,n),[b,M]=n4(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=J(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+G.gonfle);e.largeur=x+(G.largeur-x)*wt((o-bs)/(G.arret-bs))}else if(o<ya){const g=cI(e,o,t,n);r=g.ecrase,s=g.effort,lI(e,o,n,g),e.largeur=G.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=gk(o-ya,G.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=G.masse*G.pesanteur*e.e,c=o>=G.accroche&&o<gr,l=c?J((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=wt((o-Cl)/G.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Cl&&o<ya&&(e.largeur=G.largeur*(1-.12*f));const d=J((o-G.hisse)/(al-G.hisse),0,1)*G.coute;if(o<Cl?e.terni=d:o<ya?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=G.arret-6&&o<ya){const g=-Math.atan2(be(e.qx,4)-be(e.qx,0),Math.max(1,be(e.qy,4)-be(e.qy,0)))*.7;e.vise+=(J(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+G.penche*f;const h=o>=al?wt((o-al)/(Qi-al)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/G.largeur;dI(e,o,t,n,e.x-Math.sin(e.rot)*G.pointe*e.sy*p,e.y+Math.cos(e.rot)*G.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=bs&&e.y>=G.largeur*.75&&(e.relais=o)}function hI(e,t,n){return e.t<Qi?[e.vuX,e.vuY]:[t/3,n/2+aI(e.t)]}const xt=Br;function xy(e,t,n){return Math.max(t,Math.min(n,e))}function vy(e){const t=xy(e,0,1);return t*t*(3-2*t)}function o4(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const pI=xt.dessous-xt.detache-xt.elan;function og(e,t,n,o){const r=xy((e-xt.elan)/pI,0,1),s=r*r,i=[0,-6*xt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=o4(i,a,c,l,s),[h,p]=o4(i,a,c,l,Math.max(0,s-.03)),m=xy(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+xt.gonfle+(o-1-xt.gonfle)*vy(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function mI(e,t,n,o){if(e<xt.elan){const m=vy(e/xt.elan),g=1+xt.gonfle*m;return{dx:0,dy:-6*xt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=xt.flanche-xt.detache;if(e<r)return og(e,t,n,o);const s=og(r,t,n,o),i=og(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=xt.tombeDernier-xt.detache,l=Math.min(e,c)-r,f=vy(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+xt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=gk(e-c,xt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function gI(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/xt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function yI(e,t){if(Z())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=t4(u.width-30,-20,xt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+xt.sous-c,bas:i.bottom,porte:xt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=t4(a-i.left,c-i.top,s.width,t,u.width,u.height))}let Xc=null;function bI(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function xk(e){return e.dernier?mI(e.age,e.cx,e.cy,e.porte):gI(e)}function vk(){const e=u.sauveur,t=e?xk(e):null;if(!e||!t){Xc?.remove(),Xc=null;return}Xc??=bI(),Xc.style.height=`${e.bas}px`;const n=Xc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function xI(){const e=u.sauveur;e&&(e.age++,xk(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||bk(t,u.width,u.height),t.t>mi.feuille&&(t.glisse+=$1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=mi.fin&&(u.porteur=null)),(Xc||u.sauveur)&&vk()}function vI(){u.sauveur=null,u.porteur=null,vk()}const bf=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],r4=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function MI(e){let t=r4[0]?.parts??{};for(const n of r4)e>=n.a&&(t=n.parts);return t}function wI(e,t){const n=bf.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of bf){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function s4(e,t){const n=bf.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of bf){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const rg=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",i4=e=>e==="porte"||e==="serie";function Rm(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function Mk(e){return Math.max(0,e-Rt)/2}function AI(e,t){return Math.max(0,e)*Li*sv.allure+Mk(t)}function CI(e,t){return Math.max(0,e-Mk(t))/(Li*sv.allure)}function kI(e){return e==="haut"?"bas":"haut"}function My(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function LI(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<nt.apres||n)return!1;u.dernierFendu=!0;const o=_e()<.5?"haut":"bas",r=t===1?so(nt.distMin,nt.distMax):so(nt.foncerMin,nt.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function EI(e,t){if(e.x-t.dist<=u.birdX+Rt+nt.gardeFonce)return!1;const n=e.x-t.dist-nt.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ye;if(o.x<e.x&&o.x+r>n)return!1}return!0}function SI(e,t){const n=e.x+(e.w??ye),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-nt.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=CI(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Rt-c*Rm())}return r}function a4(e,t){return t.sens===-1&&!EI(e,t)&&(t.sens=1,t.dist=so(nt.distMin,nt.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,SI(e,t)),t.dist>=nt.reculMin)}function PI(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-My(t.t/nt.recul))*t.dist}function c4(e){return e.x>u.birdX+Rt+nt.garde}function l4(){return!u.injecting&&u.tnPhase==="none"}function TI(e,t){const n=e.w??ye,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<nt.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:nt.eclatVie})}}function DI(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ye,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=kI(t.cote),t.etat="fini",TI(e,t.cote)}function RI(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ye,r=n.sens===-1?nt.declicFonce:nt.declic;if(t.x+o/2>u.width*r)continue;l4()&&c4(t)&&a4(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<nt.presage)continue;l4()&&c4(t)&&a4(t,n)?DI(t,n,e):n.etat="fini"}else{const o=My(n.t/nt.recul);n.t=Math.min(nt.recul,n.t+u.slowMul),t.x+=(My(n.t/nt.recul)-o)*n.dist*(n.sens??1),n.t>=nt.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const wy=["dot","square","diamond","bar"];function wk(e,t){const n=wy[_e()*wy.length|0];if(n==="bar"){const o=so(22,50),r=so(8,16);return _e()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function BI(e=!1){const t=8+Math.min(8,u.progress*.015)+_e()*12,n=22,o=wk(n+_e()*(u.height-2*n),t);II(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function FI(e,t){const{width:n,height:o}=u,r=Rm();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ye)<=u.birdX-Rt)continue;const y=PI(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+Rt))/r,c=s?Math.max(0,i+(s.w??ye)-(u.birdX-Rt))/r:0,l=a-Math.max(sv.reaction,c),f=s?s.cy??o/2:u.birdY,d=AI(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=J(f,t,o-t);return[m,m]}function Ay(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function Ak(e){return!e.dead&&!e.bouncy&&wy.includes(e.t)}function $I(e,t,n){const o=iy.garde;return n>e.x-o&&t<e.x+(e.w??ye)+o}function II(e,t){const[n,o,r,s]=$a(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!$I(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Rt,g+y/2+i+Rt])}const c=gf()<cy.jusqua?_I():[];if(!a.length&&!c.length)return;const l=u.height,f=cy.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=Ay(d,t,l-t,[...a,...h])??Ay(d,t,l-t,a);p!==null&&(e.y=p)}function _I(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<cy.voisins;t--){const n=u.obs[t];!n||!Ak(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function Cy(e,t){const[n,o]=FI(e,t),r=_e(),s=u.width,i=u.obs.filter(l=>{if(!Ak(l))return!1;const[f,,d]=$a(l);return d>s-iy.garde&&f<s+ye+iy.garde}),a=i.map(l=>{const[,f,,d]=$a(l);return[f-e-Rt,d+e+Rt]}),c=Ay(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=$a(l);if(d<=c-e-Rt||f>=c+e+Rt)continue;const h=c-e-Rt-d,p=c+e+Rt-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function qI(e=null){const t=J(u.currentGap+(_e()-.5)*20,60,180),o=Cy(t/2,t/2+8),r={t:"couloir",x:u.width,w:ye,cy:o,gap:t},s=LI(r,e);return u.obs.push(r),s}function OI(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=so(50,100),m=h/2+20,g=f===null?Cy(h/2,m+o):J(f+(_e()<.5?-1:1)*so(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:ye,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=QB,u.serieCD=jB;return}let r=130-Math.min(70,u.progress*.05)-_e()*55;r=J(r,40,130);const i=r/2+20,a=Cy(r/2,i+o);u.obs.push({t:"gate",x:t,w:ye,cy:a,gap:r,half:i,scored:!1,flash:0})}const Ck=2;function kk(){const e=J(Lk(40),50,110),t=Math.max(40,e-60);return so(t,e)}function Lk(e){return(u.width-(u.birdX+e))/Rm()-Ck}function u4(e,t){return Math.max(1,Math.min(so(45,90),Ek(e,t)))}function Ek(e,t){const n=Rm()+Math.max(0,-t);return(e-(u.birdX+40))/n-Ck}function Sk(e){const t=Math.max(1,Ek(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function Pk(e,t){const n=e+_e()*(u.height-2*e);return t?t.hauteur(n,e):n}function Wh(e="simple",t){const{dirs:o}=z1("bomb");u.obs.push({t:"bomb",x:u.width,y:Pk(22,t),life:0,fuse:t?t.meche():kk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Hh(e="simple",t){const{dirs:o}=z1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:Pk(30,t),life:0,fuse:t?t.meche():kk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function f4(e=!1){u.obs.push({t:"heart",x:u.width,y:22+_e()*(u.height-44),s:e?T5*pn.taille:T5,...e?{rare:!0,battu:0}:{}})}function UI(){const e=ye+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const sg=.02,NI=.03*pn.part;function QI(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=gf()+GB),gf()<u.coeurApres}function jI(){ta("decor");const e=_e(),t=QI();if(e<sg)return u.lives<Co&&!t?f4():u.lives===Co&&e<NI&&YC("coeurRare")?f4(!0):p4(h4(e/sg));p4(h4(Tk(e,sg,1)))}function Tk(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const d4=3;function h4(e){const t=MI(gf()),n=s4(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return rg(n)&&u.mursDus.length<d4&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=i4(n)&&!r(n)?n:null,l}const s=l=>rg(l)&&u.couloirCD>0||i4(l)&&u.porteCD>0||r(l);if(!s(n))return n;rg(n)?u.mursDus.length<d4&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of bf)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=wI(n,t);return s4(Tk(e,a,c),i)}function p4(e){switch(e){case"flottant":case"retour":return BI(e==="retour");case"porte":case"serie":return OI(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=qI(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return Wh("simple");case"gigogne":return Wh("gigogne");case"muette":return Wh("muette");case"carree":return Hh("simple");case"carreeGigogne":return Hh("gigogne");case"carreeMuette":return Hh("muette")}}function GI(e){const{tn:t}=u;if(!t)return;ta("afflux");const n=26,o=n+_e()*(u.height-2*n),r=wk(o,e*so(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(_e()<.5?-1:1)*so(.42,.84),c=Math.atan2(i,s)+a,l=so(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function ky(e){return e.trem!==void 0}function Rv(e,t=Zr){const n=ky(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function Dk(e,t=Zr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Yh(e,t=Ka,n=Zr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(tt.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function Rk(e,t=Zr,n=Ka){for(const o of Rv(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const zI=Math.max(Zr.terniT,Qr.terniT);function VI(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<zI&&t.terni++}const JI=[1,1.5,2];let Bm=1;function rle(){return Bm}function sle(e){JI.includes(e)&&(Bm=e)}function Bk(e){return e*Bm}function WI(e){return e/Math.sqrt(Bm)}let Fk=Ge.echos;function HI(){return Fk}function ile(e){Fk=e}let $k=!1;function YI(){return $k}function ale(e){$k=e}const XI={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Ly={...XI};function Ik(){return Ly}function cle(e){Ly={...Ly,...e}}const _k=4,kl=512,bo=96,qk=1.5,m4=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],KI=7,ZI=9.4,Ok=.9,Uk=1.6,g4=Math.PI*2,Fm=HB;function e_(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function t_(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const n_=1+Fm.irregulier*(Ok+Uk),y4=new Map;function o_(e){let t=y4.get(e);if(t)return t;t=new Float32Array(kl*bo);const n=m4.map(([s,i],a)=>({m:s,a:i,p:V(7,e,a,0)*g4,w:(V(7,e,a,1)-.5)*ZI})),o=m4.reduce((s,[,i])=>s+i,0),r=Array.from({length:KI},(s,i)=>({th:V(7,e,10+i,0)*g4,l:.12+V(7,e,10+i,1)*.25,u0:V(7,e,10+i,2),ul:.25+V(7,e,10+i,3)*.4}));for(let s=0;s<kl;s++){const i=t_(s/kl*4);for(let a=0;a<bo;a++){const c=a/(bo-1)*qk;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*bo+a]=1+Fm.irregulier*(Ok*l/o+Uk*f)}}return y4.set(e,t),t}function r_(e,t,n,o){const r=o_(e),s=e_(t,n)/4*kl,i=Math.min(bo-1.001,Math.max(0,o/qk*(bo-1))),a=Math.floor(s)%kl,c=(a+1)%kl,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*bo+l]+(r[c*bo+l]-r[a*bo+l])*f,p=r[a*bo+l+1]+(r[c*bo+l+1]-r[a*bo+l+1])*f;return h+(p-h)*d}function s_(e,t,n,o){return Math.min(1,Nk(e,t,n,o))**(1/Fm.lent)}function Nk(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(r_(o,e,t,r/n)*n)}function i_(e,t){return Math.min(1,Math.max(0,e)/(n_*t))**(1/Fm.lent)}const a_=32,xf=4,Pe=Math.round(Ge.de/q),c_=Math.round(Ge.fin/q)-Pe,gi=(()=>{const e=Ge.accelere,t=Math.max(q,e.fin-Pe*q),n=c_*q,o=Math.LN2/e.doublement,r=c=>Ge.elan.part*-Math.expm1(-c/Ge.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*q);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function Bv(e){const t=Math.min(1,Math.max(0,e));let n=0,o=gi.length-1;for(;o-n>1;){const i=n+o>>1;gi[i]<=t?n=i:o=i}const r=gi[n],s=gi[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function l_(e){const t=e-Pe;if(t<=0)return 0;const n=gi.length-1;if(t>=n)return 1;const o=Math.floor(t);return gi[o]+(gi[o+1]-gi[o])*(t-o)}function Qk(e){return Pe+Math.round(Bv(e))}function u_(e){return Pe+Bv(e)}function f_(e){return Pe+Math.floor(Bv(e)-1e-6)}function ar(){return Qk(1)}const jk=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Gk(e){return Ge.pas*e/375}function zk(e,t,n,o,r){const s=e>0&&e<n?(V(xf,e,t,0)-.5)*Ge.bouge*r:0,i=t>0&&t<o?(V(xf,e,t,1)-.5)*Ge.bouge*r:0;return[e*r+s,t*r+i]}function d_(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Gu=new Map;function Fv(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Gu.get(o);if(r!==void 0)return r;let s=d_(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,Nk(l-n.x,f-n.y,s,_k))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return Gu.size>=4&&Gu.delete(Gu.keys().next().value),Gu.set(o,s),s}function b4(e,t,n){const o=Math.min(1,e/Ge.elan.part),r=Ge.proche*e+(1-Ge.proche)*o*V(xf,t,n,2);return Qk(r)}function $v(e){return Et.point.coeur*e/re.ecranRef}function x4(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return s_(g*M,y*M,i,_k)}function*Vk(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Ge.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=x4(e,t,l,f,c,n,o,r);if(d>=Ge.morceaux){const h=b4(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,b4(x4(e,t,h,p,1,n,o,r),h,p),1)}}}function h_(e){for(;;){const t=e.next();if(t.done)return t.value}}const zu=new Map,p_=4;function m_(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=zu.get(o);if(r)return r;const s=Gk(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Fv(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=zk(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);h_(Vk({ny:a,sx:l,sy:f},i,n,c,$v(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return zu.size>=p_&&zu.delete(zu.keys().next().value),zu.set(o,h),h}function g_(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function Iv(e,t,n,o,r,s=!1){const i=m_(n,o,r),a=g_(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*Jk(e,t,n,o,r,s=2e3){const i=Gk(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let k=0;k<=a;k++){k&&k%h===0&&(yield);for(let S=0;S<=c;S++){const[P,T]=zk(k,S,a,c,i);f[k*(c+1)+S]=P,d[k*(c+1)+S]=T}}const p=Pe,m=ar()-p,g=Fv(e,t,n),y=new Int32Array(l),b=new Uint8Array(l);yield*Vk({ny:c,sx:f,sy:d},a,n,g,$v(t),(k,S,P,T)=>{y[k*c+S]=P,b[k*c+S]=T},Math.max(1,Math.floor(s/(Ge.bloc*c))));const M=new Uint8Array(l),x=Math.min(1,r);let A=p;for(let k=0;k<l;k++){k&&k%s===0&&(yield);const S=Math.floor(k/c),P=k-S*c,T=S*(c+1)+P,B=(S+1)*(c+1)+P,F=(f[T]+f[B]+f[B+1]+f[T+1])/4,I=(d[T]+d[B]+d[B+1]+d[T+1])/4,$=y[k];if(b[k]){const R=o.rs>0&&Math.hypot(F-o.sx,I-o.sy)<o.rs,U=o.rl>0&&Math.hypot(F-o.mx,I-o.my)<o.rl,O=b[k]===1?x*Ge.envolFin:x;M[k]=R||U||V(xf,S,P,3)<O?1:0}P===c-1&&Math.abs(F-e/2)<a_+i&&(A=Math.max(A,$))}const w=new Int32Array(m+2);for(let k=0;k<l;k++)w[y[k]-p+1]++;for(let k=1;k<w.length;k++)w[k]+=w[k-1];const C=w.slice(0,m+1),E=new Uint32Array(l);for(let k=0;k<l;k++)E[C[y[k]-p]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function _v(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function y_(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function Wk(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Pe+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function b_(e,t){const n=Math.floor(t/e.ny);return Math.floor(V(xf,n,t-n*e.ny,4)*4294967296)}function x_(e){if(e<Pe)return 0;const t=Math.max(Ge.lisere.min/q,Ge.lisere.part*(ar()-Pe));return jk((e-Pe)/t)}function Hk(e){return e<Pe?0:jk((e-Pe)/(Ge.zephyr/q))}function v_(e,t){return t>=e.basFini}function M_(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;_v(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const Ll=(e,t,n)=>Math.max(t,Math.min(n,e)),Vu=(e,t,n)=>e+(t-e)*n,H1=e=>{const t=Ll(e,0,1);return t*t*(3-2*t)},kr=Math.round(re.montee/q),Yk=Math.round((re.montee+re.effondrement)/q);function w_(e){const t=1-re.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(re.accel*o)-1)/(Math.exp(re.accel)-1)}const v4=(()=>{const t=1-(1-(1-re.douceur))/2;return re.accel/(Math.expm1(re.accel)*t)})(),A_=Math.round(Ge.de/q)*q/re.montee,Xk=1.3;function Kk(e,t){const o=Xk*(1-t)/((1-A_)*re.montee)*oc/Math.max(1e-6,e);return Ll((o-v4)/(1-v4),0,1)}function Zk(e,t){return t*e+(1-t)*w_(e)}function C_(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;Zk(s,t)<e?n=s:o=s}return(n+o)/2}const oc=re.effondrement+re.entree;function k_(){const e=re.seuil,t=re.ecranRef,n=wd({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/re.rMontee),r=Math.log(e.r*n/re.rMontee)/o,s=re.montee+oc,i=Kk(o,Et.point.coeur/re.rMontee),a=Math.min(re.montee+C_(r,i)*oc,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/q);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*q,ajout:c}}const Tt=k_(),Gn=Math.round((re.montee+oc)/q)+Tt.ajout;function kt(e){const t=e*q;if(t<=Tt.a)return e;const n=t-Tt.a;if(n>=Tt.horloge)return e-Tt.ajout;const o=Tt.duree/Tt.horloge,r=Math.PI*n/Tt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Tt.a+Tt.duree*i/Math.PI)/q}const $c={milieu:Tt.milieu,b:Tt.a+Tt.duree};function L_(e){const t=kt(e)*q-Tt.a;return t>0&&t<Tt.duree?Math.sin(Math.PI*t/Tt.duree)**2:0}const wc=Math.round((Tt.a+Tt.horloge/2)/q);function eL(e){const t=kt(e)*q;return 1-H1((t-(Tt.milieu-re.seuil.eteint))/re.seuil.eteint)}const Ey=Math.round(Ge.de/q);function qv(e){return H1((kt(e)*q-re.montee)/oc)}function E_(e){const t=kt(e)*q;if(t<re.montee)return{phase:"montee",part:Math.max(0,t/re.montee)};const n=t-re.montee;if(n<re.effondrement)return{phase:"effondrement",part:n/re.effondrement};const o=n-re.effondrement;return o<re.entree?{phase:"entree",part:o/re.entree}:{phase:"tube",part:0}}function lo(e){const t=kt(e)*q;return{montee:Ll(t/re.montee,0,1),effondrement:Ll((t-re.montee)/re.effondrement,0,1),entree:Ll((t-re.montee-re.effondrement)/re.entree,0,1)}}function wd(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function S_(e,t,n){const o=lo(e).montee,r=t.h/re.ecranRef,s=re.rMontee*r,i=wd(t,n),a=lo(Ey).montee;let c=e>=Ey?Vu(Et.point.coeur*r,s,((o-a)/(1-a))**Xk):0;const l=Ll((kt(e)*q-re.montee)/oc,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*Zk(l,Kk(g,Et.point.coeur/re.rMontee)))}const f=H1(l_(e))**2,d=Vu(t.x+t.w*re.x,t.x+t.w/2,f),h=Vu(t.y+t.h*re.y,t.y+t.h/2,f),p=ar()*q,m=H1((kt(e)*q-p)/Math.max(q,re.montee+oc-p));return{x:Vu(d,n.x,m),y:Vu(h,n.y,m),r:c}}const Sy=Ue.cadre,P_=(e,t,n)=>Math.max(t,Math.min(n,e)),hh=(e,t,n)=>e+(t-e)*n,El=Pe,tL=Gn-Math.round(Sy.avance/q),nL=Gn-1,T_=1.5;function D_(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=P_(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:hh(d,p,y/g),y0:hh(h,m,y/g),x1:hh(d,p,(y+1)/g),y1:hh(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function R_(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function B_(e,t,n,o){return e.map((r,s)=>{const i=R_(r);return{...r,tb:Math.min(nL,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:V(5,s,0,1)<Math.min(1,Sy.envol*Bk(Sy.densite))}})}function F_(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(nL,Math.max(i.tb,n))}})}function $_(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const $m=(e,t,n)=>Math.max(t,Math.min(n,e)),ji=e=>{const t=$m(e,0,1);return t*t*(3-2*t)};function I_(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const __=I_(.2,.7,.3,1),Gl=rn.attente,vf=Gl+rn.recul,Gi=vf+rn.monde,oL=Gi+rn.fermeture,q_=Math.max(oL+rn.stick,rn.duree),es={monde:[vf,Gi],fermeture:[Gi,oL],main:vf},O_=Math.round(q_*60),U_=ar(),ig=[[1,1],[.936,.9],[.851,.8],[.768,.7],[.655,.6],[.458,.5],[.234,.4],[.083,.3],[.014,.2],[.001,.1],[0,0]];function M4(e){const t=$m(e,0,1);for(let n=1;n<ig.length;n++){const[o,r]=ig[n-1],[s,i]=ig[n];if(t>=s)return i+(r-i)*(t-s)/Math.max(1e-9,o-s)}return 0}function N_(e){const t=1-rn.dernierNoir,n=M4(rn.noirRestant);return e<t?M4(1-e/t*(1-rn.noirRestant)):n*(1-$m((e-t)/rn.dernierNoir,0,1))}function Os(e){return e<=Gl?Gn:e<vf?Gn+(U_-Gn)*ji((e-Gl)/rn.recul):e<Gi?u_(N_((e-vf)/rn.monde)):Pe}function rL(e){if(!(e>Pe))return Gi;if(e>Gn)return 0;let t=0,n=Gi;for(let o=0;o<40;o++){const r=(t+n)/2;Os(r)<e?n=r:t=r}return n}function sL(e){return 1-ji((e-Gi)/rn.fermeture)}function Ov(e){return e>=Gi}function Q_(e){return 1-qv(Os(e))}function j_(e){const t=lo(Os(e));return t.entree>0?0:1-t.effondrement}function iL(e){return 1-ji((e-Gl)/1)}function G_(e,t=!1){return ji(t?(e-Gl)/.6:(e-Gl)/rn.parait)}function z_(e,t){return 1-ji((e-t)/rn.lisere)}function V_(e,t,n=!1){return n?e>=es.main?1:0:__((e-t)/rn.piece)}function J_(e,t=!1){return t?e>=es.main:Ov(e)}function W_(e){return $m((e-es.main)/rn.stick,0,1)}function Us(e=u){return e.gcPhase!=="none"}function La(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function H_(e=u){return e.gcPhase==="montee"&&e.gcT>=Ey||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Hr(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function ts(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*q:0}function Py(e=u){return e.gcPhase==="retour"&&ts(e)>=es.main}const ag=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function zl(e){const t=lo(e),n=Oe.zephyr,o=Math.max(ag((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,ag(t.effondrement/n.peurEn));return o+(n.peurTube-o)*ag((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function Y_(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return j_(ts(e));case"effondrement":return 1-lo(e.gcT).effondrement;default:return 0}}function yr(e=u){return e.gcPhase==="retour"?Q_(ts(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-qv(e.gcT)}function X_(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=El+Ue.relais;case"retour":return!J_(ts(e),t);default:return!0}}function Vl(e,t=u){return La(t)||Us(t)&&t.gcPremier.coupe[e]}function K_(e,t=u){const n=t.gcPremier.depart[e];if(!Us(t)||n<0)return null;const o=(t.gcT-n)*q/Ue.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function zi(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(He.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Im(){return Math.min(u.width,u.height)}function on(){return Im()*yn.coeur/iv}function Z_(){return Im()*.174}function Uv(){return Im()*yn.portee/iv}function w4(){return Im()*yn.rupture/iv}function eq(){return u.currentSpeed*(yn.vit/2.4)}function Jl(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=J((e-t.x)/Z_(),0,1);return n+(1-n)*o}function Ps(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function tq(e,t,n){JC(e,t,n)}function aL(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Ty(e,t){const n=e.w??ye,o=xd(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(aL(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function Ts(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function A4(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ye)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*Jl(e.x),y=(l-(e.pvy??l))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),Ts(x)}function nq(e,t){const n=e.x+(e.w??ye)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(A4(e,n,(i+a)/2,e.w??ye,a-i,1)),l-c>3&&t.push(A4(e,n,(c+l)/2,e.w??ye,l-c,-1))}function _m(){const{braise:e}=u;e&&(Qr.tremble>0?e.trem=0:cL())}function cL(){const{braise:e}=u;if(!e)return;const t=Qr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Ts({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(Ts({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}Rk(e,t,Oi),u.braise=null}function oq(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Ts({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Ac(){const{relic:e}=u;e&&(Zr.tremble>0?e.trem=0:lL())}function lL(){const{relic:e}=u;if(!e)return;const t=Zr,n=e.s*.6-wm/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Ts({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(Ts({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}Rk(e),u.relic=null}function rq(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!vv(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,Ac(),_m())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/Gh),s=e+on()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=yn.fond*r*u.slowMul;u.birdX=Math.min(e-Re,u.birdX+a/l*f),u.birdY=J(u.birdY+c/l*f,gn+Re,t-gn-Re);const d=Math.min(1,u.tnWarn/Gh);u.tnScroll=1-(1-P5)*(1-(1-d)*(1-d)),u.tnWarn>=Gh&&(u.tn={x:e+on()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=eq()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=J(o,-.5,yn.chase)*u.slowMul,n.y=J(n.y,on(),t-on()),n.ring+=.05*u.slowMul,n.x<-on()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/kB)),u.tnScroll=1-(1-P5)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",yd(u,"tn"))}function sq(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Uv()),c=Math.max(0,yn.force-yn.fond),l=(yn.fond+c*Math.pow(a,yn.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=J(u.birdX,Re,n-Re),u.birdY=J(u.birdY,gn+Re,o-gn-Re),i<on()?u.invulnTimer>0||W1.actif?(u.birdX=J(u.birdX-r/i*(on()+6),Re,n-Re),u.birdY=J(u.birdY-s/i*(on()+6),gn+Re,o-gn-Re),!1):(e(),!0):!1}function C4(e,t,n){JC(e,t,n)}function iq(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||Hr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=$a(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||Hr(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of xd(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(C4(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&Sk(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(C4(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=$a(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function aq(){const{tn:e}=u;if(!e)return;const t=Uv()*1.1,n=on(),o=[];for(const r of u.obs){if(r.dead||Ps(r))continue;const s=e.x-wv(r),i=e.y-Av(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){k4(r)&&(Ty(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*yn.frag*.06*u.slowMul,(a<w4()||r.fat>=1||k4(r))&&(Ty(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){oq(r,o),r.dead=!0;continue}}}else tq(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<w4()){nq(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function k4(e){const t=e.w??ye;return e.x+t>u.width||e.x<u.birdX+S5.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=S5.pas)}function cq(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(GI(on()),u.tnAffluxT=CB):u.tnAffluxT=0}const ph=()=>{},Cc={onDeath:ph,onLaunch:ph,onRelicCaptured:ph,onStake:ph};function uL(e){Object.assign(Cc,e)}const fL={relics:!1};function U0(e){return`Niveau ${e}`}const dL=[1,1.5,2,2.5,3];function Mf(e){return dL[e-1]??1}function Wl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const lq=120,hL=lq+350,uq=600,fq=1e3,dq=hL+uq+fq,mh=new WeakMap;function hq(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function pq(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&mh.set(e,(mh.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=U0(t),o.append(r),o.setAttribute("aria-label",n?`${U0(t)} réussi`:U0(t)),!(e instanceof HTMLElement))return;const s=e,i=mh.get(s)??0,a=()=>mh.get(s)===i&&s.isConnected;hq(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},hL)})}function mq(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Ns(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function kc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=K.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&pq(o,K.active?K.level:null,t)}let Dy=-1,Y1=-1,wf=-1,Ry=null,cl=Co;const Le={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let ko=null;const rc=()=>D("taw")?.querySelector(".g-head h2")??null;function Gr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Le.chiffres.get(e);if(r?.size){ae(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function gq(){Dy=-1,Y1=-1,wf=-1,Ry=null,cl=Co,Qv()}function qm(){const e=Math.floor(u.score);e!==Dy&&(Dy=e,Gr("tawScore",e));const t=Math.floor(u.souffle);t!==Y1&&(Y1=t,Gr("tawSouffle",t));const n=u.avale.rougit>0;n!==Ry&&(Ry=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==wf&&(wf=o,Vi())}function Vi(){const e=Math.max(0,u.lives);e>Co&&(cl=Mv),Ns("tawLives",e,cl,cl-Co),Nv(),cl>Co&&e<=Co&&vq()}function Nv(){const e=D("tawLives");if(!e||!Le.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Le.coeurs.has(t.length-1-o)))}function pL(){const e=rc();if(!e)return[];if(ko===null){ko=e.textContent??"",e.setAttribute("aria-label",ko),ae(e);for(const t of ko){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function By(e){switch(e.sorte){case"coeur":Le.coeurs.add(e.rang),Nv();return;case"lettre":{Le.lettres.add(e.rang),pL()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Le.chiffres.get(e.id)??new Set;t.add(e.rang),Le.chiffres.set(e.id,t);const n=D(e.id);n&&Gr(e.id,n.textContent??"");return}case"case":Le.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Le.nom=!0,rc()?.classList.add("parti");return}}function mL(){return[...ko??rc()?.textContent??""].length}function yq(e){switch(e.sorte){case"coeur":return Le.coeurs.has(e.rang);case"lettre":return Le.nom||Le.lettres.has(e.rang);case"chiffre":return Le.cases.has(e.id)||!!Le.chiffres.get(e.id)?.has(e.rang);case"case":return Le.cases.has(e.id);case"nom":return Le.nom}}function bq(){return Le.coeurs}function Ad(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Cd(e){if(e.sorte==="lettre"){const t=rc();if(!t||e.rang<0)return null;if(ko!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Le.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function xq(e,t=!0){if(!Le.coeurs.delete(e)||(wf=Math.max(0,u.lives),Vi(),!t))return;const n=Ad(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function L4(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function gL(){return Le.coeurs.size>0||Le.lettres.size>0||Le.chiffres.size>0||Le.cases.size>0||Le.nom}function Qv(){if(!gL())return;const e=Le.coeurs.size>0,t=[...Le.chiffres.keys()];if(Le.coeurs.clear(),Le.lettres.clear(),Le.chiffres.clear(),e&&Nv(),ko!==null){const n=rc();n&&(n.textContent=ko,n.removeAttribute("aria-label")),ko=null}for(const n of t){const o=D(n);o&&Gr(n,o.textContent??"")}for(const n of Le.cases)L4(D(n));Le.cases.clear(),Le.nom&&L4(rc()),Le.nom=!1}const cg=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let lg=!1;function yL(e){if(e===null){if(!lg)return;lg=!1;for(const s of cg)D(s)?.style.removeProperty("opacity");const r=rc();r&&ko!==null&&!gL()&&(r.textContent=ko,r.removeAttribute("aria-label"),ko=null);return}lg=!0;const t=pL(),n=t.length+cg.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n,r)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),cg.forEach((r,s)=>o(D(r),t.length+s))}function vq(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{cl=Co,Vi()},{once:!0}))}function Mq(){wf=Math.max(0,u.lives),Vi();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>Co?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function d0(e){Y1=e,Gr("tawSouffle",e)}function wq(){const e=D("tawSouffle");e&&(Ya(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function kd(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&Ya(t,"bump"))}function bL(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||La(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!Vl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!Vl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const Aq=60;function Cq(){const e=Md(),t=s9(Na(N.heure,{trou:0,defi:N.etats.defi},0,e),e);return{jour:fb(t,i9),gris:fb(t,nV),nuit:t.nuit,teinte:a9(t.nuit)}}let Af=1;function Qs(){return Af}function jv(e,t=1){const n=e.canvas;Af>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-Af)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let E4=-1;function kq(e=document.documentElement){const t=Cq(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*Aq),r=t.nuit>0;if(o===E4&&r===e.classList.contains("nuit"))return;if(E4=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);Af=1;return}const s=Na(N.heure,{trou:0,defi:N.etats.defi},0,Md()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),Af=Number((t.teinte*100).toFixed(1))/100}const X1=new Map;function Gv(e,t=Qs()){const n=Math.min(1,mC.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=X1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,X1.set(o,r)),r}function Om(e,t=Qs()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function Ln(e,t=Qs()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=X1.get(n);return o||(o=`#${Om([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,X1.set(n,o)),o}function zv(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!Vl("bleue")}function Vv(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!Vl("rouge")}function K1(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function gh(e,t){return e+Math.random()*(t-e)}function Lq(e){if(e<0||e>=dt.duree)return 0;if(e<dt.montee)return e/dt.montee;const t=(e-dt.montee)/(dt.duree-dt.montee);return 1-t*t*(3-2*t)}function Eq(e){const t=Math.round(gh(dt.vieMin,dt.vieMax)),n=gh(dt.elanMin,dt.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:gh(-.15,.15),vie:t,vieMax:t,r:gh(dt.rMin,dt.rMax),cote:e}}function Sl(e){if(e<0)return 0;const t=Math.min(1,e/dt.course);return(1-Math.cos(Math.PI*t))/2}function S4(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=dt.course&&(r=-1,o=0)):o>=0&&(o++,n=Lq(o),o>=dt.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-dt.tombe)),{presence:n,t:o,pret:t,c:r}}function P4(e,t){if(!(t<0||t>=dt.emission))for(let n=0;n<dt.debit;n++)u.nueeGrains.push(Eq(e))}function Sq(){const e=Du(),t=S4({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(zv()||K1(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=S4({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(Vv()||K1(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,P4("bleue",u.nueeBleueT),P4("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=dt.frein,s.vy=Math.max(-.35,Math.min(dt.erranceMax,s.vy+(Math.random()-.5)*dt.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const T4=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Pq={bleue:T4(Ui),rouge:T4(Pu)};function ba(e,t=1){const[n,o,r]=Om(Pq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Fy=et.coudeTrait,Ju=Fy*.9;function ug(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function D4(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(sc(e,t+(n-t)*i/s,o));return r}function Tq(e,t,n){const o=Jv(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(ug(e,D4(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),ba(t.cote),Fy),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));ug(e,D4(t,t.sBas,i,o),ba(t.cote),Fy)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=ll(t,i,n),l=ll(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?sc(t,t.sBas,o):[a.x,a.y],h=l?sc(t,t.sHaut,o):[f.x,f.y];let p=ba(t.cote),m=Ju;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=ba(t.cote,1-.75*Math.min(1,g)),m=Ju+(.5-Ju)*Math.min(1,g)}else{const g=CL(t,i,n);g>0&&(p=ba(t.cote,1-.5*g),m=Ju+(.6-Ju)*g)}ug(e,[d,h],p,m)}}function Dq(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)Tq(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=ba(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=ba(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function ft(e,t){return e+Math.random()*(t-e)}const ot={w:et.ref,bord:0,r:et.coudeR,cote:et.coudeCote,rb:et.coinBas,bas:et.basLong};function Rq(e){Object.assign(ot,e)}function Ld(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function xL(e=ot){const t=Ld(e);return t.total>0?t.droit/t.total:1}function Bq(e=ot){const t=Ld(e);return t.total>0?(t.droit+t.arc)/t.total:1}function Fq(e,t=ot){const n=Ld(t),o=n.droit+n.arc+n.cote*et.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function Ia(e,t,n=ot){const o=Ld(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function $q(e,t){return Ia(e,Sl(t)).x/ot.w}function Iq(e,t){return Ia(e,Sl(t)).y}function Um(e){u.filetGrains.length<et.max&&u.filetGrains.push(e)}function _q(e,t){const n=$q(e,t),o=Iq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<et.traineeDebit;s++){const i=Math.round(ft(22,46));Um({cote:e,u:n,y:o+ft(-1,1),vx:r*ft(0,.35),vy:ft(-.25,.45),vie:i,vieMax:i,r:ft(.6,1.5)})}}function qq(e){const t=Ia(e,1),n=t.x/ot.w,o=e==="bleue"?1:-1;for(let r=0;r<et.bris;r++){const s=Math.round(ft(20,40));Um({cote:e,u:n,y:t.y,vx:o*ft(.2,1.4),vy:ft(-.8,1.4),vie:s,vieMax:s,r:ft(.8,1.8)})}}function Oq(e){if(Nq(e),Math.random()>et.fumee)return;const t=Math.round(ft(50,95)),n=ft(.01,.49);Um({cote:e,u:e==="bleue"?n:1-n,y:ft(-1,1),vx:ft(-.12,.12),vy:ft(-.22,.22),vie:t,vieMax:t,r:ft(.6,1.7)})}function Uq(e,t){const n=ot.bord+t;return{u:(e==="bleue"?n:ot.w-n)/ot.w,y:ot.r+Math.random()*ot.cote}}function Nq(e){if(ot.cote<=0||Math.random()>et.fumeeCote)return;const t=Math.random()<.5,n=Uq(e,t?-ft(1,3):ft(1,4)),o=Math.round(ft(50,95)),r=e==="bleue"?1:-1;Um({cote:e,u:n.u,y:n.y,vx:r*(t?-ft(.02,.1):ft(.05,.3)),vy:ft(-.15,.15),vie:o,vieMax:o,r:ft(.6,1.7),pale:t?1:et.dedans})}function Qq(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,Sl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-et.coudeTombe),r.a===0&&(r.e=0))}function jq(e){if(u.injecting)return null;const t=K_(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function Gq(){const e=Z();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(Qq(n,o,r,jq(n)),e)continue;o>0&&_q(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&qq(n),r&&o<0&&Oq(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/et.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const R4=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),zq={bleue:R4(Ui),rouge:R4(Pu)};function Ea(e,t){const[n,o,r]=Om(zq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let B4=null,vL=0,fs=null,Z1=!1;function Vq(){if(!fs)return null;const e=fs.y0-fs.oy;return{yF:e,r:ot.r,haut:e+ot.r,bas:e+ot.r+ot.cote,xG:ot.bord-fs.ox,xD:ot.w-ot.bord-fs.ox}}let yh=null;function Jq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;vL=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(fs={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return Rq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(et.basLong,(t/2-m-f)/2))}),d}function Wq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=Jq(e,t,n);if(e!==B4&&(B4=e,yh=e.getContext("2d"),Z1=!1),!yh)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,Z1=!1),yh.setTransform(r,0,0,r,0,0),{c:yh,w:t,h:n,y0:o}}function F4(e,t,n,o){const r=Ia(t,Sl(n)),s=r.x,i=o+r.y,a=Sl(n),c=Sl(Math.max(0,n-et.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const b=Ia(t,c+(a-c)*y/l),M=Ia(t,c+(a-c)*(y+1)/l),x=(y+1)/l;e.strokeStyle=Ea(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=vr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,Ea(t,1)),h.addColorStop(.45,Ea(t,.55)),h.addColorStop(1,Ea(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function ep(e){const t=u.coudes[e];return t.a>0&&t.e>xL()}function Hq(){return!ep("bleue")&&!ep("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function $4(e,t,n){const o=u.coudes[t],r=xL();if(!ep(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=Bq(),c=Ld(ot),l=(c.droit+c.arc+c.cote*et.fonduDepuis)/c.total,f=(A,w,C)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/C)),k=[];for(let S=0;S<=E;S++){const P=Ia(t,A+(w-A)*S/E);k.push({x:P.x,y:n+P.y})}return k},d=A=>{e.beginPath(),A.forEach((w,C)=>C===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=vr(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,l),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=et.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=Ea(t,s),e.lineWidth=et.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=l)return;const x=f(l,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=l+(i-l)*(A+.5)/(x.length-1),C=1-Fq(w),E=[x[A],x[A+1]];e.strokeStyle=g(o.a*C),e.lineWidth=et.coudeGomme,d(E),e.stroke(),e.strokeStyle=Ea(t,s*C),e.lineWidth=et.coudeTrait,d(E),e.stroke()}}function I4(e,t){if(!e)return;const n=ep(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(ot.bord+ot.r-vL).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function _4(){const e=Wq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");I4(s,"bleue"),I4(i,"rouge");const a=Hq()||La();if(!(a&&!Z1)&&(t.clearRect(0,0,n,o),Z1=!a,!a)){$4(t,"bleue",r),$4(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*et.grainAlpha*(c.pale??1);t.fillStyle=Ea(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&F4(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&F4(t,"rouge",u.nueeRougeC,r),fs&&Dq(t,fs.ox,fs.oy),jv(t)}}function Yq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function $y(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[C,E]=Ed(M,x,A,w,s,i),k=Math.hypot(C-s,E-i);k<c&&(c=k,a=b)}const[l,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const C=e[A],E=x[x.length-1];if((C[0]!==E[0]||C[1]!==E[1])&&x.push(C),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Nm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Iy(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function Cf(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function Ed(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function fg(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),b=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const Xq=[];function ML(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:Xq}function N0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function Kq(e,t,n){const o=e/2,r=t/2;let s=t*nn.hauteur/2,i=s*nn.rapport;i>e*nn.largeur/2&&(i=e*nn.largeur/2,s=i/nn.rapport);const a=[];for(let p=2;p<=nn.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+nn.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function Zq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function eO(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)l.push(h),f.push(M);else if(p<=0){const x=p/(p-b);l.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);l.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[l,f]}function q4(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const O4=(e,t)=>(e+1048576)*2097152+(t+1048576);function tO(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function nO(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*nn.desordre)*t,i+(y+.5+(n()-.5)*nn.desordre)*t])}const d=nn.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[k,S]of f)y=Math.min(y,Math.floor(k/d)),b=Math.min(b,Math.floor(S/d)),M=Math.max(M,Math.floor(k/d)),x=Math.max(x,Math.floor(S/d));const A=M-y+1,w=x-b+1,C=Array.from({length:A*w},()=>[]);f.forEach(([k,S],P)=>{C[(Math.floor(S/d)-b)*A+Math.floor(k/d)-y].push(P)});const E=[];return f.map((k,S)=>{let P=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const B=Math.floor(k[0]/d),F=Math.floor(k[1]/d);E.length=0;for(let $=-1;$<=1;$++)for(let R=-1;R<=1;R++){const U=B+$-y,O=F+R-b;if(U<0||O<0||U>=A||O>=w)continue;const W=C[O*A+U];for(const j of W){const Y=f[j];j!==S&&Math.abs(Y[0]-k[0])<=d&&Math.abs(Y[1]-k[1])<=d&&E.push(j)}}E.sort(($,R)=>$-R);let I=q4(P,k);for(const $ of E){const R=f[$];if(P.length<3||Math.hypot(R[0]-k[0],R[1]-k[1])<1e-6)continue;const U=R[0]-k[0],O=R[1]-k[1];U*U+O*O>4*I*(1+1e-9)+1e-6||([P,T]=eO(P,T,k,R,$),I=q4(P,k))}return{x:k[0],y:k[1],poly:P,nb:T}})};let p=h();for(let y=0;y<nn.detente;y++)f=p.map((b,M)=>b.poly.length>=3?tO(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let C=-1;C<=1;C++){const E=m.get(O4(M+w,x+C));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(O4(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function oO(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function wL(e,t){return Math.max(nn.passage*e,2*t+1+2*nn.ploieMin)}const AL=e=>e/2-1,bh=3;function U4(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function rO(e,t,n,o,r,s,i,a=nn.voronoi){const c=Kq(e,t,r),l=o==="voronoi"?nO(c,n*a,r):Zq(c,e,t,n),f=l.map(z=>z.poly.length>=3&&c.dedans(z.x,z.y)),d=wL(o==="voronoi"?n*a:n,s),h=(z,Q)=>{const X=l[z],te=X.nb[Q];return te>=0&&!!f[te]&&oO(X,Q)>=d},p=(z,Q)=>{const X=l[z].nb[Q];return X<0||!f[X]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((z,Q)=>{if(!f[Q]||m[Q]>=0)return;const X=g.length;let te=0;m[Q]=X;for(const se=[Q];se.length;te++){const pe=se.pop();l[pe].nb.forEach((xe,Ne)=>{h(pe,Ne)&&m[xe]<0&&(m[xe]=X,se.push(xe))})}g.push(te)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],C=0;if(l.forEach((z,Q)=>{if(!f[Q]||m[Q]!==y)return;const X=z.poly.length,te=se=>{const[pe,xe]=z.poly[se],[Ne,ze]=z.poly[(se+1)%X];return p(Q,se)&&xe-ze>=Math.abs(Ne-pe)&&xe>ze};for(let se=0;se<X;se++){if(!te(se)||te((se-1+X)%X))continue;let pe=se;for(;te((pe+1)%X)&&(pe+1)%X!==se;)pe=(pe+1)%X;const xe=z.poly[se],Ne=z.poly[(pe+1)%X],ze=xe[1]-Ne[1],Ce=AL(n);if(Ce<i+2||ze<2*Ce+2||Math.abs(Ne[0]-xe[0])>.6*ze)continue;const wn=Math.min(Math.max(z.y,Ne[1]+Ce+1),xe[1]-Ce-1),Ie=(xe[0]+Ne[0])/2+Math.abs(wn-t/2)*3;if(Ie>=A)continue;const Ee=at=>[xe[0]+(Ne[0]-xe[0])*(xe[1]-at)/ze,at],Kt=Ee(wn-Ce),Zt=Ee(wn+Ce),Nt=Math.max(Kt[0],Zt[0])+Ce+1;T(z.poly,Nt,Kt[1],Zt[1])&&P(Q,se,pe,Math.min(Kt[0],Zt[0])-.5,wn-Ce-bh,wn+Ce+bh)&&(A=Ie,b=Q,M=se,x=pe,w=[Kt,Zt],C=Nt)}}),b<0)return null;{const z=l[b],Q=z.poly.length;if(x!==M){const X=[];for(let pe=0;pe<Q;pe++)(M<=x?pe>M&&pe<=x:pe>M||pe<=x)||X.push(pe);const te=X.map(pe=>z.poly[pe]),se=X.map(pe=>pe===M?-1:z.nb[pe]);M=X.indexOf(M),z.poly=te,z.nb=se}}const E=new Uint8Array(l.length);E[b]=1;for(const z=[b];z.length;){const Q=z.pop();l[Q].nb.forEach((te,se)=>{h(Q,se)&&!E[te]&&(E[te]=1,z.push(te))})}l.forEach((z,Q)=>{E[Q]||(f[Q]=!1)});const k=new Int32Array(l.length).fill(-1),S=[];l.forEach((z,Q)=>{f[Q]&&(k[Q]=S.length,S.push({x:z.x,y:z.y,poly:z.poly,nb:[]}))});function P(z,Q,X,te,se,pe){for(let xe=0;xe<l.length;xe++){if(!f[xe]||m[xe]!==y)continue;const Ne=l[xe],ze=Ne.poly.length;for(let Ce=0;Ce<ze;Ce++)if(!h(xe,Ce)&&!(xe===z&&(Q<=X?Ce>=Q&&Ce<=X:Ce>=Q||Ce<=X))&&U4(Ne.poly[Ce],Ne.poly[(Ce+1)%ze],te,se,pe))return!1}return!0}function T(z,Q,X,te){return[X+s,(X+te)/2,te-s].every(se=>Cf(z,Q,se)&&iO(z,Q,se)>=s)}const B=[];l.forEach((z,Q)=>{if(!f[Q])return;const X=k[Q];S[X].nb=z.nb.map((te,se)=>h(Q,se)?k[te]:(te>=0&&f[te]&&te>Q&&B.push({base:[z.poly[se],z.poly[(se+1)%z.poly.length]],cases:[X,k[te]]}),-1))});const F=[],I=l[b],$=I.poly[M],R=I.poly[(M+1)%I.poly.length];l.forEach((z,Q)=>{f[Q]&&z.poly.forEach((X,te)=>{!p(Q,te)||Q===b&&te===M||F.push({a:X,b:z.poly[(te+1)%z.poly.length],i:k[Q],pris:!1})})});const U=(z,Q)=>Math.abs(z[0]-Q[0])<.01&&Math.abs(z[1]-Q[1])<.01,O=[$,R];let W=R,j=[R[0]-$[0],R[1]-$[1]];for(let z=0;z<=F.length&&!U(W,$);z++){let Q=null,X=1/0;for(const te of F){if(te.pris||!U(te.a,W))continue;const se=[te.b[0]-te.a[0],te.b[1]-te.a[1]],pe=Math.atan2(j[0]*se[1]-j[1]*se[0],j[0]*se[0]+j[1]*se[1]);pe<X&&(X=pe,Q=te)}if(!Q)return null;Q.pris=!0,O.push(Q.b),W=Q.b,j=[Q.b[0]-Q.a[0],Q.b[1]-Q.a[1]]}if(!U(W,$))return null;O[O.length-1]=$;for(const z of F)z.pris||B.push({base:[z.a,z.b],cases:[z.i,z.i]});const{haut:Y,bas:ee}=$y(O,w),le=[Y,ee].map(z=>{const[Q,X,te]=z,se=Math.hypot(X[0]-Q[0],X[1]-Q[1])<nn.recolle,[pe,xe]=se?[X,te]:[Q,X];return xe&&xe[0]-pe[0]<-.5*Math.abs(xe[1]-pe[1])?null:pe});if(!le[0]||!le[1]||(w=[le[0],le[1]],!T(I.poly,C,w[0][1],w[1][1])))return null;{const z=Math.min(w[0][0],w[1][0])-.5,Q=w[0][1]-bh,X=w[1][1]+bh;for(let te=1;te<O.length;te++)if(U4(O[te-1],O[te],z,Q,X))return null}return{cases:S,cote:n,entree:k[b],contour:aO(O,r),bouche:w,xEntree:C,fixes:B,grille:null,creusage:{suite:nn.suite,porte:nn.porte}}}function sO(e,t,n,o,r,s){const i=n,a=AL(n);if(a<r+2)return null;const c=wL(n,o),l=Math.min(t*ca.hauteur/2,e*ca.largeur/2),f=Math.max(2,Math.floor(l/i-ca.coeur)),d=R=>(ca.coeur+R-1)*i,h=[1,ca.premier];for(let R=2;R<=f;R++){const U=h[R-1],O=2*Math.PI*(d(R)+i/2)/U,W=2*d(R)*Math.sin(Math.PI/(2*U));h.push(O>ca.dedouble*i&&W>=c?U*2:U)}const p=[0];for(let R=1;R<=f;R++)p.push(p[R-1]+h[R-1]);const m=h[f],g=(R,U)=>{const O=h[R];return p[R]+(U%O+O)%O},y=R=>m/h[R],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=R=>A+(R%m+m)%m*x,C=(R,U)=>{const O=w(U);return[b+R*Math.cos(O),M+R*Math.sin(O)]},E=(R,U)=>[b+R*Math.cos(U),M+R*Math.sin(U)],k=(R,U,O)=>{const W=Math.max(2,Math.ceil((O-U)*x*R/4)),j=w(U),Y=[C(R,U)];for(let ee=1;ee<W;ee++)Y.push(E(R,j+(O-U)*x*ee/W));return Y.push(C(R,O)),Y},S=d(f+1),P=Math.asin(a/S),T=E(S,Math.PI-P),B=E(S,Math.PI+P),F=()=>{const R=Math.max(1,Math.ceil((x/2-P)*S/4)),U=w(0),O=w(1),W=[C(S,0)];for(let j=1;j<R;j++)W.push(E(S,U+(Math.PI-P-U)*j/R));W.push(T,B);for(let j=1;j<R;j++)W.push(E(S,Math.PI+P+(O-Math.PI-P)*j/R));return W.push(C(S,1)),W},I=[];{const R=d(1),U=y(1),O=Array.from({length:ca.premier},(W,j)=>k(R,j*U,(j+1)*U));I.push({x:b,y:M,poly:O.map(W=>W[0]),nb:O.map((W,j)=>g(1,j)),arcs:O,fin:O.flatMap(W=>W.slice(0,-1))})}for(let R=1;R<=f;R++){const U=h[R],O=y(R),W=d(R),j=d(R+1);for(let Y=0;Y<U;Y++){const ee=Y*O,le=ee+O,z=[],Q=[],X=[];if(R===f){const Ne=R===f&&Y===0?F():k(j,ee,le);z.push(Ne[0]),Q.push(-1),X.push(Ne)}else{const Ne=h[R+1]/U,ze=y(R+1);for(let Ce=0;Ce<Ne;Ce++){const wn=k(j,ee+Ce*ze,ee+(Ce+1)*ze);z.push(wn[0]),Q.push(g(R+1,Y*Ne+Ce)),X.push(wn)}}z.push(C(j,le)),Q.push(g(R,Y+1)),X.push(null),z.push(C(W,le)),Q.push(R===1?0:g(R-1,Math.floor(Y*h[R-1]/U))),X.push(k(W,ee,le).reverse()),z.push(C(W,ee)),Q.push(g(R,Y-1)),X.push(null);const te=[];z.forEach((Ne,ze)=>{const Ce=X[ze];Ce?te.push(...Ce.slice(0,-1)):te.push(Ne)});const se=w(ee)+O*x/2,[pe,xe]=E((W+j)/2,se);I.push({x:pe,y:xe,poly:z,nb:Q,arcs:X,fin:te})}}const $=[];for(let R=0;R<m;R++){const U=I[g(f,R)].arcs?.[0];$.push({base:U,graine:s(),chute:s(),rebours:!1})}return{cases:I,cote:n,entree:g(f,0),contour:$,bouche:[B,T],xEntree:Math.max(B[0],T[0])+a+1,fixes:[],grille:null}}function iO(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=Ed(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function aO(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function cO(){const e=Vq();if(e)return e;const t=u.width,n=u.height,o=et.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-We,xD:t+We}}let tp=0;const _y=(e,t,n)=>e+(t-e)*n,lO=(e,t,n)=>{const o=J((n-e)/(t-e),0,1);return o*o*(3-2*o)},At=(e,t)=>e+Math.random()*(t-e),me=(e,t)=>e.pts[t],Hl=e=>e.cote==="bleue"?-1:1;function uO(e){const t=J(e,0,1);return J(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function fO(e){let t=Yl(e);const n=Yv(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Xv(t,n),o++;return Math.max(1,o)}function Jv(e){if(e.cote==="bleue")return e.bord0+u.dlXG+We;const t=u.dlLab,n=u.width+We;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function sc(e,t,n){if(t<e.arc){const o=-Math.PI/2+Hl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function ll(e,t,n){const o=me(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function dO(e,t){return lO(e.necrose,e.cede,t)}function CL(e,t,n){return t>=ke.jonction||n>=e.cede?0:dO(e,n)*(1-t/ke.jonction*.6)}function hO(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=ke.points,c=u.dlFilD,l=Math.round((o<0?ke.cedeBleue:ke.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-ke.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=sc(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=J(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(At(ke.boutMin,ke.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(me(f,g-1).coupe=0),p=g-1}}return f}function pO(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=fO(e),u.dlRetrait={bleue:!1,rouge:!1},tp=u.dlS,Z())return;const t=cO();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(hO(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function mO(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function Qm(e){u.dlGrains.length<ke.grains&&u.dlGrains.push(e)}function N4(e,t,n){Qm({k:"fibre",cote:e.cote,x:t-Hl(e),y:n,vx:-Hl(e)*At(15,65)/60,vy:At(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function kL(e,t,n,o,r){const s=Math.round(At(30,42));Qm({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:At(.6,1.3)})}function qy(e,t,n,o){Qm({k:"cendre",cote:e.cote,x:t,y:n,vx:At(o?-30:-18,o?30:18)/60,vy:(At(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:At(.45,1)})}function gO(e,t,n,o){const r=Math.round(At(ke.poussiereTientMin,ke.poussiereTientMax)),s=r+36;Qm({k:"cendre",cote:e.cote,x:t,y:n,vx:At(-6,6)/60,vy:(At(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:At(.5,1.1),tient:r,suit:o})}function Oy(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)LL(e,r,s,t);e.cote==="rouge"&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,t));const n=1/(60*ke.sous),o=me(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=me(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Hl(e):-Hl(e);s.px=s.x-a*ke.fouet*i*n}}function LL(e,t,n,o){if(me(e,t).chute===1/0){for(let r=t;r<=n;r++)me(e,r).chute=o;for(let r=t;r<n;r++)me(e,r).mort=o+At(ke.boutVieMin,ke.boutVieMax);t-1===e.iM&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,o))}}function yO(e,t,n){const o=u.height,r=u.dlS,s=Jv(e),i=t.xPente-Td(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*J(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=J((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:_y(Sd(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:_y(Pd(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,J(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,J(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=me(e,h).s&&LL(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=me(e,e.iM).s,Oy(e,n))}function bO(e,t){for(let s=0;s<=e.fin;s++)me(e,s).chute=Math.min(me(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(At(3,e.fin-3));me(e,i).coupe=Math.min(me(e,i).coupe,t+Math.round(At(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;me(e,s).mort=t+_y(ke.defaitMin,ke.defaitMax,J(i,0,1))*At(.85,1)}}function xO(e,t){const n=u.dlS,o=u.dlXG,r=u.width+We,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-Td(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[Sd,Pd]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function vO(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function MO(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=tp-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+We;for(let f=3;c&&f<=e.fin;f++){const d=me(e,f);if(d.x<l&&Cf(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of xO(t,c))for(let p=3;p<=e.fin;p++){const m=me(e,p),g=n[p];if(vO([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){me(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)me(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=me(e,f),h=me(e,f+1);f>=s&&(d.mort=o);const p=f-s<ke.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?gO(e,y+At(-1.2,1.2),b+At(-1.2,1.2),a):qy(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=me(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=At(10,50)/60;kL(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function wO(e,t,n){const o=e.pts.length-1,r=Hl(e),s=1/(60*ke.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<ke.sous;f++){for(let d=0;d<=o;d++){if(ll(e,d,t))continue;const h=me(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*ke.bombe:-r*ke.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,C]=h.ph;g+=ke.tord*(Math.sin(7.3*l+A)+.7*Math.sin(12.9*l+w)),y+=ke.tordY*Math.sin(9.1*l+C)}const b=p?ke.amortiChute:ke.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(ke.g+y)*i}for(let d=0;d<ke.iterations;d++){if(a){const h=me(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=me(e,h);if(p.coupe<=t)continue;const m=me(e,h+1),g=c*(1+.9*CL(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*ke.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=me(e,h);ll(e,h,t)?[p.x,p.y]=sc(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(ll(e,f,t)||me(e,f-1).coupe<=t||me(e,f).coupe<=t)continue;const d=me(e,f-1),h=me(e,f),p=me(e,f+1),m=((d.x+p.x)/2-h.x)*ke.lisse,g=((d.y+p.y)/2-h.y)*ke.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=me(e,f);ll(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=me(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function AO(e,t,n){const o=Jv(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*uO(t/Math.max(1,ke.decolle*u.dlFilD)),e.sHaut>=e.long&&Oy(e,t)):n?yO(e,n,t):Oy(e,t),e.lache<0)){const[s,i]=sc(e,e.sHaut,o);if(e.sHaut>0&&N4(e,s,i),e.sBas<e.long){const[a,c]=sc(e,e.sBas,o);N4(e,a,c)}}t>=e.cede&&me(e,0).chute===1/0&&bO(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(wO(e,t,o),e.cote==="rouge"&&n&&MO(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=me(e,Math.floor(Math.random()*ke.jonction));kL(e,s.x,s.y,At(-18,18)/60,At(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=me(e,s);if(t<i.chute||i.coupe<=t)continue;const a=me(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&qy(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)qy(e,c,l,!0)}}function CO(e,t){for(let n=0;n<e.pts.length-1;n++){const o=me(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function kO(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)AO(r,e,t);u.dlFils=u.dlFils.filter(r=>!CO(r,e));const n=u.dlS-tp;tp=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const jm=6,EL=Math.PI/6,Q4=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Xh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function j4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function G4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function SL(e,t,n,o,r){const s=j4(e,t,n),i=j4(e,t,o),a=G4(e,t,n),c=G4(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function Wv(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const LO=Math.PI/9;function np(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=Wv(e[a-n],e[a],e[a+n]),s>LO))break}return r}function z4(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Wv(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Xh(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(np(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(np(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)l.push(e[f++]);for(l.push(...SL(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)l.push(e[f++]);return l}function V4(e,t,n=jm){const o=Xh(e),r=Xh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,np(a,c,-1,l),np(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=Xh(a),h=SL(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const J4=()=>!1;function EO(e,t=jm,n=!1,o=EL,r=J4,s=J4){const i=[];for(const a of e){const c=i[i.length-1];(!c||!Q4(c,a))&&i.push(a)}if(n){for(;i.length>2&&Q4(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return z4([d,...h,d],t,o,r,s)}return i.length<3?i:z4(i,t,o,r,s)}const SO=.12,W4=.14;function H4(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function PL(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function PO(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function TO(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=PO(PL(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-W4,Math.min(W4,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*SO}}}const We=.75,br=e=>{const t=J(e,0,1);return t*t*(3-2*t)};function ic(){return ie.boule+.75}function DO(e){return Math.max(0,(e-2*ic()-1)/2)}function RO(e,t,n){let o=Math.max(5,Math.floor(t*ie.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*ie.largeur,r*ie.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-ie.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+We,xPente:Math.min(l-n,Math.max(n,e*ie.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function Y4(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=N0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-ie.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+We,xPente:Math.min(f-n.cote,Math.max(n.cote,e*ie.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const BO=["rectangle","grille","voronoi","rond"];function FO(e,t=_e){const n=BO.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*$O(e,t,n,o,r){if(o==="rond"){const i=sO(e,t,n,ic(),Re,r);if(i)return{plan:Y4(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=rO(e,t,n,o,r,ic(),Re);if(a)return{plan:Y4(e,t,a),forme:a};yield}const s=RO(e,t,n);return{plan:s,forme:Yq(s)}}let TL=null;function lle(e){TL=e}function Sd(e,t,n){return n>=e.xBouche?null:DL(e,n,t/2-e.demi,e.milieu-e.g)}function Pd(e,t,n){return n>=e.xBouche?null:DL(e,n,t/2+e.demi,e.milieu+e.g)}function Td(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function DL(e,t,n,o){const r=Td(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Pl=e=>1<<e;function Hv(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function X4(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Hv(e,s))e.ouvert[s]&Pl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function ac(e,t){const n=e.cases[t];return[n.x,n.y]}function IO(e,t){return Hv(e,t).filter(([,n])=>e.ouvert[t]&Pl(n)).length}function _O(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const k=t()<o?f.length-1:Math.floor(t()*f.length),S=f[k],P=Hv(e,S).filter(([F])=>!l[F]);if(!P.length){f.splice(k,1);continue}const[T,B]=P[Math.floor(t()*P.length)];c[S]=c[S]|Pl(B),c[T]=c[T]|Pl(s[T].nb.indexOf(S)),l[T]=1,f.push(T)}const d=X4({cases:s,ouvert:c},i),h=Array.from({length:a},(k,S)=>S).filter(k=>k!==i&&IO({cases:s,ouvert:c},k)===1).sort((k,S)=>d[S]-d[k]),p=h[Math.floor(h.length*r)]??a-1,m=X4({cases:s,ouvert:c},p),g=Iy(e.contour.map(k=>k.base),e.contour.map(k=>k.rebours)),[y,b,M,x]=N0(g),A={x0:y,y0:b,x1:M,y1:x},w=$y(g,e.bouche);let C=e.cote;s.forEach((k,S)=>{k.poly.forEach((P,T)=>{if(!(c[S]&Pl(T)))return;const B=k.poly[(T+1)%k.poly.length];C=Math.min(C,Math.hypot(B[0]-P[0],B[1]-P[1]))})});const E={cases:s,cote:e.cote,ploie:DO(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:fg(s.map(k=>N0(k.fin??k.poly)),A,e.cote,0),seauxMurs:fg([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=NO(E,e.fixes,t),E.joints=qO(E.murs,g),e.grille||(E.contour=UO(e.contour,E.joints),E.enroule=$y(Iy(E.contour.map(k=>k.base),E.contour.map(k=>k.rebours)),e.bouche)),E.seauxMurs=fg(E.murs.map(k=>N0(k.base)),A,e.cote,2*ic()+E.ploie),E}function qO(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=Ed(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function OO(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function RL(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function UO(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function NO(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=ac(e,e.entree),[d,h]=ac(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-l,x-f)<=Math.hypot(A-l,w-f)?b:[...b].reverse(),[k,S]=E[0],[P,T]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(k-d,S-h)<=Math.hypot(P-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&Pl(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function cc(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+l)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=S=>{const P=Math.pow(Math.sin(Math.PI*S),1.3),T=Math.sin(Math.PI*S+o*.03+t*6);return r*n*P*(.8*x+.2*T)},w=[];if(e.length===2){for(let S=0;S<=s;S++){const P=S/s,T=A(P);w.push([i+f*P+p*T,a+d*P+m*T])}return w}const C=[0];for(let S=1;S<e.length;S++){const[P,T]=e[S-1],[B,F]=e[S];C.push(C[S-1]+Math.hypot(B-P,F-T))}const E=C[C.length-1];let k=1;for(let S=0;S<=s;S++){const P=S/s,T=P*E;for(;k<e.length-1&&C[k]<T;)k++;const[B,F]=e[k-1],[I,$]=e[k],R=Math.hypot(I-B,$-F)||1,U=S===s?1:(T-C[k-1])/R,O=A(P);w.push([B+(I-B)*U-($-F)/R*O,F+($-F)*U+(I-B)/R*O])}return w}function Dd(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(J((e-ie.mouDebut)/(1-ie.mouDebut),0,1),1.2)}function BL(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=J(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function K4(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=BL(e,t,s,i,a,c);l&&o(l)}}function FL(e){return Math.ceil(Nm(e)/4)}function QO(e,t,n,o,r){const s=ic(),i=e.ploie,a=ML(e.seauxMurs,t.x,t.y);for(const c of e.contour)K4(t,s,cc(c.base,c.graine,n,o,i,FL(c.base)),r);for(const c of a){const l=e.murs[c];K4(t,s,cc(l.base,l.graine,n,o,i),r)}jO(e,t,s)}function jO(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=Ed(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=Cf(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function GO(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*ie.elan)*(1-ie.frottement),i.vy=(i.vy+o*ie.elan)*(1-ie.frottement);const a=Math.hypot(i.vx,i.vy);a>ie.vMax&&(i.vx*=ie.vMax/a,i.vy*=ie.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,QO(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+ie.rebond)*d*l,i.vy-=(1+ie.rebond)*d*f)});return i}function _a(e){return e.cote*.42}function zO(e,t,n){const[o,r]=ac(e,e.sortie);return Math.hypot(t-o,n-r)<_a(e)}function op(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>cc(l.base,l.graine,t,n,o,FL(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(RL(e,g[0],g[1])||Wv(p[p.length-2],g,m[1])<=EL)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=V4(s[f],s[l]);continue}const[y,b]=V4(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function $L(e,t,n){return Iy(op(e,t,n),e.contour.map(o=>o.rebours))}function IL(e,t,n){const o=ie.sortie,r=_a(e);if(n<o.effaceFin){const[a,c]=ac(e,e.sortie),l=J((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=J((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*br((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=J((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=J((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=J((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Gm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return VO(h)}function VO(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function JO(e,t,n){return t+n>=e.xGoulot}function WO(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return br(Math.min(1,e/ie.paniqueMonte))}return 0}function HO(e){return e.xEntree-ic()+.5}function _L(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Sd(e,t,f+m),y=Pd(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=J(s,d+i,Math.max(d+i,h-i));return[l,p]}function Yv(e,t){const n=e/(ie.arriveeMax-ie.freinage/2);return Math.max(.5,t,n)}function Xv(e,t){const n=Math.max(.5,t),o=n*ie.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Rd(e){const t=1-u.dlS/Yl(e);return J((t-.45)/.5,0,1)}function qL(e,t){return br((e-.1-.6*t)/.3)}function YO(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,An=null,Ac(),_m()}let An=null;function XO(){const e=u.width,t=u.height;if(An&&(An.W!==e||An.H!==t)&&(An=null),!An){const n=D1("formeDedale"),o=TL??FO(u.dlForme,n),r=D1("dedale");An={W:e,H:t,forme:o,rng:r,essais:$O(e,t,OL(ie.cases),o,r),trace:null}}if(!An.trace){const n=An.essais.next();return n.done&&(An.trace=n.value),!1}return!0}function OL(e){return e[Math.min(u.dlCompte,e.length-1)]}function KO(){const e=XO(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<ie.blanc||!e||!An?.trace)return;const{plan:o,forme:r}=An.trace;u.dlForme=An.forme,u.dlPlan=o,u.dlLab=_O(r,An.rng),An=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=Yl(o),u.dlXG=-We,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(OL(ie.chrono)*60),u.dlChrono=u.dlChronoMax,pO(o)}function Yl(e){return u.width+We-e.xPente+Td(e)+10}function Bd(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,mO(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,yd(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=fC,u.invulnTimer=90)}function ZO(e){(u.dlBoule>0||eU(u.dlS,Yv(Yl(e),u.currentSpeed))<=ie.mue+ie.roulade||JO(e,u.birdX-u.dlS,Re))&&UL()}function eU(e,t){let n=0;for(;e>0&&n<1e4;)e=Xv(e,t),n++;return n}function UL(){const e=u.dlBoule+1/ie.mue;u.dlBoule=e>1-1e-9?1:e}function tU(){return Re+(ic()-Re)*u.dlBoule}function nU(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:Sd(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Pd(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function oU(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*ie.elan)*(1-ie.frottement),c.vy=(c.vy+i*ie.elan)*(1-ie.frottement);const l=Math.hypot(c.vx,c.vy);l>ie.vMax&&(c.vx*=ie.vMax/l,c.vy*=ie.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+ie.rebond)*p*d,c.vy-=(1+ie.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of nU(e,t,n,o,c.x,a)){const w=BL(c,a,b,M,x,A);w&&f(w)}const[h,p]=_L(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function rU(e,t,n,o){const r=u.birdX,s=u.birdY;ZO(e);const i=tU();if(u.dlBoule>0){const a=o>1?1/o:1,c=oU(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=Gm(u.dlRot,c.x-r,c.y-s,ie.boule);return}if(o>.001){const a=Li*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=_L(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function sU(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!vv(u)&&(u.dlTimer--,u.dlTimer<=0&&YO());return}if(u.dlPeurT++,u.dlPhase==="calme"){KO();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){Bd(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=Xv(u.dlS,Yv(Yl(o),u.currentSpeed));const i=1-u.dlS/Yl(o);u.dlXG=-We+(HO(o)+We)*i,rU(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/ie.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){UL(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=GO(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,Dd(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=Gm(u.dlRot,l.x-a,l.y-c,ie.boule),zO(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*ie.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=ac(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-br((s/ie.porte-.05)/.4),s>=ie.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,lU(r));return}if(u.dlPhase==="teleporte"){uU(r,s);return}iU(s)}function iU(e){const t=Br;if(e===t.detache&&(hk()||(u.lives--,u.lives>0&&u.coups++),yI(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){Kv(e),e>=t.finPartie&&(u.lives=0,Vi(),Bd(!1),Cc.onDeath());return}e>=t.detache&&!Z()&&u.porteur?aU(e):cU(e)}function aU(e){const t=Br,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)bk(n,o,r);if(e<t.accroche){Kv(e);return}const[s,i]=hI(n,o,r);e>t.accroche&&(u.dlRot=Gm(u.dlRot,s-u.birdX,i-u.birdY,ie.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+ie.boule*3?0:1,e>=mi.mue&&(u.dlBoule=Math.max(0,1-(e-mi.mue)/t.formation)),e>=mi.mueFin&&(u.lookX=0,u.lookY=-1),e>=mi.vol&&Bd(!0)}function cU(e){const t=Br.repli;if(e<t.remonte){Kv(e);return}u.dlEchelle=1,Sm(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Bd(!0)}function Kv(e){e<=ie.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+ie.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function lU(e){const t=Dd(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...op(e,t,n).map((r,s)=>H4(r,e.contour[s].chute)),...e.murs.map(r=>H4(cc(r.base,r.graine,t,n,o,10),r.graine))]}function uU(e,t){const n=ie.sortie,o=IL(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+We+.5}:null;for(const a of u.dlDebris)TO(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=_a(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=J((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=Gm(u.dlRot,c-u.birdX,0,ie.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-J(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Bd(!0)}const zm=-1,NL=-2,Z4=new WeakMap;function Ji(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function fU(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const xh=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function dU(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=Ed(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function hU(e,t){const n=t[0],o=t[t.length-1],r=fU(t);for(const a of ML(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(xh(l,n)&&xh(f,o)||xh(l,o)&&xh(f,n))return a}let s=NL,i=.05;return e.contour.forEach((a,c)=>{const l=dU(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function pU(e,t){const n=Nm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function QL(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Ji(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function jL(e,t,n,o){const r=QL(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function GL(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function zL(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function ew(e,t,n){const o=Ji(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const mU=.7;function tw(e,t,n){const o=Ji(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>mU*Math.abs(i-r)}function Fd(e){const t=Z4.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(Nm(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?zm:hU(e,Ji(l,b));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=N0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,b=l.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=jL(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:pU(Ji(l,h[1].k),1.5),yc:h[1].y})}),Z4.set(e,a),a}function $d(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-ie.effondre):0}function nw(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return Rd(e)>0;case"jeu":case"porte":return!0;case"effondre":return $d()===0;default:return!1}}function Vm(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return br(Rd(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-br($d()/(Sn.retombee*60));default:return 0}}function gU(){const e=u.dlLab,t=Vm();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=Fd(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||Cf(l,f-n,d)||Cf(l,f-n,d-h))}}const vh=0,Uy=1,h0=2,Tl=3,Sr=Sn.gouttes*2,yU=169,ow=1.2,bU=.035;function VL(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const JL=(()=>{const e=VL(53);return Array.from({length:Sr},()=>({l:4+e()*5,v:e()}))})();function xU(){return{lab:null,alea:VL(4321),x:new Float32Array(Sr),y:new Float32Array(Sr),al:new Float32Array(Sr),mode:new Uint8Array(Sr).fill(Tl),dir:new Int8Array(Sr),cible:new Float32Array(Sr),ici:new Int16Array(Sr),bord:new Int16Array(Sr)}}function WL(e){return Math.min(Sr,Math.round(Sn.gouttes*e.cases.length/yU))}function HL(e,t,n,o){return cc(e.base,e.graine,t,n,o,e.n)}function YL(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=HL(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:GL(h,t)}function XL(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(ew(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==zm)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return ew(f,p,d)?{i:l,k:p,passe:!0}:null}function vU(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(tw(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=XL(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(tw(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===zm)return{d:b,ligne:Ji(A,x.k)};if(w===NL)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=MU(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const rw=1.5;function MU(e,t){const[n,o]=zL(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-rw){a=d;continue}a=f===h?l:l+(d-l)*(i-rw-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function sw(e){e.lab=null,e.mode.fill(Tl),e.al.fill(0)}function wU(e){const t=u.dlLab;if(!t){e.lab&&sw(e);return}e.lab!==t&&(sw(e),e.lab=t);const n=Vm(),o=$d()>0,r=Fd(t),{cases:s}=t,i=WL(t),a=Dd(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>YL(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+JL[p].v*.8)*Sn.chute;if(m===Tl){if(n<=0||o||e.alea()>bU)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),C=x+w+e.alea()*(A-2*w),E=QL(s[M],C)[0];if(!E)continue;const k=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(k>=0?h(k,C,E.y):E.y)+2,e.mode[p]=vh,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Tl:vh;continue}if(m===vh){const M=e.x[p];let x=e.y[p]+y;const A=jL(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=h0;else{const w=r.bords[b]?.[A.k];if(w>=0){const C=h(w,M,A.y)-ow;if(x>=C){x=C;const E=vU(t,r,b,A.k,e.alea);E?(e.mode[p]=Uy,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=h0}}else x>=A.y&&(w===zm?e.ici[p]=s[b].nb[A.k]:e.mode[p]=h0)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Uy){const M=e.dir[p],x=e.x[p]+M*Sn.glisse;let A=b,w=e.bord[p],C=!1;for(let E=0;E<32;E++){const[k,S]=zL(Ji(s[A],w));if(M<0?x>=k:x<S)break;const P=XL(t,r,A,w,M);if(!P){C=!0;break}A=P.i,w=P.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,C)e.mode[p]=h0;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,x,GL(Ji(s[A],w),x))-ow);const k=e.cible[p];(M>0?x>=k:x<=k)&&(e.mode[p]=vh)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Tl)}}}function AU(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?Rd(e):1,s:t?u.dlS:0,tau:$d(),mol:Dd(),q:u.dlJeuT,reduit:Z()}}const iw=14;function CU(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Nm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function kU(e,t){const n=Fd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:qL(t.f,a.rang);d>.001&&i.push(CU(a.base,d));continue}const c=HL(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=iw*(1-Math.exp(-l/iw));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const KL=5;function LU(e,t,n,o){const r=Fd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:YL(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+Sn.respire*.35*Math.sin(n*.021+i*1.7),p=Sn.brumeHaut*e.cote*h*(1-o/KL),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function EU(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[$L(e,t.mol,t.q)]}const Dn=16,dg=8,hg=4;let ss=null;function SU(e,t){if(!ss){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;ss={c:n,x:o}}return(ss.c.width!==e||ss.c.height!==t)&&(ss.c.width=e,ss.c.height=t),ss.x}function Wu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function PU(e,t){const n=u.dlLab,o=u.dlPlan,r=Vm();if(!n||!o||r<=.001)return;const s=Fd(n),i=AU(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?$L(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const F of y?[y]:EU(n,i))Wu(e,[F],m,g),e.fill();e.globalAlpha=1;const b=c>0?br(c/(Sn.retombee*60)):0,M=l?1:1+(Sn.resserre-1)*(1-r),x=Sn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/Sn.flou,C=Math.ceil((h+2*Dn)*w),E=Math.ceil((p+2*Dn)*w),k=SU(C,E);if(!k||!ss)return;k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.globalAlpha=1,k.clearRect(0,0,C,E),k.setTransform(w,0,0,w,(Dn-f)*w,(Dn-d)*w);const S=s.droit||c>0?null:y??n.tour;S&&(k.save(),Wu(k,[S]),k.clip()),k.strokeStyle="#000",k.fillStyle="#000",k.lineCap="butt",k.lineJoin="round";const{couches:P,debout:T}=kU(n,i);for(let F=0;F<dg;F++){const I=(F+1)*x/dg;k.globalAlpha=.04+.42*(1-F/dg),k.lineWidth=I,Wu(k,P,0,I/2),k.stroke()}for(let F=0;F<hg;F++){const I=(F+1)*x*.5/hg;k.globalAlpha=(.06+.5*(1-F/hg))*Sn.debout,k.lineWidth=I,Wu(k,T,-I/2,0),k.stroke()}for(let F=0;F<KL;F++)k.globalAlpha=Sn.brume*.24*(a?r:1),Wu(k,LU(n,i,t.image,F)),k.fill();S&&k.restore();const B=k.createLinearGradient(0,d,0,d+p);t.teintes.forEach((F,I)=>B.addColorStop(I/Math.max(1,t.teintes.length-1),F)),k.globalCompositeOperation="source-in",k.globalAlpha=1,k.fillStyle=B,k.fillRect(f-Dn,d-Dn,h+2*Dn,p+2*Dn),e.globalAlpha=A,e.drawImage(ss.c,0,0,(h+2*Dn)*w,(p+2*Dn)*w,m+f-Dn+i.s,g+d-Dn,h+2*Dn,p+2*Dn),e.globalAlpha=1}function TU(e,t,n,o,r){const s=t.lab;if(!s)return;const a=$d()>0?1:Vm();if(a<=0)return;const c=WL(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===Tl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,b=JL[p].l;e.moveTo(g,y),t.mode[p]===Uy?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===h0?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(Sn.encreGouttes*a*d/f),e.stroke())}}const pg=2026,DU=7e3,RU=2200,Mh=1500,aw=10,Dl=.4,BU=2,FU=8e6;function $U(e,t,n){return n*Dl+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function IU(e,t,n){const o=e*2*t*(1+2*Dl),r=Math.min(BU,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(FU/o)):r}function*_U(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Dl),i=IU(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=ir(pg),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=De.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const C of[0,-s,s])if(!(C&&(M+C+x<=0||M+C-x>=s)))for(const E of[-r,0,r]){const k=c.createRadialGradient(b+E,M+C,0,b+E,M+C,x);k.addColorStop(0,`rgba(${A},${w})`),k.addColorStop(1,`rgba(${A},0)`),c.fillStyle=k,c.fillRect(b+E-x,M+C-x,2*x,2*x)}},h=b=>$U(b,r,n);for(let b=0;b<6;b++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?De.nebuleuses[0]:De.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?De.lueurs[0]:De.lueurs[1],.07),b%aw===aw-1&&(yield)}for(let b=0;b<DU;b++){const M=l()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?De.etoiles[0]:De.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,x,l()<.94?.8:1.5,l()<.94?.8:1.5),b%Mh===Mh-1&&(yield)}for(let b=0;b<40;b++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,De.poussiere,.5)}yield;for(let b=0;b<RU;b++){c.fillStyle=`rgba(${De.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),b%Mh===Mh-1&&(yield)}const p=r*.3,m=n*Dl+n*.22,g=n*.07;qU(c,r,s,{x:p,y:m,r:g},ir(pg+1)),yield,OU(c,p,m,g,i,ir(pg+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*Dl,densite:i}:null}function qU(e,t,n,o,r){const s=De.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?De.etoiles[0]:De.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function OU(e,t,n,o,r,s){const i=De.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=De.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=De.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,C]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,C*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-C)*o,(w-C)*o,2*C*o,2*C*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,C=Math.sqrt(s())*.9,E=Math.cos(w)*C*o,k=Math.sin(w)*C*o,S=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,k,S,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,S*.35),h.beginPath(),h.arc(E,k,S*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,k,S*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const is=De.filantes;function ZL(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/is.periode),r=Math.max(0,is.periode-is.duree),s=o*is.periode+V(8,o,0,0)*r,i=(e-s)/is.duree;if(i<0||i>1)return null;const a=V(8,o,1,0)<.5?-1:1,c=.25+V(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=is.course*t,h=a>0?t*(.08+V(8,o,3,0)*.55):t*(.37+V(8,o,3,0)*.55),p=n*(.06+V(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,b=is.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function UU(e,t,n,o,r,s){const i=ZL(t,r,s);if(!i||i.eclat<=.01)return;const a=De.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=is.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=is.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const cw=375,rp=4;function eE(){return{debut:Pe,fin:ar()}}const NU=Array.from({length:rp},eE);function Zv(e){return NU[e]??eE()}function QU(e,t){const{debut:n,fin:o}=Zv(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function jU(e,t){return t>=Zv(e).fin}function tE(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function GU(e,t,n,o,r){return r.vit[e]*(n.d0+tE(o,t))/n.s0}function Vn(e){const t=e.y+e.h*_.horizon,n=e.y+e.h*_.bas,o=_.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-_.boule),zb:o}}function Pi(e,t){const n=(t-e.za)/_.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Jm(e,t){const n=_.longueur,o=Math.floor((e+_.proche)/n-1)+1,r=Math.ceil((e+_.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,l=e+_.profondeur,f=UC({avance:e}),d=fy(c,f),h=q1(c,f),p=Math.max(o,Math.min(r,Math.floor(l/n))),m=M=>M*n+n/2-_.entree,g=M=>Do.courbe*(fy(c,m(M))-d),y=M=>Do.courbe*(q1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(l-p*n),i[b(p)]=-y(p)*(l-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const l=c*n-e,f=Math.max(_.proche,l),d=Math.min(_.loin,l+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/_.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:l,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function kf(e,t){const n=UC(e),o=-(fy(e.table,n)/(Math.PI/2)*t.w*Do.glisse),r=q1(e.table,n)/(Math.PI/4)*t.h*Do.leve*Do.glisse,s=Dl*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function Wm(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*q:0,r=jF(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*_.boule/s}}function zU(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*q):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const jt=(e,t)=>`rgba(${e.join(",")},${t})`,lw=4,uw=.03,Hu=3,VU=.012,p0=(e,t)=>(e%t+t)%t,Ds=10.5,Id=.4,nE=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],eM=nE(H),xa=nE(He),JU=eM.map((e,t)=>Math.round(e+(xa[t]-e)*.42)),WU=eM.map((e,t)=>Math.round(e+(xa[t]-e)*.21));function Hm(e,t,n,o,r){const s=Z(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-fn.ecrase,1+fn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(H);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,jt(JU,.85*fn.volume)),l.addColorStop(.45,jt(WU,.5*fn.volume)),l.addColorStop(1,jt(eM,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?tF(r.balle,r.w,q*fn.flou*y):r.balle,M=fn.couture.force*(y?.4:1)/(f>1?1.25:1);oF(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=fn.couture.large*o*[.55,.8,1][A],e.strokeStyle=jt(xa,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,jt(_.sombre,0)),l.addColorStop(1,jt(_.sombre,.85*fn.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,jt(_.lumiere,.55*fn.verre)),l.addColorStop(1,jt(_.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,jt(xa,.35*fn.reflet)),l.addColorStop(1,jt(xa,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,jt(xa,.9*fn.reflet)),l.addColorStop(1,jt(xa,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Id,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function HU(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=Cm(e.roulis),s=OC(e)%1*_.longueur/e.vitesse,i=Math.max(0,1-9*s),a=fn.cahots*t*Math.sin(Math.PI*i),c=fn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function YU(e,t,n){return new DOMMatrix().translateSelf(t.x+p0(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function Ny(e,t,n,o){const r=Z(),s=o?.reprise,i=s?s.verre:fv(t.sortie,r).verre,a=dv(t),c=s?[...s.lignes]:Array.from({length:_.paroi.lignes.n},($,R)=>sF(t.eclat,t.sortie,R,a,r)),l=Math.max(i,...c);if(l<=0)return;const f=i/l,d=c.map($=>$/l),h=d.every($=>$===d[0]),p=t,m=Vn(n),{cx:g,cy:y,f:b}=m,M=_.cases,x=_.longueur,A=Math.PI*2/M,w=o?.rogne??n,C=_.paroi,E=C.lignes;e.save(),e.globalAlpha*=l,e.beginPath(),e.rect(w.x,w.y,w.w,w.h),e.clip();const k=($,R,U,O=1)=>g+b*(O*Math.cos($)+U)/R,S=($,R,U,O=1)=>y-b*(O*Math.sin($)+U)/R,P=[],T=Jm(p.avance,p);for(const $ of T){const{k:R,z0:U,z1:O,fondu:W}=$;if(o&&b/O>o.rayonMax)continue;const[j,Y]=Pi($,U),[ee,le]=Pi($,O),z=jr(p,R),Q=jr(p,R-1),X=Ie=>!!z&&z.trous[p0(Ie,M)]===1,te=Ie=>!!Q&&Q.trous[p0(Ie,M)]===1,se=Math.pow(Math.max(0,1-U/_.loin),E.fuite)*W;for(const Ie of h?[-1]:d.map((Ee,Kt)=>Kt)){const Ee=d[Math.max(0,Ie)];if(se*Ee<=.01)continue;const Kt=Nt=>{e.beginPath();for(let at=0;at<E.n;at++){if(Ie>=0&&at!==Ie)continue;const Qt=p.tour+(at+.5)*Math.PI*2/E.n+Nt;X(Math.floor(p0(Qt-p.tour,Math.PI*2)/A))||(e.moveTo(k(Qt,U,j),S(Qt,U,Y)),e.lineTo(k(Qt,O,ee),S(Qt,O,le)))}},Zt=Math.max(E.fine,Math.min(E.epaisse,E.largeur/U));Kt(0),e.lineWidth=Zt,e.strokeStyle=jt(_.clair,E.force*se*Ee),e.stroke(),Kt(E.filet.ecart),e.lineWidth=Math.max(E.fine*.7,Zt*E.filet.largeur),e.strokeStyle=jt(_.clair,E.filet.force*se*Ee),e.stroke()}const pe=R*x-p.avance,xe=(U+O)/2;if(z?.givre&&pe>_.proche&&xe<_.givre){const Ie=Math.min(1,(_.givre-xe)/2)*W*f,Ee=1/pe,Kt=1/(pe+x),Zt=($.xb-$.xa)/x,Nt=($.yb-$.ya)/x,at=$.xa-Zt*$.za,Qt=$.ya-Nt*$.za,ho=(cn,Ou)=>g+b*Zt+b*(Math.cos(cn*A+p.tour)+at)*(Ee+(Kt-Ee)*Ou),qu=(cn,Ou)=>y-b*Nt-b*(Math.sin(cn*A+p.tour)+Qt)*(Ee+(Kt-Ee)*Ou),{cristaux:po}=z.givre;e.beginPath();for(let cn=0;cn+3<po.length;cn+=4)e.moveTo(ho(po[cn],po[cn+1]),qu(po[cn],po[cn+1])),e.lineTo(ho(po[cn+2],po[cn+3]),qu(po[cn+2],po[cn+3]));if(e.lineWidth=.8,e.strokeStyle=jt(_.cristal,_.cristalForce*Ie),e.stroke(),xe>.5){const[cn,Ou]=Pi($,xe);for(let ah=0;ah<M;ah++)X(ah)&&P.push([R,ah,xe,cn,Ou])}}const Ne=p0(R,C.joint)===0&&(s?s.joint(R):EC(p.eclat,p.jointsAvant,R,$.za,r)==="la"),ze=aF(U),Ce=Ie=>{e.beginPath();for(let Ee=0;Ee<M;Ee++){const Kt=Ee*A+p.tour;if(!Ie&&X(Ee)!==X(Ee-1)){const Nt=X(Ee)?-1:1;for(let at=0;at<=ze;at++){const Qt=U+(O-U)*at/ze,ho=Kt+Nt*sl(R,Ee,!1,(Qt-pe)/x)*A,qu=j+(ee-j)*at/ze,po=Y+(le-Y)*at/ze;at===0?e.moveTo(k(ho,Qt,qu),S(ho,Qt,po)):e.lineTo(k(ho,Qt,qu),S(ho,Qt,po))}}const Zt=X(Ee)!==te(Ee);if(!(Ie&&s?.jointEn&&!s.jointEn(R,Ee))&&(Ie?!(X(Ee)&&te(Ee)):Zt)){const Nt=Zt?X(Ee)?-1:1:0;for(let at=0;at<=ze;at++){const Qt=Kt+A*at/ze,ho=Math.max(_.proche,U+Nt*sl(R,Ee,!0,at/ze)*x);at===0?e.moveTo(k(Qt,ho,j),S(Qt,ho,Y)):e.lineTo(k(Qt,ho,j),S(Qt,ho,Y))}}}},wn=Math.max(.3,Math.min(2.4,1.4/U));for(const Ie of Ne?[!1,!0]:[!1]){const Ee=Ie?C.jointForce:1;Ce(Ie),e.lineWidth=(Ie?wn*.6:wn)+1.4,e.strokeStyle=jt(_.clair,_.lisere*Ee*W*f),e.stroke(),e.lineWidth=Ie?wn*.6:wn,e.strokeStyle=jt(_.sombre,.95*Ee*W*f),e.stroke()}}if(P.length&&!Z()){const $=p.age*q,R=Array.from({length:lw*Hu},()=>[]);let U=0,O=0;const W=(Y,ee,le,z)=>{const Q=Math.max(_.proche,ee);z.push(k(Y,Q,U,le),S(Y,Q,O,le))};for(const[Y,ee,le,z,Q]of P){U=z,O=Q;const X=(ee+.5)*A+p.tour,te=Math.pow(Math.max(0,1-le/_.loin),1.2)*.45*_.brume;for(let se=0;se<_.filets;se++){const pe=Fr(Y,ee,20,se),xe=Fr(Y,ee,21,se),Ne=Fr(Y,ee,22,se),ze=($*.42+se/_.filets+Ne)%1,Ce=.42*Math.sin(Math.PI*ze)*te*Math.min(1,le/3);if(Ce<VU)continue;const wn=Math.max(.8,Math.min(3.5,5/le))*(.6+xe),Ie=[];for(const Zt of[Math.max(0,ze-.05),ze])if(Zt<.72){const Nt=wt(Zt/.72);W(X+(pe-.5)*A*5*(1-Nt),le+(xe*1.6-.3)*x*5*(1-Nt),.97,Ie)}else{const Nt=(Zt-.72)/.28;W(X+(Ne-.5)*A*.8*Nt,le+(Ne-.5)*x*Nt,1+Nt*.9,Ie)}if(Math.hypot(Ie[2]-Ie[0],Ie[3]-Ie[1])<1)continue;const Ee=Math.min(lw-1,Math.floor(Ce/uw)),Kt=Math.min(Hu-1,Math.floor(wn/1.4));R[Ee*Hu+Kt].push(...Ie)}}e.lineCap="round",e.strokeStyle=jt(_.brumeTeinte,1);const j=e.globalAlpha;R.forEach((Y,ee)=>{if(Y.length){e.globalAlpha=j*f*(Math.floor(ee/Hu)+.5)*uw,e.lineWidth=(ee%Hu+.5)*1.4,e.beginPath();for(let le=0;le+3<Y.length;le+=4)e.moveTo(Y[le],Y[le+1]),e.lineTo(Y[le+2],Y[le+3]);e.stroke()}}),e.globalAlpha=j,e.lineCap="butt"}const B=Wm(p,m),F=zU(p,Z()),I=e.globalAlpha;if(e.globalAlpha=I*F*f,F>0&&(o?.zephyr??!0)){const $=Z(),R=HU(p,B.r,$||p.chute>=0),U=B.x+R.x,O=B.y+R.y,W=B.r,j=()=>Hm(e,U,O,W,{balle:p.balle,w:yv(p),contact:Cm(p.roulis),lisere:p.eclair>0?av:He});o?.balle?o.balle(e,U,O,W,j):j()}e.globalAlpha=I,e.restore()}const Lf=Math.PI*2,oE=(e,t,n)=>Math.max(t,Math.min(n,e)),sp=e=>{const t=oE(e,0,1);return t*t*(3-2*t)};function XU(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function rE(e,t,n,o=!1){const r=Vn(n);return S_(o?Math.min(e,Yk):e,t,{x:r.cx,y:r.cy})}function KU(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Vn(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Gn)*q;return{...a,couvre:!0,decal:dw(e,n,o),ciel:c}}case"retour":{const c=Math.max(0,e.gcRetour)*q,l=dw(e,n,o);return o?{...a,fondu:iL(c),decal:l}:{...fw(Os(c),t,n,i,a,r,sL(c)),decal:l}}default:return fw(e.gcT,t,n,i,a,r,1,o)}}function fw(e,t,n,o,r,s,i,a=!1){const c=lo(e),l=rE(e,t,n,a),f=i<1?{...l,r:l.r*i}:l,d=a?c.entree:0,h=Math.hypot(t.w,t.h)/2,p=f.r>0?(1-sp((f.r-.85*h)/(.25*h)))*eL(e)*(1-c.entree):0;return{...r,sphere:f.r>0?f:null,echelle:f.r/wd(t,o),couvre:d>=1||f.r>0&&XU(f,t),fondu:d,anneau:Math.min(1,Za.anneau*p*(1+s))*i,largeur:Et.point.contour*t.h/re.ecranRef*i,fil:Za.fil*(1-sp(c.entree/.6))*i}}function dw(e,t,n){const o=e.gcTube,r=o?kf(o,t):{x:0,y:0},s=e.gcEssais?.ciel??{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Gn)*q*_.derive)+r.x+s.x*t.w,y:r.y+s.y*t.h}}const hw={w:1,h:1};function ZU(e,t,n){const o=kf(t,hw),r=kf(n,hw);return{x:e.x+o.x-r.x,y:e.y+o.y-r.y}}function sE(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Za.pluie;return sp((e.gcT*q-t)/(n-t))}case"retour":{const t=Os(Math.max(0,e.gcRetour)*q);if(t>=kr)return 1;const[n,o]=Za.pluie;return sp((t*q-n)/(o-n))}default:return 1}}function tM(e=u){return e.gcPhase!=="none"}const Yu=3;function eN(e=u,t=null){const n=o=>Math.round(oE(o,0,1)*8)*Yu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Yu]:jU(rp-1,e.gcT)?[3*Yu]:[];case"tube":case"choix":return[Yu];case"retour":{const o=Math.max(0,e.gcRetour)*q;return[2*Yu,n(o/es.fermeture[1])]}default:return[]}}const iE=[1024,512,256,128,64];let Ro=null,m0=null,ip="",Xl=[],Kh="",Kc=null,ap=null;function nM(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(YU(e,{x:0,y:0},r)))}function*tN(e,t,n){const o=[];let r=null;for(const s of iE){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);nM(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,Lf),a.fill(),r=i,o.unshift(i),yield}aE(Xl),Xl=o}function aE(e){for(const t of e)t.width=0}function nN(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==ip&&(ip=r,Kh="",Kc=null,m0=_U(e,t.w,t.h,o)),m0){const a=m0.next();a.done&&(Ro=a.value,m0=null);return}if(!Ro||!n.sphere)return;const s=wd(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Kh&&(Kh=i,Kc=tN(Ro,n.fond,s)),Kc&&Kc.next().done&&(Kc=null)}function oN(){Ro=null,m0=null,ip="",aE(Xl),Xl=[],Kh="",Kc=null}function rN(e,t,n,o,r=0){if(u.gcPhase==="none")return ip&&oN(),ap=null,null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=KU(u,s,i,Z(),r);return a&&nN(e,s,a),a?.couvre||(ap=null),a}function cE(e,t,n,o,r,s,i,a){Ro?(nM(Ro,n,o,t.fond,t.decal),e.fillStyle=Ro.motif):e.fillStyle=De.fond,e.fillRect(r,s,i,a)}function lE(e,t,n){e.fillStyle=De.fond,e.fillRect(0,0,t,n)}function sN(e,t,n,o){const r=t.sphere,s=t.ciel>=0&&(ZL(t.ciel,n,o)?.eclat??0)>.01,i=cN(t,n,o,s);i===ap&&!s||(ap=i,cE(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),s&&UU(e,t.ciel,0,0,n,o))}const pw=new WeakMap;let iN=0;const aN=e=>{let t=pw.get(e);return t===void 0&&pw.set(e,t=++iN),t};function cN(e,t,n,o){const r=e.sphere,s=r??e.fond;return[t,n,Ro?aN(Ro):0,s.x,s.y,r?e.echelle:1,e.fond.x,e.fond.y,e.decal.x,e.decal.y,o?1:0].join(",")}function lN(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Xl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=iE[0]&&!Xl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,Lf),Ro&&!c?(nM(Ro,s,t.echelle,t.fond,t.decal),e.fillStyle=Ro.motif):e.fillStyle=De.fond,e.fill()}if(t.anneau>.004&&uN(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Za.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,Lf),e.lineWidth=Za.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,cE(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function uN(e,t,n,o){const[r,s,i]=Za.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,Lf),e.arc(t.x,t.y,t.r,0,Lf,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const fN="nom-juste",Rs=1200,Kl=1e3;function dN(){return{x:0,y:0,w:N.largeur,h:N.hauteur}}function hN(){return{x:N.origine.x,y:N.origine.y,w:u.width,h:u.height}}function js(e=u.gcT,t=Z()){const n=N.origine,o=`${e}|${+t}|${N.largeur}|${N.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=Xu.get(o);if(r)return r;const s=rE(e,dN(),hN(),t);return Xu.size>=pN&&Xu.delete(Xu.keys().next().value),Xu.set(o,s),s}const pN=8,Xu=new Map;function lc(e=u.gcT,t=Z()){const n=js(e,t);return{x:n.x-N.origine.x,y:n.y-N.origine.y,r:n.r}}const mN=2;function Mo(){return{x:-N.origine.x,y:-N.origine.y,w:N.largeur,h:N.hauteur}}function oM(){const e=Vn({x:0,y:0,w:u.width,h:u.height});return wd(Mo(),{x:e.cx,y:e.cy})}function Ym(e=Z()){return{sphere:t=>lc(t,e),rFin:oM(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function gN(){const e=N.origine;return`${N.largeur}|${N.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const uE=Math.round(Ge.de*uo),fE=Math.round(Et.duree*uo)-uE,li=[0,1,2].map(e=>Et.calme+e*(Et.onde.fin+Et.entre)-(e===2?Et.point.monte:0));function dE(e){for(let t=0;t<li.length-1;t++)if(e<li[t]+Et.onde.fin)return li[t];return li[li.length-1]}function yN(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*q;return t-dE(t)}const mw=Math.atan(Math.PI)/Math.PI,bN=1/(Math.sin(Math.PI*mw)*Math.exp(-mw));function xN(e,t,n){const o=Et.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function Zh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Et.onde.queue||t<=0)return 0;const o=e.creux*bN*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function vN(e,t,n=Et.onde.couture){const o=[],r=Math.max(0,e.R-Et.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=Zh(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=Zh(e,y);if(Math.max(l,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=Zh(e,f);c=Math.min(M,b),l=Math.max(M,b)}else c=Math.min(c,b),l=Math.max(l,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const Q0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};li[1]+Et.onde.fin;function MN(e,t=Et.point.coeurAcoup){const n=Et.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*Q0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*Q0(e/n.monte):t+(1-t)*Q0((e-n.monte)/n.retombe)}function wN(e,t,n=!1){const o=Et.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<uE?fE+(e.gcT??0):-1;if(r<0)return null;const s=r*q,i=Q0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*Q0(s/o.grandit),c=dE(s),l=c===li[li.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*MN(s-c,l)}}function cp(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16,a=s.textTransform==="uppercase"?n.toLocaleUpperCase("fr"):n,c=parseFloat(s.letterSpacing)||0;return{texte:a,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,couleur:s.color,...c?{espace:c}:{},x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}function hE(e,t,n=0){const o=[...e];let r=0;return o.map((s,i)=>{const a=t(o.slice(0,i+1).join("")),c={x0:r+i*n,x1:a+i*n,signe:s};return r=a,c})}function rM(e,t,n=0){return t(e)+Math.max(0,[...e].length-1)*n}function AN(e,t,n,o=0){const r=t-rM(e,n,o)/2;return hE(e,n,o).filter(s=>s.signe.trim()).map(s=>({x0:r+s.x0,x1:r+s.x1}))}function pE(e){return e.map((t,n)=>({x0:n===0?-1e6:(e[n-1].x1+t.x0)/2,x1:n===e.length-1?1e6:(t.x1+e[n+1].x0)/2}))}function mE(e,t){const n=e.findIndex(o=>t<o.x1);return n<0?e.length-1:n}function CN(e){return[...e].filter(t=>t.trim()).length}function Xm(e){return e*Ni.pas}function gE(e,t){return 1-yE((t-e)/Ni.fond)}function sM(e){return e+Ni.fond+Ni.brille}function kN(e){const t=_o;return sM(Xm(Math.max(0,e-1)))+t.disperse*(1-t.ecart)}function gw(e,t){const n=cp(e,t);if(!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.borderTopWidth)||0;return{texte:n,couleur:s.color,cadre:{boite:{x:o.left-r.left-t.clientLeft+i/2,y:o.top-r.top-t.clientTop+i/2,w:o.width-i,h:o.height-i},rayon:Math.max(0,(parseFloat(s.borderTopLeftRadius)||0)-i/2)},trait:i,bord:s.borderTopColor}}const yE=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function LN(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=_o,s=Xm(e),i=1-gE(s,t),a=yE((t-sM(s))/(r.disperse*(1-r.ecart)));return{part:a,eclat:1-a,alpha:i*(o?1-a:1)}}function EN(e,t){const n=Math.max(0,Math.min(1,t)),o=_o.souffle*(.5+e.elan)*6.75*n*(1-n)*(1-n);return{dx:Math.cos(e.angle)*o,dy:Math.sin(e.angle)*o}}function SN(e,t,n,o){const r=Math.max(e.corps,(n-t)*o.large);return{x:(t+n)/2-r/2,y:e.y-o.haut*e.corps,w:r,h:(o.haut+o.bas)*e.corps}}function PN(e,t){const n=Math.max(0,Math.min(1,(e-(1-t))/Math.max(1e-6,t)));return 1-n*n*(3-2*n)}function TN(e,t){return t.map(n=>({x:e.x+n.tx,y:e.y+n.ty,taille:n.taille,phase:n.phase}))}const DN={beta:0,el:oe.regard};function bE(e){return{beta:oe.tour.cote*e,el:oe.regard*(1-e)}}const Km=(e,t,n)=>Math.max(t,Math.min(n,e)),qa=e=>{const t=Km(e,0,1);return t*t*(3-2*t)};function xE(e,t=!1){const n=e.traces.map(o=>mv(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const iM=e=>e.sortie<0?-1/0:e.sortie*q,aM=oe.parait+oe.couche+oe.coucheEn;function RN(e,t=!1){const n=iM(e);return t?n>=aM?1:0:qa((n-oe.parait-oe.couche)/oe.coucheEn)}const BN=.12;function FN(e,t,n=!1){const o=iM(e);if(n)return o>=aM?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-oe.parait;return i<0?{part:0,alpha:0,marques:0}:{part:1,alpha:1,marques:qa(i/oe.vient)}}const r=o-oe.parait-BN-(t-1)*oe.decale,s=qa(r/oe.vient);return{part:qa((r-oe.vient*.6)/oe.ecrit),alpha:s,marques:s}}function $N(e){return iM(e)>=aM}function yw(e,t,n,o=DN){return vE(o)(e,t,n)}function vE(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function Sa(e){const t=oe.carte,n=e.y+oe.haut+t.dessus,o=Math.max(t.hMin,e.h-oe.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const bw=new WeakMap,IN=24;function _N(e,t,n,o=0){let r=bw.get(e);r||bw.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=bE(o);let c=1/0;const l=e.pts.map((d,h)=>{const p=e.sols[h],m=yw(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=yw(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*oe.carte.remplit/Math.max(y-g,1),n*oe.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:l};return r.size>=IN&&r.clear(),r.set(s,f),f}function ME(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*qa(e.bascule*q/oe.carte.bascule))-e.glisse}function ra(e,t,n){const o=oe.carte,r=Sa(n),s=t-ME(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,l=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),l=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=_N(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:l,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function qN(e,t,n,o,r){const s=oe.carte.depart,i=n.s,a=2.2*1.6+s.ecart*i,c=s.garde*i,l=Zm(e,t,n),f=e.pts[t],d=e.sols[t],h=[];for(const B of f)h.push(l(B,B.z),l(B,d));const p=h.reduce((B,F)=>B+F[0]-n.ax,0)>0,[m,g]=[n.ax,n.ay],y={x:m-o/2,y:g+a,w:o,h:r},b={x:m-a-o,y:g-r/2,w:o,h:r},M={x:m+a,y:g-r/2,w:o,h:r},x={x:m-a-o,y:g+a*.6,w:o,h:r},A={x:m+a,y:g+a*.6,w:o,h:r},w={x:m-o/2,y:g-a-r,w:o,h:r},E=[y,...p?[b,x,M,A]:[M,A,b,x],w],k=n.boite,S=oe.carte.numero.marge*i;let P=y,T=1/0;for(const B of E){let I=B.x<k.x+S||B.y<k.y+S||B.x+B.w>k.x+k.w-S||B.y+B.h>k.y+k.h-S?1e3:0;for(const[$,R]of h)$>B.x-c&&$<B.x+B.w+c&&R>B.y-c&&R<B.y+B.h+c&&I++;if(I===0)return B;I<T&&([P,T]=[B,I])}return P}function wE(e){const t=oe.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function Zm(e,t,n){const o=e.pts[t],r=e.sols[t],s=vE(bE(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function ON(e,t,n,o){const r=ra(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const cM=e=>e.pts.length;function lM(e,t){const n=Km(Math.round(t),0,cM(e)-1);e.de=ME(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function xw(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===cM(e)-1&&t<0;e.glisse=n?t*oe.carte.resiste:t}function UN(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>oe.carte.seuil||Math.abs(t)>oe.carte.vite?n<0?1:-1:0;lM(e,e.ici+o)}function lp(e,t,n=e.pan){e.zoom=Km(t,oe.zoomMin,oe.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function NN(e,t){const n=Km(e.zoom*t,oe.zoomMin,oe.zoomMax),o=n/e.zoom;lp(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function QN(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function jN(e){lp(e,1)}function AE(e,t=e.ici){e.verdict>=0||t<0||t>=cM(e)||(e.coche=e.coche===t?-1:t)}function CE(e){return e.verdict<0&&e.coche>=0}function kE(e){return CE(e)?(e.choisi=e.coche,YI()&&(e.iVrai=e.choisi),e.verdict=0,e.ici!==e.choisi&&lM(e,e.choisi),!0):!1}const LE="Quel tunnel as-tu parcouru ?",GN="Non : c’était celui en vert.";function zN(e){return e.verdict<0||Lr(e)||e.cache?"":GN}function Lr(e){return e.choisi>=0&&e.choisi===e.iVrai}function VN(e,t){lM(e,e.ici+t)}function JN(e){e.verdict>=0||(e.coche>=0?kE(e):AE(e))}function WN(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*q>=oe.carte.bascule&&(e.bascule=-1)}function HN(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*q/oe.encre)}const YN=oe.eclatFaux.monte+oe.eclatFaux.tient+oe.eclatFaux.descend,Qy=Math.max(2,Math.ceil(YN/q));function EE(e){const t=oe.eclatFaux,n=e.verdict*q;return n<t.monte?qa(n/t.monte):n<t.monte+t.tient?1:1-qa((n-t.monte-t.tient)/t.descend)}function XN(e,t=!1){return e.verdict<0||Lr(e)?0:t?1:EE(e)}function e2(e,t=!1){return e.cache&&!t&&Lr(e)}function SE(e,t=!1){return Lr(e)?{k:KN(e,t),juste:!0}:{k:XN(e,t),juste:!1}}function KN(e,t=!1){return e.verdict<0||!Lr(e)?0:e2(e,t)?EE(e):1}function PE(e){return e.verdict>=0&&!Lr(e)&&!e.cache}function TE(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&PE(e)?1:.45,faux:t===e.choisi&&!Lr(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const st=sn.depart.etoiles,Vt=sn.depart.carte,Bo=Math.PI*2,cr=(e,t)=>(e%t+t)%t,Ef=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Se=12;function DE(e,t,n=t,o=-1){const{cx:r,cy:s,f:i}=Vn(t),a=_.cases,c=Bo/a,l=_.paroi.lignes,f=[],d=(m,g)=>m>=n.x&&m<=n.x+n.w&&g>=n.y&&g<=n.y+n.h,h=(m,g,y)=>r+i*(Math.cos(m)+y)/g,p=(m,g,y)=>s-i*(Math.sin(m)+y)/g;for(const m of Jm(e.avance,e)){const{k:g,z0:y,z1:b,fondu:M}=m,x=jr(e,g),A=C=>!!x&&x.trous[cr(C,a)]===1,w=Math.pow(Math.max(0,1-y/_.loin),l.fuite)*M;if(!(w<=.02))for(let C=0;C<l.n;C++){if(o>=0&&C!==o)continue;const E=e.tour+(C+.5)*Bo/l.n;if(A(Math.floor(cr(E-e.tour,Bo)/c)))continue;const[k,S]=Pi(m,y),[P,T]=Pi(m,b),B=Math.hypot(h(E,b,P)-h(E,y,k),p(E,b,T)-p(E,y,S)),F=Math.max(1,Math.round(B/st.ligne));for(let I=0;I<F;I++){const $=(I+V(Se,g,C,I))/F,R=1/(1/y+(1/b-1/y)*$),[U,O]=Pi(m,R),W=h(E,R,U),j=p(E,R,O);d(W,j)&&f.push({x:W,y:j,force:w,ligne:C,z:R})}}}return f}function ZN(e,t,n,o=0,r=st.max){let s=e.map((c,l)=>({...c,i:c.ligne*10007+l}));if(s.length>r){const c=r/s.length;s=s.filter(l=>V(Se,l.i,7,0)<c).slice(0,r)}const i=new Map,a=c=>Math.hypot(c.x-t.x,c.y-t.y);for(const c of s)i.set(c.ligne,Math.max(i.get(c.ligne)??1,a(c)));return s.map(c=>{const l=c.i,f=1-a(c)/(i.get(c.ligne)??1),d=_0(c.ligne,o)+st.long*Math.min(1,.85*f+.15*V(Se,l,11,0));return{x0:c.x,y0:c.y,x1:n.x+V(Se,l,8,0)*n.w,y1:n.y+V(Se,l,9,0)*n.h,allume:d,depart:d+st.tenue*(.6+.8*V(Se,l,14,0)),vol:st.vol,cadre:!1,force:.4+.6*Math.min(1,c.force*2),taille:V(Se,l,12,0),phase:V(Se,l,13,0)*Bo}})}function eQ(e,t,n,o,r,s=Math.ceil(st.max/_.paroi.lignes.n)){const{cx:i,cy:a,f:c}=Vn(t),l=_.cases,{k:f,z0:d,fondu:h}=o;if(h<=.02)return[];const p=jr(e,f),m=jr(e,f-1),g=w=>!!p&&p.trous[cr(w,l)]===1&&!!m&&m.trous[cr(w,l)]===1,[y,b]=Pi(o,d),M=Math.max(1,Math.round(Bo*c/d/st.ligne));let x=[];for(let w=0;w<M;w++){const C=(w+V(Se,f,30,w))/M;if(g(Math.floor(C*l)))continue;const E=e.tour+C*Bo,k=i+c*(Math.cos(E)+y)/d,S=a-c*(Math.sin(E)+b)/d;k<n.x||k>n.x+n.w||S<n.y||S>n.y+n.h||x.push({x:k,y:S,i:1e6+cr(f,4096)*1009+w})}if(x.length>s){const w=s/x.length;x=x.filter(C=>V(Se,C.i,7,0)<w).slice(0,s)}const A=.4+.6*Math.min(1,h*2);return x.map(w=>({x0:w.x,y0:w.y,x1:n.x+V(Se,w.i,8,0)*n.w,y1:n.y+V(Se,w.i,9,0)*n.h,allume:r-.3,depart:r+st.tenue*(.6+.8*V(Se,w.i,14,0)),vol:st.vol,cadre:!1,force:A,taille:V(Se,w.i,12,0),phase:V(Se,w.i,13,0)*Bo}))}function RE(e,t=null){const n=Sa(e),o={boite:{x:n.x,y:n.y,w:n.w,h:n.h},rayon:oe.carte.rayon},r=t?.pts[0];if(!t||!r||r.length<2)return o;const s=Zm(t,0,ra(t,0,e));return{...o,trace:r.map(i=>s(i,i.z))}}function jy(e){const t=_d(e),n=e.trace??[],o=[0];for(let i=1;i<n.length;i++)o.push(o[i-1]+Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]));const r=n.length>1?o[o.length-1]:0,s=t.long+r;return{long:s,point:i=>{const a=cr(i,1)*s;if(a<t.long||r<=0)return t.point(a/t.long);const c=a-t.long;let l=1;for(;l<o.length-1&&o[l]<c;)l++;const f=n[l-1],d=n[l],h=o[l]-o[l-1],p=h>0?Math.min(1,Math.max(0,(c-o[l-1])/h)):0;return{x:f[0]+(d[0]-f[0])*p,y:f[1]+(d[1]-f[1])*p}}}}function _d(e){const t=e.boite,n=Math.max(0,Math.min(e.rayon,t.w/2,t.h/2)),o=t.w-2*n,r=t.h-2*n,s=Math.PI/2*n,i=2*o+2*r+4*s,a=(l,f,d)=>[l+n*Math.cos(d),f+n*Math.sin(d)],c=[[o,l=>[t.x+n+l*o,t.y]],[s,l=>a(t.x+t.w-n,t.y+n,-Math.PI/2+l*Math.PI/2)],[r,l=>[t.x+t.w,t.y+n+l*r]],[s,l=>a(t.x+t.w-n,t.y+t.h-n,l*Math.PI/2)],[o,l=>[t.x+t.w-n-l*o,t.y+t.h]],[s,l=>a(t.x+n,t.y+t.h-n,Math.PI/2+l*Math.PI/2)],[r,l=>[t.x,t.y+t.h-n-l*r]],[s,l=>a(t.x+n,t.y+n,Math.PI+l*Math.PI/2)]];return{long:i,point:l=>{let f=cr(l,1)*i;for(let d=0;d<c.length;d++){const[h,p]=c[d];if(f<=h||d===c.length-1){const[m,g]=p(h>0?Math.min(1,f/h):0);return{x:m,y:g}}f-=h}return{x:t.x,y:t.y}}}}function vw(e){return Math.max(8,Math.round(jy(e).long/Vt.etoiles.pas))}function tQ(e,t){return cr(V(Se,0,35,t)+e*.6180339887498949,1)}function BE(e){return(e.arret?(e.eclat+uv(e.arret,e.fin)+1-e.arret.pas)*q:sn.etoilesAvant)+Vt.etoiles.arrivee}function nQ(e,t){return Math.max(Vt.etoiles.volMin,t-e)}let ct=null;function oQ(e,t,n=t,o=e.eclat*q,r=null){const s=r?.boite,i=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${s?`${s.x}|${s.y}|${s.w}|${s.h}|${r.rayon}`:""}`,a=dv(e);(!ct||ct.tube!==e||ct.cle!==i)&&(ct={tube:e,cle:i,lignes:new Map,joints:new Map,cadre:r?{point:jy(r).point,graine:a,auMoins:vw(r),avecTrace:!!r.trace,pris:0,extra:[],ciel:rQ(e)}:null}),ct.cadre&&r?.trace&&!ct.cadre.avecTrace&&(ct.cadre.point=jy(r).point,ct.cadre.auMoins=vw(r),ct.cadre.avecTrace=!0);const{cx:c,cy:l}=Vn(t),f=_.paroi.lignes.n,d=Array.from({length:f},(p,m)=>m).sort((p,m)=>_0(p,a)-_0(m,a)||p-m);for(const p of d){if(ct.lignes.has(p)||o<_0(p,a))continue;const m=DE(e,t,n,p);let g=ZN(m,{x:c,y:l},n,a,Math.ceil(st.max/f));const y=ct.lignes.size>=f-1;ct.cadre&&(g=mg(ct.cadre,g,y,e,n,o)),ct.lignes.set(p,g)}for(const p of Jm(e.avance,e)){if(cr(p.k,_.paroi.joint)!==0||ct.joints.has(p.k)||EC(e.eclat,e.jointsAvant,p.k,p.za)!=="parti")continue;const m=eQ(e,t,n,p,o);ct.joints.set(p.k,ct.cadre?mg(ct.cadre,m,!1,e,n,o):m)}const h=[];for(const p of ct.lignes.values())h.push(...p);for(const p of ct.joints.values())h.push(...p);if(ct.cadre){const p=ct.cadre;for(;p.ciel.length&&p.ciel[0].allume<=o;){const{i:m,allume:g}=p.ciel.shift();p.extra.push(...mg(p,[sQ(m,g,n)],!1,e,n,o))}h.push(...p.extra)}return h}function rQ(e){const t=Math.max(st.allume,BE(e)-Vt.etoiles.vol-Vt.etoiles.attend);return Array.from({length:Vt.etoiles.ciel},(n,o)=>{const r=3e6+o;return{i:r,allume:st.allume+(t-st.allume)*V(Se,r,36,0)}}).sort((n,o)=>n.allume-o.allume||n.i-o.i)}function sQ(e,t,n){return{x0:n.x+V(Se,e,8,0)*n.w,y0:n.y+V(Se,e,9,0)*n.h,x1:0,y1:0,xe:n.x+V(Se,e,8,0)*n.w,ye:n.y+V(Se,e,9,0)*n.h,allume:t,depart:t+Vt.etoiles.attend,vol:st.vol,cadre:!0,force:1,taille:V(Se,e,12,0),phase:V(Se,e,13,0)*Bo}}function mg(e,t,n,o,r,s){const i=BE(o),a=l=>{const f=e.pris++,d=e.point(tQ(f,e.graine)),h=l.xe===void 0?Vt.etoiles.portee:0,p=l.x0+(r.x+V(Se,f,37,e.graine)*r.w-l.x0)*h,m=l.y0+(r.y+V(Se,f,38,e.graine)*r.h-l.y0)*h;return{...l,x1:d.x,y1:d.y,xe:p,ye:m,cadre:!0,force:1,vol:nQ(l.depart,i)}},c=t.map(a);if(n)for(let l=0;e.pris<e.auMoins;l++){const f=2e6+l;e.extra.push(a({x0:r.x+V(Se,f,8,0)*r.w,y0:r.y+V(Se,f,9,0)*r.h,x1:0,y1:0,xe:r.x+V(Se,f,8,0)*r.w,ye:r.y+V(Se,f,9,0)*r.h,allume:s,depart:s+.15,vol:st.vol,cadre:!0,force:1,taille:V(Se,f,12,0),phase:V(Se,f,13,0)*Bo}))}return c}function uM(e,t,n){const o=XB,r=Math.max(0,Math.min(1,e)),s=cr(t/Bo*7.31,1),i=o.scint.lent+(o.scint.vite-o.scint.lent)*s,c=1-(o.scint.min+(o.scint.max-o.scint.min)*cr(s*3.7,1))*(.5+.5*Math.sin(n*i+t));return{r:o.r.min+(o.r.max-o.r.min)*Math.pow(r,o.r.courbe),a:(o.a.min+(o.a.max-o.a.min)*Math.pow(r,o.a.courbe))*c}}function iQ(e,t){const n=Ef((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};if(e.cadre&&e.xe!==void 0&&e.ye!==void 0)return aQ(e,e.xe,e.ye,t,n);const o=Ef((t-e.depart)/e.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/Bo-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,l=uM(e.taille,e.phase,t);let f=st.r*(.9+.2*r),d=st.calme+(st.vif-st.calme)*r;return e.cadre&&(f+=(Vt.etoiles.r-f)*o,d+=(Vt.etoiles.vif-d)*o),{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:f*l.r,alpha:n*e.force*d*l.a,eclat:r}}function aQ(e,t,n,o,r){const s=e.depart+e.vol,i=Math.max(e.depart,s-Vt.etoiles.rassemble),a=Math.max(0,Math.min(1,(Math.min(o,i)-e.depart)/Vt.etoiles.eparpille)),c=1-(1-a)*(1-a),l=e.x0+(t-e.x0)*c,f=e.y0+(n-e.y0)*c,d=Ef((o-i)/Math.max(1e-6,s-i)),h=(1-c)*(1-d),p=uM(e.taille,e.phase,o);let m=st.r*(.9+.2*h),g=st.calme+(st.vif-st.calme)*h;m+=(Vt.etoiles.r-m)*d,g+=(Vt.etoiles.vif-g)*d;const y=Math.sin(d*Math.PI)*(e.phase/Bo-.5)*40,b=e.x1-l,M=e.y1-f,x=Math.hypot(b,M)||1;return{x:l+b*d-M/x*y,y:f+M*d+b/x*y,r:m*p.r,alpha:r*e.force*g*p.a,eclat:h}}function fM(e,t=!1){return e<0||t?-1:e*q}function cQ(e,t=!1){if(!e.arret||t)return-1;const n=(uv(e.arret,e.fin)+1)*q;return Math.min(1,e.arret.pas*q/(n+Vt.pose))}function FE(e,t,n,o){e=Math.max(0,Math.min(1,e));const r=.35*e+.65*e*e,s=(t.x+n.x)/2,i=(t.y+n.y)/2-.25*Math.hypot(n.x-t.x,n.y-t.y),a=1-r,c=Math.max(0,o);return{x:a*a*t.x+2*a*r*s+r*r*n.x,y:a*a*t.y+2*a*r*i+r*r*n.y,r:c+(t.r-c)*Math.pow(1-e,1.6),balle:e<1?1:0,point:e<1?0:1}}function lQ(e){const t=Vt.eclat;return e<=t.de||e>=t.en?0:e<t.haut?Ef((e-t.de)/(t.haut-t.de)):Math.pow(1-(e-t.haut)/(t.en-t.haut),2)}function Gy(e){return Ef((e-Vt.trait.de)/Vt.trait.en)}const uQ=oe.parait,Zl=Math.PI*2,up=_.paroi.lignes.n,er=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Qe=13,xr=Ae.change;function dM(e,t){return xr.de+xr.en*e/Math.max(1,t)}function zy(e,t){return 1-er((t-e)/xr.fond)}const hM=Ae.rassemble.de,qd=Ae.rassemble.de+Ae.rassemble.en,$E=Ae.fin;function Od(e,t,n=!1){if(!e||n||!e.apresUnFaux||!e.cartes||e.depuis<0)return-1;const o=Math.max(0,t-e.depuis)*q;return o<$E?o:-1}const fQ=hM;function pM(e,t=!1){return!e||e.verdict<Qy||!e2(e,t)?-1:(e.verdict-Qy)*q}function dQ(e){return er((e-qd)/Ae.trait)}function hQ(e){return er((e-qd)/Ae.verre.en)}function pQ(e){const t=dQ(e),n=e>=qd;return{verre:hQ(e),lignes:Array.from({length:up},()=>t),joint:()=>n,jointEn:()=>n}}function mQ(e){return e>=hM}function gQ(e){const t=Ae.cartes;return{carte:1-er((e-Ae.carte.de)/Ae.carte.en),trace:1-er((e-xr.de)/xr.en),marques:1-er(e/t.marques),pile:1-er(e/t.rentrent)}}function yQ(e){return e<Ae.balle.de?-1:Math.min(1,(e-Ae.balle.de)/($E-Ae.balle.de))}function bQ(e,t,n,o){const r=FE(1-Math.max(0,Math.min(1,e)),t,n,o);return{x:r.x,y:r.y,r:r.r}}function xQ(e){const{de:t}=Ae.balle,{avant:n,haut:o,apres:r}=Ae.balle.eclat,s=t-n,i=t+o,a=t+r;return e<=s||e>=a?0:e<i?er((e-s)/(i-s)):Math.pow(1-(e-i)/(a-i),2)}function mM(e,t){const n=ra(e,e.ici,t);return{boite:n.boite,rayon:oe.carte.rayon*n.s,depart:{x:n.ax,y:n.ay}}}const vQ=e=>.5-Math.sin(Math.asin(1-2*Math.max(0,Math.min(1,e)))/3);function MQ(e,t){const n=e.ici,o=e.pts[n];if(!o||o.length<2)return[];const r=Zm(e,n,ra(e,n,t)),s=o.map(f=>r(f,f.z)),i=o.length,a=[];let c=0,l=0;for(let f=1;f<i;f++){const[d,h]=s[f-1],[p,m]=s[f],g=Math.hypot(p-d,m-h);for(;c<=l+g;){const y=g>0?(c-l)/g:0,b=(f-1+y)/i,M=a.length,x=Ae.trace.pas*(1-Ae.trace.inegal+2*Ae.trace.inegal*V(Qe,M,24,0));c+=x,a.push({x:d+(p-d)*y+(V(Qe,M,25,0)-.5)*2*Ae.trace.hors,y:h+(m-h)*y+(V(Qe,M,26,0)-.5)*2*Ae.trace.hors,allume:Math.max(0,xr.de+xr.en*vQ(1-b)-.12),taille:V(Qe,M,20,0),phase:V(Qe,M,21,0)*Zl})}l+=g}return a}function wQ(e,t,n,o){return Array.from({length:e},(r,s)=>s).sort((r,s)=>r+t*V(Qe,r,o,n)-(s+t*V(Qe,s,o,n)))}function AQ(e){const t=_.longueur,n=_.paroi.joint,o=Math.ceil((e+_.proche)/t/n)*n,r=Math.floor((e+_.loin)/t),s=[];for(let i=o;i<=r;i+=n)s.push(i);return s}function CQ(e,t,n,o,r){const s=e/Math.max(1,t),i=a=>(a%s+s)%s+n*V(Qe,a,r,o);return Array.from({length:e},(a,c)=>c).sort((a,c)=>i(a)-i(c)||a-c)}const IE=CQ(Ae.tour.morceaux,Ae.tour.departs,Ae.tour.mele,0,27),Vy=V(Qe,0,35,0);function kQ(){const e=[];return IE.forEach((t,n)=>e[t]=dM(n,Ae.tour.morceaux)),e}function _E(e){const t=e.lettres;if(!t.length){const n=e.reglage.morceaux,{x0:o,large:r}=LQ(e.points);return Array.from({length:n},(s,i)=>({x0:i===0?-1e6:o+i*r/n,x1:i===n-1?1e6:o+(i+1)*r/n}))}return pE(t)}function LQ(e){const t=e.map(o=>o.x),n=t.length?Math.min(...t):0;return{x0:n,large:Math.max(1e-6,(t.length?Math.max(...t):0)-n)}}function qE(e){return Math.min(Ni.pas,xr.en/Math.max(1,e-1))}function OE(e){const t=(r,s)=>{const i=[];return wQ(r,e.reglage.mele,0,s).forEach((a,c)=>i[a]=dM(c,r)),i},n=e.lettres.length||e.reglage.morceaux,o=qE(n);return{texte:Array.from({length:n},(r,s)=>xr.de+Xm(s)*(o/Ni.pas)),cadre:t(e.reglage.cadre,e.slot+1)}}function EQ(e){const t=OE(e),n=_E(e),o=(l,f)=>xr.fond*.6*V(Qe,l,f,e.slot),r=qE(e.lettres.length||e.reglage.morceaux)/Ni.pas,s=e.points.map((l,f)=>{const d=t.texte[mE(n,l.x)];return{...l,allume:d+Ni.fond*.6*r*V(Qe,f,36,e.slot),depart:d+(sM(d)-d)*r}}),i=_d(e.plaque.cadre),a=e.reglage.cadre,c=Ae.trace;for(let l=0,f=0;l<i.long;f++){const d=l/i.long,h=i.point(d),p=t.cadre[Math.min(a-1,Math.floor(d*a))]+o(f,41);s.push({x:h.x+(V(Qe,f,37,e.slot)-.5)*2*c.hors,y:h.y+(V(Qe,f,38,e.slot)-.5)*2*c.hors,taille:V(Qe,f,39,e.slot),phase:V(Qe,f,40,e.slot)*Zl,allume:p,depart:p+Ae.brille}),l+=c.pas*(1-c.inegal+2*c.inegal*V(Qe,f,42,e.slot))}return s}const SQ={trace:[],tete:[]};let Ic=null;function UE(e,t,n,o,r=SQ,s=e.avance){const i=o.boite,a=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${i.x}|${i.y}|${i.w}|${i.h}|${o.rayon}|${s}`;if(Ic&&Ic.tube===e&&Ic.cle===a&&Ic.sources===r)return Ic.etoiles;const c=dv(e),l=_d(o).point,f=sn.depart.carte.etoiles,d=Math.ceil(sn.depart.etoiles.max/up),h=[],p=(C,E)=>({i:C,x0:0,y0:0,cible:E,de:"tour",allume:0,depart:0,arrivee:qd,r0:f.r,a0:f.vif,taille:V(Qe,C,3,0),phase:V(Qe,C,4,0)*Zl});for(let C=0;C<up;C++){let E=DE(e,t,n,C);if(E.length>d){const k=d/E.length;E=E.filter((S,P)=>V(Qe,C*10007+P,5,0)<k).slice(0,d)}E.forEach((k,S)=>h.push(p(C*10007+S,{ligne:C,z:k.z})))}const m=h.slice(),g=Ae.rond.etoiles;for(const C of AQ(s))for(let E=0;E<g;E++){const k=1e6+(C&4095)*1009+E;h.push(p(k,{rond:C,u:(E+V(Qe,k,8,0))/g}))}const y=Ae.tour,b=h.slice().sort((C,E)=>V(Qe,C.i,29,c)-V(Qe,E.i,29,c)||C.i-E.i);b.forEach((C,E)=>{const k=Math.min(y.morceaux-1,Math.floor(E*y.morceaux/b.length)),S=IE[k],P=l(Vy+(S+V(Qe,C.i,28,c))/y.morceaux);C.x0=P.x,C.y0=P.y,C.allume=dM(k,y.morceaux)+xr.fond*.6*V(Qe,C.i,2,c),C.depart=C.allume+Ae.brille});const M=[],x=(C,E)=>m[Math.floor(V(Qe,C,E,c)*m.length)%m.length];m.length&&r.trace.forEach((C,E)=>{M.push({...x(E,22),i:2e6+E,x0:C.x,y0:C.y,de:"trace",allume:C.allume,depart:C.allume+Ae.brille,r0:f.r,a0:f.vif,taille:C.taille,phase:C.phase})}),m.length&&r.tete.flatMap(C=>EQ(C)).forEach((C,E)=>{M.push({...x(E,23),i:3e6+E,x0:C.x,y0:C.y,de:"tete",allume:C.allume,depart:C.depart,r0:_o.eclat.r,a0:1,taille:C.taille,phase:C.phase})});const A=Ae.rassemble.portee,w=[...h,...M].map(({i:C,...E})=>({...E,xe:E.x0+(n.x+V(Qe,C,30,c)*n.w-E.x0)*A,ye:E.y0+(n.y+V(Qe,C,31,c)*n.h-E.y0)*A}));return Ic={tube:e,cle:a,sources:r,etoiles:w},w}function PQ(e,t,n,o){if(!n.length)return null;const{cx:r,cy:s,f:i}=Vn(t),a="ligne"in o?o.z:Math.max(_.proche,Math.min(_.loin,o.rond*_.longueur-e.avance));let c=n[0];for(const h of n)if(c=h,a>=h.z0)break;const[l,f]=Pi(c,a),d="ligne"in o?e.tour+(o.ligne+.5)*Zl/up:e.tour+o.u*Zl;return{x:r+i*(Math.cos(d)+l)/a,y:s-i*(Math.sin(d)+f)/a,force:Math.pow(Math.max(0,1-a/_.loin),1.2)}}function NE(e,t,n,o,r=e.arrivee){const s=sn.depart.etoiles,i=er((t-e.allume)/Math.max(.05,Math.min(.3,e.depart-e.allume))),a=er((t-r)/Ae.fond);if(i<=0||a>=1)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:0,pris:0};const c=Math.max(e.depart,Math.min(hM,r-.001)),l=Math.max(0,Math.min(1,(Math.min(t,c)-e.depart)/Ae.rassemble.eparpille)),f=1-(1-l)*(1-l),d=e.x0+(e.xe-e.x0)*f,h=e.y0+(e.ye-e.y0)*f,p=Number.isFinite(r)?er((t-c)/Math.max(1e-6,r-c)):0,m=uM(e.taille,e.phase,t);let g=e.r0+(s.r*.9-e.r0)*f,y=e.a0+(s.calme-e.a0)*f;g+=(s.r-g)*p,y+=(s.vif-y)*p;const b=Math.sin(p*Math.PI)*(e.phase/Zl-.5)*40,M=n-d,x=o-h,A=Math.hypot(M,x)||1;return{x:d+M*p-x/A*b,y:h+x*p+M/A*b,r:g*m.r,alpha:i*y*m.a*(1-a),eclat:p*(1-a),pris:p}}function QE(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1,cartes:null,avance:0,ciel:{x:0,y:0}}}function Mw(e,t){return t(ir(e.graine))}function jE(e){return 1+e.chutes+e.refaits}function GE(e,t){const n=jE(t);if(n<=1)return e;const o=pd(e.traces.map((r,s)=>s),ir((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function zE(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*q}function TQ(e,t,n=!1){return!e||n||e.apresUnFaux?1:Math.min(1,zE(e,t)/I1.fondu)}function Jy(e){return!e||e.depuis<0}function VE(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0,avant:"",roule:1,brise:-1};const o=zE(e,t)-(e.apresUnFaux&&!n?qd:0),{vient:r,tenue:s,part:i,roule:a}=I1.etiquette,c=jE(e),l=`Essai ${c}`,f=String(c-1);if(o<0)return{texte:l,alpha:0,avant:f,roule:1,brise:-1};if(n){const p=o<s?1:1-(o-s)/i;return{texte:l,alpha:Math.max(0,p),avant:f,roule:1,brise:-1}}if(o>=s)return{texte:l,alpha:0,avant:f,roule:1,brise:o-s};const d=o<r?o/r:1,h=Math.max(0,Math.min(1,(o-a.de)/a.duree));return{texte:l,alpha:Math.max(0,Math.min(1,d)),avant:f,roule:1-(1-h)*(1-h)*(1-h),brise:o-s}}const DQ=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],RQ=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function gM(e){return e.etape==="meme"?RQ:DQ}function ww(e,t){const n=Es.couleurs;return e==="meme"&&t?n[t]:n[e]}function BQ(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function JE(e){return e!=="retenir"}function t2(e){return e!=="esquiver"}const FQ=1/60,$Q=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function IQ(e,t,n,o=!1){const r=Es,s=((n-e.debut)*FQ-t*r.entre)/r.allume;return o?s>=0?1:0:$Q(s)}const n2=(e,t,n)=>Math.max(t,Math.min(n,e)),va=(e,t,n)=>e+(t-e)*n,Sf=e=>{const t=n2(e,0,1);return t*t*(3-2*t)},gg=Math.PI*2,_Q=(e,t)=>(e%t+t)%t,uc=kr+Math.round(Oe.zephyr.spirale*re.effondrement/q);function WE(e){return 1-(1-n2((kt(e)-uc)/(kt(Gn)-uc),0,1))**2}function qQ(e){const t=lo(e).effondrement,n=Oe.zephyr;return Sf((t-n.rouleDe)/n.rouleEn)}function yg(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function HE(e){const t=Vn(e);return{...Wm({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function OQ(e,t){const n=t.sphere(e),o=HE(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Ds,s:n}}function UQ(e,t,n){const o=Oe.zephyr,r=HE(n.cadre).r/Ds,s=Sf((kt(e)-uc)*q/o.retrecit),i=n.sphere(kr).r,a=i>0&&n.rFin>i&&t.r>0?n2(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return va(va(1,o.fond,s),r,Sf((a-.25)/.75))}function YE(e,t){const n=Oe.zephyr,o=t.sphere(uc),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=_Q(Math.PI/2-i,gg)+gg*n.tours,l=NQ,f=Math.min(n.prise,l),[d,h]=XE(f,l,l);let p=2*gg*Wr.elan/Wr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const NQ=Math.max(.1,(kt(Gn)-kt(uc))*q);function XE(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function QQ(e,t){const n=n2((kt(t)-kt(uc))*q,0,e.duree),[o,r]=XE(Math.min(Oe.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function Aw(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function o2(e,t,n,o=!1){const r=lo(e);if(e<kr||r.entree>=1)return null;const s=Oe.zephyr,i=qQ(e);if(o){const I=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:Hk(e),regard:1,alpha:1-r.entree,croise:!0,sx:I.x,sy:I.y}}const a=WE(e),c=n.sphere(e),l=Sf((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=YE(t,n),d=OQ(e,n),h=va(s.plat,1,a),p=va(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+QQ(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=UQ(e,c,n),M=Sf(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=I=>va(Math.min(Math.max(0,I),x),x,M),C=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),k=A.y+w(t.y-A.y),S=A.y+A.h-w(A.y+A.h-t.y);let P=p;if(c.x>C&&c.x<E&&c.y>k&&c.y<S){const I=Aw(c,g,y,C,E,k,S),$=n.sphere(uc),R=Math.min(Math.max(0,t.x-A.x),x),U=Math.min(Math.max(0,A.x+A.w-t.x),x),O=Math.min(Math.max(0,t.y-A.y),x),W=Math.min(Math.max(0,A.y+A.h-t.y),x),j=Aw($,Math.cos(f.a0),Math.sin(f.a0),A.x+R,A.x+A.w-U,A.y+O,A.y+A.h-W),Y=va(Math.max(1,f.d0/j),1,M);P=Math.max(0,yg(p,-1e9,I*Y,s.borneDouce*M))}const T=yg(c.x+g*P,C,E,s.borneDouce*M),B=yg(c.y+y*P,k,S,s.borneDouce*M),F=va(1,s.regardTube,r.entree);return{x:T,y:B,echelle:b,roule:i,lisere:l,regard:F,alpha:1,croise:!1,sx:c.x,sy:c.y}}const Yo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function jQ(e,t,n){const o=e-t<Yo.memoire,r=e-n<Yo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const GQ=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],ds=[];let Er=null,Cw=!1;function zQ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function VQ(){Er||(Er=document.createElement("canvas"),Er.className="etincelles",Er.setAttribute("aria-hidden","true"),document.body.appendChild(Er));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(Er.width!==Math.round(t*e)||Er.height!==Math.round(n*e))&&(Er.width=Math.round(t*e),Er.height=Math.round(n*e));const o=Er.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function JQ(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function dn(e,t){return e+Math.random()*(t-e)}function En(e,t){const[n,o,r]=KE(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function KE(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function WQ(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Yo.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,En(o,.85*r)),l.addColorStop(.35,En(o,.35*r)),l.addColorStop(1,En(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Yo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,En(o,.45*r)),h.addColorStop(1,En(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,En(o,.9*r)),p.addColorStop(1,En(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function HQ(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+dn(-.4,.4),n+dn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function kw(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function YQ(e,t,n,o){const r=n?1:-1,s=Math.floor(Yo.debit*o+Math.random());for(let i=0;i<s&&ds.length<Yo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?dn(30,48):c==="gerbe"?dn(16,26):dn(Yo.vieMin,Yo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;ds.push({x:e,y:t,vx:d?dn(-.4,.9)*r:dn(1.2,3.4)*r*f,vy:d?h*dn(1.1,2.3)*f:dn(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&ds.length<Yo.max+8){const i=Math.round(dn(34,56));ds.push({x:e,y:t-1,vx:dn(.15,.35)*r,vy:dn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function XQ(e){e.lineCap="round";const t=[];for(let n=ds.length-1;n>=0;n--){const o=ds[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=dn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){ds.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=kw(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(dn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+dn(-.5,.5),vy:o.vy*.5+dn(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=kw(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)ds.length<Yo.max+12&&ds.push(n);e.globalAlpha=1}function ZE(e){requestAnimationFrame(ZE);const t=VQ();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of GQ){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&JQ(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Yo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=jQ(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;WQ(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(HQ(t,l,f,o.meche),YQ(l,f,o.bout==="droite",o.meche))}XQ(t)}function KQ(){Cw||zQ()||typeof requestAnimationFrame!="function"||(Cw=!0,requestAnimationFrame(ZE))}function ZQ(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function eS(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function yM(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function ej(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function tS(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function tj(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:eS(r,i).trim(),boite:c,st:i})}return t}function r2(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:eS(n,i),boite:s,st:i}}function nS(e,t){if(typeof requestAnimationFrame!="function")return null;const n=tj(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:B,st:F}of n){M.font=yM(F),"letterSpacing"in M&&(M.letterSpacing=ej(F)),M.fillStyle=F.color;const I=M.measureText(T),$=parseFloat(F.fontSize)||16;M.fillText(T,B.left,tS(I,$,B.top,B.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let C=1/0,E=-1/0,k=1/0,S=-1/0;for(let T=0;T<d;T++)for(let B=0;B<f;B++)(x[(T*f+B)*4+3]??0)<=8||(A.push(B),w.push(T),T<C&&(C=T),T>E&&(E=T),B<k&&(k=B),B>S&&(S=B));if(!A.length)return null;const P=ZQ(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:C,bas:E,gauche:k,droite:S,lignes:P}}function oS(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const eu=Ue.fil;function nj(e,t,n,o,r,s,i,a,c,l){const f=eu.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function oj(e){const t=eu.effrite;return t.de+e/Math.max(1,eu.points-1)*t.duree}function rj(e,t){const n=(t-1-e.tb)*q;if(n<0)return[];const o=[];for(let r=0;r<eu.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<oj(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function Lw(e){return e.manges.every(Boolean)}function rS(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*q/eu.minceEn));return e.larg*(1+(eu.mince-1)*n)}const sS=Math.PI*2;function bM(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function sa(e){return Math.abs(bM(e))}function Lc(e){if(bM(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function xM(e){return Math.max(Oe.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function vM(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function sj(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&l.push(d,h),y>=0!=b>=0){const M=y/(y-b);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function iS(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function MM(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*sS;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function fp(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function ij(e){return WI(Oe.pas)*e}function aS(e,t){return{parts:Math.max(Oe.partsMin.rond,Math.round(sS*e/t)),anneaux:Math.max(Oe.anneauxMin,Math.round(e/t))}}function aj(e,t,n,o){const{parts:r}=aS(n,o);return MM(e,t,n,Math.max(xM(n),3*r))}function cS(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Oe.bougeX*a:0,m=h%s?(i()-.5)*Oe.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function lS(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function cj(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const lj=1e-6;function uj(e,t){const n=t.length/2,o=bM(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<lj)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const fj=1e-6,dj=64;function Wy(e,t,n,o){const[r,s,i,a]=iS(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of cS(r,s,i,a,c,l,o)){const h=uj(d,e);h.length&&sa(h)>fj&&f.push(h)}if(f.length>=n||c*l>=dj)return f;c++,l++}}function hj(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function Ew(e,t,n,o){if(cj(e))return Wy(e,t,n,o);const[r,s]=vM(e),i=Math.max(n,Math.round(hj(e)/t)),a=Math.max(Oe.anneauxMin,Math.round(Math.sqrt(sa(e)/Math.PI)/t));return lS(r,s,e,i,a,o)}function Sw(e,t,n,o,r){const{parts:s,anneaux:i}=aS(n,o);return lS(e,t,aj(e,t,n,o),s,i,r)}function s2(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function pj(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||s2(e)&&!e.ar}function mj(e){return s2(e)&&!!e.ar||e.t==="heart"}const wM=2;function dp(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Ud(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Nd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function gj(e,t,n,o){return yj(e,t,ij(n),o).map(Lc)}function yj(e,t,n,o){const r=e.y??0,s=Oe.partsMin;if(e.t==="dot"&&!e.ar)return Sw(e.x,r,(e.s??0)*.5,n,o);if(s2(e)&&!e.ar)return Ew(uS(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of qs(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...cS(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??ye,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...Wy(f,n,s.forme,o),...Wy(d,n,s.forme,o)]}case"bomb":return Sw(e.x,r,Ud(e),n,o);case"bombsq":{const i=Nd(e),a=fp(e.x-i,r-i,2*i,2*i,3,Oe.pointsCoin);return Ew(a,n,s.carre,o)}default:return[]}}function uS(e){return Lc(fS(e))}function fS(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return MM(e.x,t,n*.5,xM(n*.5));case"square":return fp(e.x-n/2,t-n/2,n,n,4,Oe.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return fp(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Oe.pointsCoin)}default:return[]}}function bj(e,t){const n=e.y??0;if(s2(e))return[fS(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of qs(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=dS(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ye;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Ud(e);return[MM(e.x,n,o,xM(o))]}case"bombsq":{const o=Nd(e);return[fp(e.x-o,n-o,2*o,2*o,3,Oe.pointsCoin)]}default:return[]}}function dS(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const Pw=24,xj=22,Hy=[12,21],hS=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${Hy.join(" ")}${hS.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function pS(e,t,n,o){const r=o/Pw,s=a=>t+(a[0]-Pw/2)*r,i=a=>n+(a[1]-xj/2)*r;e.moveTo(s(Hy),i(Hy));for(const[a,c,l]of hS)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const AM=1.2;function Pf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Qd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(H.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function mS(e,t,n,o,r,s,i=Am.lavis,a=Ei.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,Pf(r,i.centre)),f.addColorStop(.75,Pf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),pS(e,t,n,o),e.fill(),e.globalAlpha=l*s*Ei.opacite,e.strokeStyle=Qd(r,Ei.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const vj=(e,t,n)=>e+(t-e)*n,Mj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function qo(e,t,n,o,r,s,i){const a=Qo.duree/q*(.7+.6*r())*(o.sorte==="obstacle"?Qo.obstacle:1),c=(r()-.5)*2*Qo.ecart,l=Qo.loin*s*(.4+.6*r()),f=(r()-.5)*2*Qo.tourne,d=n*q/Qo.grandit,h=i===void 0?1:Qo.grain*vj(Qo.petit,1,Mj(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function gS(e){return!1}function yS(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**Qo.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function wj(e,t){return 0}function Tw(e,t){return 0}function fo(e){return e/re.ecranRef}const yi=Oe.obstacles;function Ti(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function Ru(e,t){if(e.t==="couloir")return qs(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ye;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function bS(e,t,n){return Ru(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function Aj(e,t){let n=1/0;for(const[o,r,s,i]of Ru(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function Dw(e,t,n){let o=n?1/0:-1/0;for(const r of Ru(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function Cj(e,t,n){return Ru(e,n).every(o=>o[2]<=t)}function Gs(){const e=lc(Pe,!1),t=N.origine,n=N.largeur||u.width,o=N.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Fv(n,o,{x:e.x+t.x,y:e.y+t.y})}}function jd(e,t,n){return fc(e,t+e.ox,n+e.oy)}function fc(e,t,n){return Iv(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const Yy=3;let wh=null;function kj(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(wh&&wh.cle===o)return wh.t;const r=Math.max(1,Math.ceil(n/Yy)),s=[];for(let a=0;a<=r;a++)s.push(jd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Oe.bordNoir*s.length)-1)];return wh={cle:o,t:i},i}function Rw(){return u.gcPhase!=="montee"||u.gcT<Pe?!1:u.gcT>=kj(Gs())}function Lj(e,t,n){const o=[];for(const[r,s,i,a]of Ru(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/Yy)),p=Math.max(1,Math.ceil((d-l)/Yy));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function Ej(e,t){let n=1/0;for(const[r,s,i,a]of Ru(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=Ge.proche*i_(n-$v(t.H),t.dmax);return f_(o)}function Sj(e,t,n=u.gcT,o=!1,r=0){const s=Ej(e,t);if(s>n+r)return s;const i=Lj(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=jd(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function ul(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:Ti(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Ti(e):Ti(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function xS(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),Z()?ul(e,"palit",o,o,n):pj(e)?ul(e,"fendu",o,-1,n):mj(e)&&!(e.t==="heart"&&e.rare)?ul(e,"entier",o,-1,n):ul(e,"palit",o,o,n)}function vS(e){if((e.t==="bomb"||e.t==="bombsq")&&dp(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function Pj(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||vS(o),!o.gc)){if(!bS(o,e,t)){o.dead=!0;continue}o.gc=xS(o,n,!1)}}function Tj(e,t,n){vS(e),t.x0=e.x,t.y0=Ti(e);for(const o of gj(e,u.height,fo(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function MS(){return 1-(1-Qs())*yr()}function Xy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function Dj(e){return e.t==="gate"?(e.flash??0)>0?Xa:tt:H}function Ky(e,t){const n=lc(u.gcT,!1);return n.r>yi.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-yi.margeSphere}function wS(e,t,n,o,r,s,i=0){const a=u.height,c=AS(t,-o,-r),l=i?c:sj(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=vM(l),h=MS();return u.gcPremier.pieces.push({sorte:"eclat",p:qo(f+N.origine.x,d+N.origine.y,n,{sorte:"obstacle"},s,fo(a),sa(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:Ue.elan*o,encre:Xy(Dj(e),h),terne:Xy(tt,h),trait:i}),!0}function Rj(e,t,n,o,r){const s=MS(),i=Xy(Tu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:qo(n+N.origine.x,o+N.origine.y,t,{sorte:"obstacle"},r,fo(u.height)),rang:-1,larg:(e.s??0)*AM,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Ei.large})}function Bj(e){const[t,n,o,r]=iS(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function AS(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function Fj(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=Gs();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=ul(c,"palit",t,t);else if(bS(c,n,o)&&Cj(c,n,o))c.gc=xS(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-Ti(c);if(l.px=c.x,l.py=Ti(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!Hr(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=Sj(c,a,t,!m,m?Oe.fleches/q:0);m?g-t<=Oe.fleches/q&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(Oe.fleches/q)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=Dw(c,o,l.sorte==="entier"),p=s&&(Aj(c,o)<yi.pres||f>0&&h<yi.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*q>=Ue.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*q>=yi.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&Tj(c,l,e);const m=c.x-l.x0,g=Ti(c)-l.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const A=AS(M.poly,m,g),[w,C]=vM(A);if(M.tb===1/0&&t>=l.tb&&(b||jd(a,w,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(Ky(w,C))M.avale=t;else{const E=wS(c,A,t,f,d,e);M.cache=E?t+Ue.relais:t}}!(M.avale>=0&&(t-M.avale)*q>=yi.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!$j(c,l,t,f,d,e)&&f>0&&Dw(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||Hr(c))&&(c.flash=(c.flash??0)-1)}function $j(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*AM/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(Ky(e.x,i)?t.avale=n:(Rj(e,n,e.x-o,i-r,s),t.cache=n+Ue.relais),!0)}const a=uS(e);return Bj(a)?(Ky(e.x,i)?t.avale=n:(wS(e,a,n,o,r,s,e.ar?wM:0),t.cache=n+Ue.relais),!0):!1}function Ij(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=ul(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function _j(){for(const e of u.obs)e.gc&&(Hr(e)?e.dead=!0:delete e.gc)}function qj(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function CM(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*q/yi.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*q/Ue.palit)):1}function Oj(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*q/yi.avale))}function CS(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Oe.fleches/q,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const Tf=(e,t,n)=>Math.max(t,Math.min(n,e)),fl=(e,t,n)=>e+(t-e)*n,kM=e=>{const t=Tf(e,0,1);return t*t*(3-2*t)},Uj=Math.PI*2,e1=6,Oa=.001,Df=.999,Nj=Pe,Rl=kt(wc),kS=kt(Gn)+ut.reforme/q,Qj=Math.ceil(Gn+ut.reforme/q);function Zy(e,t=!1){return 0}function jj(e){const t=kt(e);return t<Rl?t>=ar()?1:0:(1-Tf((t-Rl)/(kS-Rl),0,1))**2}function Bw(e,t=!1){return t?0:e>=wc?1:0}function LS(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const ES=(()=>{const{x0:e,x1:t,y0:n,y1:o}=ut.boite,r=ut.pas,{queue:s,bec:i}=ut.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=Tf((d-s)/(i-s),0,1),m=Tf(ut.hasard*V(e1,l,f,0)+(1-ut.hasard)*p,.001,.999),g=LS(Nj,wc,b=>jj(b)>=m),y=Rl+(1-Math.sqrt(m))*(kS-Rl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=Ds,tr:y,an:Uj*V(e1,l,f,1),loin:ut.loin+ut.plusLoin*V(e1,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of ES){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function Gj(e){return[]}const SS=[0,1].map(e=>{const t=ut.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:ut.oeilDe+ut.oeilEn*V(e1,100+e,o,r)});return n});function LM(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const bi=2/ut.oeil;function zj(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Ds,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function Vj(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function Jj(e,t=!1){return[]}function EM(e){const t=lo(e).effondrement;return kM((t-Oe.zephyr.rouleDe-ut.detacheApres)/ut.detacheEn)}function Wj(e){const t=ut.rentre/q;return kM((kt(e)-(Rl-t))/t)}const eb=LS(kr,wc,e=>EM(e)>0);function Hj(e,t){const n=wc-eb+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=o2(eb+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function Yj(e,t){const n=Tf(t-eb,0,e.long.length-1);return e.long[Math.floor(n)]}function Xj(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:fl(e.xs[r],e.xs[s],i),y:fl(e.ys[r],e.ys[s],i)}}const i2=e=>3.5*(1+.75*e);function Kj(e,t,n,o){const r=EM(e),s=Wj(e);if(r<=.01||s>=Df)return null;const i=Yj(o,e),a=Ds*t.echelle,c=i2(t.peur)*t.echelle,l=ut.chevauche,f=1-kM(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=Xj(o,m),[y,b]=n[h];return{x:fl(fl(g.x,y,f),t.x,s),y:fl(fl(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function Fw(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const PS=2*Te.aller+Te.tenue,Zj=Math.max(PS,Te.retard+1);function eG(e){return e<0||e>=PS?0:e<Te.aller?Fw(e/Te.aller):e<Te.aller+Te.tenue?1:1-Fw((e-Te.aller-Te.tenue)/Te.aller)}function tG(e){const t=Math.hypot(1,Te.haut);return[e*Te.portee/t,-.35*Te.portee/t]}function hp(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=eG(s),[a,c]=tG(r);return[e+(a-e)*i,t+(c-t)*i]}function TS(e){return e<0?Ui:Pu}const nG=9;function oG(e){u.smoke.push({x:u.birdX+e*nG,y:u.birdY-2,vx:e*Te.elan,vy:-1.6*Te.monte,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,pouvoir:e})}function $w(e,t){return e<0?-1:(e===Te.retard&&oG(t),e+1>=Zj?-1:e+1)}function rG(){if(u.apercu)return;const e=zv()||K1(u.pretBleu,u.slowGauge,u.slowActive),t=Vv()||K1(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:$w(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:$w(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function SM(){return u.gcPhase==="montee"&&u.gcT>=Pe}const Rf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),tb=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function DS(){return 1-(1-Qs())*yr()}function RS(e,t,n,o,r,s,i,a){const c=o/2,l=Lc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:qo(t+N.origine.x,n+N.origine.y,r,{sorte:"vol"},a,fo(u.height),sa(l)),poly:l,v:0,encre:s,terne:i})}function Iw(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const _w=new Map;function BS(e){const t=_w.get(e);if(t)return t;const n=zh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;Iw(c,l,e,n*.75)&&r.push({x:c,y:l,encre:Iw(c,l,e)})}const s={pas:n,c:r};return _w.set(e,s),s}function sG(e,t,n=u.gcT,o=Gs(),r=Math.random){const{pas:s,c:i}=BS(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=Z(),f=Rf(Oi),d=tb(Rf(tt),DS());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;jd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&RS(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function FS(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Ue.relais}function iG(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!FS(e,n,t))return!1;return!0}function aG(e){return e.porte?Rf(Xa):e.pouvoir!==void 0?Rf(TS(e.pouvoir)):Cv(e.glycine??0)}function cG(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%zh.fil!==0)return;const s=t.fil!==void 0?jM(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=aG(t),a=t.pouvoir!==void 0||!!t.porte;RS(e,t.x,t.y,Math.max(zh.grainMin,Math.min(zh.grainMax,s)),n,a?i:tb(i,o),tb(Rf(tt),o),r)}let Ku=new Uint8Array(64);function lG(e,t=u.gcT,n=Gs(),o=Math.random){const r=u.smoke;if(!r.length)return;Ku.length<r.length&&(Ku=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=jd(n,d.x,d.y)<=t?1:0;Ku[f]=h,s+=h}if(!s)return;const i=Z(),a=DS(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Ku[f]===1;if(h&&!i&&cG(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>Ku[d]!==1)}const uG=I0.bouchee/q;function fG(e=Math.random){u.gcPremier=bv(),u.gcPremier.heuresEclats=WF(e),u.gcPremier.bandeau=HF(mL(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,Mv,e),dG(u.gcPremier)}function dG(e){const t=Gs(),n=zs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=fc(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>N1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Cd(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(r2(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Ad(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,fc(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>N1?1/0:l}}function $S(){u.gcPremier=bv()}function hG(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?pG(t,n,e):u.gcPhase==="effondrement"&&SG(t,n,e),u.gcPhase==="montee"&&DG(t),wG(t,n),SM()&&lG(t,n),TG(t,n),AG(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of rj(s,n))vG(t,s,a,i,n,e)}t.fils.some(Lw)&&(t.fils=t.fils.filter(s=>!Lw(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+uG>=n&&(o[r++]=i)}o.length=r}function pG(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=bG(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};tu(e,s)||nb(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!tu(e,s)&&Cd(s)&&nb(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&qw(e,t,n,"tawFerveur")}else qw(e,t,n,"tawPauseBtn")}mG(e,t,n),gG(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&_S(e,t,o);for(const o of e.heuresEclats)o===t&&MG(e,t,n)}function mG(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=Cd(i),f=l?r2(l.n,l.i)?.boite:null,d=zs();c=f&&f.width>0?fc(Gs(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!tu(e,i)&&nb(e,t,n,i)}}}function gG(e,t,n){if(e.heuresCoeurs.size)for(const o of GC(Math.max(0,u.lives),PM(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Ad(o)?.getBoundingClientRect(),i=zs();r=s&&s.width>0?fc(Gs(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&IS(e,t,n,o)}}function qw(e,t,n,o){const r={sorte:"case",id:o};if(!tu(e,r)){e.aCacher.push({piece:r,des:t});for(const s of OS(r,zs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:qo(i,a,t,{sorte:"bandeau"},n,fo(u.height))})}}}function zs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function yG(){return js(u.gcT,!1)}function PM(e){const t=new Set(bq());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function bG(e,t,n){const o=GC(Math.max(0,u.lives),PM(e));return o.length?(IS(e,t,n,o[0]),!0):!1}function IS(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Ad(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=zs();e.pieces.push({sorte:"coeur",p:qo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,fo(u.height)),rang:o,larg:s.width,couleur:US(getComputedStyle(r).color)??Tu})}function nb(e,t,n,o){const r=Cd(o);e.aCacher.push({piece:o,des:t});const s=r?r2(r.n,r.i):null;if(!s)return;const i=zs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:qo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,fo(u.height)),ch:s.ch,police:yM(s.st),couleur:Bf(Wi(s.st.color)??io(H)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function _S(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<Ue.fil.vide)return;const f=zs(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(nj(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,yG(),fo(N.hauteur),n==="bleue"?Ui:Pu,N.largeur>0?xG(Gs()):void 0))}const xG=e=>(t,n)=>Math.min(N1,fc(e,t,n));function vG(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=rS(t,r)*Ue.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:qo(a,c,r,{sorte:"cadre"},s,t.s,sa(b)),poly:Lc(b),v:0,encre:Wi(t.couleur)??io(t.couleur),terne:io(tt)})}function Ow(e,t){return Hr(e)||!!e.gc&&t>=e.gc.tb}function MG(e,t,n){const o=Ue.eclats,r=ye/o.mur,s=o.bout*r,i=fo(u.height),a=[],c=x=>x>o.marge&&x<u.width-o.marge;for(const x of u.obs)if(!(x.t!=="couloir"||x.dead||Ps(x)||Ow(x,t)))for(const A of qs(x,u.height)){const[w,C,E,k]=A.rect;(c(w)||c(E))&&k-C>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of u.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||Ps(x)||x.bouncy||x.libre||Ow(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[x,A,w,C]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,C-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*Jl(f.x)-(f.vx0??0))*u.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=Ud(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=Nd(f),w=Math.floor(n()*4),C=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:C),h=x+(w===2?-A:w===3?A:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=Lc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Qs();e.pieces.push({sorte:"eclat",p:qo(y+N.origine.x,b+N.origine.y,t,{sorte:"bordDeMur"},n,i,sa(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Ue.elan*m,encre:Bl(io(H),M),terne:Bl(io(tt),M)})}function wG(e,t){const n=Gj();if(SM()&&ut.actif,!n.length||Z())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const k=o2(t,{x:u.birdX,y:u.birdY},Ym(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=Ec(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=zj(a,c.queue),g=yr(),y=1-(1-Qs())*g,b=Bl(io(H),y),M=Bl(io(tt),y),x=Wi(zi(vr(),g))??io(H),A=Bf(Bl(x,y)),w=fo(u.height),C=(k,S)=>{const P=k*h,T=S*p;return[r+P*f-T*d,s+P*d+T*f]},E=k=>{if(!Vj(k.x,k.y,m))return;const[S,P]=C(k.x,k.y),T=S+N.origine.x,B=P+N.origine.y,F=k.s*i/2,I=Lc([-F,-F,F,-F,F,F,-F,F]);let $=0;const R=()=>V(6,k.i,50,$++);e.pieces.push({sorte:"miette",p:qo(T,B,t,{sorte:"zephyr"},R,w,sa(I)),poly:I,encre:b,terne:M,lisere:A})};for(const k of n)e.noirZephyr.has(k.i)||E(k)}function AG(e,t,n){const o=qS(t);if(!(!o||Z()))for(const r of o.segs)r.vole&&r.tb===t&&kG(e,t,n,r,o)}function qS(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<El-1)return null;const n=u.gcCadre,o=N.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=CG(n,e)}function CG(e,t){const n=N.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:T_),c=e?.encre??(s&&Wi(s.borderTopColor))??io(H),l=Bl(io(tt),Qs()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=zs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=D_(m,Math.max(0,p-a/2),Ue.cadre.pas),y=Gs();d=B_(g,(b,M)=>fc(y,b,M),El,tL),e&&(d=F_(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function kG(e,t,n,o,r){const s=Lc($_(o,r.largeur));e.pieces.push({sorte:"eclat",p:qo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,fo(u.height),sa(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function LG(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function tu(e,t){return yq(t)||e.aCacher.some(n=>LG(n.piece,t))}function Uw(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function Nw(e,t,n){const o=r2(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:yM(o.st),couleur:Bf(Wi(o.st.color)??io(H)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function OS(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Cd(e),o=n?Nw(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Ad(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...Uw(o,t),rang:e.rang,larg:o.width,couleur:US(getComputedStyle(n).color)??Tu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=Nw(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...Uw(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:Bf(Wi(r.borderTopColor)??io(H)),barres:Bf(Wi(r.color)??io(H))}]}default:return[]}}function EG(e=Math.random){qm();const t=u.gcPremier,n=zs(),o=[],r=d=>{if(tu(t,d))return;const h=OS(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=mL();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=Oe.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:kr+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*re.effondrement/q),fait:!1}))}function SG(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||_S(e,t,r.cote);continue}if(!tu(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:qo(i,a,t,{sorte:"bandeau"},n,fo(u.height))})}}}}function PG(){for(const e of u.gcPremier.restes)e.fait=!0}function TG(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Ue.relais?!0:(By(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function DG(e){const t=Math.max(0,u.lives);for(const n of PM(e))n>=t&&RG(e,n,!1)}function RG(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):xq(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Wi(e){return KE(e)}function US(e){const t=Wi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function io(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Bl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function Bf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const NS=["montee","effondrement","entree","tube","choix","retour"],tr=e=>NS.indexOf(e),BG=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function FG(){if(!Us()){if(u.gcOuverture>=0){++u.gcOuverture>=fE&&IG();return}!u.gcGarde&&Q1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&Ac()),u.flightFrames>=u.gcA&&!xv(u)&&$G()}}function $G(){Us()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&Ac())}function IG(){Us()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=QE(Math.floor(D1("tube")()*2**32)),u.gcTube=a2(),u.gcTube.avance=jS(kr),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,fG(),Ac())}function a2(){const e=u.gcEssais??(u.gcEssais=QE(Math.floor(D1("tube")()*4294967296)));let n=Mw(e,o=>q5(o,W1.actif,Wr.duree));if(nu()==="retenir"){const o=n.chemin;n=Mw({graine:(e.graine^1540483477)>>>0},r=>q5(r,W1.actif,Wr.duree,o))}return JE(nu())||gv(n),n}function TM(){const e=u.gcTube;return u.gcChoix?u.gcChoix:!e?.arret||!u.gcEssais||!t2(nu())?null:(bg?.tube!==e&&(bg={tube:e,ch:xE(GE(e,u.gcEssais),!0)}),bg.ch)}let bg=null;function nu(){return u.gcQuestion?.mode??null}function DM(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=BQ(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&sB(r.mode),n.attend=!1,r.mode==="retenir"){const s=a2();$F(n,s),s.attend=!1,u.gcTube=s}else JE(r.mode)||gv(n)}const _G={effondrement:kr,entree:Yk,tube:Gn};function qG(e){u.gcPhase=e;const t=_G[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{Pj(),EG(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&_m(),u.relic&&u.relic.trem===void 0&&Ac(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,Sv(.4));break}case"entree":Ij(),PG();for(const n of BG)By({sorte:"case",id:n});By({sorte:"nom"});break;case"tube":{$S(),qj();const n=u.gcTube??(u.gcTube=a2());if(Em(n,0),n.peur=Oe.zephyr.peurTube,u.gcQuestion=null,!Z()){const o={x:u.birdX,y:u.birdY};OF(n,YE(o,Ym(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&t2(nu())&&(u.gcChoix=xE(GE(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,Sm(),Qv(),D("tawStick")?.classList.add("on");break}}function QS(e){D("taw")?.classList.toggle("cadre-casse",e)}function ob(){QS(X_(u,Z()))}function OG(){QS(!1)}function dl(e){for(;tr(u.gcPhase)<tr(e);)qG(NS[tr(u.gcPhase)+1])}function UG(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*q;return Lr(e)?e2(e,Z())?pM(e)>=fQ:t>=Math.max(oe.encre+Rs/1e3,NG):Z()?t>=_o.disperse:e.verdict>=QG}const NG=kN(CN(LE)),QG=Qy;function Qw(e){const t=u.gcEssais;if(!t)return;e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,t.cartes=e?u.gcChoix:null,u.gcChoix=null,u.gcPhase="tube";const n=u.gcTube;u.gcTube=a2(),n&&(t.ciel=ZU(t.ciel,n,u.gcTube)),t.avance=u.gcTube.avance,Od(t,u.gcT,Z())>=0&&(u.gcTube.retenue=0),D("tawStick")?.classList.add("on")}function jG(){c2();const e=dC*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const GG=kr;function jS(e){return(kt(e)+1-kt(Gn))*_.vitesse*q}function zG(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>GG||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function VG(){const e=u.gcChoix;if(t2(nu())&&(!e||!Lr(e)))return;const t=oe.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function JG(e){if(!Us())return;u.gcT++,zG(),tr(u.gcPhase)<tr("tube")&&(dl(E_(u.gcT).phase),hG(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(Em(u.gcTube,jS(u.gcT)),u.gcTube.peur=zl(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")){const n=u.gcEssais;let o;t.chute>=0&&t.chute+1>=_.chute?Qw(!1):(o=Od(n,u.gcT,Z()))>=0?mQ(o)&&N5(t,0):(n?.cartes&&(n.cartes=null),N5(t,e),t.sortie>=0&&dl("choix"),!t2(nu())&&t.sortie*q>=LC&&dl("retour"),u.gcChoix&&WN(u.gcChoix),UG()&&(Lr(u.gcChoix)?dl("retour"):Qw(!0)))}if(u.gcPhase==="retour"){const n=Py();if(++u.gcRetour,!n&&Py()&&VG(),u.gcRetour>=O_){jG();return}}ob()}function WG(e){if(!(!Us()||tr(u.gcPhase)>=tr(e))){if(e==="choix"){dl("tube"),ob(),DM("deux",!1),VF(u.gcTube);return}dl(e),qS(),ob()}}const HG=6;function ule(){!Us()||tr(u.gcPhase)>tr("tube")||(tr(u.gcPhase)<tr("tube")&&WG("tube"),DM("deux",!1),zF(u.gcTube,HG))}function c2(){_j(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,$S(),Qv(),yL(null),D("tawStick")?.style.removeProperty("opacity"),OG();for(const e of rb)e()}const rb=[];function Bu(e){rb.includes(e)||rb.push(e)}const YG=5e3,XG={sx:0,sy:0,rs:0,mx:0,my:0,rl:0};let t1="",n1=null,j0=null,hl=null,Ir=null,Fl=null,Ff=1/0,jw=!1;const Zu=new Float32Array(8);function xg(){for(const e of[hl,Ir])e&&(e.width=0);hl=Ir=null,Fl=null,j0=null,n1=null,t1="",Ff=1/0}function Gw(e,t){const n=document.createElement("canvas"),o=Math.min(window.devicePixelRatio||1,2);n.width=Math.max(1,Math.ceil(e*o)),n.height=Math.max(1,Math.ceil(t*o));const r=n.getContext("2d");return r?(r.setTransform(o,0,0,o,0,0),{c:n,g:r}):null}function KG(e){const t=j0,{i0:n,i1:o}=Wk(t,e,Ff);if(Ff=e,o<=n||!Ir||!Fl)return;const r=Ir.getContext("2d");if(r){r.save(),r.globalAlpha=1,r.globalCompositeOperation="source-over",r.fillStyle=Fl,r.strokeStyle=Fl,r.beginPath();for(let s=n;s<o;s++){_v(t,t.ordre[s],Zu),r.moveTo(Zu[0],Zu[1]);for(let i=2;i<8;i+=2)r.lineTo(Zu[i],Zu[i+1]);r.closePath()}r.fill(),r.lineWidth=1,r.stroke(),r.restore()}}function ZG(e,t,n,o){jw||(Bu(xg),jw=!0);const r=ts();if(u.gcPhase!=="retour"||o||Ov(r))return t1&&xg(),!1;const s=`${e}x${t}`;if(s!==t1&&(xg(),t1=s),!j0){n1??=Jk(e,t,js(Pe),XG,0,YG);const a=r>=es.monde[0];for(let c=n1.next();;c=n1.next()){if(c.done){j0=c.value;break}if(!a)break}}if(!j0)return!0;const i=Os(r);if(!hl){const a=Gw(e,t),c=Gw(e,t);if(!a||!c)return!1;n().peindre(a.g),hl=a.c,Ir=c.c,Fl=c.g.createPattern(hl,"no-repeat");const l=hl.width/e;Fl?.setTransform?.(new DOMMatrix([1/l,0,0,1/l,0,0])),Ff=1/0}return i<Ff&&KG(i),!0}function ez(){return Ir}function tz(e,t,n){lE(e,t,n),Ir&&e.drawImage(Ir,0,0,Ir.width,Ir.height,0,0,t,n)}const zw=Math.PI*2,nz=(e,t,n)=>Math.max(t,Math.min(n,e)),_c=e=>{const t=nz(e,0,1);return t*t*(3-2*t)},Ah=re.montee+re.effondrement+re.entree;function oz(e,t=!1){const n=kt(e)*q,o=re.montee,r=lo(e).montee,s=L_(e),i=n>=0&&n<Ah,a=1-_c((n-$c.b)/Math.max(.05,Ah-$c.b)),c=_c((n-o)/Math.max(.1,$c.milieu-o)),l=(.25*_c((r-.3)/.7)+.75*c)*a,f=i?yt.noircit*(1-eL(e)):0,d=i?yt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,yt.ondule/3),p=Ah-yt.tourDuree,m=(n-p)/yt.tourDuree,g=m>0&&m<1&&yt.tours>0,y=re.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:yt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:yt.allonge*_c((n-($c.milieu-y))/y)*(1-_c((n-$c.milieu)/Math.max(.1,Ah-$c.milieu))),angle:g?yt.tours*zw*_c(m):0,vit:g?yt.tours*zw*6*m*(1-m)/yt.tourDuree:0}}function rz(e,t,n,o,r=yt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function sz(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}const iz=Math.PI*2,qc=De.fondRgb.join(","),az=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function RM(e=u,t=Z()){if(!az(e))return null;const n=oz(e.gcT,t),o=Ik(),r=Math.max(0,Math.min(1,(n.t-re.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const pp={copie:0,pose:0,appels:0};function l2(e,t,n){pp.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),pp.appels++}const Vw=new WeakMap;function GS(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=Vw.get(t);n||(n=document.createElement("canvas"),Vw.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),pp.copie+=n.width*n.height,n):null}function zS(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const VS=()=>(N.hauteur||375)/re.ecranRef;function JS(e,t,n,o,r,s,i){const a=VS();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=GS(e);if(!c)return;const l=c.height/n,f=N.hauteur||n,d=s.ondule*a,h=rz(f,o.y+r,d,s.t,d<yt.onduleFine?yt.bandes/2:yt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),zS(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*l,M=Math.min(c.height-b,(y-g)*l+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/l),l2(e.canvas,c.width,M))}e.restore()}const Jw=new WeakMap;function WS(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=Jw.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},Jw.set(s,i));const a=Math.max(1,Math.round(s.width*yt.traineReduite)),c=Math.max(1,Math.round(s.height*yt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),zS(l,o.x,o.y,-r.vit*.025,1+r.allonge/yt.echos),l.globalAlpha=.24*(1-1/(yt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=yt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),pp.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),l2(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function Ww(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function cz(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=VS();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${qc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${qc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${qc},0)`),e.fillStyle=a,Ww(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${qc},${i})`),c.addColorStop(.6,`rgba(${qc},${.6*i})`),c.addColorStop(1,`rgba(${qc},0)`),e.fillStyle=c,Ww(e,t,n,o,a)}}function lz(e,t,n,o,r){!o||!r||o.r<=0||(JS(e,t,n,o,0,r,!1),WS(e,t,n,o,r))}function uz(e,t,n){const o=RM();if(!o||!Ik().surLeVol)return;const r=js();if(r.r<=0)return;const s=N.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,JS(e,t,n,i,s.y,o,!0),WS(e,t,n,i,o),e.restore()}let g0=!1;function fz(){return g0}function dz(e=document.body){const t=RM(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-iz*yt.tours)<1e-4){g0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),g0=!1);return}const o=js(),r=N.largeur,s=N.hauteur,i=sz(n,o.x,o.y,r,s);g0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,g0=!0}let sb=null,o1=null;function Hw(){sb=null,o1=null}const hz=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function pz(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return o1&&Hw(),null;const s=u.gcDefile;o1!==s&&(Hw(),o1=s);const i=u.gcT,a=n();sb??={d0:t-tE(s,i),s0:e/cw};const c=sb,l=e/cw,f=Array.from({length:rp},(h,p)=>GU(p,i,c,s,a)*l),d=i>=Zv(rp-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-hz(QU(p,i)):1)}}const ib=Math.PI*2,r1=()=>(N.hauteur||re.ecranRef)/re.ecranRef;function HS(e){const t=js(0,e);return{x:t.x,y:t.y}}function mz(e,t){const n=N.largeur,o=N.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function BM(e){if(e)return null;const t=yN(u);if(t<0||!N.largeur||!N.hauteur)return null;const n=HS(e),o=mz(n.x,n.y),r=xN(t,o,r1());return r?{o:r,x:n.x,y:n.y,anneaux:vN(r,o)}:null}function vg(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const Yw=new WeakMap;function gz(e){let t=Yw.get(e);return t||(t=document.createElement("canvas"),Yw.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function YS(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,ib),o>0&&e.arc(t,n,o,0,ib,!0)}function Xw(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),YS(e,r,s,a,l),e.clip();for(const[x,A,w,C]of c){const E=Math.max(x,g),k=Math.max(A,y),S=Math.min(w,b),P=Math.min(C,M);if(S-E<.5||P-k<.5)continue;const T=r+(E-r)/h,B=s+(k-s)/h;e.drawImage(t,T*p,B*m,(S-E)/h*p,(P-k)/h*m,E,k,S-E,P-k),l2(e.canvas,(S-E)*p,(P-k)*m)}e.restore()}function XS(e,t,n,o,r,s,i){if(!s.length)return;const a=GS(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];Xw(e,a,t,n,o,r,g,0,vg(o,r,g.a,g.b,t,n))}e.restore();return}const c=gz(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=vg(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)Xw(c,a,t,n,o,r,m,m.a,vg(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",YS(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),l2(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function yz(e,t,n,o){const r=Et.point,s=wN(u,r1(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,ib);const i=Math.min(1,s.coeur/(r.coeur*r1()));e.lineWidth=2*r.contour*r1()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function bz(e,t,n,o=Z()){if(u.gcOuverture<0)return;const r=BM(o);r&&XS(e,t,n,r.x,r.y,r.anneaux,!1)}function xz(e,t,n){if(u.gcOuverture<0)return;const o=BM(Z());if(!o)return;const r=N.origine;XS(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const vz="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",G0=new Map;function Kw(){for(const e of G0.keys())e.style.removeProperty("translate");G0.clear()}function Mz(){const e=u.gcOuverture>=0?BM(Z()):null,t=e?D("lavisFond"):null;if(!e||!t){G0.size&&Kw();return}const n=t.getBoundingClientRect();for(const o of co(vz)){let r=G0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},G0.set(o,r),Bu(Kw)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?Zh(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function wz(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=Z(),n=HS(t);yz(e,n.x-N.origine.x,n.y-N.origine.y,t)}const Az=60,Cz=5e3;let FM="",ab=null,Zc=null,_r=null,rt=null,$M=null,$f=null,IM="",ou=-1/0,cb=-1/0,Ua=null,If=!1,Zw=0,eA=0,tA=!1;const Lo=[],pl=[];function lb(){rt&&(rt.width=0),rt=null,$M=null,$f=null,IM="",_r=null,Zc=null,FM="",ab=null,ou=-1/0,cb=-1/0,Ua=null,Lo.length=0,pl.length=0}const kz=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function Lz(){return kz()&&u.gcT>=Pe-Az?!0:(FM&&lb(),!1)}const Ez=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function KS(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function nA(e,t,n){rt||(rt=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);rt.width=Math.max(1,Math.ceil(e*o)),rt.height=Math.max(1,Math.ceil(t*o));const r=rt.getContext("2d");if(!r){rt=null;return}r.setTransform(o,0,0,o,0,0),$M=n.peindre(r),$f=n.teinte,IM=KS($f(e/2,t/2)),_r&&M_(_r,n.astres),ou=Pe-1,Lo.length=0,pl.length=0}const ln=new Float32Array(8),Sz={sx:0,sy:0,rs:0,mx:0,my:0,rl:0};function Pz(e,t){const n=_r,{i0:o,i1:r}=Wk(n,ou,e);if(ou=e,r<=o||!rt)return;const s=rt.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=fo(t);for(let a=o;a<r;a++){const c=n.ordre[a];_v(n,c,ln),s.moveTo(ln[0],ln[1]);for(let y=2;y<8;y+=2)s.lineTo(ln[y],ln[y+1]);if(s.closePath(),!n.envol[c])continue;y_(n,c,ln);const l=(ln[0]+ln[2]+ln[4]+ln[6])/4,f=(ln[1]+ln[3]+ln[5]+ln[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=ln[y]-l,h[y+1]=ln[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=qo(l,f,d,{sorte:"ciel"},ir(b_(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||Lo.push({p:m,poly:h,couleur:KS($f?$f(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function Tz(e){let t=0;for(const r of Lo)r.fin>e?Lo[t++]=r:pl.push(r.p);Lo.length=t;const n=I0.bouchee/q;let o=0;for(const r of pl)r.tb+r.T>e-n&&(pl[o++]=r);pl.length=o}function Dz(e,t,n,o){tA||(Bu(lb),tA=!0);const r=u.gcT;if((ab!==u.gcDefile||e!==Zw||t!==eA)&&(lb(),ab=u.gcDefile,Zw=e,eA=t,FM=`${e}x${t}`),!_r){if(Zc||(Zc=Jk(e,t,js(Pe),Sz,Bk(Ge.envol*Ge.densite),Cz)),r>=Pe){for(let i=Zc.next();;i=Zc.next())if(i.done){_r=i.value;break}}else if(r!==cb){cb=r;const i=Zc.next();i.done&&(_r=i.value)}}return Ua=r,If=o,r<Pe||!_r?{pouls:0,peint:!1}:r>ar()&&!Lo.length?(rt&&(rt.width=0),rt=null,{pouls:Tw(),peint:!0}):((!rt&&r<=ar()||rt&&r<ou)&&nA(e,t,n()),!o&&rt&&r>ou&&Pz(Math.min(r,ar()),t),Tz(r),{pouls:Tw(),peint:!0})}const Rz=[...Ls.echos,[0,Qo.opacite]],Bz={x:0,y:0,e:0,rot:0,u:0,vers:0},Oc=new Map;function Fz(e,t,n,o,r){const s=o.e*(1+Ls.etire*o.u*o.u)*n,i=o.e*(1-Ls.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function oA(e,t,n,o){const r=Ua;let s=0;for(const i of t){if(o&&(r-i.p.tb<Ls.echoDes*i.p.T||!gS(i.p)))continue;const a=yS(i.p,r-o*i.p.T,n.x,n.y,Bz);a&&(s||e.beginPath(),Fz(e,i.poly,1,a,0),s++)}return s>0}function rA(){return!If&&rt?rt:null}function $z(e,t,n,o){const r=Ua??u.gcT;if(lE(e,t,n),rt){const s=e.globalAlpha;If&&(e.globalAlpha=s*(1-Ez((r-Pe)/(ar()-Pe)))),e.drawImage(rt,0,0,rt.width,rt.height,0,0,t,n),e.globalAlpha=s}return o&&!If&&Lo.length&&Iz(e,o),$M}function Iz(e,t){for(const s of Oc.values())s.length=0;for(const s of Lo){let i=Oc.get(s.couleur);i||(i=[],Oc.set(s.couleur,i)),i.push(s)}for(const[s,i]of Oc)i.length||Oc.delete(s);const n=IM||Lo[Lo.length>>1].couleur,o=e.globalAlpha,r=HI();for(const[s,i]of Rz)if(!(s&&!r)){if(e.globalAlpha=o*i,s){oA(e,Lo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of Oc)oA(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function _z(){return!_r||Ua===null?null:If?Ua>=ar():v_(_r,Ua)}const qz={x:0,y:0,e:0,rot:0,u:0,vers:0},_f=[...Ls.echos,[0,Qo.opacite]],sA=new WeakMap;function Oz(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(I0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=wj(s.p))}return Math.min(I0.poulsMax,e+o*I0.pouls)}function Uz(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)Hz(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*q/Ue.palit;i<=0||(e.globalAlpha=i,Mg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){jz();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-ji((r-s.p.tb)*q/Ue.efface);if(i<=0)continue;e.globalAlpha=i,Mg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}gS(s.p);for(let i=0;i<_f.length;i++){const[a,c]=_f[i];if(a)continue;const l=yS(s.p,r-a*s.p.T,t.x,t.y,qz);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){Gz(i,a>0,s,l,f);continue}e.globalAlpha=c,Mg(e,s,l,f)}}zz(e)}e.restore()}function Nz(e,t){const n=u.gcCadre,o=u.gcPhase;if(o==="retour"){const i=ts();if(!n||t||Ov(i)||!Qz(n))return;iA(e,n,Os(i),!1,1);return}const r=u.gcT;if(!n||!n.segs.length||r<El||o!=="montee"&&o!=="effondrement"&&o!=="entree")return;const s=t?1-ji((r-El)/(tL-El)):1;iA(e,n,r,t,s)}function Qz(e){const t=N.origine;return e.taille.W===u.width&&e.taille.H===u.height&&e.taille.coinX===t.x&&e.taille.coinY===t.y}function iA(e,t,n,o,r){if(r<=0)return;let s=0,i=!1;for(const a of t.segs){if(!o&&a.tb<=n){i=!1;continue}s||e.beginPath(),i||e.moveTo(a.x0,a.y0),a.arc?e.arc(a.arc.cx,a.arc.cy,a.arc.r,a.arc.a0,a.arc.a1):e.lineTo(a.x1,a.y1),i=!0,s++}s&&(e.save(),e.globalAlpha=r,e.lineCap="butt",e.lineJoin="round",e.lineWidth=t.largeur,e.strokeStyle=`rgb(${t.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const _M=_f.map(()=>[new Map,new Map,new Map]),ZS=new WeakMap;function jz(){for(const e of _M)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function Gz(e,t,n,o,r){const s=Jz(n),i=Wz(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=_M[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&ZS.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+Ls.etire*o.u*o.u),d=o.e*(1-Ls.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;l.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function zz(e){for(let t=0;t<_f.length;t++){const n=_f[t][1],o=_M[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=wM,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?ZS.get(s):void 0;l&&(e.globalAlpha=n*ut.lisereA,e.lineWidth=ut.lisere,e.strokeStyle=l,e.stroke())}}}}function Mg(e,t,n,o){const r=n.e*(1+Ls.etire*n.u*n.u),s=n.e*(1-Ls.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=sA.get(t);i===void 0&&(i=tS(e.measureText(t.ch),t.corps,-t.h/2,t.h),sA.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":mS(e,0,0,t.larg,t.couleur,1,Am.cueilli,t.bord??Ue.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const wg=8,aA=new WeakMap,Ch=new Map,Vz=512;function Jz(e){let t=aA.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},aA.set(e,t)),t}function Wz(e,t,n){const o=Math.max(0,Math.min(wg-1,Math.floor(n*wg)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Ch.get(s),r===void 0){const i=o/(wg-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Ch.size>=Vz&&Ch.clear(),Ch.set(s,r)}t.crans[o]=r}return r}function Hz(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*q/Ue.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=rS(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Lt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],ge=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Dt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function lr(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Hi(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const $l=1-Ht.part,cA=Math.min(Ht.passage,Ht.part/2),mp={midi:$l/2,crepuscule:$l,minuit:$l+Ht.part/2},kh=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:mp.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:mp.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Lt(e.haut),bas:Lt(e.bas),encre:Lt(e.encre),soleil:Lt(e.soleil)}));function e9(e){let t=0;for(;t<kh.length-2&&e>kh[t+1].h;)t++;const n=kh[t],o=kh[t+1],r=lr((e-n.h)/(o.h-n.h));return{haut:ge(n.haut,o.haut,r),bas:ge(n.bas,o.bas,r),encre:ge(n.encre,o.encre,r),soleil:ge(n.soleil,o.soleil,r)}}function Gd(e){return e<=$l?0:Math.min(lr((e-$l)/cA),lr((1-e)/cA))}const t9=Lt("#EEF1F5"),n9=Lt("#1E2947"),Yz=ge(t9,n9,Ht.haut),Xz=ge(t9,n9,Ht.horizon),o9=Lt("#141A33");function Na(e,t,n,o=0){const r=eV(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:ub(r.haut,Kz,$t.fonceHaut*o,$t.encreCiel),bas:ub(r.bas,Zz,$t.fonceBas*o,$t.encreCiel),contraste:r.contraste*(1+.15*o)}}const Kz=Lt("#0F1426"),Zz=Lt("#232B45"),lA=Lt(H);function ub(e,t,n,o){if(uA(lA,ge(e,t,n))>=o)return ge(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;uA(lA,ge(e,t,a))>=o?r=a:s=a}return ge(e,t,r)}function r9(e){return ub(e,o9,$t.nuee,$t.encreMin)}function s9(e,t){return t<=0||e.nuit<=0?e:{...e,haut:ge(e.haut,r9(e.haut),V$(t))}}function eV(e,t,n){const o=e9(e),{trou:r}=t;let s=ge(o.haut,Lt("#F2D6CC"),n*vs.force),i=ge(o.bas,Lt("#F7E4DC"),n*vs.force*.8),a=ge(o.encre,Lt("#5C1A10"),n*vs.encre);s=ge(s,Lt("#D9D7CF"),r*.9),i=ge(i,Lt("#E6E4DD"),r*.7),a=ge(a,Lt("#0B0B07"),r);const c=Gd(e),l=Ft.contraste*(1+.6*r)*(1-qM(t))*(1+(Ht.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=ge(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,Yz),bas:f(o.bas,i,Xz),encre:f(o.encre,a,o9),soleil:o.soleil,contraste:l,hautJour:s}}function gp(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function uA(e,t){const n=gp(e),o=gp(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const tV=e9(mp.midi).haut;function fb(e,t){const n=(gp(e.haut)+.05)/(gp(tV)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Ht.suit*(1-fA(o)/fA(t))}function fA(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const i9=.28,nV=.163;function a9(e){return 1-Ht.teinte*Math.min(1,Math.max(0,e))}function vr(){const e=Md(),t=s9(Na(N.heure,{trou:0,defi:N.etats.defi},0,e),e),n=fb(t,i9)/a9(t.nuit);return Lt(He).map(o=>Math.min(255,Math.round(o*n)))}function oV(e,t){const n=((e+t)/Ht.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const ur=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function rV(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function qM(e){const{paliDefi:t,paliDedale:n}=Ft;return e.defi*(t+(n-t)*(e.dedale??0))}const OM=667,zd=375,c9=16,Pa=Math.ceil(Math.max(c9,he.trait.long)*he.rouge.couchee*1.3)+4,l9=4,sV=Math.max(c9,he.trait.long*1.5)+4;function iV(e){return 1+he.profondeur*(e-.5)}const aV=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),db=10,yp=31,xo=(()=>{const e=Hi(yp),t=Hi(yp+2);return Array.from({length:aV},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:iV(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function cV(){const e=xo.length,t=Hi(yp+1),n=Hi(yp+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:u9(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function u9(e){return he.coups.tous*60*(.5+e())}const N={defile:0,image:0,heure:Ft.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Hi(Ft.graine+1),allure:Ft.allureCalme,largeur:OM,hauteur:zd,pouvoirs:{bleu:0,rouge:0},pluie:cV(),couloirs:xU(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function hb(e=Date.now()){const t=e/1e3/Ft.duree;pb=mb!==void 0?mb:lV()?mp.minuit:null,N.heure=pb??t%1,N.jours=Math.floor(t)%Ht.lunaison}let pb=null,mb;function fle(e,t=Date.now()){mb=e,hb(t)}function lV(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function f9(e){const{monte:t,tient:n,retombe:o}=vs;return e<0?0:e<t?lr(e/t):e<t+n?1:1-lr((e-t-n)/o)}function uV(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:K.active||K.injecting||u.injecting||nw()?1:0,dedale:nw()?1:0}}function fV(){const e=N.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});N.vols.push({x:N.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function dV(e,t){const n=N.hauteur,o=ur[e],r=NM(n)[e].pts,s=b9(t+N.defile*o.vit,y9(e,n))/(n/zd);return r[Math.min(r.length-1,Math.round(s/2))].y}function hV(){const e=N,t=Hi(Ft.graine+2+u.defisGagnes),n=Cn.plan,o=[.7,1,1.4][n],r=e.largeur*Cn.depuis,s=Math.ceil((Cn.oiseaux-1)/2)*12*o,i=Array.from({length:Cn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:dV(n+1,r-m*Cn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(OM*(1-Cn.depuis)+40+s),l=Math.round(Cn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*Cn.cime,duree:l,oiseaux:i}}function pV(e,t,n){const o=n-t.rang*Cn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=lr(r*3),c=Cn.serre+(1-Cn.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(Cn.battement-1)*l*(1-Math.exp(-o/l))/6,encre:lr(o/14)*lr((e.duree-o)/10)}}function mV(){const e=N;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!Z()&&(e.feteAttente=Cn.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!tM()?hV():e.fete&&++e.fete.age>Cn.etale+e.fete.duree&&(e.fete=null)}function gV(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:Ft.allureCalme}function yV(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function d9(e,t){return{lx:e+2*Pa,ly:t+l9+sV}}function h9(){const e=Math.min(2,N.largeur*N.hauteur/(OM*zd));return Math.min(xo.length,Math.round(he.gouttes*e*(1+Q$())))}function bV(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function gb(e,t){return lr((e-t*he.tour)/(1-he.tour))}function xV(){const e=N.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:N.largeur+Pa+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function p9(e){let t=0;for(const n of N.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function m9(e){const t=he.rideaux.largeur,n=(e+N.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+N.image*7e-4)}function vV(e,t){let o=0;for(let r=0;r<48;r++)o+=m9(e+(r+.5)/48*t);return o/48}function Ag(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function g9(){return Math.min(xo.length,Math.ceil(h9()*(1+he.rideaux.part))+db)}function MV(e){const t=N,n=t.pluie,o=1/(he.fondu*60),r=yV();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=bV(t.image),i=.55+.45*rk(),a=(Lv()-ne.penteMin)/(ne.penteMax-ne.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=d9(t.largeur,t.hauteur),d=Z();!d&&--n.prochainCoup<=0&&(xV(),n.prochainCoup=u9(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-Pa)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=h9(),p=vV(-Pa,l),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=g9();for(let b=0;b<y;b++){const M=xo[b],x=gb(t.pouvoirs.bleu,M.tour),A=gb(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,C=n.x[b]*l-Pa,E=n.coups.length?p9(C):0,k=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),S=s+he.ecartPente*.3*M.dp+.9*E,P=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,B=w*k+A*i*T,F=w*(P-S*k)-A*i*c*T,I=w*(1+he.profondeur*(1.2*M.z-.6))+A,$=F+(x*he.bleu.remonte-I*he.emport)*e,R=n.x[b]+$/l,U=n.y[b]+B/f;n.x[b]=R-Math.floor(R),n.y[b]=U-Math.floor(U),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=B>.01?F/B:0;const O=he.rideaux.part*(m9(n.x[b]*l-Pa)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+O)+db/2-b)/db))}}function wV(){const e=N;e.image++;const t=1/(Ft.passage*60),n=uV();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=vs.monte+vs.tient+vs.retombe&&(e.coupAge=-1)),e.allure+=(gV()-e.allure)*Ft.lissage;const o=e.allure*(1-Ft.freinDefi*e.etats.defi);e.defile+=o,e.heure=pb??e.heure+1/(Ft.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Ht.lunaison);const r=tM();N$(Gd(e.heure),e.largeur,e.defile,r),!Z()&&e.alea()<Ft.vols/3600&&!r&&fV();for(const s of e.vols)s.x-=.35+o*ur[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),mV(),MV(o),wU(e.couloirs)}let os=null;function UM(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function dA(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Lh=null;function NM(e){if(Lh&&Lh.H===e)return Lh.plans;const t=Hi(Ft.graine),n=ur.map((o,r)=>{const s=rV(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Lh={H:e,plans:n},n}const AV=14,CV=e=>(30+150*(1-Ft.brume))*(e/375),kV=()=>.06+.3*(1-Ft.brume);function LV(e){return 1+Ft.flou*e.flouMul*.5}function EV(e,t,n){const o=LV(e),r=UM(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])dA(i,a,h,0,n),i.fill();const c=AV,l=CV(n),f=kV(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])dA(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function SV(e,t){if(os&&os.W===e&&os.H===t)return os;const n=UM(e,t);if(!n)return null;let o=os&&os.H===t?os.masques:null;if(!o){const r=NM(t);o=[];for(let s=0;s<ur.length;s++){const i=EV(ur[s],r[s],t);if(!i)return null;o.push(i)}}return os={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},os}let Eh=null;function PV(e){if(Eh&&Eh.H===e)return Eh.m;const t=e/zd,n=NM(e),o={vit:ur.map(r=>r.vit),periode:ur.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Eh={H:e,m:o},o}function y9(e,t){return ur[e].periode*(t/zd)}const b9=(e,t)=>(e%t+t)%t;function s1(e,t,n,o,r,s=0,i=1,a=null){const{W:c,H:l,bx:f}=t,d=y9(n,l),h=t.masques[n];f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-over",f.clearRect(0,0,c,l),s&&f.setTransform(1,0,0,-1,0,s);for(let p=-b9(o,d);p<c;p+=d)f.drawImage(h,p,0,d,l);if(f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-in",f.fillStyle=Dt(r),f.fillRect(0,0,c,l),a&&(f.globalCompositeOperation="destination-in",f.drawImage(a,0,0,a.width,a.height,0,0,c,l)),f.globalCompositeOperation="source-over",i<1){const p=e.globalAlpha;e.globalAlpha=p*i,e.drawImage(t.brouillon,0,0,c,l),e.globalAlpha=p}else e.drawImage(t.brouillon,0,0,c,l)}let Cg=null;const kg=new WeakMap;function TV(e){if(!kg.has(e)){if(!Cg){const t=UM(160,160);if(!t)return null;const n=Hi(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);Cg=t[0]}kg.set(e,e.createPattern(Cg,"repeat"))}return kg.get(e)??null}const DV=Lt(Ui),RV=Lt(Pu);function x9(e,t,n,o){const r=N.pluie,s=g9(),{lx:i,ly:a}=d9(t,n),c=w=>r.x[w]*i-Pa,l=w=>r.y[w]*a-l9,f=(w,C,E=1)=>{const k=c(w),S=l(w);e.moveTo(k,S),e.lineTo(k-r.couche[w]*C*E,S-C)},d=gU(),{x:h,y:p}=N.origine,m=w=>!!d?.dedans(c(w)-h,l(w)-p,xo[w].l*xo[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=sE();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-gb(y,xo[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<he.plans;w++){const{encre:C,epaisseur:E}=Ag(w);e.lineWidth=E,e.strokeStyle=Dt(o,C),e.beginPath();for(let k=0;k<s;k++){const S=xo[k];S.plan===w&&b(k)===1&&g(k)&&!m(k)&&f(k,S.l*S.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Dt(o,C*(1-d.k)),e.beginPath();for(let k=0;k<s;k++){const S=xo[k];S.plan===w&&b(k)===1&&g(k)&&m(k)&&f(k,S.l*S.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const C=b(w);if(C<=0||C>=1||!g(w))continue;const E=xo[w],{encre:k,epaisseur:S}=Ag(E.plan),P=m(w)?1-(d?.k??0):1;P<=0||(e.lineWidth=S,e.strokeStyle=Dt(o,k*C*P),e.beginPath(),f(w,E.l*E.kz,P),e.stroke())}if(N.pouvoirs.bleu<=0&&N.pouvoirs.rouge<=0)return;const M=ge(o,DV,he.pigment),x=ge(o,RV,he.pigment),A=he.bleu.point;e.strokeStyle=Dt(x,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,xo[w].l);e.stroke(),e.fillStyle=Dt(M,he.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const C=c(w),E=l(w);e.moveTo(C+A,E),e.arc(C,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const C=r.bleu[w],E=r.rouge[w],k=b(w);if(k<=0||C===0&&E===0||(C===1||E===1)&&k===1)continue;const S=xo[w],P=Ag(S.plan),T=1-C-E,B=ge(ge(o,M,C),x,C<1?E/(1-C):0),F=k*(T*P.encre+C*he.bleu.encre+E*he.rouge.encre),I=S.l*(T*S.kz+E);I>.3&&(e.strokeStyle=Dt(B,F),e.lineWidth=T*P.epaisseur+C*.7+E*.9,e.beginPath(),f(w,I),e.stroke()),C>0&&(e.fillStyle=Dt(B,F),e.beginPath(),e.arc(c(w),l(w),Math.max(.35,A*C),0,7),e.fill())}}function BV(e,t,n,o){const r=t.k;e.strokeStyle=Dt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=N.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function FV(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=pV(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Dt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function v9(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/$l));return{sx:e*.72,sy:t*(.42-.22*o+.3*Gd(n)),mx:e*.2,my:t*.2}}function $V(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function IV(){return!!u.dlLab||tM()||u.gcOuverture>=0}function _V(){const e=Z()?0:f9(N.coupAge),t=Na(N.heure,N.etats,e,Md());return[...t.bas,...t.encre,255*qM(N.etats),...eN(u,_z())]}function qV(e){return e<.7?lr(e/.7):lr((1-e)/.3)}function M9(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function yb(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=M9(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,Dt(r,.55*Ft.brume*qV(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function OV(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),x9(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function hA(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=M9(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),yb(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function w9(e,t,n,o,r,s,i,a){const c=N,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Dt(g)),A.addColorStop(1,Dt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=Gd(c.heure),{sx:C,sy:E,mx:k,my:S}=v9(n,o,c.heure);if(w<.99&&(e.fillStyle=Dt(ge(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(C,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Ht.lueur>0){const T=Ht.lueurPortee*p,B=e.createRadialGradient(k,S,6*p,k,S,T);for(let F=0;F<=8;F++)B.addColorStop(F/8,Dt(bp,.55*Ht.lueur*m*Math.pow(1-F/8,2)));e.fillStyle=B,e.fillRect(k-T,S-T,T*2,T*2)}const P=ge(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Dt(ge(P,bp,m)),$V(e,k,S,16*p,oV(c.jours,c.heure)),e.fill(),by(e,n,o,l,p,1),s1(e,t,1,c.defile*.04,ge(y,b,Math.min(1,x*.35)),o*.7),eI(e,n,o,l,r9(g),a,c.defile,c.image),dk(e,l,p,0,y,c.defile,f),A}const Lg=8;function pA(e,t,n,o,r,s,i){const a=N,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Gd(a.heure),{sx:y,sy:b,mx:M,my:x}=v9(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,C=ge(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),k=ge(ge(f,d,Math.min(1,p*1.7)*(1-r*.7)),bp,c),S=Ht.lueurPortee*m;return{peindre:P=>w9(P,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(P,T)=>{const B=(Math.min(Lg-1,Math.floor(Math.max(0,T/n)*Lg))+.5)/Lg;let F=ge(l,f,B);A>0&&Math.hypot(P-y,T-b)<A&&(F=ge(F,C,E));const I=Math.hypot(P-M,T-x);return c>.01&&Ht.lueur>0&&I<S&&(F=ge(F,bp,.55*Ht.lueur*c*Math.pow(1-I/S,2))),I<16*m&&(F=k),F},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function UV(e,t,n){if(t<1||n<1)return;const o=SV(t,n);if(!o)return;const r=N,s=Z(),{trou:i}=r.etats,a=qM(r.etats),c=a/Ft.paliDedale,l=s?0:f9(r.coupAge),f=Md(),d=Na(r.heure,r.etats,l,f),{nuit:h,bas:p,encre:m,contraste:g}=d,y=pz(n,r.defile,()=>PV(n),s),b=Lz()?Dz(t,n,()=>pA(o,t,n,l?Na(r.heure,r.etats,0,f):d,c,i,f),s):null,M=rN(e,t,n,r.origine,Oz(b?.pouls??0,s));if(M?.couvre){e.save(),sN(e,M,t,n),e.restore();return}e.save();const x=n/375,A=h*(1-$t.defi*r.etats.defi),w=G$(A,x),C=ZG(t,n,()=>pA(o,t,n,l?Na(r.heure,r.etats,0,f):d,c,i,f),s),E=C?ez():null;let k;C?(tz(e,t,n),k=e.createLinearGradient(0,0,0,n)):k=b?.peint?$z(e,t,n,M?.sphere??null)??e.createLinearGradient(0,0,0,n):w9(e,o,t,n,d,{lueurs:w,attenue:A},{ef:c,et:i},f);for(let T=0;T<ur.length;T++){const B=ur[T];if(C){if(E){const I=ge(p,m,Math.min(1,g*B.prof));s1(e,o,T,r.defile*B.vit,I,0,1,E),hA(e,o,B,p,1,E)}}else if(!y)s1(e,o,T,r.defile*B.vit,ge(p,m,Math.min(1,g*B.prof))),yb(e,B,t,n,p);else if(!y.parti[T]){const I=ge(p,m,Math.min(1,g*B.prof)),{dec:$,opacite:R}=y,U=rA();s1(e,o,T,$[T],I,0,R[T],U),U?hA(e,o,B,p,R[T],U):yb(e,B,t,n,p,R[T])}const F=ge(p,m,Math.min(1,g*(B.prof+.25)));for(const I of r.vols)I.plan===T&&BV(e,I,n,F);r.fete&&r.fete.plan===T&&FV(e,r.fete,ge(p,m,Math.min(1,g*(B.prof+.25)*Cn.encre))),T===0?(by(e,t,n,w,x,.35),dk(e,w,x,1,p,r.defile,A)):T===1&&by(e,t,n,w,x,.12)}const S=g/(1-a)*Sn.encre;if(PU(e,{ox:r.origine.x,oy:r.origine.y,ciel:k,teintes:ur.map(T=>Dt(ge(p,m,Math.min(1,S*T.prof)))),image:r.image}),!s){const T=ge(ge(p,m,Math.min(1,g*1.8)),J1,.5*z$(w)),B=C?E:y?rA():null;B?sE()<1&&OV(e,o,T,B):x9(e,t,n,T);const F=ge(p,m,Math.min(1,g/(1-a)*1.8));TU(e,r.couloirs,r.origine.x,r.origine.y,I=>Dt(F,I))}const P=TV(e);if(P&&(e.fillStyle=P,e.fillRect(0,0,t,n)),M){Nz(e,s),Uz(e,M.sphere,s);const T=RM(u,s);cz(e,t,n,M.sphere,T),lN(e,M,t,n,Dt(m)),lz(e,t,n,M.sphere,T)}if(bz(e,t,n,s),i>.01){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}if(l*vs.bords>.005){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(150,30,20,0)"),T.addColorStop(1,`rgba(150,30,20,${(.18*l*vs.bords).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}e.restore()}const bp=Lt(He),Be={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Ec(){return c$(u.smokeTimer,u.agite,u.penche)}function NV(e){const t=Math.abs(e),{min:n}=Be.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function QV(e){const[t,n]=m$(e);return[t+Be.recul,n*(1-Be.recul/4)]}function jV(e){const t=Ec(),[n,o]=e==="queue"?QV(t.queue):g$[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function mA(e,t,n,o,r){const[s,i]=jV(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function GV(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),mA("queue",o.queue,Be.vie,Be.eventail,n);const r=NV(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Be.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Be.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);mA(r.de,o.filPointe,i,a,n)}function ru(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function QM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function A9(e){const t=Be.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function C9(e){return 1-QM((ru(e)-A9(e))/Be.bascule.fondu)}function k9(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function zV(e){return QM(k9(e))}function VV(){const e=Be.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=A9(n);if(ru(n)<o)continue;n.defait=!0;const r=n.large??Be.eventail,s=e.chance*(r/Be.eventail)*(n.dePointe?Be.pointe.bouffees:1);if(Math.random()>=s)continue;const i=jM(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Be.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Be.eventail)*Math.max(e.col,L9(n))-i),a:Pm*(n.life/n.maxLife)*e.densite,fondu:Be.bascule.fondu*n.maxLife,avance:(ru(n)-o)/Be.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function JV(e){return Math.min(1,(e.debut??Be.bascule.debut)+(e.avance??0)*Be.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function WV(e){return N.pluie.coups.length?p9(e+(N.largeur-u.width)/2):0}function HV(){if(Z())return;const e=Be.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?JV(n):ru(n),e.depart),r=WV(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Be.coup.agite*r)*i*o,n.x-=Be.coup.etire*r*o,n.bulle){const a=QM(k9(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function jM(e){const t=e.large??Be.eventail,n=e.dePointe?Be.pointe.trait:Be.trait;return(n+(t-n)*Math.pow(ru(e),Be.courbe))*L9(e)*(1-Be.bascule.amincit*(1-C9(e)))}function YV(e,t){const n=Be.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function L9(e){const t=Be.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(ru(e),t.depart)*(2*r-1)}function XV(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=jM(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let It=Rt;function E9(e,t){const n=It;It=e;const o=t();return It=n,o}function Pr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=wv(e),s=Av(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=It;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,It=h/n;const p=t();return u.birdX=f,u.birdY=d,It=h,p}function S9(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return j1(u.birdX,u.birdY,It,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return j1(u.birdX,u.birdY,It,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<(It+n)*(It+n)}function P9(){const{birdX:e,birdY:t}=u,n=It*.7;return[[e,t],[e-It,t],[e+It,t],[e,t-It],[e,t+It],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function GM(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ye,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of P9())if(py(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||py(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function KV(e){const t=WC(e);for(const[n,o]of P9())if(py(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function zM(e){return xd(e,u.height).some(([t,n,o,r])=>j1(u.birdX,u.birdY,It,t,n,o-t,r-n))}function gA(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<(It+t)*(It+t)}function ZV(e,t){return j1(u.birdX,u.birdY,It,e.x-t,(e.y??0)-t,t*2,t*2)}function T9(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??ye;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+_e()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+_e()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function eJ(){ta("ramassable");const e=u.width+22;u.relic={x:e,y:T9(e,13),s:13,bob:0,rot:0}}function tJ(){ta("ramassable");const e=u.width+22;u.braise={x:e,y:T9(e,11),s:11,bob:0,rot:0}}const bb={taille:15,pousse:2.4};function nJ(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<bb.taille}function oJ(e){if(!Pr(e,()=>S9(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Rt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Ts(e),e.vx0=r*bb.pousse,e.vy0=s*bb.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function rJ(){if(u.svPhase==="none"){vv(u)||(u.svTimer--,u.svTimer<=0&&sJ());return}u.svT++,u.svPhase==="salve"&&u.svT>=kn.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=kn.repit&&(u.svPhase="none",u.svT=0,yd(u,"sv"))}function sJ(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,Ac(),_m()}function iJ(){return u.svPhase==="repit"}function aJ(e){return Math.max(kn.intervalleMin,Math.round(e/kn.cadence))}function cJ(){return Math.max(kn.mecheMin,Lk(so(kn.pres,kn.loin)))}function lJ(e){const t=e<kn.carrees,n=t?e/kn.carrees:(e-kn.carrees)/(1-kn.carrees),o=n<kn.gigognes?"gigogne":n<kn.gigognes+kn.muettes?"muette":"simple";return{carree:t,variante:o}}function uJ(e,t,n,o,r=kn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function fJ(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const yA={meche:cJ,hauteur:(e,t)=>uJ(e,fJ(),t,u.height-t)};function dJ(){ta("decor");const{carree:e,variante:t}=lJ(_e());e?Hh(t,yA):Wh(t,yA)}function hJ(){u.bouOn=!1,u.bouT=0,u.bouPh=0,T$()}function pJ(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=ne.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function D9(){Vv()&&pJ()}function xb(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function mJ(e){return E9(ne.r,()=>Pr(e,()=>e.t==="gate"?GM(e):zM(e)))}function R9(e){const t=e.w??ye,n=J(u.birdX,e.x,e.x+t),o=e.t==="couloir"?xd(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=J(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function VM(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:NB})}function gJ(e){const[t,n]=R9(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},kv(Math.atan2(n-u.birdY,t-u.birdX),.75),yf(t,n,Math.sign(t-u.birdX)||1,0,.35)}function yJ(e,t){const n=e.w??ye,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(aL(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function B9(e,t){const[n,o]=R9(e),r=t.length;e.t==="couloir"?Ty(e,t):yJ(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ne.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),J5(a.x,a.y??0),J5(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;yf(n,o,s,0,1),kv(Math.atan2(o-u.birdY,n-u.birdX),1),Ev(n,o,ne.trophMur),VM(ne.ptsMur,n,o)}function bJ(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Ts(e),e.tnTouche=1,e.vx0=t*ne.push,e.vy0=n*ne.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*ne.r,s=u.birdY+n*ne.r,i=!e.bouCompte&&e.bouLife===void 0;kv(Math.atan2(n,t),i?.6:.25),yf(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Ev(r,s,ne.trophObjet),VM(ne.ptsObjet,r,s))}function xJ(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||Ps(t)||Hr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&mJ(t)&&gJ(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=ne.r+xb(t);r>=s||bJ(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function vJ(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function MJ(){const e=E$().length,t=Math.min(ne.popRMax,ne.popR0+ne.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||Ps(o)||Hr(o)||!vJ(o))continue;if(o.t==="couloir"||o.t==="gate"){E9(t,()=>Pr(o,()=>o.t==="gate"?GM(o):zM(o)))&&B9(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+xb(o))continue;if(i<t*ne.popDetruit){o.dead=!0,yf(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Ev(o.x,o.y??0,ne.trophObjet),VM(ne.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Ts(o),o.tnTouche=1;const a=1-i/(t+xb(o));o.vx0=r/i*ne.push*(.8+.9*a),o.vy0=s/i*ne.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,ne.popRepit),Sv(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;yf(u.birdX+Math.cos(r)*ne.r,u.birdY+Math.sin(r)*ne.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ne.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function wJ(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,Sv(.4)):(u.bouPh+=ne.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/ne.dur),xJ(),u.bouT<=0&&(u.bouOn=!1,MJ())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=ne.fisDur&&B9(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));P$()}function AJ(){u.slowWave=Wt.dur,u.slowGraine=Math.random()}function su(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function xp(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Wt,a=u.height,c=su(e/i)*su((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function F9(e){const{veines:t,veineL:n}=Wt,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function $9(){return Wt.dur-u.slowWave}const CJ=new Set(["mote","dislo","bcercle","betoile","batt"]);function I9(e,t,n,o){return su((u.width-e)/n)*su(t/o)}function kJ(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||CJ.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of qs(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ye),a=I9(o.x,i,Wt.ecluseAmont,Wt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ye,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=bA(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=$a(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:bA(r,i,c)})}return{ecluses:t,cailloux:n}}function bA(e,t,n){const o=n+Wt.caillouPad;return I9(e,t,o*Wt.caillouAmont,o*Wt.caillouAval)}function vb(e,t,n,o,r){return e<t?su(1-(t-e)/o):e>n?su(1-(e-n)/r):1}function Mb(e,t,n){const o=Wt;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*vb(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*vb(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:JM(t,r,n)}}function LJ(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Wt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function JM(e,t,n){const o=Wt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-vb(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function _9(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Wt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function EJ(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Wt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function SJ(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Wt,r=EJ(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=$9();let p=f;for(let b=0;b<3;b++)p=f-xp(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+xp(p,l,h),y=Mb(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:_9(F9(p),m,h)*JM(l,f+y.y-g,e)})}}function PJ(e,t){const{caillouPousse:n,caillouPousseR:o}=Wt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function TJ(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=Wt,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=$9();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=F9(g.ligne),b=Mb(g.ligne+xp(g.ligne,g.hx,m),g.hx,t),M=LJ(h*(l+(f-l)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const C=A>u.width;C&&(A-=u.width,w-=u.width);const k=Mb(g.ligne+xp(g.ligne,A,m),A,t).y-g.hy,S=C?k:Math.max(-2,Math.min(Wt.glisse,k));g.y+=S,g.x=w,g.hx=A,g.hy+=S,g.lum=_9(y,g.ph,m)/M.tasse;const P=g.x-u.birdX,T=g.y-u.birdY,B=P*P+T*T;if(e&&B<d&&B>.01){const F=Math.sqrt(B),I=(1-F/r)*s;g.vx+=P/F*I,g.vy+=T/F*I}e&&PJ(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=JM(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function DJ(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=kJ();e&&(SJ(t),u.slowWave--),TJ(e,t)}const q9=Math.PI/180;function nr(e,t=0,n=1){return e<t?t:e>n?n:e}function xA(e){const t=nr(e);return t*t*(3-2*t)}function u2(e=Ze.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=on(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return nr(1-(o-n)/Math.max(1,r-n))*t.fade}function RJ(e){return Ze.loin*Math.pow(Ze.pres/Ze.loin,nr(e))}function O9(){if(u.apercu)return 0;if(u.tnPhase==="warn")return Ze.pressent*Math.min(1,u.tnWarn/Gh);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(Ze.pressent+(1-Ze.pressent)*u2())}function U9(e=!1){return e?O9():u.peur.effroi}function BJ(e,t,n=!1){const o=U9(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+on()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return N9(e,t,a/l,c/l,o)}function N9(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const z0=["Non","!"],vp=.3,Q9=5,j9=3.5,G9=cv,qr=3,vA=56,MA=20;function wb(e,t,n,o){return e*(t+n+o*vp)+Math.max(0,e-1)*2*o*vp}function FJ(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*vp,i:1}),s+=t+n+3*o*vp;return r}function z9(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function wA(e){if(Math.cos(e)<-.9)return!1;const t=G9+z9(e,vA,MA)+Ze.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=qr+vA/2,s=qr+MA/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function $J(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Ze.eventail*q9;let c=a;if(!wA(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&wA(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function IJ(e=Math.random){const{peur:t}=u;t.effroi+=(O9()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=u2();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/RJ(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Ze.maxi&&$J(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Ze.duree)}}function _J(e,t,n,o){const r=nr(e.age/Ze.duree),s=1+Ze.grossit*e.p,i=Ze.corps*s,a=t*s+2*Q9,c=i+2*j9,l=1-Math.pow(1-r,3),f=xA(e.age/5),d=G9+z9(e.a,a,c)*f+Ze.elan*e.loin*l;return{x:nr(e.x+Math.cos(e.a)*d,qr+a/2,n-qr-a/2),y:nr(e.y+Math.sin(e.a)*d,qr+c/2,o-qr-c/2),l:a,h:c,corps:i,echelle:f*(1+Ze.rebond*Math.sin(Math.PI*nr(e.age/11))),rot:e.penche*Ze.penche*q9*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-xA((r-.6)/.4))}}function qJ(e){return e<=0?0:e<.34?1:e<.67?2:3}function V9(e,t,n,o){const r=Ze.corps+2*j9,s=t-18-r<qr,i=e+12+n>o-qr;return{x:nr(i?e-12-n/2:e+12+n/2,qr+n/2,o-qr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const OJ=Q9;function UJ(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=nr(r-c-5,0,7);if(l<1.5)return null;const f=a?nr(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:nr(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function qf(e,t=0,n=1){return e<t?t:e>n?n:e}function Eg(e){const t=qf(e);return t*t*(3-2*t)}function NJ(){return u.injecting||u.dlLock?0:u2(Gt.portee)}function QJ(e){return Gt.videLoin*Math.pow(Gt.videPres/Gt.videLoin,qf(e))}function jJ(e){return Gt.cadLoin*Math.pow(Gt.cadPres/Gt.cadLoin,qf(e))}function GJ(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(on()*1.5,r-cv),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function zJ(){return Math.floor(Gt.plafond*u.avale.entree)}function VJ(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=NJ();o>0&&n.entree===0&&(n.entree=u.souffle);const r=zJ(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/QJ(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=Gt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/jJ(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<Gt.maxi&&(n.charge=Math.max(0,n.charge-1),GJ(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Gt.chute)}function JJ(e){const t=qf(e.age/Gt.chute),n=on()*yn.dessin*.7,o=Gt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Gt.tours*2*Math.PI*Math.pow(r,1.2),a=Eg(e.age/5)*(1+.3*Math.sin(Math.PI*qf(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=cv+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:Gt.corps*(1+Gt.grossit*e.q),echelle:a*(1-.85*Eg((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-Eg((t-.82)/.18)}}function J9(e){return`−${e}`}function WJ(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-Gt.corps,o),texte:J9(t.perdu)}}function WM(e,t=0,n=1){return e<t?t:e>n?n:e}function W9(){return on()*yn.dessin*1.3}function HJ(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=W9()+Zn.plein,o=Math.max(n+1,Zn.portee*on());return Math.pow(WM(1-(t-n)/(o-n)),Zn.monte)*e.fade}function YJ(e){const t=u.happe;t.age++;const n=HJ(),o=n>t.e,r=o?Zn.tension:Zn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Zn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=WM(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const XJ=-3;function KJ(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-XJ,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),Zn.partie)*Math.min(1,y/8);let M=o*Zn.longueur*b;if(M>0){const w=Math.max(0,r-s-Zn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*l)*Zn.pince*f*b*(.4+.6*WM(M/10));return A-=Zn.courbe*M*M/28,a||(A+=Zn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+l*A]}}function ZJ(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return KJ({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:W9(),age:o.age,reduit:t})}const eW=9;function tW(){u.serieAge=0,wq()}function nW(){u.smoke.push({x:u.birdX-eW,y:u.birdY,vx:-1.6,vy:0,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,porte:!0})}function oW(){const e=u.serieAge;e<0||(e%H2.ecart===0&&nW(),u.serieAge=e+1>(H2.bouffees-1)*H2.ecart?-1:e+1)}function rW(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function sW(e){const t=(e%pn.cadence+pn.cadence)%pn.cadence/pn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function iW(e){return 1+pn.ampleur*sW(e)}const AA=8;function aW(e){const t=[];for(const n of[0,pn.anneau*pn.second]){const o=(e-n)/pn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:AA+(pn.rayon-AA)*r,encre:pn.encre*(1-rW(o)),trait:pn.trait*(1-.6*o)})}return t}const cW=Math.ceil(pn.anneau*(1+pn.second));function H9(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const CA=8;function lW(e){const t=e/no.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:CA+(no.rayon-CA)*n,encre:no.encre*(1-H9(t)),trait:no.trait*(1-.6*t)}}function uW(e){return e<0||e>=no.rentre?null:H9(e/no.rentre)}function fW(e){return e>=no.yeuxApres&&e<no.yeuxApres+no.yeux}const dW=Math.max(no.anneau,cW,no.rentre,no.yeuxApres+no.yeux);function Sg(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Y9(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=$1;if(e<t){const g=Sg(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*Sg(h),a:f*(h<d?1:1-Sg((h-d)/(1-d)))}}function hW(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function pW(){if(hW())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const el=[];function mW(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function X9(){const e=u.coeursPerdus;for(;el.length>e.length;)el.shift()?.remove();for(;el.length<e.length;)el.push(mW());e.forEach((t,n)=>{const o=Y9(t.age),r=el[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function gW(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>$1.elan&&(t.glisse+=$1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>Y9(t.age)!==null)}(el.length||u.coeursPerdus.length)&&X9()}function HM(){u.coeursPerdus=[],X9(),vI()}const yW=8;function K9(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>yW,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let C=Math.max(0,Math.floor(m-x));C<=Math.min(t-1,Math.ceil(m+x));C++){const E=w*t+C;(C-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),C=g-Math.floor(A/2);for(let E=Math.max(0,C);E<Math.min(n,C+A);E++)for(let k=Math.max(0,w);k<Math.min(t,w+x);k++){const S=E*t+k;c(S)&&(a[S]=y,b.push(S))}}l.push(b),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const k of h){const S=k%t,P=Math.floor(k/t);m+=S,g+=P,S<y&&(y=S),P<b&&(b=P),S>M&&(M=S),P>x&&(x=P)}const A=h.length||1,w=m/A+.5,C=g/A+.5;let E=0;for(const k of h){const S=Math.hypot(k%t+.5-w,Math.floor(k/t)+.5-C);S>E&&(E=S)}return{pixels:h,cx:w,cy:C,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function bW(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const xW=2;function Z9(e,t=1024){const n=xW,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function vW(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Ab(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(vW(e,t,n,o,r)),i.putImageData(a,0,0),s}function eP(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const i1=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function MW(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Ye.lancer*(1-Math.exp(-r/Ye.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=i1(1-o/Ye.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(i1(o/.14),i1((1-o)/.45))}}function tP(e){return e*Ye.ecart}function wW(e){return tP(Math.max(0,e-1))+Ye.effrite+Ye.vie[1]}const AW={cote:40,haut:220,bas:20};function Pg(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const Mp=new Set;function CW(){for(const e of Mp)e.boucle.stop(),e.cv.remove();Mp.clear()}function kW(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function nP(e,t,n){if(kW())return!1;const o=nS(e,AW);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let P=0;P<c.length;P++)f.push(l[P]*i+c[P]);const{morceaux:d}=K9(a,i,o.ch,f,{forme:"rond",petite:Ye.petite*s,grande:Ye.grande*s},Math.random),h=eP(a,i,f,o);if(!h||!d.length)return!1;const p=Z9(d),m=Ab(a,i,d,p);if(!m)return!1;const g=[];d.forEach((P,T)=>{const B=P.cx/s,F=P.cy/s,I=bW(P.cy,o.lignes),$=o.lignes[I],R=$?($.haut+$.bas)/2/s:F,U=(o.gauche+o.droite)/2/s,O=Math.atan2(F-R,B-U)+(Math.random()-.5)*.8,W=Ye.eclat[0]+Math.random()*(Ye.eclat[1]-Ye.eclat[0]),j=Math.max(1.2,2*P.rayon/s),Y=i1((j-Ye.petite)/Math.max(.5,Ye.grande-Ye.petite));g.push({b:{x:B,y:F,d:j,depart:tP(I)+Math.random()*Ye.effrite,vie:Ye.vie[0]+Math.random()*(Ye.vie[1]-Ye.vie[0]),ex:Math.cos(O)*W,ey:Math.sin(O)*W,vitesse:Ye.montee*(.7+.6*Y)*(.85+.3*Math.random()),balance:Ye.balance*(.5+.5*Y)*(.7+.6*Math.random()),rythme:Ye.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:P,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=P=>P.pixels.length<s*s,b=En(Pg("--muted"),Ye.cerne.gris),M=En(Pg("--bad"),Ye.cerne.faux),x=Pg("--surface"),A=En(x,Ye.reflet),w=En(x,0),C=wW(o.lignes.length);let E=0;const k=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:P,m:T,place:B,faux:F}of g){const I=MW(P,E);if(!I)continue;const $=P.d*I.s/2;if(I.encre>0){r.globalAlpha=I.encre;const W=T.x1-T.x0+1,j=T.y1-T.y0+1,Y=W/s*I.s,ee=j/s*I.s;r.drawImage(m,B.x,B.y,W,j,I.x+(T.x0/s-P.x)*I.s,I.y+(T.y0/s-P.y)*I.s,Y,ee)}if(y(T)||I.cerne<=0)continue;r.globalAlpha=.9*I.cerne;const R=I.x-.36*$,U=I.y-.4*$,O=r.createRadialGradient(R,U,0,R,U,$*.6);O.addColorStop(0,A),O.addColorStop(.6,A),O.addColorStop(1,w),r.fillStyle=O,r.beginPath(),r.arc(I.x,I.y,$,0,Math.PI*2),r.fill(),r.strokeStyle=F?M:b,r.lineWidth=.75,r.beginPath(),r.arc(I.x,I.y,Math.max(.1,$-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},S={boucle:null,cv:o.cv};return S.boucle=oa({step(){E+=1e3/uo;for(const P of g)P.parti||E<P.b.depart||(P.parti=!0,h.retirer(P.m));return E<C?!0:(S.boucle.stop(),S.cv.remove(),Mp.delete(S),!1)},draw:k}),oS(o,n),k(),Mp.add(S),S.boucle.start(),!0}let Me=null,oP=null,f2=0,ui=0,d2=!1,wp=1,Cb=[],a1=0;const rP=560,sP=320,LW=rP+sP,iP=1e3;function Of(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function EW(e,t){fP(),f2=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();oP=o,Me=document.createElement("div"),Me.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Wl(t),s.style.setProperty("--mult-l",`${TW(t)}ch`),Me.append(r,s),Me.classList.add("descente"),t>1&&Me.classList.add("withmult","porte");const i=Me;setTimeout(()=>i.classList.remove("descente"),B1.descente+100),document.body.appendChild(Me);const a=Me.getBoundingClientRect().width;Of(Me,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function SW(){return Me}function aP(e,t){Me&&(Me.classList.add("en-paire"),Of(Me,e,t))}function PW(e){if(!Me)return;const t=e.getBoundingClientRect();t.width>0&&aP(t.left+t.width/2,t.top)}function TW(e){return Math.max(Wl(Math.max(1,e)).length,...dL.map(t=>Wl(t).length))}function DW(e){if(!Me)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Me.offsetWidth,Of(Me,n.left+n.width/2,n.top)}function RW(){return oP}function BW(){Me?.classList.add("withmult")}function cP(e){if(d2){wp=e;return}const t=Me,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Wl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!h2()&&(n.offsetWidth,n.classList.add("saut"))}const lP=840;function h2(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function FW(e){YM(),Me&&(d2=!0,Cb=[setTimeout(()=>XM(e,!0),B1.descente+B1.lecture)])}function YM(){for(const e of Cb)clearTimeout(e);Cb=[],d2=!1,wp=1}function $W(e){uP(e),YM();const t=Me,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(XM(e),!0)}function XM(e,t=!1){const n=Me,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++a1,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Me!==n||r!==a1)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),d2=!1;const f=wp;wp=1,f>1&&cP(f)};if(h2()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(Me!==n||r!==a1)return;const f=Math.min(1,(performance.now()-c)/lP),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function IW(){Me?.classList.add("acquis")}function uP(e){f2=Math.max(0,Math.floor(e))}const _W=620;function qW(e){const t=Me,n=t?.querySelector("b");if(!t||!n)return;const o=iC(f2,e),r=parseInt(n.textContent??"",10)||0;if(ui&&cancelAnimationFrame(ui),ui=0,h2()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),kA(n,{nombre:5,retard:80,teinte:"faux"}),kA(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Me!==t)return;const a=Math.min(1,(performance.now()-s)/_W),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),ui=a<1?requestAnimationFrame(i):0};ui=requestAnimationFrame(i)}function OW(e){const t=Me?.querySelector("b");t&&(t.textContent=String(e))}const Jn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function kA(e,t={}){if(h2())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Jn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Jn.min+Math.pow(Math.random(),1.6)*(Jn.max-Jn.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Jn.eclatMin+Math.random()*(Jn.eclatMax-Jn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Jn.monteeMin+Math.random()*(Jn.monteeMax-Jn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Jn.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Jn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+Jn.etalement+50)}}function UW(){if(!Me)return;const e=Me;Me=null,nP(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},iP)}function fP(){ui&&cancelAnimationFrame(ui),ui=0,YM(),a1++,f2=0,Me&&(Me.remove(),Me=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function NW(e){if(!Me){e();return}const t=Me;Me=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,Of(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,Of(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},sP)},rP)}const pt={setMult:cP,start:EW,toEl:DW,origine:RW,showMult:BW,porterFerveur:FW,valider:$W,fondre:XM,miser:uP,entamer:qW,acquire:IW,setValue:OW,bloc:SW,placer:aP,suivre:PW,evaporate:UW,kill:fP,home:NW};function dP(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function LA(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const hP=e=>Math.min(5,Math.max(1,e));function pP(e){return hd(Math.round(hP(e.p)))}function mP(e){return e.mode==="ressort"?e.cible:pP(e)}function QW(e,t,n){e.v=t,e.cible=hd(Math.round(hP(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function jW(e,t){e.v=0,e.cible=t,e.mode="ressort"}function p2(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const EA=4;function GW(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/EA;for(let i=0;i<EA;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(p2(e,e.cible),!1):!0}function zW(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const VW=1/60;let Je=dP(),kb=null,V0=!1,Uf=!1,Lb=1,m2=0,Eb=[],gP=()=>{},ml=null,Tg=0,SA=0,Uc=1,Hs=[],Or=0;function KM(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const ZM=()=>m2*lt.repere,J0=()=>lt.ecart;function JW(e){ae(e),Eb=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Eb.push({el:n,u:t})}}function WW(){const e=D("tiLuCorps");e&&!KM()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(lt.vibre)}catch{}}function yP(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=U0(e)),n&&(n.textContent=Wl(Mf(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${U0(e)}, mise ${Wl(Mf(e))}`)}function Nf(){const e=ZM();for(const n of Eb){const o=zW(n.u,Je.p,lt.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/lt.fondu),i=e-o.y*J0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=pP(Je);t!==Lb&&(Lb=t,yP(t),WW(),gP(t))}function c1(){kb??=oa({step:()=>GW(Je,VW,lt.raideur,lt.amorti),draw:Nf}),kb.start()}function Sb(e){if(QW(Je,e,lt.elan),KM()){p2(Je,Je.cible),Nf();return}c1()}function HW(e,t){const n=e-t.getBoundingClientRect().top,o=lt.rayon,r=Math.max(-1,Math.min(1,(ZM()-n)/(o*J0())));return hd(Math.round(Math.min(5,Math.max(1,Je.p+o*Math.asin(r)))))}function YW(e){e.addEventListener("pointerdown",n=>{if(!(!V0||Uf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}ml=n.pointerId,Je.mode="tire",Je.v=0,Uc=Je.p,Tg=SA=n.clientY,Hs=[{t:n.timeStamp,y:n.clientY}],c1()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==ml||Je.mode!=="tire")return;const o=n.clientY-Tg;for(Tg=n.clientY,Uc+=o*lt.sensibilite/J0(),Je.p=LA(Uc,lt.elastique),Hs.push({t:n.timeStamp,y:n.clientY});Hs.length>2&&n.timeStamp-(Hs[0]?.t??0)>100;)Hs.shift()});const t=n=>{if(n.pointerId!==ml||(ml=null,Je.mode!=="tire"))return;if(Math.abs(n.clientY-SA)<4){jW(Je,HW(n.clientY,e)),KM()?(p2(Je,Je.cible),Nf()):c1();return}const o=Hs[0],r=Hs[Hs.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Sb(s*lt.sensibilite/J0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{V0&&(m2=e.clientHeight,bP(),Nf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!V0||Uf)return;Je.mode!=="tire"&&(Uc=Je.p),Je.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;Uc-=o*lt.molette/J0(),Je.p=LA(Uc,lt.elastique),c1(),Or&&clearTimeout(Or),Or=setTimeout(()=>{Or=0,Sb(0)},130)},{passive:!1})}let PA=!1;function bP(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${lt.largeur}px`),t("--repere",`${ZM()}px`),t("--lu-echelle",String(lt.badge)),t("--cran-echelle",String(lt.cranEchelle)),t("--cran-ms",`${lt.cranMs}ms`),t("--jouer-d",`${lt.bouton}px`),t("--jouer-y",`${m2*lt.boutonHaut}px`),t("--jouer-bord",`${lt.boutonBord}px`)}function XW(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(PA||(PA=!0,YW(t)),gP=e,m2=t.clientHeight,bP(),JW(n),Je=dP(1),Lb=1,Uf=!1,V0=!0,yP(1),Nf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function KW(){Or&&(clearTimeout(Or),Or=0),Je.mode==="tire"&&Sb(0),Uf=!0,ml=null;const e=mP(Je);return D("tiRoulette")?.classList.add("valide"),e}function ZW(){return mP(Je)}function eH(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function xP(){V0=!1,Uf=!1,ml=null,Or&&clearTimeout(Or),Or=0,kb?.stop(),p2(Je,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=ro.vitrail,qe=WB,Yi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),zo=(e,[t,n])=>Yi((e-t)/(n-t)),fr=e=>{const t=Yi(e);return t*t*(3-2*t)},Ap=e=>{const t=Yi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Pb=e=>1-(1-Yi(e))**3;function Dg(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function tH(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Yi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const Ta=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function nH(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const TA=(1+Math.sqrt(5))/2,oH=(()=>{const e=[];for(const t of[-1,1])for(const n of[-TA,TA])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Di=e=>oH[e],e3=(()=>{const e=(r,s)=>{const i=Di(r),a=Di(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function vP(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const tl=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Ho=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],hs=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Cp=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],MP=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],W0=e=>hs(e,1/(Math.hypot(...e)||1));function DA(e,t,n,o){const r=tl(e,t),s=Math.cos(o),i=Math.sin(o);return Ho(t,Ho(Ho(hs(r,s),hs(MP(n,r),i)),hs(n,Cp(n,r)*(1-s))))}function Tb(e,t){const[n,o,r]=e3[e],s=[Di(n),Di(o),Di(r)].map(c=>vP(c,t.a)),i=W0(Ho(Ho(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function rH(e,t,n,o,r,s){const i=qe.petale,[a,c,l]=e3[e],[f,d,h]=[Di(a),Di(c),Di(l)].map(O=>vP(O,t.a)),p=(O,W)=>{const j=hs(Ho(O,W),.5);return hs(j,1+(1/Math.hypot(...j)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=O=>[t.cx+O[0]*t.r*t.sx,t.cy+O[1]*t.r*t.sy],M=(O,W,j)=>{const Y=W0(MP(tl(W,O),tl(j,O)));return Cp(Y,Ho(Ho(O,W),j))<0?hs(Y,-1):Y},x=Math.floor(Ta(e+.5)*3)%3,[A,w,C]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=W0(tl(w,A)),k=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*Ta(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*Ta(e+.8)));let S=i.angle*o+k;Math.hypot(...DA(C,A,E,.1))<Math.hypot(...C)&&(S=-S);const P=O=>{const W=tl(O,A),j=tl(W,hs(E,Cp(W,E)));return DA(Ho(O,hs(j,i.pointe*s+i.effile*o)),A,E,S)},[T,B,F,I,$,R]=[f,d,h,m,g,y].map(P),U=(O,W,j)=>({pts:[b(O),b(W),b(j)],n:M(O,W,j)});return{faces:[U(T,I,R),U(I,B,$),U(R,$,F),U(I,$,R)],bord:[T,I,B,$,F,R].map(b),bord0:[f,m,d,g,h,y].map(b),n:W0(Ho(Ho(f,d),h))}}function wP(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function RA(e){return 1-(1-fr(zo(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function Fu(e,t){const n=RA(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*Ap(zo(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*RA(r)}}function BA(e,t){if(t<0||t>=fe.casse)return null;const n=Fu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function FA(e,t){const n=Fu(e,t);return[n.cx,n.cy]}const g2=e=>e-fe.pose[0];function Db(e){const t=g2(e);if(t<=0)return 0;const n=e-(fe.casse-2*qe.souffle.periode);return fr(t/qe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/qe.souffle.periode))}function sH(e,t){const n=g2(t),o=n<=0?0:fr(n/qe.murmure.entree);let r=0,s=0,i=0;for(const a of qe.murmure.vagues){const c=a.tour*n+a.ph,l=W0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=Cp(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=qe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function iH(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function aH(e,t){const n=F1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function cH(e,t){const n=fe.escortes,[o,r]=e.p0,s=aH(n,t),i={...Fu(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const l=Tb(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return e3.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*l/(n-1),col:s[l]}))}function AP(e,t,n,o){const r=g2(o),s=fr((o-t.arrivee)/12),i=.42+.58*Ap(zo(o,fe.ferme)),a=Pb((o-t.arrivee)/qe.nait),c=(qe.petale.min+(1-qe.petale.min)*Db(o))*s,l=rH(t.f,n,s,c,r,s),f=l.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=sH(l.n,o),m=1+(qe.souffle.ampl*Db(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*qe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*qe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=fr(r/qe.chaos.entree)*s;l.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*Ta(A))+6.28*Ta(A+.3))+.4*Math.sin(r*(.11+.05*Ta(A+.7))+6.28*Ta(A+.9)),C=Math.max(0,w-qe.chaos.seuil)/(1-qe.chaos.seuil)*y*qe.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let k=E[0]-f[0],S=E[1]-f[1];(M===3||Math.hypot(k,S)<.5)&&(k=f[0]-n.cx,S=f[1]-n.cy);const P=Math.hypot(k,S)||1,T=k/P*C,B=S/P*C;(x?e.dos:e.devant).push({pts:b.pts.flatMap(F=>{const I=g(F);return[I[0]+T,I[1]+B]}),col:t.col,a:Yi(2*a),dos:x})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function lH(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=Fu(t,n);for(const s of e.escortes)n>=s.arrivee&&AP(o,s,r,n);return o}function uH(e,t,n){const o=fe.casse-1,r=Fu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=AP(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function fH(e){const t=qe.feuille;e.t++;const n=fr(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=qe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function CP(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function dH(e,t){const n=qe.rond;e.touche&&(e.x-=e.vent*fr(e.t/45));const o=CP(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],C=o[(A+1)%r];o.push([(w[0]+C[0])/2,(w[1]+C[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*l+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function hH(e,t,n,o){const r=g2(n);if(n>=fe.casse||r<=10)return;const s=qe.miette,i=n-(fe.casse-2*qe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%qe.souffle.periode===qe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=Fu(t,n),l=1+qe.souffle.ampl*Db(n),f=e.escortes.filter(d=>n>=d.arrivee&&Tb(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Tb(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function pH(e,t,n,o,r){Number.isFinite(o)&&hH(e,n,o,r),o===fe.casse&&e.escortes.length&&uH(e,n,r);for(const i of e.feuilles)fH(i),e.rond&&dH(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=qe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function mH(e,t){const n=[];for(const o of e.feuilles){const r=CP(o).flat(),s=tH(o.teinte,o.col,fr(o.t/20));n.push({pts:r,col:s,a:Yi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:nH(o.x,o.y,o.s,o.rot),col:o.col,a:Yi((t.hauteur-6-o.y)/40)});return n}function gH(e,t,n,o){const r=wP(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=FA(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*zo(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*zo(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=Ap(zo(t,fe.elan));s.th=n.th+Dg(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let C=w;if(t>=fe.touche[0]){const E=Pb(zo(t+1,fe.touche));C=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*fr(zo(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=FA(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[l[0],l[1]+qe.pese/2*f*f],p=b=>r.thTouche+Dg(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=l[0],m.cy=l[1]+qe.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-b/14);let E=c+C*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const k=Ap(zo(t,fe.raccord));E+=(c-E)*k;const S=a+A*(1-k);m.cx=i[0]+S*Math.sin(E),m.cy=i[1]+S*Math.cos(E);const P=Math.PI/2-E;m.th=P+Dg(P,p(f))*.65**b;const T=A*(1-k)/x;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<fe.lance[1]){const b=Pb(zo(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=fr(zo(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-fr(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const Qf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ht=(e,t,n)=>e+(t-e)*n,vt=e=>{const t=Qf(e);return t*t*(3-2*t)},Pt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),gl=(e,t,n=10)=>e<=0||e>=t?0:Math.min(vt(e/n),vt((t-e)/n)),$A=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,yH=e=>Math.min($A((e%197+197)%197),$A((e%431+431)%431-14)),y2=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function kP(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function LP(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function IA(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const e0=3,t0=20,kp=3.5,bH=ro.debut,xH=ro.arrivee,Bs=ro.vitrail.debut,jf=Bs+ro.vitrail.duree,vH=128,EP=e=>e>=jf?e-(jf-vH):e,t3=e=>e>=Bs&&e<jf;function b2(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Wo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:kp,ext:1,extTours:1,ondule:0,ph:0,...t}}function ti(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function Gf(e,t){if(t3(t))return gH(e,t-Bs,Gf(e,Bs-1),Gf(e,jf));const n=EP(t),o=b2(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Pt(f,0,10);return ti(o,s,d,ht(24,i,vt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Wo(s,{tours:2.5,R:2.6-.5*Pt(f,0,12)}),o.peur=.3*(1-vt(f/30)),o.reg=y2(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=gl(f,20,6);return ti(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-vt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Wo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=vt(f/14);return ti(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Wo(s,{tours:ht(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*vt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=vt((f-9)/5);return o.q={...Wo([ht(h[0],s[0],p),ht(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}ti(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Wo(s,{tours:1.5,extTours:vt(f/6),R:2.4}),o.peur=ht(.9,.2,vt(f/22)),o.reg=[0,-1],o.oG=1-.95*Pt(f,26,33),o.oD=1-.95*Pt(f,29,36),o}if(n<266+e0*t0){const f=n-266,d=Math.floor(f/t0),h=f%t0/t0,p=d%2?1:-1,m=c-4,g=(m-i)/e0,y=(kp-1.5)/e0,b=vt(h/.6),M=m-g*(d+b);ti(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Pt(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=Wo(s,{tours:1.5+y*(d+b),R:ht(2.4,2.1,(d+b)/e0)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+e0*t0);return ti(o,s,0,i),o.sx=1+.04*Pt(l,0,6)-.05*Pt(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Pt(l,1,14),o.q=Wo(s),o.reg=[0,0],o}function MH(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=IA(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:bH,v:0,pose:b2(),fumee:[],rnd:o,vitrail:iH(),chemin:null,rndVerre:IA(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=yl(r),r}function wH(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<ro.suitGeste?e.geste:e.geo.centre}function AH(e){let t=0;for(const n of e.inclins)t+=n.a*gl(e.v-n.v0,n.d,10);return t}function SP(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function CH(e){const t=b2(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=yH(n),t.reg=e.regard,e.reduit)return ti(t,r,0,o.tige),t.q=Wo(r,{tours:kp}),t.rieur=e.content||e.reactions.some(g=>kH(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=AH(e),c=o.tige,l=2.1,f=kp,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Pt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=vt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-vt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Pt(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*Qf(y/2)),c+=2*Pt(y,0,8),t.peur=Math.max(t.peur,.75*Qf(y/2)*(1-vt((y-4)/18))),l-=.3*Pt(y,2,22);const b=gl(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,ht(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*gl(M,50,8),t.douteY=2*vt(M/12))}else if(g.type==="penche"&&y<80){const b=gl(y,76,16);a+=.22*b;const M=Pt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Pt(y,34,42)+Pt(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*gl(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Pt(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Pt(y,34,52)+Pt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=vt(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=ht(l,1.8,m),f+=.8*m,t.sx=ht(t.sx,.965,m),t.sy=ht(t.sy,1.02,m),t.oG=ht(t.oG,.72,m),t.oD=ht(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<SP(g.type))&&(t.rieur=1),ti(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Wo(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function kH(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function LH(e){const t=b2(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=vt(n/8);return t.cx=ht(r.cx,i[0],a),t.cy=ht(r.cy,i[1],a),t.th=ht(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Wo(s)),t.reg=y2(o[0]-t.cx,o[1]-t.cy),t}if(n<ro.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=vt((n-8)/48),f=kP(i,a,c,o,l),d=LP(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=ht(ht(Math.PI/2,h,vt((n-8)/10)),0,vt((l-.75)/.25));const p=Pt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-vt((n-10)/16);return s&&m>0&&(t.q=Wo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function yl(e){if(e.mode==="arrivee"){const t=Gf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?LH(e):CH(e)}function Ri(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Rb=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Qa(e,t=.3){return(e.rnd()-.5)*2*t}function l1(e,t,n,o){Ri(e,[t.cx+Qa(e,3),t.cy+12],n+Qa(e),o+Qa(e),{vie:20,r0:2.2,a:.32})}function _A(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();Ri(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function EH(e,t){if(e.t<Bs&&e.t%3===0){const o=Rb(t);Ri(e,[o[0],o[1]+Qa(e,1.5)],-.5,0)}if(t3(e.t))return;const n=EP(e.t);n===150&&Ri(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&l1(e,t,0,1.3),(n===328||n===332||n===336)&&Ri(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function SH(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?l1(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?_A(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?l1(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&l1(e,t,.2,1),o===76&&_A(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&Ri(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function PH(e,t){const n=e.retourU;if(n>=9&&n<13&&Ri(e,Rb(t),-1.3*Math.cos(t.th)+Qa(e),-1.3*Math.sin(t.th)+Qa(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Rb(t);Ri(e,[o[0],o[1]+Qa(e,1.5)],-.6,0)}}function qA(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Bs:1/0;if(t===0&&!e.vitrail.choisi){const n=Gf(e.geo,Bs-1),o=Gf(e.geo,jf);e.chemin=wP(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=cH(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||pH(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function TH(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<SP(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=wH(e),o=e.pose,r=n==="joueur"?[0,0]:y2(n[0]-o.cx,n[1]-o.cy);e.regard=[ht(e.regard[0],r[0],.3),ht(e.regard[1],r[1],.3)]}function DH(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Bs;if(t<ro.vitrail.ferme[1])return null;const n=BA(e.chemin,t);if(!n)return null;const o=BA(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function RH(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&qA(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=xH?(e.mode="vie",e.regard=[0,0],e.pose=yl(e)):(e.pose=yl(e),EH(e,e.pose)),qA(e)):e.mode==="vie"?(TH(e),e.pose=yl(e),SH(e,e.pose)):(e.retourU++,e.retourU>=ro.retour&&(e.mode="fini"),e.pose=yl(e),e.mode==="retour"&&PH(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,PP(e)):e.attente--))}function PP(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=yl(e)}function BH(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function TP(e,t){e.geste=t,e.gesteDepuis=e.v}function FH(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-ro.retour-1;o<0?PP(e):e.attente=o}function $H(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=He,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=He,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=He,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function IH(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=H,Tm(e,t.queue),e.fill(),$H(e,t),e.restore()}function _H(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=kP(i,l,f,a,x),w=LP(i,l,f,a,Math.min(.999,Math.max(.001,x))),C=y2(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+C[0]*E,y:A[1]+C[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=Qf(1-(c-13)/60,.55,1),y=M=>d[M].helice?ht(1.3,2.4,Qf((m-1-M)/10)):ht(3,2.4,M/h)*ht(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],C=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),H)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${vr().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=H,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),H)}}function qH(e,t){e.fillStyle=tt;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function OH(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=H,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function Rg(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Gv(t.col),e.fill(),e.globalAlpha=1}}function UH(e,t){const n=t.pose;qH(e,t);const o=t.mode==="arrivee"&&t3(t.t)&&t.chemin?lH(t.vitrail,t.chemin,t.t-Bs):null;if(o)for(const r of o.dos)Rg(e,r);if(_H(e,n,t.geo.K0[1]),IH(e,n),OH(e,n),o)for(const r of o.devant)Rg(e,r,mC.devant);for(const r of mH(t.vitrail,t.geo))Rg(e,r)}const xi=16,NH=30,DP=e=>Math.max(xi,Math.min(NH,Math.floor(e)));let an=null,St=null,vi=null,Bb=null,Fb=[0,0];function QH(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Vd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function RP(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function jH(){const e=Vd();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function BP(e,t){const n=Vd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function FP(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?BP(t.left+t.width/2,t.top+t.height/2):null}function Lp(e){if(!an||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=BP(e.clientX,e.clientY);t&&TP(an,t)}function $P(){if(!an)return;const e=FP(document.activeElement);e&&TP(an,e)}function GH(e){an&&BH(an,e.signal,FP(e.cible))}function zH(e){if(!St||!vi)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=DP(e.top),o=Math.round(e.width+2*xi),r=Math.round(e.height+xi+n),s=`${e.left-xi}px`,i=`${e.top-n}px`;St.style.left!==s&&(St.style.left=s),St.style.top!==i&&(St.style.top=i),(St.width!==Math.round(o*t)||St.height!==Math.round(r*t))&&(St.width=Math.round(o*t),St.height=Math.round(r*t),St.style.width=`${o}px`,St.style.height=`${r}px`),vi.setTransform(t,0,0,t,t*xi,t*n)}function VH(){const e=an;if(!e)return;const t=Vd();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){$u();return}if(vi&&St){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};zH(n);const o=DP(n.top);vi.clearRect(-xi,-o,n.width+2*xi,n.height+xi+o),UH(vi,e),jv(vi)}}function JH(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Vd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const IP=oa({step(){an&&(an.vitrail.rond=an.vitrail.feuilles.length?JH():null,RH(an))},draw:VH});function WH(){const e=an?DH(an):null;return e?{...e,x:e.x-Fb[0],y:e.y-Fb[1]}:null}function HH(e,t){$u();const[n,o]=RP();Fb=[n,o];const{w:r,h:s}=jH(),i=Du()?ro.coinTel:ro.coin,a=Vd()?.r.top??125;an=MH({F:[e+n,t+o],K0:[i,.75],tige:ro.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:QH()}),u.spectateur=!0,St=document.createElement("canvas"),St.className="zspectateur",St.setAttribute("aria-hidden","true"),document.body.appendChild(St),vi=St.getContext("2d"),Bb=K.ecouter(GH),document.addEventListener("pointerdown",Lp,{capture:!0,passive:!0}),document.addEventListener("pointermove",Lp,{capture:!0,passive:!0}),document.addEventListener("keydown",$P,{capture:!0}),IP.start()}function YH(e,t,n){if(!an)return;if(!(n>0)){$u();return}const[o,r]=RP();FH(an,[e+o,t+r],n/1e3*60)}function $u(){IP.stop(),Bb?.(),Bb=null,document.removeEventListener("pointerdown",Lp,{capture:!0}),document.removeEventListener("pointermove",Lp,{capture:!0}),document.removeEventListener("keydown",$P,{capture:!0}),St?.remove(),St=null,vi=null,an=null,u.spectateur=!1}const hn=JB;function OA(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const Bg=e=>Math.abs(e)<.001?0:e;function Fg(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=Bg(t.bx*hn.amorti),t.by=Bg(t.by*hn.amorti),t.bs=Bg(t.bs*hn.amorti))}function XH(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=hn.amorti,n.by*=hn.amorti,n.bs*=hn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function KH(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*hn.biais*Math.abs(m)*i,f+=h*g*hn.biais*Math.abs(m)*i,[l,f]}function ZH(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<hn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+hn.epaisseur+o.s*.5;if(a>=c+hn.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=KH(d,h,l,f,a,c),g=OA(o);g.bx+=p*hn.prise,g.by+=m*hn.prise,g.bs+=J((p*-f+m*l)*hn.prise*hn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(hn.sortieMax,c-a);if(r!==null){const m=OA(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const zf=e=>{const t=J(e,0,1);return t*t*(3-2*t)},$b=e=>1-(1-J(e,0,1))**3;function eY(e,t){const n=J(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const _P=2.5*vn.depassement;function tY(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(vn.etalement*J(o,0,1))}function nY(e){const t=vn.elan*vn.trajet/(3+_P),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function oY(e,t,n){const o=e.arc;if(!o)return;const r=J(t/vn.trajet,0,1),s=eY(r,_P),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*$b(r);const l=o.r0+(e.spin??.08)*vn.trajet*.6*$b(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*zf((r-.6)/.4)}function qP(e){return 1-zf(e/vn.trajet)}function Ib(e){const t=(e+3)/vn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:vn.tache*$b(t),pigment:vn.pigment*.32*(1-zf(t*.9-.1)),eclat:1-zf(t*1.5)}}const OP=e=>e+vn.diffusion;function rY(e,t){const n=vn.diffusion*.35;return zf((e-(t-n))/n)}function sY(e){const t=e/vn.bondPas;return t<=0||t>=1?1:1+vn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Fn=[],Ma=null,H0=null;function iY(){const e=new URLSearchParams(location.search).get("defi");return Ql.find(t=>t===e)??null}function dle(e){H0=e}function UP(){Fn=[],Ma=null,H0=iY()}function aY(){ta("sac"),Fn=tn(Ql);const e=Fn[Fn.length-1];if(Fn.length>1&&e===Ma){const t=_e()*(Fn.length-1)|0;Fn[Fn.length-1]=Fn[t],Fn[t]=e}}function cY(){return Fn.length||aY(),H0?(Ma=H0,H0=null,Fn=Fn.filter(e=>e!==Ma),Ma):(Ma=Fn.pop(),Ma)}const _b={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let yo=null,On=null,Xn=null,Hn=null,Xo=null,un=null;const NP=1.2,QP=1.4;let Ep=2.4,qb=0,jP=0,Ob=!1,GP={x:0,y:0};function lY(){On=null}function uY(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function u1(e,t){return`${gC} ${e}px ${t}`}function Ub(e){try{e.letterSpacing=yC}catch{}}function fY(e,t,n,o){try{const r=uY(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,qB));Ub(i),i.font=u1(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*OB);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=u1(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Ub(i),i.font=u1(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function zP(){return F1[Math.random()*F1.length|0]}function dY(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,GP={x:e.x,y:e.y},u.shards=[])}function hY(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of xd(o,e))t.push([r,a,c,o.w??ye]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ye]),t.push([r,s+i/2,s+a,o.w??ye])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:zP()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function pY(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:J(m,c,n-c),y:J(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??zP()})}}function mY(){if(!yo)return;const e=J(u.shards.length,170,460),t=fY(u.injName,yo.w,yo.h,e);if(!t||!t.points.length){u.shards=[];return}Ep=Math.max(1.6,t.step*.68),On={cx:yo.cx,cy:yo.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{Xn=document.createElement("canvas"),Xn.width=Math.round(t.pw*NP*n),Xn.height=Math.round(t.ph*QP*n),Hn=Xn.getContext("2d"),Xo=document.createElement("canvas"),Xo.width=Xn.width,Xo.height=Xn.height,un=Xo.getContext("2d")}catch{Xn=null,Hn=null,Xo=null,un=null}pY(u.shards,t.points.length,u.width,u.height,GP);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=yo.cx+m[0],p.ty=yo.cy+m[1],p.keep=!0,p.cf=p.col??H,p.depart=tY(m[0],c,Math.random()),p.pose=p.depart+vn.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-yo.cy,d.x-yo.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}qb=l.reduce((f,d)=>Math.max(f,d.pose??0),0),Ob=YP(),jP=OP(qb)+(Ob?0:vn.bondPas)}const $g=new Map;function UA(e,t){const n=`${e}${t?"+":""}`;if($g.has(n))return $g.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return $g.set(n,o),o}function VP(e,t,n,o){Ub(e),e.font=u1(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=H,e.fillText(t.txt,n,o)}function gY(e){if(On){if(u.injPhase==="mot"){yY(e,On);return}u.injPhase==="tirage"&&(e.save(),VP(e,On,On.cx,On.cy),e.restore())}}function yY(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Ib(n-h.pose);if(p.pigment<=.005)continue;const m=UA(h.cf??H,!1);if(!m)continue;const g=Ep*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=UA("#000000",!0);if(!un||!Xo||!Hn||!Xn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*NP,i=t.ph*QP,a=t.cx-s/2,c=t.cy-i/2,l=OP(qb);Hn.setTransform(1,0,0,1,0,0),Hn.clearRect(0,0,Xn.width,Xn.height),Hn.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Ep*Ib(n-h.pose).rayon;p<=0||Hn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=rY(n,l);f>0&&(Hn.globalAlpha=f,Hn.fillStyle="#000",Hn.fillRect(0,0,s,i),Hn.globalAlpha=1),un.setTransform(1,0,0,1,0,0),un.globalCompositeOperation="source-over",un.clearRect(0,0,Xo.width,Xo.height),un.setTransform(r,0,0,r,0,0);const d=Ob?1:sY(n-l);un.translate(s/2,i/2),un.scale(d,d),VP(un,t,0,0),un.globalCompositeOperation="destination-in",un.setTransform(1,0,0,1,0,0),un.drawImage(Xn,0,0),un.globalCompositeOperation="source-over",e.drawImage(Xo,a,c,s,i)}function JP(){D("tiScoreSlot")?.classList.remove("on"),xP(),u.tapArm=!1}function bY(){D("tawInject")?.classList.add("on")}function xY(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function vY(){JP();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}yo={cx:r,cy:s,w:n,h:o}}let ja=0,Il=0,Vf=!1;const MY=B1.attente;function WP(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function wY(e,t,n){return Math.floor(WP(e,t)*Mf(n))}function HP(){ja&&clearTimeout(ja),Il&&clearTimeout(Il),ja=0,Il=0}function YP(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function XP(){ja&&clearTimeout(ja),ja=0,!(Vf||!u.injecting)&&(Vf=!0,D("tiScoreSlot")?.classList.add("on"),Cc.onStake(Math.floor(u.souffle),Math.max(1,u.mult),Mf(ZW())))}function AY(e){Vf&&pt.setMult(Mf(e))}function CY(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(XW(AY),HP(),Vf=!1,u.tapArm=!0,ja=setTimeout(XP,MY))}function NA(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function kY(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=J((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function QA(e){const t=WH();t&&ZH(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?qP(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function LY(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/IB);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=$B&&(u.relic=null,hY(),HH(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)NA(n,.994,e,t),Fg(n);if(QA(null),u.injT>=_B){vY();const n=cY();u.chosenKey=n,u.injName=_b[n].toUpperCase(),mY(),JP(),bY(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){kY(o,n),Fg(o);continue}const r=o.depart??0;if(n<r){NA(o,.95,e,t),Fg(o);continue}o.arc||nY(o),oY(o,n-r,Ep),XH(o,qP(n-r)),o.a=Ib(n-(o.pose??0)).eclat}QA(n),n>=jP&&(u.shards=[],Xn=null,Hn=null,Xo=null,un=null,yo=null,CY())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<pC),u.injPhase!=="tirage"}function EY(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=KW();XP(),u.mise=wY(u.souffle,u.mult,e);const t=pt.valider(u.mise),n=u.chosenKey,o=()=>{if(Il=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){Il=setTimeout(o,400);return}Cc.onLaunch(n,e)}},r=YP()?0:lt.lancer+(t?lP:0);return r>0?Il=setTimeout(o,r):o(),!0}function KP(){HP(),xP(),Vf=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,yo=null,On=null,Xn=null,Hn=null,Xo=null,un=null}function SY(){const e=D("tawCanvas");if(!On||!e)return null;try{const t=e.getBoundingClientRect();return{txt:On.txt,fs:On.fs,fam:On.fam,weight:gC,track:yC,x:t.left+On.cx,y:t.top+On.cy}}catch{return null}}const Xe={active:!1,dx:0,dy:0,cote:0},Jf=Math.PI/180;function ZP(e,t){const n=e*Jf,o=t*Jf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function e7(e,t){const n=t*Jf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function t7(e){return{pitch:Math.atan2(e.y,e.z)/Jf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Jf}}function Nb(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Qb(e){const t=(Math.abs(e)-ka.mort)/ka.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),ka.courbe)}function PY(e,t){let n=Qb(Nb(e.roll,t.roll)),o=Qb(Nb(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function n7(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function o7(){return(Math.round(n7())%360+360)%360}const iu=new Map;let jA=null,wa=[],GA=0;function r7(){iu.clear(),wa=[],Xe.dx=0,Xe.dy=0,Xe.cote=0}function TY(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function f1(e){D("taw")?.classList.toggle("prise",e)}function DY(e,t,n=performance.now()){if(e===null||t===null)return;const o=o7(),r=t7(e7(ZP(e,t),o));o!==jA&&(jA=o,wa=[],Xe.dx=0,Xe.dy=0,Xe.cote=0,f1(!1));let s=iu.get(o);if(!s){if(wa.length||(GA=n,f1(!0)),wa.push(r),n-GA<ka.prise){zA();return}s=TY(wa),iu.set(o,s),wa=[],f1(!1)}const i=PY(r,s);Xe.dx+=(i.dx-Xe.dx)*ka.lissage,Xe.dy+=(i.dy-Xe.dy)*ka.lissage,Xe.cote+=(Qb(Nb(r.roll,s.roll))-Xe.cote)*ka.lissage,Math.abs(Xe.dx)<.02&&(Xe.dx=0),Math.abs(Xe.dy)<.02&&(Xe.dy=0),Math.abs(Xe.cote)<.02&&(Xe.cote=0),zA()}function zA(){Xe.active||(Xe.active=!0,D("taw")?.classList.add("tilt"))}let VA=!1,JA=!1,la=null;const Sp=new Set;function WA(){JA||(JA=!0,window.addEventListener("deviceorientation",RY))}function RY(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(Sp.size){const n=t7(e7(ZP(e.beta,e.gamma),n7()));for(const o of Sp)o(n,t)}DY(e.beta,e.gamma,t)}function Pp(){if(la)return la;if(typeof matchMedia!="function"||!matchMedia(bd).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(WA(),la=Promise.resolve(!0),la):(la=t.call(e).then(n=>(n==="granted"&&WA(),n==="granted")).catch(()=>(la=null,!1)),la)}function s7(e){return Sp.add(e),()=>Sp.delete(e)}function BY(e){iu.clear(),iu.set(o7(),{...e}),wa=[],f1(!1)}function i7(){return iu.size>0}function FY(){if(VA||(VA=!0,!matchMedia(bd).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){Pp();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||Pp().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const In={u:!1,d:!1,l:!1,r:!1},_n={active:!1,dx:0,dy:0};function $Y(){let e=0,t=0,n=0;const o=In.l||In.r||In.u||In.d;return _n.active?(e=_n.dx,t=_n.dy,n=e):o||!Xe.active?(In.l&&(e-=1),In.r&&(e+=1),In.u&&(t-=1),In.d&&(t+=1),n=e):(e=Xe.dx,t=Xe.dy,n=Xe.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function x2(){In.u=!1,In.d=!1,In.l=!1,In.r=!1,_n.active=!1,_n.dx=0,_n.dy=0}function HA(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let YA=!1;function IY(e){YA||(YA=!0,Cr(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return D9(),t.preventDefault(),!0;const n=HA(t);return n?(In[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=HA(t);n&&(In[n]=!1)}),rv(x2),FY(),qY(),_Y(e),OY(e))}function _Y(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function qY(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(_n.dx=0,_n.dy=0):(_n.dx=l/d,_n.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}_n.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,_n.active=!1,_n.dx=0,_n.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function OY(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():D9()})}function Nc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:hk()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(pW(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,kd(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:av})),u.lives<=0?(Cc.onDeath(),!0):!1)}function UY(){const e=Math.floor(u.souffle);u.souffle=0,d0(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:av}),u.mult>1&&(u.mult=1,kd(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,Cc.onDeath()}function NY(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*o$(gf())*zC(u.width)*Y_(),u.targetGap=J(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function QY(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*Jl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function jY(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*Jl(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<gn+s?(a=2*(gn+s)-a,r<0&&(r=-r)):a>t-gn-s&&(a=2*(t-gn-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||Ps(l)||Hr(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??ye;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=J(i,d[0],d[2]),p=J(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,C=a-d[1],E=d[3]-a,k=Math.min(A,w,C,E);k===A?(b=-1,M=0,i=d[0]-s):k===w?(b=1,M=0,i=d[2]+s):k===C?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&Sk(e)}const ni={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function GY(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*ni.ecart+0,y:u.birdY+t*ni.ecart+o,vx:e*ni.elan,vy:t*ni.elan,life:ni.vie,maxLife:ni.vie,r0:2,a:.26,glycine:n})}function XA(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=$Y();sU(e,t,n);const r=!u.apercu&&!u.dlLock&&(!La()||Py())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=Li*(u.injecting?.45:1)*Math.min(1,n),C=x<0?t$(u.currentSpeed*u.slowMul):1,E=u.birdX,k=u.birdY;u.birdX=J(u.birdX+x*w*C,Re,u.width-Re),u.birdY=J(u.birdY+A*w,gn+Re,u.height-gn-Re),s=(u.birdX-E)/(Li*C),i=(u.birdY-k)/Li}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=l$(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=f$();r&&u.smokeTimer%ni.tous===0&&s<-.35&&GY(1,0,c),HV(),VV();for(const x of u.smoke)x.vx===void 0?x.x-=Be.derive:(x.x+=x.vx-(x.derive??ni.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;u.smoke=u.smoke.filter(x=>x.life>0),GV(r,i,c),DJ(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/lv),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!Vl("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/zB)),!u.injecting&&!u.dlLock&&!Vl("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/VB)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?$0.relique:u.slowActive?$0.ralenti:1;if(u.frein=i$(u.frein,l),u.slowMul=u.frein*u.bouVit,NY(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(rq(),sq(UY))return!1;rJ(),FG(),JG(o)}qm(),bL();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const x=J((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(AB-1)*x*u.tn.fade}const d=f*u.bouVit*ZF(u.width,u.height)*(u.apercu?RB:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),cq();const h=u.progress+e$(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*DB),g=!u.injecting&&!xv(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!Rw());g&&!Q1(u)&&fL.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=FB&&(eJ(),u.relicTimer=hC)),y&&u.mult<ay&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(tJ(),u.braiseTimer=SB)),u.spawnTimer<=0&&(!u.injecting&&UI()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!iJ()&&!La()&&!Rw()&&(u.svPhase==="salve"?dJ():jI()),u.spawnTimer=u.svPhase==="salve"?aJ(m):m));for(const x of u.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)QY(x);else if(x.bouncy)jY(x);else if(x.libre){const A=(x.plaqT??0)>0?u.tnScroll:Jl(x.x);x.x+=((x.vx0??0)-u.currentSpeed*A)*u.slowMul,x.y=(x.y??0)+(x.vy0??0)*u.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*u.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*u.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*u.slowMul)}else{let A=-u.currentSpeed*(x.t==="couloir"?u.tnScroll:Jl(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*u.slowMul,x.y=(x.y??0)+w*u.slowMul}if(RI(),aq(),iq(),wJ(),H_()&&Fj(),u.obs=u.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<u.width+80),!u.injecting&&!La()){for(const x of u.obs)if(!(x.dead||x.inerte||Ps(x)||Hr(x))){if(x.t==="gate"){if(Pr(x,()=>GM(x))&&Nc())return!1;const A=x.cy??0,w=x.gap??0,C=x.w??ye;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+C/2<=u.birdX)if(x.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>A-w/2&&u.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;u.progress+=E,u.souffle+=E,x.flash=16,u.floats.push({x:x.x+C/2,y:A,t:`+${E}`,life:42,col:Xa}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:x.x+C/2,y:A-22,t:"+50",life:60,col:Xa}),tW()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(Pr(x,()=>KV(x))&&Nc())return!1}else if(x.t==="couloir"){if(Pr(x,()=>zM(x))&&Nc())return!1;!x.passe&&x.x+(x.w??ye)<=u.birdX&&(x.passe=!0,u.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,Pr(x,()=>gA(x,7))&&Nc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];gy(x).map((C,E)=>[(A[E]??4)*Math.cos(C),(A[E]??4)*Math.sin(C)]).forEach((C,E)=>{x.nested&&E===1?u.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:u4(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...z1("bomb")}):u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,Pr(x,()=>ZV(x,8))&&Nc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];gy(x).map((C,E)=>[(A[E]??8.5)*Math.cos(C),(A[E]??8.5)*Math.sin(C)]).forEach((C,E)=>{if(x.nested&&E===1){u.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:u4(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...z1("bombsq")});return}u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),Pr(x,()=>gA(x,(x.s??0)*.5))){x.dead=!0;const A=u.lives<(x.rare?Mv:Co);A&&u.lives++,u.apercu||(u.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&Mq())}}else if(nJ(x))oJ(x);else if(Pr(x,()=>S9(x))&&Nc())return!1}}for(const x of u.floats)x.y-=.6,x.life--;u.floats=u.floats.filter(x=>x.life>0),gW(),xI(),u.cueillette&&++u.cueillette.age>=dW&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!La()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:b}=u;if(b&&!u.injecting){const x=u.currentSpeed*u.slowMul*u.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)u.braise=null;else if(SM()&&sG(b,x)||b.noir)iG(b)&&(u.braise=null);else if(ky(b))b.trem=(b.trem??0)+1,b.rot+=Qr.vrille*b.trem/Math.max(1,Qr.tremble),b.trem>=Qr.tremble&&cL();else{const A=u.birdX-b.x,w=u.birdY-b.y,C=Rt+b.s*.7;A*A+w*w<C*C&&(u.braise=null,u.mult=Math.min(ay,u.mult+1),kd(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:Oi}))}}else b&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(ky(M))M.trem=(M.trem??0)+1,M.trem>=Zr.tremble&&lL();else{const x=u.birdX-M.x,A=u.birdY-M.y,w=Rt+M.s*.7;x*x+A*A<w*w&&u.dlPhase==="none"&&!Us()&&!Q1(u)&&Cc.onRelicCaptured()}return VI(),Sq(),rG(),oW(),IJ(),VJ(Z()),YJ(Z()),Gq(),kO(),LY()}let KA=null,Aa=null,ZA=!1;function e6(e,t){t!==ZA&&(ZA=t,e?.classList.toggle("plie",t))}function zY(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==KA&&(KA=e,Aa=e.getContext("2d")),!Aa)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return Aa.setTransform(s,0,0,s,0,0),Aa.clearRect(0,0,o.width,o.height),Aa.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function oi(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function n3(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function t6(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function jb(e,t,n,o){if(o<=n||e.length<2)return[];const r=[t6(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(t6(e,t,o)),r}function Dr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function VY(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=n3(e);return jb(e,r,0,r[r.length-1]*t)}function n6(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function o6(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:Dr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function JY(e,t,n,o,r,s,i){const a=Math.min(o+We,t.boite.x1+r),c=Td(e),l=[];for(let C=s;C<a;C+=3)l.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&l.push(C+r);l.push(a),l.sort((C,E)=>C-E);const f=e.xBouche+r,d=J(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const C of l){const E=C-r;if(C>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...o6(h,r,d),...n6(h,r,a).slice(1)),g.push(...o6(p,r,d),...n6(p,r,a).slice(1));break}C>f-d||(m.push([C,Sd(e,n,E)]),g.push([C,Pd(e,n,E)]))}const M=e.xPente-c+r,x=C=>C>=jm?C:0,A=x(J(M-s,0,i)),w=x(J(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function WY(e,t,n,o,r,s,i){const a=l=>RL(t,l[0]-r,l[1]),c=t.grille?void 0:l=>OO(t,l[0]-r,l[1]);return EO(HY(JY(e,t,n,o,r,s,i)),jm,!0,void 0,a,c)}function HY(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...Dr(i,[0,-1],[1,0],o),...s(t,e.nH),...Dr(a,[1,0],[0,1],r),...Dr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...Dr(c,[-1,0],[0,-1],o),Dr(i,[0,-1],[1,0],o)[0]]}function YY(e,t,n){const o=-We,r=e+We,s=-We,i=t+We,a=Math.max(0,n-We),c=[[o,t/2],...Dr([o,s],[0,-1],[1,0],a),...Dr([r,s],[1,0],[0,1],a),[r,t/2]],l=n3(c),f=l[l.length-1];return c.push(...Dr([r,i],[0,1],[-1,0],a),...Dr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+We-a+Math.PI*a/2}}function XY(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=YY(t,n,o),c=n3(s),l=c[c.length-1],f=(1-r)*a,d=[jb(s,c,f,i-f),jb(s,c,i+f,l-f)];for(const h of d)oi(e,h)}function KY(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),e6(t,!1);return}e.style.display="block";const r=zY(e,t);if(!r||!Aa)return;e6(t,!0);const s=Aa,{width:i,height:a}=u;s.strokeStyle=H,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=Dd(),h=o.ploie,p=Math.max(0,r.rayon-We);if(c==="arrivee"){const m=Z(),g=Math.min(u.dlXG,n.xBouche+u.dlS);oi(s,WY(n,o,a,i,u.dlS,g,p));const y=m?1:Rd(n);for(const b of o.murs){const M=qL(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,oi(s,VY(b.base,m?1:M).map(([x,A])=>[x+u.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of op(o,d,f))oi(s,m);for(const m of o.murs)oi(s,cc(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)oi(s,PL(g));const m=ie.sortie;r6(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...op(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[cc(g.base,g.graine,d,f,h,10),g.graine])];if(l-ie.effondre<ZY)for(const[g,y]of m)oi(s,a7(g,y));u.lives>0&&l>=Br.recadre&&r6(s,i,a,r.rayon,(l-Br.recadre)/(Br.recadreFin-Br.recadre));return}}const ZY=120;function r6(e,t,n,o,r){const s=br(r/.45),i=br((r-.4)/.45),a=Math.max(0,o-We);if(i<=0&&s>0){const c=(t/2+We-a)*s;for(const l of[-We,n+We])oi(e,[[t/2-c,l],[t/2+c,l]])}i>0&&XY(e,t,n,o,i)}function a7(e,t){const n=Math.max(0,u.dlT-ie.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function eX(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){oX(e,t);return}let[o,r]=ac(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=Z()||!m?1:J(Rd(m)*1.5,0,1)}else n==="porte"?i=br((u.dlT/ie.porte-.35)/.65):n==="effondre"&&([o,r]=a7([[o,r]],.5)[0]);if(s<=.01)return;const a=_a(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?H:He,p=h===H?He:H;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=He,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=H,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const tX=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function nX(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=tt,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function oX(e,t){const n=u.dlT,o=ie.sortie,r=Z(),s=IL(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*br(n/30):.7;nX(e,s.x,s.y,s.r,s.tourne,f,H,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...rX(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:_a(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=J(i.k,0,1),e.fillStyle=H,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=_a(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=_a(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=tt;for(const d of tX){const h=f+2+d.v*(1-(1-J(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=tt,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function rX(e){const[t,n]=ac(e,e.sortie);return{x:t,y:n}}const sX=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function iX(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=H,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=H,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=tt;const i=a=>r[a];for(const[a,c,l]of sX){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Gb=Br,zb=mi,Rn=(e,t)=>e[t];function aX(e,t){return Ei.large*(1-t*(1-J((1-e)/.2,.35,1)))}const Sh=new Float32Array(Go),Ph=new Float32Array(Go);function cX(e,t,n){const o=t.t;if(o>=zb.retraitFin)return;const r=Rn(t.qx,0),s=Rn(t.qy,0),i=Rn(t.qx,Go-1),a=Rn(t.qy,Go-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<Gb.accroche?1:wt((o-zb.lache)/8);for(let p=0;p<Go;p++){const m=p/(Go-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Sh[p]=Rn(t.qx,p)+l*g,Ph[p]=Rn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Go-1,p+1),b=Rn(Sh,y)-Rn(Sh,g),M=Rn(Ph,y)-Rn(Ph,g),x=Math.hypot(b,M)||1,A=m*aX(p/(Go-1),d)/2;return[Rn(Sh,p)-M/x*A,Rn(Ph,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Go;p++)e.lineTo(...h(p,1));for(let p=Go-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function lX(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function c7(e,t,n,o){if(t.t<Gb.accroche||t.t>=zb.mue+Gb.efface)return;e.save(),e.globalAlpha*=1-iI(t.t);const r=Rn(t.qx,0)-t.vuX,s=Rn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])lX(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,Ei.large,o);e.restore()}function uX(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,cX(e,t,n),c7(e,t,!1,n),e.restore())}function fX(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,c7(e,t,!0,n),e.restore())}const dX="Esquive et retiens le chemin.";function l7(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:V(11,o,1,0),v:V(11,o,2,0),allume:V(11,o,3,0),depart:V(11,o,4,0),phase:V(11,o,5,0)*Math.PI*2,taille:V(11,o,6,0),angle:V(11,o,7,0)*Math.PI*2,elan:V(11,o,8,0)}))}function u7(){const e=_o,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function hX(e,t=!1){const n=_o,o=e*q,r=u7();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function Ig(e,t,n,o,r,s,i=_o.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function pX(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(d,h,p,m=!0)=>{const g=Math.round(Math.max(0,Math.min(1,p))*100)/100,y=g>0?h:m&&d.textContent||"",b=`${y}|${g}`;r.get(d)!==b&&(r.set(d,b),d.textContent!==y&&(d.textContent=y),d.style.opacity=String(g),d.style.visibility=g>0?"":"hidden")},i=document.createTextNode(""),a=document.createElement("span");a.className="te-roue";const c=document.createElement("span");c.className="te-neuf",a.append(c),o.append(i,a);let l="";const f=(d,h,p,m)=>{const g=Math.round(Math.max(0,Math.min(1,h))*100)/100,y=Math.round(Math.max(0,Math.min(1,m))*100)/100,b=g>0?d:o.textContent||"",M=`${b}|${g}|${p}|${y}`;if(l===M)return;l=M;const x=b.lastIndexOf(" "),[A,w]=x<0?[b,""]:[b.slice(0,x+1),b.slice(x+1)];i.data!==A&&(i.data=A),c.textContent!==w&&(c.textContent=w),a.dataset.avant!==p&&(a.dataset.avant=p),a.style.setProperty("--roule",String(y)),o.style.opacity=String(g),o.style.visibility=g>0?"":"hidden"};return{annonce(d){s(n,dX,d??0,d!==null)},etiquette(d,h,p){f(d,h,p?.avant??"",p?.roule??1)},mesurerAnnonce(d){return cp(n,d)},mesurerEtiquette(d){return cp(o,d)},retirer(){t.remove()}}}function f7(e,t,n,o,r=0){if(!r){e.textAlign="center",e.fillText(t,n,o);return}const s=a=>e.measureText(a).width,i=n-rM(t,s,r)/2;e.textAlign="left";for(const a of hE(t,s,r))a.signe.trim()&&e.fillText(a.signe,i+a.x0,o)}function mX(e,t,n,o,r=0){const s=document.createElement("canvas"),i=s.getContext("2d",{willReadFrequently:!0});if(!i)return[];i.font=t;const a=Math.ceil(rM(e,f=>i.measureText(f).width,r));s.width=a+4,s.height=Math.ceil(n*1.4+4),i.font=t,i.textBaseline="middle",i.fillStyle="#000",f7(i,e,s.width/2,s.height/2,r);const c=i.getImageData(0,0,s.width,s.height).data,l=[];for(let f=o/2;f<s.height;f+=o)for(let d=o/2;d<s.width;d+=o)c[(Math.floor(f)*s.width+Math.floor(d))*4+3]>60&&l.push([d-s.width/2,f-s.height/2]);return l}const Th=new Map;function o3(e){const t=`${e.police}|${e.texte}|${e.espace??0}`;let n=Th.get(t);return n||(n=l7(mX(e.texte,e.police,e.corps,Math.max(2,e.corps*_o.pas),e.espace)),Th.size>8&&Th.clear(),Th.set(t,n)),n}function d7(e,t){if(typeof e.measureText!="function")return[];e.save(),e.font=t.police;const n=AN(t.texte,t.x,o=>e.measureText(o).width,t.espace);return e.restore(),n.every(o=>o.x1>=o.x0)&&n.some(o=>o.x1>o.x0)?n:[]}const Dh=new Map;function gX(e,t){const n=`${t.police}|${t.texte}|${t.x}|${t.espace??0}`;let o=Dh.get(n);return o||(o=pE(d7(e,t)),Dh.size>8&&Dh.clear(),Dh.set(n,o)),o}function yX(e,t,n,o){const r=e.globalAlpha;e.save(),e.font=t.police,e.textBaseline="middle",e.fillStyle=t.couleur??`rgb(${De.etoiles[0]})`,n.forEach((s,i)=>{const a=gE(Xm(i),o);a<=.01||(e.save(),e.beginPath(),e.rect(Math.max(s.x0,t.x-1e4),t.y-2*t.corps,Math.min(s.x1,t.x+1e4)-Math.max(s.x0,t.x-1e4),4*t.corps),e.clip(),e.globalAlpha=r*a,f7(e,t.texte,t.x,t.y,t.espace),e.restore())}),e.restore(),e.globalAlpha=r}const s6=(e,t)=>(e%t+t)%t,Qc=8;function h7(e,t,n,o,r={dx:0,dy:0},s=!1,i=0){if(n<0)return;const a=_o,c=o3(t);if(!c.length)return;const l=gX(e,t);l.length&&yX(e,t,l,n);const f=Array.from({length:Qc},()=>new Path2D),d=Array.from({length:Qc},()=>new Path2D);for(const p of c){const m=t.x+p.tx,g=l.length?mE(l,m):0,y=LN(g,n,!1,s),{part:b,eclat:M}=y,x=y.alpha*(i>0?PN(b,i):1);if(x<=.01)continue;const A=t.y+p.ty,w=o.x+p.u*o.w,C=o.y+p.v*o.h,E=EN(p,b),k=m+(w-m)*b+Math.sin(b*Math.PI)*(p.v-.5)*a.courbe+E.dx,S=A+(C-A)*b+E.dy,P=b>0&&!i?o.x+s6(k+r.dx*b-o.x,o.w):k,T=b>0&&!i?o.y+s6(S+r.dy*b-o.y,o.h):S,B=.85+.15*Math.sin(n*5+p.phase),F=a.etoile.r*(.6+.8*p.taille)*b+a.eclat.r*M,I=(a.etoile.force*b+B*M)*x,$=Math.min(Qc-1,Math.floor(I*Qc));if(!($<=0)&&(d[$].moveTo(P+F,T),d[$].arc(P,T,F,0,Math.PI*2),M>.05)){const R=a.eclat.halo*M;f[$].moveTo(P+R,T),f[$].arc(P,T,R,0,Math.PI*2)}}const h=De.etoiles[0];for(let p=1;p<Qc;p++){const m=(p+.5)/Qc;e.fillStyle=`rgba(${h},${(m*a.eclat.force).toFixed(3)})`,e.fill(f[p]),e.fillStyle=`rgba(${h},${m.toFixed(3)})`,e.fill(d[p])}}let y0=null,b0=null;function bX(e,t,n){const o=kf(e,t);return{x:(Z()?0:-n*q*_.derive)+o.x,y:o.y}}function xX(e,t,n,o,r){if(Z())return;const s=u7(),i=t.age*q,a=Math.round(s.lu/q),c=bX(t,n,t.age);(t.age<a||b0?.tube!==t)&&(b0={tube:t,...c}),!(i<s.lu)&&(y0?.tube!==t&&(y0={tube:t,texte:r()}),y0.texte&&h7(e,y0.texte,i-s.lu,o,{dx:c.x-b0.x,dy:c.y-b0.y}))}let d1=null;function vX(e,t,n,o,r){if(Z()||t<0)return;if(d1?.cle!==n){const a=r(),c=a?o3(a).map(l=>a.x+l.tx):[];d1={cle:n,texte:a,nuage:a&&c.length?SN(a,Math.min(...c),Math.max(...c),I1.etiquette.nuage):null}}const{texte:s,nuage:i}=d1;s&&h7(e,s,t,i??o,void 0,!1,I1.etiquette.nuage.eteint)}function MX(){y0=null,b0=null,d1=null}let h1=null;function wX(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=gM({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*Es.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*Es.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:l7(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function AX(e,t){const n=Math.round(t.h*Es.corps),o=`${e}|${n}`;return h1?.cle!==o&&(h1={cle:o,texte:wX(e,n)}),h1.texte}let Tp=[],Wn=null;function CX(){return Tp}const i6=(e,t)=>(e%t+t)%t,n0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},jc=8;function kX(e,t,n,o,r,s){if(Tp=[],!n){Wn=null;return}const i=_o,a=Es,c=Z(),l=o*q,f=n.repondu>=0?n.repondu*q:1/0,d=kf(t,r),h={x:(c?0:-t.age*q*_.derive)+d.x,y:d.y};l<f||!Wn?Wn={tube:t,x:h.x,y:h.y,dx:0,dy:0}:Wn.tube!==t?Object.assign(Wn,{tube:t,x:h.x,y:h.y}):(Wn.dx+=h.x-Wn.x,Wn.dy+=h.y-Wn.y,Wn.x=h.x,Wn.y=h.y);const{dx:p,dy:m}=Wn,g=AX(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=gM(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=Vn(r),C=M.map((T,B)=>IQ(n,B,o,c)),E=Array.from({length:jc},()=>new Path2D),k=Array.from({length:jc},()=>new Path2D);g.etoiles.forEach((T,B)=>{const F=C[g.ligne[B]];if(F<=0)return;const I=c?F:n0((F-T.allume*.75)/.25);let $=0;if(l>=f){const se=i.disperse*(1-i.ecart);$=c?1:n0((l-f-T.depart*i.disperse*i.ecart)/se)}if(I<=.01)return;const R=1-$,U=Ig(x+T.tx,A+T.ty,x,y,w.cx,w.cy,a.fuite),O=s.x+T.u*s.w,W=s.y+T.v*s.h,j=U.x+(O-U.x)*$+Math.sin($*Math.PI)*(T.v-.5)*40,Y=U.y+(W-U.y)*$,ee=$>0?s.x+i6(j+p*$-s.x,s.w):j,le=$>0?s.y+i6(Y+m*$-s.y,s.h):Y,z=.85+.15*Math.sin(l*5+T.phase),Q=i.etoile.r*(.6+.8*T.taille)*$+i.eclat.r*U.s*R,X=(i.etoile.force*$+z*R)*I,te=Math.min(jc-1,Math.floor(X*jc));if(!(te<=0)&&(k[te].moveTo(ee+Q,le),k[te].arc(ee,le,Q,0,Math.PI*2),R>.05)){const se=i.eclat.halo*U.s*R;E[te].moveTo(ee+se,le),E[te].arc(ee,le,se,0,Math.PI*2)}});const S=EX(n),P=S&&l>=f?SX(De.etoiles[0],ww(S,n.precedent),n0((l-f)/a.teinte)):De.etoiles[0];for(let T=1;T<jc;T++){const B=(T+.5)/jc;e.fillStyle=`rgba(${P},${(B*i.eclat.force).toFixed(3)})`,e.fill(E[T]),e.fillStyle=`rgba(${P},${B.toFixed(3)})`,e.fill(k[T])}l>=f+i.disperse||M.forEach((T,B)=>{if(!T.reponse)return;const F=C[B];if(F<=0)return;const I=g.lignes[B],$=Ig(x+I.g-a.ecart*b,A+I.y,x,y,w.cx,w.cy,a.fuite),R=Ig(x+I.d,A+I.y,x,y,w.cx,w.cy,a.fuite),U=T.reponse===S;let O=F,W=1;if(l>=f){const se=(l-f)/i.disperse;U?(W=1+1.2*Math.sin(Math.min(1,se*2)*Math.PI*.5),O*=1-n0((se-.4)/.6)):O*=1-n0(se*3)}const j=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+B),Y=Math.max(2.5,a.etoile.r*b*$.s)*j*W,ee=Math.max(8,a.etoile.halo*b*$.s)*j*W,le=ww(T.reponse,n.precedent);O>.01&&LX(e,$.x,$.y,Y,ee,le,O);const z=b*a.interligne*Math.min($.s,R.s),Q=a.cible,X=Math.min($.x-ee,R.x)-Q,te=Math.max(R.x,$.x+ee)+Q;Tp.push({reponse:T.reponse,texte:T.texte,x:$.x,y:$.y,r:Y,boite:{x:X,y:($.y+R.y)/2-z/2,w:te-X,h:z},ouverte:F>=1&&!n.mode})})}function LX(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=Es.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${De.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function EX(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function SX(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function PX(){h1=null,Tp=[],Wn=null}const TX=2,p7=Math.PI*2,{trait:au,juste:a6,faux:DX}=oe.couleurs;function Vb(e,t,n,o,r,s,i,a=1,c=1,l=1,f=!0){const d=t.pts[n],h=t.sols[n],p=Zm(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],h);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*oe.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=oe.filsPas){const C=d[w];if(C.z-h<.4)continue;const[E,k]=p(C,h),[S,P]=p(C,C.z);e.moveTo(E,k),e.lineTo(S,P)}e.globalAlpha=g*oe.fils*c,e.lineWidth=oe.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],d[w].z);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*oe.trainee*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*l,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,m7(e,y,b,r*1.6);const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,p7),e.fillStyle=o,e.fill(),e.globalAlpha=g}function RX(e,t,n,o,r){if(r<=0||o.trace<=0)return;const s=e.globalAlpha;e.save(),cu(e,o.boite,oe.carte.rayon*o.s),e.clip(),e.globalAlpha=s*r*TE(t,n).alpha*o.trace,Vb(e,t,n,au,2.2,1,o),e.restore(),e.globalAlpha=s}function m7(e,t,n,o){e.beginPath(),e.arc(t,n,o,0,p7),e.fillStyle=De.fond,e.fill(),e.lineWidth=1.3,e.stroke()}function cu(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}function Jb(e,t,n=!1){const{pl:o,dy:r}=t,s=i=>{e.translate(o.cx,o.cy),e.rotate(i),e.translate(-o.cx,-o.cy)};if(n){o.angle&&s(-o.angle),r&&e.translate(0,-r);return}r&&e.translate(0,r),o.angle&&s(o.angle)}const Rh=1e5;function BX(e,t){Jb(e,t),cu(e,t.pl.boite,oe.carte.rayon*t.pl.s),e.rect(-Rh,-Rh,2*Rh,2*Rh),Jb(e,t,!0),e.clip("evenodd")}function g7(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=oe.carte,c=e.globalAlpha,l=t.pts.map((h,p)=>{const m=ra(t,p,n);if(m.alpha<=0||m.boite.x+m.boite.w<n.x-m.boite.h)return null;const g=i?i(p):{part:1,alpha:1,marques:1};if(g.alpha<=0)return null;const y=s?s(p,m):0;if(y>=1)return null;let b=0;if(!r&&g.alpha<1){const M=Sa(n);b=-(1-g.alpha)*(m.cy-(M.y+M.h/2))}return{pl:m,e:g,l:y,dy:b}}),f=SE(t,r),d=FX(f.k,f.juste?a6:DX);for(let h=t.pts.length-1;h>=0;h--){const p=l[h];if(!p)continue;const{pl:m,e:g,l:y}=p,b=TE(t,h),M=y>0?Math.pow(1-y,1.6):1,x=y>0?(1-y)*(1-y):1,A=y>0?1+(TX-1)*y:1,w=c*o*g.alpha*m.alpha;e.save();for(let k=0;k<h;k++){const S=l[k];S&&BX(e,S)}Jb(e,p),cu(e,m.boite,a.rayon*m.s);const C=b.tenu;e.strokeStyle=d,e.globalAlpha=w*x*(C?a.bordPris:a.bord)*(g.bord??1),e.lineWidth=C?1.6:1,g.bord!==0&&e.stroke(),m.trace>0&&(e.save(),e.clip(),e.globalAlpha=w*b.alpha*m.trace,Vb(e,t,h,d,2.2,g.part,m,M,x,A,!0),h===t.iVrai&&PE(t)&&(e.globalAlpha=w*m.trace,Vb(e,t,h,a6,3,HN(t,r),m,M,x,A,!1)),e.restore());const E=w*x*m.trace*(g.marques??1);E>0&&(_X(e,wE(m),C,d,E),$X(e,h+1,m,d,E),m.trace>0&&(e.save(),cu(e,m.boite,a.rayon*m.s),e.clip(),IX(e,t,h,m,d,E*m.trace),e.restore())),e.restore()}e.globalAlpha=c}function FX(e,t){if(e<=0)return au;if(e>=1)return t;const n=parseInt(au.slice(1),16),o=parseInt(t.slice(1),16);let r="#";for(const s of[16,8,0]){const i=Math.round((n>>s&255)+((o>>s&255)-(n>>s&255))*e);r+=i.toString(16).padStart(2,"0")}return r.toUpperCase()}function $X(e,t,n,o,r){const s=oe.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function IX(e,t,n,o,r,s){const i=oe.carte.depart,a=Math.round(i.corps*o.s);e.font=`500 ${a}px Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;const c=e.measureText(c6).width,l=qN(t,n,o,c,a);e.globalAlpha=s*i.force,e.fillStyle=r,e.textAlign="left",e.textBaseline="top",e.fillText(c6,l.x,l.y)}const c6="Départ";function _X(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:oe.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,cu(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const o0=8;function Wb(e,t,n,o=n,r=null,s=null){if(t.eclat<0)return;const i=t.eclat*q,a=oQ(t,n,o,i,r);if(!a.length)return;const c=fM(t.sortie),l=c<0?1:1-Gy(c),f=[];for(const d of a){if(s&&s==="cadre"!==d.cadre)continue;const h=iQ(d,i);f.push(d.cadre?{...h,alpha:h.alpha*l}:h)}r3(e,f)}function r3(e,t){const n=Array.from({length:o0},()=>[]);for(const r of t){const s=Math.min(o0-1,Math.floor(r.alpha*o0));s<=0||r.r<=0||n[s].push(r.x,r.y,r.r)}const o=De.etoiles[0];for(let r=1;r<o0;r++){const s=n[r];if(s.length){e.fillStyle=`rgba(${o},${((r+.5)/o0).toFixed(3)})`,e.beginPath();for(let i=0;i+2<s.length;i+=3)e.moveTo(s[i]+s[i+2],s[i+1]),e.arc(s[i],s[i+1],s[i+2],0,Math.PI*2);e.fill()}}}const Hb=2.2*1.6;function qX(e,t,n,o,r,s=!1){const i=cQ(t,s),a=fM(t.sortie,s);if(i<0||a>=uQ)return;const c=oe.carte,l=ra(n,0,r),f=c.rayon*l.s,d=e.globalAlpha;e.save(),cu(e,l.boite,f);const h=Gy(a)*l.alpha;h>0&&(e.globalAlpha=d*h*c.bord,e.strokeStyle=au,e.lineWidth=1,e.stroke(),e.globalAlpha=d,RX(e,n,0,l,Gy(a)));const p=Wm(t,Vn(o)),m=FE(i,p,{x:l.ax,y:l.ay},Hb);m.point>0&&(e.globalAlpha=d*m.point*l.alpha,e.strokeStyle=au,m7(e,l.ax,l.ay,Hb)),m.balle>0&&(e.globalAlpha=d*m.balle,Hm(e,m.x,m.y,m.r,{balle:t.balle,w:yv(t),contact:Cm(t.roulis),lisere:He,liseA:Math.min(1,m.r/p.r)})),e.restore(),e.globalAlpha=d}function OX(e,t,n,o,r=!1){const s=lQ(fM(t.sortie,r));if(s<=0)return;const i=ra(n,0,o);y7(e,i.ax,i.ay,s,e.globalAlpha*i.alpha,De.etoiles[0])}function y7(e,t,n,o,r,s){const i=sn.depart.carte.eclat;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=r*i.force;const a=i.halo*(.5+.5*o),c=e.createRadialGradient(t,n,0,t,n,a);c.addColorStop(0,`rgba(${s},${(.9*o).toFixed(3)})`),c.addColorStop(.25,`rgba(${s},${(.35*o).toFixed(3)})`),c.addColorStop(1,`rgba(${s},0)`),e.fillStyle=c,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill();const l=i.rais*o,f=1.6*o+.4;e.fillStyle=`rgba(${s},${(.85*o).toFixed(3)})`,e.beginPath(),e.moveTo(t-l,n),e.lineTo(t,n-f),e.lineTo(t+l,n),e.lineTo(t,n+f),e.closePath(),e.moveTo(t,n-l),e.lineTo(t+f,n),e.lineTo(t,n+l),e.lineTo(t-f,n),e.closePath(),e.fill(),e.restore()}let Wf=null;function UX(e,t,n,o=!1,r=()=>[]){o||t.verdict<0||Wf?.ch!==t&&(Wf={ch:t,texte:n(),tete:NX(e,r())})}function NX(e,t){return t.map((n,o)=>({plaque:n,points:TN(n.texte,o3(n.texte)),lettres:d7(e,n.texte),reglage:o===0?Ae.question:Ae.valider,slot:31+2*o}))}function QX(e){return Wf?.ch===e?Wf.tete:[]}function jX(){Wf=null}let Bh=null;function b7(e,t){const n=`${t.x}|${t.y}|${t.w}|${t.h}`;return(Bh?.ch!==e||Bh.cle!==n)&&(Bh={ch:e,cle:n,s:{trace:MQ(e,t),tete:QX(e)}}),Bh.s}function x7(e,t,n,o){e.beginPath();for(let r=0;r<=24;r++){const s=t(n+(o-n)*r/24);r?e.lineTo(s.x,s.y):e.moveTo(s.x,s.y)}}function l6(e,t,n,o){const r=gQ(o);g7(e,t,n,r.carte,!1,null,l=>l===t.ici?{part:r.trace,alpha:1,marques:r.marques,bord:0}:l>t.ici?{part:1,alpha:r.pile,marques:r.pile}:{part:0,alpha:0,marques:0});const s=_d(mM(t,n)).point,i=kQ(),a=i.length,c=e.globalAlpha;e.strokeStyle=au,e.lineWidth=1.6,e.lineCap="round",i.forEach((l,f)=>{const d=zy(l,o);d<=.01||(e.globalAlpha=c*oe.carte.bordPris*d,x7(e,s,Vy+f/a,Vy+(f+1)/a),e.stroke())}),e.globalAlpha=c}function v7(e,t,n){const o=e.globalAlpha;for(const r of t){const s=OE(r),i=r.plaque,a=i.texte,c=_E(r);if(e.font=a.police,e.textAlign="center",e.textBaseline="middle",e.fillStyle=i.couleur,s.texte.forEach((d,h)=>{const p=zy(d,n);if(p<=.01)return;const m=Math.max(c[h].x0,a.x-1e4),g=Math.min(c[h].x1,a.x+1e4);e.save(),e.beginPath(),e.rect(m,a.y-2*a.corps,g-m,4*a.corps),e.clip(),e.globalAlpha=o*p,e.fillText(a.texte,a.x,a.y),e.restore()}),i.trait<=0)continue;const l=_d(i.cadre).point,f=s.cadre.length;e.strokeStyle=i.bord,e.lineWidth=i.trait,e.lineCap="butt",s.cadre.forEach((d,h)=>{const p=zy(d,n);p<=.01||(e.globalAlpha=o*p,x7(e,l,h/f,(h+1)/f),e.stroke())})}e.globalAlpha=o}function GX(e,t,n,o,r,s,i,a){const c=mM(n,s),l=Jm(t.avance,t),f=b7(n,s);v7(e,f.tete,o);const d=UE(t,r,i,c,f,a),h=[];for(const x of d){const A=PQ(t,r,l,x.cible);if(!A)continue;const w=NE(x,o,A.x,A.y);"rond"in x.cible&&(w.alpha*=1-w.pris+w.pris*Math.pow(A.force,Ae.rond.pale)),h.push(w)}r3(e,h);const{x:p,y:m}=c.depart,g=xQ(o);g>0&&y7(e,p,m,g,e.globalAlpha,De.etoiles[0]);const y=yQ(o);if(y<=0||y>=1)return;const b=Wm(t,Vn(r)),M=bQ(y,b,c.depart,Hb);Hm(e,M.x,M.y,M.r,{balle:t.balle,w:yv(t),contact:Cm(t.roulis),lisere:He,liseA:Math.min(1,M.r/b.r)})}function zX(e,t,n,o,r,s,i){const a=b7(n,s);v7(e,a.tete,o);const c=UE(t,r,i,mM(n,s),a);r3(e,c.map(l=>NE(l,o,l.xe,l.ye,1/0)))}const VX=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},JX=8,WX=350,HX=.0015;function Ys(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function YX(e){const t=Ys("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Ys("div","tc-tete"),o=Ys("div","tc-textes"),r=Ys("p","tc-question",LE),s=Ys("p","tc-verdict");s.setAttribute("role","status");const i=Ys("p","tc-aide");o.append(r,s,i);const a=Ys("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Ys("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let l=null;c.addEventListener("click",()=>{l&&AE(l)}),a.addEventListener("click",()=>{l&&kE(l)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){l=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Lr(g),C=A?g.verdict*q:-1,E=Z(),k=SE(g,E),S=Math.round(k.k*100);d(n,`${S},${k.juste}`,()=>{n.style.setProperty("--tc-eclat",`${S}%`),n.style.setProperty("--tc-eclat-couleur",`var(--espace-${k.juste?"juste":"faux"})`)});const P=!w||e2(g,E),T=A?E?Math.max(0,1-C/_o.disperse):P?1:0:1;m(r,T);const B=oe.question,F=A?E?C>=B.verdictDe?1:0:VX((C-B.verdictDe)/B.verdictEn):0,I=zN(g);d(s,I,()=>{s.textContent=I}),m(s,F);const $=A?x:"";d(i,$,()=>{i.textContent=$}),m(i,F);const R=CE(g),U=A&&P&&!E;d(a,`${A},${R},${M},${U}`,()=>{h(a,M&&!A||U),a.disabled=!R});const O=A?g.choisi===g.ici:g.coche===g.ici,W=g.bascule<0&&g.glisse===0,j=wE(ra(g,g.ici,y)),Y=W?`${j.x-y.x},${j.y-y.y},${j.w}`:"part";d(c,`${O},${A},${w},${Y}`,()=>{c.setAttribute("aria-checked",String(O)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,W),W&&Object.assign(c.style,{left:`${j.x-y.x}px`,top:`${j.y-y.y}px`,width:`${j.w}px`,height:`${j.h}px`})})},mesurerQuestion(g){return cp(r,g)},mesurerPlaques(g){return[gw(r,g),gw(a,g)].filter(y=>y!==null)},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,ae(t),t.remove()}}}function XX(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},l=m=>{const g=Sa(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=l(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),xw(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,C]=l(y),E=r.z0*A.d/Math.max(r.d0,1);lp(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-C-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>JX&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){lp(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){xw(g,M/Sa(y).ecart);return}QN(g,(s.dernierY-m.clientY)/(Sa(y).h*oe.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const C=Math.max(1,performance.now()-g.t)/1e3;UN(y,(m.clientX-g.x)/Sa(b).ecart/C);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!ON(y,b,x,A))return;const w=performance.now();w-i<WX?(jN(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),NN(g,Math.exp(-m.deltaY*HX)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const M7=.05;function Dp(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of ES){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+M7;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function w7(e,t,n,o,r=M7,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=SS[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-bi/2)*o-r,c+(d.v-bi/2)*o-r,bi*o+2*r,bi*o+2*r)}}e.clip()}function KX(e,t,n,o,r){if(t.echelle<=.01)return;const s=i2(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>Oa){e.beginPath();for(const c of SS[n])c.h<=r||e.rect(t.x+(c.u-bi/2)*s-.1,t.y+(c.v-bi/2)*s-.1,bi*s+.2,bi*s+.2);e.clip()}e.fillStyle=He,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=H,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=H,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function A7(e,t,n,o,r,s,i,a=!1){const c=Jj(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=H,e.fill(),e.globalAlpha*=ut.lisereA,e.lineWidth=ut.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let p1=null;function ZX(e,t,n){const o=`${e.x}|${e.y}|${n}`;return p1?.cle!==o&&(p1={cle:o,ch:Hj(e,t)}),p1.ch}Bu(()=>{p1=null});let mn=null,Ko=null,bl=null,Yb=null,Y0=null;const Tr=(e,t)=>({x:0,y:0,w:e,h:t});function C7(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const eK=()=>C7().y;function k7(e,t){const{x:n,y:o}=C7();return{x:n,y:0,w:e,h:t+o}}const Ga=(e,t)=>{const n=eK();return{x:0,y:-n,w:e,h:t+n}};function L7(){const e=u.gcTube,t=!!e&&!!e.arret&&!!TM()&&!Z(),n=Od(u.gcEssais,u.gcT,Z());if(e&&n>=0)return{rogne:Mo(),rayonMax:1/0,zephyr:!1,lueur:1,reprise:pQ(n)};const o={rogne:Mo(),rayonMax:1/0,zephyr:!t,lueur:1};return u.gcT<Qj&&!Z()?{...o,balle:tK}:o}function tK(e,t,n,o,r){const s=u.gcT,i=o/Ds;A7(e,s,t,n,i,u.height,He);const a=Zy(s);if(!(a>=Df)){if(a<=Oa){r();return}e.save(),Dp(e,a,t,n,i),r(),e.restore()}}let Bn=null;function nK(){const e=D("cassureFond"),t=N.largeur,n=N.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!Bn||Bn.canvas!==e){const s=e.getContext("2d");if(!s)return null;Bn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(Bn.l!==t||Bn.h!==n||Bn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),Bn.l=t,Bn.h=n,Bn.dpr=o);const{ctx:r}=Bn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function E7(){Bn&&(Bn.canvas.width=0,Bn.canvas.height=0,Bn=null)}function oK(e,t){const n=u.gcTube,o=u.gcPhase,r=Z(),s=!r&&!!n&&n.eclat>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(fv(n.sortie,r).verre>0||s||n.sortie*q<LC)||o==="retour"&&s&&ts()<es.fermeture[1];if(!n||!i){E7();return}const a=nK();if(!a)return;if(a.translate(N.origine.x,N.origine.y),o==="effondrement"||o==="entree"){sK(a,e,t);return}if(o==="retour"){rK(a,n,e,t);return}const c=a.globalAlpha;a.globalAlpha=c*TQ(u.gcEssais,u.gcT,r),u.gcQuestion&&kX(a,n,u.gcQuestion,u.gcT,Tr(e,t),Mo()),Ny(a,n,Tr(e,t),L7());const l=Od(u.gcEssais,u.gcT,r),f=u.gcEssais?.cartes;l>=0&&f&&GX(a,n,f,l,Tr(e,t),Ga(e,t),Mo(),u.gcEssais?.avance??0);const d=TM(),h=RE(Ga(e,t),d);if(r||Wb(a,n,Tr(e,t),Mo(),h,"ciel"),S7(a,n,e,t,r),d&&qX(a,n,d,Tr(e,t),Ga(e,t),r),r||Wb(a,n,Tr(e,t),Mo(),h,"cadre"),!u.gcQuestion&&Jy(u.gcEssais)&&xX(a,n,Tr(e,t),Mo(),()=>{const p=D("tawCanvas");return Ko&&p?Ko.mesurerAnnonce(p):null}),!u.gcQuestion&&!Jy(u.gcEssais)&&u.gcEssais){const p=VE(u.gcEssais,u.gcT,r);vX(a,p.brise,`${u.gcEssais.depuis}|${p.texte}`,Mo(),()=>{const m=D("tawCanvas");return Ko&&m?Ko.mesurerEtiquette(m):null})}a.globalAlpha=c}Bu(E7);function S7(e,t,n,o,r){const s=u.gcChoix,i=pM(s,r);i<0||!s||zX(e,t,s,i,Tr(n,o),Ga(n,o),Mo())}function rK(e,t,n,o){const r=ts(),s=lc(Os(r),!1),i=s.r*sL(r);if(!(i>.5))return;const a=Tr(n,o),c=Vn(a),l=i/oM(),f=Mo(),d={x:c.cx+(f.x-s.x)/l,y:c.cy+(f.y-s.y)/l,w:f.w/l,h:f.h/l};e.save(),e.beginPath(),e.arc(s.x,s.y,i,0,Math.PI*2),e.clip(),e.translate(s.x,s.y),e.scale(l,l),e.translate(-c.cx,-c.cy),Wb(e,t,a,d,RE(Ga(n,o),TM())),S7(e,t,n,o,!1),e.restore()}function sK(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=Tr(t,n),i=e.globalAlpha;if(Z()){const T=lo(r).entree;if(T<=0)return;e.globalAlpha=i*T,Ny(e,o,s,L7()),e.globalAlpha=i;return}const a=qv(r);if(a<iK)return;const c=lc(r,!1),l=lc(Math.max(kr,r-mN),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=Vn(s),d=c.r/oM(),h=Mo(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const b=(T,B)=>[f.cx+(T-c.x)/d,f.cy+(B-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Ny(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:l.r/d*(1+aK),zephyr:!1,lueur:WE(r)}),e.restore();const C=h.x-l.x,E=h.x+h.w-l.x,k=h.y-l.y,S=h.y+h.h-l.y;Math.max(Math.hypot(C,k),Math.hypot(E,k),Math.hypot(C,S),Math.hypot(E,S))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const iK=.01,aK=.05;let x0={stick:"",bandeau:""};const u6=new WeakMap;function cK(e){const t=N.largeur,n=N.hauteur,o=`${t}|${n}|${N.origine.x}|${N.origine.y}`,r=u6.get(e);if(r&&r.cle===o)return r.t;const s=e.getBoundingClientRect(),i=D("lavisFond")?.getBoundingClientRect();let a=es.main;if(t>0&&n>0&&s.width>0&&s.height>0){const c=s.left+s.width/2-(i?.left??0),l=s.top+s.height/2-(i?.top??0);a=rL(Iv(c,l,t,n,js(Pe)))}return u6.set(e,{cle:o,t:a}),a}function lK(e,t,n){if(u.gcPhase!=="retour")return;const o=ts(),r=Z(),s=u.gcChoix;if(mn){const c=r&&s?Math.round(iL(o)*100)/100:0;c>0&&s?mn.poser(s,k7(t,n),c,!1):mn.cacher()}const i=`${Math.round(o*60)}`;i!==x0.bandeau&&(x0.bandeau=i,yL((c,l,f)=>V_(o,cK(f),r)));const a=(r?o>=es.main?1:0:W_(o)).toFixed(2);if(a!==x0.stick){x0.stick=a;const c=D("tawStick");c&&(c.style.opacity=a==="1.00"?"":a)}}function uK(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=Ga(t,n),s=u.gcChoix,i=Z();if(pK(),hK(Jy(u.gcEssais)?!u.gcQuestion&&!s?hX(o.age,i):0:null,VE(u.gcEssais,u.gcT,i)),!s){mn?.cacher();const f=Od(u.gcEssais,u.gcT,i),d=u.gcEssais?.cartes;return f>=0&&d&&l6(e,d,r,f),!0}const a=pM(s,i);if(a>=0)return mn?.cacher(),l6(e,s,r,a),!0;const c=RN(o,i);UX(e,s,fK,i,dK),g7(e,s,r,1,i,null,f=>FN(o,f,i)),OX(e,o,s,r,i);const l=D("tawCanvas");return l&&mK(l).poser(s,k7(t,n),c,m1()),!0}function fK(){const e=D("tawCanvas");return mn&&e?mn.mesurerQuestion(e):null}function dK(){const e=D("tawCanvas");return mn&&e?mn.mesurerPlaques(e):[]}function hK(e,t){if(!(!Ko&&(e??0)<=0&&t.alpha<=0)){if(!Ko){const n=D("tawStage");if(!n)return;Ko=pX(n)}Ko.annonce(e),Ko.etiquette(t.texte,t.alpha,t)}}function pK(){const e=u.gcQuestion,t=CX(),n=D("tawCanvas");if(!e||!n||!t.length&&!bl)return;if(!bl){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),bl={racine:l,boutons:new Map,ecrit:""}}const o=bl,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",gM(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),DM(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function mK(e){return mn||(mn=YX(D("tawStage")??e.parentElement??document.body),Yb=XX(e,()=>({ch:u.gcChoix,b:Ga(u.width,u.height),ouvert:m1()})),Y0=t=>{const n=u.gcChoix;if(!(!n||!m1())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")VN(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||JN(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",Y0,!0),mn.racine.addEventListener("click",t=>{m1()||(t.preventDefault(),t.stopPropagation())},!0),mn)}function m1(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&$N(u.gcTube)}function gK(){mn?.retirer(),mn=null,bl?.racine.remove(),bl=null,Ko?.retirer(),Ko=null,MX(),jX(),PX(),Yb?.(),Yb=null,Y0&&window.removeEventListener("keydown",Y0,!0),Y0=null}function yK(){gK(),x0={stick:"",bandeau:""}}Bu(yK);let v,g1=null;function No(e){return g1??e}function bK(e){v=e}let f6=!1,d6=!1;function xK(e,t){if(e===f6&&t===d6)return;f6=e,d6=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function Rp(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function vK(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;Rp(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;Rp(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function P7(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function T7(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);P7(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function D7(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);P7(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Xb(e,t){v.fillStyle=e;for(let n=0;n<4;n++)T7(t,n);v.fillStyle=Qd(e,.35);for(let n=0;n<4;n++)D7(t,n)}function MK(e,t,n){v.fillStyle=e,T7(t,n),v.fillStyle=Qd(e,.35),D7(t,n)}function R7(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function wK(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function Kb(e,t){if(e.muet)return;const n=gy(e),o=(.3+.7*J((e.life??0)/Math.max(1,e.fuse??1),0,1))*_l;v.save(),v.globalAlpha=o,v.strokeStyle=H,v.fillStyle=H,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*wK(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Fh(e){return e==="mote"?Ka:Oi}function AK(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-wm/2)}function B7(e,t,n,o,r,s=Am.lavis){mS(v,e,t,n,o,r,s)}function F7(e){const{couleur:t,alpha:n}=Yh(e*Zr.terniT,Tu);return{couleur:t,alpha:n,queue:Qd(t,Ei.encre),alphaQueue:n*Ei.opacite}}function CK(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=F7(e.terni);uX(v,e,t,n)}function kK(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=F7(e.terni);fX(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,B7(0,0,e.largeur,t,e.a*n),v.restore())}function Zb(e){const t=e.y??0;if(e.t==="bomb"){const o=Ud(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Nd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function LK(e){const t=e.gc,n=CM(e),o=u.gcT,r=e.x-t.x0,s=Ti(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Xa:No(tt):No(H),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&h6(a.poly,r,s);v.fill();for(let a=i?za:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||$7(Oj(l))!==a||(c||v.beginPath(),h6(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/za,v.fill())}v.globalAlpha=n,_l=n*CS(e),(e.t==="bomb"||e.t==="bombsq")&&_l>0&&Kb(e,Zb(e)),_l=1,v.globalAlpha=1}const za=8;function $7(e){return Math.max(0,Math.min(za,Math.round(e*za)))}function h6(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let _l=1,v0=1;function ex(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Xa:No(tt);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ye;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Xb(Ln(Fh("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Yh(e.terni,Ln(Oi),Qr),o=n?n.couleur:Ln(Fh("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Yh(e.terni,Ln(Oi),Qr),o=n?n.couleur:Ln(Fh("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?MK(o,s,e.branche):Xb(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:Ln(Fh("mote")),alpha:1}:Yh(e.terni,Ln(Ka)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=wm,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=No(tt);const n=WC(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=No(H);for(const{cote:n,rect:o}of qs(e,u.height)){const[r,s,i,a]=o,c=dS(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=No(H),v.strokeStyle=No(H),v.lineWidth=2;const n=Ud(e);v.beginPath(),v.arc(e.x,t,n,0,7),dp(e)?v.stroke():v.fill(),Kb(e,Zb(e));return}if(e.t==="bombsq"){v.fillStyle=No(H),v.strokeStyle=No(H),v.lineWidth=2;const n=Nd(e);Rp(e.x-n,t-n,n*2,n*2,3),dp(e)?v.stroke():v.fill(),Kb(e,Zb(e));return}if(e.t==="heart"){const n=e.rare?Ka:Tu,o=e.rare&&!Z()?iW(e.battu??0):1,r=(e.s??0)*AM*o;B7(e.x,t,r,n,1,Am.cueilli),e.rare&&(v.globalAlpha=.75*v0,v.strokeStyle=Qd(n,.35),v.lineWidth=.8,v.beginPath(),pS(v,e.x,t,r+pn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=No(H),v.strokeStyle=No(H),v.lineWidth=2,vK(e)}function EK(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function p6(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*EK(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const m6=new WeakMap;function SK(e){const t=on()*yn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*yn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=H;const i=t*LB+Uv()*yn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(m6.get(e)??0)+1;m6.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,p6(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,p6(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function g6(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=He,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=H,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=H,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function I7(e,t,n=1){g6(2,-5,e,t,n),g6(2,5,e,t,n)}function PK(){v.strokeStyle=He,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function y6(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=H,v.lineWidth=1,v.lineJoin="round",v.fillStyle=Pf(He,Ze.papier),Rp(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=UJ(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=He,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=s3(r),v.fillStyle=H,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(z0[0]).width,M=v.measureText(z0[1]).width,x=-wb(s,b,M,r)/2;for(const A of FJ(s,b,M,r))v.fillText(z0[A.i],x+A.x,.5);v.restore()}function s3(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function TK(){if(u.apercu)return;const{bulles:e}=u.peur,t=Z(),n=t?qJ(u2()):0;if(t?n===0:e.length===0)return;v.save(),v.font=s3(Ze.corps);const o=v.measureText(z0[0]).width,r=v.measureText(z0[1]).width;if(t){const s=wb(n,o,r,Ze.corps)+2*OJ,i=V9(u.birdX,u.birdY,s,u.width);y6(i.x,i.y,s,i.h,Ze.corps,n,0,1,1,i.tx,i.ty)}else{const s=wb(1,o,r,Ze.corps);for(const i of e){const a=_J(i,s,u.width,u.height);y6(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function b6(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=s3(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=He,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=H,v.fillText(e,0,.5),v.restore()}function DK(){if(!u.apercu){if(Z()){const e=WJ(V9(u.birdX,u.birdY,0,u.width).h);e&&b6(e.texte,e.x,e.y,Gt.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=JJ(e);b6(J9(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function RK(){const e=u.cueillette;if(!e||Z())return;const t=uW(e.age);t!==null&&ex({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ka:Tu,o=lW(e.age);for(const r of e.rare?aW(e.age):o?[o]:[])v.strokeStyle=Pf(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const Gc=[2,80,87],y1=[40,171,186],BK=[74,145,159],Hf=()=>Om(BK),tx=[1,99,111],x6=[24,102,113],_7=[15,109,122],FK=[171,211,235],$K=[3,79,88],Pn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,IK=18;function bn(e,t){const n=1/(Qs()||1),o=Math.min(255,(Gc[0]+(y1[0]-Gc[0])*e)*n),r=Math.min(255,(Gc[1]+(y1[1]-Gc[1])*e)*n),s=Math.min(255,(Gc[2]+(y1[2]-Gc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function i3(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function Mi(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?A$(l,r,s):[0,0],h=e*(1+t*(.5+.5*i3(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function Bp(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function wi(e,t=!0){const n=e.length,o=Bp(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=Bp(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function v6(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=J((.5+.5*i3(l-n*1.7,t*1.4))*o,0,1),d=Bp(e,a===0?i-1:a-1,a),h=Bp(e,a,c),p=e[a];v.strokeStyle=bn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let _g=null;function _K(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function qK(){if(u.bouOn){const e=u.bouPh,t=ne.r,n=ne.dur-u.bouT-(Z()?0:ne.ondeImplo),o=J(n/IK,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=ne.endWin){const x=u.bouT/ne.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(u.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,Pn(Hf(),0)),h.addColorStop(.66,Pn(Hf(),(.06*r).toFixed(3))),h.addColorStop(.88,Pn(tx,(.18*r).toFixed(3))),h.addColorStop(1,Pn(tx,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=Mi(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=bn(.06,.2*r),wi(y),wi(Mi(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=Mi(t*p,.3+a,e*.85+.6,m,g,f),M=Mi(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=bn(.22,.42*r),wi(b),wi(M,!1),v.fill("evenodd"),v6(b,e*.85,m,i,r,1.1),v6(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*i3(A,e*.7+x*.13),C=(.86+.04*Math.sin(e*.9+x))*t,E=C+(.1+.12*w)*t,k=.16*Math.sin(e*.6+x*1.7),S=J(w*i,0,1);v.strokeStyle=bn(S,(.1+.3*S)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*C,Math.sin(A)*C);const P=A+k,T=(C+E)/2;v.quadraticCurveTo(Math.cos(P)*T,Math.sin(P)*T,Math.cos(A+k*.4)*E,Math.sin(A+k*.4)*E),v.stroke()}_g??=_K();for(const x of _g){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=J((A-.76)/.4,0,1)*i;v.fillStyle=bn(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else _g=null;JK(),HK(),YK(),KK()}function OK(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!Z()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=Pn(Hf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,Pn(x6,0)),r.addColorStop(1,Pn(x6,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const UK={bleue:Ui,rouge:Pu};function NK(){if(!Z())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=Pf(Ln(UK[e.cote]),Number((dt.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function QK(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,ne.r*.8,u.birdX,u.birdY,ne.chaleurR);return e.addColorStop(0,Pn(y1,.95)),e.addColorStop(.25,Pn(Hf(),.8)),e.addColorStop(.6,Pn(tx,.35)),e.addColorStop(1,Pn(_7,0)),e}function jK(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function GK(e){const t=ne.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ye;return Math.abs(J(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function zK(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function VK(e){const t=e.bouFis;if(!t)return;const n=J((t.t+1)/ne.fisDur,0,1),o=e.w??ye,r=zK(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of qs(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=J(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=bn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function JK(){if(u.bouOnde<0||!u.bouOn||Z())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=ne.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<ne.ondeImplo){const a=u.bouOnde/ne.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(wi(Mi(f,.08,s*.9,s*.3)),v.strokeStyle=bn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,Pn(FK,(.85*d).toFixed(3))),h.addColorStop(.5,Pn(Hf(),(.45*d).toFixed(3))),h.addColorStop(1,Pn(_7,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-ne.ondeImplo)/ne.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;wi(Mi(l,.1,s*.9,s*.3)),v.fillStyle=bn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=bn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);wi(Mi(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=bn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function WK(e,t){if(e===0){R7(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function HK(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?J(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),WK(e.forme,e.s),v.globalAlpha=t,v.fillStyle=H,v.fill(),v.fillStyle=bn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function YK(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=J(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=bn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=tt):(v.globalAlpha=1,v.fillStyle=bn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function XK(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?Pn($K,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function KK(){if(u.bouPop<0)return;const e=u.bouPop/nk,t=1-(1-e)*(1-e)*(1-e),n=ne.r+(u.bouPopR*1.05-ne.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=bn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),wi(Mi(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=bn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function ZK(){const{braise:e}=u;if(!e)return;v.save();const t=Ln(Oi);v.fillStyle=t;const n=e.noir?[]:Rv(e,Qr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!Z()?Dk(e.trem,Qr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=BS(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{FS(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}Xb(t,e.s),v.restore()}function eZ(){const{relic:e}=u;if(!e)return;v.save();const t=Ln(Ka);if(!u.injecting){v.fillStyle=t;for(const r of Rv(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!Z()?Dk(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=AK(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=wm,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function tZ(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=Ln(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=Ln(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function nZ(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function oZ(){if(u.shards.length){v.save();for(const e of u.shards){let t=J(e.s/6,.25,1);if(e.a!==void 0&&(t*=J(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of nZ(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?Gv(e.col):H,v.fill(),v.restore()}}v.restore()}}function rZ(){if(u.pulses.length){v.save(),v.strokeStyle=H,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/pC;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function sZ(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=J(J(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let qg=!1;function iZ(){v.globalAlpha=1;for(const e of XV(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>KC(i.glycine??0,i.life/i.maxLife*C9(i)*ZC(Pm,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function aZ(){const e=u.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=x_(u.gcT);if(t<=.01)return;const n=zi(vr(),yr()),o=Ge.lisere.largeur;for(let r=za;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||Ps(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?$7(CM(a)):za)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&dp(a))!==s)){for(const l of bj(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Ge.lisere.force*t*r/za,v.lineWidth=s?wM+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function q7(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=H,v.strokeStyle=H,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(cZ()||uZ()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!qg){qg=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),q7(e),v.restore(),qg=!1;return}const n=WO();if(u.dlBoule>0||n>0){vZ(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const x=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/x)%2===1}const r=u.rebuildT>0?1-u.rebuildT/fC:1;if(u.rebuildT>0){v.save(),v.fillStyle=H;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+x*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(A)*w,u.birdY+Math.sin(A)*w),v.rotate(A+r*3),R7(0,0,C),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=Ec();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=Z(),a=u.gcPhase==="montee"?O7(u.gcT,i):0,c=u.gcPhase==="montee"?a3(u.gcT,i):0,l=u.gcPremier,f=u.gcT-Ue.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?x=>(l.noirZephyr.get(x)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(x,A)=>(l.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>Oa||d;g&&(v.save(),Dp(v,a,0,0,1,h));const y=ZJ(s.rot,i);y?(v.beginPath(),y$(s.queue).forEach((x,A)=>{const[w,C]=y(x);A?v.lineTo(w,C):v.moveTo(w,C)}),v.closePath()):Tm(v,s.queue),o?v.stroke():v.fill();const b=u.gcPhase==="montee"&&i?Hk(u.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=Id,v.strokeStyle=zi(vr(),yr()),v.stroke(),v.globalAlpha=x,v.strokeStyle=H,v.lineWidth=1.5}g&&v.restore();const M=c>Oa||p;if(M){v.save();const x=u.gcPhase==="montee"?zl(u.gcT):0;w7(v,c,LM(x),i2(x),void 0,m)}if(u.stunTimer>0)v.strokeStyle=H,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=u.cueillette!==null&&fW(u.cueillette.age),A=u.gcPhase==="montee",w=A?zl(u.gcT):U9(i);if(x)PK();else if(w>.01){const C=A?c3(lc(u.gcT,i),u.birdX,u.birdY,1,w):BJ(...hp(u.lookX,u.lookY),i),E=y?(k,S)=>{const[P,T]=y([k,S],Zn.yeux);return[P-k,T-S]}:void 0;vd(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:Ze.yeux),C,E)}else{const[C,E]=hp(u.lookX,u.lookY);I7(C,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function O7(e,t){return e<wc?Zy(Math.max(0,e-Ue.relais),t):Zy(e,t)}function a3(e,t){return e<wc?Bw(Math.max(0,e-Ue.relais),t):Bw(e,t)}function cZ(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=Z(),t={x:u.birdX,y:u.birdY},n=Ym(e),o=o2(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&Og(o,0,o.alpha*(1-o.roule)),o.roule>0&&Og(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=zi(vr(),yr());A7(v,r,o.x,o.y,o.echelle,u.height,s);const i=EM(r)>.01;return Og(o,o.roule,o.alpha,O7(r,!1),i),i&&lZ(o,t,n),!0}function lZ(e,t,n){const o=u.gcT,r=zl(o),s=Ec(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=LM(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=ZX(t,n,gN()),p=Kj(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=a3(o,!1);m>=Df||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>KX(v,g,y,r,m)),v.restore())}function uZ(){if(u.gcPhase!=="retour")return!1;const e=ts(),t=Z(),n=G_(e,t);if(n<=0)return!0;const o={x:u.width/3,y:u.height*.5},r=Os(e);if(!t&&r>=kr){const i=o2(r,o,Ym(!1));return i&&dZ(i,r,n),!0}const s=e<es.main?o:{x:u.birdX,y:u.birdY};return hZ(s.x,s.y,n,t?0:fZ(e,s.x,s.y)),!0}function fZ(e,t,n){const o=N.largeur,r=N.hauteur;if(!(o>0)||!(r>0))return 0;const s=N.origine,i=Iv(t+s.x,n+s.y,o,r,js(Pe));return z_(e,rL(i))}function dZ(e,t,n){const o=Ec(),r=1-e.roule;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(o.rot*r),v.scale(1+(o.sx-1)*r,1+(o.sy-1)*r),v.scale(e.echelle,e.echelle),Dv(v,e.roule,Ds,o.queue),v.fillStyle=H,v.fill(),v.lineWidth=Id/e.echelle,v.strokeStyle=zi(vr(),yr()),v.stroke();const s=1-lo(t).entree;if(s>.01){const i=zl(t);v.globalAlpha=n*s;const a=c3({x:e.sx,y:e.sy},e.x,e.y,e.regard,i);vd(v,Math.max(o.ouv,Math.min(1,i*3)),i,a)}v.restore()}function hZ(e,t,n,o){const r=Ec();v.save(),v.globalAlpha=n,v.translate(e,t),v.rotate(r.rot),v.scale(r.sx,r.sy),Tm(v,r.queue),v.fillStyle=H,v.fill(),o>.002&&(v.globalAlpha=n*o,v.lineWidth=Id,v.strokeStyle=zi(vr(),yr()),v.stroke(),v.globalAlpha=n);const[s,i]=hp(u.lookX,u.lookY);I7(s,i,r.ouv),v.restore()}function Og(e,t,n,o=0,r=!1){if(o>=Df)return;const s=Ec(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>Oa;a&&(v.save(),Dp(v,o)),v.fillStyle=H,Dv(v,t,Ds,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=Id/e.echelle,v.strokeStyle=zi(vr(),yr()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:lo(u.gcT).entree,l=zl(u.gcT),f=e.croise?0:a3(u.gcT,!1);c<1&&!r&&f<Df&&(v.globalAlpha=n*(1-c),f>Oa&&(v.save(),w7(v,f,LM(l),i2(l))),vd(v,Math.max(s.ouv,Math.min(1,l*3)),l,c3({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>Oa&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&Dp(v,o,e.x,e.y,e.echelle),Hm(v,e.x,e.y,Ds*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:zi(vr(),yr()),liseA:e.lisere}),v.restore())}function c3(e,t,n,o,r){const[s,i]=hp(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return N9(s,i,a/l*o,c/l*o,r)}function $h(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const pZ=[-2.05,-1.35,-.7,-.05,.6,1.25],mZ=[-1.75,-.85,.25],gZ=10,yZ=8,bZ=60;function xZ(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=H,v.lineCap="round",v.lineWidth=1,pZ.forEach((s,i)=>{if((Math.floor(o/yZ)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,mZ.forEach((s,i)=>{const a=bZ,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=He,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function vZ(e,t){const n=ie.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=nI(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+($h(p*1.3)-.5)*2.4*h,g=u.birdY-c+($h(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/gZ),b=$h(y)*Math.PI*2,M=.55+.45*$h(y+71),x=[u.lookX+(Math.cos(b)*M-u.lookX)*h,u.lookY+(Math.sin(b)*M-u.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),C=d*(1-.18*A);if(oI(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,C),v.rotate(l),v.fillStyle=H,Dv(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),vd(v,1-o,h,x),v.restore()}v.restore(),xZ(m,g,h),a>0&&iX(v,u.birdX,u.birdY,n*(1+.1*A),u.dlRot,a)}function v2(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),oK(e,t),uK(v,e,t)){_4();return}OK(e,t),XK(),NK(),TK();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),aZ();const o=QK();for(const r of u.obs){if(r.dead||Ps(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){LK(r);continue}r.gc&&(v0=CM(r),_l=v0*CS(r),v.globalAlpha=v0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=wv(r),c=Av(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}ex(r);const i=r.bouChaud??0;if(i>0||o&&jK(r)&&GK(r)){const a=v.globalAlpha;i>0?(g1=bn(i,1),v.globalAlpha=a*i):(g1=o,v.globalAlpha=a*u.bouFond),ex(r),g1=null,v.globalAlpha=a}r.bouFis&&VK(r),s&&v.restore(),r.gc&&(v0=1,_l=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=J(r.life/nt.eclatVie,0,1),v.fillStyle=H,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&SK(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=Ln(Ui),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),xK(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),tZ(),ZK(),eZ(),gY(v),oZ(),rZ(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=J(r.life/42,0,1),v.fillStyle=r.col||UB,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",iZ();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Xa:r.pouvoir===void 0?p$(i):Ln(TS(r.pouvoir));const a=r.bulle?zV(r):1,c=r.life/r.maxLife*a*ZC(r.a??Pm,i);if(r.bulle){const l=YV(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,KC(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}sZ(u.slowMotes,Ln(Ui)),eX(v),CK(),RK(),DK(),uz(v,e,t),q7(n),kK(),qK(),_4(),xz(v,e,t),Mz(),KY(),jv(v,yr()),wz(v),lK(v,e,t)}const M6=24,w6=8;function MZ(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Re+M6,c=n-Re-M6;for(let l=t*.2;l<=t*.4;l+=w6)for(let f=a;f<=c;f+=w6){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,wZ(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function wZ(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of qs({...e,x:t},r))a=Math.min(a,AZ(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-Re,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/Li*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Re}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Re}function AZ(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Re}let ua=null,A6=null;function U7(){if(ua)return ua;const e=L("tawCanvas");return ua=ov(e,(t,n)=>{u.width=t,u.height=n,u.birdX=J(u.birdX,Re,t-Re),u.birdY=J(u.birdY,gn+Re,n-gn-Re)}),bK(ua.ctx),u.width=ua.width,u.height=ua.height,ua}const N7=MB(()=>Q7());function CZ(){const e=lC(),t=e?performance.now():0;v2(),e?.("vol",performance.now()-t)}function Io(){return A6??=oa({step:N7.pas,draw:CZ}),A6}const C6=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function Q7(){if(!u.apercu)return XA();const e=C6.map(n=>u[n]),t=XA();return C6.forEach((n,o)=>{u[n]=e[o]}),t}const kZ=40;function LZ(e){d3({garderTenue:!0},!0),M2(),u.apercu=!0,e&&EZ(e(u.width,u.height)),Io().start()}function EZ({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+kZ)/t),v2()}function SZ(e){if(!u.apercu)return;const t=MZ(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function PZ({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,H7(),(ki.actif||u3!==null)&&(yd(u,null),UP()),(!e||!i7())&&r7(),f3(),qm())}function l3(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function j7(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",Io().stop(),x2(),D("tawPauseOverlay")?.classList.add("on"),l3(!0))}function G7(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),l3(!1),Io().start())}function nx(){u.injecting||u.apercu||(u.phase==="play"?j7():u.phase==="paused"&&G7())}function hle(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",Io().stop(),x2(),!0)}function ple(){u.phase==="paused"&&(u.phase="play",Io().start())}function mle(){return u.phase!=="paused"||(u.phase="play",Q7(),v2(),u.phase!=="play")?!1:u.injecting?(Io().start(),!1):(u.phase="paused",!0)}function gle(e){N7.regler(e)}let u3=null;function yle(e){u3=e}function TZ(){u.apercu||zv()&&(u.slowActive=!0,u.slowTimer=lv,AJ())}let b1=0;const DZ=["left","top","width","height"];function z7(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function V7(e){for(const t of DZ)e.style.removeProperty(t)}function Fp(){b1&&window.clearTimeout(b1),b1=0;const e=L("tawStage");e.classList.remove("part","revient"),V7(e)}function RZ(){Fp();const e=L("tawStage"),t=()=>{Fp(),e.classList.remove("show"),M2()};if(!z7(e))return t();e.classList.add("part");const n=nv(e);if(!(n>1))return t();b1=window.setTimeout(t,n)}let x1=0;function X0(){x1&&window.clearTimeout(x1),x1=0;const e=L("tawResult");e.classList.remove("part"),V7(e)}function BZ(){X0();const e=L("tawResult"),t=e.classList.contains("show")&&z7(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=nv(e);return n>1?(x1=window.setTimeout(X0,n),!0):(X0(),!1)}const J7="distance",W7="duree",k6={libre:"Vol terminé",jour:"Vol du jour"};function FZ(){u.phase="over",u.live=!1,Io().stop(),HM(),c2(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(L("tawScoreFinal").textContent=`Score ${e}`,ki.actif){const n=ki.finir(e);mr("#tawResult .g-over-title").textContent=k6.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${ki.resultat().meilleur}`)}else{const n=z2("zephyr",e);z2(J7,u.progress);const o=Math.floor(u.dureePas/uo);z2(W7,o),Ct.noterVol({duree:o,score:e,distance:u.progress}),mr("#tawResult .g-over-title").textContent=k6.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${F0("zephyr")}`)}RZ(),X0(),L("tawResult").classList.add("show")}function M2(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function f3(){D("tawStick")?.classList.add("on")}function $Z(){Io().stop(),$u(),HM(),c2(),tv(null),K.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,x2(),Fp(),X0(),L("tawStage").classList.remove("show"),L("tawResult").classList.remove("show"),M2()}function H7(){const e=ki.commencer();tv(e??u3),K.jour(e!==null),pB()}function IZ(){tv(null)}function d3({garderTenue:e=!1}={},t=!1){const n=BZ();Fp();const o=L("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=U7();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),$u(),HM(),c2(),t?IZ():H7(),n$(),hJ(),gq(),KP(),UP(),u.phase="play",u.live=!0,(!e||!i7())&&r7(),Gr("tawScore",0),Gr("tawSouffle",0),kd(!1),Vi(),bL(),f3(),D("tawPauseOverlay")?.classList.remove("on"),l3(!1)}function Y7(){Io().start()}function X7(e={}){d3(e),Y7()}function _Z(){const e=L("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function qZ(){lY(),v2()}function OZ(){Io().stop(),u.phase="suspended"}function UZ(e,t=0,n=0,o=e){xY(),D("tiScoreSlot")?.classList.remove("on"),KP();const r=o?iC(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,Vi(),u.relicTimer=hC,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,Sm(),YH(u.birdX,u.birdY,t);const i=Math.round(dC*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),L("tawStage").classList.add("show"),L("tawResult").classList.remove("show"),f3(),Io().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,Io().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,kd(!1)),!o){d0(0),Gr("tawScore",Math.floor(u.score)),Vi(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");d0(r),m&&pt.suivre(m);const g=t>0?Math.max(200,t-LW):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);Gr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(pt.setValue(w),d0(w),m&&pt.suivre(m),x<1){requestAnimationFrame(b);return}Gr("tawScore",p),pt.setValue(0),d0(0),pt.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let L6=!1;function NZ(){if(L6)return;L6=!0,U7(),uL({onDeath:FZ,onRelicCaptured:dY,onStake:(t,n,o)=>{M2(),pt.start(t,n),requestAnimationFrame(()=>pt.toEl("tiScoreSlot")),n>1?pt.porterFerveur(WP(t,n)):pt.setMult(o)}}),IY({togglePause:nx,activateSlow:TZ,fireTirage:EY}),L("tawAgainBtn").addEventListener("click",()=>X7());const e=L("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),nx()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),G7())}),rv(()=>{u.phase==="play"&&j7()}),qm()}function QZ(e){u.gaugesHeld=e}const Yt={install:NZ,start:X7,preparer:d3,envol:Y7,placeDeDepart:_Z,apercu:LZ,choisirDepart:SZ,finApercu:PZ,stop:$Z,suspend:OZ,togglePause:nx,resumeFromInjection:UZ,arreterSpectateur:$u,holdGauges:QZ,nameInfo:SY,hideName:qZ,features:fL};function Nn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function ox(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function jZ(e,t,n){return n?!!(Nn(e)===n||t.some(o=>Nn(o)===n)||n.length>=4&&(ox(n,Nn(e))<=2||t.some(o=>{const r=Nn(o);return r.length>=4&&ox(n,r)<=2}))):!1}function GZ(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function K7(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const zZ=5,VZ=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function ia(e){return Math.max(1,Math.min(zZ,e|0))}function JZ(e,t){e&&(t!=null&&(e.textContent=String(t)),Ya(e,"juice-pop"))}function WZ(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function h3(e){return e?.querySelector(":scope > .juice-combo")??null}function Jd(e,t,n=!1){if(!e)return;let o=h3(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=ia(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Ya(o,"bump"),n&&Ya(o,"shake")}function Z7(e,t){h3(e)?.classList.toggle("warn",t)}function Sc(e){const t=h3(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function HZ(e){if(K.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Pc(e){const t=e.combo??0,n=ia(t);if(e.scoreEl&&e.scoreValue!=null&&JZ(e.scoreEl,e.scoreValue),e.host&&Jd(e.host,t,e.perfect??!1),K.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&WZ(o,r,s);const i=VZ.find(a=>a.at===t);i&&HZ(i.label)}let Ug=null;function eT(){return Ug??=ev(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Ug=null,e}),Ug}const YZ=`[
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
]`,XZ=`{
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
}`,KZ=`{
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
`,Rr=JSON.parse(YZ),ZZ=JSON.parse(XZ),eee=JSON.parse(KZ);function tT(e){return ZZ[e]??null}function tee(e){return eee[e]??null}function M0(e){return e!==""&&e!=="—"}function nee(e){return M0(e)?e.split(" et "):[]}const E6={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function oee(e,t){return E6[e.kind]===E6[t.kind]}function S6(e,t){return Nn(e.title)===t||e.accepted.some(n=>Nn(n)===t)}function ree(e,t,n){return jZ(e.title,e.accepted,t)?S6(e,t)?!0:!n.some(o=>o!==e&&S6(o,t)):!1}function Tc(e,t){L(e).addEventListener("click",()=>{K.active||t()})}const $p=new Set;function nT(e){return $p.add(e),()=>$p.delete(e)}function ble(e){for(const t of $p)e?t.figer():t.rendre()}function xle(){for(const e of[...$p])e.ecouler()}function Wd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}K.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return nT({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const Ng=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],see=["1","2","3","4","5","6","7","8","9","0"],iee=["W","X","C","V","B","N","'","-"],p3="⌫",P6="123",aee="ABC";function cee(e,t){return t===p3?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function zc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===p3&&n.setAttribute("aria-label","Effacer"),n}function Ih(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function oT(e,t){const n=Ih(Ng[0].map(c=>zc(c))),o=zc(P6,"large");e.append(n,Ih(Ng[1].map(c=>zc(c))),Ih([...iee.map(c=>zc(c)),zc(p3,"large")]),Ih([o,zc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?see:Ng[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?aee:P6};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=cee(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(bd),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const lee="(orientation: landscape) and (max-height: 500px)",zr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},rT=42,uee=24,ql=e=>Math.min(1,Math.max(0,e)),rx=e=>e*e*(3-2*e),sT=e=>1-(1-e)**3;function Da(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function iT(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function aT(){return matchMedia(lee).matches}function fee(e,t,n,o=zr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return ql((e-t*s)/r)}function dee(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,rT-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function cT(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function lT(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function m3(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function hee(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function uT(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/zr.duree):Math.max(n,t-c/zr.retour)},i=oa({step(){return s(1e3/uo),t!==n},draw:r}),a=c=>{n=c,iT()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){aT()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*zr.retour):0,pas(c){s(c),r()}}}function pee(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Da(e,s,1)*t,y:Da(e,s,2)*n,rayon:n*.5+Da(e,s,4)*n*.45,retard:Da(e,s,3)*.32}))}function mee(e,t){const{style:n}=e.el;if(t<=0){fT(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-rx(ql((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(zr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),m3(n);return}n.filter=`blur(${(rx(ql(t*1.7))*zr.flou).toFixed(2)}px)`,lT(n,cT(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*sT(ql((t-o.retard)/.62))}))))}function fT(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),m3(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function dT(e,t){let n=[];return uT({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=dee(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:pee(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>mee(r,fee(o,s,n.length)))},rendre(){for(const o of n)fT(o),o.eau.remove();n=[]}})}function gee(e,t,n=uee){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+Da(f,d,7)*.4)*a,p=r+(f+.3+Da(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function yee(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function bee(e,t){let n=null,o=[];return uT({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=gee(r,yee(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,rT-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+Da(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-zr.ecart);n.style.opacity=(1-rx(ql((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(zr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),lT(n.style,cT(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*sT(ql((r-i.d*zr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),m3(n.style),delete n.dataset.eau),n=null,o=[]}})}const Ip=new WeakMap;function hT(e){const t=Ip.get(e);t!==void 0&&clearTimeout(t),Ip.delete(e)}function pT(e){hT(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function w2(e,t=!1){hT(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!aT()||iT()){e.classList.remove("part"),ae(e);return}e.classList.add("part"),Ip.set(e,setTimeout(()=>{Ip.delete(e),e.classList.remove("part"),ae(e)},zr.listePart))}const xee={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function vee(e,t,n,o=Math.random){const r=xee,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const b=c(g,y,l);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-l.h-r.marge;b+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,b,l.w,l.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,l.w,l.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const _h=2e4,mT=45e3,T6=4e3,D6=.45,Mee=2400,wee=2600,Aee=3800,Cee=2e3,kee=2400,Lee=[0,.2,.4,.55,.7];let A2=!1,ha=[],Mr=null,K0=0,xs=0,ao=!1,Z0=0,as=0,ef=3,_p=0,or=!1,Ur=0,qp=!0,g3=0,Ke=!1,Ai=[],Op=0,ri=0,sx=[],C2=[],Yf=0,si=[];const Up=new Set,dc=dT(()=>L("stage"),()=>si.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function Eee(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function See(){const e=Ke?Lee[Math.min(4,Math.max(0,K.level-1))]:Math.min(1,g3/8);return{cap:D6-(D6-.2)*e,start:T6+(8e3-T6)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function Pee(){if(Ke){const t=Rr.filter(n=>n.tier===K.level);return R1("pixele",t.length?t:Rr,n=>n.title)}ha.length||(ha=tn(Rr.map((t,n)=>n)));let e=ha.pop();return Mr&&Rr[e].title===Mr.title&&ha.length&&(ha.unshift(e),e=ha.pop()),Rr[e]}function Tee(e){const t=L("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=vee(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const Dee=/[a-z0-9\u00c0-\u024f]/i;function gT(e){return Dee.test(e)}function Ree(e){const t=[...e].map(gT),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=tn(n.filter(i=>!o(i)));return r.concat(s)}function Bee(e,t){return t>0&&e>=t?1:0}function Fee(e){sx=[...e].map(n=>({ch:n,letter:gT(n)})),C2=Ree(e),Yf=0;const t=L("amask");t.style.setProperty("--mask-n",String(sx.length)),t.classList.remove("rate")}function ix(){const e=new Set(C2.slice(0,Yf)),t=L("amask");ae(t),sx.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function $ee(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),Up.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);Up.add(a)})}function yT(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function y3(){for(const e of Up)clearInterval(e);Up.clear()}function Iee(e){const t=document.createElement("span");t.className="flag";const n=tee(e);return n?(t.innerHTML=n,t):(eT().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function _ee(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=tT(e.val)??"";else if(e.kind==="pays")t.append(...nee(e.val).map(Iee),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?K7(n):n}return t}function tf(){Mr=Pee();const e=Mr;cancelAnimationFrame(xs),ao=!0,L("result").textContent="",L("result").className="result";const t=L("answer");t.value="",t.disabled=!1,L("go").disabled=!1,L("go").textContent="Valider",hc(),dc.oublier(),t.focus(),Fee(e.title),ix();const n=GZ(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(M0),r=[];n.forEach((y,b)=>{const M=n.length>1?Mee*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:wee}),M0(e.year)&&r.push({kind:"year",val:e.year,at:Aee}),M0(e.studio)&&r.push({kind:"studio",val:e.studio,at:Cee}),tT(e.title)&&r.push({kind:"motif",val:e.title,at:kee}),M0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=_h-6e3,a=tn(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),y3();const c=L("stage");ae(c),si=[{kind:"categorie",val:K7(e.kind),at:0},...a].map(y=>{const b=_ee(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),Tee(si);const f=See(),d=Ke?0:Math.floor(C2.length*f.cap);let h=!1;K0=performance.now();let p=0,m=K0;const g=y=>{if(ri){m=y,xs=requestAnimationFrame(g);return}const b=y-K0,M=Math.min(1,b/_h),x=dc.enCours();x||(p+=y-m),m=y;let A=0;Ke?A=bT(y):L("timebar").style.width=`${100-M*100}%`;const w=L("score").parentElement;if(Z7(w,ao&&(Ke?A:M)>.82&&as>=2),!x)if(b>=_h-f.finalWin){if(!h){h=!0;for(const k of si)k.shown=!0,k.gone=!1,k.el.classList.add("in"),k.kind==="year"&&yT(k.el,k.val)}}else for(const k of si)!k.shown&&p>=k.at&&(k.shown=!0,k.el.classList.add("in"),k.hideAt=p+Eee(k.kind)*f.flashMul,k.kind==="year"&&$ee(k.el,k.val)),k.shown&&!k.gone&&p>=k.hideAt&&(k.gone=!0,k.el.classList.remove("in"));const C=p-f.start,E=Ke?Bee(si.filter(k=>k.shown).length,si.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(_h-f.start))));if(E>Yf&&(Yf=E,ix()),Ke?A>=1:M>=1){lu(!1);return}ao&&(xs=requestAnimationFrame(g))};xs=requestAnimationFrame(g)}function bT(e){const t=Math.min(1,(e-Op)/mT);return L("timebar").style.width=`${100-t*100}%`,K.showTime(1-t),t}function xT(e){!ri&&bT(e)>=1||(xs=requestAnimationFrame(xT))}function R6(){if(Ur=0,Ke&&K.ecoule){or=!0,L("go").disabled=!0,lx();return}tf()}function lu(e){if(!Mr)return;const t=Mr;ao=!1,cancelAnimationFrame(xs);const n=e&&dc.enCours();hc(e);const o=e?0:dc.retourRestant();K.signaler(e?"manche-gagnee":"manche-ratee",e?null:L("answer")),e&&(Ct.reconnaitre("pixele",t.title),Ct.mesurer("pixele",Math.round(performance.now()-K0)));const r=L("score").parentElement;Z7(r,!1);let s=!1;const i=L("answer");i.disabled=!0,e&&(i.value=""),L("go").disabled=e||Ke,e||(L("go").textContent="Suivant"),y3();for(const a of n?[]:si)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&yT(a.el,a.val);if(Yf=C2.length,ix(),L("amask").classList.toggle("rate",!e),Ke||(L("timebar").style.width="0%"),e){as++;const c=100*(Ke?1:ia(as));Z0+=c,g3++,as>_p&&(_p=as),Pc({scoreEl:L("score"),scoreValue:Z0,gain:c,host:r,combo:as,perfect:!0}),L("result").className="result bad",ae(L("result")),Ke&&(Ai.push(!0),cx(),ks(Ai)&&(or=!0,L("go").disabled=!0,lx())),or||(Ur=setTimeout(R6,o+Kl))}else as=0,Sc(r),ef--,Ns("aLives",ef,Ke?Ut:3),L("result").className="result bad",ae(L("result")),Ke?(Ai.push(!1),cx(),s=ks(Ai)||K.ecoule,s||(Ur=setTimeout(R6,o+Rs))):s=ef<=0;L("score").textContent=String(Z0),L("streak").textContent=String(as),Ke&&!or&&!s&&(xs=requestAnimationFrame(xT)),s&&(or=!0,L("go").disabled=!0,Ur=setTimeout(()=>{Ur=0,lx()},o+Rs))}function ax(e){if(!ao||!Mr)return;const t=Nn(e);if(t){if(ree(Mr,t,Rr)){lu(!0);return}lu(!1)}}let Bi=[],Vo=-1;function hc(e=!1){w2(L("sug")),Bi=[],Vo=-1,e||dc.fermer()}function vT(){const e=L("sug");ae(e),Bi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Vo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function qee(){const e=Nn(L("answer").value),t=Mr;if(!ao||!t||e.length<1){hc();return}if(Bi=Rr.filter(n=>oee(n,t)&&Nn(n.title).includes(e)).slice(0,6),!Bi.length){hc();return}Vo=-1,vT(),pT(L("sug")),dc.ouvrir()}function B6(e){const t=Bi[e];t&&(L("answer").value=t.title,hc(!0),ax(t.title))}function cx(){const e=D("aRemain");if(!e)return;if(!Ke){e.style.display="none";return}const t=vc(Ai);e.textContent=Mc(t),e.style.display="",K.showDiamonds(t)}function lx(){or=!0,ao=!1,cancelAnimationFrame(xs),L("go").disabled=!0,L("answer").disabled=!0;const e=Ke&&!K.ecoule&&Su(Ai);kc("aOver",e);const t=L("aOverSub");ae(t),Ke?(K.report(e),L("aOverScore").textContent=`${Ai.filter(Boolean).length} / ${na}`,t.style.display="none"):(L("aOverScore").textContent=`Score ${Z0}`,t.style.display="",t.append(`Série max ${_p}`)),Ke||L("aPlay").classList.add("aend"),L("aOver").classList.add("show")}function MT(){Ur&&clearTimeout(Ur),Ur=0}function wT(){MT(),Ke=K.active,Ai=[],Z0=0,as=0,g3=0,ef=Ke?Ut:3,_p=0,or=!1,L("score").textContent="0",L("streak").textContent="0",Jd(L("score").parentElement,0),Ns("aLives",ef,Ke?Ut:3),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend"),L("go").disabled=!1,L("answer").disabled=!1,ha=[],ao=!1,L("result").textContent="",L("result").className="result",cx()}function ux(){A2=!0,wT(),qp=!1,L("aIntro").classList.remove("show"),L("aPlay").style.display="",Op=performance.now(),tf()}function Oee(){A2=!0,qp=!0,wT(),L("aPlay").style.display="none",L("aIntro").classList.add("show")}function Uee(){MT(),A2=!1,ao=!1,cancelAnimationFrame(xs),y3(),hc(),w2(L("sug"),!0),dc.oublier(),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend")}let F6=!1;function Nee(){if(F6)return;F6=!0;const e=L("answer");e.addEventListener("input",qee),oT(L("aClavier"),e),L("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&B6(Number(n.dataset.i))}),L("go").addEventListener("click",()=>{or||qp||Ur||(ao?e.value.trim()?ax(e.value):lu(!1):tf())}),L("aGoBtn").addEventListener("click",ux),Tc("aOverAgain",ux),Cr(t=>{if(!A2)return!1;if(Ur)return t.key==="Enter";if(or)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(qp)return!1;const n=L("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Vo+=t.key==="ArrowDown"?1:-1,Vo<0&&(Vo=Bi.length-1),Vo>=Bi.length&&(Vo=0),e.value=Bi[Vo].title,vT(),!0):t.key==="Escape"?(hc(),!0):t.key!=="Enter"?!1:n&&Vo>=0?(t.preventDefault(),B6(Vo),!0):ao?(e.value.trim()?ax(e.value):tf(),!0):(tf(),!0)},{section:"game",allowWhileTyping:!0})}function Qee(){or||!ao||!Mr||lu(!1)}function jee(){or||!ao||!Mr||lu(!0)}nT({figer(){Ke&&!ri&&(ri=performance.now())},rendre(){if(!ri)return;const e=performance.now()-ri;ri=0,K0+=e,Op+=e},ecouler(){if(!Ke)return;ri=0,Op=performance.now()-mT-1}});const Gee={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:Oee,stop:Uee,begin:ux,passer:Qee,reussir:jee},Hd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],zee=Hd.length,b3=3,AT=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],fx=AT.length,Vee=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],$6={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},Jee=4e4;let w0=0,Ra=1,Np=b3,Ca=0,mt=!1,Ci=[],dr=2,fi=2,Va=[],Fs=[],rr=0,gt="idle",CT=0;const Qp=new Set;function x3(e,t){const n=setTimeout(()=>{Qp.delete(n),e()},t);Qp.add(n)}function Iu(){for(const e of Qp)clearTimeout(e);Qp.clear()}const k2=Wd({fillId:"mtimeFill",duration:Jee,onExpire:()=>{!mt||gt==="over"||px(!1)}}),kT=e=>AT[Math.min(e,fx)-1];function Wee(e){const t=kT(e)[2];return e<=fx?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-fx)))}const I6=e=>25*e;function Hee(e){const t=K.level,n=Vee[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function Yee(e){return pd([...Array(Hd.length).keys()]).slice(0,e)}const Qg=e=>`var(${Hd[e].jeton})`;function dx(){const e=L("mhud");ae(e);const t=vc(Ci);if(mt){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Mc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Ns("mLives",Np,mt?Ut:b3),mt&&K.showDiamonds(t)}function Xee(){const e=L("mgrid");ae(e),e.style.gridTemplateColumns=`repeat(${fi},1fr)`,e.style.width=$6[fi]??$6[4];for(let t=0;t<dr;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{gt==="recall"&&(rr=t,Xi())}),e.appendChild(n)}}function Xi(){Array.from(L("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),gt==="observe"){t.style.backgroundColor=Qg(Va[n]);return}if(gt==="reveal"){t.style.backgroundColor=Qg(Va[n]),Fs[n]===Va[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=Fs[n];t.style.backgroundColor=r>=0?Qg(r):"transparent",gt==="recall"&&n===rr&&t.classList.add("m-cur")})}function Kee(){const e=L("mswatches");ae(e),Hd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>ST(n)),e.appendChild(o)})}function LT(e){for(const t of co("#mswatches button"))t.disabled=e}function hx(){Iu();const e=mt?Hee(Math.min(Ci.length,2)):kT(Ra);dr=Math.min(e[0],zee),fi=e[1],Va=Yee(dr),Fs=new Array(dr).fill(-1),rr=0,gt="idle",Xee(),dx(),Xi(),L("mrecall").classList.add("hidden"),L("mresult").classList.remove("show"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner")),x3(ET,950)}function ET(){if(L("mstartBtn").classList.add("hidden"),gt="observe",CT=performance.now(),Xi(),ae(L("mbanner")),mt){const e=L("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}x3(L2,Wee(Ra))}function _6(){gt==="observe"&&(L("mstartBtn").classList.add("hidden"),L2())}function L2(){gt="recall",Fs=new Array(dr).fill(-1),rr=0,L("mrecall").classList.remove("hidden"),L("mvalidBtn").disabled=!1,LT(!1),ae(L("mbanner")),Xi()}function ST(e){gt==="recall"&&(Fs[rr]=e,rr=Math.min(dr-1,rr+1),Xi())}function jp(){if(gt!=="recall")return;gt="reveal",L("mvalidBtn").disabled=!0,LT(!0);let e=0;for(let r=0;r<dr;r++)Fs[r]===Va[r]&&e++;Xi();const t=e===dr;t&&Ct.mesurer("memoire",Math.round(performance.now()-CT));const n=Va.findIndex((r,s)=>Fs[s]!==r);K.signaler(t?"manche-gagnee":"manche-ratee",t?null:L("mgrid").children[n]??null);const o=L("mhud");if(t){w0++;const r=I6(Ra)*e*(mt?1:ia(w0));Ca+=r,L("mtotal").textContent=String(Ca),Pc({scoreEl:L("mtotal"),scoreValue:Ca,gain:r,host:o,combo:w0,perfect:!0})}else w0=0,Ca+=I6(Ra)*e,L("mtotal").textContent=String(Ca),Sc(o),Np--,dx();if(mt&&(Ci.push(t),dx()),!t){const r=L("mbanner");ae(r);const s=document.createElement("b");s.textContent=`${e}/${dr}`,r.append(s," cases")}mt&&ks(Ci)&&k2.pause(),x3(()=>{if(mt){if(ks(Ci)){px(Su(Ci));return}Ra++,hx();return}if(Np<=0){px(!1);return}t&&Ra++,hx()},t?Kl:Rs)}function px(e){Iu(),k2.stop(),gt="over",mt||(L("mrecall").classList.add("hidden"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner"))),kc("mresult",e),mt?(K.report(e),L("mgain").textContent=`${Ci.filter(Boolean).length} / ${na}`):L("mgain").textContent=`Total ${Ca} points`,L("mroundName").textContent="",mt||L("mPlay").classList.add("mend"),L("mresult").classList.add("show")}function PT(){Iu(),mt=K.active,Ci=[],Ra=mt?5:1,Np=mt?Ut:b3,Ca=0,w0=0,Jd(L("mhud"),0),L("mtotal").textContent="0",L("mPlay").classList.remove("mend"),L("mPlay").classList.toggle("mdefi",mt),L("mresult").classList.remove("show"),Kee(),L("mswatches").classList.remove("hidden"),hx(),k2.start(mt)}function Zee(){L("mPlay").style.display="none",L("mTotalWrap").style.display="none",L("mIntro").classList.add("show")}function ete(){Iu(),k2.stop(),gt="idle",L("mrecall").classList.add("hidden");const e=L("mswatches");e.classList.add("hidden"),ae(e),L("mresult").classList.remove("show"),L("mPlay").classList.remove("mend")}function TT(){L("mIntro").classList.remove("show"),L("mPlay").style.display="",PT()}let q6=!1;function tte(){q6||(q6=!0,L("mstartBtn").addEventListener("click",()=>{mt?_6():ET()}),L("mvalidBtn").addEventListener("click",jp),Tc("mnextBtn",PT),L("mGoBtn").addEventListener("click",TT),Cr(e=>{if(mt&&gt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),_6(),!0;if(gt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(dr/fi);let o=Math.floor(rr/fi),r=rr%fi;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(fi-1,r+1));const s=o*fi+r;return s<dr&&(rr=s),Xi(),!0}if(t==="Enter")return e.preventDefault(),jp(),!0;if(t==="Backspace")return e.preventDefault(),Fs[rr]=-1,Xi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Hd.length&&(e.preventDefault(),ST(n-1)),!0}return!1},{section:"memoire"}))}function nte(){!mt||gt==="over"||gt==="reveal"||(Iu(),L("mstartBtn").classList.add("hidden"),gt!=="recall"&&L2(),jp())}function ote(){!mt||gt==="over"||gt==="reveal"||(Iu(),L("mstartBtn").classList.add("hidden"),gt!=="recall"&&L2(),Fs=[...Va],jp())}const rte={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:Zee,stop:ete,begin:TT,passer:nte,reussir:ote};let jg=null;function DT(){return jg??=ev(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw jg=null,e}),jg}function ste(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const ite=1.5,ate=1.04;function cte(e){const[t,n,o,r]=e,s=v3(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function v3(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*ite,Math.max(t,n)*ate)}const lte=.1,ute=.1,O6=new WeakMap;function RT(e){let t=O6.get(e);return t||(t=fte(e.d),O6.set(e,t)),t}function fte(e){const t=dte(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*lte),r=U6(o.map(c=>c.boite)),s=mte(r),i=v3(r)*ute,a=t.filter(c=>o.includes(c)||gte(c.boite,s)||yte(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:U6(a.map(c=>c.boite))}}function dte(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:pte(f),aire:hte(f)})}return t}function hte(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function pte(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function U6(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function mte(e){const[t,n,o,r]=e,s=v3(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function gte(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function yte(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const BT=["contour","drapeau","capitale"],FT=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),bte=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function xte(e){return BT.filter(t=>!(t==="capitale"&&FT.has(e.fr))&&!(t==="drapeau"&&bte.has(e.fr)))}function vte(){const e=new URLSearchParams(location.search).get("forme");return BT.find(t=>t===e)??null}function Mte(e,t=_e){const n=xte(e),o=vte();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function wte(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return FT.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const N6=2,Ate=4;function Cte(e,t,n){const o=Nn(e);if(!o)return null;const r=t.find(c=>Nn(c.fr)===o);if(r)return r;if(o.length<Ate)return null;const s=c=>ox(o,Nn(c.fr));if(n&&s(n)<=N6)return n;let i=null,a=N6+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const M3=[1e3,750,500,300,150],kte=45e3,Q6="http://www.w3.org/2000/svg";let A0=0,xn=null,ws=0,Mn=!1,uu=0,nf=0,w3=[],j6=null,fu=3,Ba=0,Fo=!1,$e=!1,pc=[],Yr=!1,$T=0,Eo=[],Gp=new Map,IT={},mx=0;const zp=new Set;function Vp(e,t){const n=setTimeout(()=>{zp.delete(n),e()},t);zp.add(n)}function _T(){for(const e of zp)clearTimeout(e);zp.clear()}const A3=Wd({fillId:"ctimeFill",duration:kte,onExpire:()=>Lte()});function Lte(){!$e||Fo||!xn||(Mn=!0,Fo=!0,L("canswer").disabled=!0,L("cgo").disabled=!0,Ki(),C3(xn.fr,!0,!0),Sc(mr("#carte .g-hud")),Vp(()=>{Yr||S2()},Rs))}function gx(){return mr("#carte .g-hud")}function E2(){L("cHudTotal").textContent=String(uu),L("ctotal").textContent=String(uu),Ns("cLives",fu,$e?Ut:3)}function qT(){const e=D("cRemain");if(!e)return;if(!$e){e.style.display="none",e.textContent="";return}const t=vc(pc);e.textContent=Mc(t),e.style.display="block",K.showDiamonds(t)}function Ete(e){return Cte(e,Eo,xn)}function C3(e,t,n=!1){const o=L("cmask");ae(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let ps=[],Jo=-1,OT=null;const Yd=bee(()=>L("cshape").querySelector("svg"),()=>OT),Xd=dT(()=>L("cshape"),()=>Array.from(L("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Ki(e=!1){w2(L("csug")),ps=[],Jo=-1,!e&&(Yd.fermer(),Xd.fermer())}function UT(){const e=L("csug");ae(e),ps.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Jo&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function Ste(){const e=Nn(L("canswer").value);if(!$e||Mn||e.length<1){Ki();return}if(ps=Eo.filter(t=>Nn(t.fr).includes(e)).slice(0,6),!ps.length){Ki();return}Jo=-1,UT(),pT(L("csug")),Yd.ouvrir(),Xd.ouvrir()}function r0(e){if(!$e||Mn)return;const t=Ete(e);t&&k3(t===xn)}function k3(e){Ki(e),Mn=!0;const t=L("canswer");t.disabled=!0,e&&(t.value=""),L("cgo").disabled=!0,e?Wp(!0,M3[ws]):(fu--,E2(),Wp(!1,0))}function Pte(){const e=Gp.get(K.level)??[];return R1("carte",e.length?e:Eo,t=>t.fr)}function NT(){const e=L("cstages");ae(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=ws&&(r.className="on"),e.appendChild(r)}const t=L("chint");ae(t);const n=document.createElement("b");n.textContent=String(M3[ws]),t.append(n," pts en jeu")}function Tte(e){const t=w3[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),L("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function G6(e){const t=L("cchoices");ae(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>Ite(n,o)),t.appendChild(o)}}function Dte(){if(!xn)return;const e=xn;if($e){const o=Gp.get(e.tier)??[];let r=tn(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=tn(Eo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}G6(tn([e,...r]));return}const t=Ba<=6?4:Ba<=9?5:6;let n;if(Ba<=3)n=tn((Gp.get(e.tier)??[]).filter(o=>o!==e));else{let o=tn(Eo.filter(r=>r!==e&&r.cont===e.cont));if(Ba>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(tn(Eo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(tn(Eo.filter(o=>o!==e&&!n.includes(o))))),G6(tn([e,...n.slice(0,t-1)]))}function Rte(e){const t=RT(e),[n,o,r,s]=t.vb;OT=t.vb;let i;if($e)i=cte(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=L("cshape");ae(a);const c=document.createElementNS(Q6,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(Q6,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function Bte(e){const t=L("cshape");ae(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(IT[e.fr]??"")}`,t.appendChild(n)}function Fte(e){const t=L("cshape");ae(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function $te(e,t){Yd.oublier(),Xd.oublier(),t==="drapeau"?Bte(e):t==="capitale"?Fte(e):Rte(e)}function QT(){const e=L("cmoreBtn").parentElement;e&&(e.style.visibility=nf<w3.length?"":"hidden")}function Jp(){if(Mn=!1,ws=0,nf=0,Ba++,$e)xn=Pte();else do xn=KB(Eo);while(Eo.length>1&&xn.fr===j6);const e=xn;j6=e.fr;const t=Mte(e);if(w3=wte(e,t),$te(e,t),$T=performance.now(),ae(L("cclues")),NT(),$e){C3(e.fr,!1),Ki(),ae(L("cchoices"));const o=L("canswer");o.value="",o.disabled=!1,L("cgo").disabled=!1,Vp(()=>{!Yr&&$e&&!Mn&&o.focus()},60)}else Dte();L("cresult").classList.remove("show");const n=L("cmoreBtn").parentElement;n&&(n.style.display=""),QT(),L("cnextBtn").textContent="Suivant",E2()}function jT(){if(!(ws>=4)){for(ws++,NT();nf<ws;)Tte(nf),nf++;QT()}}function Ite(e,t){if(!Mn){if(e===xn){Mn=!0,t.classList.add("right");for(const n of Array.from(L("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Wp(!0,M3[ws]);return}t.classList.add("wrong"),t.disabled=!0,fu--,E2(),fu<=0||ws>=4?(Mn=!0,Wp(!1,0)):jT()}}function Wp(e,t){if(!xn)return;const n=xn,o=e?0:Math.max(Yd.retourRestant(),Xd.retourRestant());if(K.signaler(e?"manche-gagnee":"manche-ratee"),e&&(Ct.reconnaitre("carte",n.fr),Ct.mesurer("carte",Math.round(performance.now()-$T))),!$e&&!e){const i=L("cmoreBtn").parentElement;i&&(i.style.display="none")}if($e&&C3(n.fr,!0,!e),!e&&!$e)for(const i of Array.from(L("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?$e||(A0++,r=t*ia(A0)):A0=0,uu+=r,E2(),e?Pc({scoreEl:L("cHudTotal"),scoreValue:uu,gain:r,host:gx(),combo:$e?0:A0,perfect:!0}):Sc(gx()),$e){pc.push(e),qT(),Fo=ks(pc),Vp(()=>{Yr||(Fo?S2():Jp())},o+(e?Kl:Rs));return}if(e){Vp(()=>{Yr||Jp()},o+Kl);return}L("cverdict").textContent="raté",L("canswerName").textContent=n.fr,L("canswerName").classList.add(fN);const s=L("cgain");ae(s),s.className="pts",fu<=0&&(Fo=!0,L("cnextBtn").textContent="Voir le score"),L("cresult").classList.add("show")}function S2(){A3.stop(),_T(),$e||L("cresult").classList.remove("show");const e=$e&&!K.ecoule&&Su(pc);kc("cOver",e),$e?(K.report(e),L("cOverScore").textContent=`${pc.filter(Boolean).length} / ${na}`,ae(L("cOverSub"))):(L("cOverScore").textContent=`Total ${uu} points`,L("cOverSub").textContent=`${Ba} pays affrontés`),L("cOver").classList.add("show")}function yx(){$e=K.active,pc=[],Yr=!1,fu=$e?Ut:3,uu=0,Ba=0,Fo=!1,A0=0,L("cOver").classList.remove("show"),L("cPlay").classList.toggle("cdefi",$e),L("cTotalWrap").style.display=$e?"none":"",Ki();const e=L("canswer");e.value="",e.disabled=!1,L("cgo").disabled=!1,ae(L("cmask")),qT(),Jd(gx(),0),Jp(),A3.start($e)}function GT(){return Promise.all([DT(),eT()]).then(([e,t])=>{Eo.length||(Eo=e,Gp=ste(e),IT=t)})}function zT(){if(L("cIntro").classList.remove("show"),L("cPlay").style.display="",L("cTotalWrap").style.display="",Eo.length){yx();return}const e=++mx;$e=K.active,pc=[],xn=null,Fo=!1,Yr=!1,Mn=!0,GT().then(()=>{e===mx&&!Yr&&!Fo&&yx()},()=>{})}function _te(){L("cPlay").style.display="none",L("cTotalWrap").style.display="none",L("cIntro").classList.add("show")}function qte(){Mn=!0,Yr=!0,mx++,Ki(),w2(L("csug"),!0),Yd.oublier(),Xd.oublier(),A3.stop(),_T(),L("cOver").classList.remove("show"),L("cresult").classList.remove("show")}let z6=!1;function Ote(){if(z6)return;z6=!0;const e=L("canswer");e.addEventListener("input",Ste),oT(L("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=L("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Jo+=t.key==="ArrowDown"?1:-1,Jo<0&&(Jo=ps.length-1),Jo>=ps.length&&(Jo=0),e.value=ps[Jo].fr,UT();return}if(t.key==="Escape"){Ki(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!$e||Yr||Mn))){if(o&&Jo>=0){const r=ps[Jo];e.value=r.fr,r0(r.fr);return}r0(e.value)}},!0),L("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=ps[Number(n.dataset.i)];o&&(e.value=o.fr,r0(o.fr))}),L("cgo").addEventListener("click",()=>{$e&&r0(e.value)}),L("cmoreBtn").addEventListener("click",()=>{Mn||jT()}),L("cnextBtn").addEventListener("click",()=>{Fo?S2():Jp()}),Tc("cOverAgain",yx),L("cGoBtn").addEventListener("click",zT),Cr(t=>t.key!=="Enter"?!1:L("cOver").classList.contains("show")?(t.preventDefault(),L("cOverAgain").click(),!0):!$e||Yr||Mn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),r0(e.value),!0),{section:"carte",allowWhileTyping:!0})}function Ute(){if(!(!$e||Fo)){if(!xn){Fo=!0,S2();return}Mn||k3(!1)}}function Nte(){!$e||Fo||!xn||Mn||k3(!0)}const Qte={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:_te,stop:qte,begin:zT,passer:Ute,reussir:Nte},of=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],VT=e=>`var(${e.jeton})`,JT=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];JT.map(e=>e.tries);const WT=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],jte=75e3;let C0=0,Hp=0,Yp=0,qt=3,Zi=5,Ja=6,bx=!1,Xp=[],sr=[],oo=[],zn=!1,du=0,P2=!1,Un=0,Kp=3,$s=!1,_t=!1,Wa=!1;const V6=e=>_e()*e|0,T2=Wd({fillId:"ktimeFill",duration:jte,onExpire:()=>{!_t||$s||(zn=!0,Wa=!1,$s=!0,Sc(mr("#code .g-hud")),L3(),S3())}});function L3(){const e=D("kRemain");if(!e)return;if(!_t){e.style.display="none",e.textContent="";return}const t=vc($s?[Wa]:[],1);e.textContent=Mc(t),e.style.display="",K.showDiamonds(t)}function xx(){L("kHudTotal").textContent=String(du),L("ktotal").textContent=String(du);const e=D("kHudTotalWrap"),t=D("kLives");if(_t){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Ns("kLives",Kp,3)}function Gte(){if(bx)return Array.from({length:qt},()=>V6(Zi));const e=Array.from({length:Zi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=V6(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,qt)}function zte(e){let t=0;const n=new Array(of.length).fill(0),o=new Array(of.length).fill(0);for(let s=0;s<qt;s++)e[s]===Xp[s]?t++:(n[Xp[s]]++,o[e[s]]++);let r=0;for(let s=0;s<of.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function Xf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=of[e];n.style.backgroundColor=VT(o),n.setAttribute("aria-label",o.name)}return n}function Vte(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<qt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function Jte(){return qt<=3?38:qt===4?36:qt===5?34:30}function Wte(){return qt<=4?10:9}function J6(e){for(let t=0;t<qt;t++){const n=oo[t],o=n!=null?Xf(n):Xf(-1,"slot");t===Un&&o.classList.add("sel"),o.addEventListener("click",()=>{zn||(Un=t,Kd())}),e.appendChild(o)}}function Kd(){const e=L("kboard");ae(e),_t?(e.style.setProperty("--kpeg",`${Jte()}px`),e.style.setProperty("--kgap",`${Wte()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=L("kPlayArea");t.style.setProperty("--k-rangs",String(Ja)),t.style.setProperty("--k-long",String(qt)),t.style.setProperty("--k-couleurs",String(Zi));for(let o=0;o<Ja;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<sr.length){const a=sr[o];r.classList.add("done");for(const c of a.g)i.appendChild(Xf(c));r.appendChild(i),r.appendChild(Vte(a.fb.ex,a.fb.co))}else if(o===sr.length&&!zn)r.classList.add("active"),J6(i),r.appendChild(i);else{for(let a=0;a<qt;a++)i.appendChild(Xf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=L("kcur");if(ae(n),!zn&&sr.length<Ja){const o=document.createElement("div");o.className="k-pegs",J6(o),n.appendChild(o)}L("kokBtn").disabled=zn||oo.includes(null)||oo.length!==qt}function Hte(){const e=L("kpalette");ae(e);for(let t=0;t<Zi;t++){const n=of[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=VT(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>HT(t)),e.appendChild(o)}}function W6(){for(let e=0;e<qt;e++)if(oo[e]==null)return e;return-1}function HT(e){if(zn||e>=Zi||((Un<0||Un>=qt)&&(Un=W6()),Un<0))return;oo[Un]=e;const t=W6();t>=0&&(Un=t),Kd()}function H6(){if(!zn){if(oo[Un]!=null)oo[Un]=null;else for(let e=Un-1;e>=0;e--)if(oo[e]!=null){oo[e]=null,Un=e;break}Kd()}}function Y6(){if(zn||oo.includes(null))return;const e=oo.map(o=>o),t=zte(e);sr.push({g:e,fb:t});const n=t.ex===qt;oo=new Array(qt).fill(null),Un=0,(n||sr.length>=Ja)&&E3(n),Kd()}function YT(){const e=_t?JT[Math.min(4,Math.max(0,K.level-1))]:WT[Hp];qt=e.len,Zi=e.colors,Ja=e.tries,bx=e.repeats,!_t&&Yp>0&&(Ja=Math.max(7,Ja-Yp)),Xp=Gte(),sr=[],oo=new Array(qt).fill(null),Un=0,zn=!1,L("kresult").classList.remove("show"),L("kplay").style.display="",L("knextBtn").textContent="Suivant";const t=L("kbanner");if(ae(t),!_t){const n=document.createElement("b");n.textContent=String(qt);const o=document.createElement("b");o.textContent=String(Zi),t.append(n," cases · ",o,bx?" couleurs · répétitions":" couleurs · sans répétition")}Hte(),Kd(),T2.start(_t)}function E3(e){T2.stop(),zn=!0,K.signaler(e?"manche-gagnee":"manche-ratee",null,Ut),e&&Ct.mesurer("code",sr.length),_t||(L("kplay").style.display="none");let t=e?Math.max(100,1e3-(sr.length-1)*120):0;e?(C0++,t*=_t?1:ia(C0)):C0=0,du+=t,xx();const n=mr("#code .g-hud");if(e?Pc({scoreEl:L("kHudTotal"),scoreValue:du,gain:t,host:n,combo:_t?0:C0,perfect:!0}):Sc(n),_t){Wa=e,$s=!0,L3(),S3();return}L("kverdict").textContent=e?`résolu en ${sr.length} essai${sr.length>1?"s":""}`:"perdu";const o=L("kcodeReveal");ae(o);for(const s of Xp)o.appendChild(Xf(s));const r=L("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(Kp--,xx()),e&&(Hp<WT.length-1?Hp++:Yp++),Kp<=0&&($s=!0,L("knextBtn").textContent="Voir le score"),L("kresult").classList.add("show")}function S3(){T2.stop(),_t||L("kresult").classList.remove("show"),kc("kOver",Wa),_t?(K.report(Wa),L("kOverScore").textContent=`${Wa?1:0} / 1`,L("kOverSub").textContent=""):(L("kOverScore").textContent=`Total ${du} points`,L("kOverSub").textContent=""),L("kOver").classList.add("show")}function XT(){_t=K.active,Wa=!1,Hp=0,Yp=0,du=0,Kp=3,$s=!1,P2=!0,C0=0,L("kPlayArea").classList.toggle("kdefi",_t),L("kOver").classList.remove("show"),Jd(mr("#code .g-hud"),0),L3(),xx(),YT()}function KT(){L("kIntro").classList.remove("show"),L("kPlayArea").style.display="",XT(),L("kTotalWrap").style.display=_t?"none":""}function Yte(){P2=!1;const e=L("kPlayArea");e.style.display="none",L("kTotalWrap").style.display="none",L("kIntro").classList.add("show")}function Xte(){P2=!1,zn=!0,T2.stop(),L("kOver").classList.remove("show"),L("kresult").classList.remove("show")}let X6=!1;function Kte(){X6||(X6=!0,L("keraseBtn").addEventListener("click",H6),L("kokBtn").addEventListener("click",Y6),L("knextBtn").addEventListener("click",()=>{$s?S3():YT()}),Tc("kOverAgain",XT),L("kGoBtn").addEventListener("click",KT),Cr(e=>!P2||zn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Zi?(HT(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),H6(),!0):e.key==="Enter"?(Y6(),!0):!1,{section:"code"}))}function Zte(){!_t||zn||$s||E3(!1)}function ene(){!_t||zn||$s||E3(!0)}const tne={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:Yte,stop:Xte,begin:KT,passer:Zte,reussir:ene},nne=["+","−","×","÷"],one=3,Gg=["calcul","voles","symboles"],P3=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],rne=P3.length;function D2(e){return P3[ZT(e)-1]}function ZT(e){return Math.min(rne,Math.max(1,Math.floor(e)||1))}function sne(e,t="calcul"){const n=D2(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function ine(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const eD=Math.max(...P3.map(e=>String(ine(e)).length));function Xs(e,t){return jo(Math.min(e,t),Math.max(e,t))}function vx(e,t){const n=D2(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Xs(o,n.addMax-o),s=Xs(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Xs(Math.min(2*o,n.addMax),n.addMax),s=Xs(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Xs(n.tableMin,n.tableMax),s=Xs(n.multMin,n.multMax);return jo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Xs(n.tableMin,n.tableMax),s=Xs(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function tD(){let e=[];return()=>(e.length===0&&(e=tn(nne)),e.pop())}function ane(e){return`${e.a} ${e.op} ${e.b}`}const cne=400,lne=200;function nD(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const zg=e=>String(e).split("").map(Number);function une(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(nD(l,t,f)===d&&++o>1)return o}return o}function K6(e,t){const n=t.map((o,r)=>[e,r]);return tn(n).slice(0,Math.max(1,t.length-1))}function Z6(e,t){const n=[zg(e.a),zg(e.b),zg(e.answer)],o=[K6(0,n[0]),K6(1,n[1])],r=tn([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),une(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function fne(e,t){const n=D2(e).trous;for(let o=0;o<cne;o++){const r=o<lne?n:jo(1,n),s=Z6(vx(e,t),r);if(s)return s}for(;;){const o=Z6(vx(e,t),1);if(o)return o}}function dne(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const oD=["rond","triangle","carre","etoile"],e8=["+","−","×"],t8=999,hne=400;function n8(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=nD(n,o,t[e.symboles[r+1]])}),n}function pne(e,t,n){const o=Array.from({length:e},()=>jo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][jo(0,2)]];for(let b=1;b<e;b++){const M=jo(0,b-1),x=e8[jo(0,2)],A=jo(0,1)?[b,M]:[M,b],w=n8({symboles:A,ops:[x]},o);if(!(w>=1)||w>t8)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const l=c.filter(b=>b.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[jo(0,f.length-1)],p=e8.filter(b=>!a(d,h,b)),m=p[jo(0,p.length-1)],g={symboles:jo(0,1)?[d,h]:[h,d],ops:[m]},y=n8(g,o);return!(y>=0)||y>t8?null:{valeurs:o,formes:tn(oD).slice(0,e),indices:i,question:g,reponse:y}}function mne(e){const t=D2(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,oD.length);r>=2;r--)for(let s=0;s<hne;s++){const i=pne(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const gne={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function yne(e){const t=o=>o.symboles.map((r,s)=>gne[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function bne(e,t,n){switch(e){case"calcul":{const o=vx(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=fne(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=mne(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function xne(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function T3(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function vne(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function Mne(e){switch(e.epreuve){case"calcul":return ane(e.calcul);case"voles":return dne(e.voles);case"symboles":return yne(e.symboles)}}const wne=" ";function Vr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function Kf(e,t,n=!1){const o=Vr(e||wne,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function rD(e,t,n){const o=n?Kf(e.reponse,n,!0):Kf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(sD)),o}const sD=eD,s0="http://www.w3.org/2000/svg";function iD(e){const t=document.createElementNS(s0,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(s0,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(s0,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(s0,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(s0,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function aD(e){const t=Vr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function Ane(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=aD(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(Kf(String(a),n));else{const f=t[l];r.append(Kf(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(Vr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Vr(" = ","co-op"))}),r}function o8(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(iD(e.formes[o]));const s=t.ops[r];s&&n.append(Vr(s,"co-op"))}),n}function Cne(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(o8(o,a),Vr("=","co-op"),Vr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(rD(e,t,n)),r.append(o8(o,o.question),Vr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(iD(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function kne(e,t,n,o){switch(ae(e),t.epreuve){case"calcul":{const r=t.calcul,s=aD(`${r.a}${r.b}`.length+6+sD);s.append(String(r.a),Vr(` ${r.op} `,"co-op"),String(r.b),Vr(" = ","co-op"),rD(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(Ane(t.voles,n,o));return;case"symboles":e.appendChild(Cne(t,n,o))}}function Lne(e,t,n){if(ae(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(Kf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const Ene=120,r8=700,Sne=75e3;let k0=0,Xt=!1,mc=1,R2=0,Zf=3,zt=!1,gc=[],Mx=0,it=null,wr=!1,B2=null,wx=0,cD=tD(),Nr="",Ax=0,D3=0;const Zp=new Set;function F2(e,t){const n=setTimeout(()=>{Zp.delete(n),e()},t);return Zp.add(n),n}function Zd(){for(const e of Zp)clearTimeout(e);Zp.clear(),Fi=null,L0=null}const $2=Wd({duration:Sne,onExpire:()=>{Xt&&eh(!1)}});function ed(){return L("co_frame")}function lD(){ed().classList.remove("on")}function R3(){if(!it)return;const e=ed();kne(e,it,Nr,B2),e.setAttribute("aria-label",Mne(it)),e.classList.add("on")}function uD(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function fD(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Fi=null,L0=null,dD=0,hD=0,B3=0;function pD(e,t=e){zt||(fD(e,!1,t>0?e/t:1),Fi&&clearTimeout(Fi),dD=t,hD=Date.now()+e,Fi=F2(()=>{Xt&&eh(!1)},e))}function Pne(){Fi&&(clearTimeout(Fi),B3=Math.max(0,hD-Date.now())),Fi=null}const Tne=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function Dne(){L("co_pad").classList.remove("hidden"),L("co_entry").classList.remove("hidden");const e=L("co_keys");ae(e);for(const t of Tne){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Cx(t)),e.appendChild(n)}em("")}function em(e){Nr=e,Lne(L("co_entry"),Xt?it:null,e),it&&ed().classList.contains("on")&&R3()}function Cx(e){if(!(!Xt||wr||!it)){if(D3=performance.now(),e==="⏎"){T3(it,Nr)&&F3();return}if(e==="⌫")em(Nr.slice(0,-1));else if(Nr.length<xne(it,eD))em(Nr+e);else return;Rne()}}function Rne(){if(L0&&clearTimeout(L0),L0=null,!it||!T3(it,Nr)){!Fi&&!zt&&Xt&&!wr&&pD(Math.max(B3,1),dD);return}Pne(),fD(r8,!0),L0=F2(F3,r8)}function F3(){!Xt||wr||!it||eh(vne(it,Nr))}function $3(e){L("co_ask").textContent=e}function Bne(){const e=D("co_remain");if(!e)return;if(!zt){e.style.display="none";return}const t=vc(gc);e.textContent=Mc(t),e.style.display="",K.showDiamonds(t)}function I3(){Ns("co_lives",Zf,zt?Ut:3),Bne()}function mD(){if(!Xt)return;Zd();const e=Gg[zt?Math.min(gc.length,Gg.length-1):wx%Gg.length];wx++;const t=bne(e??"calcul",mc,cD);it=null,wr=!1,B2=null,lD(),$3(""),L("co_entry").classList.remove("right","wrong"),L("co_entry").classList.add("hidden"),L("co_pad").classList.add("hidden"),zt||uD(),F2(()=>Fne(t),Ene)}function Fne(e){Xt&&(it=e,Ax=performance.now(),D3=Ax,B3=0,Dne(),R3(),pD(sne(mc,e.epreuve)))}function $ne(e){const t=L("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&it&&(t.textContent=`${Nr||"—"} → ${it.reponse}`)}function eh(e){if(!(!Xt||wr)){wr=!0,Zd(),uD(),K.signaler(e?"manche-gagnee":"manche-ratee"),e&&Ct.mesurer("compte",Math.round(D3-Ax)),it&&(B2=e?"juste":"faux",$ne(e),R3());for(const t of co("#co_keys .co-key"))t.style.pointerEvents="none";if($3(""),e){k0++;const t=mc*(zt?1:ia(k0));R2+=t,zt||Mx++,Pc({gain:t,anchor:L("co_stage"),combo:k0,perfect:!0})}else k0=0,Zf--;zt&&gc.push(e),I3(),zt||(mc=ZT(1+Math.floor(Mx/one))),F2(()=>{if(!Xt)return;(zt?ks(gc)||K.ecoule:Zf<=0)?Ine():mD()},e?Kl:Rs)}}function Ine(){Xt=!1,$2.stop(),Zd(),zt||L("co_zone").classList.remove("show");const e=zt&&!K.ecoule&&Su(gc);kc("co_result",e),zt?(K.report(e),L("co_finalScore").textContent=`${gc.filter(Boolean).length} / ${na}`,L("co_finalLevel").textContent=""):(L("co_finalScore").textContent=`Score ${R2}`,L("co_finalLevel").textContent=`Niveau ${mc}`),L("co_result").classList.add("show")}function gD(){lD(),ae(ed()),ed().removeAttribute("aria-label"),$3(""),em(""),L("co_pad").classList.add("hidden"),L("co_entry").classList.add("hidden"),L("co_entry").classList.remove("right","wrong"),ae(L("co_keys"))}function kx(){zt=K.active,gc=[],Mx=0,mc=zt?K.level:1,R2=0,Zf=zt?Ut:3,Xt=!0,k0=0,it=null,wr=!1,B2=null,wx=0,cD=tD(),gD(),L("co_intro").classList.remove("show"),L("co_play").style.display="",L("co_result").classList.remove("show"),L("co_zone").classList.add("show"),I3(),$2.start(zt),mD()}function _ne(){Xt=!1,$2.stop(),Zd(),L("co_play").style.display="none",L("co_intro").classList.add("show"),L("co_zone").classList.remove("show"),L("co_result").classList.remove("show"),gD(),mc=1,R2=0,Zf=3,I3()}function qne(){Xt=!1,$2.stop(),Zd(),L("co_result").classList.remove("show")}let s8=!1;function One(){s8||(s8=!0,L("co_goBtn").addEventListener("click",kx),Tc("co_againBtn",kx),Cr(e=>e.key==="Enter"||e.code==="NumpadEnter"?L("co_result").classList.contains("show")?(e.preventDefault(),L("co_againBtn").click(),!0):L("co_intro").classList.contains("show")?(e.preventDefault(),L("co_goBtn").click(),!0):Xt&&!wr&&it&&T3(it,Nr)?(e.preventDefault(),F3(),!0):!1:!Xt||wr||!it?!1:e.key==="Backspace"?(e.preventDefault(),Cx("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Cx(e.key),!0):!1,{section:"compte"}))}function Une(){!Xt||wr||!it||eh(!1)}function Nne(){!Xt||wr||!it||eh(!0)}const Qne={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:_ne,stop:qne,begin:kx,passer:Une,reussir:Nne},jne=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,Gne=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,zne=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,Vne=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,Jne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Wne=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,Hne=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,Yne=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,Xne=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,Kne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Zne=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,eoe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",toe=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,noe=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,ooe=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,roe=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,soe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",ioe=""+new URL("ori-rvMasorS.svg",import.meta.url).href,aoe=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,coe=""+new URL("per-C3XGuirF.svg",import.meta.url).href,loe=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,uoe=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,foe=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,doe=""+new URL("uma-CazFfclM.svg",import.meta.url).href,hoe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",poe=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,moe=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,goe=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,yoe=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,boe=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,xoe=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,voe=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,Moe=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,woe=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,Aoe=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,Coe=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,koe=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,Loe=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,Eoe=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,Soe=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,Poe=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,Toe=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,Doe=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,Roe=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,Boe=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Foe=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,$oe=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,Ioe=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,_oe=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,qoe=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,Ooe=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Uoe=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Noe=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,Qoe=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,joe=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,Goe=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,zoe=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,Voe=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Joe=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,Woe=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,Hoe=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,Yoe=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Xoe=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,Koe=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,Zoe=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,ere=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,tre=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,nre=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,ore=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,rre=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,sre=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,ire=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,are=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,cre=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,lre=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,ure=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,fre=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,dre=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,hre=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,pre=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,mre=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,gre=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,yre=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,bre=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,xre=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,vre=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,Mre=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,wre=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Are=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,Cre=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,kre=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,Lre=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,Ere=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,Sre=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,Pre=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Tre=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Dre=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Rre=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,Bre=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Fre=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,$re=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,Ire=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,_re=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,qre=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Ore=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Ure=Object.assign({"../assets/constellations/and.svg":jne,"../assets/constellations/aql.svg":Gne,"../assets/constellations/aur.svg":zne,"../assets/constellations/boo.svg":Vne,"../assets/constellations/cas.svg":Jne,"../assets/constellations/cep.svg":Wne,"../assets/constellations/cma.svg":Hne,"../assets/constellations/crb.svg":Yne,"../assets/constellations/cru.svg":Xne,"../assets/constellations/crv.svg":Kne,"../assets/constellations/cyg.svg":Zne,"../assets/constellations/del.svg":eoe,"../assets/constellations/dra.svg":toe,"../assets/constellations/gem.svg":noe,"../assets/constellations/her.svg":ooe,"../assets/constellations/leo.svg":roe,"../assets/constellations/lyr.svg":soe,"../assets/constellations/ori.svg":ioe,"../assets/constellations/peg.svg":aoe,"../assets/constellations/per.svg":coe,"../assets/constellations/sco.svg":loe,"../assets/constellations/sgr.svg":uoe,"../assets/constellations/tau.svg":foe,"../assets/constellations/uma.svg":doe,"../assets/constellations/umi.svg":hoe,"../assets/monuments/aboussimbel.webp":poe,"../assets/monuments/alhambra.webp":moe,"../assets/monuments/angkor.webp":goe,"../assets/monuments/arc.webp":yoe,"../assets/monuments/basile.webp":boe,"../assets/monuments/bigben.webp":xoe,"../assets/monuments/borobudur.webp":voe,"../assets/monuments/brandebourg.webp":Moe,"../assets/monuments/carcassonne.webp":woe,"../assets/monuments/chambord.webp":Aoe,"../assets/monuments/chichen.webp":Coe,"../assets/monuments/citeinterdite.webp":koe,"../assets/monuments/colisee.webp":Loe,"../assets/monuments/djenne.webp":Eoe,"../assets/monuments/eiffel.webp":Soe,"../assets/monuments/gizeh.webp":Poe,"../assets/monuments/goldengate.webp":Toe,"../assets/monuments/himeji.webp":Doe,"../assets/monuments/liberte.webp":Roe,"../assets/monuments/machupicchu.webp":Boe,"../assets/monuments/moais.webp":Foe,"../assets/monuments/msm.webp":$oe,"../assets/monuments/muraille.webp":Ioe,"../assets/monuments/neuschwanstein.webp":_oe,"../assets/monuments/notredame.webp":qoe,"../assets/monuments/pantheon.webp":Ooe,"../assets/monuments/parthenon.webp":Uoe,"../assets/monuments/persepolis.webp":Noe,"../assets/monuments/petra.webp":Qoe,"../assets/monuments/pise.webp":joe,"../assets/monuments/pontcharles.webp":Goe,"../assets/monuments/pontdugard.webp":zoe,"../assets/monuments/potala.webp":Voe,"../assets/monuments/sagrada.webp":Joe,"../assets/monuments/saintesophie.webp":Woe,"../assets/monuments/shwedagon.webp":Hoe,"../assets/monuments/stonehenge.webp":Yoe,"../assets/monuments/tajmahal.webp":Xoe,"../assets/monuments/templeduciel.webp":Koe,"../assets/monuments/towerbridge.webp":Zoe,"../assets/portraits/bach.webp":ere,"../assets/portraits/balzac.webp":tre,"../assets/portraits/baudelaire.webp":nre,"../assets/portraits/beethoven.webp":ore,"../assets/portraits/berlioz.webp":rre,"../assets/portraits/bernhardt.webp":sre,"../assets/portraits/catherine2.webp":ire,"../assets/portraits/chopin.webp":are,"../assets/portraits/curie.webp":cre,"../assets/portraits/darwin.webp":lre,"../assets/portraits/dumas.webp":ure,"../assets/portraits/eiffel.webp":fre,"../assets/portraits/einstein.webp":dre,"../assets/portraits/elisabeth1.webp":hre,"../assets/portraits/freud.webp":pre,"../assets/portraits/galilee.webp":mre,"../assets/portraits/hugo.webp":gre,"../assets/portraits/lavoisier.webp":yre,"../assets/portraits/lincoln.webp":bre,"../assets/portraits/liszt.webp":xre,"../assets/portraits/louis14.webp":vre,"../assets/portraits/lovelace.webp":Mre,"../assets/portraits/marie-antoinette.webp":wre,"../assets/portraits/marx.webp":Are,"../assets/portraits/mendeleiev.webp":Cre,"../assets/portraits/mozart.webp":kre,"../assets/portraits/napoleon.webp":Lre,"../assets/portraits/newton.webp":Ere,"../assets/portraits/nightingale.webp":Sre,"../assets/portraits/pasteur.webp":Pre,"../assets/portraits/rembrandt.webp":Tre,"../assets/portraits/rousseau.webp":Dre,"../assets/portraits/sand.webp":Rre,"../assets/portraits/shakespeare.webp":Bre,"../assets/portraits/sissi.webp":Fre,"../assets/portraits/tesla.webp":$re,"../assets/portraits/tolstoi.webp":Ire,"../assets/portraits/van-gogh.webp":_re,"../assets/portraits/verne.webp":qre,"../assets/portraits/voltaire.webp":Ore}),Nre={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Qre=(()=>{const e={};for(const[t,n]of Object.entries(Ure)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function jre(e){const t=Nre[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Gre(e){const t=jre(e);return t?Qre[t]??null:null}function zre(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const yD=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Vre(e,t,n=yD){const o=Jre(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return R1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return R1("pansophie",a.length?a:i,c=>c.id)}function Jre(){const e=new URLSearchParams(location.search).get("famille");return yD.find(t=>t.famille===e)?.famille??null}function Wre(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(_e()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Hre=3,Yre=5,Xre=45e3;let Vs=!1,Qn=!1,hu=1,th=3,_3=0,E0=0,pu=[],Lx=0,mu=null,yc=!1,Ex=null,bD=0;const tm=new Set;function Kre(e,t){const n=setTimeout(()=>{tm.delete(n),e()},t);tm.add(n)}function nh(){for(const e of tm)clearTimeout(e);tm.clear()}const _u=Wd({duration:Xre,onExpire:()=>{Vs&&!yc&&oh(null)}});function Zre(){const e=L("pa_remain");if(!Qn){e.style.display="none";return}const t=vc(pu);e.textContent=Mc(t),e.style.display="",K.showDiamonds(t)}function q3(){Ns("pa_lives",th,Qn?Ut:3),Zre()}function O3(){return co("#pa_props .pa-prop")}function xD(e){const t=e?Gre(e):null,n=t?.cadre===!0;L("pa_play").classList.toggle("avec-portrait",t!==null),L("pa_portrait").classList.toggle("encadre",n),L("pa_question").classList.toggle("sr-only",n);const o=L("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=zre(e.famille)}function vD(){if(!Vs)return;nh();const e=Vre(hu,Ex);mu=e,Ex=e.famille,yc=!1,L("pa_question").textContent=e.question,xD(e);const t=L("pa_props");ae(t),Wre(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>oh(r)),t.append(r)}),bD=performance.now(),_u.resume()}function oh(e){if(!Vs||yc||!mu)return;yc=!0,_u.pause();const t=mu,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of O3())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(K.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&Ct.mesurer("pansophie",Math.round(performance.now()-bD)),n){E0++;const r=hu*(Qn?1:ia(E0));_3+=r,Qn||Lx++,Pc({gain:r,anchor:L("pa_lecture"),combo:E0,perfect:!0})}else E0=0,th--;Qn&&pu.push(n),q3(),Qn||(hu=Math.min(Yre,1+Math.floor(Lx/Hre))),Kre(ese,n?Kl:Rs)}function ese(){if(!Vs||!yc)return;(Qn?ks(pu)||K.ecoule:th<=0)?tse():vD()}function tse(){Vs=!1,_u.stop(),nh();const e=Qn&&!K.ecoule&&Su(pu);kc("pa_result",e),Qn?(K.report(e),L("pa_finalScore").textContent=`${pu.filter(Boolean).length} / ${na}`,L("pa_finalLevel").textContent=""):(L("pa_finalScore").textContent=`Score ${_3}`,L("pa_finalLevel").textContent=`Niveau ${hu}`),L("pa_result").classList.add("show")}function MD(){L("pa_question").textContent="",ae(L("pa_props")),xD(null)}function Sx(){nh(),Qn=K.active,hu=Qn?K.level:1,th=Qn?Ut:3,_3=0,E0=0,pu=[],Lx=0,mu=null,yc=!1,Ex=null,Vs=!0,MD(),L("pa_intro").classList.remove("show"),L("pa_play").style.display="",L("pa_result").classList.remove("show"),q3(),_u.start(Qn),vD()}function nse(){Vs=!1,_u.stop(),nh(),L("pa_play").style.display="none",L("pa_intro").classList.add("show"),L("pa_result").classList.remove("show"),MD(),hu=1,th=3,Qn=!1,q3()}function ose(){Vs=!1,_u.stop(),nh(),L("pa_result").classList.remove("show")}function rse(){oh(null)}function sse(){if(!mu)return;const e=O3().find(t=>t.textContent===mu?.bonne)??null;e&&oh(e)}let i8=!1;function ise(){i8||(i8=!0,L("pa_goBtn").addEventListener("click",Sx),Tc("pa_againBtn",Sx),Cr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return L("pa_result").classList.contains("show")?(e.preventDefault(),L("pa_againBtn").click(),!0):L("pa_intro").classList.contains("show")?(e.preventDefault(),L("pa_goBtn").click(),!0):!1;if(!Vs||yc||!/^[1-4]$/.test(e.key))return!1;const t=O3().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),oh(t),!0):!1},{section:"pansophie"}))}const ase={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:nse,stop:ose,begin:Sx,passer:rse,reussir:sse},we={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},cse=-Math.SQRT1_2,lse=-Math.SQRT1_2,S0=we.vitesse*we.duree+1;function use(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<S0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const C=-x-Math.sqrt(w);C>1e-6&&C<g&&(g=C,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=S0){g=S0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(S0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const w=(s-e.cx)/e.R,C=(i-e.cy)/e.R,E=a*w+c*C;a-=2*E*w,c-=2*E*C,l.coups.push({s:f,ang:Math.atan2(C,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function wD(e,t=we.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=use(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function fse(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function AD(e){return e<0||e>=we.duree?0:Math.pow(1-e/we.duree,1.6)}function CD(e){const t=we.clapotis;return[{delai:0,nb:we.anneaux,ecart:we.ecart,amp0:1,k0:0},{delai:e.retour/we.vitesse,nb:t.anneaux,ecart:we.ecart*t.ecart,amp0:t.part*(1-we.amorti),k0:2}]}function kD(e,t){const n=AD(t);if(n<=0)return[];const o=[],r=we.vitesse;for(const s of CD(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>S0)continue;const l=we.encre*s.amp0*Math.pow(we.decroit,i)*n;if(l<.004)continue;const f=Math.max(we.traitMin,we.trait*(1-we.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function dse(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-we.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of kD(e,t)){for(let m=0;m<r;m++)c[m]=fse(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*cse+y.uy*lse;if(x*=1-we.reflets*.5*A,A>.15){const w=we.filet;n(!0,d*.9,Math.min(1,we.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function hse(e,t){const n=we.cases,o=we.tau,r=we.vitesse,s=1-we.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of kD(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(we.encre*.3)))*we.flex;return i}function pse(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function mse(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/we.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,C,E,k,S)=>{h[w]=C-t/2,p[w]=E-t/2,m[w]=k,g[w]=S},b=(w,C,E,k)=>y(w,C+s*Math.cos(k),E+s*Math.sin(k),-Math.cos(k),-Math.sin(k)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let C=w*d,E=0;for(;E<7&&C>=M[E];)C-=M[E++];E===0?y(w,s+C,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+C/s):E===2?y(w,o,s+C,-1,0):E===3?b(w,o-s,r-s,C/s):E===4?y(w,o-s-C,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+C/s):E===6?y(w,0,r-s-C,1,0):b(w,s,s,Math.PI+C/s)}const x=(w,C,E)=>w<s?-c*(s-w)/s:w>C-s?E+c*(w-(C-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const C=w.x+t/2,E=w.y+t/2,k=w.cote===0?x(C,o,i):w.cote===1?i+c+x(E,r,a):w.cote===2?i+a+2*c+x(o-C,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(k/l*f)%f+f)%f}}}const i0=1e3/240;function gse(e,t){const n=we.cadre,{n:o,pas:r}=t,s=Math.ceil(we.duree/i0),i=new Float32Array((s+1)*o),a=1-we.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let w=-l;w<=l;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of CD(e))if(Number.isFinite(w.delai))for(let C=0;C<w.nb;C++){const E=w.amp0*Math.pow(we.decroit,C),k=w.delai+C*w.ecart;for(const S of e.rais)for(const P of S.bords){const T=k+P.s/we.vitesse;if(T>=we.duree)break;const B=Math.round(T/i0)*o,F=t.indice(P),I=E*AD(T)*Math.pow(a,P.b);for(let $=-l;$<=l;$++){const R=B+(F+$+o)%o;i[R]=i[R]+I*f[$+l]}}}const d=i0/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let P=0;P<o;P++){const T=y[P],B=(y[(P+o-1)%o]-2*T+y[(P+1)%o])/(r*r);b[P]=(2*T-g[P]*(1-m)+d*d*(h*B-p*p*T))/(1+m)+i[(w-1)*o+P]*d}const C=Math.min(1,Math.max(0,(we.duree-w*i0)/n.fin)),E=C*C*(3-2*C),k=w%2===0;for(let P=0;P<o;P++){const T=b[P]*E;Math.abs(T)>A&&(A=Math.abs(T)),k&&(x[w/2*o+P]=T)}const S=g;g=y,y=b,b=S}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:i0*2,lignes:M,table:x}}function yse(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let rf=0,v1=!1;function LD(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function U3(){v1=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function ED(){rf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(rf),rf=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),U3()}function SD(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let qh=null;function PD(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(qh?.cle===i)return qh;const a=mse(e,r,s);return qh={cle:i,contour:a,ondulation:gse(n??wD(e),a)},qh}function bse(){if(LD())return;const e=SD();e&&PD(e.scene,e.cadre)}function xse(){if(ED(),LD())return!1;const e=SD();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=wD(e.scene),{contour:p,ondulation:m}=PD(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),v1=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const k=()=>{d.beginPath();for(let F=0;F<p.n;F++){const I=g[F],$=p.x[F]+p.nx[F]*I,R=p.y[F]+p.ny[F]*I;F===0?d.moveTo($,R):d.lineTo($,R)}d.closePath()},S=new Map,P=(F,I,$,R,U,O,W)=>{if($<.004)return;const j=Math.min(1,Math.round($*48)/48);if(j<=0)return;const Y=`${F?1:0}|${I.toFixed(2)}|${j}`;let ee=S.get(Y);ee||(ee={papier:F,w:I,a:j,pts:[]},S.set(Y,ee)),ee.pts.push(R,U,O,W)},T=performance.now(),B=()=>{const F=performance.now()-T;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),F>=we.duree){rf=0,n.classList.remove("sur-echo"),U3();return}d.setTransform(E,0,0,E,l*E,f*E),d.save(),v1&&(yse(m,F,g),k(),d.clip()),S.clear(),dse(h,F,P),d.lineCap="butt",d.lineJoin="round";for(const Y of S.values()){d.strokeStyle=Y.papier?En(C,Y.a):En(b,Y.a),d.lineWidth=Y.w,d.beginPath();const ee=Y.pts;let le=NaN,z=NaN;for(let Q=0;Q<ee.length;Q+=4)(ee[Q]!==le||ee[Q+1]!==z)&&d.moveTo(ee[Q],ee[Q+1]),le=ee[Q+2],z=ee[Q+3],d.lineTo(le,z);d.stroke()}d.restore(),v1&&(k(),d.strokeStyle=En(A,1),d.lineWidth=w,d.stroke());const I=n.getBoundingClientRect(),$=I.width/s.width||1,R=(I.left+I.width/2-r.left)*c-l,U=(I.top+I.height/2-r.top)*c-f,O=(I.width-M*$)/2*c,W=hse(h,F),j=we.contour;d.beginPath();for(let Y=0;Y<=j;Y++){const ee=-Math.PI+2*Math.PI*Y/j,le=O-pse(W,ee)*$;Y===0?d.moveTo(R+le*Math.cos(ee),U+le*Math.sin(ee)):d.lineTo(R+le*Math.cos(ee),U+le*Math.sin(ee))}d.closePath(),d.strokeStyle=En(b,1),d.lineWidth=M*$*c,d.stroke(),rf=requestAnimationFrame(B)};return B(),!0}const vse=[[2e3,3200],[3400,5e3],[5200,6800]],a8=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let nm="A",Is=0,Jr="idle";function Xr(e){Jr=e,L("pstage").dataset.phase=e}let c8=0,gu=3,As=0,Jt=!1,P0=1,pa=0,M1=0,bc=[],Px=[];const om=new Set;function N3(e,t){const n=setTimeout(()=>{om.delete(n),e()},t);om.add(n)}let w1=null;function TD(e,t){Q3(),w1=setInterval(e,t)}function Q3(){w1!==null&&(clearInterval(w1),w1=null)}function Js(){for(const e of om)clearTimeout(e);om.clear(),Q3()}function Mse(){if(Jt){const e=a8[K.level-1]??a8[0],t=Px[Math.min(Px.length-1,As)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return As<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:As<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function wse(){const e=D("pRemain");if(!e)return;if(!Jt){e.style.display="none",e.textContent="";return}const t=vc(bc);e.textContent=Mc(t),e.style.display="",K.showDiamonds(t)}function j3(){L("pHudRounds").textContent=String(As);const e=D("pHudRoundsWrap");e&&(e.style.display=Jt?"none":""),Ns("pLives",gu,Jt?Ut:3),wse()}function DD(){xse()||Ya(L("pwave"),"go")}function Ase(){Ya(L("psquare"),"pulse")}function Ol(e){return(e/1e3).toFixed(2).replace(".",",")}function G3(){Js(),Xr("countdown");const e=Mse();nm=e.blind?"B":"A",P0=e.mul,pa=e.tol,Is=e.lo+Math.floor(_e()*(e.hi-e.lo+1)),L("pstart").style.display="none",L("pHud").style.display="",L("presult").classList.remove("show"),L("pstage").classList.add("show"),L("psquare").classList.remove("pulse"),L("pinstr").textContent=Jt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;L("pnum").textContent=String(t),TD(()=>{t--,t>=1?(L("pnum").textContent=String(t),bse()):(Q3(),Cse())},Jt?1e3:760)}function Cse(){Xr("target"),L("pinstr").textContent="",L("psquare").classList.remove("pulse"),L("pnum").textContent=nm==="A"?Ol(0):"",DD();const e=Date.now();nm==="A"&&TD(()=>{const t=Date.now()-e;t<Is&&(L("pnum").textContent=Ol(t))},40),N3(kse,Is)}function kse(){Js(),Xr("wait"),nm==="A"&&(L("pnum").textContent=Ol(Is)),Ase(),N3(()=>{L("pnum").textContent="",Xr("ready")},600)}function l8(){if(Jr==="ready")Xr("running"),L("pnum").textContent="",DD(),c8=Date.now();else if(Jr==="running")Xr("result"),z3(Date.now()-c8);else return!1;return!0}function Lse(e,t){const n=L("prows");ae(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function Ese(e,t,n,o){const r=L("prows");ae(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${Ol(Is)} s · toi ${Ol(n)} s · écart ${i}${Ol(Math.abs(o))} s${a}`,r.append(s,c)}function z3(e){Js();const t=e-Is,n=Math.abs(t)/Is;let o,r="";if(pa>0){const i=Math.abs(t);i<=pa*.2?(o="Parfait",r="good"):i<=pa*.4?(o="Excellent",r="good"):i<=pa*.7?o="Bien":i<=pa?o="Presque":o="Loin"}else n<=.04*P0?(o="Parfait",r="good"):n<=.08*P0?(o="Excellent",r="good"):n<=.15*P0?o="Bien":n<=.25*P0?o="Presque":o="Loin";As++;const s=o!=="Loin";if(K.signaler(s?"manche-gagnee":"manche-ratee"),s&&Ct.mesurer("parfait",Math.abs(t)),s?(M1++,Pc({scoreEl:L("pHudRounds"),scoreValue:As,host:L("pHud"),combo:Jt?0:M1,anchor:L("psquare"),perfect:o==="Parfait",tone:"good"})):(M1=0,gu--,Sc(L("pHud"))),Jt&&bc.push(s),j3(),Jt){const i=pa*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));Lse(s,a)}else Ese(o,r,e,t);if(L("pstage").classList.remove("show"),L("presult").classList.add("show"),L("pinstr").textContent="",Jt){N3(()=>{ks(bc)?RD():G3()},Rs);return}L("pnextBtn").textContent=gu<=0?"Voir le score":"Suivant"}function RD(){Js(),U3(),Jt||L("presult").classList.remove("show");const e=Jt&&Su(bc);kc("pOver",e),Jt?(K.report(e),L("pOverScore").textContent=`${bc.filter(Boolean).length} / ${na}`):L("pOverScore").textContent=`${As} instants saisis`,L("pOver").classList.add("show")}function Sse(){Js(),Xr("idle"),gu=3,As=0,bc=[],j3(),L("pHud").style.display="none",L("pOver").classList.remove("show"),L("pstart").style.display="",L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pnum").textContent="",L("pinstr").textContent="",L("psquare").classList.remove("pulse")}function Pse(){Js(),ED(),Xr("idle"),L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pOver").classList.remove("show"),L("pHud").style.display="none",L("pstart").style.display="",L("pnum").textContent="",L("pinstr").textContent="",L("parfait").classList.remove("pdefi")}function Tx(){Jt=K.active,bc=[],gu=Jt?Ut:3,As=0,M1=0,Px=tn(vse),L("parfait").classList.toggle("pdefi",Jt),j3(),G3()}let u8=!1;function Tse(){u8||(u8=!0,L("pgoBtn").addEventListener("click",Tx),L("pnextBtn").addEventListener("click",()=>{gu<=0?RD():G3()}),Tc("pOverAgain",()=>{L("pOver").classList.remove("show"),Tx()}),mr("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||l8()&&e.preventDefault()}),Cr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Jr!=="ready"&&Jr!=="running"?!1:(e.preventDefault(),l8(),!0),{section:"parfait",allowWhileTyping:!0}),rv(()=>{Jr!=="idle"&&Js()}))}function Dse(){!Jt||Jr==="idle"||Jr==="result"||(Js(),Xr("result"),z3(Is*3))}function Rse(){!Jt||Jr==="idle"||Jr==="result"||(Js(),Xr("result"),z3(Is))}const Bse={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:Sse,stop:Pse,begin:Tx,passer:Dse,reussir:Rse},Fse=.995,Dx=e=>parseFloat(e)||0;function rm(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){rm(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&rm(n,t))}return t}function $se(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Dx(t.borderTopWidth),{bas:o}=rm(e,{haut:1/0,bas:n});return o>n?o-n+Dx(t.paddingBottom):0}function Ise(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Dx(getComputedStyle(n).paddingBottom):0)}function _se(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=rm(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function qse(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=Ise(e),o=$se(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Fse)return;const s=Math.round(_se(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let f8=!1;function Ose(){if(f8)return;f8=!0;const e=co(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=qse(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||hee(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const qn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},fa=1/240,d8=.25,Use=12;class BD{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=qn.longueur*o/qn.segments;this.reprendre(Array.from({length:qn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>d8&&(this.t=t-d8);this.t+fa<=t;)this.t+=fa,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=qn.segments,i=qn.longueur*n/s,a=Math.max(0,1-qn.air*fa),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?qn.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*fa*fa,f.y+=h+qn.poids*n*fa*fa}for(let l=0;l<Use;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Ks=e=>Math.round(e*100)/100;function FD(e){if(e.length<2)return"";const t=e;let n=`M${Ks(t[0].x)} ${Ks(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Ks(t[r].x)} ${Ks(t[r].y)} ${Ks(s.x)} ${Ks(s.y)}`}const o=t[t.length-1];return`${n}L${Ks(o.x)} ${Ks(o.y)}`}function Nse(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=qn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(FD(t))),e.beginPath(),e.arc(r.x,r.y,qn.epais*qn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const xl={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},A1={tenu:0,souplesse:.5,suit:1.4},T0=[12,18.5],Qse=12-2.6,vo={trait:1,tranche:.7,ecrit:.6},sm=new WeakSet,Rx=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return sm.add(n),n},Oh=([e,t])=>[24-e,t],V3=e=>{const t=[Oh(e[0]),Oh(e[1]),Oh(e[2]),Oh(e[3])];return sm.has(e)&&sm.add(t),t},jse=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],h8=[jse,Rx([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Rx([12,20.8],[12,16.2])],p8=[Rx([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],im=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],m8=[V3(im[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Gse=[[12,20.8],[12,22.4]],zse=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],$D=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Vse=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},ID=e=>e*e*(3-2*e),g8=e=>Math.max(0,Math.min(1,e));function Vg(e,t){const n=[];for(const o of e){const r=sm.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push($D(o,s/r))}return t&&n.pop(),n}function _D(e){const t=g8(Math.abs(e-T0[0])/Qse);return ID(g8((t-A1.tenu)/(1-A1.tenu)))**A1.souplesse}function qD([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-T0[0],s=t-T0[1],i=Math.cos(o),a=Math.sin(o);return[T0[0]+r*i-s*a,T0[1]+r*a+s*i]}const Jg=(e,t)=>qD(e,t*_D(e[0]));function Jse(){const e=im[0],t=e[3],n=Vse(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+xl.descente];return[r,[r[0],r[1]+xl.galbeCol],[t[0]+n[0]/o*xl.galbeEcrit,t[1]+n[1]/o*xl.galbeEcrit],t]}const OD=Jse(),Wse=V3(OD);function y8(e,t){const n=t*_D(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(qD($D(e,s),n*s**A1.suit))}return o}function UD(e,t){const n=(c,l,f=!1)=>({pts:Vg(c,f).map(d=>Jg(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:Vg(c.map(V3),f).map(d=>Jg(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:Vg([c],!1).map(f=>Jg(f,-t)),k:l,ferme:!1}),s=[n(h8,vo.trait,!0),o(h8,vo.trait,!0),...p8.map(c=>n([c],vo.tranche)),...p8.map(c=>o([c],vo.tranche)),...im.slice(1).map(c=>n([c],vo.ecrit)),...m8.slice(1).map(c=>r(c,vo.ecrit))],i=y8(OD,e),a=y8(Wse,-t);return{pages:s,ecrits:[n([im[0]],vo.ecrit),r(m8[0],vo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function ND(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*ID(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const b8=e=>Math.round(e*1e3)/1e3;function ms(e,t=!1){return"M"+e.map(n=>`${b8(n[0])} ${b8(n[1])}`).join("L")+(t?"Z":"")}const cs={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},x8=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],v8=1.5*24/cs.taille,M8=[12,22.4],Hse=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Yse=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function w8(e,t=!1){const n={dy:0,aile:0,reflets:x8.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/cs.soufflePeriode)*Yse(0,.8,e);n.dy=-3*o,n.aile=cs.pages*o;const r=e-cs.premierReflet;if(r>=0){const s=r%cs.periode;x8.forEach((i,a)=>{const c=(s-a*cs.refletEcart)/cs.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Hse(c)*(i.a-i.de),long:cs.refletLong*i.l})})}return n}let Bx=!1,A8=0,Uh=!1;const Nh=new BD;let C1=null;function Xse(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/cs.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Kse(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let C8=0;function Kse(e,t){if(t===C8)return;C8=t;const n=UD(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",ms(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",ms(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",ms(ND(i,v8,v8*vo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",ms(n.gomme,!0))}function Zse(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:M8[0]+a.x*o,y:M8[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",FD(r)),s?.setAttribute("stroke-width",String(qn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(qn.epais*qn.noeud*o))}function eie(e){C1=e}function tie(e,t){if(e&&!Bx&&(A8=t,Uh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,C1&&!Uh?Nh.reprendre(C1,{x:0,y:0},0):Nh.pendre({x:0,y:0},0),C1=null),Bx=e,!e)return;const n=(t-A8)/1e3;Xse(w8(n,Uh)),Uh||Nh.avancer(n,o=>({x:0,y:w8(o).dy})),Zse(Nh.points())}function nie(){Bx=!1}const hr={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},QD="http://www.w3.org/2000/svg",oie="retour",a0="RETOUR",xc=11,k8=1.3,rie=.2*11,sie=[3.7,13,22.1,32.1,42.5,52.5],iie=56.2,jD=e=>e*e*(3-2*e),L8=e=>1-(1-e)**3,vl=e=>Math.max(0,Math.min(1,e)),Fx=e=>e*Math.PI/180;function aie(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function cie(){return Math.min(hr.largeur,hr.largeur*(1-Math.cos(Fx(hr.ouverture))))}function E8(e,t){const n=hr,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=xc+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*cie(),vy:a+n.fuiteY*n.hauteur}}function lie(e,t){const n=hr,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:xc};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:xc};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function uie(e,t,n,o){const r=hr;if(o<0)return{x:e.lettres[t],y:xc,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=vl((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-jD(vl((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function D0(e){return{angle:hr.ouverture,lettres:e.lettres.map(t=>({x:t,y:xc,sx:1,sy:1,opacite:1,dedans:!1}))}}function GD(e){return Math.max(...e.map((t,n)=>n*hr.decalage+t.duree))}function fie(e){const t=hr;return GD(e)+t.fermeture*1.9+t.tenue+t.reouverture}function die(e,t,n){const o=hr,r=GD(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return D0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>uie(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:xc,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-vl((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*vl((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=vl((n-a)/o.reouverture);return{angle:o.ouverture*L8(l),lettres:e.lettres.map(f=>({x:f,y:xc-o.revient*(1-L8(l)),sx:1,sy:1,opacite:jD(vl(l*1.4-.25)),dedans:!1}))}}function Uo(e,t){const n=document.createElementNS(QD,e);return n.setAttribute("class",t),n}function Zs(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const hie=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function pie(e){const t=hr;ae(e),e.setAttribute("aria-label",oie);const n=document.createElementNS(QD,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Uo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Uo("rect","");o.append(s);const i=Uo("rect","porte-embrasure"),a=Uo("g","porte-lettres"),c=Uo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...a0].map(S=>{const P=Uo("text","porte-lettre");return P.textContent=S,P}),f=Uo("path","porte-trait"),d=Uo("path","porte-trait"),h=Uo("circle","porte-poignee"),p=Uo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=sie,g=iie;function y(){const S=Uo("text","porte-lettre porte-mesure");n.append(S);const P=B=>(S.textContent=B,S.getComputedTextLength?.()??0),T=P(a0);if(T>0){const B=Number.parseFloat(getComputedStyle(S).letterSpacing),F=Number.isFinite(B)?B:rie;g=T-F,m=[...a0].map((I,$)=>P(a0.slice(0,$))+(P(a0[$])-F)/2)}S.remove()}let b=E8(g,m),M=[],x=0;function A(){b=E8(g,m),M=b.lettres.map((T,B)=>lie(b,B)),x=fie(M);const S=t.perspective*t.largeur*Math.sin(Fx(t.ouverture)),P=b.yB+S+t.trait;Zs(n,{viewBox:`0 0 ${b.large} ${P}`,width:b.large*k8,height:P*k8})}function w(S){const{x0:P,xR:T,yT:B,yB:F}=b,I=Fx(S.angle),$=T-t.largeur*Math.cos(I),R=t.perspective*t.largeur*Math.sin(I),U=Math.max(0,Math.min($,T)-P);Zs(i,{x:P,y:B,width:U,height:t.hauteur}),Zs(s,{x:P-30,y:B-3,width:U+30,height:t.hauteur+6}),Zs(d,{d:`M${T} ${B}L${T} ${F}L${$} ${F+R}L${$} ${B-R}Z`}),Zs(f,{d:aie(P,T,$,B,F)});const O=Math.abs(T-$)/t.largeur,W=.2,j=$+(T-$)*W,Y=B-R*(1-W),ee=Y+(F+R*(1-W)-Y)*t.poigneeY,le=O>=.2;Zs(h,{cx:j,cy:ee,r:t.poigneeEpais*.75,opacity:le?1:0}),Zs(p,{x1:j,y1:ee,x2:j+(Math.sign(T-$)||1)*t.poignee*O,y2:ee,"stroke-width":t.poigneeEpais,opacity:le?1:0}),l.forEach((z,Q)=>{const X=S.lettres[Q],te=X.dedans?c:a;z.parentNode!==te&&te.append(z),Zs(z,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let C=0,E=!1;const k=oa({step(){C+=1},draw(){const S=C*1e3/uo-t.premier,P=S<0?-1:S%t.periode,T=P<0||P>=x;T&&E||(E=T,w(T?D0(b):die(b,M,P)))}});return A(),w(D0(b)),{demarrer(){y(),A(),w(D0(b)),C=0,E=!0,!hie()&&!k.running&&k.start()},arreter(){k.stop(),w(D0(b))}}}const am="http://www.w3.org/2000/svg",td=" ",Cs={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},mie={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},R0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let $i=!1,nd=null,yu="pixele",ii=null,Fa="",J3=null,zD=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function c0(e,t,n){const o=document.createElementNS(am,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const jn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),ea=(e,t,n)=>`${jn(e)} ${e>1?n:t}`;function cm(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const gie=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function yie(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const bie=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function xie(){const e=ue("div","carnet-vol"),t={duree:F0(W7),score:F0("zephyr"),distance:F0(J7)},n=Ct.dernierVol;for(const[o,r]of gie){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?yie(a,s):o==="distance"?a.append(jn(s),ue("small","","m")):a.textContent=jn(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=ue("div",l?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?bie(c):o==="distance"?`${jn(c)} m`:jn(c);f.append(d,ue("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${td}: ${p}`)),i.append(f)}e.append(i)}return e}function vie(){const{n:e,nuls:t}=Ct.vols;if(e===0)return null;const n=`sur${td}${jn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${jn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function VD(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&Fa&&(Fa="",lm()),W3(e),L("carnetFermer").focus({preventScroll:!0})}),o}function JD(){const e=new Map(Rr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:Ct.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Mie(e){if(e==="pixele"){const t=JD().titres.length;return["films",t>0?ea(t,"titre","titres"):"titres"]}if(e==="carte"){const t=Ct.reconnus("carte").length;return["pays",t>0?ea(t,"pays","pays"):"pays"]}return null}const wie=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Aie(){const e=ue("div","carnet-liste");for(const t of Ql){const n=Ct.niveaux(t),o=ue("div",t===yu?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",_b[t]);r.type="button",r.setAttribute("aria-pressed",String(t===yu));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${_b[t]}, ${ea(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=Mie(t);a&&i.append(VD(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(ue("i",wie(l)));o.append(i,c),o.addEventListener("click",()=>Lie(t)),e.append(o)}return e}function Cie(e,t){const{haut:n,rayon:o,bord:r}=R0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*R0.pas],c=document.createElementNS(am,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(c0("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(c0("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/R0.grains-.1}`}));else{const m=l.gagnes>0;c.append(c0("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(c0("circle","carnet-coeur",{cx:d,cy:h,r:R0.coeur}))}const p=c0("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function WD(){const e=D("carnetMontee");e&&(ae(e),e.append(Cie(Ct.niveaux(yu),e.clientWidth||R0.largeur)))}const l0=e=>`moy. ${jn(e/1e3,1)}${td}s`,kie={pixele:l0,memoire:l0,carte:l0,compte:l0,pansophie:l0,code:e=>`${jn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${td}${jn(e/1e3,2)}${td}s`};function HD(){const e=L("carnetDetail");ae(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of Ct.niveaux(yu)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",ea(o.joues,"joué","joués")),ue("span","",ea(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",kie[yu](o.moyenne)))),n.append(r)}e.append(t,n),WD()}function Lie(e){yu=e;for(const t of co(".carnet-jeu",L(Cs.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}HD()}function Eie(){const e=L(Cs.stats);ae(e);const t=ue("div","carnet-sous-vol"),n=vie();n&&t.append(n),t.append(VD("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(xie(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(Aie(),s),e.append(o,r),HD()}function Sie(){const e=L(Cs.films);ae(e);const{titres:t,annees:n}=JD();if(t.length===0){cm(e,"Aucun titre",` reconnu sur ${jn(Rr.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}cm(e,ea(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${jn(Rr.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Pie(e){const t=RT(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(am,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(am,"path");return c.setAttribute("d",t.d),a.append(c),a}function lm(){const e=L(Cs.pays);ae(e);const t=new Set(Ct.reconnus("carte")),n=ii?ii.filter(i=>t.has(i.fr)).length:t.size,o=ii?` sur ${jn(ii.length)}`:"",r=n>0?cm(e,ea(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):cm(e,"Aucun pays",` reconnu${o}`);if(Fa&&t.has(Fa)&&r.append(` · ${Fa}`),!ii)return;const s=ue("div","carnet-pays carnet-corps");for(const i of ii){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Pie(i)),a.addEventListener("click",()=>{Fa=i.fr;const c=e.scrollTop;lm(),e.scrollTop=c}),s.append(a)}e.append(s)}function Tie(){const e=L(Cs.jour);ae(e);const t=ue("div","carnet-jour"),n=ki.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${jn(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${ea(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{um(),ki.armer(),zD()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function W3(e,t=!0){const n=Cs[e??"stats"],o=Cs[nd??"stats"],r=L(n);if(!(n===o&&r.classList.contains("ouverte"))){L("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(Cs)){const i=L(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,nd=e,L("carnetTitre").textContent=mie[e??"stats"]}}function S8(){const e=nd;e&&(W3(null),L(Cs.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Die(){return $i}function H3(e){tie(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Rie(){const e=D("carnet");$i||!e||($i=!0,Fa="",Eie(),Sie(),lm(),Tie(),ii||DT().then(t=>{ii=t,$i&&lm()},()=>{}),W3(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),J3?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function um(e=!1){if(!$i)return;$i=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),J3?.arreter(),nie(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Bie(e){zD=e;const t=L("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Rie()}),J3=pie(L("carnetFermer")),L("carnetFermer").addEventListener("click",()=>{nd?S8():um(!0)}),window.addEventListener("resize",()=>{$i&&WD()}),Cr(n=>!$i||n.key!=="Escape"?!1:(nd?S8():um(!0),!0),{section:"home",priority:1})}const Qh={fenetre:450,appui:120,lent:400};function P8(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Fie{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Qh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Qh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Qh.fenetre&&r.t<=t-Qh.appui);return o.length?P8(o):n.length?P8(n):null}}const k1=3e3,YD=1.2,$x=60,ei=20,ls=.75,od=42*ls,XD=23*ls;function $ie(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Iie=(()=>{const e=$ie(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<k1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=od/ls;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*ls});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*ls});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*ls});else{const c=(25+e()*33)*ls,l=(9+e()*9)*ls;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function _ie(e,t){return((e.x-t)%k1+k1)%k1-$x}function KD(e,t){const n=[];for(const o of Iie){const r=_ie(o,e);r<-$x||r>t+$x||n.push({...o,x:r})}return n}function T8(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function D8(e,t,n,o){for(const r of KD(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+XD;e.fillStyle=tt;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+od,i+c*a),e.lineTo(s+od/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=H,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")T8(e,s-r.s/2,i-r.s/2,r.s,r.s,4*ls);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&T8(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Vc=.5;class qie{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*ei)*Vc),l=Math.ceil((n+2*ei)*Vc);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(Vc,0,0,Vc,ei*Vc,ei*Vc),a.globalAlpha=1,a.clearRect(-ei,-ei,t+2*ei,n+2*ei),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),D8(a,n,t,o)):D8(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const je=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},bu=e=>1-(1-Math.max(0,Math.min(1,e)))**3,xu=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Oie=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function ZD(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const So={descente:56,remontee:38,pose:40},rh=(()=>{let e=0;const t={};for(const n of Object.keys(So))t[n]=e,e+=So[n];return t.fin=e,t})(),Uie=rh.fin,R8=440,B8=22,Nie=.82;function eR(e,t){const n=rh,o=-t*Nie;if(e<n.remontee){const r=e/So.descente;return R8+(o-R8)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/So.remontee;return o+(B8-o)*xu(r)}if(e<n.fin){const r=(e-n.pose)/So.pose;return B8*(1-xu(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Qie(e,t){const n=ZD(),o=rh;if(n.saut=eR(e,t),e<o.remontee){const r=e/So.descente,s=je((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/So.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*je(r),n.sy=.96+.04*je(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/So.pose,s=1-je(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function jie(e,t){const n=rh,o=[],r=eR(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?je(e/So.descente*1.6):1-je((e-n.remontee)/So.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(So.remontee+So.pose);o.push([0,1/(1+Math.max(0,r)/70),je((s-.4)/.6)])}return o}const Jc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Gie(e){const t=(e%400+400)%400;let n=0;for(;n+1<Jc.length&&Jc[n+1][0]<=t;)n++;const o=Jc[(n+Jc.length-1)%Jc.length][1],[r,s]=Jc[n],i=je((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function F8(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Ix=170,tR=300,L1=34;function zie(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(F8(e%197),F8(e%431-14)),peur:0,regard:Gie(e),rieur:!1};if(t&&e>=Ix){const r=(e-Ix)%tR;if(r<10){const s=je(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<L1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<L1+10){const s=Math.sin(Math.PI*(r-L1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const $n={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},Y3=Math.PI/2;function Vie(e){return-Y3*Oie((e-$n.rotation)/$n.rotationDuree)}const Jie=!1;function nR(e,t){return 0}function Wie(e){const t=(n,o)=>({k:bu(n/$n.flecheTrace),alpha:1-je((n-o)/14)});if(e>=$n.fleche&&e<$n.flecheFin+14)return t(e-$n.fleche,$n.flecheFin-$n.fleche);if(e>=$n.rappel){const n=(e-$n.rappel)%$n.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function oR(e){return e===270||e===-90?1:-1}const ma={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function rR(e,t=Math.random){const n=()=>({tours:Math.min(ma.toursMax,Math.floor(t()*(ma.toursMax+1)))+.25,duree:Math.round(ma.dureeMin+t()*(ma.dureeMax-ma.dureeMin))});return{oiseau:{...n(),tours:ma.oiseau},lettres:Array.from({length:e},n)}}function Hie(e){return 1-(1-Math.max(0,Math.min(1,e)))**ma.freinage}function sR(e,t,n=.25){return t*n*4*Y3*(1-Hie(e))}const iR={ecart:5};function Yie(e){return Math.max(0,...e.lettres.map((t,n)=>n*iR.ecart+t.duree))}function Xie(e,t,n,o){return sR((t-e*iR.ecart)/o.duree,n,o.tours)}const _x=34;function Kie(e,t,n){return(e+t*Y3)*(1-xu(n/_x))}const Zie=34;function eae(e,t,n){if(!(n||!(t>=0&&t<Zie))){if(t<7){const o=bu(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const fm=60;function tae(e){return e===null||e<=0?1:1-2*je((e-10)/35)}function X3(e,t){return t.h>0?e.h/t.h:1}function nae(e,t,n,o){const r=X3(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of KD(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+od):d.x;f.push({t:"gate",x:i(p),w:od/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+XD)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function oae(e,t){return YD/X3(e,t)}function rae(e,t,n){const o=X3(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function sae(e){return xu(e/fm)}function iae(e){return je((e-fm*.4)/(fm*.6))}const Bt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function aR(){const e=Bt.touche-Bt.entre,t=Bt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Bt.entre,plane:Bt.entre+e*.38,freine:Bt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const cR=(22.4-12)/24,mo=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function Wg(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function jh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function $8(e){const t=Bt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Bt.ecart+n:e.oiseau.gauche-Bt.ecart-n,a={x:e.cible.x+8*Bt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function aae(e){return[[e.entre,Bt.battements],[e.plane-.06,Bt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function cae(e){return[[e.entre,Bt.ailes],[e.plane-.06,Bt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Bt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function lae(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Wc=1/240;class uae{constructor(t){this.scene=t}horaire=aR();signature="";phases=[];parcours=[];longueurs=[];ficelle=new BD;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+cR*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=aae(n),r=Math.ceil((n.fin-n.entre)/Wc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Wc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*mo(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Wc,a+=2*Math.PI*Wg(o,g)*Wc}const l=i[Math.round((n.touche-n.entre)/Wc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=$8(this.scene),d=[0];let h=jh(f,0);for(let m=1;m<=400;m++){const g=jh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Wc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=$8(o),i=Bt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=jh(r,c);const d=jh(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=Wg(cae(n),t);t>n.freine+.08&&t<n.touche&&(p=Bt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=Wg(lae(n),t)+p*Math.sin(h);const g=i*26*mo(n.touche-.02,n.touche+.06,t)*(1-mo(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*mo(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-mo(n.freine-.1,n.freine+.1,t)),b+=-13*mo(n.freine-.06,n.freine+.2,t)*(1-mo(n.touche-.1,n.touche,t));const w=mo(n.plane-.05,n.plane+.15,t)*(1-mo(n.freine-.15,n.freine,t))*mo(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;l+=Bt.balance*Math.sin(C)*w,b+=7*Math.cos(C)*w,y+=5*Math.cos(C)*w,m-=5*Math.cos(C)*w}else{const A=(k,S)=>t>=k?S*Math.exp(-(t-k)/.08)*Math.cos((t-k)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const C=(k,S,P)=>t>=k?S*Math.exp(-(t-k)/.28)*Math.sin((t-k)*P):0;if(b=C(n.touche,-11*i,13)+C(n.reTouche,Bt.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const k=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*k*k*(3-2*k),f=o.cible.y-9*i*4*k*(1-k)}else l=o.cible.x,f=o.cible.y;const E=mo(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=mo(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:l,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let I8=null;function fae(){return typeof Path2D>"u"?null:(I8??=zse.map(e=>new Path2D(e)),I8)}let Hc=null;function dae(e){return Hc??=document.createElement("canvas"),(Hc.width!==e.width||Hc.height!==e.height)&&(Hc.width=e.width,Hc.height=e.height),Hc.getContext("2d")}function hae(e,t,n,o,r){const s=fae();if(!s||t.fini)return;const i=dae(e.canvas);if(!i)return;const a=n/24,c=o/a,l=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+cR*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),l(i);const M=UD(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(ms(A.pts,A.ferme)));i.lineWidth=c*vo.tranche,i.stroke(new Path2D(ms(Gse))),i.globalCompositeOperation="destination-out";const x=new Path2D(ms(M.gomme,!0));i.lineWidth=c+2*xl.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),l(e),e.lineWidth=c*vo.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(ms(A.pts)));for(const A of M.bords)e.fill(new Path2D(ms(ND(A,c,c*vo.ecrit),!0)));e.translate(0,xl.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const Ao={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},pae='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',mae=44,lR=30,uR=34,fR=9;(Ao.texte.length-1)*fR+lR+uR;function gae(e,t){return`${e.poids} ${t}px ${pae}`}function dR(e,t,n){e.font=gae(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function _8(e,t,n,o,r){const s=dR(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function q8(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=dR(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*fR,p=Math.max(0,Math.min(1,h/mae)),m=Math.max(0,Math.min(1,(h-lR)/uR)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=l,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=H,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=H,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(l+y/2,n-A),e.rotate(b),e.translate(-(l+y/2),-(n-A))}x(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const gs=3,rd=20,O8=rd+rh.remontee,vu=rd+Uie,Hg=aR().fin*60,hR=vu-30,yae=12,bae=72,pR=60,xae=40,vae=90,Ve={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Ii=null,Kr=null,qx=null,mR=0,ce=0,ve="repos",Fe=!1,dm=0;const Ot=1/0;let Mu=Ot,wu=Ot,Ar=Ot,sf=-1,hm=0,gR=Math.random,Ha=rR([...Ao.texte].length,gR),sd=0,pm=0,Yg=null,pr=Ot,I2=Ot,sh=Ot,ih=Ot,mm=Ot,_2=!1,gm=null,Kn=null,_i=null,Po=null,Zo={x:0,y:0},id=!1,ad=!1,eo=null,af=!1,To=!1,K3=Ot,q2=0,E1=1,Ox=0,cf=null,cd=!1,qi=null,ld=!1;function _s(){return typeof matchMedia=="function"&&matchMedia(bd).matches}function Mae(){if(!To)return null;if(qi)return qi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const wae=56;function Tn(){const e=Kr?.width??0,t=Kr?.height??0,n=t>e,o=t/2,r=Mae();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+wae:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function yR(e){return e.h/2-11*gs-(e.port?56:22)}function bR(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Kr||!t)return null;const n=Kr.ctx,o=Ao.taille*e.titreEch,r=_8(n,e.cx,Ao,o,0),s=_8(n,e.cx,Ao,o,[...Ao.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*gs;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function U8(e,t){if(!Fe&&e<rd)return null;let n=t.cx,o=t.cy,r=gs,s;Fe?s=ZD():e<vu?s=Qie(e-rd,yR(t)):s=zie(e-vu,ve==="repos"),n+=s.dx,Fe||eae(s,e-Mu,_s());let i=0;if(e>=wu&&e<Ar){const h=e-wu;i=nR();const p=(h-$n.rotation)/$n.rotationDuree;!Fe&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Ar;if(a>=0&&!Fe&&Jie){i=Kie(hm,sf,a);const h=Math.abs(hm+sf*(Math.PI/2));if(h>.1&&a<_x){const p=a/_x;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-je(p*1.4)))}}else if(a>=0&&!Fe&&a<Ha.oiseau.duree){const h=a/Ha.oiseau.duree;i=sR(h,sf,Ha.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*je((h-.75)/.25))}ve==="calibre"&&e>=pr&&(n+=Zo.x,o+=Zo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Zo.x,Zo.y)/12)));const c=e-sh;!Fe&&c>=0&&c<pR&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-ih;if(f>=0&&Kn)if(f<Ve.elan){const h=je(f/Ve.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ve.elan)/(Ve.pose-Ve.elan)),p=xu(h);n=Kn.de.x+(Kn.vers.x-Kn.de.x)*p,o=Kn.de.y+(Kn.vers.y-Kn.de.y)*p,r=gs+(1-gs)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-je(h*2)}let d=o+s.dy*(r/gs)-s.saut*(r/gs)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function Aae(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=H,Tm(e,t.o.queue),e.fill(),t.o.rieur?b$(e):vd(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Cae(e,t,n){if(t.ombre<=0)return;const o=ce-rd;if(!Fe&&o>=0&&ce<vu){for(const[i,a,c]of jie(o,yR(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/gs),3.6*s*(t.s/gs),0,0,7),e.fill(),e.restore()}function kae(){const e=[],t=Math.min(Mu,ce);for(let n=vu+Ix+L1;n<t;n+=tR)e.push([n,.45]);return _s()||e.push([Mu+24,.35]),e}function Lae(e,t){const n=t.base+11*t.s+3;for(const[o,r]of kae()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=tt;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*bu(i)*(.6+l*.3)),n-2-6*bu(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function Eae(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function Sae(e,t){if(ce<wu)return;const n=(1-sd)*(1-Math.min(1,Math.max(0,ce-Ar)/10));if(n<=0)return;const o=ce-wu,r=Fe?-Math.PI/2:Vie(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=H,e.lineWidth=1,e.lineCap="round";const a=Fe?1:Math.min(1,o/$n.trace);if(e.setLineDash([a*640,9999]),Eae(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Fe?1:je((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=Ar)return;const c=Fe?{k:1,alpha:1}:Wie(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=H,e.fillStyle=H,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*je((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function Pae(e,t){if(ve==="calibre"&&ce>=pr){const r=ce-pr;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=H,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*bu(a),0,7),e.stroke(),e.restore()}return}const o=ce-sh;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-je(r),e.strokeStyle=H,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*bu(r),0,7),e.stroke(),e.restore()}}function Tae(e,t){const n=Kn?.cadre;if(!n)return;const o=je(t/.5),r=je((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=H,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let Ml=0,N8=-1;function xR(e){Math.abs(e-N8)<.004||(N8=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function Q8(e,t,n){Ml=1-(1-Ml)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function Z3(){if(!Kr)return;const e=Kr.ctx,t=Tn();e.clearRect(0,0,t.w,t.h),Ml=0;const n=ce-ih;let o=n>=0?1-je((n-Ve.voile[0])/(Ve.voile[1]-Ve.voile[0])):1;if(To){o=Math.min(o,1-je((ce-I2)/vae));const i=1-je((ce-K3)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Ml=1-(1-Ml)*(1-i*o),e.fillStyle=He,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&Q8(e,t,o),qx?.cacher()}else{const i=Fe?1:je(ce/50);cd=t.port&&_s(),qx?.dessiner(t.w,t.h,q2,i*.85,o,cd?"couche":"droit"),o>0&&Q8(e,t,o)}n>=0&&!To&&Tae(e,(n-Ve.cadre[0])/(Ve.cadre[1]-Ve.cadre[0]));const r=eo&&n<0?eo.etat(ce/60):null;if(Fe||ce>=O8){const i=Ao.taille*t.titreEch;if(n<Ve.titre[0]||!Kn?.titre)n<Ve.titre[0]&&q8(e,t.cx,t.titreY,Ao,i,Fe?1/0:ce-O8,af?0:1,Dae());else{const a=xu((n-Ve.titre[0])/(Ve.titre[1]-Ve.titre[0])),c=Kn.titre,l={...Ao,esp:Ao.esp+(c.esp-Ao.esp)*a};q8(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,af?0:1-je((a-.7)/.3))}}const s=U8(ce,t);if(s&&id===!1){if(Cae(e,s,t),n<0&&Lae(e,s),Sae(e,t),Pae(e,t),n>=Ve.elan&&n<Ve.pose+12){e.save(),e.fillStyle=tt;for(let i=1;i<=5;i++){const a=U8(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-je((n-Ve.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Aae(e,s)}r&&eo&&!r.fini&&!af&&(Nse(e,eo.ficelle.points(),eo.scene.taille/48,H),hae(e,r,eo.scene.taille,1.5,H)),xR(Ml)}function Dae(){const e=ce-Ar;if(!(Fe||!(e>=0)||e>Yie(Ha)))return t=>Xie(t,e,sf,Ha.lettres[t])}let Ux="";function vR(e){const t=D("accueilMot");if(!t)return;let n="",o="";ve==="tourne"?n="Tourne ton téléphone":ve==="calibre"&&ce>=pr?(n="Calibre ton téléphone",o="Appuie sur l’écran"):ve==="note"&&(n="C’est noté"),t.classList.toggle("attend",ve==="calibre"&&!Fe&&ce-pr<xae);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Ux)return;Ux=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Rae(){if(Tn().port&&_s()){MR();return}wR()}function MR(){ve="tourne",wu=ce,I2=Ot,Ar=Ot,sd=pm=0,Yg=null,cf=null,Po?.(),Po=_2?s7(e=>{if(ve!=="tourne")return;Yg??=e.roll,cf=e.roll-Yg;const t=Math.abs(cf);pm=Math.max(0,Math.min(1,(t-12)/30))}):null}function wR(){if(!_2||ld){jx(G8());return}ve="calibre",pr=ce+G8(),I2=pr,_i=new Fie,mm=Ot,Po?.(),Po=s7((e,t)=>{ve!=="calibre"||!_i||ce<pr||(_i.ajouter(e,t),mm=ce)})}function AR(e){if(!Ii||!Kr||ve==="depart"||ve==="parti")return;const t=!Fe&&_s()&&!e.port;if(t&&!To){const n=cd;cd=!1;const o=oR(PR());Ii.ouvrirApercu(n?(r,s)=>Bae(e,o,r,s):void 0),To=!0,K3=n?-Ot:ce,D("taw")?.classList.add("apercu","entree-titre"),kR()}else!t&&To&&(O2(),D("taw")?.classList.remove("apercu","entree-titre"),Ii.fermerApercu(),To=!1)}function j8(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Bae(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=j8("#tawCanvas",s,i),l=j8("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return qi={t:ce,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:nae(q2,a,f,t),allure:oae(a,f)}}const e5=()=>document.querySelector("#taw .g-cadre"),CR=()=>document.querySelector("#taw .g-bande");function kR(){if(!qi)return;const e=ce-qi.t,t=e5(),n=CR();if(e>=fm||!t){O2();return}const{canevas:o,ecran:r,origine:s}=qi,i=sae(e),a=rae(i,r,o),c=iae(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function O2(){qi=null,D("taw")?.classList.remove("liaison");const e=e5();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=CR();t&&(t.style.opacity="")}function Fae(e){const t=e5();if(!qi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function $ae(){const e=Math.max(0,ce-Ox);if(Ox=ce,Fe)return;const t=ve==="tourne"&&_2?tae(cf):1;E1+=(t-E1)*.3,q2+=YD*E1*e}let Nx=!1;function LR(e){const t=Nx&&!e.port;Nx=e.port,!(!t||!_s())&&(ve==="repos"||ve==="demande"||ve==="tourne")&&ER()}function ER(){hm=ve==="tourne"?nR():0,Ar=ce,sf=oR(PR()),Ha=rR([...Ao.texte].length,gR)}function G8(){return Ar===Ot?0:Math.max(0,Ar+Ha.oiseau.duree+yae-ce)}function SR(e){af=_s()&&!e.port&&ve!=="repos"&&ve!=="demande"}function Qx(){$ae(),LR(Tn()),AR(Tn()),kR(),ad&&ve==="repos"&&ce>=hR&&ym();const e=Tn();if(ve==="demande")gm!==null&&(Fe||_s()||ce-Mu>=24)&&Rae();else if(ve==="tourne")sd+=(pm-sd)*.3,e.port||(Ar===Ot&&ER(),Po?.(),Po=null,wR());else if(ve==="calibre"&&_i){if(e.port&&_s()){MR();return}const t=_i.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Zo={x:Zo.x+(n.x-Zo.x)*.3,y:Zo.y+(n.y-Zo.y)*.3},ce-pr>bae&&mm===Ot&&(Po?.(),Po=null,jx())}else if(ve==="note")ce-sh>=(Fe?20:pR)&&jx();else if(ve==="depart"){const t=ce-ih,n=D("taw");To&&t>=Ve.voile[0]&&n?.classList.remove("apercu"),t>=Ve.titreReel&&n?.classList.remove("entree-titre"),t>=Ve.bande&&n?.classList.remove("entree-bande"),t>=Ve.pose&&!id&&(id=!0,To?Yt.finApercu({garderTenue:ld}):Yt.envol()),t>=Ve.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ve.fin&&TR()}}function PR(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Iae(){if(ve!=="calibre"||!_i||ce<pr)return;const e=_i.reference(performance.now());e&&BY(e),ld=!0,Po?.(),Po=null,ve="note",sh=ce,Zo={x:0,y:0}}function jx(e=0){if(!Ii)return;if(ve="depart",ih=ce+e,To){Yt.choisirDepart(Ve.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Kn=Fae(z8);return}if(Fe){Ii.ouvrirVol(ld),Yt.envol(),id=!0,TR();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Ii.ouvrirVol(ld),Kn=z8()}function z8(){const e=Tn(),t=Yt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function TR(){ve="parti",xR(0),O2(),To=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(dm),Po?.(),Po=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Ii?.fermerAccueil()}function DR(e){if(ve==="parti"||(ce=Fe?ce+1:(e-mR)/1e3*60,Qx(),ve==="parti"))return;if(SR(Tn()),eo&&ce<Hg&&(eo.scene=bR(Tn())??eo.scene),eo?.avancerFicelle(ce/60),eo&&ce>=Hg){const n=eo.relaisFicelle();n&&eie(n)}Z3(),vR(Tn());const t=D("accueilJouer");t&&(t.disabled=ve!=="repos"),H3(ve==="repos"&&!ad&&(Fe||ce>=Math.max(vu,Hg))),dm=requestAnimationFrame(DR)}function ym(){if(!(ve!=="repos"||Die())){if(H3(!1),!Fe&&ce<hR){ad=!0,Pp();return}ad=!1,Mu=ce,ve="demande",gm=null,Pp().then(e=>{_2=e,gm=e,Fe&&Qx()}),Fe&&Qx()}}function _ae(){if(!Kr)return;Kr.measure(),Nx=Tn().port,cancelAnimationFrame(dm),Fe=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,mR=performance.now(),ce=0,ve="repos",Mu=wu=Ar=pr=I2=sh=ih=Ot,sd=pm=0,hm=0,af=!1,mm=Ot,gm=null,Kn=null,_i=null,id=!1,ad=!1,To=!1,K3=Ot,O2(),q2=0,E1=1,Ox=0,cf=null,cd=!1,D("taw")?.classList.remove("apercu"),Zo={x:0,y:0},Ux="",D("accueilMot")?.classList.remove("on"),ki.quitter(),um();const e=Fe?null:bR(Tn());eo=e?new uae(e):null,H3(Fe),Z3(),dm=requestAnimationFrame(DR)}function qae(e){Ii=e,qx=new qie(L("accueilFond")),Kr=ov(L("accueilCanvas"),()=>{ve!=="parti"&&(AR(Tn()),SR(Tn()),LR(Tn()),Z3(),vR(Tn()))}),L("home").addEventListener("click",ym),L("home").addEventListener("pointerdown",Iae),Cr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(ym(),!0),{section:"home"})}const Oae=new Set(["parfait"]),Uae=8e3;let Au=null,lf=0,go=null;function RR(){return Au?D(Au.section):null}function BR(){return!!RR()?.querySelector(".g-over.show")}function Nae(){go?.classList.remove("on")}function Qae(){if(lf=0,!Au||BR())return;const e=RR()?.querySelector(".g-cadre");e&&(go||(go=document.createElement("button"),go.type="button",go.className="link g-passe",go.textContent="Je passe",go.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),jae()})),go.parentElement!==e&&e.appendChild(go),go.offsetWidth,go.classList.add("on"))}function jae(){const e=Au;!e||BR()||e.passer()}function Gae(e){t5(),!Oae.has(e.key)&&(Au=e,lf=setTimeout(Qae,Uae))}function t5(){lf&&clearTimeout(lf),lf=0,Nae(),go?.remove(),Au=null}const bm=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function zae(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=bt.vie[0]+(bt.vie[1]-bt.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=bt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(bt.monte[0]+(bt.monte[1]-bt.monte[0])*a),M=bt.frein,x=bt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*bt.flotte*bm(f*2),C=t/l;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const Vae=bt.effrite+bt.vie[1],Jae={cote:150,haut:140,bas:260};let S1=null;function Gx(){S1?.boucle.stop(),S1?.cv.remove(),S1=null}function Wae(){return F1.map(e=>Gv(e,1))}function Hae(e,t){return bt.effrite*bm(e+(t-.5)*.25)}function Yae(e,t){const n=bm(e/(t*bt.vert));return{vire:n*n*(3-2*n),installe:bm(e/bt.installe)}}const Xae=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Kae(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Zae(e){if(Gx(),Kae())return!1;const t=nS(e,Jae);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let P=0;P<i.length;P++)m.push(a[P]*r+i[P]);const{morceaux:g}=K9(s,r,t.ch,m,{forme:"papier",petite:bt.petit*o,grande:bt.grand*o,long:bt.long},Math.random),y=eP(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const P of g)b=Math.max(b,Math.hypot(P.cx/o-h,(P.cy/o-p)*2));const M=Z9(g),x=Wae(),A=g.map((P,T)=>{const B=P.cx/o,F=P.cy/o,I=[0,0,0,0,0,0,0].map(()=>Math.random()),$=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:B,y:F,ox:h,oy:p,h:I},m:P,place:M.places[T]??{x:0,y:0},depart:Hae(Math.hypot(B-h,(F-p)*2)/b,Math.random()),teinte:$,papier:P.pixels.length>=o*o,parti:!1}}),w=Ab(s,r,g,M),C=Ab(s,r,g,M,P=>Xae(A[P]?.teinte??"#16160F"));if(!w||!C)return!1;let E=0;const k=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const P of A){const T=zae(P.p,E-P.depart);if(!T)continue;const B=bt.vie[0]+(bt.vie[1]-bt.vie[0])*P.p.h[2],{vire:F,installe:I}=Yae(E-P.depart,B),$=P.m,R=$.x1-$.x0+1,U=$.y1-$.y0+1,O=R/o,W=U/o,j=$.x0/o-P.p.x,Y=$.y0/o-P.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*I),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*I),F<1&&(n.globalAlpha=T.alpha*(1-F),n.drawImage(w,P.place.x,P.place.y,R,U,j,Y,O,W)),!(F<=0))if(P.papier){n.globalAlpha=T.alpha*F*(1-F),n.drawImage(C,P.place.x,P.place.y,R,U,j,Y,O,W),n.globalAlpha=T.alpha*F,n.fillStyle=P.teinte;const ee=$.long?2:3,le=$.long?4.5:3,z=O+(ee-O)*F,Q=W+(le-W)*F;n.fillRect(-z/2,-Q/2,z,Q)}else n.globalAlpha=T.alpha*F,n.drawImage(C,P.place.x,P.place.y,R,U,j,Y,O,W)}n.globalAlpha=1},S=oa({step(){E+=1e3/uo;for(const P of A)P.parti||E<P.depart||(P.parti=!0,y.retirer(P.m));return E<Vae?!0:(Gx(),!1)},draw:k});return oS(t,"zconfettis"),k(),S1={boucle:S,cv:t.cv},S.start(),!0}const ece=420,V8=280,tce=50,U2=380,n5=160,Yc=560,FR=180,$R=n5+20+U2,Xg=$R+FR,ai=n5+20+U2,zx=ece,nce=380,Kg=170,u0=1900,IR="rgba(22,22,15,0.08)",_R="var(--slow)",qR="var(--bouclier)",Dc=new Map,Vx=new Map;let $o=null,OR=null;function oce(e,t){for(const n of e)Dc.set(n.key,n);OR=t}function Jx(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function o5(){D("defiBanner")?.classList.remove("on")}let di=null,Cu=!1,uf=null,ci=null,r5="0%",xm="0%",Wx=0;function rce(){Cu&&N2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),uf=e.parentElement,!uf))return;ci=document.createElement("div"),ci.dataset.zspacer="1",ci.style.height=`${o.bottom-n.top}px`,ci.style.width="100%",ci.style.pointerEvents="none",uf.insertBefore(ci,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=IR};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Wx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";r5=a(s),xm=a(i),s&&(s.style.height="100%",s.style.background=_R),i&&(i.style.height="100%",i.style.background=qR,i.style.marginLeft="auto"),document.body.append(e,t),di=e,Cu=!0,Yt.holdGauges(!0)}function N2(){if(Cu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",r5],["tawWipeFill",xm]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??uf;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}ci?.remove()}D("zTimebar")?.remove(),Yt.holdGauges(!1),di=null,Cu=!1,uf=null,ci=null}let Mt=null,to=null,B0=null,Ul=null;function sce(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(Q2(),Mt=document.createElement("div"),Mt.id="zHud",Mt.style.left=`${o.left}px`,Mt.style.top=`${o.top}px`,Mt.style.width=`${o.width}px`,Mt.style.height=`${o.height}px`,to=t.cloneNode(!0),to.removeAttribute("id"),to.removeAttribute("aria-live"),to.style.left=`${r.left+r.width/2-o.left}px`,B0=n.cloneNode(!0),B0.removeAttribute("id"),B0.style.left=`${s.left+s.width/2-o.left}px`,Mt.append(to,B0),document.body.appendChild(Mt),document.body.classList.add("zhud"),Ul=e,e.style.visibility="hidden")}let s5=!1,ff=null;function ice(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function ud(){if(!s5||!Mt||!to)return;const e=parseFloat(Mt.style.left)||0,t=parseFloat(Mt.style.top)||0,n=e+(parseFloat(Mt.style.width)||0)/2,o=to.getBoundingClientRect().width,r=pt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?ice():0,a=s+i+o;to.style.left=`${n+a/2-o/2-e}px`,r&&pt.placer(n-a/2+s/2,t)}function ace(){if(i5(),!(!Mt||!to)){if(s5=!0,typeof ResizeObserver=="function"){ff=new ResizeObserver(()=>ud()),ff.observe(to);const e=pt.bloc();e&&ff.observe(e)}ud()}}function i5(){ff?.disconnect(),ff=null,s5=!1}function cce(){const e=Ul,t=Mt;bce(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${Kg}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${Kg}ms ease`,t.style.opacity="0"),Ul=null,window.setTimeout(()=>{Q2(),e&&(e.style.transition="",e.style.opacity="")},Kg)}function Q2(){i5(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Ul&&(Ul.style.visibility=""),Ul=null,Mt=null,to=null,B0=null}function a5(){return $o?Dc.get($o)??null:null}function c5(){const e=a5();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Hx(e){if(!di||!$o||c5())return;const t=a5();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(di.style.transition="top .30s cubic-bezier(.42,0,.18,1)",di.offsetWidth):di.style.transition="none",di.style.top=`${r.top}px`)}function Yx(e){if(!Mt||!$o||c5())return;const t=a5();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(Mt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Mt.offsetWidth):Mt.style.transition="none",Mt.style.top=`${o.top}px`,ud())}function J8(){Hx(!1),Yx(!1)}function W8(e){return e.filter(t=>t==="plein").length}function H8(e,t){ae(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function lce(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function uce(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const fce={diamonds(e){if(!to)return;const t=to;if(t.classList.contains("dia")){const n=W8(lce(t));H8(t,e),W8(e)>n&&uce(t),ud();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),H8(t,e),t.style.opacity="1",ud()},170)},entame(e){pt.entamer(e)},time(e){const t=di?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||K.miseGardee)&&pt.acquire(),Pce()}};function dce(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function hce(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function pce(){const e=Yt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Yt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Yc}ms ${s}`,`top ${Yc}ms ${s}`,`font-size ${Yc}ms ${s}`,`letter-spacing ${Yc}ms ${s}`,`text-indent ${Yc}ms ${s}`,`font-weight ${Yc}ms ${s}`].join(", "),r.style.left=`${hce(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function mce(){const e=D("tawLives");e&&co(".heart",e).forEach((t,n)=>{const o=90+n*tce;t.style.transition=[`transform ${V8}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${V8}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function gce(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=n5+20+U2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function yce(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Wx>0?Wx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${ai}ms ease`,f.style.backgroundColor=IR;n.style.transition=`background-color ${ai}ms ease, width ${ai}ms ${r}`,n.style.backgroundColor=_R,n.style.width=r5,o.style.transition=[`background-color ${ai*.6}ms ease`,`width ${ai}ms ${r}`,`margin-left ${ai}ms ${r}`].join(", "),o.style.backgroundColor=qR,o.style.width=xm,o.style.marginLeft=`calc(100% - ${xm})`}function bce(){const e=D("tawLives");if(e)for(const t of co(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function xce(){const e=D("tawLives");if(e)for(const t of co(".heart",e))t.style.transition=[`transform ${zx}ms cubic-bezier(.42,0,.2,1)`,`opacity ${zx*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function vce(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${U2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Mce(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${ai}ms ease`,t.style.opacity="1")}}function ku(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of co(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Cu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of co(".zmorph-title"))o.remove()}let Xx=null;function UR(e="taw"){fd();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Xx=o}function fd(){Xx?.remove(),Xx=null}let Kx=null;function wce(e,t,n){if(l5(),!e||!t||!(t.width>0))return;const o=Ace(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),Kx=o,n?Zae(o):nP(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${nce}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Ace(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of co("[id]",t))n.removeAttribute("id");for(const n of co("button",t))n.remove();return t.className="zover",mq(t),t}function l5(){Kx?.remove(),Kx=null}function Cce(){N2(),Q2(),fd(),l5(),ku(),document.body.classList.remove("zdefi")}let wl=null;const kce="(orientation: landscape) and (max-height: 500px)";function Lce(e){const t=Dc.get(e);if(!t)return;if(u5(),Mt){ace();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;wl=document.createElement("div"),wl.className="zscore-slot",n.insertAdjacentElement("afterend",wl);const o=wl,r=pt.origine();window.matchMedia(kce).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>pt.toEl(o))}function u5(){i5(),wl?.remove(),wl=null}function Ece(e){if(Vx.has(e.key))return;const t=D(e.againButtonId);Vx.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function NR(e){const t=Dc.get(e),n=Vx.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function Sce(e,t=1){const n=Dc.get(e),o=OR;if(!n||!o)return;$o=n.key,Ece(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),d5()},r.style.display="none"),ta("defi"),K.begin(n.key,t),Ct.ramasser(n.key,t),K.setPresenter(fce),document.body.classList.add("zdefi"),o5();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),K.setInjecting(!0),o(n.key),K.setInjecting(!1),n.begin(),Gae(n);const l=D(n.section);l&&!Jx()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),Lce(n.key),requestAnimationFrame(()=>{Hx(!0),Yx(!0)}),setTimeout(()=>{Hx(!1),Yx(!1)},430)};if(Jx()){i();return}dd(!0),setTimeout(()=>dd(!1),Xg+480),rce(),UR(),eH(),dce();const a=pce();mce(),n.key==="parfait"?vce():gce();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{sce(),s&&(s.style.transition=`opacity ${FR}ms ease`,s.style.opacity="0")},$R),setTimeout(fd,Xg+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(ku,320)):setTimeout(ku,120)},Xg)}let df=0;function f5(){df&&window.clearTimeout(df),df=0}function Pce(){f5(),df=window.setTimeout(()=>{df=0,d5()},dq)}function dd(e){document.body.classList.toggle("zbascule",e)}let vm=!1,Zx=[];function Tce(){for(const e of Zx)clearTimeout(e);Zx=[],vm=!1}function d5(){if(f5(),!$o||vm)return;const e=$o,t=Dc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;t5(),t?.stop(),NR(e);const r=K.erreurs,s=K.miseGardee,i=K.end();if(Ct.clore(i&&r===0),K.setPresenter(null),o5(),Jx()||!Cu){fd(),Y8(e,i,0,r,s),N2(),Q2(),ku();return}vm=!0,dd(!0),UR(t?.section),wce(n,o,i),Y8(e,i,u0,r,s),ku(),cce(),Zx=[window.setTimeout(()=>{e==="parfait"?Mce():yce()},u0-ai),window.setTimeout(xce,u0-zx),window.setTimeout(()=>Dce(),u0),window.setTimeout(fd,u0+380)]}function Y8(e,t,n,o=0,r=t){const s=Dc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(L("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-iP):0;a>0?window.setTimeout(()=>pt.evaporate(),a):pt.evaporate()}u5(),$o=null,Yt.resumeFromInjection(t,n,o,r)}function Dce(){vm=!1,dd(!1),N2(),l5(),ku()}function Rce(){Tce(),CW(),Gx(),Yt.arreterSpectateur(),f5(),dd(!1),t5(),Cce(),pt.kill(),u5(),$o&&(NR($o),$o=null),K.end(),Ct.clore(!1),K.setPresenter(null),o5()}let X8=!1;function Bce(){X8||(X8=!0,KQ(),window.addEventListener("resize",J8),window.addEventListener("scroll",J8,{passive:!0}),Cr(e=>e.key!=="Enter"||!$o||!c5()?!1:(e.preventDefault(),e.stopPropagation(),d5(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const j2=[Gee,rte,Qte,tne,Qne,Bse,ase],h5=["home","taw",...j2.map(e=>e.section)],QR={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Fce(){for(const e of h5){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function G2(){$ce();for(const e of j2)e.stop();K.injecting?Yt.suspend():(Yt.stop(),pt.kill())}function jR(e){Fce(),e==="home"?L("home").style.display="":L(e).classList.add("show"),document.title=QR[e]??"Déclic"}function P1(){Rce(),G2(),jR("home"),_ae()}let hf=0;function $ce(){hf&&window.clearTimeout(hf),hf=0,mr("main").classList.remove("cede")}function Ice(){if(hf)return;const e=mr("main");if(K.injecting||document.body.classList.contains("zbascule"))return P1();e.classList.remove("monte"),e.classList.add("cede");const t=nv(e);if(!(t>1))return P1();hf=window.setTimeout(()=>{P1(),e.classList.add("monte")},t)}function _ce(e){G2();for(const t of h5)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Yt.preparer({garderTenue:e})}function qce(e){G2();for(const t of h5)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Yt.apercu(e)}function Oce(){Yt.stop(),L("taw").classList.remove("show")}function Uce(){L("home").style.display="none",document.title=QR.taw??"Déclic"}function Nce(e){const t=j2.find(n=>n.key===e);t&&(G2(),jR(t.section),t.begin())}function Qce(){qae({ouvrirVol:_ce,ouvrirApercu:qce,fermerApercu:Oce,fermerAccueil:Uce}),oce(j2,Nce);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Ice);const e=mr("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let us=null,Zg=null;function jce(e){if(!IV()||fz())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();N.origine.x=n.left+t.clientLeft-o.left,N.origine.y=n.top+t.clientTop-o.top}function Gce(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function zce(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const GR=30,Vce=3;let K8=GR,Z8="",eC=null;function Jce(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Vce)}function Wce(e){if(++K8<GR)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[..._V(),n,t.width,t.height];if(!Jce(eC,o)||j$())return;K8=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=zce(t.height,n,i);r=Gce(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(eC=o,r!==Z8&&(Z8=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function ey(){if(us){jce(us.ctx.canvas);const e=lC(),t=e?performance.now():0;UV(us.ctx,us.width,us.height),e?.("lavis",performance.now()-t),dz(),Wce(us.ctx)}kq()}function Hce(){if(Zg)return;const e=L("lavisFond");us=ov(e,(t,n)=>{N.largeur=t,N.hauteur=n,ey()}),N.largeur=us.width,N.hauteur=us.height,hb(),document.addEventListener("visibilitychange",()=>{document.hidden||hb()}),Zg=oa({step:wV,draw:ey}),Zg.start(),ey()}const Yce=8,Xce=90;function Kce(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Yce&&n<=Xce?n:0}function Zce(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function tC(e=Zce()){document.documentElement.classList.toggle("ampute",Kce(e)>0)}let nC=!1;function ele(){nC||(nC=!0,tC(),window.addEventListener("resize",()=>tC()))}function tle(){HR(),Yt.install(),Nee(),tte(),Ote(),Kte(),One(),ise(),Tse(),uL({onLaunch:Sce}),Yt.features.relics=!0,Bce(),Ose(),Hce(),ele(),Qce(),Bie(ym),P1(),document.documentElement.classList.add("pret"),GT().catch(()=>{})}tle();ev(()=>import("./essai-2XTLyRe0.js"),[],import.meta.url).then(e=>e.installEssai());export{xle as A,d5 as B,Ge as C,f4 as D,XI as E,p4 as F,Ql as G,mp as H,eJ as I,tJ as J,nle as K,xv as L,Nc as M,_b as N,Vi as O,Cc as P,vv as Q,X7 as R,uo as S,ole as T,mle as U,Co as V,dle as W,lle as X,ile as a,ale as b,cle as c,JI as d,W1 as e,K as f,hle as g,ble as h,fle as i,ple as j,ae as k,WG as l,ule as m,rle as n,HI as o,sle as p,Ik as q,gle as r,yle as s,YI as t,j2 as u,ac as v,u as w,ym as x,D as y,IG as z};
