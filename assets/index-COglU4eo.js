(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const QT="modulepreload",NT=function(e,t){return new URL(e,t).href},d3={},Yb=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=NT(f,o),f in d3)return;d3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":QT,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},_u=[];function GT(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function jT(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function ir(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&jT(i.target)?!1:e(i),priority:n};return _u.push(s),_u.sort((i,a)=>a.priority-i.priority),()=>{const i=_u.indexOf(s);i>=0&&_u.splice(i,1)}}let h3=!1;function zT(){h3||(h3=!0,document.addEventListener("keydown",e=>{for(const t of _u)if(!(t.section!==null&&!GT(t.section))&&t.handler(e)===!0)return},!0))}function _i(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Cp(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let bl=null,Fh=null;const B0=new Map;function Xb(e){bl=e,B0.clear(),Fh=e===null?null:_i(Cp(`${e}:depart`))}function p3(){return bl!==null}function Ii(e){if(bl===null)return;const t=B0.get(e)??0;B0.set(e,t+1),Fh=_i(Cp(`${bl}:${e}:${t}`))}function $h(e){if(bl===null)return Math.random;const t=B0.get(e)??0;return B0.set(e,t+1),_i(Cp(`${bl}:${e}:${t}`))}function $e(){return Fh?Fh():Math.random()}const G6="zephyr:",j6=new Map;function Kl(e){try{return localStorage.getItem(G6+e)}catch{return j6.get(e)??null}}function Tf(e,t){try{localStorage.setItem(G6+e,t)}catch{j6.set(e,t)}}function n0(e){const t=Kl(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function Wm(e,t){const n=Math.max(0,Math.floor(t));return n<=n0(e)?!1:(Tf(`best:${e}`,String(n)),!0)}function z6(e){const t=Kl(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function VT(){return z6("reussis")}function JT(e){Tf("reussis",JSON.stringify(e))}function WT(){return Kl("reussis")!==null}function HT(){return z6("bandes")}function YT(e){const t=Kl(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function XT(e,t){Tf(`vus:${e}`,JSON.stringify(t))}function KT(){const e=Kl("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function ZT(e){Tf("carnet",JSON.stringify(e))}function eD(){const e=Kl("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function m3(e){Tf("jour",JSON.stringify(e))}const xl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Df(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const tD=.2,It=3;function V6(e,t){const n=Math.max(0,It-Math.max(0,Math.floor(t)));return Math.round(e*n/It)}const qi=It;function ac(e,t=qi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function cc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function cs(e){return e.length>=qi}function Zl(e){return cs(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let gu=null;const og=new Set;function Hm(e,t=null){if(de.active)for(const n of og)n({signal:e,cible:t})}const Qc=new Map;function g3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!xl.includes(n)||o-t<1||Qc.set(n,Df(o-t))}WT()?g3(VT(),0):g3(HT(),1);function y3(){JT(Object.fromEntries(Qc))}let Ym=!1;const Y={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return Qc.get(e)??0},jour(e){Ym=e},get duJour(){return Ym},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<It},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&gu?.verdict(e),Hm(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min(It,de.erreurs+Math.max(1,Math.floor(n))),gu?.entame(de.erreurs)),Hm(e,t)},ecouter(e){return og.add(e),()=>og.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!Ym&&de.level>(Qc.get(de.game)??0)&&(Qc.set(de.game,de.level),y3()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){Qc.clear(),y3()},setPresenter(e){gu=e},showDiamonds(e){de.active&&gu?.diamonds(e)},showTime(e){if(!de.active)return;gu?.time(e),e<=0&&(de.ecoule=!0);const t=e<=tD;t!==de.chronoBas&&(de.chronoBas=t,Hm(t?"chrono-bas":"chrono-repris"))}},J6=["pixele","carte"],nD=5,rg=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),sg=()=>Array.from({length:nD},rg),Or=new Map,Nc=new Map,ra={pixele:[],carte:[]};let es=null,Js={n:0,nuls:0},Wi=null;function Hn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function b3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function oD(e){if(!Array.isArray(e))return rg();const t=Hn(e[0]);if(t===0)return rg();const n=Hn(e[2]),o=n>0?b3(e[3]):0;return{joues:t,gagnes:Math.min(t,Hn(e[1])),n,somme:o,meilleur:n>0?Math.min(b3(e[4]),o/n):0}}function rD(){const e=KT(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!xl.includes(i)||!Array.isArray(a))continue;const c=Hn(a[0]);c!==0&&Or.set(i,{ramassees:c,gagnees:Math.min(c,Hn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!xl.includes(i)||!Array.isArray(a))continue;const c=sg().map((u,f)=>oD(a[f]));c.some(u=>u.joues>0)&&Nc.set(i,c)}const o=e.vol;Array.isArray(o)&&(es={duree:Hn(o[0]),score:Hn(o[1]),distance:Hn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Hn(r[0]);Js={n:i,nuls:Math.min(i,Hn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of J6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");ra[i]=[...new Set(c)].slice(-600)}}rD();function gc(){ZT({reliques:Object.fromEntries([...Or].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Nc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...es?{vol:[es.duree,es.score,es.distance]}:{},...Js.n>0?{vols:[Js.n,Js.nuls]}:{},reconnus:ra})}const wt={ramasser(e,t=1){const n=Or.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Or.set(e,n);let o=null;if(!Y.duJour){const r=Nc.get(e)??sg();Nc.set(e,r),o=r[Df(t)-1]??null,o&&o.joues++}Wi={jeu:e,cumul:o},gc()},clore(e){const t=Wi;if(Wi=null,!t||!e)return;const n=Or.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),gc()},mesurer(e,t){const n=Wi?.jeu===e?Wi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,gc())},reconnaitre(e,t){Wi?.jeu!==e||ra[e].includes(t)||(ra[e]=[...ra[e],t].slice(-600),gc())},compte(e){return Or.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Nc.get(e)??sg()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Or.get(e)?.ramassees??0)>0},noterVol(e){es={duree:Hn(e.duree),score:Hn(e.score),distance:Hn(e.distance)},Js.n++,es.score===0&&Js.nuls++,gc()},get vols(){return{...Js}},get dernierVol(){return es},get ramassees(){let e=0;for(const t of Or.values())e+=t.ramassees;return e},reconnus(e){return ra[e]},oublier(){Or.clear(),Nc.clear(),es=null,Js={n:0,nuls:0};for(const e of J6)ra[e]=[];Wi=null,gc()}};function C(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function er(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function ao(e,t=document){return Array.from(t.querySelectorAll(e))}function qa(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function Kb(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function se(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function x3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function sD(e){return Cp(`zephyr:${e}`)}function v3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function Xm(e){const t=eD();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:v3(t.meilleur),essais:v3(t.essais)}}let qr=null;const ii={get actif(){return qr!==null},armer(e=new Date){qr=x3(e)},quitter(){qr=null},commencer(){if(qr===null)return null;const e=Xm(qr);return m3({...e,essais:e.essais+1}),sD(qr)},finir(e){if(qr===null)return!1;const t=Xm(qr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(m3({...t,meilleur:n}),!0)},resultat(e=new Date){return Xm(qr??x3(e))}},iD=.5;function aD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*iD));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function cD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function _h(e,t,n,o=$e){const r=YT(e),s=aD(t,n,p3()?M3(e):r,o);return p3()&&M3(e).push(n(s)),XT(e,cD(r,n(s))),s}const ig=new Map;function M3(e){let t=ig.get(e);return t||ig.set(e,t=[]),t}function lD(){ig.clear()}const uD=520,fD=460;function Zb(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||uD,d=e.clientHeight||fD,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let W6=null;function vse(e){W6=e}function H6(){return W6}const ar=60,Gc=1e3/ar,w3=5,dD=600,A3=.01,hD=1e-6;function pD(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function mD(e){const t=pD(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=Gc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<A3*i)return Gc/i;const a=r/Gc,c=Math.round(a);return c>=2&&Math.abs(a-c)<A3*c?Gc*c:r}function Ui(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=dD;)s-=r.shift();const h=mD(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Gc+hD);g>w3?(g=w3,o=0):o=Math.max(0,o-g*Gc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function gD(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const ag=new Set;let k3=!1;function C3(){for(const e of ag)e()}function ex(e){return ag.add(e),yD(),()=>ag.delete(e)}function yD(){k3||(k3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&C3()}),window.addEventListener("blur",C3))}const Te=7,Tt=4,ge=36,sn=0,ai=3,Y6=.7,F0={largeur:655,hauteur:323,min:.85,max:1.5},pa={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},tx={reaction:12,allure:.8},cg={garde:40},st={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},Ih={attente:300,descente:800,lecture:700},ct={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},X6=58,nx=460,an={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},L3={pas:30,devant:40},E3=.35,bD=1.6,xD=6,Xd=70,vD=55,MD=1.4,xd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},K6=6,yn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},ne={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Yt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Hi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},Z={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},lg=5,wD=1500,AD=2400,kD=1e3,CD=1300,LD=1.2,ED=.82,SD=1200,Z6=1200,PD=60,TD=60,DD=8,RD=80,fn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},e8=26,qh=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],t8={devant:.55,teinte:.87},Ye={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},mt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},n8="500",BD=46,FD=.78,o8="0.022em",H="#16160F",Ne="#FBFBF9",r8="#0F6435",Lp="#962F11",$D="#006467",Ua="#9468BF",Ai="#12649A",eu="#008A8E",vl="#44A766",Oa="#BB8D0C",Ep=1.9,Fr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},wr={...Fr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Rf="#AF484D",ci={large:.9,encre:.25,opacite:.6},Sp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},S3=14.4,_D=240,ID=2700,ug={jusqua:25,ecart:.15,voisins:2},qD=25,rn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},mr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},Uh={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},to={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},Ws={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Pe={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},Km={bouffees:3,ecart:6},Ze={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Ot={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},ox=22,Kn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},At="#9A9A90",rx=360,o0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},UD=1800,OD=2700,Gt={dur:rx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},et={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Le={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ut={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},oo={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},QD={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},ND={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Ct={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},vn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},jt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Rt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},gn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},rs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},K={montee:30,effondrement:2.5,entree:1.5,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:.15,marge:.05,eteint:1.2},x:.62,y:.33},Qa={fenetres:{ciel:[0,30],m0:[1.5,30],m1:[3.5,30],m2:[7,30],m3:[9.5,30],obstacles:[14.5,30],cadre:[14.5,30],bandeau:[14.5,30]},douceur:2.5,proche:1},Yi={de:20,fin:32.5,zoom:2.5,courbe:2},_n={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65},We={sens:1,onde:.07,lobes:2,harmonique:3,poids:[.65,.35],vague:1.1,contre:1.7,tourbillon:1.2,attaque:.5,anneaux:16,spirale:1,gain:2.4,monte:.25,tours:2,elan:2.2,retombe:.75},s8={a:360,garde:40},P3={debut:1.85,echelon:.8,fondu:.3},be={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:P3,cadre:{debut:P3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},ts={fil:.3,filLargeur:1.2,anneau:0,anneauPart:.08,anneauLargeur:12,lumiere:[252,250,242],pluie:[2,14]},li=1/3,Ae={pas:[3,4.2,5.8,8],densite:1,bouge:.6,hasardAllure:60,vu:12,part:[.08,li,.25,li],etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15,avant:{part:.1,des:.02,densite:2.5,envol:li}},Qn={pas:[2.5,14],taille:1,bouge:.6,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.05},zephyr:.01,echos:!1},Ue={voyage:3.2,tourne:1.1,desordre:.75,aplati:.55,flotte:22,bouchee:.35,pouls:.012,poulsMax:1.2,aireBouchee:300,aireDuBandeau:80,echoAire:25,efface:{part:.6,de:.35,a:.7,fondu:.15,crans:4,taille:.4}},qe={miettes:{pas:2,duree:1.4,dureeReste:.5,proche:.7,courbe:.5},bordCoeur:.57,eclats:{n:Math.round(320*li),marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.56,rouge:.42},fil:{points:26,iterations:3,libres:2.4,part:.82,tous:4.2,tire:[180,700],tireEn:6,ondule:40,pesanteur:90,amorti:.985,mange:.85,mangeMin:4,mince:.9,minceEn:2,vide:2,miettes:{des:.2,part:.8,courbe:1.3,morceaux:4}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:li,densite:1}},Ge={obstacles:{eclat:.25,pres:20,bord:12,margeSphere:4,avale:.2,absorption:{marge:4,chute:.7}},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:[3.5,9],bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:.2,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Sr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Ve={pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,de:.04,puissance:3,reforme:Sr.reforme*Sr.duree,course:.7,lisere:.7,lisereA:.75,revient:.5,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},z={vitesse:3.15,rotation:.7,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,eclaire:.16,verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.3,entree:6,sansTrou:12.75,marge:.6,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},Jt={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ombre:.35,ecrase:.04,cahots:.025,tremble:.05},Ar={evenements:4,pentes:.4,douceur:11,droit:14.5,courbe:.7,glisse:.7,leve:.35,finSansTrou:4},mo={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:.45,plafond:1.5},Me={prime:240,blanc:.9,parait:.7,paraitEn:.6,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,relief:{long:9,angle:40}},Ut={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6"};function Pp(e,t=$e){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Ht(e){return Pp(e.slice())}function GD(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[$e()*e.length|0]}function Po(e,t){return e+($e()*(t-e+1)|0)}function ro(e,t){return e+$e()*(t-e)}const jD=Math.PI*2,i8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Oh=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function a8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function c8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return a8();const o=Oh(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function l8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function zD(e){const t=Oh([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=Oh([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=i8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function u8(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function sx(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=i8(r,s);return[i[0]/z.boule,i[1]/z.boule,i[2]/z.boule]}function T3(e,t,n,o=0){l8(c8(t,n),e,e),o%60===0&&zD(e)}function VD(e,t,n){const o=new Float64Array(9);return l8(c8(t,-n),e,o),o}function D3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const Zm=(()=>{const e=Jt.couture.forme,t=1-e,n=[];for(let o=0;o<Jt.points;o++){const r=o/Jt.points*jD;n.push(Oh([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function JD(e){return e<.25?0:e<.55?1:2}function WD(e,t){const n=[[],[],[]],o=Zm.length;let r=D3(e,Zm[o-1]);for(let s=0;s<o;s++){const i=D3(e,Zm[s]);i[2]>0&&r[2]>0&&n[JD(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const R3=3,B3=10;function jr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const HD=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],YD=(e,t)=>(e%t+t)%t;function XD(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[YD(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&HD.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,b=M=>f+(h-f)*M;for(let M=0;M<R3;M++){const x=(M+.25+.5*jr(e,c,g,M))/R3,w=.06+.05*jr(e,c,g,M+7),A=.12+.2*jr(e,c,g,M+3),k=y(x)+(c+.5-y(x))*A*2,L=b(x)+(.5-b(x))*A*2;s.push(y(x-w),b(x-w),k,L,y(x+w),b(x+w))}for(let M=0;M<B3;M++){const x=(M+jr(e,c,g+30,M))/B3,w=y(x),A=b(x),k=c+.5-w,L=.5-A,E=Math.hypot(k,L)||1,T=(jr(e,c,g+40,M)-.5)*1.1,P=Math.cos(T),S=Math.sin(T),I=(k*P-L*S)/E,$=(k*S+L*P)/E,B=.06+.12*jr(e,c,g+50,M);i.push(w,A,w+I*B,A+$*B);for(const F of[.4,.7]){const R=w+I*B*F,q=A+$*B*F;for(const _ of[-.7,.7]){const U=Math.cos(_),O=Math.sin(_);i.push(R,q,R+(I*U-$*O)*B*.35,q+(I*O+$*U)*B*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const ix=Math.PI/2,ax=Math.PI/4,f8=e=>Ar.douceur*Math.abs(e)/ix;function KD(e){return e.k==="g"?f8(e.a):e.a>0?mo.bosseLong:mo.plongeLong}function d8(e){return(e.a>0?mo.bosse+mo.fond:-8)*Math.PI/180}const vd=12;function h8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){n.push({len:e.d[o]??0,dth:0,dps:0});const r=e.v[o];if(!r)break;if(r.k==="g"){const s=f8(r.a);n.push({len:s,dth:r.a/s,dps:0})}else{const s=Me.relief,i=(t?s.long:KD(r))/vd,a=t?Math.sign(r.a)*s.angle*Math.PI/180:d8(r);for(let c=0;c<vd;c++){const u=a*(Math.sin(Math.PI*(c+1)/vd)-Math.sin(Math.PI*c/vd));n.push({len:i,dth:0,dps:u/i})}}}return n}function ZD(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of h8(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function cx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return ZD(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function p8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const eR=()=>[ax,ix];function m8(e){const t=eR();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function g8(e){const t={k:"p",a:e()<mo.bosses?1:-1};return t.a=d8(t),t}const y8=e=>e()<Ar.pentes?g8(e):m8(e);function tR(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function nR(e){const t=Ar.evenements;let n={v:[],d:[]};for(let o=0;o<100;o++){n={v:[],d:[]};for(let r=0;r<t;r++)n.v.push(y8(e));n.v.some(r=>r.k==="p")||(n.v[Math.floor(e()*n.v.length)]=g8(e)),n.v.some(r=>r.k==="g")||(n.v[Math.floor(e()*n.v.length)]=m8(e));for(let r=0;r<=t;r++)n.d.push(Ar.droit*(.6+.8*e()));if(!p8(cx(n,.5,!0)))return n}return tR(n),n}const fg=e=>e.k==="g"?`g${Math.round(e.a/ax)}`:e.a>0?"m":"d";function F3(e){return e.v.map(fg).join(",")}const yu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Kd=(e,t)=>e[Math.floor(t()*e.length)];function e2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function $3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const _3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function oR(e,t,n){switch(e){case"miroir":{const o=yu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>fg(t.v[s])!==fg(t.v[s+1]));if(!o.length)return null;const r=Kd(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(e2(t,Math.floor(n()*t.v.length)),t);case"plus":return $3(t,Math.floor(n()*(t.v.length+1)),y8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=yu(t,"g");if(!o.length)return null;const r=t.v[Kd(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?ax:ix),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=yu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=yu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())e2(t,r);return t}case"deplacee":{const o=yu(t,"p");if(!o.length||t.v.length<2)return null;const r=Kd(o,n),s=t.v[r];e2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return $3(t,i,s),t}}}const rR=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function sR(e,t){const n=new Set([F3(e)]),o=[],r=Pp([..._3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Kd(_3,t),a=oR(i,rR(e),t);if(!a)continue;const c=F3(a);n.has(c)||p8(cx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const Md=.05;function iR(e){const t=h8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/Md)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*Md<=a+f;i++){const p=Math.max(0,i*Md-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:Md,longueur:n}}function b8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function dg(e,t){return b8(e.caps,e.ds,t)}function Qh(e,t){return b8(e.pentes,e.ds,t)}const x8=Math.PI/180,t2=.05;function aR(e,t){return Qh(e,t)-mo.fond*x8}function cR(e,t){const n=z.vitesse,o=mo.allureFond*n,r=mo.gravite*Math.sin(mo.fond*x8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=mo.plancher*n,a=mo.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function lR(e,t,n){const o=t-z.profondeur,r=Math.max(2,Math.ceil(o/t2)+2),s=new Float64Array(r);let i=0,a=z.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+cR(a,aR(e,f+z.profondeur-z.entree))*n);for(;c+1<r&&(c+1)*t2<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:t2,pas:u}}function Tp(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const V=1/60,Nh=Math.PI*2,$0=(e,t)=>(e%t+t)%t,Bf=(e,t,n)=>Math.max(t,Math.min(n,e));function uR(e=z.vitesse){const t=e/z.longueur;return z.rotation*z.cases/t*z.marge}function v8(e,t=!1,n=0){const o=nR(e),r=sR(o,e).map(d=>d.chemin),s=Pp([o,...r],e),i=iR(o),a=z.entree+i.longueur,c=lR(i,a,V);let u=z.sansTrou;for(let d=Math.round(n/V);d>0;d--)u+=Tp(c,u-z.sansTrou)*V;const f={avance:0,vitesse:z.vitesse,tour:0,vitesseTour:0,roulis:0,balle:a8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:o,table:i,fin:a,allure:c,traces:s,iVrai:s.indexOf(o),sortie:-1,sansTrou:u,elan:null};return f.sure=f.sureCible=Math.floor(M8(f)),lx(f),f}function Aa(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function yc(e,t,n){const o=Aa(e,t);return!!o&&o.trous[$0(Math.floor(n),z.cases)]===1}function M8(e){return $0(-Math.PI/2+e.roulis-e.tour,Nh)/(Nh/z.cases)}function w8(e){return(e.avance+z.profondeur)/z.longueur}function A8(e){return e.avance+z.profondeur-z.entree}function fR(e,t){const n=z.densite,o=Math.max(2,Math.round(7*(1.3-n))),r=Bf(Math.round(1.6-1.2*(n-.5)),0,3),s=e.alea(),i=a=>{e.motifs.push({motif:a,i:0,parti:!1})};if(s<.45)i({type:"calme",n:Math.ceil(o/2)}),i({type:"epars",n:Math.round(6+8*n),demi:1,p:.08+.22*n});else if(s<.6)i({type:"calme",n:Math.ceil(o/2)}),i({type:"spirale",n:10,demi:r+1,pas:(e.alea()<.5?-1:1)*t*.5});else{const a=Math.max(1,Math.floor(t*o*.8));i({type:"calme",n:o,cible:Math.round((e.alea()*2-1)*a)}),i({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:r})}}function dR(e,t){const n=z.cases,o=new Uint8Array(n),r=t*z.longueur;if(r<Math.max(z.entree,e.sansTrou)||r>e.fin-Ar.finSansTrou)return{trous:o,sure:Math.round(e.sure),givre:null};const s=uR(Tp(e.allure,r-z.profondeur));e.motifs.length||fR(e,s);const i=e.motifs[0];i.parti||(i.parti=!0,i.motif.type==="calme"&&i.motif.cible!==void 0&&(e.sureCible=e.sure+i.motif.cible));const a=Math.round(e.sure);if(i.motif.type==="spirale"&&(e.sureCible=e.sure+i.motif.pas),i.motif.type==="epars"&&e.alea()<.15&&(e.sureCible=e.sure+(e.alea()*2-1)*s*3),e.sure+=Bf(e.sureCible-e.sure,-s,s),i.motif.type==="epars")for(let u=0;u<n;u++)e.alea()<i.motif.p&&(o[u]=1);else(i.motif.type==="rangee"||i.motif.type==="spirale")&&o.fill(1);const c=Math.round(e.sure);if(i.motif.type!=="calme"){const u=Math.floor(n/2),f=$0(c-a+u,n)-u;for(let d=Math.min(0,f)-i.motif.demi;d<=Math.max(0,f)+i.motif.demi;d++)o[$0(a+d,n)]=0}return i.i++,i.i>=i.motif.n&&e.motifs.shift(),{trous:o,sure:c,givre:null}}function k8(e,t){const n=Aa(e,t);n&&(n.givre=XD(t,n.trous,Aa(e,t-1)?.trous??null,Aa(e,t+1)?.trous??null))}function lx(e){const t=z.longueur;for(;e.suivante*t<e.avance+z.loin+t;)e.rangees.push(dR(e,e.suivante)),e.suivante++,k8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+z.proche;)e.rangees.shift(),e.base++}function C8(e,t){t>e.avance&&(e.avance=t,lx(e))}function hR(e,t=z.roulis){return Math.max(-.5,Math.min(z.roulisMax,e*t))}const No=1-z.boule,pR=Math.round(Sr.duree/V),mR=e=>{const t=Bf(e,0,1);return t*t*(3-2*t)};function gR(e,t){const n=-Math.PI/2+t*V;e.elan={x:No*Math.cos(n),y:No*Math.sin(n),vx:t*No*Math.sin(n),vy:-t*No*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function hg(e){const t=Sr,n=mR((e.pas*V-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-No-e.y)*n}}function yR(e,t){const n=Sr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<No)return;const r=e.x/o,s=e.y/o;e.x=r*No,e.y=s*No;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const L8=.03;function bR(e,t){const n=hg(t),o=Math.max(1,Math.round(V/Sr.pas));for(let i=0;i<o;i++)yR(t,V/o);t.pas++;const r=hg(t),s=Math.hypot(r.x,r.y);if(e.roulis=$0(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,Nh)-Math.PI,s>No-L8){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/V;t.w=sx(e.vitesse,-i,e.roulis)}t.pas>=pR&&(e.elan=null,e.roulis=0)}function E8(e){if(!e.elan)return No;const t=hg(e.elan);return Math.hypot(t.x,t.y)}function xR(e){return Bf(1-(No-E8(e))/(4*L8),0,1)}function vR(e){return e.elan?e.elan.w:sx(e.vitesse,e.vitesseTour,e.roulis)}const I3=Math.ceil(z.grace*z.vitesse*mo.plafond*V/z.longueur)+2;function MR(e,t){for(let n=t-1;n<=t+I3;n++)Aa(e,n)?.trous.fill(0);for(let n=t-2;n<=t+I3+1;n++)k8(e,n)}function wR(e,t){const n=Bf(t,-1,1);if(e.age++,e.sortie>=0){e.sortie++;return}if(e.vitesse=Tp(e.allure,e.avance),e.avance+=e.vitesse*V,lx(e),e.avance+z.profondeur>=e.fin){e.sortie=0,e.chute=-1,e.vitesseTour=0;return}const o=e.elan,r=o?0:-n*z.rotation*Nh,s=1-Math.exp(-V/z.reponse);e.vitesseTour+=(r-e.vitesseTour)*s,e.tour+=e.vitesseTour*V,o?(T3(e.balle,o.w,V,e.age),bR(e,o)):(e.roulis+=(hR(e.vitesseTour)-e.roulis)*(1-Math.exp(-V/.15)),T3(e.balle,sx(e.vitesse,e.vitesseTour,e.roulis),V,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const i=w8(e),a=Math.floor(i),c=i-a,u=M8(e),f=Math.floor(u),d=u-f;let h=0;for(let g=1;g<=z.peur;g++)if(yc(e,a+g,f)){h=1;break}if(e.peur+=(h-e.peur)*(1-Math.exp(-V/.12)),e.elan)return;if(e.chute>=0){++e.chute>=z.chute&&(MR(e,a),e.chute=-1,e.grace=z.grace);return}if(e.grace>0||!yc(e,a,f))return;const p=z.tolerance;d<p&&!yc(e,a,f-1)||d>1-p&&!yc(e,a,f+1)||c<p&&!yc(e,a-1,f)||c>1-p&&!yc(e,a+1,f)||(e.chutes++,e.immortel?(e.eclair=z.eclair,e.grace=z.graceImmortel):e.chute=0)}const _0=(e,t,n)=>Math.max(t,Math.min(n,e)),S8=Math.max(Math.round(1/V),Math.round(Math.min(...Object.values(Qa.fenetres).map(e=>e[0]))/V)),q3=Math.round(K.montee/V)-1;function AR(e,t){const n=Math.min(q3-1,Math.max(S8,Math.round(e/V)));return{debut:n,fin:Math.max(n+1,Math.min(q3,Math.round(t/V)))}}const P8=Object.fromEntries(Object.entries(Qa.fenetres).map(([e,[t,n]])=>[e,AR(t,n)]));function Oi(e){return P8[e]}const ux={debut:S8,fin:Math.max(...Object.values(P8).map(e=>e.fin))};ux.fin;function kR(e){return _0(e,0,1)**(1/Qa.douceur)}function Dp(e,t=ux){return Math.round(t.debut+(t.fin-t.debut)*kR(e))}function fx(e,t=ux){return _0((e-t.debut)/(t.fin-t.debut),0,1)**Qa.douceur}function Rp(e,t){return Qa.proche*_0(e,0,1)+(1-Qa.proche)*_0(t,0,1)}function CR(e){let t=1/0,n=-1/0;for(const o of e)t=Math.min(t,o),n=Math.max(n,o);return e.map(o=>n>t?(o-t)/(n-t):0)}const wd=[];function dx(e,t,n,o,r,s=0){const i=r??Math.max(Math.hypot(n,o),Math.hypot(e-n,o),Math.hypot(n,t-o),Math.hypot(e-n,t-o),1);for(const a of wd)if(a.W===e&&a.H===t&&a.dmax===i&&a.kmin===s&&Math.abs(a.cx-n)<.5&&Math.abs(a.cy-o)<.5)return a;{const a={W:e,H:t,cx:n,cy:o,dmax:i,kmin:s,table:new Float64Array(0)};return wd.unshift(a),wd.length>8&&wd.pop(),a}}function T8(e,t){return _0((t-e.kmin)/Math.max(1e-9,1-e.kmin),0,1)}function LR(e,t){return t>=1?1/0:e.kmin+(1-e.kmin)*Math.max(0,t)}function hx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1}}}function D8(e){return Math.round(e*K.montee/V)}const ER=D8(1)-1;function R8(e,t){return Math.min(ER,Math.max(t.debut,Dp(e,t)))}function SR(e){const t=qe.eclats,n=Oi("obstacles"),o=[];for(let r=0;r<t.n;r++)o.push(R8(e(),n));return o.sort((r,s)=>r-s)}function PR(e,t,n,o,r){const s=[],i=Oi("bandeau"),a=c=>{s.push({c,t:R8(r(),i),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return s}function TR(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const DR=["tn","dl","sv"];function px(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"}function Gh(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-s8.garde*ar}function mx(e){return px(e)||Gh(e)}function RR(e,t){const n=DR.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function BR(e,t=!1){const[n,o]=t?[xd.premierMin,xd.premierMax]:[xd.ecartMin,xd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function Ff(e,t,n=$e){Ii("evenement");const o=RR(t,n),r=BR(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const $f="(hover: none) and (pointer: coarse)";let n2=null;function tu(){return n2===null&&(n2=typeof matchMedia=="function"&&matchMedia($f).matches),n2}function pg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(F0.max,Math.max(F0.min,n)):1}function B8(e){return tu()?Y6*pg(e,F0.largeur):1}function FR(e,t){return tu()?Y6*pg(e,F0.largeur)*pg(t,F0.hauteur):1}function $R(){return tu()?CD:kD}function _R(e){return tu()?1+2*e/ai:1}const yo=3,gx=4,l=F8();function F8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:yo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:SD,motesRejetees:[],ondes:[],braise:null,braiseTimer:wD,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:s8.a*ar,gcGarde:!1,gcMort:-1,gcDefile:[],gcAllure:0,gcPremier:hx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return Ff(e,null),e}function Bp(){l.birdX=l.width/3,l.birdY=l.height*.5}function IR(){const{width:e,height:t}=l;Object.assign(l,F8()),l.width=e,l.height=t,Bp(),l.currentSpeed=l.targetSpeed=2.4*B8(e)}function J(e,t,n){return e<t?t:e>n?n:e}function jh(e,t,n,o,r,s,i){const a=J(e,o,o+s),c=J(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function mg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function yx(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ge)/2:e.x}function bx(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function $8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function ka(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ge;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function Ms(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ge,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,sn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-sn]}),s}function _f(e,t){return Ms(e,t).map(n=>n.rect)}function _8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const I8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function I0(){return l.flightFrames/ar}function q8(e){return l.flightFrames>=I8[e]*ar}const zh={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},Mse=Math.max(...Object.values(I8),...zh.paliers.map(e=>e.a+zh.montee))*ar;function qR(e){let t=1;for(const n of zh.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/zh.montee);t+=(n.vitesse-t)*o}return t}const Lo=e=>e*Math.PI/180,gg=[[Lo(-60),0,Lo(60)],[0,Lo(120),Lo(240)],[Lo(90),Lo(180),Lo(270)],[0,Lo(75),Lo(165)],[0,Lo(100),Lo(195)]],UR=Math.PI*(3-Math.sqrt(5)),OR=7,U3=4;function Vh(e){const t=l.fuseTurn++,n=gg[t%gg.length],o=t%OR*UR,r=q8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%U3===U3-1}}function yg(e){return e.dirs??gg[0]}function QR(e,t){const n=t-e;return Math.abs(n)<o0.seuil?t:e+n*(n<0?o0.entree:o0.sortie)}function O3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const NR=1.4;function GR(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-NR*Math.max(-1,Math.min(1,n)),ouv:Math.min(O3(e%197),O3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function jR(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const Fp=.4;function Q3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function zR(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(lg-2));return Ws.premier+(Ws.plafond-Ws.premier)*t}function N3(e,t,n){const o=zR(n),r=o>=e?Ws.montee:Ws.retour;return(e+(o-e)*(r<=0?1:Q3(t/r)))*(1-Q3((t-Ws.tenue)/Ws.effacement))}function VR(){return l.mult!==l.traineeMult?(l.traineeDe=N3(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,N3(l.traineeDe,l.traineeAge,l.traineeMult)}const U8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),JR=U8(At),WR=U8(Ua);function HR(e){return e<=0?At:`rgb(${O8(e).join(",")})`}function O8(e){const t=Math.max(0,Math.min(1,e));return JR.map((n,o)=>Math.round(n+((WR[o]??n)-n)*t))}function Q8(e,t){return`rgba(${O8(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function N8(e,t){return e*(1+(Ws.encre/Fp-1)*Math.max(0,Math.min(1,t)))}function YR(e=0){return[-11,.75*e]}const XR={haut:[-3,-10],bas:[-3,10]};function $p(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function KR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function If(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ne,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ne,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function ZR(e){e.strokeStyle=Ne,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const G8=800,eB=1.3,tB=8,nB=46,j8=54,z8=36;function G3(e){const t=J(e,0,1);return t*t*(3-2*t)}function o2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function ie(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function oB(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=Z.dur-l.bouT-Z.ondeImplo,t=G3(e/Z.vitIn),n=G3((l.bouT-(Z.endWin-Z.vitOut))/Z.vitOut);return 1+(Z.vit-1)*t*n}function xx(e,t){l.bouChocs.push({an:e,t:0,f:J(t,0,1)}),l.bouChocs.length>tB&&l.bouChocs.shift()}function rB(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=o2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=o2(e,i+u),h=o2(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function r0(e,t,n,o,r,s,i){l.bouParts.length>=G8||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function q0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);r0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;r0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;r0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function j3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;r0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function sB(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=Z.r*(1+Math.random()*.15);r0("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function V8(){return Z.dur-l.bouT}function J8(){const e=V8(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return J(.5+.5*t,0,1)}function vx(){const e=V8(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return Z.penteMin+(Z.penteMax-Z.penteMin)*J(.5+.5*t,0,1)}function iB(){if(l.bouOnde>=0&&l.bouOnde<Z.ondeImplo)return;const e=J8(),t=J((l.bouVit-1)/(Z.vit-1),0,1),n=Z.pluie*eB*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=vx(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=G8)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function aB(){const e=l.currentSpeed*l.slowMul,t=vx();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function Mx(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=Z.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:Z.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:j8})}}function cB(){return l.bouTroph.filter(e=>!e.lache)}function wx(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=j8}}function lB(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function uB(){const e=oB();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(sB(),iB()),aB(),lB();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<nB);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>Z.ondeImplo+Z.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>z8&&(l.bouPop=-1)}function fB(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const dB=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Ml=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function ui(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Ax=e=>Math.max(0,Math.min(1,e)),Jh=(e,t)=>(e%t+t)%t,Wh=[228,233,246],hB=[174,185,224],pB=[185,166,204],ls=375,mB=[.05,.15],bg={retard:30,duree:300},Na={alea:_i(Rt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function gB(e){return ui((e-.3)/.6)}function qf(){return Na.presence*Rt.charge}function yB(e,t){return e<0?0:e<t.monte?ui((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Zd(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*yB(e.age-o.d,o));return n}function _p(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function z3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),_p(e)}function bB(e,t){const n=ls*.27,o=ls*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const x=e()<.5?-1:1,w=(u?25:45)+e()*(u?40:110);s(h,p,m+x*(.45+e()*.6),u+1,w,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function xB(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:ls*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=bB(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Rt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return _p(s)}function vB(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:ls*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return _p(o)}function MB(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Rt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return _p({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:ls*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function wB(e,t,n,o=!1){const r=Na;r.presence=gB(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<bg.retard+bg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=ie(),c=i(),u=i(),f=i();if(!o&&c<Rt.lointains/3600*s){const d=vB(i,t,n);r.eclairs.push(a?z3(d):d)}if(!o&&r.calme>Rt.ecart&&u<Rt.eclairs/3600*s*s*1.6){const d=xB(i,t,f<Rt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(z3(d));else{r.eclairs.push(d);const h=Math.round(Rt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(MB(i,d,t))}}}function AB(){let e=0;for(const t of Na.traits){const n=(t-bg.retard)/60;n>0&&(e+=.6*ui(n/.8)*(1-ui((n-1.5)/3.5)))}return Rt.pluie*(.8*Na.presence+Math.min(1,e))}function kB(){return Na.eclairs.length>0}function CB(e,t){const n=[];if(e<=0)return n;for(const o of Na.eclairs){const r=Zd(o)*Rt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*ui(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function LB(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const kx=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function EB(e){return 1-kx.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const jc=3;function SB(e,t,n){const o=_i(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(ls/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Ax(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=Jh(h,r),x=Jh(h+1,r),w=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,A=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return w+(A-w)*b}}function r2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([SB(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return Ax((u/i-.5)*2.4+.5)}}function PB(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=ls*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=ui(a)*Math.min(1,.45+.75*r),u=1-ui((i-o)/120),f=ui(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function TB(e){return{corps:r2(e.graine,e.periode,260,5),detail:r2(e.graine+7,e.periode,70,4),bord:r2(e.graine+13,e.periode,340,3)}}let Ad=null,V3=!1;function DB(){if(Ad||V3)return Ad;const e=[];for(const t of kx){const n=Math.ceil(ls*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/jc),r=Math.ceil(n/jc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return V3=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=TB(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=PB(t,f,h*jc,d*jc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return Ad=e,Ad}let bc=null;function W8(e,t){if(bc&&bc.W===e&&bc.H===t)return bc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/jc),a.height=Math.ceil(t/jc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(bc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},bc)}function H8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function Y8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let J3=[];function RB(e,t,n){const o=Ml(n),r=J3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),K8(i,t.width,t.height,n),J3[e]={cle:o,toile:s},s):null}let W3=null,bu=null,kd=0;const BB=.5/255;function xg(e,t,n,o,r,s){if(!o.length)return;const i=W8(t,n);if(i){if(W3!==o){W3=o,bu=null,kd=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?pB:hB;kd=Math.min(1,kd+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);bu=H8(bu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,Ml(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}bu&&kd*s>=BB&&Y8(e,i.c,t,n,bu,s)}}function FB(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),X8(e,t,n,o,r,s,i,a)}function X8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-Jh(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function K8(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Ml(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function $B(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=DB(),u=W8(t,n);if(!c||!u)return;const f=n/ls,d=-(1-Na.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const w=b*(y.sorte==="echo"?.8:1);if(w<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const A=x+d*.6,k=y.r*f;h=H8(h,{x0:M-k,y0:A-k,x1:M+k,y1:A+k});const L=p.createRadialGradient(M,A,0,M,A,k);for(let E=0;E<=6;E++)L.addColorStop(E/6,`rgba(255,255,255,${Math.min(1,w*Math.pow(1-E/6,1.6))})`);p.fillStyle=L,p.fillRect(M-k,A-k,2*k,2*k)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),kx.forEach((y,b)=>{const M=c[b],x=y.periode*f,w=y.vit*i+y.vent*a*f/60,A=RB(b,M.sombre,r);if(A){e.save(),e.globalAlpha=s*y.part;for(let L=-Jh(w,x);L<t;L+=x)e.drawImage(A,L,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,X8(g,t,n,M.sombre,x,M.haut*f,w,d),g.globalAlpha=1),FB(u.bx,t,n,M.clair,x,M.haut*f,w,d);const k=u.bx;k.globalCompositeOperation="source-in",k.drawImage(u.a,0,0),K8(k,u.b.width,u.b.height,Wh),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&Y8(e,u.d,t,n,h)}function _B(e){const t=Zd(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Zd(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Zd(e,n=>!!n.premier)+3*t),avance:e.age<0?Ax((e.age+5)/5):1}}const Z8=[[9,.05],[4,.13],[1.5,.9]];function ek(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of Z8)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Ml(r,0)),d.addColorStop(1,Ml(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let H3=new WeakMap;function Y3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=Z8[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),ek(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function tk(e,t,n,o,r,s,i){const a=Math.min(1,Rt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=_B(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?dB(Wh,r,.25):Wh;if(e.save(),e.translate(f.x-(s-f.defile0)*mB[o],0),e.scale(n,n),d.avance<1||!(u>0)){const b=m.y0+(m.y1-m.y0)*d.avance;ek(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=u*n,M=`${Ml(y)}|${b}|${g}`;let x=H3.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:Y3(m,m.brins.filter(A=>A.niveau===0),y,g,b),branches:Y3(m,m.brins.filter(A=>A.niveau!==0),y,g,b)},H3.set(f,x));const w=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[A,k]of[[x.branches,p],[x.tronc,h]])!A||k<.01||(e.globalAlpha=k,e.drawImage(A.toile,Math.round(w.e+w.a*A.x0),Math.round(w.f+w.d*A.y0)))}e.restore()}}const nk={actif:!1};function Cx(){return nk.actif&&l.lives<=1}const xu=.17,s2=.43,Ps=.83,s0=e=>Math.max(0,Math.min(1,e)),vt=e=>{const t=s0(e);return t*t*(3-2*t)},X3=e=>{const t=s0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function IB(e){const t=vt(e/xu),n=s0((e-xu)/(Ps-xu)),o=.8*vt((e-xu)/(s2-xu))+.2*vt((e-Ps)/((1-Ps)*.7)),r=1-vt((e-Ps)/((1-Ps)*.6)),s=s0((e-s2)/(Ps-s2)),i=s0((e-Ps)/(1-Ps)),c=-.3*t*(1-X3(n*3))+3*Math.PI*X3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function Lx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function qB(e,t,n,o,r,s){if(r<=0||r>=1||ie())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*vt(r);e.save(),e.strokeStyle=At,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const j=mr,To=26,Wt=To,ns=j.detache+j.elan,zc=j.hisse+j.coups*j.coup,ki=zc+j.pose,ok=ki+j.formation,tr=ok+j.tient,rk=tr+j.retrait,rl=rk,sa=rl+j.fane,Hs={mue:ki,mueFin:ok,lache:tr,retraitFin:rk,vol:tr+j.reprise,feuille:sa,fin:sa+j.feuille},UB=(()=>{const e=Array.from({length:j.coups},(o,r)=>r===0?.55:r===j.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),ye=(e,t)=>e[t];function OB(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function sk(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*j.vaEtVient*n;return{dx:j.balance*Math.sin(r)*o,dy:j.chute*Math.pow(n,1.3),rot:j.incline*Math.cos(r)*o,a:n<.5?1:1-vt((n-.5)/.5),u:n}}const QB=e=>vt((e-ki)/j.efface);function NB(e){return e<tr||e>=Hs.vol?0:-3*Math.sin(Math.PI*(e-tr)/j.reprise)}function K3(e,t,n,o,r,s){return{t:j.detache-1,e:s/j.cadreRef,x0:e,y0:t,large0:n,xBille:J(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Wt),qy:new Float32Array(Wt),qxAvant:new Float32Array(Wt),qyAvant:new Float32Array(Wt),nee:!1,chute:null,glisse:0}}function ik(e,t){const n=j.queue*e,o=j.masse*j.pesanteur*e,r=o/j.raideur,s=t/2-n-j.pointe-o/j.raideurQueue-r;return{L:n,poids:o,bas0:t-j.tenue*e,haut:s}}function GB(e,t,n,o){const{poids:r,bas0:s,haut:i}=ik(e.e,o),a=r/j.raideur,c=k=>{const L=UB[k];return{x:e.xBille+(n/3-e.xBille)*L,y:s+a+(i-s)*L}};if(t<j.hisse)return{x:e.xBille,y:s,k:j.raideur,ecrase:0,effort:0};if(t>=zc){const k=t>=rl?i+j.descend*vt((t-rl)/j.fane):i;return{x:n/3,y:k,k:j.raideur,ecrase:0,effort:0}}const u=Math.min(j.coups-1,Math.floor((t-j.hisse)/j.coup)),f=(t-j.hisse-u*j.coup)/j.coup,d=c(u),h=c(u+1),p=k=>k>0&&k<j.coups?j.cede*e.e:0,m=d.y+p(u),g=j.creux*e.e,y=h.y-j.depasse*e.e;let b,M,x,w=0,A=0;if(f<.2)w=vt(f/.2),b=m+g*w,M=d.x,x=j.raideur*.85;else if(f<.74){const k=(f-.2)/.54;A=Math.sin(Math.PI*k),w=1-vt(k/.3);const L=vt(k);b=m+g+(y-m-g)*L,M=d.x+(h.x-d.x)*L,x=j.raideur*1.5}else b=y+(h.y+p(u+1)-y)*vt((f-.74)/.26),M=h.x,x=j.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:w,effort:A}}function jB(e,t,n,o){const{L:r,poids:s}=ik(e.e,n),i=t>=j.accroche&&t<tr;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-j.freinCoeur*e.vx,f=o.k*(o.y-e.y)-j.freinCoeur*e.vy;if(i&&t<ki){const d=e.bx-(e.x-Math.sin(e.rot)*j.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*j.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,j.raideurQueue*(p-r)+j.freinQueue*y):0;u+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/j.masse*.25)*j.freinBalance,e.bvy=(e.bvy+(-(b*g)/j.masse+j.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function zB(e,t){return e<j.arret?t*vt((e-ns)/(j.arret-ns)):e<tr?t-7:Math.max(.01,(t-7)*(1-vt((e-tr)/j.retrait)))}function VB(e,t,n,o,r,s){if(t<j.accroche||t>=tr)return null;if(t<ki){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*vt((t-ki)/j.formation)]}function JB(e,t,n,o,r,s){if(t<ns)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=j.queue*e.e,d=zB(t,f)/(Wt-1),h=VB(e,t,n,o,r,s);for(let p=1;p<Wt;p++){const m=(ye(i,p)-ye(c,p))*.985,g=(ye(a,p)-ye(u,p))*.985;c[p]=ye(i,p),u[p]=ye(a,p),i[p]=ye(i,p)+m,a[p]=ye(a,p)+g+.12}if(t>=j.arret-4&&t<j.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Wt-7;g<Wt;g++){const y=(g-(Wt-8))/7;i[g]=ye(i,g)+J((p-ye(i,g))*.05,-3,3)*y,a[g]=ye(a,g)+J((m-ye(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Wt-1]=h[0],a[Wt-1]=h[1];else for(let p=1;p<Wt-1;p++)i[p]=ye(i,p)+(ye(i,p-1)+ye(i,p+1)-2*ye(i,p))*.3,a[p]=ye(a,p)+(ye(a,p-1)+ye(a,p+1)-2*ye(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Wt-1;m++){const g=ye(i,m+1)-ye(i,m),y=ye(a,m+1)-ye(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===Wt-1&&h?0:1,w=M+x;if(!w)continue;const A=(b-d)/b/w;i[m]=ye(i,m)+g*A*M,a[m]=ye(a,m)+y*A*M,i[m+1]=ye(i,m+1)-g*A*x,a[m+1]=ye(a,m+1)-y*A*x}if(!(t<tr))for(let p=1;p<Wt;p++){const m=ye(i,p)-ye(i,p-1),g=ye(a,p)-ye(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=ye(i,p-1)+m/y*d,a[p]=ye(a,p-1)+g/y*d)}}function Z3(e,t,n){const o=J((t-ns)/(j.arret-ns),0,1),r=n-j.tenue*e.e;return OB([e.x0,e.y0-6*j.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function ak(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===j.accroche&&(e.bx=ye(e.qx,Wt-1),e.by=ye(e.qy,Wt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<ns){const g=vt((o-j.detache)/j.elan);e.y=e.y0-6*j.gonfle*g,e.largeur=e.large0*(1+j.gonfle*g)}else if(o<j.arret-6){const[g,y]=Z3(e,o,n),[b,M]=Z3(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=J(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+j.gonfle);e.largeur=x+(j.largeur-x)*vt((o-ns)/(j.arret-ns))}else if(o<sa){const g=GB(e,o,t,n);r=g.ecrase,s=g.effort,jB(e,o,n,g),e.largeur=j.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=sk(o-sa,j.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=j.masse*j.pesanteur*e.e,c=o>=j.accroche&&o<tr,u=c?J((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=vt((o-rl)/j.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=rl&&o<sa&&(e.largeur=j.largeur*(1-.12*f));const d=J((o-j.hisse)/(zc-j.hisse),0,1)*j.coute;if(o<rl?e.terni=d:o<sa?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=j.arret-6&&o<sa){const g=-Math.atan2(ye(e.qx,4)-ye(e.qx,0),Math.max(1,ye(e.qy,4)-ye(e.qy,0)))*.7;e.vise+=(J(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+j.penche*f;const h=o>=zc?vt((o-zc)/(ki-zc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/j.largeur;JB(e,o,t,n,e.x-Math.sin(e.rot)*j.pointe*e.sy*p,e.y+Math.cos(e.rot)*j.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=ns&&e.y>=j.largeur*.75&&(e.relais=o)}function WB(e,t,n){return e.t<ki?[e.vuX,e.vuY]:[t/3,n/2+NB(e.t)]}const gt=mr;function vg(e,t,n){return Math.max(t,Math.min(n,e))}function Mg(e){const t=vg(e,0,1);return t*t*(3-2*t)}function e5(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const HB=gt.dessous-gt.detache-gt.elan;function i2(e,t,n,o){const r=vg((e-gt.elan)/HB,0,1),s=r*r,i=[0,-6*gt.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=e5(i,a,c,u,s),[h,p]=e5(i,a,c,u,Math.max(0,s-.03)),m=vg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+gt.gonfle+(o-1-gt.gonfle)*Mg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function YB(e,t,n,o){if(e<gt.elan){const m=Mg(e/gt.elan),g=1+gt.gonfle*m;return{dx:0,dy:-6*gt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=gt.flanche-gt.detache;if(e<r)return i2(e,t,n,o);const s=i2(r,t,n,o),i=i2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=gt.tombeDernier-gt.detache,u=Math.min(e,c)-r,f=Mg(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+gt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=sk(e-c,gt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function XB(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/gt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function KB(e,t){if(ie())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=K3(l.width-30,-20,gt.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+gt.sous-c,bas:i.bottom,porte:gt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=K3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let Fc=null;function ZB(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function ck(e){return e.dernier?YB(e.age,e.cx,e.cy,e.porte):XB(e)}function lk(){const e=l.sauveur,t=e?ck(e):null;if(!e||!t){Fc?.remove(),Fc=null;return}Fc??=ZB(),Fc.style.height=`${e.bas}px`;const n=Fc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function eF(){const e=l.sauveur;e&&(e.age++,ck(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||ak(t,l.width,l.height),t.t>Hs.feuille&&(t.glisse+=Uh.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=Hs.fin&&(l.porteur=null)),(Fc||l.sauveur)&&lk()}function tF(){l.sauveur=null,l.porteur=null,lk()}const U0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],t5=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function nF(e){let t=t5[0]?.parts??{};for(const n of t5)e>=n.a&&(t=n.parts);return t}function oF(e,t){const n=U0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of U0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function n5(e,t){const n=U0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of U0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const a2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",o5=e=>e==="porte"||e==="serie";function Ip(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function uk(e){return Math.max(0,e-Tt)/2}function rF(e,t){return Math.max(0,e)*ai*tx.allure+uk(t)}function sF(e,t){return Math.max(0,e-uk(t))/(ai*tx.allure)}function iF(e){return e==="haut"?"bas":"haut"}function wg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function aF(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<st.apres||n)return!1;l.dernierFendu=!0;const o=$e()<.5?"haut":"bas",r=t===1?ro(st.distMin,st.distMax):ro(st.foncerMin,st.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function cF(e,t){if(e.x-t.dist<=l.birdX+Tt+st.gardeFonce)return!1;const n=e.x-t.dist-st.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ge;if(o.x<e.x&&o.x+r>n)return!1}return!0}function lF(e,t){const n=e.x+(e.w??ge),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-st.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=sF(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Tt-c*Ip())}return r}function r5(e,t){return t.sens===-1&&!cF(e,t)&&(t.sens=1,t.dist=ro(st.distMin,st.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,lF(e,t)),t.dist>=st.reculMin)}function uF(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-wg(t.t/st.recul))*t.dist}function s5(e){return e.x>l.birdX+Tt+st.garde}function i5(){return!l.injecting&&l.tnPhase==="none"}function fF(e,t){const n=e.w??ge,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<st.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:st.eclatVie})}}function dF(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ge,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=iF(t.cote),t.etat="fini",fF(e,t.cote)}function hF(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ge,r=n.sens===-1?st.declicFonce:st.declic;if(t.x+o/2>l.width*r)continue;i5()&&s5(t)&&r5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<st.presage)continue;i5()&&s5(t)&&r5(t,n)?dF(t,n,e):n.etat="fini"}else{const o=wg(n.t/st.recul);n.t=Math.min(st.recul,n.t+l.slowMul),t.x+=(wg(n.t/st.recul)-o)*n.dist*(n.sens??1),n.t>=st.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const Ag=["dot","square","diamond","bar"];function fk(e,t){const n=Ag[$e()*Ag.length|0];if(n==="bar"){const o=ro(22,50),r=ro(8,16);return $e()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function pF(e=!1){const t=8+Math.min(8,l.progress*.015)+$e()*12,n=22,o=fk(n+$e()*(l.height-2*n),t);yF(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function mF(e,t){const{width:n,height:o}=l,r=Ip();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ge)<=l.birdX-Tt)continue;const y=uF(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+Tt))/r,c=s?Math.max(0,i+(s.w??ge)-(l.birdX-Tt))/r:0,u=a-Math.max(tx.reaction,c),f=s?s.cy??o/2:l.birdY,d=rF(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=J(f,t,o-t);return[m,m]}function kg(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function dk(e){return!e.dead&&!e.bouncy&&Ag.includes(e.t)}function gF(e,t,n){const o=cg.garde;return n>e.x-o&&t<e.x+(e.w??ge)+o}function yF(e,t){const[n,o,r,s]=ka(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!gF(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Tt,g+y/2+i+Tt])}const c=I0()<ug.jusqua?bF():[];if(!a.length&&!c.length)return;const u=l.height,f=ug.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=kg(d,t,u-t,[...a,...h])??kg(d,t,u-t,a);p!==null&&(e.y=p)}function bF(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<ug.voisins;t--){const n=l.obs[t];!n||!dk(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function Cg(e,t){const[n,o]=mF(e,t),r=$e(),s=l.width,i=l.obs.filter(u=>{if(!dk(u))return!1;const[f,,d]=ka(u);return d>s-cg.garde&&f<s+ge+cg.garde}),a=i.map(u=>{const[,f,,d]=ka(u);return[f-e-Tt,d+e+Tt]}),c=kg(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=ka(u);if(d<=c-e-Tt||f>=c+e+Tt)continue;const h=c-e-Tt-d,p=c+e+Tt-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function xF(e=null){const t=J(l.currentGap+($e()-.5)*20,60,180),o=Cg(t/2,t/2+8),r={t:"couloir",x:l.width,w:ge,cy:o,gap:t},s=aF(r,e);return l.obs.push(r),s}function vF(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=ro(50,100),m=h/2+20,g=f===null?Cg(h/2,m+o):J(f+($e()<.5?-1:1)*ro(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:ge,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=_D,l.serieCD=ID;return}let r=130-Math.min(70,l.progress*.05)-$e()*55;r=J(r,40,130);const i=r/2+20,a=Cg(r/2,i+o);l.obs.push({t:"gate",x:t,w:ge,cy:a,gap:r,half:i,scored:!1,flash:0})}const hk=2;function pk(){const e=J(mk(40),50,110),t=Math.max(40,e-60);return ro(t,e)}function mk(e){return(l.width-(l.birdX+e))/Ip()-hk}function a5(e,t){return Math.max(1,Math.min(ro(45,90),gk(e,t)))}function gk(e,t){const n=Ip()+Math.max(0,-t);return(e-(l.birdX+40))/n-hk}function yk(e){const t=Math.max(1,gk(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function bk(e,t){const n=e+$e()*(l.height-2*e);return t?t.hauteur(n,e):n}function eh(e="simple",t){const{dirs:o}=Vh("bomb");l.obs.push({t:"bomb",x:l.width,y:bk(22,t),life:0,fuse:t?t.meche():pk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function th(e="simple",t){const{dirs:o}=Vh("bombsq");l.obs.push({t:"bombsq",x:l.width,y:bk(30,t),life:0,fuse:t?t.meche():pk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function c5(e=!1){l.obs.push({t:"heart",x:l.width,y:22+$e()*(l.height-44),s:e?S3*rn.taille:S3,...e?{rare:!0,battu:0}:{}})}function MF(){const e=ge+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const c2=.02,wF=.03*rn.part;function AF(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=I0()+qD),I0()<l.coeurApres}function kF(){Ii("decor");const e=$e(),t=AF();if(e<c2)return l.lives<yo&&!t?c5():l.lives===yo&&e<wF&&q8("coeurRare")?c5(!0):f5(u5(e/c2));f5(u5(xk(e,c2,1)))}function xk(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const l5=3;function u5(e){const t=nF(I0()),n=n5(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return a2(n)&&l.mursDus.length<l5&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=o5(n)&&!r(n)?n:null,u}const s=u=>a2(u)&&l.couloirCD>0||o5(u)&&l.porteCD>0||r(u);if(!s(n))return n;a2(n)?l.mursDus.length<l5&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of U0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=oF(n,t);return n5(xk(e,a,c),i)}function f5(e){switch(e){case"flottant":case"retour":return pF(e==="retour");case"porte":case"serie":return vF(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=xF(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return eh("simple");case"gigogne":return eh("gigogne");case"muette":return eh("muette");case"carree":return th("simple");case"carreeGigogne":return th("gigogne");case"carreeMuette":return th("muette")}}function CF(e){const{tn:t}=l;if(!t)return;Ii("afflux");const n=26,o=n+$e()*(l.height-2*n),r=fk(o,e*ro(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=($e()<.5?-1:1)*ro(.42,.84),c=Math.atan2(i,s)+a,u=ro(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function Lg(e){return e.trem!==void 0}function Ex(e,t=Fr){const n=Lg(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function vk(e,t=Fr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function nh(e,t=Oa,n=Fr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(At.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function Mk(e,t=Fr,n=Oa){for(const o of Ex(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const LF=Math.max(Fr.terniT,wr.terniT);function EF(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<LF&&t.terni++}const i0=(e,t,n)=>Math.max(t,Math.min(n,e)),l2=(e,t,n)=>e+(t-e)*n,Sx=e=>{const t=i0(e,0,1);return t*t*(3-2*t)},co=Math.round(K.montee/V),wk=Math.round((K.montee+K.effondrement)/V);function SF(e){const t=1-K.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(K.accel*o)-1)/(Math.exp(K.accel)-1)}function PF(e){const t=Math.log(1+e*(Math.exp(K.accel)-1))/K.accel,n=1-K.douceur,o=t*(1-K.douceur/2);return o<=n?o:n+(1-n)*(1-Math.sqrt(Math.max(0,1-2*(o-n)/(1-n))))}const O0=K.effondrement+K.entree;function TF(){const e=K.seuil,t=K.ecranRef,n=Uf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(e.r*n/K.rMontee)/Math.log(n/K.rMontee),r=K.montee+O0,s=Math.min(K.montee+PF(o)*O0,r-e.duree/2-e.marge),i=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/V);return{a:s-e.duree/2,milieu:s,duree:e.duree,horloge:e.duree+i*V,ajout:i}}const St=TF(),ws=Math.round((K.montee+O0)/V)+St.ajout;function nt(e){const t=e*V;if(t<=St.a)return e;const n=t-St.a;if(n>=St.horloge)return e-St.ajout;const o=St.duree/St.horloge,r=Math.PI*n/St.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(St.a+St.duree*i/Math.PI)/V}const xc={milieu:St.milieu,b:St.a+St.duree};function DF(e){const t=nt(e)*V-St.a;return t>0&&t<St.duree?Math.sin(Math.PI*t/St.duree)**2:0}const lc=Math.round((St.a+St.horloge/2)/V);function Ak(e){const t=nt(e)*V;return 1-Sx((t-(St.milieu-K.seuil.eteint))/K.seuil.eteint)}const RF=Oi("obstacles").debut;function kk(e){return Sx((nt(e)*V-K.montee)/O0)}function BF(e){const t=nt(e)*V;if(t<K.montee)return{phase:"montee",part:Math.max(0,t/K.montee)};const n=t-K.montee;if(n<K.effondrement)return{phase:"effondrement",part:n/K.effondrement};const o=n-K.effondrement;return o<K.entree?{phase:"entree",part:o/K.entree}:{phase:"tube",part:0}}function $r(e){const t=nt(e)*V;return{montee:i0(t/K.montee,0,1),effondrement:i0((t-K.montee)/K.effondrement,0,1),entree:i0((t-K.montee-K.effondrement)/K.entree,0,1)}}function Uf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function FF(e,t,n){const o=$r(e).montee,r=t.h/K.ecranRef,s=K.rMontee*r,i=Uf(t,n);let a=e>0?l2(2*r,s,o**1.3):0;const c=i0((nt(e)*V-K.montee)/O0,0,1);c>0&&(a=s*Math.pow(i/s,SF(c)));const u=Sx(c);return{x:l2(t.x+t.w*K.x,n.x,u),y:l2(t.y+t.h*K.y,n.y,u),r:a}}const Q0=Math.PI*2,Px=(e,t,n)=>Math.max(t,Math.min(n,e)),Tx=e=>{const t=Px(e,0,1);return t*t*(3-2*t)},Ck=e=>{const t=Px(e,0,1);return t*t*t*(t*(t*6-15)+10)},Dx=K.montee,Lk=K.effondrement+K.entree;function Rx(e){return(nt(e)*V-Dx)/Lk}function Ek(e,t=!1){if(t)return 0;const n=Rx(e);return n>=0&&n<1?1-Tx((n-We.retombe)/(1-We.retombe)):0}function $F(e,t=!1){if(t||We.tours<=0)return 0;const n=Rx(e);return n>0&&n<1?We.sens*We.tours*Q0*Ck(n**We.elan):0}function _F(e,t=!1){if(t||We.tours<=0)return 0;const n=Rx(e);if(!(n>0&&n<1))return 0;const o=1e-4,r=s=>We.sens*We.tours*Q0*Ck(Px(s,0,1)**We.elan);return(r(n+o)-r(n-o))/(2*o)/Lk}function Eg(e,t=!1){const n=Ek(e,t);if(n<=0)return null;const o=nt(e)*V-Dx,r=Tx(o/We.attaque);return{onde:We.onde*n,phase:We.vague*Q0*o,tourbillon:We.sens*We.tourbillon*n*r}}function IF(e,t){const[n,o]=We.poids;return 1+t.onde*(n*Math.sin(We.lobes*e+t.phase)+o*Math.sin((We.lobes+We.harmonique)*e-We.contre*t.phase))}function qF(e){return e?1-e.onde:1}function Sk(e){return e?1+e.onde:1}const u2=128;function sl(e,t,n,o,r,s=!1){if(!r){e.moveTo(t+o,n),e.arc(t,n,o,0,Q0,s),e.closePath();return}for(let i=0;i<=u2;i++){const a=(s?u2-i:i)/u2*Q0,c=o*IF(a,r),u=t+Math.cos(a)*c,f=n+Math.sin(a)*c;i?e.lineTo(u,f):e.moveTo(u,f)}e.closePath()}function UF(e,t=We.anneaux){const n=Math.max(0,1-e.onde-.02),o=n*n,r=[[n,e.tourbillon*((1+o)/2)]],s=Math.max(1,t-1);for(let i=s;i>=1;i--){const a=o*i/s,c=o*(i-1)/s;r.push([Math.sqrt(c),e.tourbillon*((a+c)/2)])}return r}function OF(e,t=!1){const n=Ek(e,t);if(n<=0)return 0;const o=nt(e)*V-Dx;return We.sens*We.spirale*We.gain*n*Tx(o/We.monte)}const QF=[1,1.5,2];let qp=1;function wse(){return qp}function Ase(e){QF.includes(e)&&(qp=e)}function Up(e){return e*qp}function NF(e){return e/Math.sqrt(qp)}let Pk=Qn.echos;function GF(){return Pk}function kse(e){Pk=e}const jF={onde:!0,traine:!0,tour:!0,surLeVol:!0,desLaMontee:!0,aspire:!0};let Hh={...jF};function Op(){return Hh}function Cse(e){Hh={...Hh,...e}}function Bx(e,t){return Hh.aspire?{spirale:OF(e,t)}:{spirale:0}}const Tk=Math.PI*2;function Fx(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Qi(e){return Math.abs(Fx(e))}function nu(e){if(Fx(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function $x(e){return Math.max(Ge.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function _x(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function zF(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&u.push(d,h),y>=0!=b>=0){const M=y/(y-b);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function Dk(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Ix(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*Tk;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function Yh(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function VF(e,t=1){const[n,o]=Ge.pas,r=Math.max(0,Math.min(1,t));return NF(n+(o-n)*r)*e}function Rk(e,t){return{parts:Math.max(Ge.partsMin.rond,Math.round(Tk*e/t)),anneaux:Math.max(Ge.anneauxMin,Math.round(e/t))}}function JF(e,t,n,o){const{parts:r}=Rk(n,o);return Ix(e,t,n,Math.max($x(n),3*r))}function Bk(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Ge.bougeX*a:0,m=h%s?(i()-.5)*Ge.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function Fk(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function WF(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const HF=1e-6;function YF(e,t){const n=t.length/2,o=Fx(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<HF)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),w=f(b,M);if(x>=0&&h.push(m,g),x>=0!=w>=0){const A=x/(x-w);h.push(m+(b-m)*A,g+(M-g)*A)}}r=h}return r.length>=6?r:[]}const XF=1e-6,KF=64;function Sg(e,t,n,o){const[r,s,i,a]=Dk(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of Bk(r,s,i,a,c,u,o)){const h=YF(d,e);h.length&&Qi(h)>XF&&f.push(h)}if(f.length>=n||c*u>=KF)return f;c++,u++}}function ZF(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function d5(e,t,n,o){if(WF(e))return Sg(e,t,n,o);const[r,s]=_x(e),i=Math.max(n,Math.round(ZF(e)/t)),a=Math.max(Ge.anneauxMin,Math.round(Math.sqrt(Qi(e)/Math.PI)/t));return Fk(r,s,e,i,a,o)}function h5(e,t,n,o,r){const{parts:s,anneaux:i}=Rk(n,o);return Fk(e,t,JF(e,t,n,o),s,i,r)}function Qp(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function e$(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Qp(e)&&!e.ar}function t$(e){return Qp(e)&&!!e.ar||e.t==="heart"}const qx=2;function Xh(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Of(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Qf(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function n$(e,t,n,o,r=1){return o$(e,t,VF(n,r),o).map(nu)}function o$(e,t,n,o){const r=e.y??0,s=Ge.partsMin;if(e.t==="dot"&&!e.ar)return h5(e.x,r,(e.s??0)*.5,n,o);if(Qp(e)&&!e.ar)return d5($k(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Ms(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...Bk(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??ge,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...Sg(f,n,s.forme,o),...Sg(d,n,s.forme,o)]}case"bomb":return h5(e.x,r,Of(e),n,o);case"bombsq":{const i=Qf(e),a=Yh(e.x-i,r-i,2*i,2*i,3,Ge.pointsCoin);return d5(a,n,s.carre,o)}default:return[]}}function $k(e){return nu(_k(e))}function _k(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Ix(e.x,t,n*.5,$x(n*.5));case"square":return Yh(e.x-n/2,t-n/2,n,n,4,Ge.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return Yh(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Ge.pointsCoin)}default:return[]}}function r$(e,t){const n=e.y??0;if(Qp(e))return[_k(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Ms(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=Ik(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ge;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Of(e);return[Ix(e.x,n,o,$x(o))]}case"bombsq":{const o=Qf(e);return[Yh(e.x-o,n-o,2*o,2*o,3,Ge.pointsCoin)]}default:return[]}}function Ik(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const p5=Math.PI*2,vu=(e,t,n)=>e+(t-e)*n,s$={obstacle:1,bordDeMur:.9,montagne:.8,ciel:.8,cadre:.7,zephyr:Ve.course},i$=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},a$=new Set(["montagne","ciel","obstacle","bordDeMur"]);function c$(e){return Ue.voyage/V*(.75+.5*e())}function l$(e){return(e()<.5?-1:1)*Ue.tourne*(.6+.8*e())}function _r(e,t,n,o,r,s,i,a=!1){const{sorte:c}=o;let u,f,d;c==="bandeau"?(u=Ue.voyage/V*.5*(.8+.4*r()),f=(r()<.5?-1:1)*Ue.tourne,d=(r()-.5)*5):(u=c$(r)*s$[c],f=l$(r),d=(r()-.5)*(c==="montagne"||c==="ciel"?3:6));const h=Ue.desordre;u*=vu(1,.5+1.3*r(),h),f*=vu(1,.4+1.4*r(),h)*(r()<.18*h?-1:1),d*=vu(1,.5+2.5*r(),h);const p=vu(Ue.aplati,.3+.7*r(),h),m=(r()-.5)*1.1*h,g={f:1+3*r(),ph:r()*p5,a:.22*h},y=r()*p5,b=Ue.flotte*h*s,M=[Math.cos(y)*b,(Math.sin(y)-.6)*b],x=s*s,w=i===void 0?Ue.aireDuBandeau/Ue.aireBouchee:x>0?i/x/Ue.aireBouchee:0,A=i??1/0;let k=1;if(a$.has(c)||u$(n,u)){const E=r()<Ue.efface.part,T=r();E&&(k=vu(Ue.efface.de,Ue.efface.a,T))}a&&(k=0);const L={x:e,y:t,tb:n,T:u,tour:f,rot:d,plat:p,incl:m,ond:g,flotte:M,aire:A,poids:w,fin:k};return o.sorte==="montagne"?{...L,couche:o.couche}:L}function u$(e,t){return e+t>=co}function Ux(e){return e.aire>=Ue.echoAire}function Kh(e,t,n,o,r,s=0){const i=(t-e.tb)/e.T;if(e.fin===0)return i===0?f$(e,r,n,o):null;if(!(i>=0&&i<e.fin)||e.plat<=0)return null;const a=Math.cos(e.incl),c=Math.sin(e.incl),u=e.x-n,f=e.y-o,d=u*a+f*c,h=(-u*c+f*a)/e.plat,p=Math.hypot(d,h),m=Math.atan2(h,d),g=i$(i/.3),y=Math.sin(i*Math.PI*e.ond.f+e.ond.ph)*(1-i)*g,b=p*(1-i**1.6)*(1+e.ond.a*y),M=m+e.tour*i*i+s*i*i*i,x=Math.cos(M)*b,w=Math.sin(M)*b*e.plat,A=Math.sin(Math.PI*Math.min(1,i/.3))*(1-i),k=n+x*a-w*c+e.flotte[0]*A,L=o+x*c+w*a+e.flotte[1]*A,E=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};E.x=k,E.y=L;const T=e.fin<1?qk(e,i):1;return E.e=Math.max(.05,(1-i)**.6)*(Ue.efface.taille+(1-Ue.efface.taille)*T),E.rot=e.rot*i,E.u=i,E.vers=Math.atan2(o-L,n-k),E}function f$(e,t,n,o){const r=t??{x:0,y:0,e:0,rot:0,u:0,vers:0};return r.x=e.x,r.y=e.y,r.e=1,r.rot=0,r.u=0,r.vers=Math.atan2(o-e.y,n-e.x),r}function qk(e,t){return t>=e.fin?0:Math.max(0,Math.min(1,(e.fin-t)/Ue.efface.fondu))}function Ox(e,t){if(e.fin>=1)return 1;const n=qk(e,(t-e.tb)/e.T),o=Ue.efface.crans;return o<=1?n>0?1:0:Math.ceil(n*o)/o}function Qx(e){return e.tb+e.T*e.fin}function Uk(e,t){if(e.fin<1)return 0;const n=e.tb+e.T;return n<=t&&n>t-Ue.bouchee/V?e.poids:0}function Zh(e,t){let n=0;for(const o of e)n+=Uk(o,t);return Math.min(Ue.poulsMax,n*Ue.pouls)}function cr(e){return e/K.ecranRef}const tt=375,Ok=(e,t,n)=>e+(t-e)*n,d$=(e,t)=>(e%t+t)%t,_o=Ae.pas.length,us=Qa.proche,m5=["m0","m1","m2","m3"];function Qk(e){return Oi(m5[Math.max(0,Math.min(m5.length-1,e))])}const h$=Array.from({length:Ae.pas.length},(e,t)=>Qk(t));function Kt(e){return h$[e]??Qk(e)}function p$(e,t){const{debut:n,fin:o}=Kt(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function m$(e,t){return t>=Kt(e).fin}function e1(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function kn(e,t,n,o,r){return r.vit[e]*(n.d0+e1(o,t))/n.s0}function Ga(e,t,n){const o=e.cretes[t],r=d$(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return Ok(o[s],o[s+1],r-s)}function Nf(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function He(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}function Cd(e,t,n){const o=Ae.pas[e];return[(t+(He(e,t,n,0)-.5)*Ae.bouge)*o,(n+(He(e,t,n,1)-.5)*Ae.bouge)*o]}function g5(e,t){let n=1/0,o=-1/0;for(let r=0;r<4;r++){const[s,i]=e[r],[a,c]=e[(r+1)%4];if(t<Math.min(s,a)||t>Math.max(s,a))continue;const u=a===s?Math.min(i,c):Ok(i,c,(t-s)/(a-s)),f=a===s?Math.max(i,c):u;n=Math.min(n,u),o=Math.max(o,f)}return[n,o]}function Nx(e,t,n){const o=Ae.pas[t],r=e.flou[t],s=Math.floor((Nf(e,t)-r)/o)-1,i=Math.ceil(tt/o)+1,a=[];for(let c=s;c<i;c++){const u=[Cd(t,n,c),Cd(t,n+1,c),Cd(t,n+1,c+1),Cd(t,n,c+1)];if(Math.min(u[0][1],u[1][1])>=tt)continue;const f=Math.min(u[0][0],u[3][0]),d=Math.max(u[1][0],u[2][0]);let h=1/0,p=-1/0;const m=b=>{const M=Ga(e,t,b);h=Math.min(h,M),p=Math.max(p,M)};m(f),m(d);for(let b=Math.ceil(f/2)*2;b<d;b+=2)m(b);const g=Math.max(u[2][1],u[3][1]);if(h-r>=g)continue;const y=u.flat();p<=Math.min(u[0][1],u[1][1])?a.push(y5(t,n,c,y,y)):a.push(y5(t,n,c,h>=g?[]:g$(e,t,u),y))}return a}function g$(e,t,n){const o=Math.min(n[0][0],n[3][0]),r=Math.max(n[1][0],n[2][0]),s=[o,n[0][0],n[3][0],n[1][0],n[2][0],r];for(let h=Math.ceil(o/2)*2;h<r;h+=2)s.push(h);s.sort((h,p)=>h-p);const i=h=>{const[p,m]=g5(n,h),g=Ga(e,t,h);return[g-p,g-m]};for(let h=s.length-1;h>0;h--){const p=s[h-1],m=s[h];if(m-p<1e-6)continue;const g=i(p),y=i(m);for(let b=0;b<2;b++)g[b]*y[b]<0&&s.push(p+(m-p)*g[b]/(g[b]-y[b]))}s.sort((h,p)=>h-p);const a=[],c=[],u=[];let f=!1;for(const h of s){if(u.length&&h-u[u.length-1]<1e-6)continue;const[p,m]=g5(n,h);if(!(m>=p))continue;const g=Math.min(m,Math.max(p,Ga(e,t,h)));g<m-1e-6&&(f=!0),u.push(h),a.push(g),c.push(m)}if(!f)return[];const d=[];for(let h=0;h<u.length;h++)d.push(u[h],a[h]);for(let h=u.length-1;h>=0;h--)d.push(u[h],c[h]);return d}function y$(e,t){const n=e.length/2;if(n<=4)return[...e];const o=u=>e[2*(u%n)],r=u=>e[2*(u%n)+1];let s=0,i=-1;for(let u=1;u<n;u++){const f=Math.hypot(o(u)-o(0),r(u)-r(0));f>i&&(i=f,s=u)}const a=new Set([0,s]),c=(u,f)=>{const d=o(u),h=r(u),p=o(f)-d,m=r(f)-h,g=Math.hypot(p,m)||1;let y=-1,b=t;for(let M=u+1;M<f;M++){const x=Math.abs((o(M)-d)*m-(r(M)-h)*p)/g;x>b&&(b=x,y=M)}y<0||(a.add(y%n),c(u,y),c(y,f))};return c(0,s),c(s,n),[...a].sort((u,f)=>u-f).flatMap(u=>[o(u),r(u)])}class b${constructor(t,n,o,r,s){this.plan=t,this.ix=n,this.iy=o;const i=r.length?r:s;let a=0,c=0;const u=i.length/2;for(let d=0;d<i.length;d+=2)a+=i[d],c+=i[d+1];a/=u,c/=u;const f=(d,h)=>h%2?d-c:d-a;this.v=a,this.y=c,this.trou=s.map(f),this.poly=r===s?this.trou:r.map(f),this.h=He(t,n,o,2),this.graine=Math.floor(He(t,n,o,3)*4294967296)}v;y;poly;trou;h;graine;#e=null;get eclat(){return this.#e??=this.poly.length<=8?this.poly:y$(this.poly,Ae.pas[this.plan]*.08),this.#e}}function y5(e,t,n,o,r){return new b$(e,t,n,o,r)}function x$(e,t){const n=Ae.pas[t];return Math.ceil(tt/n)+1-(Math.floor((Nf(e,t)-e.flou[t])/n)-1)}function Ca(e,t){return Math.floor(t/Ae.pas[e])}function Np(e,t,n){return Math.max(n.debut,Math.min(n.fin,Dp(T8(e,t),n)))}const b5=new WeakMap;function Gx(e,t,n,o,r){const{debut:s}=Kt(e);if(n.length<=s)return null;let i=b5.get(o);i||b5.set(o,i=new WeakMap);let a=i.get(n);a||i.set(n,a=new Map);const c=`${e}|${r}|${t.d0}|${t.s0}`;let u=a.get(c);if(u===void 0){const f=K.x*r,d=K.y*tt,h=kn(e,s,t,n,o);let p=1/0;for(let m=0;m<=r;m+=2)p=Math.min(p,Math.hypot(m-f,Math.max(0,Ga(o,e,h+m)-d)));u=Math.min(.99,us*p/Math.hypot(r,tt)),a.set(c,u)}return u}function jx(e,t){return dx(e,tt,K.x*e,K.y*tt,Math.hypot(e,tt),t)}function Gp(e,t,n,o,r=t.l0,s=0){const i=Kt(e),{debut:a}=i;let c=s;for(let f=1;f<=Math.min(a,n.length-1);f++)c=Math.max(c,n[f]-n[f-1]);const u=o.vit[e]*c*60/t.s0;return{...i,cx:K.x*r,cy:K.y*tt,largeur:r,diag:Math.hypot(r,tt),hasard:(1-us)*Math.min(1,Ae.hasardAllure/Math.max(1e-9,u)),rep:jx(r,Gx(e,t,n,o,r)??0)}}function Nk(e,t,n,o,r,s,i){const a=e.v-kn(t,n,r,s,i),c=Math.hypot(a-o.cx,e.y-o.cy)/o.diag;return n>=o.fin?!0:n>=Np(o.rep,us*Math.min(1,c)+o.hasard*e.h,o)}function v$(e,t){const n=Math.min(1,Math.abs(e.y-t.cy)/t.diag);return Math.max(t.debut,Np(t.rep,us*n+t.hasard*e.h,t)-1)}function Gk(e,t,n,o,r,s,i,a=n.debut){const c=Math.min(Math.floor(i),n.fin);for(let u=Math.max(a,n.debut);u<=c;u++)if(Nk(e,t,u,n,o,r,s))return u;return 1/0}function Pg(e,t){if(t<e.debut)return 0;const n=LR(e.rep,M$(e,t+.5));return e.diag*n/us}function M$(e,t){return fx(t,e)}const jp=Math.round(Ae.avant.des*K.montee/V);function jk(e){return Math.max(jp,Kt(e).debut)}function zk(e,t){return He(t,e.ix,e.iy,6)<Ae.avant.part}function zx(e,t){return e.poly.length>0&&zk(e,t)}function Vk(e,t){return He(t,e.ix,e.iy,5)**(1/Ae.avant.densite)}function w$(e,t,n,o,r,s){const i=Kt(t),a=e.v-kn(t,n,o,r,s),c=s.vit[t]*(e1(r,n)-e1(r,n-1))/o.s0,u=K.x*o.l0,f=e.y-K.y*tt,d=Math.hypot(o.l0,tt),h=jx(o.l0,Gx(t,o,r,s,o.l0)??0),p=(1-us)*e.h;let m=n;for(let g=0;g<3;g++){const y=Math.hypot(a-c*Math.max(0,m-n)-u,f)/d;m=Np(h,us*Math.min(1,y)+p,i)}return m}function Vx(e,t,n,o,r){const s=jk(t),i=Gx(t,n,o,r,n.l0);if(i===null)return s;const a=Math.min(1,Math.abs(e.y-K.y*tt)/Math.hypot(n.l0,tt)),c=Np(jx(n.l0,i),us*a+(1-us)*e.h,Kt(t));return s+Math.max(0,Math.floor(Vk(e,t)*(c-s)-1e-6))}function Jx(e,t,n,o,r,s,i=jp){if(!zk(e,t))return 1/0;const a=Vk(e,t),c=jk(t),u=Math.min(Math.floor(s),Kt(t).fin);for(let f=Math.max(i,Vx(e,t,n,o,r));f<=u;f++)if(f-c>=a*(w$(e,t,f,n,o,r)-c))return f;return 1/0}function Jk(e,t,n,o,r,s,i,a,c){const u=a??(h=>Gp(h,n,o,r)),f=s>=Kt(t).debut?Gk(e,t,u(t),n,o,r,s):1/0;if(!zx(e,t))return f;const d=Jx(e,t,n,o,r,Math.min(s,f-1));return d<1/0&&Wx(e,t,d,n,o,r,i,a,c)?d:f}function A$(e,t,n,o,r,s,i){if(n<Kt(t).debut)return!0;const a=i?i(t):Gp(t,o,r,s);return!Nk(e,t,n,a,o,r,s)}function k$(e,t,n,o,r){let s=!1;for(let i=0,a=e.length-2;i<e.length;a=i,i+=2){const c=e[i]+t,u=e[i+1]+n,f=e[a]+t,d=e[a+1]+n;u>r!=d>r&&o<(f-c)*(r-u)/(d-u)+c&&(s=!s)}return s}function Wk(e,t,n,o,r,s,i,a=(f,d)=>Nx(i,f,d),c=f=>Gp(f,r,s,i),u=(f,d,h)=>Jk(d,f,r,s,i,h,a,c)){if(o<jp)return!1;if(o>=Kt(e).fin)return!0;const f=Ca(e,t);for(const d of[f,f-1,f+1])for(const h of a(e,d))if(k$(h.trou,h.v,h.y,t,n))return u(e,h,o)<=o;return!0}function Wx(e,t,n,o,r,s,i,a,c){if(!e.poly.length)return!1;const u=e.v-kn(t,n,o,r,s);for(let f=t+1;f<s.vit.length;f++){const d=u+kn(f,n,o,r,s);if(!(e.y<Ga(s,f,d)+Ae.vu)&&!Wk(f,d,e.y,n,o,r,s,i,a,c))return!1}return!0}function C$(e,t){const n=Up(Ae.densite),o=Ae.part[t];return n>1?He(t,e.ix,e.iy,4)<Math.min(1,o*n):He(t,e.ix,e.iy,4)<o&&He(t,e.ix,e.iy,8)<n}function L$(e,t){return He(t,e.ix,e.iy,7)<Math.min(1,Ae.avant.envol*Up(Ae.densite))}function E$(e,t,n,o,r,s,i,a,c){const u=zx(e,t)&&A$(e,t,n,o,r,s,a);if(u?!L$(e,t):!C$(e,t))return!1;const f=e.v-kn(t,n,o,r,s),d=Ae.pas[t],h=a&&n>=Kt(t).debut?a(t).largeur:o.l0;return f<-d||f>h+d||e.y>tt+d?!1:u||Wx(e,t,n,o,r,s,i,a,c)}function S$(e,t,n,o,r,s){return kn(e,n,o,r,s)-kn(e,t,o,r,s)}function x5(e,t,n,o,r,s,i){const a=(e.v-kn(t,n,o,r,s))*i;return _r(a,e.y*i,n,{sorte:"montagne",couche:t},_i(e.graine),i,Qi(e.eclat)*i*i)}const v5=qe.cadre,P$=(e,t,n)=>Math.max(t,Math.min(n,e)),Ld=(e,t,n)=>e+(t-e)*n,Hx=Oi("cadre"),fi=Hx.debut,T$=Math.max(fi,Math.min(ws-1,Hx.fin)),Hk=ws-1,D$=1.5;function R$(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=P$(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:Ld(d,p,y/g),y0:Ld(h,m,y/g),x1:Ld(d,p,(y+1)/g),y1:Ld(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function B$(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function F$(e,t,n){const o=e.map(i=>{const a=B$(i);return Math.hypot(a.x-t.x,a.y-t.y)}),r=Math.max(1e-9,...o),s=CR(o.map((i,a)=>Rp(i/r,He(5,a,0,0))));return e.map((i,a)=>({...i,tb:Math.min(Hk,Math.max(n,Dp(s[a],Hx))),vole:He(5,a,0,1)<Math.min(1,v5.envol*Up(v5.densite))}))}function $$(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(Hk,Math.max(i.tb,n))}})}function _$(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Ni=(e,t,n)=>Math.max(t,Math.min(n,e)),I$=(e,t,n)=>e+(t-e)*n,cn=e=>{const t=Ni(e,0,1);return t*t*(3-2*t)};function q$(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const U$=q$(.2,.7,.3,1),di=be.monts,Wn=be.zephyr,Tg=di.traversee+di.descente,Yx=[0,1,2,3].map(e=>di.debut+e*di.ecart),Dg=Wn.naissanceDebut,Rg=Dg+Wn.naissanceDuree,Bg=Rg+Wn.voyage,Yk=Bg+Wn.deroule,ou=Yk+Wn.plane,O$=be.ciel.debut+be.ciel.duree,gr=Math.max(Yx[3]+Tg+di.sechage,be.bandeau.debut+be.bandeau.echelon+be.bandeau.fondu,be.cadre.debut+be.cadre.fondu,ou+.3,O$+be.page.lavage+be.page.retardVrai),Q$=Ni(be.reserve.extinction,ou,gr-.3),Xk={main:ou},N$=Math.round(gr*60);function t1(e,t){const n=be.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Ni((e-n.debut)/n.duree,0,1),a=.7*i+.3*cn(i);return{y:r+(s-r)*a,e:a}}function G$(e,t){const n=be.ciel;let o=n.debut,r=n.debut+n.duree;if(t1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;t1(i,t).y<e?o=i:r=i}return r}function Xx(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const n1=Math.PI*2,j$=n1*Xx(5,1,2,3),z$=n1*Xx(5,4,5,6);function V$(e,t){return be.ciel.ondulation*t*(1/3*Math.sin(n1*e/(60*t)+j$)+2/3*Math.sin(n1*e/(220*t)+z$))}function Kk(e){return cn((e-be.ciel.debut)/be.ciel.duree)}function Zk(e){return 1-Kk(e)}function J$(e,t,n,o,r){const s=Yx[e];if(t<s)return null;const i=(t-s-Tg)/di.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Ni((t-s)/Tg,0,1),u=a*di.traversee/di.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:cn(i),seche:!0}}function W$(e,t){return Ni((t-Yx[e])/.5,0,1)}function H$(e,t,n,o){const r=G$(t,n)+(o?be.page.retardVrai:0);return Ni((e-r)/be.page.lavage,0,1)}function Fg(e){return 1-cn((e-.15)/.4)}const Y$=10.5;function X$(e){if(e>=gr)return null;const t=Q$,n=1-cn((e-t)/(.6*(gr-t))),o=1-cn((e-(t+.3*(gr-t)))/(.7*(gr-t))),r=be.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function K$(e,t,n,o,r=1){if(e<Dg)return null;const s=Wn.naissanceRayon/Y$,i=X$(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Wn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<Rg){const p=cn((e-Dg)/Wn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=cn(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Wn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<Bg){const p=cn((e-Rg)/Wn.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:I$(s,1,p),peur:Wn.peur*(1-p),regard:f(g,y)}}if(e<Yk){const p=(e-Bg)/Wn.deroule,m=cn(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Wn.souffle*r*Math.sin(Math.PI*Ni(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<ou?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function Z$(e,t,n){const o=cn((e-.6)/.4);if(o<=0)return null;const r=1-cn((e-(gr-.3))/.3),s=be.reserve,i=e<ou?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=gr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function e_(e,t,n,o=!1){const r=be.bandeau;return o?n>=r.debut?1:0:U$((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function eC(e,t=!1){const n=be.cadre;return t?e>=n.debut?1:0:cn((e-n.debut)/n.fondu)}function t_(e){return Ni((e-ou)/be.stick,0,1)}function n_(e){return e<be.rampe?0:cn((e-be.rampe)/(gr-be.rampe))}function o_(e){return 1-cn((e-(gr-be.pluie))/be.pluie)}function uc(e=l){return e.gcPhase!=="none"}function ma(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function o1(e=l){return e.gcPhase==="montee"&&e.gcT>=RF||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Pr(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function As(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*V:0}function $g(e=l){return e.gcPhase==="retour"&&As(e)>=Xk.main}const f2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function N0(e){const t=$r(e),n=Ge.zephyr,o=Math.max(f2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,f2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*f2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function r_(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return n_(As(e));case"effondrement":return 1-$r(e.gcT).effondrement;default:return 0}}function Ci(e=l){return e.gcPhase==="retour"?Kk(As(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-kk(e.gcT)}function s_(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=fi+qe.relais;case"retour":return eC(As(e),t)<1;default:return!0}}function wl(e,t=l){return ma(t)||uc(t)&&t.gcPremier.coupe[e]}function i_(e,t=l){const n=t.gcPremier.depart[e];if(!uc(t)||n<0)return null;const o=(t.gcT-n)*V/qe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Al(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ne.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function zp(){return Math.min(l.width,l.height)}function Xt(){return zp()*an.coeur/nx}function a_(){return zp()*.174}function Kx(){return zp()*an.portee/nx}function M5(){return zp()*an.rupture/nx}function c_(){return l.currentSpeed*(an.vit/2.4)}function kl(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=J((e-t.x)/a_(),0,1);return n+(1-n)*o}function fs(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function l_(e,t,n){$8(e,t,n)}function tC(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function _g(e,t){const n=e.w??ge,o=_f(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(tC(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function ds(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function w5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ge)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*kl(e.x),y=(u-(e.pvy??u))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),ds(x)}function u_(e,t){const n=e.x+(e.w??ge)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(w5(e,n,(i+a)/2,e.w??ge,a-i,1)),u-c>3&&t.push(w5(e,n,(c+u)/2,e.w??ge,u-c,-1))}function Gf(){const{braise:e}=l;e&&(wr.tremble>0?e.trem=0:nC())}function nC(){const{braise:e}=l;if(!e)return;const t=wr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ds({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(ds({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}Mk(e,t,Ua),l.braise=null}function f_(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(ds({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function ru(){const{relic:e}=l;e&&(Fr.tremble>0?e.trem=0:oC())}function oC(){const{relic:e}=l;if(!e)return;const t=Fr,n=e.s*.6-Ep/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ds({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(ds({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}Mk(e),l.relic=null}function d_(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!mx(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,ru(),Gf())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/Xd),s=e+Xt()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=an.fond*r*l.slowMul;l.birdX=Math.min(e-Te,l.birdX+a/u*f),l.birdY=J(l.birdY+c/u*f,sn+Te,t-sn-Te);const d=Math.min(1,l.tnWarn/Xd);l.tnScroll=1-(1-E3)*(1-(1-d)*(1-d)),l.tnWarn>=Xd&&(l.tn={x:e+Xt()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=c_()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=J(o,-.5,an.chase)*l.slowMul,n.y=J(n.y,Xt(),t-Xt()),n.ring+=.05*l.slowMul,n.x<-Xt()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/vD)),l.tnScroll=1-(1-E3)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",Ff(l,"tn"))}function h_(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Kx()),c=Math.max(0,an.force-an.fond),u=(an.fond+c*Math.pow(a,an.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=J(l.birdX,Te,n-Te),l.birdY=J(l.birdY,sn+Te,o-sn-Te),i<Xt()?l.invulnTimer>0||nk.actif?(l.birdX=J(l.birdX-r/i*(Xt()+6),Te,n-Te),l.birdY=J(l.birdY-s/i*(Xt()+6),sn+Te,o-sn-Te),!1):(e(),!0):!1}function A5(e,t,n){$8(e,t,n)}function p_(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||Pr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=ka(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||Pr(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of _f(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,w,A;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(w=y,A=-1):h<-.001?(w=b,A=1):y<b?(w=y,A=-1):(w=b,A=1),M<=w?(A5(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&yk(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(A5(n,0,A*w),o?(n.vy0??0)*A<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=A,n.plaqT=3)),a=ka(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function m_(){const{tn:e}=l;if(!e)return;const t=Kx()*1.1,n=Xt(),o=[];for(const r of l.obs){if(r.dead||fs(r))continue;const s=e.x-yx(r),i=e.y-bx(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){k5(r)&&(_g(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*an.frag*.06*l.slowMul,(a<M5()||r.fat>=1||k5(r))&&(_g(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){f_(r,o),r.dead=!0;continue}}}else l_(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<M5()){u_(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function k5(e){const t=e.w??ge;return e.x+t>l.width||e.x<l.birdX+L3.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=L3.pas)}function g_(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(CF(Xt()),l.tnAffluxT=xD):l.tnAffluxT=0}const Ed=()=>{},Gi={onDeath:Ed,onLaunch:Ed,onRelicCaptured:Ed,onStake:Ed};function rC(e){Object.assign(Gi,e)}const sC={relics:!1};function a0(e){return`Niveau ${e}`}const iC=[1,1.5,2,2.5,3];function G0(e){return iC[e-1]??1}function Cl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const y_=120,aC=y_+350,b_=600,x_=1e3,v_=aC+b_+x_,Sd=new WeakMap;function M_(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function w_(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Sd.set(e,(Sd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=a0(t),o.append(r),o.setAttribute("aria-label",n?`${a0(t)} réussi`:a0(t)),!(e instanceof HTMLElement))return;const s=e,i=Sd.get(s)??0,a=()=>Sd.get(s)===i&&s.isConnected;M_(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},aC)})}function A_(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function ks(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function fc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=Y.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&w_(o,Y.active?Y.level:null,t)}let Ig=-1,r1=-1,s1=-1,qg=null,Vc=yo;const Ee={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let bo=null;const ja=()=>D("taw")?.querySelector(".g-head h2")??null;function kr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Ee.chiffres.get(e);if(r?.size){se(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function k_(){Ig=-1,r1=-1,s1=-1,qg=null,Vc=yo,ev()}function Vp(){const e=Math.floor(l.score);e!==Ig&&(Ig=e,kr("tawScore",e));const t=Math.floor(l.souffle);t!==r1&&(r1=t,kr("tawSouffle",t));const n=l.avale.rougit>0;n!==qg&&(qg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==s1&&(s1=o,Li())}function Li(){const e=Math.max(0,l.lives);e>yo&&(Vc=gx),ks("tawLives",e,Vc,Vc-yo),Zx(),Vc>yo&&e<=yo&&S_()}function Zx(){const e=D("tawLives");if(!e||!Ee.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Ee.coeurs.has(t.length-1-o)))}function cC(){const e=ja();if(!e)return[];if(bo===null){bo=e.textContent??"",e.setAttribute("aria-label",bo),se(e);for(const t of bo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Ug(e){switch(e.sorte){case"coeur":Ee.coeurs.add(e.rang),Zx();return;case"lettre":{Ee.lettres.add(e.rang),cC()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Ee.chiffres.get(e.id)??new Set;t.add(e.rang),Ee.chiffres.set(e.id,t);const n=D(e.id);n&&kr(e.id,n.textContent??"");return}case"case":Ee.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Ee.nom=!0,ja()?.classList.add("parti");return}}function lC(){return[...bo??ja()?.textContent??""].length}function C_(e){switch(e.sorte){case"coeur":return Ee.coeurs.has(e.rang);case"lettre":return Ee.nom||Ee.lettres.has(e.rang);case"chiffre":return Ee.cases.has(e.id)||!!Ee.chiffres.get(e.id)?.has(e.rang);case"case":return Ee.cases.has(e.id);case"nom":return Ee.nom}}function L_(){return Ee.coeurs}function E_(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function uC(e){if(e.sorte==="lettre"){const t=ja();if(!t||e.rang<0)return null;if(bo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Ee.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function C5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function fC(){return Ee.coeurs.size>0||Ee.lettres.size>0||Ee.chiffres.size>0||Ee.cases.size>0||Ee.nom}function ev(){if(!fC())return;const e=Ee.coeurs.size>0,t=[...Ee.chiffres.keys()];if(Ee.coeurs.clear(),Ee.lettres.clear(),Ee.chiffres.clear(),e&&Zx(),bo!==null){const n=ja();n&&(n.textContent=bo,n.removeAttribute("aria-label")),bo=null}for(const n of t){const o=D(n);o&&kr(n,o.textContent??"")}for(const n of Ee.cases)C5(D(n));Ee.cases.clear(),Ee.nom&&C5(ja()),Ee.nom=!1}const d2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let h2=!1;function dC(e){if(e===null){if(!h2)return;h2=!1;for(const s of d2)D(s)?.style.removeProperty("opacity");const r=ja();r&&bo!==null&&!fC()&&(r.textContent=bo,r.removeAttribute("aria-label"),bo=null);return}h2=!0;const t=cC(),n=t.length+d2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),d2.forEach((r,s)=>o(D(r),t.length+s))}function S_(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Vc=yo,Li()},{once:!0}))}function P_(){s1=Math.max(0,l.lives),Li();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>yo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Iu(e){r1=e,kr("tawSouffle",e)}function T_(){const e=D("tawSouffle");e&&(qa(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function jf(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&qa(t,"bump"))}function hC(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||ma(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!wl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!wl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const D_=60;function R_(){const e=qf(),t=dE(Dl(W.heure,{trou:0,defi:W.etats.defi},0,e),e);return{jour:fy(t,hE),gris:fy(t,XN),nuit:t.nuit,teinte:pE(t.nuit)}}let j0=1;function ji(){return j0}function tv(e,t=1){const n=e.canvas;j0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-j0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let L5=-1;function B_(e=document.documentElement){const t=R_(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*D_),r=t.nuit>0;if(o===L5&&r===e.classList.contains("nuit"))return;if(L5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);j0=1;return}const s=Dl(W.heure,{trou:0,defi:W.etats.defi},0,qf()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),j0=Number((t.teinte*100).toFixed(1))/100}const i1=new Map;function nv(e,t=ji()){const n=Math.min(1,t8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=i1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,i1.set(o,r)),r}function Jp(e,t=ji()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function bn(e,t=ji()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=i1.get(n);return o||(o=`#${Jp([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,i1.set(n,o)),o}function ov(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!wl("bleue")}function rv(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!wl("rouge")}function a1(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function Pd(e,t){return e+Math.random()*(t-e)}function F_(e){if(e<0||e>=ut.duree)return 0;if(e<ut.montee)return e/ut.montee;const t=(e-ut.montee)/(ut.duree-ut.montee);return 1-t*t*(3-2*t)}function $_(e){const t=Math.round(Pd(ut.vieMin,ut.vieMax)),n=Pd(ut.elanMin,ut.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:Pd(-.15,.15),vie:t,vieMax:t,r:Pd(ut.rMin,ut.rMax),cote:e}}function il(e){if(e<0)return 0;const t=Math.min(1,e/ut.course);return(1-Math.cos(Math.PI*t))/2}function E5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ut.course&&(r=-1,o=0)):o>=0&&(o++,n=F_(o),o>=ut.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ut.tombe)),{presence:n,t:o,pret:t,c:r}}function S5(e,t){if(!(t<0||t>=ut.emission))for(let n=0;n<ut.debit;n++)l.nueeGrains.push($_(e))}function __(){const e=tu(),t=E5({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(ov()||a1(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=E5({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(rv()||a1(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,S5("bleue",l.nueeBleueT),S5("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ut.frein,s.vy=Math.max(-.35,Math.min(ut.erranceMax,s.vy+(Math.random()-.5)*ut.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const P5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],I_={bleue:P5(Ai),rouge:P5(eu)};function ia(e,t=1){const[n,o,r]=Jp(I_[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Og=et.coudeTrait,Mu=Og*.9;function p2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function T5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(za(e,t+(n-t)*i/s,o));return r}function q_(e,t,n){const o=sv(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(p2(e,T5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),ia(t.cote),Og),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));p2(e,T5(t,t.sBas,i,o),ia(t.cote),Og)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Jc(t,i,n),u=Jc(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?za(t,t.sBas,o):[a.x,a.y],h=u?za(t,t.sHaut,o):[f.x,f.y];let p=ia(t.cote),m=Mu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=ia(t.cote,1-.75*Math.min(1,g)),m=Mu+(.5-Mu)*Math.min(1,g)}else{const g=xC(t,i,n);g>0&&(p=ia(t.cote,1-.5*g),m=Mu+(.6-Mu)*g)}p2(e,[d,h],p,m)}}function U_(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)q_(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=ia(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=ia(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function lt(e,t){return e+Math.random()*(t-e)}const it={w:et.ref,bord:0,r:et.coudeR,cote:et.coudeCote,rb:et.coinBas,bas:et.basLong};function O_(e){Object.assign(it,e)}function zf(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function pC(e=it){const t=zf(e);return t.total>0?t.droit/t.total:1}function Q_(e=it){const t=zf(e);return t.total>0?(t.droit+t.arc)/t.total:1}function N_(e,t=it){const n=zf(t),o=n.droit+n.arc+n.cote*et.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function La(e,t,n=it){const o=zf(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function G_(e,t){return La(e,il(t)).x/it.w}function j_(e,t){return La(e,il(t)).y}function Wp(e){l.filetGrains.length<et.max&&l.filetGrains.push(e)}function z_(e,t){const n=G_(e,t),o=j_(e,t),r=e==="bleue"?1:-1;for(let s=0;s<et.traineeDebit;s++){const i=Math.round(lt(22,46));Wp({cote:e,u:n,y:o+lt(-1,1),vx:r*lt(0,.35),vy:lt(-.25,.45),vie:i,vieMax:i,r:lt(.6,1.5)})}}function V_(e){const t=La(e,1),n=t.x/it.w,o=e==="bleue"?1:-1;for(let r=0;r<et.bris;r++){const s=Math.round(lt(20,40));Wp({cote:e,u:n,y:t.y,vx:o*lt(.2,1.4),vy:lt(-.8,1.4),vie:s,vieMax:s,r:lt(.8,1.8)})}}function J_(e){if(H_(e),Math.random()>et.fumee)return;const t=Math.round(lt(50,95)),n=lt(.01,.49);Wp({cote:e,u:e==="bleue"?n:1-n,y:lt(-1,1),vx:lt(-.12,.12),vy:lt(-.22,.22),vie:t,vieMax:t,r:lt(.6,1.7)})}function W_(e,t){const n=it.bord+t;return{u:(e==="bleue"?n:it.w-n)/it.w,y:it.r+Math.random()*it.cote}}function H_(e){if(it.cote<=0||Math.random()>et.fumeeCote)return;const t=Math.random()<.5,n=W_(e,t?-lt(1,3):lt(1,4)),o=Math.round(lt(50,95)),r=e==="bleue"?1:-1;Wp({cote:e,u:n.u,y:n.y,vx:r*(t?-lt(.02,.1):lt(.05,.3)),vy:lt(-.15,.15),vie:o,vieMax:o,r:lt(.6,1.7),pale:t?1:et.dedans})}function Y_(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,il(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-et.coudeTombe),r.a===0&&(r.e=0))}function X_(e){if(l.injecting)return null;const t=i_(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function K_(){const e=ie();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(Y_(n,o,r,X_(n)),e)continue;o>0&&z_(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&V_(n),r&&o<0&&J_(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/et.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const D5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Z_={bleue:D5(Ai),rouge:D5(eu)};function ga(e,t){const[n,o,r]=Jp(Z_[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let R5=null,mC=0,Jr=null,c1=!1;function eI(){if(!Jr)return null;const e=Jr.y0-Jr.oy;return{yF:e,r:it.r,haut:e+it.r,bas:e+it.r+it.cote,xG:it.bord-Jr.ox,xD:it.w-it.bord-Jr.ox}}let Td=null;function tI(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;mC=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Jr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return O_({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(et.basLong,(t/2-m-f)/2))}),d}function nI(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=tI(e,t,n);if(e!==R5&&(R5=e,Td=e.getContext("2d"),c1=!1),!Td)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,c1=!1),Td.setTransform(r,0,0,r,0,0),{c:Td,w:t,h:n,y0:o}}function B5(e,t,n,o){const r=La(t,il(n)),s=r.x,i=o+r.y,a=il(n),c=il(Math.max(0,n-et.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const b=La(t,c+(a-c)*y/u),M=La(t,c+(a-c)*(y+1)/u),x=(y+1)/u;e.strokeStyle=ga(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Tr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,ga(t,1)),h.addColorStop(.45,ga(t,.55)),h.addColorStop(1,ga(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function l1(e){const t=l.coudes[e];return t.a>0&&t.e>pC()}function oI(){return!l1("bleue")&&!l1("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function F5(e,t,n){const o=l.coudes[t],r=pC();if(!l1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=Q_(),c=zf(it),u=(c.droit+c.arc+c.cote*et.fonduDepuis)/c.total,f=(w,A,k)=>{const L=Math.max(2,Math.ceil((A-w)*c.total/k)),E=[];for(let T=0;T<=L;T++){const P=La(t,w+(A-w)*T/L);E.push({x:P.x,y:n+P.y})}return E},d=w=>{e.beginPath(),w.forEach((A,k)=>k===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y))},[h,p,m]=Tr(),g=w=>`rgba(${h},${p},${m},${w.toFixed(3)})`,y=Math.min(i,u),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=et.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=ga(t,s),e.lineWidth=et.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=u)return;const x=f(u,i,3);e.lineCap="butt";for(let w=0;w+1<x.length;w++){const A=u+(i-u)*(w+.5)/(x.length-1),k=1-N_(A),L=[x[w],x[w+1]];e.strokeStyle=g(o.a*k),e.lineWidth=et.coudeGomme,d(L),e.stroke(),e.strokeStyle=ga(t,s*k),e.lineWidth=et.coudeTrait,d(L),e.stroke()}}function $5(e,t){if(!e)return;const n=l1(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(it.bord+it.r-mC).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function _5(){const e=nI();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");$5(s,"bleue"),$5(i,"rouge");const a=oI()||ma();if(!(a&&!c1)&&(t.clearRect(0,0,n,o),c1=!a,!a)){F5(t,"bleue",r),F5(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*et.grainAlpha*(c.pale??1);t.fillStyle=ga(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&B5(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&B5(t,"rouge",l.nueeRougeC,r),Jr&&U_(t,Jr.ox,Jr.oy),tv(t)}}function rI(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Qg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[w,A]=e[b+1],[k,L]=Vf(M,x,w,A,s,i),E=Math.hypot(k-s,L-i);E<c&&(c=E,a=b)}const[u,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[w,A]=e[g];(M>w+1e-6||M>w-1e-6&&Math.abs(x-i)<Math.abs(A-i))&&(g=b)}const y=(b,M)=>{const x=[b];let w=M>0?(a+1)%n:a;for(let A=0;A<n;A++){const k=e[w],L=x[x.length-1];if((k[0]!==L[0]||k[1]!==L[1])&&x.push(k),w===g)break;w=(w+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Hp(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Ng(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function z0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function Vf(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function m2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),b=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let w=g;w<=y;w++)c[x*i+w].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const sI=[];function gC(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:sI}function c0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function iI(e,t,n){const o=e/2,r=t/2;let s=t*Yt.hauteur/2,i=s*Yt.rapport;i>e*Yt.largeur/2&&(i=e*Yt.largeur/2,s=i/Yt.rapport);const a=[];for(let p=2;p<=Yt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Yt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function aI(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function cI(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)u.push(h),f.push(M);else if(p<=0){const x=p/(p-b);u.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);u.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[u,f]}function I5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const q5=(e,t)=>(e+1048576)*2097152+(t+1048576);function lI(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function uI(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Yt.desordre)*t,i+(y+.5+(n()-.5)*Yt.desordre)*t])}const d=Yt.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[E,T]of f)y=Math.min(y,Math.floor(E/d)),b=Math.min(b,Math.floor(T/d)),M=Math.max(M,Math.floor(E/d)),x=Math.max(x,Math.floor(T/d));const w=M-y+1,A=x-b+1,k=Array.from({length:w*A},()=>[]);f.forEach(([E,T],P)=>{k[(Math.floor(T/d)-b)*w+Math.floor(E/d)-y].push(P)});const L=[];return f.map((E,T)=>{let P=[[r,i],[s,i],[s,a],[r,a]],S=[-1,-1,-1,-1];const I=Math.floor(E[0]/d),$=Math.floor(E[1]/d);L.length=0;for(let F=-1;F<=1;F++)for(let R=-1;R<=1;R++){const q=I+F-y,_=$+R-b;if(q<0||_<0||q>=w||_>=A)continue;const U=k[_*w+q];for(const O of U){const N=f[O];O!==T&&Math.abs(N[0]-E[0])<=d&&Math.abs(N[1]-E[1])<=d&&L.push(O)}}L.sort((F,R)=>F-R);let B=I5(P,E);for(const F of L){const R=f[F];if(P.length<3||Math.hypot(R[0]-E[0],R[1]-E[1])<1e-6)continue;const q=R[0]-E[0],_=R[1]-E[1];q*q+_*_>4*B*(1+1e-9)+1e-6||([P,S]=cI(P,S,E,R,F),B=I5(P,E))}return{x:E[0],y:E[1],poly:P,nb:S}})};let p=h();for(let y=0;y<Yt.detente;y++)f=p.map((b,M)=>b.poly.length>=3?lI(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let A=-1;A<=1;A++)for(let k=-1;k<=1;k++){const L=m.get(q5(M+A,x+k));if(L&&Math.hypot(L[0]-y,L[1]-b)<.01)return L}const w=[y,b];return m.set(q5(M,x),w),w};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,w)=>{const A=g(x);if(b.length&&b[b.length-1]===A){M[M.length-1]=y.nb[w];return}b.push(A),M.push(y.nb[w])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function fI(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function yC(e,t){return Math.max(Yt.passage*e,2*t+1+2*Yt.ploieMin)}const bC=e=>e/2-1,Dd=3;function U5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function dI(e,t,n,o,r,s,i,a=Yt.voronoi){const c=iI(e,t,r),u=o==="voronoi"?uI(c,n*a,r):aI(c,e,t,n),f=u.map(G=>G.poly.length>=3&&c.dedans(G.x,G.y)),d=yC(o==="voronoi"?n*a:n,s),h=(G,Q)=>{const X=u[G],te=X.nb[Q];return te>=0&&!!f[te]&&fI(X,Q)>=d},p=(G,Q)=>{const X=u[G].nb[Q];return X<0||!f[X]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((G,Q)=>{if(!f[Q]||m[Q]>=0)return;const X=g.length;let te=0;m[Q]=X;for(const oe=[Q];oe.length;te++){const pe=oe.pop();u[pe].nb.forEach((ve,_e)=>{h(pe,_e)&&m[ve]<0&&(m[ve]=X,oe.push(ve))})}g.push(te)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,w=1/0,A=[[0,0],[0,0]],k=0;if(u.forEach((G,Q)=>{if(!f[Q]||m[Q]!==y)return;const X=G.poly.length,te=oe=>{const[pe,ve]=G.poly[oe],[_e,xe]=G.poly[(oe+1)%X];return p(Q,oe)&&ve-xe>=Math.abs(_e-pe)&&ve>xe};for(let oe=0;oe<X;oe++){if(!te(oe)||te((oe-1+X)%X))continue;let pe=oe;for(;te((pe+1)%X)&&(pe+1)%X!==oe;)pe=(pe+1)%X;const ve=G.poly[oe],_e=G.poly[(pe+1)%X],xe=ve[1]-_e[1],re=bC(n);if(re<i+2||xe<2*re+2||Math.abs(_e[0]-ve[0])>.6*xe)continue;const qt=Math.min(Math.max(G.y,_e[1]+re+1),ve[1]-re-1),Nn=(ve[0]+_e[0])/2+Math.abs(qt-t/2)*3;if(Nn>=w)continue;const Ji=Ss=>[ve[0]+(_e[0]-ve[0])*(ve[1]-Ss)/xe,Ss],Es=Ji(qt-re),lr=Ji(qt+re),hn=Math.max(Es[0],lr[0])+re+1;S(G.poly,hn,Es[1],lr[1])&&P(Q,oe,pe,Math.min(Es[0],lr[0])-.5,qt-re-Dd,qt+re+Dd)&&(w=Nn,b=Q,M=oe,x=pe,A=[Es,lr],k=hn)}}),b<0)return null;{const G=u[b],Q=G.poly.length;if(x!==M){const X=[];for(let pe=0;pe<Q;pe++)(M<=x?pe>M&&pe<=x:pe>M||pe<=x)||X.push(pe);const te=X.map(pe=>G.poly[pe]),oe=X.map(pe=>pe===M?-1:G.nb[pe]);M=X.indexOf(M),G.poly=te,G.nb=oe}}const L=new Uint8Array(u.length);L[b]=1;for(const G=[b];G.length;){const Q=G.pop();u[Q].nb.forEach((te,oe)=>{h(Q,oe)&&!L[te]&&(L[te]=1,G.push(te))})}u.forEach((G,Q)=>{L[Q]||(f[Q]=!1)});const E=new Int32Array(u.length).fill(-1),T=[];u.forEach((G,Q)=>{f[Q]&&(E[Q]=T.length,T.push({x:G.x,y:G.y,poly:G.poly,nb:[]}))});function P(G,Q,X,te,oe,pe){for(let ve=0;ve<u.length;ve++){if(!f[ve]||m[ve]!==y)continue;const _e=u[ve],xe=_e.poly.length;for(let re=0;re<xe;re++)if(!h(ve,re)&&!(ve===G&&(Q<=X?re>=Q&&re<=X:re>=Q||re<=X))&&U5(_e.poly[re],_e.poly[(re+1)%xe],te,oe,pe))return!1}return!0}function S(G,Q,X,te){return[X+s,(X+te)/2,te-s].every(oe=>z0(G,Q,oe)&&pI(G,Q,oe)>=s)}const I=[];u.forEach((G,Q)=>{if(!f[Q])return;const X=E[Q];T[X].nb=G.nb.map((te,oe)=>h(Q,oe)?E[te]:(te>=0&&f[te]&&te>Q&&I.push({base:[G.poly[oe],G.poly[(oe+1)%G.poly.length]],cases:[X,E[te]]}),-1))});const $=[],B=u[b],F=B.poly[M],R=B.poly[(M+1)%B.poly.length];u.forEach((G,Q)=>{f[Q]&&G.poly.forEach((X,te)=>{!p(Q,te)||Q===b&&te===M||$.push({a:X,b:G.poly[(te+1)%G.poly.length],i:E[Q],pris:!1})})});const q=(G,Q)=>Math.abs(G[0]-Q[0])<.01&&Math.abs(G[1]-Q[1])<.01,_=[F,R];let U=R,O=[R[0]-F[0],R[1]-F[1]];for(let G=0;G<=$.length&&!q(U,F);G++){let Q=null,X=1/0;for(const te of $){if(te.pris||!q(te.a,U))continue;const oe=[te.b[0]-te.a[0],te.b[1]-te.a[1]],pe=Math.atan2(O[0]*oe[1]-O[1]*oe[0],O[0]*oe[0]+O[1]*oe[1]);pe<X&&(X=pe,Q=te)}if(!Q)return null;Q.pris=!0,_.push(Q.b),U=Q.b,O=[Q.b[0]-Q.a[0],Q.b[1]-Q.a[1]]}if(!q(U,F))return null;_[_.length-1]=F;for(const G of $)G.pris||I.push({base:[G.a,G.b],cases:[G.i,G.i]});const{haut:N,bas:ee}=Qg(_,A),ae=[N,ee].map(G=>{const[Q,X,te]=G,oe=Math.hypot(X[0]-Q[0],X[1]-Q[1])<Yt.recolle,[pe,ve]=oe?[X,te]:[Q,X];return ve&&ve[0]-pe[0]<-.5*Math.abs(ve[1]-pe[1])?null:pe});if(!ae[0]||!ae[1]||(A=[ae[0],ae[1]],!S(B.poly,k,A[0][1],A[1][1])))return null;{const G=Math.min(A[0][0],A[1][0])-.5,Q=A[0][1]-Dd,X=A[1][1]+Dd;for(let te=1;te<_.length;te++)if(U5(_[te-1],_[te],G,Q,X))return null}return{cases:T,cote:n,entree:E[b],contour:mI(_,r),bouche:A,xEntree:k,fixes:I,grille:null,creusage:{suite:Yt.suite,porte:Yt.porte}}}function hI(e,t,n,o,r,s){const i=n,a=bC(n);if(a<r+2)return null;const c=yC(n,o),u=Math.min(t*Hi.hauteur/2,e*Hi.largeur/2),f=Math.max(2,Math.floor(u/i-Hi.coeur)),d=R=>(Hi.coeur+R-1)*i,h=[1,Hi.premier];for(let R=2;R<=f;R++){const q=h[R-1],_=2*Math.PI*(d(R)+i/2)/q,U=2*d(R)*Math.sin(Math.PI/(2*q));h.push(_>Hi.dedouble*i&&U>=c?q*2:q)}const p=[0];for(let R=1;R<=f;R++)p.push(p[R-1]+h[R-1]);const m=h[f],g=(R,q)=>{const _=h[R];return p[R]+(q%_+_)%_},y=R=>m/h[R],b=e/2,M=t/2,x=2*Math.PI/m,w=Math.PI-x/2,A=R=>w+(R%m+m)%m*x,k=(R,q)=>{const _=A(q);return[b+R*Math.cos(_),M+R*Math.sin(_)]},L=(R,q)=>[b+R*Math.cos(q),M+R*Math.sin(q)],E=(R,q,_)=>{const U=Math.max(2,Math.ceil((_-q)*x*R/4)),O=A(q),N=[k(R,q)];for(let ee=1;ee<U;ee++)N.push(L(R,O+(_-q)*x*ee/U));return N.push(k(R,_)),N},T=d(f+1),P=Math.asin(a/T),S=L(T,Math.PI-P),I=L(T,Math.PI+P),$=()=>{const R=Math.max(1,Math.ceil((x/2-P)*T/4)),q=A(0),_=A(1),U=[k(T,0)];for(let O=1;O<R;O++)U.push(L(T,q+(Math.PI-P-q)*O/R));U.push(S,I);for(let O=1;O<R;O++)U.push(L(T,Math.PI+P+(_-Math.PI-P)*O/R));return U.push(k(T,1)),U},B=[];{const R=d(1),q=y(1),_=Array.from({length:Hi.premier},(U,O)=>E(R,O*q,(O+1)*q));B.push({x:b,y:M,poly:_.map(U=>U[0]),nb:_.map((U,O)=>g(1,O)),arcs:_,fin:_.flatMap(U=>U.slice(0,-1))})}for(let R=1;R<=f;R++){const q=h[R],_=y(R),U=d(R),O=d(R+1);for(let N=0;N<q;N++){const ee=N*_,ae=ee+_,G=[],Q=[],X=[];if(R===f){const _e=R===f&&N===0?$():E(O,ee,ae);G.push(_e[0]),Q.push(-1),X.push(_e)}else{const _e=h[R+1]/q,xe=y(R+1);for(let re=0;re<_e;re++){const qt=E(O,ee+re*xe,ee+(re+1)*xe);G.push(qt[0]),Q.push(g(R+1,N*_e+re)),X.push(qt)}}G.push(k(O,ae)),Q.push(g(R,N+1)),X.push(null),G.push(k(U,ae)),Q.push(R===1?0:g(R-1,Math.floor(N*h[R-1]/q))),X.push(E(U,ee,ae).reverse()),G.push(k(U,ee)),Q.push(g(R,N-1)),X.push(null);const te=[];G.forEach((_e,xe)=>{const re=X[xe];re?te.push(...re.slice(0,-1)):te.push(_e)});const oe=A(ee)+_*x/2,[pe,ve]=L((U+O)/2,oe);B.push({x:pe,y:ve,poly:G,nb:Q,arcs:X,fin:te})}}const F=[];for(let R=0;R<m;R++){const q=B[g(f,R)].arcs?.[0];F.push({base:q,graine:s(),chute:s(),rebours:!1})}return{cases:B,cote:n,entree:g(f,0),contour:F,bouche:[I,S],xEntree:Math.max(I[0],S[0])+a+1,fixes:[],grille:null}}function pI(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=Vf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function mI(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function gI(){const e=eI();if(e)return e;const t=l.width,n=l.height,o=et.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Je,xD:t+Je}}let u1=0;const Gg=(e,t,n)=>e+(t-e)*n,yI=(e,t,n)=>{const o=J((n-e)/(t-e),0,1);return o*o*(3-2*o)},Mt=(e,t)=>e+Math.random()*(t-e),me=(e,t)=>e.pts[t],Ll=e=>e.cote==="bleue"?-1:1;function bI(e){const t=J(e,0,1);return J(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function xI(e){let t=El(e);const n=cv(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=lv(t,n),o++;return Math.max(1,o)}function sv(e){if(e.cote==="bleue")return e.bord0+l.dlXG+Je;const t=l.dlLab,n=l.width+Je;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function za(e,t,n){if(t<e.arc){const o=-Math.PI/2+Ll(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Jc(e,t,n){const o=me(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function vI(e,t){return yI(e.necrose,e.cede,t)}function xC(e,t,n){return t>=Le.jonction||n>=e.cede?0:vI(e,n)*(1-t/Le.jonction*.6)}function MI(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Le.points,c=l.dlFilD,u=Math.round((o<0?Le.cedeBleue:Le.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-Le.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=za(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=J(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(Mt(Le.boutMin,Le.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(me(f,g-1).coupe=0),p=g-1}}return f}function wI(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=xI(e),l.dlRetrait={bleue:!1,rouge:!1},u1=l.dlS,ie())return;const t=gI();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(MI(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function AI(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function Yp(e){l.dlGrains.length<Le.grains&&l.dlGrains.push(e)}function O5(e,t,n){Yp({k:"fibre",cote:e.cote,x:t-Ll(e),y:n,vx:-Ll(e)*Mt(15,65)/60,vy:Mt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function vC(e,t,n,o,r){const s=Math.round(Mt(30,42));Yp({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:Mt(.6,1.3)})}function jg(e,t,n,o){Yp({k:"cendre",cote:e.cote,x:t,y:n,vx:Mt(o?-30:-18,o?30:18)/60,vy:(Mt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:Mt(.45,1)})}function kI(e,t,n,o){const r=Math.round(Mt(Le.poussiereTientMin,Le.poussiereTientMax)),s=r+36;Yp({k:"cendre",cote:e.cote,x:t,y:n,vx:Mt(-6,6)/60,vy:(Mt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:Mt(.5,1.1),tient:r,suit:o})}function zg(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)MC(e,r,s,t);e.cote==="rouge"&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,t));const n=1/(60*Le.sous),o=me(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=me(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Ll(e):-Ll(e);s.px=s.x-a*Le.fouet*i*n}}function MC(e,t,n,o){if(me(e,t).chute===1/0){for(let r=t;r<=n;r++)me(e,r).chute=o;for(let r=t;r<n;r++)me(e,r).mort=o+Mt(Le.boutVieMin,Le.boutVieMax);t-1===e.iM&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,o))}}function CI(e,t,n){const o=l.height,r=l.dlS,s=sv(e),i=t.xPente-Hf(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*J(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=J((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:Gg(Jf(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Gg(Wf(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,J(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,J(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=me(e,h).s&&MC(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=me(e,e.iM).s,zg(e,n))}function LI(e,t){for(let s=0;s<=e.fin;s++)me(e,s).chute=Math.min(me(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(Mt(3,e.fin-3));me(e,i).coupe=Math.min(me(e,i).coupe,t+Math.round(Mt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;me(e,s).mort=t+Gg(Le.defaitMin,Le.defaitMax,J(i,0,1))*Mt(.85,1)}}function EI(e,t){const n=l.dlS,o=l.dlXG,r=l.width+Je,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-Hf(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[Jf,Wf]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function SI(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function PI(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=u1-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+Je;for(let f=3;c&&f<=e.fin;f++){const d=me(e,f);if(d.x<u&&z0(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of EI(t,c))for(let p=3;p<=e.fin;p++){const m=me(e,p),g=n[p];if(SI([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){me(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)me(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=me(e,f),h=me(e,f+1);f>=s&&(d.mort=o);const p=f-s<Le.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?kI(e,y+Mt(-1.2,1.2),b+Mt(-1.2,1.2),a):jg(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=me(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=Mt(10,50)/60;vC(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function TI(e,t,n){const o=e.pts.length-1,r=Ll(e),s=1/(60*Le.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<Le.sous;f++){for(let d=0;d<=o;d++){if(Jc(e,d,t))continue;const h=me(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Le.bombe:-r*Le.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[w,A,k]=h.ph;g+=Le.tord*(Math.sin(7.3*u+w)+.7*Math.sin(12.9*u+A)),y+=Le.tordY*Math.sin(9.1*u+k)}const b=p?Le.amortiChute:Le.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Le.g+y)*i}for(let d=0;d<Le.iterations;d++){if(a){const h=me(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=me(e,h);if(p.coupe<=t)continue;const m=me(e,h+1),g=c*(1+.9*xC(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Le.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=me(e,h);Jc(e,h,t)?[p.x,p.y]=za(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Jc(e,f,t)||me(e,f-1).coupe<=t||me(e,f).coupe<=t)continue;const d=me(e,f-1),h=me(e,f),p=me(e,f+1),m=((d.x+p.x)/2-h.x)*Le.lisse,g=((d.y+p.y)/2-h.y)*Le.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=me(e,f);Jc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=me(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function DI(e,t,n){const o=sv(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*bI(t/Math.max(1,Le.decolle*l.dlFilD)),e.sHaut>=e.long&&zg(e,t)):n?CI(e,n,t):zg(e,t),e.lache<0)){const[s,i]=za(e,e.sHaut,o);if(e.sHaut>0&&O5(e,s,i),e.sBas<e.long){const[a,c]=za(e,e.sBas,o);O5(e,a,c)}}t>=e.cede&&me(e,0).chute===1/0&&LI(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(TI(e,t,o),e.cote==="rouge"&&n&&PI(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=me(e,Math.floor(Math.random()*Le.jonction));vC(e,s.x,s.y,Mt(-18,18)/60,Mt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=me(e,s);if(t<i.chute||i.coupe<=t)continue;const a=me(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&jg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)jg(e,c,u,!0)}}function RI(e,t){for(let n=0;n<e.pts.length-1;n++){const o=me(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function BI(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)DI(r,e,t);l.dlFils=l.dlFils.filter(r=>!RI(r,e));const n=l.dlS-u1;u1=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Xp=6,wC=Math.PI/6,Q5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function oh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function N5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function G5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function AC(e,t,n,o,r){const s=N5(e,t,n),i=N5(e,t,o),a=G5(e,t,n),c=G5(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const w=x/b,A=1-w;M.push([A*A*s[0]+2*A*w*g[0]+w*w*i[0],A*A*s[1]+2*A*w*g[1]+w*w*i[1]])}return M}function iv(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const FI=Math.PI/9;function f1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=iv(e[a-n],e[a],e[a+n]),s>FI))break}return r}function j5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=iv(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=oh(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(f1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(f1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)u.push(e[f++]);for(u.push(...AC(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)u.push(e[f++]);return u}function z5(e,t,n=Xp){const o=oh(e),r=oh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,f1(a,c,-1,u),f1(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=oh(a),h=AC(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const V5=()=>!1;function $I(e,t=Xp,n=!1,o=wC,r=V5,s=V5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!Q5(c,a))&&i.push(a)}if(n){for(;i.length>2&&Q5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return j5([d,...h,d],t,o,r,s)}return i.length<3?i:j5(i,t,o,r,s)}const _I=.12,J5=.14;function W5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function kC(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function II(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function qI(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=II(kC(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-J5,Math.min(J5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*_I}}}const Je=.75,nr=e=>{const t=J(e,0,1);return t*t*(3-2*t)};function Va(){return ne.boule+.75}function UI(e){return Math.max(0,(e-2*Va()-1)/2)}function OI(e,t,n){let o=Math.max(5,Math.floor(t*ne.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*ne.largeur,r*ne.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-ne.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Je,xPente:Math.min(u-n,Math.max(n,e*ne.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function H5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=c0(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-ne.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Je,xPente:Math.min(f-n.cote,Math.max(n.cote,e*ne.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const QI=["rectangle","grille","voronoi","rond"];function NI(e,t=$e){const n=QI.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*GI(e,t,n,o,r){if(o==="rond"){const i=hI(e,t,n,Va(),Te,r);if(i)return{plan:H5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=dI(e,t,n,o,r,Va(),Te);if(a)return{plan:H5(e,t,a),forme:a};yield}const s=OI(e,t,n);return{plan:s,forme:rI(s)}}let CC=null;function Lse(e){CC=e}function Jf(e,t,n){return n>=e.xBouche?null:LC(e,n,t/2-e.demi,e.milieu-e.g)}function Wf(e,t,n){return n>=e.xBouche?null:LC(e,n,t/2+e.demi,e.milieu+e.g)}function Hf(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function LC(e,t,n,o){const r=Hf(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const al=e=>1<<e;function av(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function Y5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of av(e,s))e.ouvert[s]&al(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Ja(e,t){const n=e.cases[t];return[n.x,n.y]}function jI(e,t){return av(e,t).filter(([,n])=>e.ouvert[t]&al(n)).length}function zI(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const E=t()<o?f.length-1:Math.floor(t()*f.length),T=f[E],P=av(e,T).filter(([$])=>!u[$]);if(!P.length){f.splice(E,1);continue}const[S,I]=P[Math.floor(t()*P.length)];c[T]=c[T]|al(I),c[S]=c[S]|al(s[S].nb.indexOf(T)),u[S]=1,f.push(S)}const d=Y5({cases:s,ouvert:c},i),h=Array.from({length:a},(E,T)=>T).filter(E=>E!==i&&jI({cases:s,ouvert:c},E)===1).sort((E,T)=>d[T]-d[E]),p=h[Math.floor(h.length*r)]??a-1,m=Y5({cases:s,ouvert:c},p),g=Ng(e.contour.map(E=>E.base),e.contour.map(E=>E.rebours)),[y,b,M,x]=c0(g),w={x0:y,y0:b,x1:M,y1:x},A=Qg(g,e.bouche);let k=e.cote;s.forEach((E,T)=>{E.poly.forEach((P,S)=>{if(!(c[T]&al(S)))return;const I=E.poly[(S+1)%E.poly.length];k=Math.min(k,Math.hypot(I[0]-P[0],I[1]-P[1]))})});const L={cases:s,cote:e.cote,ploie:UI(k),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:w,enroule:A,seauxCases:m2(s.map(E=>c0(E.fin??E.poly)),w,e.cote,0),seauxMurs:m2([],w,e.cote,0),grille:e.grille,joints:[]};return L.murs=HI(L,e.fixes,t),L.joints=VI(L.murs,g),e.grille||(L.contour=WI(e.contour,L.joints),L.enroule=Qg(Ng(L.contour.map(E=>E.base),L.contour.map(E=>E.rebours)),e.bouche)),L.seauxMurs=m2(L.murs.map(E=>c0(E.base)),w,e.cote,2*Va()+L.ploie),L}function VI(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=Vf(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function JI(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function EC(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function WI(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function HI(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Ja(e,e.entree),[d,h]=Ja(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[w,A]=b[b.length-1],L=Math.hypot(M-u,x-f)<=Math.hypot(w-u,A-f)?b:[...b].reverse(),[E,T]=L[0],[P,S]=L[L.length-1];p.push({base:L,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(E-d,T-h)<=Math.hypot(P-d,S-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&al(M))return;const x=g.poly[M],w=g.poly[(M+1)%g.poly.length],A=g.arcs?.[M]??[x,w];m(y,b,x[0]<w[0]||x[0]===w[0]&&x[1]<=w[1]?[...A]:[...A].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function Wa(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+u)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,w=T=>{const P=Math.pow(Math.sin(Math.PI*T),1.3),S=Math.sin(Math.PI*T+o*.03+t*6);return r*n*P*(.8*x+.2*S)},A=[];if(e.length===2){for(let T=0;T<=s;T++){const P=T/s,S=w(P);A.push([i+f*P+p*S,a+d*P+m*S])}return A}const k=[0];for(let T=1;T<e.length;T++){const[P,S]=e[T-1],[I,$]=e[T];k.push(k[T-1]+Math.hypot(I-P,$-S))}const L=k[k.length-1];let E=1;for(let T=0;T<=s;T++){const P=T/s,S=P*L;for(;E<e.length-1&&k[E]<S;)E++;const[I,$]=e[E-1],[B,F]=e[E],R=Math.hypot(B-I,F-$)||1,q=T===s?1:(S-k[E-1])/R,_=w(P);A.push([I+(B-I)*q-(F-$)/R*_,$+(F-$)*q+(B-I)/R*_])}return A}function Yf(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(J((e-ne.mouDebut)/(1-ne.mouDebut),0,1),1.2)}function SC(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=J(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function X5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=SC(e,t,s,i,a,c);u&&o(u)}}function PC(e){return Math.ceil(Hp(e)/4)}function YI(e,t,n,o,r){const s=Va(),i=e.ploie,a=gC(e.seauxMurs,t.x,t.y);for(const c of e.contour)X5(t,s,Wa(c.base,c.graine,n,o,i,PC(c.base)),r);for(const c of a){const u=e.murs[c];X5(t,s,Wa(u.base,u.graine,n,o,i),r)}XI(e,t,s)}function XI(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=Vf(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=z0(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function KI(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*ne.elan)*(1-ne.frottement),i.vy=(i.vy+o*ne.elan)*(1-ne.frottement);const a=Math.hypot(i.vx,i.vy);a>ne.vMax&&(i.vx*=ne.vMax/a,i.vy*=ne.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,YI(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+ne.rebond)*d*u,i.vy-=(1+ne.rebond)*d*f)});return i}function Ea(e){return e.cote*.42}function ZI(e,t,n){const[o,r]=Ja(e,e.sortie);return Math.hypot(t-o,n-r)<Ea(e)}function d1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>Wa(u.base,u.graine,t,n,o,PC(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(EC(e,g[0],g[1])||iv(p[p.length-2],g,m[1])<=wC)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=z5(s[f],s[u]);continue}const[y,b]=z5(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function TC(e,t,n){return Ng(d1(e,t,n),e.contour.map(o=>o.rebours))}function DC(e,t,n){const o=ne.sortie,r=Ea(e);if(n<o.effaceFin){const[a,c]=Ja(e,e.sortie),u=J((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=J((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*nr((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=J((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=J((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=J((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Kp(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return eq(h)}function eq(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function tq(e,t,n){return t+n>=e.xGoulot}function nq(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return nr(Math.min(1,e/ne.paniqueMonte))}return 0}function oq(e){return e.xEntree-Va()+.5}function RC(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Jf(e,t,f+m),y=Wf(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=J(s,d+i,Math.max(d+i,h-i));return[u,p]}function cv(e,t){const n=e/(ne.arriveeMax-ne.freinage/2);return Math.max(.5,t,n)}function lv(e,t){const n=Math.max(.5,t),o=n*ne.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Xf(e){const t=1-l.dlS/El(e);return J((t-.45)/.5,0,1)}function BC(e,t){return nr((e-.1-.6*t)/.3)}function rq(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,mn=null,ru(),Gf()}let mn=null;function sq(){const e=l.width,t=l.height;if(mn&&(mn.W!==e||mn.H!==t)&&(mn=null),!mn){const n=$h("formeDedale"),o=CC??NI(l.dlForme,n),r=$h("dedale");mn={W:e,H:t,forme:o,rng:r,essais:GI(e,t,FC(ne.cases),o,r),trace:null}}if(!mn.trace){const n=mn.essais.next();return n.done&&(mn.trace=n.value),!1}return!0}function FC(e){return e[Math.min(l.dlCompte,e.length-1)]}function iq(){const e=sq(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<ne.blanc||!e||!mn?.trace)return;const{plan:o,forme:r}=mn.trace;l.dlForme=mn.forme,l.dlPlan=o,l.dlLab=zI(r,mn.rng),mn=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=El(o),l.dlXG=-Je,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(FC(ne.chrono)*60),l.dlChrono=l.dlChronoMax,wI(o)}function El(e){return l.width+Je-e.xPente+Hf(e)+10}function Kf(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,AI(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,Ff(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=X6,l.invulnTimer=90)}function aq(e){(l.dlBoule>0||cq(l.dlS,cv(El(e),l.currentSpeed))<=ne.mue+ne.roulade||tq(e,l.birdX-l.dlS,Te))&&$C()}function cq(e,t){let n=0;for(;e>0&&n<1e4;)e=lv(e,t),n++;return n}function $C(){const e=l.dlBoule+1/ne.mue;l.dlBoule=e>1-1e-9?1:e}function lq(){return Te+(Va()-Te)*l.dlBoule}function uq(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:Jf(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Wf(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function fq(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*ne.elan)*(1-ne.frottement),c.vy=(c.vy+i*ne.elan)*(1-ne.frottement);const u=Math.hypot(c.vx,c.vy);u>ne.vMax&&(c.vx*=ne.vMax/u,c.vy*=ne.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+ne.rebond)*p*d,c.vy-=(1+ne.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,w]of uq(e,t,n,o,c.x,a)){const A=SC(c,a,b,M,x,w);A&&f(A)}const[h,p]=RC(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function dq(e,t,n,o){const r=l.birdX,s=l.birdY;aq(e);const i=lq();if(l.dlBoule>0){const a=o>1?1/o:1,c=fq(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=Kp(l.dlRot,c.x-r,c.y-s,ne.boule);return}if(o>.001){const a=ai*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=RC(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function hq(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!mx(l)&&(l.dlTimer--,l.dlTimer<=0&&rq());return}if(l.dlPeurT++,l.dlPhase==="calme"){iq();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){Kf(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=lv(l.dlS,cv(El(o),l.currentSpeed));const i=1-l.dlS/El(o);l.dlXG=-Je+(oq(o)+Je)*i,dq(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/ne.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){$C(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=KI(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,Yf(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=Kp(l.dlRot,u.x-a,u.y-c,ne.boule),ZI(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*ne.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Ja(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-nr((s/ne.porte-.05)/.4),s>=ne.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,yq(r));return}if(l.dlPhase==="teleporte"){bq(r,s);return}pq(s)}function pq(e){const t=mr;if(e===t.detache&&(Cx()||(l.lives--,l.lives>0&&l.coups++),KB(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){uv(e),e>=t.finPartie&&(l.lives=0,Li(),Kf(!1),Gi.onDeath());return}e>=t.detache&&!ie()&&l.porteur?mq(e):gq(e)}function mq(e){const t=mr,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)ak(n,o,r);if(e<t.accroche){uv(e);return}const[s,i]=WB(n,o,r);e>t.accroche&&(l.dlRot=Kp(l.dlRot,s-l.birdX,i-l.birdY,ne.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+ne.boule*3?0:1,e>=Hs.mue&&(l.dlBoule=Math.max(0,1-(e-Hs.mue)/t.formation)),e>=Hs.mueFin&&(l.lookX=0,l.lookY=-1),e>=Hs.vol&&Kf(!0)}function gq(e){const t=mr.repli;if(e<t.remonte){uv(e);return}l.dlEchelle=1,Bp(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Kf(!0)}function uv(e){e<=ne.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+ne.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function yq(e){const t=Yf(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...d1(e,t,n).map((r,s)=>W5(r,e.contour[s].chute)),...e.murs.map(r=>W5(Wa(r.base,r.graine,t,n,o,10),r.graine))]}function bq(e,t){const n=ne.sortie,o=DC(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Je+.5}:null;for(const a of l.dlDebris)qI(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=Ea(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=J((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=Kp(l.dlRot,c-l.birdX,0,ne.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-J(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Kf(!0)}const Zp=-1,_C=-2,K5=new WeakMap;function Ei(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function xq(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const Rd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function vq(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=Vf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function Mq(e,t){const n=t[0],o=t[t.length-1],r=xq(t);for(const a of gC(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(Rd(u,n)&&Rd(f,o)||Rd(u,o)&&Rd(f,n))return a}let s=_C,i=.05;return e.contour.forEach((a,c)=>{const u=vq(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function wq(e,t){const n=Hp(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function IC(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Ei(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function qC(e,t,n,o){const r=IC(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function UC(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function OC(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function Z5(e,t,n){const o=Ei(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const Aq=.7;function e4(e,t,n){const o=Ei(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>Aq*Math.abs(i-r)}function Zf(e){const t=K5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(Hp(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?Zp:Mq(e,Ei(u,b));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([b,M],x)=>{const[w,A]=p[(x+1)%p.length];m+=b*A-w*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=c0(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,b=u.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=qC(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:wq(Ei(u,h[1].k),1.5),yc:h[1].y})}),K5.set(e,a),a}function ed(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-ne.effondre):0}function t4(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return Xf(e)>0;case"jeu":case"porte":return!0;case"effondre":return ed()===0;default:return!1}}function em(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return nr(Xf(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-nr(ed()/(vn.retombee*60));default:return 0}}function kq(){const e=l.dlLab,t=em();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=Zf(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||z0(u,f-n,d)||z0(u,f-n,d-h))}}const Bd=0,Vg=1,qu=2,cl=3,fr=vn.gouttes*2,Cq=169,n4=1.2,Lq=.035;function QC(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const NC=(()=>{const e=QC(53);return Array.from({length:fr},()=>({l:4+e()*5,v:e()}))})();function Eq(){return{lab:null,alea:QC(4321),x:new Float32Array(fr),y:new Float32Array(fr),al:new Float32Array(fr),mode:new Uint8Array(fr).fill(cl),dir:new Int8Array(fr),cible:new Float32Array(fr),ici:new Int16Array(fr),bord:new Int16Array(fr)}}function GC(e){return Math.min(fr,Math.round(vn.gouttes*e.cases.length/Cq))}function jC(e,t,n,o){return Wa(e.base,e.graine,t,n,o,e.n)}function zC(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=jC(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const w=b+(x-b)*(t-y)/(M-y);Math.abs(w-n)<m&&(m=Math.abs(w-n),p=w)}return m<1/0?p:UC(h,t)}function VC(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(Z5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Zp)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return Z5(f,p,d)?{i:u,k:p,passe:!0}:null}function Sq(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(e4(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=VC(e,t,y.i,y.k,g);if(!x)return null;const w=e.cases[x.i];if(e4(w,x.k,g))return null;x.passe&&b++;const A=t.bords[x.i]?.[x.k];if(A===Zp)return{d:b,ligne:Ei(w,x.k)};if(A===_C)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=Pq(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const o4=1.5;function Pq(e,t){const[n,o]=OC(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-o4){a=d;continue}a=f===h?u:u+(d-u)*(i-o4-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function r4(e){e.lab=null,e.mode.fill(cl),e.al.fill(0)}function Tq(e){const t=l.dlLab;if(!t){e.lab&&r4(e);return}e.lab!==t&&(r4(e),e.lab=t);const n=em(),o=ed()>0,r=Zf(t),{cases:s}=t,i=GC(t),a=Yf(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>zC(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+NC[p].v*.8)*vn.chute;if(m===cl){if(n<=0||o||e.alea()>Lq)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],w=r.droite[M]-x,A=Math.min(3,w/4),k=x+A+e.alea()*(w-2*A),L=IC(s[M],k)[0];if(!L)continue;const E=r.bords[M]?.[L.k];e.ici[p]=M,e.x[p]=k,e.y[p]=(E>=0?h(E,k,L.y):L.y)+2,e.mode[p]=Bd,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?cl:Bd;continue}if(m===Bd){const M=e.x[p];let x=e.y[p]+y;const w=qC(s[b],M,e.y[p],f)?.[1];if(!w)e.mode[p]=qu;else{const A=r.bords[b]?.[w.k];if(A>=0){const k=h(A,M,w.y)-n4;if(x>=k){x=k;const L=Sq(t,r,b,w.k,e.alea);L?(e.mode[p]=Vg,e.dir[p]=L.dir,e.cible[p]=L.x,e.bord[p]=w.k):e.mode[p]=qu}}else x>=w.y&&(A===Zp?e.ici[p]=s[b].nb[w.k]:e.mode[p]=qu)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Vg){const M=e.dir[p],x=e.x[p]+M*vn.glisse;let w=b,A=e.bord[p],k=!1;for(let L=0;L<32;L++){const[E,T]=OC(Ei(s[w],A));if(M<0?x>=E:x<T)break;const P=VC(t,r,w,A,M);if(!P){k=!0;break}w=P.i,A=P.k}if(e.ici[p]=w,e.bord[p]=A,e.x[p]=x,k)e.mode[p]=qu;else{const L=r.bords[w]?.[A];L>=0&&(e.y[p]=h(L,x,UC(Ei(s[w],A),x))-n4);const E=e.cible[p];(M>0?x>=E:x<=E)&&(e.mode[p]=Bd)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=cl)}}}function Dq(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?Xf(e):1,s:t?l.dlS:0,tau:ed(),mol:Yf(),q:l.dlJeuT,reduit:ie()}}const s4=14;function Rq(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Hp(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function Bq(e,t){const n=Zf(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:BC(t.f,a.rang);d>.001&&i.push(Rq(a.base,d));continue}const c=jC(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=s4*(1-Math.exp(-u/s4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const JC=5;function Fq(e,t,n,o){const r=Zf(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:zC(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+vn.respire*.35*Math.sin(n*.021+i*1.7),p=vn.brumeHaut*e.cote*h*(1-o/JC),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function $q(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[TC(e,t.mol,t.q)]}const Ln=16,g2=8,y2=4;let Qr=null;function _q(e,t){if(!Qr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Qr={c:n,x:o}}return(Qr.c.width!==e||Qr.c.height!==t)&&(Qr.c.width=e,Qr.c.height=t),Qr.x}function wu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function Iq(e,t){const n=l.dlLab,o=l.dlPlan,r=em();if(!n||!o||r<=.001)return;const s=Zf(n),i=Dq(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?TC(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const $ of y?[y]:$q(n,i))wu(e,[$],m,g),e.fill();e.globalAlpha=1;const b=c>0?nr(c/(vn.retombee*60)):0,M=u?1:1+(vn.resserre-1)*(1-r),x=vn.portee*n.cote*(a?M:1)*(1+1.2*b),w=a?.35+.65*r:1-b,A=2/vn.flou,k=Math.ceil((h+2*Ln)*A),L=Math.ceil((p+2*Ln)*A),E=_q(k,L);if(!E||!Qr)return;E.setTransform(1,0,0,1,0,0),E.globalCompositeOperation="source-over",E.globalAlpha=1,E.clearRect(0,0,k,L),E.setTransform(A,0,0,A,(Ln-f)*A,(Ln-d)*A);const T=s.droit||c>0?null:y??n.tour;T&&(E.save(),wu(E,[T]),E.clip()),E.strokeStyle="#000",E.fillStyle="#000",E.lineCap="butt",E.lineJoin="round";const{couches:P,debout:S}=Bq(n,i);for(let $=0;$<g2;$++){const B=($+1)*x/g2;E.globalAlpha=.04+.42*(1-$/g2),E.lineWidth=B,wu(E,P,0,B/2),E.stroke()}for(let $=0;$<y2;$++){const B=($+1)*x*.5/y2;E.globalAlpha=(.06+.5*(1-$/y2))*vn.debout,E.lineWidth=B,wu(E,S,-B/2,0),E.stroke()}for(let $=0;$<JC;$++)E.globalAlpha=vn.brume*.24*(a?r:1),wu(E,Fq(n,i,t.image,$)),E.fill();T&&E.restore();const I=E.createLinearGradient(0,d,0,d+p);t.teintes.forEach(($,B)=>I.addColorStop(B/Math.max(1,t.teintes.length-1),$)),E.globalCompositeOperation="source-in",E.globalAlpha=1,E.fillStyle=I,E.fillRect(f-Ln,d-Ln,h+2*Ln,p+2*Ln),e.globalAlpha=w,e.drawImage(Qr.c,0,0,(h+2*Ln)*A,(p+2*Ln)*A,m+f-Ln+i.s,g+d-Ln,h+2*Ln,p+2*Ln),e.globalAlpha=1}function qq(e,t,n,o,r){const s=t.lab;if(!s)return;const a=ed()>0?1:em();if(a<=0)return;const c=GC(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===cl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,b=NC[p].l;e.moveTo(g,y),t.mode[p]===Vg?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===qu?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(vn.encreGouttes*a*d/f),e.stroke())}}const Uq=2026,Oq=7e3,Qq=2200,Fd=1500,i4=10,ll=.4,Nq=2,Gq=8e6;function jq(e,t,n){return n*ll+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function zq(e,t,n){const o=e*2*t*(1+2*ll),r=Math.min(Nq,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(Gq/o)):r}function*Vq(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*ll),i=zq(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=_i(Uq),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=Ut.fond,c.fillRect(0,0,r,s);const d=(M,x,w,A,k)=>{for(const L of[0,-s,s])if(!(L&&(x+L+w<=0||x+L-w>=s)))for(const E of[-r,0,r]){const T=c.createRadialGradient(M+E,x+L,0,M+E,x+L,w);T.addColorStop(0,`rgba(${A},${k})`),T.addColorStop(1,`rgba(${A},0)`),c.fillStyle=T,c.fillRect(M+E-w,x+L-w,2*w,2*w)}},h=M=>jq(M,r,n);for(let M=0;M<6;M++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?Ut.nebuleuses[0]:Ut.nebuleuses[1],.12);yield;for(let M=0;M<90;M++){const x=u()*r;d(x,h(x)+f()*n*.12,(.1+u()*.2)*n,u()<.7?Ut.lueurs[0]:Ut.lueurs[1],.07),M%i4===i4-1&&(yield)}for(let M=0;M<Oq;M++){const x=u()*r,w=h(x)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?Ut.etoiles[0]:Ut.etoiles[1]},${.25+u()*.6})`,c.fillRect(x,w,u()<.94?.8:1.5,u()<.94?.8:1.5),M%Fd===Fd-1&&(yield)}for(let M=0;M<40;M++){const x=u()*r;d(x,h(x)+f()*n*.04,(.04+u()*.08)*n,Ut.poussiere,.5)}yield;for(let M=0;M<Qq;M++){c.fillStyle=`rgba(${Ut.etoiles[0]},${.2+u()*.55})`;const x=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,x,x),M%Fd===Fd-1&&(yield)}const p=r*.3,m=n*ll+n*.22,g=n*.07;c.beginPath(),c.arc(p,m,g,0,Math.PI*2),c.fillStyle=Ut.planete,c.fill();const y=c.createRadialGradient(p+g*.5,m-g*.3,g*.2,p+g*.2,m,g*1.3);y.addColorStop(0,`rgba(${Ut.fondRgb.join(",")},0)`),y.addColorStop(1,`rgba(${Ut.fondRgb.join(",")},0.85)`),c.fillStyle=y,c.fill();const b=e.createPattern(a,"repeat");return b?{motif:b,periode:r,marge:n*ll,densite:i}:null}function su(e){const t=e.y+e.h*z.horizon,n=e.y+e.h*z.bas,o=z.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-z.boule),zb:o}}function b2(e,t){const n=(t-e.za)/z.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Jq(e,t){const n=z.longueur,o=Math.floor((e+z.proche)/n-1)+1,r=Math.ceil((e+z.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:u}=t,f=e+z.profondeur,d=A8({avance:e}),h=dg(u,d),p=Qh(u,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=x=>x*n+n/2-z.entree,y=x=>Ar.courbe*(dg(u,g(x))-h),b=x=>Ar.courbe*(Qh(u,g(x))-p),M=x=>x-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-b(m)*(f-m*n);for(let x=m+1;x<=r+1;x++)s[M(x)]=s[M(x-1)]+y(x-1)*n,i[M(x)]=i[M(x-1)]+b(x-1)*n;for(let x=m-1;x>=o;x--)s[M(x)]=s[M(x+1)]-y(x)*n,i[M(x)]=i[M(x+1)]-b(x)*n}const a=t?t.fin+1:1/0,c=[];for(let u=r;u>=o;u--){if(u*n>a)continue;const f=u*n-e,d=Math.max(z.proche,f),h=Math.min(z.loin,f+n);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/z.loin),1.2),m=u-o;c.push({k:u,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function Wq(e,t){const n=A8(e),o=-(dg(e.table,n)/(Math.PI/2)*t.w*Ar.glisse),r=Qh(e.table,n)/(Math.PI/4)*t.h*Ar.leve*Ar.glisse,s=ll*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function tm(e){return e.sortie<0?0:Math.min(1,e.sortie*V/Me.blanc)}function WC(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*V:0,r=E8(e)+2.4*o*o;return{x:t.cx+t.f*r*Math.cos(n)/t.zb,y:t.cy-t.f*r*Math.sin(n)/t.zb,r:t.f*z.boule/t.zb}}function Hq(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*V):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const rt=(e,t)=>`rgba(${e.join(",")},${t})`,a4=4,c4=.03,Au=3,Yq=.012,Xq=.06,Kq=24,Jg=(e,t)=>(e%t+t)%t,hs=10.5,fv=1.6,HC=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],dv=HC(H),aa=HC(Ne),Zq=dv.map((e,t)=>Math.round(e+(aa[t]-e)*.42)),eU=dv.map((e,t)=>Math.round(e+(aa[t]-e)*.21));function YC(e,t,n,o,r){const s=ie(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-Jt.ecrase,1+Jt.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(H);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,rt(Zq,.85*Jt.volume)),u.addColorStop(.45,rt(eU,.5*Jt.volume)),u.addColorStop(1,rt(dv,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?VD(r.balle,r.w,V*Jt.flou*y):r.balle,M=Jt.couture.force*(y?.4:1)/(f>1?1.25:1);WD(b,o).forEach((x,w)=>{if(x.length){e.lineWidth=Jt.couture.large*o*[.55,.8,1][w],e.strokeStyle=rt(aa,M*[.35,.7,1][w]),e.beginPath();for(let A=0;A+3<x.length;A+=4)e.moveTo(x[A],x[A+1]),e.lineTo(x[A+2],x[A+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,rt(z.sombre,0)),u.addColorStop(1,rt(z.sombre,.85*Jt.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,rt(z.lumiere,.55*Jt.verre)),u.addColorStop(1,rt(z.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,rt(aa,.35*Jt.reflet)),u.addColorStop(1,rt(aa,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,rt(aa,.9*Jt.reflet)),u.addColorStop(1,rt(aa,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=fv,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function tU(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=u8(e.roulis),s=w8(e)%1*z.longueur/e.vitesse,i=Math.max(0,1-9*s),a=Jt.cahots*t*Math.sin(Math.PI*i),c=Jt.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function XC(e,t,n){return new DOMMatrix().translateSelf(t.x+Jg(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function nU(e,t,n,o=Ne){const r=tm(t);if(r<=0)return;const s=e.globalAlpha;e.globalAlpha=s*r,e.fillStyle=o,e.fillRect(n.x,n.y,n.w,n.h),e.globalAlpha=s}function Wg(e,t,n,o){const r=su(n),{cx:s,cy:i,f:a}=r,c=z.cases,u=z.longueur,f=Math.PI*2/c,d=o?.rogne??n;e.save(),e.beginPath(),e.rect(d.x,d.y,d.w,d.h),e.clip();const h=o?.tord&&o.tord.k!==0?o.tord:null;let p=0,m=0;const g=(F,R)=>{if(!h){p=F,m=R;return}const q=F-h.cx,_=R-h.cy,U=h.k*(q*q+_*_),O=Math.cos(U),N=Math.sin(U);p=h.cx+q*O-_*N,m=h.cy+q*N+_*O};let y=0,b=0,M=0,x=0;const w=(F,R)=>{g(F,R),e.moveTo(p,m),y=M=F,b=x=R},A=(F,R)=>{if(!h)return;const q=Math.abs(h.k*((F-h.cx)**2+(R-h.cy)**2-(y-h.cx)**2-(b-h.cy)**2)),_=Math.min(Kq,Math.ceil(q/Xq));for(let U=1;U<_;U++)g(y+(F-y)*U/_,b+(R-b)*U/_),e.lineTo(p,m)},k=(F,R)=>{A(F,R),g(F,R),e.lineTo(p,m),y=F,b=R},L=()=>{A(M,x),e.closePath()},E=(F,R,q,_=1)=>s+a*(_*Math.cos(F)+q)/R,T=(F,R,q,_=1)=>i-a*(_*Math.sin(F)+q)/R,P=[];for(const F of Jq(t.avance,t)){const{k:R,z0:q,z1:_,fondu:U}=F;if(o&&a/_>o.rayonMax)continue;const[O,N]=b2(F,q),[ee,ae]=b2(F,_),G=Aa(t,R),Q=Aa(t,R-1),X=xe=>!!G&&G.trous[Jg(xe,c)]===1,te=xe=>!!Q&&Q.trous[Jg(xe,c)]===1,oe=xe=>{const re=xe*f+t.tour,qt=re+f;w(E(re,q,O),T(re,q,N)),k(E(qt,q,O),T(qt,q,N)),k(E(qt,_,ee),T(qt,_,ae)),k(E(re,_,ee),T(re,_,ae)),L()};for(const xe of[0,1]){e.beginPath();for(let re=0;re<c;re++)!X(re)&&(re+R&1)===xe&&oe(re);e.fillStyle=rt(z.verre,z.voile*(xe?1:.55)*U),e.fill()}const pe=R*u-t.avance,ve=(q+_)/2;if(G?.givre&&pe>z.proche&&ve<z.givre){const xe=Math.min(1,(z.givre-ve)/2)*U,re=1/pe,qt=1/(pe+u),Nn=(F.xb-F.xa)/u,Ji=(F.yb-F.ya)/u,Es=F.xa-Nn*F.za,lr=F.ya-Ji*F.za,hn=(Se,mu)=>s+a*Nn+a*(Math.cos(Se*f+t.tour)+Es)*(re+(qt-re)*mu),Ss=(Se,mu)=>i-a*Ji-a*(Math.sin(Se*f+t.tour)+lr)*(re+(qt-re)*mu),{pointes:Gn,cristaux:Ir}=G.givre;e.beginPath();for(let Se=0;Se+5<Gn.length;Se+=6)w(hn(Gn[Se],Gn[Se+1]),Ss(Gn[Se],Gn[Se+1])),k(hn(Gn[Se+2],Gn[Se+3]),Ss(Gn[Se+2],Gn[Se+3])),k(hn(Gn[Se+4],Gn[Se+5]),Ss(Gn[Se+4],Gn[Se+5])),L();e.fillStyle=rt(z.pointe,.18*xe),e.fill(),e.lineWidth=.8,e.strokeStyle=rt(z.pointeTrait,.6*xe),e.stroke(),e.beginPath();for(let Se=0;Se+3<Ir.length;Se+=4)w(hn(Ir[Se],Ir[Se+1]),Ss(Ir[Se],Ir[Se+1])),k(hn(Ir[Se+2],Ir[Se+3]),Ss(Ir[Se+2],Ir[Se+3]));if(e.strokeStyle=rt(z.cristal,.85*xe),e.stroke(),ve>.5){const[Se,mu]=b2(F,ve);for(let bd=0;bd<c;bd++)X(bd)&&P.push([R,bd,ve,Se,mu])}}e.beginPath();for(let xe=0;xe<c;xe++){const re=xe*f+t.tour;X(xe)&&X(xe-1)||(w(E(re,q,O),T(re,q,N)),k(E(re,_,ee),T(re,_,ae))),X(xe)&&te(xe)||(w(E(re,q,O),T(re,q,N)),k(E(re+f,q,O),T(re+f,q,N)))}const _e=Math.max(.3,Math.min(2.4,1.4/q));e.lineWidth=_e+1.4,e.strokeStyle=rt(z.clair,z.lisere*U),e.stroke(),e.lineWidth=_e,e.strokeStyle=rt(z.sombre,.95*U),e.stroke()}if(P.length&&!ie()){const F=t.age*V,R=Array.from({length:a4*Au},()=>[]);let q=0,_=0;const U=(N,ee,ae,G)=>{const Q=Math.max(z.proche,ee);g(E(N,Q,q,ae),T(N,Q,_,ae)),G.push(p,m)};for(const[N,ee,ae,G,Q]of P){q=G,_=Q;const X=(ee+.5)*f+t.tour,te=Math.pow(Math.max(0,1-ae/z.loin),1.2)*.45*z.brume;for(let oe=0;oe<z.filets;oe++){const pe=jr(N,ee,20,oe),ve=jr(N,ee,21,oe),_e=jr(N,ee,22,oe),xe=(F*.42+oe/z.filets+_e)%1,re=.42*Math.sin(Math.PI*xe)*te*Math.min(1,ae/3);if(re<Yq)continue;const qt=Math.max(.8,Math.min(3.5,5/ae))*(.6+ve),Nn=[];for(const lr of[Math.max(0,xe-.05),xe])if(lr<.72){const hn=vt(lr/.72);U(X+(pe-.5)*f*5*(1-hn),ae+(ve*1.6-.3)*u*5*(1-hn),.97,Nn)}else{const hn=(lr-.72)/.28;U(X+(_e-.5)*f*.8*hn,ae+(_e-.5)*u*hn,1+hn*.9,Nn)}if(Math.hypot(Nn[2]-Nn[0],Nn[3]-Nn[1])<1)continue;const Ji=Math.min(a4-1,Math.floor(re/c4)),Es=Math.min(Au-1,Math.floor(qt/1.4));R[Ji*Au+Es].push(...Nn)}}e.lineCap="round",e.strokeStyle=rt(z.brumeTeinte,1);const O=e.globalAlpha;R.forEach((N,ee)=>{if(N.length){e.globalAlpha=O*(Math.floor(ee/Au)+.5)*c4,e.lineWidth=(ee%Au+.5)*1.4,e.beginPath();for(let ae=0;ae+3<N.length;ae+=4)e.moveTo(N[ae],N[ae+1]),e.lineTo(N[ae+2],N[ae+3]);e.stroke()}}),e.globalAlpha=O,e.lineCap="butt"}const S=WC(t,r),I=Hq(t,ie()),$=e.globalAlpha;e.globalAlpha=$*I;const B=xR(t);if(t.chute<0&&I>0&&(o?.lueur??1)>0&&B>0){e.globalAlpha=$*I*(o?.lueur??1)*B;const F=-Math.PI/2+t.roulis;g(s+a*Math.cos(F)/r.zb,i-a*Math.sin(F)/r.zb);const R=p,q=m,_=S.r*2.4,U=e.createRadialGradient(R,q,0,R,q,_);U.addColorStop(0,rt(z.lumiere,z.eclaire)),U.addColorStop(1,rt(z.lumiere,0)),e.fillStyle=U,e.beginPath(),e.ellipse(R,q,_,_*.35,-t.roulis,0,Math.PI*2),e.fill();const O=e.createRadialGradient(R,q,0,R,q,S.r*1.1);O.addColorStop(0,rt(z.sombre,.75*Jt.ombre)),O.addColorStop(1,rt(z.sombre,0)),e.fillStyle=O,e.beginPath(),e.ellipse(R,q,S.r*1.1,S.r*.3,-t.roulis,0,Math.PI*2),e.fill()}if(e.globalAlpha=$*I,I>0&&(o?.zephyr??!0)){const F=ie(),R=tU(t,S.r,F||t.chute>=0||t.sortie>=0),q=S.x+R.x,_=S.y+R.y,U=()=>YC(e,q,_,S.r,{balle:t.balle,w:t.sortie>=0?[0,0,0]:vR(t),contact:u8(t.roulis),lisere:t.eclair>0?Lp:Ne});o?.balle?o.balle(e,q,_,S.r,U):U()}e.globalAlpha=$,e.restore()}const V0=Math.PI*2,KC=(e,t,n)=>Math.max(t,Math.min(n,e)),oU=(e,t,n)=>e+(t-e)*n,rh=e=>{const t=KC(e,0,1);return t*t*(3-2*t)};function rU(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function ZC(e,t,n,o=!1){const r=su(n);return FF(o?Math.min(e,wk):e,t,{x:r.cx,y:r.cy})}function sU(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=su(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,papier:0,decal:{x:0,y:0},aspire:null};switch(e.gcPhase){case"tube":case"choix":{const c=e.gcTube,u=c?Wq(c,n):{x:0,y:0},f=o?0:-Math.max(0,e.gcT-ws)*V*z.derive;return{...a,couvre:!0,papier:c?tm(c):0,decal:{x:f+u.x,y:u.y}}}case"retour":return a;default:{const c=$r(e.gcT),u=ZC(e.gcT,t,n,o),f=o?c.entree:0,d=Eg(e.gcT,o),h=Math.hypot(t.w,t.h)/2,p=u.r>0?oU(.35,1,rh(c.montee*1.2))*(1-rh((u.r-.85*h)/(.25*h)))*Ak(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/Uf(t,i),couvre:f>=1||u.r>0&&rU({...u,r:u.r*qF(d)},t),fondu:f,anneau:Math.min(1,ts.anneau*p*(1+r)),largeur:Math.min(ts.anneauPart*u.r,ts.anneauLargeur*t.h/K.ecranRef)+1,fil:ts.fil*(1-rh(c.entree/.6)),aspire:d}}}}function iU(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=ts.pluie;return rh((e.gcT*V-t)/(n-t))}case"retour":return o_(Math.max(0,e.gcRetour)*V);default:return 1}}function hv(e=l){return e.gcPhase!=="none"}const ku=3;function aU(e=l,t=null,n=null){const o=r=>Math.round(KC(r,0,1)*8)*ku;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return n?[4*ku]:t??m$(_o-1,e.gcT)?[3*ku]:[];case"tube":case"choix":return[ku,o(e.gcTube?tm(e.gcTube):0)];case"retour":return[2*ku,o(Zk(Math.max(0,e.gcRetour)*V))];default:return[]}}const pv=[1024,512,256,128,64];let so=null,Uu=null,h1="",Si=[],sh="",$c=null;function mv(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(XC(e,{x:0,y:0},r)))}function*cU(e,t,n){const o=[];let r=null;for(const s of pv){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);mv(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,V0),a.fill(),r=i,o.unshift(i),yield}eL(Si),Si=o}function eL(e){for(const t of e)t.width=0}function lU(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==h1&&(h1=r,sh="",$c=null,Uu=Vq(e,t.w,t.h,o)),Uu){const a=Uu.next();a.done&&(so=a.value,Uu=null);return}if(!so||!n.sphere)return;const s=Uf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==sh&&(sh=i,$c=cU(so,n.fond,s)),$c&&$c.next().done&&($c=null)}function uU(){so=null,Uu=null,h1="",eL(Si),Si=[],sh="",$c=null}function fU(e,t,n,o,r=0){if(l.gcPhase==="none")return h1&&uU(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=sU(l,s,i,ie(),r),c=a&&a.aspire&&!Op().aspire?{...a,aspire:null}:a;return c&&lU(e,s,c),c}function tL(e,t,n,o,r,s,i,a){so?(mv(so,n,o,t.fond,t.decal),e.fillStyle=so.motif):e.fillStyle=Ut.fond,e.fillRect(r,s,i,a)}function dU(e,t,n){e.fillStyle=Ut.fond,e.fillRect(0,0,t,n)}function hU(e,t,n,o){if(t.papier<1){const r=t.sphere;r&&t.aspire?nL(e,t,r,t.aspire):tL(e,t,r??t.fond,r?t.echelle:1,0,0,n,o)}oL(e,t,n,o)}function pU(e,t,n,o,r){const s=t.sphere;if(s&&t.aspire)mU(e,t,s,t.aspire,r);else if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Si.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=pv[0]&&!Si.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,V0),so&&!c?(mv(so,s,t.echelle,t.fond,t.decal),e.fillStyle=so.motif):e.fillStyle=Ut.fond,e.fill()}if(t.anneau>.004&&bU(e,s,t.anneau,t.largeur),t.fil>.004){e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r),0,V0),e.lineWidth=ts.filLargeur,e.strokeStyle=r;const c=e.globalAlpha;e.globalAlpha=c*t.fil,e.stroke(),e.globalAlpha=c}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,tL(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function mU(e,t,n,o,r){const s=e.globalAlpha;if(t.anneau>.004){const[i,a,c]=ts.lumiere;e.lineJoin="round",e.strokeStyle=`rgb(${i},${a},${c})`,e.beginPath(),sl(e,n.x,n.y,n.r,o);for(const[u,f]of gU)e.globalAlpha=s*t.anneau*f,e.lineWidth=2*u*t.largeur,e.stroke();e.globalAlpha=s}nL(e,t,n,o),t.fil>.004&&(e.beginPath(),sl(e,n.x,n.y,Math.max(.5,n.r),o),e.lineWidth=ts.filLargeur,e.strokeStyle=r,e.globalAlpha=s*t.fil,e.stroke(),e.globalAlpha=s)}const gU=[[2.2,.06],[1.4,.22],[.8,.4],[.35,.6]],l4=new WeakMap;function yU(e,t){let n=l4.get(t);return n===void 0&&(n=e.createPattern(t,"no-repeat"),l4.set(t,n)),n}function nL(e,t,n,o){const r=Sk(o),s=window.devicePixelRatio||1,i=2*n.r*r*s,a=Si.find(h=>h.width>=i),c=i<=pv[0]&&!Si.length,u=a?yU(e,a):so&&!c?so.motif:null,f=180/Math.PI;let d=-1;for(const[h,p]of UF(o)){e.beginPath(),d<0?sl(e,n.x,n.y,n.r,o):sl(e,n.x,n.y,n.r*d,null);const m=n.r*h-1;if(m>.5&&sl(e,n.x,n.y,m,null,!0),d=h,u){const g=new DOMMatrix().translateSelf(n.x,n.y).rotateSelf(p*f);if(a){const y=2*n.r*r/a.width;g.scaleSelf(y,y).translateSelf(-a.width/2,-a.width/2)}else{const y=t.echelle*r;g.scaleSelf(y,y).translateSelf(-t.fond.x,-t.fond.y).multiplySelf(XC(so,{x:0,y:0},t.decal))}u.setTransform(g),e.fillStyle=u}else e.fillStyle=Ut.fond;if(e.fill(),h<=0)break}}function bU(e,t,n,o){const r=3*o,s=e.createRadialGradient(t.x,t.y,t.r,t.x,t.y,t.r+r),[i,a,c]=ts.lumiere;for(let u=0;u<=8;u++){const f=u/8,d=u===8?0:n*Math.exp(-((f*r/o)**2));s.addColorStop(f,`rgba(${i},${a},${c},${d.toFixed(4)})`)}e.beginPath(),e.arc(t.x,t.y,t.r+r,0,V0),e.arc(t.x,t.y,t.r,0,V0,!0),e.fillStyle=s,e.fill()}function oL(e,t,n,o){if(t.papier<=0)return;const r=e.globalAlpha;e.globalAlpha=r*t.papier,e.fillStyle=Ne,e.fillRect(0,0,n,o),e.globalAlpha=r}function xU(e){const t=e*V;if(!(t>Yi.de)||Yi.zoom<=1)return 1;const n=Math.min(1,(t-Yi.de)/Math.max(1e-9,Yi.fin-Yi.de));return Yi.zoom**n**Yi.courbe}const u4=Math.PI*2,ih=(e,t,n)=>Math.max(t,Math.min(n,e)),f4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],_c=(e,t=1)=>`rgba(${Math.round(ih(e[0],0,255))},${Math.round(ih(e[1],0,255))},${Math.round(ih(e[2],0,255))},${t})`,nn=4,x2=3;function vU(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=u4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+u4*Xx(e,c,31,7))}),r*be.monts.ondulation*o}function MU(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-nn;f<=t+nn;f+=nn){const d=f+o.dec;c.push(o.crete(d)+vU(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-nn,n+20),c.forEach((h,p)=>e.lineTo(-nn+p*nn,h+f)),d&&(e.lineTo(t+nn,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=be.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<x2;h++){const p=1-(h+1)/x2;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(x2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=be.monts.perleLarg*s,d=be.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=_c(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&be.monts.granulation>0&&(e.globalAlpha=be.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function wU(e,t,n,o,r,s,i,a){const c=e.globalAlpha;if(a){const A=Zk(o);if(A<=0)return;e.globalAlpha=c*A,e.fillStyle=_c(i),e.fillRect(0,0,t,n),e.globalAlpha=c;return}const u=n/375,f=t1(o,n),d=be.ciel,h=d.perle*u,p=d.traine*u;if(f.y-(h+p+d.ondulation*u)>=n)return;const m=A=>{const k=[];for(let L=-nn;L<=t+nn;L+=nn)k.push(f.y+V$(L,u)+A);return k},g=(A,k)=>{if(e.beginPath(),A.forEach((L,E)=>e.lineTo(-nn+E*nn,L)),k)for(let L=k.length-1;L>=0;L--)e.lineTo(-nn+L*nn,k[L]);else e.lineTo(t+nn,n+2),e.lineTo(-nn,n+2);e.closePath()},y=f4(r,s,ih(f.y/n,0,1)),b=f4(y,i,-.6),M=m(-h),x=e.createLinearGradient(0,f.y-h-p,0,f.y-h);x.addColorStop(0,_c(b,0)),x.addColorStop(1,_c(b,1)),e.fillStyle=x,g(m(-h-p),M),e.fill();const w=m(0);e.fillStyle=_c(b),g(M,w),e.fill(),e.fillStyle=_c(i),g(w,null),e.fill()}const AU=(e,t,n)=>Math.max(t,Math.min(n,e)),Cu=e=>{const t=AU(e,0,1);return t*t*(3-2*t)},v2=K.montee+K.effondrement+K.entree;function kU(e,t=!1){const n=nt(e)*V,o=K.montee,r=$r(e).montee,s=DF(e),i=n>=0&&n<v2,a=1-Cu((n-xc.b)/Math.max(.05,v2-xc.b)),c=Cu((n-o)/Math.max(.1,xc.milieu-o)),u=(.25*Cu((r-.3)/.7)+.75*c)*a,f=i?_n.noircit*(1-Ak(e)):0,d=i?_n.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,_n.ondule/3),p=K.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:_n.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:_n.allonge*Cu((n-(xc.milieu-p))/p)*(1-Cu((n-xc.milieu)/Math.max(.1,v2-xc.milieu))),angle:$F(e),vit:_F(e)}}function CU(e,t,n,o,r=_n.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function LU(){return{x:0,y:0,w:W.largeur,h:W.hauteur}}function EU(){return{x:W.origine.x,y:W.origine.y,w:l.width,h:l.height}}function zi(e=l.gcT,t=ie()){const n=W.origine,o=`${e}|${+t}|${W.largeur}|${W.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=Lu.get(o);if(r)return r;const s=ZC(e,LU(),EU(),t);return Lu.size>=SU&&Lu.delete(Lu.keys().next().value),Lu.set(o,s),s}const SU=8,Lu=new Map;function Pi(e=l.gcT,t=ie()){const n=zi(e,t);return{x:n.x-W.origine.x,y:n.y-W.origine.y,r:n.r}}const Hg=2;function nm(){return{x:-W.origine.x,y:-W.origine.y,w:W.largeur,h:W.hauteur}}function rL(){const e=su({x:0,y:0,w:l.width,h:l.height});return Uf(nm(),{x:e.cx,y:e.cy})}function gv(e=ie()){return{sphere:t=>Pi(t,e),rFin:rL(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function PU(){const e=W.origine;return`${W.largeur}|${W.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const vc=Ut.fondRgb.join(","),TU=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function yv(e=l,t=ie()){if(!TU(e))return null;const n=kU(e.gcT,t),o=Op(),r=Math.max(0,Math.min(1,(n.t-K.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const p1={copie:0,pose:0,appels:0};function sL(e,t,n){p1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),p1.appels++}const d4=new WeakMap;function DU(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=d4.get(t);n||(n=document.createElement("canvas"),d4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),p1.copie+=n.width*n.height,n):null}function om(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const iL=()=>(W.hauteur||375)/K.ecranRef;function aL(e,t,n,o,r,s,i){const a=iL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=DU(e);if(!c)return;const u=c.height/n,f=W.hauteur||n,d=s.ondule*a,h=CU(f,o.y+r,d,s.t,d<_n.onduleFine?_n.bandes/2:_n.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),om(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*u,M=Math.min(c.height-b,(y-g)*u+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/u),sL(e.canvas,c.width,M))}e.restore()}const h4=new WeakMap;function cL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=h4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},h4.set(s,i));const a=Math.max(1,Math.round(s.width*_n.traineReduite)),c=Math.max(1,Math.round(s.height*_n.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),om(u,o.x,o.y,0,1+r.allonge/_n.echos),u.globalAlpha=.24*(1-1/(_n.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=_n.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),p1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),sL(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function p4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function RU(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=iL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${vc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${vc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${vc},0)`),e.fillStyle=a,p4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${vc},${i})`),c.addColorStop(.6,`rgba(${vc},${.6*i})`),c.addColorStop(1,`rgba(${vc},0)`),e.fillStyle=c,p4(e,t,n,o,a)}}function BU(e,t,n,o,r){!o||!r||o.r<=0||(e.save(),r.angle&&om(e,o.x,o.y,-r.angle,1),aL(e,t,n,o,0,r,!1),cL(e,t,n,o,r),e.restore())}function FU(e,t,n){const o=yv();if(!o||!Op().surLeVol)return;const r=zi();if(r.r<=0)return;const s=W.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,aL(e,t,n,i,s.y,o,!0),cL(e,t,n,i,o),e.restore()}function bv(e=l){return yv(e)?.angle??0}function $U(e,t,n,o){e.save(),e.fillStyle=Ut.fond,e.fillRect(0,0,t,n);const r=zi();om(e,r.x,r.y,o,1)}let Ou=!1,M2={x:0,y:0};function _U(){return Ou}function IU(e=ao("main")[0]??null,t=document.documentElement){const n=bv();if(!e)return;if(Math.abs(n)<1e-4){Ou&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),t?.style.removeProperty("overflow"),Ou=!1);return}const o=zi();if(!Ou){const i=e.getBoundingClientRect();M2={x:i.left,y:i.top},e.style.willChange="transform",t?.style.setProperty("overflow","clip")}const r=o.x-M2.x,s=o.y-M2.y;e.style.transformOrigin="0 0",e.style.transform=`translate(${r}px, ${s}px) rotate(${n}rad) translate(${-r}px, ${-s}px)`,Ou=!0}const Wr=1,lL=[1,1,.5,.5],qU=Math.max(...lL),UU=e=>Math.min(1.5,.35*Ae.pas[e]*Wr),OU=4096,QU=200,NU=4,m4=30,GU=Math.ceil(6/V);let ah=null,ch=null,Fe=[],uL=[],Ys=[],Ic=null,lh=null,Yg=!1,zr=null,Vn=null,Qu=null;const ot={generees:0,office:0,evaluees:0,pas:0,avant:0,jugees:0,debris:0,polygones:0,fill:0,stroke:0},g4=[],m1={generees:0,evaluees:0};let Ha=null;function g1(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function jU(){return{colonnes:new Map,etats:new WeakMap,avant:[],gauche:-1/0,trous:null,v0:0,y0:0,aDesTrous:!1,fini:!1,debris:[]}}const fL=e=>{e&&(e[0].width=0)};function Xg(e){e.trous&&(e.trous.width=0),e.trous=null,e.colonnes.clear(),e.avant.length=0,e.fini=!0}function dL(){for(const e of Fe)Xg(e);if(zr)for(const e of zr.toiles)e.width=0;if(zr=null,Vn)for(const e of[...Vn.x,Vn.cov])fL(e);Vn=null,Qu=null}function y4(){dL(),ah=null,ch=null,Fe=[],uL=[],Ys=[],Yg=!1,Ha=null,Ic=null,lh=null,m1.generees=m1.evaluees=0}function hL(e,t,n,o){if(!zr||zr.H!==t){if(zr)for(const i of zr.toiles)i.width=0;zr={H:t,toiles:[]}}const r=t/tt,s=zr.toiles;for(;s.length<_o;){const i=s.length,a=e.periode[i],c=g1(a/n[i],t/n[i]);if(!c)return null;const[u,f]=c;f.scale(1/n[i],1/n[i]),f.fillStyle="#000";const d=e.cretes[i];for(const h of[-a,0,a]){f.beginPath(),f.moveTo(h,t+40);for(let p=0;p<d.length;p++)f.lineTo(h+2*p,d[p]*r);f.lineTo(h+2*(d.length-1),t+40),f.closePath(),f.fill()}if(s.push(u),!o)break}return s.length===_o?s:null}function zU(e,t){if(Vn&&Vn.w===e&&Vn.h===t)return Vn;if(Vn)for(const n of[...Vn.x,Vn.cov])fL(n);return Vn={w:e,h:t,x:Fe.map(()=>null),cov:null},Vn}const b4=new WeakMap;function VU(e,t){let n=b4.get(e);return n||(n=Array.from({length:_o},(o,r)=>x$(e,r)),b4.set(e,n)),n[t]}function xv(e,t,n,o=!0){const r=Fe[t],s=Nx(e,t,n);ot.generees+=s.length,o&&(ot.office+=s.length),m1.generees+=s.length;const i=Kt(t).debut-1;let a=1/0,c=-1/0;for(const f of s)a=Math.min(a,f.v),c=Math.max(c,f.v);const u={cs:s,attente:[],vu:i,vMin:a,vMax:c};if(!r.fini){for(const d of s){const h=zx(d,t),p={c:d,vu:i,tb:1/0,des:NaN,col:u,avant:h,vuA:NaN,sorti:!1};r.etats.set(d,p),u.attente.push(p),h&&r.avant.push(p)}const f=K.y*tt;u.attente.sort((d,h)=>Math.abs(d.c.y-f)-Math.abs(h.c.y-f))}return r.colonnes.set(n,u),u}function JU(e,t,n){const o=Fe[t];return n<o.gauche?Nx(e,t,n):(o.colonnes.get(n)??xv(e,t,n)).cs}function x4(e,t,n,o){const r=Fe[t];for(let s=Math.max(r.gauche,Ca(t,n));s<=Ca(t,o);s++)r.colonnes.has(s)||xv(e,t,s)}function WU(e,t,n,o,r,s){const i=Fe[t],a=VU(e,t),c=Math.max(i.gauche,Ca(t,n)),u=Ca(t,o);if(c>u)return s;const f=Math.max(c,Math.min(u,Ca(t,r))),d=h=>h<c||h>u||i.colonnes.has(h)?!0:s<a?!1:(s-=xv(e,t,h,!1).cs.length,!0);for(let h=0;(f-h>=c||f+h<=u)&&!(!d(f+h)||h&&!d(f-h));h++);return s}function HU(e,t,n,o,r,s){const i=Ae.pas[n];if(e.trous&&e.v0<=o&&e.v0+e.trous.width/Wr>=r+i)return;const a=o-2*i,c=Nf(t,n)-t.flou[n]-2*i,u=Math.min(OU,Math.ceil((2*s+4*i)*Wr)),f=g1(u,(tt+2*i-c)*Wr);f&&(e.trous&&(f[1].drawImage(e.trous,(e.v0-a)*Wr,(e.y0-c)*Wr),e.trous.width=0),e.trous=f[0],e.v0=a,e.y0=c)}function YU(e,t,n){if(!e.trous||!n.length)return;const o=e.trous.getContext("2d");if(o){o.fillStyle="#000",o.strokeStyle="#000",o.lineWidth=UU(t),o.lineJoin="round",o.beginPath();for(const{c:r}of n){const s=r.v-e.v0,i=r.y-e.y0;for(let a=0;a<r.trou.length;a+=2){const c=(s+r.trou[a])*Wr,u=(i+r.trou[a+1])*Wr;a?o.lineTo(c,u):o.moveTo(c,u)}o.closePath()}o.fill(),o.stroke(),ot.fill++,ot.stroke++,e.aDesTrous=!0}}function XU(e){const t=n=>Math.round(n/4)*4;return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}const pL=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function KU(e,t,n,o,r,s){const i=l.gcPhase;if(ot.generees=ot.office=ot.evaluees=ot.pas=ot.avant=ot.jugees=0,ot.debris=ot.polygones=ot.fill=ot.stroke=0,i!=="montee"&&i!=="effondrement"&&i!=="entree")return ch&&y4(),null;const a=l.gcDefile;ch!==a&&(y4(),ch=a);const c=l.gcT,u=o();if(!ah){const S=t/tt;ah={d0:n-e1(a,c),s0:S,l0:e/S}}const f=ah,d=t/tt,h=e/d;Fe.length||(Fe=Array.from({length:_o},jU));const p=(S,I)=>JU(u,S,I),m=S=>uL[S]??=Gp(S,f,a,u,h,l.gcAllure),g=(S,I,$)=>{const B=Fe[S]?.etats.get(I);return B?y(B,S,$):Jk(I,S,f,a,u,$,p,m,g)},y=(S,I,$)=>{if(S.tb<1/0)return S.tb;let B=1/0;if($>=Kt(I).debut){const F=m(I);S.des!==S.des&&(S.des=v$(S.c,F));const R=Math.max(S.vu,S.col.vu,S.des-1);R<$&&(ot.evaluees++,m1.evaluees++,B=Gk(S.c,I,F,f,a,u,$,R+1),ot.pas+=Math.min(B,$)-R,B>$&&(S.vu=$))}if(S.avant){S.vuA!==S.vuA&&(S.vuA=Vx(S.c,I,f,a,u)-1);const F=Math.min($,B-1);if(S.vuA<F){const R=Jx(S.c,I,f,a,u,F,S.vuA+1);if(ot.avant+=Math.min(R,F)-S.vuA,R<1/0){if(S.avant=!1,ot.jugees++,Wx(S.c,I,R,f,a,u,p,m,g))return S.tb=R}else S.vuA=F}}return B<=$&&(S.tb=B,S.avant=!1),B};Ha={age:c,W:e,H:t,s:d,a:f,m:u,defile:a,voir:p,front:m,heure:g};const b=Fe.map((S,I)=>kn(I,c,f,a,u)),M=b.map(S=>S*d),x=c>=Kt(_o-1).fin,w=Fe.map(()=>x),A=Fe.map((S,I)=>1-pL(p$(I,c))),k=Fe.map((S,I)=>Math.max(0,(Nf(u,I)-u.flou[I]-Ae.pas[I])*d)),L=Fe.map(()=>null);nO(c);const E=Ic===null?1:Math.max(0,Math.min(NU,c-Ic));Ic!==c&&(lh=Ic);const T=lh===null?c:Math.min(c,lh);if(Ic=c,s){for(const $ of Fe)$.debris.length=0;Ys.length=0,Ha=null;const I=Fe.some($=>$.aDesTrous||$.fini)&&!x?v4(e,t,u,r,M,b,k,c):L;return{dec:M,parti:w,trous:I,bandes:k,opacite:A,brume:A,pouls:0}}let P=c>=m4?QU*E:0;for(let S=0;S<_o;S++){const I=Fe[S];if(I.fini)continue;const $=Ae.pas[S],B=b[S]-$,F=b[S]+h+$,R=Ca(S,kn(S,T,f,a,u)-3*$);if(R>I.gauche){if(R-I.gauche>I.colonnes.size)for(const U of I.colonnes.keys())U<R&&I.colonnes.delete(U);else for(let U=I.gauche;U<R;U++)I.colonnes.delete(U);I.gauche=R}const{debut:q,fin:_}=Kt(S);if(c>=q&&c<_){const U=m(S),O=Pg(U,c);if(O>=U.diag)x4(u,S,B,F);else{const N=b[S]+U.cx;x4(u,S,Math.max(B,N-O-$),Math.min(F,N+O+$))}}P>0&&(P=WU(u,S,B,F,b[S]+K.x*h,P))}for(let S=0;S<_o;S++){const I=Fe[S];if(I.fini)continue;const $=Ae.pas[S],B=b[S]-$,F=b[S]+h+$,{debut:R,fin:q}=Kt(S);if(c<jp)continue;if(c>=q+GU){Xg(I);continue}const _=g4;if(_.length=0,c>=R){const U=m(S);for(const O of I.colonnes.values())ZU(O,S,c,U,f,a,u,y,_)}eO(I,S,c,f,a,u,y,_),c<q&&(c>=R||I.trous||_.length)&&HU(I,u,S,B,F,h),c<q&&YU(I,S,_);for(const U of _){if(!E$(U.c,S,U.tb,f,a,u,p,m,g))continue;const N=x5(U.c,S,U.tb,f,a,u,d);N.tb+N.T<=c||I.debris.push({c:U.c,tb:U.tb,p:N,s:d,couleur:"",fin:Qx(N)})}c>=q&&Xg(I)}g4.length=0;for(let S=0;S<_o;S++)for(const I of Fe[S].debris)I.s!==d&&(I.p=x5(I.c,S,I.tb,f,a,u,d),I.s=d);return x?(dL(),{dec:M,parti:w,trous:L,bandes:k,opacite:A,brume:A,pouls:Zh(Ys,c)}):(c>=m4&&hL(u,t,r,!1),{dec:M,parti:w,trous:v4(e,t,u,r,M,b,k,c),bandes:k,opacite:Fe.map(()=>1),brume:A,pouls:Zh(Ys,c)})}function ZU(e,t,n,o,r,s,i,a,c){const u=e.attente;if(e.vu>=n)return;if(!u.length){e.vu=n;return}let f=Math.max(e.vu+1,o.debut);for(;f<=n;f++){const g=Pg(o,f)+1e-6;if(g>=o.diag)break;const y=kn(t,f,r,s,i);if(Math.max(0,e.vMin-y-o.cx,o.cx-(e.vMax-y))<=g)break}if(f>n){e.vu=n;return}e.vu=f-1;const d=Pg(o,n)+1e-6;let h=1/0;if(d<o.diag){const g=e.vMin-kn(t,n,r,s,i),y=e.vMax-kn(t,f,r,s,i),b=Math.max(0,g-o.cx,o.cx-y);h=d*d-b*b}let p=0,m=0;for(;m<u.length;m++){const g=u[m];if(g.sorti)continue;const y=g.c.y-o.cy;if(y*y>h)break;const b=a(g,t,n);b<=n?(g.sorti=!0,c.push({c:g.c,tb:b})):u[p++]=g}p<m&&(u.copyWithin(p,m),u.length-=m-p),e.vu=n}function eO(e,t,n,o,r,s,i,a){const c=e.avant;let u=0;for(const f of c){if(f.sorti||f.c.ix<e.gauche)continue;let d=f.tb;if(d>n&&f.avant&&(f.vuA!==f.vuA&&(f.vuA=Vx(f.c,t,o,r,s)-1),f.vuA<n)){const h=Jx(f.c,t,o,r,s,n,f.vuA+1);ot.avant+=Math.min(h,n)-f.vuA,h<1/0?(f.vuA=h-1,d=i(f,t,n)):f.vuA=n}d<=n?(f.sorti=!0,a.push({c:f.c,tb:d})):f.avant&&(c[u++]=f)}c.length=u}function tO(){if(Yg)return!0;const e=Ha;if(!e||!Fe.length)return null;const t=Math.min(tt,(e.H-1)/e.s);for(const n of[-32,0,32]){const o=(e.W/2+n)/e.s;for(let r=0;r<_o;r++){if(Fe[r].fini)continue;const s=o+kn(r,e.age,e.a,e.defile,e.m);if(!Wk(r,s,t,e.age,e.a,e.defile,e.m,e.voir,e.front,e.heure))return!1}}return Yg=!0,!0}function nO(e){for(const o of Fe){let r=0;for(const s of o.debris)s.fin>e?o.debris[r++]=s:s.p.fin>=1&&Ys.push(s.p);o.debris.length=r}const t=Ue.bouchee/V;let n=0;for(const o of Ys)o.tb+o.T>e-t&&(Ys[n++]=o);Ys.length=n}function oO(e,t,n,o,r,s,i){const a=(o%n+n)%n;for(let c=-a;c<r;c+=n)e.drawImage(t,c*i,0,n*i,s*i)}function rO(e,t,n,o,r){if(!t.trous)return;const s=o*r/Wr;e.drawImage(t.trous,(t.v0-n)*o*r,t.y0*o*r,t.trous.width*s,t.trous.height*s)}function v4(e,t,n,o,r,s,i,a){const c=`${a},${e},${t}`;if(Qu&&Qu.cle===c)return Qu.out;const u=Fe.map(()=>null);Qu={cle:c,out:u};const f=Fe.map(w=>w.fini),d=Fe.map(w=>w.fini||w.aDesTrous),h=d.indexOf(!0);if(h<0)return u;const p=hL(n,t,o,!0);if(!p)return u;const m=zU(e,t),g=t/tt,y=qU,b=Math.ceil(e*y),M=Math.ceil(t*y);let x=!1;for(let w=_o-1;w>=h;w--){const A=Fe[w],k=lL[w],L=Math.ceil(e*k),E=Math.ceil(t*k),T=Math.min(E,Math.floor(i[w]*k)),P=E-T,S=T/k;if(d[w]){const F=m.x[w]??=g1(L,E);if(!F)return u;const[R,q]=F;q.globalCompositeOperation="source-over",q.clearRect(0,T,L,P),f[w]?(q.fillStyle="#000",q.fillRect(0,T,L,P)):rO(q,A,s[w],g,k),x&&m.cov&&(q.globalCompositeOperation="destination-out",q.drawImage(m.cov[0],0,S*y,e*y,(t-S)*y,0,T,e*k,(t-S)*k),q.globalCompositeOperation="source-over"),u[w]=R}if(w===h||f[w])continue;const I=m.cov??=g1(b,M);if(!I)return u;const $=I[1];x||($.globalCompositeOperation="source-over",$.clearRect(0,0,b,M)),oO($,p[w],n.periode[w]*g,r[w],e,t,y);const B=u[w];B&&($.globalCompositeOperation="destination-out",$.drawImage(B,0,T,e*k,(t-S)*k,0,S*y,e*y,(t-S)*y),$.globalCompositeOperation="source-over"),x=!0}return u}function sO(e,t,n,o){const r=Fe[t];!n||!Ha||!r||!r.debris.length||iO(e,r,t,n,o)}const Mc=new Map,wc=new Map;function iO(e,t,n,o,r){ot.debris+=t.debris.length;const s=Ha.age;for(const c of Mc.values())c.l.length=0;for(const c of wc.values())c.length=0;for(const c of t.debris){c.couleur||(c.couleur=XU(r(n,c.p.x,c.p.y)));const u=Ox(c.p,s);if(!u)continue;const f=u===1?c.couleur:`${c.couleur}|${u}`;let d=Mc.get(f);d||(d={couleur:c.couleur,o:u,l:[]},Mc.set(f,d)),d.l.push(c);let h=wc.get(u);h||(h=[],wc.set(u,h)),h.push(c)}for(const[c,u]of Mc)u.l.length||Mc.delete(c);for(const[c,u]of wc)u.length||wc.delete(c);const i=t.debris[t.debris.length>>1].couleur,a=e.globalAlpha;for(let c=0;c<w4.length;c++){const[u,f]=w4[c];if(u){for(const[d,h]of wc)e.globalAlpha=a*f*d,M4(e,h,n,o,u)&&(e.fillStyle=i,e.fill(),ot.fill++);continue}for(const d of Mc.values())e.globalAlpha=a*f*d.o,M4(e,d.l,n,o,0)&&(e.fillStyle=d.couleur,e.fill(),ot.fill++)}e.globalAlpha=a}function M4(e,t,n,o,r){const s=Ha,i=Bx(s.age,!1);let a=0;for(const c of t){if(r&&(s.age-c.p.tb<Ae.echoDes*c.p.T||!Ux(c.p)))continue;const u=s.age-r*c.p.T,f=Kh(c.p,u,o.x,o.y,aO,i.spirale);if(!f)continue;a||e.beginPath();const d=S$(n,c.tb,u,s.a,s.defile,s.m)*s.s*(1-pL(f.u/.3));mL(e,c.c.eclat,c.s,f,-d),a++,ot.polygones++}return a>0}const aO={x:0,y:0,e:0,rot:0,u:0,vers:0},w4=[...Ae.echos,[0,1]];function mL(e,t,n,o,r){const s=o.e*(1+Ae.etire*o.u*o.u)*n,i=o.e*(1-Ae.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}const cO=32,ca=4,Cn=Oi("ciel").debut,rm=Oi("ciel");function Sa(){return Math.max(Cn,rm.fin)}function vv(e,t,n=rm){const o=Dp(T8(t,e),n);return Math.max(Cn,n.debut,Math.min(Math.max(Sa(),n.fin),o))}const gL=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Kg=6;function lO(e){return Qn.pas[1]*e/375}function uO(e,t){const[n,o]=Qn.pas,r=Math.max(0,Math.min(1,e/Math.max(1e-9,t))),s=n+(o-n)*r**Qn.taille;return Math.max(1,Math.min(Kg,Math.round(o/s)))}function fO(e,t,n,o,r){const s=e>0&&e<n?(He(ca,e,t,0)-.5)*Qn.bouge*r:0,i=t>0&&t<o?(He(ca,e,t,1)-.5)*Qn.bouge*r:0;return[e*r+s,t*r+i]}function*dO(e,t,n,o,r,s=2e3){const i=lO(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=new Float32Array((a+1)*(c+1)),f=new Float32Array((a+1)*(c+1));for(let B=0;B<=a;B++)for(let F=0;F<=c;F++){const[R,q]=fO(B,F,a,c,i);u[B*(c+1)+F]=R,f[B*(c+1)+F]=q}const d=Cn,h=Sa()-d,p=dx(e,t,n.x,n.y),m=p.dmax,g=new Uint8Array(a*c);let y=0;for(let B=0;B<a;B++)for(let F=0;F<c;F++){const R=Math.hypot((B+.5)*i-n.x,(F+.5)*i-n.y),q=uO(R,m);g[B*c+F]=q,y+=q*q}const b=new Float32Array(y*8),M=new Uint32Array(y),x=new Int32Array(y),w=new Uint8Array(y),A=Math.min(1,r);let k=d,L=0,E=0;const T=(B,F,R,q,_,U)=>{const O=R/F,N=q/F;let ee=(1-O)*(1-N)*B[0]+O*(1-N)*B[2]+O*N*B[4]+(1-O)*N*B[6],ae=(1-O)*(1-N)*B[1]+O*(1-N)*B[3]+O*N*B[5]+(1-O)*N*B[7];if(R>0&&R<F&&q>0&&q<F){const G=_*16+R,Q=U*16+q;ee+=(He(ca,G,Q,5+F)-.5)*Qn.bouge*(i/F),ae+=(He(ca,G,Q,9+F)-.5)*Qn.bouge*(i/F)}return[ee,ae]},P=[0,0,0,0,0,0,0,0];for(let B=0;B<a;B++)for(let F=0;F<c;F++){E>=s&&(E=0,yield);const R=B*(c+1)+F,q=(B+1)*(c+1)+F;P[0]=u[R],P[1]=f[R],P[2]=u[q],P[3]=f[q],P[4]=u[q+1],P[5]=f[q+1],P[6]=u[R+1],P[7]=f[R+1];const _=g[B*c+F];for(let U=0;U<_;U++)for(let O=0;O<_;O++){const N=[T(P,_,U,O,B,F),T(P,_,U+1,O,B,F),T(P,_,U+1,O+1,B,F),T(P,_,U,O+1,B,F)];let ee=0,ae=0;for(let oe=0;oe<4;oe++)b[L*8+2*oe]=N[oe][0],b[L*8+2*oe+1]=N[oe][1],ee+=N[oe][0]/4,ae+=N[oe][1]/4;const G=B*Kg+U,Q=F*Kg+O,X=Math.hypot(ee-n.x,ae-n.y),te=vv(Rp(X/m,He(ca,G,Q,2)),p);x[L]=te,M[L]=Math.floor(He(ca,G,Q,4)*4294967296),w[L]=He(ca,G,Q,3)<A?1:0,F===c-1&&O===_-1&&Math.abs(ee-e/2)<cO+i&&(k=Math.max(k,te)),L++,E++}}const S=new Int32Array(h+2);for(let B=0;B<y;B++)S[x[B]-d+1]++;for(let B=1;B<S.length;B++)S[B]+=S[B-1];const I=S.slice(0,h+1),$=new Uint32Array(y);for(let B=0;B<y;B++)$[I[x[B]-d]++]=B;return{W:e,H:t,pas:i,n:y,quads:b,graines:M,tb:x,envol:w,ordre:$,debut:S,basFini:k}}function yL(e,t,n){for(let o=0;o<8;o++)n[o]=e.quads[t*8+o]}function hO(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Cn+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function pO(e,t){return e.graines[t]}function mO(e){return e<Cn?0:gL(fx(e,rm)/Qn.lisere.part)}function Zg(e){return e<Cn?0:gL(fx(e,rm)/Qn.zephyr)}function gO(e,t){return t>=e.basFini}function yO(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o])continue;yL(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const bO="nom-juste",ps=1200,Ya=1e3,sm=(e,t,n)=>Math.max(t,Math.min(n,e)),la=(e,t,n)=>e+(t-e)*n,J0=e=>{const t=sm(e,0,1);return t*t*(3-2*t)},w2=Math.PI*2,xO=(e,t)=>(e%t+t)%t,Xa=co+Math.round(Ge.zephyr.spirale*K.effondrement/V);function bL(e){return 1-(1-sm((nt(e)-Xa)/(nt(ws)-Xa),0,1))**2}function vO(e){const t=$r(e).effondrement,n=Ge.zephyr;return J0((t-n.rouleDe)/n.rouleEn)}function A2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function xL(e){const t=su(e);return{...WC({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function MO(e,t){const n=t.sphere(e),o=xL(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/hs,s:n}}function wO(e,t,n){const o=Ge.zephyr,r=xL(n.cadre).r/hs,s=J0((nt(e)-Xa)*V/o.retrecit),i=n.sphere(co).r,a=i>0&&n.rFin>i&&t.r>0?sm(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return la(la(1,o.fond,s),r,J0((a-.25)/.75))}function vL(e,t){const n=Ge.zephyr,o=t.sphere(Xa),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=xO(Math.PI/2-i,w2)+w2*n.tours,u=AO,f=Math.min(n.prise,u),[d,h]=ML(f,u,u);let p=2*w2*Sr.elan/Sr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const AO=Math.max(.1,(nt(ws)-nt(Xa))*V);function ML(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function kO(e,t){const n=sm((nt(t)-nt(Xa))*V,0,e.duree),[o,r]=ML(Math.min(Ge.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function A4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function Mv(e,t,n,o=!1){const r=$r(e);if(e<co||r.entree>=1)return null;const s=Ge.zephyr,i=vO(e);if(o){const B=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:Zg(e),regard:1,alpha:1-r.entree,croise:!0,sx:B.x,sy:B.y}}const a=bL(e),c=n.sphere(e),u=Math.max(J0((a-s.lisereDe)/s.lisereEn),Zg(e));if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=vL(t,n),d=MO(e,n),h=la(s.plat,1,a),p=la(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+kO(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=wO(e,c,n),M=J0(a/s.borneEn),x=s.marge*b+1,w=n.cadre,A=B=>la(Math.min(Math.max(0,B),x),x,M),k=w.x+A(t.x-w.x),L=w.x+w.w-A(w.x+w.w-t.x),E=w.y+A(t.y-w.y),T=w.y+w.h-A(w.y+w.h-t.y);let P=p;if(c.x>k&&c.x<L&&c.y>E&&c.y<T){const B=A4(c,g,y,k,L,E,T),F=n.sphere(Xa),R=Math.min(Math.max(0,t.x-w.x),x),q=Math.min(Math.max(0,w.x+w.w-t.x),x),_=Math.min(Math.max(0,t.y-w.y),x),U=Math.min(Math.max(0,w.y+w.h-t.y),x),O=A4(F,Math.cos(f.a0),Math.sin(f.a0),w.x+R,w.x+w.w-q,w.y+_,w.y+w.h-U),N=la(Math.max(1,f.d0/O),1,M);P=Math.max(0,A2(p,-1e9,B*N,s.borneDouce*M))}const S=A2(c.x+g*P,k,L,s.borneDouce*M),I=A2(c.y+y*P,E,T,s.borneDouce*M),$=la(1,s.regardTube,r.entree);return{x:S,y:I,echelle:b,roule:i,lisere:u,regard:$,alpha:1,croise:!1,sx:c.x,sy:c.y}}const k4=new WeakMap,wL=()=>({beta:Me.vue,el:Me.regard}),ms=(e,t,n)=>Math.max(t,Math.min(n,e));function CO(e){const t=e.traces.map(n=>cx(n,.5,!0));return{pts:t,sols:t.map(n=>Math.min(...n.map(o=>o.z))),iVrai:e.iVrai,vues:t.map(wL),zooms:t.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}function LO(e,t=!1){if(e.sortie<0)return 0;const n=(e.sortie*V-Me.parait)/Me.paraitEn;return t?n>=1?1:0:ms(n,0,1)}function EO(e){return e.sortie>=0&&e.sortie*V>=Me.parait+Me.paraitEn}function C4(e,t,n,o){return AL(o)(e,t,n)}function AL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function L4(e,t,n,o){let r=0,s=0,i=0;const a=wL();for(const u of t){const f=e.pts[u],d=e.sols[u],h=C4(f[0],f[0].z,d,a);for(const p of f)for(const m of[p.z,d]){const g=C4(p,m,d,a),y=g[0]-h[0],b=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-b),s=Math.max(s,b)}}const c=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:c,ax:n/2,ay:6+r*c+(o-12-(r+s)*c)/2}}function SO(e,t){const n=(t.h-Me.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+Me.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function wv(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-Me.haut-6,a=L4(e,[t],n.w-40,i-Me.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+Me.haut+2,boite:{x:n.x,y:n.y+Me.haut+Me.caseH,w:n.w,h:i-Me.caseH},ax:n.x+n.w/2,ay:n.y+Me.haut+Me.caseH+a.ay,e:a.e*o}}const r=SO(t,n);let s=k4.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((c,u)=>u),a=L4(e,i,r.w-16,r.h-Me.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+Me.caseH},k4.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+Me.caseH,w:r.w-4,h:r.h-Me.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function kL(e,t,n){const o=e.pts[t],r=e.sols[t],s=AL(e.vues[t]),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function E4(e,t,n,o){if(o<t.y+Me.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-Me.haut-6)/2;return ms(Math.floor((o-t.y-Me.haut)/r),0,1)*3+ms(Math.floor((n-t.x)/t.w*3),0,2)}function PO(e,t,n,o){if(e.grand>=0)return o<=t.y+Me.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-Me.haut-6)/2,s=ms(Math.floor((o-t.y-Me.haut)/r),0,1),i=t.y+Me.haut+s*r+2;return o>=i-8&&o<=i+24}const iu=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function S4(e,t){iu(e,t)&&(e.sel=t)}function Av(e,t){iu(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function CL(e){return e.verdict<0&&e.coche>=0}function LL(e){return CL(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function im(e){return e.choisi>=0&&e.choisi===e.iVrai}function TO(e,t,n,o){if(!iu(e,t))return;const r=e.vues[t];r.beta=ms(r.beta+n*Me.tourParLargeur,-180,180),r.el=ms(r.el+o*Me.regardParHauteur,0,89)}function DO(e,t,n){iu(e,t)&&(e.zooms[t]=ms(e.zooms[t]*n,Me.zoomMin,Me.zoomMax))}function RO(e,t,n){iu(e,t)&&(e.zooms[t]=ms(n,Me.zoomMin,Me.zoomMax))}function EL(e,t){iu(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function BO(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:ms(e.sel+t,0,n-1)}function FO(e){e.verdict>=0||(e.coche>=0?LL(e):e.sel>=0&&Av(e,e.sel))}function $O(e){e.verdict>=0&&e.verdict++}function _O(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*V/Me.encre)}function IO(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai?1:.25,faux:t===e.choisi&&!im(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const Io={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function qO(e,t,n){const o=e-t<Io.memoire,r=e-n<Io.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const UO=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Hr=[];let ur=null,P4=!1;function OO(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function QO(){ur||(ur=document.createElement("canvas"),ur.className="etincelles",ur.setAttribute("aria-hidden","true"),document.body.appendChild(ur));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(ur.width!==Math.round(t*e)||ur.height!==Math.round(n*e))&&(ur.width=Math.round(t*e),ur.height=Math.round(n*e));const o=ur.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function NO(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function tn(e,t){return e+Math.random()*(t-e)}function xn(e,t){const[n,o,r]=SL(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function SL(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function GO(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Io.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,xn(o,.85*r)),u.addColorStop(.35,xn(o,.35*r)),u.addColorStop(1,xn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Io.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,xn(o,.45*r)),h.addColorStop(1,xn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,xn(o,.9*r)),p.addColorStop(1,xn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function jO(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+tn(-.4,.4),n+tn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function T4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function zO(e,t,n,o){const r=n?1:-1,s=Math.floor(Io.debit*o+Math.random());for(let i=0;i<s&&Hr.length<Io.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?tn(30,48):c==="gerbe"?tn(16,26):tn(Io.vieMin,Io.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Hr.push({x:e,y:t,vx:d?tn(-.4,.9)*r:tn(1.2,3.4)*r*f,vy:d?h*tn(1.1,2.3)*f:tn(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Hr.length<Io.max+8){const i=Math.round(tn(34,56));Hr.push({x:e,y:t-1,vx:tn(.15,.35)*r,vy:tn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function VO(e){e.lineCap="round";const t=[];for(let n=Hr.length-1;n>=0;n--){const o=Hr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=tn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Hr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=T4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(tn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+tn(-.5,.5),vy:o.vy*.5+tn(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=T4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Hr.length<Io.max+12&&Hr.push(n);e.globalAlpha=1}function PL(e){requestAnimationFrame(PL);const t=QO();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of UO){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&NO(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Io.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=qO(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;GO(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(jO(t,u,f,o.meche),zO(u,f,o.bout==="droite",o.meche))}VO(t)}function JO(){P4||OO()||typeof requestAnimationFrame!="function"||(P4=!0,requestAnimationFrame(PL))}function WO(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function TL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function DL(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function HO(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function RL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function YO(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:TL(r,i).trim(),boite:c,st:i})}return t}function XO(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:TL(n,i),boite:s,st:i}}function BL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=YO(e);if(!n.length)return null;const o=Math.min(...n.map(S=>S.boite.left)),r=Math.max(...n.map(S=>S.boite.right)),s=Math.min(...n.map(S=>S.boite.top)),i=Math.max(...n.map(S=>S.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const S of[y,M.canvas])S.width=f,S.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:S,boite:I,st:$}of n){M.font=DL($),"letterSpacing"in M&&(M.letterSpacing=HO($)),M.fillStyle=$.color;const B=M.measureText(S),F=parseFloat($.fontSize)||16;M.fillText(S,I.left,RL(B,F,I.top,I.height))}const x=M.getImageData(0,0,f,d).data,w=[],A=[];let k=1/0,L=-1/0,E=1/0,T=-1/0;for(let S=0;S<d;S++)for(let I=0;I<f;I++)(x[(S*f+I)*4+3]??0)<=8||(w.push(I),A.push(S),S<k&&(k=S),S>L&&(L=S),I<E&&(E=I),I>T&&(T=I));if(!w.length)return null;const P=WO(n.map(({boite:S})=>({haut:(S.top-p)*a,bas:(S.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:w,ys:A,haut:k,bas:L,gauche:E,droite:T,lignes:P}}function FL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const ze=qe.fil;function KO(e,t,n,o,r,s,i,a,c){const u=ze.points,f=[];for(let m=0;m<u;m++)f.push(t+(n-t)*m/(u-1),o);const d=Math.hypot(t-i.x,o-i.y),h=Math.hypot(n-i.x,o-i.y),p=Array.from({length:u},(m,g)=>h<d?u-1-g:g);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(u-1),repos:f,pts:[...f],prev:[...f],rang:p,manges:new Array(u).fill(!1)}}function $L(e){return e>ze.tous?ze.points:Math.round(Math.min(1,e/ze.libres)*ze.points*ze.part)}function ZO(e){const t=ze.miettes;if(e>ze.tous)return ze.points;if(e<=t.des)return 0;const n=Math.min(1,(e-t.des)/(ze.tous-t.des)),o=Math.floor(ze.points*t.part*Math.pow(n,t.courbe));return Math.max(0,Math.min(o,$L(e)-2))}function eQ(e,t){const n=t-1-e.tb;if(n<0)return[];const o=ZO(n*V),r=[],s=ze.points,{pts:i,rang:a,manges:c}=e;for(let u=0;u<s;u++){if(c[u]||a[u]>=o)continue;c[u]=!0;const f=u+1<s&&a[u+1]===a[u]+1?u+1:u-1;f<0||f>=s||c[f]||r.push({x0:i[2*u],y0:i[2*u+1],x1:i[2*f],y1:i[2*f+1]})}return r}function tQ(e,t,n){const o=t-1-e.tb;if(o<0)return;const r=ze.points,s=V,i=o*s,a=(t-1)*s,c=$L(i),u=(ze.tire[0]+ze.tire[1]*Math.min(1,i/ze.tireEn))*e.s,f=Math.max(ze.mangeMin*e.s,ze.mange*n.r),{pts:d,prev:h,repos:p,rang:m,manges:g}=e;for(let y=0;y<r;y++){if(g[y])continue;const b=2*y,M=b+1;if(m[y]>=c){d[b]=h[b]=p[b],d[M]=h[M]=p[M];continue}const x=n.x-d[b],w=n.y-d[M],A=Math.hypot(x,w)||1,k=(d[b]-h[b])*ze.amorti,L=(d[M]-h[M])*ze.amorti;h[b]=d[b],h[M]=d[M],d[b]=d[b]+k+(x/A*u+Math.sin(a*3+y*.7)*ze.ondule*e.s)*s*s,d[M]=d[M]+L+(w/A*u+ze.pesanteur*e.s)*s*s,A<f&&(g[y]=!0)}for(let y=0;y<ze.iterations;y++)for(let b=0;b<r-1;b++){if(g[b]||g[b+1])continue;const M=m[b]>=c?0:1,x=m[b+1]>=c?0:1;if(!M&&!x)continue;const w=2*b,A=w+2,k=d[A]-d[w],L=d[A+1]-d[w+1],E=Math.hypot(k,L)||1,T=(E-e.L0)/E,P=M/(M+x),S=x/(M+x);d[w]=d[w]+k*T*P,d[w+1]=d[w+1]+L*T*P,d[A]=d[A]-k*T*S,d[A+1]=d[A+1]-L*T*S}}function D4(e){return e.manges.every(Boolean)}function _L(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*V/ze.minceEn));return e.larg*(1+(ze.mince-1)*n)}const Sl=(e,t,n)=>Math.max(t,Math.min(n,e)),Wc=(e,t,n)=>e+(t-e)*n,kv=e=>{const t=Sl(e,0,1);return t*t*(3-2*t)},nQ=Math.PI*2,uh=6,hi=.001,W0=.999,ey=Math.round(Ve.de*co),Xs=nt(lc),Cv=nt(ws)+Ve.reforme/V,oQ=Math.ceil(ws+Ve.reforme/V);function H0(e,t=!1){if(t)return 0;const n=nt(e);return n<Xs?Sl((n-ey)/(Xs-ey),0,1)**Ve.puissance:(1-Sl((n-Xs)/(Cv-Xs),0,1))**2}function R4(e,t=!1){return t?0:e>=lc?1:H0(e)}function IL(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const Lv=(()=>{const{x0:e,x1:t,y0:n,y1:o}=Ve.boite,r=Ve.pas,{queue:s,bec:i}=Ve.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=Sl((d-s)/(i-s),0,1),m=Sl(Ve.hasard*He(uh,u,f,0)+(1-Ve.hasard)*p,.001,.999),g=IL(ey,lc,b=>H0(b)>=m),y=Xs+(1-Math.sqrt(m))*(Cv-Xs);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=hs,tr:y,an:nQ*He(uh,u,f,1),loin:Ve.loin+Ve.plusLoin*He(uh,u,f,2)})}return a})(),rQ=(()=>{const e=new Map;for(const t of Lv){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function sQ(e){return rQ.get(e)??[]}const qL=[0,1].map(e=>{const t=Ve.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:Ve.oeilDe+Ve.oeilEn*He(uh,100+e,o,r)});return n}),Ks=2/Ve.oeil;function iQ(e,t=0){const n=(m,g)=>m+(g-m)*e,o=hs,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function aQ(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function cQ(e,t=!1){if(t)return[];const n=nt(e),o=Ve.revient/V;if(n<Xs-o||n>=Cv)return[];const r=[];for(const s of Lv){if(!s.boule)continue;const i=(n-(s.tr-o))/o;i>0&&i<1&&r.push({q:s,k:1-i*i})}return r}function Ev(e){const t=$r(e).effondrement;return kv((t-Ge.zephyr.rouleDe-Ve.detacheApres)/Ve.detacheEn)}function lQ(e){const t=Ve.rentre/V;return kv((nt(e)-(Xs-t))/t)}const ty=IL(co,lc,e=>Ev(e)>0);function uQ(e,t){const n=lc-ty+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Mv(ty+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function fQ(e,t){const n=Sl(t-ty,0,e.long.length-1);return e.long[Math.floor(n)]}function dQ(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Wc(e.xs[r],e.xs[s],i),y:Wc(e.ys[r],e.ys[s],i)}}const am=e=>3.5*(1+.75*e);function hQ(e,t,n,o){const r=Ev(e),s=lQ(e);if(r<=.01||s>=W0)return null;const i=fQ(o,e),a=hs*t.echelle,c=am(t.peur)*t.echelle,u=Ve.chevauche,f=1-kv(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=dQ(o,m),[y,b]=n[h];return{x:Wc(Wc(g.x,y,f),t.x,s),y:Wc(Wc(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}const pQ=Ue.bouchee/V;function mQ(e=Math.random){l.gcPremier=hx(),l.gcPremier.heuresEclats=SR(e),l.gcPremier.bandeau=PR(lC(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,gx,e)}function UL(){l.gcPremier=hx()}function gQ(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?yQ(t,n,e):l.gcPhase==="effondrement"&&DQ(t,n,e),CQ(t,n),BQ(t,n),LQ(t,n,e),t.fils.length){const s=Sv(),i=ie();for(const a of t.fils)i||AQ(t,a,n,e),tQ(a,n,s);t.fils.some(D4)&&(t.fils=t.fils.filter(a=>!D4(a)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];Qx(i.p)+pQ>=n&&(o[r++]=i)}o.length=r}function yQ(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=MQ(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Y0(e,s)||F4(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Y0(e,s)&&uC(s)&&F4(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&B4(e,t,n,"tawFerveur")}else B4(e,t,n,"tawPauseBtn")}for(const o of["bleue","rouge"])D8(qe.fils[o])===t&&OL(e,t,o);for(const o of e.heuresEclats)o===t&&kQ(e,t,n)}function B4(e,t,n,o){const r={sorte:"case",id:o};if(!Y0(e,r)){e.aCacher.push({piece:r,des:t});for(const s of lm(r,au()))cm(e,s,t,n,qe.miettes.duree)}}function cm(e,t,n,o,r){const{x:s,y:i,...a}=t;if(!ie()&&(a.sorte==="texte"||a.sorte==="coeur"||a.sorte==="pause")){xQ(e,a,s,i,n,o,r);return}e.pieces.push({...a,p:_r(s,i,n,{sorte:"bandeau"},o,cr(l.height))})}function bQ(e){switch(e.sorte){case"texte":return[e.l,e.h];case"coeur":return[e.larg,e.larg];case"pause":return[e.l,e.h]}}function xQ(e,t,n,o,r,s,i){const a=qe.miettes,c=cr(l.height),[u,f]=bQ(t),d=u+2,h=f+2,p=Math.max(1,a.pas*c),m=Math.max(1,Math.ceil(d/p)),g=Math.max(1,Math.ceil(h/p)),y=d/m,b=h/g,M=Sv(),x=[];let w=1/0,A=-1/0;for(let L=0;L<m;L++)for(let E=0;E<g;E++){const T=Math.hypot(n-d/2+(L+.5)*y-M.x,o-h/2+(E+.5)*b-M.y);x.push(T),w=Math.min(w,T),A=Math.max(A,T)}const k=A-w||1;for(let L=0;L<m;L++)for(let E=0;E<g;E++){const T=-d/2+(L+.5)*y,P=-h/2+(E+.5)*b,S=a.proche*((x[L*g+E]-w)/k)+(1-a.proche)*s(),I=r+Math.round(S**a.courbe*i/V),$=He(L,E,m*64+g,11)>=li;e.pieces.push({sorte:"fragment",p:_r(n+T,o+P,I,{sorte:"bandeau"},s,c,y*b,$),modele:t,bl:d,bh:h,dx:T,dy:P,w:y,h:b})}}function au(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function Sv(){return zi(l.gcT,!1)}function vQ(e){const t=new Set(L_());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function MQ(e,t,n){const o=TR(Math.max(0,l.lives),vQ(e));return o.length?(wQ(e,t,n,o[0]),!0):!1}function wQ(e,t,n,o){const r={sorte:"coeur",rang:o};e.aCacher.push({piece:r,des:t});for(const s of lm(r,au()))cm(e,s,t,n,qe.miettes.duree)}function F4(e,t,n,o){e.aCacher.push({piece:o,des:t});for(const r of lm(o,au()))cm(e,r,t,n,qe.miettes.duree)}function OL(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<qe.fil.vide)return;const f=au(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(KO(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,Sv(),cr(W.hauteur),n==="bleue"?Ai:eu))}function AQ(e,t,n,o){const r=eQ(t,n);if(!r.length)return;const s=Jo(t.couleur),i=_L(t,n)/2,a=qe.fil.miettes.morceaux;for(const c of r){const u=c.x1-c.x0,f=c.y1-c.y0,d=Math.hypot(u,f)||1,h=[0];for(let p=1;p<a;p++)h.push((p+(o()-.5)*.6)/a);h.push(1);for(let p=0;p<a;p++){const m=h[p],g=h[p+1],y=c.x0+u*((m+g)/2),b=c.y0+f*((m+g)/2),M=u*(g-m)/2,x=f*(g-m)/2,w=1+(o()-.5)*.5,A=-f/d*i*w,k=u/d*i,L=nu([-M+A,-x+k,M+A,x+k,M-A,x-k,-M-A,-x-k]);o()>=li||e.pieces.push({sorte:"eclat",p:_r(y,b,n,{sorte:"bandeau"},o,t.s,Qi(L)),poly:L,v:0,encre:s,terne:s})}}}function $4(e,t){return Pr(e)||!!e.gc&&t>=e.gc.tb}function kQ(e,t,n){const o=qe.eclats,r=ge/o.mur,s=o.bout*r,i=cr(l.height),a=[],c=x=>x>o.marge&&x<l.width-o.marge;for(const x of l.obs)if(!(x.t!=="couloir"||x.dead||fs(x)||$4(x,t)))for(const w of Ms(x,l.height)){const[A,k,L,E]=w.rect;(c(A)||c(L))&&E-k>=2*s&&a.push({sorte:"pan",o:x,r:w.rect})}for(const x of l.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||fs(x)||x.bouncy||x.libre||$4(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[x,w,A,k]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const L=n()<.5;d=(c(x)&&(L||!c(A))?x:A)-m,h=w+s+n()*Math.max(1,k-w-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*kl(f.x)-(f.vx0??0))*l.slowMul;const x=f.y??0;if(f.t==="bomb"){const w=n()*2*Math.PI,A=Of(f);d=f.x+Math.cos(w)*A-m,h=x+Math.sin(w)*A}else{const w=Qf(f),A=Math.floor(n()*4),k=(2*n()-1)*w;d=f.x-m+(A===0?-w:A===1?w:k),h=x+(A===2?-w:A===3?w:k)}p=(o.taille+o.tailleEnPlus*n())*i}const g=nu([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=ji();e.pieces.push({sorte:"eclat",p:_r(y+W.origine.x,b+W.origine.y,t,{sorte:"bordDeMur"},n,i,Qi(g)),poly:g.map((x,w)=>x-(w%2?b:y)),v:qe.elan*m,encre:ul(Jo(H),M),terne:ul(Jo(At),M)})}function CQ(e,t){const n=sQ(t);if(!n.length||ie())return;const o=l.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=l.birdX,s=l.birdY,i=1,a=0;if(o!=="montee"){const k=Mv(t,{x:l.birdX,y:l.birdY},gv(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=uu(),u=1-a,f=Math.cos(c.rot*u),d=Math.sin(c.rot*u),h=(1+(c.sx-1)*u)*i,p=(1+(c.sy-1)*u)*i,m=iQ(a,c.queue),g=Ci(),y=1-(1-ji())*g,b=ul(Jo(H),y),M=ul(Jo(At),y),x=Pl(Al(Tr(),g))??Jo(H),w=y1(ul(x,y)),A=cr(l.height);for(const k of n){if(!aQ(k.x,k.y,m))continue;const L=k.x*h,E=k.y*p,T=r+L*f-E*d+W.origine.x,P=s+L*d+E*f+W.origine.y,S=k.s*i/2,I=nu([-S,-S,S,-S,S,S,-S,S]);let $=0;const B=()=>He(6,k.i,50,$++);e.pieces.push({sorte:"miette",p:_r(T,P,t,{sorte:"zephyr"},B,A,Qi(I)),poly:I,encre:b,terne:M,lisere:w})}}function LQ(e,t,n){const o=QL(t);if(!(!o||ie()))for(const r of o.segs)r.vole&&r.tb===t&&SQ(e,t,n,r,o)}function QL(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<fi-1)return null;const n=l.gcCadre,o=W.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=EQ(n,e)}function EQ(e,t){const n=W.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:D$),c=e?.encre??(s&&Pl(s.borderTopColor))??Jo(H),u=ul(Jo(At),ji()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=au(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=R$(m,Math.max(0,p-a/2),qe.cadre.pas);d=F$(g,zi(fi),fi),e&&(d=$$(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function SQ(e,t,n,o,r){const s=nu(_$(o,r.largeur));e.pieces.push({sorte:"eclat",p:_r((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,cr(l.height),Qi(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function PQ(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Y0(e,t){return C_(t)||e.aCacher.some(n=>PQ(n.piece,t))}function _4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function I4(e,t,n){const o=XO(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:DL(o.st),couleur:y1(Pl(o.st.color)??Jo(H)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height,l:Math.max(1,o.boite.width-r)}}function lm(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=uC(e),o=n?I4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=E_(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",..._4(o,t),rang:e.rang,larg:o.width,couleur:FQ(getComputedStyle(n).color)??Rf}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=I4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",..._4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:y1(Pl(r.borderTopColor)??Jo(H)),barres:y1(Pl(r.color)??Jo(H))}]}default:return[]}}function TQ(e=Math.random){Vp();const t=l.gcPremier,n=au(),o=[],r=d=>{if(Y0(t,d))return;const h=lm(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=lC();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=Ge.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:co+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*K.effondrement/V),fait:!1}))}function DQ(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||OL(e,t,r.cote);continue}if(!Y0(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies)cm(e,s,t,n,qe.miettes.dureeReste)}}}function RQ(){for(const e of l.gcPremier.restes)e.fait=!0}function BQ(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+qe.relais?!0:(Ug(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function Pl(e){return SL(e)}function FQ(e){const t=Pl(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Jo(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function ul(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function y1(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const q4=24,$Q=22,ny=[12,21],NL=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${ny.join(" ")}${NL.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function GL(e,t,n,o){const r=o/q4,s=a=>t+(a[0]-q4/2)*r,i=a=>n+(a[1]-$Q/2)*r;e.moveTo(s(ny),i(ny));for(const[a,c,u]of NL)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const Pv=1.2;function X0(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function td(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(H.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function jL(e,t,n,o,r,s,i=Sp.lavis,a=ci.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,X0(r,i.centre)),f.addColorStop(.75,X0(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),GL(e,t,n,o),e.fill(),e.globalAlpha=u*s*ci.opacite,e.strokeStyle=td(r,ci.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const qo=Ge.obstacles;function pi(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function cu(e,t){if(e.t==="couloir")return Ms(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ge;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function zL(e,t,n){return cu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function _Q(e,t){let n=1/0;for(const[o,r,s,i]of cu(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function U4(e,t,n){let o=n?1/0:-1/0;for(const r of cu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function IQ(e,t,n){return cu(e,n).every(o=>o[2]<=t)}function um(){const e=Pi(Cn,!1),t=W.origine,n=W.largeur||l.width,o=W.hauteur||l.height,r=dx(n,o,e.x+t.x,e.y+t.y);return{x:e.x,y:e.y,dmax:r.dmax,rep:r}}function qQ(e=l.gcT){if(l.gcPhase!=="montee"||e<Cn)return!1;const t=um();return e>=vv(Rp(Math.max(0,l.width-t.x)/t.dmax,0),t.rep)}const UQ=Oi("obstacles");function Tv(e,t,n){return vv(Rp(t/e.dmax,n),e.rep,UQ)}function OQ(e){if(!o1())return!1;const t=um(),n=Math.max(0,Math.hypot(e.x-t.x,e.y-t.y)-e.s);return l.gcT>=Tv(t,n,0)}function VL(e,t){let n=1/0;for(const[o,r,s,i]of cu(e,l.height)){const a=Math.max(o-t.x,0,t.x-s),c=Math.max(r-t.y,0,t.y-i);n=Math.min(n,Math.hypot(a,c))}return n}function QQ(e,t){return Tv(t,VL(e,t),0)}function Hc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:pi(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??pi(e):pi(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function JL(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),ie()?Hc(e,"palit",o,o,n):e$(e)?Hc(e,"fendu",o,-1,n):t$(e)&&!(e.t==="heart"&&e.rare)?Hc(e,"entier",o,-1,n):Hc(e,"palit",o,o,n)}function WL(e){if((e.t==="bomb"||e.t==="bombsq")&&Xh(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function NQ(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||WL(o),!o.gc)){if(!zL(o,e,t)){o.dead=!0;continue}o.gc=JL(o,n,!1)}}function GQ(e,t,n){WL(e),t.x0=e.x,t.y0=pi(e);const o=um(),r=VL(e,o)/o.dmax;for(const s of n$(e,l.height,cr(l.height),n,r))t.eclats.push({poly:s,tb:1/0,h:n(),cache:-1,avale:-1})}function HL(){return 1-(1-ji())*Ci()}function oy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function jQ(e){return e.t==="gate"?(e.flash??0)>0?vl:At:H}function zQ(e){return(e*9301+.4142)%1<li}function ry(e,t){const n=Pi(l.gcT,!1);return n.r>qo.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-qo.margeSphere}function VQ(e=l.gcT){const t=Pi(e,!1);return{x:t.x,y:t.y,r:t.r>0?t.r+qo.absorption.marge*cr(l.height):0}}function JQ(e,t,n){return n.r>0&&Math.hypot(e-n.x,t-n.y)<=n.r}function WQ(e,t){if(!(t.r>0))return!1;const n=t,o=t.r;for(const[r,s,i,a]of cu(e,l.height)){const c=Math.max(r-n.x,0,n.x-i),u=Math.max(s-n.y,0,n.y-a);if(c*c+u*u<=o*o)return!0}return!1}function YL(e,t=l.gcT){if(!e.chute||e.avale<0)return null;const n=(t-e.avale)*V/(qo.absorption.chute*(.7+.6*e.h));if(n>=1)return null;const o=Pi(t,!1),r=e.chute.ax-o.x,s=e.chute.ay-o.y,i=Math.hypot(r,s)*(1-Math.max(0,n))**1.6,a=(e.h<.5?-1:1)*(1.5+e.h),c=Math.atan2(s,r)+a*n*n;return{x:o.x+Math.cos(c)*i,y:o.y+Math.sin(c)*i,k:Math.max(.1,1-n)}}function XL(e,t,n,o,r,s,i=0){const a=l.height,c=KL(t,-o,-r),u=i?c:zF(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=_x(u),h=HL();return l.gcPremier.pieces.push({sorte:"eclat",p:_r(f+W.origine.x,d+W.origine.y,n,{sorte:"obstacle"},s,cr(a),Qi(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:qe.elan*o,encre:oy(jQ(e),h),terne:oy(At,h),trait:i}),!0}function HQ(e,t,n,o,r){const s=HL(),i=oy(Rf,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:_r(n+W.origine.x,o+W.origine.y,t,{sorte:"obstacle"},r,cr(l.height)),rang:-1,larg:(e.s??0)*Pv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:ci.large})}function YQ(e){const[t,n,o,r]=Dk(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function KL(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function XQ(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=o1(),c=um(),u=VQ(t);for(const f of l.obs){if(f.dead)continue;const d=r&&a&&WQ(f,u);if(!f.gc)if(!r)f.gc=Hc(f,"palit",t,t);else if(d||a&&zL(f,n,o)&&IQ(f,n,o))f.gc=JL(f,t,!0);else continue;const h=f.gc;d&&t<h.tb&&(h.tb=t);const p=h.px-f.x,m=h.py-pi(f);if(h.px=f.x,h.py=pi(f),r&&(f.t==="bomb"||f.t==="bombsq")&&h.des<t&&!Pr(f)&&t<h.tb){const b=Math.max(t,t+(f.fuse??0)-(f.life??0)-1);b<h.tb&&(h.palitDes===h.tb&&(h.palitDes=b),h.tb=b,h.tb0=Math.min(h.tb0,b))}if(f.ar&&f.phase==="gone"){f.dead=!0;continue}if(i&&t<h.tb){const b=QQ(f,c),M=f.t==="bomb"||f.t==="bombsq";M?b-t<=Ge.fleches/V&&(h.tb0=Math.min(h.tb0,Math.max(b,t+Math.round(Ge.fleches/V)))):h.tb0=Math.min(h.tb0,b),(M?t>=h.tb0:t>=b)&&(h.tb=t)}const g=U4(f,o,h.sorte==="entier"),y=i&&(s&&_Q(f,o)<qo.pres||p>0&&g<qo.bord);if(y&&t<h.tb&&(h.tb=t),h.palitDes>t&&t>=h.tb&&(h.palitDes=t),h.palitDes>=0){(t-h.palitDes)*V>=qe.palit&&(f.dead=!0);continue}if(h.avale>=0){(t-h.avale)*V>=qo.avale&&(f.dead=!0);continue}if(h.sorte==="fendu"){i&&!h.eclats.length&&t>=h.tb&&GQ(f,h,e);const b=f.x-h.x0,M=pi(f)-h.y0;let x=0;for(const w of h.eclats){if(i&&w.cache<0&&w.avale<0){const k=KL(w.poly,b,M),[L,E]=_x(k),T=r&&a&&JQ(L,E,u);if(T?w.tb=Math.min(w.tb,t):w.tb===1/0&&(t>=Tv(c,Math.hypot(L-c.x,E-c.y),w.h)?w.tb=t:y&&(w.tb=t+Math.round(qo.eclat*e()/V))),t<w.tb){(w.cache<0||w.cache>t)&&x++;continue}if(T||ry(L,E))w.avale=t,w.chute={ax:L,ay:E,dx:b,dy:M};else if(!zQ(w.h))w.avale=t;else{const P=XL(f,k,t,p,m,e);w.cache=P?t+qe.relais:t}}!(w.avale>=0&&(w.chute?!YL(w,t):(t-w.avale)*V>=qo.avale))&&(w.cache<0||w.cache>t)&&x++}h.eclats.length&&!x&&(f.dead=!0)}else h.sorte==="entier"&&(i&&h.cache<0&&t>=h.tb&&!KQ(f,h,t,p,m,e)&&p>0&&U4(f,o,!0)<0&&(h.palitDes=t),h.cache>=0&&t>=h.cache&&(f.dead=!0))}for(const f of l.obs)!f.dead&&(f.flash??0)>0&&(!r||Pr(f))&&(f.flash=(f.flash??0)-1)}function KQ(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Pv/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(ry(e.x,i)?t.avale=n:(HQ(e,n,e.x-o,i-r,s),t.cache=n+qe.relais),!0)}const a=$k(e);return YQ(a)?(ry(e.x,i)?t.avale=n:(XL(e,a,n,o,r,s,e.ar?qx:0),t.cache=n+qe.relais),!0):!1}function ZQ(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=Hc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function eN(){for(const e of l.obs)e.gc&&(Pr(e)?e.dead=!0:delete e.gc)}function tN(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function Dv(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*V/qo.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*V/qe.palit)):1}function nN(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*V/qo.avale))}function ZL(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Ge.fleches/V,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const eE=["montee","effondrement","entree","tube","choix","retour"],Pa=e=>eE.indexOf(e),oN=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function rN(){uc()||(!l.gcGarde&&Gh(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&ru()),l.flightFrames>=l.gcA&&!px(l)&&sN())}function sN(){uc()||(l.gcA=1/0,l.gcGarde=!0,l.gcMort=-1,l.gcPhase="montee",l.gcT=0,l.gcTube=v8($h("tube"),!1,Sr.duree),l.gcTube.avance=oE(co),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcAllure=Math.max(l.currentSpeed,l.targetSpeed)*l.tnScroll,l.gcCadre=null,mQ(),ru())}const iN={effondrement:co,entree:wk,tube:ws};function aN(e){l.gcPhase=e;const t=iN[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{NQ(),TQ(),l.braise&&l.braise.trem===void 0&&Gf(),l.relic&&l.relic.trem===void 0&&ru(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,wx(.4));break}case"entree":ZQ(),RQ();for(const n of oN)Ug({sorte:"case",id:n});Ug({sorte:"nom"});break;case"tube":{UL(),tN();const n=l.gcTube??(l.gcTube=v8($h("tube"),!1,Sr.duree));if(C8(n,0),n.peur=Ge.zephyr.peurTube,!ie()){const o={x:l.birdX,y:l.birdY};gR(n,vL(o,gv(!1)).we)}break}case"choix":l.gcTube&&(l.gcChoix=CO(l.gcTube)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,Bp(),ev(),D("tawStick")?.classList.add("on");break}}function tE(e){D("taw")?.classList.toggle("cadre-casse",e)}function nE(){return D("taw")?.querySelector(".g-cadre")??null}let Yc=-1;function cN(e){const t=nE();if(e>=1){Yc>=0&&t?.style.removeProperty("border-color"),Yc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Yc&&(Yc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function sy(){const e=ie();l.gcPhase==="retour"&&cN(eC(As(),e)),tE(s_(l,e))}function lN(){tE(!1),Yc>=0&&nE()?.style.removeProperty("border-color"),Yc=-1}function l0(e){for(;Pa(l.gcPhase)<Pa(e);)aN(eE[Pa(l.gcPhase)+1])}function uN(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=(im(e)?Ya:ps)/1e3;return e.verdict*V>=Me.encre+t}function fN(){fm();const e=K6*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const dN=co;function oE(e){return(nt(e)+1-nt(ws))*z.vitesse*V}function hN(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>dN||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function pN(){if(!Cx()){if(l.lives--,l.lives>0){l.coups++;return}l.gcMort=z.chute-1}}function mN(){l.gcMort=-1,l.lives=0,Li(),Gi.onDeath()}function gN(){const e=l.gcChoix;if(!e||!im(e))return;const t=Me.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function yN(e){if(!uc())return!1;l.gcT++,hN(),Pa(l.gcPhase)<Pa("tube")&&(l0(BF(l.gcT).phase),gQ(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(C8(l.gcTube,oE(l.gcT)),l.gcTube.peur=N0(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")){const n=t.chutes;if(wR(t,e),t.chutes>n&&pN(),l.gcMort>=0)return l.gcMort--===0?(mN(),!0):!1;t.sortie>=0&&l0("choix"),l.gcChoix&&$O(l.gcChoix),uN()&&l0("retour")}if(l.gcPhase==="retour"){const n=$g();if(++l.gcRetour,!n&&$g()&&gN(),l.gcRetour>=N$)return fN(),!1}return sy(),!1}function Ese(e){if(!(!uc()||Pa(l.gcPhase)>=Pa(e)||l.gcMort>=0)){if(e==="choix"){l0("tube"),sy();const t=l.gcTube;t.avance=Math.max(t.avance,t.fin-z.profondeur-Tp(t.allure,t.fin)*V/2);return}l0(e),QL(),sy()}}function fm(){eN(),l.gcPhase="none",l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcMort=-1,l.gcDefile=[],l.gcAllure=0,l.gcCadre=null,UL(),ev(),dC(null),D("tawStick")?.style.removeProperty("opacity"),lN();for(const e of iy)e()}const iy=[];function dm(e){iy.includes(e)||iy.push(e)}const bN=60,xN=2e3;let Rv="",ay=null,qc=null,yr=null,xt=null,b1=null,K0=null,Bv="",Tl=-1/0,cy=-1/0,Ta=null,x1=!1,O4=0,Q4=0,N4=!1;const Wo=[],Zs=[];function ly(){xt&&(xt.width=0),xt=null,b1=null,K0=null,Bv="",yr=null,qc=null,Rv="",ay=null,Tl=-1/0,cy=-1/0,Ta=null,Wo.length=0,Zs.length=0}const vN=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function MN(){return vN()&&l.gcT>=Cn-bN?!0:(Rv&&ly(),!1)}const wN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function rE(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function G4(e,t,n){xt||(xt=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);xt.width=Math.max(1,Math.ceil(e*o)),xt.height=Math.max(1,Math.ceil(t*o));const r=xt.getContext("2d");if(!r){xt=null;return}r.setTransform(o,0,0,o,0,0),b1=n.peindre(r),K0=n.teinte,Bv=rE(K0(e/2,t/2)),yr&&yO(yr,n.astres),Tl=Cn-1,Wo.length=0,Zs.length=0}const pn=new Float32Array(8),AN={};function kN(e,t){const n=yr,{i0:o,i1:r}=hO(n,Tl,e);if(Tl=e,r<=o||!xt)return;const s=xt.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=cr(t);for(let a=o;a<r;a++){const c=n.ordre[a];yL(n,c,pn),s.moveTo(pn[0],pn[1]);for(let y=2;y<8;y+=2)s.lineTo(pn[y],pn[y+1]);if(s.closePath(),!n.envol[c])continue;const u=(pn[0]+pn[2]+pn[4]+pn[6])/4,f=(pn[1]+pn[3]+pn[5]+pn[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=pn[y]-u,h[y+1]=pn[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=_r(u,f,d,{sorte:"ciel"},_i(pO(n,c)),i,Math.abs(p)/2),g=Qx(m);g<=e||Wo.push({p:m,poly:h,couleur:rE(K0?K0(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function CN(e){let t=0;for(const r of Wo)r.fin>e?Wo[t++]=r:r.p.fin>=1&&Zs.push(r.p);Wo.length=t;const n=Ue.bouchee/V;let o=0;for(const r of Zs)r.tb+r.T>e-n&&(Zs[o++]=r);Zs.length=o}function LN(e,t,n,o){N4||(dm(ly),N4=!0);const r=l.gcT;if((ay!==l.gcDefile||e!==O4||t!==Q4)&&(ly(),ay=l.gcDefile,O4=e,Q4=t,Rv=`${e}x${t}`),!yr){if(qc||(qc=dO(e,t,zi(Cn),AN,Up(Qn.envol*Qn.densite),xN)),r>=Cn){for(let i=qc.next();;i=qc.next())if(i.done){yr=i.value;break}}else if(r!==cy){cy=r;const i=qc.next();i.done&&(yr=i.value)}}return Ta=r,x1=o,r<Cn||!yr?{pouls:0,peint:!1}:r>Sa()&&!Wo.length?(xt&&(xt.width=0),xt=null,{pouls:Zh(Zs,r),peint:!0}):((!xt&&r<=Sa()||xt&&r<Tl)&&G4(e,t,n()),!o&&xt&&r>Tl&&kN(Math.min(r,Sa()),t),CN(r),{pouls:Zh(Zs,r),peint:!0})}const EN=[...Ae.echos,[0,1]],SN={x:0,y:0,e:0,rot:0,u:0,vers:0},Ac=new Map,kc=new Map;function j4(e,t,n,o){const r=Ta,s=Bx(r,!1);let i=0;for(const a of t){if(o&&(r-a.p.tb<Ae.echoDes*a.p.T||!Ux(a.p)))continue;const c=r-o*a.p.T,u=Kh(a.p,c,n.x,n.y,SN,s.spirale);if(!u)continue;i||e.beginPath();const f=a.poly;mL(e,f,1,u,0),i++}return i>0}function PN(e,t,n,o){const r=Ta??l.gcT;if(dU(e,t,n),xt){const s=e.globalAlpha;x1&&(e.globalAlpha=s*(1-wN((r-Cn)/(Sa()-Cn)))),e.drawImage(xt,0,0,xt.width,xt.height,0,0,t,n),e.globalAlpha=s}return!o||x1||!Wo.length||TN(e,o,r),b1}function TN(e,t,n){for(const i of Ac.values())i.l.length=0;for(const i of kc.values())i.length=0;for(const i of Wo){const a=Ox(i.p,n);if(!a)continue;const c=a===1?i.couleur:`${i.couleur}|${a}`;let u=Ac.get(c);u||(u={couleur:i.couleur,o:a,l:[]},Ac.set(c,u)),u.l.push(i);let f=kc.get(a);f||(f=[],kc.set(a,f)),f.push(i)}for(const[i,a]of Ac)a.l.length||Ac.delete(i);for(const[i,a]of kc)a.length||kc.delete(i);const o=Bv||Wo[Wo.length>>1].couleur,r=e.globalAlpha,s=GF();for(const[i,a]of EN)if(!(i&&!s)){if(i){for(const[c,u]of kc)e.globalAlpha=r*a*c,j4(e,u,t,i)&&(e.fillStyle=o,e.fill());continue}for(const c of Ac.values())e.globalAlpha=r*a*c.o,j4(e,c.l,t,0)&&(e.fillStyle=c.couleur,e.fill())}e.globalAlpha=r}function DN(){return!yr||Ta===null?null:x1?Ta>=Sa():gO(yr,Ta)}const k2={x:0,y:0,e:0,rot:0,u:0,vers:0},Z0=[...Ae.echos,[0,1]],z4=new WeakMap;function RN(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(Ue.poulsMax,e);const o=l.gcT;let r=0;for(let s=0;s<n.length;s++)r+=Uk(n[s].p,o);return Math.min(Ue.poulsMax,e+r*Ue.pouls)}function BN(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const i of o.fils)jN(e,i,r,n);const s=FN(e);if(n)for(const i of o.pieces){if(i.sorte==="eclat"||i.sorte==="miette")continue;const a=1-(r-i.p.tb)*V/qe.palit;if(a<=0)continue;e.globalAlpha=a;const c={x:i.p.x,y:i.p.y,e:1,rot:0,u:0,vers:0};i.sorte==="fragment"?J4(e,i,c,s):W4(e,i,c,0)}else if(t){IN();const i=Bx(r,!1);for(const a of o.pieces){if(a.sorte==="fragment"){const f=Kh(a.p,Math.max(r,a.p.tb),t.x,t.y,k2,i.spirale);if(!f)continue;e.globalAlpha=1,J4(e,a,f,s);continue}const c=Ux(a.p),u=Ox(a.p,r);if(u)for(let f=0;f<Z0.length;f++){const[d,h]=Z0[f];if(d&&(!c||r-a.p.tb<Ae.echoDes*a.p.T))continue;const p=Kh(a.p,r-d*a.p.T,t.x,t.y,k2,i.spirale);if(!p)continue;let m=0;if(a.sorte==="eclat"&&a.v){const g=a.p.x>t.x?Math.max(0,a.p.x-t.x-t.r):1/0;m=-ON(a.v,a.p.T,p.u,g),k2.vers=Math.atan2(t.y-p.y,t.x-(p.x+m))}if(a.sorte==="eclat"||a.sorte==="miette"){qN(f,d>0,a,p,m,u);continue}e.globalAlpha=h*u,W4(e,a,p,m)}}UN(e)}e.restore()}function FN(e){return typeof e.getTransform=="function"?e.getTransform():null}const V4=new WeakMap;function $N(e,t,n,o){const r=V4.get(e);if(r!==void 0)return r;const s=document.createElement("canvas");s.width=Math.max(1,Math.ceil(t*o)),s.height=Math.max(1,Math.ceil(n*o));const i=s.getContext("2d"),a=i?{toile:s,k:o}:null;return i&&(i.setTransform(o,0,0,o,t*o/2,n*o/2),iE(i,e)),V4.set(e,a),a}function J4(e,t,n,o){const r=o&&Math.hypot(o.a,o.b)||1,s=$N(t.modele,t.bl,t.bh,r);if(!s)return;const i=n.e*(1+Ae.etire*n.u*n.u),a=n.e*(1-Ae.mince*n.u);e.save(),e.translate(n.x,n.y),e.rotate(n.vers),e.scale(i,a),e.rotate(n.rot-n.vers);const c=s.k;e.drawImage(s.toile,(t.bl/2+t.dx-t.w/2)*c,(t.bh/2+t.dy-t.h/2)*c,t.w*c,t.h*c,-t.w/2,-t.h/2,t.w,t.h),e.restore()}function _N(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<fi||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-cn((o-fi)/(T$-fi)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Fv=Z0.map(()=>[new Map,new Map,new Map]),sE=new WeakMap;function IN(){for(const e of Fv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function qN(e,t,n,o,r,s){const i=NN(n),a=GN(n,i,o.u),c=t?i.encre:a,u=s===1?c:`${c}|${s}`,f=Fv[e][n.sorte==="miette"?2:n.trait?1:0];let d=f.get(u);d||(d={teinte:t?"":a,pts:[],teintes:[],o:s},f.set(u,d)),n.sorte==="miette"&&!d.pts.length&&sE.set(d,n.lisere),t&&d.teintes.push(a);const h=o.e*(1+Ae.etire*o.u*o.u),p=o.e*(1-Ae.mince*o.u),m=Math.cos(o.rot-o.vers),g=Math.sin(o.rot-o.vers),y=Math.cos(o.vers),b=Math.sin(o.vers),M=n.poly;d.pts.push(M.length/2);for(let x=0;x<M.length;x+=2){const w=(M[x]*m-M[x+1]*g)*h,A=(M[x]*g+M[x+1]*m)*p;d.pts.push(w*y-A*b+o.x+r,w*b+A*y+o.y)}}function UN(e){for(let t=0;t<Z0.length;t++){const n=Z0[t][1],o=Fv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n*s.o,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=qx,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?sE.get(s):void 0;u&&(e.globalAlpha=n*s.o*Ve.lisereA,e.lineWidth=Ve.lisere,e.strokeStyle=u,e.stroke())}}}}function ON(e,t,n,o=1/0){if(!e)return 0;const r=Math.min(1,n/.3),s=n<.3?n-.3*(r**3-r**4/2):.15;return Math.min(e*t*s,o)*(1-n**1.6)}function W4(e,t,n,o){const r=n.e*(1+Ae.etire*n.u*n.u),s=n.e*(1-Ae.mince*n.u);e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),(t.sorte==="texte"||t.sorte==="coeur"||t.sorte==="pause")&&iE(e,t),e.restore()}function iE(e,t){switch(t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let n=z4.get(t);n===void 0&&(n=RL(e.measureText(t.ch),t.corps,-t.h/2,t.h),z4.set(t,n)),e.fillText(t.ch,0,n);break}case"coeur":jL(e,0,0,t.larg,t.couleur,1,Sp.cueilli,t.bord??qe.bordCoeur);break;case"pause":{const n=-t.l/2+.5,o=-t.h/2+.5,r=t.l-1,s=t.h-1,i=Math.max(0,Math.min(t.rayon-.5,r/2,s/2));e.beginPath(),e.moveTo(n+i,o),e.arcTo(n+r,o,n+r,o+s,i),e.arcTo(n+r,o+s,n,o+s,i),e.arcTo(n,o+s,n,o,i),e.arcTo(n,o,n+r,o,i),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}}const C2=8,H4=new WeakMap,$d=new Map,QN=512;function NN(e){let t=H4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},H4.set(e,t)),t}function GN(e,t,n){const o=Math.max(0,Math.min(C2-1,Math.floor(n*C2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=$d.get(s),r===void 0){const i=o/(C2-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,$d.size>=QN&&$d.clear(),$d.set(s,r)}t.crans[o]=r}return r}function jN(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*V/qe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=_L(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const kt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],le=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Pt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Ho(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Ti(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const fl=1-jt.part,Y4=Math.min(jt.passage,jt.part/2),v1={midi:fl/2,crepuscule:fl,minuit:fl+jt.part/2},_d=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:v1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:v1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:kt(e.haut),bas:kt(e.bas),encre:kt(e.encre),soleil:kt(e.soleil)}));function aE(e){let t=0;for(;t<_d.length-2&&e>_d[t+1].h;)t++;const n=_d[t],o=_d[t+1],r=Ho((e-n.h)/(o.h-n.h));return{haut:le(n.haut,o.haut,r),bas:le(n.bas,o.bas,r),encre:le(n.encre,o.encre,r),soleil:le(n.soleil,o.soleil,r)}}function lu(e){return e<=fl?0:Math.min(Ho((e-fl)/Y4),Ho((1-e)/Y4))}const cE=kt("#EEF1F5"),lE=kt("#1E2947"),zN=le(cE,lE,jt.haut),VN=le(cE,lE,jt.horizon),uE=kt("#141A33");function Dl(e,t,n,o=0){const r=HN(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:uy(r.haut,JN,Rt.fonceHaut*o,Rt.encreCiel),bas:uy(r.bas,WN,Rt.fonceBas*o,Rt.encreCiel),contraste:r.contraste*(1+.15*o)}}const JN=kt("#0F1426"),WN=kt("#232B45"),X4=kt(H);function uy(e,t,n,o){if(K4(X4,le(e,t,n))>=o)return le(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;K4(X4,le(e,t,a))>=o?r=a:s=a}return le(e,t,r)}function fE(e){return uy(e,uE,Rt.nuee,Rt.encreMin)}function dE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:le(e.haut,fE(e.haut),EB(t))}}function HN(e,t,n){const o=aE(e),{trou:r}=t;let s=le(o.haut,kt("#F2D6CC"),n*rs.force),i=le(o.bas,kt("#F7E4DC"),n*rs.force*.8),a=le(o.encre,kt("#5C1A10"),n*rs.encre);s=le(s,kt("#D9D7CF"),r*.9),i=le(i,kt("#E6E4DD"),r*.7),a=le(a,kt("#0B0B07"),r);const c=lu(e),u=Ct.contraste*(1+.6*r)*(1-$v(t))*(1+(jt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=le(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,zN),bas:f(o.bas,i,VN),encre:f(o.encre,a,uE),soleil:o.soleil,contraste:u,hautJour:s}}function M1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function K4(e,t){const n=M1(e),o=M1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const YN=aE(v1.midi).haut;function fy(e,t){const n=(M1(e.haut)+.05)/(M1(YN)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-jt.suit*(1-Z4(o)/Z4(t))}function Z4(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const hE=.28,XN=.163;function pE(e){return 1-jt.teinte*Math.min(1,Math.max(0,e))}function Tr(){const e=qf(),t=dE(Dl(W.heure,{trou:0,defi:W.etats.defi},0,e),e),n=fy(t,hE)/pE(t.nuit);return kt(Ne).map(o=>Math.min(255,Math.round(o*n)))}function KN(e,t){const n=((e+t)/jt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const Mn=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function ZN(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function $v(e){const{paliDefi:t,paliDedale:n}=Ct;return e.defi*(t+(n-t)*(e.dedale??0))}const _v=667,nd=375,mE=16,ya=Math.ceil(Math.max(mE,he.trait.long)*he.rouge.couchee*1.3)+4,gE=4,eG=Math.max(mE,he.trait.long*1.5)+4;function tG(e){return 1+he.profondeur*(e-.5)}const nG=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),dy=10,w1=31,ho=(()=>{const e=Ti(w1),t=Ti(w1+2);return Array.from({length:nG},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:tG(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function oG(){const e=ho.length,t=Ti(w1+1),n=Ti(w1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:yE(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function yE(e){return he.coups.tous*60*(.5+e())}const W={defile:0,image:0,heure:Ct.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Ti(Ct.graine+1),allure:Ct.allureCalme,largeur:_v,hauteur:nd,pouvoirs:{bleu:0,rouge:0},pluie:oG(),couloirs:Eq(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function hy(e=Date.now()){const t=e/1e3/Ct.duree;py=my!==void 0?my:rG()?v1.minuit:null,W.heure=py??t%1,W.jours=Math.floor(t)%jt.lunaison}let py=null,my;function Sse(e,t=Date.now()){my=e,hy(t)}function rG(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function bE(e){const{monte:t,tient:n,retombe:o}=rs;return e<0?0:e<t?Ho(e/t):e<t+n?1:1-Ho((e-t-n)/o)}function sG(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:Y.active||Y.injecting||l.injecting||t4()?1:0,dedale:t4()?1:0}}function iG(){const e=W.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});W.vols.push({x:W.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function aG(e,t){const n=W.hauteur,o=Mn[e],r=qv(n)[e].pts,s=LE(t+W.defile*o.vit,Qv(e,n))/(n/nd);return r[Math.min(r.length-1,Math.round(s/2))].y}function cG(){const e=W,t=Ti(Ct.graine+2+l.defisGagnes),n=gn.plan,o=[.7,1,1.4][n],r=e.largeur*gn.depuis,s=Math.ceil((gn.oiseaux-1)/2)*12*o,i=Array.from({length:gn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:aG(n+1,r-m*gn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(_v*(1-gn.depuis)+40+s),u=Math.round(gn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*gn.cime,duree:u,oiseaux:i}}function lG(e,t,n){const o=n-t.rang*gn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Ho(r*3),c=gn.serre+(1-gn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(gn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:Ho(o/14)*Ho((e.duree-o)/10)}}function uG(){const e=W;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!ie()&&(e.feteAttente=gn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!hv()?cG():e.fete&&++e.fete.age>gn.etale+e.fete.duree&&(e.fete=null)}function fG(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Ct.allureCalme}function dG(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function xE(e,t){return{lx:e+2*ya,ly:t+gE+eG}}function vE(){const e=Math.min(2,W.largeur*W.hauteur/(_v*nd));return Math.min(ho.length,Math.round(he.gouttes*e*(1+AB())))}function hG(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function gy(e,t){return Ho((e-t*he.tour)/(1-he.tour))}function pG(){const e=W.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:W.largeur+ya+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function ME(e){let t=0;for(const n of W.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function wE(e){const t=he.rideaux.largeur,n=(e+W.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+W.image*7e-4)}function mG(e,t){let o=0;for(let r=0;r<48;r++)o+=wE(e+(r+.5)/48*t);return o/48}function L2(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function AE(){return Math.min(ho.length,Math.ceil(vE()*(1+he.rideaux.part))+dy)}function gG(e){const t=W,n=t.pluie,o=1/(he.fondu*60),r=dG();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=hG(t.image),i=.55+.45*J8(),a=(vx()-Z.penteMin)/(Z.penteMax-Z.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=xE(t.largeur,t.hauteur),d=ie();!d&&--n.prochainCoup<=0&&(pG(),n.prochainCoup=yE(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-ya)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=vE(),p=mG(-ya,u),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=AE();for(let b=0;b<y;b++){const M=ho[b],x=gy(t.pouvoirs.bleu,M.tour),w=gy(t.pouvoirs.rouge,M.tour)*(1-x),A=1-x-w,k=n.x[b]*u-ya,L=n.coups.length?ME(k):0,E=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*L),T=s+he.ecartPente*.3*M.dp+.9*L,P=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),S=1.2+M.v,I=A*E+w*i*S,$=A*(P-T*E)-w*i*c*S,B=A*(1+he.profondeur*(1.2*M.z-.6))+w,F=$+(x*he.bleu.remonte-B*he.emport)*e,R=n.x[b]+F/u,q=n.y[b]+I/f;n.x[b]=R-Math.floor(R),n.y[b]=q-Math.floor(q),n.bleu[b]=x,n.rouge[b]=w,n.couche[b]=I>.01?$/I:0;const _=he.rideaux.part*(wE(n.x[b]*u-ya)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+_)+dy/2-b)/dy))}}function yG(){const e=W;e.image++;const t=1/(Ct.passage*60),n=sG();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=rs.monte+rs.tient+rs.retombe&&(e.coupAge=-1)),e.allure+=(fG()-e.allure)*Ct.lissage;const o=e.allure*(1-Ct.freinDefi*e.etats.defi);e.defile+=o,e.heure=py??e.heure+1/(Ct.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%jt.lunaison);const r=hv();wB(lu(e.heure),e.largeur,e.defile,r),!ie()&&e.alea()<Ct.vols/3600&&!r&&iG();for(const s of e.vols)s.x-=.35+o*Mn[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),uG(),gG(o),Tq(e.couloirs)}let Ur=null;function Iv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function ew(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Id=null;function qv(e){if(Id&&Id.H===e)return Id.plans;const t=Ti(Ct.graine),n=Mn.map((o,r)=>{const s=ZN(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Id={H:e,plans:n},n}const fh=14,kE=e=>(30+150*(1-Ct.brume))*(e/375),CE=()=>.06+.3*(1-Ct.brume);function Uv(e){return 1+Ct.flou*e.flouMul*.5}function bG(e,t,n){const o=Uv(e),r=Iv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])ew(i,a,h,0,n),i.fill();const c=fh,u=kE(n),f=CE(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])ew(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function xG(e,t){if(Ur&&Ur.W===e&&Ur.H===t)return Ur;const n=Iv(e,t);if(!n)return null;let o=Ur&&Ur.H===t?Ur.masques:null;if(!o){const r=qv(t);o=[];for(let s=0;s<Mn.length;s++){const i=bG(Mn[s],r[s],t);if(!i)return null;o.push(i)}}return Ur={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Ur}let qd=null;function Ov(e){if(qd&&qd.H===e)return qd.m;const t=e/nd,n=qv(e),o={vit:Mn.map(r=>r.vit),periode:Mn.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t)),flou:Mn.map(r=>Uv(r)/t+1)};return qd={H:e,m:o},o}function Qv(e,t){return Mn[e].periode*(t/nd)}const LE=(e,t)=>(e%t+t)%t;function dl(e,t,n,o,r,s=0,i=null,a=1,c=0,u=null){const{W:f,H:d,bx:h}=t,p=Qv(n,d),m=t.masques[n];h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-over",h.clearRect(0,0,f,d),s&&h.setTransform(1,0,0,-1,0,s);for(let g=-LE(o,p);g<f;g+=p)h.drawImage(m,g,0,p,d);if(h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-in",h.fillStyle=Pt(r),h.fillRect(0,0,f,d),i){const g=Math.min(d-1,Math.floor(c)),y=i.height/d;h.globalCompositeOperation="destination-out",h.drawImage(i,0,g*y,i.width,(d-g)*y,0,g,f,d-g)}if(u&&u(h),h.globalCompositeOperation="source-over",a<1){const g=e.globalAlpha;e.globalAlpha=g*a,e.drawImage(t.brouillon,0,0,f,d),e.globalAlpha=g}else e.drawImage(t.brouillon,0,0,f,d)}let E2=null;const S2=new WeakMap;function EE(e){if(!S2.has(e)){if(!E2){const t=Iv(160,160);if(!t)return null;const n=Ti(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);E2=t[0]}S2.set(e,e.createPattern(E2,"repeat"))}return S2.get(e)??null}const vG=kt(Ai),MG=kt(eu);function wG(e,t,n,o){const r=W.pluie,s=AE(),{lx:i,ly:a}=xE(t,n),c=A=>r.x[A]*i-ya,u=A=>r.y[A]*a-gE,f=(A,k,L=1)=>{const E=c(A),T=u(A);e.moveTo(E,T),e.lineTo(E-r.couche[A]*k*L,T-k)},d=kq(),{x:h,y:p}=W.origine,m=A=>!!d?.dedans(c(A)-h,u(A)-p,ho[A].l*ho[A].kz),g=A=>r.bleu[A]===0&&r.rouge[A]===0,y=iU();if(y>=1)return;const b=y>0?A=>r.vis[A]*(1-gy(y,ho[A].tour)):A=>r.vis[A];e.lineCap="round";for(let A=0;A<he.plans;A++){const{encre:k,epaisseur:L}=L2(A);e.lineWidth=L,e.strokeStyle=Pt(o,k),e.beginPath();for(let E=0;E<s;E++){const T=ho[E];T.plan===A&&b(E)===1&&g(E)&&!m(E)&&f(E,T.l*T.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Pt(o,k*(1-d.k)),e.beginPath();for(let E=0;E<s;E++){const T=ho[E];T.plan===A&&b(E)===1&&g(E)&&m(E)&&f(E,T.l*T.kz,1-d.k)}e.stroke()}}for(let A=0;A<s;A++){const k=b(A);if(k<=0||k>=1||!g(A))continue;const L=ho[A],{encre:E,epaisseur:T}=L2(L.plan),P=m(A)?1-(d?.k??0):1;P<=0||(e.lineWidth=T,e.strokeStyle=Pt(o,E*k*P),e.beginPath(),f(A,L.l*L.kz,P),e.stroke())}if(W.pouvoirs.bleu<=0&&W.pouvoirs.rouge<=0)return;const M=le(o,vG,he.pigment),x=le(o,MG,he.pigment),w=he.bleu.point;e.strokeStyle=Pt(x,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let A=0;A<s;A++)r.rouge[A]===1&&b(A)===1&&f(A,ho[A].l);e.stroke(),e.fillStyle=Pt(M,he.bleu.encre),e.beginPath();for(let A=0;A<s;A++){if(r.bleu[A]!==1||b(A)!==1)continue;const k=c(A),L=u(A);e.moveTo(k+w,L),e.arc(k,L,w,0,7)}e.fill();for(let A=0;A<s;A++){const k=r.bleu[A],L=r.rouge[A],E=b(A);if(E<=0||k===0&&L===0||(k===1||L===1)&&E===1)continue;const T=ho[A],P=L2(T.plan),S=1-k-L,I=le(le(o,M,k),x,k<1?L/(1-k):0),$=E*(S*P.encre+k*he.bleu.encre+L*he.rouge.encre),B=T.l*(S*T.kz+L);B>.3&&(e.strokeStyle=Pt(I,$),e.lineWidth=S*P.epaisseur+k*.7+L*.9,e.beginPath(),f(A,B),e.stroke()),k>0&&(e.fillStyle=Pt(I,$),e.beginPath(),e.arc(c(A),u(A),Math.max(.35,w*k),0,7),e.fill())}}function AG(e,t,n,o){const r=t.k;e.strokeStyle=Pt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=W.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function kG(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=lG(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Pt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function Nv(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/fl));return{sx:e*.72,sy:t*(.42-.22*o+.3*lu(n)),mx:e*.2,my:t*.2}}function CG(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function LG(){return!!l.dlLab||hv()}function EG(){const e=ie()?0:bE(W.coupAge),t=Dl(W.heure,W.etats,e,qf());return[...t.bas,...t.encre,255*$v(W.etats),...aU(l,tO(),DN())]}function SE(e){return e<.7?Ho(e/.7):Ho((1-e)/.3)}function SG(e,t){return e<0?0:Math.pow(CE(),Math.min(fh,Math.floor(fh*e/kE(t)))/fh)}function PE(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function u0(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=PE(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,Pt(r,.55*Ct.brume*SE(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function PG(e,t,n,o,r,s,i){const a=Ov(t),c=t/tt;return(u,f,d)=>{let h=le(n,o,Math.max(0,Math.min(1,d/t)));i.force>0&&Math.hypot(f-i.x,d-i.y)<i.r&&(h=le(h,i.teinte,i.force));for(let p=0;p<=u;p++){const m=Mn[p],g=Ga(a,p,(f+e.dec[p])/c)*c;h=le(h,le(o,r,Math.min(1,s*m.prof)),SG(d-g,t));const y=PE(m,t),b=(d-y.y)/y.h;b>=0&&b<=1&&(h=le(h,o,.55*Ct.brume*SE(b)*e.brume[p]))}return h}}function TG(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=Mn[n],d=W.defile*f.vit,h=le(r,s,Math.min(1,i*f.prof));if(a){const w=W$(n,o);if(w<=0)return;dl(e,t,n,d,h,0,null,w),u0(e,f,c,u,r,w);return}const p=Ov(u),m=u/tt,g=J$(n,o,c,u,Nf(p,n)*m);if(!g)return;if(g.sec){dl(e,t,n,d,h),u0(e,f,c,u,r);return}const y=be.monts,b=le(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=le(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:Qv(n,u),crete:w=>Ga(p,n,w/m)*m,perle:M,grain:null};dl(e,t,n,d,b,0,null,1,0,w=>MU(w,c,u,{...x,grain:EE(w)},g)),u0(e,f,c,u,r,g.brume)}function TE(e,t,n,o,r,s,i,a){const c=W,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,w=e.createLinearGradient(0,0,0,o);w.addColorStop(0,Pt(g)),w.addColorStop(1,Pt(y)),e.fillStyle=w,e.fillRect(0,0,n,o);const A=lu(c.heure),{sx:k,sy:L,mx:E,my:T}=Nv(n,o,c.heure);if(A<.99&&(e.fillStyle=Pt(le(y,M,(1-d*.7)*(1-h*.6)),.7*(1-A)),e.beginPath(),e.arc(k,L,46*p,0,Math.PI*2),e.fill()),m>.01&&jt.lueur>0){const S=jt.lueurPortee*p,I=e.createRadialGradient(E,T,6*p,E,T,S);for(let $=0;$<=8;$++)I.addColorStop($/8,Pt(ef,.55*jt.lueur*m*Math.pow(1-$/8,2)));e.fillStyle=I,e.fillRect(E-S,T-S,S*2,S*2)}const P=le(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Pt(le(P,ef,m)),CG(e,E,T,16*p,KN(c.jours,c.heure)),e.fill(),xg(e,n,o,u,p,1),dl(e,t,1,c.defile*.04,le(y,b,Math.min(1,x*.35)),o*.7),$B(e,n,o,u,fE(g),a,c.defile,c.image),tk(e,u,p,0,y,c.defile,f),w}const P2=8;function DG(e,t,n,o,r,s,i){const a=W,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=lu(a.heure),{sx:y,sy:b,mx:M,my:x}=Nv(t,n,a.heure),w=g<.99?46*m:0,A=c>.01?16*m:0,k=le(f,h,(1-r*.7)*(1-s*.6)),L=.7*(1-g),E=le(le(f,d,Math.min(1,p*1.7)*(1-r*.7)),ef,c),T=jt.lueurPortee*m;return{peindre:P=>TE(P,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(P,S)=>{const I=(Math.min(P2-1,Math.floor(Math.max(0,S/n)*P2))+.5)/P2;let $=le(u,f,I);w>0&&Math.hypot(P-y,S-b)<w&&($=le($,k,L));const B=Math.hypot(P-M,S-x);return c>.01&&jt.lueur>0&&B<T&&($=le($,ef,.55*jt.lueur*c*Math.pow(1-B/T,2))),B<16*m&&($=E),$},astres:{sx:y,sy:b,rs:w,mx:M,my:x,rl:A}}}function RG(e,t,n){if(t<1||n<1)return;const o=xG(t,n);if(!o)return;const r=W,s=ie(),{trou:i}=r.etats,a=$v(r.etats),c=a/Ct.paliDedale,u=s?0:bE(r.coupAge),f=qf(),d=Dl(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,soleil:y,contraste:b}=d,M=KU(t,n,r.defile,()=>Ov(n),Mn.map(Uv),s),x=MN()?LN(t,n,()=>DG(o,t,n,u?Dl(r.heure,r.etats,0,f):d,c,i,f),s):null,w=fU(e,t,n,r.origine,RN((M?.pouls??0)+(x?.pouls??0),s));if(w?.couvre){e.save(),hU(e,w,t,n),e.restore();return}e.save();const A=n/375,k=h*(1-Rt.defi*r.etats.defi),L=CB(k,A),E=l.gcPhase,T=w?.sphere&&!s&&(E==="montee"||E==="effondrement"||E==="entree")?xU(l.gcT):1;T>1&&w?.sphere&&(e.save(),e.translate(w.sphere.x,w.sphere.y),e.scale(T,T),e.translate(-w.sphere.x,-w.sphere.y));const P=x?.peint?PN(e,t,n,w?.sphere??null)??e.createLinearGradient(0,0,0,n):TE(e,o,t,n,d,{lueurs:L,attenue:k},{ef:c,et:i},f),S=lu(r.heure),{sx:I,sy:$}=Nv(t,n,r.heure),B=M?PG(M,n,p,m,g,b,{x:I,y:$,r:46*A,teinte:le(m,y,(1-c*.7)*(1-i*.6)),force:S<.99?.7*(1-S):0}):null,F=l.gcPhase==="retour"?As():null;for(let _=0;_<Mn.length;_++){const U=Mn[_];if(F!==null)TG(e,o,_,F,m,g,b,s);else if(!M)dl(e,o,_,r.defile*U.vit,le(m,g,Math.min(1,b*U.prof))),u0(e,U,t,n,m);else if(!M.parti[_]){const N=le(m,g,Math.min(1,b*U.prof)),{dec:ee,trous:ae,opacite:G,bandes:Q}=M;dl(e,o,_,ee[_],N,0,ae[_],G[_],Q[_]),u0(e,U,t,n,m,M.brume[_])}B&&sO(e,_,w?.sphere??null,B);const O=le(m,g,Math.min(1,b*(U.prof+.25)));for(const N of r.vols)N.plan===_&&AG(e,N,n,O);r.fete&&r.fete.plan===_&&kG(e,r.fete,le(m,g,Math.min(1,b*(U.prof+.25)*gn.encre))),_===0?(xg(e,t,n,L,A,.35),tk(e,L,A,1,m,r.defile,k)):_===1&&xg(e,t,n,L,A,.12)}T>1&&e.restore();const R=b/(1-a)*vn.encre;if(Iq(e,{ox:r.origine.x,oy:r.origine.y,ciel:P,teintes:Mn.map(_=>Pt(le(m,g,Math.min(1,R*_.prof)))),image:r.image}),!s){wG(e,t,n,le(le(m,g,Math.min(1,b*1.8)),Wh,.5*LB(L)));const _=le(m,g,Math.min(1,b/(1-a)*1.8));qq(e,r.couloirs,r.origine.x,r.origine.y,U=>Pt(_,U))}const q=EE(e);if(q&&(e.fillStyle=q,e.fillRect(0,0,t,n)),w){_N(e,s),BN(e,w.sphere,s);const _=yv(l,s);RU(e,t,n,w.sphere,_),pU(e,w,t,n,Pt(g)),BU(e,t,n,w.sphere,_)}if(i>.01){const _=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);_.addColorStop(0,"rgba(0,0,0,0)"),_.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=_,e.fillRect(0,0,t,n)}if(u*rs.bords>.005){const _=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);_.addColorStop(0,"rgba(150,30,20,0)"),_.addColorStop(1,`rgba(150,30,20,${(.18*u*rs.bords).toFixed(3)})`),e.fillStyle=_,e.fillRect(0,0,t,n)}F!==null?wU(e,t,n,F,p,m,ef,s):w&&oL(e,w,t,n),e.restore()}const ef=kt(Ne),De={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function uu(){return GR(l.smokeTimer,l.agite,l.penche)}function BG(e){const t=Math.abs(e),{min:n}=De.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function FG(e){const[t,n]=YR(e);return[t+De.recul,n*(1-De.recul/4)]}function $G(e){const t=uu(),[n,o]=e==="queue"?FG(t.queue):XR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function tw(e,t,n,o,r){const[s,i]=$G(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function _G(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),tw("queue",o.queue,De.vie,De.eventail,n);const r=BG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=De.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(De.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);tw(r.de,o.filPointe,i,a,n)}function Rl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Gv(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function DE(e){const t=De.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function RE(e){return 1-Gv((Rl(e)-DE(e))/De.bascule.fondu)}function BE(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function IG(e){return Gv(BE(e))}function qG(){const e=De.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=DE(n);if(Rl(n)<o)continue;n.defait=!0;const r=n.large??De.eventail,s=e.chance*(r/De.eventail)*(n.dePointe?De.pointe.bouffees:1);if(Math.random()>=s)continue;const i=FE(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:De.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/De.eventail)*Math.max(e.col,$E(n))-i),a:Fp*(n.life/n.maxLife)*e.densite,fondu:De.bascule.fondu*n.maxLife,avance:(Rl(n)-o)/De.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function UG(e){return Math.min(1,(e.debut??De.bascule.debut)+(e.avance??0)*De.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function OG(e){return W.pluie.coups.length?ME(e+(W.largeur-l.width)/2):0}function QG(){if(ie())return;const e=De.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?UG(n):Rl(n),e.depart),r=OG(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+De.coup.agite*r)*i*o,n.x-=De.coup.etire*r*o,n.bulle){const a=Gv(BE(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function FE(e){const t=e.large??De.eventail,n=e.dePointe?De.pointe.trait:De.trait;return(n+(t-n)*Math.pow(Rl(e),De.courbe))*$E(e)*(1-De.bascule.amincit*(1-RE(e)))}function NG(e,t){const n=De.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function $E(e){const t=De.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(Rl(e),t.depart)*(2*r-1)}function GG(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const w=r[m],A=FE(w)/2;s.push([w.x-M*A,w.y+b*A]),i.push([w.x+M*A,w.y-b*A])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Bt=Tt;function _E(e,t){const n=Bt;Bt=e;const o=t();return Bt=n,o}function dr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=yx(e),s=bx(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Bt;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Bt=h/n;const p=t();return l.birdX=f,l.birdY=d,Bt=h,p}function IE(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return jh(l.birdX,l.birdY,Bt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return jh(l.birdX,l.birdY,Bt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Bt+n)*(Bt+n)}function qE(){const{birdX:e,birdY:t}=l,n=Bt*.7;return[[e,t],[e-Bt,t],[e+Bt,t],[e,t-Bt],[e,t+Bt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function jv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ge,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of qE())if(mg(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||mg(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function jG(e){const t=_8(e);for(const[n,o]of qE())if(mg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function zv(e){return _f(e,l.height).some(([t,n,o,r])=>jh(l.birdX,l.birdY,Bt,t,n,o-t,r-n))}function nw(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Bt+t)*(Bt+t)}function zG(e,t){return jh(l.birdX,l.birdY,Bt,e.x-t,(e.y??0)-t,t*2,t*2)}function UE(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??ge;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+$e()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+$e()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function VG(){Ii("ramassable");const e=l.width+22;l.relic={x:e,y:UE(e,13),s:13,bob:0,rot:0}}function JG(){Ii("ramassable");const e=l.width+22;l.braise={x:e,y:UE(e,11),s:11,bob:0,rot:0}}const yy={taille:15,pousse:2.4};function WG(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<yy.taille}function HG(e){if(!dr(e,()=>IE(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Tt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||ds(e),e.vx0=r*yy.pousse,e.vy0=s*yy.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function YG(){if(l.svPhase==="none"){mx(l)||(l.svTimer--,l.svTimer<=0&&XG());return}l.svT++,l.svPhase==="salve"&&l.svT>=yn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=yn.repit&&(l.svPhase="none",l.svT=0,Ff(l,"sv"))}function XG(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,ru(),Gf()}function KG(){return l.svPhase==="repit"}function ZG(e){return Math.max(yn.intervalleMin,Math.round(e/yn.cadence))}function ej(){return Math.max(yn.mecheMin,mk(ro(yn.pres,yn.loin)))}function tj(e){const t=e<yn.carrees,n=t?e/yn.carrees:(e-yn.carrees)/(1-yn.carrees),o=n<yn.gigognes?"gigogne":n<yn.gigognes+yn.muettes?"muette":"simple";return{carree:t,variante:o}}function nj(e,t,n,o,r=yn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function oj(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const ow={meche:ej,hauteur:(e,t)=>nj(e,oj(),t,l.height-t)};function rj(){Ii("decor");const{carree:e,variante:t}=tj($e());e?th(t,ow):eh(t,ow)}function sj(){l.bouOn=!1,l.bouT=0,l.bouPh=0,fB()}function ij(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=Z.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function OE(){rv()&&ij()}function by(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function aj(e){return _E(Z.r,()=>dr(e,()=>e.t==="gate"?jv(e):zv(e)))}function QE(e){const t=e.w??ge,n=J(l.birdX,e.x,e.x+t),o=e.t==="couloir"?_f(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=J(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function Vv(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:$D})}function cj(e){const[t,n]=QE(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},xx(Math.atan2(n-l.birdY,t-l.birdX),.75),q0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function lj(e,t){const n=e.w??ge,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(tC(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function NE(e,t){const[n,o]=QE(e),r=t.length;e.t==="couloir"?_g(e,t):lj(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(Z.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),j3(a.x,a.y??0),j3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;q0(n,o,s,0,1),xx(Math.atan2(o-l.birdY,n-l.birdX),1),Mx(n,o,Z.trophMur),Vv(Z.ptsMur,n,o)}function uj(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||ds(e),e.tnTouche=1,e.vx0=t*Z.push,e.vy0=n*Z.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*Z.r,s=l.birdY+n*Z.r,i=!e.bouCompte&&e.bouLife===void 0;xx(Math.atan2(n,t),i?.6:.25),q0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Mx(r,s,Z.trophObjet),Vv(Z.ptsObjet,r,s))}function fj(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||fs(t)||Pr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&aj(t)&&cj(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=Z.r+by(t);r>=s||uj(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function dj(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function hj(){const e=cB().length,t=Math.min(Z.popRMax,Z.popR0+Z.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||fs(o)||Pr(o)||!dj(o))continue;if(o.t==="couloir"||o.t==="gate"){_E(t,()=>dr(o,()=>o.t==="gate"?jv(o):zv(o)))&&NE(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+by(o))continue;if(i<t*Z.popDetruit){o.dead=!0,q0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Mx(o.x,o.y??0,Z.trophObjet),Vv(Z.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||ds(o),o.tnTouche=1;const a=1-i/(t+by(o));o.vx0=r/i*Z.push*(.8+.9*a),o.vy0=s/i*Z.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,Z.popRepit),wx(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;q0(l.birdX+Math.cos(r)*Z.r,l.birdY+Math.sin(r)*Z.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/Z.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function pj(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,wx(.4)):(l.bouPh+=Z.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/Z.dur),fj(),l.bouT<=0&&(l.bouOn=!1,hj())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=Z.fisDur&&NE(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));uB()}function mj(){l.slowWave=Gt.dur,l.slowGraine=Math.random()}function Bl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function A1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Gt,a=l.height,c=Bl(e/i)*Bl((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function GE(e){const{veines:t,veineL:n}=Gt,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function jE(){return Gt.dur-l.slowWave}const gj=new Set(["mote","dislo","bcercle","betoile","batt"]);function zE(e,t,n,o){return Bl((l.width-e)/n)*Bl(t/o)}function yj(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||gj.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Ms(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ge),a=zE(o.x,i,Gt.ecluseAmont,Gt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ge,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=rw(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=ka(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:rw(r,i,c)})}return{ecluses:t,cailloux:n}}function rw(e,t,n){const o=n+Gt.caillouPad;return zE(e,t,o*Gt.caillouAmont,o*Gt.caillouAval)}function xy(e,t,n,o,r){return e<t?Bl(1-(t-e)/o):e>n?Bl(1-(e-n)/r):1}function vy(e,t,n){const o=Gt;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*xy(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*xy(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Jv(t,r,n)}}function bj(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Gt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Jv(e,t,n){const o=Gt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-xy(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function VE(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Gt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function xj(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Gt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function vj(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Gt,r=xj(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=jE();let p=f;for(let b=0;b<3;b++)p=f-A1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+A1(p,u,h),y=vy(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:VE(GE(p),m,h)*Jv(u,f+y.y-g,e)})}}function Mj(e,t){const{caillouPousse:n,caillouPousseR:o}=Gt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function wj(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=Gt,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=jE();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=GE(g.ligne),b=vy(g.ligne+A1(g.ligne,g.hx,m),g.hx,t),M=bj(h*(u+(f-u)*y)*b.vite,p,b.serre),x=M.u;let w=g.hx+x,A=g.x+x;const k=w>l.width;k&&(w-=l.width,A-=l.width);const E=vy(g.ligne+A1(g.ligne,w,m),w,t).y-g.hy,T=k?E:Math.max(-2,Math.min(Gt.glisse,E));g.y+=T,g.x=A,g.hx=w,g.hy+=T,g.lum=VE(y,g.ph,m)/M.tasse;const P=g.x-l.birdX,S=g.y-l.birdY,I=P*P+S*S;if(e&&I<d&&I>.01){const $=Math.sqrt(I),B=(1-$/r)*s;g.vx+=P/$*B,g.vy+=S/$*B}e&&Mj(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=Jv(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function Aj(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=yj();e&&(vj(t),l.slowWave--),wj(e,t)}function sw(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const JE=2*Pe.aller+Pe.tenue,kj=Math.max(JE,Pe.retard+1);function Cj(e){return e<0||e>=JE?0:e<Pe.aller?sw(e/Pe.aller):e<Pe.aller+Pe.tenue?1:1-sw((e-Pe.aller-Pe.tenue)/Pe.aller)}function Lj(e){const t=Math.hypot(1,Pe.haut);return[e*Pe.portee/t,-.35*Pe.portee/t]}function k1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=Cj(s),[a,c]=Lj(r);return[e+(a-e)*i,t+(c-t)*i]}function Ej(e){return e<0?Ai:eu}const Sj=9;function Pj(e){l.smoke.push({x:l.birdX+e*Sj,y:l.birdY-2,vx:e*Pe.elan,vy:-1.6*Pe.monte,life:Pe.vie,maxLife:Pe.vie,r0:Pe.taille,a:Pe.encre,derive:Pe.emporte,gonfle:Pe.taille*Pe.gonfle,pouvoir:e})}function iw(e,t){return e<0?-1:(e===Pe.retard&&Pj(t),e+1>=kj?-1:e+1)}function Tj(){if(l.apercu)return;const e=ov()||a1(l.pretBleu,l.slowGauge,l.slowActive),t=rv()||a1(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:iw(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:iw(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}const WE=Math.PI/180;function Go(e,t=0,n=1){return e<t?t:e>n?n:e}function aw(e){const t=Go(e);return t*t*(3-2*t)}function hm(e=Ze.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Xt(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return Go(1-(o-n)/Math.max(1,r-n))*t.fade}function Dj(e){return Ze.loin*Math.pow(Ze.pres/Ze.loin,Go(e))}function HE(){if(l.apercu)return 0;if(l.tnPhase==="warn")return Ze.pressent*Math.min(1,l.tnWarn/Xd);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(Ze.pressent+(1-Ze.pressent)*hm())}function YE(e=!1){return e?HE():l.peur.effroi}function Rj(e,t,n=!1){const o=YE(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Xt()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return XE(e,t,a/u,c/u,o)}function XE(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const f0=["Non","!"],C1=.3,KE=5,ZE=3.5,e9=ox,br=3,cw=56,lw=20;function My(e,t,n,o){return e*(t+n+o*C1)+Math.max(0,e-1)*2*o*C1}function Bj(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*C1,i:1}),s+=t+n+3*o*C1;return r}function t9(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function uw(e){if(Math.cos(e)<-.9)return!1;const t=e9+t9(e,cw,lw)+Ze.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=br+cw/2,s=br+lw/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function Fj(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Ze.eventail*WE;let c=a;if(!uw(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&uw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function $j(e=Math.random){const{peur:t}=l;t.effroi+=(HE()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=hm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/Dj(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Ze.maxi&&Fj(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Ze.duree)}}function _j(e,t,n,o){const r=Go(e.age/Ze.duree),s=1+Ze.grossit*e.p,i=Ze.corps*s,a=t*s+2*KE,c=i+2*ZE,u=1-Math.pow(1-r,3),f=aw(e.age/5),d=e9+t9(e.a,a,c)*f+Ze.elan*e.loin*u;return{x:Go(e.x+Math.cos(e.a)*d,br+a/2,n-br-a/2),y:Go(e.y+Math.sin(e.a)*d,br+c/2,o-br-c/2),l:a,h:c,corps:i,echelle:f*(1+Ze.rebond*Math.sin(Math.PI*Go(e.age/11))),rot:e.penche*Ze.penche*WE*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-aw((r-.6)/.4))}}function Ij(e){return e<=0?0:e<.34?1:e<.67?2:3}function n9(e,t,n,o){const r=Ze.corps+2*ZE,s=t-18-r<br,i=e+12+n>o-br;return{x:Go(i?e-12-n/2:e+12+n/2,br+n/2,o-br-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const qj=KE;function Uj(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=Go(r-c-5,0,7);if(u<1.5)return null;const f=a?Go(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:Go(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function tf(e,t=0,n=1){return e<t?t:e>n?n:e}function T2(e){const t=tf(e);return t*t*(3-2*t)}function Oj(){return l.injecting||l.dlLock?0:hm(Ot.portee)}function Qj(e){return Ot.videLoin*Math.pow(Ot.videPres/Ot.videLoin,tf(e))}function Nj(e){return Ot.cadLoin*Math.pow(Ot.cadPres/Ot.cadLoin,tf(e))}function Gj(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Xt()*1.5,r-ox),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function jj(){return Math.floor(Ot.plafond*l.avale.entree)}function zj(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=Oj();o>0&&n.entree===0&&(n.entree=l.souffle);const r=jj(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/Qj(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=Ot.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/Nj(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<Ot.maxi&&(n.charge=Math.max(0,n.charge-1),Gj(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Ot.chute)}function Vj(e){const t=tf(e.age/Ot.chute),n=Xt()*an.dessin*.7,o=Ot.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Ot.tours*2*Math.PI*Math.pow(r,1.2),a=T2(e.age/5)*(1+.3*Math.sin(Math.PI*tf(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=ox+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:Ot.corps*(1+Ot.grossit*e.q),echelle:a*(1-.85*T2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-T2((t-.82)/.18)}}function o9(e){return`−${e}`}function Jj(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-Ot.corps,o),texte:o9(t.perdu)}}function Wv(e,t=0,n=1){return e<t?t:e>n?n:e}function r9(){return Xt()*an.dessin*1.3}function Wj(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=r9()+Kn.plein,o=Math.max(n+1,Kn.portee*Xt());return Math.pow(Wv(1-(t-n)/(o-n)),Kn.monte)*e.fade}function Hj(e){const t=l.happe;t.age++;const n=Wj(),o=n>t.e,r=o?Kn.tension:Kn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Kn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=Wv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const Yj=-3;function Xj(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-Yj,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),Kn.partie)*Math.min(1,y/8);let M=o*Kn.longueur*b;if(M>0){const A=Math.max(0,r-s-Kn.marge-(d*t+h*n));M=A*(1-Math.exp(-M/Math.max(.1,A)))}let w=-(m*c+g*u)*Kn.pince*f*b*(.4+.6*Wv(M/10));return w-=Kn.courbe*M*M/28,a||(w+=Kn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*w,h+n*M+u*w]}}function Kj(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return Xj({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:r9(),age:o.age,reduit:t})}const Zj=9;function ez(){l.serieAge=0,T_()}function tz(){l.smoke.push({x:l.birdX-Zj,y:l.birdY,vx:-1.6,vy:0,life:Pe.vie,maxLife:Pe.vie,r0:Pe.taille,a:Pe.encre,derive:Pe.emporte,gonfle:Pe.taille*Pe.gonfle,porte:!0})}function nz(){const e=l.serieAge;e<0||(e%Km.ecart===0&&tz(),l.serieAge=e+1>(Km.bouffees-1)*Km.ecart?-1:e+1)}function oz(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function rz(e){const t=(e%rn.cadence+rn.cadence)%rn.cadence/rn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function sz(e){return 1+rn.ampleur*rz(e)}const fw=8;function iz(e){const t=[];for(const n of[0,rn.anneau*rn.second]){const o=(e-n)/rn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:fw+(rn.rayon-fw)*r,encre:rn.encre*(1-oz(o)),trait:rn.trait*(1-.6*o)})}return t}const az=Math.ceil(rn.anneau*(1+rn.second));function s9(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const dw=8;function cz(e){const t=e/to.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:dw+(to.rayon-dw)*n,encre:to.encre*(1-s9(t)),trait:to.trait*(1-.6*t)}}function lz(e){return e<0||e>=to.rentre?null:s9(e/to.rentre)}function uz(e){return e>=to.yeuxApres&&e<to.yeuxApres+to.yeux}const fz=Math.max(to.anneau,az,to.rentre,to.yeuxApres+to.yeux);function D2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function i9(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=Uh;if(e<t){const g=D2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*D2(h),a:f*(h<d?1:1-D2((h-d)/(1-d)))}}function dz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function hz(){if(dz())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Uc=[];function pz(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function a9(){const e=l.coeursPerdus;for(;Uc.length>e.length;)Uc.shift()?.remove();for(;Uc.length<e.length;)Uc.push(pz());e.forEach((t,n)=>{const o=i9(t.age),r=Uc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function mz(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>Uh.elan&&(t.glisse+=Uh.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>i9(t.age)!==null)}(Uc.length||l.coeursPerdus.length)&&a9()}function Hv(){l.coeursPerdus=[],a9(),tF()}const gz=8;function c9(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>gz,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,w=x*x;for(let A=Math.max(0,Math.floor(g-x));A<=Math.min(n-1,Math.ceil(g+x));A++)for(let k=Math.max(0,Math.floor(m-x));k<=Math.min(t-1,Math.ceil(m+x));k++){const L=A*t+k;(k-m)**2+(A-g)**2>w||!c(L)||(a[L]=y,b.push(L))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),w=Math.max(1,Math.round(M?p:p*.75)),A=m-Math.floor(x/2),k=g-Math.floor(w/2);for(let L=Math.max(0,k);L<Math.min(n,k+w);L++)for(let E=Math.max(0,A);E<Math.min(t,A+x);E++){const T=L*t+E;c(T)&&(a[T]=y,b.push(T))}}u.push(b),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const E of h){const T=E%t,P=Math.floor(E/t);m+=T,g+=P,T<y&&(y=T),P<b&&(b=P),T>M&&(M=T),P>x&&(x=P)}const w=h.length||1,A=m/w+.5,k=g/w+.5;let L=0;for(const E of h){const T=Math.hypot(E%t+.5-A,Math.floor(E/t)+.5-k);T>L&&(L=T)}return{pixels:h,cx:A,cy:k,rayon:L+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function yz(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const bz=2;function l9(e,t=1024){const n=bz,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function xz(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function wy(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(xz(e,t,n,o,r)),i.putImageData(a,0,0),s}function u9(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const dh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function vz(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Ye.lancer*(1-Math.exp(-r/Ye.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=dh(1-o/Ye.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(dh(o/.14),dh((1-o)/.45))}}function f9(e){return e*Ye.ecart}function Mz(e){return f9(Math.max(0,e-1))+Ye.effrite+Ye.vie[1]}const wz={cote:40,haut:220,bas:20};function R2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const L1=new Set;function Az(){for(const e of L1)e.boucle.stop(),e.cv.remove();L1.clear()}function kz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function d9(e,t,n){if(kz())return!1;const o=BL(e,wz);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let P=0;P<c.length;P++)f.push(u[P]*i+c[P]);const{morceaux:d}=c9(a,i,o.ch,f,{forme:"rond",petite:Ye.petite*s,grande:Ye.grande*s},Math.random),h=u9(a,i,f,o);if(!h||!d.length)return!1;const p=l9(d),m=wy(a,i,d,p);if(!m)return!1;const g=[];d.forEach((P,S)=>{const I=P.cx/s,$=P.cy/s,B=yz(P.cy,o.lignes),F=o.lignes[B],R=F?(F.haut+F.bas)/2/s:$,q=(o.gauche+o.droite)/2/s,_=Math.atan2($-R,I-q)+(Math.random()-.5)*.8,U=Ye.eclat[0]+Math.random()*(Ye.eclat[1]-Ye.eclat[0]),O=Math.max(1.2,2*P.rayon/s),N=dh((O-Ye.petite)/Math.max(.5,Ye.grande-Ye.petite));g.push({b:{x:I,y:$,d:O,depart:f9(B)+Math.random()*Ye.effrite,vie:Ye.vie[0]+Math.random()*(Ye.vie[1]-Ye.vie[0]),ex:Math.cos(_)*U,ey:Math.sin(_)*U,vitesse:Ye.montee*(.7+.6*N)*(.85+.3*Math.random()),balance:Ye.balance*(.5+.5*N)*(.7+.6*Math.random()),rythme:Ye.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:P,place:p.places[S]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=P=>P.pixels.length<s*s,b=xn(R2("--muted"),Ye.cerne.gris),M=xn(R2("--bad"),Ye.cerne.faux),x=R2("--surface"),w=xn(x,Ye.reflet),A=xn(x,0),k=Mz(o.lignes.length);let L=0;const E=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:P,m:S,place:I,faux:$}of g){const B=vz(P,L);if(!B)continue;const F=P.d*B.s/2;if(B.encre>0){r.globalAlpha=B.encre;const U=S.x1-S.x0+1,O=S.y1-S.y0+1,N=U/s*B.s,ee=O/s*B.s;r.drawImage(m,I.x,I.y,U,O,B.x+(S.x0/s-P.x)*B.s,B.y+(S.y0/s-P.y)*B.s,N,ee)}if(y(S)||B.cerne<=0)continue;r.globalAlpha=.9*B.cerne;const R=B.x-.36*F,q=B.y-.4*F,_=r.createRadialGradient(R,q,0,R,q,F*.6);_.addColorStop(0,w),_.addColorStop(.6,w),_.addColorStop(1,A),r.fillStyle=_,r.beginPath(),r.arc(B.x,B.y,F,0,Math.PI*2),r.fill(),r.strokeStyle=$?M:b,r.lineWidth=.75,r.beginPath(),r.arc(B.x,B.y,Math.max(.1,F-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},T={boucle:null,cv:o.cv};return T.boucle=Ui({step(){L+=1e3/ar;for(const P of g)P.parti||L<P.b.depart||(P.parti=!0,h.retirer(P.m));return L<k?!0:(T.boucle.stop(),T.cv.remove(),L1.delete(T),!1)},draw:E}),FL(o,n),E(),L1.add(T),T.boucle.start(),!0}let ke=null,h9=null,pm=0,js=0,mm=!1,E1=1,Ay=[],hh=0;const p9=560,m9=320,Cz=p9+m9,g9=1e3;function nf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function Lz(e,t){M9(),pm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();h9=o,ke=document.createElement("div"),ke.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Cl(t),s.style.setProperty("--mult-l",`${Pz(t)}ch`),ke.append(r,s),ke.classList.add("descente"),t>1&&ke.classList.add("withmult","porte");const i=ke;setTimeout(()=>i.classList.remove("descente"),Ih.descente+100),document.body.appendChild(ke);const a=ke.getBoundingClientRect().width;nf(ke,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function Ez(){return ke}function y9(e,t){ke&&(ke.classList.add("en-paire"),nf(ke,e,t))}function Sz(e){if(!ke)return;const t=e.getBoundingClientRect();t.width>0&&y9(t.left+t.width/2,t.top)}function Pz(e){return Math.max(Cl(Math.max(1,e)).length,...iC.map(t=>Cl(t).length))}function Tz(e){if(!ke)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();ke.offsetWidth,nf(ke,n.left+n.width/2,n.top)}function Dz(){return h9}function Rz(){ke?.classList.add("withmult")}function b9(e){if(mm){E1=e;return}const t=ke,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Cl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!gm()&&(n.offsetWidth,n.classList.add("saut"))}const x9=840;function gm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Bz(e){Yv(),ke&&(mm=!0,Ay=[setTimeout(()=>Xv(e,!0),Ih.descente+Ih.lecture)])}function Yv(){for(const e of Ay)clearTimeout(e);Ay=[],mm=!1,E1=1}function Fz(e){v9(e),Yv();const t=ke,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(Xv(e),!0)}function Xv(e,t=!1){const n=ke,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++hh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(ke!==n||r!==hh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),mm=!1;const f=E1;E1=1,f>1&&b9(f)};if(gm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(ke!==n||r!==hh)return;const f=Math.min(1,(performance.now()-c)/x9),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function $z(){ke?.classList.add("acquis")}function v9(e){pm=Math.max(0,Math.floor(e))}const _z=620;function Iz(e){const t=ke,n=t?.querySelector("b");if(!t||!n)return;const o=V6(pm,e),r=parseInt(n.textContent??"",10)||0;if(js&&cancelAnimationFrame(js),js=0,gm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),hw(n,{nombre:5,retard:80,teinte:"faux"}),hw(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(ke!==t)return;const a=Math.min(1,(performance.now()-s)/_z),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),js=a<1?requestAnimationFrame(i):0};js=requestAnimationFrame(i)}function qz(e){const t=ke?.querySelector("b");t&&(t.textContent=String(e))}const jn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function hw(e,t={}){if(gm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??jn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=jn.min+Math.pow(Math.random(),1.6)*(jn.max-jn.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=jn.eclatMin+Math.random()*(jn.eclatMax-jn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(jn.monteeMin+Math.random()*(jn.monteeMax-jn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*jn.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*jn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+jn.etalement+50)}}function Uz(){if(!ke)return;const e=ke;ke=null,d9(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},g9)}function M9(){js&&cancelAnimationFrame(js),js=0,Yv(),hh++,pm=0,ke&&(ke.remove(),ke=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function Oz(e){if(!ke){e();return}const t=ke;ke=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,nf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,nf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},m9)},p9)}const dt={setMult:b9,start:Lz,toEl:Tz,origine:Dz,showMult:Rz,porterFerveur:Bz,valider:Fz,fondre:Xv,miser:v9,entamer:Iz,acquire:$z,setValue:qz,bloc:Ez,placer:y9,suivre:Sz,evaporate:Uz,kill:M9,home:Oz};function w9(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function pw(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const A9=e=>Math.min(5,Math.max(1,e));function k9(e){return Df(Math.round(A9(e.p)))}function C9(e){return e.mode==="ressort"?e.cible:k9(e)}function Qz(e,t,n){e.v=t,e.cible=Df(Math.round(A9(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function Nz(e,t){e.v=0,e.cible=t,e.mode="ressort"}function ym(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const mw=4;function Gz(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/mw;for(let i=0;i<mw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(ym(e,e.cible),!1):!0}function jz(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const zz=1/60;let je=w9(),ky=null,d0=!1,of=!1,Cy=1,bm=0,Ly=[],L9=()=>{},Xc=null,B2=0,gw=0,Cc=1,Ts=[],xr=0;function Kv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const Zv=()=>bm*ct.repere,h0=()=>ct.ecart;function Vz(e){se(e),Ly=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Ly.push({el:n,u:t})}}function Jz(){const e=D("tiLuCorps");e&&!Kv()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(ct.vibre)}catch{}}function E9(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=a0(e)),n&&(n.textContent=Cl(G0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${a0(e)}, mise ${Cl(G0(e))}`)}function rf(){const e=Zv();for(const n of Ly){const o=jz(n.u,je.p,ct.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/ct.fondu),i=e-o.y*h0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=k9(je);t!==Cy&&(Cy=t,E9(t),Jz(),L9(t))}function ph(){ky??=Ui({step:()=>Gz(je,zz,ct.raideur,ct.amorti),draw:rf}),ky.start()}function Ey(e){if(Qz(je,e,ct.elan),Kv()){ym(je,je.cible),rf();return}ph()}function Wz(e,t){const n=e-t.getBoundingClientRect().top,o=ct.rayon,r=Math.max(-1,Math.min(1,(Zv()-n)/(o*h0())));return Df(Math.round(Math.min(5,Math.max(1,je.p+o*Math.asin(r)))))}function Hz(e){e.addEventListener("pointerdown",n=>{if(!(!d0||of)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Xc=n.pointerId,je.mode="tire",je.v=0,Cc=je.p,B2=gw=n.clientY,Ts=[{t:n.timeStamp,y:n.clientY}],ph()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Xc||je.mode!=="tire")return;const o=n.clientY-B2;for(B2=n.clientY,Cc+=o*ct.sensibilite/h0(),je.p=pw(Cc,ct.elastique),Ts.push({t:n.timeStamp,y:n.clientY});Ts.length>2&&n.timeStamp-(Ts[0]?.t??0)>100;)Ts.shift()});const t=n=>{if(n.pointerId!==Xc||(Xc=null,je.mode!=="tire"))return;if(Math.abs(n.clientY-gw)<4){Nz(je,Wz(n.clientY,e)),Kv()?(ym(je,je.cible),rf()):ph();return}const o=Ts[0],r=Ts[Ts.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Ey(s*ct.sensibilite/h0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{d0&&(bm=e.clientHeight,S9(),rf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!d0||of)return;je.mode!=="tire"&&(Cc=je.p),je.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;Cc-=o*ct.molette/h0(),je.p=pw(Cc,ct.elastique),ph(),xr&&clearTimeout(xr),xr=setTimeout(()=>{xr=0,Ey(0)},130)},{passive:!1})}let yw=!1;function S9(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${ct.largeur}px`),t("--repere",`${Zv()}px`),t("--lu-echelle",String(ct.badge)),t("--cran-echelle",String(ct.cranEchelle)),t("--cran-ms",`${ct.cranMs}ms`),t("--jouer-d",`${ct.bouton}px`),t("--jouer-y",`${bm*ct.boutonHaut}px`),t("--jouer-bord",`${ct.boutonBord}px`)}function Yz(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(yw||(yw=!0,Hz(t)),L9=e,bm=t.clientHeight,S9(),Vz(n),je=w9(1),Cy=1,of=!1,d0=!0,E9(1),rf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function Xz(){xr&&(clearTimeout(xr),xr=0),je.mode==="tire"&&Ey(0),of=!0,Xc=null;const e=C9(je);return D("tiRoulette")?.classList.add("valide"),e}function Kz(){return C9(je)}function Zz(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function P9(){d0=!1,of=!1,Xc=null,xr&&clearTimeout(xr),xr=0,ky?.stop(),ym(je,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=oo.vitrail,Ie=ND,Di=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Do=(e,[t,n])=>Di((e-t)/(n-t)),Yo=e=>{const t=Di(e);return t*t*(3-2*t)},S1=e=>{const t=Di(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Sy=e=>1-(1-Di(e))**3;function F2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function eV(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Di(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const ba=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function tV(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const bw=(1+Math.sqrt(5))/2,nV=(()=>{const e=[];for(const t of[-1,1])for(const n of[-bw,bw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),mi=e=>nV[e],eM=(()=>{const e=(r,s)=>{const i=mi(r),a=mi(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function T9(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Oc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],$o=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Yr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],P1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],D9=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],p0=e=>Yr(e,1/(Math.hypot(...e)||1));function xw(e,t,n,o){const r=Oc(e,t),s=Math.cos(o),i=Math.sin(o);return $o(t,$o($o(Yr(r,s),Yr(D9(n,r),i)),Yr(n,P1(n,r)*(1-s))))}function Py(e,t){const[n,o,r]=eM[e],s=[mi(n),mi(o),mi(r)].map(c=>T9(c,t.a)),i=p0($o($o(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function oV(e,t,n,o,r,s){const i=Ie.petale,[a,c,u]=eM[e],[f,d,h]=[mi(a),mi(c),mi(u)].map(_=>T9(_,t.a)),p=(_,U)=>{const O=Yr($o(_,U),.5);return Yr(O,1+(1/Math.hypot(...O)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=_=>[t.cx+_[0]*t.r*t.sx,t.cy+_[1]*t.r*t.sy],M=(_,U,O)=>{const N=p0(D9(Oc(U,_),Oc(O,_)));return P1(N,$o($o(_,U),O))<0?Yr(N,-1):N},x=Math.floor(ba(e+.5)*3)%3,[w,A,k]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],L=p0(Oc(A,w)),E=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*ba(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*ba(e+.8)));let T=i.angle*o+E;Math.hypot(...xw(k,w,L,.1))<Math.hypot(...k)&&(T=-T);const P=_=>{const U=Oc(_,w),O=Oc(U,Yr(L,P1(U,L)));return xw($o(_,Yr(O,i.pointe*s+i.effile*o)),w,L,T)},[S,I,$,B,F,R]=[f,d,h,m,g,y].map(P),q=(_,U,O)=>({pts:[b(_),b(U),b(O)],n:M(_,U,O)});return{faces:[q(S,B,R),q(B,I,F),q(R,F,$),q(B,F,R)],bord:[S,B,I,F,$,R].map(b),bord0:[f,m,d,g,h,y].map(b),n:p0($o($o(f,d),h))}}function R9(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function vw(e){return 1-(1-Yo(Do(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function fu(e,t){const n=vw(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*S1(Do(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*vw(r)}}function Mw(e,t){if(t<0||t>=fe.casse)return null;const n=fu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function ww(e,t){const n=fu(e,t);return[n.cx,n.cy]}const xm=e=>e-fe.pose[0];function Ty(e){const t=xm(e);if(t<=0)return 0;const n=e-(fe.casse-2*Ie.souffle.periode);return Yo(t/Ie.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Ie.souffle.periode))}function rV(e,t){const n=xm(t),o=n<=0?0:Yo(n/Ie.murmure.entree);let r=0,s=0,i=0;for(const a of Ie.murmure.vagues){const c=a.tour*n+a.ph,u=p0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=P1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Ie.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function sV(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function iV(e,t){const n=qh,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function aV(e,t){const n=fe.escortes,[o,r]=e.p0,s=iV(n,t),i={...fu(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const u=Py(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return eM.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*u/(n-1),col:s[u]}))}function B9(e,t,n,o){const r=xm(o),s=Yo((o-t.arrivee)/12),i=.42+.58*S1(Do(o,fe.ferme)),a=Sy((o-t.arrivee)/Ie.nait),c=(Ie.petale.min+(1-Ie.petale.min)*Ty(o))*s,u=oV(t.f,n,s,c,r,s),f=u.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=rV(u.n,o),m=1+(Ie.souffle.ampl*Ty(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Ie.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Ie.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Yo(r/Ie.chaos.entree)*s;u.faces.forEach((b,M)=>{const x=b.n[2]<0,w=t.f*4+M,A=.6*Math.sin(r*(.05+.04*ba(w))+6.28*ba(w+.3))+.4*Math.sin(r*(.11+.05*ba(w+.7))+6.28*ba(w+.9)),k=Math.max(0,A-Ie.chaos.seuil)/(1-Ie.chaos.seuil)*y*Ie.chaos.ecart,L=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let E=L[0]-f[0],T=L[1]-f[1];(M===3||Math.hypot(E,T)<.5)&&(E=f[0]-n.cx,T=f[1]-n.cy);const P=Math.hypot(E,T)||1,S=E/P*k,I=T/P*k;(x?e.dos:e.devant).push({pts:b.pts.flatMap($=>{const B=g($);return[B[0]+S,B[1]+I]}),col:t.col,a:Di(2*a),dos:x})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function cV(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=fu(t,n);for(const s of e.escortes)n>=s.arrivee&&B9(o,s,r,n);return o}function lV(e,t,n){const o=fe.casse-1,r=fu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=B9(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function uV(e){const t=Ie.feuille;e.t++;const n=Yo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Ie.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function F9(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function fV(e,t){const n=Ie.rond;e.touche&&(e.x-=e.vent*Yo(e.t/45));const o=F9(e),r=o.length;for(let w=0;w<r;w++){const A=o[w],k=o[(w+1)%r];o.push([(A[0]+k[0])/2,(A[1]+k[1])/2])}let s=0,i=null;for(const w of o){const A=t.r-Math.hypot(w[0]-t.x,w[1]-t.y);A>s&&(s=A,i=w)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*u+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function dV(e,t,n,o){const r=xm(n);if(n>=fe.casse||r<=10)return;const s=Ie.miette,i=n-(fe.casse-2*Ie.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Ie.souffle.periode===Ie.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=fu(t,n),u=1+Ie.souffle.ampl*Ty(n),f=e.escortes.filter(d=>n>=d.arrivee&&Py(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Py(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function hV(e,t,n,o,r){Number.isFinite(o)&&dV(e,n,o,r),o===fe.casse&&e.escortes.length&&lV(e,n,r);for(const i of e.feuilles)uV(i),e.rond&&fV(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Ie.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function pV(e,t){const n=[];for(const o of e.feuilles){const r=F9(o).flat(),s=eV(o.teinte,o.col,Yo(o.t/20));n.push({pts:r,col:s,a:Di((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:tV(o.x,o.y,o.s,o.rot),col:o.col,a:Di((t.hauteur-6-o.y)/40)});return n}function mV(e,t,n,o){const r=R9(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=ww(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*Do(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Do(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=S1(Do(t,fe.elan));s.th=n.th+F2(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),w=[s.cx-8*M,s.cy-8*x],A=[w[0]-M*4*b-x*6*b,w[1]-x*4*b+M*6*b];let k=A;if(t>=fe.touche[0]){const L=Sy(Do(t+1,fe.touche));k=[A[0]+(r.touche[0]-A[0])*L,A[1]+(r.touche[1]-A[1])*L],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*Yo(Do(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:k,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=ww(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[u[0],u[1]+Ie.pese/2*f*f],p=b=>r.thTouche+F2(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=u[0],m.cy=u[1]+Ie.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),w=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),A=Math.atan2(h[0]-i[0],h[1]-i[1]),k=Math.exp(-b/14);let L=c+k*((A-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const E=S1(Do(t,fe.raccord));L+=(c-L)*E;const T=a+w*(1-E);m.cx=i[0]+T*Math.sin(L),m.cy=i[1]+T*Math.cos(L);const P=Math.PI/2-L;m.th=P+F2(P,p(f))*.65**b;const S=w*(1-E)/x;m.sx=1+.1*Math.max(0,S)-.05*Math.max(0,-S),m.sy=1-.06*Math.max(0,S)+.04*Math.max(0,-S)}const g={...o.q};if(t<fe.lance[1]){const b=Sy(Do(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Yo(Do(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Yo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const sf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ft=(e,t,n)=>e+(t-e)*n,yt=e=>{const t=sf(e);return t*t*(3-2*t)},Et=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Kc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(yt(e/n),yt((t-e)/n)),Aw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,gV=e=>Math.min(Aw((e%197+197)%197),Aw((e%431+431)%431-14)),vm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function $9(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function _9(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function kw(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Eu=3,Su=20,T1=3.5,yV=oo.debut,bV=oo.arrivee,gs=oo.vitrail.debut,af=gs+oo.vitrail.duree,xV=128,I9=e=>e>=af?e-(af-xV):e,tM=e=>e>=gs&&e<af;function Mm(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Fo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:T1,ext:1,extTours:1,ondule:0,ph:0,...t}}function _s(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function cf(e,t){if(tM(t))return mV(e,t-gs,cf(e,gs-1),cf(e,af));const n=I9(t),o=Mm(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Et(f,0,10);return _s(o,s,d,ft(24,i,yt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Fo(s,{tours:2.5,R:2.6-.5*Et(f,0,12)}),o.peur=.3*(1-yt(f/30)),o.reg=vm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Kc(f,20,6);return _s(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-yt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Fo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=yt(f/14);return _s(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Fo(s,{tours:ft(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*yt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=yt((f-9)/5);return o.q={...Fo([ft(h[0],s[0],p),ft(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}_s(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Fo(s,{tours:1.5,extTours:yt(f/6),R:2.4}),o.peur=ft(.9,.2,yt(f/22)),o.reg=[0,-1],o.oG=1-.95*Et(f,26,33),o.oD=1-.95*Et(f,29,36),o}if(n<266+Eu*Su){const f=n-266,d=Math.floor(f/Su),h=f%Su/Su,p=d%2?1:-1,m=c-4,g=(m-i)/Eu,y=(T1-1.5)/Eu,b=yt(h/.6),M=m-g*(d+b);_s(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Et(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=Fo(s,{tours:1.5+y*(d+b),R:ft(2.4,2.1,(d+b)/Eu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+Eu*Su);return _s(o,s,0,i),o.sx=1+.04*Et(u,0,6)-.05*Et(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Et(u,1,14),o.q=Fo(s),o.reg=[0,0],o}function vV(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=kw(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:yV,v:0,pose:Mm(),fumee:[],rnd:o,vitrail:sV(),chemin:null,rndVerre:kw(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Zc(r),r}function MV(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<oo.suitGeste?e.geste:e.geo.centre}function wV(e){let t=0;for(const n of e.inclins)t+=n.a*Kc(e.v-n.v0,n.d,10);return t}function q9(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function AV(e){const t=Mm(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=gV(n),t.reg=e.regard,e.reduit)return _s(t,r,0,o.tige),t.q=Fo(r,{tours:T1}),t.rieur=e.content||e.reactions.some(g=>kV(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=wV(e),c=o.tige,u=2.1,f=T1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Et(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=yt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-yt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Et(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*sf(y/2)),c+=2*Et(y,0,8),t.peur=Math.max(t.peur,.75*sf(y/2)*(1-yt((y-4)/18))),u-=.3*Et(y,2,22);const b=Kc(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,ft(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*Kc(M,50,8),t.douteY=2*yt(M/12))}else if(g.type==="penche"&&y<80){const b=Kc(y,76,16);a+=.22*b;const M=Et(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Et(y,34,42)+Et(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Kc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Et(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Et(y,34,52)+Et(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=yt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=ft(u,1.8,m),f+=.8*m,t.sx=ft(t.sx,.965,m),t.sy=ft(t.sy,1.02,m),t.oG=ft(t.oG,.72,m),t.oD=ft(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<q9(g.type))&&(t.rieur=1),_s(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Fo(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function kV(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function CV(e){const t=Mm(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=yt(n/8);return t.cx=ft(r.cx,i[0],a),t.cy=ft(r.cy,i[1],a),t.th=ft(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Fo(s)),t.reg=vm(o[0]-t.cx,o[1]-t.cy),t}if(n<oo.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=yt((n-8)/48),f=$9(i,a,c,o,u),d=_9(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=ft(ft(Math.PI/2,h,yt((n-8)/10)),0,yt((u-.75)/.25));const p=Et(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-yt((n-10)/16);return s&&m>0&&(t.q=Fo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Zc(e){if(e.mode==="arrivee"){const t=cf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?CV(e):AV(e)}function gi(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Dy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Da(e,t=.3){return(e.rnd()-.5)*2*t}function mh(e,t,n,o){gi(e,[t.cx+Da(e,3),t.cy+12],n+Da(e),o+Da(e),{vie:20,r0:2.2,a:.32})}function Cw(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();gi(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function LV(e,t){if(e.t<gs&&e.t%3===0){const o=Dy(t);gi(e,[o[0],o[1]+Da(e,1.5)],-.5,0)}if(tM(e.t))return;const n=I9(e.t);n===150&&gi(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&mh(e,t,0,1.3),(n===328||n===332||n===336)&&gi(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function EV(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?mh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?Cw(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?mh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&mh(e,t,.2,1),o===76&&Cw(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&gi(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function SV(e,t){const n=e.retourU;if(n>=9&&n<13&&gi(e,Dy(t),-1.3*Math.cos(t.th)+Da(e),-1.3*Math.sin(t.th)+Da(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Dy(t);gi(e,[o[0],o[1]+Da(e,1.5)],-.6,0)}}function Lw(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-gs:1/0;if(t===0&&!e.vitrail.choisi){const n=cf(e.geo,gs-1),o=cf(e.geo,af);e.chemin=R9(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=aV(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||hV(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function PV(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<q9(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=MV(e),o=e.pose,r=n==="joueur"?[0,0]:vm(n[0]-o.cx,n[1]-o.cy);e.regard=[ft(e.regard[0],r[0],.3),ft(e.regard[1],r[1],.3)]}function TV(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-gs;if(t<oo.vitrail.ferme[1])return null;const n=Mw(e.chemin,t);if(!n)return null;const o=Mw(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function DV(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&Lw(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=bV?(e.mode="vie",e.regard=[0,0],e.pose=Zc(e)):(e.pose=Zc(e),LV(e,e.pose)),Lw(e)):e.mode==="vie"?(PV(e),e.pose=Zc(e),EV(e,e.pose)):(e.retourU++,e.retourU>=oo.retour&&(e.mode="fini"),e.pose=Zc(e),e.mode==="retour"&&SV(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,U9(e)):e.attente--))}function U9(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Zc(e)}function RV(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function O9(e,t){e.geste=t,e.gesteDepuis=e.v}function BV(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-oo.retour-1;o<0?U9(e):e.attente=o}function FV(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ne,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ne,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ne,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function $V(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=H,$p(e,t.queue),e.fill(),FV(e,t),e.restore()}function _V(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,w=$9(i,u,f,a,x),A=_9(i,u,f,a,Math.min(.999,Math.max(.001,x))),k=vm(-A[1],A[0]),L=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:w[0]+k[0]*L,y:w[1]+k[1]*L,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const w=x/24;d.push({x:a[0]+o.pas*w,y:a[1]+o.R*Math.sin(2*Math.PI*w),devant:Math.cos(2*Math.PI*w)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=sf(1-(c-13)/60,.55,1),y=M=>d[M].helice?ft(1.3,2.4,sf((m-1-M)/10)):ft(3,2.4,M/h)*ft(1,g,Math.sin(Math.PI*M/h)),b=(M,x,w)=>{const A=d[M-1],k=d[M];e.strokeStyle=w,e.lineWidth=x,e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(k.x,k.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),H)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Tr().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=H,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let w=h+1;w<p;w++)d[w].devant&&b(w,y(w)+1,x);for(let w=h+1;w<p;w++)d[w].devant&&b(w,y(w),H)}}function IV(e,t){e.fillStyle=At;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function qV(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=H,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function $2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=nv(t.col),e.fill(),e.globalAlpha=1}}function UV(e,t){const n=t.pose;IV(e,t);const o=t.mode==="arrivee"&&tM(t.t)&&t.chemin?cV(t.vitrail,t.chemin,t.t-gs):null;if(o)for(const r of o.dos)$2(e,r);if(_V(e,n,t.geo.K0[1]),$V(e,n),qV(e,n),o)for(const r of o.devant)$2(e,r,t8.devant);for(const r of pV(t.vitrail,t.geo))$2(e,r)}const ei=16,OV=30,Q9=e=>Math.max(ei,Math.min(OV,Math.floor(e)));let Zt=null,Lt=null,ti=null,Ry=null,By=[0,0];function QV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function od(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function N9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function NV(){const e=od();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function G9(e,t){const n=od();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function j9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?G9(t.left+t.width/2,t.top+t.height/2):null}function D1(e){if(!Zt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=G9(e.clientX,e.clientY);t&&O9(Zt,t)}function z9(){if(!Zt)return;const e=j9(document.activeElement);e&&O9(Zt,e)}function GV(e){Zt&&RV(Zt,e.signal,j9(e.cible))}function jV(e){if(!Lt||!ti)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=Q9(e.top),o=Math.round(e.width+2*ei),r=Math.round(e.height+ei+n),s=`${e.left-ei}px`,i=`${e.top-n}px`;Lt.style.left!==s&&(Lt.style.left=s),Lt.style.top!==i&&(Lt.style.top=i),(Lt.width!==Math.round(o*t)||Lt.height!==Math.round(r*t))&&(Lt.width=Math.round(o*t),Lt.height=Math.round(r*t),Lt.style.width=`${o}px`,Lt.style.height=`${r}px`),ti.setTransform(t,0,0,t,t*ei,t*n)}function zV(){const e=Zt;if(!e)return;const t=od();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){du();return}if(ti&&Lt){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};jV(n);const o=Q9(n.top);ti.clearRect(-ei,-o,n.width+2*ei,n.height+ei+o),UV(ti,e),tv(ti)}}function VV(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=od(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const V9=Ui({step(){Zt&&(Zt.vitrail.rond=Zt.vitrail.feuilles.length?VV():null,DV(Zt))},draw:zV});function JV(){const e=Zt?TV(Zt):null;return e?{...e,x:e.x-By[0],y:e.y-By[1]}:null}function WV(e,t){du();const[n,o]=N9();By=[n,o];const{w:r,h:s}=NV(),i=tu()?oo.coinTel:oo.coin,a=od()?.r.top??125;Zt=vV({F:[e+n,t+o],K0:[i,.75],tige:oo.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:QV()}),l.spectateur=!0,Lt=document.createElement("canvas"),Lt.className="zspectateur",Lt.setAttribute("aria-hidden","true"),document.body.appendChild(Lt),ti=Lt.getContext("2d"),Ry=Y.ecouter(GV),document.addEventListener("pointerdown",D1,{capture:!0,passive:!0}),document.addEventListener("pointermove",D1,{capture:!0,passive:!0}),document.addEventListener("keydown",z9,{capture:!0}),V9.start()}function HV(e,t,n){if(!Zt)return;if(!(n>0)){du();return}const[o,r]=N9();BV(Zt,[e+o,t+r],n/1e3*60)}function du(){V9.stop(),Ry?.(),Ry=null,document.removeEventListener("pointerdown",D1,{capture:!0}),document.removeEventListener("pointermove",D1,{capture:!0}),document.removeEventListener("keydown",z9,{capture:!0}),Lt?.remove(),Lt=null,ti=null,Zt=null,l.spectateur=!1}const on=QD;function Ew(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const _2=e=>Math.abs(e)<.001?0:e;function I2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=_2(t.bx*on.amorti),t.by=_2(t.by*on.amorti),t.bs=_2(t.bs*on.amorti))}function YV(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=on.amorti,n.by*=on.amorti,n.bs*=on.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function XV(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*on.biais*Math.abs(m)*i,f+=h*g*on.biais*Math.abs(m)*i,[u,f]}function KV(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<on.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+on.epaisseur+o.s*.5;if(a>=c+on.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=XV(d,h,u,f,a,c),g=Ew(o);g.bx+=p*on.prise,g.by+=m*on.prise,g.bs+=J((p*-f+m*u)*on.prise*on.tour*.02,-.08,.08)}if(a<c){const p=Math.min(on.sortieMax,c-a);if(r!==null){const m=Ew(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const lf=e=>{const t=J(e,0,1);return t*t*(3-2*t)},Fy=e=>1-(1-J(e,0,1))**3;function ZV(e,t){const n=J(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const J9=2.5*fn.depassement;function eJ(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(fn.etalement*J(o,0,1))}function tJ(e){const t=fn.elan*fn.trajet/(3+J9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function nJ(e,t,n){const o=e.arc;if(!o)return;const r=J(t/fn.trajet,0,1),s=ZV(r,J9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Fy(r);const u=o.r0+(e.spin??.08)*fn.trajet*.6*Fy(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*lf((r-.6)/.4)}function W9(e){return 1-lf(e/fn.trajet)}function $y(e){const t=(e+3)/fn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:fn.tache*Fy(t),pigment:fn.pigment*.32*(1-lf(t*.9-.1)),eclat:1-lf(t*1.5)}}const H9=e=>e+fn.diffusion;function oJ(e,t){const n=fn.diffusion*.35;return lf((e-(t-n))/n)}function rJ(e){const t=e/fn.bondPas;return t<=0||t>=1?1:1+fn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Pn=[],ua=null,m0=null;function sJ(){const e=new URLSearchParams(location.search).get("defi");return xl.find(t=>t===e)??null}function Pse(e){m0=e}function Y9(){Pn=[],ua=null,m0=sJ()}function iJ(){Ii("sac"),Pn=Ht(xl);const e=Pn[Pn.length-1];if(Pn.length>1&&e===ua){const t=$e()*(Pn.length-1)|0;Pn[Pn.length-1]=Pn[t],Pn[t]=e}}function aJ(){return Pn.length||iJ(),m0?(ua=m0,m0=null,Pn=Pn.filter(e=>e!==ua),ua):(ua=Pn.pop(),ua)}const _y={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let fo=null,Fn=null,Yn=null,Jn=null,Uo=null,en=null;const X9=1.2,K9=1.4;let R1=2.4,Iy=0,Z9=0,qy=!1,eS={x:0,y:0};function cJ(){Fn=null}function lJ(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function gh(e,t){return`${n8} ${e}px ${t}`}function Uy(e){try{e.letterSpacing=o8}catch{}}function uJ(e,t,n,o){try{const r=lJ(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,BD));Uy(i),i.font=gh(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*FD);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=gh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Uy(i),i.font=gh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let w=1;w<f;w+=y)h[(x*f+w)*4+3]>120&&b.push([w-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function tS(){return qh[Math.random()*qh.length|0]}function fJ(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,eS={x:e.x,y:e.y},l.shards=[])}function dJ(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of _f(o,e))t.push([r,a,c,o.w??ge]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ge]),t.push([r,s+i/2,s+a,o.w??ge])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:tS()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function hJ(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:J(m,c,n-c),y:J(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??tS()})}}function pJ(){if(!fo)return;const e=J(l.shards.length,170,460),t=uJ(l.injName,fo.w,fo.h,e);if(!t||!t.points.length){l.shards=[];return}R1=Math.max(1.6,t.step*.68),Fn={cx:fo.cx,cy:fo.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{Yn=document.createElement("canvas"),Yn.width=Math.round(t.pw*X9*n),Yn.height=Math.round(t.ph*K9*n),Jn=Yn.getContext("2d"),Uo=document.createElement("canvas"),Uo.width=Yn.width,Uo.height=Yn.height,en=Uo.getContext("2d")}catch{Yn=null,Jn=null,Uo=null,en=null}hJ(l.shards,t.points.length,l.width,l.height,eS);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=fo.cx+m[0],p.ty=fo.cy+m[1],p.keep=!0,p.cf=p.col??H,p.depart=eJ(m[0],c,Math.random()),p.pose=p.depart+fn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-fo.cy,d.x-fo.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}Iy=u.reduce((f,d)=>Math.max(f,d.pose??0),0),qy=iS(),Z9=H9(Iy)+(qy?0:fn.bondPas)}const q2=new Map;function Sw(e,t){const n=`${e}${t?"+":""}`;if(q2.has(n))return q2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return q2.set(n,o),o}function nS(e,t,n,o){Uy(e),e.font=gh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=H,e.fillText(t.txt,n,o)}function mJ(e){if(Fn){if(l.injPhase==="mot"){gJ(e,Fn);return}l.injPhase==="tirage"&&(e.save(),nS(e,Fn,Fn.cx,Fn.cy),e.restore())}}function gJ(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=$y(n-h.pose);if(p.pigment<=.005)continue;const m=Sw(h.cf??H,!1);if(!m)continue;const g=R1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=Sw("#000000",!0);if(!en||!Uo||!Jn||!Yn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*X9,i=t.ph*K9,a=t.cx-s/2,c=t.cy-i/2,u=H9(Iy);Jn.setTransform(1,0,0,1,0,0),Jn.clearRect(0,0,Yn.width,Yn.height),Jn.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=R1*$y(n-h.pose).rayon;p<=0||Jn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=oJ(n,u);f>0&&(Jn.globalAlpha=f,Jn.fillStyle="#000",Jn.fillRect(0,0,s,i),Jn.globalAlpha=1),en.setTransform(1,0,0,1,0,0),en.globalCompositeOperation="source-over",en.clearRect(0,0,Uo.width,Uo.height),en.setTransform(r,0,0,r,0,0);const d=qy?1:rJ(n-u);en.translate(s/2,i/2),en.scale(d,d),nS(en,t,0,0),en.globalCompositeOperation="destination-in",en.setTransform(1,0,0,1,0,0),en.drawImage(Yn,0,0),en.globalCompositeOperation="source-over",e.drawImage(Uo,a,c,s,i)}function oS(){D("tiScoreSlot")?.classList.remove("on"),P9(),l.tapArm=!1}function yJ(){D("tawInject")?.classList.add("on")}function bJ(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function xJ(){oS();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}fo={cx:r,cy:s,w:n,h:o}}let Ra=0,hl=0,uf=!1;const vJ=Ih.attente;function rS(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function MJ(e,t,n){return Math.floor(rS(e,t)*G0(n))}function sS(){Ra&&clearTimeout(Ra),hl&&clearTimeout(hl),Ra=0,hl=0}function iS(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function aS(){Ra&&clearTimeout(Ra),Ra=0,!(uf||!l.injecting)&&(uf=!0,D("tiScoreSlot")?.classList.add("on"),Gi.onStake(Math.floor(l.souffle),Math.max(1,l.mult),G0(Kz())))}function wJ(e){uf&&dt.setMult(G0(e))}function AJ(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(Yz(wJ),sS(),uf=!1,l.tapArm=!0,Ra=setTimeout(aS,vJ))}function Pw(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function kJ(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=J((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function Tw(e){const t=JV();t&&KV(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?W9(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function CJ(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/DD);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=TD&&(l.relic=null,dJ(),WV(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)Pw(n,.994,e,t),I2(n);if(Tw(null),l.injT>=RD){xJ();const n=aJ();l.chosenKey=n,l.injName=_y[n].toUpperCase(),pJ(),oS(),yJ(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){kJ(o,n),I2(o);continue}const r=o.depart??0;if(n<r){Pw(o,.95,e,t),I2(o);continue}o.arc||tJ(o),nJ(o,n-r,R1),YV(o,W9(n-r)),o.a=$y(n-(o.pose??0)).eclat}Tw(n),n>=Z9&&(l.shards=[],Yn=null,Jn=null,Uo=null,en=null,fo=null,AJ())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<e8),l.injPhase!=="tirage"}function LJ(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=Xz();aS(),l.mise=MJ(l.souffle,l.mult,e);const t=dt.valider(l.mise),n=l.chosenKey,o=()=>{if(hl=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){hl=setTimeout(o,400);return}Gi.onLaunch(n,e)}},r=iS()?0:ct.lancer+(t?x9:0);return r>0?hl=setTimeout(o,r):o(),!0}function cS(){sS(),P9(),uf=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,fo=null,Fn=null,Yn=null,Jn=null,Uo=null,en=null}function EJ(){const e=D("tawCanvas");if(!Fn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Fn.txt,fs:Fn.fs,fam:Fn.fam,weight:n8,track:o8,x:t.left+Fn.cx,y:t.top+Fn.cy}}catch{return null}}const Xe={active:!1,dx:0,dy:0,cote:0},ff=Math.PI/180;function lS(e,t){const n=e*ff,o=t*ff;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function uS(e,t){const n=t*ff,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function fS(e){return{pitch:Math.atan2(e.y,e.z)/ff,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/ff}}function Oy(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Qy(e){const t=(Math.abs(e)-pa.mort)/pa.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),pa.courbe)}function SJ(e,t){let n=Qy(Oy(e.roll,t.roll)),o=Qy(Oy(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function dS(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function hS(){return(Math.round(dS())%360+360)%360}const Fl=new Map;let Dw=null,fa=[],Rw=0;function pS(){Fl.clear(),fa=[],Xe.dx=0,Xe.dy=0,Xe.cote=0}function PJ(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function yh(e){D("taw")?.classList.toggle("prise",e)}function TJ(e,t,n=performance.now()){if(e===null||t===null)return;const o=hS(),r=fS(uS(lS(e,t),o));o!==Dw&&(Dw=o,fa=[],Xe.dx=0,Xe.dy=0,Xe.cote=0,yh(!1));let s=Fl.get(o);if(!s){if(fa.length||(Rw=n,yh(!0)),fa.push(r),n-Rw<pa.prise){Bw();return}s=PJ(fa),Fl.set(o,s),fa=[],yh(!1)}const i=SJ(r,s);Xe.dx+=(i.dx-Xe.dx)*pa.lissage,Xe.dy+=(i.dy-Xe.dy)*pa.lissage,Xe.cote+=(Qy(Oy(r.roll,s.roll))-Xe.cote)*pa.lissage,Math.abs(Xe.dx)<.02&&(Xe.dx=0),Math.abs(Xe.dy)<.02&&(Xe.dy=0),Math.abs(Xe.cote)<.02&&(Xe.cote=0),Bw()}function Bw(){Xe.active||(Xe.active=!0,D("taw")?.classList.add("tilt"))}let Fw=!1,$w=!1,Xi=null;const B1=new Set;function _w(){$w||($w=!0,window.addEventListener("deviceorientation",DJ))}function DJ(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(B1.size){const n=fS(uS(lS(e.beta,e.gamma),dS()));for(const o of B1)o(n,t)}TJ(e.beta,e.gamma,t)}function F1(){if(Xi)return Xi;if(typeof matchMedia!="function"||!matchMedia($f).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(_w(),Xi=Promise.resolve(!0),Xi):(Xi=t.call(e).then(n=>(n==="granted"&&_w(),n==="granted")).catch(()=>(Xi=null,!1)),Xi)}function mS(e){return B1.add(e),()=>B1.delete(e)}function RJ(e){Fl.clear(),Fl.set(hS(),{...e}),fa=[],yh(!1)}function gS(){return Fl.size>0}function BJ(){if(Fw||(Fw=!0,!matchMedia($f).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){F1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||F1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Dn={u:!1,d:!1,l:!1,r:!1},Rn={active:!1,dx:0,dy:0};function FJ(){let e=0,t=0,n=0;const o=Dn.l||Dn.r||Dn.u||Dn.d;return Rn.active?(e=Rn.dx,t=Rn.dy,n=e):o||!Xe.active?(Dn.l&&(e-=1),Dn.r&&(e+=1),Dn.u&&(t-=1),Dn.d&&(t+=1),n=e):(e=Xe.dx,t=Xe.dy,n=Xe.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function wm(){Dn.u=!1,Dn.d=!1,Dn.l=!1,Dn.r=!1,Rn.active=!1,Rn.dx=0,Rn.dy=0}function Iw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let qw=!1;function $J(e){qw||(qw=!0,ir(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return OE(),t.preventDefault(),!0;const n=Iw(t);return n?(Dn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=Iw(t);n&&(Dn[n]=!1)}),ex(wm),BJ(),IJ(),_J(e),qJ(e))}function _J(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function IJ(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(Rn.dx=0,Rn.dy=0):(Rn.dx=u/d,Rn.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}Rn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,Rn.active=!1,Rn.dx=0,Rn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function qJ(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():OE()})}function Lc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:Cx()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(hz(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,jf(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:Lp})),l.lives<=0?(Gi.onDeath(),!0):!1)}function UJ(){const e=Math.floor(l.souffle);l.souffle=0,Iu(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:Lp}),l.mult>1&&(l.mult=1,jf(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,Gi.onDeath()}function OJ(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*qR(I0())*B8(l.width)*r_(),l.targetGap=J(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function QJ(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*kl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function NJ(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*kl(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<sn+s?(a=2*(sn+s)-a,r<0&&(r=-r)):a>t-sn-s&&(a=2*(t-sn-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||fs(u)||Pr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??ge;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=J(i,d[0],d[2]),p=J(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const w=Math.sqrt(y);b=m/w,M=g/w;const A=s-w;i+=b*A,a+=M*A}else{const w=i-d[0],A=d[2]-i,k=a-d[1],L=d[3]-a,E=Math.min(w,A,k,L);E===w?(b=-1,M=0,i=d[0]-s):E===A?(b=1,M=0,i=d[2]+s):E===k?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&yk(e)}const Is={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function GJ(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*Is.ecart+0,y:l.birdY+t*Is.ecart+o,vx:e*Is.elan,vy:t*Is.elan,life:Is.vie,maxLife:Is.vie,r0:2,a:.26,glycine:n})}function Uw(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=FJ();hq(e,t,n);const r=!l.apercu&&!l.dlLock&&(!ma()||$g())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,w=t/n,A=ai*(l.injecting?.45:1)*Math.min(1,n),k=x<0?_R(l.currentSpeed*l.slowMul):1,L=l.birdX,E=l.birdY;l.birdX=J(l.birdX+x*A*k,Te,l.width-Te),l.birdY=J(l.birdY+w*A,sn+Te,l.height-sn-Te),s=(l.birdX-L)/(ai*k),i=(l.birdY-E)/ai}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=jR(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=VR();r&&l.smokeTimer%Is.tous===0&&s<-.35&&GJ(1,0,c),QG(),qG();for(const x of l.smoke)x.vx===void 0?x.x-=De.derive:(x.x+=x.vx-(x.derive??Is.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;l.smoke=l.smoke.filter(x=>x.life>0),_G(r,i,c),Aj(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/rx),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!wl("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/UD)),!l.injecting&&!l.dlLock&&!wl("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/OD)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?o0.relique:l.slowActive?o0.ralenti:1;if(l.frein=QR(l.frein,u),l.slowMul=l.frein*l.bouVit,OJ(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting&&(d_(),h_(UJ)||(YG(),rN(),yN(o))))return!1;Vp(),hC();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const x=J((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(bD-1)*x*l.tn.fade}const d=f*l.bouVit*FR(l.width,l.height)*(l.apercu?ED:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),g_();const h=l.progress+$R(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*LD),g=!l.injecting&&!px(l),y=g||!l.injecting&&l.gcPhase==="montee"&&!o1();g&&!Gh(l)&&sC.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=PD&&(VG(),l.relicTimer=Z6)),y&&l.mult<lg&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(JG(),l.braiseTimer=AD)),l.spawnTimer<=0&&(!l.injecting&&MF()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!KG()&&!ma()&&!qQ()&&(l.svPhase==="salve"?rj():kF()),l.spawnTimer=l.svPhase==="salve"?ZG(m):m));for(const x of l.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)QJ(x);else if(x.bouncy)NJ(x);else if(x.libre){const w=(x.plaqT??0)>0?l.tnScroll:kl(x.x);x.x+=((x.vx0??0)-l.currentSpeed*w)*l.slowMul,x.y=(x.y??0)+(x.vy0??0)*l.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*l.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*l.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*l.slowMul)}else{let w=-l.currentSpeed*(x.t==="couloir"?l.tnScroll:kl(x.x)),A=0;x.vx0&&(w+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(A=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=w*l.slowMul,x.y=(x.y??0)+A*l.slowMul}if(hF(),m_(),p_(),pj(),o1()&&XQ(),l.obs=l.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<l.width+80),!l.injecting&&!ma()){for(const x of l.obs)if(!(x.dead||x.inerte||fs(x)||Pr(x))){if(x.t==="gate"){if(dr(x,()=>jv(x))&&Lc())return!1;const w=x.cy??0,A=x.gap??0,k=x.w??ge;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+k/2<=l.birdX)if(x.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>w-A/2&&l.birdY<w+A/2){const L=A<=80?40:A<=120?15:5;l.progress+=L,l.souffle+=L,x.flash=16,l.floats.push({x:x.x+k/2,y:w,t:`+${L}`,life:42,col:vl}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:x.x+k/2,y:w-22,t:"+50",life:60,col:vl}),ez()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(dr(x,()=>jG(x))&&Lc())return!1}else if(x.t==="couloir"){if(dr(x,()=>zv(x))&&Lc())return!1;!x.passe&&x.x+(x.w??ge)<=l.birdX&&(x.passe=!0,l.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,dr(x,()=>nw(x,7))&&Lc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const w=[4,3,4];yg(x).map((k,L)=>[(w[L]??4)*Math.cos(k),(w[L]??4)*Math.sin(k)]).forEach((k,L)=>{x.nested&&L===1?l.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:a5(x.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,...Vh("bomb")}):l.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,dr(x,()=>zG(x,8))&&Lc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const w=[8.5,6,8.5];yg(x).map((k,L)=>[(w[L]??8.5)*Math.cos(k),(w[L]??8.5)*Math.sin(k)]).forEach((k,L)=>{if(x.nested&&L===1){l.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:a5(x.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97,...Vh("bombsq")});return}l.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),dr(x,()=>nw(x,(x.s??0)*.5))){x.dead=!0;const w=l.lives<(x.rare?gx:yo);w&&l.lives++,l.apercu||(l.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},w&&P_())}}else if(WG(x))HG(x);else if(dr(x,()=>IE(x))&&Lc())return!1}}for(const x of l.floats)x.y-=.6,x.life--;l.floats=l.floats.filter(x=>x.life>0),mz(),eF(),l.cueillette&&++l.cueillette.age>=fz&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!ma()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:b}=l;if(b&&!l.injecting)if(b.x-=l.currentSpeed*l.slowMul*l.tnScroll,b.bob+=.11,b.rot+=.03,b.x<-30)l.braise=null;else if(Lg(b))b.trem=(b.trem??0)+1,b.rot+=wr.vrille*b.trem/Math.max(1,wr.tremble),b.trem>=wr.tremble&&nC();else if(OQ(b))Gf();else{const x=l.birdX-b.x,w=l.birdY-b.y,A=Tt+b.s*.7;x*x+w*w<A*A&&(l.braise=null,l.mult=Math.min(lg,l.mult+1),jf(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:Ua}))}else b&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(Lg(M))M.trem=(M.trem??0)+1,M.trem>=Fr.tremble&&oC();else{const x=l.birdX-M.x,w=l.birdY-M.y,A=Tt+M.s*.7;x*x+w*w<A*A&&l.dlPhase==="none"&&!uc()&&!Gh(l)&&Gi.onRelicCaptured()}return EF(),__(),Tj(),nz(),$j(),zj(ie()),Hj(ie()),K_(),BI(),CJ()}let Ow=null,da=null,Qw=!1;function Nw(e,t){t!==Qw&&(Qw=t,e?.classList.toggle("plie",t))}function jJ(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==Ow&&(Ow=e,da=e.getContext("2d")),!da)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return da.setTransform(s,0,0,s,0,0),da.clearRect(0,0,o.width,o.height),da.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function qs(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function nM(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function Gw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function Ny(e,t,n,o){if(o<=n||e.length<2)return[];const r=[Gw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(Gw(e,t,o)),r}function hr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function zJ(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=nM(e);return Ny(e,r,0,r[r.length-1]*t)}function jw(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function zw(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:hr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function VJ(e,t,n,o,r,s,i){const a=Math.min(o+Je,t.boite.x1+r),c=Hf(e),u=[];for(let k=s;k<a;k+=3)u.push(k);for(const k of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])k+r>s&&k+r<a&&u.push(k+r);u.push(a),u.sort((k,L)=>k-L);const f=e.xBouche+r,d=J(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const k of u){const L=k-r;if(k>=f||L>=e.xBouche){y=m.length,b=g.length,m.push(...zw(h,r,d),...jw(h,r,a).slice(1)),g.push(...zw(p,r,d),...jw(p,r,a).slice(1));break}k>f-d||(m.push([k,Jf(e,n,L)]),g.push([k,Wf(e,n,L)]))}const M=e.xPente-c+r,x=k=>k>=Xp?k:0,w=x(J(M-s,0,i)),A=x(J(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:w,rD:A,nH:y<0?m.length:y,nB:b<0?g.length:b}}function JJ(e,t,n,o,r,s,i){const a=u=>EC(t,u[0]-r,u[1]),c=t.grille?void 0:u=>JI(t,u[0]-r,u[1]);return $I(WJ(VJ(e,t,n,o,r,s,i)),Xp,!0,void 0,a,c)}function WJ(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...hr(i,[0,-1],[1,0],o),...s(t,e.nH),...hr(a,[1,0],[0,1],r),...hr(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...hr(c,[-1,0],[0,-1],o),hr(i,[0,-1],[1,0],o)[0]]}function HJ(e,t,n){const o=-Je,r=e+Je,s=-Je,i=t+Je,a=Math.max(0,n-Je),c=[[o,t/2],...hr([o,s],[0,-1],[1,0],a),...hr([r,s],[1,0],[0,1],a),[r,t/2]],u=nM(c),f=u[u.length-1];return c.push(...hr([r,i],[0,1],[-1,0],a),...hr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Je-a+Math.PI*a/2}}function YJ(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=HJ(t,n,o),c=nM(s),u=c[c.length-1],f=(1-r)*a,d=[Ny(s,c,f,i-f),Ny(s,c,i+f,u-f)];for(const h of d)qs(e,h)}function XJ(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),Nw(t,!1);return}e.style.display="block";const r=jJ(e,t);if(!r||!da)return;Nw(t,!0);const s=da,{width:i,height:a}=l;s.strokeStyle=H,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=Yf(),h=o.ploie,p=Math.max(0,r.rayon-Je);if(c==="arrivee"){const m=ie(),g=Math.min(l.dlXG,n.xBouche+l.dlS);qs(s,JJ(n,o,a,i,l.dlS,g,p));const y=m?1:Xf(n);for(const b of o.murs){const M=BC(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,qs(s,zJ(b.base,m?1:M).map(([x,w])=>[x+l.dlS,w])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of d1(o,d,f))qs(s,m);for(const m of o.murs)qs(s,Wa(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)qs(s,kC(g));const m=ne.sortie;Vw(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...d1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Wa(g.base,g.graine,d,f,h,10),g.graine])];if(u-ne.effondre<KJ)for(const[g,y]of m)qs(s,yS(g,y));l.lives>0&&u>=mr.recadre&&Vw(s,i,a,r.rayon,(u-mr.recadre)/(mr.recadreFin-mr.recadre));return}}const KJ=120;function Vw(e,t,n,o,r){const s=nr(r/.45),i=nr((r-.4)/.45),a=Math.max(0,o-Je);if(i<=0&&s>0){const c=(t/2+Je-a)*s;for(const u of[-Je,n+Je])qs(e,[[t/2-c,u],[t/2+c,u]])}i>0&&YJ(e,t,n,o,i)}function yS(e,t){const n=Math.max(0,l.dlT-ne.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function ZJ(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){nW(e,t);return}let[o,r]=Ja(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=ie()||!m?1:J(Xf(m)*1.5,0,1)}else n==="porte"?i=nr((l.dlT/ne.porte-.35)/.65):n==="effondre"&&([o,r]=yS([[o,r]],.5)[0]);if(s<=.01)return;const a=Ea(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?H:Ne,p=h===H?Ne:H;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ne,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=H,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const eW=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function tW(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=At,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function nW(e,t){const n=l.dlT,o=ne.sortie,r=ie(),s=DC(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*nr(n/30):.7;tW(e,s.x,s.y,s.r,s.tourne,f,H,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...oW(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Ea(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=J(i.k,0,1),e.fillStyle=H,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Ea(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=Ea(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=At;for(const d of eW){const h=f+2+d.v*(1-(1-J(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=At,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function oW(e){const[t,n]=Ja(e,e.sortie);return{x:t,y:n}}const rW=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function sW(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=H,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=H,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=At;const i=a=>r[a];for(const[a,c,u]of rW){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Gy=mr,jy=Hs,En=(e,t)=>e[t];function iW(e,t){return ci.large*(1-t*(1-J((1-e)/.2,.35,1)))}const Ud=new Float32Array(To),Od=new Float32Array(To);function aW(e,t,n){const o=t.t;if(o>=jy.retraitFin)return;const r=En(t.qx,0),s=En(t.qy,0),i=En(t.qx,To-1),a=En(t.qy,To-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<Gy.accroche?1:vt((o-jy.lache)/8);for(let p=0;p<To;p++){const m=p/(To-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Ud[p]=En(t.qx,p)+u*g,Od[p]=En(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(To-1,p+1),b=En(Ud,y)-En(Ud,g),M=En(Od,y)-En(Od,g),x=Math.hypot(b,M)||1,w=m*iW(p/(To-1),d)/2;return[En(Ud,p)-M/x*w,En(Od,p)+b/x*w]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<To;p++)e.lineTo(...h(p,1));for(let p=To-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function cW(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function bS(e,t,n,o){if(t.t<Gy.accroche||t.t>=jy.mue+Gy.efface)return;e.save(),e.globalAlpha*=1-QB(t.t);const r=En(t.qx,0)-t.vuX,s=En(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])cW(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,ci.large,o);e.restore()}function lW(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,aW(e,t,n),bS(e,t,!1,n),e.restore())}function uW(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,bS(e,t,!0,n),e.restore())}const Jw=Math.PI*2;function Ww(e,t,n,o,r,s,i,a=1,c=1,u=1){const f=t.pts[n],d=t.sols[n],h=kL(t,n,i),p=Math.max(2,Math.round(f.length*s)),m=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",s>=1&&c>.002){e.strokeStyle=H,e.beginPath(),f.forEach((w,A)=>{const[k,L]=h(w,d);A?e.lineTo(k,L):e.moveTo(k,L)}),e.globalAlpha=m*.2*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<f.length;w+=4){const A=f[w];if(A.z-d<.4)continue;const[k,L]=h(A,d),[E,T]=h(A,A.z);e.moveTo(k,L),e.lineTo(E,T)}e.globalAlpha=m*.3*c,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<p;w++){const[A,k]=h(f[w],f[w].z);w?e.lineTo(A,k):e.moveTo(A,k)}e.globalAlpha=m*.14*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=m*a,e.lineWidth=r*u,e.stroke();const[g,y]=h(f[0],f[0].z);e.globalAlpha=m*c,e.beginPath(),e.arc(g,y,r*1.6,0,Jw),e.fillStyle=Ne,e.fill(),e.lineWidth=1.3,e.stroke();const b=f[p-1],[M,x]=h(b,b.z);e.globalAlpha=m*a,e.beginPath(),e.arc(M,x,r*1.2,0,Jw),e.fillStyle=o,e.fill(),e.globalAlpha=m}function fW(e,t,n){const o=e.pts[t],r=o[o.length-1];return kL(e,t,n)(r,r.z)}function zy(e,t,n,o,r=!1,s=null){if(o<=0)return;const i=t.grand>=0?[t.grand]:t.pts.map((c,u)=>u),a=e.globalAlpha;for(const c of i){const u=wv(t,c,n),f=IO(t,c),d=s?s(c,u):0;if(d>=1)continue;const h=d>0?Math.pow(1-d,1.6):1,p=d>0?(1-d)*(1-d):1,m=d>0?1+(be.page.bavure-1)*d:1;e.save(),e.beginPath(),e.rect(u.boite.x,u.boite.y,u.boite.w,u.boite.h),e.clip(),e.globalAlpha=a*o*f.alpha,Ww(e,t,c,f.faux?Lp:H,f.tenu?2.4:2,1,u,h,p,m),t.verdict>=0&&c===t.iVrai&&(e.globalAlpha=a*o,Ww(e,t,c,r8,3,_O(t,r),u,h,p,m)),e.restore()}e.globalAlpha=a}const dW=8,hW=350,pW=.0015,mW=16,Hw="Quel tunnel as-tu parcouru ?",Yw="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",gW="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",yW="Juste, c’était celui-là.",bW="Non : c’était celui en vert.";function Ds(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function xW(e){const t=Ds("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Ds("div","tc-tete"),o=Ds("button","btn btn-retour tc-retour","Retour");o.type="button";const r=Ds("div","tc-textes"),s=Ds("p","tc-question",Hw),i=Ds("p","tc-aide",Yw);r.append(s,i);const a=Ds("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const c=[];for(let p=0;p<6;p++){const m=Ds("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),c.push(m),t.append(m)}e.append(t);let u=null;c.forEach((p,m)=>p.addEventListener("click",()=>{u&&Av(u,m)})),a.addEventListener("click",()=>{u&&LL(u)}),o.addEventListener("click",()=>{u&&u.grand>=0&&EL(u,u.grand)});const f=new WeakMap,d=(p,m,g)=>{f.get(p)!==m&&(f.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,b=""){u=p,d(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),d(n,String(y),()=>h(n,y));const M=p.verdict>=0,x=im(p);d(s,M?String(x):"question",()=>{s.textContent=M?x?yW:bW:Hw,s.classList.toggle("juste",M&&x),s.classList.toggle("faux",M&&!x)});const w=M?b:p.grand>=0?gW:Yw;d(i,w,()=>{i.textContent=w});const A=!M&&p.grand>=0;d(o,String(A),()=>h(o,A));const k=CL(p);d(a,`${M},${k}`,()=>{h(a,!M),a.disabled=!k}),c.forEach((L,E)=>{const P=E<p.pts.length&&(p.grand<0||p.grand===E)?wv(p,E,m):null,S=P?P.cx-m.x-mW/2:0,I=P?P.caseY-m.y:0,$=p.coche===E,B=M&&E===p.choisi&&!x,F=M&&E!==p.choisi;d(L,`${!!P},${S},${I},${$},${M},${B},${F}`,()=>{h(L,!!P),P&&(L.style.transform=`translate(${S}px, ${I}px)`),L.setAttribute("aria-checked",String($)),L.disabled=M,L.classList.toggle("faux",B),L.classList.toggle("pale",F)})})},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,se(t),t.remove()}}}function vW(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},c=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},u=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:c(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[b,M]=a(p),x=E4(m,g,b,M),w=x>=0&&PO(m,g,b,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:x,surCase:w},x>=0&&S4(m,x)},f=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){RO(m,r.i,r.z0*c()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>dW&&(s.glisse=!0),s.glisse&&(TO(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},d=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){Av(g,m.i);return}const b=performance.now();i&&b-i.t<hW&&i.i===m.i?(EL(g,m.i),i=null):i={t:b,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[b,M]=a(p),x=E4(m,g,b,M);x<0||(S4(m,x),DO(m,x,Math.exp(-p.deltaY*pW)))};return e.addEventListener("pointerdown",u),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("wheel",h)}}const xS=.05;function $1(e,t,n=0,o=0,r=1){e.beginPath();for(const s of Lv){if(s.h<=t)continue;const i=s.s/2+xS;e.rect(n+(s.x-i)*r,o+(s.y-i)*r,2*i*r,2*i*r)}e.clip()}function oM(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}function vS(e,t,n,o,r=xS){e.beginPath();for(let s=0;s<2;s++){const[i,a]=n[s];for(const c of qL[s])c.h<=t||e.rect(i+(c.u-Ks/2)*o-r,a+(c.v-Ks/2)*o-r,Ks*o+2*r,Ks*o+2*r)}e.clip()}function MW(e,t,n,o,r){if(t.echelle<=.01)return;const s=am(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>hi){e.beginPath();for(const c of qL[n])c.h<=r||e.rect(t.x+(c.u-Ks/2)*s-.1,t.y+(c.v-Ks/2)*s-.1,Ks*s+.2,Ks*s+.2);e.clip()}e.fillStyle=Ne,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=H,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=H,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function MS(e,t,n,o,r,s,i,a=!1){const c=cQ(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=H,e.fill(),e.globalAlpha*=Ve.lisereA,e.lineWidth=Ve.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let bh=null;function wW(e,t,n){const o=`${e.x}|${e.y}|${n}`;return bh?.cle!==o&&(bh={cle:o,ch:uQ(e,t)}),bh.ch}dm(()=>{bh=null});let Oo=null,Vy=null,g0=null;const Ka=(e,t)=>({x:0,y:0,w:e,h:t});function wS(){const e={rogne:nm(),rayonMax:1/0,zephyr:!0,lueur:1};return l.gcT<oQ&&!ie()?{...e,balle:AW}:e}function AW(e,t,n,o,r){const s=l.gcT,i=o/hs;MS(e,s,t,n,i,l.height,Ne);const a=H0(s);if(!(a>=W0)){if(a<=hi){r();return}e.save(),$1(e,a,t,n,i),r(),e.restore()}}let Sn=null;function kW(){const e=D("cassureFond"),t=W.largeur,n=W.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!Sn||Sn.canvas!==e){const s=e.getContext("2d");if(!s)return null;Sn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(Sn.l!==t||Sn.h!==n||Sn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),Sn.l=t,Sn.h=n,Sn.dpr=o);const{ctx:r}=Sn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function AS(){Sn&&(Sn.canvas.width=0,Sn.canvas.height=0,Sn=null)}function CW(e,t){const n=l.gcTube,o=l.gcPhase,r=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&tm(n)<1;if(!n||!r){AS();return}const s=kW();if(s){if(o==="effondrement"||o==="entree"){const i=Math.max(co,l.gcT-Hg),a=bv({gcPhase:o,gcT:i});if(a){const c=zi(i);s.translate(c.x,c.y),s.rotate(a),s.translate(-c.x,-c.y)}s.translate(W.origine.x,W.origine.y),EW(s,e,t,a!==0);return}s.translate(W.origine.x,W.origine.y),Wg(s,n,Ka(e,t),wS()),LW(s,()=>nU(s,n,nm()))}}dm(AS);function LW(e,t){const n=e.globalCompositeOperation;e.globalCompositeOperation="source-atop",t(),e.globalCompositeOperation=n}function EW(e,t,n,o=!1){const r=l.gcTube;if(!r||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const s=l.gcT,i=Ka(t,n),a=e.globalAlpha;if(ie()){const U=$r(s).entree;if(U<=0)return;e.globalAlpha=a*U,Wg(e,r,i,wS()),e.globalAlpha=a;return}const c=kk(s);if(c<SW)return;const u=Pi(s,!1),f=Pi(Math.max(co,s-Hg),!1);if(!(u.r>.5)||!(f.r>.5))return;const d=su(i),h=rL(),p=u.r/h,m=Op().aspire,g=m?Eg(s):null,y=m?Eg(Math.max(co,s-Hg)):null,b=f.r*Sk(y),M=nm(),x=o?{x:-1e9,y:-1e9,w:2e9,h:2e9}:M,w=Math.max(x.x,f.x-b),A=Math.max(x.y,f.y-b),k=Math.min(x.x+x.w,f.x+b),L=Math.min(x.y+x.h,f.y+b);if(!(k>w)||!(L>A))return;const E=(U,O)=>[d.cx+(U-u.x)/p,d.cy+(O-u.y)/p],[T,P]=E(w,A),[S,I]=E(k,L);e.save(),e.globalAlpha=a*c,e.translate(u.x,u.y),e.scale(p,p),e.translate(-d.cx,-d.cy),Wg(e,r,i,{rogne:{x:T,y:P,w:S-T,h:I-P},rayonMax:b/p*(1+PW),zephyr:!1,lueur:bL(s),...g?{tord:{cx:d.cx,cy:d.cy,k:g.tourbillon/(h*h)}}:{}}),e.restore();const $=M.x-f.x,B=M.x+M.w-f.x,F=M.y-f.y,R=M.y+M.h-f.y,q=f.r*(y?1-y.onde:1);Math.max(Math.hypot($,F),Math.hypot(B,F),Math.hypot($,R),Math.hypot(B,R))<=q||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(w,A,k-w,L-A),sl(e,f.x,f.y,f.r,y,!0),e.fill(),e.restore())}const SW=.01,PW=.05;function TW(e){const t=D("lavisFond")?.clientHeight||l.height;return t1(e,t).y-W.origine.y}function DW(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=As();if(ie()){zy(e,o,Ka(t,n),Fg(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=W.origine.y;zy(e,o,Ka(t,n),1,!1,(c,u)=>H$(r,a+u.caseY,i,o.verdict>=0&&c===o.iVrai))}function RW(e,t){const n=l.gcChoix;if(!n)return null;const o=wv(n,n.iVrai,Ka(e,t)),[r,s]=fW(n,n.iVrai,o);return{x:r,y:s}}let ea={masque:"",stick:"",bandeau:""};function BW(e,t,n){if(l.gcPhase!=="retour")return;const o=As(),r=ie(),s=l.gcChoix,i=D("tawCanvas");if(Oo&&s&&i){const u=TW(o),f=be.page.masque,d=r?Fg(o)<=0:u-f>=n;Oo.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},d?0:r?Math.round(Fg(o)*100)/100:1,!1);const h=r||d||u<=0?"":`linear-gradient(to bottom, transparent ${(u-f).toFixed(1)}px, #000 ${u.toFixed(1)}px)`;h!==ea.masque&&(ea.masque=h,Oo.racine.style.maskImage=h,Oo.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==ea.bandeau&&(ea.bandeau=a,dC((u,f)=>e_(u,f,o,r)));const c=(r?o>=Xk.main?1:0:t_(o)).toFixed(2);if(c!==ea.stick){ea.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function FW(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=Ka(t,n),s=l.gcChoix;if(!s)return!0;const i=ie(),a=LO(o,i);zy(e,s,r,a,i);const c=D("tawCanvas");return c&&$W(c).poser(s,{x:c.offsetLeft,y:c.offsetTop,w:t,h:n},a,xh()),!0}function $W(e){return Oo||(Oo=xW(e.parentElement??document.body),Vy=vW(e,()=>({ch:l.gcChoix,b:Ka(l.width,l.height),ouvert:xh()})),g0=t=>{const n=l.gcChoix;if(!(!n||!xh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")BO(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||FO(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",g0,!0),Oo.racine.addEventListener("click",t=>{xh()||(t.preventDefault(),t.stopPropagation())},!0),Oo)}function xh(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&EO(l.gcTube)}function _W(){Oo?.retirer(),Oo=null,Vy?.(),Vy=null,g0&&window.removeEventListener("keydown",g0,!0),g0=null}function IW(){_W(),ea={masque:"",stick:"",bandeau:""}}dm(IW);let v,vh=null;function So(e){return vh??e}function qW(e){v=e}let Xw=!1,Kw=!1;function UW(e,t){if(e===Xw&&t===Kw)return;Xw=e,Kw=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function _1(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function OW(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;_1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;_1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function kS(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function CS(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);kS(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function LS(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);kS(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Jy(e,t){v.fillStyle=e;for(let n=0;n<4;n++)CS(t,n);v.fillStyle=td(e,.35);for(let n=0;n<4;n++)LS(t,n)}function QW(e,t,n){v.fillStyle=e,CS(t,n),v.fillStyle=td(e,.35),LS(t,n)}function ES(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function NW(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function Wy(e,t){if(e.muet)return;const n=yg(e),o=(.3+.7*J((e.life??0)/Math.max(1,e.fuse??1),0,1))*pl;v.save(),v.globalAlpha=o,v.strokeStyle=H,v.fillStyle=H,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*NW(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;v.beginPath(),v.moveTo(c,u),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Qd(e){return e==="mote"?Oa:Ua}function GW(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Ep/2)}function SS(e,t,n,o,r,s=Sp.lavis){jL(v,e,t,n,o,r,s)}function PS(e){const{couleur:t,alpha:n}=nh(e*Fr.terniT,Rf);return{couleur:t,alpha:n,queue:td(t,ci.encre),alphaQueue:n*ci.opacite}}function jW(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=PS(e.terni);lW(v,e,t,n)}function zW(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=PS(e.terni);uW(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,SS(0,0,e.largeur,t,e.a*n),v.restore())}function Hy(e){const t=e.y??0;if(e.t==="bomb"){const o=Of(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Qf(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function VW(e){const t=e.gc,n=Dv(e),o=l.gcT,r=e.x-t.x0,s=pi(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?vl:So(At):So(H),v.beginPath();let i=!1,a=!1;for(const c of t.eclats)c.chute?a=!0:c.avale>=0&&(i=!0),!(c.cache>=0&&c.cache<=o||c.avale>=0)&&Zw(c.poly,r,s);v.fill();for(let c=i?Ba:0;c>0;c--){let u=0;for(const f of t.eclats)f.avale<0||f.chute||TS(nN(f))!==c||(u||v.beginPath(),Zw(f.poly,r,s),u++);u&&(v.globalAlpha=n*c/Ba,v.fill())}if(a){v.globalAlpha=n,v.beginPath();for(const c of t.eclats){const u=c.chute?YL(c,o):null;if(!u||!c.chute)continue;const f=c.chute.dx-c.chute.ax,d=c.chute.dy-c.chute.ay;for(let h=0;h<c.poly.length;h+=2){const p=u.x+(c.poly[h]+f)*u.k,m=u.y+(c.poly[h+1]+d)*u.k;h?v.lineTo(p,m):v.moveTo(p,m)}v.closePath()}v.fill()}v.globalAlpha=n,pl=n*ZL(e),(e.t==="bomb"||e.t==="bombsq")&&pl>0&&Wy(e,Hy(e)),pl=1,v.globalAlpha=1}const Ba=8;function TS(e){return Math.max(0,Math.min(Ba,Math.round(e*Ba)))}function Zw(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let pl=1,Nu=1;function Yy(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?vl:So(At);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ge;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Jy(bn(Qd("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:nh(e.terni,bn(Ua),wr),o=n?n.couleur:bn(Qd("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:nh(e.terni,bn(Ua),wr),o=n?n.couleur:bn(Qd("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?QW(o,s,e.branche):Jy(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:bn(Qd("mote")),alpha:1}:nh(e.terni,bn(Oa)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=Ep,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=So(At);const n=_8(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=So(H);for(const{cote:n,rect:o}of Ms(e,l.height)){const[r,s,i,a]=o,c=Ik(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=So(H),v.strokeStyle=So(H),v.lineWidth=2;const n=Of(e);v.beginPath(),v.arc(e.x,t,n,0,7),Xh(e)?v.stroke():v.fill(),Wy(e,Hy(e));return}if(e.t==="bombsq"){v.fillStyle=So(H),v.strokeStyle=So(H),v.lineWidth=2;const n=Qf(e);_1(e.x-n,t-n,n*2,n*2,3),Xh(e)?v.stroke():v.fill(),Wy(e,Hy(e));return}if(e.t==="heart"){const n=e.rare?Oa:Rf,o=e.rare&&!ie()?sz(e.battu??0):1,r=(e.s??0)*Pv*o;SS(e.x,t,r,n,1,Sp.cueilli),e.rare&&(v.globalAlpha=.75*Nu,v.strokeStyle=td(n,.35),v.lineWidth=.8,v.beginPath(),GL(v,e.x,t,r+rn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=So(H),v.strokeStyle=So(H),v.lineWidth=2,OW(e)}function JW(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function eA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*JW(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}v.closePath()}const tA=new WeakMap;function WW(e){const t=Xt()*an.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*an.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=H;const i=t*MD+Kx()*an.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(tA.get(e)??0)+1;tA.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,eA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,eA(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function nA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ne,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=H,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=H,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function DS(e,t,n=1){nA(2,-5,e,t,n),nA(2,5,e,t,n)}function HW(){v.strokeStyle=Ne,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function oA(e,t,n,o,r,s,i,a,c,u,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=H,v.lineWidth=1,v.lineJoin="round",v.fillStyle=X0(Ne,Ze.papier),_1(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=Uj(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ne,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=rM(r),v.fillStyle=H,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(f0[0]).width,M=v.measureText(f0[1]).width,x=-My(s,b,M,r)/2;for(const w of Bj(s,b,M,r))v.fillText(f0[w.i],x+w.x,.5);v.restore()}function rM(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function YW(){if(l.apercu)return;const{bulles:e}=l.peur,t=ie(),n=t?Ij(hm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=rM(Ze.corps);const o=v.measureText(f0[0]).width,r=v.measureText(f0[1]).width;if(t){const s=My(n,o,r,Ze.corps)+2*qj,i=n9(l.birdX,l.birdY,s,l.width);oA(i.x,i.y,s,i.h,Ze.corps,n,0,1,1,i.tx,i.ty)}else{const s=My(1,o,r,Ze.corps);for(const i of e){const a=_j(i,s,l.width,l.height);oA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function rA(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=rM(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ne,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=H,v.fillText(e,0,.5),v.restore()}function XW(){if(!l.apercu){if(ie()){const e=Jj(n9(l.birdX,l.birdY,0,l.width).h);e&&rA(e.texte,e.x,e.y,Ot.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=Vj(e);rA(o9(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function KW(){const e=l.cueillette;if(!e||ie())return;const t=lz(e.age);t!==null&&Yy({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Oa:Rf,o=cz(e.age);for(const r of e.rare?iz(e.age):o?[o]:[])v.strokeStyle=X0(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(l.birdX,l.birdY,r.r,0,7),v.stroke()}const Ec=[2,80,87],Mh=[40,171,186],ZW=[74,145,159],df=()=>Jp(ZW),Xy=[1,99,111],sA=[24,102,113],RS=[15,109,122],eH=[171,211,235],tH=[3,79,88],wn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,nH=18;function ln(e,t){const n=1/(ji()||1),o=Math.min(255,(Ec[0]+(Mh[0]-Ec[0])*e)*n),r=Math.min(255,(Ec[1]+(Mh[1]-Ec[1])*e)*n),s=Math.min(255,(Ec[2]+(Mh[2]-Ec[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function sM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function ni(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?rB(u,r,s):[0,0],h=e*(1+t*(.5+.5*sM(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function I1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function oi(e,t=!0){const n=e.length,o=I1(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=I1(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function iA(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=J((.5+.5*sM(u-n*1.7,t*1.4))*o,0,1),d=I1(e,a===0?i-1:a-1,a),h=I1(e,a,c),p=e[a];v.strokeStyle=ln(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let U2=null;function oH(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function rH(){if(l.bouOn){const e=l.bouPh,t=Z.r,n=Z.dur-l.bouT-(ie()?0:Z.ondeImplo),o=J(n/nH,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=Z.endWin){const x=l.bouT/Z.endWin,w=3+Math.round(x*15),A=.92-.62*(1-x)*(1-x);r*=Math.floor(l.bouT/w)%2===0?1:A,i=.18+.82*x*x,a=(1-x)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,u);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,wn(df(),0)),h.addColorStop(.66,wn(df(),(.06*r).toFixed(3))),h.addColorStop(.88,wn(Xy,(.18*r).toFixed(3))),h.addColorStop(1,wn(Xy,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=ni(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=ln(.06,.2*r),oi(y),oi(ni(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=ni(t*p,.3+a,e*.85+.6,m,g,f),M=ni(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=ln(.22,.42*r),oi(b),oi(M,!1),v.fill("evenodd"),iA(b,e*.85,m,i,r,1.1),iA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const w=x/22*6.2832+m*.8,A=.5+.5*sM(w,e*.7+x*.13),k=(.86+.04*Math.sin(e*.9+x))*t,L=k+(.1+.12*A)*t,E=.16*Math.sin(e*.6+x*1.7),T=J(A*i,0,1);v.strokeStyle=ln(T,(.1+.3*T)*r),v.lineWidth=.4+.5*A,v.beginPath(),v.moveTo(Math.cos(w)*k,Math.sin(w)*k);const P=w+E,S=(k+L)/2;v.quadraticCurveTo(Math.cos(P)*S,Math.sin(P)*S,Math.cos(w+E*.4)*L,Math.sin(w+E*.4)*L),v.stroke()}U2??=oH();for(const x of U2){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const w=x.r+.07*Math.sin(e*1.3+x.ph*2),A=J((w-.76)/.4,0,1)*i;v.fillStyle=ln(A,(.22+.55*A)*r),v.beginPath(),v.arc(Math.cos(x.a)*w*t,Math.sin(x.a)*w*t,x.s,0,7),v.fill()}v.restore()}else U2=null;hH(),mH(),gH(),bH()}function sH(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!ie()?.85+.15*Math.sin(l.bouPh*1.6):1;v.fillStyle=wn(df(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,wn(sA,0)),r.addColorStop(1,wn(sA,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const iH={bleue:Ai,rouge:eu};function aH(){if(!ie())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=X0(bn(iH[e.cote]),Number((ut.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function cH(){if(!l.bouOn||l.bouFond<.02)return null;const e=v.createRadialGradient(l.birdX,l.birdY,Z.r*.8,l.birdX,l.birdY,Z.chaleurR);return e.addColorStop(0,wn(Mh,.95)),e.addColorStop(.25,wn(df(),.8)),e.addColorStop(.6,wn(Xy,.35)),e.addColorStop(1,wn(RS,0)),e}function lH(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function uH(e){const t=Z.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ge;return Math.abs(J(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function fH(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function dH(e){const t=e.bouFis;if(!t)return;const n=J((t.t+1)/Z.fisDur,0,1),o=e.w??ge,r=fH(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Ms(e,l.height)){const[i,a,c,u]=s;v.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=J(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=ln(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function hH(){if(l.bouOnde<0||!l.bouOn||ie())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=Z.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",l.bouOnde<Z.ondeImplo){const a=l.bouOnde/Z.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(oi(ni(f,.08,s*.9,s*.3)),v.strokeStyle=ln(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,wn(eH,(.85*d).toFixed(3))),h.addColorStop(.5,wn(df(),(.45*d).toFixed(3))),h.addColorStop(1,wn(RS,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(l.bouOnde-Z.ondeImplo)/Z.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;oi(ni(u,.1,s*.9,s*.3)),v.fillStyle=ln(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=ln(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);oi(ni(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=ln(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function pH(e,t){if(e===0){ES(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function mH(){if(l.bouTroph.length){v.save();for(const e of l.bouTroph){const t=e.lache?J(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),pH(e.forme,e.s),v.globalAlpha=t,v.fillStyle=H,v.fill(),v.fillStyle=ln(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function gH(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){const t=J(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=ln(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=At):(v.globalAlpha=1,v.fillStyle=ln(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function yH(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?wn(tH,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function bH(){if(l.bouPop<0)return;const e=l.bouPop/z8,t=1-(1-e)*(1-e)*(1-e),n=Z.r+(l.bouPopR*1.05-Z.r)*t;v.save(),v.translate(l.bouPopX,l.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=ln(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),oi(ni(n,.2,l.bouPop*.2,l.bouPop*.05)),v.strokeStyle=ln(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function xH(){const{braise:e}=l;if(!e)return;v.save();const t=bn(Ua);v.fillStyle=t;for(const o of Ex(e,wr))v.globalAlpha=o.a,v.beginPath(),v.arc(o.x,o.y,o.d,0,7),v.fill();v.globalAlpha=1;const n=e.trem!==void 0&&!ie()?vk(e.trem,wr):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy),v.rotate(e.rot),Jy(t,e.s),v.restore()}function vH(){const{relic:e}=l;if(!e)return;v.save();const t=bn(Oa);if(!l.injecting){v.fillStyle=t;for(const r of Ex(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!ie()?vk(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=GW(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=Ep,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function MH(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=bn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=bn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function wH(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function AH(){if(l.shards.length){v.save();for(const e of l.shards){let t=J(e.s/6,.25,1);if(e.a!==void 0&&(t*=J(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of wH(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?nv(e.col):H,v.fill(),v.restore()}}v.restore()}}function kH(){if(l.pulses.length){v.save(),v.strokeStyle=H,v.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/e8;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(l.width/2,l.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function CH(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=J(J(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let O2=!1;function LH(){v.globalAlpha=1;for(const e of GG(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>Q8(i.glycine??0,i.life/i.maxLife*RE(i)*N8(Fp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function EH(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=mO(l.gcT);if(t<=.01)return;const n=Al(Tr(),Ci()),o=Qn.lisere.largeur;for(let r=Ba;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||fs(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?TS(Dv(a)):Ba)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&Xh(a))!==s)){for(const u of r$(a,l.height))if(!(u.length<6)){i||v.beginPath(),v.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)v.lineTo(u[f],u[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Qn.lisere.force*t*r/Ba,v.lineWidth=s?qx+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function BS(e){if(l.apercu||l.spectateur)return;if(v.globalAlpha=l.injPhase==="blink"?e?1:.2:1,v.fillStyle=H,v.strokeStyle=H,v.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){v.globalAlpha=1;return}if(SH()||TH()){v.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!O2){O2=!0,v.save(),v.translate(l.birdX,l.birdY),v.scale(t,t),v.translate(-l.birdX,-l.birdY),BS(e),v.restore(),O2=!1;return}const n=nq();if(l.dlBoule>0||n>0){qH(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const h=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/h)%2===1}const r=l.rebuildT>0?1-l.rebuildT/X6:1;if(l.rebuildT>0){v.save(),v.fillStyle=H;for(let h=0;h<11;h++){const p=h*.5712+r*.9,m=(1-r)*(30+h*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const g=2.2+h*7%5*.5;v.save(),v.translate(l.birdX+Math.cos(p)*m,l.birdY+Math.sin(p)*m),v.rotate(p+r*3),ES(0,0,g),v.fill(),v.restore()}v.restore()}v.save(),v.translate(l.birdX,l.birdY);const s=uu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),l.rebuildT>0){const h=r-1,m=.55+.45*(1+2.70158*h*h*h+1.70158*h*h);v.scale(m,m),v.globalAlpha*=Math.min(1,r*1.9)}const i=ie(),a=l.gcPhase==="montee"?FS(l.gcT,i):0,c=l.gcPhase==="montee"?iM(l.gcT,i):0;a>hi&&(v.save(),$1(v,a));const u=Kj(s.rot,i);u?(v.beginPath(),KR(s.queue).forEach((h,p)=>{const[m,g]=u(h);p?v.lineTo(m,g):v.moveTo(m,g)}),v.closePath()):$p(v,s.queue),o?v.stroke():v.fill();const f=l.gcPhase==="montee"?Zg(l.gcT):0;if(f>.004&&!o){const h=v.globalAlpha;v.globalAlpha=h*f,v.lineWidth=fv,v.strokeStyle=Al(Tr(),Ci()),v.stroke(),v.globalAlpha=h,v.strokeStyle=H,v.lineWidth=1.5}a>hi&&v.restore();const d=c>hi;if(d){v.save();const h=l.gcPhase==="montee"?N0(l.gcT):0;vS(v,c,oM(h),am(h))}if(l.stunTimer>0)v.strokeStyle=H,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{l.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const h=l.cueillette!==null&&uz(l.cueillette.age),p=l.gcPhase==="montee",m=p?N0(l.gcT):YE(i);if(h)HW();else if(m>.01){const g=p?$S(Pi(l.gcT,i),l.birdX,l.birdY,1,m):Rj(...k1(l.lookX,l.lookY),i),y=u?(b,M)=>{const[x,w]=u([b,M],Kn.yeux);return[x-b,w-M]}:void 0;If(v,Math.max(s.ouv,Math.min(1,m*3)),m*(p?1:Ze.yeux),g,y)}else{const[g,y]=k1(l.lookX,l.lookY);DS(g,y,s.ouv)}}d&&v.restore(),v.restore(),v.globalAlpha=1}function FS(e,t){return e<lc?H0(Math.max(0,e-qe.relais),t):H0(e,t)}function iM(e,t){return e<lc?R4(Math.max(0,e-qe.relais),t):R4(e,t)}function SH(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=ie(),t={x:l.birdX,y:l.birdY},n=gv(e),o=Mv(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&Q2(o,0,o.alpha*(1-o.roule)),o.roule>0&&Q2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=Al(Tr(),Ci());MS(v,r,o.x,o.y,o.echelle,l.height,s);const i=Ev(r)>.01;return Q2(o,o.roule,o.alpha,FS(r,!1),i),i&&PH(o,t,n),!0}function PH(e,t,n){const o=l.gcT,r=N0(o),s=uu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=oM(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=wW(t,n,PU()),p=hQ(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=iM(o,!1);m>=W0||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>MW(v,g,y,r,m)),v.restore())}function TH(){if(l.gcPhase!=="retour")return!1;const e=As(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=ie()?Z$(e,t,n):K$(e,RW(l.width,l.height)??t,t,n);return o&&DH(o),!0}function DH(e){const t=uu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),$p(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,Lx(v,e.roule,hs,t.queue)}v.fillStyle=H,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*be.reserve.filLarg)/n,v.strokeStyle=H,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Tr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=k1(l.lookX,l.lookY);DS(r,s,t.ouv)}else If(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function Q2(e,t,n,o=0,r=!1){if(o>=W0)return;const s=uu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>hi;a&&(v.save(),$1(v,o)),v.fillStyle=H,Lx(v,t,hs,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=fv/e.echelle,v.strokeStyle=Al(Tr(),Ci()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!l.gcTube?0:$r(l.gcT).entree,u=N0(l.gcT),f=e.croise?0:iM(l.gcT,!1);c<1&&!r&&f<W0&&(v.globalAlpha=n*(1-c),f>hi&&(v.save(),vS(v,f,oM(u),am(u))),If(v,Math.max(s.ouv,Math.min(1,u*3)),u,$S({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>hi&&v.restore()),v.restore(),c>0&&l.gcTube&&(v.save(),v.globalAlpha=n*c,a&&$1(v,o,e.x,e.y,e.echelle),YC(v,e.x,e.y,hs*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Al(Tr(),Ci()),liseA:e.lisere}),v.restore())}function $S(e,t,n,o,r){const[s,i]=k1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return XE(s,i,a/u*o,c/u*o,r)}function Nd(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const RH=[-2.05,-1.35,-.7,-.05,.6,1.25],BH=[-1.75,-.85,.25],FH=10,$H=8,_H=60;function IH(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;v.save(),v.strokeStyle=H,v.lineCap="round",v.lineWidth=1,RH.forEach((s,i)=>{if((Math.floor(o/$H)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,BH.forEach((s,i)=>{const a=_H,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ne,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function qH(e,t){const n=ne.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=IB(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(Nd(p*1.3)-.5)*2.4*h,g=l.birdY-c+(Nd(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/FH),b=Nd(y)*Math.PI*2,M=.55+.45*Nd(y+71),x=[l.lookX+(Math.cos(b)*M-l.lookX)*h,l.lookY+(Math.sin(b)*M-l.lookY)*h],w=Math.sin(Math.PI*a),A=f*(1+.22*w),k=d*(1-.18*w);if(qB(v,m,g,u,r,l.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(A,k),v.rotate(u),v.fillStyle=H,Lx(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const L=1-.45*s;v.scale(L,L),If(v,1-o,h,x),v.restore()}v.restore(),IH(m,g,h),a>0&&sW(v,l.birdX,l.birdY,n*(1+.1*w),l.dlRot,a)}function Am(){const{width:e,height:t}=l;if(v.clearRect(0,0,e,t),CW(e,t),FW(v,e,t)){_5();return}DW(v,e,t),sH(e,t),yH(),aH(),YW();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(v.globalAlpha=.2),EH();const o=cH();for(const r of l.obs){if(r.dead||fs(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){VW(r);continue}r.gc&&(Nu=Dv(r),pl=Nu*ZL(r),v.globalAlpha=Nu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=yx(r),c=bx(r),u=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(u,u),v.translate(-a,-c)}Yy(r);const i=r.bouChaud??0;if(i>0||o&&lH(r)&&uH(r)){const a=v.globalAlpha;i>0?(vh=ln(i,1),v.globalAlpha=a*i):(vh=o,v.globalAlpha=a*l.bouFond),Yy(r),vh=null,v.globalAlpha=a}r.bouFis&&dH(r),s&&v.restore(),r.gc&&(Nu=1,pl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of l.eclatsFente)v.globalAlpha=J(r.life/st.eclatVie,0,1),v.fillStyle=H,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,l.tn&&WW(l.tn),l.slowActive&&(v.globalAlpha=.06,v.fillStyle=bn(Ai),v.fillRect(0,0,e,t),v.globalAlpha=1),l.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),UW(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),MH(),xH(),vH(),mJ(v),AH(),kH(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of l.floats)v.globalAlpha=J(r.life/42,0,1),v.fillStyle=r.col||r8,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",LH();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?vl:r.pouvoir===void 0?HR(i):bn(Ej(r.pouvoir));const a=r.bulle?IG(r):1,c=r.life/r.maxLife*a*N8(r.a??Fp,i);if(r.bulle){const u=NG(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,Q8(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,u.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}CH(l.slowMotes,bn(Ai)),ZJ(v),jW(),KW(),XW(),FU(v,e,t),BS(n),zW(),rH(),_5(),XJ(),tv(v,Ci()),BW(v,e,t)}const aA=24,cA=8;function UH(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Te+aA,c=n-Te-aA;for(let u=t*.2;u<=t*.4;u+=cA)for(let f=a;f<=c;f+=cA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,OH(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function OH(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Ms({...e,x:t},r))a=Math.min(a,QH(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-Te,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/ai*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Te}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Te}function QH(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Te}let Ki=null,lA=null;function _S(){if(Ki)return Ki;const e=C("tawCanvas");return Ki=Zb(e,(t,n)=>{l.width=t,l.height=n,l.birdX=J(l.birdX,Te,t-Te),l.birdY=J(l.birdY,sn+Te,n-sn-Te)}),qW(Ki.ctx),l.width=Ki.width,l.height=Ki.height,Ki}const IS=gD(()=>qS());function NH(){const e=H6(),t=e?performance.now():0;Am(),e?.("vol",performance.now()-t)}function Co(){return lA??=Ui({step:IS.pas,draw:NH}),lA}const uA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function qS(){if(!l.apercu)return Uw();const e=uA.map(n=>l[n]),t=Uw();return uA.forEach((n,o)=>{l[n]=e[o]}),t}const GH=40;function jH(e){uM({garderTenue:!0},!0),km(),l.apercu=!0,e&&zH(e(l.width,l.height)),Co().start()}function zH({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+GH)/t),Am()}function VH(e){if(!l.apercu)return;const t=UH(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function JH({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,zS(),(ii.actif||cM!==null)&&(Ff(l,null),Y9()),(!e||!gS())&&pS(),lM(),Vp())}function aM(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function US(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",Co().stop(),wm(),D("tawPauseOverlay")?.classList.add("on"),aM(!0))}function OS(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),aM(!1),Co().start())}function Ky(){l.injecting||l.apercu||(l.phase==="play"?US():l.phase==="paused"&&OS())}function Tse(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",Co().stop(),wm(),!0)}function Dse(){l.phase==="paused"&&(l.phase="play",Co().start())}function Rse(){return l.phase!=="paused"||(l.phase="play",qS(),Am(),l.phase!=="play")?!1:l.injecting?(Co().start(),!1):(l.phase="paused",!0)}function Bse(e){IS.regler(e)}let cM=null;function Fse(e){cM=e}function WH(){l.apercu||ov()&&(l.slowActive=!0,l.slowTimer=rx,mj())}let wh=0;const HH=["left","top","width","height"];function QS(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function NS(e){for(const t of HH)e.style.removeProperty(t)}function q1(){wh&&window.clearTimeout(wh),wh=0;const e=C("tawStage");e.classList.remove("part","revient"),NS(e)}function YH(){q1();const e=C("tawStage"),t=()=>{q1(),e.classList.remove("show"),km()};if(!QS(e))return t();e.classList.add("part");const n=Kb(e);if(!(n>1))return t();wh=window.setTimeout(t,n)}let Ah=0;function y0(){Ah&&window.clearTimeout(Ah),Ah=0;const e=C("tawResult");e.classList.remove("part"),NS(e)}function XH(){y0();const e=C("tawResult"),t=e.classList.contains("show")&&QS(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=Kb(e);return n>1?(Ah=window.setTimeout(y0,n),!0):(y0(),!1)}const GS="distance",jS="duree",fA={libre:"Vol terminé",jour:"Vol du jour"};function KH(){l.phase="over",l.live=!1,Co().stop(),Hv(),fm(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(C("tawScoreFinal").textContent=`Score ${e}`,ii.actif){const n=ii.finir(e);er("#tawResult .g-over-title").textContent=fA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${ii.resultat().meilleur}`)}else{const n=Wm("zephyr",e);Wm(GS,l.progress);const o=Math.floor(l.dureePas/ar);Wm(jS,o),wt.noterVol({duree:o,score:e,distance:l.progress}),er("#tawResult .g-over-title").textContent=fA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${n0("zephyr")}`)}YH(),y0(),C("tawResult").classList.add("show")}function km(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function lM(){D("tawStick")?.classList.add("on")}function ZH(){Co().stop(),du(),Hv(),fm(),Xb(null),Y.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,wm(),q1(),y0(),C("tawStage").classList.remove("show"),C("tawResult").classList.remove("show"),km()}function zS(){const e=ii.commencer();Xb(e??cM),Y.jour(e!==null),lD()}function eY(){Xb(null)}function uM({garderTenue:e=!1}={},t=!1){const n=XH();q1();const o=C("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=_S();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),du(),Hv(),fm(),t?eY():zS(),IR(),sj(),k_(),cS(),Y9(),l.phase="play",l.live=!0,(!e||!gS())&&pS(),kr("tawScore",0),kr("tawSouffle",0),jf(!1),Li(),hC(),lM(),D("tawPauseOverlay")?.classList.remove("on"),aM(!1)}function VS(){Co().start()}function JS(e={}){uM(e),VS()}function tY(){const e=C("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function nY(){cJ(),Am()}function oY(){Co().stop(),l.phase="suspended"}function rY(e,t=0,n=0,o=e){bJ(),D("tiScoreSlot")?.classList.remove("on"),cS();const r=o?V6(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,Li(),l.relicTimer=Z6,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,Bp(),HV(l.birdX,l.birdY,t);const i=Math.round(K6*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),C("tawStage").classList.add("show"),C("tawResult").classList.remove("show"),lM(),Co().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,Co().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,jf(!1)),!o){Iu(0),kr("tawScore",Math.floor(l.score)),Li(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");Iu(r),m&&dt.suivre(m);const g=t>0?Math.max(200,t-Cz):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),w=1-Math.pow(1-x,3);kr("tawScore",Math.round(s+(p-s)*w));const A=Math.round(r*(1-w));if(dt.setValue(A),Iu(A),m&&dt.suivre(m),x<1){requestAnimationFrame(b);return}kr("tawScore",p),dt.setValue(0),Iu(0),dt.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let dA=!1;function sY(){if(dA)return;dA=!0,_S(),rC({onDeath:KH,onRelicCaptured:fJ,onStake:(t,n,o)=>{km(),dt.start(t,n),requestAnimationFrame(()=>dt.toEl("tiScoreSlot")),n>1?dt.porterFerveur(rS(t,n)):dt.setMult(o)}}),$J({togglePause:Ky,activateSlow:WH,fireTirage:LJ}),C("tawAgainBtn").addEventListener("click",()=>JS());const e=C("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),Ky()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),OS())}),ex(()=>{l.phase==="play"&&US()}),Vp()}function iY(e){l.gaugesHeld=e}const zt={install:sY,start:JS,preparer:uM,envol:VS,placeDeDepart:tY,apercu:jH,choisirDepart:VH,finApercu:JH,stop:ZH,suspend:oY,togglePause:Ky,resumeFromInjection:rY,arreterSpectateur:du,holdGauges:iY,nameInfo:EJ,hideName:nY,features:sC};function In(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function Zy(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function aY(e,t,n){return n?!!(In(e)===n||t.some(o=>In(o)===n)||n.length>=4&&(Zy(n,In(e))<=2||t.some(o=>{const r=In(o);return r.length>=4&&Zy(n,r)<=2}))):!1}function cY(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function WS(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const lY=5,uY=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Vi(e){return Math.max(1,Math.min(lY,e|0))}function fY(e,t){e&&(t!=null&&(e.textContent=String(t)),qa(e,"juice-pop"))}function dY(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function fM(e){return e?.querySelector(":scope > .juice-combo")??null}function rd(e,t,n=!1){if(!e)return;let o=fM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Vi(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),qa(o,"bump"),n&&qa(o,"shake")}function HS(e,t){fM(e)?.classList.toggle("warn",t)}function dc(e){const t=fM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function hY(e){if(Y.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function hc(e){const t=e.combo??0,n=Vi(t);if(e.scoreEl&&e.scoreValue!=null&&fY(e.scoreEl,e.scoreValue),e.host&&rd(e.host,t,e.perfect??!1),Y.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&dY(o,r,s);const i=uY.find(a=>a.at===t);i&&hY(i.label)}let N2=null;function YS(){return N2??=Yb(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw N2=null,e}),N2}const pY=`[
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
]`,mY=`{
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
}`,gY=`{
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
`,pr=JSON.parse(pY),yY=JSON.parse(mY),bY=JSON.parse(gY);function XS(e){return yY[e]??null}function xY(e){return bY[e]??null}function Gu(e){return e!==""&&e!=="—"}function vY(e){return Gu(e)?e.split(" et "):[]}const hA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function MY(e,t){return hA[e.kind]===hA[t.kind]}function pA(e,t){return In(e.title)===t||e.accepted.some(n=>In(n)===t)}function wY(e,t,n){return aY(e.title,e.accepted,t)?pA(e,t)?!0:!n.some(o=>o!==e&&pA(o,t)):!1}function pc(e,t){C(e).addEventListener("click",()=>{Y.active||t()})}const U1=new Set;function KS(e){return U1.add(e),()=>U1.delete(e)}function $se(e){for(const t of U1)e?t.figer():t.rendre()}function _se(){for(const e of[...U1])e.ecouler()}function sd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}Y.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return KS({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const G2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],AY=["1","2","3","4","5","6","7","8","9","0"],kY=["W","X","C","V","B","N","'","-"],dM="⌫",mA="123",CY="ABC";function LY(e,t){return t===dM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Sc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===dM&&n.setAttribute("aria-label","Effacer"),n}function Gd(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function ZS(e,t){const n=Gd(G2[0].map(c=>Sc(c))),o=Sc(mA,"large");e.append(n,Gd(G2[1].map(c=>Sc(c))),Gd([...kY.map(c=>Sc(c)),Sc(dM,"large")]),Gd([o,Sc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?AY:G2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?CY:mA};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=LY(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia($f),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const EY="(orientation: landscape) and (max-height: 500px)",Cr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},eP=42,SY=24,ml=e=>Math.min(1,Math.max(0,e)),eb=e=>e*e*(3-2*e),tP=e=>1-(1-e)**3;function xa(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function nP(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function oP(){return matchMedia(EY).matches}function PY(e,t,n,o=Cr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return ml((e-t*s)/r)}function TY(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,eP-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function rP(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function sP(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function hM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function DY(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function iP(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Cr.duree):Math.max(n,t-c/Cr.retour)},i=Ui({step(){return s(1e3/ar),t!==n},draw:r}),a=c=>{n=c,nP()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){oP()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Cr.retour):0,pas(c){s(c),r()}}}function RY(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:xa(e,s,1)*t,y:xa(e,s,2)*n,rayon:n*.5+xa(e,s,4)*n*.45,retard:xa(e,s,3)*.32}))}function BY(e,t){const{style:n}=e.el;if(t<=0){aP(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-eb(ml((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Cr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),hM(n);return}n.filter=`blur(${(eb(ml(t*1.7))*Cr.flou).toFixed(2)}px)`,sP(n,rP(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*tP(ml((t-o.retard)/.62))}))))}function aP(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),hM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function cP(e,t){let n=[];return iP({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=TY(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:RY(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>BY(r,PY(o,s,n.length)))},rendre(){for(const o of n)aP(o),o.eau.remove();n=[]}})}function FY(e,t,n=SY){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+xa(f,d,7)*.4)*a,p=r+(f+.3+xa(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function $Y(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function _Y(e,t){let n=null,o=[];return iP({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=FY(r,$Y(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,eP-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+xa(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Cr.ecart);n.style.opacity=(1-eb(ml((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Cr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),sP(n.style,rP(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*tP(ml((r-i.d*Cr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),hM(n.style),delete n.dataset.eau),n=null,o=[]}})}const O1=new WeakMap;function lP(e){const t=O1.get(e);t!==void 0&&clearTimeout(t),O1.delete(e)}function uP(e){lP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Cm(e,t=!1){lP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!oP()||nP()){e.classList.remove("part"),se(e);return}e.classList.add("part"),O1.set(e,setTimeout(()=>{O1.delete(e),e.classList.remove("part"),se(e)},Cr.listePart))}const IY={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function qY(e,t,n,o=Math.random){const r=IY,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const b=c(g,y,u);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-u.h-r.marge;b+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,b,u.w,u.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,u.w,u.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const jd=2e4,fP=45e3,gA=4e3,yA=.45,UY=2400,OY=2600,QY=3800,NY=2e3,GY=2400,jY=[0,.2,.4,.55,.7];let Lm=!1,ta=[],or=null,b0=0,os=0,io=!1,x0=0,Nr=0,v0=3,Q1=0,jo=!1,vr=0,N1=!0,pM=0,Ke=!1,ri=[],G1=0,Us=0,tb=[],Em=[],hf=0,Os=[];const j1=new Set,Za=cP(()=>C("stage"),()=>Os.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function zY(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function VY(){const e=Ke?jY[Math.min(4,Math.max(0,Y.level-1))]:Math.min(1,pM/8);return{cap:yA-(yA-.2)*e,start:gA+(8e3-gA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function JY(){if(Ke){const t=pr.filter(n=>n.tier===Y.level);return _h("pixele",t.length?t:pr,n=>n.title)}ta.length||(ta=Ht(pr.map((t,n)=>n)));let e=ta.pop();return or&&pr[e].title===or.title&&ta.length&&(ta.unshift(e),e=ta.pop()),pr[e]}function WY(e){const t=C("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=qY(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const HY=/[a-z0-9\u00c0-\u024f]/i;function dP(e){return HY.test(e)}function YY(e){const t=[...e].map(dP),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Ht(n.filter(i=>!o(i)));return r.concat(s)}function XY(e,t){return t>0&&e>=t?1:0}function KY(e){tb=[...e].map(n=>({ch:n,letter:dP(n)})),Em=YY(e),hf=0;const t=C("amask");t.style.setProperty("--mask-n",String(tb.length)),t.classList.remove("rate")}function nb(){const e=new Set(Em.slice(0,hf)),t=C("amask");se(t),tb.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function ZY(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),j1.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);j1.add(a)})}function hP(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function mM(){for(const e of j1)clearInterval(e);j1.clear()}function eX(e){const t=document.createElement("span");t.className="flag";const n=xY(e);return n?(t.innerHTML=n,t):(YS().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function tX(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=XS(e.val)??"";else if(e.kind==="pays")t.append(...vY(e.val).map(eX),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?WS(n):n}return t}function M0(){or=JY();const e=or;cancelAnimationFrame(os),io=!0,C("result").textContent="",C("result").className="result";const t=C("answer");t.value="",t.disabled=!1,C("go").disabled=!1,C("go").textContent="Valider",ec(),Za.oublier(),t.focus(),KY(e.title),nb();const n=cY(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(Gu),r=[];n.forEach((y,b)=>{const M=n.length>1?UY*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:OY}),Gu(e.year)&&r.push({kind:"year",val:e.year,at:QY}),Gu(e.studio)&&r.push({kind:"studio",val:e.studio,at:NY}),XS(e.title)&&r.push({kind:"motif",val:e.title,at:GY}),Gu(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=jd-6e3,a=Ht(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),mM();const c=C("stage");se(c),Os=[{kind:"categorie",val:WS(e.kind),at:0},...a].map(y=>{const b=tX(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),WY(Os);const f=VY(),d=Ke?0:Math.floor(Em.length*f.cap);let h=!1;b0=performance.now();let p=0,m=b0;const g=y=>{if(Us){m=y,os=requestAnimationFrame(g);return}const b=y-b0,M=Math.min(1,b/jd),x=Za.enCours();x||(p+=y-m),m=y;let w=0;Ke?w=pP(y):C("timebar").style.width=`${100-M*100}%`;const A=C("score").parentElement;if(HS(A,io&&(Ke?w:M)>.82&&Nr>=2),!x)if(b>=jd-f.finalWin){if(!h){h=!0;for(const E of Os)E.shown=!0,E.gone=!1,E.el.classList.add("in"),E.kind==="year"&&hP(E.el,E.val)}}else for(const E of Os)!E.shown&&p>=E.at&&(E.shown=!0,E.el.classList.add("in"),E.hideAt=p+zY(E.kind)*f.flashMul,E.kind==="year"&&ZY(E.el,E.val)),E.shown&&!E.gone&&p>=E.hideAt&&(E.gone=!0,E.el.classList.remove("in"));const k=p-f.start,L=Ke?XY(Os.filter(E=>E.shown).length,Os.length):k<=0?0:Math.min(d,Math.floor(d*Math.min(1,k/(jd-f.start))));if(L>hf&&(hf=L,nb()),Ke?w>=1:M>=1){$l(!1);return}io&&(os=requestAnimationFrame(g))};os=requestAnimationFrame(g)}function pP(e){const t=Math.min(1,(e-G1)/fP);return C("timebar").style.width=`${100-t*100}%`,Y.showTime(1-t),t}function mP(e){!Us&&pP(e)>=1||(os=requestAnimationFrame(mP))}function bA(){if(vr=0,Ke&&Y.ecoule){jo=!0,C("go").disabled=!0,sb();return}M0()}function $l(e){if(!or)return;const t=or;io=!1,cancelAnimationFrame(os);const n=e&&Za.enCours();ec(e);const o=e?0:Za.retourRestant();Y.signaler(e?"manche-gagnee":"manche-ratee",e?null:C("answer")),e&&(wt.reconnaitre("pixele",t.title),wt.mesurer("pixele",Math.round(performance.now()-b0)));const r=C("score").parentElement;HS(r,!1);let s=!1;const i=C("answer");i.disabled=!0,e&&(i.value=""),C("go").disabled=e||Ke,e||(C("go").textContent="Suivant"),mM();for(const a of n?[]:Os)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&hP(a.el,a.val);if(hf=Em.length,nb(),C("amask").classList.toggle("rate",!e),Ke||(C("timebar").style.width="0%"),e){Nr++;const c=100*(Ke?1:Vi(Nr));x0+=c,pM++,Nr>Q1&&(Q1=Nr),hc({scoreEl:C("score"),scoreValue:x0,gain:c,host:r,combo:Nr,perfect:!0}),C("result").className="result bad",se(C("result")),Ke&&(ri.push(!0),rb(),cs(ri)&&(jo=!0,C("go").disabled=!0,sb())),jo||(vr=setTimeout(bA,o+Ya))}else Nr=0,dc(r),v0--,ks("aLives",v0,Ke?It:3),C("result").className="result bad",se(C("result")),Ke?(ri.push(!1),rb(),s=cs(ri)||Y.ecoule,s||(vr=setTimeout(bA,o+ps))):s=v0<=0;C("score").textContent=String(x0),C("streak").textContent=String(Nr),Ke&&!jo&&!s&&(os=requestAnimationFrame(mP)),s&&(jo=!0,C("go").disabled=!0,vr=setTimeout(()=>{vr=0,sb()},o+ps))}function ob(e){if(!io||!or)return;const t=In(e);if(t){if(wY(or,t,pr)){$l(!0);return}$l(!1)}}let yi=[],Ro=-1;function ec(e=!1){Cm(C("sug")),yi=[],Ro=-1,e||Za.fermer()}function gP(){const e=C("sug");se(e),yi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Ro&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function nX(){const e=In(C("answer").value),t=or;if(!io||!t||e.length<1){ec();return}if(yi=pr.filter(n=>MY(n,t)&&In(n.title).includes(e)).slice(0,6),!yi.length){ec();return}Ro=-1,gP(),uP(C("sug")),Za.ouvrir()}function xA(e){const t=yi[e];t&&(C("answer").value=t.title,ec(!0),ob(t.title))}function rb(){const e=D("aRemain");if(!e)return;if(!Ke){e.style.display="none";return}const t=ac(ri);e.textContent=cc(t),e.style.display="",Y.showDiamonds(t)}function sb(){jo=!0,io=!1,cancelAnimationFrame(os),C("go").disabled=!0,C("answer").disabled=!0;const e=Ke&&!Y.ecoule&&Zl(ri);fc("aOver",e);const t=C("aOverSub");se(t),Ke?(Y.report(e),C("aOverScore").textContent=`${ri.filter(Boolean).length} / ${qi}`,t.style.display="none"):(C("aOverScore").textContent=`Score ${x0}`,t.style.display="",t.append(`Série max ${Q1}`)),Ke||C("aPlay").classList.add("aend"),C("aOver").classList.add("show")}function yP(){vr&&clearTimeout(vr),vr=0}function bP(){yP(),Ke=Y.active,ri=[],x0=0,Nr=0,pM=0,v0=Ke?It:3,Q1=0,jo=!1,C("score").textContent="0",C("streak").textContent="0",rd(C("score").parentElement,0),ks("aLives",v0,Ke?It:3),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend"),C("go").disabled=!1,C("answer").disabled=!1,ta=[],io=!1,C("result").textContent="",C("result").className="result",rb()}function ib(){Lm=!0,bP(),N1=!1,C("aIntro").classList.remove("show"),C("aPlay").style.display="",G1=performance.now(),M0()}function oX(){Lm=!0,N1=!0,bP(),C("aPlay").style.display="none",C("aIntro").classList.add("show")}function rX(){yP(),Lm=!1,io=!1,cancelAnimationFrame(os),mM(),ec(),Cm(C("sug"),!0),Za.oublier(),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend")}let vA=!1;function sX(){if(vA)return;vA=!0;const e=C("answer");e.addEventListener("input",nX),ZS(C("aClavier"),e),C("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&xA(Number(n.dataset.i))}),C("go").addEventListener("click",()=>{jo||N1||vr||(io?e.value.trim()?ob(e.value):$l(!1):M0())}),C("aGoBtn").addEventListener("click",ib),pc("aOverAgain",ib),ir(t=>{if(!Lm)return!1;if(vr)return t.key==="Enter";if(jo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(N1)return!1;const n=C("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Ro+=t.key==="ArrowDown"?1:-1,Ro<0&&(Ro=yi.length-1),Ro>=yi.length&&(Ro=0),e.value=yi[Ro].title,gP(),!0):t.key==="Escape"?(ec(),!0):t.key!=="Enter"?!1:n&&Ro>=0?(t.preventDefault(),xA(Ro),!0):io?(e.value.trim()?ob(e.value):M0(),!0):(M0(),!0)},{section:"game",allowWhileTyping:!0})}function iX(){jo||!io||!or||$l(!1)}function aX(){jo||!io||!or||$l(!0)}KS({figer(){Ke&&!Us&&(Us=performance.now())},rendre(){if(!Us)return;const e=performance.now()-Us;Us=0,b0+=e,G1+=e},ecouler(){if(!Ke)return;Us=0,G1=performance.now()-fP-1}});const cX={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:oX,stop:rX,begin:ib,passer:iX,reussir:aX},id=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],lX=id.length,gM=3,xP=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],ab=xP.length,uX=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],MA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},fX=4e4;let ju=0,va=1,z1=gM,ha=0,ht=!1,si=[],Xo=2,zs=2,Fa=[],ys=[],zo=0,pt="idle",vP=0;const V1=new Set;function yM(e,t){const n=setTimeout(()=>{V1.delete(n),e()},t);V1.add(n)}function hu(){for(const e of V1)clearTimeout(e);V1.clear()}const Sm=sd({fillId:"mtimeFill",duration:fX,onExpire:()=>{!ht||pt==="over"||ub(!1)}}),MP=e=>xP[Math.min(e,ab)-1];function dX(e){const t=MP(e)[2];return e<=ab?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-ab)))}const wA=e=>25*e;function hX(e){const t=Y.level,n=uX[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function pX(e){return Pp([...Array(id.length).keys()]).slice(0,e)}const j2=e=>`var(${id[e].jeton})`;function cb(){const e=C("mhud");se(e);const t=ac(si);if(ht){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=cc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),ks("mLives",z1,ht?It:gM),ht&&Y.showDiamonds(t)}function mX(){const e=C("mgrid");se(e),e.style.gridTemplateColumns=`repeat(${zs},1fr)`,e.style.width=MA[zs]??MA[4];for(let t=0;t<Xo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{pt==="recall"&&(zo=t,Ri())}),e.appendChild(n)}}function Ri(){Array.from(C("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),pt==="observe"){t.style.backgroundColor=j2(Fa[n]);return}if(pt==="reveal"){t.style.backgroundColor=j2(Fa[n]),ys[n]===Fa[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=ys[n];t.style.backgroundColor=r>=0?j2(r):"transparent",pt==="recall"&&n===zo&&t.classList.add("m-cur")})}function gX(){const e=C("mswatches");se(e),id.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>kP(n)),e.appendChild(o)})}function wP(e){for(const t of ao("#mswatches button"))t.disabled=e}function lb(){hu();const e=ht?hX(Math.min(si.length,2)):MP(va);Xo=Math.min(e[0],lX),zs=e[1],Fa=pX(Xo),ys=new Array(Xo).fill(-1),zo=0,pt="idle",mX(),cb(),Ri(),C("mrecall").classList.add("hidden"),C("mresult").classList.remove("show"),C("mstartBtn").classList.add("hidden"),se(C("mbanner")),yM(AP,950)}function AP(){if(C("mstartBtn").classList.add("hidden"),pt="observe",vP=performance.now(),Ri(),se(C("mbanner")),ht){const e=C("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}yM(Pm,dX(va))}function AA(){pt==="observe"&&(C("mstartBtn").classList.add("hidden"),Pm())}function Pm(){pt="recall",ys=new Array(Xo).fill(-1),zo=0,C("mrecall").classList.remove("hidden"),C("mvalidBtn").disabled=!1,wP(!1),se(C("mbanner")),Ri()}function kP(e){pt==="recall"&&(ys[zo]=e,zo=Math.min(Xo-1,zo+1),Ri())}function J1(){if(pt!=="recall")return;pt="reveal",C("mvalidBtn").disabled=!0,wP(!0);let e=0;for(let r=0;r<Xo;r++)ys[r]===Fa[r]&&e++;Ri();const t=e===Xo;t&&wt.mesurer("memoire",Math.round(performance.now()-vP));const n=Fa.findIndex((r,s)=>ys[s]!==r);Y.signaler(t?"manche-gagnee":"manche-ratee",t?null:C("mgrid").children[n]??null);const o=C("mhud");if(t){ju++;const r=wA(va)*e*(ht?1:Vi(ju));ha+=r,C("mtotal").textContent=String(ha),hc({scoreEl:C("mtotal"),scoreValue:ha,gain:r,host:o,combo:ju,perfect:!0})}else ju=0,ha+=wA(va)*e,C("mtotal").textContent=String(ha),dc(o),z1--,cb();if(ht&&(si.push(t),cb()),!t){const r=C("mbanner");se(r);const s=document.createElement("b");s.textContent=`${e}/${Xo}`,r.append(s," cases")}ht&&cs(si)&&Sm.pause(),yM(()=>{if(ht){if(cs(si)){ub(Zl(si));return}va++,lb();return}if(z1<=0){ub(!1);return}t&&va++,lb()},t?Ya:ps)}function ub(e){hu(),Sm.stop(),pt="over",ht||(C("mrecall").classList.add("hidden"),C("mstartBtn").classList.add("hidden"),se(C("mbanner"))),fc("mresult",e),ht?(Y.report(e),C("mgain").textContent=`${si.filter(Boolean).length} / ${qi}`):C("mgain").textContent=`Total ${ha} points`,C("mroundName").textContent="",ht||C("mPlay").classList.add("mend"),C("mresult").classList.add("show")}function CP(){hu(),ht=Y.active,si=[],va=ht?5:1,z1=ht?It:gM,ha=0,ju=0,rd(C("mhud"),0),C("mtotal").textContent="0",C("mPlay").classList.remove("mend"),C("mPlay").classList.toggle("mdefi",ht),C("mresult").classList.remove("show"),gX(),C("mswatches").classList.remove("hidden"),lb(),Sm.start(ht)}function yX(){C("mPlay").style.display="none",C("mTotalWrap").style.display="none",C("mIntro").classList.add("show")}function bX(){hu(),Sm.stop(),pt="idle",C("mrecall").classList.add("hidden");const e=C("mswatches");e.classList.add("hidden"),se(e),C("mresult").classList.remove("show"),C("mPlay").classList.remove("mend")}function LP(){C("mIntro").classList.remove("show"),C("mPlay").style.display="",CP()}let kA=!1;function xX(){kA||(kA=!0,C("mstartBtn").addEventListener("click",()=>{ht?AA():AP()}),C("mvalidBtn").addEventListener("click",J1),pc("mnextBtn",CP),C("mGoBtn").addEventListener("click",LP),ir(e=>{if(ht&&pt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),AA(),!0;if(pt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Xo/zs);let o=Math.floor(zo/zs),r=zo%zs;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(zs-1,r+1));const s=o*zs+r;return s<Xo&&(zo=s),Ri(),!0}if(t==="Enter")return e.preventDefault(),J1(),!0;if(t==="Backspace")return e.preventDefault(),ys[zo]=-1,Ri(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=id.length&&(e.preventDefault(),kP(n-1)),!0}return!1},{section:"memoire"}))}function vX(){!ht||pt==="over"||pt==="reveal"||(hu(),C("mstartBtn").classList.add("hidden"),pt!=="recall"&&Pm(),J1())}function MX(){!ht||pt==="over"||pt==="reveal"||(hu(),C("mstartBtn").classList.add("hidden"),pt!=="recall"&&Pm(),ys=[...Fa],J1())}const wX={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:yX,stop:bX,begin:LP,passer:vX,reussir:MX};let z2=null;function EP(){return z2??=Yb(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw z2=null,e}),z2}function AX(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const kX=1.5,CX=1.04;function LX(e){const[t,n,o,r]=e,s=bM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function bM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*kX,Math.max(t,n)*CX)}const EX=.1,SX=.1,CA=new WeakMap;function SP(e){let t=CA.get(e);return t||(t=PX(e.d),CA.set(e,t)),t}function PX(e){const t=TX(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*EX),r=LA(o.map(c=>c.boite)),s=BX(r),i=bM(r)*SX,a=t.filter(c=>o.includes(c)||FX(c.boite,s)||$X(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:LA(a.map(c=>c.boite))}}function TX(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:RX(f),aire:DX(f)})}return t}function DX(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function RX(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function LA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function BX(e){const[t,n,o,r]=e,s=bM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function FX(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function $X(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const PP=["contour","drapeau","capitale"],TP=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),_X=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function IX(e){return PP.filter(t=>!(t==="capitale"&&TP.has(e.fr))&&!(t==="drapeau"&&_X.has(e.fr)))}function qX(){const e=new URLSearchParams(location.search).get("forme");return PP.find(t=>t===e)??null}function UX(e,t=$e){const n=IX(e),o=qX();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function OX(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return TP.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const EA=2,QX=4;function NX(e,t,n){const o=In(e);if(!o)return null;const r=t.find(c=>In(c.fr)===o);if(r)return r;if(o.length<QX)return null;const s=c=>Zy(o,In(c.fr));if(n&&s(n)<=EA)return n;let i=null,a=EA+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const xM=[1e3,750,500,300,150],GX=45e3,SA="http://www.w3.org/2000/svg";let zu=0,un=null,ss=0,dn=!1,_l=0,w0=0,vM=[],PA=null,Il=3,Ma=0,Ao=!1,Be=!1,tc=[],Dr=!1,DP=0,xo=[],W1=new Map,RP={},fb=0;const H1=new Set;function Y1(e,t){const n=setTimeout(()=>{H1.delete(n),e()},t);H1.add(n)}function BP(){for(const e of H1)clearTimeout(e);H1.clear()}const MM=sd({fillId:"ctimeFill",duration:GX,onExpire:()=>jX()});function jX(){!Be||Ao||!un||(dn=!0,Ao=!0,C("canswer").disabled=!0,C("cgo").disabled=!0,Bi(),wM(un.fr,!0,!0),dc(er("#carte .g-hud")),Y1(()=>{Dr||Dm()},ps))}function db(){return er("#carte .g-hud")}function Tm(){C("cHudTotal").textContent=String(_l),C("ctotal").textContent=String(_l),ks("cLives",Il,Be?It:3)}function FP(){const e=D("cRemain");if(!e)return;if(!Be){e.style.display="none",e.textContent="";return}const t=ac(tc);e.textContent=cc(t),e.style.display="block",Y.showDiamonds(t)}function zX(e){return NX(e,xo,un)}function wM(e,t,n=!1){const o=C("cmask");se(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Xr=[],Bo=-1,$P=null;const ad=_Y(()=>C("cshape").querySelector("svg"),()=>$P),cd=cP(()=>C("cshape"),()=>Array.from(C("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Bi(e=!1){Cm(C("csug")),Xr=[],Bo=-1,!e&&(ad.fermer(),cd.fermer())}function _P(){const e=C("csug");se(e),Xr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Bo&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function VX(){const e=In(C("canswer").value);if(!Be||dn||e.length<1){Bi();return}if(Xr=xo.filter(t=>In(t.fr).includes(e)).slice(0,6),!Xr.length){Bi();return}Bo=-1,_P(),uP(C("csug")),ad.ouvrir(),cd.ouvrir()}function Pu(e){if(!Be||dn)return;const t=zX(e);t&&AM(t===un)}function AM(e){Bi(e),dn=!0;const t=C("canswer");t.disabled=!0,e&&(t.value=""),C("cgo").disabled=!0,e?K1(!0,xM[ss]):(Il--,Tm(),K1(!1,0))}function JX(){const e=W1.get(Y.level)??[];return _h("carte",e.length?e:xo,t=>t.fr)}function IP(){const e=C("cstages");se(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=ss&&(r.className="on"),e.appendChild(r)}const t=C("chint");se(t);const n=document.createElement("b");n.textContent=String(xM[ss]),t.append(n," pts en jeu")}function WX(e){const t=vM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),C("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function TA(e){const t=C("cchoices");se(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>eK(n,o)),t.appendChild(o)}}function HX(){if(!un)return;const e=un;if(Be){const o=W1.get(e.tier)??[];let r=Ht(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Ht(xo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}TA(Ht([e,...r]));return}const t=Ma<=6?4:Ma<=9?5:6;let n;if(Ma<=3)n=Ht((W1.get(e.tier)??[]).filter(o=>o!==e));else{let o=Ht(xo.filter(r=>r!==e&&r.cont===e.cont));if(Ma>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Ht(xo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Ht(xo.filter(o=>o!==e&&!n.includes(o))))),TA(Ht([e,...n.slice(0,t-1)]))}function YX(e){const t=SP(e),[n,o,r,s]=t.vb;$P=t.vb;let i;if(Be)i=LX(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=C("cshape");se(a);const c=document.createElementNS(SA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(SA,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function XX(e){const t=C("cshape");se(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(RP[e.fr]??"")}`,t.appendChild(n)}function KX(e){const t=C("cshape");se(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function ZX(e,t){ad.oublier(),cd.oublier(),t==="drapeau"?XX(e):t==="capitale"?KX(e):YX(e)}function qP(){const e=C("cmoreBtn").parentElement;e&&(e.style.visibility=w0<vM.length?"":"hidden")}function X1(){if(dn=!1,ss=0,w0=0,Ma++,Be)un=JX();else do un=GD(xo);while(xo.length>1&&un.fr===PA);const e=un;PA=e.fr;const t=UX(e);if(vM=OX(e,t),ZX(e,t),DP=performance.now(),se(C("cclues")),IP(),Be){wM(e.fr,!1),Bi(),se(C("cchoices"));const o=C("canswer");o.value="",o.disabled=!1,C("cgo").disabled=!1,Y1(()=>{!Dr&&Be&&!dn&&o.focus()},60)}else HX();C("cresult").classList.remove("show");const n=C("cmoreBtn").parentElement;n&&(n.style.display=""),qP(),C("cnextBtn").textContent="Suivant",Tm()}function UP(){if(!(ss>=4)){for(ss++,IP();w0<ss;)WX(w0),w0++;qP()}}function eK(e,t){if(!dn){if(e===un){dn=!0,t.classList.add("right");for(const n of Array.from(C("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;K1(!0,xM[ss]);return}t.classList.add("wrong"),t.disabled=!0,Il--,Tm(),Il<=0||ss>=4?(dn=!0,K1(!1,0)):UP()}}function K1(e,t){if(!un)return;const n=un,o=e?0:Math.max(ad.retourRestant(),cd.retourRestant());if(Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&(wt.reconnaitre("carte",n.fr),wt.mesurer("carte",Math.round(performance.now()-DP))),!Be&&!e){const i=C("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Be&&wM(n.fr,!0,!e),!e&&!Be)for(const i of Array.from(C("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Be||(zu++,r=t*Vi(zu)):zu=0,_l+=r,Tm(),e?hc({scoreEl:C("cHudTotal"),scoreValue:_l,gain:r,host:db(),combo:Be?0:zu,perfect:!0}):dc(db()),Be){tc.push(e),FP(),Ao=cs(tc),Y1(()=>{Dr||(Ao?Dm():X1())},o+(e?Ya:ps));return}if(e){Y1(()=>{Dr||X1()},o+Ya);return}C("cverdict").textContent="raté",C("canswerName").textContent=n.fr,C("canswerName").classList.add(bO);const s=C("cgain");se(s),s.className="pts",Il<=0&&(Ao=!0,C("cnextBtn").textContent="Voir le score"),C("cresult").classList.add("show")}function Dm(){MM.stop(),BP(),Be||C("cresult").classList.remove("show");const e=Be&&!Y.ecoule&&Zl(tc);fc("cOver",e),Be?(Y.report(e),C("cOverScore").textContent=`${tc.filter(Boolean).length} / ${qi}`,se(C("cOverSub"))):(C("cOverScore").textContent=`Total ${_l} points`,C("cOverSub").textContent=`${Ma} pays affrontés`),C("cOver").classList.add("show")}function hb(){Be=Y.active,tc=[],Dr=!1,Il=Be?It:3,_l=0,Ma=0,Ao=!1,zu=0,C("cOver").classList.remove("show"),C("cPlay").classList.toggle("cdefi",Be),C("cTotalWrap").style.display=Be?"none":"",Bi();const e=C("canswer");e.value="",e.disabled=!1,C("cgo").disabled=!1,se(C("cmask")),FP(),rd(db(),0),X1(),MM.start(Be)}function OP(){return Promise.all([EP(),YS()]).then(([e,t])=>{xo.length||(xo=e,W1=AX(e),RP=t)})}function QP(){if(C("cIntro").classList.remove("show"),C("cPlay").style.display="",C("cTotalWrap").style.display="",xo.length){hb();return}const e=++fb;Be=Y.active,tc=[],un=null,Ao=!1,Dr=!1,dn=!0,OP().then(()=>{e===fb&&!Dr&&!Ao&&hb()},()=>{})}function tK(){C("cPlay").style.display="none",C("cTotalWrap").style.display="none",C("cIntro").classList.add("show")}function nK(){dn=!0,Dr=!0,fb++,Bi(),Cm(C("csug"),!0),ad.oublier(),cd.oublier(),MM.stop(),BP(),C("cOver").classList.remove("show"),C("cresult").classList.remove("show")}let DA=!1;function oK(){if(DA)return;DA=!0;const e=C("canswer");e.addEventListener("input",VX),ZS(C("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=C("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Bo+=t.key==="ArrowDown"?1:-1,Bo<0&&(Bo=Xr.length-1),Bo>=Xr.length&&(Bo=0),e.value=Xr[Bo].fr,_P();return}if(t.key==="Escape"){Bi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Be||Dr||dn))){if(o&&Bo>=0){const r=Xr[Bo];e.value=r.fr,Pu(r.fr);return}Pu(e.value)}},!0),C("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Xr[Number(n.dataset.i)];o&&(e.value=o.fr,Pu(o.fr))}),C("cgo").addEventListener("click",()=>{Be&&Pu(e.value)}),C("cmoreBtn").addEventListener("click",()=>{dn||UP()}),C("cnextBtn").addEventListener("click",()=>{Ao?Dm():X1()}),pc("cOverAgain",hb),C("cGoBtn").addEventListener("click",QP),ir(t=>t.key!=="Enter"?!1:C("cOver").classList.contains("show")?(t.preventDefault(),C("cOverAgain").click(),!0):!Be||Dr||dn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),Pu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function rK(){if(!(!Be||Ao)){if(!un){Ao=!0,Dm();return}dn||AM(!1)}}function sK(){!Be||Ao||!un||dn||AM(!0)}const iK={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:tK,stop:nK,begin:QP,passer:rK,reussir:sK},A0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],NP=e=>`var(${e.jeton})`,GP=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];GP.map(e=>e.tries);const jP=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],aK=75e3;let Vu=0,Z1=0,ep=0,$t=3,Fi=5,$a=6,pb=!1,tp=[],Vo=[],no=[],On=!1,ql=0,Rm=!1,$n=0,np=3,bs=!1,Ft=!1,_a=!1;const RA=e=>$e()*e|0,Bm=sd({fillId:"ktimeFill",duration:aK,onExpire:()=>{!Ft||bs||(On=!0,_a=!1,bs=!0,dc(er("#code .g-hud")),kM(),LM())}});function kM(){const e=D("kRemain");if(!e)return;if(!Ft){e.style.display="none",e.textContent="";return}const t=ac(bs?[_a]:[],1);e.textContent=cc(t),e.style.display="",Y.showDiamonds(t)}function mb(){C("kHudTotal").textContent=String(ql),C("ktotal").textContent=String(ql);const e=D("kHudTotalWrap"),t=D("kLives");if(Ft){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),ks("kLives",np,3)}function cK(){if(pb)return Array.from({length:$t},()=>RA(Fi));const e=Array.from({length:Fi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=RA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,$t)}function lK(e){let t=0;const n=new Array(A0.length).fill(0),o=new Array(A0.length).fill(0);for(let s=0;s<$t;s++)e[s]===tp[s]?t++:(n[tp[s]]++,o[e[s]]++);let r=0;for(let s=0;s<A0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function pf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=A0[e];n.style.backgroundColor=NP(o),n.setAttribute("aria-label",o.name)}return n}function uK(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<$t;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function fK(){return $t<=3?38:$t===4?36:$t===5?34:30}function dK(){return $t<=4?10:9}function BA(e){for(let t=0;t<$t;t++){const n=no[t],o=n!=null?pf(n):pf(-1,"slot");t===$n&&o.classList.add("sel"),o.addEventListener("click",()=>{On||($n=t,ld())}),e.appendChild(o)}}function ld(){const e=C("kboard");se(e),Ft?(e.style.setProperty("--kpeg",`${fK()}px`),e.style.setProperty("--kgap",`${dK()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=C("kPlayArea");t.style.setProperty("--k-rangs",String($a)),t.style.setProperty("--k-long",String($t)),t.style.setProperty("--k-couleurs",String(Fi));for(let o=0;o<$a;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Vo.length){const a=Vo[o];r.classList.add("done");for(const c of a.g)i.appendChild(pf(c));r.appendChild(i),r.appendChild(uK(a.fb.ex,a.fb.co))}else if(o===Vo.length&&!On)r.classList.add("active"),BA(i),r.appendChild(i);else{for(let a=0;a<$t;a++)i.appendChild(pf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=C("kcur");if(se(n),!On&&Vo.length<$a){const o=document.createElement("div");o.className="k-pegs",BA(o),n.appendChild(o)}C("kokBtn").disabled=On||no.includes(null)||no.length!==$t}function hK(){const e=C("kpalette");se(e);for(let t=0;t<Fi;t++){const n=A0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=NP(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>zP(t)),e.appendChild(o)}}function FA(){for(let e=0;e<$t;e++)if(no[e]==null)return e;return-1}function zP(e){if(On||e>=Fi||(($n<0||$n>=$t)&&($n=FA()),$n<0))return;no[$n]=e;const t=FA();t>=0&&($n=t),ld()}function $A(){if(!On){if(no[$n]!=null)no[$n]=null;else for(let e=$n-1;e>=0;e--)if(no[e]!=null){no[e]=null,$n=e;break}ld()}}function _A(){if(On||no.includes(null))return;const e=no.map(o=>o),t=lK(e);Vo.push({g:e,fb:t});const n=t.ex===$t;no=new Array($t).fill(null),$n=0,(n||Vo.length>=$a)&&CM(n),ld()}function VP(){const e=Ft?GP[Math.min(4,Math.max(0,Y.level-1))]:jP[Z1];$t=e.len,Fi=e.colors,$a=e.tries,pb=e.repeats,!Ft&&ep>0&&($a=Math.max(7,$a-ep)),tp=cK(),Vo=[],no=new Array($t).fill(null),$n=0,On=!1,C("kresult").classList.remove("show"),C("kplay").style.display="",C("knextBtn").textContent="Suivant";const t=C("kbanner");if(se(t),!Ft){const n=document.createElement("b");n.textContent=String($t);const o=document.createElement("b");o.textContent=String(Fi),t.append(n," cases · ",o,pb?" couleurs · répétitions":" couleurs · sans répétition")}hK(),ld(),Bm.start(Ft)}function CM(e){Bm.stop(),On=!0,Y.signaler(e?"manche-gagnee":"manche-ratee",null,It),e&&wt.mesurer("code",Vo.length),Ft||(C("kplay").style.display="none");let t=e?Math.max(100,1e3-(Vo.length-1)*120):0;e?(Vu++,t*=Ft?1:Vi(Vu)):Vu=0,ql+=t,mb();const n=er("#code .g-hud");if(e?hc({scoreEl:C("kHudTotal"),scoreValue:ql,gain:t,host:n,combo:Ft?0:Vu,perfect:!0}):dc(n),Ft){_a=e,bs=!0,kM(),LM();return}C("kverdict").textContent=e?`résolu en ${Vo.length} essai${Vo.length>1?"s":""}`:"perdu";const o=C("kcodeReveal");se(o);for(const s of tp)o.appendChild(pf(s));const r=C("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(np--,mb()),e&&(Z1<jP.length-1?Z1++:ep++),np<=0&&(bs=!0,C("knextBtn").textContent="Voir le score"),C("kresult").classList.add("show")}function LM(){Bm.stop(),Ft||C("kresult").classList.remove("show"),fc("kOver",_a),Ft?(Y.report(_a),C("kOverScore").textContent=`${_a?1:0} / 1`,C("kOverSub").textContent=""):(C("kOverScore").textContent=`Total ${ql} points`,C("kOverSub").textContent=""),C("kOver").classList.add("show")}function JP(){Ft=Y.active,_a=!1,Z1=0,ep=0,ql=0,np=3,bs=!1,Rm=!0,Vu=0,C("kPlayArea").classList.toggle("kdefi",Ft),C("kOver").classList.remove("show"),rd(er("#code .g-hud"),0),kM(),mb(),VP()}function WP(){C("kIntro").classList.remove("show"),C("kPlayArea").style.display="",JP(),C("kTotalWrap").style.display=Ft?"none":""}function pK(){Rm=!1;const e=C("kPlayArea");e.style.display="none",C("kTotalWrap").style.display="none",C("kIntro").classList.add("show")}function mK(){Rm=!1,On=!0,Bm.stop(),C("kOver").classList.remove("show"),C("kresult").classList.remove("show")}let IA=!1;function gK(){IA||(IA=!0,C("keraseBtn").addEventListener("click",$A),C("kokBtn").addEventListener("click",_A),C("knextBtn").addEventListener("click",()=>{bs?LM():VP()}),pc("kOverAgain",JP),C("kGoBtn").addEventListener("click",WP),ir(e=>!Rm||On?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Fi?(zP(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),$A(),!0):e.key==="Enter"?(_A(),!0):!1,{section:"code"}))}function yK(){!Ft||On||bs||CM(!1)}function bK(){!Ft||On||bs||CM(!0)}const xK={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:pK,stop:mK,begin:WP,passer:yK,reussir:bK},vK=["+","−","×","÷"],MK=3,V2=["calcul","voles","symboles"],EM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],wK=EM.length;function Fm(e){return EM[HP(e)-1]}function HP(e){return Math.min(wK,Math.max(1,Math.floor(e)||1))}function AK(e,t="calcul"){const n=Fm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function kK(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const YP=Math.max(...EM.map(e=>String(kK(e)).length));function Rs(e,t){return Po(Math.min(e,t),Math.max(e,t))}function gb(e,t){const n=Fm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Rs(o,n.addMax-o),s=Rs(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Rs(Math.min(2*o,n.addMax),n.addMax),s=Rs(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Rs(n.tableMin,n.tableMax),s=Rs(n.multMin,n.multMax);return Po(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Rs(n.tableMin,n.tableMax),s=Rs(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function XP(){let e=[];return()=>(e.length===0&&(e=Ht(vK)),e.pop())}function CK(e){return`${e.a} ${e.op} ${e.b}`}const LK=400,EK=200;function KP(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const J2=e=>String(e).split("").map(Number);function SK(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(KP(u,t,f)===d&&++o>1)return o}return o}function qA(e,t){const n=t.map((o,r)=>[e,r]);return Ht(n).slice(0,Math.max(1,t.length-1))}function UA(e,t){const n=[J2(e.a),J2(e.b),J2(e.answer)],o=[qA(0,n[0]),qA(1,n[1])],r=Ht([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),SK(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function PK(e,t){const n=Fm(e).trous;for(let o=0;o<LK;o++){const r=o<EK?n:Po(1,n),s=UA(gb(e,t),r);if(s)return s}for(;;){const o=UA(gb(e,t),1);if(o)return o}}function TK(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const ZP=["rond","triangle","carre","etoile"],OA=["+","−","×"],QA=999,DK=400;function NA(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=KP(n,o,t[e.symboles[r+1]])}),n}function RK(e,t,n){const o=Array.from({length:e},()=>Po(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Po(0,2)]];for(let b=1;b<e;b++){const M=Po(0,b-1),x=OA[Po(0,2)],w=Po(0,1)?[b,M]:[M,b],A=NA({symboles:w,ops:[x]},o);if(!(A>=1)||A>QA)return null;i.push({symboles:w,ops:[x],resultat:A})}const a=(b,M,x)=>i.some(w=>w.symboles.length===2&&w.symboles.includes(b)&&w.symboles.includes(M)&&(!x||w.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const u=c.filter(b=>b.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[Po(0,f.length-1)],p=OA.filter(b=>!a(d,h,b)),m=p[Po(0,p.length-1)],g={symboles:Po(0,1)?[d,h]:[h,d],ops:[m]},y=NA(g,o);return!(y>=0)||y>QA?null:{valeurs:o,formes:Ht(ZP).slice(0,e),indices:i,question:g,reponse:y}}function BK(e){const t=Fm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,ZP.length);r>=2;r--)for(let s=0;s<DK;s++){const i=RK(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const FK={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function $K(e){const t=o=>o.symboles.map((r,s)=>FK[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function _K(e,t,n){switch(e){case"calcul":{const o=gb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=PK(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=BK(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function IK(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function SM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function qK(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function UK(e){switch(e.epreuve){case"calcul":return CK(e.calcul);case"voles":return TK(e.voles);case"symboles":return $K(e.symboles)}}const OK=" ";function Lr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function mf(e,t,n=!1){const o=Lr(e||OK,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function e7(e,t,n){const o=n?mf(e.reponse,n,!0):mf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(t7)),o}const t7=YP,Tu="http://www.w3.org/2000/svg";function n7(e){const t=document.createElementNS(Tu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(Tu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(Tu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(Tu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(Tu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function o7(e){const t=Lr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function QK(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=o7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(mf(String(a),n));else{const f=t[u];r.append(mf(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(Lr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Lr(" = ","co-op"))}),r}function GA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(n7(e.formes[o]));const s=t.ops[r];s&&n.append(Lr(s,"co-op"))}),n}function NK(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(GA(o,a),Lr("=","co-op"),Lr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(e7(e,t,n)),r.append(GA(o,o.question),Lr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(n7(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function GK(e,t,n,o){switch(se(e),t.epreuve){case"calcul":{const r=t.calcul,s=o7(`${r.a}${r.b}`.length+6+t7);s.append(String(r.a),Lr(` ${r.op} `,"co-op"),String(r.b),Lr(" = ","co-op"),e7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(QK(t.voles,n,o));return;case"symboles":e.appendChild(NK(t,n,o))}}function jK(e,t,n){if(se(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(mf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const zK=120,jA=700,VK=75e3;let Ju=0,Vt=!1,nc=1,$m=0,gf=3,Qt=!1,oc=[],yb=0,at=null,rr=!1,_m=null,bb=0,r7=XP(),Mr="",xb=0,PM=0;const op=new Set;function Im(e,t){const n=setTimeout(()=>{op.delete(n),e()},t);return op.add(n),n}function ud(){for(const e of op)clearTimeout(e);op.clear(),bi=null,Wu=null}const qm=sd({duration:VK,onExpire:()=>{Vt&&fd(!1)}});function yf(){return C("co_frame")}function s7(){yf().classList.remove("on")}function TM(){if(!at)return;const e=yf();GK(e,at,Mr,_m),e.setAttribute("aria-label",UK(at)),e.classList.add("on")}function i7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function a7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let bi=null,Wu=null,c7=0,l7=0,DM=0;function u7(e,t=e){Qt||(a7(e,!1,t>0?e/t:1),bi&&clearTimeout(bi),c7=t,l7=Date.now()+e,bi=Im(()=>{Vt&&fd(!1)},e))}function JK(){bi&&(clearTimeout(bi),DM=Math.max(0,l7-Date.now())),bi=null}const WK=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function HK(){C("co_pad").classList.remove("hidden"),C("co_entry").classList.remove("hidden");const e=C("co_keys");se(e);for(const t of WK){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>vb(t)),e.appendChild(n)}rp("")}function rp(e){Mr=e,jK(C("co_entry"),Vt?at:null,e),at&&yf().classList.contains("on")&&TM()}function vb(e){if(!(!Vt||rr||!at)){if(PM=performance.now(),e==="⏎"){SM(at,Mr)&&RM();return}if(e==="⌫")rp(Mr.slice(0,-1));else if(Mr.length<IK(at,YP))rp(Mr+e);else return;YK()}}function YK(){if(Wu&&clearTimeout(Wu),Wu=null,!at||!SM(at,Mr)){!bi&&!Qt&&Vt&&!rr&&u7(Math.max(DM,1),c7);return}JK(),a7(jA,!0),Wu=Im(RM,jA)}function RM(){!Vt||rr||!at||fd(qK(at,Mr))}function BM(e){C("co_ask").textContent=e}function XK(){const e=D("co_remain");if(!e)return;if(!Qt){e.style.display="none";return}const t=ac(oc);e.textContent=cc(t),e.style.display="",Y.showDiamonds(t)}function FM(){ks("co_lives",gf,Qt?It:3),XK()}function f7(){if(!Vt)return;ud();const e=V2[Qt?Math.min(oc.length,V2.length-1):bb%V2.length];bb++;const t=_K(e??"calcul",nc,r7);at=null,rr=!1,_m=null,s7(),BM(""),C("co_entry").classList.remove("right","wrong"),C("co_entry").classList.add("hidden"),C("co_pad").classList.add("hidden"),Qt||i7(),Im(()=>KK(t),zK)}function KK(e){Vt&&(at=e,xb=performance.now(),PM=xb,DM=0,HK(),TM(),u7(AK(nc,e.epreuve)))}function ZK(e){const t=C("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&at&&(t.textContent=`${Mr||"—"} → ${at.reponse}`)}function fd(e){if(!(!Vt||rr)){rr=!0,ud(),i7(),Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&wt.mesurer("compte",Math.round(PM-xb)),at&&(_m=e?"juste":"faux",ZK(e),TM());for(const t of ao("#co_keys .co-key"))t.style.pointerEvents="none";if(BM(""),e){Ju++;const t=nc*(Qt?1:Vi(Ju));$m+=t,Qt||yb++,hc({gain:t,anchor:C("co_stage"),combo:Ju,perfect:!0})}else Ju=0,gf--;Qt&&oc.push(e),FM(),Qt||(nc=HP(1+Math.floor(yb/MK))),Im(()=>{if(!Vt)return;(Qt?cs(oc)||Y.ecoule:gf<=0)?eZ():f7()},e?Ya:ps)}}function eZ(){Vt=!1,qm.stop(),ud(),Qt||C("co_zone").classList.remove("show");const e=Qt&&!Y.ecoule&&Zl(oc);fc("co_result",e),Qt?(Y.report(e),C("co_finalScore").textContent=`${oc.filter(Boolean).length} / ${qi}`,C("co_finalLevel").textContent=""):(C("co_finalScore").textContent=`Score ${$m}`,C("co_finalLevel").textContent=`Niveau ${nc}`),C("co_result").classList.add("show")}function d7(){s7(),se(yf()),yf().removeAttribute("aria-label"),BM(""),rp(""),C("co_pad").classList.add("hidden"),C("co_entry").classList.add("hidden"),C("co_entry").classList.remove("right","wrong"),se(C("co_keys"))}function Mb(){Qt=Y.active,oc=[],yb=0,nc=Qt?Y.level:1,$m=0,gf=Qt?It:3,Vt=!0,Ju=0,at=null,rr=!1,_m=null,bb=0,r7=XP(),d7(),C("co_intro").classList.remove("show"),C("co_play").style.display="",C("co_result").classList.remove("show"),C("co_zone").classList.add("show"),FM(),qm.start(Qt),f7()}function tZ(){Vt=!1,qm.stop(),ud(),C("co_play").style.display="none",C("co_intro").classList.add("show"),C("co_zone").classList.remove("show"),C("co_result").classList.remove("show"),d7(),nc=1,$m=0,gf=3,FM()}function nZ(){Vt=!1,qm.stop(),ud(),C("co_result").classList.remove("show")}let zA=!1;function oZ(){zA||(zA=!0,C("co_goBtn").addEventListener("click",Mb),pc("co_againBtn",Mb),ir(e=>e.key==="Enter"||e.code==="NumpadEnter"?C("co_result").classList.contains("show")?(e.preventDefault(),C("co_againBtn").click(),!0):C("co_intro").classList.contains("show")?(e.preventDefault(),C("co_goBtn").click(),!0):Vt&&!rr&&at&&SM(at,Mr)?(e.preventDefault(),RM(),!0):!1:!Vt||rr||!at?!1:e.key==="Backspace"?(e.preventDefault(),vb("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),vb(e.key),!0):!1,{section:"compte"}))}function rZ(){!Vt||rr||!at||fd(!1)}function sZ(){!Vt||rr||!at||fd(!0)}const iZ={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:tZ,stop:nZ,begin:Mb,passer:rZ,reussir:sZ},aZ=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,cZ=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,lZ=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,uZ=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,fZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",dZ=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,hZ=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,pZ=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,mZ=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,gZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",yZ=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,bZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",xZ=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,vZ=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,MZ=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,wZ=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,AZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",kZ=""+new URL("ori-rvMasorS.svg",import.meta.url).href,CZ=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,LZ=""+new URL("per-C3XGuirF.svg",import.meta.url).href,EZ=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,SZ=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,PZ=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,TZ=""+new URL("uma-CazFfclM.svg",import.meta.url).href,DZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",RZ=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,BZ=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,FZ=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,$Z=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,_Z=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,IZ=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,qZ=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,UZ=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,OZ=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,QZ=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,NZ=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,GZ=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,jZ=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,zZ=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,VZ=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,JZ=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,WZ=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,HZ=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,YZ=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,XZ=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,KZ=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,ZZ=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,eee=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,tee=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,nee=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,oee=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,ree=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,see=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,iee=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,aee=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,cee=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,lee=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,uee=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,fee=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,dee=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,hee=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,pee=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,mee=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,gee=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,yee=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,bee=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,xee=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,vee=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,Mee=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,wee=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,Aee=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,kee=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,Cee=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,Lee=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,Eee=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,See=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,Pee=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,Tee=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,Dee=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,Ree=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,Bee=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Fee=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,$ee=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,_ee=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,Iee=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,qee=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,Uee=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Oee=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Qee=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,Nee=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,Gee=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,jee=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,zee=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,Vee=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,Jee=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Wee=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Hee=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Yee=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,Xee=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Kee=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Zee=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,ete=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,tte=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,nte=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,ote=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,rte=Object.assign({"../assets/constellations/and.svg":aZ,"../assets/constellations/aql.svg":cZ,"../assets/constellations/aur.svg":lZ,"../assets/constellations/boo.svg":uZ,"../assets/constellations/cas.svg":fZ,"../assets/constellations/cep.svg":dZ,"../assets/constellations/cma.svg":hZ,"../assets/constellations/crb.svg":pZ,"../assets/constellations/cru.svg":mZ,"../assets/constellations/crv.svg":gZ,"../assets/constellations/cyg.svg":yZ,"../assets/constellations/del.svg":bZ,"../assets/constellations/dra.svg":xZ,"../assets/constellations/gem.svg":vZ,"../assets/constellations/her.svg":MZ,"../assets/constellations/leo.svg":wZ,"../assets/constellations/lyr.svg":AZ,"../assets/constellations/ori.svg":kZ,"../assets/constellations/peg.svg":CZ,"../assets/constellations/per.svg":LZ,"../assets/constellations/sco.svg":EZ,"../assets/constellations/sgr.svg":SZ,"../assets/constellations/tau.svg":PZ,"../assets/constellations/uma.svg":TZ,"../assets/constellations/umi.svg":DZ,"../assets/monuments/aboussimbel.webp":RZ,"../assets/monuments/alhambra.webp":BZ,"../assets/monuments/angkor.webp":FZ,"../assets/monuments/arc.webp":$Z,"../assets/monuments/basile.webp":_Z,"../assets/monuments/bigben.webp":IZ,"../assets/monuments/borobudur.webp":qZ,"../assets/monuments/brandebourg.webp":UZ,"../assets/monuments/carcassonne.webp":OZ,"../assets/monuments/chambord.webp":QZ,"../assets/monuments/chichen.webp":NZ,"../assets/monuments/citeinterdite.webp":GZ,"../assets/monuments/colisee.webp":jZ,"../assets/monuments/djenne.webp":zZ,"../assets/monuments/eiffel.webp":VZ,"../assets/monuments/gizeh.webp":JZ,"../assets/monuments/goldengate.webp":WZ,"../assets/monuments/himeji.webp":HZ,"../assets/monuments/liberte.webp":YZ,"../assets/monuments/machupicchu.webp":XZ,"../assets/monuments/moais.webp":KZ,"../assets/monuments/msm.webp":ZZ,"../assets/monuments/muraille.webp":eee,"../assets/monuments/neuschwanstein.webp":tee,"../assets/monuments/notredame.webp":nee,"../assets/monuments/pantheon.webp":oee,"../assets/monuments/parthenon.webp":ree,"../assets/monuments/persepolis.webp":see,"../assets/monuments/petra.webp":iee,"../assets/monuments/pise.webp":aee,"../assets/monuments/pontcharles.webp":cee,"../assets/monuments/pontdugard.webp":lee,"../assets/monuments/potala.webp":uee,"../assets/monuments/sagrada.webp":fee,"../assets/monuments/saintesophie.webp":dee,"../assets/monuments/shwedagon.webp":hee,"../assets/monuments/stonehenge.webp":pee,"../assets/monuments/tajmahal.webp":mee,"../assets/monuments/templeduciel.webp":gee,"../assets/monuments/towerbridge.webp":yee,"../assets/portraits/bach.webp":bee,"../assets/portraits/balzac.webp":xee,"../assets/portraits/baudelaire.webp":vee,"../assets/portraits/beethoven.webp":Mee,"../assets/portraits/berlioz.webp":wee,"../assets/portraits/bernhardt.webp":Aee,"../assets/portraits/catherine2.webp":kee,"../assets/portraits/chopin.webp":Cee,"../assets/portraits/curie.webp":Lee,"../assets/portraits/darwin.webp":Eee,"../assets/portraits/dumas.webp":See,"../assets/portraits/eiffel.webp":Pee,"../assets/portraits/einstein.webp":Tee,"../assets/portraits/elisabeth1.webp":Dee,"../assets/portraits/freud.webp":Ree,"../assets/portraits/galilee.webp":Bee,"../assets/portraits/hugo.webp":Fee,"../assets/portraits/lavoisier.webp":$ee,"../assets/portraits/lincoln.webp":_ee,"../assets/portraits/liszt.webp":Iee,"../assets/portraits/louis14.webp":qee,"../assets/portraits/lovelace.webp":Uee,"../assets/portraits/marie-antoinette.webp":Oee,"../assets/portraits/marx.webp":Qee,"../assets/portraits/mendeleiev.webp":Nee,"../assets/portraits/mozart.webp":Gee,"../assets/portraits/napoleon.webp":jee,"../assets/portraits/newton.webp":zee,"../assets/portraits/nightingale.webp":Vee,"../assets/portraits/pasteur.webp":Jee,"../assets/portraits/rembrandt.webp":Wee,"../assets/portraits/rousseau.webp":Hee,"../assets/portraits/sand.webp":Yee,"../assets/portraits/shakespeare.webp":Xee,"../assets/portraits/sissi.webp":Kee,"../assets/portraits/tesla.webp":Zee,"../assets/portraits/tolstoi.webp":ete,"../assets/portraits/van-gogh.webp":tte,"../assets/portraits/verne.webp":nte,"../assets/portraits/voltaire.webp":ote}),ste={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},ite=(()=>{const e={};for(const[t,n]of Object.entries(rte)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function ate(e){const t=ste[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function cte(e){const t=ate(e);return t?ite[t]??null:null}function lte(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const h7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function ute(e,t,n=h7){const o=fte(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return _h("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return _h("pansophie",a.length?a:i,c=>c.id)}function fte(){const e=new URLSearchParams(location.search).get("famille");return h7.find(t=>t.famille===e)?.famille??null}function dte(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor($e()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const hte=3,pte=5,mte=45e3;let Cs=!1,qn=!1,Ul=1,dd=3,$M=0,Hu=0,Ol=[],wb=0,Ql=null,rc=!1,Ab=null,p7=0;const sp=new Set;function gte(e,t){const n=setTimeout(()=>{sp.delete(n),e()},t);sp.add(n)}function hd(){for(const e of sp)clearTimeout(e);sp.clear()}const pu=sd({duration:mte,onExpire:()=>{Cs&&!rc&&pd(null)}});function yte(){const e=C("pa_remain");if(!qn){e.style.display="none";return}const t=ac(Ol);e.textContent=cc(t),e.style.display="",Y.showDiamonds(t)}function _M(){ks("pa_lives",dd,qn?It:3),yte()}function IM(){return ao("#pa_props .pa-prop")}function m7(e){const t=e?cte(e):null,n=t?.cadre===!0;C("pa_play").classList.toggle("avec-portrait",t!==null),C("pa_portrait").classList.toggle("encadre",n),C("pa_question").classList.toggle("sr-only",n);const o=C("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=lte(e.famille)}function g7(){if(!Cs)return;hd();const e=ute(Ul,Ab);Ql=e,Ab=e.famille,rc=!1,C("pa_question").textContent=e.question,m7(e);const t=C("pa_props");se(t),dte(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>pd(r)),t.append(r)}),p7=performance.now(),pu.resume()}function pd(e){if(!Cs||rc||!Ql)return;rc=!0,pu.pause();const t=Ql,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of IM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(Y.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&wt.mesurer("pansophie",Math.round(performance.now()-p7)),n){Hu++;const r=Ul*(qn?1:Vi(Hu));$M+=r,qn||wb++,hc({gain:r,anchor:C("pa_lecture"),combo:Hu,perfect:!0})}else Hu=0,dd--;qn&&Ol.push(n),_M(),qn||(Ul=Math.min(pte,1+Math.floor(wb/hte))),gte(bte,n?Ya:ps)}function bte(){if(!Cs||!rc)return;(qn?cs(Ol)||Y.ecoule:dd<=0)?xte():g7()}function xte(){Cs=!1,pu.stop(),hd();const e=qn&&!Y.ecoule&&Zl(Ol);fc("pa_result",e),qn?(Y.report(e),C("pa_finalScore").textContent=`${Ol.filter(Boolean).length} / ${qi}`,C("pa_finalLevel").textContent=""):(C("pa_finalScore").textContent=`Score ${$M}`,C("pa_finalLevel").textContent=`Niveau ${Ul}`),C("pa_result").classList.add("show")}function y7(){C("pa_question").textContent="",se(C("pa_props")),m7(null)}function kb(){hd(),qn=Y.active,Ul=qn?Y.level:1,dd=qn?It:3,$M=0,Hu=0,Ol=[],wb=0,Ql=null,rc=!1,Ab=null,Cs=!0,y7(),C("pa_intro").classList.remove("show"),C("pa_play").style.display="",C("pa_result").classList.remove("show"),_M(),pu.start(qn),g7()}function vte(){Cs=!1,pu.stop(),hd(),C("pa_play").style.display="none",C("pa_intro").classList.add("show"),C("pa_result").classList.remove("show"),y7(),Ul=1,dd=3,qn=!1,_M()}function Mte(){Cs=!1,pu.stop(),hd(),C("pa_result").classList.remove("show")}function wte(){pd(null)}function Ate(){if(!Ql)return;const e=IM().find(t=>t.textContent===Ql?.bonne)??null;e&&pd(e)}let VA=!1;function kte(){VA||(VA=!0,C("pa_goBtn").addEventListener("click",kb),pc("pa_againBtn",kb),ir(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return C("pa_result").classList.contains("show")?(e.preventDefault(),C("pa_againBtn").click(),!0):C("pa_intro").classList.contains("show")?(e.preventDefault(),C("pa_goBtn").click(),!0):!1;if(!Cs||rc||!/^[1-4]$/.test(e.key))return!1;const t=IM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),pd(t),!0):!1},{section:"pansophie"}))}const Cte={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:vte,stop:Mte,begin:kb,passer:wte,reussir:Ate},Ce={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},Lte=-Math.SQRT1_2,Ete=-Math.SQRT1_2,Yu=Ce.vitesse*Ce.duree+1;function Ste(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<Yu;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,w=b*b+M*M-e.R*e.R;if(x<0&&w>-.001){const A=x*x-w;if(A>0){const k=-x-Math.sqrt(A);k>1e-6&&k<g&&(g=k,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=Yu){g=Yu-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(Yu);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const A=(s-e.cx)/e.R,k=(i-e.cy)/e.R,L=a*A+c*k;a-=2*L*A,c-=2*L*k,u.coups.push({s:f,ang:Math.atan2(k,A),b:d})}else{const A=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:A}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function b7(e,t=Ce.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=Ste(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Pte(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function x7(e){return e<0||e>=Ce.duree?0:Math.pow(1-e/Ce.duree,1.6)}function v7(e){const t=Ce.clapotis;return[{delai:0,nb:Ce.anneaux,ecart:Ce.ecart,amp0:1,k0:0},{delai:e.retour/Ce.vitesse,nb:t.anneaux,ecart:Ce.ecart*t.ecart,amp0:t.part*(1-Ce.amorti),k0:2}]}function M7(e,t){const n=x7(t);if(n<=0)return[];const o=[],r=Ce.vitesse;for(const s of v7(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>Yu)continue;const u=Ce.encre*s.amp0*Math.pow(Ce.decroit,i)*n;if(u<.004)continue;const f=Math.max(Ce.traitMin,Ce.trait*(1-Ce.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function Tte(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ce.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of M7(e,t)){for(let m=0;m<r;m++)c[m]=Pte(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const w=y.ux*Lte+y.uy*Ete;if(x*=1-Ce.reflets*.5*w,w>.15){const A=Ce.filet;n(!0,d*.9,Math.min(1,Ce.reflets*w*Math.min(1,f*2.6)),y.x-y.ux*A,y.y-y.uy*A,b.x-b.ux*A,b.y-b.uy*A)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function Dte(e,t){const n=Ce.cases,o=Ce.tau,r=Ce.vitesse,s=1-Ce.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of M7(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ce.encre*.3)))*Ce.flex;return i}function Rte(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function Bte(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/Ce.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(A,k,L,E,T)=>{h[A]=k-t/2,p[A]=L-t/2,m[A]=E,g[A]=T},b=(A,k,L,E)=>y(A,k+s*Math.cos(E),L+s*Math.sin(E),-Math.cos(E),-Math.sin(E)),M=[i,c,a,c,i,c,a,c];for(let A=0;A<f;A++){let k=A*d,L=0;for(;L<7&&k>=M[L];)k-=M[L++];L===0?y(A,s+k,0,0,1):L===1?b(A,o-s,s,-Math.PI/2+k/s):L===2?y(A,o,s+k,-1,0):L===3?b(A,o-s,r-s,k/s):L===4?y(A,o-s-k,r,0,-1):L===5?b(A,s,r-s,Math.PI/2+k/s):L===6?y(A,0,r-s-k,1,0):b(A,s,s,Math.PI+k/s)}const x=(A,k,L)=>A<s?-c*(s-A)/s:A>k-s?L+c*(A-(k-s))/s:A-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:A=>{const k=A.x+t/2,L=A.y+t/2,E=A.cote===0?x(k,o,i):A.cote===1?i+c+x(L,r,a):A.cote===2?i+a+2*c+x(o-k,o,i):2*i+a+3*c+x(r-L,r,a);return(Math.round(E/u*f)%f+f)%f}}}const Du=1e3/240;function Fte(e,t){const n=Ce.cadre,{n:o,pas:r}=t,s=Math.ceil(Ce.duree/Du),i=new Float32Array((s+1)*o),a=1-Ce.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let A=-u;A<=u;A++)f.push(Math.exp(-A*A/(2*c*c)));for(const A of v7(e))if(Number.isFinite(A.delai))for(let k=0;k<A.nb;k++){const L=A.amp0*Math.pow(Ce.decroit,k),E=A.delai+k*A.ecart;for(const T of e.rais)for(const P of T.bords){const S=E+P.s/Ce.vitesse;if(S>=Ce.duree)break;const I=Math.round(S/Du)*o,$=t.indice(P),B=L*x7(S)*Math.pow(a,P.b);for(let F=-u;F<=u;F++){const R=I+($+F+o)%o;i[R]=i[R]+B*f[F+u]}}}const d=Du/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let w=1e-9;for(let A=1;A<=s;A++){for(let P=0;P<o;P++){const S=y[P],I=(y[(P+o-1)%o]-2*S+y[(P+1)%o])/(r*r);b[P]=(2*S-g[P]*(1-m)+d*d*(h*I-p*p*S))/(1+m)+i[(A-1)*o+P]*d}const k=Math.min(1,Math.max(0,(Ce.duree-A*Du)/n.fin)),L=k*k*(3-2*k),E=A%2===0;for(let P=0;P<o;P++){const S=b[P]*L;Math.abs(S)>w&&(w=Math.abs(S)),E&&(x[A/2*o+P]=S)}const T=g;g=y,y=b,b=T}for(let A=0;A<x.length;A++)x[A]=x[A]/w*n.creux;return{n:o,pas:Du*2,lignes:M,table:x}}function $te(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let k0=0,kh=!1;function w7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function qM(){kh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function A7(){k0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(k0),k0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),qM()}function k7(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let zd=null;function C7(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(zd?.cle===i)return zd;const a=Bte(e,r,s);return zd={cle:i,contour:a,ondulation:Fte(n??b7(e),a)},zd}function _te(){if(w7())return;const e=k7();e&&C7(e.scene,e.cadre)}function Ite(){if(A7(),w7())return!1;const e=k7();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=b7(e.scene),{contour:p,ondulation:m}=C7(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),w=x.borderTopColor,A=parseFloat(x.borderTopWidth)||1.5,k=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),kh=!0;const L=window.devicePixelRatio||1;t.width=Math.round(i*L),t.height=Math.round(a*L);const E=()=>{d.beginPath();for(let $=0;$<p.n;$++){const B=g[$],F=p.x[$]+p.nx[$]*B,R=p.y[$]+p.ny[$]*B;$===0?d.moveTo(F,R):d.lineTo(F,R)}d.closePath()},T=new Map,P=($,B,F,R,q,_,U)=>{if(F<.004)return;const O=Math.min(1,Math.round(F*48)/48);if(O<=0)return;const N=`${$?1:0}|${B.toFixed(2)}|${O}`;let ee=T.get(N);ee||(ee={papier:$,w:B,a:O,pts:[]},T.set(N,ee)),ee.pts.push(R,q,_,U)},S=performance.now(),I=()=>{const $=performance.now()-S;if(d.setTransform(L,0,0,L,0,0),d.clearRect(0,0,i,a),$>=Ce.duree){k0=0,n.classList.remove("sur-echo"),qM();return}d.setTransform(L,0,0,L,u*L,f*L),d.save(),kh&&($te(m,$,g),E(),d.clip()),T.clear(),Tte(h,$,P),d.lineCap="butt",d.lineJoin="round";for(const N of T.values()){d.strokeStyle=N.papier?xn(k,N.a):xn(b,N.a),d.lineWidth=N.w,d.beginPath();const ee=N.pts;let ae=NaN,G=NaN;for(let Q=0;Q<ee.length;Q+=4)(ee[Q]!==ae||ee[Q+1]!==G)&&d.moveTo(ee[Q],ee[Q+1]),ae=ee[Q+2],G=ee[Q+3],d.lineTo(ae,G);d.stroke()}d.restore(),kh&&(E(),d.strokeStyle=xn(w,1),d.lineWidth=A,d.stroke());const B=n.getBoundingClientRect(),F=B.width/s.width||1,R=(B.left+B.width/2-r.left)*c-u,q=(B.top+B.height/2-r.top)*c-f,_=(B.width-M*F)/2*c,U=Dte(h,$),O=Ce.contour;d.beginPath();for(let N=0;N<=O;N++){const ee=-Math.PI+2*Math.PI*N/O,ae=_-Rte(U,ee)*F;N===0?d.moveTo(R+ae*Math.cos(ee),q+ae*Math.sin(ee)):d.lineTo(R+ae*Math.cos(ee),q+ae*Math.sin(ee))}d.closePath(),d.strokeStyle=xn(b,1),d.lineWidth=M*F*c,d.stroke(),k0=requestAnimationFrame(I)};return I(),!0}const qte=[[2e3,3200],[3400,5e3],[5200,6800]],JA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let ip="A",xs=0,Er="idle";function Rr(e){Er=e,C("pstage").dataset.phase=e}let WA=0,Nl=3,is=0,Nt=!1,Xu=1,na=0,Ch=0,sc=[],Cb=[];const ap=new Set;function UM(e,t){const n=setTimeout(()=>{ap.delete(n),e()},t);ap.add(n)}let Lh=null;function L7(e,t){OM(),Lh=setInterval(e,t)}function OM(){Lh!==null&&(clearInterval(Lh),Lh=null)}function Ls(){for(const e of ap)clearTimeout(e);ap.clear(),OM()}function Ute(){if(Nt){const e=JA[Y.level-1]??JA[0],t=Cb[Math.min(Cb.length-1,is)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return is<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:is<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Ote(){const e=D("pRemain");if(!e)return;if(!Nt){e.style.display="none",e.textContent="";return}const t=ac(sc);e.textContent=cc(t),e.style.display="",Y.showDiamonds(t)}function QM(){C("pHudRounds").textContent=String(is);const e=D("pHudRoundsWrap");e&&(e.style.display=Nt?"none":""),ks("pLives",Nl,Nt?It:3),Ote()}function E7(){Ite()||qa(C("pwave"),"go")}function Qte(){qa(C("psquare"),"pulse")}function gl(e){return(e/1e3).toFixed(2).replace(".",",")}function NM(){Ls(),Rr("countdown");const e=Ute();ip=e.blind?"B":"A",Xu=e.mul,na=e.tol,xs=e.lo+Math.floor($e()*(e.hi-e.lo+1)),C("pstart").style.display="none",C("pHud").style.display="",C("presult").classList.remove("show"),C("pstage").classList.add("show"),C("psquare").classList.remove("pulse"),C("pinstr").textContent=Nt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;C("pnum").textContent=String(t),L7(()=>{t--,t>=1?(C("pnum").textContent=String(t),_te()):(OM(),Nte())},Nt?1e3:760)}function Nte(){Rr("target"),C("pinstr").textContent="",C("psquare").classList.remove("pulse"),C("pnum").textContent=ip==="A"?gl(0):"",E7();const e=Date.now();ip==="A"&&L7(()=>{const t=Date.now()-e;t<xs&&(C("pnum").textContent=gl(t))},40),UM(Gte,xs)}function Gte(){Ls(),Rr("wait"),ip==="A"&&(C("pnum").textContent=gl(xs)),Qte(),UM(()=>{C("pnum").textContent="",Rr("ready")},600)}function HA(){if(Er==="ready")Rr("running"),C("pnum").textContent="",E7(),WA=Date.now();else if(Er==="running")Rr("result"),GM(Date.now()-WA);else return!1;return!0}function jte(e,t){const n=C("prows");se(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function zte(e,t,n,o){const r=C("prows");se(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${gl(xs)} s · toi ${gl(n)} s · écart ${i}${gl(Math.abs(o))} s${a}`,r.append(s,c)}function GM(e){Ls();const t=e-xs,n=Math.abs(t)/xs;let o,r="";if(na>0){const i=Math.abs(t);i<=na*.2?(o="Parfait",r="good"):i<=na*.4?(o="Excellent",r="good"):i<=na*.7?o="Bien":i<=na?o="Presque":o="Loin"}else n<=.04*Xu?(o="Parfait",r="good"):n<=.08*Xu?(o="Excellent",r="good"):n<=.15*Xu?o="Bien":n<=.25*Xu?o="Presque":o="Loin";is++;const s=o!=="Loin";if(Y.signaler(s?"manche-gagnee":"manche-ratee"),s&&wt.mesurer("parfait",Math.abs(t)),s?(Ch++,hc({scoreEl:C("pHudRounds"),scoreValue:is,host:C("pHud"),combo:Nt?0:Ch,anchor:C("psquare"),perfect:o==="Parfait",tone:"good"})):(Ch=0,Nl--,dc(C("pHud"))),Nt&&sc.push(s),QM(),Nt){const i=na*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));jte(s,a)}else zte(o,r,e,t);if(C("pstage").classList.remove("show"),C("presult").classList.add("show"),C("pinstr").textContent="",Nt){UM(()=>{cs(sc)?S7():NM()},ps);return}C("pnextBtn").textContent=Nl<=0?"Voir le score":"Suivant"}function S7(){Ls(),qM(),Nt||C("presult").classList.remove("show");const e=Nt&&Zl(sc);fc("pOver",e),Nt?(Y.report(e),C("pOverScore").textContent=`${sc.filter(Boolean).length} / ${qi}`):C("pOverScore").textContent=`${is} instants saisis`,C("pOver").classList.add("show")}function Vte(){Ls(),Rr("idle"),Nl=3,is=0,sc=[],QM(),C("pHud").style.display="none",C("pOver").classList.remove("show"),C("pstart").style.display="",C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pnum").textContent="",C("pinstr").textContent="",C("psquare").classList.remove("pulse")}function Jte(){Ls(),A7(),Rr("idle"),C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pOver").classList.remove("show"),C("pHud").style.display="none",C("pstart").style.display="",C("pnum").textContent="",C("pinstr").textContent="",C("parfait").classList.remove("pdefi")}function Lb(){Nt=Y.active,sc=[],Nl=Nt?It:3,is=0,Ch=0,Cb=Ht(qte),C("parfait").classList.toggle("pdefi",Nt),QM(),NM()}let YA=!1;function Wte(){YA||(YA=!0,C("pgoBtn").addEventListener("click",Lb),C("pnextBtn").addEventListener("click",()=>{Nl<=0?S7():NM()}),pc("pOverAgain",()=>{C("pOver").classList.remove("show"),Lb()}),er("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||HA()&&e.preventDefault()}),ir(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Er!=="ready"&&Er!=="running"?!1:(e.preventDefault(),HA(),!0),{section:"parfait",allowWhileTyping:!0}),ex(()=>{Er!=="idle"&&Ls()}))}function Hte(){!Nt||Er==="idle"||Er==="result"||(Ls(),Rr("result"),GM(xs*3))}function Yte(){!Nt||Er==="idle"||Er==="result"||(Ls(),Rr("result"),GM(xs))}const Xte={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:Vte,stop:Jte,begin:Lb,passer:Hte,reussir:Yte},Kte=.995,Eb=e=>parseFloat(e)||0;function cp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){cp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&cp(n,t))}return t}function Zte(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Eb(t.borderTopWidth),{bas:o}=cp(e,{haut:1/0,bas:n});return o>n?o-n+Eb(t.paddingBottom):0}function ene(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Eb(getComputedStyle(n).paddingBottom):0)}function tne(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=cp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function nne(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=ene(e),o=Zte(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Kte)return;const s=Math.round(tne(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let XA=!1;function one(){if(XA)return;XA=!0;const e=ao(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=nne(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||DY(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Bn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Zi=1/240,KA=.25,rne=12;class P7{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Bn.longueur*o/Bn.segments;this.reprendre(Array.from({length:Bn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>KA&&(this.t=t-KA);this.t+Zi<=t;)this.t+=Zi,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Bn.segments,i=Bn.longueur*n/s,a=Math.max(0,1-Bn.air*Zi),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Bn.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Zi*Zi,f.y+=h+Bn.poids*n*Zi*Zi}for(let u=0;u<rne;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Bs=e=>Math.round(e*100)/100;function T7(e){if(e.length<2)return"";const t=e;let n=`M${Bs(t[0].x)} ${Bs(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Bs(t[r].x)} ${Bs(t[r].y)} ${Bs(s.x)} ${Bs(s.y)}`}const o=t[t.length-1];return`${n}L${Bs(o.x)} ${Bs(o.y)}`}function sne(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Bn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(T7(t))),e.beginPath(),e.arc(r.x,r.y,Bn.epais*Bn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const el={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},Eh={tenu:0,souplesse:.5,suit:1.4},Ku=[12,18.5],ine=12-2.6,po={trait:1,tranche:.7,ecrit:.6},lp=new WeakSet,Sb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return lp.add(n),n},Vd=([e,t])=>[24-e,t],jM=e=>{const t=[Vd(e[0]),Vd(e[1]),Vd(e[2]),Vd(e[3])];return lp.has(e)&&lp.add(t),t},ane=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],ZA=[ane,Sb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Sb([12,20.8],[12,16.2])],e6=[Sb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],up=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],t6=[jM(up[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],cne=[[12,20.8],[12,22.4]],lne=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],D7=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},une=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},R7=e=>e*e*(3-2*e),n6=e=>Math.max(0,Math.min(1,e));function W2(e,t){const n=[];for(const o of e){const r=lp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(D7(o,s/r))}return t&&n.pop(),n}function B7(e){const t=n6(Math.abs(e-Ku[0])/ine);return R7(n6((t-Eh.tenu)/(1-Eh.tenu)))**Eh.souplesse}function F7([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-Ku[0],s=t-Ku[1],i=Math.cos(o),a=Math.sin(o);return[Ku[0]+r*i-s*a,Ku[1]+r*a+s*i]}const H2=(e,t)=>F7(e,t*B7(e[0]));function fne(){const e=up[0],t=e[3],n=une(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+el.descente];return[r,[r[0],r[1]+el.galbeCol],[t[0]+n[0]/o*el.galbeEcrit,t[1]+n[1]/o*el.galbeEcrit],t]}const $7=fne(),dne=jM($7);function o6(e,t){const n=t*B7(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(F7(D7(e,s),n*s**Eh.suit))}return o}function _7(e,t){const n=(c,u,f=!1)=>({pts:W2(c,f).map(d=>H2(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:W2(c.map(jM),f).map(d=>H2(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:W2([c],!1).map(f=>H2(f,-t)),k:u,ferme:!1}),s=[n(ZA,po.trait,!0),o(ZA,po.trait,!0),...e6.map(c=>n([c],po.tranche)),...e6.map(c=>o([c],po.tranche)),...up.slice(1).map(c=>n([c],po.ecrit)),...t6.slice(1).map(c=>r(c,po.ecrit))],i=o6($7,e),a=o6(dne,-t);return{pages:s,ecrits:[n([up[0]],po.ecrit),r(t6[0],po.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function I7(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*R7(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const r6=e=>Math.round(e*1e3)/1e3;function Kr(e,t=!1){return"M"+e.map(n=>`${r6(n[0])} ${r6(n[1])}`).join("L")+(t?"Z":"")}const Gr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},s6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],i6=1.5*24/Gr.taille,a6=[12,22.4],hne=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,pne=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function c6(e,t=!1){const n={dy:0,aile:0,reflets:s6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Gr.soufflePeriode)*pne(0,.8,e);n.dy=-3*o,n.aile=Gr.pages*o;const r=e-Gr.premierReflet;if(r>=0){const s=r%Gr.periode;s6.forEach((i,a)=>{const c=(s-a*Gr.refletEcart)/Gr.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+hne(c)*(i.a-i.de),long:Gr.refletLong*i.l})})}return n}let Pb=!1,l6=0,Jd=!1;const Wd=new P7;let Sh=null;function mne(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Gr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),gne(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let u6=0;function gne(e,t){if(t===u6)return;u6=t;const n=_7(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Kr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Kr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Kr(I7(i,i6,i6*po.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Kr(n.gomme,!0))}function yne(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:a6[0]+a.x*o,y:a6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",T7(r)),s?.setAttribute("stroke-width",String(Bn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Bn.epais*Bn.noeud*o))}function bne(e){Sh=e}function xne(e,t){if(e&&!Pb&&(l6=t,Jd=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Sh&&!Jd?Wd.reprendre(Sh,{x:0,y:0},0):Wd.pendre({x:0,y:0},0),Sh=null),Pb=e,!e)return;const n=(t-l6)/1e3;mne(c6(n,Jd)),Jd||Wd.avancer(n,o=>({x:0,y:c6(o).dy})),yne(Wd.points())}function vne(){Pb=!1}const Ko={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},q7="http://www.w3.org/2000/svg",Mne="retour",Ru="RETOUR",ic=11,f6=1.3,wne=.2*11,Ane=[3.7,13,22.1,32.1,42.5,52.5],kne=56.2,U7=e=>e*e*(3-2*e),d6=e=>1-(1-e)**3,tl=e=>Math.max(0,Math.min(1,e)),Tb=e=>e*Math.PI/180;function Cne(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function Lne(){return Math.min(Ko.largeur,Ko.largeur*(1-Math.cos(Tb(Ko.ouverture))))}function h6(e,t){const n=Ko,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=ic+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*Lne(),vy:a+n.fuiteY*n.hauteur}}function Ene(e,t){const n=Ko,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:ic};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:ic};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Sne(e,t,n,o){const r=Ko;if(o<0)return{x:e.lettres[t],y:ic,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=tl((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-U7(tl((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function Zu(e){return{angle:Ko.ouverture,lettres:e.lettres.map(t=>({x:t,y:ic,sx:1,sy:1,opacite:1,dedans:!1}))}}function O7(e){return Math.max(...e.map((t,n)=>n*Ko.decalage+t.duree))}function Pne(e){const t=Ko;return O7(e)+t.fermeture*1.9+t.tenue+t.reouverture}function Tne(e,t,n){const o=Ko,r=O7(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return Zu(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Sne(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:ic,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-tl((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*tl((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=tl((n-a)/o.reouverture);return{angle:o.ouverture*d6(u),lettres:e.lettres.map(f=>({x:f,y:ic-o.revient*(1-d6(u)),sx:1,sy:1,opacite:U7(tl(u*1.4-.25)),dedans:!1}))}}function Eo(e,t){const n=document.createElementNS(q7,e);return n.setAttribute("class",t),n}function Fs(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Dne=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Rne(e){const t=Ko;se(e),e.setAttribute("aria-label",Mne);const n=document.createElementNS(q7,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Eo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Eo("rect","");o.append(s);const i=Eo("rect","porte-embrasure"),a=Eo("g","porte-lettres"),c=Eo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...Ru].map(T=>{const P=Eo("text","porte-lettre");return P.textContent=T,P}),f=Eo("path","porte-trait"),d=Eo("path","porte-trait"),h=Eo("circle","porte-poignee"),p=Eo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Ane,g=kne;function y(){const T=Eo("text","porte-lettre porte-mesure");n.append(T);const P=I=>(T.textContent=I,T.getComputedTextLength?.()??0),S=P(Ru);if(S>0){const I=Number.parseFloat(getComputedStyle(T).letterSpacing),$=Number.isFinite(I)?I:wne;g=S-$,m=[...Ru].map((B,F)=>P(Ru.slice(0,F))+(P(Ru[F])-$)/2)}T.remove()}let b=h6(g,m),M=[],x=0;function w(){b=h6(g,m),M=b.lettres.map((S,I)=>Ene(b,I)),x=Pne(M);const T=t.perspective*t.largeur*Math.sin(Tb(t.ouverture)),P=b.yB+T+t.trait;Fs(n,{viewBox:`0 0 ${b.large} ${P}`,width:b.large*f6,height:P*f6})}function A(T){const{x0:P,xR:S,yT:I,yB:$}=b,B=Tb(T.angle),F=S-t.largeur*Math.cos(B),R=t.perspective*t.largeur*Math.sin(B),q=Math.max(0,Math.min(F,S)-P);Fs(i,{x:P,y:I,width:q,height:t.hauteur}),Fs(s,{x:P-30,y:I-3,width:q+30,height:t.hauteur+6}),Fs(d,{d:`M${S} ${I}L${S} ${$}L${F} ${$+R}L${F} ${I-R}Z`}),Fs(f,{d:Cne(P,S,F,I,$)});const _=Math.abs(S-F)/t.largeur,U=.2,O=F+(S-F)*U,N=I-R*(1-U),ee=N+($+R*(1-U)-N)*t.poigneeY,ae=_>=.2;Fs(h,{cx:O,cy:ee,r:t.poigneeEpais*.75,opacity:ae?1:0}),Fs(p,{x1:O,y1:ee,x2:O+(Math.sign(S-F)||1)*t.poignee*_,y2:ee,"stroke-width":t.poigneeEpais,opacity:ae?1:0}),u.forEach((G,Q)=>{const X=T.lettres[Q],te=X.dedans?c:a;G.parentNode!==te&&te.append(G),Fs(G,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let k=0,L=!1;const E=Ui({step(){k+=1},draw(){const T=k*1e3/ar-t.premier,P=T<0?-1:T%t.periode,S=P<0||P>=x;S&&L||(L=S,A(S?Zu(b):Tne(b,M,P)))}});return w(),A(Zu(b)),{demarrer(){y(),w(),A(Zu(b)),k=0,L=!0,!Dne()&&!E.running&&E.start()},arreter(){E.stop(),A(Zu(b))}}}const fp="http://www.w3.org/2000/svg",bf=" ",as={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Bne={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},e0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let xi=!1,xf=null,Gl="pixele",Qs=null,wa="",zM=null,Q7=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Bu(e,t,n){const o=document.createElementNS(fp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Un=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),$i=(e,t,n)=>`${Un(e)} ${e>1?n:t}`;function dp(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const Fne=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function $ne(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const _ne=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Ine(){const e=ue("div","carnet-vol"),t={duree:n0(jS),score:n0("zephyr"),distance:n0(GS)},n=wt.dernierVol;for(const[o,r]of Fne){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?$ne(a,s):o==="distance"?a.append(Un(s),ue("small","","m")):a.textContent=Un(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ue("div",u?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?_ne(c):o==="distance"?`${Un(c)} m`:Un(c);f.append(d,ue("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${bf}: ${p}`)),i.append(f)}e.append(i)}return e}function qne(){const{n:e,nuls:t}=wt.vols;if(e===0)return null;const n=`sur${bf}${Un(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Un(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function N7(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&wa&&(wa="",hp()),VM(e),C("carnetFermer").focus({preventScroll:!0})}),o}function G7(){const e=new Map(pr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:wt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Une(e){if(e==="pixele"){const t=G7().titres.length;return["films",t>0?$i(t,"titre","titres"):"titres"]}if(e==="carte"){const t=wt.reconnus("carte").length;return["pays",t>0?$i(t,"pays","pays"):"pays"]}return null}const One=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Qne(){const e=ue("div","carnet-liste");for(const t of xl){const n=wt.niveaux(t),o=ue("div",t===Gl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",_y[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Gl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${_y[t]}, ${$i(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=Une(t);a&&i.append(N7(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ue("i",One(u)));o.append(i,c),o.addEventListener("click",()=>jne(t)),e.append(o)}return e}function Nne(e,t){const{haut:n,rayon:o,bord:r}=e0,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*e0.pas],c=document.createElementNS(fp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(Bu("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(Bu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/e0.grains-.1}`}));else{const m=u.gagnes>0;c.append(Bu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Bu("circle","carnet-coeur",{cx:d,cy:h,r:e0.coeur}))}const p=Bu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function j7(){const e=D("carnetMontee");e&&(se(e),e.append(Nne(wt.niveaux(Gl),e.clientWidth||e0.largeur)))}const Fu=e=>`moy. ${Un(e/1e3,1)}${bf}s`,Gne={pixele:Fu,memoire:Fu,carte:Fu,compte:Fu,pansophie:Fu,code:e=>`${Un(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${bf}${Un(e/1e3,2)}${bf}s`};function z7(){const e=C("carnetDetail");se(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of wt.niveaux(Gl)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",$i(o.joues,"joué","joués")),ue("span","",$i(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",Gne[Gl](o.moyenne)))),n.append(r)}e.append(t,n),j7()}function jne(e){Gl=e;for(const t of ao(".carnet-jeu",C(as.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}z7()}function zne(){const e=C(as.stats);se(e);const t=ue("div","carnet-sous-vol"),n=qne();n&&t.append(n),t.append(N7("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(Ine(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(Qne(),s),e.append(o,r),z7()}function Vne(){const e=C(as.films);se(e);const{titres:t,annees:n}=G7();if(t.length===0){dp(e,"Aucun titre",` reconnu sur ${Un(pr.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}dp(e,$i(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Un(pr.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Jne(e){const t=SP(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(fp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(fp,"path");return c.setAttribute("d",t.d),a.append(c),a}function hp(){const e=C(as.pays);se(e);const t=new Set(wt.reconnus("carte")),n=Qs?Qs.filter(i=>t.has(i.fr)).length:t.size,o=Qs?` sur ${Un(Qs.length)}`:"",r=n>0?dp(e,$i(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):dp(e,"Aucun pays",` reconnu${o}`);if(wa&&t.has(wa)&&r.append(` · ${wa}`),!Qs)return;const s=ue("div","carnet-pays carnet-corps");for(const i of Qs){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Jne(i)),a.addEventListener("click",()=>{wa=i.fr;const c=e.scrollTop;hp(),e.scrollTop=c}),s.append(a)}e.append(s)}function Wne(){const e=C(as.jour);se(e);const t=ue("div","carnet-jour"),n=ii.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Un(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${$i(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{pp(),ii.armer(),Q7()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function VM(e,t=!0){const n=as[e??"stats"],o=as[xf??"stats"],r=C(n);if(!(n===o&&r.classList.contains("ouverte"))){C("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(as)){const i=C(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,xf=e,C("carnetTitre").textContent=Bne[e??"stats"]}}function p6(){const e=xf;e&&(VM(null),C(as.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Hne(){return xi}function JM(e){xne(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Yne(){const e=D("carnet");xi||!e||(xi=!0,wa="",zne(),Vne(),hp(),Wne(),Qs||EP().then(t=>{Qs=t,xi&&hp()},()=>{}),VM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),zM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function pp(e=!1){if(!xi)return;xi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),zM?.arreter(),vne(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Xne(e){Q7=e;const t=C("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Yne()}),zM=Rne(C("carnetFermer")),C("carnetFermer").addEventListener("click",()=>{xf?p6():pp(!0)}),window.addEventListener("resize",()=>{xi&&j7()}),ir(n=>!xi||n.key!=="Escape"?!1:(xf?p6():pp(!0),!0),{section:"home",priority:1})}const Hd={fenetre:450,appui:120,lent:400};function m6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Kne{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Hd.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Hd.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Hd.fenetre&&r.t<=t-Hd.appui);return o.length?m6(o):n.length?m6(n):null}}const Ph=3e3,V7=1.2,Db=60,$s=20,Vr=.75,vf=42*Vr,J7=23*Vr;function Zne(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const eoe=(()=>{const e=Zne(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<Ph-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=vf/Vr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Vr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Vr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Vr});else{const c=(25+e()*33)*Vr,u=(9+e()*9)*Vr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function toe(e,t){return((e.x-t)%Ph+Ph)%Ph-Db}function W7(e,t){const n=[];for(const o of eoe){const r=toe(o,e);r<-Db||r>t+Db||n.push({...o,x:r})}return n}function g6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function y6(e,t,n,o){for(const r of W7(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+J7;e.fillStyle=At;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+vf,i+c*a),e.lineTo(s+vf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=H,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")g6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Vr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&g6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Pc=.5;class noe{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*$s)*Pc),u=Math.ceil((n+2*$s)*Pc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(Pc,0,0,Pc,$s*Pc,$s*Pc),a.globalAlpha=1,a.clearRect(-$s,-$s,t+2*$s,n+2*$s),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),y6(a,n,t,o)):y6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Oe=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},jl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,zl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},ooe=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function H7(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const vo={descente:56,remontee:38,pose:40},md=(()=>{let e=0;const t={};for(const n of Object.keys(vo))t[n]=e,e+=vo[n];return t.fin=e,t})(),roe=md.fin,b6=440,x6=22,soe=.82;function Y7(e,t){const n=md,o=-t*soe;if(e<n.remontee){const r=e/vo.descente;return b6+(o-b6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/vo.remontee;return o+(x6-o)*zl(r)}if(e<n.fin){const r=(e-n.pose)/vo.pose;return x6*(1-zl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function ioe(e,t){const n=H7(),o=md;if(n.saut=Y7(e,t),e<o.remontee){const r=e/vo.descente,s=Oe((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/vo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Oe(r),n.sy=.96+.04*Oe(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/vo.pose,s=1-Oe(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function aoe(e,t){const n=md,o=[],r=Y7(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Oe(e/vo.descente*1.6):1-Oe((e-n.remontee)/vo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(vo.remontee+vo.pose);o.push([0,1/(1+Math.max(0,r)/70),Oe((s-.4)/.6)])}return o}const Tc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function coe(e){const t=(e%400+400)%400;let n=0;for(;n+1<Tc.length&&Tc[n+1][0]<=t;)n++;const o=Tc[(n+Tc.length-1)%Tc.length][1],[r,s]=Tc[n],i=Oe((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function v6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Rb=170,X7=300,Th=34;function loe(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(v6(e%197),v6(e%431-14)),peur:0,regard:coe(e),rieur:!1};if(t&&e>=Rb){const r=(e-Rb)%X7;if(r<10){const s=Oe(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<Th){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<Th+10){const s=Math.sin(Math.PI*(r-Th)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const Tn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},WM=Math.PI/2;function uoe(e){return-WM*ooe((e-Tn.rotation)/Tn.rotationDuree)}const foe=!1;function K7(e,t){return 0}function doe(e){const t=(n,o)=>({k:jl(n/Tn.flecheTrace),alpha:1-Oe((n-o)/14)});if(e>=Tn.fleche&&e<Tn.flecheFin+14)return t(e-Tn.fleche,Tn.flecheFin-Tn.fleche);if(e>=Tn.rappel){const n=(e-Tn.rappel)%Tn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function Z7(e){return e===270||e===-90?1:-1}const oa={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function eT(e,t=Math.random){const n=()=>({tours:Math.min(oa.toursMax,Math.floor(t()*(oa.toursMax+1)))+.25,duree:Math.round(oa.dureeMin+t()*(oa.dureeMax-oa.dureeMin))});return{oiseau:{...n(),tours:oa.oiseau},lettres:Array.from({length:e},n)}}function hoe(e){return 1-(1-Math.max(0,Math.min(1,e)))**oa.freinage}function tT(e,t,n=.25){return t*n*4*WM*(1-hoe(e))}const nT={ecart:5};function poe(e){return Math.max(0,...e.lettres.map((t,n)=>n*nT.ecart+t.duree))}function moe(e,t,n,o){return tT((t-e*nT.ecart)/o.duree,n,o.tours)}const Bb=34;function goe(e,t,n){return(e+t*WM)*(1-zl(n/Bb))}const yoe=34;function boe(e,t,n){if(!(n||!(t>=0&&t<yoe))){if(t<7){const o=jl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const mp=60;function xoe(e){return e===null||e<=0?1:1-2*Oe((e-10)/35)}function HM(e,t){return t.h>0?e.h/t.h:1}function voe(e,t,n,o){const r=HM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of W7(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+vf):d.x;f.push({t:"gate",x:i(p),w:vf/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+J7)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function Moe(e,t){return V7/HM(e,t)}function woe(e,t,n){const o=HM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Aoe(e){return zl(e/mp)}function koe(e){return Oe((e-mp*.4)/(mp*.6))}const Dt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function oT(){const e=Dt.touche-Dt.entre,t=Dt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Dt.entre,plane:Dt.entre+e*.38,freine:Dt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const rT=(22.4-12)/24,lo=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function Y2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function Yd(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function M6(e){const t=Dt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Dt.ecart+n:e.oiseau.gauche-Dt.ecart-n,a={x:e.cible.x+8*Dt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function Coe(e){return[[e.entre,Dt.battements],[e.plane-.06,Dt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function Loe(e){return[[e.entre,Dt.ailes],[e.plane-.06,Dt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Dt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function Eoe(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Dc=1/240;class Soe{constructor(t){this.scene=t}horaire=oT();signature="";phases=[];parcours=[];longueurs=[];ficelle=new P7;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+rT*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=Coe(n),r=Math.ceil((n.fin-n.entre)/Dc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Dc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*lo(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Dc,a+=2*Math.PI*Y2(o,g)*Dc}const u=i[Math.round((n.touche-n.entre)/Dc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=M6(this.scene),d=[0];let h=Yd(f,0);for(let m=1;m<=400;m++){const g=Yd(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Dc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=M6(o),i=Dt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=Yd(r,c);const d=Yd(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=Y2(Loe(n),t);t>n.freine+.08&&t<n.touche&&(p=Dt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=Y2(Eoe(n),t)+p*Math.sin(h);const g=i*26*lo(n.touche-.02,n.touche+.06,t)*(1-lo(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const w=.18-.1*lo(n.freine-.05,n.freine+.15,t);f+=w*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-lo(n.freine-.1,n.freine+.1,t)),b+=-13*lo(n.freine-.06,n.freine+.2,t)*(1-lo(n.touche-.1,n.touche,t));const A=lo(n.plane-.05,n.plane+.15,t)*(1-lo(n.freine-.15,n.freine,t))*lo(o.nom.bas+20,o.nom.bas+110,f),k=2*Math.PI*(t-n.plane)/1.4;u+=Dt.balance*Math.sin(k)*A,b+=7*Math.cos(k)*A,y+=5*Math.cos(k)*A,m-=5*Math.cos(k)*A}else{const w=(E,T)=>t>=E?T*Math.exp(-(t-E)/.08)*Math.cos((t-E)*30):0,A=w(n.touche,.14)+w(n.reTouche,.08);x=1-A,M=1+.6*A;const k=(E,T,P)=>t>=E?T*Math.exp(-(t-E)/.28)*Math.sin((t-E)*P):0;if(b=k(n.touche,-11*i,13)+k(n.reTouche,Dt.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const E=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*E*E*(3-2*E),f=o.cible.y-9*i*4*E*(1-E)}else u=o.cible.x,f=o.cible.y;const L=lo(n.repos,n.fin,t);b*=1-L,M=1+(M-1)*(1-L),x=1+(x-1)*(1-L)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const w=lo(n.repos,n.fin,t);y*=1-w,m*=1-w}return{x:u,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let w6=null;function Poe(){return typeof Path2D>"u"?null:(w6??=lne.map(e=>new Path2D(e)),w6)}let Rc=null;function Toe(e){return Rc??=document.createElement("canvas"),(Rc.width!==e.width||Rc.height!==e.height)&&(Rc.width=e.width,Rc.height=e.height),Rc.getContext("2d")}function Doe(e,t,n,o,r){const s=Poe();if(!s||t.fini)return;const i=Toe(e.canvas);if(!i)return;const a=n/24,c=o/a,u=w=>{w.strokeStyle=r,w.fillStyle=r,w.lineCap="round",w.lineJoin="round",w.translate(t.x,t.y+rT*n),w.rotate(t.rot*Math.PI/180),w.scale(t.ex*a,t.ey*a),w.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),u(i);const M=_7(t.aG,t.aD);for(const w of M.pages)i.lineWidth=c*w.k,i.stroke(new Path2D(Kr(w.pts,w.ferme)));i.lineWidth=c*po.tranche,i.stroke(new Path2D(Kr(cne))),i.globalCompositeOperation="destination-out";const x=new Path2D(Kr(M.gomme,!0));i.lineWidth=c+2*el.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),u(e),e.lineWidth=c*po.ecrit;for(const w of M.ecrits)e.stroke(new Path2D(Kr(w.pts)));for(const w of M.bords)e.fill(new Path2D(Kr(I7(w,c,c*po.ecrit),!0)));e.translate(0,el.descente),e.lineWidth=c;for(const w of s)e.stroke(w);e.restore()}const go={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Roe='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Boe=44,sT=30,iT=34,aT=9;(go.texte.length-1)*aT+sT+iT;function Foe(e,t){return`${e.poids} ${t}px ${Roe}`}function cT(e,t,n){e.font=Foe(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function A6(e,t,n,o,r){const s=cT(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function k6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=cT(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*aT,p=Math.max(0,Math.min(1,h/Boe)),m=Math.max(0,Math.min(1,(h-sT)/iT)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=u,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=H,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=H,e.fillText(d,M,n))};if(e.save(),b!==0){const w=r*.36;e.translate(u+y/2,n-w),e.rotate(b),e.translate(-(u+y/2),-(n-w))}x(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const Zr=3,Mf=20,C6=Mf+md.remontee,Vl=Mf+roe,X2=oT().fin*60,lT=Vl-30,$oe=12,_oe=72,uT=60,Ioe=40,qoe=90,Qe={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let vi=null,Br=null,Fb=null,fT=0,ce=0,we="repos",Re=!1,gp=0;const _t=1/0;let Jl=_t,Wl=_t,sr=_t,C0=-1,yp=0,dT=Math.random,Ia=eT([...go.texte].length,dT),wf=0,bp=0,K2=null,Zo=_t,Um=_t,gd=_t,yd=_t,xp=_t,Om=!1,vp=null,Xn=null,Mi=null,Mo=null,Qo={x:0,y:0},Af=!1,kf=!1,Zn=null,L0=!1,wo=!1,YM=_t,Qm=0,Dh=1,$b=0,E0=null,Cf=!1,wi=null,Lf=!1;function vs(){return typeof matchMedia=="function"&&matchMedia($f).matches}function Uoe(){if(!wo)return null;if(wi)return wi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Ooe=56;function An(){const e=Br?.width??0,t=Br?.height??0,n=t>e,o=t/2,r=Uoe();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Ooe:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function hT(e){return e.h/2-11*Zr-(e.port?56:22)}function pT(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Br||!t)return null;const n=Br.ctx,o=go.taille*e.titreEch,r=A6(n,e.cx,go,o,0),s=A6(n,e.cx,go,o,[...go.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*Zr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function L6(e,t){if(!Re&&e<Mf)return null;let n=t.cx,o=t.cy,r=Zr,s;Re?s=H7():e<Vl?s=ioe(e-Mf,hT(t)):s=loe(e-Vl,we==="repos"),n+=s.dx,Re||boe(s,e-Jl,vs());let i=0;if(e>=Wl&&e<sr){const h=e-Wl;i=K7();const p=(h-Tn.rotation)/Tn.rotationDuree;!Re&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-sr;if(a>=0&&!Re&&foe){i=goe(yp,C0,a);const h=Math.abs(yp+C0*(Math.PI/2));if(h>.1&&a<Bb){const p=a/Bb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Oe(p*1.4)))}}else if(a>=0&&!Re&&a<Ia.oiseau.duree){const h=a/Ia.oiseau.duree;i=tT(h,C0,Ia.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Oe((h-.75)/.25))}we==="calibre"&&e>=Zo&&(n+=Qo.x,o+=Qo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Qo.x,Qo.y)/12)));const c=e-gd;!Re&&c>=0&&c<uT&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-yd;if(f>=0&&Xn)if(f<Qe.elan){const h=Oe(f/Qe.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Qe.elan)/(Qe.pose-Qe.elan)),p=zl(h);n=Xn.de.x+(Xn.vers.x-Xn.de.x)*p,o=Xn.de.y+(Xn.vers.y-Xn.de.y)*p,r=Zr+(1-Zr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-Oe(h*2)}let d=o+s.dy*(r/Zr)-s.saut*(r/Zr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function Qoe(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=H,$p(e,t.o.queue),e.fill(),t.o.rieur?ZR(e):If(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Noe(e,t,n){if(t.ombre<=0)return;const o=ce-Mf;if(!Re&&o>=0&&ce<Vl){for(const[i,a,c]of aoe(o,hT(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Zr),3.6*s*(t.s/Zr),0,0,7),e.fill(),e.restore()}function Goe(){const e=[],t=Math.min(Jl,ce);for(let n=Vl+Rb+Th;n<t;n+=X7)e.push([n,.45]);return vs()||e.push([Jl+24,.35]),e}function joe(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Goe()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=At;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*jl(i)*(.6+u*.3)),n-2-6*jl(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function zoe(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function Voe(e,t){if(ce<Wl)return;const n=(1-wf)*(1-Math.min(1,Math.max(0,ce-sr)/10));if(n<=0)return;const o=ce-Wl,r=Re?-Math.PI/2:uoe(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=H,e.lineWidth=1,e.lineCap="round";const a=Re?1:Math.min(1,o/Tn.trace);if(e.setLineDash([a*640,9999]),zoe(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Re?1:Oe((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=sr)return;const c=Re?{k:1,alpha:1}:doe(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=H,e.fillStyle=H,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*Oe((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function Joe(e,t){if(we==="calibre"&&ce>=Zo){const r=ce-Zo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=H,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*jl(a),0,7),e.stroke(),e.restore()}return}const o=ce-gd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Oe(r),e.strokeStyle=H,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*jl(r),0,7),e.stroke(),e.restore()}}function Woe(e,t){const n=Xn?.cadre;if(!n)return;const o=Oe(t/.5),r=Oe((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=H,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let nl=0,E6=-1;function mT(e){Math.abs(e-E6)<.004||(E6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function S6(e,t,n){nl=1-(1-nl)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function XM(){if(!Br)return;const e=Br.ctx,t=An();e.clearRect(0,0,t.w,t.h),nl=0;const n=ce-yd;let o=n>=0?1-Oe((n-Qe.voile[0])/(Qe.voile[1]-Qe.voile[0])):1;if(wo){o=Math.min(o,1-Oe((ce-Um)/qoe));const i=1-Oe((ce-YM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,nl=1-(1-nl)*(1-i*o),e.fillStyle=Ne,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&S6(e,t,o),Fb?.cacher()}else{const i=Re?1:Oe(ce/50);Cf=t.port&&vs(),Fb?.dessiner(t.w,t.h,Qm,i*.85,o,Cf?"couche":"droit"),o>0&&S6(e,t,o)}n>=0&&!wo&&Woe(e,(n-Qe.cadre[0])/(Qe.cadre[1]-Qe.cadre[0]));const r=Zn&&n<0?Zn.etat(ce/60):null;if(Re||ce>=C6){const i=go.taille*t.titreEch;if(n<Qe.titre[0]||!Xn?.titre)n<Qe.titre[0]&&k6(e,t.cx,t.titreY,go,i,Re?1/0:ce-C6,L0?0:1,Hoe());else{const a=zl((n-Qe.titre[0])/(Qe.titre[1]-Qe.titre[0])),c=Xn.titre,u={...go,esp:go.esp+(c.esp-go.esp)*a};k6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,L0?0:1-Oe((a-.7)/.3))}}const s=L6(ce,t);if(s&&Af===!1){if(Noe(e,s,t),n<0&&joe(e,s),Voe(e,t),Joe(e,t),n>=Qe.elan&&n<Qe.pose+12){e.save(),e.fillStyle=At;for(let i=1;i<=5;i++){const a=L6(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Oe((n-Qe.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Qoe(e,s)}r&&Zn&&!r.fini&&!L0&&(sne(e,Zn.ficelle.points(),Zn.scene.taille/48,H),Doe(e,r,Zn.scene.taille,1.5,H)),mT(nl)}function Hoe(){const e=ce-sr;if(!(Re||!(e>=0)||e>poe(Ia)))return t=>moe(t,e,C0,Ia.lettres[t])}let _b="";function gT(e){const t=D("accueilMot");if(!t)return;let n="",o="";we==="tourne"?n="Tourne ton téléphone":we==="calibre"&&ce>=Zo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):we==="note"&&(n="C’est noté"),t.classList.toggle("attend",we==="calibre"&&!Re&&ce-Zo<Ioe);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===_b)return;_b=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Yoe(){if(An().port&&vs()){yT();return}bT()}function yT(){we="tourne",Wl=ce,Um=_t,sr=_t,wf=bp=0,K2=null,E0=null,Mo?.(),Mo=Om?mS(e=>{if(we!=="tourne")return;K2??=e.roll,E0=e.roll-K2;const t=Math.abs(E0);bp=Math.max(0,Math.min(1,(t-12)/30))}):null}function bT(){if(!Om||Lf){Ub(T6());return}we="calibre",Zo=ce+T6(),Um=Zo,Mi=new Kne,xp=_t,Mo?.(),Mo=mS((e,t)=>{we!=="calibre"||!Mi||ce<Zo||(Mi.ajouter(e,t),xp=ce)})}function xT(e){if(!vi||!Br||we==="depart"||we==="parti")return;const t=!Re&&vs()&&!e.port;if(t&&!wo){const n=Cf;Cf=!1;const o=Z7(CT());vi.ouvrirApercu(n?(r,s)=>Xoe(e,o,r,s):void 0),wo=!0,YM=n?-_t:ce,D("taw")?.classList.add("apercu","entree-titre"),MT()}else!t&&wo&&(Nm(),D("taw")?.classList.remove("apercu","entree-titre"),vi.fermerApercu(),wo=!1)}function P6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Xoe(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=P6("#tawCanvas",s,i),u=P6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return wi={t:ce,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:voe(Qm,a,f,t),allure:Moe(a,f)}}const KM=()=>document.querySelector("#taw .g-cadre"),vT=()=>document.querySelector("#taw .g-bande");function MT(){if(!wi)return;const e=ce-wi.t,t=KM(),n=vT();if(e>=mp||!t){Nm();return}const{canevas:o,ecran:r,origine:s}=wi,i=Aoe(e),a=woe(i,r,o),c=koe(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function Nm(){wi=null,D("taw")?.classList.remove("liaison");const e=KM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=vT();t&&(t.style.opacity="")}function Koe(e){const t=KM();if(!wi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Zoe(){const e=Math.max(0,ce-$b);if($b=ce,Re)return;const t=we==="tourne"&&Om?xoe(E0):1;Dh+=(t-Dh)*.3,Qm+=V7*Dh*e}let Ib=!1;function wT(e){const t=Ib&&!e.port;Ib=e.port,!(!t||!vs())&&(we==="repos"||we==="demande"||we==="tourne")&&AT()}function AT(){yp=we==="tourne"?K7():0,sr=ce,C0=Z7(CT()),Ia=eT([...go.texte].length,dT)}function T6(){return sr===_t?0:Math.max(0,sr+Ia.oiseau.duree+$oe-ce)}function kT(e){L0=vs()&&!e.port&&we!=="repos"&&we!=="demande"}function qb(){Zoe(),wT(An()),xT(An()),MT(),kf&&we==="repos"&&ce>=lT&&Mp();const e=An();if(we==="demande")vp!==null&&(Re||vs()||ce-Jl>=24)&&Yoe();else if(we==="tourne")wf+=(bp-wf)*.3,e.port||(sr===_t&&AT(),Mo?.(),Mo=null,bT());else if(we==="calibre"&&Mi){if(e.port&&vs()){yT();return}const t=Mi.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Qo={x:Qo.x+(n.x-Qo.x)*.3,y:Qo.y+(n.y-Qo.y)*.3},ce-Zo>_oe&&xp===_t&&(Mo?.(),Mo=null,Ub())}else if(we==="note")ce-gd>=(Re?20:uT)&&Ub();else if(we==="depart"){const t=ce-yd,n=D("taw");wo&&t>=Qe.voile[0]&&n?.classList.remove("apercu"),t>=Qe.titreReel&&n?.classList.remove("entree-titre"),t>=Qe.bande&&n?.classList.remove("entree-bande"),t>=Qe.pose&&!Af&&(Af=!0,wo?zt.finApercu({garderTenue:Lf}):zt.envol()),t>=Qe.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Qe.fin&&LT()}}function CT(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function ere(){if(we!=="calibre"||!Mi||ce<Zo)return;const e=Mi.reference(performance.now());e&&RJ(e),Lf=!0,Mo?.(),Mo=null,we="note",gd=ce,Qo={x:0,y:0}}function Ub(e=0){if(!vi)return;if(we="depart",yd=ce+e,wo){zt.choisirDepart(Qe.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Xn=Koe(D6);return}if(Re){vi.ouvrirVol(Lf),zt.envol(),Af=!0,LT();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),vi.ouvrirVol(Lf),Xn=D6()}function D6(){const e=An(),t=zt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function LT(){we="parti",mT(0),Nm(),wo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(gp),Mo?.(),Mo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),vi?.fermerAccueil()}function ET(e){if(we==="parti"||(ce=Re?ce+1:(e-fT)/1e3*60,qb(),we==="parti"))return;if(kT(An()),Zn&&ce<X2&&(Zn.scene=pT(An())??Zn.scene),Zn?.avancerFicelle(ce/60),Zn&&ce>=X2){const n=Zn.relaisFicelle();n&&bne(n)}XM(),gT(An());const t=D("accueilJouer");t&&(t.disabled=we!=="repos"),JM(we==="repos"&&!kf&&(Re||ce>=Math.max(Vl,X2))),gp=requestAnimationFrame(ET)}function Mp(){if(!(we!=="repos"||Hne())){if(JM(!1),!Re&&ce<lT){kf=!0,F1();return}kf=!1,Jl=ce,we="demande",vp=null,F1().then(e=>{Om=e,vp=e,Re&&qb()}),Re&&qb()}}function tre(){if(!Br)return;Br.measure(),Ib=An().port,cancelAnimationFrame(gp),Re=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,fT=performance.now(),ce=0,we="repos",Jl=Wl=sr=Zo=Um=gd=yd=_t,wf=bp=0,yp=0,L0=!1,xp=_t,vp=null,Xn=null,Mi=null,Af=!1,kf=!1,wo=!1,YM=_t,Nm(),Qm=0,Dh=1,$b=0,E0=null,Cf=!1,D("taw")?.classList.remove("apercu"),Qo={x:0,y:0},_b="",D("accueilMot")?.classList.remove("on"),ii.quitter(),pp();const e=Re?null:pT(An());Zn=e?new Soe(e):null,JM(Re),XM(),gp=requestAnimationFrame(ET)}function nre(e){vi=e,Fb=new noe(C("accueilFond")),Br=Zb(C("accueilCanvas"),()=>{we!=="parti"&&(xT(An()),kT(An()),wT(An()),XM(),gT(An()))}),C("home").addEventListener("click",Mp),C("home").addEventListener("pointerdown",ere),ir(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(Mp(),!0),{section:"home"})}const ore=new Set(["parfait"]),rre=8e3;let Hl=null,S0=0,uo=null;function ST(){return Hl?D(Hl.section):null}function PT(){return!!ST()?.querySelector(".g-over.show")}function sre(){uo?.classList.remove("on")}function ire(){if(S0=0,!Hl||PT())return;const e=ST()?.querySelector(".g-cadre");e&&(uo||(uo=document.createElement("button"),uo.type="button",uo.className="link g-passe",uo.textContent="Je passe",uo.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),are()})),uo.parentElement!==e&&e.appendChild(uo),uo.offsetWidth,uo.classList.add("on"))}function are(){const e=Hl;!e||PT()||e.passer()}function cre(e){ZM(),!ore.has(e.key)&&(Hl=e,S0=setTimeout(ire,rre))}function ZM(){S0&&clearTimeout(S0),S0=0,sre(),uo?.remove(),Hl=null}const wp=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function lre(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=mt.vie[0]+(mt.vie[1]-mt.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=mt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(mt.monte[0]+(mt.monte[1]-mt.monte[0])*a),M=mt.frein,x=mt.gravite/M,w=1-Math.exp(-M*f),A=Math.sin(f*(5+4*c)+o*20)*mt.flotte*wp(f*2),k=t/u;return{x:e.x+y*w/M+A,y:e.y+x*f+(b-x)*w/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:k<.75?1:1-(k-.75)/.25}}const ure=mt.effrite+mt.vie[1],fre={cote:150,haut:140,bas:260};let Rh=null;function Ob(){Rh?.boucle.stop(),Rh?.cv.remove(),Rh=null}function dre(){return qh.map(e=>nv(e,1))}function hre(e,t){return mt.effrite*wp(e+(t-.5)*.25)}function pre(e,t){const n=wp(e/(t*mt.vert));return{vire:n*n*(3-2*n),installe:wp(e/mt.installe)}}const mre=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function gre(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function yre(e){if(Ob(),gre())return!1;const t=BL(e,fre);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let P=0;P<i.length;P++)m.push(a[P]*r+i[P]);const{morceaux:g}=c9(s,r,t.ch,m,{forme:"papier",petite:mt.petit*o,grande:mt.grand*o,long:mt.long},Math.random),y=u9(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const P of g)b=Math.max(b,Math.hypot(P.cx/o-h,(P.cy/o-p)*2));const M=l9(g),x=dre(),w=g.map((P,S)=>{const I=P.cx/o,$=P.cy/o,B=[0,0,0,0,0,0,0].map(()=>Math.random()),F=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:I,y:$,ox:h,oy:p,h:B},m:P,place:M.places[S]??{x:0,y:0},depart:hre(Math.hypot(I-h,($-p)*2)/b,Math.random()),teinte:F,papier:P.pixels.length>=o*o,parti:!1}}),A=wy(s,r,g,M),k=wy(s,r,g,M,P=>mre(w[P]?.teinte??"#16160F"));if(!A||!k)return!1;let L=0;const E=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const P of w){const S=lre(P.p,L-P.depart);if(!S)continue;const I=mt.vie[0]+(mt.vie[1]-mt.vie[0])*P.p.h[2],{vire:$,installe:B}=pre(L-P.depart,I),F=P.m,R=F.x1-F.x0+1,q=F.y1-F.y0+1,_=R/o,U=q/o,O=F.x0/o-P.p.x,N=F.y0/o-P.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(S.x,S.y),n.rotate(S.rot*B),n.scale(1,1-(1-Math.max(.12,Math.abs(S.bascule)))*B),$<1&&(n.globalAlpha=S.alpha*(1-$),n.drawImage(A,P.place.x,P.place.y,R,q,O,N,_,U)),!($<=0))if(P.papier){n.globalAlpha=S.alpha*$*(1-$),n.drawImage(k,P.place.x,P.place.y,R,q,O,N,_,U),n.globalAlpha=S.alpha*$,n.fillStyle=P.teinte;const ee=F.long?2:3,ae=F.long?4.5:3,G=_+(ee-_)*$,Q=U+(ae-U)*$;n.fillRect(-G/2,-Q/2,G,Q)}else n.globalAlpha=S.alpha*$,n.drawImage(k,P.place.x,P.place.y,R,q,O,N,_,U)}n.globalAlpha=1},T=Ui({step(){L+=1e3/ar;for(const P of w)P.parti||L<P.depart||(P.parti=!0,y.retirer(P.m));return L<ure?!0:(Ob(),!1)},draw:E});return FL(t,"zconfettis"),E(),Rh={boucle:T,cv:t.cv},T.start(),!0}const bre=420,R6=280,xre=50,Gm=380,e3=160,Bc=560,TT=180,DT=e3+20+Gm,Z2=DT+TT,Ns=e3+20+Gm,Qb=bre,vre=380,eg=170,$u=1900,RT="rgba(22,22,15,0.08)",BT="var(--slow)",FT="var(--bouclier)",mc=new Map,Nb=new Map;let ko=null,$T=null;function Mre(e,t){for(const n of e)mc.set(n.key,n);$T=t}function Gb(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function t3(){D("defiBanner")?.classList.remove("on")}let Vs=null,Yl=!1,P0=null,Gs=null,n3="0%",Ap="0%",jb=0;function wre(){Yl&&jm();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),P0=e.parentElement,!P0))return;Gs=document.createElement("div"),Gs.dataset.zspacer="1",Gs.style.height=`${o.bottom-n.top}px`,Gs.style.width="100%",Gs.style.pointerEvents="none",P0.insertBefore(Gs,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=RT};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),jb=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";n3=a(s),Ap=a(i),s&&(s.style.height="100%",s.style.background=BT),i&&(i.style.height="100%",i.style.background=FT,i.style.marginLeft="auto"),document.body.append(e,t),Vs=e,Yl=!0,zt.holdGauges(!0)}function jm(){if(Yl){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",n3],["tawWipeFill",Ap]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??P0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Gs?.remove()}D("zTimebar")?.remove(),zt.holdGauges(!1),Vs=null,Yl=!1,P0=null,Gs=null}let bt=null,eo=null,t0=null,yl=null;function Are(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(zm(),bt=document.createElement("div"),bt.id="zHud",bt.style.left=`${o.left}px`,bt.style.top=`${o.top}px`,bt.style.width=`${o.width}px`,bt.style.height=`${o.height}px`,eo=t.cloneNode(!0),eo.removeAttribute("id"),eo.removeAttribute("aria-live"),eo.style.left=`${r.left+r.width/2-o.left}px`,t0=n.cloneNode(!0),t0.removeAttribute("id"),t0.style.left=`${s.left+s.width/2-o.left}px`,bt.append(eo,t0),document.body.appendChild(bt),document.body.classList.add("zhud"),yl=e,e.style.visibility="hidden")}let o3=!1,T0=null;function kre(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Ef(){if(!o3||!bt||!eo)return;const e=parseFloat(bt.style.left)||0,t=parseFloat(bt.style.top)||0,n=e+(parseFloat(bt.style.width)||0)/2,o=eo.getBoundingClientRect().width,r=dt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?kre():0,a=s+i+o;eo.style.left=`${n+a/2-o/2-e}px`,r&&dt.placer(n-a/2+s/2,t)}function Cre(){if(r3(),!(!bt||!eo)){if(o3=!0,typeof ResizeObserver=="function"){T0=new ResizeObserver(()=>Ef()),T0.observe(eo);const e=dt.bloc();e&&T0.observe(e)}Ef()}}function r3(){T0?.disconnect(),T0=null,o3=!1}function Lre(){const e=yl,t=bt;_re(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${eg}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${eg}ms ease`,t.style.opacity="0"),yl=null,window.setTimeout(()=>{zm(),e&&(e.style.transition="",e.style.opacity="")},eg)}function zm(){r3(),D("zHud")?.remove(),document.body.classList.remove("zhud"),yl&&(yl.style.visibility=""),yl=null,bt=null,eo=null,t0=null}function s3(){return ko?mc.get(ko)??null:null}function i3(){const e=s3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function zb(e){if(!Vs||!ko||i3())return;const t=s3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Vs.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Vs.offsetWidth):Vs.style.transition="none",Vs.style.top=`${r.top}px`)}function Vb(e){if(!bt||!ko||i3())return;const t=s3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(bt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",bt.offsetWidth):bt.style.transition="none",bt.style.top=`${o.top}px`,Ef())}function B6(){zb(!1),Vb(!1)}function F6(e){return e.filter(t=>t==="plein").length}function $6(e,t){se(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function Ere(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Sre(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Pre={diamonds(e){if(!eo)return;const t=eo;if(t.classList.contains("dia")){const n=F6(Ere(t));$6(t,e),F6(e)>n&&Sre(t),Ef();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),$6(t,e),t.style.opacity="1",Ef()},170)},entame(e){dt.entamer(e)},time(e){const t=Vs?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||Y.miseGardee)&&dt.acquire(),Jre()}};function Tre(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Dre(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Rre(){const e=zt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),zt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Bc}ms ${s}`,`top ${Bc}ms ${s}`,`font-size ${Bc}ms ${s}`,`letter-spacing ${Bc}ms ${s}`,`text-indent ${Bc}ms ${s}`,`font-weight ${Bc}ms ${s}`].join(", "),r.style.left=`${Dre(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Bre(){const e=D("tawLives");e&&ao(".heart",e).forEach((t,n)=>{const o=90+n*xre;t.style.transition=[`transform ${R6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${R6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Fre(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=e3+20+Gm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function $re(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=jb>0?jb:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Ns}ms ease`,f.style.backgroundColor=RT;n.style.transition=`background-color ${Ns}ms ease, width ${Ns}ms ${r}`,n.style.backgroundColor=BT,n.style.width=n3,o.style.transition=[`background-color ${Ns*.6}ms ease`,`width ${Ns}ms ${r}`,`margin-left ${Ns}ms ${r}`].join(", "),o.style.backgroundColor=FT,o.style.width=Ap,o.style.marginLeft=`calc(100% - ${Ap})`}function _re(){const e=D("tawLives");if(e)for(const t of ao(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Ire(){const e=D("tawLives");if(e)for(const t of ao(".heart",e))t.style.transition=[`transform ${Qb}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Qb*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function qre(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${Gm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Ure(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Ns}ms ease`,t.style.opacity="1")}}function Xl(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of ao(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Yl&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of ao(".zmorph-title"))o.remove()}let Jb=null;function _T(e="taw"){Sf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Jb=o}function Sf(){Jb?.remove(),Jb=null}let Wb=null;function Ore(e,t,n){if(a3(),!e||!t||!(t.width>0))return;const o=Qre(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),Wb=o,n?yre(o):d9(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${vre}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Qre(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of ao("[id]",t))n.removeAttribute("id");for(const n of ao("button",t))n.remove();return t.className="zover",A_(t),t}function a3(){Wb?.remove(),Wb=null}function Nre(){jm(),zm(),Sf(),a3(),Xl(),document.body.classList.remove("zdefi")}let ol=null;const Gre="(orientation: landscape) and (max-height: 500px)";function jre(e){const t=mc.get(e);if(!t)return;if(c3(),bt){Cre();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;ol=document.createElement("div"),ol.className="zscore-slot",n.insertAdjacentElement("afterend",ol);const o=ol,r=dt.origine();window.matchMedia(Gre).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>dt.toEl(o))}function c3(){r3(),ol?.remove(),ol=null}function zre(e){if(Nb.has(e.key))return;const t=D(e.againButtonId);Nb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function IT(e){const t=mc.get(e),n=Nb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function Vre(e,t=1){const n=mc.get(e),o=$T;if(!n||!o)return;ko=n.key,zre(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),u3()},r.style.display="none"),Ii("defi"),Y.begin(n.key,t),wt.ramasser(n.key,t),Y.setPresenter(Pre),document.body.classList.add("zdefi"),t3();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),Y.setInjecting(!0),o(n.key),Y.setInjecting(!1),n.begin(),cre(n);const u=D(n.section);u&&!Gb()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),jre(n.key),requestAnimationFrame(()=>{zb(!0),Vb(!0)}),setTimeout(()=>{zb(!1),Vb(!1)},430)};if(Gb()){i();return}Pf(!0),setTimeout(()=>Pf(!1),Z2+480),wre(),_T(),Zz(),Tre();const a=Rre();Bre(),n.key==="parfait"?qre():Fre();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Are(),s&&(s.style.transition=`opacity ${TT}ms ease`,s.style.opacity="0")},DT),setTimeout(Sf,Z2+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(Xl,320)):setTimeout(Xl,120)},Z2)}let D0=0;function l3(){D0&&window.clearTimeout(D0),D0=0}function Jre(){l3(),D0=window.setTimeout(()=>{D0=0,u3()},v_)}function Pf(e){document.body.classList.toggle("zbascule",e)}let kp=!1,Hb=[];function Wre(){for(const e of Hb)clearTimeout(e);Hb=[],kp=!1}function u3(){if(l3(),!ko||kp)return;const e=ko,t=mc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;ZM(),t?.stop(),IT(e);const r=Y.erreurs,s=Y.miseGardee,i=Y.end();if(wt.clore(i&&r===0),Y.setPresenter(null),t3(),Gb()||!Yl){Sf(),_6(e,i,0,r,s),jm(),zm(),Xl();return}kp=!0,Pf(!0),_T(t?.section),Ore(n,o,i),_6(e,i,$u,r,s),Xl(),Lre(),Hb=[window.setTimeout(()=>{e==="parfait"?Ure():$re()},$u-Ns),window.setTimeout(Ire,$u-Qb),window.setTimeout(()=>Hre(),$u),window.setTimeout(Sf,$u+380)]}function _6(e,t,n,o=0,r=t){const s=mc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(C("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-g9):0;a>0?window.setTimeout(()=>dt.evaporate(),a):dt.evaporate()}c3(),ko=null,zt.resumeFromInjection(t,n,o,r)}function Hre(){kp=!1,Pf(!1),jm(),a3(),Xl()}function Yre(){Wre(),Az(),Ob(),zt.arreterSpectateur(),l3(),Pf(!1),ZM(),Nre(),dt.kill(),c3(),ko&&(IT(ko),ko=null),Y.end(),wt.clore(!1),Y.setPresenter(null),t3()}let I6=!1;function Xre(){I6||(I6=!0,JO(),window.addEventListener("resize",B6),window.addEventListener("scroll",B6,{passive:!0}),ir(e=>e.key!=="Enter"||!ko||!i3()?!1:(e.preventDefault(),e.stopPropagation(),u3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const Vm=[cX,wX,iK,xK,iZ,Xte,Cte],f3=["home","taw",...Vm.map(e=>e.section)],qT={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Kre(){for(const e of f3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function Jm(){Zre();for(const e of Vm)e.stop();Y.injecting?zt.suspend():(zt.stop(),dt.kill())}function UT(e){Kre(),e==="home"?C("home").style.display="":C(e).classList.add("show"),document.title=qT[e]??"Déclic"}function Bh(){Yre(),Jm(),UT("home"),tre()}let R0=0;function Zre(){R0&&window.clearTimeout(R0),R0=0,er("main").classList.remove("cede")}function ese(){if(R0)return;const e=er("main");if(Y.injecting||document.body.classList.contains("zbascule"))return Bh();e.classList.remove("monte"),e.classList.add("cede");const t=Kb(e);if(!(t>1))return Bh();R0=window.setTimeout(()=>{Bh(),e.classList.add("monte")},t)}function tse(e){Jm();for(const t of f3)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),zt.preparer({garderTenue:e})}function nse(e){Jm();for(const t of f3)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),zt.apercu(e)}function ose(){zt.stop(),C("taw").classList.remove("show")}function rse(){C("home").style.display="none",document.title=qT.taw??"Déclic"}function sse(e){const t=Vm.find(n=>n.key===e);t&&(Jm(),UT(t.section),t.begin())}function ise(){nre({ouvrirVol:tse,ouvrirApercu:nse,fermerApercu:ose,fermerAccueil:rse}),Mre(Vm,sse);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",ese);const e=er("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let zn=null,tg=null;function ase(e){if(!LG()||_U())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();W.origine.x=n.left+t.clientLeft-o.left,W.origine.y=n.top+t.clientTop-o.top}function cse(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function lse(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const OT=30,use=3;let q6=OT,U6="",O6=null;function fse(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=use)}function dse(e){if(++q6<OT)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...EG(),n,t.width,t.height];if(!fse(O6,o)||kB())return;q6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=lse(t.height,n,i);r=cse(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(O6=o,r!==U6&&(U6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function ng(){if(zn){ase(zn.ctx.canvas);const e=H6(),t=e?performance.now():0,n=bv();n&&$U(zn.ctx,zn.width,zn.height,n),RG(zn.ctx,zn.width,zn.height),n&&zn.ctx.restore(),e?.("lavis",performance.now()-t),IU(),dse(zn.ctx)}B_()}function hse(){if(tg)return;const e=C("lavisFond");zn=Zb(e,(t,n)=>{W.largeur=t,W.hauteur=n,ng()}),W.largeur=zn.width,W.hauteur=zn.height,hy(),document.addEventListener("visibilitychange",()=>{document.hidden||hy()}),tg=Ui({step:yG,draw:ng}),tg.start(),ng()}const pse=8,mse=90;function gse(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=pse&&n<=mse?n:0}function yse(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function Q6(e=yse()){document.documentElement.classList.toggle("ampute",gse(e)>0)}let N6=!1;function bse(){N6||(N6=!0,Q6(),window.addEventListener("resize",()=>Q6()))}function xse(){zT(),zt.install(),sX(),xX(),oK(),gK(),oZ(),kte(),Wte(),rC({onLaunch:Vre}),zt.features.relics=!0,Xre(),one(),hse(),bse(),ise(),Xne(Mp),Bh(),document.documentElement.classList.add("pret"),OP().catch(()=>{})}xse();Yb(()=>import("./essai-BKFEmVFp.js"),[],import.meta.url).then(e=>e.installEssai());export{f5 as A,VG as B,Qn as C,JG as D,jF as E,vse as F,xl as G,v1 as H,Lc as I,Li as J,Gi as K,mx as L,px as M,_y as N,JS as O,Mse as P,Rse as Q,Pse as R,ar as S,Lse as T,yo as V,kse as a,Cse as b,QF as c,nk as d,Y as e,Tse as f,$se as g,Dse as h,Sse as i,se as j,Ese as k,wse as l,GF as m,Op as n,Vm as o,Ase as p,Ja as q,Bse as r,Fse as s,Mp as t,D as u,_se as v,l as w,u3 as x,c5 as y,sN as z};
