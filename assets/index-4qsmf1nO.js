(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const fD="modulepreload",dD=function(e,t){return new URL(e,t).href},d3={},ax=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=dD(f,o),f in d3)return;d3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":fD,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Ou=[];function hD(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function pD(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function cr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&pD(i.target)?!1:e(i),priority:n};return Ou.push(s),Ou.sort((i,a)=>a.priority-i.priority),()=>{const i=Ou.indexOf(s);i>=0&&Ou.splice(i,1)}}let h3=!1;function mD(){h3||(h3=!0,document.addEventListener("keydown",e=>{for(const t of Ou)if(!(t.section!==null&&!hD(t.section))&&t.handler(e)===!0)return},!0))}function Wo(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Up(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let yl=null,Kh=null;const U0=new Map;function cx(e){yl=e,U0.clear(),Kh=e===null?null:Wo(Up(`${e}:depart`))}function p3(){return yl!==null}function Oi(e){if(yl===null)return;const t=U0.get(e)??0;U0.set(e,t+1),Kh=Wo(Up(`${yl}:${e}:${t}`))}function Zh(e){if(yl===null)return Math.random;const t=U0.get(e)??0;return U0.set(e,t+1),Wo(Up(`${yl}:${e}:${t}`))}function Ie(){return Kh?Kh():Math.random()}const J6="zephyr:",W6=new Map;function tu(e){try{return localStorage.getItem(J6+e)}catch{return W6.get(e)??null}}function nu(e,t){try{localStorage.setItem(J6+e,t)}catch{W6.set(e,t)}}function l0(e){const t=tu(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function o2(e,t){const n=Math.max(0,Math.floor(t));return n<=l0(e)?!1:(nu(`best:${e}`,String(n)),!0)}function H6(e){const t=tu(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function gD(){return H6("reussis")}function yD(e){nu("reussis",JSON.stringify(e))}function bD(){return tu("reussis")!==null}function xD(){return H6("bandes")}function vD(e){const t=tu(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function MD(e,t){nu(`vus:${e}`,JSON.stringify(t))}function wD(){const e=tu("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function AD(e){nu("carnet",JSON.stringify(e))}function CD(){const e=tu("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function m3(e){nu("jour",JSON.stringify(e))}function kD(e){nu("modeTube",e)}const bl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Nf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const LD=.2,It=3;function Y6(e,t){const n=Math.max(0,It-Math.max(0,Math.floor(t)));return Math.round(e*n/It)}const Ui=It;function Ya(e,t=Ui){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Xa(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function ls(e){return e.length>=Ui}function ou(e){return ls(e)&&e.every(t=>t)}const he={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let gu=null;const ug=new Set;function r2(e,t=null){if(he.active)for(const n of ug)n({signal:e,cible:t})}const Rc=new Map;function g3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!bl.includes(n)||o-t<1||Rc.set(n,Nf(o-t))}bD()?g3(gD(),0):g3(xD(),1);function y3(){yD(Object.fromEntries(Rc))}let s2=!1;const Y={get active(){return he.active},get injecting(){return he.injecting},get level(){return he.level},meilleur(e){return Rc.get(e)??0},jour(e){s2=e},get duJour(){return s2},get game(){return he.game},get erreurs(){return he.erreurs},get ecoule(){return he.ecoule},get miseGardee(){return he.outcome!==null&&!he.ecoule&&he.erreurs<It},get outcome(){return he.outcome},begin(e,t=1){he.active=!0,he.game=e,he.outcome=null,he.level=t,he.chronoBas=!1,he.erreurs=0,he.ecoule=!1},setInjecting(e){he.injecting=e},report(e){he.outcome=e,he.active&&gu?.verdict(e),r2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&he.active&&!he.ecoule&&he.outcome===null&&(he.erreurs=Math.min(It,he.erreurs+Math.max(1,Math.floor(n))),gu?.entame(he.erreurs)),r2(e,t)},ecouter(e){return ug.add(e),()=>ug.delete(e)},end(){const e=he.outcome===!0;return e&&he.erreurs===0&&he.game&&!s2&&he.level>(Rc.get(he.game)??0)&&(Rc.set(he.game,he.level),y3()),he.active=!1,he.injecting=!1,he.outcome=null,he.game=null,he.level=1,he.erreurs=0,he.ecoule=!1,e},oublierReussis(){Rc.clear(),y3()},setPresenter(e){gu=e},showDiamonds(e){he.active&&gu?.diamonds(e)},showTime(e){if(!he.active)return;gu?.time(e),e<=0&&(he.ecoule=!0);const t=e<=LD;t!==he.chronoBas&&(he.chronoBas=t,r2(t?"chrono-bas":"chrono-repris"))}},X6=["pixele","carte"],ED=5,fg=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),dg=()=>Array.from({length:ED},fg),Ur=new Map,Fc=new Map,ea={pixele:[],carte:[]};let ts=null,ti={n:0,nuls:0},zi=null;function jn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function b3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function SD(e){if(!Array.isArray(e))return fg();const t=jn(e[0]);if(t===0)return fg();const n=jn(e[2]),o=n>0?b3(e[3]):0;return{joues:t,gagnes:Math.min(t,jn(e[1])),n,somme:o,meilleur:n>0?Math.min(b3(e[4]),o/n):0}}function PD(){const e=wD(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!bl.includes(i)||!Array.isArray(a))continue;const c=jn(a[0]);c!==0&&Ur.set(i,{ramassees:c,gagnees:Math.min(c,jn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!bl.includes(i)||!Array.isArray(a))continue;const c=dg().map((u,f)=>SD(a[f]));c.some(u=>u.joues>0)&&Fc.set(i,c)}const o=e.vol;Array.isArray(o)&&(ts={duree:jn(o[0]),score:jn(o[1]),distance:jn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=jn(r[0]);ti={n:i,nuls:Math.min(i,jn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of X6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");ea[i]=[...new Set(c)].slice(-600)}}PD();function lc(){AD({reliques:Object.fromEntries([...Ur].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Fc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...ts?{vol:[ts.duree,ts.score,ts.distance]}:{},...ti.n>0?{vols:[ti.n,ti.nuls]}:{},reconnus:ea})}const xt={ramasser(e,t=1){const n=Ur.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Ur.set(e,n);let o=null;if(!Y.duJour){const r=Fc.get(e)??dg();Fc.set(e,r),o=r[Nf(t)-1]??null,o&&o.joues++}zi={jeu:e,cumul:o},lc()},clore(e){const t=zi;if(zi=null,!t||!e)return;const n=Ur.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),lc()},mesurer(e,t){const n=zi?.jeu===e?zi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,lc())},reconnaitre(e,t){zi?.jeu!==e||ea[e].includes(t)||(ea[e]=[...ea[e],t].slice(-600),lc())},compte(e){return Ur.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Fc.get(e)??dg()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Ur.get(e)?.ramassees??0)>0},noterVol(e){ts={duree:jn(e.duree),score:jn(e.score),distance:jn(e.distance)},ti.n++,ts.score===0&&ti.nuls++,lc()},get vols(){return{...ti}},get dernierVol(){return ts},get ramassees(){let e=0;for(const t of Ur.values())e+=t.ramassees;return e},reconnus(e){return ea[e]},oublier(){Ur.clear(),Fc.clear(),ts=null,ti={n:0,nuls:0};for(const e of X6)ea[e]=[];zi=null,lc()}};function C(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function er(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function no(e,t=document){return Array.from(t.querySelectorAll(e))}function Ta(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function lx(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function re(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function x3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function TD(e){return Up(`zephyr:${e}`)}function v3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function i2(e){const t=CD();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:v3(t.meilleur),essais:v3(t.essais)}}let _r=null;const hi={get actif(){return _r!==null},armer(e=new Date){_r=x3(e)},quitter(){_r=null},commencer(){if(_r===null)return null;const e=i2(_r);return m3({...e,essais:e.essais+1}),TD(_r)},finir(e){if(_r===null)return!1;const t=i2(_r),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(m3({...t,meilleur:n}),!0)},resultat(e=new Date){return i2(_r??x3(e))}},DD=.5;function BD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*DD));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function RD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function e1(e,t,n,o=Ie){const r=vD(e),s=BD(t,n,p3()?M3(e):r,o);return p3()&&M3(e).push(n(s)),MD(e,RD(r,n(s))),s}const hg=new Map;function M3(e){let t=hg.get(e);return t||hg.set(e,t=[]),t}function FD(){hg.clear()}const $D=520,ID=460;function ux(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||$D,d=e.clientHeight||ID,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let K6=null;function _ie(e){K6=e}function Z6(){return K6}const ro=60,$c=1e3/ro,w3=5,qD=600,A3=.01,_D=1e-6;function OD(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function UD(e){const t=OD(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=$c/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<A3*i)return $c/i;const a=r/$c,c=Math.round(a);return c>=2&&Math.abs(a-c)<A3*c?$c*c:r}function Ni(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=qD;)s-=r.shift();const h=UD(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/$c+_D);g>w3?(g=w3,o=0):o=Math.max(0,o-g*$c);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function ND(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const pg=new Set;let C3=!1;function k3(){for(const e of pg)e()}function fx(e){return pg.add(e),QD(),()=>pg.delete(e)}function QD(){C3||(C3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&k3()}),window.addEventListener("blur",k3))}const De=7,St=4,be=36,an=0,pi=3,e8=.7,N0={largeur:655,hauteur:323,min:.85,max:1.5},ca={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},dx={reaction:12,allure:.8},mg={garde:40},Ze={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},t1={attente:300,descente:800,lecture:700},rt={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},t8=58,hx=460,cn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},L3={pas:30,devant:40},E3=.35,jD=1.6,GD=6,dh=70,zD=55,VD=1.4,Bd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},n8=6,yn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},oe={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Wt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Vi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},K={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},gg=5,JD=1500,WD=2400,HD=1e3,YD=1300,XD=1.2,KD=.82,ZD=1200,o8=1200,eB=60,tB=60,nB=8,oB=80,fn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},r8=26,n1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],s8={devant:.55,teinte:.87},Je={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},ht={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},i8="500",rB=46,sB=.78,a8="0.022em",J="#16160F",nt="#FBFBF9",iB="#0F6435",px="#962F11",aB="#006467",Ei="#9468BF",Si="#12649A",ru="#008A8E",Da="#44A766",Ba="#BB8D0C",Np=1.9,Ir={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},Ar={...Ir,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},su="#AF484D",mi={large:.9,encre:.25,opacite:.6},Qp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},S3=14.4,cB=240,lB=2700,yg={jusqua:25,ecart:.15,voisins:2},uB=25,sn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},mr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},o1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Yn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},ni={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Te={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},a2={bouffees:3,ecart:6},Ye={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},_t={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},mx=22,Vn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},Ke="#9A9A90",gx=360,u0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},fB=1800,dB=2700,Nt={dur:gx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Xe={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ee={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},at={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Kn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},hB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},pB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Tt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},vn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Qt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Dt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},gn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},rs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},pe={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},ne={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},dt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},c8={a:360,garde:40},wt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},P3={debut:1.85,echelon:.8,fondu:.3},ve={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:P3,cadre:{debut:P3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},xl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},us={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},mB={irregulier:.45,lent:1.6},Qe={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},f0={bouchee:.35,pouls:.012,poulsMax:1.2},Bo={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Oe={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},_e={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Tr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},hh={braise:.25,fil:3,grainMin:1.5,grainMax:6},st={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Tr.reforme*Tr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},q={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},tn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},gB=42,wo={evenements:3,pentes:.4,douceur:11,droit:gB,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},ho={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},As={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,pas:.12,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},fs={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},l8={fondu:.4,etiquette:{vient:.25,part:.6}},tr={marche:1.6,gorge:.34,loge:.97,frein:1.4,contact:1.6,centre:1,ressort:{omega:38,zeta:.22},recul:.4,tenue:2.6,depart:{recul:{rayons:7,duree:1.5},efface:{de:.25,en:1.1}},secousse:{px:3.5,amorti:.08},onde:{vitesse:9,largeur:.55,duree:1.4,amorti:1.8,lignes:.5},eclats:26,vie:[.35,.85],lueur:{duree:.9,force:.8,ouvre:.55},respire:{apres:1.1,duree:1.4,force:.22}},ue={prime:240,parait:.95,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,fond:.92,bord:.3,bordPris:.95,arrivee:.4},couleurs:{trait:"#C4D4F0",juste:"#5FC98C",faux:"#E8795A"},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},Ue={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function Qf(e,t=Ie){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Jt(e){return Qf(e.slice())}function yB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Ie()*e.length|0]}function Ro(e,t){return e+(Ie()*(t-e+1)|0)}function Zn(e,t){return e+Ie()*(t-e)}const bB=Math.PI*2,u8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],r1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function f8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function d8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return f8();const o=r1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function h8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function xB(e){const t=r1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=r1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=u8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function p8(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function jp(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=u8(r,s);return[i[0]/q.boule,i[1]/q.boule,i[2]/q.boule]}function bg(e,t,n,o=0){h8(d8(t,n),e,e),o%60===0&&xB(e)}function vB(e,t,n){const o=new Float64Array(9);return h8(d8(t,-n),e,o),o}function T3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const c2=(()=>{const e=tn.couture.forme,t=1-e,n=[];for(let o=0;o<tn.points;o++){const r=o/tn.points*bB;n.push(r1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function MB(e){return e<.25?0:e<.55?1:2}function wB(e,t){const n=[[],[],[]],o=c2.length;let r=T3(e,c2[o-1]);for(let s=0;s<o;s++){const i=T3(e,c2[s]);i[2]>0&&r[2]>0&&n[MB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const oo=tr,yx=1/60,ph=q.boule,Q0=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Gp(e){return e+oo.marche}function m8(e){const t=ph*oo.loge;return Gp(e)-Math.sqrt(ph*ph-t*t)}function xg(e,t){return t<=e?1:1+(oo.gorge-1)*Q0((t-e)/oo.marche)}function AB(e,t){const n=Math.max(0,xg(e,t)-ph),o=m8(e);return n*(1-Q0((t-(o-oo.centre))/oo.centre))}function g8(e,t,n){const o=m8(e),r=Math.max(.05,o-t),s=Math.max(.1,n),i=Math.min(oo.contact,s),a=(s*s-i*i)/(2*r),c=a>1e-6?(s-i)/a:r/s;return{pas:0,s0:t,v0:s,a,contact:c,vHit:i,siege:o}}function jf(e){return e.pas*yx-e.contact}function zp(e,t){if(t<e.contact)return{s:e.s0+e.v0*t-.5*e.a*t*t,v:e.v0-e.a*t,enfonce:0};const n=t-e.contact,{omega:o,zeta:r}=oo.ressort,s=o*Math.sqrt(1-r*r),i=Math.exp(-r*o*n),a=e.vHit/s*i*Math.sin(s*n),c=e.vHit*i*(Math.cos(s*n)-r*o/s*Math.sin(s*n));return{s:e.siege+a,v:c,enfonce:a}}function CB(e,t){return oo.recul*Q0(t/Math.max(1e-6,e.contact))}function bx(e){const t=e.pas*yx,n=zp(e,t),o=CB(e,t),r=t>=e.contact?e.siege:n.s;return{avance:r-q.profondeur-o,profondeur:q.profondeur+o+(n.s-r)}}function kB(e,t,n){const o=jf(e),r=oo.onde;if(o<0||o>r.duree)return 0;const s=(n-(Gp(t)-r.vitesse*o))/r.largeur;return Math.exp(-s*s)*Math.exp(-o*r.amorti)}function LB(e){const t=jf(e);if(t<0||t>.5)return{x:0,y:0};const n=oo.secousse.px*Math.exp(-t/oo.secousse.amorti);return{x:n*Math.sin(t*190)*.6,y:n*Math.sin(t*230+1)}}function EB(e){return 1-Math.max(-.04,Math.min(.07,e*2.2))}function xx(e,t=!1){if(e<0)return{recul:0,opacite:1};const n=e*yx,{recul:o,efface:r}=oo.depart,s=Q0(n/o.duree);return{recul:t?0:o.rayons*s*s,opacite:1-Q0((n-r.de)/r.en)}}const SB=tr.depart.efface.de+tr.depart.efface.en,D3=1,B3=5;function Jn(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const PB=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],TB=(e,t)=>(e%t+t)%t;function DB(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[TB(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&PB.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,b=M=>f+(h-f)*M;for(let M=0;M<D3;M++){const x=(M+.25+.5*Jn(e,c,g,M))/D3,A=.06+.05*Jn(e,c,g,M+7),w=.12+.2*Jn(e,c,g,M+3),k=y(x)+(c+.5-y(x))*w*2,E=b(x)+(.5-b(x))*w*2;s.push(y(x-A),b(x-A),k,E,y(x+A),b(x+A))}for(let M=0;M<B3;M++){const x=(M+Jn(e,c,g+30,M))/B3,A=y(x),w=b(x),k=c+.5-A,E=.5-w,L=Math.hypot(k,E)||1,T=(Jn(e,c,g+40,M)-.5)*1.1,P=Math.cos(T),S=Math.sin(T),F=(k*P-E*S)/L,B=(k*S+E*P)/L,$=.06+.12*Jn(e,c,g+50,M);i.push(A,w,A+F*$,w+B*$);for(const I of[.4,.7]){const R=A+F*$*I,O=w+B*$*I;for(const U of[-.7,.7]){const V=Math.cos(U),W=Math.sin(U);i.push(R,O,R+(F*V-B*W)*$*.35,O+(F*W+B*V)*$*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const vx=Math.PI/2,Mx=Math.PI/4,y8=e=>wo.douceur*Math.abs(e)/vx;function BB(e){return e.k==="g"?y8(e.a):e.a>0?ho.bosseLong:ho.plongeLong}function b8(e){return(e.a>0?ho.bosse+ho.fond:-8)*Math.PI/180}const Rd=12;function x8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*ue.droit/wo.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=y8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=ue.relief,a=(t?i.long:BB(s))/Rd,c=t?Math.sign(s.a)*i.angle*Math.PI/180:b8(s);for(let u=0;u<Rd;u++){const f=c*(Math.sin(Math.PI*(u+1)/Rd)-Math.sin(Math.PI*u/Rd));n.push({len:a,dth:0,dps:f/a})}}}return n}function RB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of x8(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function wx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return RB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function v8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const FB=()=>[Mx,vx];function M8(e){const t=FB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function w8(e){const t={k:"p",a:e()<ho.bosses?1:-1};return t.a=b8(t),t}const A8=e=>e()<wo.pentes?w8(e):M8(e);function $B(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function R3(e,t,n){const o=t?.evenements??wo.evenements,r=i=>t&&i>0?t.droit:wo.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(A8(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=w8(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=M8(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!v8(wx(s,.5,!0)))return s}return $B(s),s}const vg=e=>e.k==="g"?`g${Math.round(e.a/Mx)}`:e.a>0?"m":"d";function F3(e){return e.v.map(vg).join(",")}const yu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),mh=(e,t)=>e[Math.floor(t()*e.length)];function l2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function $3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const I3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function IB(e,t,n){switch(e){case"miroir":{const o=yu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>vg(t.v[s])!==vg(t.v[s+1]));if(!o.length)return null;const r=mh(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(l2(t,Math.floor(n()*t.v.length)),t);case"plus":return $3(t,Math.floor(n()*(t.v.length+1)),A8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=yu(t,"g");if(!o.length)return null;const r=t.v[mh(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Mx:vx),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=yu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=yu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())l2(t,r);return t}case"deplacee":{const o=yu(t,"p");if(!o.length||t.v.length<2)return null;const r=mh(o,n),s=t.v[r];l2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return $3(t,i,s),t}}}const qB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function _B(e,t){const n=new Set([F3(e)]),o=[],r=Qf([...I3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:mh(I3,t),a=IB(i,qB(e),t);if(!a)continue;const c=F3(a);n.has(c)||v8(wx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const Fd=.05;function OB(e){const t=x8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/Fd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*Fd<=a+f;i++){const p=Math.max(0,i*Fd-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:Fd,longueur:n}}function C8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function Mg(e,t){return C8(e.caps,e.ds,t)}function s1(e,t){return C8(e.pentes,e.ds,t)}const k8=Math.PI/180,u2=.05;function UB(e,t){return s1(e,t)-ho.fond*k8}function NB(e,t){const n=q.vitesse,o=ho.allureFond*n,r=ho.gravite*Math.sin(ho.fond*k8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=ho.plancher*n,a=ho.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function QB(e,t,n){const o=t-q.profondeur,r=Math.max(2,Math.ceil(o/u2)+2),s=new Float64Array(r);let i=0,a=q.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+NB(a,UB(e,f+q.profondeur-q.entree))*n);for(;c+1<r&&(c+1)*u2<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:u2,pas:u}}function vl(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const _=1/60,i1=Math.PI*2,ss=(e,t)=>(e%t+t)%t,Vp=(e,t,n)=>Math.max(t,Math.min(n,e));function jB(e=q.vitesse){const t=e/q.longueur;return q.rotation*q.cases/t*q.marge}function q3(e,t=!1,n=0,o=null){const r=o?R3(e,wo.retenir,o):R3(e),s=_B(r,e).map(h=>h.chemin),i=Qf([r,...s],e),a=OB(r),c=q.entree+a.longueur,u=QB(a,c,_);let f=q.sansTrou;for(let h=Math.round(n/_);h>0;h--)f+=vl(u,f-q.sansTrou)*_;const d={avance:0,vitesse:q.vitesse,tour:0,vitesseTour:0,roulis:0,balle:f8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:u,traces:i,iVrai:i.indexOf(r),bouchon:null,sortie:-1,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(L8(d)),Gf(d),d}function ya(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function uc(e,t,n){const o=ya(e,t);return!!o&&o.trous[ss(Math.floor(n),q.cases)]===1}function L8(e){return ss(-Math.PI/2+e.roulis-e.tour,i1)/(i1/q.cases)}function E8(e){return(e.avance+q.profondeur)/q.longueur}function S8(e){return e.avance+q.profondeur-q.entree}function GB(e,t){const n=q.densite,o=WB(n),r=JB(n),s=XB(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<q.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<q.parts.epars+q.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=_3(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),u=e.alea()*2-1,f=Math.max(q.ecart,Math.round(Math.abs(u)*c));a({type:"calme",n:o,cible:_3(e,u)*f});const d=VB(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const zB=.7;function VB(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function JB(e){return(.08+.22*e)*q.epars}function WB(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function HB(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||YB(n))return;const o=q.cases,r=Math.floor(o/2),s=1+q.ecart,i=Math.round(e.sure),a=ss(i-t+r,o)-r,c=ss(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const u=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+u*(s-Math.abs(a))}function _3(e,t){const n=e.ouvertes[0],o=q.cases,r=Math.floor(o/2),s=n?ss(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function YB(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function XB(e){return Vp(Math.round(1.6-1.2*(e-.5)),0,3)}function KB(e,t){const n=q.cases,o=new Uint8Array(n),r=t*q.longueur;if(e.sansTrous||r<Math.max(q.entree,e.sansTrou)||r>e.fin-wo.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=vl(e.allure,r-q.profondeur),i=jB(s);e.motifs.length||GB(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<q.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const u=e.ouvertes[0];u&&e.heure-u.depuis>=q.immobile-q.prevenance&&HB(e,u.c);const f=a.motif.type==="epars"?i*zB:i;if(e.sure+=Vp(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=ss(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=q.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[ss(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=ss(c+b,n);e.ouvertes.some(x=>x.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=q.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function P8(e,t){const n=ya(e,t);n&&(n.givre=DB(t,n.trous,ya(e,t-1)?.trous??null,ya(e,t+1)?.trous??null))}function Gf(e){const t=q.longueur;for(;e.suivante*t<e.avance+q.loin+t;)e.rangees.push(KB(e,e.suivante)),e.suivante++,P8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+q.proche;)e.rangees.shift(),e.base++}function ZB(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),Jp(t,e.avance)}function Ax(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function Jp(e,t){t>e.avance&&(e.avance=t,Gf(e))}function eR(e,t=q.roulis){return Math.max(-.5,Math.min(q.roulisMax,e*t))}const gr=1-q.boule,tR=Math.round(Tr.duree/_),nR=e=>{const t=Vp(e,0,1);return t*t*(3-2*t)};function oR(e,t){const n=-Math.PI/2+t*_;e.elan={x:gr*Math.cos(n),y:gr*Math.sin(n),vx:t*gr*Math.sin(n),vy:-t*gr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function wg(e){const t=Tr,n=nR((e.pas*_-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-gr-e.y)*n}}function rR(e,t){const n=Tr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<gr)return;const r=e.x/o,s=e.y/o;e.x=r*gr,e.y=s*gr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const sR=.03;function iR(e,t){const n=wg(t),o=Math.max(1,Math.round(_/Tr.pas));for(let i=0;i<o;i++)rR(t,_/o);t.pas++;const r=wg(t),s=Math.hypot(r.x,r.y);if(e.roulis=ss(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,i1)-Math.PI,s>gr-sR){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/_;t.w=jp(e.vitesse,-i,e.roulis)}t.pas>=tR&&(e.elan=null,e.roulis=0)}function aR(e){if(e.bouchon&&e.fin!==void 0){const n=e.bouchon;return jf(n)>=0?0:AB(e.fin,zp(n,n.pas*_).s)}if(!e.elan)return gr;const t=wg(e.elan);return Math.hypot(t.x,t.y)}function cR(e){return e.elan?e.elan.w:jp(e.vitesse,e.vitesseTour,e.roulis)}function lR(e,t){t.pas++;const n=zp(t,t.pas*_);e.avance=Math.max(e.avance,bx(t).avance),Gf(e),e.vitesse=n.v;const o=1-Math.exp(-_/.15);e.vitesseTour-=e.vitesseTour*o,e.tour+=e.vitesseTour*_,e.roulis-=e.roulis*o,e.peur-=e.peur*o,e.eclair>0&&e.eclair--,bg(e.balle,jp(n.v,e.vitesseTour,e.roulis),_,e.age),e.sortie>=0?e.sortie++:jf(t)>=tr.tenue&&(e.sortie=0)}function uR(e,t){if(e.bouchon||e.sortie>=0)return;let n=e.fin-tr.frein-q.profondeur;const o=Math.round(t/_);for(let r=0;r<o;r++)n-=vl(e.allure,n)*_;Ax(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.age=Math.max(e.age,Math.round(n/q.vitesse/_)),Jp(e,n),e.vitesse=vl(e.allure,e.avance)}function fR(e){if(e.sortie>=0)return;const t=e.fin-tr.frein,n=e.bouchon??g8(e.fin,Math.max(t,e.avance+q.profondeur),vl(e.allure,t-q.profondeur));n.pas=Math.max(n.pas,Math.ceil((n.contact+tr.tenue)/_)-1),e.bouchon=n,e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,bx(n).avance),Gf(e)}const O3=Math.ceil(q.grace*q.vitesse*ho.plafond*_/q.longueur)+2;function dR(e,t){for(let n=t-1;n<=t+O3;n++)ya(e,n)?.trous.fill(0);for(let n=t-2;n<=t+O3+1;n++)P8(e,n)}function hR(e,t){const n=Vp(t,-1,1);if(e.age++,e.bouchon){lR(e,e.bouchon);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?fs.arret:fs.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-_/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=vl(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*_,Gf(e),!e.elan&&e.avance+q.profondeur>=e.fin-tr.frein){e.bouchon=g8(e.fin,e.avance+q.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*q.rotation*i1,i=1-Math.exp(-_/q.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*_,r?(bg(e.balle,r.w,_,e.age),iR(e,r)):(e.roulis+=(eR(e.vitesseTour)-e.roulis)*(1-Math.exp(-_/.15)),bg(e.balle,jp(e.vitesse,e.vitesseTour,e.roulis),_,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=E8(e),c=Math.floor(a),u=a-c,f=L8(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=q.peur;y++)if(uc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-_/.12)),e.elan)return;if(e.chute>=0){++e.chute>=q.chute&&(dR(e,c),e.chute=-1,e.grace=q.grace);return}if(e.grace>0||!uc(e,c,d))return;const m=q.tolerance;h<m&&!uc(e,c,d-1)||h>1-m&&!uc(e,c,d+1)||u<m&&!uc(e,c-1,d)||u>1-m&&!uc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=q.eclair,e.grace=q.graceImmortel):e.chute=0)}function Cx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:a1(Oe.fils.bleue),rouge:a1(Oe.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function a1(e){return Math.round(e*ne.montee/_)}const c1=a1(1)-1;function T8(e){return Math.min(c1,a1(e))}function pR(e){const t=Oe.eclats,n=[];for(let o=0;o<t.n;o++)n.push(T8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function mR(e,t,n,o,r){const s=Oe.bandeau,i=[],a=c=>{i.push({c,t:T8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function D8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const gR=["tn","dl","sv"];function kx(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function l1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-c8.garde*ro}function Lx(e){return kx(e)||l1(e)}function yR(e,t){const n=gR.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function bR(e,t=!1){const[n,o]=t?[Bd.premierMin,Bd.premierMax]:[Bd.ecartMin,Bd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function zf(e,t,n=Ie){Oi("evenement");const o=yR(t,n),r=bR(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const Vf="(hover: none) and (pointer: coarse)";let f2=null;function iu(){return f2===null&&(f2=typeof matchMedia=="function"&&matchMedia(Vf).matches),f2}function Ag(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(N0.max,Math.max(N0.min,n)):1}function B8(e){return iu()?e8*Ag(e,N0.largeur):1}function xR(e,t){return iu()?e8*Ag(e,N0.largeur)*Ag(t,N0.hauteur):1}function vR(){return iu()?YD:HD}function MR(e){return iu()?1+2*e/pi:1}const mo=3,Ex=4,l=R8();function R8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:mo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:ZD,motesRejetees:[],ondes:[],braise:null,braiseTimer:JD,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:c8.a*ro,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:Cx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return zf(e,null),e}function Wp(){l.birdX=l.width/3,l.birdY=l.height*.5}function wR(){const{width:e,height:t}=l;Object.assign(l,R8()),l.width=e,l.height=t,Wp(),l.currentSpeed=l.targetSpeed=2.4*B8(e)}function z(e,t,n){return e<t?t:e>n?n:e}function u1(e,t,n,o,r,s,i){const a=z(e,o,o+s),c=z(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function Cg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function Sx(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??be)/2:e.x}function Px(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function F8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function ba(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??be;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function Cs(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??be,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,an,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-an]}),s}function Jf(e,t){return Cs(e,t).map(n=>n.rect)}function $8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const I8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function j0(){return l.flightFrames/ro}function q8(e){return l.flightFrames>=I8[e]*ro}const f1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},Oie=Math.max(...Object.values(I8),...f1.paliers.map(e=>e.a+f1.montee))*ro;function AR(e){let t=1;for(const n of f1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/f1.montee);t+=(n.vitesse-t)*o}return t}const Po=e=>e*Math.PI/180,kg=[[Po(-60),0,Po(60)],[0,Po(120),Po(240)],[Po(90),Po(180),Po(270)],[0,Po(75),Po(165)],[0,Po(100),Po(195)]],CR=Math.PI*(3-Math.sqrt(5)),kR=7,U3=4;function d1(e){const t=l.fuseTurn++,n=kg[t%kg.length],o=t%kR*CR,r=q8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%U3===U3-1}}function Lg(e){return e.dirs??kg[0]}function LR(e,t){const n=t-e;return Math.abs(n)<u0.seuil?t:e+n*(n<0?u0.entree:u0.sortie)}function N3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const ER=1.4;function SR(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-ER*Math.max(-1,Math.min(1,n)),ouv:Math.min(N3(e%197),N3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function PR(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const Hp=.4;function Q3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function TR(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(gg-2));return ni.premier+(ni.plafond-ni.premier)*t}function j3(e,t,n){const o=TR(n),r=o>=e?ni.montee:ni.retour;return(e+(o-e)*(r<=0?1:Q3(t/r)))*(1-Q3((t-ni.tenue)/ni.effacement))}function DR(){return l.mult!==l.traineeMult?(l.traineeDe=j3(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,j3(l.traineeDe,l.traineeAge,l.traineeMult)}const _8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),BR=_8(Ke),RR=_8(Ei);function FR(e){return e<=0?Ke:`rgb(${Tx(e).join(",")})`}function Tx(e){const t=Math.max(0,Math.min(1,e));return BR.map((n,o)=>Math.round(n+((RR[o]??n)-n)*t))}function O8(e,t){return`rgba(${Tx(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function U8(e,t){return e*(1+(ni.encre/Hp-1)*Math.max(0,Math.min(1,t)))}function $R(e=0){return[-11,.75*e]}const IR={haut:[-3,-10],bas:[-3,10]};function Yp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function qR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Wf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=nt,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=nt,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function _R(e){e.strokeStyle=nt,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const N8=800,OR=1.3,UR=8,NR=46,Q8=54,j8=36;function G3(e){const t=z(e,0,1);return t*t*(3-2*t)}function d2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function Z(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function QR(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=K.dur-l.bouT-K.ondeImplo,t=G3(e/K.vitIn),n=G3((l.bouT-(K.endWin-K.vitOut))/K.vitOut);return 1+(K.vit-1)*t*n}function Dx(e,t){l.bouChocs.push({an:e,t:0,f:z(t,0,1)}),l.bouChocs.length>UR&&l.bouChocs.shift()}function jR(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=d2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=d2(e,i+u),h=d2(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function d0(e,t,n,o,r,s,i){l.bouParts.length>=N8||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function G0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);d0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;d0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;d0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function z3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;d0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function GR(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=K.r*(1+Math.random()*.15);d0("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function G8(){return K.dur-l.bouT}function z8(){const e=G8(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return z(.5+.5*t,0,1)}function Bx(){const e=G8(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return K.penteMin+(K.penteMax-K.penteMin)*z(.5+.5*t,0,1)}function zR(){if(l.bouOnde>=0&&l.bouOnde<K.ondeImplo)return;const e=z8(),t=z((l.bouVit-1)/(K.vit-1),0,1),n=K.pluie*OR*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=Bx(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=N8)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function VR(){const e=l.currentSpeed*l.slowMul,t=Bx();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function Rx(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=K.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:K.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:Q8})}}function JR(){return l.bouTroph.filter(e=>!e.lache)}function Fx(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=Q8}}function WR(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function HR(){const e=QR();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(GR(),zR()),VR(),WR();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<NR);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>K.ondeImplo+K.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>j8&&(l.bouPop=-1)}function YR(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const XR=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Ml=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function gi(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const $x=e=>Math.max(0,Math.min(1,e)),h1=(e,t)=>(e%t+t)%t,p1=[228,233,246],KR=[174,185,224],ZR=[185,166,204],ds=375,eF=[.05,.15],Eg={retard:30,duree:300},Ra={alea:Wo(Dt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function tF(e){return gi((e-.3)/.6)}function Hf(){return Ra.presence*Dt.charge}function nF(e,t){return e<0?0:e<t.monte?gi((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function gh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*nF(e.age-o.d,o));return n}function Xp(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function V3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),Xp(e)}function oF(e,t){const n=ds*.27,o=ds*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const x=e()<.5?-1:1,A=(u?25:45)+e()*(u?40:110);s(h,p,m+x*(.45+e()*.6),u+1,A,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function rF(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:ds*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=oF(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Dt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return Xp(s)}function sF(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:ds*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return Xp(o)}function iF(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Dt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return Xp({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:ds*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function aF(e,t,n,o=!1){const r=Ra;r.presence=tF(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<Eg.retard+Eg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=Z(),c=i(),u=i(),f=i();if(!o&&c<Dt.lointains/3600*s){const d=sF(i,t,n);r.eclairs.push(a?V3(d):d)}if(!o&&r.calme>Dt.ecart&&u<Dt.eclairs/3600*s*s*1.6){const d=rF(i,t,f<Dt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(V3(d));else{r.eclairs.push(d);const h=Math.round(Dt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(iF(i,d,t))}}}function cF(){let e=0;for(const t of Ra.traits){const n=(t-Eg.retard)/60;n>0&&(e+=.6*gi(n/.8)*(1-gi((n-1.5)/3.5)))}return Dt.pluie*(.8*Ra.presence+Math.min(1,e))}function lF(){return Ra.eclairs.length>0}function uF(e,t){const n=[];if(e<=0)return n;for(const o of Ra.eclairs){const r=gh(o)*Dt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*gi(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function fF(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Ix=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function dF(e){return 1-Ix.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Ic=3;function hF(e,t,n){const o=Wo(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(ds/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=$x(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=h1(h,r),x=h1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function h2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([hF(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return $x((u/i-.5)*2.4+.5)}}function pF(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=ds*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=gi(a)*Math.min(1,.45+.75*r),u=1-gi((i-o)/120),f=gi(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function mF(e){return{corps:h2(e.graine,e.periode,260,5),detail:h2(e.graine+7,e.periode,70,4),bord:h2(e.graine+13,e.periode,340,3)}}let $d=null,J3=!1;function gF(){if($d||J3)return $d;const e=[];for(const t of Ix){const n=Math.ceil(ds*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Ic),r=Math.ceil(n/Ic),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return J3=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=mF(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=pF(t,f,h*Ic,d*Ic),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return $d=e,$d}let fc=null;function V8(e,t){if(fc&&fc.W===e&&fc.H===t)return fc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Ic),a.height=Math.ceil(t/Ic);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(fc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},fc)}function J8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function W8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let W3=[];function yF(e,t,n){const o=Ml(n),r=W3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),Y8(i,t.width,t.height,n),W3[e]={cle:o,toile:s},s):null}let H3=null,bu=null,Id=0;const bF=.5/255;function Sg(e,t,n,o,r,s){if(!o.length)return;const i=V8(t,n);if(i){if(H3!==o){H3=o,bu=null,Id=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?ZR:KR;Id=Math.min(1,Id+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);bu=J8(bu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,Ml(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}bu&&Id*s>=bF&&W8(e,i.c,t,n,bu,s)}}function xF(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),H8(e,t,n,o,r,s,i,a)}function H8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-h1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function Y8(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Ml(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function vF(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=gF(),u=V8(t,n);if(!c||!u)return;const f=n/ds,d=-(1-Ra.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,k=y.r*f;h=J8(h,{x0:M-k,y0:w-k,x1:M+k,y1:w+k});const E=p.createRadialGradient(M,w,0,M,w,k);for(let L=0;L<=6;L++)E.addColorStop(L/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-L/6,1.6))})`);p.fillStyle=E,p.fillRect(M-k,w-k,2*k,2*k)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),Ix.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=yF(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-h1(A,x);E<t;E+=x)e.drawImage(w,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,H8(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),xF(u.bx,t,n,M.clair,x,M.haut*f,A,d);const k=u.bx;k.globalCompositeOperation="source-in",k.drawImage(u.a,0,0),Y8(k,u.b.width,u.b.height,p1),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&W8(e,u.d,t,n,h)}function MF(e){const t=gh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*gh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*gh(e,n=>!!n.premier)+3*t),avance:e.age<0?$x((e.age+5)/5):1}}const X8=[[9,.05],[4,.13],[1.5,.9]];function K8(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of X8)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Ml(r,0)),d.addColorStop(1,Ml(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let Y3=new WeakMap;function X3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=X8[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),K8(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function Z8(e,t,n,o,r,s,i){const a=Math.min(1,Dt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=MF(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?XR(p1,r,.25):p1;if(e.save(),e.translate(f.x-(s-f.defile0)*eF[o],0),e.scale(n,n),d.avance<1||!(u>0)){const b=m.y0+(m.y1-m.y0)*d.avance;K8(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=u*n,M=`${Ml(y)}|${b}|${g}`;let x=Y3.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:X3(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:X3(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},Y3.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,k]of[[x.branches,p],[x.tronc,h]])!w||k<.01||(e.globalAlpha=k,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const m1={actif:!1};function eC(){return m1.actif&&l.lives<=1}const xu=.17,p2=.43,Is=.83,h0=e=>Math.max(0,Math.min(1,e)),yt=e=>{const t=h0(e);return t*t*(3-2*t)},K3=e=>{const t=h0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function wF(e){const t=yt(e/xu),n=h0((e-xu)/(Is-xu)),o=.8*yt((e-xu)/(p2-xu))+.2*yt((e-Is)/((1-Is)*.7)),r=1-yt((e-Is)/((1-Is)*.6)),s=h0((e-p2)/(Is-p2)),i=h0((e-Is)/(1-Is)),c=-.3*t*(1-K3(n*3))+3*Math.PI*K3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function qx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function AF(e,t,n,o,r,s){if(r<=0||r>=1||Z())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*yt(r);e.save(),e.strokeStyle=Ke,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const G=mr,Fo=26,Vt=Fo,ns=G.detache+G.elan,qc=G.hisse+G.coups*G.coup,Pi=qc+G.pose,tC=Pi+G.formation,nr=tC+G.tient,nC=nr+G.retrait,Zc=nC,ta=Zc+G.fane,oi={mue:Pi,mueFin:tC,lache:nr,retraitFin:nC,vol:nr+G.reprise,feuille:ta,fin:ta+G.feuille},CF=(()=>{const e=Array.from({length:G.coups},(o,r)=>r===0?.55:r===G.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),xe=(e,t)=>e[t];function kF(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function oC(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*G.vaEtVient*n;return{dx:G.balance*Math.sin(r)*o,dy:G.chute*Math.pow(n,1.3),rot:G.incline*Math.cos(r)*o,a:n<.5?1:1-yt((n-.5)/.5),u:n}}const LF=e=>yt((e-Pi)/G.efface);function EF(e){return e<nr||e>=oi.vol?0:-3*Math.sin(Math.PI*(e-nr)/G.reprise)}function Z3(e,t,n,o,r,s){return{t:G.detache-1,e:s/G.cadreRef,x0:e,y0:t,large0:n,xBille:z(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Vt),qy:new Float32Array(Vt),qxAvant:new Float32Array(Vt),qyAvant:new Float32Array(Vt),nee:!1,chute:null,glisse:0}}function rC(e,t){const n=G.queue*e,o=G.masse*G.pesanteur*e,r=o/G.raideur,s=t/2-n-G.pointe-o/G.raideurQueue-r;return{L:n,poids:o,bas0:t-G.tenue*e,haut:s}}function SF(e,t,n,o){const{poids:r,bas0:s,haut:i}=rC(e.e,o),a=r/G.raideur,c=k=>{const E=CF[k];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<G.hisse)return{x:e.xBille,y:s,k:G.raideur,ecrase:0,effort:0};if(t>=qc){const k=t>=Zc?i+G.descend*yt((t-Zc)/G.fane):i;return{x:n/3,y:k,k:G.raideur,ecrase:0,effort:0}}const u=Math.min(G.coups-1,Math.floor((t-G.hisse)/G.coup)),f=(t-G.hisse-u*G.coup)/G.coup,d=c(u),h=c(u+1),p=k=>k>0&&k<G.coups?G.cede*e.e:0,m=d.y+p(u),g=G.creux*e.e,y=h.y-G.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=yt(f/.2),b=m+g*A,M=d.x,x=G.raideur*.85;else if(f<.74){const k=(f-.2)/.54;w=Math.sin(Math.PI*k),A=1-yt(k/.3);const E=yt(k);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=G.raideur*1.5}else b=y+(h.y+p(u+1)-y)*yt((f-.74)/.26),M=h.x,x=G.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function PF(e,t,n,o){const{L:r,poids:s}=rC(e.e,n),i=t>=G.accroche&&t<nr;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-G.freinCoeur*e.vx,f=o.k*(o.y-e.y)-G.freinCoeur*e.vy;if(i&&t<Pi){const d=e.bx-(e.x-Math.sin(e.rot)*G.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*G.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,G.raideurQueue*(p-r)+G.freinQueue*y):0;u+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/G.masse*.25)*G.freinBalance,e.bvy=(e.bvy+(-(b*g)/G.masse+G.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function TF(e,t){return e<G.arret?t*yt((e-ns)/(G.arret-ns)):e<nr?t-7:Math.max(.01,(t-7)*(1-yt((e-nr)/G.retrait)))}function DF(e,t,n,o,r,s){if(t<G.accroche||t>=nr)return null;if(t<Pi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*yt((t-Pi)/G.formation)]}function BF(e,t,n,o,r,s){if(t<ns)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=G.queue*e.e,d=TF(t,f)/(Vt-1),h=DF(e,t,n,o,r,s);for(let p=1;p<Vt;p++){const m=(xe(i,p)-xe(c,p))*.985,g=(xe(a,p)-xe(u,p))*.985;c[p]=xe(i,p),u[p]=xe(a,p),i[p]=xe(i,p)+m,a[p]=xe(a,p)+g+.12}if(t>=G.arret-4&&t<G.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Vt-7;g<Vt;g++){const y=(g-(Vt-8))/7;i[g]=xe(i,g)+z((p-xe(i,g))*.05,-3,3)*y,a[g]=xe(a,g)+z((m-xe(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Vt-1]=h[0],a[Vt-1]=h[1];else for(let p=1;p<Vt-1;p++)i[p]=xe(i,p)+(xe(i,p-1)+xe(i,p+1)-2*xe(i,p))*.3,a[p]=xe(a,p)+(xe(a,p-1)+xe(a,p+1)-2*xe(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Vt-1;m++){const g=xe(i,m+1)-xe(i,m),y=xe(a,m+1)-xe(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===Vt-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=xe(i,m)+g*w*M,a[m]=xe(a,m)+y*w*M,i[m+1]=xe(i,m+1)-g*w*x,a[m+1]=xe(a,m+1)-y*w*x}if(!(t<nr))for(let p=1;p<Vt;p++){const m=xe(i,p)-xe(i,p-1),g=xe(a,p)-xe(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=xe(i,p-1)+m/y*d,a[p]=xe(a,p-1)+g/y*d)}}function e5(e,t,n){const o=z((t-ns)/(G.arret-ns),0,1),r=n-G.tenue*e.e;return kF([e.x0,e.y0-6*G.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function sC(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===G.accroche&&(e.bx=xe(e.qx,Vt-1),e.by=xe(e.qy,Vt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<ns){const g=yt((o-G.detache)/G.elan);e.y=e.y0-6*G.gonfle*g,e.largeur=e.large0*(1+G.gonfle*g)}else if(o<G.arret-6){const[g,y]=e5(e,o,n),[b,M]=e5(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=z(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+G.gonfle);e.largeur=x+(G.largeur-x)*yt((o-ns)/(G.arret-ns))}else if(o<ta){const g=SF(e,o,t,n);r=g.ecrase,s=g.effort,PF(e,o,n,g),e.largeur=G.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=oC(o-ta,G.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=G.masse*G.pesanteur*e.e,c=o>=G.accroche&&o<nr,u=c?z((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=yt((o-Zc)/G.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Zc&&o<ta&&(e.largeur=G.largeur*(1-.12*f));const d=z((o-G.hisse)/(qc-G.hisse),0,1)*G.coute;if(o<Zc?e.terni=d:o<ta?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=G.arret-6&&o<ta){const g=-Math.atan2(xe(e.qx,4)-xe(e.qx,0),Math.max(1,xe(e.qy,4)-xe(e.qy,0)))*.7;e.vise+=(z(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+G.penche*f;const h=o>=qc?yt((o-qc)/(Pi-qc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/G.largeur;BF(e,o,t,n,e.x-Math.sin(e.rot)*G.pointe*e.sy*p,e.y+Math.cos(e.rot)*G.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=ns&&e.y>=G.largeur*.75&&(e.relais=o)}function RF(e,t,n){return e.t<Pi?[e.vuX,e.vuY]:[t/3,n/2+EF(e.t)]}const pt=mr;function Pg(e,t,n){return Math.max(t,Math.min(n,e))}function Tg(e){const t=Pg(e,0,1);return t*t*(3-2*t)}function t5(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const FF=pt.dessous-pt.detache-pt.elan;function m2(e,t,n,o){const r=Pg((e-pt.elan)/FF,0,1),s=r*r,i=[0,-6*pt.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=t5(i,a,c,u,s),[h,p]=t5(i,a,c,u,Math.max(0,s-.03)),m=Pg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+pt.gonfle+(o-1-pt.gonfle)*Tg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function $F(e,t,n,o){if(e<pt.elan){const m=Tg(e/pt.elan),g=1+pt.gonfle*m;return{dx:0,dy:-6*pt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=pt.flanche-pt.detache;if(e<r)return m2(e,t,n,o);const s=m2(r,t,n,o),i=m2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=pt.tombeDernier-pt.detache,u=Math.min(e,c)-r,f=Tg(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+pt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=oC(e-c,pt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function IF(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/pt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function qF(e,t){if(Z())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=Z3(l.width-30,-20,pt.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+pt.sous-c,bas:i.bottom,porte:pt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=Z3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let Ec=null;function _F(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function iC(e){return e.dernier?$F(e.age,e.cx,e.cy,e.porte):IF(e)}function aC(){const e=l.sauveur,t=e?iC(e):null;if(!e||!t){Ec?.remove(),Ec=null;return}Ec??=_F(),Ec.style.height=`${e.bas}px`;const n=Ec.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function OF(){const e=l.sauveur;e&&(e.age++,iC(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||sC(t,l.width,l.height),t.t>oi.feuille&&(t.glisse+=o1.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=oi.fin&&(l.porteur=null)),(Ec||l.sauveur)&&aC()}function UF(){l.sauveur=null,l.porteur=null,aC()}const z0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],n5=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function NF(e){let t=n5[0]?.parts??{};for(const n of n5)e>=n.a&&(t=n.parts);return t}function QF(e,t){const n=z0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of z0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function o5(e,t){const n=z0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of z0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const g2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",r5=e=>e==="porte"||e==="serie";function Kp(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function cC(e){return Math.max(0,e-St)/2}function jF(e,t){return Math.max(0,e)*pi*dx.allure+cC(t)}function GF(e,t){return Math.max(0,e-cC(t))/(pi*dx.allure)}function zF(e){return e==="haut"?"bas":"haut"}function Dg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function VF(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<Ze.apres||n)return!1;l.dernierFendu=!0;const o=Ie()<.5?"haut":"bas",r=t===1?Zn(Ze.distMin,Ze.distMax):Zn(Ze.foncerMin,Ze.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function JF(e,t){if(e.x-t.dist<=l.birdX+St+Ze.gardeFonce)return!1;const n=e.x-t.dist-Ze.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??be;if(o.x<e.x&&o.x+r>n)return!1}return!0}function WF(e,t){const n=e.x+(e.w??be),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-Ze.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=GF(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*St-c*Kp())}return r}function s5(e,t){return t.sens===-1&&!JF(e,t)&&(t.sens=1,t.dist=Zn(Ze.distMin,Ze.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,WF(e,t)),t.dist>=Ze.reculMin)}function HF(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-Dg(t.t/Ze.recul))*t.dist}function i5(e){return e.x>l.birdX+St+Ze.garde}function a5(){return!l.injecting&&l.tnPhase==="none"}function YF(e,t){const n=e.w??be,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<Ze.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:Ze.eclatVie})}}function XF(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??be,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=zF(t.cote),t.etat="fini",YF(e,t.cote)}function KF(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??be,r=n.sens===-1?Ze.declicFonce:Ze.declic;if(t.x+o/2>l.width*r)continue;a5()&&i5(t)&&s5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<Ze.presage)continue;a5()&&i5(t)&&s5(t,n)?XF(t,n,e):n.etat="fini"}else{const o=Dg(n.t/Ze.recul);n.t=Math.min(Ze.recul,n.t+l.slowMul),t.x+=(Dg(n.t/Ze.recul)-o)*n.dist*(n.sens??1),n.t>=Ze.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const Bg=["dot","square","diamond","bar"];function lC(e,t){const n=Bg[Ie()*Bg.length|0];if(n==="bar"){const o=Zn(22,50),r=Zn(8,16);return Ie()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function ZF(e=!1){const t=8+Math.min(8,l.progress*.015)+Ie()*12,n=22,o=lC(n+Ie()*(l.height-2*n),t);n$(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function e$(e,t){const{width:n,height:o}=l,r=Kp();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??be)<=l.birdX-St)continue;const y=HF(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+St))/r,c=s?Math.max(0,i+(s.w??be)-(l.birdX-St))/r:0,u=a-Math.max(dx.reaction,c),f=s?s.cy??o/2:l.birdY,d=jF(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=z(f,t,o-t);return[m,m]}function Rg(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function uC(e){return!e.dead&&!e.bouncy&&Bg.includes(e.t)}function t$(e,t,n){const o=mg.garde;return n>e.x-o&&t<e.x+(e.w??be)+o}function n$(e,t){const[n,o,r,s]=ba(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!t$(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-St,g+y/2+i+St])}const c=j0()<yg.jusqua?o$():[];if(!a.length&&!c.length)return;const u=l.height,f=yg.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=Rg(d,t,u-t,[...a,...h])??Rg(d,t,u-t,a);p!==null&&(e.y=p)}function o$(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<yg.voisins;t--){const n=l.obs[t];!n||!uC(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function Fg(e,t){const[n,o]=e$(e,t),r=Ie(),s=l.width,i=l.obs.filter(u=>{if(!uC(u))return!1;const[f,,d]=ba(u);return d>s-mg.garde&&f<s+be+mg.garde}),a=i.map(u=>{const[,f,,d]=ba(u);return[f-e-St,d+e+St]}),c=Rg(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=ba(u);if(d<=c-e-St||f>=c+e+St)continue;const h=c-e-St-d,p=c+e+St-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function r$(e=null){const t=z(l.currentGap+(Ie()-.5)*20,60,180),o=Fg(t/2,t/2+8),r={t:"couloir",x:l.width,w:be,cy:o,gap:t},s=VF(r,e);return l.obs.push(r),s}function s$(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Zn(50,100),m=h/2+20,g=f===null?Fg(h/2,m+o):z(f+(Ie()<.5?-1:1)*Zn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:be,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=cB,l.serieCD=lB;return}let r=130-Math.min(70,l.progress*.05)-Ie()*55;r=z(r,40,130);const i=r/2+20,a=Fg(r/2,i+o);l.obs.push({t:"gate",x:t,w:be,cy:a,gap:r,half:i,scored:!1,flash:0})}const fC=2;function dC(){const e=z(hC(40),50,110),t=Math.max(40,e-60);return Zn(t,e)}function hC(e){return(l.width-(l.birdX+e))/Kp()-fC}function c5(e,t){return Math.max(1,Math.min(Zn(45,90),pC(e,t)))}function pC(e,t){const n=Kp()+Math.max(0,-t);return(e-(l.birdX+40))/n-fC}function mC(e){const t=Math.max(1,pC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function gC(e,t){const n=e+Ie()*(l.height-2*e);return t?t.hauteur(n,e):n}function yh(e="simple",t){const{dirs:o}=d1("bomb");l.obs.push({t:"bomb",x:l.width,y:gC(22,t),life:0,fuse:t?t.meche():dC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function bh(e="simple",t){const{dirs:o}=d1("bombsq");l.obs.push({t:"bombsq",x:l.width,y:gC(30,t),life:0,fuse:t?t.meche():dC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function l5(e=!1){l.obs.push({t:"heart",x:l.width,y:22+Ie()*(l.height-44),s:e?S3*sn.taille:S3,...e?{rare:!0,battu:0}:{}})}function i$(){const e=be+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const y2=.02,a$=.03*sn.part;function c$(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=j0()+uB),j0()<l.coeurApres}function l$(){Oi("decor");const e=Ie(),t=c$();if(e<y2)return l.lives<mo&&!t?l5():l.lives===mo&&e<a$&&q8("coeurRare")?l5(!0):d5(f5(e/y2));d5(f5(yC(e,y2,1)))}function yC(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const u5=3;function f5(e){const t=NF(j0()),n=o5(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return g2(n)&&l.mursDus.length<u5&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=r5(n)&&!r(n)?n:null,u}const s=u=>g2(u)&&l.couloirCD>0||r5(u)&&l.porteCD>0||r(u);if(!s(n))return n;g2(n)?l.mursDus.length<u5&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of z0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=QF(n,t);return o5(yC(e,a,c),i)}function d5(e){switch(e){case"flottant":case"retour":return ZF(e==="retour");case"porte":case"serie":return s$(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=r$(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return yh("simple");case"gigogne":return yh("gigogne");case"muette":return yh("muette");case"carree":return bh("simple");case"carreeGigogne":return bh("gigogne");case"carreeMuette":return bh("muette")}}function u$(e){const{tn:t}=l;if(!t)return;Oi("afflux");const n=26,o=n+Ie()*(l.height-2*n),r=lC(o,e*Zn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Ie()<.5?-1:1)*Zn(.42,.84),c=Math.atan2(i,s)+a,u=Zn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function $g(e){return e.trem!==void 0}function _x(e,t=Ir){const n=$g(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function bC(e,t=Ir){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function xh(e,t=Ba,n=Ir){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(Ke.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function xC(e,t=Ir,n=Ba){for(const o of _x(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const f$=Math.max(Ir.terniT,Ar.terniT);function d$(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<f$&&t.terni++}const h$=[1,1.5,2];let Zp=1;function Uie(){return Zp}function Nie(e){h$.includes(e)&&(Zp=e)}function vC(e){return e*Zp}function p$(e){return e/Math.sqrt(Zp)}let MC=Qe.echos;function m$(){return MC}function Qie(e){MC=e}const g$={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Ig={...g$};function wC(){return Ig}function jie(e){Ig={...Ig,...e}}function $e(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const AC=4,el=512,lo=96,CC=1.5,h5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],y$=7,b$=9.4,kC=.9,LC=1.6,p5=Math.PI*2,em=mB;function x$(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function v$(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const M$=1+em.irregulier*(kC+LC),m5=new Map;function w$(e){let t=m5.get(e);if(t)return t;t=new Float32Array(el*lo);const n=h5.map(([s,i],a)=>({m:s,a:i,p:$e(7,e,a,0)*p5,w:($e(7,e,a,1)-.5)*b$})),o=h5.reduce((s,[,i])=>s+i,0),r=Array.from({length:y$},(s,i)=>({th:$e(7,e,10+i,0)*p5,l:.12+$e(7,e,10+i,1)*.25,u0:$e(7,e,10+i,2),ul:.25+$e(7,e,10+i,3)*.4}));for(let s=0;s<el;s++){const i=v$(s/el*4);for(let a=0;a<lo;a++){const c=a/(lo-1)*CC;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*lo+a]=1+em.irregulier*(kC*u/o+LC*f)}}return m5.set(e,t),t}function A$(e,t,n,o){const r=w$(e),s=x$(t,n)/4*el,i=Math.min(lo-1.001,Math.max(0,o/CC*(lo-1))),a=Math.floor(s)%el,c=(a+1)%el,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*lo+u]+(r[c*lo+u]-r[a*lo+u])*f,p=r[a*lo+u+1]+(r[c*lo+u+1]-r[a*lo+u+1])*f;return h+(p-h)*d}function C$(e,t,n,o){return Math.min(1,EC(e,t,n,o))**(1/em.lent)}function EC(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(A$(o,e,t,r/n)*n)}function k$(e,t){return Math.min(1,Math.max(0,e)/(M$*t))**(1/em.lent)}const L$=32,V0=4,Ve=Math.round(Qe.de/_),E$=Math.round(Qe.fin/_)-Ve,ri=(()=>{const e=Qe.accelere,t=Math.max(_,e.fin-Ve*_),n=E$*_,o=Math.LN2/e.doublement,r=c=>Qe.elan.part*-Math.expm1(-c/Qe.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*_);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function SC(e){const t=Math.min(1,Math.max(0,e));let n=0,o=ri.length-1;for(;o-n>1;){const i=n+o>>1;ri[i]<=t?n=i:o=i}const r=ri[n],s=ri[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function S$(e){const t=e-Ve;if(t<=0)return 0;const n=ri.length-1;if(t>=n)return 1;const o=Math.floor(t);return ri[o]+(ri[o+1]-ri[o])*(t-o)}function PC(e){return Ve+Math.round(SC(e))}function P$(e){return Ve+Math.floor(SC(e)-1e-6)}function Cr(){return PC(1)}const TC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function DC(e){return Qe.pas*e/375}function BC(e,t,n,o,r){const s=e>0&&e<n?($e(V0,e,t,0)-.5)*Qe.bouge*r:0,i=t>0&&t<o?($e(V0,e,t,1)-.5)*Qe.bouge*r:0;return[e*r+s,t*r+i]}function T$(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const vu=new Map;function Ox(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=vu.get(o);if(r!==void 0)return r;let s=T$(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,EC(u-n.x,f-n.y,s,AC))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return vu.size>=4&&vu.delete(vu.keys().next().value),vu.set(o,s),s}function g5(e,t,n){const o=Math.min(1,e/Qe.elan.part),r=Qe.proche*e+(1-Qe.proche)*o*$e(V0,t,n,2);return PC(r)}function Ux(e){return wt.point.coeur*e/ne.ecranRef}function y5(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return C$(g*M,y*M,i,AC)}function*RC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Qe.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=y5(e,t,u,f,c,n,o,r);if(d>=Qe.morceaux){const h=g5(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,g5(y5(e,t,h,p,1,n,o,r),h,p),1)}}}function D$(e){for(;;){const t=e.next();if(t.done)return t.value}}const Mu=new Map,B$=4;function R$(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Mu.get(o);if(r)return r;const s=DC(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Ox(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=BC(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);D$(RC({ny:a,sx:u,sy:f},i,n,c,Ux(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Mu.size>=B$&&Mu.delete(Mu.keys().next().value),Mu.set(o,h),h}function F$(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function $$(e,t,n,o,r,s=!1){const i=R$(n,o,r),a=F$(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*I$(e,t,n,o,r,s=2e3){const i=DC(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let L=0;L<=a;L++){L&&L%h===0&&(yield);for(let T=0;T<=c;T++){const[P,S]=BC(L,T,a,c,i);f[L*(c+1)+T]=P,d[L*(c+1)+T]=S}}const p=Ve,m=Cr()-p,g=Ox(e,t,n),y=new Int32Array(u),b=new Uint8Array(u);yield*RC({ny:c,sx:f,sy:d},a,n,g,Ux(t),(L,T,P,S)=>{y[L*c+T]=P,b[L*c+T]=S},Math.max(1,Math.floor(s/(Qe.bloc*c))));const M=new Uint8Array(u),x=Math.min(1,r);let A=p;for(let L=0;L<u;L++){L&&L%s===0&&(yield);const T=Math.floor(L/c),P=L-T*c,S=T*(c+1)+P,F=(T+1)*(c+1)+P,B=(f[S]+f[F]+f[F+1]+f[S+1])/4;(d[S]+d[F]+d[F+1]+d[S+1])/4;const $=y[L];if(b[L]){const I=b[L]===1?x*Qe.envolFin:x;M[L]=$e(V0,T,P,3)<I?1:0}P===c-1&&Math.abs(B-e/2)<L$+i&&(A=Math.max(A,$))}const w=new Int32Array(m+2);for(let L=0;L<u;L++)w[y[L]-p+1]++;for(let L=1;L<w.length;L++)w[L]+=w[L-1];const k=w.slice(0,m+1),E=new Uint32Array(u);for(let L=0;L<u;L++)E[k[y[L]-p]++]=L;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function FC(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function q$(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function _$(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ve+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function O$(e,t){const n=Math.floor(t/e.ny);return Math.floor($e(V0,n,t-n*e.ny,4)*4294967296)}function U$(e){if(e<Ve)return 0;const t=Math.max(Qe.lisere.min/_,Qe.lisere.part*(Cr()-Ve));return TC((e-Ve)/t)}function $C(e){return e<Ve?0:TC((e-Ve)/(Qe.zephyr/_))}function N$(e,t){return t>=e.basFini}function Q$(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;FC(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const tl=(e,t,n)=>Math.max(t,Math.min(n,e)),wu=(e,t,n)=>e+(t-e)*n,g1=e=>{const t=tl(e,0,1);return t*t*(3-2*t)},ks=Math.round(ne.montee/_),IC=Math.round((ne.montee+ne.effondrement)/_);function j$(e){const t=1-ne.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(ne.accel*o)-1)/(Math.exp(ne.accel)-1)}const b5=(()=>{const t=1-(1-(1-ne.douceur))/2;return ne.accel/(Math.expm1(ne.accel)*t)})(),G$=Math.round(Qe.de/_)*_/ne.montee,qC=1.3;function _C(e,t){const o=qC*(1-t)/((1-G$)*ne.montee)*Fa/Math.max(1e-6,e);return tl((o-b5)/(1-b5),0,1)}function OC(e,t){return t*e+(1-t)*j$(e)}function z$(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;OC(s,t)<e?n=s:o=s}return(n+o)/2}const Fa=ne.effondrement+ne.entree;function V$(){const e=ne.seuil,t=ne.ecranRef,n=Yf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/ne.rMontee),r=Math.log(e.r*n/ne.rMontee)/o,s=ne.montee+Fa,i=_C(o,wt.point.coeur/ne.rMontee),a=Math.min(ne.montee+z$(r,i)*Fa,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/_);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*_,ajout:c}}const Lt=V$(),qr=Math.round((ne.montee+Fa)/_)+Lt.ajout;function vt(e){const t=e*_;if(t<=Lt.a)return e;const n=t-Lt.a;if(n>=Lt.horloge)return e-Lt.ajout;const o=Lt.duree/Lt.horloge,r=Math.PI*n/Lt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Lt.a+Lt.duree*i/Math.PI)/_}const dc={milieu:Lt.milieu,b:Lt.a+Lt.duree};function J$(e){const t=vt(e)*_-Lt.a;return t>0&&t<Lt.duree?Math.sin(Math.PI*t/Lt.duree)**2:0}const Ka=Math.round((Lt.a+Lt.horloge/2)/_);function UC(e){const t=vt(e)*_;return 1-g1((t-(Lt.milieu-ne.seuil.eteint))/ne.seuil.eteint)}const qg=Math.round(Qe.de/_);function NC(e){return g1((vt(e)*_-ne.montee)/Fa)}function W$(e){const t=vt(e)*_;if(t<ne.montee)return{phase:"montee",part:Math.max(0,t/ne.montee)};const n=t-ne.montee;if(n<ne.effondrement)return{phase:"effondrement",part:n/ne.effondrement};const o=n-ne.effondrement;return o<ne.entree?{phase:"entree",part:o/ne.entree}:{phase:"tube",part:0}}function or(e){const t=vt(e)*_;return{montee:tl(t/ne.montee,0,1),effondrement:tl((t-ne.montee)/ne.effondrement,0,1),entree:tl((t-ne.montee-ne.effondrement)/ne.entree,0,1)}}function Yf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function H$(e,t,n){const o=or(e).montee,r=t.h/ne.ecranRef,s=ne.rMontee*r,i=Yf(t,n),a=or(qg).montee;let c=e>=qg?wu(wt.point.coeur*r,s,((o-a)/(1-a))**qC):0;const u=tl((vt(e)*_-ne.montee)/Fa,0,1);if(u>0){const g=Math.log(i/s);c=s*Math.exp(g*OC(u,_C(g,wt.point.coeur/ne.rMontee)))}const f=g1(S$(e))**2,d=wu(t.x+t.w*ne.x,t.x+t.w/2,f),h=wu(t.y+t.h*ne.y,t.y+t.h/2,f),p=Cr()*_,m=g1((vt(e)*_-p)/Math.max(_,ne.montee+Fa-p));return{x:wu(d,n.x,m),y:wu(h,n.y,m),r:c}}const _g=Oe.cadre,Y$=(e,t,n)=>Math.max(t,Math.min(n,e)),qd=(e,t,n)=>e+(t-e)*n,nl=Ve,QC=qr-Math.round(_g.avance/_),jC=qr-1,X$=1.5;function K$(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=Y$(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:qd(d,p,y/g),y0:qd(h,m,y/g),x1:qd(d,p,(y+1)/g),y1:qd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function Z$(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function eI(e,t,n,o){return e.map((r,s)=>{const i=Z$(r);return{...r,tb:Math.min(jC,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:$e(5,s,0,1)<Math.min(1,_g.envol*vC(_g.densite))}})}function tI(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(jC,Math.max(i.tb,n))}})}function nI(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Qi=(e,t,n)=>Math.max(t,Math.min(n,e)),oI=(e,t,n)=>e+(t-e)*n,Yt=e=>{const t=Qi(e,0,1);return t*t*(3-2*t)};function rI(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const sI=rI(.2,.7,.3,1),yi=ve.monts,Qn=ve.zephyr,Og=yi.traversee+yi.descente,Nx=[0,1,2,3].map(e=>yi.debut+e*yi.ecart),Ug=Qn.naissanceDebut,Ng=Ug+Qn.naissanceDuree,Qg=Ng+Qn.voyage,GC=Qg+Qn.deroule,au=GC+Qn.plane,iI=ve.ciel.debut+ve.ciel.duree,yr=Math.max(Nx[3]+Og+yi.sechage,ve.bandeau.debut+ve.bandeau.echelon+ve.bandeau.fondu,ve.cadre.debut+ve.cadre.fondu,au+.3,iI+ve.page.lavage+ve.page.retardVrai),aI=Qi(ve.reserve.extinction,au,yr-.3),zC={main:au},cI=Math.round(yr*60);function y1(e,t){const n=ve.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Qi((e-n.debut)/n.duree,0,1),a=.7*i+.3*Yt(i);return{y:r+(s-r)*a,e:a}}function lI(e,t){const n=ve.ciel;let o=n.debut,r=n.debut+n.duree;if(y1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;y1(i,t).y<e?o=i:r=i}return r}function Qx(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const b1=Math.PI*2,uI=b1*Qx(5,1,2,3),fI=b1*Qx(5,4,5,6);function dI(e,t){return ve.ciel.ondulation*t*(1/3*Math.sin(b1*e/(60*t)+uI)+2/3*Math.sin(b1*e/(220*t)+fI))}function VC(e){return Yt((e-ve.ciel.debut)/ve.ciel.duree)}function JC(e){return 1-VC(e)}function hI(e,t,n,o,r){const s=Nx[e];if(t<s)return null;const i=(t-s-Og)/yi.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Qi((t-s)/Og,0,1),u=a*yi.traversee/yi.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Yt(i),seche:!0}}function pI(e,t){return Qi((t-Nx[e])/.5,0,1)}function x5(e,t,n,o){const r=lI(t,n)+(o?ve.page.retardVrai:0);return Qi((e-r)/ve.page.lavage,0,1)}function jg(e){return 1-Yt((e-.15)/.4)}const mI=10.5;function gI(e){if(e>=yr)return null;const t=aI,n=1-Yt((e-t)/(.6*(yr-t))),o=1-Yt((e-(t+.3*(yr-t)))/(.7*(yr-t))),r=ve.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function yI(e,t,n,o,r=1){if(e<Ug)return null;const s=Qn.naissanceRayon/mI,i=gI(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Qn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<Ng){const p=Yt((e-Ug)/Qn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Yt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Qn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<Qg){const p=Yt((e-Ng)/Qn.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:oI(s,1,p),peur:Qn.peur*(1-p),regard:f(g,y)}}if(e<GC){const p=(e-Qg)/Qn.deroule,m=Yt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Qn.souffle*r*Math.sin(Math.PI*Qi(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<au?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function bI(e,t,n){const o=Yt((e-.6)/.4);if(o<=0)return null;const r=1-Yt((e-(yr-.3))/.3),s=ve.reserve,i=e<au?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=yr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function xI(e,t,n,o=!1){const r=ve.bandeau;return o?n>=r.debut?1:0:sI((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function WC(e,t=!1){const n=ve.cadre;return t?e>=n.debut?1:0:Yt((e-n.debut)/n.fondu)}function vI(e){return Qi((e-au)/ve.stick,0,1)}function MI(e){return e<ve.rampe?0:Yt((e-ve.rampe)/(yr-ve.rampe))}function wI(e){return 1-Yt((e-(yr-ve.pluie))/ve.pluie)}function Ls(e=l){return e.gcPhase!=="none"}function la(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function AI(e=l){return e.gcPhase==="montee"&&e.gcT>=qg||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Dr(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function Es(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*_:0}function Gg(e=l){return e.gcPhase==="retour"&&Es(e)>=zC.main}const b2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function J0(e){const t=or(e),n=_e.zephyr,o=Math.max(b2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,b2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*b2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function CI(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return MI(Es(e));case"effondrement":return 1-or(e.gcT).effondrement;default:return 0}}function hs(e=l){return e.gcPhase==="retour"?VC(Es(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-NC(e.gcT)}function kI(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=nl+Oe.relais;case"retour":return WC(Es(e),t)<1;default:return!0}}function wl(e,t=l){return la(t)||Ls(t)&&t.gcPremier.coupe[e]}function LI(e,t=l){const n=t.gcPremier.depart[e];if(!Ls(t)||n<0)return null;const o=(t.gcT-n)*_/Oe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Al(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(nt.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function tm(){return Math.min(l.width,l.height)}function Ht(){return tm()*cn.coeur/hx}function EI(){return tm()*.174}function jx(){return tm()*cn.portee/hx}function v5(){return tm()*cn.rupture/hx}function SI(){return l.currentSpeed*(cn.vit/2.4)}function Cl(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=z((e-t.x)/EI(),0,1);return n+(1-n)*o}function ps(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function PI(e,t,n){F8(e,t,n)}function HC(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function zg(e,t){const n=e.w??be,o=Jf(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(HC(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function ms(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function M5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??be)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*Cl(e.x),y=(u-(e.pvy??u))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),ms(x)}function TI(e,t){const n=e.x+(e.w??be)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(M5(e,n,(i+a)/2,e.w??be,a-i,1)),u-c>3&&t.push(M5(e,n,(c+u)/2,e.w??be,u-c,-1))}function nm(){const{braise:e}=l;e&&(Ar.tremble>0?e.trem=0:YC())}function YC(){const{braise:e}=l;if(!e)return;const t=Ar,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ms({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(ms({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}xC(e,t,Ei),l.braise=null}function DI(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(ms({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Za(){const{relic:e}=l;e&&(Ir.tremble>0?e.trem=0:XC())}function XC(){const{relic:e}=l;if(!e)return;const t=Ir,n=e.s*.6-Np/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ms({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(ms({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}xC(e),l.relic=null}function BI(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!Lx(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,Za(),nm())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/dh),s=e+Ht()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=cn.fond*r*l.slowMul;l.birdX=Math.min(e-De,l.birdX+a/u*f),l.birdY=z(l.birdY+c/u*f,an+De,t-an-De);const d=Math.min(1,l.tnWarn/dh);l.tnScroll=1-(1-E3)*(1-(1-d)*(1-d)),l.tnWarn>=dh&&(l.tn={x:e+Ht()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=SI()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=z(o,-.5,cn.chase)*l.slowMul,n.y=z(n.y,Ht(),t-Ht()),n.ring+=.05*l.slowMul,n.x<-Ht()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/zD)),l.tnScroll=1-(1-E3)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",zf(l,"tn"))}function RI(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/jx()),c=Math.max(0,cn.force-cn.fond),u=(cn.fond+c*Math.pow(a,cn.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=z(l.birdX,De,n-De),l.birdY=z(l.birdY,an+De,o-an-De),i<Ht()?l.invulnTimer>0||m1.actif?(l.birdX=z(l.birdX-r/i*(Ht()+6),De,n-De),l.birdY=z(l.birdY-s/i*(Ht()+6),an+De,o-an-De),!1):(e(),!0):!1}function w5(e,t,n){F8(e,t,n)}function FI(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||Dr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=ba(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||Dr(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of Jf(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(w5(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&mC(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(w5(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=ba(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function $I(){const{tn:e}=l;if(!e)return;const t=jx()*1.1,n=Ht(),o=[];for(const r of l.obs){if(r.dead||ps(r))continue;const s=e.x-Sx(r),i=e.y-Px(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){A5(r)&&(zg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*cn.frag*.06*l.slowMul,(a<v5()||r.fat>=1||A5(r))&&(zg(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){DI(r,o),r.dead=!0;continue}}}else PI(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<v5()){TI(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function A5(e){const t=e.w??be;return e.x+t>l.width||e.x<l.birdX+L3.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=L3.pas)}function II(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(u$(Ht()),l.tnAffluxT=GD):l.tnAffluxT=0}const _d=()=>{},ec={onDeath:_d,onLaunch:_d,onRelicCaptured:_d,onStake:_d};function KC(e){Object.assign(ec,e)}const ZC={relics:!1};function p0(e){return`Niveau ${e}`}const ek=[1,1.5,2,2.5,3];function W0(e){return ek[e-1]??1}function kl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const qI=120,tk=qI+350,_I=600,OI=1e3,UI=tk+_I+OI,Od=new WeakMap;function NI(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function QI(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Od.set(e,(Od.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=p0(t),o.append(r),o.setAttribute("aria-label",n?`${p0(t)} réussi`:p0(t)),!(e instanceof HTMLElement))return;const s=e,i=Od.get(s)??0,a=()=>Od.get(s)===i&&s.isConnected;NI(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},tk)})}function jI(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Ss(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function tc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=Y.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&QI(o,Y.active?Y.level:null,t)}let Vg=-1,x1=-1,H0=-1,Jg=null,_c=mo;const Se={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let go=null;const $a=()=>D("taw")?.querySelector(".g-head h2")??null;function kr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Se.chiffres.get(e);if(r?.size){re(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function GI(){Vg=-1,x1=-1,H0=-1,Jg=null,_c=mo,zx()}function om(){const e=Math.floor(l.score);e!==Vg&&(Vg=e,kr("tawScore",e));const t=Math.floor(l.souffle);t!==x1&&(x1=t,kr("tawSouffle",t));const n=l.avale.rougit>0;n!==Jg&&(Jg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==H0&&(H0=o,Ti())}function Ti(){const e=Math.max(0,l.lives);e>mo&&(_c=Ex),Ss("tawLives",e,_c,_c-mo),Gx(),_c>mo&&e<=mo&&WI()}function Gx(){const e=D("tawLives");if(!e||!Se.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Se.coeurs.has(t.length-1-o)))}function nk(){const e=$a();if(!e)return[];if(go===null){go=e.textContent??"",e.setAttribute("aria-label",go),re(e);for(const t of go){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Wg(e){switch(e.sorte){case"coeur":Se.coeurs.add(e.rang),Gx();return;case"lettre":{Se.lettres.add(e.rang),nk()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Se.chiffres.get(e.id)??new Set;t.add(e.rang),Se.chiffres.set(e.id,t);const n=D(e.id);n&&kr(e.id,n.textContent??"");return}case"case":Se.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Se.nom=!0,$a()?.classList.add("parti");return}}function ok(){return[...go??$a()?.textContent??""].length}function zI(e){switch(e.sorte){case"coeur":return Se.coeurs.has(e.rang);case"lettre":return Se.nom||Se.lettres.has(e.rang);case"chiffre":return Se.cases.has(e.id)||!!Se.chiffres.get(e.id)?.has(e.rang);case"case":return Se.cases.has(e.id);case"nom":return Se.nom}}function VI(){return Se.coeurs}function Xf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Kf(e){if(e.sorte==="lettre"){const t=$a();if(!t||e.rang<0)return null;if(go!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Se.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function JI(e,t=!0){if(!Se.coeurs.delete(e)||(H0=Math.max(0,l.lives),Ti(),!t))return;const n=Xf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function C5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function rk(){return Se.coeurs.size>0||Se.lettres.size>0||Se.chiffres.size>0||Se.cases.size>0||Se.nom}function zx(){if(!rk())return;const e=Se.coeurs.size>0,t=[...Se.chiffres.keys()];if(Se.coeurs.clear(),Se.lettres.clear(),Se.chiffres.clear(),e&&Gx(),go!==null){const n=$a();n&&(n.textContent=go,n.removeAttribute("aria-label")),go=null}for(const n of t){const o=D(n);o&&kr(n,o.textContent??"")}for(const n of Se.cases)C5(D(n));Se.cases.clear(),Se.nom&&C5($a()),Se.nom=!1}const x2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let v2=!1;function sk(e){if(e===null){if(!v2)return;v2=!1;for(const s of x2)D(s)?.style.removeProperty("opacity");const r=$a();r&&go!==null&&!rk()&&(r.textContent=go,r.removeAttribute("aria-label"),go=null);return}v2=!0;const t=nk(),n=t.length+x2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),x2.forEach((r,s)=>o(D(r),t.length+s))}function WI(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{_c=mo,Ti()},{once:!0}))}function HI(){H0=Math.max(0,l.lives),Ti();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>mo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Uu(e){x1=e,kr("tawSouffle",e)}function YI(){const e=D("tawSouffle");e&&(Ta(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function Zf(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&Ta(t,"bump"))}function ik(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||la(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!wl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!wl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const XI=60;function KI(){const e=Hf(),t=TE(Fl(j.heure,{trou:0,defi:j.etats.defi},0,e),e);return{jour:wy(t,DE),gris:wy(t,Zj),nuit:t.nuit,teinte:BE(t.nuit)}}let Y0=1;function Ps(){return Y0}function Vx(e,t=1){const n=e.canvas;Y0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-Y0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let k5=-1;function ZI(e=document.documentElement){const t=KI(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*XI),r=t.nuit>0;if(o===k5&&r===e.classList.contains("nuit"))return;if(k5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);Y0=1;return}const s=Fl(j.heure,{trou:0,defi:j.etats.defi},0,Hf()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),Y0=Number((t.teinte*100).toFixed(1))/100}const v1=new Map;function Jx(e,t=Ps()){const n=Math.min(1,s8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=v1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,v1.set(o,r)),r}function rm(e,t=Ps()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function bn(e,t=Ps()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=v1.get(n);return o||(o=`#${rm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,v1.set(n,o)),o}function Wx(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!wl("bleue")}function Hx(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!wl("rouge")}function M1(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function Ud(e,t){return e+Math.random()*(t-e)}function eq(e){if(e<0||e>=at.duree)return 0;if(e<at.montee)return e/at.montee;const t=(e-at.montee)/(at.duree-at.montee);return 1-t*t*(3-2*t)}function tq(e){const t=Math.round(Ud(at.vieMin,at.vieMax)),n=Ud(at.elanMin,at.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:Ud(-.15,.15),vie:t,vieMax:t,r:Ud(at.rMin,at.rMax),cote:e}}function ol(e){if(e<0)return 0;const t=Math.min(1,e/at.course);return(1-Math.cos(Math.PI*t))/2}function L5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=at.course&&(r=-1,o=0)):o>=0&&(o++,n=eq(o),o>=at.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-at.tombe)),{presence:n,t:o,pret:t,c:r}}function E5(e,t){if(!(t<0||t>=at.emission))for(let n=0;n<at.debit;n++)l.nueeGrains.push(tq(e))}function nq(){const e=iu(),t=L5({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(Wx()||M1(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=L5({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(Hx()||M1(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,E5("bleue",l.nueeBleueT),E5("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=at.frein,s.vy=Math.max(-.35,Math.min(at.erranceMax,s.vy+(Math.random()-.5)*at.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const S5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],oq={bleue:S5(Si),rouge:S5(ru)};function na(e,t=1){const[n,o,r]=rm(oq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Hg=Xe.coudeTrait,Au=Hg*.9;function M2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function P5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Ia(e,t+(n-t)*i/s,o));return r}function rq(e,t,n){const o=Yx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(M2(e,P5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),na(t.cote),Hg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));M2(e,P5(t,t.sBas,i,o),na(t.cote),Hg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Oc(t,i,n),u=Oc(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?Ia(t,t.sBas,o):[a.x,a.y],h=u?Ia(t,t.sHaut,o):[f.x,f.y];let p=na(t.cote),m=Au;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=na(t.cote,1-.75*Math.min(1,g)),m=Au+(.5-Au)*Math.min(1,g)}else{const g=dk(t,i,n);g>0&&(p=na(t.cote,1-.5*g),m=Au+(.6-Au)*g)}M2(e,[d,h],p,m)}}function sq(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)rq(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=na(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=na(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function it(e,t){return e+Math.random()*(t-e)}const et={w:Xe.ref,bord:0,r:Xe.coudeR,cote:Xe.coudeCote,rb:Xe.coinBas,bas:Xe.basLong};function iq(e){Object.assign(et,e)}function ed(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function ak(e=et){const t=ed(e);return t.total>0?t.droit/t.total:1}function aq(e=et){const t=ed(e);return t.total>0?(t.droit+t.arc)/t.total:1}function cq(e,t=et){const n=ed(t),o=n.droit+n.arc+n.cote*Xe.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function xa(e,t,n=et){const o=ed(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function lq(e,t){return xa(e,ol(t)).x/et.w}function uq(e,t){return xa(e,ol(t)).y}function sm(e){l.filetGrains.length<Xe.max&&l.filetGrains.push(e)}function fq(e,t){const n=lq(e,t),o=uq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Xe.traineeDebit;s++){const i=Math.round(it(22,46));sm({cote:e,u:n,y:o+it(-1,1),vx:r*it(0,.35),vy:it(-.25,.45),vie:i,vieMax:i,r:it(.6,1.5)})}}function dq(e){const t=xa(e,1),n=t.x/et.w,o=e==="bleue"?1:-1;for(let r=0;r<Xe.bris;r++){const s=Math.round(it(20,40));sm({cote:e,u:n,y:t.y,vx:o*it(.2,1.4),vy:it(-.8,1.4),vie:s,vieMax:s,r:it(.8,1.8)})}}function hq(e){if(mq(e),Math.random()>Xe.fumee)return;const t=Math.round(it(50,95)),n=it(.01,.49);sm({cote:e,u:e==="bleue"?n:1-n,y:it(-1,1),vx:it(-.12,.12),vy:it(-.22,.22),vie:t,vieMax:t,r:it(.6,1.7)})}function pq(e,t){const n=et.bord+t;return{u:(e==="bleue"?n:et.w-n)/et.w,y:et.r+Math.random()*et.cote}}function mq(e){if(et.cote<=0||Math.random()>Xe.fumeeCote)return;const t=Math.random()<.5,n=pq(e,t?-it(1,3):it(1,4)),o=Math.round(it(50,95)),r=e==="bleue"?1:-1;sm({cote:e,u:n.u,y:n.y,vx:r*(t?-it(.02,.1):it(.05,.3)),vy:it(-.15,.15),vie:o,vieMax:o,r:it(.6,1.7),pale:t?1:Xe.dedans})}function gq(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,ol(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Xe.coudeTombe),r.a===0&&(r.e=0))}function yq(e){if(l.injecting)return null;const t=LI(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function bq(){const e=Z();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(gq(n,o,r,yq(n)),e)continue;o>0&&fq(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&dq(n),r&&o<0&&hq(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Xe.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const T5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),xq={bleue:T5(Si),rouge:T5(ru)};function ua(e,t){const[n,o,r]=rm(xq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let D5=null,ck=0,Jr=null,w1=!1;function vq(){if(!Jr)return null;const e=Jr.y0-Jr.oy;return{yF:e,r:et.r,haut:e+et.r,bas:e+et.r+et.cote,xG:et.bord-Jr.ox,xD:et.w-et.bord-Jr.ox}}let Nd=null;function Mq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;ck=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Jr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return iq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Xe.basLong,(t/2-m-f)/2))}),d}function wq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=Mq(e,t,n);if(e!==D5&&(D5=e,Nd=e.getContext("2d"),w1=!1),!Nd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,w1=!1),Nd.setTransform(r,0,0,r,0,0),{c:Nd,w:t,h:n,y0:o}}function B5(e,t,n,o){const r=xa(t,ol(n)),s=r.x,i=o+r.y,a=ol(n),c=ol(Math.max(0,n-Xe.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const b=xa(t,c+(a-c)*y/u),M=xa(t,c+(a-c)*(y+1)/u),x=(y+1)/u;e.strokeStyle=ua(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Br();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,ua(t,1)),h.addColorStop(.45,ua(t,.55)),h.addColorStop(1,ua(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function A1(e){const t=l.coudes[e];return t.a>0&&t.e>ak()}function Aq(){return!A1("bleue")&&!A1("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function R5(e,t,n){const o=l.coudes[t],r=ak();if(!A1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=aq(),c=ed(et),u=(c.droit+c.arc+c.cote*Xe.fonduDepuis)/c.total,f=(A,w,k)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/k)),L=[];for(let T=0;T<=E;T++){const P=xa(t,A+(w-A)*T/E);L.push({x:P.x,y:n+P.y})}return L},d=A=>{e.beginPath(),A.forEach((w,k)=>k===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Br(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,u),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Xe.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=ua(t,s),e.lineWidth=Xe.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=u)return;const x=f(u,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=u+(i-u)*(A+.5)/(x.length-1),k=1-cq(w),E=[x[A],x[A+1]];e.strokeStyle=g(o.a*k),e.lineWidth=Xe.coudeGomme,d(E),e.stroke(),e.strokeStyle=ua(t,s*k),e.lineWidth=Xe.coudeTrait,d(E),e.stroke()}}function F5(e,t){if(!e)return;const n=A1(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(et.bord+et.r-ck).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function $5(){const e=wq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");F5(s,"bleue"),F5(i,"rouge");const a=Aq()||la();if(!(a&&!w1)&&(t.clearRect(0,0,n,o),w1=!a,!a)){R5(t,"bleue",r),R5(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Xe.grainAlpha*(c.pale??1);t.fillStyle=ua(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&B5(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&B5(t,"rouge",l.nueeRougeC,r),Jr&&sq(t,Jr.ox,Jr.oy),Vx(t)}}function Cq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Yg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[k,E]=td(M,x,A,w,s,i),L=Math.hypot(k-s,E-i);L<c&&(c=L,a=b)}const[u,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const k=e[A],E=x[x.length-1];if((k[0]!==E[0]||k[1]!==E[1])&&x.push(k),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function im(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Xg(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function X0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function td(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function w2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),b=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const kq=[];function lk(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:kq}function m0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function Lq(e,t,n){const o=e/2,r=t/2;let s=t*Wt.hauteur/2,i=s*Wt.rapport;i>e*Wt.largeur/2&&(i=e*Wt.largeur/2,s=i/Wt.rapport);const a=[];for(let p=2;p<=Wt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Wt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function Eq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function Sq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)u.push(h),f.push(M);else if(p<=0){const x=p/(p-b);u.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);u.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[u,f]}function I5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const q5=(e,t)=>(e+1048576)*2097152+(t+1048576);function Pq(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function Tq(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Wt.desordre)*t,i+(y+.5+(n()-.5)*Wt.desordre)*t])}const d=Wt.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[L,T]of f)y=Math.min(y,Math.floor(L/d)),b=Math.min(b,Math.floor(T/d)),M=Math.max(M,Math.floor(L/d)),x=Math.max(x,Math.floor(T/d));const A=M-y+1,w=x-b+1,k=Array.from({length:A*w},()=>[]);f.forEach(([L,T],P)=>{k[(Math.floor(T/d)-b)*A+Math.floor(L/d)-y].push(P)});const E=[];return f.map((L,T)=>{let P=[[r,i],[s,i],[s,a],[r,a]],S=[-1,-1,-1,-1];const F=Math.floor(L[0]/d),B=Math.floor(L[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let R=-1;R<=1;R++){const O=F+I-y,U=B+R-b;if(O<0||U<0||O>=A||U>=w)continue;const V=k[U*A+O];for(const W of V){const ee=f[W];W!==T&&Math.abs(ee[0]-L[0])<=d&&Math.abs(ee[1]-L[1])<=d&&E.push(W)}}E.sort((I,R)=>I-R);let $=I5(P,L);for(const I of E){const R=f[I];if(P.length<3||Math.hypot(R[0]-L[0],R[1]-L[1])<1e-6)continue;const O=R[0]-L[0],U=R[1]-L[1];O*O+U*U>4*$*(1+1e-9)+1e-6||([P,S]=Sq(P,S,L,R,I),$=I5(P,L))}return{x:L[0],y:L[1],poly:P,nb:S}})};let p=h();for(let y=0;y<Wt.detente;y++)f=p.map((b,M)=>b.poly.length>=3?Pq(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let k=-1;k<=1;k++){const E=m.get(q5(M+w,x+k));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(q5(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function Dq(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function uk(e,t){return Math.max(Wt.passage*e,2*t+1+2*Wt.ploieMin)}const fk=e=>e/2-1,Qd=3;function _5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function Bq(e,t,n,o,r,s,i,a=Wt.voronoi){const c=Lq(e,t,r),u=o==="voronoi"?Tq(c,n*a,r):Eq(c,e,t,n),f=u.map(N=>N.poly.length>=3&&c.dedans(N.x,N.y)),d=uk(o==="voronoi"?n*a:n,s),h=(N,Q)=>{const H=u[N],X=H.nb[Q];return X>=0&&!!f[X]&&Dq(H,Q)>=d},p=(N,Q)=>{const H=u[N].nb[Q];return H<0||!f[H]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((N,Q)=>{if(!f[Q]||m[Q]>=0)return;const H=g.length;let X=0;m[Q]=H;for(const se=[Q];se.length;X++){const ye=se.pop();u[ye].nb.forEach((Ce,ce)=>{h(ye,ce)&&m[Ce]<0&&(m[Ce]=H,se.push(Ce))})}g.push(X)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],k=0;if(u.forEach((N,Q)=>{if(!f[Q]||m[Q]!==y)return;const H=N.poly.length,X=se=>{const[ye,Ce]=N.poly[se],[ce,de]=N.poly[(se+1)%H];return p(Q,se)&&Ce-de>=Math.abs(ce-ye)&&Ce>de};for(let se=0;se<H;se++){if(!X(se)||X((se-1+H)%H))continue;let ye=se;for(;X((ye+1)%H)&&(ye+1)%H!==se;)ye=(ye+1)%H;const Ce=N.poly[se],ce=N.poly[(ye+1)%H],de=Ce[1]-ce[1],ie=fk(n);if(ie<i+2||de<2*ie+2||Math.abs(ce[0]-Ce[0])>.6*de)continue;const At=Math.min(Math.max(N.y,ce[1]+ie+1),Ce[1]-ie-1),Kt=(Ce[0]+ce[0])/2+Math.abs(At-t/2)*3;if(Kt>=A)continue;const $s=qt=>[Ce[0]+(ce[0]-Ce[0])*(Ce[1]-qt)/de,qt],lr=$s(At-ie),zt=$s(At+ie),hn=Math.max(lr[0],zt[0])+ie+1;S(N.poly,hn,lr[1],zt[1])&&P(Q,se,ye,Math.min(lr[0],zt[0])-.5,At-ie-Qd,At+ie+Qd)&&(A=Kt,b=Q,M=se,x=ye,w=[lr,zt],k=hn)}}),b<0)return null;{const N=u[b],Q=N.poly.length;if(x!==M){const H=[];for(let ye=0;ye<Q;ye++)(M<=x?ye>M&&ye<=x:ye>M||ye<=x)||H.push(ye);const X=H.map(ye=>N.poly[ye]),se=H.map(ye=>ye===M?-1:N.nb[ye]);M=H.indexOf(M),N.poly=X,N.nb=se}}const E=new Uint8Array(u.length);E[b]=1;for(const N=[b];N.length;){const Q=N.pop();u[Q].nb.forEach((X,se)=>{h(Q,se)&&!E[X]&&(E[X]=1,N.push(X))})}u.forEach((N,Q)=>{E[Q]||(f[Q]=!1)});const L=new Int32Array(u.length).fill(-1),T=[];u.forEach((N,Q)=>{f[Q]&&(L[Q]=T.length,T.push({x:N.x,y:N.y,poly:N.poly,nb:[]}))});function P(N,Q,H,X,se,ye){for(let Ce=0;Ce<u.length;Ce++){if(!f[Ce]||m[Ce]!==y)continue;const ce=u[Ce],de=ce.poly.length;for(let ie=0;ie<de;ie++)if(!h(Ce,ie)&&!(Ce===N&&(Q<=H?ie>=Q&&ie<=H:ie>=Q||ie<=H))&&_5(ce.poly[ie],ce.poly[(ie+1)%de],X,se,ye))return!1}return!0}function S(N,Q,H,X){return[H+s,(H+X)/2,X-s].every(se=>X0(N,Q,se)&&Fq(N,Q,se)>=s)}const F=[];u.forEach((N,Q)=>{if(!f[Q])return;const H=L[Q];T[H].nb=N.nb.map((X,se)=>h(Q,se)?L[X]:(X>=0&&f[X]&&X>Q&&F.push({base:[N.poly[se],N.poly[(se+1)%N.poly.length]],cases:[H,L[X]]}),-1))});const B=[],$=u[b],I=$.poly[M],R=$.poly[(M+1)%$.poly.length];u.forEach((N,Q)=>{f[Q]&&N.poly.forEach((H,X)=>{!p(Q,X)||Q===b&&X===M||B.push({a:H,b:N.poly[(X+1)%N.poly.length],i:L[Q],pris:!1})})});const O=(N,Q)=>Math.abs(N[0]-Q[0])<.01&&Math.abs(N[1]-Q[1])<.01,U=[I,R];let V=R,W=[R[0]-I[0],R[1]-I[1]];for(let N=0;N<=B.length&&!O(V,I);N++){let Q=null,H=1/0;for(const X of B){if(X.pris||!O(X.a,V))continue;const se=[X.b[0]-X.a[0],X.b[1]-X.a[1]],ye=Math.atan2(W[0]*se[1]-W[1]*se[0],W[0]*se[0]+W[1]*se[1]);ye<H&&(H=ye,Q=X)}if(!Q)return null;Q.pris=!0,U.push(Q.b),V=Q.b,W=[Q.b[0]-Q.a[0],Q.b[1]-Q.a[1]]}if(!O(V,I))return null;U[U.length-1]=I;for(const N of B)N.pris||F.push({base:[N.a,N.b],cases:[N.i,N.i]});const{haut:ee,bas:te}=Yg(U,w),ke=[ee,te].map(N=>{const[Q,H,X]=N,se=Math.hypot(H[0]-Q[0],H[1]-Q[1])<Wt.recolle,[ye,Ce]=se?[H,X]:[Q,H];return Ce&&Ce[0]-ye[0]<-.5*Math.abs(Ce[1]-ye[1])?null:ye});if(!ke[0]||!ke[1]||(w=[ke[0],ke[1]],!S($.poly,k,w[0][1],w[1][1])))return null;{const N=Math.min(w[0][0],w[1][0])-.5,Q=w[0][1]-Qd,H=w[1][1]+Qd;for(let X=1;X<U.length;X++)if(_5(U[X-1],U[X],N,Q,H))return null}return{cases:T,cote:n,entree:L[b],contour:$q(U,r),bouche:w,xEntree:k,fixes:F,grille:null,creusage:{suite:Wt.suite,porte:Wt.porte}}}function Rq(e,t,n,o,r,s){const i=n,a=fk(n);if(a<r+2)return null;const c=uk(n,o),u=Math.min(t*Vi.hauteur/2,e*Vi.largeur/2),f=Math.max(2,Math.floor(u/i-Vi.coeur)),d=R=>(Vi.coeur+R-1)*i,h=[1,Vi.premier];for(let R=2;R<=f;R++){const O=h[R-1],U=2*Math.PI*(d(R)+i/2)/O,V=2*d(R)*Math.sin(Math.PI/(2*O));h.push(U>Vi.dedouble*i&&V>=c?O*2:O)}const p=[0];for(let R=1;R<=f;R++)p.push(p[R-1]+h[R-1]);const m=h[f],g=(R,O)=>{const U=h[R];return p[R]+(O%U+U)%U},y=R=>m/h[R],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=R=>A+(R%m+m)%m*x,k=(R,O)=>{const U=w(O);return[b+R*Math.cos(U),M+R*Math.sin(U)]},E=(R,O)=>[b+R*Math.cos(O),M+R*Math.sin(O)],L=(R,O,U)=>{const V=Math.max(2,Math.ceil((U-O)*x*R/4)),W=w(O),ee=[k(R,O)];for(let te=1;te<V;te++)ee.push(E(R,W+(U-O)*x*te/V));return ee.push(k(R,U)),ee},T=d(f+1),P=Math.asin(a/T),S=E(T,Math.PI-P),F=E(T,Math.PI+P),B=()=>{const R=Math.max(1,Math.ceil((x/2-P)*T/4)),O=w(0),U=w(1),V=[k(T,0)];for(let W=1;W<R;W++)V.push(E(T,O+(Math.PI-P-O)*W/R));V.push(S,F);for(let W=1;W<R;W++)V.push(E(T,Math.PI+P+(U-Math.PI-P)*W/R));return V.push(k(T,1)),V},$=[];{const R=d(1),O=y(1),U=Array.from({length:Vi.premier},(V,W)=>L(R,W*O,(W+1)*O));$.push({x:b,y:M,poly:U.map(V=>V[0]),nb:U.map((V,W)=>g(1,W)),arcs:U,fin:U.flatMap(V=>V.slice(0,-1))})}for(let R=1;R<=f;R++){const O=h[R],U=y(R),V=d(R),W=d(R+1);for(let ee=0;ee<O;ee++){const te=ee*U,ke=te+U,N=[],Q=[],H=[];if(R===f){const ce=R===f&&ee===0?B():L(W,te,ke);N.push(ce[0]),Q.push(-1),H.push(ce)}else{const ce=h[R+1]/O,de=y(R+1);for(let ie=0;ie<ce;ie++){const At=L(W,te+ie*de,te+(ie+1)*de);N.push(At[0]),Q.push(g(R+1,ee*ce+ie)),H.push(At)}}N.push(k(W,ke)),Q.push(g(R,ee+1)),H.push(null),N.push(k(V,ke)),Q.push(R===1?0:g(R-1,Math.floor(ee*h[R-1]/O))),H.push(L(V,te,ke).reverse()),N.push(k(V,te)),Q.push(g(R,ee-1)),H.push(null);const X=[];N.forEach((ce,de)=>{const ie=H[de];ie?X.push(...ie.slice(0,-1)):X.push(ce)});const se=w(te)+U*x/2,[ye,Ce]=E((V+W)/2,se);$.push({x:ye,y:Ce,poly:N,nb:Q,arcs:H,fin:X})}}const I=[];for(let R=0;R<m;R++){const O=$[g(f,R)].arcs?.[0];I.push({base:O,graine:s(),chute:s(),rebours:!1})}return{cases:$,cote:n,entree:g(f,0),contour:I,bouche:[F,S],xEntree:Math.max(F[0],S[0])+a+1,fixes:[],grille:null}}function Fq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=td(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function $q(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function Iq(){const e=vq();if(e)return e;const t=l.width,n=l.height,o=Xe.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-ze,xD:t+ze}}let C1=0;const Kg=(e,t,n)=>e+(t-e)*n,qq=(e,t,n)=>{const o=z((n-e)/(t-e),0,1);return o*o*(3-2*o)},bt=(e,t)=>e+Math.random()*(t-e),ge=(e,t)=>e.pts[t],Ll=e=>e.cote==="bleue"?-1:1;function _q(e){const t=z(e,0,1);return z(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function Oq(e){let t=El(e);const n=Zx(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=ev(t,n),o++;return Math.max(1,o)}function Yx(e){if(e.cote==="bleue")return e.bord0+l.dlXG+ze;const t=l.dlLab,n=l.width+ze;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function Ia(e,t,n){if(t<e.arc){const o=-Math.PI/2+Ll(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Oc(e,t,n){const o=ge(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function Uq(e,t){return qq(e.necrose,e.cede,t)}function dk(e,t,n){return t>=Ee.jonction||n>=e.cede?0:Uq(e,n)*(1-t/Ee.jonction*.6)}function Nq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ee.points,c=l.dlFilD,u=Math.round((o<0?Ee.cedeBleue:Ee.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-Ee.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Ia(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=z(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(bt(Ee.boutMin,Ee.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ge(f,g-1).coupe=0),p=g-1}}return f}function Qq(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=Oq(e),l.dlRetrait={bleue:!1,rouge:!1},C1=l.dlS,Z())return;const t=Iq();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(Nq(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function jq(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function am(e){l.dlGrains.length<Ee.grains&&l.dlGrains.push(e)}function O5(e,t,n){am({k:"fibre",cote:e.cote,x:t-Ll(e),y:n,vx:-Ll(e)*bt(15,65)/60,vy:bt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function hk(e,t,n,o,r){const s=Math.round(bt(30,42));am({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:bt(.6,1.3)})}function Zg(e,t,n,o){am({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(o?-30:-18,o?30:18)/60,vy:(bt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:bt(.45,1)})}function Gq(e,t,n,o){const r=Math.round(bt(Ee.poussiereTientMin,Ee.poussiereTientMax)),s=r+36;am({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(-6,6)/60,vy:(bt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:bt(.5,1.1),tient:r,suit:o})}function ey(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)pk(e,r,s,t);e.cote==="rouge"&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,t));const n=1/(60*Ee.sous),o=ge(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ge(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Ll(e):-Ll(e);s.px=s.x-a*Ee.fouet*i*n}}function pk(e,t,n,o){if(ge(e,t).chute===1/0){for(let r=t;r<=n;r++)ge(e,r).chute=o;for(let r=t;r<n;r++)ge(e,r).mort=o+bt(Ee.boutVieMin,Ee.boutVieMax);t-1===e.iM&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,o))}}function zq(e,t,n){const o=l.height,r=l.dlS,s=Yx(e),i=t.xPente-rd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*z(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=z((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:Kg(nd(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Kg(od(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,z(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,z(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ge(e,h).s&&pk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ge(e,e.iM).s,ey(e,n))}function Vq(e,t){for(let s=0;s<=e.fin;s++)ge(e,s).chute=Math.min(ge(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(bt(3,e.fin-3));ge(e,i).coupe=Math.min(ge(e,i).coupe,t+Math.round(bt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ge(e,s).mort=t+Kg(Ee.defaitMin,Ee.defaitMax,z(i,0,1))*bt(.85,1)}}function Jq(e,t){const n=l.dlS,o=l.dlXG,r=l.width+ze,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-rd(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[nd,od]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function Wq(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function Hq(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=C1-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+ze;for(let f=3;c&&f<=e.fin;f++){const d=ge(e,f);if(d.x<u&&X0(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of Jq(t,c))for(let p=3;p<=e.fin;p++){const m=ge(e,p),g=n[p];if(Wq([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ge(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ge(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ge(e,f),h=ge(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ee.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?Gq(e,y+bt(-1.2,1.2),b+bt(-1.2,1.2),a):Zg(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ge(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=bt(10,50)/60;hk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function Yq(e,t,n){const o=e.pts.length-1,r=Ll(e),s=1/(60*Ee.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<Ee.sous;f++){for(let d=0;d<=o;d++){if(Oc(e,d,t))continue;const h=ge(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ee.bombe:-r*Ee.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,k]=h.ph;g+=Ee.tord*(Math.sin(7.3*u+A)+.7*Math.sin(12.9*u+w)),y+=Ee.tordY*Math.sin(9.1*u+k)}const b=p?Ee.amortiChute:Ee.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Ee.g+y)*i}for(let d=0;d<Ee.iterations;d++){if(a){const h=ge(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ge(e,h);if(p.coupe<=t)continue;const m=ge(e,h+1),g=c*(1+.9*dk(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Ee.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=ge(e,h);Oc(e,h,t)?[p.x,p.y]=Ia(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Oc(e,f,t)||ge(e,f-1).coupe<=t||ge(e,f).coupe<=t)continue;const d=ge(e,f-1),h=ge(e,f),p=ge(e,f+1),m=((d.x+p.x)/2-h.x)*Ee.lisse,g=((d.y+p.y)/2-h.y)*Ee.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ge(e,f);Oc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ge(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function Xq(e,t,n){const o=Yx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*_q(t/Math.max(1,Ee.decolle*l.dlFilD)),e.sHaut>=e.long&&ey(e,t)):n?zq(e,n,t):ey(e,t),e.lache<0)){const[s,i]=Ia(e,e.sHaut,o);if(e.sHaut>0&&O5(e,s,i),e.sBas<e.long){const[a,c]=Ia(e,e.sBas,o);O5(e,a,c)}}t>=e.cede&&ge(e,0).chute===1/0&&Vq(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(Yq(e,t,o),e.cote==="rouge"&&n&&Hq(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ge(e,Math.floor(Math.random()*Ee.jonction));hk(e,s.x,s.y,bt(-18,18)/60,bt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ge(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ge(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Zg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Zg(e,c,u,!0)}}function Kq(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ge(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function Zq(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)Xq(r,e,t);l.dlFils=l.dlFils.filter(r=>!Kq(r,e));const n=l.dlS-C1;C1=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const cm=6,mk=Math.PI/6,U5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function vh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function N5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function Q5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function gk(e,t,n,o,r){const s=N5(e,t,n),i=N5(e,t,o),a=Q5(e,t,n),c=Q5(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function Xx(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const e_=Math.PI/9;function k1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=Xx(e[a-n],e[a],e[a+n]),s>e_))break}return r}function j5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Xx(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=vh(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(k1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(k1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)u.push(e[f++]);for(u.push(...gk(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)u.push(e[f++]);return u}function G5(e,t,n=cm){const o=vh(e),r=vh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,k1(a,c,-1,u),k1(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=vh(a),h=gk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const z5=()=>!1;function t_(e,t=cm,n=!1,o=mk,r=z5,s=z5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!U5(c,a))&&i.push(a)}if(n){for(;i.length>2&&U5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return j5([d,...h,d],t,o,r,s)}return i.length<3?i:j5(i,t,o,r,s)}const n_=.12,V5=.14;function J5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function yk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function o_(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function r_(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=o_(yk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-V5,Math.min(V5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*n_}}}const ze=.75,rr=e=>{const t=z(e,0,1);return t*t*(3-2*t)};function qa(){return oe.boule+.75}function s_(e){return Math.max(0,(e-2*qa()-1)/2)}function i_(e,t,n){let o=Math.max(5,Math.floor(t*oe.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*oe.largeur,r*oe.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-oe.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+ze,xPente:Math.min(u-n,Math.max(n,e*oe.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function W5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=m0(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-oe.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+ze,xPente:Math.min(f-n.cote,Math.max(n.cote,e*oe.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const a_=["rectangle","grille","voronoi","rond"];function c_(e,t=Ie){const n=a_.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*l_(e,t,n,o,r){if(o==="rond"){const i=Rq(e,t,n,qa(),De,r);if(i)return{plan:W5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=Bq(e,t,n,o,r,qa(),De);if(a)return{plan:W5(e,t,a),forme:a};yield}const s=i_(e,t,n);return{plan:s,forme:Cq(s)}}let bk=null;function Gie(e){bk=e}function nd(e,t,n){return n>=e.xBouche?null:xk(e,n,t/2-e.demi,e.milieu-e.g)}function od(e,t,n){return n>=e.xBouche?null:xk(e,n,t/2+e.demi,e.milieu+e.g)}function rd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function xk(e,t,n,o){const r=rd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const rl=e=>1<<e;function Kx(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function H5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Kx(e,s))e.ouvert[s]&rl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function _a(e,t){const n=e.cases[t];return[n.x,n.y]}function u_(e,t){return Kx(e,t).filter(([,n])=>e.ouvert[t]&rl(n)).length}function f_(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const L=t()<o?f.length-1:Math.floor(t()*f.length),T=f[L],P=Kx(e,T).filter(([B])=>!u[B]);if(!P.length){f.splice(L,1);continue}const[S,F]=P[Math.floor(t()*P.length)];c[T]=c[T]|rl(F),c[S]=c[S]|rl(s[S].nb.indexOf(T)),u[S]=1,f.push(S)}const d=H5({cases:s,ouvert:c},i),h=Array.from({length:a},(L,T)=>T).filter(L=>L!==i&&u_({cases:s,ouvert:c},L)===1).sort((L,T)=>d[T]-d[L]),p=h[Math.floor(h.length*r)]??a-1,m=H5({cases:s,ouvert:c},p),g=Xg(e.contour.map(L=>L.base),e.contour.map(L=>L.rebours)),[y,b,M,x]=m0(g),A={x0:y,y0:b,x1:M,y1:x},w=Yg(g,e.bouche);let k=e.cote;s.forEach((L,T)=>{L.poly.forEach((P,S)=>{if(!(c[T]&rl(S)))return;const F=L.poly[(S+1)%L.poly.length];k=Math.min(k,Math.hypot(F[0]-P[0],F[1]-P[1]))})});const E={cases:s,cote:e.cote,ploie:s_(k),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:w2(s.map(L=>m0(L.fin??L.poly)),A,e.cote,0),seauxMurs:w2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=m_(E,e.fixes,t),E.joints=d_(E.murs,g),e.grille||(E.contour=p_(e.contour,E.joints),E.enroule=Yg(Xg(E.contour.map(L=>L.base),E.contour.map(L=>L.rebours)),e.bouche)),E.seauxMurs=w2(E.murs.map(L=>m0(L.base)),A,e.cote,2*qa()+E.ploie),E}function d_(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=td(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function h_(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function vk(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function p_(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function m_(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=_a(e,e.entree),[d,h]=_a(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-u,x-f)<=Math.hypot(A-u,w-f)?b:[...b].reverse(),[L,T]=E[0],[P,S]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(L-d,T-h)<=Math.hypot(P-d,S-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&rl(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function Oa(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+u)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=T=>{const P=Math.pow(Math.sin(Math.PI*T),1.3),S=Math.sin(Math.PI*T+o*.03+t*6);return r*n*P*(.8*x+.2*S)},w=[];if(e.length===2){for(let T=0;T<=s;T++){const P=T/s,S=A(P);w.push([i+f*P+p*S,a+d*P+m*S])}return w}const k=[0];for(let T=1;T<e.length;T++){const[P,S]=e[T-1],[F,B]=e[T];k.push(k[T-1]+Math.hypot(F-P,B-S))}const E=k[k.length-1];let L=1;for(let T=0;T<=s;T++){const P=T/s,S=P*E;for(;L<e.length-1&&k[L]<S;)L++;const[F,B]=e[L-1],[$,I]=e[L],R=Math.hypot($-F,I-B)||1,O=T===s?1:(S-k[L-1])/R,U=A(P);w.push([F+($-F)*O-(I-B)/R*U,B+(I-B)*O+($-F)/R*U])}return w}function sd(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(z((e-oe.mouDebut)/(1-oe.mouDebut),0,1),1.2)}function Mk(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=z(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function Y5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=Mk(e,t,s,i,a,c);u&&o(u)}}function wk(e){return Math.ceil(im(e)/4)}function g_(e,t,n,o,r){const s=qa(),i=e.ploie,a=lk(e.seauxMurs,t.x,t.y);for(const c of e.contour)Y5(t,s,Oa(c.base,c.graine,n,o,i,wk(c.base)),r);for(const c of a){const u=e.murs[c];Y5(t,s,Oa(u.base,u.graine,n,o,i),r)}y_(e,t,s)}function y_(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=td(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=X0(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function b_(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*oe.elan)*(1-oe.frottement),i.vy=(i.vy+o*oe.elan)*(1-oe.frottement);const a=Math.hypot(i.vx,i.vy);a>oe.vMax&&(i.vx*=oe.vMax/a,i.vy*=oe.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,g_(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+oe.rebond)*d*u,i.vy-=(1+oe.rebond)*d*f)});return i}function va(e){return e.cote*.42}function x_(e,t,n){const[o,r]=_a(e,e.sortie);return Math.hypot(t-o,n-r)<va(e)}function L1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>Oa(u.base,u.graine,t,n,o,wk(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(vk(e,g[0],g[1])||Xx(p[p.length-2],g,m[1])<=mk)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=G5(s[f],s[u]);continue}const[y,b]=G5(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function Ak(e,t,n){return Xg(L1(e,t,n),e.contour.map(o=>o.rebours))}function Ck(e,t,n){const o=oe.sortie,r=va(e);if(n<o.effaceFin){const[a,c]=_a(e,e.sortie),u=z((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=z((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*rr((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=z((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=z((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=z((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function lm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return v_(h)}function v_(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function M_(e,t,n){return t+n>=e.xGoulot}function w_(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return rr(Math.min(1,e/oe.paniqueMonte))}return 0}function A_(e){return e.xEntree-qa()+.5}function kk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=nd(e,t,f+m),y=od(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=z(s,d+i,Math.max(d+i,h-i));return[u,p]}function Zx(e,t){const n=e/(oe.arriveeMax-oe.freinage/2);return Math.max(.5,t,n)}function ev(e,t){const n=Math.max(.5,t),o=n*oe.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function id(e){const t=1-l.dlS/El(e);return z((t-.45)/.5,0,1)}function Lk(e,t){return rr((e-.1-.6*t)/.3)}function C_(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,mn=null,Za(),nm()}let mn=null;function k_(){const e=l.width,t=l.height;if(mn&&(mn.W!==e||mn.H!==t)&&(mn=null),!mn){const n=Zh("formeDedale"),o=bk??c_(l.dlForme,n),r=Zh("dedale");mn={W:e,H:t,forme:o,rng:r,essais:l_(e,t,Ek(oe.cases),o,r),trace:null}}if(!mn.trace){const n=mn.essais.next();return n.done&&(mn.trace=n.value),!1}return!0}function Ek(e){return e[Math.min(l.dlCompte,e.length-1)]}function L_(){const e=k_(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<oe.blanc||!e||!mn?.trace)return;const{plan:o,forme:r}=mn.trace;l.dlForme=mn.forme,l.dlPlan=o,l.dlLab=f_(r,mn.rng),mn=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=El(o),l.dlXG=-ze,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(Ek(oe.chrono)*60),l.dlChrono=l.dlChronoMax,Qq(o)}function El(e){return l.width+ze-e.xPente+rd(e)+10}function ad(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,jq(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,zf(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=t8,l.invulnTimer=90)}function E_(e){(l.dlBoule>0||S_(l.dlS,Zx(El(e),l.currentSpeed))<=oe.mue+oe.roulade||M_(e,l.birdX-l.dlS,De))&&Sk()}function S_(e,t){let n=0;for(;e>0&&n<1e4;)e=ev(e,t),n++;return n}function Sk(){const e=l.dlBoule+1/oe.mue;l.dlBoule=e>1-1e-9?1:e}function P_(){return De+(qa()-De)*l.dlBoule}function T_(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:nd(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:od(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function D_(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*oe.elan)*(1-oe.frottement),c.vy=(c.vy+i*oe.elan)*(1-oe.frottement);const u=Math.hypot(c.vx,c.vy);u>oe.vMax&&(c.vx*=oe.vMax/u,c.vy*=oe.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+oe.rebond)*p*d,c.vy-=(1+oe.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of T_(e,t,n,o,c.x,a)){const w=Mk(c,a,b,M,x,A);w&&f(w)}const[h,p]=kk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function B_(e,t,n,o){const r=l.birdX,s=l.birdY;E_(e);const i=P_();if(l.dlBoule>0){const a=o>1?1/o:1,c=D_(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=lm(l.dlRot,c.x-r,c.y-s,oe.boule);return}if(o>.001){const a=pi*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=kk(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function R_(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!Lx(l)&&(l.dlTimer--,l.dlTimer<=0&&C_());return}if(l.dlPeurT++,l.dlPhase==="calme"){L_();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){ad(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=ev(l.dlS,Zx(El(o),l.currentSpeed));const i=1-l.dlS/El(o);l.dlXG=-ze+(A_(o)+ze)*i,B_(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/oe.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){Sk(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=b_(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,sd(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=lm(l.dlRot,u.x-a,u.y-c,oe.boule),x_(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*oe.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=_a(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-rr((s/oe.porte-.05)/.4),s>=oe.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,q_(r));return}if(l.dlPhase==="teleporte"){__(r,s);return}F_(s)}function F_(e){const t=mr;if(e===t.detache&&(eC()||(l.lives--,l.lives>0&&l.coups++),qF(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){tv(e),e>=t.finPartie&&(l.lives=0,Ti(),ad(!1),ec.onDeath());return}e>=t.detache&&!Z()&&l.porteur?$_(e):I_(e)}function $_(e){const t=mr,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)sC(n,o,r);if(e<t.accroche){tv(e);return}const[s,i]=RF(n,o,r);e>t.accroche&&(l.dlRot=lm(l.dlRot,s-l.birdX,i-l.birdY,oe.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+oe.boule*3?0:1,e>=oi.mue&&(l.dlBoule=Math.max(0,1-(e-oi.mue)/t.formation)),e>=oi.mueFin&&(l.lookX=0,l.lookY=-1),e>=oi.vol&&ad(!0)}function I_(e){const t=mr.repli;if(e<t.remonte){tv(e);return}l.dlEchelle=1,Wp(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&ad(!0)}function tv(e){e<=oe.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+oe.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function q_(e){const t=sd(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...L1(e,t,n).map((r,s)=>J5(r,e.contour[s].chute)),...e.murs.map(r=>J5(Oa(r.base,r.graine,t,n,o,10),r.graine))]}function __(e,t){const n=oe.sortie,o=Ck(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+ze+.5}:null;for(const a of l.dlDebris)r_(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=va(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=z((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=lm(l.dlRot,c-l.birdX,0,oe.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-z(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&ad(!0)}const um=-1,Pk=-2,X5=new WeakMap;function Di(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function O_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const jd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function U_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=td(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function N_(e,t){const n=t[0],o=t[t.length-1],r=O_(t);for(const a of lk(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(jd(u,n)&&jd(f,o)||jd(u,o)&&jd(f,n))return a}let s=Pk,i=.05;return e.contour.forEach((a,c)=>{const u=U_(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function Q_(e,t){const n=im(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function Tk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Di(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function Dk(e,t,n,o){const r=Tk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function Bk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function Rk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function K5(e,t,n){const o=Di(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const j_=.7;function Z5(e,t,n){const o=Di(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>j_*Math.abs(i-r)}function cd(e){const t=X5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(im(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?um:N_(e,Di(u,b));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=m0(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,b=u.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=Dk(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:Q_(Di(u,h[1].k),1.5),yc:h[1].y})}),X5.set(e,a),a}function ld(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-oe.effondre):0}function e4(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return id(e)>0;case"jeu":case"porte":return!0;case"effondre":return ld()===0;default:return!1}}function fm(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return rr(id(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-rr(ld()/(vn.retombee*60));default:return 0}}function G_(){const e=l.dlLab,t=fm();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=cd(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||X0(u,f-n,d)||X0(u,f-n,d-h))}}const Gd=0,ty=1,Nu=2,sl=3,fr=vn.gouttes*2,z_=169,t4=1.2,V_=.035;function Fk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const $k=(()=>{const e=Fk(53);return Array.from({length:fr},()=>({l:4+e()*5,v:e()}))})();function J_(){return{lab:null,alea:Fk(4321),x:new Float32Array(fr),y:new Float32Array(fr),al:new Float32Array(fr),mode:new Uint8Array(fr).fill(sl),dir:new Int8Array(fr),cible:new Float32Array(fr),ici:new Int16Array(fr),bord:new Int16Array(fr)}}function Ik(e){return Math.min(fr,Math.round(vn.gouttes*e.cases.length/z_))}function qk(e,t,n,o){return Oa(e.base,e.graine,t,n,o,e.n)}function _k(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=qk(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:Bk(h,t)}function Ok(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(K5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==um)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return K5(f,p,d)?{i:u,k:p,passe:!0}:null}function W_(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(Z5(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=Ok(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(Z5(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===um)return{d:b,ligne:Di(A,x.k)};if(w===Pk)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=H_(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const n4=1.5;function H_(e,t){const[n,o]=Rk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-n4){a=d;continue}a=f===h?u:u+(d-u)*(i-n4-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function o4(e){e.lab=null,e.mode.fill(sl),e.al.fill(0)}function Y_(e){const t=l.dlLab;if(!t){e.lab&&o4(e);return}e.lab!==t&&(o4(e),e.lab=t);const n=fm(),o=ld()>0,r=cd(t),{cases:s}=t,i=Ik(t),a=sd(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>_k(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+$k[p].v*.8)*vn.chute;if(m===sl){if(n<=0||o||e.alea()>V_)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),k=x+w+e.alea()*(A-2*w),E=Tk(s[M],k)[0];if(!E)continue;const L=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=k,e.y[p]=(L>=0?h(L,k,E.y):E.y)+2,e.mode[p]=Gd,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?sl:Gd;continue}if(m===Gd){const M=e.x[p];let x=e.y[p]+y;const A=Dk(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=Nu;else{const w=r.bords[b]?.[A.k];if(w>=0){const k=h(w,M,A.y)-t4;if(x>=k){x=k;const E=W_(t,r,b,A.k,e.alea);E?(e.mode[p]=ty,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=Nu}}else x>=A.y&&(w===um?e.ici[p]=s[b].nb[A.k]:e.mode[p]=Nu)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===ty){const M=e.dir[p],x=e.x[p]+M*vn.glisse;let A=b,w=e.bord[p],k=!1;for(let E=0;E<32;E++){const[L,T]=Rk(Di(s[A],w));if(M<0?x>=L:x<T)break;const P=Ok(t,r,A,w,M);if(!P){k=!0;break}A=P.i,w=P.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,k)e.mode[p]=Nu;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,x,Bk(Di(s[A],w),x))-t4);const L=e.cible[p];(M>0?x>=L:x<=L)&&(e.mode[p]=Gd)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=sl)}}}function X_(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?id(e):1,s:t?l.dlS:0,tau:ld(),mol:sd(),q:l.dlJeuT,reduit:Z()}}const r4=14;function K_(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*im(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function Z_(e,t){const n=cd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:Lk(t.f,a.rang);d>.001&&i.push(K_(a.base,d));continue}const c=qk(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=r4*(1-Math.exp(-u/r4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const Uk=5;function eO(e,t,n,o){const r=cd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:_k(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+vn.respire*.35*Math.sin(n*.021+i*1.7),p=vn.brumeHaut*e.cote*h*(1-o/Uk),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function tO(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[Ak(e,t.mol,t.q)]}const An=16,A2=8,C2=4;let Nr=null;function nO(e,t){if(!Nr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Nr={c:n,x:o}}return(Nr.c.width!==e||Nr.c.height!==t)&&(Nr.c.width=e,Nr.c.height=t),Nr.x}function Cu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function oO(e,t){const n=l.dlLab,o=l.dlPlan,r=fm();if(!n||!o||r<=.001)return;const s=cd(n),i=X_(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?Ak(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:tO(n,i))Cu(e,[B],m,g),e.fill();e.globalAlpha=1;const b=c>0?rr(c/(vn.retombee*60)):0,M=u?1:1+(vn.resserre-1)*(1-r),x=vn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/vn.flou,k=Math.ceil((h+2*An)*w),E=Math.ceil((p+2*An)*w),L=nO(k,E);if(!L||!Nr)return;L.setTransform(1,0,0,1,0,0),L.globalCompositeOperation="source-over",L.globalAlpha=1,L.clearRect(0,0,k,E),L.setTransform(w,0,0,w,(An-f)*w,(An-d)*w);const T=s.droit||c>0?null:y??n.tour;T&&(L.save(),Cu(L,[T]),L.clip()),L.strokeStyle="#000",L.fillStyle="#000",L.lineCap="butt",L.lineJoin="round";const{couches:P,debout:S}=Z_(n,i);for(let B=0;B<A2;B++){const $=(B+1)*x/A2;L.globalAlpha=.04+.42*(1-B/A2),L.lineWidth=$,Cu(L,P,0,$/2),L.stroke()}for(let B=0;B<C2;B++){const $=(B+1)*x*.5/C2;L.globalAlpha=(.06+.5*(1-B/C2))*vn.debout,L.lineWidth=$,Cu(L,S,-$/2,0),L.stroke()}for(let B=0;B<Uk;B++)L.globalAlpha=vn.brume*.24*(a?r:1),Cu(L,eO(n,i,t.image,B)),L.fill();T&&L.restore();const F=L.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,$)=>F.addColorStop($/Math.max(1,t.teintes.length-1),B)),L.globalCompositeOperation="source-in",L.globalAlpha=1,L.fillStyle=F,L.fillRect(f-An,d-An,h+2*An,p+2*An),e.globalAlpha=A,e.drawImage(Nr.c,0,0,(h+2*An)*w,(p+2*An)*w,m+f-An+i.s,g+d-An,h+2*An,p+2*An),e.globalAlpha=1}function rO(e,t,n,o,r){const s=t.lab;if(!s)return;const a=ld()>0?1:fm();if(a<=0)return;const c=Ik(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===sl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,b=$k[p].l;e.moveTo(g,y),t.mode[p]===ty?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===Nu?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(vn.encreGouttes*a*d/f),e.stroke())}}const k2=2026,sO=7e3,iO=2200,zd=1500,s4=10,il=.4,aO=2,cO=8e6;function lO(e,t,n){return n*il+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function uO(e,t,n){const o=e*2*t*(1+2*il),r=Math.min(aO,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(cO/o)):r}function*fO(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*il),i=uO(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=Wo(k2),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=Ue.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const k of[0,-s,s])if(!(k&&(M+k+x<=0||M+k-x>=s)))for(const E of[-r,0,r]){const L=c.createRadialGradient(b+E,M+k,0,b+E,M+k,x);L.addColorStop(0,`rgba(${A},${w})`),L.addColorStop(1,`rgba(${A},0)`),c.fillStyle=L,c.fillRect(b+E-x,M+k-x,2*x,2*x)}},h=b=>lO(b,r,n);for(let b=0;b<6;b++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?Ue.nebuleuses[0]:Ue.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=u()*r;d(M,h(M)+f()*n*.12,(.1+u()*.2)*n,u()<.7?Ue.lueurs[0]:Ue.lueurs[1],.07),b%s4===s4-1&&(yield)}for(let b=0;b<sO;b++){const M=u()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?Ue.etoiles[0]:Ue.etoiles[1]},${.25+u()*.6})`,c.fillRect(M,x,u()<.94?.8:1.5,u()<.94?.8:1.5),b%zd===zd-1&&(yield)}for(let b=0;b<40;b++){const M=u()*r;d(M,h(M)+f()*n*.04,(.04+u()*.08)*n,Ue.poussiere,.5)}yield;for(let b=0;b<iO;b++){c.fillStyle=`rgba(${Ue.etoiles[0]},${.2+u()*.55})`;const M=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,M,M),b%zd===zd-1&&(yield)}const p=r*.3,m=n*il+n*.22,g=n*.07;dO(c,r,s,{x:p,y:m,r:g},Wo(k2+1)),yield,hO(c,p,m,g,i,Wo(k2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*il,densite:i}:null}function dO(e,t,n,o,r){const s=Ue.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const u=.55+r()*.45,f=r()<.7?Ue.etoiles[0]:Ue.etoiles[1],d=s.lueur*(.6+u*.6),h=u>.8?s.rais*u:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*u})`),g.addColorStop(.25,`rgba(${f},${.18*u})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*u})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+u*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function hO(e,t,n,o,r,s){const i=Ue.lune,a=Math.PI*2,c=o*i.halo.r,u=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);u.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),u.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=u,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=Ue.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=Ue.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,k]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,k*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-k)*o,(w-k)*o,2*k*o,2*k*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,k=Math.sqrt(s())*.9,E=Math.cos(w)*k*o,L=Math.sin(w)*k*o,T=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,L,T,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,T*.35),h.beginPath(),h.arc(E,L,T*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,L,T*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const Qr=Ue.filantes;function pO(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Qr.periode),r=Math.max(0,Qr.periode-Qr.duree),s=o*Qr.periode+$e(8,o,0,0)*r,i=(e-s)/Qr.duree;if(i<0||i>1)return null;const a=$e(8,o,1,0)<.5?-1:1,c=.25+$e(8,o,2,0)*.45,u=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Qr.course*t,h=a>0?t*(.08+$e(8,o,3,0)*.55):t*(.37+$e(8,o,3,0)*.55),p=n*(.06+$e(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+u*d*m,y=p+f*d*m,b=Qr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-u*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function mO(e,t,n,o,r,s){const i=pO(t,r,s);if(!i||i.eclat<=.01)return;const a=Ue.etoiles[0],c=n+i.x,u=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,u);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Qr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,u),e.stroke();const d=Qr.largeur*3,h=e.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,u-d,2*d,2*d),e.restore()}const ny=375,gO=(e,t,n)=>e+(t-e)*n,yO=(e,t)=>(e%t+t)%t,E1=4;function Nk(){return{debut:Ve,fin:Cr()}}const bO=Array.from({length:E1},Nk);function nv(e){return bO[e]??Nk()}function xO(e,t){const{debut:n,fin:o}=nv(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function vO(e,t){return t>=nv(e).fin}function Qk(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function MO(e,t,n,o,r){return r.vit[e]*(n.d0+Qk(o,t))/n.s0}function wO(e,t,n){const o=e.cretes[t],r=yO(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return gO(o[s],o[s+1],r-s)}function AO(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function nc(e){const t=e.y+e.h*q.horizon,n=e.y+e.h*q.bas,o=q.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-q.boule),zb:o}}function Sc(e,t){const n=(t-e.za)/q.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function CO(e,t){const n=q.longueur,o=Math.floor((e+q.proche)/n-1)+1,r=Math.ceil((e+q.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:u}=t,f=e+q.profondeur,d=S8({avance:e}),h=Mg(u,d),p=s1(u,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=x=>x*n+n/2-q.entree,y=x=>wo.courbe*(Mg(u,g(x))-h),b=x=>wo.courbe*(s1(u,g(x))-p),M=x=>x-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-b(m)*(f-m*n);for(let x=m+1;x<=r+1;x++)s[M(x)]=s[M(x-1)]+y(x-1)*n,i[M(x)]=i[M(x-1)]+b(x-1)*n;for(let x=m-1;x>=o;x--)s[M(x)]=s[M(x+1)]-y(x)*n,i[M(x)]=i[M(x+1)]-b(x)*n}const a=t?Gp(t.fin):1/0,c=[];for(let u=r;u>=o;u--){if(u*n>a)continue;const f=u*n-e,d=Math.max(q.proche,f),h=Math.min(q.loin,f+n,a-e);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/q.loin),1.2),m=u-o;c.push({k:u,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function ov(e,t){const n=S8(e),o=-(Mg(e.table,n)/(Math.PI/2)*t.w*wo.glisse),r=s1(e.table,n)/(Math.PI/4)*t.h*wo.leve*wo.glisse,s=il*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function jk(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*_:0,r=aR(e)+2.4*o*o,s=(e.bouchon?bx(e.bouchon).profondeur:t.zb)+xx(e.sortie??-1,Z()).recul;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*q.boule/s}}function kO(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*_):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Pe=(e,t)=>`rgba(${e.join(",")},${t})`,i4=4,a4=.03,ku=3,LO=.012,Qu=(e,t)=>(e%t+t)%t,gs=10.5,rv=.4,Gk=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],sv=Gk(J),Wr=Gk(nt),EO=sv.map((e,t)=>Math.round(e+(Wr[t]-e)*.42)),SO=sv.map((e,t)=>Math.round(e+(Wr[t]-e)*.21));function zk(e,t,n,o,r){const s=Z(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-tn.ecrase,1+tn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(J);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,Pe(EO,.85*tn.volume)),u.addColorStop(.45,Pe(SO,.5*tn.volume)),u.addColorStop(1,Pe(sv,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?vB(r.balle,r.w,_*tn.flou*y):r.balle,M=tn.couture.force*(y?.4:1)/(f>1?1.25:1);wB(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=tn.couture.large*o*[.55,.8,1][A],e.strokeStyle=Pe(Wr,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,Pe(q.sombre,0)),u.addColorStop(1,Pe(q.sombre,.85*tn.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,Pe(q.lumiere,.55*tn.verre)),u.addColorStop(1,Pe(q.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,Pe(Wr,.35*tn.reflet)),u.addColorStop(1,Pe(Wr,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,Pe(Wr,.9*tn.reflet)),u.addColorStop(1,Pe(Wr,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=rv,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function PO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=p8(e.roulis),s=E8(e)%1*q.longueur/e.vitesse,i=Math.max(0,1-9*s),a=tn.cahots*t*Math.sin(Math.PI*i),c=tn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function TO(e,t,n){return new DOMMatrix().translateSelf(t.x+Qu(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function Vk(){return q.voile*q.paroi.voile}function DO(e,t,n,o){const r=Gp(t.fin)-t.avance,s=o[0];if(!s||r>q.loin||r<q.proche||s.z1<r-1e-6)return;const i=tr,{cx:a,cy:c,f:u}=n,f=q.cases,d=Math.PI*2/f,[h,p]=Sc(s,r),m=Math.pow(Math.max(0,1-r/q.loin),1.2),g=a+u*h/r,y=c-u*p/r,b=u*q.boule*i.loge/r,M=()=>{for(let A=0;A<f;A++){const w=A*d+t.tour,k=a+u*(i.gorge*Math.cos(w)+h)/r,E=c-u*(i.gorge*Math.sin(w)+p)/r;A?e.lineTo(k,E):e.moveTo(k,E)}e.closePath()};e.beginPath(),M(),e.moveTo(g+b,y),e.arc(g,y,b,0,Math.PI*2,!0),e.fillStyle=Pe(q.verre,Vk()*m),e.fill("evenodd"),e.beginPath(),M(),e.lineWidth=1,e.strokeStyle=Pe(q.clair,.45*m),e.stroke(),e.beginPath(),e.arc(g,y,b,0,Math.PI*2),e.fillStyle=Pe(q.sombre,.75*m),e.fill();const x=e.createRadialGradient(g,y,b*.7,g,y,b*1.25);x.addColorStop(0,Pe(q.lumiere,0)),x.addColorStop(.75,Pe(q.lumiere,.35*m)),x.addColorStop(1,Pe(q.lumiere,0)),e.beginPath(),e.arc(g,y,b*1.25,0,Math.PI*2),e.fillStyle=x,e.fill(),e.beginPath(),e.arc(g,y,b,0,Math.PI*2),e.strokeStyle=Pe(q.lumiere,.7*m),e.stroke()}function BO(e,t,n,o,r,s){const i=tr,a=jf(t);if(a<=0)return;if(a<i.lueur.duree){const d=a/i.lueur.duree,h=Math.exp(-d*3.2)*i.lueur.force,p=r*(1.02+(s?0:i.lueur.ouvre*(1-Math.pow(1-d,3))));for(const[m,g]of[[.9,1.2],[.35,3],[.18,6],[.08,11]])e.beginPath(),e.arc(n,o,p,0,Math.PI*2),e.lineWidth=g,e.strokeStyle=Pe(Wr,h*m),e.stroke()}const c=a-i.respire.apres;if(c>0&&c<i.respire.duree&&(e.beginPath(),e.arc(n,o,r*1.04,0,Math.PI*2),e.lineWidth=2,e.strokeStyle=Pe(Wr,Math.sin(c/i.respire.duree*Math.PI)*i.respire.force),e.stroke()),s)return;const[u,f]=i.vie;for(let d=0;d<i.eclats;d++){const h=u+(f-u)*Jn(d,0,31,0);if(a>h)continue;const p=a/h,m=Jn(d,0,32,0)*Math.PI*2,g=r*(1.02+(.6+1.4*Jn(d,0,33,0))*(1-Math.pow(1-p,2))*.9),y=.6+1.4*Jn(d,0,34,0);e.save(),e.translate(n+Math.cos(m)*g,o+Math.sin(m)*g),e.rotate(m),e.fillStyle=Pe(q.lumiere,.9*(1-p)),e.fillRect(-y*1.6,-y*.35,y*3.2,y*.7),e.restore()}}function oy(e,t,n,o){const r=xx(t.sortie,Z());if(r.opacite<=0)return;const s=r.recul>0?{...t,avance:t.avance-r.recul}:t,i=nc(n),{cx:a,cy:c,f:u}=i,f=q.cases,d=q.longueur,h=Math.PI*2/f,p=o?.rogne??n,m=q.paroi,g=m.lignes;e.save(),e.globalAlpha*=r.opacite,e.beginPath(),e.rect(p.x,p.y,p.w,p.h),e.clip();const y=Z(),b=s.bouchon;if(b&&!y){const S=LB(b);e.translate(S.x,S.y)}const M=tr,x=S=>b&&!y?kB(b,s.fin,S):0,A=(S,F,B,$=1)=>a+u*($*Math.cos(S)+B)/F,w=(S,F,B,$=1)=>c-u*($*Math.sin(S)+B)/F,k=[],E=CO(s.avance,s);DO(e,s,i,E);for(const S of E){const{k:F,z0:B,z1:$,fondu:I}=S;if(o&&u/$>o.rayonMax)continue;const[R,O]=Sc(S,B),[U,V]=Sc(S,$),W=ya(s,F),ee=ya(s,F-1),te=ce=>!!W&&W.trous[Qu(ce,f)]===1,ke=ce=>!!ee&&ee.trous[Qu(ce,f)]===1,N=$+s.avance>s.fin,Q=N?4:1;for(let ce=0;ce<Q;ce++){const de=B+($-B)*ce/Q,ie=B+($-B)*(ce+1)/Q,[At,Kt]=Q>1?Sc(S,de):[R,O],[$s,lr]=Q>1?Sc(S,ie):[U,V],zt=N?xg(s.fin,de+s.avance):1,hn=N?xg(s.fin,ie+s.avance):1,qt=pn=>{const _n=pn*h+s.tour,cc=_n+h;e.moveTo(A(_n,de,At,zt),w(_n,de,Kt,zt)),e.lineTo(A(cc,de,At,zt),w(cc,de,Kt,zt)),e.lineTo(A(cc,ie,$s,hn),w(cc,ie,lr,hn)),e.lineTo(A(_n,ie,$s,hn),w(_n,ie,lr,hn)),e.closePath()},So=x((de+ie)/2+s.avance);e.beginPath();for(let pn=0;pn<f;pn++)te(pn)||qt(pn);e.fillStyle=Pe(q.verre,Vk()*I),e.fill();const Le=Math.pow(Math.max(0,1-de/q.loin),g.fuite)*I;if(Le>.01){const pn=uD=>{e.beginPath();for(let n2=0;n2<g.n;n2++){const mu=s.tour+(n2+.5)*Math.PI*2/g.n+uD;te(Math.floor(Qu(mu-s.tour,Math.PI*2)/h))||(e.moveTo(A(mu,de,At,zt),w(mu,de,Kt,zt)),e.lineTo(A(mu,ie,$s,hn),w(mu,ie,lr,hn)))}},_n=Math.max(g.fine,Math.min(g.epaisse,g.largeur/de)),cc=1+M.onde.lignes*So/g.force;pn(0),e.lineWidth=_n,e.strokeStyle=Pe(q.clair,Math.min(1,g.force*Le*cc)),e.stroke(),pn(g.filet.ecart),e.lineWidth=Math.max(g.fine*.7,_n*g.filet.largeur),e.strokeStyle=Pe(q.clair,g.filet.force*Le),e.stroke()}}if(N)continue;const H=F*d-s.avance,X=(B+$)/2;if(W?.givre&&H>q.proche&&X<q.givre){const ce=Math.min(1,(q.givre-X)/2)*I,de=1/H,ie=1/(H+d),At=(S.xb-S.xa)/d,Kt=(S.yb-S.ya)/d,$s=S.xa-At*S.za,lr=S.ya-Kt*S.za,zt=(Le,pn)=>a+u*At+u*(Math.cos(Le*h+s.tour)+$s)*(de+(ie-de)*pn),hn=(Le,pn)=>c-u*Kt-u*(Math.sin(Le*h+s.tour)+lr)*(de+(ie-de)*pn),{pointes:qt,cristaux:So}=W.givre;e.beginPath();for(let Le=0;Le+5<qt.length;Le+=6)e.moveTo(zt(qt[Le],qt[Le+1]),hn(qt[Le],qt[Le+1])),e.lineTo(zt(qt[Le+2],qt[Le+3]),hn(qt[Le+2],qt[Le+3])),e.lineTo(zt(qt[Le+4],qt[Le+5]),hn(qt[Le+4],qt[Le+5])),e.closePath();e.fillStyle=Pe(q.pointe,.18*ce),e.fill(),e.lineWidth=.8,e.strokeStyle=Pe(q.pointeTrait,.6*ce),e.stroke(),e.beginPath();for(let Le=0;Le+3<So.length;Le+=4)e.moveTo(zt(So[Le],So[Le+1]),hn(So[Le],So[Le+1])),e.lineTo(zt(So[Le+2],So[Le+3]),hn(So[Le+2],So[Le+3]));if(e.strokeStyle=Pe(q.cristal,.85*ce),e.stroke(),X>.5){const[Le,pn]=Sc(S,X);for(let _n=0;_n<f;_n++)te(_n)&&k.push([F,_n,X,Le,pn])}}const se=Qu(F,m.joint)===0,ye=ce=>{e.beginPath();for(let de=0;de<f;de++){const ie=de*h+s.tour;!ce&&te(de)!==te(de-1)&&(e.moveTo(A(ie,B,R),w(ie,B,O)),e.lineTo(A(ie,$,U),w(ie,$,V))),(ce?!(te(de)&&ke(de)):te(de)!==ke(de))&&(e.moveTo(A(ie,B,R),w(ie,B,O)),e.lineTo(A(ie+h,B,R),w(ie+h,B,O)))}},Ce=Math.max(.3,Math.min(2.4,1.4/B));for(const ce of se?[!1,!0]:[!1]){const de=ce?m.jointForce:1;ye(ce),e.lineWidth=(ce?Ce*.6:Ce)+1.4,e.strokeStyle=Pe(q.clair,q.lisere*de*I),e.stroke(),e.lineWidth=ce?Ce*.6:Ce,e.strokeStyle=Pe(q.sombre,.95*de*I),e.stroke()}}if(k.length&&!Z()){const S=s.age*_,F=Array.from({length:i4*ku},()=>[]);let B=0,$=0;const I=(O,U,V,W)=>{const ee=Math.max(q.proche,U);W.push(A(O,ee,B,V),w(O,ee,$,V))};for(const[O,U,V,W,ee]of k){B=W,$=ee;const te=(U+.5)*h+s.tour,ke=Math.pow(Math.max(0,1-V/q.loin),1.2)*.45*q.brume;for(let N=0;N<q.filets;N++){const Q=Jn(O,U,20,N),H=Jn(O,U,21,N),X=Jn(O,U,22,N),se=(S*.42+N/q.filets+X)%1,ye=.42*Math.sin(Math.PI*se)*ke*Math.min(1,V/3);if(ye<LO)continue;const Ce=Math.max(.8,Math.min(3.5,5/V))*(.6+H),ce=[];for(const At of[Math.max(0,se-.05),se])if(At<.72){const Kt=yt(At/.72);I(te+(Q-.5)*h*5*(1-Kt),V+(H*1.6-.3)*d*5*(1-Kt),.97,ce)}else{const Kt=(At-.72)/.28;I(te+(X-.5)*h*.8*Kt,V+(X-.5)*d*Kt,1+Kt*.9,ce)}if(Math.hypot(ce[2]-ce[0],ce[3]-ce[1])<1)continue;const de=Math.min(i4-1,Math.floor(ye/a4)),ie=Math.min(ku-1,Math.floor(Ce/1.4));F[de*ku+ie].push(...ce)}}e.lineCap="round",e.strokeStyle=Pe(q.brumeTeinte,1);const R=e.globalAlpha;F.forEach((O,U)=>{if(O.length){e.globalAlpha=R*(Math.floor(U/ku)+.5)*a4,e.lineWidth=(U%ku+.5)*1.4,e.beginPath();for(let V=0;V+3<O.length;V+=4)e.moveTo(O[V],O[V+1]),e.lineTo(O[V+2],O[V+3]);e.stroke()}}),e.globalAlpha=R,e.lineCap="butt"}const L=jk(s,i),T=kO(s,Z()),P=e.globalAlpha;if(e.globalAlpha=P*T,T>0&&(o?.zephyr??!0)){const S=Z(),F=PO(s,L.r,S||s.chute>=0||!!b),B=L.x+F.x,$=L.y+F.y,I=b&&!S?EB(zp(b,b.pas*_).enfonce):1,R=L.r*I,O=()=>zk(e,B,$,R,{balle:s.balle,w:s.sortie>=0?[0,0,0]:cR(s),contact:p8(s.roulis),lisere:s.eclair>0?px:nt});o?.balle?o.balle(e,B,$,R,O):O(),b&&BO(e,b,B,$,L.r,S)}e.globalAlpha=P,e.restore()}const K0=Math.PI*2,Jk=(e,t,n)=>Math.max(t,Math.min(n,e)),ry=e=>{const t=Jk(e,0,1);return t*t*(3-2*t)};function RO(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function Wk(e,t,n,o=!1){const r=nc(n);return H$(o?Math.min(e,IC):e,t,{x:r.cx,y:r.cy})}function FO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=nc(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-qr)*_;return{...a,couvre:!0,decal:c4(e,n,o),ciel:c}}case"retour":return{...a,decal:c4(e,n,o)};default:{const c=or(e.gcT),u=Wk(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-ry((u.r-.85*d)/(.25*d)))*UC(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/Yf(t,i),couvre:f>=1||u.r>0&&RO(u,t),fondu:f,anneau:Math.min(1,xl.anneau*h*(1+r)),largeur:wt.point.contour*t.h/ne.ecranRef,fil:xl.fil*(1-ry(c.entree/.6))}}}}function c4(e,t,n){const o=e.gcTube,r=o?ov(o,t):{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-qr)*_*q.derive)+r.x,y:r.y}}function Hk(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=xl.pluie;return ry((e.gcT*_-t)/(n-t))}case"retour":return wI(Math.max(0,e.gcRetour)*_);default:return 1}}function iv(e=l){return e.gcPhase!=="none"}const Lu=3;function $O(e=l,t=null){const n=o=>Math.round(Jk(o,0,1)*8)*Lu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Lu]:vO(E1-1,e.gcT)?[3*Lu]:[];case"tube":case"choix":return[Lu];case"retour":return[2*Lu,n(JC(Math.max(0,e.gcRetour)*_))];default:return[]}}const Yk=[1024,512,256,128,64];let Lr=null,ju=null,S1="",Sl=[],Mh="",Pc=null;function av(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(TO(e,{x:0,y:0},r)))}function*IO(e,t,n){const o=[];let r=null;for(const s of Yk){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);av(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,K0),a.fill(),r=i,o.unshift(i),yield}Xk(Sl),Sl=o}function Xk(e){for(const t of e)t.width=0}function qO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==S1&&(S1=r,Mh="",Pc=null,ju=fO(e,t.w,t.h,o)),ju){const a=ju.next();a.done&&(Lr=a.value,ju=null);return}if(!Lr||!n.sphere)return;const s=Yf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Mh&&(Mh=i,Pc=IO(Lr,n.fond,s)),Pc&&Pc.next().done&&(Pc=null)}function _O(){Lr=null,ju=null,S1="",Xk(Sl),Sl=[],Mh="",Pc=null}function OO(e,t,n,o,r=0){if(l.gcPhase==="none")return S1&&_O(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=FO(l,s,i,Z(),r);return a&&qO(e,s,a),a}function cv(e,t,n,o,r,s,i,a){Lr?(av(Lr,n,o,t.fond,t.decal),e.fillStyle=Lr.motif):e.fillStyle=Ue.fond,e.fillRect(r,s,i,a)}function UO(e,t,n){e.fillStyle=Ue.fond,e.fillRect(0,0,t,n)}function NO(e,t,n,o){const r=t.sphere;cv(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&mO(e,t.ciel,0,0,n,o)}function QO(e,t,n,o){cv(e,t,t.fond,1,0,0,n,o)}function jO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Sl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=Yk[0]&&!Sl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,K0),Lr&&!c?(av(Lr,s,t.echelle,t.fond,t.decal),e.fillStyle=Lr.motif):e.fillStyle=Ue.fond,e.fill()}if(t.anneau>.004&&GO(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+xl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,K0),e.lineWidth=xl.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,cv(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function GO(e,t,n,o){const[r,s,i]=xl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,K0),e.arc(t.x,t.y,t.r,0,K0,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const l4=Math.PI*2,wh=(e,t,n)=>Math.max(t,Math.min(n,e)),u4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Ah=(e,t=1)=>`rgba(${Math.round(wh(e[0],0,255))},${Math.round(wh(e[1],0,255))},${Math.round(wh(e[2],0,255))},${t})`,on=4,L2=3;function zO(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=l4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+l4*Qx(e,c,31,7))}),r*ve.monts.ondulation*o}function VO(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-on;f<=t+on;f+=on){const d=f+o.dec;c.push(o.crete(d)+zO(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-on,n+20),c.forEach((h,p)=>e.lineTo(-on+p*on,h+f)),d&&(e.lineTo(t+on,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=ve.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<L2;h++){const p=1-(h+1)/L2;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(L2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=ve.monts.perleLarg*s,d=ve.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=Ah(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&ve.monts.granulation>0&&(e.globalAlpha=ve.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function JO(e,t,n,o,r,s,i,a,c){const u=e.globalAlpha;if(a){const k=JC(o);if(k<=0)return;e.globalAlpha=u*k,c(e),e.globalAlpha=u;return}const f=n/375,d=y1(o,n),h=ve.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=k=>{const E=[];for(let L=-on;L<=t+on;L+=on)E.push(d.y+dI(L,f)+k);return E},y=(k,E)=>{if(e.beginPath(),k.forEach((L,T)=>e.lineTo(-on+T*on,L)),E)for(let L=E.length-1;L>=0;L--)e.lineTo(-on+L*on,E[L]);else e.lineTo(t+on,n+2),e.lineTo(-on,n+2);e.closePath()},b=u4(r,s,wh(d.y/n,0,1)),M=u4(b,i,-.6),x=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,Ah(M,0)),A.addColorStop(1,Ah(M,1)),e.fillStyle=A,y(g(-p-m),x),e.fill();const w=g(0);e.fillStyle=Ah(M),y(x,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const f4=Math.PI*2,WO=(e,t,n)=>Math.max(t,Math.min(n,e)),hc=e=>{const t=WO(e,0,1);return t*t*(3-2*t)},Vd=ne.montee+ne.effondrement+ne.entree;function HO(e,t=!1){const n=vt(e)*_,o=ne.montee,r=or(e).montee,s=J$(e),i=n>=0&&n<Vd,a=1-hc((n-dc.b)/Math.max(.05,Vd-dc.b)),c=hc((n-o)/Math.max(.1,dc.milieu-o)),u=(.25*hc((r-.3)/.7)+.75*c)*a,f=i?dt.noircit*(1-UC(e)):0,d=i?dt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,dt.ondule/3),p=Vd-dt.tourDuree,m=(n-p)/dt.tourDuree,g=m>0&&m<1&&dt.tours>0,y=ne.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:dt.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:dt.allonge*hc((n-(dc.milieu-y))/y)*(1-hc((n-dc.milieu)/Math.max(.1,Vd-dc.milieu))),angle:g?dt.tours*f4*hc(m):0,vit:g?dt.tours*f4*6*m*(1-m)/dt.tourDuree:0}}function YO(e,t,n,o,r=dt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function XO(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function KO(){return{x:0,y:0,w:j.largeur,h:j.hauteur}}function ZO(){return{x:j.origine.x,y:j.origine.y,w:l.width,h:l.height}}function cu(e=l.gcT,t=Z()){const n=j.origine,o=`${e}|${+t}|${j.largeur}|${j.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=Eu.get(o);if(r)return r;const s=Wk(e,KO(),ZO(),t);return Eu.size>=eU&&Eu.delete(Eu.keys().next().value),Eu.set(o,s),s}const eU=8,Eu=new Map;function Pl(e=l.gcT,t=Z()){const n=cu(e,t);return{x:n.x-j.origine.x,y:n.y-j.origine.y,r:n.r}}const tU=2;function Z0(){return{x:-j.origine.x,y:-j.origine.y,w:j.largeur,h:j.hauteur}}function Kk(){const e=nc({x:0,y:0,w:l.width,h:l.height});return Yf(Z0(),{x:e.cx,y:e.cy})}function lv(e=Z()){return{sphere:t=>Pl(t,e),rFin:Kk(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function nU(){const e=j.origine;return`${j.largeur}|${j.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const oU=Math.PI*2,pc=Ue.fondRgb.join(","),rU=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function uv(e=l,t=Z()){if(!rU(e))return null;const n=HO(e.gcT,t),o=wC(),r=Math.max(0,Math.min(1,(n.t-ne.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const P1={copie:0,pose:0,appels:0};function dm(e,t,n){P1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),P1.appels++}const d4=new WeakMap;function Zk(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=d4.get(t);n||(n=document.createElement("canvas"),d4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),P1.copie+=n.width*n.height,n):null}function eL(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const tL=()=>(j.hauteur||375)/ne.ecranRef;function nL(e,t,n,o,r,s,i){const a=tL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=Zk(e);if(!c)return;const u=c.height/n,f=j.hauteur||n,d=s.ondule*a,h=YO(f,o.y+r,d,s.t,d<dt.onduleFine?dt.bandes/2:dt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),eL(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*u,M=Math.min(c.height-b,(y-g)*u+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/u),dm(e.canvas,c.width,M))}e.restore()}const h4=new WeakMap;function oL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=h4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},h4.set(s,i));const a=Math.max(1,Math.round(s.width*dt.traineReduite)),c=Math.max(1,Math.round(s.height*dt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),eL(u,o.x,o.y,-r.vit*.025,1+r.allonge/dt.echos),u.globalAlpha=.24*(1-1/(dt.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=dt.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),P1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),dm(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function p4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function sU(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=tL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${pc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${pc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${pc},0)`),e.fillStyle=a,p4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${pc},${i})`),c.addColorStop(.6,`rgba(${pc},${.6*i})`),c.addColorStop(1,`rgba(${pc},0)`),e.fillStyle=c,p4(e,t,n,o,a)}}function iU(e,t,n,o,r){!o||!r||o.r<=0||(nL(e,t,n,o,0,r,!1),oL(e,t,n,o,r))}function aU(e,t,n){const o=uv();if(!o||!wC().surLeVol)return;const r=cu();if(r.r<=0)return;const s=j.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,nL(e,t,n,i,s.y,o,!0),oL(e,t,n,i,o),e.restore()}let Gu=!1;function cU(){return Gu}function lU(e=document.body){const t=uv(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-oU*dt.tours)<1e-4){Gu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),Gu=!1);return}const o=cu(),r=j.largeur,s=j.hauteur,i=XO(n,o.x,o.y,r,s);Gu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,Gu=!0}let sy=null,Ch=null;function m4(){sy=null,Ch=null}const uU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function fU(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Ch&&m4(),null;const s=l.gcDefile;Ch!==s&&(m4(),Ch=s);const i=l.gcT,a=n();sy??={d0:t-Qk(s,i),s0:e/ny};const c=sy,u=e/ny,f=Array.from({length:E1},(h,p)=>MO(p,i,c,s,a)*u),d=i>=nv(E1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-uU(xO(p,i)):1)}}const dU="nom-juste",ys=1200,Tl=1e3,rL=Math.round(Qe.de*ro),sL=Math.round(wt.duree*ro)-rL,Xs=[0,1,2].map(e=>wt.calme+e*(wt.onde.fin+wt.entre)-(e===2?wt.point.monte:0));function iL(e){for(let t=0;t<Xs.length-1;t++)if(e<Xs[t]+wt.onde.fin)return Xs[t];return Xs[Xs.length-1]}function hU(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*_;return t-iL(t)}const g4=Math.atan(Math.PI)/Math.PI,pU=1/(Math.sin(Math.PI*g4)*Math.exp(-g4));function mU(e,t,n){const o=wt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function kh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=wt.onde.queue||t<=0)return 0;const o=e.creux*pU*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function gU(e,t,n=wt.onde.couture){const o=[],r=Math.max(0,e.R-wt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=kh(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=kh(e,y);if(Math.max(u,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=kh(e,f);c=Math.min(M,b),u=Math.max(M,b)}else c=Math.min(c,b),u=Math.max(u,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const g0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};Xs[1]+wt.onde.fin;function yU(e,t=wt.point.coeurAcoup){const n=wt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*g0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*g0(e/n.monte):t+(1-t)*g0((e-n.monte)/n.retombe)}function bU(e,t,n=!1){const o=wt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<rL?sL+(e.gcT??0):-1;if(r<0)return null;const s=r*_,i=g0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*g0(s/o.grandit),c=iL(s),u=c===Xs[Xs.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*yU(s-c,u)}}function aL(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16;return{texte:n,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}const xU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function vU(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=As,s=r.disperse*(1-r.ecart),i=xU((t-e.depart*r.disperse*r.ecart)/s);return{part:i,eclat:1-i,alpha:o?1-i:1}}const MU="Esquive et retiens le chemin.";function cL(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:$e(11,o,1,0),v:$e(11,o,2,0),allume:$e(11,o,3,0),depart:$e(11,o,4,0),phase:$e(11,o,5,0)*Math.PI*2,taille:$e(11,o,6,0)}))}function fv(){const e=As,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function wU(e,t=!1){const n=As,o=e*_,r=fv();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function E2(e,t,n,o,r,s,i=As.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),u=1/(1+i*c);return{x:r+(e-r)*u,y:s+(t-s)*u,s:u}}function AU(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(i,a,c,u=!0)=>{const f=Math.round(Math.max(0,Math.min(1,c))*100)/100,d=f>0?a:u&&i.textContent||"",h=`${d}|${f}`;r.get(i)!==h&&(r.set(i,h),i.textContent!==d&&(i.textContent=d),i.style.opacity=String(f),i.style.visibility=f>0?"":"hidden")};return{annonce(i){s(n,MU,i??0,i!==null)},etiquette(i,a){s(o,i,a)},mesurerAnnonce(i){return aL(n,i)},retirer(){t.remove()}}}function lL(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1}}function y4(e,t){return t(Wo(e.graine))}function uL(e){return 1+e.chutes+e.refaits}function CU(e,t){const n=uL(t);if(n<=1)return e;const o=Qf(e.traces.map((r,s)=>s),Wo((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function fL(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*_}function kU(e,t,n=!1){return!e||n?1:Math.min(1,fL(e,t)/l8.fondu)}function dL(e){return!e||e.depuis<0}function LU(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0};const o=fL(e,t),{vient:r,part:s}=l8.etiquette,i=fv().lu,a=`Essai ${uL(e)}`;if(o>=i+s)return{texte:a,alpha:0};if(n)return{texte:a,alpha:1};const c=o<r?o/r:o<=i?1:1-(o-i)/s;return{texte:a,alpha:Math.max(0,Math.min(1,c))}}const b4=e=>`${e} fois`;function EU(e){return e.chutes===0&&e.refaits===0?"Trouvé du premier coup.":`Tombé ${b4(e.chutes)} · Tube refait ${b4(e.refaits)}`}const SU=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],PU=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function dv(e){return e.etape==="meme"?PU:SU}function x4(e,t){const n=fs.couleurs;return e==="meme"&&t?n[t]:n[e]}function TU(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function hL(e){return e!=="retenir"}function hv(e){return e!=="esquiver"}const DU=1/60,BU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function RU(e,t,n,o=!1){const r=fs,s=((n-e.debut)*DU-t*r.entre)/r.allume;return o?s>=0?1:0:BU(s)}const hm=(e,t,n)=>Math.max(t,Math.min(n,e)),oa=(e,t,n)=>e+(t-e)*n,ef=e=>{const t=hm(e,0,1);return t*t*(3-2*t)},S2=Math.PI*2,FU=(e,t)=>(e%t+t)%t,Ua=ks+Math.round(_e.zephyr.spirale*ne.effondrement/_);function pL(e){return 1-(1-hm((vt(e)-Ua)/(vt(qr)-Ua),0,1))**2}function $U(e){const t=or(e).effondrement,n=_e.zephyr;return ef((t-n.rouleDe)/n.rouleEn)}function P2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function mL(e){const t=nc(e);return{...jk({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function IU(e,t){const n=t.sphere(e),o=mL(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/gs,s:n}}function qU(e,t,n){const o=_e.zephyr,r=mL(n.cadre).r/gs,s=ef((vt(e)-Ua)*_/o.retrecit),i=n.sphere(ks).r,a=i>0&&n.rFin>i&&t.r>0?hm(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return oa(oa(1,o.fond,s),r,ef((a-.25)/.75))}function gL(e,t){const n=_e.zephyr,o=t.sphere(Ua),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=FU(Math.PI/2-i,S2)+S2*n.tours,u=_U,f=Math.min(n.prise,u),[d,h]=yL(f,u,u);let p=2*S2*Tr.elan/Tr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const _U=Math.max(.1,(vt(qr)-vt(Ua))*_);function yL(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function OU(e,t){const n=hm((vt(t)-vt(Ua))*_,0,e.duree),[o,r]=yL(Math.min(_e.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function v4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function pv(e,t,n,o=!1){const r=or(e);if(e<ks||r.entree>=1)return null;const s=_e.zephyr,i=$U(e);if(o){const $=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:$C(e),regard:1,alpha:1-r.entree,croise:!0,sx:$.x,sy:$.y}}const a=pL(e),c=n.sphere(e),u=ef((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=gL(t,n),d=IU(e,n),h=oa(s.plat,1,a),p=oa(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+OU(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=qU(e,c,n),M=ef(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=$=>oa(Math.min(Math.max(0,$),x),x,M),k=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),L=A.y+w(t.y-A.y),T=A.y+A.h-w(A.y+A.h-t.y);let P=p;if(c.x>k&&c.x<E&&c.y>L&&c.y<T){const $=v4(c,g,y,k,E,L,T),I=n.sphere(Ua),R=Math.min(Math.max(0,t.x-A.x),x),O=Math.min(Math.max(0,A.x+A.w-t.x),x),U=Math.min(Math.max(0,t.y-A.y),x),V=Math.min(Math.max(0,A.y+A.h-t.y),x),W=v4(I,Math.cos(f.a0),Math.sin(f.a0),A.x+R,A.x+A.w-O,A.y+U,A.y+A.h-V),ee=oa(Math.max(1,f.d0/W),1,M);P=Math.max(0,P2(p,-1e9,$*ee,s.borneDouce*M))}const S=P2(c.x+g*P,k,E,s.borneDouce*M),F=P2(c.y+y*P,L,T,s.borneDouce*M),B=oa(1,s.regardTube,r.entree);return{x:S,y:F,echelle:b,roule:i,lisere:u,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const UU={beta:0,el:ue.regard};function bL(e){return{beta:ue.tour.cote*e,el:ue.regard*(1-e)}}const pm=(e,t,n)=>Math.max(t,Math.min(n,e)),T1=e=>{const t=pm(e,0,1);return t*t*(3-2*t)};function NU(e,t=!1){const n=e.traces.map(o=>wx(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const mv=e=>e.sortie<0?-1/0:e.sortie*_,gv=ue.parait+ue.couche+ue.coucheEn;function QU(e,t=!1){const n=mv(e);return t?n>=gv?1:0:T1((n-ue.parait-ue.couche)/ue.coucheEn)}function jU(e,t,n=!1){const o=mv(e);if(n)return o>=gv?{part:1,alpha:1}:{part:0,alpha:0};const r=o-ue.parait-t*ue.decale;return{part:T1((r-ue.vient*.6)/ue.ecrit),alpha:T1(r/ue.vient)}}function GU(e){return mv(e)>=gv}function M4(e,t,n,o=UU){return xL(o)(e,t,n)}function xL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function zu(e){const t=ue.carte,n=e.y+ue.haut+t.dessus,o=Math.max(t.hMin,e.h-ue.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const w4=new WeakMap,zU=24;function VU(e,t,n,o=0){let r=w4.get(e);r||w4.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=bL(o);let c=1/0;const u=e.pts.map((d,h)=>{const p=e.sols[h],m=M4(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=M4(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*ue.carte.remplit/Math.max(y-g,1),n*ue.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:u};return r.size>=zU&&r.clear(),r.set(s,f),f}function vL(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*T1(e.bascule*_/ue.carte.bascule))-e.glisse}function mm(e,t,n){const o=ue.carte,r=zu(n),s=t-vL(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,u=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),u=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=VU(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:u,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function ML(e){const t=ue.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function wL(e,t,n){const o=e.pts[t],r=e.sols[t],s=xL(bL(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function JU(e,t,n,o){const r=mm(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const yv=e=>e.pts.length;function bv(e,t){const n=pm(Math.round(t),0,yv(e)-1);e.de=vL(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function A4(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===yv(e)-1&&t<0;e.glisse=n?t*ue.carte.resiste:t}function WU(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>ue.carte.seuil||Math.abs(t)>ue.carte.vite?n<0?1:-1:0;bv(e,e.ici+o)}function D1(e,t,n=e.pan){e.zoom=pm(t,ue.zoomMin,ue.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function HU(e,t){const n=pm(e.zoom*t,ue.zoomMin,ue.zoomMax),o=n/e.zoom;D1(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function YU(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function XU(e){D1(e,1)}function AL(e,t=e.ici){e.verdict>=0||t<0||t>=yv(e)||(e.coche=e.coche===t?-1:t)}function CL(e){return e.verdict<0&&e.coche>=0}function kL(e){return CL(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&bv(e,e.choisi),!0):!1}const KU="Quel tunnel as-tu parcouru ?",ZU="Juste, c’était celui-là.",eN="Non : c’était celui en vert.";function tN(e){return e.verdict<0?"":Ts(e)?ZU:e.cache?"":eN}function Ts(e){return e.choisi>=0&&e.choisi===e.iVrai}function nN(e,t){bv(e,e.ici+t)}function oN(e){e.verdict>=0||(e.coche>=0?kL(e):AL(e))}function rN(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*_>=ue.carte.bascule&&(e.bascule=-1)}function sN(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*_/ue.encre)}function LL(e){return e.verdict>=0&&(!e.cache||Ts(e))}function iN(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&LL(e)?1:.45,faux:t===e.choisi&&!Ts(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const Uo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function aN(e,t,n){const o=e-t<Uo.memoire,r=e-n<Uo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const cN=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Hr=[];let ur=null,C4=!1;function lN(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function uN(){ur||(ur=document.createElement("canvas"),ur.className="etincelles",ur.setAttribute("aria-hidden","true"),document.body.appendChild(ur));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(ur.width!==Math.round(t*e)||ur.height!==Math.round(n*e))&&(ur.width=Math.round(t*e),ur.height=Math.round(n*e));const o=ur.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function fN(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function nn(e,t){return e+Math.random()*(t-e)}function xn(e,t){const[n,o,r]=EL(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function EL(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function dN(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Uo.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,xn(o,.85*r)),u.addColorStop(.35,xn(o,.35*r)),u.addColorStop(1,xn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Uo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,xn(o,.45*r)),h.addColorStop(1,xn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,xn(o,.9*r)),p.addColorStop(1,xn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function hN(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+nn(-.4,.4),n+nn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function k4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function pN(e,t,n,o){const r=n?1:-1,s=Math.floor(Uo.debit*o+Math.random());for(let i=0;i<s&&Hr.length<Uo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?nn(30,48):c==="gerbe"?nn(16,26):nn(Uo.vieMin,Uo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Hr.push({x:e,y:t,vx:d?nn(-.4,.9)*r:nn(1.2,3.4)*r*f,vy:d?h*nn(1.1,2.3)*f:nn(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Hr.length<Uo.max+8){const i=Math.round(nn(34,56));Hr.push({x:e,y:t-1,vx:nn(.15,.35)*r,vy:nn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function mN(e){e.lineCap="round";const t=[];for(let n=Hr.length-1;n>=0;n--){const o=Hr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=nn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Hr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=k4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(nn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+nn(-.5,.5),vy:o.vy*.5+nn(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=k4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Hr.length<Uo.max+12&&Hr.push(n);e.globalAlpha=1}function SL(e){requestAnimationFrame(SL);const t=uN();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of cN){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&fN(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Uo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=aN(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;dN(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(hN(t,u,f,o.meche),pN(u,f,o.bout==="droite",o.meche))}mN(t)}function gN(){C4||lN()||typeof requestAnimationFrame!="function"||(C4=!0,requestAnimationFrame(SL))}function yN(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function PL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function xv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function bN(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function TL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function xN(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:PL(r,i).trim(),boite:c,st:i})}return t}function gm(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:PL(n,i),boite:s,st:i}}function DL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=xN(e);if(!n.length)return null;const o=Math.min(...n.map(S=>S.boite.left)),r=Math.max(...n.map(S=>S.boite.right)),s=Math.min(...n.map(S=>S.boite.top)),i=Math.max(...n.map(S=>S.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const S of[y,M.canvas])S.width=f,S.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:S,boite:F,st:B}of n){M.font=xv(B),"letterSpacing"in M&&(M.letterSpacing=bN(B)),M.fillStyle=B.color;const $=M.measureText(S),I=parseFloat(B.fontSize)||16;M.fillText(S,F.left,TL($,I,F.top,F.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let k=1/0,E=-1/0,L=1/0,T=-1/0;for(let S=0;S<d;S++)for(let F=0;F<f;F++)(x[(S*f+F)*4+3]??0)<=8||(A.push(F),w.push(S),S<k&&(k=S),S>E&&(E=S),F<L&&(L=F),F>T&&(T=F));if(!A.length)return null;const P=yN(n.map(({boite:S})=>({haut:(S.top-p)*a,bas:(S.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:k,bas:E,gauche:L,droite:T,lignes:P}}function BL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Dl=Oe.fil;function vN(e,t,n,o,r,s,i,a,c,u){const f=Dl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function MN(e){const t=Dl.effrite;return t.de+e/Math.max(1,Dl.points-1)*t.duree}function wN(e,t){const n=(t-1-e.tb)*_;if(n<0)return[];const o=[];for(let r=0;r<Dl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<MN(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function L4(e){return e.manges.every(Boolean)}function RL(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*_/Dl.minceEn));return e.larg*(1+(Dl.mince-1)*n)}const FL=Math.PI*2;function vv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function ji(e){return Math.abs(vv(e))}function oc(e){if(vv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function Mv(e){return Math.max(_e.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function wv(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function AN(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&u.push(d,h),y>=0!=b>=0){const M=y/(y-b);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function $L(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Av(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*FL;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function B1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function CN(e){return p$(_e.pas)*e}function IL(e,t){return{parts:Math.max(_e.partsMin.rond,Math.round(FL*e/t)),anneaux:Math.max(_e.anneauxMin,Math.round(e/t))}}function kN(e,t,n,o){const{parts:r}=IL(n,o);return Av(e,t,n,Math.max(Mv(n),3*r))}function qL(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*_e.bougeX*a:0,m=h%s?(i()-.5)*_e.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function _L(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function LN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const EN=1e-6;function SN(e,t){const n=t.length/2,o=vv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<EN)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const PN=1e-6,TN=64;function iy(e,t,n,o){const[r,s,i,a]=$L(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of qL(r,s,i,a,c,u,o)){const h=SN(d,e);h.length&&ji(h)>PN&&f.push(h)}if(f.length>=n||c*u>=TN)return f;c++,u++}}function DN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function E4(e,t,n,o){if(LN(e))return iy(e,t,n,o);const[r,s]=wv(e),i=Math.max(n,Math.round(DN(e)/t)),a=Math.max(_e.anneauxMin,Math.round(Math.sqrt(ji(e)/Math.PI)/t));return _L(r,s,e,i,a,o)}function S4(e,t,n,o,r){const{parts:s,anneaux:i}=IL(n,o);return _L(e,t,kN(e,t,n,o),s,i,r)}function ym(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function BN(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||ym(e)&&!e.ar}function RN(e){return ym(e)&&!!e.ar||e.t==="heart"}const Cv=2;function R1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function ud(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function fd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function FN(e,t,n,o){return $N(e,t,CN(n),o).map(oc)}function $N(e,t,n,o){const r=e.y??0,s=_e.partsMin;if(e.t==="dot"&&!e.ar)return S4(e.x,r,(e.s??0)*.5,n,o);if(ym(e)&&!e.ar)return E4(OL(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Cs(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...qL(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??be,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...iy(f,n,s.forme,o),...iy(d,n,s.forme,o)]}case"bomb":return S4(e.x,r,ud(e),n,o);case"bombsq":{const i=fd(e),a=B1(e.x-i,r-i,2*i,2*i,3,_e.pointsCoin);return E4(a,n,s.carre,o)}default:return[]}}function OL(e){return oc(UL(e))}function UL(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Av(e.x,t,n*.5,Mv(n*.5));case"square":return B1(e.x-n/2,t-n/2,n,n,4,_e.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return B1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,_e.pointsCoin)}default:return[]}}function IN(e,t){const n=e.y??0;if(ym(e))return[UL(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Cs(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=NL(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??be;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=ud(e);return[Av(e.x,n,o,Mv(o))]}case"bombsq":{const o=fd(e);return[B1(e.x-o,n-o,2*o,2*o,3,_e.pointsCoin)]}default:return[]}}function NL(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const P4=24,qN=22,ay=[12,21],QL=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${ay.join(" ")}${QL.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function jL(e,t,n,o){const r=o/P4,s=a=>t+(a[0]-P4/2)*r,i=a=>n+(a[1]-qN/2)*r;e.moveTo(s(ay),i(ay));for(const[a,c,u]of QL)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const kv=1.2;function tf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function dd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(J.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function GL(e,t,n,o,r,s,i=Qp.lavis,a=mi.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,tf(r,i.centre)),f.addColorStop(.75,tf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),jL(e,t,n,o),e.fill(),e.globalAlpha=u*s*mi.opacite,e.strokeStyle=dd(r,mi.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const _N=(e,t,n)=>e+(t-e)*n,ON=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Eo(e,t,n,o,r,s,i){const a=Bo.duree/_*(.7+.6*r())*(o.sorte==="obstacle"?Bo.obstacle:1),c=(r()-.5)*2*Bo.ecart,u=Bo.loin*s*(.4+.6*r()),f=(r()-.5)*2*Bo.tourne,d=n*_/Bo.grandit,h=i===void 0?1:Bo.grain*_N(Bo.petit,1,ON(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function zL(e){return!1}function VL(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**Bo.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function UN(e,t){return 0}function T4(e,t){return 0}function so(e){return e/ne.ecranRef}const si=_e.obstacles;function bi(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function lu(e,t){if(e.t==="couloir")return Cs(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??be;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function JL(e,t,n){return lu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function NN(e,t){let n=1/0;for(const[o,r,s,i]of lu(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function D4(e,t,n){let o=n?1/0:-1/0;for(const r of lu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function QN(e,t,n){return lu(e,n).every(o=>o[2]<=t)}function Ds(){const e=Pl(Ve,!1),t=j.origine,n=j.largeur||l.width,o=j.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Ox(n,o,{x:e.x+t.x,y:e.y+t.y})}}function hd(e,t,n){return Na(e,t+e.ox,n+e.oy)}function Na(e,t,n){return $$(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const cy=3;let Jd=null;function jN(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Jd&&Jd.cle===o)return Jd.t;const r=Math.max(1,Math.ceil(n/cy)),s=[];for(let a=0;a<=r;a++)s.push(hd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(_e.bordNoir*s.length)-1)];return Jd={cle:o,t:i},i}function B4(){return l.gcPhase!=="montee"||l.gcT<Ve?!1:l.gcT>=jN(Ds())}function GN(e,t,n){const o=[];for(const[r,s,i,a]of lu(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/cy)),p=Math.max(1,Math.ceil((d-u)/cy));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function zN(e,t){let n=1/0;for(const[r,s,i,a]of lu(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=Qe.proche*k$(n-Ux(t.H),t.dmax);return P$(o)}function VN(e,t,n=l.gcT,o=!1,r=0){const s=zN(e,t);if(s>n+r)return s;const i=GN(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=hd(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function Uc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:bi(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??bi(e):bi(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function WL(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),Z()?Uc(e,"palit",o,o,n):BN(e)?Uc(e,"fendu",o,-1,n):RN(e)&&!(e.t==="heart"&&e.rare)?Uc(e,"entier",o,-1,n):Uc(e,"palit",o,o,n)}function HL(e){if((e.t==="bomb"||e.t==="bombsq")&&R1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function JN(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||HL(o),!o.gc)){if(!JL(o,e,t)){o.dead=!0;continue}o.gc=WL(o,n,!1)}}function WN(e,t,n){HL(e),t.x0=e.x,t.y0=bi(e);for(const o of FN(e,l.height,so(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function YL(){return 1-(1-Ps())*hs()}function ly(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function HN(e){return e.t==="gate"?(e.flash??0)>0?Da:Ke:J}function uy(e,t){const n=Pl(l.gcT,!1);return n.r>si.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-si.margeSphere}function XL(e,t,n,o,r,s,i=0){const a=l.height,c=KL(t,-o,-r),u=i?c:AN(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=wv(u),h=YL();return l.gcPremier.pieces.push({sorte:"eclat",p:Eo(f+j.origine.x,d+j.origine.y,n,{sorte:"obstacle"},s,so(a),ji(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:Oe.elan*o,encre:ly(HN(e),h),terne:ly(Ke,h),trait:i}),!0}function YN(e,t,n,o,r){const s=YL(),i=ly(su,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:Eo(n+j.origine.x,o+j.origine.y,t,{sorte:"obstacle"},r,so(l.height)),rang:-1,larg:(e.s??0)*kv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:mi.large})}function XN(e){const[t,n,o,r]=$L(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function KL(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function KN(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=Ds();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Uc(c,"palit",t,t);else if(JL(c,n,o)&&QN(c,n,o))c.gc=WL(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-bi(c);if(u.px=c.x,u.py=bi(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!Dr(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=VN(c,a,t,!m,m?_e.fleches/_:0);m?g-t<=_e.fleches/_&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(_e.fleches/_)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=D4(c,o,u.sorte==="entier"),p=s&&(NN(c,o)<si.pres||f>0&&h<si.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*_>=Oe.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*_>=si.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&WN(c,u,e);const m=c.x-u.x0,g=bi(c)-u.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const A=KL(M.poly,m,g),[w,k]=wv(A);if(M.tb===1/0&&t>=u.tb&&(b||hd(a,w,k)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(uy(w,k))M.avale=t;else{const E=XL(c,A,t,f,d,e);M.cache=E?t+Oe.relais:t}}!(M.avale>=0&&(t-M.avale)*_>=si.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!ZN(c,u,t,f,d,e)&&f>0&&D4(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||Dr(c))&&(c.flash=(c.flash??0)-1)}function ZN(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*kv/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(uy(e.x,i)?t.avale=n:(YN(e,n,e.x-o,i-r,s),t.cache=n+Oe.relais),!0)}const a=OL(e);return XN(a)?(uy(e.x,i)?t.avale=n:(XL(e,a,n,o,r,s,e.ar?Cv:0),t.cache=n+Oe.relais),!0):!1}function eQ(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=Uc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function tQ(){for(const e of l.obs)e.gc&&(Dr(e)?e.dead=!0:delete e.gc)}function nQ(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function Lv(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*_/si.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*_/Oe.palit)):1}function oQ(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*_/si.avale))}function ZL(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(_e.fleches/_,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const nf=(e,t,n)=>Math.max(t,Math.min(n,e)),Nc=(e,t,n)=>e+(t-e)*n,Ev=e=>{const t=nf(e,0,1);return t*t*(3-2*t)},rQ=Math.PI*2,Lh=6,Ma=.001,of=.999,sQ=Ve,al=vt(Ka),eE=vt(qr)+st.reforme/_,iQ=Math.ceil(qr+st.reforme/_);function fy(e,t=!1){return 0}function aQ(e){const t=vt(e);return t<al?t>=Cr()?1:0:(1-nf((t-al)/(eE-al),0,1))**2}function R4(e,t=!1){return t?0:e>=Ka?1:0}function tE(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const nE=(()=>{const{x0:e,x1:t,y0:n,y1:o}=st.boite,r=st.pas,{queue:s,bec:i}=st.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=nf((d-s)/(i-s),0,1),m=nf(st.hasard*$e(Lh,u,f,0)+(1-st.hasard)*p,.001,.999),g=tE(sQ,Ka,b=>aQ(b)>=m),y=al+(1-Math.sqrt(m))*(eE-al);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=gs,tr:y,an:rQ*$e(Lh,u,f,1),loin:st.loin+st.plusLoin*$e(Lh,u,f,2)})}return a})();(()=>{const e=new Map;for(const t of nE){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function cQ(e){return[]}const oE=[0,1].map(e=>{const t=st.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:st.oeilDe+st.oeilEn*$e(Lh,100+e,o,r)});return n});function Sv(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const ii=2/st.oeil;function lQ(e,t=0){const n=(m,g)=>m+(g-m)*e,o=gs,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function uQ(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function fQ(e,t=!1){return[]}function Pv(e){const t=or(e).effondrement;return Ev((t-_e.zephyr.rouleDe-st.detacheApres)/st.detacheEn)}function dQ(e){const t=st.rentre/_;return Ev((vt(e)-(al-t))/t)}const dy=tE(ks,Ka,e=>Pv(e)>0);function hQ(e,t){const n=Ka-dy+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=pv(dy+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function pQ(e,t){const n=nf(t-dy,0,e.long.length-1);return e.long[Math.floor(n)]}function mQ(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Nc(e.xs[r],e.xs[s],i),y:Nc(e.ys[r],e.ys[s],i)}}const bm=e=>3.5*(1+.75*e);function gQ(e,t,n,o){const r=Pv(e),s=dQ(e);if(r<=.01||s>=of)return null;const i=pQ(o,e),a=gs*t.echelle,c=bm(t.peur)*t.echelle,u=st.chevauche,f=1-Ev(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=mQ(o,m),[y,b]=n[h];return{x:Nc(Nc(g.x,y,f),t.x,s),y:Nc(Nc(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function F4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const rE=2*Te.aller+Te.tenue,yQ=Math.max(rE,Te.retard+1);function bQ(e){return e<0||e>=rE?0:e<Te.aller?F4(e/Te.aller):e<Te.aller+Te.tenue?1:1-F4((e-Te.aller-Te.tenue)/Te.aller)}function xQ(e){const t=Math.hypot(1,Te.haut);return[e*Te.portee/t,-.35*Te.portee/t]}function F1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=bQ(s),[a,c]=xQ(r);return[e+(a-e)*i,t+(c-t)*i]}function sE(e){return e<0?Si:ru}const vQ=9;function MQ(e){l.smoke.push({x:l.birdX+e*vQ,y:l.birdY-2,vx:e*Te.elan,vy:-1.6*Te.monte,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,pouvoir:e})}function $4(e,t){return e<0?-1:(e===Te.retard&&MQ(t),e+1>=yQ?-1:e+1)}function wQ(){if(l.apercu)return;const e=Wx()||M1(l.pretBleu,l.slowGauge,l.slowActive),t=Hx()||M1(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:$4(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:$4(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function Tv(){return l.gcPhase==="montee"&&l.gcT>=Ve}const rf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),hy=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function iE(){return 1-(1-Ps())*hs()}function aE(e,t,n,o,r,s,i,a){const c=o/2,u=oc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Eo(t+j.origine.x,n+j.origine.y,r,{sorte:"vol"},a,so(l.height),ji(u)),poly:u,v:0,encre:s,terne:i})}function I4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const q4=new Map;function cE(e){const t=q4.get(e);if(t)return t;const n=hh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;I4(c,u,e,n*.75)&&r.push({x:c,y:u,encre:I4(c,u,e)})}const s={pas:n,c:r};return q4.set(e,s),s}function AQ(e,t,n=l.gcT,o=Ds(),r=Math.random){const{pas:s,c:i}=cE(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=Z(),f=rf(Ei),d=hy(rf(Ke),iE());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;hd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&aE(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function lE(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Oe.relais}function CQ(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!lE(e,n,t))return!1;return!0}function kQ(e){return e.porte?rf(Da):e.pouvoir!==void 0?rf(sE(e.pouvoir)):Tx(e.glycine??0)}function LQ(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%hh.fil!==0)return;const s=t.fil!==void 0?Gv(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=kQ(t),a=t.pouvoir!==void 0||!!t.porte;aE(e,t.x,t.y,Math.max(hh.grainMin,Math.min(hh.grainMax,s)),n,a?i:hy(i,o),hy(rf(Ke),o),r)}let Su=new Uint8Array(64);function EQ(e,t=l.gcT,n=Ds(),o=Math.random){const r=l.smoke;if(!r.length)return;Su.length<r.length&&(Su=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=hd(n,d.x,d.y)<=t?1:0;Su[f]=h,s+=h}if(!s)return;const i=Z(),a=iE(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Su[f]===1;if(h&&!i&&LQ(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>Su[d]!==1)}const SQ=f0.bouchee/_;function PQ(e=Math.random){l.gcPremier=Cx(),l.gcPremier.heuresEclats=pR(e),l.gcPremier.bandeau=mR(ok(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,Ex,e),TQ(l.gcPremier)}function TQ(e){const t=Ds(),n=Bs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Na(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>c1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Kf(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(gm(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Xf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,Na(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>c1?1/0:u}}function uE(){l.gcPremier=Cx()}function DQ(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?BQ(t,n,e):l.gcPhase==="effondrement"&&VQ(t,n,e),l.gcPhase==="montee"&&HQ(t),UQ(t,n),Tv()&&EQ(t,n),WQ(t,n),NQ(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of wN(s,n))_Q(t,s,a,i,n,e)}t.fils.some(L4)&&(t.fils=t.fils.filter(s=>!L4(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+SQ>=n&&(o[r++]=i)}o.length=r}function BQ(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=IQ(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Bl(e,s)||py(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Bl(e,s)&&Kf(s)&&py(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&_4(e,t,n,"tawFerveur")}else _4(e,t,n,"tawPauseBtn")}RQ(e,t,n),FQ(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&dE(e,t,o);for(const o of e.heuresEclats)o===t&&OQ(e,t,n)}function RQ(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=Kf(i),f=u?gm(u.n,u.i)?.boite:null,d=Bs();c=f&&f.width>0?Na(Ds(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Bl(e,i)&&py(e,t,n,i)}}}function FQ(e,t,n){if(e.heuresCoeurs.size)for(const o of D8(Math.max(0,l.lives),Dv(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Xf(o)?.getBoundingClientRect(),i=Bs();r=s&&s.width>0?Na(Ds(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&fE(e,t,n,o)}}function _4(e,t,n,o){const r={sorte:"case",id:o};if(!Bl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of pE(r,Bs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Eo(i,a,t,{sorte:"bandeau"},n,so(l.height))})}}}function Bs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function $Q(){return cu(l.gcT,!1)}function Dv(e){const t=new Set(VI());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function IQ(e,t,n){const o=D8(Math.max(0,l.lives),Dv(e));return o.length?(fE(e,t,n,o[0]),!0):!1}function fE(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Xf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Bs();e.pieces.push({sorte:"coeur",p:Eo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,so(l.height)),rang:o,larg:s.width,couleur:mE(getComputedStyle(r).color)??su})}function py(e,t,n,o){const r=Kf(o);e.aCacher.push({piece:o,des:t});const s=r?gm(r.n,r.i):null;if(!s)return;const i=Bs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Eo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,so(l.height)),ch:s.ch,police:xv(s.st),couleur:sf(Bi(s.st.color)??eo(J)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function dE(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<Oe.fil.vide)return;const f=Bs(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(vN(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,$Q(),so(j.hauteur),n==="bleue"?Si:ru,j.largeur>0?qQ(Ds()):void 0))}const qQ=e=>(t,n)=>Math.min(c1,Na(e,t,n));function _Q(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=RL(t,r)*Oe.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Eo(a,c,r,{sorte:"cadre"},s,t.s,ji(b)),poly:oc(b),v:0,encre:Bi(t.couleur)??eo(t.couleur),terne:eo(Ke)})}function O4(e,t){return Dr(e)||!!e.gc&&t>=e.gc.tb}function OQ(e,t,n){const o=Oe.eclats,r=be/o.mur,s=o.bout*r,i=so(l.height),a=[],c=x=>x>o.marge&&x<l.width-o.marge;for(const x of l.obs)if(!(x.t!=="couloir"||x.dead||ps(x)||O4(x,t)))for(const A of Cs(x,l.height)){const[w,k,E,L]=A.rect;(c(w)||c(E))&&L-k>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of l.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||ps(x)||x.bouncy||x.libre||O4(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[x,A,w,k]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,k-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*Cl(f.x)-(f.vx0??0))*l.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=ud(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=fd(f),w=Math.floor(n()*4),k=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:k),h=x+(w===2?-A:w===3?A:k)}p=(o.taille+o.tailleEnPlus*n())*i}const g=oc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Ps();e.pieces.push({sorte:"eclat",p:Eo(y+j.origine.x,b+j.origine.y,t,{sorte:"bordDeMur"},n,i,ji(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Oe.elan*m,encre:cl(eo(J),M),terne:cl(eo(Ke),M)})}function UQ(e,t){const n=cQ();if(Tv()&&st.actif,!n.length||Z())return;const o=l.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=l.birdX,s=l.birdY,i=1,a=0;if(o!=="montee"){const L=pv(t,{x:l.birdX,y:l.birdY},lv(!1));if(!L)return;r=L.x,s=L.y,i=L.echelle,a=L.roule}const c=uu(),u=1-a,f=Math.cos(c.rot*u),d=Math.sin(c.rot*u),h=(1+(c.sx-1)*u)*i,p=(1+(c.sy-1)*u)*i,m=lQ(a,c.queue),g=hs(),y=1-(1-Ps())*g,b=cl(eo(J),y),M=cl(eo(Ke),y),x=Bi(Al(Br(),g))??eo(J),A=sf(cl(x,y)),w=so(l.height),k=(L,T)=>{const P=L*h,S=T*p;return[r+P*f-S*d,s+P*d+S*f]},E=L=>{if(!uQ(L.x,L.y,m))return;const[T,P]=k(L.x,L.y),S=T+j.origine.x,F=P+j.origine.y,B=L.s*i/2,$=oc([-B,-B,B,-B,B,B,-B,B]);let I=0;const R=()=>$e(6,L.i,50,I++);e.pieces.push({sorte:"miette",p:Eo(S,F,t,{sorte:"zephyr"},R,w,ji($)),poly:$,encre:b,terne:M,lisere:A})};for(const L of n)e.noirZephyr.has(L.i)||E(L)}function NQ(e,t,n){const o=hE(t);if(!(!o||Z()))for(const r of o.segs)r.vole&&r.tb===t&&jQ(e,t,n,r,o)}function hE(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<nl-1)return null;const n=l.gcCadre,o=j.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=QQ(n,e)}function QQ(e,t){const n=j.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:X$),c=e?.encre??(s&&Bi(s.borderTopColor))??eo(J),u=cl(eo(Ke),Ps()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Bs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=K$(m,Math.max(0,p-a/2),Oe.cadre.pas),y=Ds();d=eI(g,(b,M)=>Na(y,b,M),nl,QC),e&&(d=tI(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function jQ(e,t,n,o,r){const s=oc(nI(o,r.largeur));e.pieces.push({sorte:"eclat",p:Eo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,so(l.height),ji(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function GQ(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Bl(e,t){return zI(t)||e.aCacher.some(n=>GQ(n.piece,t))}function U4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function N4(e,t,n){const o=gm(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:xv(o.st),couleur:sf(Bi(o.st.color)??eo(J)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function pE(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Kf(e),o=n?N4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Xf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...U4(o,t),rang:e.rang,larg:o.width,couleur:mE(getComputedStyle(n).color)??su}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=N4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...U4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:sf(Bi(r.borderTopColor)??eo(J)),barres:sf(Bi(r.color)??eo(J))}]}default:return[]}}function zQ(e=Math.random){om();const t=l.gcPremier,n=Bs(),o=[],r=d=>{if(Bl(t,d))return;const h=pE(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=ok();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=_e.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:ks+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*ne.effondrement/_),fait:!1}))}function VQ(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||dE(e,t,r.cote);continue}if(!Bl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Eo(i,a,t,{sorte:"bandeau"},n,so(l.height))})}}}}function JQ(){for(const e of l.gcPremier.restes)e.fait=!0}function WQ(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Oe.relais?!0:(Wg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function HQ(e){const t=Math.max(0,l.lives);for(const n of Dv(e))n>=t&&YQ(e,n,!1)}function YQ(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):JI(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Bi(e){return EL(e)}function mE(e){const t=Bi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function eo(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function cl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function sf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const gE=["montee","effondrement","entree","tube","choix","retour"],jo=e=>gE.indexOf(e),XQ=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function KQ(){if(!Ls()){if(l.gcOuverture>=0){++l.gcOuverture>=sL&&ej();return}!l.gcGarde&&l1(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&Za()),l.flightFrames>=l.gcA&&!kx(l)&&ZQ()}}function ZQ(){Ls()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&Za())}function ej(){Ls()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcPhase="montee",l.gcT=0,l.gcEssais=lL(Math.floor(Zh("tube")()*2**32)),l.gcTube=xm(),l.gcTube.avance=xE(ks),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,PQ(),Za())}function xm(){const e=l.gcEssais??(l.gcEssais=lL(Math.floor(Zh("tube")()*4294967296)));let n=y4(e,o=>q3(o,m1.actif,Tr.duree));if(af()==="retenir"){const o=n.chemin;n=y4({graine:(e.graine^1540483477)>>>0},r=>q3(r,m1.actif,Tr.duree,o))}return hL(af())||Ax(n),n}function af(){return l.gcQuestion?.mode??null}function Bv(e,t=!0){const n=l.gcTube,o=l.gcQuestion;if(l.gcPhase!=="tube"||!n||!o||o.mode)return;const r=TU(o,e,l.gcT);if(l.gcQuestion=r,!!r.mode)if(t&&kD(r.mode),n.attend=!1,r.mode==="retenir"){const s=xm();ZB(n,s),s.attend=!1,l.gcTube=s}else hL(r.mode)||Ax(n)}const tj={effondrement:ks,entree:IC,tube:qr};function nj(e){l.gcPhase=e;const t=tj[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{JN(),zQ(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&nm(),l.relic&&l.relic.trem===void 0&&Za(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,Fx(.4));break}case"entree":eQ(),JQ();for(const n of XQ)Wg({sorte:"case",id:n});Wg({sorte:"nom"});break;case"tube":{uE(),nQ();const n=l.gcTube??(l.gcTube=xm());if(Jp(n,0),n.peur=_e.zephyr.peurTube,l.gcQuestion=null,!Z()){const o={x:l.birdX,y:l.birdY};oR(n,gL(o,lv(!1)).we)}break}case"choix":l.gcTube&&l.gcEssais&&hv(af())&&(l.gcChoix=NU(CU(l.gcTube,l.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,Wp(),zx(),D("tawStick")?.classList.add("on");break}}function yE(e){D("taw")?.classList.toggle("cadre-casse",e)}function bE(){return D("taw")?.querySelector(".g-cadre")??null}let Qc=-1;function oj(e){const t=bE();if(e>=1){Qc>=0&&t?.style.removeProperty("border-color"),Qc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Qc&&(Qc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function my(){const e=Z();l.gcPhase==="retour"&&oj(WC(Es(),e)),yE(kI(l,e))}function rj(){yE(!1),Qc>=0&&bE()?.style.removeProperty("border-color"),Qc=-1}function jc(e){for(;jo(l.gcPhase)<jo(e);)nj(gE[jo(l.gcPhase)+1])}function sj(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*_;return Ts(e)?t>=ue.encre+ys/1e3:t>=As.disperse}function Q4(e){const t=l.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=l.gcT,t.apresUnFaux=e,l.gcChoix=null,l.gcPhase="tube",l.gcTube=xm(),D("tawStick")?.classList.add("on"))}function ij(){vm();const e=n8*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const aj=ks;function xE(e){return(vt(e)+1-vt(qr))*q.vitesse*_}function cj(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>aj||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function lj(){const e=l.gcChoix;if(hv(af())&&(!e||!Ts(e)))return;const t=ue.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function uj(e){if(!Ls())return;l.gcT++,cj(),jo(l.gcPhase)<jo("tube")&&(jc(W$(l.gcT).phase),DQ(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(Jp(l.gcTube,xE(l.gcT)),l.gcTube.peur=J0(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")&&(t.chute>=0&&t.chute+1>=q.chute?Q4(!1):(hR(t,e),t.sortie>=0&&jc("choix"),!hv(af())&&t.sortie*_>=SB&&jc("retour"),l.gcChoix&&rN(l.gcChoix),sj()&&(Ts(l.gcChoix)?jc("retour"):Q4(!0)))),l.gcPhase==="retour"){const n=Gg();if(++l.gcRetour,!n&&Gg()&&lj(),l.gcRetour>=cI){ij();return}}my()}function fj(e){if(!(!Ls()||jo(l.gcPhase)>=jo(e))){if(e==="choix"){jc("tube"),my(),Bv("deux",!1),fR(l.gcTube);return}jc(e),hE(),my()}}const dj=3;function zie(){!Ls()||jo(l.gcPhase)>jo("tube")||(jo(l.gcPhase)<jo("tube")&&fj("tube"),Bv("deux",!1),uR(l.gcTube,dj))}function vm(){tQ(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcEssais=null,l.gcQuestion=null,l.gcDefile=[],l.gcCadre=null,uE(),zx(),sk(null),D("tawStick")?.style.removeProperty("opacity"),rj();for(const e of gy)e()}const gy=[];function pd(e){gy.includes(e)||gy.push(e)}const yy=Math.PI*2,Eh=()=>(j.hauteur||ne.ecranRef)/ne.ecranRef;function vE(e){const t=cu(0,e);return{x:t.x,y:t.y}}function hj(e,t){const n=j.largeur,o=j.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function Rv(e){if(e)return null;const t=hU(l);if(t<0||!j.largeur||!j.hauteur)return null;const n=vE(e),o=hj(n.x,n.y),r=mU(t,o,Eh());return r?{o:r,x:n.x,y:n.y,anneaux:gU(r,o)}:null}function T2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const j4=new WeakMap;function pj(e){let t=j4.get(e);return t||(t=document.createElement("canvas"),j4.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function ME(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,yy),o>0&&e.arc(t,n,o,0,yy,!0)}function G4(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),ME(e,r,s,a,u),e.clip();for(const[x,A,w,k]of c){const E=Math.max(x,g),L=Math.max(A,y),T=Math.min(w,b),P=Math.min(k,M);if(T-E<.5||P-L<.5)continue;const S=r+(E-r)/h,F=s+(L-s)/h;e.drawImage(t,S*p,F*m,(T-E)/h*p,(P-L)/h*m,E,L,T-E,P-L),dm(e.canvas,(T-E)*p,(P-L)*m)}e.restore()}function wE(e,t,n,o,r,s,i){if(!s.length)return;const a=Zk(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];G4(e,a,t,n,o,r,g,0,T2(o,r,g.a,g.b,t,n))}e.restore();return}const c=pj(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=T2(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)G4(c,a,t,n,o,r,m,m.a,T2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",ME(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),dm(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function mj(e,t,n,o){const r=wt.point,s=bU(l,Eh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,yy);const i=Math.min(1,s.coeur/(r.coeur*Eh()));e.lineWidth=2*r.contour*Eh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function gj(e,t,n,o=Z()){if(l.gcOuverture<0)return;const r=Rv(o);r&&wE(e,t,n,r.x,r.y,r.anneaux,!1)}function yj(e,t,n){if(l.gcOuverture<0)return;const o=Rv(Z());if(!o)return;const r=j.origine;wE(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const bj="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",y0=new Map;function z4(){for(const e of y0.keys())e.style.removeProperty("translate");y0.clear()}function xj(){const e=l.gcOuverture>=0?Rv(Z()):null,t=e?D("lavisFond"):null;if(!e||!t){y0.size&&z4();return}const n=t.getBoundingClientRect();for(const o of no(bj)){let r=y0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},y0.set(o,r),pd(z4)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?kh(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function vj(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=Z(),n=vE(t);mj(e,n.x-j.origine.x,n.y-j.origine.y,t)}const Mj=60,wj=5e3;let Fv="",by=null,Tc=null,br=null,tt=null,$v=null,cf=null,Iv="",Rl=-1/0,xy=-1/0,wa=null,lf=!1,V4=0,J4=0,W4=!1;const yo=[],Gc=[];function vy(){tt&&(tt.width=0),tt=null,$v=null,cf=null,Iv="",br=null,Tc=null,Fv="",by=null,Rl=-1/0,xy=-1/0,wa=null,yo.length=0,Gc.length=0}const Aj=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function Cj(){return Aj()&&l.gcT>=Ve-Mj?!0:(Fv&&vy(),!1)}const kj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function AE(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function H4(e,t,n){tt||(tt=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);tt.width=Math.max(1,Math.ceil(e*o)),tt.height=Math.max(1,Math.ceil(t*o));const r=tt.getContext("2d");if(!r){tt=null;return}r.setTransform(o,0,0,o,0,0),$v=n.peindre(r),cf=n.teinte,Iv=AE(cf(e/2,t/2)),br&&Q$(br,n.astres),Rl=Ve-1,yo.length=0,Gc.length=0}const Zt=new Float32Array(8),Lj={};function Ej(e,t){const n=br,{i0:o,i1:r}=_$(n,Rl,e);if(Rl=e,r<=o||!tt)return;const s=tt.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=so(t);for(let a=o;a<r;a++){const c=n.ordre[a];FC(n,c,Zt),s.moveTo(Zt[0],Zt[1]);for(let y=2;y<8;y+=2)s.lineTo(Zt[y],Zt[y+1]);if(s.closePath(),!n.envol[c])continue;q$(n,c,Zt);const u=(Zt[0]+Zt[2]+Zt[4]+Zt[6])/4,f=(Zt[1]+Zt[3]+Zt[5]+Zt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Zt[y]-u,h[y+1]=Zt[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=Eo(u,f,d,{sorte:"ciel"},Wo(O$(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||yo.push({p:m,poly:h,couleur:AE(cf?cf(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function Sj(e){let t=0;for(const r of yo)r.fin>e?yo[t++]=r:Gc.push(r.p);yo.length=t;const n=f0.bouchee/_;let o=0;for(const r of Gc)r.tb+r.T>e-n&&(Gc[o++]=r);Gc.length=o}function Pj(e,t,n,o){W4||(pd(vy),W4=!0);const r=l.gcT;if((by!==l.gcDefile||e!==V4||t!==J4)&&(vy(),by=l.gcDefile,V4=e,J4=t,Fv=`${e}x${t}`),!br){if(Tc||(Tc=I$(e,t,cu(Ve),Lj,vC(Qe.envol*Qe.densite),wj)),r>=Ve){for(let i=Tc.next();;i=Tc.next())if(i.done){br=i.value;break}}else if(r!==xy){xy=r;const i=Tc.next();i.done&&(br=i.value)}}return wa=r,lf=o,r<Ve||!br?{pouls:0,peint:!1}:r>Cr()&&!yo.length?(tt&&(tt.width=0),tt=null,{pouls:T4(),peint:!0}):((!tt&&r<=Cr()||tt&&r<Rl)&&H4(e,t,n()),!o&&tt&&r>Rl&&Ej(Math.min(r,Cr()),t),Sj(r),{pouls:T4(),peint:!0})}const Tj=[...us.echos,[0,Bo.opacite]],Dj={x:0,y:0,e:0,rot:0,u:0,vers:0},mc=new Map;function Bj(e,t,n,o,r){const s=o.e*(1+us.etire*o.u*o.u)*n,i=o.e*(1-us.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function Y4(e,t,n,o){const r=wa;let s=0;for(const i of t){if(o&&(r-i.p.tb<us.echoDes*i.p.T||!zL(i.p)))continue;const a=VL(i.p,r-o*i.p.T,n.x,n.y,Dj);a&&(s||e.beginPath(),Bj(e,i.poly,1,a,0),s++)}return s>0}function X4(){return!lf&&tt?tt:null}function Rj(e,t,n,o){const r=wa??l.gcT;if(UO(e,t,n),tt){const s=e.globalAlpha;lf&&(e.globalAlpha=s*(1-kj((r-Ve)/(Cr()-Ve)))),e.drawImage(tt,0,0,tt.width,tt.height,0,0,t,n),e.globalAlpha=s}return o&&!lf&&yo.length&&Fj(e,o),$v}function Fj(e,t){for(const s of mc.values())s.length=0;for(const s of yo){let i=mc.get(s.couleur);i||(i=[],mc.set(s.couleur,i)),i.push(s)}for(const[s,i]of mc)i.length||mc.delete(s);const n=Iv||yo[yo.length>>1].couleur,o=e.globalAlpha,r=m$();for(const[s,i]of Tj)if(!(s&&!r)){if(e.globalAlpha=o*i,s){Y4(e,yo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of mc)Y4(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function $j(){return!br||wa===null?null:lf?wa>=Cr():N$(br,wa)}const Ij={x:0,y:0,e:0,rot:0,u:0,vers:0},uf=[...us.echos,[0,Bo.opacite]],K4=new WeakMap;function qj(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(f0.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=UN(s.p))}return Math.min(f0.poulsMax,e+o*f0.pouls)}function _j(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)Vj(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*_/Oe.palit;i<=0||(e.globalAlpha=i,D2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){Uj();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Yt((r-s.p.tb)*_/Oe.efface);if(i<=0)continue;e.globalAlpha=i,D2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}zL(s.p);for(let i=0;i<uf.length;i++){const[a,c]=uf[i];if(a)continue;const u=VL(s.p,r-a*s.p.T,t.x,t.y,Ij);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){Nj(i,a>0,s,u,f);continue}e.globalAlpha=c,D2(e,s,u,f)}}Qj(e)}e.restore()}function Oj(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<nl||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Yt((o-nl)/(QC-nl)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const qv=uf.map(()=>[new Map,new Map,new Map]),CE=new WeakMap;function Uj(){for(const e of qv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function Nj(e,t,n,o,r){const s=Gj(n),i=zj(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=qv[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&CE.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+us.etire*o.u*o.u),d=o.e*(1-us.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;u.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function Qj(e){for(let t=0;t<uf.length;t++){const n=uf[t][1],o=qv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=Cv,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?CE.get(s):void 0;u&&(e.globalAlpha=n*st.lisereA,e.lineWidth=st.lisere,e.strokeStyle=u,e.stroke())}}}}function D2(e,t,n,o){const r=n.e*(1+us.etire*n.u*n.u),s=n.e*(1-us.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=K4.get(t);i===void 0&&(i=TL(e.measureText(t.ch),t.corps,-t.h/2,t.h),K4.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":GL(e,0,0,t.larg,t.couleur,1,Qp.cueilli,t.bord??Oe.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const B2=8,Z4=new WeakMap,Wd=new Map,jj=512;function Gj(e){let t=Z4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},Z4.set(e,t)),t}function zj(e,t,n){const o=Math.max(0,Math.min(B2-1,Math.floor(n*B2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Wd.get(s),r===void 0){const i=o/(B2-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Wd.size>=jj&&Wd.clear(),Wd.set(s,r)}t.crans[o]=r}return r}function Vj(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*_/Oe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=RL(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Mt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],me=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Et=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Ho(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Ri(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const ll=1-Qt.part,ew=Math.min(Qt.passage,Qt.part/2),$1={midi:ll/2,crepuscule:ll,minuit:ll+Qt.part/2},Hd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:$1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:$1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Mt(e.haut),bas:Mt(e.bas),encre:Mt(e.encre),soleil:Mt(e.soleil)}));function kE(e){let t=0;for(;t<Hd.length-2&&e>Hd[t+1].h;)t++;const n=Hd[t],o=Hd[t+1],r=Ho((e-n.h)/(o.h-n.h));return{haut:me(n.haut,o.haut,r),bas:me(n.bas,o.bas,r),encre:me(n.encre,o.encre,r),soleil:me(n.soleil,o.soleil,r)}}function md(e){return e<=ll?0:Math.min(Ho((e-ll)/ew),Ho((1-e)/ew))}const LE=Mt("#EEF1F5"),EE=Mt("#1E2947"),Jj=me(LE,EE,Qt.haut),Wj=me(LE,EE,Qt.horizon),SE=Mt("#141A33");function Fl(e,t,n,o=0){const r=Xj(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:My(r.haut,Hj,Dt.fonceHaut*o,Dt.encreCiel),bas:My(r.bas,Yj,Dt.fonceBas*o,Dt.encreCiel),contraste:r.contraste*(1+.15*o)}}const Hj=Mt("#0F1426"),Yj=Mt("#232B45"),tw=Mt(J);function My(e,t,n,o){if(nw(tw,me(e,t,n))>=o)return me(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;nw(tw,me(e,t,a))>=o?r=a:s=a}return me(e,t,r)}function PE(e){return My(e,SE,Dt.nuee,Dt.encreMin)}function TE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:me(e.haut,PE(e.haut),dF(t))}}function Xj(e,t,n){const o=kE(e),{trou:r}=t;let s=me(o.haut,Mt("#F2D6CC"),n*rs.force),i=me(o.bas,Mt("#F7E4DC"),n*rs.force*.8),a=me(o.encre,Mt("#5C1A10"),n*rs.encre);s=me(s,Mt("#D9D7CF"),r*.9),i=me(i,Mt("#E6E4DD"),r*.7),a=me(a,Mt("#0B0B07"),r);const c=md(e),u=Tt.contraste*(1+.6*r)*(1-_v(t))*(1+(Qt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=me(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,Jj),bas:f(o.bas,i,Wj),encre:f(o.encre,a,SE),soleil:o.soleil,contraste:u,hautJour:s}}function I1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function nw(e,t){const n=I1(e),o=I1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const Kj=kE($1.midi).haut;function wy(e,t){const n=(I1(e.haut)+.05)/(I1(Kj)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Qt.suit*(1-ow(o)/ow(t))}function ow(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const DE=.28,Zj=.163;function BE(e){return 1-Qt.teinte*Math.min(1,Math.max(0,e))}function Br(){const e=Hf(),t=TE(Fl(j.heure,{trou:0,defi:j.etats.defi},0,e),e),n=wy(t,DE)/BE(t.nuit);return Mt(nt).map(o=>Math.min(255,Math.round(o*n)))}function eG(e,t){const n=((e+t)/Qt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const Ao=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function tG(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function _v(e){const{paliDefi:t,paliDedale:n}=Tt;return e.defi*(t+(n-t)*(e.dedale??0))}const Ov=667,gd=375,RE=16,fa=Math.ceil(Math.max(RE,pe.trait.long)*pe.rouge.couchee*1.3)+4,FE=4,nG=Math.max(RE,pe.trait.long*1.5)+4;function oG(e){return 1+pe.profondeur*(e-.5)}const rG=Math.ceil(pe.gouttes*2*(1+pe.rideaux.part)),Ay=10,q1=31,uo=(()=>{const e=Ri(q1),t=Ri(q1+2);return Array.from({length:rG},()=>{const n=pe.trait.court+e()*(pe.trait.long-pe.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(pe.plans-1,Math.floor(s*pe.plans)),kz:oG(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function sG(){const e=uo.length,t=Ri(q1+1),n=Ri(q1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:$E(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function $E(e){return pe.coups.tous*60*(.5+e())}const j={defile:0,image:0,heure:Tt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Ri(Tt.graine+1),allure:Tt.allureCalme,largeur:Ov,hauteur:gd,pouvoirs:{bleu:0,rouge:0},pluie:sG(),couloirs:J_(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function Cy(e=Date.now()){const t=e/1e3/Tt.duree;ky=Ly!==void 0?Ly:iG()?$1.minuit:null,j.heure=ky??t%1,j.jours=Math.floor(t)%Qt.lunaison}let ky=null,Ly;function Vie(e,t=Date.now()){Ly=e,Cy(t)}function iG(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function IE(e){const{monte:t,tient:n,retombe:o}=rs;return e<0?0:e<t?Ho(e/t):e<t+n?1:1-Ho((e-t-n)/o)}function aG(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:Y.active||Y.injecting||l.injecting||e4()?1:0,dedale:e4()?1:0}}function cG(){const e=j.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});j.vols.push({x:j.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function lG(e,t){const n=j.hauteur,o=Ao[e],r=Nv(n)[e].pts,s=jE(t+j.defile*o.vit,Qv(e,n))/(n/gd);return r[Math.min(r.length-1,Math.round(s/2))].y}function uG(){const e=j,t=Ri(Tt.graine+2+l.defisGagnes),n=gn.plan,o=[.7,1,1.4][n],r=e.largeur*gn.depuis,s=Math.ceil((gn.oiseaux-1)/2)*12*o,i=Array.from({length:gn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:lG(n+1,r-m*gn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(Ov*(1-gn.depuis)+40+s),u=Math.round(gn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*gn.cime,duree:u,oiseaux:i}}function fG(e,t,n){const o=n-t.rang*gn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Ho(r*3),c=gn.serre+(1-gn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(gn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:Ho(o/14)*Ho((e.duree-o)/10)}}function dG(){const e=j;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!Z()&&(e.feteAttente=gn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!iv()?uG():e.fete&&++e.fete.age>gn.etale+e.fete.duree&&(e.fete=null)}function hG(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Tt.allureCalme}function pG(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function qE(e,t){return{lx:e+2*fa,ly:t+FE+nG}}function _E(){const e=Math.min(2,j.largeur*j.hauteur/(Ov*gd));return Math.min(uo.length,Math.round(pe.gouttes*e*(1+cF())))}function mG(e){const t=e/pe.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return pe.penche+pe.sautes*n}function Ey(e,t){return Ho((e-t*pe.tour)/(1-pe.tour))}function gG(){const e=j.pluie,t=pe.coups.largeur*(.7+.6*e.alea());e.coups.push({x:j.largeur+fa+t*.5,w:t,a:pe.coups.force*(.6+.4*e.alea()),v:pe.coups.vitesse*(.8+.4*e.alea())})}function OE(e){let t=0;for(const n of j.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function UE(e){const t=pe.rideaux.largeur,n=(e+j.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+j.image*7e-4)}function yG(e,t){let o=0;for(let r=0;r<48;r++)o+=UE(e+(r+.5)/48*t);return o/48}function R2(e){const t=(e+.5)/pe.plans,n=pe.profondeur;return{encre:Math.min(.95,pe.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function NE(){return Math.min(uo.length,Math.ceil(_E()*(1+pe.rideaux.part))+Ay)}function bG(e){const t=j,n=t.pluie,o=1/(pe.fondu*60),r=pG();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=mG(t.image),i=.55+.45*z8(),a=(Bx()-K.penteMin)/(K.penteMax-K.penteMin),c=pe.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=qE(t.largeur,t.hauteur),d=Z();!d&&--n.prochainCoup<=0&&(gG(),n.prochainCoup=$E(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-fa)),d&&(n.coups=[]),n.rideau+=s*1.7+pe.emport*e;const h=_E(),p=yG(-fa,u),m=d?0:pe.flotte.ampleur*.55,g=Math.PI*2/(pe.flotte.rythme*60),y=NE();for(let b=0;b<y;b++){const M=uo[b],x=Ey(t.pouvoirs.bleu,M.tour),A=Ey(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,k=n.x[b]*u-fa,E=n.coups.length?OE(k):0,L=1.7*(1+2*pe.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),T=s+pe.ecartPente*.3*M.dp+.9*E,P=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),S=1.2+M.v,F=w*L+A*i*S,B=w*(P-T*L)-A*i*c*S,$=w*(1+pe.profondeur*(1.2*M.z-.6))+A,I=B+(x*pe.bleu.remonte-$*pe.emport)*e,R=n.x[b]+I/u,O=n.y[b]+F/f;n.x[b]=R-Math.floor(R),n.y[b]=O-Math.floor(O),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=F>.01?B/F:0;const U=pe.rideaux.part*(UE(n.x[b]*u-fa)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+U)+Ay/2-b)/Ay))}}function xG(){const e=j;e.image++;const t=1/(Tt.passage*60),n=aG();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=rs.monte+rs.tient+rs.retombe&&(e.coupAge=-1)),e.allure+=(hG()-e.allure)*Tt.lissage;const o=e.allure*(1-Tt.freinDefi*e.etats.defi);e.defile+=o,e.heure=ky??e.heure+1/(Tt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Qt.lunaison);const r=iv();aF(md(e.heure),e.largeur,e.defile,r),!Z()&&e.alea()<Tt.vols/3600&&!r&&cG();for(const s of e.vols)s.x-=.35+o*Ao[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),dG(),bG(o),Y_(e.couloirs)}let Or=null;function Uv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function rw(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Yd=null;function Nv(e){if(Yd&&Yd.H===e)return Yd.plans;const t=Ri(Tt.graine),n=Ao.map((o,r)=>{const s=tG(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Yd={H:e,plans:n},n}const vG=14,MG=e=>(30+150*(1-Tt.brume))*(e/375),wG=()=>.06+.3*(1-Tt.brume);function AG(e){return 1+Tt.flou*e.flouMul*.5}function CG(e,t,n){const o=AG(e),r=Uv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])rw(i,a,h,0,n),i.fill();const c=vG,u=MG(n),f=wG(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])rw(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function kG(e,t){if(Or&&Or.W===e&&Or.H===t)return Or;const n=Uv(e,t);if(!n)return null;let o=Or&&Or.H===t?Or.masques:null;if(!o){const r=Nv(t);o=[];for(let s=0;s<Ao.length;s++){const i=CG(Ao[s],r[s],t);if(!i)return null;o.push(i)}}return Or={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Or}let Xd=null;function QE(e){if(Xd&&Xd.H===e)return Xd.m;const t=e/gd,n=Nv(e),o={vit:Ao.map(r=>r.vit),periode:Ao.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Xd={H:e,m:o},o}function Qv(e,t){return Ao[e].periode*(t/gd)}const jE=(e,t)=>(e%t+t)%t;function ul(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=Qv(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-jE(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Et(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let F2=null;const $2=new WeakMap;function GE(e){if(!$2.has(e)){if(!F2){const t=Uv(160,160);if(!t)return null;const n=Ri(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);F2=t[0]}$2.set(e,e.createPattern(F2,"repeat"))}return $2.get(e)??null}const LG=Mt(Si),EG=Mt(ru);function zE(e,t,n,o){const r=j.pluie,s=NE(),{lx:i,ly:a}=qE(t,n),c=w=>r.x[w]*i-fa,u=w=>r.y[w]*a-FE,f=(w,k,E=1)=>{const L=c(w),T=u(w);e.moveTo(L,T),e.lineTo(L-r.couche[w]*k*E,T-k)},d=G_(),{x:h,y:p}=j.origine,m=w=>!!d?.dedans(c(w)-h,u(w)-p,uo[w].l*uo[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=Hk();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-Ey(y,uo[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<pe.plans;w++){const{encre:k,epaisseur:E}=R2(w);e.lineWidth=E,e.strokeStyle=Et(o,k),e.beginPath();for(let L=0;L<s;L++){const T=uo[L];T.plan===w&&b(L)===1&&g(L)&&!m(L)&&f(L,T.l*T.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Et(o,k*(1-d.k)),e.beginPath();for(let L=0;L<s;L++){const T=uo[L];T.plan===w&&b(L)===1&&g(L)&&m(L)&&f(L,T.l*T.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const k=b(w);if(k<=0||k>=1||!g(w))continue;const E=uo[w],{encre:L,epaisseur:T}=R2(E.plan),P=m(w)?1-(d?.k??0):1;P<=0||(e.lineWidth=T,e.strokeStyle=Et(o,L*k*P),e.beginPath(),f(w,E.l*E.kz,P),e.stroke())}if(j.pouvoirs.bleu<=0&&j.pouvoirs.rouge<=0)return;const M=me(o,LG,pe.pigment),x=me(o,EG,pe.pigment),A=pe.bleu.point;e.strokeStyle=Et(x,pe.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,uo[w].l);e.stroke(),e.fillStyle=Et(M,pe.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const k=c(w),E=u(w);e.moveTo(k+A,E),e.arc(k,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const k=r.bleu[w],E=r.rouge[w],L=b(w);if(L<=0||k===0&&E===0||(k===1||E===1)&&L===1)continue;const T=uo[w],P=R2(T.plan),S=1-k-E,F=me(me(o,M,k),x,k<1?E/(1-k):0),B=L*(S*P.encre+k*pe.bleu.encre+E*pe.rouge.encre),$=T.l*(S*T.kz+E);$>.3&&(e.strokeStyle=Et(F,B),e.lineWidth=S*P.epaisseur+k*.7+E*.9,e.beginPath(),f(w,$),e.stroke()),k>0&&(e.fillStyle=Et(F,B),e.beginPath(),e.arc(c(w),u(w),Math.max(.35,A*k),0,7),e.fill())}}function SG(e,t,n,o){const r=t.k;e.strokeStyle=Et(o),e.lineWidth=1.2*r,e.lineCap="round";const s=j.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function PG(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=fG(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Et(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function VE(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/ll));return{sx:e*.72,sy:t*(.42-.22*o+.3*md(n)),mx:e*.2,my:t*.2}}function TG(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function DG(){return!!l.dlLab||iv()||l.gcOuverture>=0}function BG(){const e=Z()?0:IE(j.coupAge),t=Fl(j.heure,j.etats,e,Hf());return[...t.bas,...t.encre,255*_v(j.etats),...$O(l,$j())]}function RG(e){return e<.7?Ho(e/.7):Ho((1-e)/.3)}function JE(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function fl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=JE(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,Et(r,.55*Tt.brume*RG(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function FG(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),zE(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function $G(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=JE(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),fl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function IG(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=Ao[n],d=j.defile*f.vit,h=me(r,s,Math.min(1,i*f.prof));if(a){const A=pI(n,o);if(A<=0)return;ul(e,t,n,d,h,0,A),fl(e,f,c,u,r,A);return}const p=QE(u),m=u/ny,g=hI(n,o,c,u,AO(p,n)*m);if(!g)return;if(g.sec){ul(e,t,n,d,h),fl(e,f,c,u,r);return}const y=ve.monts,b=me(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=me(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:Qv(n,u),crete:A=>wO(p,n,A/m)*m,perle:M,grain:null};ul(e,t,n,d,b,0,1,A=>VO(A,c,u,{...x,grain:GE(A)},g)),fl(e,f,c,u,r,g.brume)}function WE(e,t,n,o,r,s,i,a){const c=j,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Et(g)),A.addColorStop(1,Et(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=md(c.heure),{sx:k,sy:E,mx:L,my:T}=VE(n,o,c.heure);if(w<.99&&(e.fillStyle=Et(me(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(k,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Qt.lueur>0){const S=Qt.lueurPortee*p,F=e.createRadialGradient(L,T,6*p,L,T,S);for(let B=0;B<=8;B++)F.addColorStop(B/8,Et(ff,.55*Qt.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=F,e.fillRect(L-S,T-S,S*2,S*2)}const P=me(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Et(me(P,ff,m)),TG(e,L,T,16*p,eG(c.jours,c.heure)),e.fill(),Sg(e,n,o,u,p,1),ul(e,t,1,c.defile*.04,me(y,b,Math.min(1,x*.35)),o*.7),vF(e,n,o,u,PE(g),a,c.defile,c.image),Z8(e,u,p,0,y,c.defile,f),A}const I2=8;function qG(e,t,n,o,r,s,i){const a=j,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=md(a.heure),{sx:y,sy:b,mx:M,my:x}=VE(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,k=me(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),L=me(me(f,d,Math.min(1,p*1.7)*(1-r*.7)),ff,c),T=Qt.lueurPortee*m;return{peindre:P=>WE(P,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(P,S)=>{const F=(Math.min(I2-1,Math.floor(Math.max(0,S/n)*I2))+.5)/I2;let B=me(u,f,F);A>0&&Math.hypot(P-y,S-b)<A&&(B=me(B,k,E));const $=Math.hypot(P-M,S-x);return c>.01&&Qt.lueur>0&&$<T&&(B=me(B,ff,.55*Qt.lueur*c*Math.pow(1-$/T,2))),$<16*m&&(B=L),B},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function _G(e,t,n){if(t<1||n<1)return;const o=kG(t,n);if(!o)return;const r=j,s=Z(),{trou:i}=r.etats,a=_v(r.etats),c=a/Tt.paliDedale,u=s?0:IE(r.coupAge),f=Hf(),d=Fl(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=fU(n,r.defile,()=>QE(n),s),M=Cj()?Pj(t,n,()=>qG(o,t,n,u?Fl(r.heure,r.etats,0,f):d,c,i,f),s):null,x=OO(e,t,n,r.origine,qj(M?.pouls??0,s));if(x?.couvre){e.save(),NO(e,x,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-Dt.defi*r.etats.defi),k=uF(w,A),E=M?.peint?Rj(e,t,n,x?.sphere??null)??e.createLinearGradient(0,0,0,n):WE(e,o,t,n,d,{lueurs:k,attenue:w},{ef:c,et:i},f),L=l.gcPhase==="retour"?Es():null;for(let S=0;S<Ao.length;S++){const F=Ao[S];if(L!==null)IG(e,o,S,L,m,g,y,s);else if(!b)ul(e,o,S,r.defile*F.vit,me(m,g,Math.min(1,y*F.prof))),fl(e,F,t,n,m);else if(!b.parti[S]){const $=me(m,g,Math.min(1,y*F.prof)),{dec:I,opacite:R}=b,O=X4();ul(e,o,S,I[S],$,0,R[S],null,O),O?$G(e,o,F,m,R[S],O):fl(e,F,t,n,m,R[S])}const B=me(m,g,Math.min(1,y*(F.prof+.25)));for(const $ of r.vols)$.plan===S&&SG(e,$,n,B);r.fete&&r.fete.plan===S&&PG(e,r.fete,me(m,g,Math.min(1,y*(F.prof+.25)*gn.encre))),S===0?(Sg(e,t,n,k,A,.35),Z8(e,k,A,1,m,r.defile,w)):S===1&&Sg(e,t,n,k,A,.12)}const T=y/(1-a)*vn.encre;if(oO(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:Ao.map(S=>Et(me(m,g,Math.min(1,T*S.prof)))),image:r.image}),!s){const S=me(me(m,g,Math.min(1,y*1.8)),p1,.5*fF(k)),F=b?X4():null;F?Hk()<1&&FG(e,o,S,F):zE(e,t,n,S);const B=me(m,g,Math.min(1,y/(1-a)*1.8));rO(e,r.couloirs,r.origine.x,r.origine.y,$=>Et(B,$))}const P=GE(e);if(P&&(e.fillStyle=P,e.fillRect(0,0,t,n)),x){Oj(e,s),_j(e,x.sphere,s);const S=uv(l,s);sU(e,t,n,x.sphere,S),jO(e,x,t,n,Et(g)),iU(e,t,n,x.sphere,S)}if(gj(e,t,n,s),i>.01){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}if(u*rs.bords>.005){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(150,30,20,0)"),S.addColorStop(1,`rgba(150,30,20,${(.18*u*rs.bords).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}L!==null&&x&&JO(e,t,n,L,p,m,ff,s,S=>QO(S,x,t,n)),e.restore()}const ff=Mt(nt),Be={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function uu(){return SR(l.smokeTimer,l.agite,l.penche)}function OG(e){const t=Math.abs(e),{min:n}=Be.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function UG(e){const[t,n]=$R(e);return[t+Be.recul,n*(1-Be.recul/4)]}function NG(e){const t=uu(),[n,o]=e==="queue"?UG(t.queue):IR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function sw(e,t,n,o,r){const[s,i]=NG(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function QG(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),sw("queue",o.queue,Be.vie,Be.eventail,n);const r=OG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Be.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Be.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);sw(r.de,o.filPointe,i,a,n)}function $l(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function jv(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function HE(e){const t=Be.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function YE(e){return 1-jv(($l(e)-HE(e))/Be.bascule.fondu)}function XE(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function jG(e){return jv(XE(e))}function GG(){const e=Be.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=HE(n);if($l(n)<o)continue;n.defait=!0;const r=n.large??Be.eventail,s=e.chance*(r/Be.eventail)*(n.dePointe?Be.pointe.bouffees:1);if(Math.random()>=s)continue;const i=Gv(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Be.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Be.eventail)*Math.max(e.col,KE(n))-i),a:Hp*(n.life/n.maxLife)*e.densite,fondu:Be.bascule.fondu*n.maxLife,avance:($l(n)-o)/Be.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function zG(e){return Math.min(1,(e.debut??Be.bascule.debut)+(e.avance??0)*Be.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function VG(e){return j.pluie.coups.length?OE(e+(j.largeur-l.width)/2):0}function JG(){if(Z())return;const e=Be.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?zG(n):$l(n),e.depart),r=VG(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Be.coup.agite*r)*i*o,n.x-=Be.coup.etire*r*o,n.bulle){const a=jv(XE(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function Gv(e){const t=e.large??Be.eventail,n=e.dePointe?Be.pointe.trait:Be.trait;return(n+(t-n)*Math.pow($l(e),Be.courbe))*KE(e)*(1-Be.bascule.amincit*(1-YE(e)))}function WG(e,t){const n=Be.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function KE(e){const t=Be.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow($l(e),t.depart)*(2*r-1)}function HG(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=Gv(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Bt=St;function ZE(e,t){const n=Bt;Bt=e;const o=t();return Bt=n,o}function dr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=Sx(e),s=Px(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Bt;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Bt=h/n;const p=t();return l.birdX=f,l.birdY=d,Bt=h,p}function eS(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return u1(l.birdX,l.birdY,Bt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return u1(l.birdX,l.birdY,Bt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Bt+n)*(Bt+n)}function tS(){const{birdX:e,birdY:t}=l,n=Bt*.7;return[[e,t],[e-Bt,t],[e+Bt,t],[e,t-Bt],[e,t+Bt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function zv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??be,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of tS())if(Cg(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||Cg(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function YG(e){const t=$8(e);for(const[n,o]of tS())if(Cg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function Vv(e){return Jf(e,l.height).some(([t,n,o,r])=>u1(l.birdX,l.birdY,Bt,t,n,o-t,r-n))}function iw(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Bt+t)*(Bt+t)}function XG(e,t){return u1(l.birdX,l.birdY,Bt,e.x-t,(e.y??0)-t,t*2,t*2)}function nS(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??be;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Ie()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+Ie()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function KG(){Oi("ramassable");const e=l.width+22;l.relic={x:e,y:nS(e,13),s:13,bob:0,rot:0}}function ZG(){Oi("ramassable");const e=l.width+22;l.braise={x:e,y:nS(e,11),s:11,bob:0,rot:0}}const Sy={taille:15,pousse:2.4};function ez(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Sy.taille}function tz(e){if(!dr(e,()=>eS(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=St+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||ms(e),e.vx0=r*Sy.pousse,e.vy0=s*Sy.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function nz(){if(l.svPhase==="none"){Lx(l)||(l.svTimer--,l.svTimer<=0&&oz());return}l.svT++,l.svPhase==="salve"&&l.svT>=yn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=yn.repit&&(l.svPhase="none",l.svT=0,zf(l,"sv"))}function oz(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,Za(),nm()}function rz(){return l.svPhase==="repit"}function sz(e){return Math.max(yn.intervalleMin,Math.round(e/yn.cadence))}function iz(){return Math.max(yn.mecheMin,hC(Zn(yn.pres,yn.loin)))}function az(e){const t=e<yn.carrees,n=t?e/yn.carrees:(e-yn.carrees)/(1-yn.carrees),o=n<yn.gigognes?"gigogne":n<yn.gigognes+yn.muettes?"muette":"simple";return{carree:t,variante:o}}function cz(e,t,n,o,r=yn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function lz(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const aw={meche:iz,hauteur:(e,t)=>cz(e,lz(),t,l.height-t)};function uz(){Oi("decor");const{carree:e,variante:t}=az(Ie());e?bh(t,aw):yh(t,aw)}function fz(){l.bouOn=!1,l.bouT=0,l.bouPh=0,YR()}function dz(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=K.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function oS(){Hx()&&dz()}function Py(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function hz(e){return ZE(K.r,()=>dr(e,()=>e.t==="gate"?zv(e):Vv(e)))}function rS(e){const t=e.w??be,n=z(l.birdX,e.x,e.x+t),o=e.t==="couloir"?Jf(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=z(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function Jv(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:aB})}function pz(e){const[t,n]=rS(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},Dx(Math.atan2(n-l.birdY,t-l.birdX),.75),G0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function mz(e,t){const n=e.w??be,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(HC(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function sS(e,t){const[n,o]=rS(e),r=t.length;e.t==="couloir"?zg(e,t):mz(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(K.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),z3(a.x,a.y??0),z3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;G0(n,o,s,0,1),Dx(Math.atan2(o-l.birdY,n-l.birdX),1),Rx(n,o,K.trophMur),Jv(K.ptsMur,n,o)}function gz(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||ms(e),e.tnTouche=1,e.vx0=t*K.push,e.vy0=n*K.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*K.r,s=l.birdY+n*K.r,i=!e.bouCompte&&e.bouLife===void 0;Dx(Math.atan2(n,t),i?.6:.25),G0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Rx(r,s,K.trophObjet),Jv(K.ptsObjet,r,s))}function yz(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||ps(t)||Dr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&hz(t)&&pz(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=K.r+Py(t);r>=s||gz(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function bz(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function xz(){const e=JR().length,t=Math.min(K.popRMax,K.popR0+K.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||ps(o)||Dr(o)||!bz(o))continue;if(o.t==="couloir"||o.t==="gate"){ZE(t,()=>dr(o,()=>o.t==="gate"?zv(o):Vv(o)))&&sS(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Py(o))continue;if(i<t*K.popDetruit){o.dead=!0,G0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Rx(o.x,o.y??0,K.trophObjet),Jv(K.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||ms(o),o.tnTouche=1;const a=1-i/(t+Py(o));o.vx0=r/i*K.push*(.8+.9*a),o.vy0=s/i*K.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,K.popRepit),Fx(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;G0(l.birdX+Math.cos(r)*K.r,l.birdY+Math.sin(r)*K.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/K.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function vz(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,Fx(.4)):(l.bouPh+=K.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/K.dur),yz(),l.bouT<=0&&(l.bouOn=!1,xz())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=K.fisDur&&sS(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));HR()}function Mz(){l.slowWave=Nt.dur,l.slowGraine=Math.random()}function Il(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function _1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Nt,a=l.height,c=Il(e/i)*Il((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function iS(e){const{veines:t,veineL:n}=Nt,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function aS(){return Nt.dur-l.slowWave}const wz=new Set(["mote","dislo","bcercle","betoile","batt"]);function cS(e,t,n,o){return Il((l.width-e)/n)*Il(t/o)}function Az(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||wz.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Cs(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??be),a=cS(o.x,i,Nt.ecluseAmont,Nt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??be,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=cw(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=ba(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:cw(r,i,c)})}return{ecluses:t,cailloux:n}}function cw(e,t,n){const o=n+Nt.caillouPad;return cS(e,t,o*Nt.caillouAmont,o*Nt.caillouAval)}function Ty(e,t,n,o,r){return e<t?Il(1-(t-e)/o):e>n?Il(1-(e-n)/r):1}function Dy(e,t,n){const o=Nt;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*Ty(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*Ty(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Wv(t,r,n)}}function Cz(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Nt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Wv(e,t,n){const o=Nt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Ty(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function lS(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Nt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function kz(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Nt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function Lz(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Nt,r=kz(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=aS();let p=f;for(let b=0;b<3;b++)p=f-_1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+_1(p,u,h),y=Dy(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:lS(iS(p),m,h)*Wv(u,f+y.y-g,e)})}}function Ez(e,t){const{caillouPousse:n,caillouPousseR:o}=Nt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function Sz(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=Nt,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=aS();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=iS(g.ligne),b=Dy(g.ligne+_1(g.ligne,g.hx,m),g.hx,t),M=Cz(h*(u+(f-u)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const k=A>l.width;k&&(A-=l.width,w-=l.width);const L=Dy(g.ligne+_1(g.ligne,A,m),A,t).y-g.hy,T=k?L:Math.max(-2,Math.min(Nt.glisse,L));g.y+=T,g.x=w,g.hx=A,g.hy+=T,g.lum=lS(y,g.ph,m)/M.tasse;const P=g.x-l.birdX,S=g.y-l.birdY,F=P*P+S*S;if(e&&F<d&&F>.01){const B=Math.sqrt(F),$=(1-B/r)*s;g.vx+=P/B*$,g.vy+=S/B*$}e&&Ez(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=Wv(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function Pz(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=Az();e&&(Lz(t),l.slowWave--),Sz(e,t)}const uS=Math.PI/180;function Go(e,t=0,n=1){return e<t?t:e>n?n:e}function lw(e){const t=Go(e);return t*t*(3-2*t)}function Mm(e=Ye.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Ht(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return Go(1-(o-n)/Math.max(1,r-n))*t.fade}function Tz(e){return Ye.loin*Math.pow(Ye.pres/Ye.loin,Go(e))}function fS(){if(l.apercu)return 0;if(l.tnPhase==="warn")return Ye.pressent*Math.min(1,l.tnWarn/dh);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(Ye.pressent+(1-Ye.pressent)*Mm())}function dS(e=!1){return e?fS():l.peur.effroi}function Dz(e,t,n=!1){const o=dS(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Ht()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return hS(e,t,a/u,c/u,o)}function hS(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const b0=["Non","!"],O1=.3,pS=5,mS=3.5,gS=mx,xr=3,uw=56,fw=20;function By(e,t,n,o){return e*(t+n+o*O1)+Math.max(0,e-1)*2*o*O1}function Bz(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*O1,i:1}),s+=t+n+3*o*O1;return r}function yS(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function dw(e){if(Math.cos(e)<-.9)return!1;const t=gS+yS(e,uw,fw)+Ye.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=xr+uw/2,s=xr+fw/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function Rz(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Ye.eventail*uS;let c=a;if(!dw(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&dw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function Fz(e=Math.random){const{peur:t}=l;t.effroi+=(fS()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Mm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/Tz(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Ye.maxi&&Rz(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Ye.duree)}}function $z(e,t,n,o){const r=Go(e.age/Ye.duree),s=1+Ye.grossit*e.p,i=Ye.corps*s,a=t*s+2*pS,c=i+2*mS,u=1-Math.pow(1-r,3),f=lw(e.age/5),d=gS+yS(e.a,a,c)*f+Ye.elan*e.loin*u;return{x:Go(e.x+Math.cos(e.a)*d,xr+a/2,n-xr-a/2),y:Go(e.y+Math.sin(e.a)*d,xr+c/2,o-xr-c/2),l:a,h:c,corps:i,echelle:f*(1+Ye.rebond*Math.sin(Math.PI*Go(e.age/11))),rot:e.penche*Ye.penche*uS*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-lw((r-.6)/.4))}}function Iz(e){return e<=0?0:e<.34?1:e<.67?2:3}function bS(e,t,n,o){const r=Ye.corps+2*mS,s=t-18-r<xr,i=e+12+n>o-xr;return{x:Go(i?e-12-n/2:e+12+n/2,xr+n/2,o-xr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const qz=pS;function _z(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=Go(r-c-5,0,7);if(u<1.5)return null;const f=a?Go(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:Go(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function df(e,t=0,n=1){return e<t?t:e>n?n:e}function q2(e){const t=df(e);return t*t*(3-2*t)}function Oz(){return l.injecting||l.dlLock?0:Mm(_t.portee)}function Uz(e){return _t.videLoin*Math.pow(_t.videPres/_t.videLoin,df(e))}function Nz(e){return _t.cadLoin*Math.pow(_t.cadPres/_t.cadLoin,df(e))}function Qz(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Ht()*1.5,r-mx),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function jz(){return Math.floor(_t.plafond*l.avale.entree)}function Gz(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=Oz();o>0&&n.entree===0&&(n.entree=l.souffle);const r=jz(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/Uz(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=_t.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/Nz(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<_t.maxi&&(n.charge=Math.max(0,n.charge-1),Qz(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<_t.chute)}function zz(e){const t=df(e.age/_t.chute),n=Ht()*cn.dessin*.7,o=_t.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+_t.tours*2*Math.PI*Math.pow(r,1.2),a=q2(e.age/5)*(1+.3*Math.sin(Math.PI*df(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=mx+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:_t.corps*(1+_t.grossit*e.q),echelle:a*(1-.85*q2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-q2((t-.82)/.18)}}function xS(e){return`−${e}`}function Vz(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-_t.corps,o),texte:xS(t.perdu)}}function Hv(e,t=0,n=1){return e<t?t:e>n?n:e}function vS(){return Ht()*cn.dessin*1.3}function Jz(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=vS()+Vn.plein,o=Math.max(n+1,Vn.portee*Ht());return Math.pow(Hv(1-(t-n)/(o-n)),Vn.monte)*e.fade}function Wz(e){const t=l.happe;t.age++;const n=Jz(),o=n>t.e,r=o?Vn.tension:Vn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Vn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=Hv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const Hz=-3;function Yz(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-Hz,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),Vn.partie)*Math.min(1,y/8);let M=o*Vn.longueur*b;if(M>0){const w=Math.max(0,r-s-Vn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*u)*Vn.pince*f*b*(.4+.6*Hv(M/10));return A-=Vn.courbe*M*M/28,a||(A+=Vn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+u*A]}}function Xz(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return Yz({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:vS(),age:o.age,reduit:t})}const Kz=9;function Zz(){l.serieAge=0,YI()}function eV(){l.smoke.push({x:l.birdX-Kz,y:l.birdY,vx:-1.6,vy:0,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,porte:!0})}function tV(){const e=l.serieAge;e<0||(e%a2.ecart===0&&eV(),l.serieAge=e+1>(a2.bouffees-1)*a2.ecart?-1:e+1)}function nV(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function oV(e){const t=(e%sn.cadence+sn.cadence)%sn.cadence/sn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function rV(e){return 1+sn.ampleur*oV(e)}const hw=8;function sV(e){const t=[];for(const n of[0,sn.anneau*sn.second]){const o=(e-n)/sn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:hw+(sn.rayon-hw)*r,encre:sn.encre*(1-nV(o)),trait:sn.trait*(1-.6*o)})}return t}const iV=Math.ceil(sn.anneau*(1+sn.second));function MS(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const pw=8;function aV(e){const t=e/Yn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:pw+(Yn.rayon-pw)*n,encre:Yn.encre*(1-MS(t)),trait:Yn.trait*(1-.6*t)}}function cV(e){return e<0||e>=Yn.rentre?null:MS(e/Yn.rentre)}function lV(e){return e>=Yn.yeuxApres&&e<Yn.yeuxApres+Yn.yeux}const uV=Math.max(Yn.anneau,iV,Yn.rentre,Yn.yeuxApres+Yn.yeux);function _2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function wS(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=o1;if(e<t){const g=_2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*_2(h),a:f*(h<d?1:1-_2((h-d)/(1-d)))}}function fV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function dV(){if(fV())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Dc=[];function hV(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function AS(){const e=l.coeursPerdus;for(;Dc.length>e.length;)Dc.shift()?.remove();for(;Dc.length<e.length;)Dc.push(hV());e.forEach((t,n)=>{const o=wS(t.age),r=Dc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function pV(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>o1.elan&&(t.glisse+=o1.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>wS(t.age)!==null)}(Dc.length||l.coeursPerdus.length)&&AS()}function Yv(){l.coeursPerdus=[],AS(),UF()}const mV=8;function CS(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>mV,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let k=Math.max(0,Math.floor(m-x));k<=Math.min(t-1,Math.ceil(m+x));k++){const E=w*t+k;(k-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),k=g-Math.floor(A/2);for(let E=Math.max(0,k);E<Math.min(n,k+A);E++)for(let L=Math.max(0,w);L<Math.min(t,w+x);L++){const T=E*t+L;c(T)&&(a[T]=y,b.push(T))}}u.push(b),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const L of h){const T=L%t,P=Math.floor(L/t);m+=T,g+=P,T<y&&(y=T),P<b&&(b=P),T>M&&(M=T),P>x&&(x=P)}const A=h.length||1,w=m/A+.5,k=g/A+.5;let E=0;for(const L of h){const T=Math.hypot(L%t+.5-w,Math.floor(L/t)+.5-k);T>E&&(E=T)}return{pixels:h,cx:w,cy:k,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function gV(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const yV=2;function kS(e,t=1024){const n=yV,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function bV(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Ry(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(bV(e,t,n,o,r)),i.putImageData(a,0,0),s}function LS(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Sh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function xV(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Je.lancer*(1-Math.exp(-r/Je.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=Sh(1-o/Je.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(Sh(o/.14),Sh((1-o)/.45))}}function ES(e){return e*Je.ecart}function vV(e){return ES(Math.max(0,e-1))+Je.effrite+Je.vie[1]}const MV={cote:40,haut:220,bas:20};function O2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const U1=new Set;function wV(){for(const e of U1)e.boucle.stop(),e.cv.remove();U1.clear()}function AV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function SS(e,t,n){if(AV())return!1;const o=DL(e,MV);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let P=0;P<c.length;P++)f.push(u[P]*i+c[P]);const{morceaux:d}=CS(a,i,o.ch,f,{forme:"rond",petite:Je.petite*s,grande:Je.grande*s},Math.random),h=LS(a,i,f,o);if(!h||!d.length)return!1;const p=kS(d),m=Ry(a,i,d,p);if(!m)return!1;const g=[];d.forEach((P,S)=>{const F=P.cx/s,B=P.cy/s,$=gV(P.cy,o.lignes),I=o.lignes[$],R=I?(I.haut+I.bas)/2/s:B,O=(o.gauche+o.droite)/2/s,U=Math.atan2(B-R,F-O)+(Math.random()-.5)*.8,V=Je.eclat[0]+Math.random()*(Je.eclat[1]-Je.eclat[0]),W=Math.max(1.2,2*P.rayon/s),ee=Sh((W-Je.petite)/Math.max(.5,Je.grande-Je.petite));g.push({b:{x:F,y:B,d:W,depart:ES($)+Math.random()*Je.effrite,vie:Je.vie[0]+Math.random()*(Je.vie[1]-Je.vie[0]),ex:Math.cos(U)*V,ey:Math.sin(U)*V,vitesse:Je.montee*(.7+.6*ee)*(.85+.3*Math.random()),balance:Je.balance*(.5+.5*ee)*(.7+.6*Math.random()),rythme:Je.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:P,place:p.places[S]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=P=>P.pixels.length<s*s,b=xn(O2("--muted"),Je.cerne.gris),M=xn(O2("--bad"),Je.cerne.faux),x=O2("--surface"),A=xn(x,Je.reflet),w=xn(x,0),k=vV(o.lignes.length);let E=0;const L=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:P,m:S,place:F,faux:B}of g){const $=xV(P,E);if(!$)continue;const I=P.d*$.s/2;if($.encre>0){r.globalAlpha=$.encre;const V=S.x1-S.x0+1,W=S.y1-S.y0+1,ee=V/s*$.s,te=W/s*$.s;r.drawImage(m,F.x,F.y,V,W,$.x+(S.x0/s-P.x)*$.s,$.y+(S.y0/s-P.y)*$.s,ee,te)}if(y(S)||$.cerne<=0)continue;r.globalAlpha=.9*$.cerne;const R=$.x-.36*I,O=$.y-.4*I,U=r.createRadialGradient(R,O,0,R,O,I*.6);U.addColorStop(0,A),U.addColorStop(.6,A),U.addColorStop(1,w),r.fillStyle=U,r.beginPath(),r.arc($.x,$.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:b,r.lineWidth=.75,r.beginPath(),r.arc($.x,$.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},T={boucle:null,cv:o.cv};return T.boucle=Ni({step(){E+=1e3/ro;for(const P of g)P.parti||E<P.b.depart||(P.parti=!0,h.retirer(P.m));return E<k?!0:(T.boucle.stop(),T.cv.remove(),U1.delete(T),!1)},draw:L}),BL(o,n),L(),U1.add(T),T.boucle.start(),!0}let we=null,PS=null,wm=0,Ks=0,Am=!1,N1=1,Fy=[],Ph=0;const TS=560,DS=320,CV=TS+DS,BS=1e3;function hf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function kV(e,t){qS(),wm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();PS=o,we=document.createElement("div"),we.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=kl(t),s.style.setProperty("--mult-l",`${SV(t)}ch`),we.append(r,s),we.classList.add("descente"),t>1&&we.classList.add("withmult","porte");const i=we;setTimeout(()=>i.classList.remove("descente"),t1.descente+100),document.body.appendChild(we);const a=we.getBoundingClientRect().width;hf(we,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function LV(){return we}function RS(e,t){we&&(we.classList.add("en-paire"),hf(we,e,t))}function EV(e){if(!we)return;const t=e.getBoundingClientRect();t.width>0&&RS(t.left+t.width/2,t.top)}function SV(e){return Math.max(kl(Math.max(1,e)).length,...ek.map(t=>kl(t).length))}function PV(e){if(!we)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();we.offsetWidth,hf(we,n.left+n.width/2,n.top)}function TV(){return PS}function DV(){we?.classList.add("withmult")}function FS(e){if(Am){N1=e;return}const t=we,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=kl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Cm()&&(n.offsetWidth,n.classList.add("saut"))}const $S=840;function Cm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function BV(e){Xv(),we&&(Am=!0,Fy=[setTimeout(()=>Kv(e,!0),t1.descente+t1.lecture)])}function Xv(){for(const e of Fy)clearTimeout(e);Fy=[],Am=!1,N1=1}function RV(e){IS(e),Xv();const t=we,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(Kv(e),!0)}function Kv(e,t=!1){const n=we,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Ph,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(we!==n||r!==Ph)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Am=!1;const f=N1;N1=1,f>1&&FS(f)};if(Cm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(we!==n||r!==Ph)return;const f=Math.min(1,(performance.now()-c)/$S),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function FV(){we?.classList.add("acquis")}function IS(e){wm=Math.max(0,Math.floor(e))}const $V=620;function IV(e){const t=we,n=t?.querySelector("b");if(!t||!n)return;const o=Y6(wm,e),r=parseInt(n.textContent??"",10)||0;if(Ks&&cancelAnimationFrame(Ks),Ks=0,Cm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),mw(n,{nombre:5,retard:80,teinte:"faux"}),mw(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(we!==t)return;const a=Math.min(1,(performance.now()-s)/$V),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Ks=a<1?requestAnimationFrame(i):0};Ks=requestAnimationFrame(i)}function qV(e){const t=we?.querySelector("b");t&&(t.textContent=String(e))}const On={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function mw(e,t={}){if(Cm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??On.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=On.min+Math.pow(Math.random(),1.6)*(On.max-On.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=On.eclatMin+Math.random()*(On.eclatMax-On.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(On.monteeMin+Math.random()*(On.monteeMax-On.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*On.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*On.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+On.etalement+50)}}function _V(){if(!we)return;const e=we;we=null,SS(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},BS)}function qS(){Ks&&cancelAnimationFrame(Ks),Ks=0,Xv(),Ph++,wm=0,we&&(we.remove(),we=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function OV(e){if(!we){e();return}const t=we;we=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,hf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,hf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},DS)},TS)}const lt={setMult:FS,start:kV,toEl:PV,origine:TV,showMult:DV,porterFerveur:BV,valider:RV,fondre:Kv,miser:IS,entamer:IV,acquire:FV,setValue:qV,bloc:LV,placer:RS,suivre:EV,evaporate:_V,kill:qS,home:OV};function _S(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function gw(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const OS=e=>Math.min(5,Math.max(1,e));function US(e){return Nf(Math.round(OS(e.p)))}function NS(e){return e.mode==="ressort"?e.cible:US(e)}function UV(e,t,n){e.v=t,e.cible=Nf(Math.round(OS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function NV(e,t){e.v=0,e.cible=t,e.mode="ressort"}function km(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const yw=4;function QV(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/yw;for(let i=0;i<yw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(km(e,e.cible),!1):!0}function jV(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const GV=1/60;let Ge=_S(),$y=null,x0=!1,pf=!1,Iy=1,Lm=0,qy=[],QS=()=>{},zc=null,U2=0,bw=0,gc=1,qs=[],vr=0;function Zv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const eM=()=>Lm*rt.repere,v0=()=>rt.ecart;function zV(e){re(e),qy=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),qy.push({el:n,u:t})}}function VV(){const e=D("tiLuCorps");e&&!Zv()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(rt.vibre)}catch{}}function jS(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=p0(e)),n&&(n.textContent=kl(W0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${p0(e)}, mise ${kl(W0(e))}`)}function mf(){const e=eM();for(const n of qy){const o=jV(n.u,Ge.p,rt.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/rt.fondu),i=e-o.y*v0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=US(Ge);t!==Iy&&(Iy=t,jS(t),VV(),QS(t))}function Th(){$y??=Ni({step:()=>QV(Ge,GV,rt.raideur,rt.amorti),draw:mf}),$y.start()}function _y(e){if(UV(Ge,e,rt.elan),Zv()){km(Ge,Ge.cible),mf();return}Th()}function JV(e,t){const n=e-t.getBoundingClientRect().top,o=rt.rayon,r=Math.max(-1,Math.min(1,(eM()-n)/(o*v0())));return Nf(Math.round(Math.min(5,Math.max(1,Ge.p+o*Math.asin(r)))))}function WV(e){e.addEventListener("pointerdown",n=>{if(!(!x0||pf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}zc=n.pointerId,Ge.mode="tire",Ge.v=0,gc=Ge.p,U2=bw=n.clientY,qs=[{t:n.timeStamp,y:n.clientY}],Th()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==zc||Ge.mode!=="tire")return;const o=n.clientY-U2;for(U2=n.clientY,gc+=o*rt.sensibilite/v0(),Ge.p=gw(gc,rt.elastique),qs.push({t:n.timeStamp,y:n.clientY});qs.length>2&&n.timeStamp-(qs[0]?.t??0)>100;)qs.shift()});const t=n=>{if(n.pointerId!==zc||(zc=null,Ge.mode!=="tire"))return;if(Math.abs(n.clientY-bw)<4){NV(Ge,JV(n.clientY,e)),Zv()?(km(Ge,Ge.cible),mf()):Th();return}const o=qs[0],r=qs[qs.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),_y(s*rt.sensibilite/v0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{x0&&(Lm=e.clientHeight,GS(),mf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!x0||pf)return;Ge.mode!=="tire"&&(gc=Ge.p),Ge.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;gc-=o*rt.molette/v0(),Ge.p=gw(gc,rt.elastique),Th(),vr&&clearTimeout(vr),vr=setTimeout(()=>{vr=0,_y(0)},130)},{passive:!1})}let xw=!1;function GS(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${rt.largeur}px`),t("--repere",`${eM()}px`),t("--lu-echelle",String(rt.badge)),t("--cran-echelle",String(rt.cranEchelle)),t("--cran-ms",`${rt.cranMs}ms`),t("--jouer-d",`${rt.bouton}px`),t("--jouer-y",`${Lm*rt.boutonHaut}px`),t("--jouer-bord",`${rt.boutonBord}px`)}function HV(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(xw||(xw=!0,WV(t)),QS=e,Lm=t.clientHeight,GS(),zV(n),Ge=_S(1),Iy=1,pf=!1,x0=!0,jS(1),mf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function YV(){vr&&(clearTimeout(vr),vr=0),Ge.mode==="tire"&&_y(0),pf=!0,zc=null;const e=NS(Ge);return D("tiRoulette")?.classList.add("valide"),e}function XV(){return NS(Ge)}function KV(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function zS(){x0=!1,pf=!1,zc=null,vr&&clearTimeout(vr),vr=0,$y?.stop(),km(Ge,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=Kn.vitrail,qe=pB,Fi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),$o=(e,[t,n])=>Fi((e-t)/(n-t)),Yo=e=>{const t=Fi(e);return t*t*(3-2*t)},Q1=e=>{const t=Fi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Oy=e=>1-(1-Fi(e))**3;function N2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function ZV(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Fi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const da=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function eJ(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const vw=(1+Math.sqrt(5))/2,tJ=(()=>{const e=[];for(const t of[-1,1])for(const n of[-vw,vw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),xi=e=>tJ[e],tM=(()=>{const e=(r,s)=>{const i=xi(r),a=xi(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function VS(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Bc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Oo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Yr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],j1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],JS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],M0=e=>Yr(e,1/(Math.hypot(...e)||1));function Mw(e,t,n,o){const r=Bc(e,t),s=Math.cos(o),i=Math.sin(o);return Oo(t,Oo(Oo(Yr(r,s),Yr(JS(n,r),i)),Yr(n,j1(n,r)*(1-s))))}function Uy(e,t){const[n,o,r]=tM[e],s=[xi(n),xi(o),xi(r)].map(c=>VS(c,t.a)),i=M0(Oo(Oo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function nJ(e,t,n,o,r,s){const i=qe.petale,[a,c,u]=tM[e],[f,d,h]=[xi(a),xi(c),xi(u)].map(U=>VS(U,t.a)),p=(U,V)=>{const W=Yr(Oo(U,V),.5);return Yr(W,1+(1/Math.hypot(...W)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=U=>[t.cx+U[0]*t.r*t.sx,t.cy+U[1]*t.r*t.sy],M=(U,V,W)=>{const ee=M0(JS(Bc(V,U),Bc(W,U)));return j1(ee,Oo(Oo(U,V),W))<0?Yr(ee,-1):ee},x=Math.floor(da(e+.5)*3)%3,[A,w,k]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=M0(Bc(w,A)),L=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*da(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*da(e+.8)));let T=i.angle*o+L;Math.hypot(...Mw(k,A,E,.1))<Math.hypot(...k)&&(T=-T);const P=U=>{const V=Bc(U,A),W=Bc(V,Yr(E,j1(V,E)));return Mw(Oo(U,Yr(W,i.pointe*s+i.effile*o)),A,E,T)},[S,F,B,$,I,R]=[f,d,h,m,g,y].map(P),O=(U,V,W)=>({pts:[b(U),b(V),b(W)],n:M(U,V,W)});return{faces:[O(S,$,R),O($,F,I),O(R,I,B),O($,I,R)],bord:[S,$,F,I,B,R].map(b),bord0:[f,m,d,g,h,y].map(b),n:M0(Oo(Oo(f,d),h))}}function WS(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function ww(e){return 1-(1-Yo($o(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function fu(e,t){const n=ww(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*Q1($o(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*ww(r)}}function Aw(e,t){if(t<0||t>=fe.casse)return null;const n=fu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function Cw(e,t){const n=fu(e,t);return[n.cx,n.cy]}const Em=e=>e-fe.pose[0];function Ny(e){const t=Em(e);if(t<=0)return 0;const n=e-(fe.casse-2*qe.souffle.periode);return Yo(t/qe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/qe.souffle.periode))}function oJ(e,t){const n=Em(t),o=n<=0?0:Yo(n/qe.murmure.entree);let r=0,s=0,i=0;for(const a of qe.murmure.vagues){const c=a.tour*n+a.ph,u=M0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=j1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=qe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function rJ(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function sJ(e,t){const n=n1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function iJ(e,t){const n=fe.escortes,[o,r]=e.p0,s=sJ(n,t),i={...fu(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const u=Uy(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return tM.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*u/(n-1),col:s[u]}))}function HS(e,t,n,o){const r=Em(o),s=Yo((o-t.arrivee)/12),i=.42+.58*Q1($o(o,fe.ferme)),a=Oy((o-t.arrivee)/qe.nait),c=(qe.petale.min+(1-qe.petale.min)*Ny(o))*s,u=nJ(t.f,n,s,c,r,s),f=u.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=oJ(u.n,o),m=1+(qe.souffle.ampl*Ny(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*qe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*qe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Yo(r/qe.chaos.entree)*s;u.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*da(A))+6.28*da(A+.3))+.4*Math.sin(r*(.11+.05*da(A+.7))+6.28*da(A+.9)),k=Math.max(0,w-qe.chaos.seuil)/(1-qe.chaos.seuil)*y*qe.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let L=E[0]-f[0],T=E[1]-f[1];(M===3||Math.hypot(L,T)<.5)&&(L=f[0]-n.cx,T=f[1]-n.cy);const P=Math.hypot(L,T)||1,S=L/P*k,F=T/P*k;(x?e.dos:e.devant).push({pts:b.pts.flatMap(B=>{const $=g(B);return[$[0]+S,$[1]+F]}),col:t.col,a:Fi(2*a),dos:x})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function aJ(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=fu(t,n);for(const s of e.escortes)n>=s.arrivee&&HS(o,s,r,n);return o}function cJ(e,t,n){const o=fe.casse-1,r=fu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=HS(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function lJ(e){const t=qe.feuille;e.t++;const n=Yo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=qe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function YS(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function uJ(e,t){const n=qe.rond;e.touche&&(e.x-=e.vent*Yo(e.t/45));const o=YS(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],k=o[(A+1)%r];o.push([(w[0]+k[0])/2,(w[1]+k[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*u+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function fJ(e,t,n,o){const r=Em(n);if(n>=fe.casse||r<=10)return;const s=qe.miette,i=n-(fe.casse-2*qe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%qe.souffle.periode===qe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=fu(t,n),u=1+qe.souffle.ampl*Ny(n),f=e.escortes.filter(d=>n>=d.arrivee&&Uy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Uy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function dJ(e,t,n,o,r){Number.isFinite(o)&&fJ(e,n,o,r),o===fe.casse&&e.escortes.length&&cJ(e,n,r);for(const i of e.feuilles)lJ(i),e.rond&&uJ(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=qe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function hJ(e,t){const n=[];for(const o of e.feuilles){const r=YS(o).flat(),s=ZV(o.teinte,o.col,Yo(o.t/20));n.push({pts:r,col:s,a:Fi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:eJ(o.x,o.y,o.s,o.rot),col:o.col,a:Fi((t.hauteur-6-o.y)/40)});return n}function pJ(e,t,n,o){const r=WS(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=Cw(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*$o(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*$o(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=Q1($o(t,fe.elan));s.th=n.th+N2(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let k=w;if(t>=fe.touche[0]){const E=Oy($o(t+1,fe.touche));k=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*Yo($o(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:k,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=Cw(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[u[0],u[1]+qe.pese/2*f*f],p=b=>r.thTouche+N2(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=u[0],m.cy=u[1]+qe.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),k=Math.exp(-b/14);let E=c+k*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const L=Q1($o(t,fe.raccord));E+=(c-E)*L;const T=a+A*(1-L);m.cx=i[0]+T*Math.sin(E),m.cy=i[1]+T*Math.cos(E);const P=Math.PI/2-E;m.th=P+N2(P,p(f))*.65**b;const S=A*(1-L)/x;m.sx=1+.1*Math.max(0,S)-.05*Math.max(0,-S),m.sy=1-.06*Math.max(0,S)+.04*Math.max(0,-S)}const g={...o.q};if(t<fe.lance[1]){const b=Oy($o(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Yo($o(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Yo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const gf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ct=(e,t,n)=>e+(t-e)*n,mt=e=>{const t=gf(e);return t*t*(3-2*t)},kt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Vc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(mt(e/n),mt((t-e)/n)),kw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,mJ=e=>Math.min(kw((e%197+197)%197),kw((e%431+431)%431-14)),Sm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function XS(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function KS(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function Lw(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Pu=3,Tu=20,G1=3.5,gJ=Kn.debut,yJ=Kn.arrivee,bs=Kn.vitrail.debut,yf=bs+Kn.vitrail.duree,bJ=128,ZS=e=>e>=yf?e-(yf-bJ):e,nM=e=>e>=bs&&e<yf;function Pm(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function _o(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:G1,ext:1,extTours:1,ondule:0,ph:0,...t}}function js(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function bf(e,t){if(nM(t))return pJ(e,t-bs,bf(e,bs-1),bf(e,yf));const n=ZS(t),o=Pm(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=kt(f,0,10);return js(o,s,d,ct(24,i,mt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=_o(s,{tours:2.5,R:2.6-.5*kt(f,0,12)}),o.peur=.3*(1-mt(f/30)),o.reg=Sm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Vc(f,20,6);return js(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-mt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=_o(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=mt(f/14);return js(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=_o(s,{tours:ct(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*mt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=mt((f-9)/5);return o.q={..._o([ct(h[0],s[0],p),ct(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}js(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=_o(s,{tours:1.5,extTours:mt(f/6),R:2.4}),o.peur=ct(.9,.2,mt(f/22)),o.reg=[0,-1],o.oG=1-.95*kt(f,26,33),o.oD=1-.95*kt(f,29,36),o}if(n<266+Pu*Tu){const f=n-266,d=Math.floor(f/Tu),h=f%Tu/Tu,p=d%2?1:-1,m=c-4,g=(m-i)/Pu,y=(G1-1.5)/Pu,b=mt(h/.6),M=m-g*(d+b);js(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=kt(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=_o(s,{tours:1.5+y*(d+b),R:ct(2.4,2.1,(d+b)/Pu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+Pu*Tu);return js(o,s,0,i),o.sx=1+.04*kt(u,0,6)-.05*kt(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*kt(u,1,14),o.q=_o(s),o.reg=[0,0],o}function xJ(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=Lw(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:gJ,v:0,pose:Pm(),fumee:[],rnd:o,vitrail:rJ(),chemin:null,rndVerre:Lw(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Jc(r),r}function vJ(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Kn.suitGeste?e.geste:e.geo.centre}function MJ(e){let t=0;for(const n of e.inclins)t+=n.a*Vc(e.v-n.v0,n.d,10);return t}function e9(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function wJ(e){const t=Pm(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=mJ(n),t.reg=e.regard,e.reduit)return js(t,r,0,o.tige),t.q=_o(r,{tours:G1}),t.rieur=e.content||e.reactions.some(g=>AJ(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=MJ(e),c=o.tige,u=2.1,f=G1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=kt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=mt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-mt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=kt(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*gf(y/2)),c+=2*kt(y,0,8),t.peur=Math.max(t.peur,.75*gf(y/2)*(1-mt((y-4)/18))),u-=.3*kt(y,2,22);const b=Vc(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,ct(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*Vc(M,50,8),t.douteY=2*mt(M/12))}else if(g.type==="penche"&&y<80){const b=Vc(y,76,16);a+=.22*b;const M=kt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=kt(y,34,42)+kt(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Vc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=kt(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(kt(y,34,52)+kt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=mt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=ct(u,1.8,m),f+=.8*m,t.sx=ct(t.sx,.965,m),t.sy=ct(t.sy,1.02,m),t.oG=ct(t.oG,.72,m),t.oD=ct(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<e9(g.type))&&(t.rieur=1),js(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=_o(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function AJ(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function CJ(e){const t=Pm(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=mt(n/8);return t.cx=ct(r.cx,i[0],a),t.cy=ct(r.cy,i[1],a),t.th=ct(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=_o(s)),t.reg=Sm(o[0]-t.cx,o[1]-t.cy),t}if(n<Kn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=mt((n-8)/48),f=XS(i,a,c,o,u),d=KS(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=ct(ct(Math.PI/2,h,mt((n-8)/10)),0,mt((u-.75)/.25));const p=kt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-mt((n-10)/16);return s&&m>0&&(t.q=_o(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Jc(e){if(e.mode==="arrivee"){const t=bf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?CJ(e):wJ(e)}function vi(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Qy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Aa(e,t=.3){return(e.rnd()-.5)*2*t}function Dh(e,t,n,o){vi(e,[t.cx+Aa(e,3),t.cy+12],n+Aa(e),o+Aa(e),{vie:20,r0:2.2,a:.32})}function Ew(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();vi(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function kJ(e,t){if(e.t<bs&&e.t%3===0){const o=Qy(t);vi(e,[o[0],o[1]+Aa(e,1.5)],-.5,0)}if(nM(e.t))return;const n=ZS(e.t);n===150&&vi(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Dh(e,t,0,1.3),(n===328||n===332||n===336)&&vi(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function LJ(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Dh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?Ew(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Dh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Dh(e,t,.2,1),o===76&&Ew(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&vi(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function EJ(e,t){const n=e.retourU;if(n>=9&&n<13&&vi(e,Qy(t),-1.3*Math.cos(t.th)+Aa(e),-1.3*Math.sin(t.th)+Aa(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Qy(t);vi(e,[o[0],o[1]+Aa(e,1.5)],-.6,0)}}function Sw(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-bs:1/0;if(t===0&&!e.vitrail.choisi){const n=bf(e.geo,bs-1),o=bf(e.geo,yf);e.chemin=WS(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=iJ(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||dJ(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function SJ(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<e9(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=vJ(e),o=e.pose,r=n==="joueur"?[0,0]:Sm(n[0]-o.cx,n[1]-o.cy);e.regard=[ct(e.regard[0],r[0],.3),ct(e.regard[1],r[1],.3)]}function PJ(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-bs;if(t<Kn.vitrail.ferme[1])return null;const n=Aw(e.chemin,t);if(!n)return null;const o=Aw(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function TJ(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&Sw(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=yJ?(e.mode="vie",e.regard=[0,0],e.pose=Jc(e)):(e.pose=Jc(e),kJ(e,e.pose)),Sw(e)):e.mode==="vie"?(SJ(e),e.pose=Jc(e),LJ(e,e.pose)):(e.retourU++,e.retourU>=Kn.retour&&(e.mode="fini"),e.pose=Jc(e),e.mode==="retour"&&EJ(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,t9(e)):e.attente--))}function t9(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Jc(e)}function DJ(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function n9(e,t){e.geste=t,e.gesteDepuis=e.v}function BJ(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Kn.retour-1;o<0?t9(e):e.attente=o}function RJ(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=nt,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=nt,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=nt,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function FJ(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=J,Yp(e,t.queue),e.fill(),RJ(e,t),e.restore()}function $J(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=XS(i,u,f,a,x),w=KS(i,u,f,a,Math.min(.999,Math.max(.001,x))),k=Sm(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+k[0]*E,y:A[1]+k[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=gf(1-(c-13)/60,.55,1),y=M=>d[M].helice?ct(1.3,2.4,gf((m-1-M)/10)):ct(3,2.4,M/h)*ct(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],k=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(k.x,k.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),J)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Br().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=J,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),J)}}function IJ(e,t){e.fillStyle=Ke;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function qJ(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=J,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function Q2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Jx(t.col),e.fill(),e.globalAlpha=1}}function _J(e,t){const n=t.pose;IJ(e,t);const o=t.mode==="arrivee"&&nM(t.t)&&t.chemin?aJ(t.vitrail,t.chemin,t.t-bs):null;if(o)for(const r of o.dos)Q2(e,r);if($J(e,n,t.geo.K0[1]),FJ(e,n),qJ(e,n),o)for(const r of o.devant)Q2(e,r,s8.devant);for(const r of hJ(t.vitrail,t.geo))Q2(e,r)}const ai=16,OJ=30,o9=e=>Math.max(ai,Math.min(OJ,Math.floor(e)));let Xt=null,Ct=null,ci=null,jy=null,Gy=[0,0];function UJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function yd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function r9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function NJ(){const e=yd();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function s9(e,t){const n=yd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function i9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?s9(t.left+t.width/2,t.top+t.height/2):null}function z1(e){if(!Xt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=s9(e.clientX,e.clientY);t&&n9(Xt,t)}function a9(){if(!Xt)return;const e=i9(document.activeElement);e&&n9(Xt,e)}function QJ(e){Xt&&DJ(Xt,e.signal,i9(e.cible))}function jJ(e){if(!Ct||!ci)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=o9(e.top),o=Math.round(e.width+2*ai),r=Math.round(e.height+ai+n),s=`${e.left-ai}px`,i=`${e.top-n}px`;Ct.style.left!==s&&(Ct.style.left=s),Ct.style.top!==i&&(Ct.style.top=i),(Ct.width!==Math.round(o*t)||Ct.height!==Math.round(r*t))&&(Ct.width=Math.round(o*t),Ct.height=Math.round(r*t),Ct.style.width=`${o}px`,Ct.style.height=`${r}px`),ci.setTransform(t,0,0,t,t*ai,t*n)}function GJ(){const e=Xt;if(!e)return;const t=yd();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){du();return}if(ci&&Ct){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};jJ(n);const o=o9(n.top);ci.clearRect(-ai,-o,n.width+2*ai,n.height+ai+o),_J(ci,e),Vx(ci)}}function zJ(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=yd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const c9=Ni({step(){Xt&&(Xt.vitrail.rond=Xt.vitrail.feuilles.length?zJ():null,TJ(Xt))},draw:GJ});function VJ(){const e=Xt?PJ(Xt):null;return e?{...e,x:e.x-Gy[0],y:e.y-Gy[1]}:null}function JJ(e,t){du();const[n,o]=r9();Gy=[n,o];const{w:r,h:s}=NJ(),i=iu()?Kn.coinTel:Kn.coin,a=yd()?.r.top??125;Xt=xJ({F:[e+n,t+o],K0:[i,.75],tige:Kn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:UJ()}),l.spectateur=!0,Ct=document.createElement("canvas"),Ct.className="zspectateur",Ct.setAttribute("aria-hidden","true"),document.body.appendChild(Ct),ci=Ct.getContext("2d"),jy=Y.ecouter(QJ),document.addEventListener("pointerdown",z1,{capture:!0,passive:!0}),document.addEventListener("pointermove",z1,{capture:!0,passive:!0}),document.addEventListener("keydown",a9,{capture:!0}),c9.start()}function WJ(e,t,n){if(!Xt)return;if(!(n>0)){du();return}const[o,r]=r9();BJ(Xt,[e+o,t+r],n/1e3*60)}function du(){c9.stop(),jy?.(),jy=null,document.removeEventListener("pointerdown",z1,{capture:!0}),document.removeEventListener("pointermove",z1,{capture:!0}),document.removeEventListener("keydown",a9,{capture:!0}),Ct?.remove(),Ct=null,ci=null,Xt=null,l.spectateur=!1}const rn=hB;function Pw(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const j2=e=>Math.abs(e)<.001?0:e;function G2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=j2(t.bx*rn.amorti),t.by=j2(t.by*rn.amorti),t.bs=j2(t.bs*rn.amorti))}function HJ(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=rn.amorti,n.by*=rn.amorti,n.bs*=rn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function YJ(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*rn.biais*Math.abs(m)*i,f+=h*g*rn.biais*Math.abs(m)*i,[u,f]}function XJ(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<rn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+rn.epaisseur+o.s*.5;if(a>=c+rn.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=YJ(d,h,u,f,a,c),g=Pw(o);g.bx+=p*rn.prise,g.by+=m*rn.prise,g.bs+=z((p*-f+m*u)*rn.prise*rn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(rn.sortieMax,c-a);if(r!==null){const m=Pw(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const xf=e=>{const t=z(e,0,1);return t*t*(3-2*t)},zy=e=>1-(1-z(e,0,1))**3;function KJ(e,t){const n=z(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const l9=2.5*fn.depassement;function ZJ(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(fn.etalement*z(o,0,1))}function eW(e){const t=fn.elan*fn.trajet/(3+l9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function tW(e,t,n){const o=e.arc;if(!o)return;const r=z(t/fn.trajet,0,1),s=KJ(r,l9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*zy(r);const u=o.r0+(e.spin??.08)*fn.trajet*.6*zy(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*xf((r-.6)/.4)}function u9(e){return 1-xf(e/fn.trajet)}function Vy(e){const t=(e+3)/fn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:fn.tache*zy(t),pigment:fn.pigment*.32*(1-xf(t*.9-.1)),eclat:1-xf(t*1.5)}}const f9=e=>e+fn.diffusion;function nW(e,t){const n=fn.diffusion*.35;return xf((e-(t-n))/n)}function oW(e){const t=e/fn.bondPas;return t<=0||t>=1?1:1+fn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Ln=[],ra=null,w0=null;function rW(){const e=new URLSearchParams(location.search).get("defi");return bl.find(t=>t===e)??null}function Jie(e){w0=e}function d9(){Ln=[],ra=null,w0=rW()}function sW(){Oi("sac"),Ln=Jt(bl);const e=Ln[Ln.length-1];if(Ln.length>1&&e===ra){const t=Ie()*(Ln.length-1)|0;Ln[Ln.length-1]=Ln[t],Ln[t]=e}}function iW(){return Ln.length||sW(),w0?(ra=w0,w0=null,Ln=Ln.filter(e=>e!==ra),ra):(ra=Ln.pop(),ra)}const Jy={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let co=null,Dn=null,Gn=null,Nn=null,No=null,en=null;const h9=1.2,p9=1.4;let V1=2.4,Wy=0,m9=0,Hy=!1,g9={x:0,y:0};function aW(){Dn=null}function cW(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Bh(e,t){return`${i8} ${e}px ${t}`}function Yy(e){try{e.letterSpacing=a8}catch{}}function lW(e,t,n,o){try{const r=cW(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,rB));Yy(i),i.font=Bh(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*sB);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=Bh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Yy(i),i.font=Bh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function y9(){return n1[Math.random()*n1.length|0]}function uW(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,g9={x:e.x,y:e.y},l.shards=[])}function fW(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Jf(o,e))t.push([r,a,c,o.w??be]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??be]),t.push([r,s+i/2,s+a,o.w??be])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:y9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function dW(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:z(m,c,n-c),y:z(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??y9()})}}function hW(){if(!co)return;const e=z(l.shards.length,170,460),t=lW(l.injName,co.w,co.h,e);if(!t||!t.points.length){l.shards=[];return}V1=Math.max(1.6,t.step*.68),Dn={cx:co.cx,cy:co.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{Gn=document.createElement("canvas"),Gn.width=Math.round(t.pw*h9*n),Gn.height=Math.round(t.ph*p9*n),Nn=Gn.getContext("2d"),No=document.createElement("canvas"),No.width=Gn.width,No.height=Gn.height,en=No.getContext("2d")}catch{Gn=null,Nn=null,No=null,en=null}dW(l.shards,t.points.length,l.width,l.height,g9);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=co.cx+m[0],p.ty=co.cy+m[1],p.keep=!0,p.cf=p.col??J,p.depart=ZJ(m[0],c,Math.random()),p.pose=p.depart+fn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-co.cy,d.x-co.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}Wy=u.reduce((f,d)=>Math.max(f,d.pose??0),0),Hy=w9(),m9=f9(Wy)+(Hy?0:fn.bondPas)}const z2=new Map;function Tw(e,t){const n=`${e}${t?"+":""}`;if(z2.has(n))return z2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return z2.set(n,o),o}function b9(e,t,n,o){Yy(e),e.font=Bh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=J,e.fillText(t.txt,n,o)}function pW(e){if(Dn){if(l.injPhase==="mot"){mW(e,Dn);return}l.injPhase==="tirage"&&(e.save(),b9(e,Dn,Dn.cx,Dn.cy),e.restore())}}function mW(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=Vy(n-h.pose);if(p.pigment<=.005)continue;const m=Tw(h.cf??J,!1);if(!m)continue;const g=V1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=Tw("#000000",!0);if(!en||!No||!Nn||!Gn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*h9,i=t.ph*p9,a=t.cx-s/2,c=t.cy-i/2,u=f9(Wy);Nn.setTransform(1,0,0,1,0,0),Nn.clearRect(0,0,Gn.width,Gn.height),Nn.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=V1*Vy(n-h.pose).rayon;p<=0||Nn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=nW(n,u);f>0&&(Nn.globalAlpha=f,Nn.fillStyle="#000",Nn.fillRect(0,0,s,i),Nn.globalAlpha=1),en.setTransform(1,0,0,1,0,0),en.globalCompositeOperation="source-over",en.clearRect(0,0,No.width,No.height),en.setTransform(r,0,0,r,0,0);const d=Hy?1:oW(n-u);en.translate(s/2,i/2),en.scale(d,d),b9(en,t,0,0),en.globalCompositeOperation="destination-in",en.setTransform(1,0,0,1,0,0),en.drawImage(Gn,0,0),en.globalCompositeOperation="source-over",e.drawImage(No,a,c,s,i)}function x9(){D("tiScoreSlot")?.classList.remove("on"),zS(),l.tapArm=!1}function gW(){D("tawInject")?.classList.add("on")}function yW(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function bW(){x9();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}co={cx:r,cy:s,w:n,h:o}}let Ca=0,dl=0,vf=!1;const xW=t1.attente;function v9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function vW(e,t,n){return Math.floor(v9(e,t)*W0(n))}function M9(){Ca&&clearTimeout(Ca),dl&&clearTimeout(dl),Ca=0,dl=0}function w9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function A9(){Ca&&clearTimeout(Ca),Ca=0,!(vf||!l.injecting)&&(vf=!0,D("tiScoreSlot")?.classList.add("on"),ec.onStake(Math.floor(l.souffle),Math.max(1,l.mult),W0(XV())))}function MW(e){vf&&lt.setMult(W0(e))}function wW(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(HV(MW),M9(),vf=!1,l.tapArm=!0,Ca=setTimeout(A9,xW))}function Dw(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function AW(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=z((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function Bw(e){const t=VJ();t&&XJ(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?u9(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function CW(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/nB);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=tB&&(l.relic=null,fW(),JJ(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)Dw(n,.994,e,t),G2(n);if(Bw(null),l.injT>=oB){bW();const n=iW();l.chosenKey=n,l.injName=Jy[n].toUpperCase(),hW(),x9(),gW(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){AW(o,n),G2(o);continue}const r=o.depart??0;if(n<r){Dw(o,.95,e,t),G2(o);continue}o.arc||eW(o),tW(o,n-r,V1),HJ(o,u9(n-r)),o.a=Vy(n-(o.pose??0)).eclat}Bw(n),n>=m9&&(l.shards=[],Gn=null,Nn=null,No=null,en=null,co=null,wW())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<r8),l.injPhase!=="tirage"}function kW(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=YV();A9(),l.mise=vW(l.souffle,l.mult,e);const t=lt.valider(l.mise),n=l.chosenKey,o=()=>{if(dl=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){dl=setTimeout(o,400);return}ec.onLaunch(n,e)}},r=w9()?0:rt.lancer+(t?$S:0);return r>0?dl=setTimeout(o,r):o(),!0}function C9(){M9(),zS(),vf=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,co=null,Dn=null,Gn=null,Nn=null,No=null,en=null}function LW(){const e=D("tawCanvas");if(!Dn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Dn.txt,fs:Dn.fs,fam:Dn.fam,weight:i8,track:a8,x:t.left+Dn.cx,y:t.top+Dn.cy}}catch{return null}}const We={active:!1,dx:0,dy:0,cote:0},Mf=Math.PI/180;function k9(e,t){const n=e*Mf,o=t*Mf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function L9(e,t){const n=t*Mf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function E9(e){return{pitch:Math.atan2(e.y,e.z)/Mf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Mf}}function Xy(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Ky(e){const t=(Math.abs(e)-ca.mort)/ca.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),ca.courbe)}function EW(e,t){let n=Ky(Xy(e.roll,t.roll)),o=Ky(Xy(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function S9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function P9(){return(Math.round(S9())%360+360)%360}const ql=new Map;let Rw=null,sa=[],Fw=0;function T9(){ql.clear(),sa=[],We.dx=0,We.dy=0,We.cote=0}function SW(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function Rh(e){D("taw")?.classList.toggle("prise",e)}function PW(e,t,n=performance.now()){if(e===null||t===null)return;const o=P9(),r=E9(L9(k9(e,t),o));o!==Rw&&(Rw=o,sa=[],We.dx=0,We.dy=0,We.cote=0,Rh(!1));let s=ql.get(o);if(!s){if(sa.length||(Fw=n,Rh(!0)),sa.push(r),n-Fw<ca.prise){$w();return}s=SW(sa),ql.set(o,s),sa=[],Rh(!1)}const i=EW(r,s);We.dx+=(i.dx-We.dx)*ca.lissage,We.dy+=(i.dy-We.dy)*ca.lissage,We.cote+=(Ky(Xy(r.roll,s.roll))-We.cote)*ca.lissage,Math.abs(We.dx)<.02&&(We.dx=0),Math.abs(We.dy)<.02&&(We.dy=0),Math.abs(We.cote)<.02&&(We.cote=0),$w()}function $w(){We.active||(We.active=!0,D("taw")?.classList.add("tilt"))}let Iw=!1,qw=!1,Ji=null;const J1=new Set;function _w(){qw||(qw=!0,window.addEventListener("deviceorientation",TW))}function TW(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(J1.size){const n=E9(L9(k9(e.beta,e.gamma),S9()));for(const o of J1)o(n,t)}PW(e.beta,e.gamma,t)}function W1(){if(Ji)return Ji;if(typeof matchMedia!="function"||!matchMedia(Vf).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(_w(),Ji=Promise.resolve(!0),Ji):(Ji=t.call(e).then(n=>(n==="granted"&&_w(),n==="granted")).catch(()=>(Ji=null,!1)),Ji)}function D9(e){return J1.add(e),()=>J1.delete(e)}function DW(e){ql.clear(),ql.set(P9(),{...e}),sa=[],Rh(!1)}function B9(){return ql.size>0}function BW(){if(Iw||(Iw=!0,!matchMedia(Vf).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){W1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||W1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Sn={u:!1,d:!1,l:!1,r:!1},Pn={active:!1,dx:0,dy:0};function RW(){let e=0,t=0,n=0;const o=Sn.l||Sn.r||Sn.u||Sn.d;return Pn.active?(e=Pn.dx,t=Pn.dy,n=e):o||!We.active?(Sn.l&&(e-=1),Sn.r&&(e+=1),Sn.u&&(t-=1),Sn.d&&(t+=1),n=e):(e=We.dx,t=We.dy,n=We.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Tm(){Sn.u=!1,Sn.d=!1,Sn.l=!1,Sn.r=!1,Pn.active=!1,Pn.dx=0,Pn.dy=0}function Ow(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let Uw=!1;function FW(e){Uw||(Uw=!0,cr(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return oS(),t.preventDefault(),!0;const n=Ow(t);return n?(Sn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=Ow(t);n&&(Sn[n]=!1)}),fx(Tm),BW(),IW(),$W(e),qW(e))}function $W(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function IW(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(Pn.dx=0,Pn.dy=0):(Pn.dx=u/d,Pn.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}Pn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,Pn.active=!1,Pn.dx=0,Pn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function qW(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():oS()})}function yc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:eC()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(dV(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,Zf(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:px})),l.lives<=0?(ec.onDeath(),!0):!1)}function _W(){const e=Math.floor(l.souffle);l.souffle=0,Uu(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:px}),l.mult>1&&(l.mult=1,Zf(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,ec.onDeath()}function OW(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*AR(j0())*B8(l.width)*CI(),l.targetGap=z(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function UW(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*Cl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function NW(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*Cl(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<an+s?(a=2*(an+s)-a,r<0&&(r=-r)):a>t-an-s&&(a=2*(t-an-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||ps(u)||Dr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??be;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=z(i,d[0],d[2]),p=z(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,k=a-d[1],E=d[3]-a,L=Math.min(A,w,k,E);L===A?(b=-1,M=0,i=d[0]-s):L===w?(b=1,M=0,i=d[2]+s):L===k?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&mC(e)}const Gs={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function QW(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*Gs.ecart+0,y:l.birdY+t*Gs.ecart+o,vx:e*Gs.elan,vy:t*Gs.elan,life:Gs.vie,maxLife:Gs.vie,r0:2,a:.26,glycine:n})}function Nw(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=RW();R_(e,t,n);const r=!l.apercu&&!l.dlLock&&(!la()||Gg())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=pi*(l.injecting?.45:1)*Math.min(1,n),k=x<0?MR(l.currentSpeed*l.slowMul):1,E=l.birdX,L=l.birdY;l.birdX=z(l.birdX+x*w*k,De,l.width-De),l.birdY=z(l.birdY+A*w,an+De,l.height-an-De),s=(l.birdX-E)/(pi*k),i=(l.birdY-L)/pi}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=PR(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=DR();r&&l.smokeTimer%Gs.tous===0&&s<-.35&&QW(1,0,c),JG(),GG();for(const x of l.smoke)x.vx===void 0?x.x-=Be.derive:(x.x+=x.vx-(x.derive??Gs.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;l.smoke=l.smoke.filter(x=>x.life>0),QG(r,i,c),Pz(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/gx),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!wl("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/fB)),!l.injecting&&!l.dlLock&&!wl("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/dB)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?u0.relique:l.slowActive?u0.ralenti:1;if(l.frein=LR(l.frein,u),l.slowMul=l.frein*l.bouVit,OW(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting){if(BI(),RI(_W))return!1;nz(),KQ(),uj(o)}om(),ik();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const x=z((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(jD-1)*x*l.tn.fade}const d=f*l.bouVit*xR(l.width,l.height)*(l.apercu?KD:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),II();const h=l.progress+vR(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*XD),g=!l.injecting&&!kx(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!B4());g&&!l1(l)&&ZC.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=eB&&(KG(),l.relicTimer=o8)),y&&l.mult<gg&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(ZG(),l.braiseTimer=WD)),l.spawnTimer<=0&&(!l.injecting&&i$()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!rz()&&!la()&&!B4()&&(l.svPhase==="salve"?uz():l$()),l.spawnTimer=l.svPhase==="salve"?sz(m):m));for(const x of l.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)UW(x);else if(x.bouncy)NW(x);else if(x.libre){const A=(x.plaqT??0)>0?l.tnScroll:Cl(x.x);x.x+=((x.vx0??0)-l.currentSpeed*A)*l.slowMul,x.y=(x.y??0)+(x.vy0??0)*l.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*l.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*l.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*l.slowMul)}else{let A=-l.currentSpeed*(x.t==="couloir"?l.tnScroll:Cl(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*l.slowMul,x.y=(x.y??0)+w*l.slowMul}if(KF(),$I(),FI(),vz(),AI()&&KN(),l.obs=l.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<l.width+80),!l.injecting&&!la()){for(const x of l.obs)if(!(x.dead||x.inerte||ps(x)||Dr(x))){if(x.t==="gate"){if(dr(x,()=>zv(x))&&yc())return!1;const A=x.cy??0,w=x.gap??0,k=x.w??be;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+k/2<=l.birdX)if(x.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>A-w/2&&l.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;l.progress+=E,l.souffle+=E,x.flash=16,l.floats.push({x:x.x+k/2,y:A,t:`+${E}`,life:42,col:Da}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:x.x+k/2,y:A-22,t:"+50",life:60,col:Da}),Zz()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(dr(x,()=>YG(x))&&yc())return!1}else if(x.t==="couloir"){if(dr(x,()=>Vv(x))&&yc())return!1;!x.passe&&x.x+(x.w??be)<=l.birdX&&(x.passe=!0,l.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,dr(x,()=>iw(x,7))&&yc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];Lg(x).map((k,E)=>[(A[E]??4)*Math.cos(k),(A[E]??4)*Math.sin(k)]).forEach((k,E)=>{x.nested&&E===1?l.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:c5(x.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,...d1("bomb")}):l.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,dr(x,()=>XG(x,8))&&yc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];Lg(x).map((k,E)=>[(A[E]??8.5)*Math.cos(k),(A[E]??8.5)*Math.sin(k)]).forEach((k,E)=>{if(x.nested&&E===1){l.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:c5(x.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97,...d1("bombsq")});return}l.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),dr(x,()=>iw(x,(x.s??0)*.5))){x.dead=!0;const A=l.lives<(x.rare?Ex:mo);A&&l.lives++,l.apercu||(l.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&HI())}}else if(ez(x))tz(x);else if(dr(x,()=>eS(x))&&yc())return!1}}for(const x of l.floats)x.y-=.6,x.life--;l.floats=l.floats.filter(x=>x.life>0),pV(),OF(),l.cueillette&&++l.cueillette.age>=uV&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!la()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:b}=l;if(b&&!l.injecting){const x=l.currentSpeed*l.slowMul*l.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)l.braise=null;else if(Tv()&&AQ(b,x)||b.noir)CQ(b)&&(l.braise=null);else if($g(b))b.trem=(b.trem??0)+1,b.rot+=Ar.vrille*b.trem/Math.max(1,Ar.tremble),b.trem>=Ar.tremble&&YC();else{const A=l.birdX-b.x,w=l.birdY-b.y,k=St+b.s*.7;A*A+w*w<k*k&&(l.braise=null,l.mult=Math.min(gg,l.mult+1),Zf(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:Ei}))}}else b&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if($g(M))M.trem=(M.trem??0)+1,M.trem>=Ir.tremble&&XC();else{const x=l.birdX-M.x,A=l.birdY-M.y,w=St+M.s*.7;x*x+A*A<w*w&&l.dlPhase==="none"&&!Ls()&&!l1(l)&&ec.onRelicCaptured()}return d$(),nq(),wQ(),tV(),Fz(),Gz(Z()),Wz(Z()),bq(),Zq(),CW()}let Qw=null,ia=null,jw=!1;function Gw(e,t){t!==jw&&(jw=t,e?.classList.toggle("plie",t))}function jW(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==Qw&&(Qw=e,ia=e.getContext("2d")),!ia)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return ia.setTransform(s,0,0,s,0,0),ia.clearRect(0,0,o.width,o.height),ia.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function zs(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function oM(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function zw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function Zy(e,t,n,o){if(o<=n||e.length<2)return[];const r=[zw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(zw(e,t,o)),r}function hr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function GW(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=oM(e);return Zy(e,r,0,r[r.length-1]*t)}function Vw(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function Jw(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:hr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function zW(e,t,n,o,r,s,i){const a=Math.min(o+ze,t.boite.x1+r),c=rd(e),u=[];for(let k=s;k<a;k+=3)u.push(k);for(const k of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])k+r>s&&k+r<a&&u.push(k+r);u.push(a),u.sort((k,E)=>k-E);const f=e.xBouche+r,d=z(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const k of u){const E=k-r;if(k>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...Jw(h,r,d),...Vw(h,r,a).slice(1)),g.push(...Jw(p,r,d),...Vw(p,r,a).slice(1));break}k>f-d||(m.push([k,nd(e,n,E)]),g.push([k,od(e,n,E)]))}const M=e.xPente-c+r,x=k=>k>=cm?k:0,A=x(z(M-s,0,i)),w=x(z(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function VW(e,t,n,o,r,s,i){const a=u=>vk(t,u[0]-r,u[1]),c=t.grille?void 0:u=>h_(t,u[0]-r,u[1]);return t_(JW(zW(e,t,n,o,r,s,i)),cm,!0,void 0,a,c)}function JW(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...hr(i,[0,-1],[1,0],o),...s(t,e.nH),...hr(a,[1,0],[0,1],r),...hr(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...hr(c,[-1,0],[0,-1],o),hr(i,[0,-1],[1,0],o)[0]]}function WW(e,t,n){const o=-ze,r=e+ze,s=-ze,i=t+ze,a=Math.max(0,n-ze),c=[[o,t/2],...hr([o,s],[0,-1],[1,0],a),...hr([r,s],[1,0],[0,1],a),[r,t/2]],u=oM(c),f=u[u.length-1];return c.push(...hr([r,i],[0,1],[-1,0],a),...hr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+ze-a+Math.PI*a/2}}function HW(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=WW(t,n,o),c=oM(s),u=c[c.length-1],f=(1-r)*a,d=[Zy(s,c,f,i-f),Zy(s,c,i+f,u-f)];for(const h of d)zs(e,h)}function YW(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),Gw(t,!1);return}e.style.display="block";const r=jW(e,t);if(!r||!ia)return;Gw(t,!0);const s=ia,{width:i,height:a}=l;s.strokeStyle=J,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=sd(),h=o.ploie,p=Math.max(0,r.rayon-ze);if(c==="arrivee"){const m=Z(),g=Math.min(l.dlXG,n.xBouche+l.dlS);zs(s,VW(n,o,a,i,l.dlS,g,p));const y=m?1:id(n);for(const b of o.murs){const M=Lk(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,zs(s,GW(b.base,m?1:M).map(([x,A])=>[x+l.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of L1(o,d,f))zs(s,m);for(const m of o.murs)zs(s,Oa(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)zs(s,yk(g));const m=oe.sortie;Ww(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...L1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Oa(g.base,g.graine,d,f,h,10),g.graine])];if(u-oe.effondre<XW)for(const[g,y]of m)zs(s,R9(g,y));l.lives>0&&u>=mr.recadre&&Ww(s,i,a,r.rayon,(u-mr.recadre)/(mr.recadreFin-mr.recadre));return}}const XW=120;function Ww(e,t,n,o,r){const s=rr(r/.45),i=rr((r-.4)/.45),a=Math.max(0,o-ze);if(i<=0&&s>0){const c=(t/2+ze-a)*s;for(const u of[-ze,n+ze])zs(e,[[t/2-c,u],[t/2+c,u]])}i>0&&HW(e,t,n,o,i)}function R9(e,t){const n=Math.max(0,l.dlT-oe.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function KW(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){tH(e,t);return}let[o,r]=_a(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=Z()||!m?1:z(id(m)*1.5,0,1)}else n==="porte"?i=rr((l.dlT/oe.porte-.35)/.65):n==="effondre"&&([o,r]=R9([[o,r]],.5)[0]);if(s<=.01)return;const a=va(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?J:nt,p=h===J?nt:J;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=nt,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=J,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const ZW=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function eH(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=Ke,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function tH(e,t){const n=l.dlT,o=oe.sortie,r=Z(),s=Ck(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*rr(n/30):.7;eH(e,s.x,s.y,s.r,s.tourne,f,J,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...nH(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:va(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=z(i.k,0,1),e.fillStyle=J,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=va(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=va(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=Ke;for(const d of ZW){const h=f+2+d.v*(1-(1-z(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=Ke,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function nH(e){const[t,n]=_a(e,e.sortie);return{x:t,y:n}}const oH=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function rH(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=J,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=J,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=Ke;const i=a=>r[a];for(const[a,c,u]of oH){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const eb=mr,tb=oi,Cn=(e,t)=>e[t];function sH(e,t){return mi.large*(1-t*(1-z((1-e)/.2,.35,1)))}const Kd=new Float32Array(Fo),Zd=new Float32Array(Fo);function iH(e,t,n){const o=t.t;if(o>=tb.retraitFin)return;const r=Cn(t.qx,0),s=Cn(t.qy,0),i=Cn(t.qx,Fo-1),a=Cn(t.qy,Fo-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<eb.accroche?1:yt((o-tb.lache)/8);for(let p=0;p<Fo;p++){const m=p/(Fo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Kd[p]=Cn(t.qx,p)+u*g,Zd[p]=Cn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Fo-1,p+1),b=Cn(Kd,y)-Cn(Kd,g),M=Cn(Zd,y)-Cn(Zd,g),x=Math.hypot(b,M)||1,A=m*sH(p/(Fo-1),d)/2;return[Cn(Kd,p)-M/x*A,Cn(Zd,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Fo;p++)e.lineTo(...h(p,1));for(let p=Fo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function aH(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function F9(e,t,n,o){if(t.t<eb.accroche||t.t>=tb.mue+eb.efface)return;e.save(),e.globalAlpha*=1-LF(t.t);const r=Cn(t.qx,0)-t.vuX,s=Cn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])aH(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,mi.large,o);e.restore()}function cH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,iH(e,t,n),F9(e,t,!1,n),e.restore())}function lH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,F9(e,t,!0,n),e.restore())}function uH(e,t,n,o){const r=document.createElement("canvas"),s=r.getContext("2d",{willReadFrequently:!0});if(!s)return[];s.font=t;const i=Math.ceil(s.measureText(e).width);r.width=i+4,r.height=Math.ceil(n*1.4+4),s.font=t,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(e,r.width/2,r.height/2);const a=s.getImageData(0,0,r.width,r.height).data,c=[];for(let u=o/2;u<r.height;u+=o)for(let f=o/2;f<r.width;f+=o)a[(Math.floor(u)*r.width+Math.floor(f))*4+3]>60&&c.push([f-r.width/2,u-r.height/2]);return c}const eh=new Map;function fH(e){const t=`${e.police}|${e.texte}`;let n=eh.get(t);return n||(n=cL(uH(e.texte,e.police,e.corps,Math.max(2,e.corps*As.pas))),eh.size>8&&eh.clear(),eh.set(t,n)),n}const Hw=(e,t)=>(e%t+t)%t,bc=8;function $9(e,t,n,o,r={dx:0,dy:0},s=!1){if(n<0)return;const i=As,a=fH(t);if(!a.length)return;const c=Array.from({length:bc},()=>new Path2D),u=Array.from({length:bc},()=>new Path2D);for(const d of a){const{part:h,eclat:p,alpha:m}=vU(d,n,!1,s);if(m<=.01)continue;const g=t.x+d.tx,y=t.y+d.ty,b=o.x+d.u*o.w,M=o.y+d.v*o.h,x=g+(b-g)*h+Math.sin(h*Math.PI)*(d.v-.5)*40,A=y+(M-y)*h,w=h>0?o.x+Hw(x+r.dx*h-o.x,o.w):x,k=h>0?o.y+Hw(A+r.dy*h-o.y,o.h):A,E=.85+.15*Math.sin(n*5+d.phase),L=i.etoile.r*(.6+.8*d.taille)*h+i.eclat.r*p,T=(i.etoile.force*h+E*p)*m,P=Math.min(bc-1,Math.floor(T*bc));if(!(P<=0)&&(u[P].moveTo(w+L,k),u[P].arc(w,k,L,0,Math.PI*2),p>.05)){const S=i.eclat.halo*p;c[P].moveTo(w+S,k),c[P].arc(w,k,S,0,Math.PI*2)}}const f=Ue.etoiles[0];for(let d=1;d<bc;d++){const h=(d+.5)/bc;e.fillStyle=`rgba(${f},${(h*i.eclat.force).toFixed(3)})`,e.fill(c[d]),e.fillStyle=`rgba(${f},${h.toFixed(3)})`,e.fill(u[d])}}let Vu=null,Ju=null;function dH(e,t,n){const o=ov(e,t);return{x:(Z()?0:-n*_*q.derive)+o.x,y:o.y}}function hH(e,t,n,o,r){if(Z())return;const s=fv(),i=t.age*_,a=Math.round(s.lu/_),c=dH(t,n,t.age);(t.age<a||Ju?.tube!==t)&&(Ju={tube:t,...c}),!(i<s.lu)&&(Vu?.tube!==t&&(Vu={tube:t,texte:r()}),Vu.texte&&$9(e,Vu.texte,i-s.lu,o,{dx:c.x-Ju.x,dy:c.y-Ju.y}))}function pH(){Vu=null,Ju=null}let Fh=null;function mH(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=dv({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),u=t*fs.interligne;o.width=c+4,o.height=Math.ceil(u*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+u*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*fs.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/u))));return{etoiles:cL(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+u*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function gH(e,t){const n=Math.round(t.h*fs.corps),o=`${e}|${n}`;return Fh?.cle!==o&&(Fh={cle:o,texte:mH(e,n)}),Fh.texte}let H1=[],Un=null;function yH(){return H1}const Yw=(e,t)=>(e%t+t)%t,Du=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},xc=8;function bH(e,t,n,o,r,s){if(H1=[],!n){Un=null;return}const i=As,a=fs,c=Z(),u=o*_,f=n.repondu>=0?n.repondu*_:1/0,d=ov(t,r),h={x:(c?0:-t.age*_*q.derive)+d.x,y:d.y};u<f||!Un?Un={tube:t,x:h.x,y:h.y,dx:0,dy:0}:Un.tube!==t?Object.assign(Un,{tube:t,x:h.x,y:h.y}):(Un.dx+=h.x-Un.x,Un.dy+=h.y-Un.y,Un.x=h.x,Un.y=h.y);const{dx:p,dy:m}=Un,g=gH(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=dv(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=nc(r),k=M.map((S,F)=>RU(n,F,o,c)),E=Array.from({length:xc},()=>new Path2D),L=Array.from({length:xc},()=>new Path2D);g.etoiles.forEach((S,F)=>{const B=k[g.ligne[F]];if(B<=0)return;const $=c?B:Du((B-S.allume*.75)/.25);let I=0;if(u>=f){const se=i.disperse*(1-i.ecart);I=c?1:Du((u-f-S.depart*i.disperse*i.ecart)/se)}if($<=.01)return;const R=1-I,O=E2(x+S.tx,A+S.ty,x,y,w.cx,w.cy,a.fuite),U=s.x+S.u*s.w,V=s.y+S.v*s.h,W=O.x+(U-O.x)*I+Math.sin(I*Math.PI)*(S.v-.5)*40,ee=O.y+(V-O.y)*I,te=I>0?s.x+Yw(W+p*I-s.x,s.w):W,ke=I>0?s.y+Yw(ee+m*I-s.y,s.h):ee,N=.85+.15*Math.sin(u*5+S.phase),Q=i.etoile.r*(.6+.8*S.taille)*I+i.eclat.r*O.s*R,H=(i.etoile.force*I+N*R)*$,X=Math.min(xc-1,Math.floor(H*xc));if(!(X<=0)&&(L[X].moveTo(te+Q,ke),L[X].arc(te,ke,Q,0,Math.PI*2),R>.05)){const se=i.eclat.halo*O.s*R;E[X].moveTo(te+se,ke),E[X].arc(te,ke,se,0,Math.PI*2)}});const T=vH(n),P=T&&u>=f?MH(Ue.etoiles[0],x4(T,n.precedent),Du((u-f)/a.teinte)):Ue.etoiles[0];for(let S=1;S<xc;S++){const F=(S+.5)/xc;e.fillStyle=`rgba(${P},${(F*i.eclat.force).toFixed(3)})`,e.fill(E[S]),e.fillStyle=`rgba(${P},${F.toFixed(3)})`,e.fill(L[S])}u>=f+i.disperse||M.forEach((S,F)=>{if(!S.reponse)return;const B=k[F];if(B<=0)return;const $=g.lignes[F],I=E2(x+$.g-a.ecart*b,A+$.y,x,y,w.cx,w.cy,a.fuite),R=E2(x+$.d,A+$.y,x,y,w.cx,w.cy,a.fuite),O=S.reponse===T;let U=B,V=1;if(u>=f){const se=(u-f)/i.disperse;O?(V=1+1.2*Math.sin(Math.min(1,se*2)*Math.PI*.5),U*=1-Du((se-.4)/.6)):U*=1-Du(se*3)}const W=c?1:1+.12*Math.sin(u*Math.PI*2*a.etoile.bat+F),ee=Math.max(2.5,a.etoile.r*b*I.s)*W*V,te=Math.max(8,a.etoile.halo*b*I.s)*W*V,ke=x4(S.reponse,n.precedent);U>.01&&xH(e,I.x,I.y,ee,te,ke,U);const N=b*a.interligne*Math.min(I.s,R.s),Q=a.cible,H=Math.min(I.x-te,R.x)-Q,X=Math.max(R.x,I.x+te)+Q;H1.push({reponse:S.reponse,texte:S.texte,x:I.x,y:I.y,r:ee,boite:{x:H,y:(I.y+R.y)/2-N/2,w:X-H,h:N},ouverte:B>=1&&!n.mode})})}function xH(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=fs.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const u=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-u,n),e.lineTo(t+u,n),e.moveTo(t,n-u),e.lineTo(t,n+u),e.stroke(),e.fillStyle=`rgba(${Ue.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function vH(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function MH(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function wH(){Fh=null,H1=[],Un=null}const Xw=Math.PI*2,{trait:th,juste:Kw,faux:Zw}=ue.couleurs;function eA(e,t,n,o,r,s,i,a=1,c=1,u=1,f=!0){const d=t.pts[n],h=t.sols[n],p=wL(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[k,E]=p(d[w],h);w?e.lineTo(k,E):e.moveTo(k,E)}e.globalAlpha=g*ue.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=ue.filsPas){const k=d[w];if(k.z-h<.4)continue;const[E,L]=p(k,h),[T,P]=p(k,k.z);e.moveTo(E,L),e.lineTo(T,P)}e.globalAlpha=g*ue.fils*c,e.lineWidth=ue.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[k,E]=p(d[w],d[w].z);w?e.lineTo(k,E):e.moveTo(k,E)}e.globalAlpha=g*ue.trainee*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*u,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,e.beginPath(),e.arc(y,b,r*1.6,0,Xw),e.fillStyle=Ue.fond,e.fill(),e.lineWidth=1.3,e.stroke();const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,Xw),e.fillStyle=o,e.fill(),e.globalAlpha=g}function AH(e,t,n){const o=e.pts[t],r=o[o.length-1];return wL(e,t,n)(r,r.z)}function I9(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}const[CH,kH,LH]=Ue.fondRgb,EH=`rgba(${CH},${kH},${LH},${ue.carte.fond})`;function nb(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=ue.carte,c=e.globalAlpha;for(let u=t.pts.length-1;u>=0;u--){const f=mm(t,u,n);if(f.alpha<=0||f.boite.x+f.boite.w<n.x-f.boite.h)continue;const d=i?i(u):{part:1,alpha:1};if(d.alpha<=0)continue;const h=iN(t,u),p=s?s(u,f):0;if(p>=1)continue;const m=p>0?Math.pow(1-p,1.6):1,g=p>0?(1-p)*(1-p):1,y=p>0?1+(ve.page.bavure-1)*p:1,b=c*o*d.alpha*f.alpha;e.save(),r||e.translate((1-d.alpha)*n.w*a.arrivee,0),f.angle&&(e.translate(f.cx,f.cy),e.rotate(f.angle),e.translate(-f.cx,-f.cy)),I9(e,f.boite,a.rayon*f.s),e.globalAlpha=b*g,e.fillStyle=EH,e.fill();const M=h.tenu,x=M&&t.verdict>=0?h.faux?Zw:Kw:null;e.strokeStyle=x??th,e.globalAlpha=b*g*(M?a.bordPris:a.bord),e.lineWidth=M?1.6:1,e.stroke(),f.trace>0&&(e.save(),e.clip(),e.globalAlpha=b*h.alpha*f.trace,eA(e,t,u,h.faux?Zw:th,2.2,d.part,f,m,g,y),u===t.iVrai&&LL(t)&&(e.globalAlpha=b*f.trace,eA(e,t,u,Kw,3,sN(t,r),f,m,g,y,!1)),e.restore()),f.trace>0&&(PH(e,ML(f),M,x??th,b*g*f.trace),SH(e,u+1,f,x??th,b*g*f.trace)),e.restore()}e.globalAlpha=c}function SH(e,t,n,o,r){const s=ue.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function PH(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:ue.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,I9(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}let Wu=null;function q9(e,t,n,o,r=!1){r||t.verdict<0||(Wu?.ch!==t&&(Wu={ch:t,texte:o()}),Wu.texte&&$9(e,Wu.texte,t.verdict*_,n,void 0,t.cache&&!Ts(t)))}function TH(){Wu=null}const DH=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},BH=8,RH=350,FH=.0015;function _s(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function $H(e){const t=_s("div","tc");t.style.visibility="hidden",t.inert=!0;const n=_s("div","tc-tete"),o=_s("div","tc-textes"),r=_s("p","tc-question",KU),s=_s("p","tc-verdict");s.setAttribute("role","status");const i=_s("p","tc-aide");o.append(r,s,i);const a=_s("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=_s("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let u=null;c.addEventListener("click",()=>{u&&AL(u)}),a.addEventListener("click",()=>{u&&kL(u)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){u=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Ts(g),k=A?g.verdict*_:-1,E=Z(),L=A?E?Math.max(0,1-k/As.disperse):0:1;m(r,L);const T=ue.question,P=A?E?k>=T.verdictDe?1:0:DH((k-T.verdictDe)/T.verdictEn):0,S=tN(g);d(s,S,()=>{s.textContent=S}),m(s,P);const F=A?x:"";d(i,F,()=>{i.textContent=F}),m(i,P);const B=CL(g);d(a,`${A},${B},${M}`,()=>{h(a,M&&!A),a.disabled=!B});const $=A?g.choisi===g.ici:g.coche===g.ici,I=g.bascule<0&&g.glisse===0,R=ML(mm(g,g.ici,y)),O=I?`${R.x-y.x},${R.y-y.y},${R.w}`:"part";d(c,`${$},${A},${w},${O}`,()=>{c.setAttribute("aria-checked",String($)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,I),I&&Object.assign(c.style,{left:`${R.x-y.x}px`,top:`${R.y-y.y}px`,width:`${R.w}px`,height:`${R.h}px`})})},mesurerQuestion(g){return aL(r,g)},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,re(t),t.remove()}}}function IH(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},u=m=>{const g=zu(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=u(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),A4(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,k]=u(y),E=r.z0*A.d/Math.max(r.d0,1);D1(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-k-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>BH&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){D1(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){A4(g,M/zu(y).ecart);return}YU(g,(s.dernierY-m.clientY)/(zu(y).h*ue.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const k=Math.max(1,performance.now()-g.t)/1e3;WU(y,(m.clientX-g.x)/zu(b).ecart/k);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!JU(y,b,x,A))return;const w=performance.now();w-i<RH?(XU(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),HU(g,Math.exp(-m.deltaY*FH)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const _9=.05;function Y1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of nE){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+_9;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function O9(e,t,n,o,r=_9,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=oE[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-ii/2)*o-r,c+(d.v-ii/2)*o-r,ii*o+2*r,ii*o+2*r)}}e.clip()}function qH(e,t,n,o,r){if(t.echelle<=.01)return;const s=bm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>Ma){e.beginPath();for(const c of oE[n])c.h<=r||e.rect(t.x+(c.u-ii/2)*s-.1,t.y+(c.v-ii/2)*s-.1,ii*s+.2,ii*s+.2);e.clip()}e.fillStyle=nt,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=J,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=J,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function U9(e,t,n,o,r,s,i,a=!1){const c=fQ(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=J,e.fill(),e.globalAlpha*=st.lisereA,e.lineWidth=st.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let $h=null;function _H(e,t,n){const o=`${e.x}|${e.y}|${n}`;return $h?.cle!==o&&($h={cle:o,ch:hQ(e,t)}),$h.ch}pd(()=>{$h=null});let Rn=null,Xr=null,Wc=null,ob=null,A0=null;const Ih=(e,t)=>({x:0,y:0,w:e,h:t});function N9(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const Q9=()=>N9().y;function j9(e,t){const{x:n,y:o}=N9();return{x:n,y:0,w:e,h:t+o}}const wf=(e,t)=>{const n=Q9();return{x:0,y:-n,w:e,h:t+n}};function G9(){const e={rogne:Z0(),rayonMax:1/0,zephyr:!0,lueur:1};return l.gcT<iQ&&!Z()?{...e,balle:OH}:e}function OH(e,t,n,o,r){const s=l.gcT,i=o/gs;U9(e,s,t,n,i,l.height,nt);const a=fy(s);if(!(a>=of)){if(a<=Ma){r();return}e.save(),Y1(e,a,t,n,i),r(),e.restore()}}let kn=null;function UH(){const e=D("cassureFond"),t=j.largeur,n=j.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!kn||kn.canvas!==e){const s=e.getContext("2d");if(!s)return null;kn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(kn.l!==t||kn.h!==n||kn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),kn.l=t,kn.h=n,kn.dpr=o);const{ctx:r}=kn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function z9(){kn&&(kn.canvas.width=0,kn.canvas.height=0,kn=null)}function NH(e,t){const n=l.gcTube,o=l.gcPhase,r=Z(),s=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&xx(n.sortie,r).opacite>0;if(!n||!s){z9();return}const i=UH();if(!i)return;if(i.translate(j.origine.x,j.origine.y),o==="effondrement"||o==="entree"){QH(i,e,t);return}const a=i.globalAlpha;i.globalAlpha=a*kU(l.gcEssais,l.gcT,r),l.gcQuestion&&bH(i,n,l.gcQuestion,l.gcT,Ih(e,t),Z0()),oy(i,n,Ih(e,t),G9()),!l.gcQuestion&&dL(l.gcEssais)&&hH(i,n,Ih(e,t),Z0(),()=>{const c=D("tawCanvas");return Xr&&c?Xr.mesurerAnnonce(c):null}),i.globalAlpha=a}pd(z9);function QH(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=Ih(t,n),i=e.globalAlpha;if(Z()){const S=or(r).entree;if(S<=0)return;e.globalAlpha=i*S,oy(e,o,s,G9()),e.globalAlpha=i;return}const a=NC(r);if(a<jH)return;const c=Pl(r,!1),u=Pl(Math.max(ks,r-tU),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=nc(s),d=c.r/Kk(),h=Z0(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const b=(S,F)=>[f.cx+(S-c.x)/d,f.cy+(F-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),oy(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:u.r/d*(1+GH),zephyr:!1,lueur:pL(r)}),e.restore();const k=h.x-u.x,E=h.x+h.w-u.x,L=h.y-u.y,T=h.y+h.h-u.y;Math.max(Math.hypot(k,L),Math.hypot(E,L),Math.hypot(k,T),Math.hypot(E,T))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const jH=.01,GH=.05;function zH(e){const t=D("lavisFond")?.clientHeight||l.height;return y1(e,t).y-j.origine.y}function VH(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=Es();if(Z()){nb(e,o,wf(t,n),jg(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=j.origine.y,c=wf(t,n),u=x5(r,a+c.y+ue.haut/2,i,!1);if(u<1&&l.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-u),q9(e,o,c,V9),e.globalAlpha=f}nb(e,o,c,1,!1,(f,d)=>x5(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function JH(e,t){const n=l.gcChoix;if(!n)return null;const o=mm(n,n.iVrai,wf(e,t)),[r,s]=AH(n,n.iVrai,o);return{x:r,y:s}}let Yi={masque:"",stick:"",bandeau:""};function WH(e,t,n){if(l.gcPhase!=="retour")return;const o=Es(),r=Z(),s=l.gcChoix,i=D("tawCanvas");if(Rn&&s&&i){const u=zH(o),f=ve.page.masque,d=r?jg(o)<=0:u-f>=n,h=Q9();Rn.poser(s,j9(t,n),d?0:r?Math.round(jg(o)*100)/100:1,!1);const p=r||d||u+h<=0?"":`linear-gradient(to bottom, transparent ${(u+h-f).toFixed(1)}px, #000 ${(u+h).toFixed(1)}px)`;p!==Yi.masque&&(Yi.masque=p,Rn.racine.style.maskImage=p,Rn.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==Yi.bandeau&&(Yi.bandeau=a,sk((u,f)=>xI(u,f,o,r)));const c=(r?o>=zC.main?1:0:vI(o)).toFixed(2);if(c!==Yi.stick){Yi.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function HH(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=wf(t,n),s=l.gcChoix,i=Z();if(KH(),XH(dL(l.gcEssais)?!l.gcQuestion&&!s?wU(o.age,i):0:null,LU(l.gcEssais,l.gcT,i)),!s)return Rn?.cacher(),!0;const a=QU(o,i);q9(e,s,r,V9,i),nb(e,s,r,1,i,null,u=>jU(o,u,i));const c=D("tawCanvas");return c&&ZH(c).poser(s,j9(t,n),a,qh(),YH(s)),!0}function YH(e){const t=l.gcEssais;return!t||e.verdict<0||!Ts(e)?"":EU(t)}function V9(){const e=D("tawCanvas");return Rn&&e?Rn.mesurerQuestion(e):null}function XH(e,t){if(!(!Xr&&(e??0)<=0&&t.alpha<=0)){if(!Xr){const n=D("tawStage");if(!n)return;Xr=AU(n)}Xr.annonce(e),Xr.etiquette(t.texte,t.alpha)}}function KH(){const e=l.gcQuestion,t=yH(),n=D("tawCanvas");if(!e||!n||!t.length&&!Wc)return;if(!Wc){const u=document.createElement("div");u.className="tube-question",u.setAttribute("role","group"),(n.parentElement??document.body).append(u),Wc={racine:u,boutons:new Map,ecrit:""}}const o=Wc,r=l.phase==="play"&&l.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(u=>`${u.reponse}:${Math.round(u.boite.x)},${Math.round(u.boite.y)},${Math.round(u.boite.w)},${Math.round(u.boite.h)},${u.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",dv(e)[0].texte);const c=new Set;for(const u of t){c.add(u.reponse);let f=o.boutons.get(u.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=u.reponse;f.addEventListener("click",h=>{h.stopPropagation(),Bv(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",u.texte),f.disabled=!(r&&u.ouverte),Object.assign(f.style,{left:`${Math.round(s+u.boite.x)}px`,top:`${Math.round(i+u.boite.y)}px`,width:`${Math.round(u.boite.w)}px`,height:`${Math.round(u.boite.h)}px`})}for(const[u,f]of o.boutons)c.has(u)||(f.remove(),o.boutons.delete(u))}function ZH(e){return Rn||(Rn=$H(D("tawStage")??e.parentElement??document.body),ob=IH(e,()=>({ch:l.gcChoix,b:wf(l.width,l.height),ouvert:qh()})),A0=t=>{const n=l.gcChoix;if(!(!n||!qh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")nN(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||oN(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",A0,!0),Rn.racine.addEventListener("click",t=>{qh()||(t.preventDefault(),t.stopPropagation())},!0),Rn)}function qh(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&GU(l.gcTube)}function eY(){Rn?.retirer(),Rn=null,Wc?.racine.remove(),Wc=null,Xr?.retirer(),Xr=null,pH(),TH(),wH(),ob?.(),ob=null,A0&&window.removeEventListener("keydown",A0,!0),A0=null}function tY(){eY(),Yi={masque:"",stick:"",bandeau:""}}pd(tY);let v,_h=null;function Do(e){return _h??e}function nY(e){v=e}let tA=!1,nA=!1;function oY(e,t){if(e===tA&&t===nA)return;tA=e,nA=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function X1(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function rY(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;X1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;X1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function J9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function W9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);J9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function H9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);J9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function rb(e,t){v.fillStyle=e;for(let n=0;n<4;n++)W9(t,n);v.fillStyle=dd(e,.35);for(let n=0;n<4;n++)H9(t,n)}function sY(e,t,n){v.fillStyle=e,W9(t,n),v.fillStyle=dd(e,.35),H9(t,n)}function Y9(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function iY(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function sb(e,t){if(e.muet)return;const n=Lg(e),o=(.3+.7*z((e.life??0)/Math.max(1,e.fuse??1),0,1))*hl;v.save(),v.globalAlpha=o,v.strokeStyle=J,v.fillStyle=J,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*iY(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;v.beginPath(),v.moveTo(c,u),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function nh(e){return e==="mote"?Ba:Ei}function aY(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Np/2)}function X9(e,t,n,o,r,s=Qp.lavis){GL(v,e,t,n,o,r,s)}function K9(e){const{couleur:t,alpha:n}=xh(e*Ir.terniT,su);return{couleur:t,alpha:n,queue:dd(t,mi.encre),alphaQueue:n*mi.opacite}}function cY(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=K9(e.terni);cH(v,e,t,n)}function lY(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=K9(e.terni);lH(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,X9(0,0,e.largeur,t,e.a*n),v.restore())}function ib(e){const t=e.y??0;if(e.t==="bomb"){const o=ud(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=fd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function uY(e){const t=e.gc,n=Lv(e),o=l.gcT,r=e.x-t.x0,s=bi(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Da:Do(Ke):Do(J),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&oA(a.poly,r,s);v.fill();for(let a=i?ka:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||Z9(oQ(u))!==a||(c||v.beginPath(),oA(u.poly,r,s),c++);c&&(v.globalAlpha=n*a/ka,v.fill())}v.globalAlpha=n,hl=n*ZL(e),(e.t==="bomb"||e.t==="bombsq")&&hl>0&&sb(e,ib(e)),hl=1,v.globalAlpha=1}const ka=8;function Z9(e){return Math.max(0,Math.min(ka,Math.round(e*ka)))}function oA(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let hl=1,Hu=1;function ab(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Da:Do(Ke);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??be;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),rb(bn(nh("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:xh(e.terni,bn(Ei),Ar),o=n?n.couleur:bn(nh("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:xh(e.terni,bn(Ei),Ar),o=n?n.couleur:bn(nh("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?sY(o,s,e.branche):rb(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:bn(nh("mote")),alpha:1}:xh(e.terni,bn(Ba)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=Np,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=Do(Ke);const n=$8(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=Do(J);for(const{cote:n,rect:o}of Cs(e,l.height)){const[r,s,i,a]=o,c=NL(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=Do(J),v.strokeStyle=Do(J),v.lineWidth=2;const n=ud(e);v.beginPath(),v.arc(e.x,t,n,0,7),R1(e)?v.stroke():v.fill(),sb(e,ib(e));return}if(e.t==="bombsq"){v.fillStyle=Do(J),v.strokeStyle=Do(J),v.lineWidth=2;const n=fd(e);X1(e.x-n,t-n,n*2,n*2,3),R1(e)?v.stroke():v.fill(),sb(e,ib(e));return}if(e.t==="heart"){const n=e.rare?Ba:su,o=e.rare&&!Z()?rV(e.battu??0):1,r=(e.s??0)*kv*o;X9(e.x,t,r,n,1,Qp.cueilli),e.rare&&(v.globalAlpha=.75*Hu,v.strokeStyle=dd(n,.35),v.lineWidth=.8,v.beginPath(),jL(v,e.x,t,r+sn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=Do(J),v.strokeStyle=Do(J),v.lineWidth=2,rY(e)}function fY(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function rA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*fY(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}v.closePath()}const sA=new WeakMap;function dY(e){const t=Ht()*cn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*cn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=J;const i=t*VD+jx()*cn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(sA.get(e)??0)+1;sA.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,rA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,rA(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function iA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=nt,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=J,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=J,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function eP(e,t,n=1){iA(2,-5,e,t,n),iA(2,5,e,t,n)}function hY(){v.strokeStyle=nt,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function aA(e,t,n,o,r,s,i,a,c,u,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=J,v.lineWidth=1,v.lineJoin="round",v.fillStyle=tf(nt,Ye.papier),X1(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=_z(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=nt,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=rM(r),v.fillStyle=J,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(b0[0]).width,M=v.measureText(b0[1]).width,x=-By(s,b,M,r)/2;for(const A of Bz(s,b,M,r))v.fillText(b0[A.i],x+A.x,.5);v.restore()}function rM(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function pY(){if(l.apercu)return;const{bulles:e}=l.peur,t=Z(),n=t?Iz(Mm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=rM(Ye.corps);const o=v.measureText(b0[0]).width,r=v.measureText(b0[1]).width;if(t){const s=By(n,o,r,Ye.corps)+2*qz,i=bS(l.birdX,l.birdY,s,l.width);aA(i.x,i.y,s,i.h,Ye.corps,n,0,1,1,i.tx,i.ty)}else{const s=By(1,o,r,Ye.corps);for(const i of e){const a=$z(i,s,l.width,l.height);aA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function cA(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=rM(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=nt,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=J,v.fillText(e,0,.5),v.restore()}function mY(){if(!l.apercu){if(Z()){const e=Vz(bS(l.birdX,l.birdY,0,l.width).h);e&&cA(e.texte,e.x,e.y,_t.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=zz(e);cA(xS(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function gY(){const e=l.cueillette;if(!e||Z())return;const t=cV(e.age);t!==null&&ab({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ba:su,o=aV(e.age);for(const r of e.rare?sV(e.age):o?[o]:[])v.strokeStyle=tf(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(l.birdX,l.birdY,r.r,0,7),v.stroke()}const vc=[2,80,87],Oh=[40,171,186],yY=[74,145,159],Af=()=>rm(yY),cb=[1,99,111],lA=[24,102,113],tP=[15,109,122],bY=[171,211,235],xY=[3,79,88],Mn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,vY=18;function ln(e,t){const n=1/(Ps()||1),o=Math.min(255,(vc[0]+(Oh[0]-vc[0])*e)*n),r=Math.min(255,(vc[1]+(Oh[1]-vc[1])*e)*n),s=Math.min(255,(vc[2]+(Oh[2]-vc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function sM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function li(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?jR(u,r,s):[0,0],h=e*(1+t*(.5+.5*sM(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function K1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function ui(e,t=!0){const n=e.length,o=K1(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=K1(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function uA(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=z((.5+.5*sM(u-n*1.7,t*1.4))*o,0,1),d=K1(e,a===0?i-1:a-1,a),h=K1(e,a,c),p=e[a];v.strokeStyle=ln(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let V2=null;function MY(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function wY(){if(l.bouOn){const e=l.bouPh,t=K.r,n=K.dur-l.bouT-(Z()?0:K.ondeImplo),o=z(n/vY,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=K.endWin){const x=l.bouT/K.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(l.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,u);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,Mn(Af(),0)),h.addColorStop(.66,Mn(Af(),(.06*r).toFixed(3))),h.addColorStop(.88,Mn(cb,(.18*r).toFixed(3))),h.addColorStop(1,Mn(cb,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=li(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=ln(.06,.2*r),ui(y),ui(li(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=li(t*p,.3+a,e*.85+.6,m,g,f),M=li(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=ln(.22,.42*r),ui(b),ui(M,!1),v.fill("evenodd"),uA(b,e*.85,m,i,r,1.1),uA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*sM(A,e*.7+x*.13),k=(.86+.04*Math.sin(e*.9+x))*t,E=k+(.1+.12*w)*t,L=.16*Math.sin(e*.6+x*1.7),T=z(w*i,0,1);v.strokeStyle=ln(T,(.1+.3*T)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*k,Math.sin(A)*k);const P=A+L,S=(k+E)/2;v.quadraticCurveTo(Math.cos(P)*S,Math.sin(P)*S,Math.cos(A+L*.4)*E,Math.sin(A+L*.4)*E),v.stroke()}V2??=MY();for(const x of V2){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=z((A-.76)/.4,0,1)*i;v.fillStyle=ln(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else V2=null;DY(),RY(),FY(),IY()}function AY(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!Z()?.85+.15*Math.sin(l.bouPh*1.6):1;v.fillStyle=Mn(Af(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,Mn(lA,0)),r.addColorStop(1,Mn(lA,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const CY={bleue:Si,rouge:ru};function kY(){if(!Z())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=tf(bn(CY[e.cote]),Number((at.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function LY(){if(!l.bouOn||l.bouFond<.02)return null;const e=v.createRadialGradient(l.birdX,l.birdY,K.r*.8,l.birdX,l.birdY,K.chaleurR);return e.addColorStop(0,Mn(Oh,.95)),e.addColorStop(.25,Mn(Af(),.8)),e.addColorStop(.6,Mn(cb,.35)),e.addColorStop(1,Mn(tP,0)),e}function EY(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function SY(e){const t=K.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??be;return Math.abs(z(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function PY(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function TY(e){const t=e.bouFis;if(!t)return;const n=z((t.t+1)/K.fisDur,0,1),o=e.w??be,r=PY(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Cs(e,l.height)){const[i,a,c,u]=s;v.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=z(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=ln(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function DY(){if(l.bouOnde<0||!l.bouOn||Z())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=K.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",l.bouOnde<K.ondeImplo){const a=l.bouOnde/K.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(ui(li(f,.08,s*.9,s*.3)),v.strokeStyle=ln(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,Mn(bY,(.85*d).toFixed(3))),h.addColorStop(.5,Mn(Af(),(.45*d).toFixed(3))),h.addColorStop(1,Mn(tP,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(l.bouOnde-K.ondeImplo)/K.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;ui(li(u,.1,s*.9,s*.3)),v.fillStyle=ln(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=ln(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);ui(li(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=ln(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function BY(e,t){if(e===0){Y9(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function RY(){if(l.bouTroph.length){v.save();for(const e of l.bouTroph){const t=e.lache?z(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),BY(e.forme,e.s),v.globalAlpha=t,v.fillStyle=J,v.fill(),v.fillStyle=ln(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function FY(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){const t=z(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=ln(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=Ke):(v.globalAlpha=1,v.fillStyle=ln(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function $Y(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?Mn(xY,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function IY(){if(l.bouPop<0)return;const e=l.bouPop/j8,t=1-(1-e)*(1-e)*(1-e),n=K.r+(l.bouPopR*1.05-K.r)*t;v.save(),v.translate(l.bouPopX,l.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=ln(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),ui(li(n,.2,l.bouPop*.2,l.bouPop*.05)),v.strokeStyle=ln(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function qY(){const{braise:e}=l;if(!e)return;v.save();const t=bn(Ei);v.fillStyle=t;const n=e.noir?[]:_x(e,Ar);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!Z()?bC(e.trem,Ar):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=cE(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{lE(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}rb(t,e.s),v.restore()}function _Y(){const{relic:e}=l;if(!e)return;v.save();const t=bn(Ba);if(!l.injecting){v.fillStyle=t;for(const r of _x(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!Z()?bC(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=aY(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=Np,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function OY(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=bn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=bn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function UY(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function NY(){if(l.shards.length){v.save();for(const e of l.shards){let t=z(e.s/6,.25,1);if(e.a!==void 0&&(t*=z(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of UY(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?Jx(e.col):J,v.fill(),v.restore()}}v.restore()}}function QY(){if(l.pulses.length){v.save(),v.strokeStyle=J,v.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/r8;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(l.width/2,l.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function jY(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=z(z(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let J2=!1;function GY(){v.globalAlpha=1;for(const e of HG(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>O8(i.glycine??0,i.life/i.maxLife*YE(i)*U8(Hp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function zY(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=U$(l.gcT);if(t<=.01)return;const n=Al(Br(),hs()),o=Qe.lisere.largeur;for(let r=ka;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||ps(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?Z9(Lv(a)):ka)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&R1(a))!==s)){for(const u of IN(a,l.height))if(!(u.length<6)){i||v.beginPath(),v.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)v.lineTo(u[f],u[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Qe.lisere.force*t*r/ka,v.lineWidth=s?Cv+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function nP(e){if(l.apercu||l.spectateur)return;if(v.globalAlpha=l.injPhase==="blink"?e?1:.2:1,v.fillStyle=J,v.strokeStyle=J,v.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){v.globalAlpha=1;return}if(VY()||WY()){v.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!J2){J2=!0,v.save(),v.translate(l.birdX,l.birdY),v.scale(t,t),v.translate(-l.birdX,-l.birdY),nP(e),v.restore(),J2=!1;return}const n=w_();if(l.dlBoule>0||n>0){nX(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const x=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/x)%2===1}const r=l.rebuildT>0?1-l.rebuildT/t8:1;if(l.rebuildT>0){v.save(),v.fillStyle=J;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const k=2.2+x*7%5*.5;v.save(),v.translate(l.birdX+Math.cos(A)*w,l.birdY+Math.sin(A)*w),v.rotate(A+r*3),Y9(0,0,k),v.fill(),v.restore()}v.restore()}v.save(),v.translate(l.birdX,l.birdY);const s=uu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),l.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=Z(),a=l.gcPhase==="montee"?oP(l.gcT,i):0,c=l.gcPhase==="montee"?iM(l.gcT,i):0,u=l.gcPremier,f=l.gcT-Oe.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?x=>(u.noirZephyr.get(x)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(x,A)=>(u.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>Ma||d;g&&(v.save(),Y1(v,a,0,0,1,h));const y=Xz(s.rot,i);y?(v.beginPath(),qR(s.queue).forEach((x,A)=>{const[w,k]=y(x);A?v.lineTo(w,k):v.moveTo(w,k)}),v.closePath()):Yp(v,s.queue),o?v.stroke():v.fill();const b=l.gcPhase==="montee"&&i?$C(l.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=rv,v.strokeStyle=Al(Br(),hs()),v.stroke(),v.globalAlpha=x,v.strokeStyle=J,v.lineWidth=1.5}g&&v.restore();const M=c>Ma||p;if(M){v.save();const x=l.gcPhase==="montee"?J0(l.gcT):0;O9(v,c,Sv(x),bm(x),void 0,m)}if(l.stunTimer>0)v.strokeStyle=J,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{l.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=l.cueillette!==null&&lV(l.cueillette.age),A=l.gcPhase==="montee",w=A?J0(l.gcT):dS(i);if(x)hY();else if(w>.01){const k=A?rP(Pl(l.gcT,i),l.birdX,l.birdY,1,w):Dz(...F1(l.lookX,l.lookY),i),E=y?(L,T)=>{const[P,S]=y([L,T],Vn.yeux);return[P-L,S-T]}:void 0;Wf(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:Ye.yeux),k,E)}else{const[k,E]=F1(l.lookX,l.lookY);eP(k,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function oP(e,t){return e<Ka?fy(Math.max(0,e-Oe.relais),t):fy(e,t)}function iM(e,t){return e<Ka?R4(Math.max(0,e-Oe.relais),t):R4(e,t)}function VY(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=Z(),t={x:l.birdX,y:l.birdY},n=lv(e),o=pv(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&W2(o,0,o.alpha*(1-o.roule)),o.roule>0&&W2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=Al(Br(),hs());U9(v,r,o.x,o.y,o.echelle,l.height,s);const i=Pv(r)>.01;return W2(o,o.roule,o.alpha,oP(r,!1),i),i&&JY(o,t,n),!0}function JY(e,t,n){const o=l.gcT,r=J0(o),s=uu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Sv(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=_H(t,n,nU()),p=gQ(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=iM(o,!1);m>=of||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>qH(v,g,y,r,m)),v.restore())}function WY(){if(l.gcPhase!=="retour")return!1;const e=Es(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=Z()?bI(e,t,n):yI(e,JH(l.width,l.height)??t,t,n);return o&&HY(o),!0}function HY(e){const t=uu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),Yp(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,qx(v,e.roule,gs,t.queue)}v.fillStyle=J,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*ve.reserve.filLarg)/n,v.strokeStyle=J,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Br();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=F1(l.lookX,l.lookY);eP(r,s,t.ouv)}else Wf(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function W2(e,t,n,o=0,r=!1){if(o>=of)return;const s=uu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>Ma;a&&(v.save(),Y1(v,o)),v.fillStyle=J,qx(v,t,gs,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=rv/e.echelle,v.strokeStyle=Al(Br(),hs()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!l.gcTube?0:or(l.gcT).entree,u=J0(l.gcT),f=e.croise?0:iM(l.gcT,!1);c<1&&!r&&f<of&&(v.globalAlpha=n*(1-c),f>Ma&&(v.save(),O9(v,f,Sv(u),bm(u))),Wf(v,Math.max(s.ouv,Math.min(1,u*3)),u,rP({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>Ma&&v.restore()),v.restore(),c>0&&l.gcTube&&(v.save(),v.globalAlpha=n*c,a&&Y1(v,o,e.x,e.y,e.echelle),zk(v,e.x,e.y,gs*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Al(Br(),hs()),liseA:e.lisere}),v.restore())}function rP(e,t,n,o,r){const[s,i]=F1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return hS(s,i,a/u*o,c/u*o,r)}function oh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const YY=[-2.05,-1.35,-.7,-.05,.6,1.25],XY=[-1.75,-.85,.25],KY=10,ZY=8,eX=60;function tX(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;v.save(),v.strokeStyle=J,v.lineCap="round",v.lineWidth=1,YY.forEach((s,i)=>{if((Math.floor(o/ZY)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,XY.forEach((s,i)=>{const a=eX,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=nt,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function nX(e,t){const n=oe.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=wF(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(oh(p*1.3)-.5)*2.4*h,g=l.birdY-c+(oh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/KY),b=oh(y)*Math.PI*2,M=.55+.45*oh(y+71),x=[l.lookX+(Math.cos(b)*M-l.lookX)*h,l.lookY+(Math.sin(b)*M-l.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),k=d*(1-.18*A);if(AF(v,m,g,u,r,l.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,k),v.rotate(u),v.fillStyle=J,qx(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),Wf(v,1-o,h,x),v.restore()}v.restore(),tX(m,g,h),a>0&&rH(v,l.birdX,l.birdY,n*(1+.1*A),l.dlRot,a)}function Dm(){const{width:e,height:t}=l;if(v.clearRect(0,0,e,t),NH(e,t),HH(v,e,t)){$5();return}VH(v,e,t),AY(e,t),$Y(),kY(),pY();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(v.globalAlpha=.2),zY();const o=LY();for(const r of l.obs){if(r.dead||ps(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){uY(r);continue}r.gc&&(Hu=Lv(r),hl=Hu*ZL(r),v.globalAlpha=Hu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=Sx(r),c=Px(r),u=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(u,u),v.translate(-a,-c)}ab(r);const i=r.bouChaud??0;if(i>0||o&&EY(r)&&SY(r)){const a=v.globalAlpha;i>0?(_h=ln(i,1),v.globalAlpha=a*i):(_h=o,v.globalAlpha=a*l.bouFond),ab(r),_h=null,v.globalAlpha=a}r.bouFis&&TY(r),s&&v.restore(),r.gc&&(Hu=1,hl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of l.eclatsFente)v.globalAlpha=z(r.life/Ze.eclatVie,0,1),v.fillStyle=J,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,l.tn&&dY(l.tn),l.slowActive&&(v.globalAlpha=.06,v.fillStyle=bn(Si),v.fillRect(0,0,e,t),v.globalAlpha=1),l.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),oY(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),OY(),qY(),_Y(),pW(v),NY(),QY(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of l.floats)v.globalAlpha=z(r.life/42,0,1),v.fillStyle=r.col||iB,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",GY();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Da:r.pouvoir===void 0?FR(i):bn(sE(r.pouvoir));const a=r.bulle?jG(r):1,c=r.life/r.maxLife*a*U8(r.a??Hp,i);if(r.bulle){const u=WG(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,O8(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,u.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}jY(l.slowMotes,bn(Si)),KW(v),cY(),gY(),mY(),aU(v,e,t),nP(n),lY(),wY(),$5(),yj(v,e,t),xj(),YW(),Vx(v,hs()),vj(v),WH(v,e,t)}const fA=24,dA=8;function oX(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=De+fA,c=n-De-fA;for(let u=t*.2;u<=t*.4;u+=dA)for(let f=a;f<=c;f+=dA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,rX(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function rX(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Cs({...e,x:t},r))a=Math.min(a,sX(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-De,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/pi*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-De}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-De}function sX(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-De}let Wi=null,hA=null;function sP(){if(Wi)return Wi;const e=C("tawCanvas");return Wi=ux(e,(t,n)=>{l.width=t,l.height=n,l.birdX=z(l.birdX,De,t-De),l.birdY=z(l.birdY,an+De,n-an-De)}),nY(Wi.ctx),l.width=Wi.width,l.height=Wi.height,Wi}const iP=ND(()=>aP());function iX(){const e=Z6(),t=e?performance.now():0;Dm(),e?.("vol",performance.now()-t)}function Lo(){return hA??=Ni({step:iP.pas,draw:iX}),hA}const pA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function aP(){if(!l.apercu)return Nw();const e=pA.map(n=>l[n]),t=Nw();return pA.forEach((n,o)=>{l[n]=e[o]}),t}const aX=40;function cX(e){uM({garderTenue:!0},!0),Bm(),l.apercu=!0,e&&lX(e(l.width,l.height)),Lo().start()}function lX({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+aX)/t),Dm()}function uX(e){if(!l.apercu)return;const t=oX(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function fX({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,pP(),(hi.actif||cM!==null)&&(zf(l,null),d9()),(!e||!B9())&&T9(),lM(),om())}function aM(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function cP(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",Lo().stop(),Tm(),D("tawPauseOverlay")?.classList.add("on"),aM(!0))}function lP(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),aM(!1),Lo().start())}function lb(){l.injecting||l.apercu||(l.phase==="play"?cP():l.phase==="paused"&&lP())}function Wie(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",Lo().stop(),Tm(),!0)}function Hie(){l.phase==="paused"&&(l.phase="play",Lo().start())}function Yie(){return l.phase!=="paused"||(l.phase="play",aP(),Dm(),l.phase!=="play")?!1:l.injecting?(Lo().start(),!1):(l.phase="paused",!0)}function Xie(e){iP.regler(e)}let cM=null;function Kie(e){cM=e}function dX(){l.apercu||Wx()&&(l.slowActive=!0,l.slowTimer=gx,Mz())}let Uh=0;const hX=["left","top","width","height"];function uP(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function fP(e){for(const t of hX)e.style.removeProperty(t)}function Z1(){Uh&&window.clearTimeout(Uh),Uh=0;const e=C("tawStage");e.classList.remove("part","revient"),fP(e)}function pX(){Z1();const e=C("tawStage"),t=()=>{Z1(),e.classList.remove("show"),Bm()};if(!uP(e))return t();e.classList.add("part");const n=lx(e);if(!(n>1))return t();Uh=window.setTimeout(t,n)}let Nh=0;function C0(){Nh&&window.clearTimeout(Nh),Nh=0;const e=C("tawResult");e.classList.remove("part"),fP(e)}function mX(){C0();const e=C("tawResult"),t=e.classList.contains("show")&&uP(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=lx(e);return n>1?(Nh=window.setTimeout(C0,n),!0):(C0(),!1)}const dP="distance",hP="duree",mA={libre:"Vol terminé",jour:"Vol du jour"};function gX(){l.phase="over",l.live=!1,Lo().stop(),Yv(),vm(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(C("tawScoreFinal").textContent=`Score ${e}`,hi.actif){const n=hi.finir(e);er("#tawResult .g-over-title").textContent=mA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${hi.resultat().meilleur}`)}else{const n=o2("zephyr",e);o2(dP,l.progress);const o=Math.floor(l.dureePas/ro);o2(hP,o),xt.noterVol({duree:o,score:e,distance:l.progress}),er("#tawResult .g-over-title").textContent=mA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${l0("zephyr")}`)}pX(),C0(),C("tawResult").classList.add("show")}function Bm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function lM(){D("tawStick")?.classList.add("on")}function yX(){Lo().stop(),du(),Yv(),vm(),cx(null),Y.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,Tm(),Z1(),C0(),C("tawStage").classList.remove("show"),C("tawResult").classList.remove("show"),Bm()}function pP(){const e=hi.commencer();cx(e??cM),Y.jour(e!==null),FD()}function bX(){cx(null)}function uM({garderTenue:e=!1}={},t=!1){const n=mX();Z1();const o=C("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=sP();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),du(),Yv(),vm(),t?bX():pP(),wR(),fz(),GI(),C9(),d9(),l.phase="play",l.live=!0,(!e||!B9())&&T9(),kr("tawScore",0),kr("tawSouffle",0),Zf(!1),Ti(),ik(),lM(),D("tawPauseOverlay")?.classList.remove("on"),aM(!1)}function mP(){Lo().start()}function gP(e={}){uM(e),mP()}function xX(){const e=C("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function vX(){aW(),Dm()}function MX(){Lo().stop(),l.phase="suspended"}function wX(e,t=0,n=0,o=e){yW(),D("tiScoreSlot")?.classList.remove("on"),C9();const r=o?Y6(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,Ti(),l.relicTimer=o8,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,Wp(),WJ(l.birdX,l.birdY,t);const i=Math.round(n8*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),C("tawStage").classList.add("show"),C("tawResult").classList.remove("show"),lM(),Lo().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,Lo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,Zf(!1)),!o){Uu(0),kr("tawScore",Math.floor(l.score)),Ti(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");Uu(r),m&&lt.suivre(m);const g=t>0?Math.max(200,t-CV):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);kr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(lt.setValue(w),Uu(w),m&&lt.suivre(m),x<1){requestAnimationFrame(b);return}kr("tawScore",p),lt.setValue(0),Uu(0),lt.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let gA=!1;function AX(){if(gA)return;gA=!0,sP(),KC({onDeath:gX,onRelicCaptured:uW,onStake:(t,n,o)=>{Bm(),lt.start(t,n),requestAnimationFrame(()=>lt.toEl("tiScoreSlot")),n>1?lt.porterFerveur(v9(t,n)):lt.setMult(o)}}),FW({togglePause:lb,activateSlow:dX,fireTirage:kW}),C("tawAgainBtn").addEventListener("click",()=>gP());const e=C("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),lb()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),lP())}),fx(()=>{l.phase==="play"&&cP()}),om()}function CX(e){l.gaugesHeld=e}const jt={install:AX,start:gP,preparer:uM,envol:mP,placeDeDepart:xX,apercu:cX,choisirDepart:uX,finApercu:fX,stop:yX,suspend:MX,togglePause:lb,resumeFromInjection:wX,arreterSpectateur:du,holdGauges:CX,nameInfo:LW,hideName:vX,features:ZC};function Fn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function ub(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function kX(e,t,n){return n?!!(Fn(e)===n||t.some(o=>Fn(o)===n)||n.length>=4&&(ub(n,Fn(e))<=2||t.some(o=>{const r=Fn(o);return r.length>=4&&ub(n,r)<=2}))):!1}function LX(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function yP(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const EX=5,SX=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Gi(e){return Math.max(1,Math.min(EX,e|0))}function PX(e,t){e&&(t!=null&&(e.textContent=String(t)),Ta(e,"juice-pop"))}function TX(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function fM(e){return e?.querySelector(":scope > .juice-combo")??null}function bd(e,t,n=!1){if(!e)return;let o=fM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Gi(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Ta(o,"bump"),n&&Ta(o,"shake")}function bP(e,t){fM(e)?.classList.toggle("warn",t)}function rc(e){const t=fM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function DX(e){if(Y.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function sc(e){const t=e.combo??0,n=Gi(t);if(e.scoreEl&&e.scoreValue!=null&&PX(e.scoreEl,e.scoreValue),e.host&&bd(e.host,t,e.perfect??!1),Y.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&TX(o,r,s);const i=SX.find(a=>a.at===t);i&&DX(i.label)}let H2=null;function xP(){return H2??=ax(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw H2=null,e}),H2}const BX=`[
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
]`,RX=`{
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
}`,FX=`{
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
`,pr=JSON.parse(BX),$X=JSON.parse(RX),IX=JSON.parse(FX);function vP(e){return $X[e]??null}function qX(e){return IX[e]??null}function Yu(e){return e!==""&&e!=="—"}function _X(e){return Yu(e)?e.split(" et "):[]}const yA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function OX(e,t){return yA[e.kind]===yA[t.kind]}function bA(e,t){return Fn(e.title)===t||e.accepted.some(n=>Fn(n)===t)}function UX(e,t,n){return kX(e.title,e.accepted,t)?bA(e,t)?!0:!n.some(o=>o!==e&&bA(o,t)):!1}function ic(e,t){C(e).addEventListener("click",()=>{Y.active||t()})}const ep=new Set;function MP(e){return ep.add(e),()=>ep.delete(e)}function Zie(e){for(const t of ep)e?t.figer():t.rendre()}function eae(){for(const e of[...ep])e.ecouler()}function xd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}Y.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return MP({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const Y2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],NX=["1","2","3","4","5","6","7","8","9","0"],QX=["W","X","C","V","B","N","'","-"],dM="⌫",xA="123",jX="ABC";function GX(e,t){return t===dM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Mc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===dM&&n.setAttribute("aria-label","Effacer"),n}function rh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function wP(e,t){const n=rh(Y2[0].map(c=>Mc(c))),o=Mc(xA,"large");e.append(n,rh(Y2[1].map(c=>Mc(c))),rh([...QX.map(c=>Mc(c)),Mc(dM,"large")]),rh([o,Mc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?NX:Y2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?jX:xA};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=GX(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(Vf),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const zX="(orientation: landscape) and (max-height: 500px)",Er={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},AP=42,VX=24,pl=e=>Math.min(1,Math.max(0,e)),fb=e=>e*e*(3-2*e),CP=e=>1-(1-e)**3;function ha(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function kP(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function LP(){return matchMedia(zX).matches}function JX(e,t,n,o=Er.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return pl((e-t*s)/r)}function WX(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,AP-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function EP(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function SP(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function hM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function HX(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function PP(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Er.duree):Math.max(n,t-c/Er.retour)},i=Ni({step(){return s(1e3/ro),t!==n},draw:r}),a=c=>{n=c,kP()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){LP()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Er.retour):0,pas(c){s(c),r()}}}function YX(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:ha(e,s,1)*t,y:ha(e,s,2)*n,rayon:n*.5+ha(e,s,4)*n*.45,retard:ha(e,s,3)*.32}))}function XX(e,t){const{style:n}=e.el;if(t<=0){TP(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-fb(pl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Er.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),hM(n);return}n.filter=`blur(${(fb(pl(t*1.7))*Er.flou).toFixed(2)}px)`,SP(n,EP(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*CP(pl((t-o.retard)/.62))}))))}function TP(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),hM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function DP(e,t){let n=[];return PP({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=WX(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:YX(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>XX(r,JX(o,s,n.length)))},rendre(){for(const o of n)TP(o),o.eau.remove();n=[]}})}function KX(e,t,n=VX){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+ha(f,d,7)*.4)*a,p=r+(f+.3+ha(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function ZX(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function eK(e,t){let n=null,o=[];return PP({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=KX(r,ZX(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,AP-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+ha(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Er.ecart);n.style.opacity=(1-fb(pl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Er.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),SP(n.style,EP(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*CP(pl((r-i.d*Er.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),hM(n.style),delete n.dataset.eau),n=null,o=[]}})}const tp=new WeakMap;function BP(e){const t=tp.get(e);t!==void 0&&clearTimeout(t),tp.delete(e)}function RP(e){BP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Rm(e,t=!1){BP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!LP()||kP()){e.classList.remove("part"),re(e);return}e.classList.add("part"),tp.set(e,setTimeout(()=>{tp.delete(e),e.classList.remove("part"),re(e)},Er.listePart))}const tK={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function nK(e,t,n,o=Math.random){const r=tK,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const b=c(g,y,u);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-u.h-r.marge;b+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,b,u.w,u.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,u.w,u.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const sh=2e4,FP=45e3,vA=4e3,MA=.45,oK=2400,rK=2600,sK=3800,iK=2e3,aK=2400,cK=[0,.2,.4,.55,.7];let Fm=!1,Xi=[],sr=null,k0=0,os=0,to=!1,L0=0,jr=0,E0=3,np=0,zo=!1,Mr=0,op=!0,pM=0,He=!1,fi=[],rp=0,Vs=0,db=[],$m=[],Cf=0,Js=[];const sp=new Set,Qa=DP(()=>C("stage"),()=>Js.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function lK(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function uK(){const e=He?cK[Math.min(4,Math.max(0,Y.level-1))]:Math.min(1,pM/8);return{cap:MA-(MA-.2)*e,start:vA+(8e3-vA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function fK(){if(He){const t=pr.filter(n=>n.tier===Y.level);return e1("pixele",t.length?t:pr,n=>n.title)}Xi.length||(Xi=Jt(pr.map((t,n)=>n)));let e=Xi.pop();return sr&&pr[e].title===sr.title&&Xi.length&&(Xi.unshift(e),e=Xi.pop()),pr[e]}function dK(e){const t=C("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=nK(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const hK=/[a-z0-9\u00c0-\u024f]/i;function $P(e){return hK.test(e)}function pK(e){const t=[...e].map($P),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Jt(n.filter(i=>!o(i)));return r.concat(s)}function mK(e,t){return t>0&&e>=t?1:0}function gK(e){db=[...e].map(n=>({ch:n,letter:$P(n)})),$m=pK(e),Cf=0;const t=C("amask");t.style.setProperty("--mask-n",String(db.length)),t.classList.remove("rate")}function hb(){const e=new Set($m.slice(0,Cf)),t=C("amask");re(t),db.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function yK(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),sp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);sp.add(a)})}function IP(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function mM(){for(const e of sp)clearInterval(e);sp.clear()}function bK(e){const t=document.createElement("span");t.className="flag";const n=qX(e);return n?(t.innerHTML=n,t):(xP().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function xK(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=vP(e.val)??"";else if(e.kind==="pays")t.append(..._X(e.val).map(bK),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?yP(n):n}return t}function S0(){sr=fK();const e=sr;cancelAnimationFrame(os),to=!0,C("result").textContent="",C("result").className="result";const t=C("answer");t.value="",t.disabled=!1,C("go").disabled=!1,C("go").textContent="Valider",ja(),Qa.oublier(),t.focus(),gK(e.title),hb();const n=LX(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(Yu),r=[];n.forEach((y,b)=>{const M=n.length>1?oK*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:rK}),Yu(e.year)&&r.push({kind:"year",val:e.year,at:sK}),Yu(e.studio)&&r.push({kind:"studio",val:e.studio,at:iK}),vP(e.title)&&r.push({kind:"motif",val:e.title,at:aK}),Yu(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=sh-6e3,a=Jt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),mM();const c=C("stage");re(c),Js=[{kind:"categorie",val:yP(e.kind),at:0},...a].map(y=>{const b=xK(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),dK(Js);const f=uK(),d=He?0:Math.floor($m.length*f.cap);let h=!1;k0=performance.now();let p=0,m=k0;const g=y=>{if(Vs){m=y,os=requestAnimationFrame(g);return}const b=y-k0,M=Math.min(1,b/sh),x=Qa.enCours();x||(p+=y-m),m=y;let A=0;He?A=qP(y):C("timebar").style.width=`${100-M*100}%`;const w=C("score").parentElement;if(bP(w,to&&(He?A:M)>.82&&jr>=2),!x)if(b>=sh-f.finalWin){if(!h){h=!0;for(const L of Js)L.shown=!0,L.gone=!1,L.el.classList.add("in"),L.kind==="year"&&IP(L.el,L.val)}}else for(const L of Js)!L.shown&&p>=L.at&&(L.shown=!0,L.el.classList.add("in"),L.hideAt=p+lK(L.kind)*f.flashMul,L.kind==="year"&&yK(L.el,L.val)),L.shown&&!L.gone&&p>=L.hideAt&&(L.gone=!0,L.el.classList.remove("in"));const k=p-f.start,E=He?mK(Js.filter(L=>L.shown).length,Js.length):k<=0?0:Math.min(d,Math.floor(d*Math.min(1,k/(sh-f.start))));if(E>Cf&&(Cf=E,hb()),He?A>=1:M>=1){_l(!1);return}to&&(os=requestAnimationFrame(g))};os=requestAnimationFrame(g)}function qP(e){const t=Math.min(1,(e-rp)/FP);return C("timebar").style.width=`${100-t*100}%`,Y.showTime(1-t),t}function _P(e){!Vs&&qP(e)>=1||(os=requestAnimationFrame(_P))}function wA(){if(Mr=0,He&&Y.ecoule){zo=!0,C("go").disabled=!0,gb();return}S0()}function _l(e){if(!sr)return;const t=sr;to=!1,cancelAnimationFrame(os);const n=e&&Qa.enCours();ja(e);const o=e?0:Qa.retourRestant();Y.signaler(e?"manche-gagnee":"manche-ratee",e?null:C("answer")),e&&(xt.reconnaitre("pixele",t.title),xt.mesurer("pixele",Math.round(performance.now()-k0)));const r=C("score").parentElement;bP(r,!1);let s=!1;const i=C("answer");i.disabled=!0,e&&(i.value=""),C("go").disabled=e||He,e||(C("go").textContent="Suivant"),mM();for(const a of n?[]:Js)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&IP(a.el,a.val);if(Cf=$m.length,hb(),C("amask").classList.toggle("rate",!e),He||(C("timebar").style.width="0%"),e){jr++;const c=100*(He?1:Gi(jr));L0+=c,pM++,jr>np&&(np=jr),sc({scoreEl:C("score"),scoreValue:L0,gain:c,host:r,combo:jr,perfect:!0}),C("result").className="result bad",re(C("result")),He&&(fi.push(!0),mb(),ls(fi)&&(zo=!0,C("go").disabled=!0,gb())),zo||(Mr=setTimeout(wA,o+Tl))}else jr=0,rc(r),E0--,Ss("aLives",E0,He?It:3),C("result").className="result bad",re(C("result")),He?(fi.push(!1),mb(),s=ls(fi)||Y.ecoule,s||(Mr=setTimeout(wA,o+ys))):s=E0<=0;C("score").textContent=String(L0),C("streak").textContent=String(jr),He&&!zo&&!s&&(os=requestAnimationFrame(_P)),s&&(zo=!0,C("go").disabled=!0,Mr=setTimeout(()=>{Mr=0,gb()},o+ys))}function pb(e){if(!to||!sr)return;const t=Fn(e);if(t){if(UX(sr,t,pr)){_l(!0);return}_l(!1)}}let Mi=[],Io=-1;function ja(e=!1){Rm(C("sug")),Mi=[],Io=-1,e||Qa.fermer()}function OP(){const e=C("sug");re(e),Mi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Io&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function vK(){const e=Fn(C("answer").value),t=sr;if(!to||!t||e.length<1){ja();return}if(Mi=pr.filter(n=>OX(n,t)&&Fn(n.title).includes(e)).slice(0,6),!Mi.length){ja();return}Io=-1,OP(),RP(C("sug")),Qa.ouvrir()}function AA(e){const t=Mi[e];t&&(C("answer").value=t.title,ja(!0),pb(t.title))}function mb(){const e=D("aRemain");if(!e)return;if(!He){e.style.display="none";return}const t=Ya(fi);e.textContent=Xa(t),e.style.display="",Y.showDiamonds(t)}function gb(){zo=!0,to=!1,cancelAnimationFrame(os),C("go").disabled=!0,C("answer").disabled=!0;const e=He&&!Y.ecoule&&ou(fi);tc("aOver",e);const t=C("aOverSub");re(t),He?(Y.report(e),C("aOverScore").textContent=`${fi.filter(Boolean).length} / ${Ui}`,t.style.display="none"):(C("aOverScore").textContent=`Score ${L0}`,t.style.display="",t.append(`Série max ${np}`)),He||C("aPlay").classList.add("aend"),C("aOver").classList.add("show")}function UP(){Mr&&clearTimeout(Mr),Mr=0}function NP(){UP(),He=Y.active,fi=[],L0=0,jr=0,pM=0,E0=He?It:3,np=0,zo=!1,C("score").textContent="0",C("streak").textContent="0",bd(C("score").parentElement,0),Ss("aLives",E0,He?It:3),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend"),C("go").disabled=!1,C("answer").disabled=!1,Xi=[],to=!1,C("result").textContent="",C("result").className="result",mb()}function yb(){Fm=!0,NP(),op=!1,C("aIntro").classList.remove("show"),C("aPlay").style.display="",rp=performance.now(),S0()}function MK(){Fm=!0,op=!0,NP(),C("aPlay").style.display="none",C("aIntro").classList.add("show")}function wK(){UP(),Fm=!1,to=!1,cancelAnimationFrame(os),mM(),ja(),Rm(C("sug"),!0),Qa.oublier(),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend")}let CA=!1;function AK(){if(CA)return;CA=!0;const e=C("answer");e.addEventListener("input",vK),wP(C("aClavier"),e),C("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&AA(Number(n.dataset.i))}),C("go").addEventListener("click",()=>{zo||op||Mr||(to?e.value.trim()?pb(e.value):_l(!1):S0())}),C("aGoBtn").addEventListener("click",yb),ic("aOverAgain",yb),cr(t=>{if(!Fm)return!1;if(Mr)return t.key==="Enter";if(zo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(op)return!1;const n=C("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Io+=t.key==="ArrowDown"?1:-1,Io<0&&(Io=Mi.length-1),Io>=Mi.length&&(Io=0),e.value=Mi[Io].title,OP(),!0):t.key==="Escape"?(ja(),!0):t.key!=="Enter"?!1:n&&Io>=0?(t.preventDefault(),AA(Io),!0):to?(e.value.trim()?pb(e.value):S0(),!0):(S0(),!0)},{section:"game",allowWhileTyping:!0})}function CK(){zo||!to||!sr||_l(!1)}function kK(){zo||!to||!sr||_l(!0)}MP({figer(){He&&!Vs&&(Vs=performance.now())},rendre(){if(!Vs)return;const e=performance.now()-Vs;Vs=0,k0+=e,rp+=e},ecouler(){if(!He)return;Vs=0,rp=performance.now()-FP-1}});const LK={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:MK,stop:wK,begin:yb,passer:CK,reussir:kK},vd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],EK=vd.length,gM=3,QP=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],bb=QP.length,SK=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],kA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},PK=4e4;let Xu=0,pa=1,ip=gM,aa=0,ut=!1,di=[],Xo=2,Zs=2,La=[],xs=[],Vo=0,ft="idle",jP=0;const ap=new Set;function yM(e,t){const n=setTimeout(()=>{ap.delete(n),e()},t);ap.add(n)}function hu(){for(const e of ap)clearTimeout(e);ap.clear()}const Im=xd({fillId:"mtimeFill",duration:PK,onExpire:()=>{!ut||ft==="over"||Mb(!1)}}),GP=e=>QP[Math.min(e,bb)-1];function TK(e){const t=GP(e)[2];return e<=bb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-bb)))}const LA=e=>25*e;function DK(e){const t=Y.level,n=SK[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function BK(e){return Qf([...Array(vd.length).keys()]).slice(0,e)}const X2=e=>`var(${vd[e].jeton})`;function xb(){const e=C("mhud");re(e);const t=Ya(di);if(ut){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Xa(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Ss("mLives",ip,ut?It:gM),ut&&Y.showDiamonds(t)}function RK(){const e=C("mgrid");re(e),e.style.gridTemplateColumns=`repeat(${Zs},1fr)`,e.style.width=kA[Zs]??kA[4];for(let t=0;t<Xo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{ft==="recall"&&(Vo=t,$i())}),e.appendChild(n)}}function $i(){Array.from(C("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),ft==="observe"){t.style.backgroundColor=X2(La[n]);return}if(ft==="reveal"){t.style.backgroundColor=X2(La[n]),xs[n]===La[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=xs[n];t.style.backgroundColor=r>=0?X2(r):"transparent",ft==="recall"&&n===Vo&&t.classList.add("m-cur")})}function FK(){const e=C("mswatches");re(e),vd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>JP(n)),e.appendChild(o)})}function zP(e){for(const t of no("#mswatches button"))t.disabled=e}function vb(){hu();const e=ut?DK(Math.min(di.length,2)):GP(pa);Xo=Math.min(e[0],EK),Zs=e[1],La=BK(Xo),xs=new Array(Xo).fill(-1),Vo=0,ft="idle",RK(),xb(),$i(),C("mrecall").classList.add("hidden"),C("mresult").classList.remove("show"),C("mstartBtn").classList.add("hidden"),re(C("mbanner")),yM(VP,950)}function VP(){if(C("mstartBtn").classList.add("hidden"),ft="observe",jP=performance.now(),$i(),re(C("mbanner")),ut){const e=C("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}yM(qm,TK(pa))}function EA(){ft==="observe"&&(C("mstartBtn").classList.add("hidden"),qm())}function qm(){ft="recall",xs=new Array(Xo).fill(-1),Vo=0,C("mrecall").classList.remove("hidden"),C("mvalidBtn").disabled=!1,zP(!1),re(C("mbanner")),$i()}function JP(e){ft==="recall"&&(xs[Vo]=e,Vo=Math.min(Xo-1,Vo+1),$i())}function cp(){if(ft!=="recall")return;ft="reveal",C("mvalidBtn").disabled=!0,zP(!0);let e=0;for(let r=0;r<Xo;r++)xs[r]===La[r]&&e++;$i();const t=e===Xo;t&&xt.mesurer("memoire",Math.round(performance.now()-jP));const n=La.findIndex((r,s)=>xs[s]!==r);Y.signaler(t?"manche-gagnee":"manche-ratee",t?null:C("mgrid").children[n]??null);const o=C("mhud");if(t){Xu++;const r=LA(pa)*e*(ut?1:Gi(Xu));aa+=r,C("mtotal").textContent=String(aa),sc({scoreEl:C("mtotal"),scoreValue:aa,gain:r,host:o,combo:Xu,perfect:!0})}else Xu=0,aa+=LA(pa)*e,C("mtotal").textContent=String(aa),rc(o),ip--,xb();if(ut&&(di.push(t),xb()),!t){const r=C("mbanner");re(r);const s=document.createElement("b");s.textContent=`${e}/${Xo}`,r.append(s," cases")}ut&&ls(di)&&Im.pause(),yM(()=>{if(ut){if(ls(di)){Mb(ou(di));return}pa++,vb();return}if(ip<=0){Mb(!1);return}t&&pa++,vb()},t?Tl:ys)}function Mb(e){hu(),Im.stop(),ft="over",ut||(C("mrecall").classList.add("hidden"),C("mstartBtn").classList.add("hidden"),re(C("mbanner"))),tc("mresult",e),ut?(Y.report(e),C("mgain").textContent=`${di.filter(Boolean).length} / ${Ui}`):C("mgain").textContent=`Total ${aa} points`,C("mroundName").textContent="",ut||C("mPlay").classList.add("mend"),C("mresult").classList.add("show")}function WP(){hu(),ut=Y.active,di=[],pa=ut?5:1,ip=ut?It:gM,aa=0,Xu=0,bd(C("mhud"),0),C("mtotal").textContent="0",C("mPlay").classList.remove("mend"),C("mPlay").classList.toggle("mdefi",ut),C("mresult").classList.remove("show"),FK(),C("mswatches").classList.remove("hidden"),vb(),Im.start(ut)}function $K(){C("mPlay").style.display="none",C("mTotalWrap").style.display="none",C("mIntro").classList.add("show")}function IK(){hu(),Im.stop(),ft="idle",C("mrecall").classList.add("hidden");const e=C("mswatches");e.classList.add("hidden"),re(e),C("mresult").classList.remove("show"),C("mPlay").classList.remove("mend")}function HP(){C("mIntro").classList.remove("show"),C("mPlay").style.display="",WP()}let SA=!1;function qK(){SA||(SA=!0,C("mstartBtn").addEventListener("click",()=>{ut?EA():VP()}),C("mvalidBtn").addEventListener("click",cp),ic("mnextBtn",WP),C("mGoBtn").addEventListener("click",HP),cr(e=>{if(ut&&ft==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),EA(),!0;if(ft!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Xo/Zs);let o=Math.floor(Vo/Zs),r=Vo%Zs;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Zs-1,r+1));const s=o*Zs+r;return s<Xo&&(Vo=s),$i(),!0}if(t==="Enter")return e.preventDefault(),cp(),!0;if(t==="Backspace")return e.preventDefault(),xs[Vo]=-1,$i(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=vd.length&&(e.preventDefault(),JP(n-1)),!0}return!1},{section:"memoire"}))}function _K(){!ut||ft==="over"||ft==="reveal"||(hu(),C("mstartBtn").classList.add("hidden"),ft!=="recall"&&qm(),cp())}function OK(){!ut||ft==="over"||ft==="reveal"||(hu(),C("mstartBtn").classList.add("hidden"),ft!=="recall"&&qm(),xs=[...La],cp())}const UK={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:$K,stop:IK,begin:HP,passer:_K,reussir:OK};let K2=null;function YP(){return K2??=ax(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw K2=null,e}),K2}function NK(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const QK=1.5,jK=1.04;function GK(e){const[t,n,o,r]=e,s=bM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function bM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*QK,Math.max(t,n)*jK)}const zK=.1,VK=.1,PA=new WeakMap;function XP(e){let t=PA.get(e);return t||(t=JK(e.d),PA.set(e,t)),t}function JK(e){const t=WK(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*zK),r=TA(o.map(c=>c.boite)),s=XK(r),i=bM(r)*VK,a=t.filter(c=>o.includes(c)||KK(c.boite,s)||ZK(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:TA(a.map(c=>c.boite))}}function WK(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:YK(f),aire:HK(f)})}return t}function HK(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function YK(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function TA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function XK(e){const[t,n,o,r]=e,s=bM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function KK(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function ZK(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const KP=["contour","drapeau","capitale"],ZP=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),eZ=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function tZ(e){return KP.filter(t=>!(t==="capitale"&&ZP.has(e.fr))&&!(t==="drapeau"&&eZ.has(e.fr)))}function nZ(){const e=new URLSearchParams(location.search).get("forme");return KP.find(t=>t===e)??null}function oZ(e,t=Ie){const n=tZ(e),o=nZ();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function rZ(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return ZP.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const DA=2,sZ=4;function iZ(e,t,n){const o=Fn(e);if(!o)return null;const r=t.find(c=>Fn(c.fr)===o);if(r)return r;if(o.length<sZ)return null;const s=c=>ub(o,Fn(c.fr));if(n&&s(n)<=DA)return n;let i=null,a=DA+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const xM=[1e3,750,500,300,150],aZ=45e3,BA="http://www.w3.org/2000/svg";let Ku=0,un=null,is=0,dn=!1,Ol=0,P0=0,vM=[],RA=null,Ul=3,ma=0,Co=!1,Fe=!1,Ga=[],Rr=!1,e7=0,bo=[],lp=new Map,t7={},wb=0;const up=new Set;function fp(e,t){const n=setTimeout(()=>{up.delete(n),e()},t);up.add(n)}function n7(){for(const e of up)clearTimeout(e);up.clear()}const MM=xd({fillId:"ctimeFill",duration:aZ,onExpire:()=>cZ()});function cZ(){!Fe||Co||!un||(dn=!0,Co=!0,C("canswer").disabled=!0,C("cgo").disabled=!0,Ii(),wM(un.fr,!0,!0),rc(er("#carte .g-hud")),fp(()=>{Rr||Om()},ys))}function Ab(){return er("#carte .g-hud")}function _m(){C("cHudTotal").textContent=String(Ol),C("ctotal").textContent=String(Ol),Ss("cLives",Ul,Fe?It:3)}function o7(){const e=D("cRemain");if(!e)return;if(!Fe){e.style.display="none",e.textContent="";return}const t=Ya(Ga);e.textContent=Xa(t),e.style.display="block",Y.showDiamonds(t)}function lZ(e){return iZ(e,bo,un)}function wM(e,t,n=!1){const o=C("cmask");re(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Kr=[],qo=-1,r7=null;const Md=eK(()=>C("cshape").querySelector("svg"),()=>r7),wd=DP(()=>C("cshape"),()=>Array.from(C("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Ii(e=!1){Rm(C("csug")),Kr=[],qo=-1,!e&&(Md.fermer(),wd.fermer())}function s7(){const e=C("csug");re(e),Kr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===qo&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function uZ(){const e=Fn(C("canswer").value);if(!Fe||dn||e.length<1){Ii();return}if(Kr=bo.filter(t=>Fn(t.fr).includes(e)).slice(0,6),!Kr.length){Ii();return}qo=-1,s7(),RP(C("csug")),Md.ouvrir(),wd.ouvrir()}function Bu(e){if(!Fe||dn)return;const t=lZ(e);t&&AM(t===un)}function AM(e){Ii(e),dn=!0;const t=C("canswer");t.disabled=!0,e&&(t.value=""),C("cgo").disabled=!0,e?hp(!0,xM[is]):(Ul--,_m(),hp(!1,0))}function fZ(){const e=lp.get(Y.level)??[];return e1("carte",e.length?e:bo,t=>t.fr)}function i7(){const e=C("cstages");re(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=is&&(r.className="on"),e.appendChild(r)}const t=C("chint");re(t);const n=document.createElement("b");n.textContent=String(xM[is]),t.append(n," pts en jeu")}function dZ(e){const t=vM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),C("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function FA(e){const t=C("cchoices");re(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>bZ(n,o)),t.appendChild(o)}}function hZ(){if(!un)return;const e=un;if(Fe){const o=lp.get(e.tier)??[];let r=Jt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Jt(bo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}FA(Jt([e,...r]));return}const t=ma<=6?4:ma<=9?5:6;let n;if(ma<=3)n=Jt((lp.get(e.tier)??[]).filter(o=>o!==e));else{let o=Jt(bo.filter(r=>r!==e&&r.cont===e.cont));if(ma>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Jt(bo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Jt(bo.filter(o=>o!==e&&!n.includes(o))))),FA(Jt([e,...n.slice(0,t-1)]))}function pZ(e){const t=XP(e),[n,o,r,s]=t.vb;r7=t.vb;let i;if(Fe)i=GK(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=C("cshape");re(a);const c=document.createElementNS(BA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(BA,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function mZ(e){const t=C("cshape");re(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(t7[e.fr]??"")}`,t.appendChild(n)}function gZ(e){const t=C("cshape");re(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function yZ(e,t){Md.oublier(),wd.oublier(),t==="drapeau"?mZ(e):t==="capitale"?gZ(e):pZ(e)}function a7(){const e=C("cmoreBtn").parentElement;e&&(e.style.visibility=P0<vM.length?"":"hidden")}function dp(){if(dn=!1,is=0,P0=0,ma++,Fe)un=fZ();else do un=yB(bo);while(bo.length>1&&un.fr===RA);const e=un;RA=e.fr;const t=oZ(e);if(vM=rZ(e,t),yZ(e,t),e7=performance.now(),re(C("cclues")),i7(),Fe){wM(e.fr,!1),Ii(),re(C("cchoices"));const o=C("canswer");o.value="",o.disabled=!1,C("cgo").disabled=!1,fp(()=>{!Rr&&Fe&&!dn&&o.focus()},60)}else hZ();C("cresult").classList.remove("show");const n=C("cmoreBtn").parentElement;n&&(n.style.display=""),a7(),C("cnextBtn").textContent="Suivant",_m()}function c7(){if(!(is>=4)){for(is++,i7();P0<is;)dZ(P0),P0++;a7()}}function bZ(e,t){if(!dn){if(e===un){dn=!0,t.classList.add("right");for(const n of Array.from(C("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;hp(!0,xM[is]);return}t.classList.add("wrong"),t.disabled=!0,Ul--,_m(),Ul<=0||is>=4?(dn=!0,hp(!1,0)):c7()}}function hp(e,t){if(!un)return;const n=un,o=e?0:Math.max(Md.retourRestant(),wd.retourRestant());if(Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&(xt.reconnaitre("carte",n.fr),xt.mesurer("carte",Math.round(performance.now()-e7))),!Fe&&!e){const i=C("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Fe&&wM(n.fr,!0,!e),!e&&!Fe)for(const i of Array.from(C("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Fe||(Ku++,r=t*Gi(Ku)):Ku=0,Ol+=r,_m(),e?sc({scoreEl:C("cHudTotal"),scoreValue:Ol,gain:r,host:Ab(),combo:Fe?0:Ku,perfect:!0}):rc(Ab()),Fe){Ga.push(e),o7(),Co=ls(Ga),fp(()=>{Rr||(Co?Om():dp())},o+(e?Tl:ys));return}if(e){fp(()=>{Rr||dp()},o+Tl);return}C("cverdict").textContent="raté",C("canswerName").textContent=n.fr,C("canswerName").classList.add(dU);const s=C("cgain");re(s),s.className="pts",Ul<=0&&(Co=!0,C("cnextBtn").textContent="Voir le score"),C("cresult").classList.add("show")}function Om(){MM.stop(),n7(),Fe||C("cresult").classList.remove("show");const e=Fe&&!Y.ecoule&&ou(Ga);tc("cOver",e),Fe?(Y.report(e),C("cOverScore").textContent=`${Ga.filter(Boolean).length} / ${Ui}`,re(C("cOverSub"))):(C("cOverScore").textContent=`Total ${Ol} points`,C("cOverSub").textContent=`${ma} pays affrontés`),C("cOver").classList.add("show")}function Cb(){Fe=Y.active,Ga=[],Rr=!1,Ul=Fe?It:3,Ol=0,ma=0,Co=!1,Ku=0,C("cOver").classList.remove("show"),C("cPlay").classList.toggle("cdefi",Fe),C("cTotalWrap").style.display=Fe?"none":"",Ii();const e=C("canswer");e.value="",e.disabled=!1,C("cgo").disabled=!1,re(C("cmask")),o7(),bd(Ab(),0),dp(),MM.start(Fe)}function l7(){return Promise.all([YP(),xP()]).then(([e,t])=>{bo.length||(bo=e,lp=NK(e),t7=t)})}function u7(){if(C("cIntro").classList.remove("show"),C("cPlay").style.display="",C("cTotalWrap").style.display="",bo.length){Cb();return}const e=++wb;Fe=Y.active,Ga=[],un=null,Co=!1,Rr=!1,dn=!0,l7().then(()=>{e===wb&&!Rr&&!Co&&Cb()},()=>{})}function xZ(){C("cPlay").style.display="none",C("cTotalWrap").style.display="none",C("cIntro").classList.add("show")}function vZ(){dn=!0,Rr=!0,wb++,Ii(),Rm(C("csug"),!0),Md.oublier(),wd.oublier(),MM.stop(),n7(),C("cOver").classList.remove("show"),C("cresult").classList.remove("show")}let $A=!1;function MZ(){if($A)return;$A=!0;const e=C("canswer");e.addEventListener("input",uZ),wP(C("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=C("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),qo+=t.key==="ArrowDown"?1:-1,qo<0&&(qo=Kr.length-1),qo>=Kr.length&&(qo=0),e.value=Kr[qo].fr,s7();return}if(t.key==="Escape"){Ii(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Fe||Rr||dn))){if(o&&qo>=0){const r=Kr[qo];e.value=r.fr,Bu(r.fr);return}Bu(e.value)}},!0),C("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Kr[Number(n.dataset.i)];o&&(e.value=o.fr,Bu(o.fr))}),C("cgo").addEventListener("click",()=>{Fe&&Bu(e.value)}),C("cmoreBtn").addEventListener("click",()=>{dn||c7()}),C("cnextBtn").addEventListener("click",()=>{Co?Om():dp()}),ic("cOverAgain",Cb),C("cGoBtn").addEventListener("click",u7),cr(t=>t.key!=="Enter"?!1:C("cOver").classList.contains("show")?(t.preventDefault(),C("cOverAgain").click(),!0):!Fe||Rr||dn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),Bu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function wZ(){if(!(!Fe||Co)){if(!un){Co=!0,Om();return}dn||AM(!1)}}function AZ(){!Fe||Co||!un||dn||AM(!0)}const CZ={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:xZ,stop:vZ,begin:u7,passer:wZ,reussir:AZ},T0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],f7=e=>`var(${e.jeton})`,d7=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];d7.map(e=>e.tries);const h7=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],kZ=75e3;let Zu=0,pp=0,mp=0,Ft=3,qi=5,Ea=6,kb=!1,gp=[],Jo=[],Xn=[],qn=!1,Nl=0,Um=!1,Bn=0,yp=3,vs=!1,Rt=!1,Sa=!1;const IA=e=>Ie()*e|0,Nm=xd({fillId:"ktimeFill",duration:kZ,onExpire:()=>{!Rt||vs||(qn=!0,Sa=!1,vs=!0,rc(er("#code .g-hud")),CM(),LM())}});function CM(){const e=D("kRemain");if(!e)return;if(!Rt){e.style.display="none",e.textContent="";return}const t=Ya(vs?[Sa]:[],1);e.textContent=Xa(t),e.style.display="",Y.showDiamonds(t)}function Lb(){C("kHudTotal").textContent=String(Nl),C("ktotal").textContent=String(Nl);const e=D("kHudTotalWrap"),t=D("kLives");if(Rt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Ss("kLives",yp,3)}function LZ(){if(kb)return Array.from({length:Ft},()=>IA(qi));const e=Array.from({length:qi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=IA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Ft)}function EZ(e){let t=0;const n=new Array(T0.length).fill(0),o=new Array(T0.length).fill(0);for(let s=0;s<Ft;s++)e[s]===gp[s]?t++:(n[gp[s]]++,o[e[s]]++);let r=0;for(let s=0;s<T0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function kf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=T0[e];n.style.backgroundColor=f7(o),n.setAttribute("aria-label",o.name)}return n}function SZ(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Ft;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function PZ(){return Ft<=3?38:Ft===4?36:Ft===5?34:30}function TZ(){return Ft<=4?10:9}function qA(e){for(let t=0;t<Ft;t++){const n=Xn[t],o=n!=null?kf(n):kf(-1,"slot");t===Bn&&o.classList.add("sel"),o.addEventListener("click",()=>{qn||(Bn=t,Ad())}),e.appendChild(o)}}function Ad(){const e=C("kboard");re(e),Rt?(e.style.setProperty("--kpeg",`${PZ()}px`),e.style.setProperty("--kgap",`${TZ()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=C("kPlayArea");t.style.setProperty("--k-rangs",String(Ea)),t.style.setProperty("--k-long",String(Ft)),t.style.setProperty("--k-couleurs",String(qi));for(let o=0;o<Ea;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Jo.length){const a=Jo[o];r.classList.add("done");for(const c of a.g)i.appendChild(kf(c));r.appendChild(i),r.appendChild(SZ(a.fb.ex,a.fb.co))}else if(o===Jo.length&&!qn)r.classList.add("active"),qA(i),r.appendChild(i);else{for(let a=0;a<Ft;a++)i.appendChild(kf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=C("kcur");if(re(n),!qn&&Jo.length<Ea){const o=document.createElement("div");o.className="k-pegs",qA(o),n.appendChild(o)}C("kokBtn").disabled=qn||Xn.includes(null)||Xn.length!==Ft}function DZ(){const e=C("kpalette");re(e);for(let t=0;t<qi;t++){const n=T0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=f7(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>p7(t)),e.appendChild(o)}}function _A(){for(let e=0;e<Ft;e++)if(Xn[e]==null)return e;return-1}function p7(e){if(qn||e>=qi||((Bn<0||Bn>=Ft)&&(Bn=_A()),Bn<0))return;Xn[Bn]=e;const t=_A();t>=0&&(Bn=t),Ad()}function OA(){if(!qn){if(Xn[Bn]!=null)Xn[Bn]=null;else for(let e=Bn-1;e>=0;e--)if(Xn[e]!=null){Xn[e]=null,Bn=e;break}Ad()}}function UA(){if(qn||Xn.includes(null))return;const e=Xn.map(o=>o),t=EZ(e);Jo.push({g:e,fb:t});const n=t.ex===Ft;Xn=new Array(Ft).fill(null),Bn=0,(n||Jo.length>=Ea)&&kM(n),Ad()}function m7(){const e=Rt?d7[Math.min(4,Math.max(0,Y.level-1))]:h7[pp];Ft=e.len,qi=e.colors,Ea=e.tries,kb=e.repeats,!Rt&&mp>0&&(Ea=Math.max(7,Ea-mp)),gp=LZ(),Jo=[],Xn=new Array(Ft).fill(null),Bn=0,qn=!1,C("kresult").classList.remove("show"),C("kplay").style.display="",C("knextBtn").textContent="Suivant";const t=C("kbanner");if(re(t),!Rt){const n=document.createElement("b");n.textContent=String(Ft);const o=document.createElement("b");o.textContent=String(qi),t.append(n," cases · ",o,kb?" couleurs · répétitions":" couleurs · sans répétition")}DZ(),Ad(),Nm.start(Rt)}function kM(e){Nm.stop(),qn=!0,Y.signaler(e?"manche-gagnee":"manche-ratee",null,It),e&&xt.mesurer("code",Jo.length),Rt||(C("kplay").style.display="none");let t=e?Math.max(100,1e3-(Jo.length-1)*120):0;e?(Zu++,t*=Rt?1:Gi(Zu)):Zu=0,Nl+=t,Lb();const n=er("#code .g-hud");if(e?sc({scoreEl:C("kHudTotal"),scoreValue:Nl,gain:t,host:n,combo:Rt?0:Zu,perfect:!0}):rc(n),Rt){Sa=e,vs=!0,CM(),LM();return}C("kverdict").textContent=e?`résolu en ${Jo.length} essai${Jo.length>1?"s":""}`:"perdu";const o=C("kcodeReveal");re(o);for(const s of gp)o.appendChild(kf(s));const r=C("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(yp--,Lb()),e&&(pp<h7.length-1?pp++:mp++),yp<=0&&(vs=!0,C("knextBtn").textContent="Voir le score"),C("kresult").classList.add("show")}function LM(){Nm.stop(),Rt||C("kresult").classList.remove("show"),tc("kOver",Sa),Rt?(Y.report(Sa),C("kOverScore").textContent=`${Sa?1:0} / 1`,C("kOverSub").textContent=""):(C("kOverScore").textContent=`Total ${Nl} points`,C("kOverSub").textContent=""),C("kOver").classList.add("show")}function g7(){Rt=Y.active,Sa=!1,pp=0,mp=0,Nl=0,yp=3,vs=!1,Um=!0,Zu=0,C("kPlayArea").classList.toggle("kdefi",Rt),C("kOver").classList.remove("show"),bd(er("#code .g-hud"),0),CM(),Lb(),m7()}function y7(){C("kIntro").classList.remove("show"),C("kPlayArea").style.display="",g7(),C("kTotalWrap").style.display=Rt?"none":""}function BZ(){Um=!1;const e=C("kPlayArea");e.style.display="none",C("kTotalWrap").style.display="none",C("kIntro").classList.add("show")}function RZ(){Um=!1,qn=!0,Nm.stop(),C("kOver").classList.remove("show"),C("kresult").classList.remove("show")}let NA=!1;function FZ(){NA||(NA=!0,C("keraseBtn").addEventListener("click",OA),C("kokBtn").addEventListener("click",UA),C("knextBtn").addEventListener("click",()=>{vs?LM():m7()}),ic("kOverAgain",g7),C("kGoBtn").addEventListener("click",y7),cr(e=>!Um||qn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=qi?(p7(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),OA(),!0):e.key==="Enter"?(UA(),!0):!1,{section:"code"}))}function $Z(){!Rt||qn||vs||kM(!1)}function IZ(){!Rt||qn||vs||kM(!0)}const qZ={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:BZ,stop:RZ,begin:y7,passer:$Z,reussir:IZ},_Z=["+","−","×","÷"],OZ=3,Z2=["calcul","voles","symboles"],EM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],UZ=EM.length;function Qm(e){return EM[b7(e)-1]}function b7(e){return Math.min(UZ,Math.max(1,Math.floor(e)||1))}function NZ(e,t="calcul"){const n=Qm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function QZ(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const x7=Math.max(...EM.map(e=>String(QZ(e)).length));function Os(e,t){return Ro(Math.min(e,t),Math.max(e,t))}function Eb(e,t){const n=Qm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Os(o,n.addMax-o),s=Os(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Os(Math.min(2*o,n.addMax),n.addMax),s=Os(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Os(n.tableMin,n.tableMax),s=Os(n.multMin,n.multMax);return Ro(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Os(n.tableMin,n.tableMax),s=Os(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function v7(){let e=[];return()=>(e.length===0&&(e=Jt(_Z)),e.pop())}function jZ(e){return`${e.a} ${e.op} ${e.b}`}const GZ=400,zZ=200;function M7(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const eg=e=>String(e).split("").map(Number);function VZ(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(M7(u,t,f)===d&&++o>1)return o}return o}function QA(e,t){const n=t.map((o,r)=>[e,r]);return Jt(n).slice(0,Math.max(1,t.length-1))}function jA(e,t){const n=[eg(e.a),eg(e.b),eg(e.answer)],o=[QA(0,n[0]),QA(1,n[1])],r=Jt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),VZ(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function JZ(e,t){const n=Qm(e).trous;for(let o=0;o<GZ;o++){const r=o<zZ?n:Ro(1,n),s=jA(Eb(e,t),r);if(s)return s}for(;;){const o=jA(Eb(e,t),1);if(o)return o}}function WZ(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const w7=["rond","triangle","carre","etoile"],GA=["+","−","×"],zA=999,HZ=400;function VA(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=M7(n,o,t[e.symboles[r+1]])}),n}function YZ(e,t,n){const o=Array.from({length:e},()=>Ro(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Ro(0,2)]];for(let b=1;b<e;b++){const M=Ro(0,b-1),x=GA[Ro(0,2)],A=Ro(0,1)?[b,M]:[M,b],w=VA({symboles:A,ops:[x]},o);if(!(w>=1)||w>zA)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const u=c.filter(b=>b.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[Ro(0,f.length-1)],p=GA.filter(b=>!a(d,h,b)),m=p[Ro(0,p.length-1)],g={symboles:Ro(0,1)?[d,h]:[h,d],ops:[m]},y=VA(g,o);return!(y>=0)||y>zA?null:{valeurs:o,formes:Jt(w7).slice(0,e),indices:i,question:g,reponse:y}}function XZ(e){const t=Qm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,w7.length);r>=2;r--)for(let s=0;s<HZ;s++){const i=YZ(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const KZ={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function ZZ(e){const t=o=>o.symboles.map((r,s)=>KZ[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function eee(e,t,n){switch(e){case"calcul":{const o=Eb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=JZ(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=XZ(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function tee(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function SM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function nee(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function oee(e){switch(e.epreuve){case"calcul":return jZ(e.calcul);case"voles":return WZ(e.voles);case"symboles":return ZZ(e.symboles)}}const ree=" ";function Sr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function Lf(e,t,n=!1){const o=Sr(e||ree,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function A7(e,t,n){const o=n?Lf(e.reponse,n,!0):Lf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(C7)),o}const C7=x7,Ru="http://www.w3.org/2000/svg";function k7(e){const t=document.createElementNS(Ru,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(Ru,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(Ru,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(Ru,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(Ru,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function L7(e){const t=Sr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function see(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=L7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(Lf(String(a),n));else{const f=t[u];r.append(Lf(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(Sr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Sr(" = ","co-op"))}),r}function JA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(k7(e.formes[o]));const s=t.ops[r];s&&n.append(Sr(s,"co-op"))}),n}function iee(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(JA(o,a),Sr("=","co-op"),Sr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(A7(e,t,n)),r.append(JA(o,o.question),Sr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(k7(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function aee(e,t,n,o){switch(re(e),t.epreuve){case"calcul":{const r=t.calcul,s=L7(`${r.a}${r.b}`.length+6+C7);s.append(String(r.a),Sr(` ${r.op} `,"co-op"),String(r.b),Sr(" = ","co-op"),A7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(see(t.voles,n,o));return;case"symboles":e.appendChild(iee(t,n,o))}}function cee(e,t,n){if(re(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(Lf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const lee=120,WA=700,uee=75e3;let e0=0,Gt=!1,za=1,jm=0,Ef=3,Ot=!1,Va=[],Sb=0,ot=null,ir=!1,Gm=null,Pb=0,E7=v7(),wr="",Tb=0,PM=0;const bp=new Set;function zm(e,t){const n=setTimeout(()=>{bp.delete(n),e()},t);return bp.add(n),n}function Cd(){for(const e of bp)clearTimeout(e);bp.clear(),wi=null,t0=null}const Vm=xd({duration:uee,onExpire:()=>{Gt&&kd(!1)}});function Sf(){return C("co_frame")}function S7(){Sf().classList.remove("on")}function TM(){if(!ot)return;const e=Sf();aee(e,ot,wr,Gm),e.setAttribute("aria-label",oee(ot)),e.classList.add("on")}function P7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function T7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let wi=null,t0=null,D7=0,B7=0,DM=0;function R7(e,t=e){Ot||(T7(e,!1,t>0?e/t:1),wi&&clearTimeout(wi),D7=t,B7=Date.now()+e,wi=zm(()=>{Gt&&kd(!1)},e))}function fee(){wi&&(clearTimeout(wi),DM=Math.max(0,B7-Date.now())),wi=null}const dee=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function hee(){C("co_pad").classList.remove("hidden"),C("co_entry").classList.remove("hidden");const e=C("co_keys");re(e);for(const t of dee){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Db(t)),e.appendChild(n)}xp("")}function xp(e){wr=e,cee(C("co_entry"),Gt?ot:null,e),ot&&Sf().classList.contains("on")&&TM()}function Db(e){if(!(!Gt||ir||!ot)){if(PM=performance.now(),e==="⏎"){SM(ot,wr)&&BM();return}if(e==="⌫")xp(wr.slice(0,-1));else if(wr.length<tee(ot,x7))xp(wr+e);else return;pee()}}function pee(){if(t0&&clearTimeout(t0),t0=null,!ot||!SM(ot,wr)){!wi&&!Ot&&Gt&&!ir&&R7(Math.max(DM,1),D7);return}fee(),T7(WA,!0),t0=zm(BM,WA)}function BM(){!Gt||ir||!ot||kd(nee(ot,wr))}function RM(e){C("co_ask").textContent=e}function mee(){const e=D("co_remain");if(!e)return;if(!Ot){e.style.display="none";return}const t=Ya(Va);e.textContent=Xa(t),e.style.display="",Y.showDiamonds(t)}function FM(){Ss("co_lives",Ef,Ot?It:3),mee()}function F7(){if(!Gt)return;Cd();const e=Z2[Ot?Math.min(Va.length,Z2.length-1):Pb%Z2.length];Pb++;const t=eee(e??"calcul",za,E7);ot=null,ir=!1,Gm=null,S7(),RM(""),C("co_entry").classList.remove("right","wrong"),C("co_entry").classList.add("hidden"),C("co_pad").classList.add("hidden"),Ot||P7(),zm(()=>gee(t),lee)}function gee(e){Gt&&(ot=e,Tb=performance.now(),PM=Tb,DM=0,hee(),TM(),R7(NZ(za,e.epreuve)))}function yee(e){const t=C("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&ot&&(t.textContent=`${wr||"—"} → ${ot.reponse}`)}function kd(e){if(!(!Gt||ir)){ir=!0,Cd(),P7(),Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&xt.mesurer("compte",Math.round(PM-Tb)),ot&&(Gm=e?"juste":"faux",yee(e),TM());for(const t of no("#co_keys .co-key"))t.style.pointerEvents="none";if(RM(""),e){e0++;const t=za*(Ot?1:Gi(e0));jm+=t,Ot||Sb++,sc({gain:t,anchor:C("co_stage"),combo:e0,perfect:!0})}else e0=0,Ef--;Ot&&Va.push(e),FM(),Ot||(za=b7(1+Math.floor(Sb/OZ))),zm(()=>{if(!Gt)return;(Ot?ls(Va)||Y.ecoule:Ef<=0)?bee():F7()},e?Tl:ys)}}function bee(){Gt=!1,Vm.stop(),Cd(),Ot||C("co_zone").classList.remove("show");const e=Ot&&!Y.ecoule&&ou(Va);tc("co_result",e),Ot?(Y.report(e),C("co_finalScore").textContent=`${Va.filter(Boolean).length} / ${Ui}`,C("co_finalLevel").textContent=""):(C("co_finalScore").textContent=`Score ${jm}`,C("co_finalLevel").textContent=`Niveau ${za}`),C("co_result").classList.add("show")}function $7(){S7(),re(Sf()),Sf().removeAttribute("aria-label"),RM(""),xp(""),C("co_pad").classList.add("hidden"),C("co_entry").classList.add("hidden"),C("co_entry").classList.remove("right","wrong"),re(C("co_keys"))}function Bb(){Ot=Y.active,Va=[],Sb=0,za=Ot?Y.level:1,jm=0,Ef=Ot?It:3,Gt=!0,e0=0,ot=null,ir=!1,Gm=null,Pb=0,E7=v7(),$7(),C("co_intro").classList.remove("show"),C("co_play").style.display="",C("co_result").classList.remove("show"),C("co_zone").classList.add("show"),FM(),Vm.start(Ot),F7()}function xee(){Gt=!1,Vm.stop(),Cd(),C("co_play").style.display="none",C("co_intro").classList.add("show"),C("co_zone").classList.remove("show"),C("co_result").classList.remove("show"),$7(),za=1,jm=0,Ef=3,FM()}function vee(){Gt=!1,Vm.stop(),Cd(),C("co_result").classList.remove("show")}let HA=!1;function Mee(){HA||(HA=!0,C("co_goBtn").addEventListener("click",Bb),ic("co_againBtn",Bb),cr(e=>e.key==="Enter"||e.code==="NumpadEnter"?C("co_result").classList.contains("show")?(e.preventDefault(),C("co_againBtn").click(),!0):C("co_intro").classList.contains("show")?(e.preventDefault(),C("co_goBtn").click(),!0):Gt&&!ir&&ot&&SM(ot,wr)?(e.preventDefault(),BM(),!0):!1:!Gt||ir||!ot?!1:e.key==="Backspace"?(e.preventDefault(),Db("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Db(e.key),!0):!1,{section:"compte"}))}function wee(){!Gt||ir||!ot||kd(!1)}function Aee(){!Gt||ir||!ot||kd(!0)}const Cee={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:xee,stop:vee,begin:Bb,passer:wee,reussir:Aee},kee=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,Lee=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,Eee=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,See=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,Pee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Tee=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,Dee=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,Bee=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,Ree=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,Fee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",$ee=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,Iee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",qee=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,_ee=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,Oee=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,Uee=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,Nee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",Qee=""+new URL("ori-rvMasorS.svg",import.meta.url).href,jee=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,Gee=""+new URL("per-C3XGuirF.svg",import.meta.url).href,zee=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,Vee=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,Jee=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,Wee=""+new URL("uma-CazFfclM.svg",import.meta.url).href,Hee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Yee=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,Xee=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,Kee=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,Zee=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,ete=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,tte=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,nte=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,ote=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,rte=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,ste=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,ite=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,ate=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,cte=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,lte=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,ute=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,fte=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,dte=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,hte=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,pte=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,mte=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,gte=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,yte=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,bte=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,xte=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,vte=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,Mte=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,wte=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Ate=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,Cte=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,kte=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,Lte=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,Ete=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,Ste=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Pte=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,Tte=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,Dte=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,Bte=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Rte=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,Fte=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,$te=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,Ite=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,qte=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,_te=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,Ote=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,Ute=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,Nte=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,Qte=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,jte=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,Gte=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,zte=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,Vte=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,Jte=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,Wte=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,Hte=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,Yte=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,Xte=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Kte=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,Zte=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,ene=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,tne=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,nne=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,one=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,rne=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,sne=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,ine=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,ane=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,cne=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,lne=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,une=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,fne=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,dne=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,hne=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,pne=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,mne=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,gne=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,yne=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,bne=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,xne=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,vne=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Mne=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,wne=Object.assign({"../assets/constellations/and.svg":kee,"../assets/constellations/aql.svg":Lee,"../assets/constellations/aur.svg":Eee,"../assets/constellations/boo.svg":See,"../assets/constellations/cas.svg":Pee,"../assets/constellations/cep.svg":Tee,"../assets/constellations/cma.svg":Dee,"../assets/constellations/crb.svg":Bee,"../assets/constellations/cru.svg":Ree,"../assets/constellations/crv.svg":Fee,"../assets/constellations/cyg.svg":$ee,"../assets/constellations/del.svg":Iee,"../assets/constellations/dra.svg":qee,"../assets/constellations/gem.svg":_ee,"../assets/constellations/her.svg":Oee,"../assets/constellations/leo.svg":Uee,"../assets/constellations/lyr.svg":Nee,"../assets/constellations/ori.svg":Qee,"../assets/constellations/peg.svg":jee,"../assets/constellations/per.svg":Gee,"../assets/constellations/sco.svg":zee,"../assets/constellations/sgr.svg":Vee,"../assets/constellations/tau.svg":Jee,"../assets/constellations/uma.svg":Wee,"../assets/constellations/umi.svg":Hee,"../assets/monuments/aboussimbel.webp":Yee,"../assets/monuments/alhambra.webp":Xee,"../assets/monuments/angkor.webp":Kee,"../assets/monuments/arc.webp":Zee,"../assets/monuments/basile.webp":ete,"../assets/monuments/bigben.webp":tte,"../assets/monuments/borobudur.webp":nte,"../assets/monuments/brandebourg.webp":ote,"../assets/monuments/carcassonne.webp":rte,"../assets/monuments/chambord.webp":ste,"../assets/monuments/chichen.webp":ite,"../assets/monuments/citeinterdite.webp":ate,"../assets/monuments/colisee.webp":cte,"../assets/monuments/djenne.webp":lte,"../assets/monuments/eiffel.webp":ute,"../assets/monuments/gizeh.webp":fte,"../assets/monuments/goldengate.webp":dte,"../assets/monuments/himeji.webp":hte,"../assets/monuments/liberte.webp":pte,"../assets/monuments/machupicchu.webp":mte,"../assets/monuments/moais.webp":gte,"../assets/monuments/msm.webp":yte,"../assets/monuments/muraille.webp":bte,"../assets/monuments/neuschwanstein.webp":xte,"../assets/monuments/notredame.webp":vte,"../assets/monuments/pantheon.webp":Mte,"../assets/monuments/parthenon.webp":wte,"../assets/monuments/persepolis.webp":Ate,"../assets/monuments/petra.webp":Cte,"../assets/monuments/pise.webp":kte,"../assets/monuments/pontcharles.webp":Lte,"../assets/monuments/pontdugard.webp":Ete,"../assets/monuments/potala.webp":Ste,"../assets/monuments/sagrada.webp":Pte,"../assets/monuments/saintesophie.webp":Tte,"../assets/monuments/shwedagon.webp":Dte,"../assets/monuments/stonehenge.webp":Bte,"../assets/monuments/tajmahal.webp":Rte,"../assets/monuments/templeduciel.webp":Fte,"../assets/monuments/towerbridge.webp":$te,"../assets/portraits/bach.webp":Ite,"../assets/portraits/balzac.webp":qte,"../assets/portraits/baudelaire.webp":_te,"../assets/portraits/beethoven.webp":Ote,"../assets/portraits/berlioz.webp":Ute,"../assets/portraits/bernhardt.webp":Nte,"../assets/portraits/catherine2.webp":Qte,"../assets/portraits/chopin.webp":jte,"../assets/portraits/curie.webp":Gte,"../assets/portraits/darwin.webp":zte,"../assets/portraits/dumas.webp":Vte,"../assets/portraits/eiffel.webp":Jte,"../assets/portraits/einstein.webp":Wte,"../assets/portraits/elisabeth1.webp":Hte,"../assets/portraits/freud.webp":Yte,"../assets/portraits/galilee.webp":Xte,"../assets/portraits/hugo.webp":Kte,"../assets/portraits/lavoisier.webp":Zte,"../assets/portraits/lincoln.webp":ene,"../assets/portraits/liszt.webp":tne,"../assets/portraits/louis14.webp":nne,"../assets/portraits/lovelace.webp":one,"../assets/portraits/marie-antoinette.webp":rne,"../assets/portraits/marx.webp":sne,"../assets/portraits/mendeleiev.webp":ine,"../assets/portraits/mozart.webp":ane,"../assets/portraits/napoleon.webp":cne,"../assets/portraits/newton.webp":lne,"../assets/portraits/nightingale.webp":une,"../assets/portraits/pasteur.webp":fne,"../assets/portraits/rembrandt.webp":dne,"../assets/portraits/rousseau.webp":hne,"../assets/portraits/sand.webp":pne,"../assets/portraits/shakespeare.webp":mne,"../assets/portraits/sissi.webp":gne,"../assets/portraits/tesla.webp":yne,"../assets/portraits/tolstoi.webp":bne,"../assets/portraits/van-gogh.webp":xne,"../assets/portraits/verne.webp":vne,"../assets/portraits/voltaire.webp":Mne}),Ane={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Cne=(()=>{const e={};for(const[t,n]of Object.entries(wne)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function kne(e){const t=Ane[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Lne(e){const t=kne(e);return t?Cne[t]??null:null}function Ene(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const I7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Sne(e,t,n=I7){const o=Pne(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return e1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return e1("pansophie",a.length?a:i,c=>c.id)}function Pne(){const e=new URLSearchParams(location.search).get("famille");return I7.find(t=>t.famille===e)?.famille??null}function Tne(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Ie()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Dne=3,Bne=5,Rne=45e3;let Rs=!1,$n=!1,Ql=1,Ld=3,$M=0,n0=0,jl=[],Rb=0,Gl=null,Ja=!1,Fb=null,q7=0;const vp=new Set;function Fne(e,t){const n=setTimeout(()=>{vp.delete(n),e()},t);vp.add(n)}function Ed(){for(const e of vp)clearTimeout(e);vp.clear()}const pu=xd({duration:Rne,onExpire:()=>{Rs&&!Ja&&Sd(null)}});function $ne(){const e=C("pa_remain");if(!$n){e.style.display="none";return}const t=Ya(jl);e.textContent=Xa(t),e.style.display="",Y.showDiamonds(t)}function IM(){Ss("pa_lives",Ld,$n?It:3),$ne()}function qM(){return no("#pa_props .pa-prop")}function _7(e){const t=e?Lne(e):null,n=t?.cadre===!0;C("pa_play").classList.toggle("avec-portrait",t!==null),C("pa_portrait").classList.toggle("encadre",n),C("pa_question").classList.toggle("sr-only",n);const o=C("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Ene(e.famille)}function O7(){if(!Rs)return;Ed();const e=Sne(Ql,Fb);Gl=e,Fb=e.famille,Ja=!1,C("pa_question").textContent=e.question,_7(e);const t=C("pa_props");re(t),Tne(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Sd(r)),t.append(r)}),q7=performance.now(),pu.resume()}function Sd(e){if(!Rs||Ja||!Gl)return;Ja=!0,pu.pause();const t=Gl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of qM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(Y.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&xt.mesurer("pansophie",Math.round(performance.now()-q7)),n){n0++;const r=Ql*($n?1:Gi(n0));$M+=r,$n||Rb++,sc({gain:r,anchor:C("pa_lecture"),combo:n0,perfect:!0})}else n0=0,Ld--;$n&&jl.push(n),IM(),$n||(Ql=Math.min(Bne,1+Math.floor(Rb/Dne))),Fne(Ine,n?Tl:ys)}function Ine(){if(!Rs||!Ja)return;($n?ls(jl)||Y.ecoule:Ld<=0)?qne():O7()}function qne(){Rs=!1,pu.stop(),Ed();const e=$n&&!Y.ecoule&&ou(jl);tc("pa_result",e),$n?(Y.report(e),C("pa_finalScore").textContent=`${jl.filter(Boolean).length} / ${Ui}`,C("pa_finalLevel").textContent=""):(C("pa_finalScore").textContent=`Score ${$M}`,C("pa_finalLevel").textContent=`Niveau ${Ql}`),C("pa_result").classList.add("show")}function U7(){C("pa_question").textContent="",re(C("pa_props")),_7(null)}function $b(){Ed(),$n=Y.active,Ql=$n?Y.level:1,Ld=$n?It:3,$M=0,n0=0,jl=[],Rb=0,Gl=null,Ja=!1,Fb=null,Rs=!0,U7(),C("pa_intro").classList.remove("show"),C("pa_play").style.display="",C("pa_result").classList.remove("show"),IM(),pu.start($n),O7()}function _ne(){Rs=!1,pu.stop(),Ed(),C("pa_play").style.display="none",C("pa_intro").classList.add("show"),C("pa_result").classList.remove("show"),U7(),Ql=1,Ld=3,$n=!1,IM()}function One(){Rs=!1,pu.stop(),Ed(),C("pa_result").classList.remove("show")}function Une(){Sd(null)}function Nne(){if(!Gl)return;const e=qM().find(t=>t.textContent===Gl?.bonne)??null;e&&Sd(e)}let YA=!1;function Qne(){YA||(YA=!0,C("pa_goBtn").addEventListener("click",$b),ic("pa_againBtn",$b),cr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return C("pa_result").classList.contains("show")?(e.preventDefault(),C("pa_againBtn").click(),!0):C("pa_intro").classList.contains("show")?(e.preventDefault(),C("pa_goBtn").click(),!0):!1;if(!Rs||Ja||!/^[1-4]$/.test(e.key))return!1;const t=qM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Sd(t),!0):!1},{section:"pansophie"}))}const jne={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:_ne,stop:One,begin:$b,passer:Une,reussir:Nne},Ae={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},Gne=-Math.SQRT1_2,zne=-Math.SQRT1_2,o0=Ae.vitesse*Ae.duree+1;function Vne(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<o0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const k=-x-Math.sqrt(w);k>1e-6&&k<g&&(g=k,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=o0){g=o0-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(o0);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const w=(s-e.cx)/e.R,k=(i-e.cy)/e.R,E=a*w+c*k;a-=2*E*w,c-=2*E*k,u.coups.push({s:f,ang:Math.atan2(k,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function N7(e,t=Ae.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=Vne(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Jne(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function Q7(e){return e<0||e>=Ae.duree?0:Math.pow(1-e/Ae.duree,1.6)}function j7(e){const t=Ae.clapotis;return[{delai:0,nb:Ae.anneaux,ecart:Ae.ecart,amp0:1,k0:0},{delai:e.retour/Ae.vitesse,nb:t.anneaux,ecart:Ae.ecart*t.ecart,amp0:t.part*(1-Ae.amorti),k0:2}]}function G7(e,t){const n=Q7(t);if(n<=0)return[];const o=[],r=Ae.vitesse;for(const s of j7(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>o0)continue;const u=Ae.encre*s.amp0*Math.pow(Ae.decroit,i)*n;if(u<.004)continue;const f=Math.max(Ae.traitMin,Ae.trait*(1-Ae.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function Wne(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ae.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of G7(e,t)){for(let m=0;m<r;m++)c[m]=Jne(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*Gne+y.uy*zne;if(x*=1-Ae.reflets*.5*A,A>.15){const w=Ae.filet;n(!0,d*.9,Math.min(1,Ae.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function Hne(e,t){const n=Ae.cases,o=Ae.tau,r=Ae.vitesse,s=1-Ae.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of G7(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ae.encre*.3)))*Ae.flex;return i}function Yne(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function Xne(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/Ae.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,k,E,L,T)=>{h[w]=k-t/2,p[w]=E-t/2,m[w]=L,g[w]=T},b=(w,k,E,L)=>y(w,k+s*Math.cos(L),E+s*Math.sin(L),-Math.cos(L),-Math.sin(L)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let k=w*d,E=0;for(;E<7&&k>=M[E];)k-=M[E++];E===0?y(w,s+k,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+k/s):E===2?y(w,o,s+k,-1,0):E===3?b(w,o-s,r-s,k/s):E===4?y(w,o-s-k,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+k/s):E===6?y(w,0,r-s-k,1,0):b(w,s,s,Math.PI+k/s)}const x=(w,k,E)=>w<s?-c*(s-w)/s:w>k-s?E+c*(w-(k-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const k=w.x+t/2,E=w.y+t/2,L=w.cote===0?x(k,o,i):w.cote===1?i+c+x(E,r,a):w.cote===2?i+a+2*c+x(o-k,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(L/u*f)%f+f)%f}}}const Fu=1e3/240;function Kne(e,t){const n=Ae.cadre,{n:o,pas:r}=t,s=Math.ceil(Ae.duree/Fu),i=new Float32Array((s+1)*o),a=1-Ae.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let w=-u;w<=u;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of j7(e))if(Number.isFinite(w.delai))for(let k=0;k<w.nb;k++){const E=w.amp0*Math.pow(Ae.decroit,k),L=w.delai+k*w.ecart;for(const T of e.rais)for(const P of T.bords){const S=L+P.s/Ae.vitesse;if(S>=Ae.duree)break;const F=Math.round(S/Fu)*o,B=t.indice(P),$=E*Q7(S)*Math.pow(a,P.b);for(let I=-u;I<=u;I++){const R=F+(B+I+o)%o;i[R]=i[R]+$*f[I+u]}}}const d=Fu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let P=0;P<o;P++){const S=y[P],F=(y[(P+o-1)%o]-2*S+y[(P+1)%o])/(r*r);b[P]=(2*S-g[P]*(1-m)+d*d*(h*F-p*p*S))/(1+m)+i[(w-1)*o+P]*d}const k=Math.min(1,Math.max(0,(Ae.duree-w*Fu)/n.fin)),E=k*k*(3-2*k),L=w%2===0;for(let P=0;P<o;P++){const S=b[P]*E;Math.abs(S)>A&&(A=Math.abs(S)),L&&(x[w/2*o+P]=S)}const T=g;g=y,y=b,b=T}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:Fu*2,lignes:M,table:x}}function Zne(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let D0=0,Qh=!1;function z7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function _M(){Qh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function V7(){D0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(D0),D0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),_M()}function J7(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let ih=null;function W7(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(ih?.cle===i)return ih;const a=Xne(e,r,s);return ih={cle:i,contour:a,ondulation:Kne(n??N7(e),a)},ih}function eoe(){if(z7())return;const e=J7();e&&W7(e.scene,e.cadre)}function toe(){if(V7(),z7())return!1;const e=J7();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=N7(e.scene),{contour:p,ondulation:m}=W7(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,k=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Qh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const L=()=>{d.beginPath();for(let B=0;B<p.n;B++){const $=g[B],I=p.x[B]+p.nx[B]*$,R=p.y[B]+p.ny[B]*$;B===0?d.moveTo(I,R):d.lineTo(I,R)}d.closePath()},T=new Map,P=(B,$,I,R,O,U,V)=>{if(I<.004)return;const W=Math.min(1,Math.round(I*48)/48);if(W<=0)return;const ee=`${B?1:0}|${$.toFixed(2)}|${W}`;let te=T.get(ee);te||(te={papier:B,w:$,a:W,pts:[]},T.set(ee,te)),te.pts.push(R,O,U,V)},S=performance.now(),F=()=>{const B=performance.now()-S;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),B>=Ae.duree){D0=0,n.classList.remove("sur-echo"),_M();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),Qh&&(Zne(m,B,g),L(),d.clip()),T.clear(),Wne(h,B,P),d.lineCap="butt",d.lineJoin="round";for(const ee of T.values()){d.strokeStyle=ee.papier?xn(k,ee.a):xn(b,ee.a),d.lineWidth=ee.w,d.beginPath();const te=ee.pts;let ke=NaN,N=NaN;for(let Q=0;Q<te.length;Q+=4)(te[Q]!==ke||te[Q+1]!==N)&&d.moveTo(te[Q],te[Q+1]),ke=te[Q+2],N=te[Q+3],d.lineTo(ke,N);d.stroke()}d.restore(),Qh&&(L(),d.strokeStyle=xn(A,1),d.lineWidth=w,d.stroke());const $=n.getBoundingClientRect(),I=$.width/s.width||1,R=($.left+$.width/2-r.left)*c-u,O=($.top+$.height/2-r.top)*c-f,U=($.width-M*I)/2*c,V=Hne(h,B),W=Ae.contour;d.beginPath();for(let ee=0;ee<=W;ee++){const te=-Math.PI+2*Math.PI*ee/W,ke=U-Yne(V,te)*I;ee===0?d.moveTo(R+ke*Math.cos(te),O+ke*Math.sin(te)):d.lineTo(R+ke*Math.cos(te),O+ke*Math.sin(te))}d.closePath(),d.strokeStyle=xn(b,1),d.lineWidth=M*I*c,d.stroke(),D0=requestAnimationFrame(F)};return F(),!0}const noe=[[2e3,3200],[3400,5e3],[5200,6800]],XA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let Mp="A",Ms=0,Pr="idle";function Fr(e){Pr=e,C("pstage").dataset.phase=e}let KA=0,zl=3,as=0,Ut=!1,r0=1,Ki=0,jh=0,Wa=[],Ib=[];const wp=new Set;function OM(e,t){const n=setTimeout(()=>{wp.delete(n),e()},t);wp.add(n)}let Gh=null;function H7(e,t){UM(),Gh=setInterval(e,t)}function UM(){Gh!==null&&(clearInterval(Gh),Gh=null)}function Fs(){for(const e of wp)clearTimeout(e);wp.clear(),UM()}function ooe(){if(Ut){const e=XA[Y.level-1]??XA[0],t=Ib[Math.min(Ib.length-1,as)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return as<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:as<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function roe(){const e=D("pRemain");if(!e)return;if(!Ut){e.style.display="none",e.textContent="";return}const t=Ya(Wa);e.textContent=Xa(t),e.style.display="",Y.showDiamonds(t)}function NM(){C("pHudRounds").textContent=String(as);const e=D("pHudRoundsWrap");e&&(e.style.display=Ut?"none":""),Ss("pLives",zl,Ut?It:3),roe()}function Y7(){toe()||Ta(C("pwave"),"go")}function soe(){Ta(C("psquare"),"pulse")}function ml(e){return(e/1e3).toFixed(2).replace(".",",")}function QM(){Fs(),Fr("countdown");const e=ooe();Mp=e.blind?"B":"A",r0=e.mul,Ki=e.tol,Ms=e.lo+Math.floor(Ie()*(e.hi-e.lo+1)),C("pstart").style.display="none",C("pHud").style.display="",C("presult").classList.remove("show"),C("pstage").classList.add("show"),C("psquare").classList.remove("pulse"),C("pinstr").textContent=Ut?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;C("pnum").textContent=String(t),H7(()=>{t--,t>=1?(C("pnum").textContent=String(t),eoe()):(UM(),ioe())},Ut?1e3:760)}function ioe(){Fr("target"),C("pinstr").textContent="",C("psquare").classList.remove("pulse"),C("pnum").textContent=Mp==="A"?ml(0):"",Y7();const e=Date.now();Mp==="A"&&H7(()=>{const t=Date.now()-e;t<Ms&&(C("pnum").textContent=ml(t))},40),OM(aoe,Ms)}function aoe(){Fs(),Fr("wait"),Mp==="A"&&(C("pnum").textContent=ml(Ms)),soe(),OM(()=>{C("pnum").textContent="",Fr("ready")},600)}function ZA(){if(Pr==="ready")Fr("running"),C("pnum").textContent="",Y7(),KA=Date.now();else if(Pr==="running")Fr("result"),jM(Date.now()-KA);else return!1;return!0}function coe(e,t){const n=C("prows");re(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function loe(e,t,n,o){const r=C("prows");re(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${ml(Ms)} s · toi ${ml(n)} s · écart ${i}${ml(Math.abs(o))} s${a}`,r.append(s,c)}function jM(e){Fs();const t=e-Ms,n=Math.abs(t)/Ms;let o,r="";if(Ki>0){const i=Math.abs(t);i<=Ki*.2?(o="Parfait",r="good"):i<=Ki*.4?(o="Excellent",r="good"):i<=Ki*.7?o="Bien":i<=Ki?o="Presque":o="Loin"}else n<=.04*r0?(o="Parfait",r="good"):n<=.08*r0?(o="Excellent",r="good"):n<=.15*r0?o="Bien":n<=.25*r0?o="Presque":o="Loin";as++;const s=o!=="Loin";if(Y.signaler(s?"manche-gagnee":"manche-ratee"),s&&xt.mesurer("parfait",Math.abs(t)),s?(jh++,sc({scoreEl:C("pHudRounds"),scoreValue:as,host:C("pHud"),combo:Ut?0:jh,anchor:C("psquare"),perfect:o==="Parfait",tone:"good"})):(jh=0,zl--,rc(C("pHud"))),Ut&&Wa.push(s),NM(),Ut){const i=Ki*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));coe(s,a)}else loe(o,r,e,t);if(C("pstage").classList.remove("show"),C("presult").classList.add("show"),C("pinstr").textContent="",Ut){OM(()=>{ls(Wa)?X7():QM()},ys);return}C("pnextBtn").textContent=zl<=0?"Voir le score":"Suivant"}function X7(){Fs(),_M(),Ut||C("presult").classList.remove("show");const e=Ut&&ou(Wa);tc("pOver",e),Ut?(Y.report(e),C("pOverScore").textContent=`${Wa.filter(Boolean).length} / ${Ui}`):C("pOverScore").textContent=`${as} instants saisis`,C("pOver").classList.add("show")}function uoe(){Fs(),Fr("idle"),zl=3,as=0,Wa=[],NM(),C("pHud").style.display="none",C("pOver").classList.remove("show"),C("pstart").style.display="",C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pnum").textContent="",C("pinstr").textContent="",C("psquare").classList.remove("pulse")}function foe(){Fs(),V7(),Fr("idle"),C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pOver").classList.remove("show"),C("pHud").style.display="none",C("pstart").style.display="",C("pnum").textContent="",C("pinstr").textContent="",C("parfait").classList.remove("pdefi")}function qb(){Ut=Y.active,Wa=[],zl=Ut?It:3,as=0,jh=0,Ib=Jt(noe),C("parfait").classList.toggle("pdefi",Ut),NM(),QM()}let e6=!1;function doe(){e6||(e6=!0,C("pgoBtn").addEventListener("click",qb),C("pnextBtn").addEventListener("click",()=>{zl<=0?X7():QM()}),ic("pOverAgain",()=>{C("pOver").classList.remove("show"),qb()}),er("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||ZA()&&e.preventDefault()}),cr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Pr!=="ready"&&Pr!=="running"?!1:(e.preventDefault(),ZA(),!0),{section:"parfait",allowWhileTyping:!0}),fx(()=>{Pr!=="idle"&&Fs()}))}function hoe(){!Ut||Pr==="idle"||Pr==="result"||(Fs(),Fr("result"),jM(Ms*3))}function poe(){!Ut||Pr==="idle"||Pr==="result"||(Fs(),Fr("result"),jM(Ms))}const moe={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:uoe,stop:foe,begin:qb,passer:hoe,reussir:poe},goe=.995,_b=e=>parseFloat(e)||0;function Ap(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){Ap(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&Ap(n,t))}return t}function yoe(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+_b(t.borderTopWidth),{bas:o}=Ap(e,{haut:1/0,bas:n});return o>n?o-n+_b(t.paddingBottom):0}function boe(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?_b(getComputedStyle(n).paddingBottom):0)}function xoe(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=Ap(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function voe(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=boe(e),o=yoe(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=goe)return;const s=Math.round(xoe(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let t6=!1;function Moe(){if(t6)return;t6=!0;const e=no(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=voe(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||HX(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Tn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Hi=1/240,n6=.25,woe=12;class K7{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Tn.longueur*o/Tn.segments;this.reprendre(Array.from({length:Tn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>n6&&(this.t=t-n6);this.t+Hi<=t;)this.t+=Hi,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Tn.segments,i=Tn.longueur*n/s,a=Math.max(0,1-Tn.air*Hi),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Tn.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Hi*Hi,f.y+=h+Tn.poids*n*Hi*Hi}for(let u=0;u<woe;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Us=e=>Math.round(e*100)/100;function Z7(e){if(e.length<2)return"";const t=e;let n=`M${Us(t[0].x)} ${Us(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Us(t[r].x)} ${Us(t[r].y)} ${Us(s.x)} ${Us(s.y)}`}const o=t[t.length-1];return`${n}L${Us(o.x)} ${Us(o.y)}`}function Aoe(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Tn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(Z7(t))),e.beginPath(),e.arc(r.x,r.y,Tn.epais*Tn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Hc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},zh={tenu:0,souplesse:.5,suit:1.4},s0=[12,18.5],Coe=12-2.6,fo={trait:1,tranche:.7,ecrit:.6},Cp=new WeakSet,Ob=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return Cp.add(n),n},ah=([e,t])=>[24-e,t],GM=e=>{const t=[ah(e[0]),ah(e[1]),ah(e[2]),ah(e[3])];return Cp.has(e)&&Cp.add(t),t},koe=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],o6=[koe,Ob([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Ob([12,20.8],[12,16.2])],r6=[Ob([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],kp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],s6=[GM(kp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Loe=[[12,20.8],[12,22.4]],Eoe=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],eT=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Soe=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},tT=e=>e*e*(3-2*e),i6=e=>Math.max(0,Math.min(1,e));function tg(e,t){const n=[];for(const o of e){const r=Cp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(eT(o,s/r))}return t&&n.pop(),n}function nT(e){const t=i6(Math.abs(e-s0[0])/Coe);return tT(i6((t-zh.tenu)/(1-zh.tenu)))**zh.souplesse}function oT([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-s0[0],s=t-s0[1],i=Math.cos(o),a=Math.sin(o);return[s0[0]+r*i-s*a,s0[1]+r*a+s*i]}const ng=(e,t)=>oT(e,t*nT(e[0]));function Poe(){const e=kp[0],t=e[3],n=Soe(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Hc.descente];return[r,[r[0],r[1]+Hc.galbeCol],[t[0]+n[0]/o*Hc.galbeEcrit,t[1]+n[1]/o*Hc.galbeEcrit],t]}const rT=Poe(),Toe=GM(rT);function a6(e,t){const n=t*nT(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(oT(eT(e,s),n*s**zh.suit))}return o}function sT(e,t){const n=(c,u,f=!1)=>({pts:tg(c,f).map(d=>ng(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:tg(c.map(GM),f).map(d=>ng(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:tg([c],!1).map(f=>ng(f,-t)),k:u,ferme:!1}),s=[n(o6,fo.trait,!0),o(o6,fo.trait,!0),...r6.map(c=>n([c],fo.tranche)),...r6.map(c=>o([c],fo.tranche)),...kp.slice(1).map(c=>n([c],fo.ecrit)),...s6.slice(1).map(c=>r(c,fo.ecrit))],i=a6(rT,e),a=a6(Toe,-t);return{pages:s,ecrits:[n([kp[0]],fo.ecrit),r(s6[0],fo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function iT(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*tT(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const c6=e=>Math.round(e*1e3)/1e3;function Zr(e,t=!1){return"M"+e.map(n=>`${c6(n[0])} ${c6(n[1])}`).join("L")+(t?"Z":"")}const Gr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},l6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],u6=1.5*24/Gr.taille,f6=[12,22.4],Doe=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Boe=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function d6(e,t=!1){const n={dy:0,aile:0,reflets:l6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Gr.soufflePeriode)*Boe(0,.8,e);n.dy=-3*o,n.aile=Gr.pages*o;const r=e-Gr.premierReflet;if(r>=0){const s=r%Gr.periode;l6.forEach((i,a)=>{const c=(s-a*Gr.refletEcart)/Gr.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Doe(c)*(i.a-i.de),long:Gr.refletLong*i.l})})}return n}let Ub=!1,h6=0,ch=!1;const lh=new K7;let Vh=null;function Roe(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Gr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Foe(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let p6=0;function Foe(e,t){if(t===p6)return;p6=t;const n=sT(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Zr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Zr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Zr(iT(i,u6,u6*fo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Zr(n.gomme,!0))}function $oe(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:f6[0]+a.x*o,y:f6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",Z7(r)),s?.setAttribute("stroke-width",String(Tn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Tn.epais*Tn.noeud*o))}function Ioe(e){Vh=e}function qoe(e,t){if(e&&!Ub&&(h6=t,ch=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Vh&&!ch?lh.reprendre(Vh,{x:0,y:0},0):lh.pendre({x:0,y:0},0),Vh=null),Ub=e,!e)return;const n=(t-h6)/1e3;Roe(d6(n,ch)),ch||lh.avancer(n,o=>({x:0,y:d6(o).dy})),$oe(lh.points())}function _oe(){Ub=!1}const Ko={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},aT="http://www.w3.org/2000/svg",Ooe="retour",$u="RETOUR",Ha=11,m6=1.3,Uoe=.2*11,Noe=[3.7,13,22.1,32.1,42.5,52.5],Qoe=56.2,cT=e=>e*e*(3-2*e),g6=e=>1-(1-e)**3,Yc=e=>Math.max(0,Math.min(1,e)),Nb=e=>e*Math.PI/180;function joe(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function Goe(){return Math.min(Ko.largeur,Ko.largeur*(1-Math.cos(Nb(Ko.ouverture))))}function y6(e,t){const n=Ko,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Ha+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*Goe(),vy:a+n.fuiteY*n.hauteur}}function zoe(e,t){const n=Ko,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Ha};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Ha};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Voe(e,t,n,o){const r=Ko;if(o<0)return{x:e.lettres[t],y:Ha,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Yc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-cT(Yc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function i0(e){return{angle:Ko.ouverture,lettres:e.lettres.map(t=>({x:t,y:Ha,sx:1,sy:1,opacite:1,dedans:!1}))}}function lT(e){return Math.max(...e.map((t,n)=>n*Ko.decalage+t.duree))}function Joe(e){const t=Ko;return lT(e)+t.fermeture*1.9+t.tenue+t.reouverture}function Woe(e,t,n){const o=Ko,r=lT(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return i0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Voe(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Ha,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Yc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Yc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=Yc((n-a)/o.reouverture);return{angle:o.ouverture*g6(u),lettres:e.lettres.map(f=>({x:f,y:Ha-o.revient*(1-g6(u)),sx:1,sy:1,opacite:cT(Yc(u*1.4-.25)),dedans:!1}))}}function To(e,t){const n=document.createElementNS(aT,e);return n.setAttribute("class",t),n}function Ns(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Hoe=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Yoe(e){const t=Ko;re(e),e.setAttribute("aria-label",Ooe);const n=document.createElementNS(aT,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=To("clipPath",""),r="porteRetourCoupe";o.id=r;const s=To("rect","");o.append(s);const i=To("rect","porte-embrasure"),a=To("g","porte-lettres"),c=To("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...$u].map(T=>{const P=To("text","porte-lettre");return P.textContent=T,P}),f=To("path","porte-trait"),d=To("path","porte-trait"),h=To("circle","porte-poignee"),p=To("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Noe,g=Qoe;function y(){const T=To("text","porte-lettre porte-mesure");n.append(T);const P=F=>(T.textContent=F,T.getComputedTextLength?.()??0),S=P($u);if(S>0){const F=Number.parseFloat(getComputedStyle(T).letterSpacing),B=Number.isFinite(F)?F:Uoe;g=S-B,m=[...$u].map(($,I)=>P($u.slice(0,I))+(P($u[I])-B)/2)}T.remove()}let b=y6(g,m),M=[],x=0;function A(){b=y6(g,m),M=b.lettres.map((S,F)=>zoe(b,F)),x=Joe(M);const T=t.perspective*t.largeur*Math.sin(Nb(t.ouverture)),P=b.yB+T+t.trait;Ns(n,{viewBox:`0 0 ${b.large} ${P}`,width:b.large*m6,height:P*m6})}function w(T){const{x0:P,xR:S,yT:F,yB:B}=b,$=Nb(T.angle),I=S-t.largeur*Math.cos($),R=t.perspective*t.largeur*Math.sin($),O=Math.max(0,Math.min(I,S)-P);Ns(i,{x:P,y:F,width:O,height:t.hauteur}),Ns(s,{x:P-30,y:F-3,width:O+30,height:t.hauteur+6}),Ns(d,{d:`M${S} ${F}L${S} ${B}L${I} ${B+R}L${I} ${F-R}Z`}),Ns(f,{d:joe(P,S,I,F,B)});const U=Math.abs(S-I)/t.largeur,V=.2,W=I+(S-I)*V,ee=F-R*(1-V),te=ee+(B+R*(1-V)-ee)*t.poigneeY,ke=U>=.2;Ns(h,{cx:W,cy:te,r:t.poigneeEpais*.75,opacity:ke?1:0}),Ns(p,{x1:W,y1:te,x2:W+(Math.sign(S-I)||1)*t.poignee*U,y2:te,"stroke-width":t.poigneeEpais,opacity:ke?1:0}),u.forEach((N,Q)=>{const H=T.lettres[Q],X=H.dedans?c:a;N.parentNode!==X&&X.append(N),Ns(N,{transform:`translate(${H.x} ${H.y}) scale(${H.sx} ${H.sy})`,opacity:H.opacite})})}let k=0,E=!1;const L=Ni({step(){k+=1},draw(){const T=k*1e3/ro-t.premier,P=T<0?-1:T%t.periode,S=P<0||P>=x;S&&E||(E=S,w(S?i0(b):Woe(b,M,P)))}});return A(),w(i0(b)),{demarrer(){y(),A(),w(i0(b)),k=0,E=!0,!Hoe()&&!L.running&&L.start()},arreter(){L.stop(),w(i0(b))}}}const Lp="http://www.w3.org/2000/svg",Pf=" ",cs={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Xoe={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},a0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let Ai=!1,Tf=null,Vl="pixele",Ws=null,ga="",zM=null,uT=()=>{};function le(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Iu(e,t,n){const o=document.createElementNS(Lp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const In=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),_i=(e,t,n)=>`${In(e)} ${e>1?n:t}`;function Ep(e,t,n){const o=le("p","carnet-legende");return o.append(le("b","",t),n),e.append(o),o}const Koe=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Zoe(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),le("small","","min")),e.append(o,le("small","","s"))}const ere=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function tre(){const e=le("div","carnet-vol"),t={duree:l0(hP),score:l0("zephyr"),distance:l0(dP)},n=xt.dernierVol;for(const[o,r]of Koe){const s=t[o],i=le("div","carnet-vol-case");i.append(le("div","carnet-etq",r));const a=le("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Zoe(a,s):o==="distance"?a.append(In(s),le("small","","m")):a.textContent=In(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=le("div",u?"carnet-suite battu":"carnet-suite"),d=le("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=le("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?ere(c):o==="distance"?`${In(c)} m`:In(c);f.append(d,le("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${Pf}: ${p}`)),i.append(f)}e.append(i)}return e}function nre(){const{n:e,nuls:t}=xt.vols;if(e===0)return null;const n=`sur${Pf}${In(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${In(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return le("div","carnet-nuls",o)}function fT(e,t,n=!1){const o=le("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=le("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(le("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&ga&&(ga="",Sp()),VM(e),C("carnetFermer").focus({preventScroll:!0})}),o}function dT(){const e=new Map(pr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:xt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function ore(e){if(e==="pixele"){const t=dT().titres.length;return["films",t>0?_i(t,"titre","titres"):"titres"]}if(e==="carte"){const t=xt.reconnus("carte").length;return["pays",t>0?_i(t,"pays","pays"):"pays"]}return null}const rre=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function sre(){const e=le("div","carnet-liste");for(const t of bl){const n=xt.niveaux(t),o=le("div",t===Vl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=le("button","carnet-jeu-nom",Jy[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Vl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${Jy[t]}, ${_i(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=le("span","carnet-jeu-tete");i.append(r);const a=ore(t);a&&i.append(fT(a[0],a[1]));const c=le("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(le("i",rre(u)));o.append(i,c),o.addEventListener("click",()=>cre(t)),e.append(o)}return e}function ire(e,t){const{haut:n,rayon:o,bord:r}=a0,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*a0.pas],c=document.createElementNS(Lp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(Iu("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(Iu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/a0.grains-.1}`}));else{const m=u.gagnes>0;c.append(Iu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Iu("circle","carnet-coeur",{cx:d,cy:h,r:a0.coeur}))}const p=Iu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function hT(){const e=D("carnetMontee");e&&(re(e),e.append(ire(xt.niveaux(Vl),e.clientWidth||a0.largeur)))}const qu=e=>`moy. ${In(e/1e3,1)}${Pf}s`,are={pixele:qu,memoire:qu,carte:qu,compte:qu,pansophie:qu,code:e=>`${In(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Pf}${In(e/1e3,2)}${Pf}s`};function pT(){const e=C("carnetDetail");re(e);const t=le("div","carnet-anneaux");t.id="carnetMontee";const n=le("div","carnet-chiffres");for(const o of xt.niveaux(Vl)){const r=le("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(le("span","",_i(o.joues,"joué","joués")),le("span","",_i(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(le("b","",are[Vl](o.moyenne)))),n.append(r)}e.append(t,n),hT()}function cre(e){Vl=e;for(const t of no(".carnet-jeu",C(cs.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}pT()}function lre(){const e=C(cs.stats);re(e);const t=le("div","carnet-sous-vol"),n=nre();n&&t.append(n),t.append(fT("jour","vol du jour",!0));const o=le("div","carnet-tete-vol");o.append(tre(),t);const r=le("div","carnet-jeux"),s=le("div","carnet-detail");s.id="carnetDetail",r.append(sre(),s),e.append(o,r),pT()}function ure(){const e=C(cs.films);re(e);const{titres:t,annees:n}=dT();if(t.length===0){Ep(e,"Aucun titre",` reconnu sur ${In(pr.length)}`),e.append(le("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}Ep(e,_i(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${In(pr.length)}`);const o=le("div","carnet-films");for(const r of t.slice().reverse()){const s=le("div","carnet-film");s.append(le("span","carnet-titre",r),le("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function fre(e){const t=XP(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(Lp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(Lp,"path");return c.setAttribute("d",t.d),a.append(c),a}function Sp(){const e=C(cs.pays);re(e);const t=new Set(xt.reconnus("carte")),n=Ws?Ws.filter(i=>t.has(i.fr)).length:t.size,o=Ws?` sur ${In(Ws.length)}`:"",r=n>0?Ep(e,_i(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):Ep(e,"Aucun pays",` reconnu${o}`);if(ga&&t.has(ga)&&r.append(` · ${ga}`),!Ws)return;const s=le("div","carnet-pays carnet-corps");for(const i of Ws){if(!t.has(i.fr)){const c=le("div","carnet-case");c.append(le("span","carnet-point")),s.append(c);continue}const a=le("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(fre(i)),a.addEventListener("click",()=>{ga=i.fr;const c=e.scrollTop;Sp(),e.scrollTop=c}),s.append(a)}e.append(s)}function dre(){const e=C(cs.jour);re(e);const t=le("div","carnet-jour"),n=hi.resultat(),o=le("div","carnet-ligne");n.essais===0?o.append(le("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${In(n.meilleur)}`:"Aucun vol fini",le("span","",` · ${_i(n.essais,"essai","essais")}`));const r=le("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{Pp(),hi.armer(),uT()}),t.append(le("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function VM(e,t=!0){const n=cs[e??"stats"],o=cs[Tf??"stats"],r=C(n);if(!(n===o&&r.classList.contains("ouverte"))){C("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(cs)){const i=C(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Tf=e,C("carnetTitre").textContent=Xoe[e??"stats"]}}function b6(){const e=Tf;e&&(VM(null),C(cs.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function hre(){return Ai}function JM(e){qoe(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function pre(){const e=D("carnet");Ai||!e||(Ai=!0,ga="",lre(),ure(),Sp(),dre(),Ws||YP().then(t=>{Ws=t,Ai&&Sp()},()=>{}),VM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),zM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function Pp(e=!1){if(!Ai)return;Ai=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),zM?.arreter(),_oe(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function mre(e){uT=e;const t=C("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&pre()}),zM=Yoe(C("carnetFermer")),C("carnetFermer").addEventListener("click",()=>{Tf?b6():Pp(!0)}),window.addEventListener("resize",()=>{Ai&&hT()}),cr(n=>!Ai||n.key!=="Escape"?!1:(Tf?b6():Pp(!0),!0),{section:"home",priority:1})}const uh={fenetre:450,appui:120,lent:400};function x6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class gre{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>uh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/uh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-uh.fenetre&&r.t<=t-uh.appui);return o.length?x6(o):n.length?x6(n):null}}const Jh=3e3,mT=1.2,Qb=60,Qs=20,zr=.75,Df=42*zr,gT=23*zr;function yre(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const bre=(()=>{const e=yre(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<Jh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Df/zr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*zr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*zr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*zr});else{const c=(25+e()*33)*zr,u=(9+e()*9)*zr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function xre(e,t){return((e.x-t)%Jh+Jh)%Jh-Qb}function yT(e,t){const n=[];for(const o of bre){const r=xre(o,e);r<-Qb||r>t+Qb||n.push({...o,x:r})}return n}function v6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function M6(e,t,n,o){for(const r of yT(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+gT;e.fillStyle=Ke;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Df,i+c*a),e.lineTo(s+Df/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=J,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")v6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*zr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&v6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const wc=.5;class vre{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Qs)*wc),u=Math.ceil((n+2*Qs)*wc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(wc,0,0,wc,Qs*wc,Qs*wc),a.globalAlpha=1,a.clearRect(-Qs,-Qs,t+2*Qs,n+2*Qs),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),M6(a,n,t,o)):M6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Ne=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Jl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Wl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Mre=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function bT(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const xo={descente:56,remontee:38,pose:40},Pd=(()=>{let e=0;const t={};for(const n of Object.keys(xo))t[n]=e,e+=xo[n];return t.fin=e,t})(),wre=Pd.fin,w6=440,A6=22,Are=.82;function xT(e,t){const n=Pd,o=-t*Are;if(e<n.remontee){const r=e/xo.descente;return w6+(o-w6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/xo.remontee;return o+(A6-o)*Wl(r)}if(e<n.fin){const r=(e-n.pose)/xo.pose;return A6*(1-Wl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Cre(e,t){const n=bT(),o=Pd;if(n.saut=xT(e,t),e<o.remontee){const r=e/xo.descente,s=Ne((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/xo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Ne(r),n.sy=.96+.04*Ne(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/xo.pose,s=1-Ne(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function kre(e,t){const n=Pd,o=[],r=xT(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Ne(e/xo.descente*1.6):1-Ne((e-n.remontee)/xo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(xo.remontee+xo.pose);o.push([0,1/(1+Math.max(0,r)/70),Ne((s-.4)/.6)])}return o}const Ac=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Lre(e){const t=(e%400+400)%400;let n=0;for(;n+1<Ac.length&&Ac[n+1][0]<=t;)n++;const o=Ac[(n+Ac.length-1)%Ac.length][1],[r,s]=Ac[n],i=Ne((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function C6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const jb=170,vT=300,Wh=34;function Ere(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(C6(e%197),C6(e%431-14)),peur:0,regard:Lre(e),rieur:!1};if(t&&e>=jb){const r=(e-jb)%vT;if(r<10){const s=Ne(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<Wh){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<Wh+10){const s=Math.sin(Math.PI*(r-Wh)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const En={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},WM=Math.PI/2;function Sre(e){return-WM*Mre((e-En.rotation)/En.rotationDuree)}const Pre=!1;function MT(e,t){return 0}function Tre(e){const t=(n,o)=>({k:Jl(n/En.flecheTrace),alpha:1-Ne((n-o)/14)});if(e>=En.fleche&&e<En.flecheFin+14)return t(e-En.fleche,En.flecheFin-En.fleche);if(e>=En.rappel){const n=(e-En.rappel)%En.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function wT(e){return e===270||e===-90?1:-1}const Zi={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function AT(e,t=Math.random){const n=()=>({tours:Math.min(Zi.toursMax,Math.floor(t()*(Zi.toursMax+1)))+.25,duree:Math.round(Zi.dureeMin+t()*(Zi.dureeMax-Zi.dureeMin))});return{oiseau:{...n(),tours:Zi.oiseau},lettres:Array.from({length:e},n)}}function Dre(e){return 1-(1-Math.max(0,Math.min(1,e)))**Zi.freinage}function CT(e,t,n=.25){return t*n*4*WM*(1-Dre(e))}const kT={ecart:5};function Bre(e){return Math.max(0,...e.lettres.map((t,n)=>n*kT.ecart+t.duree))}function Rre(e,t,n,o){return CT((t-e*kT.ecart)/o.duree,n,o.tours)}const Gb=34;function Fre(e,t,n){return(e+t*WM)*(1-Wl(n/Gb))}const $re=34;function Ire(e,t,n){if(!(n||!(t>=0&&t<$re))){if(t<7){const o=Jl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const Tp=60;function qre(e){return e===null||e<=0?1:1-2*Ne((e-10)/35)}function HM(e,t){return t.h>0?e.h/t.h:1}function _re(e,t,n,o){const r=HM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of yT(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Df):d.x;f.push({t:"gate",x:i(p),w:Df/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+gT)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function Ore(e,t){return mT/HM(e,t)}function Ure(e,t,n){const o=HM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Nre(e){return Wl(e/Tp)}function Qre(e){return Ne((e-Tp*.4)/(Tp*.6))}const Pt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function LT(){const e=Pt.touche-Pt.entre,t=Pt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Pt.entre,plane:Pt.entre+e*.38,freine:Pt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const ET=(22.4-12)/24,io=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function og(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function fh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function k6(e){const t=Pt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Pt.ecart+n:e.oiseau.gauche-Pt.ecart-n,a={x:e.cible.x+8*Pt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function jre(e){return[[e.entre,Pt.battements],[e.plane-.06,Pt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function Gre(e){return[[e.entre,Pt.ailes],[e.plane-.06,Pt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Pt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function zre(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Cc=1/240;class Vre{constructor(t){this.scene=t}horaire=LT();signature="";phases=[];parcours=[];longueurs=[];ficelle=new K7;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+ET*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=jre(n),r=Math.ceil((n.fin-n.entre)/Cc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Cc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*io(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Cc,a+=2*Math.PI*og(o,g)*Cc}const u=i[Math.round((n.touche-n.entre)/Cc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=k6(this.scene),d=[0];let h=fh(f,0);for(let m=1;m<=400;m++){const g=fh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Cc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=k6(o),i=Pt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=fh(r,c);const d=fh(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=og(Gre(n),t);t>n.freine+.08&&t<n.touche&&(p=Pt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=og(zre(n),t)+p*Math.sin(h);const g=i*26*io(n.touche-.02,n.touche+.06,t)*(1-io(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*io(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-io(n.freine-.1,n.freine+.1,t)),b+=-13*io(n.freine-.06,n.freine+.2,t)*(1-io(n.touche-.1,n.touche,t));const w=io(n.plane-.05,n.plane+.15,t)*(1-io(n.freine-.15,n.freine,t))*io(o.nom.bas+20,o.nom.bas+110,f),k=2*Math.PI*(t-n.plane)/1.4;u+=Pt.balance*Math.sin(k)*w,b+=7*Math.cos(k)*w,y+=5*Math.cos(k)*w,m-=5*Math.cos(k)*w}else{const A=(L,T)=>t>=L?T*Math.exp(-(t-L)/.08)*Math.cos((t-L)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const k=(L,T,P)=>t>=L?T*Math.exp(-(t-L)/.28)*Math.sin((t-L)*P):0;if(b=k(n.touche,-11*i,13)+k(n.reTouche,Pt.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const L=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*L*L*(3-2*L),f=o.cible.y-9*i*4*L*(1-L)}else u=o.cible.x,f=o.cible.y;const E=io(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=io(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:u,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let L6=null;function Jre(){return typeof Path2D>"u"?null:(L6??=Eoe.map(e=>new Path2D(e)),L6)}let kc=null;function Wre(e){return kc??=document.createElement("canvas"),(kc.width!==e.width||kc.height!==e.height)&&(kc.width=e.width,kc.height=e.height),kc.getContext("2d")}function Hre(e,t,n,o,r){const s=Jre();if(!s||t.fini)return;const i=Wre(e.canvas);if(!i)return;const a=n/24,c=o/a,u=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+ET*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),u(i);const M=sT(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(Zr(A.pts,A.ferme)));i.lineWidth=c*fo.tranche,i.stroke(new Path2D(Zr(Loe))),i.globalCompositeOperation="destination-out";const x=new Path2D(Zr(M.gomme,!0));i.lineWidth=c+2*Hc.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),u(e),e.lineWidth=c*fo.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(Zr(A.pts)));for(const A of M.bords)e.fill(new Path2D(Zr(iT(A,c,c*fo.ecrit),!0)));e.translate(0,Hc.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const po={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Yre='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Xre=44,ST=30,PT=34,TT=9;(po.texte.length-1)*TT+ST+PT;function Kre(e,t){return`${e.poids} ${t}px ${Yre}`}function DT(e,t,n){e.font=Kre(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function E6(e,t,n,o,r){const s=DT(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function S6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=DT(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*TT,p=Math.max(0,Math.min(1,h/Xre)),m=Math.max(0,Math.min(1,(h-ST)/PT)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=u,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=J,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=J,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(u+y/2,n-A),e.rotate(b),e.translate(-(u+y/2),-(n-A))}x(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const es=3,Bf=20,P6=Bf+Pd.remontee,Hl=Bf+wre,rg=LT().fin*60,BT=Hl-30,Zre=12,ese=72,RT=60,tse=40,nse=90,je={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Ci=null,$r=null,zb=null,FT=0,ae=0,Me="repos",Re=!1,Dp=0;const $t=1/0;let Yl=$t,Xl=$t,ar=$t,B0=-1,Bp=0,$T=Math.random,Pa=AT([...po.texte].length,$T),Rf=0,Rp=0,sg=null,Zo=$t,Jm=$t,Td=$t,Dd=$t,Fp=$t,Wm=!1,$p=null,zn=null,ki=null,vo=null,Qo={x:0,y:0},Ff=!1,$f=!1,Wn=null,R0=!1,Mo=!1,YM=$t,Hm=0,Hh=1,Vb=0,F0=null,If=!1,Li=null,qf=!1;function ws(){return typeof matchMedia=="function"&&matchMedia(Vf).matches}function ose(){if(!Mo)return null;if(Li)return Li.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const rse=56;function wn(){const e=$r?.width??0,t=$r?.height??0,n=t>e,o=t/2,r=ose();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+rse:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function IT(e){return e.h/2-11*es-(e.port?56:22)}function qT(e){const t=D("accueilCarnet")?.querySelector("svg");if(!$r||!t)return null;const n=$r.ctx,o=po.taille*e.titreEch,r=E6(n,e.cx,po,o,0),s=E6(n,e.cx,po,o,[...po.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*es;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function T6(e,t){if(!Re&&e<Bf)return null;let n=t.cx,o=t.cy,r=es,s;Re?s=bT():e<Hl?s=Cre(e-Bf,IT(t)):s=Ere(e-Hl,Me==="repos"),n+=s.dx,Re||Ire(s,e-Yl,ws());let i=0;if(e>=Xl&&e<ar){const h=e-Xl;i=MT();const p=(h-En.rotation)/En.rotationDuree;!Re&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-ar;if(a>=0&&!Re&&Pre){i=Fre(Bp,B0,a);const h=Math.abs(Bp+B0*(Math.PI/2));if(h>.1&&a<Gb){const p=a/Gb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Ne(p*1.4)))}}else if(a>=0&&!Re&&a<Pa.oiseau.duree){const h=a/Pa.oiseau.duree;i=CT(h,B0,Pa.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Ne((h-.75)/.25))}Me==="calibre"&&e>=Zo&&(n+=Qo.x,o+=Qo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Qo.x,Qo.y)/12)));const c=e-Td;!Re&&c>=0&&c<RT&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-Dd;if(f>=0&&zn)if(f<je.elan){const h=Ne(f/je.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-je.elan)/(je.pose-je.elan)),p=Wl(h);n=zn.de.x+(zn.vers.x-zn.de.x)*p,o=zn.de.y+(zn.vers.y-zn.de.y)*p,r=es+(1-es)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-Ne(h*2)}let d=o+s.dy*(r/es)-s.saut*(r/es)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function sse(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=J,Yp(e,t.o.queue),e.fill(),t.o.rieur?_R(e):Wf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function ise(e,t,n){if(t.ombre<=0)return;const o=ae-Bf;if(!Re&&o>=0&&ae<Hl){for(const[i,a,c]of kre(o,IT(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/es),3.6*s*(t.s/es),0,0,7),e.fill(),e.restore()}function ase(){const e=[],t=Math.min(Yl,ae);for(let n=Hl+jb+Wh;n<t;n+=vT)e.push([n,.45]);return ws()||e.push([Yl+24,.35]),e}function cse(e,t){const n=t.base+11*t.s+3;for(const[o,r]of ase()){const s=ae-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=Ke;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*Jl(i)*(.6+u*.3)),n-2-6*Jl(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function lse(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function use(e,t){if(ae<Xl)return;const n=(1-Rf)*(1-Math.min(1,Math.max(0,ae-ar)/10));if(n<=0)return;const o=ae-Xl,r=Re?-Math.PI/2:Sre(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=J,e.lineWidth=1,e.lineCap="round";const a=Re?1:Math.min(1,o/En.trace);if(e.setLineDash([a*640,9999]),lse(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Re?1:Ne((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ae>=ar)return;const c=Re?{k:1,alpha:1}:Tre(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=J,e.fillStyle=J,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*Ne((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function fse(e,t){if(Me==="calibre"&&ae>=Zo){const r=ae-Zo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=J,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Jl(a),0,7),e.stroke(),e.restore()}return}const o=ae-Td;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Ne(r),e.strokeStyle=J,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Jl(r),0,7),e.stroke(),e.restore()}}function dse(e,t){const n=zn?.cadre;if(!n)return;const o=Ne(t/.5),r=Ne((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=J,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let Xc=0,D6=-1;function _T(e){Math.abs(e-D6)<.004||(D6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function B6(e,t,n){Xc=1-(1-Xc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function XM(){if(!$r)return;const e=$r.ctx,t=wn();e.clearRect(0,0,t.w,t.h),Xc=0;const n=ae-Dd;let o=n>=0?1-Ne((n-je.voile[0])/(je.voile[1]-je.voile[0])):1;if(Mo){o=Math.min(o,1-Ne((ae-Jm)/nse));const i=1-Ne((ae-YM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Xc=1-(1-Xc)*(1-i*o),e.fillStyle=nt,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&B6(e,t,o),zb?.cacher()}else{const i=Re?1:Ne(ae/50);If=t.port&&ws(),zb?.dessiner(t.w,t.h,Hm,i*.85,o,If?"couche":"droit"),o>0&&B6(e,t,o)}n>=0&&!Mo&&dse(e,(n-je.cadre[0])/(je.cadre[1]-je.cadre[0]));const r=Wn&&n<0?Wn.etat(ae/60):null;if(Re||ae>=P6){const i=po.taille*t.titreEch;if(n<je.titre[0]||!zn?.titre)n<je.titre[0]&&S6(e,t.cx,t.titreY,po,i,Re?1/0:ae-P6,R0?0:1,hse());else{const a=Wl((n-je.titre[0])/(je.titre[1]-je.titre[0])),c=zn.titre,u={...po,esp:po.esp+(c.esp-po.esp)*a};S6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,R0?0:1-Ne((a-.7)/.3))}}const s=T6(ae,t);if(s&&Ff===!1){if(ise(e,s,t),n<0&&cse(e,s),use(e,t),fse(e,t),n>=je.elan&&n<je.pose+12){e.save(),e.fillStyle=Ke;for(let i=1;i<=5;i++){const a=T6(ae-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Ne((n-je.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}sse(e,s)}r&&Wn&&!r.fini&&!R0&&(Aoe(e,Wn.ficelle.points(),Wn.scene.taille/48,J),Hre(e,r,Wn.scene.taille,1.5,J)),_T(Xc)}function hse(){const e=ae-ar;if(!(Re||!(e>=0)||e>Bre(Pa)))return t=>Rre(t,e,B0,Pa.lettres[t])}let Jb="";function OT(e){const t=D("accueilMot");if(!t)return;let n="",o="";Me==="tourne"?n="Tourne ton téléphone":Me==="calibre"&&ae>=Zo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):Me==="note"&&(n="C’est noté"),t.classList.toggle("attend",Me==="calibre"&&!Re&&ae-Zo<tse);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Jb)return;Jb=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function pse(){if(wn().port&&ws()){UT();return}NT()}function UT(){Me="tourne",Xl=ae,Jm=$t,ar=$t,Rf=Rp=0,sg=null,F0=null,vo?.(),vo=Wm?D9(e=>{if(Me!=="tourne")return;sg??=e.roll,F0=e.roll-sg;const t=Math.abs(F0);Rp=Math.max(0,Math.min(1,(t-12)/30))}):null}function NT(){if(!Wm||qf){Yb(F6());return}Me="calibre",Zo=ae+F6(),Jm=Zo,ki=new gre,Fp=$t,vo?.(),vo=D9((e,t)=>{Me!=="calibre"||!ki||ae<Zo||(ki.ajouter(e,t),Fp=ae)})}function QT(e){if(!Ci||!$r||Me==="depart"||Me==="parti")return;const t=!Re&&ws()&&!e.port;if(t&&!Mo){const n=If;If=!1;const o=wT(WT());Ci.ouvrirApercu(n?(r,s)=>mse(e,o,r,s):void 0),Mo=!0,YM=n?-$t:ae,D("taw")?.classList.add("apercu","entree-titre"),GT()}else!t&&Mo&&(Ym(),D("taw")?.classList.remove("apercu","entree-titre"),Ci.fermerApercu(),Mo=!1)}function R6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function mse(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=R6("#tawCanvas",s,i),u=R6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return Li={t:ae,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:_re(Hm,a,f,t),allure:Ore(a,f)}}const KM=()=>document.querySelector("#taw .g-cadre"),jT=()=>document.querySelector("#taw .g-bande");function GT(){if(!Li)return;const e=ae-Li.t,t=KM(),n=jT();if(e>=Tp||!t){Ym();return}const{canevas:o,ecran:r,origine:s}=Li,i=Nre(e),a=Ure(i,r,o),c=Qre(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function Ym(){Li=null,D("taw")?.classList.remove("liaison");const e=KM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=jT();t&&(t.style.opacity="")}function gse(e){const t=KM();if(!Li||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function yse(){const e=Math.max(0,ae-Vb);if(Vb=ae,Re)return;const t=Me==="tourne"&&Wm?qre(F0):1;Hh+=(t-Hh)*.3,Hm+=mT*Hh*e}let Wb=!1;function zT(e){const t=Wb&&!e.port;Wb=e.port,!(!t||!ws())&&(Me==="repos"||Me==="demande"||Me==="tourne")&&VT()}function VT(){Bp=Me==="tourne"?MT():0,ar=ae,B0=wT(WT()),Pa=AT([...po.texte].length,$T)}function F6(){return ar===$t?0:Math.max(0,ar+Pa.oiseau.duree+Zre-ae)}function JT(e){R0=ws()&&!e.port&&Me!=="repos"&&Me!=="demande"}function Hb(){yse(),zT(wn()),QT(wn()),GT(),$f&&Me==="repos"&&ae>=BT&&Ip();const e=wn();if(Me==="demande")$p!==null&&(Re||ws()||ae-Yl>=24)&&pse();else if(Me==="tourne")Rf+=(Rp-Rf)*.3,e.port||(ar===$t&&VT(),vo?.(),vo=null,NT());else if(Me==="calibre"&&ki){if(e.port&&ws()){UT();return}const t=ki.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Qo={x:Qo.x+(n.x-Qo.x)*.3,y:Qo.y+(n.y-Qo.y)*.3},ae-Zo>ese&&Fp===$t&&(vo?.(),vo=null,Yb())}else if(Me==="note")ae-Td>=(Re?20:RT)&&Yb();else if(Me==="depart"){const t=ae-Dd,n=D("taw");Mo&&t>=je.voile[0]&&n?.classList.remove("apercu"),t>=je.titreReel&&n?.classList.remove("entree-titre"),t>=je.bande&&n?.classList.remove("entree-bande"),t>=je.pose&&!Ff&&(Ff=!0,Mo?jt.finApercu({garderTenue:qf}):jt.envol()),t>=je.cadre[1]&&n?.classList.remove("entree-cadre"),t>=je.fin&&HT()}}function WT(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function bse(){if(Me!=="calibre"||!ki||ae<Zo)return;const e=ki.reference(performance.now());e&&DW(e),qf=!0,vo?.(),vo=null,Me="note",Td=ae,Qo={x:0,y:0}}function Yb(e=0){if(!Ci)return;if(Me="depart",Dd=ae+e,Mo){jt.choisirDepart(je.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),zn=gse($6);return}if(Re){Ci.ouvrirVol(qf),jt.envol(),Ff=!0,HT();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Ci.ouvrirVol(qf),zn=$6()}function $6(){const e=wn(),t=jt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function HT(){Me="parti",_T(0),Ym(),Mo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(Dp),vo?.(),vo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Ci?.fermerAccueil()}function YT(e){if(Me==="parti"||(ae=Re?ae+1:(e-FT)/1e3*60,Hb(),Me==="parti"))return;if(JT(wn()),Wn&&ae<rg&&(Wn.scene=qT(wn())??Wn.scene),Wn?.avancerFicelle(ae/60),Wn&&ae>=rg){const n=Wn.relaisFicelle();n&&Ioe(n)}XM(),OT(wn());const t=D("accueilJouer");t&&(t.disabled=Me!=="repos"),JM(Me==="repos"&&!$f&&(Re||ae>=Math.max(Hl,rg))),Dp=requestAnimationFrame(YT)}function Ip(){if(!(Me!=="repos"||hre())){if(JM(!1),!Re&&ae<BT){$f=!0,W1();return}$f=!1,Yl=ae,Me="demande",$p=null,W1().then(e=>{Wm=e,$p=e,Re&&Hb()}),Re&&Hb()}}function xse(){if(!$r)return;$r.measure(),Wb=wn().port,cancelAnimationFrame(Dp),Re=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,FT=performance.now(),ae=0,Me="repos",Yl=Xl=ar=Zo=Jm=Td=Dd=$t,Rf=Rp=0,Bp=0,R0=!1,Fp=$t,$p=null,zn=null,ki=null,Ff=!1,$f=!1,Mo=!1,YM=$t,Ym(),Hm=0,Hh=1,Vb=0,F0=null,If=!1,D("taw")?.classList.remove("apercu"),Qo={x:0,y:0},Jb="",D("accueilMot")?.classList.remove("on"),hi.quitter(),Pp();const e=Re?null:qT(wn());Wn=e?new Vre(e):null,JM(Re),XM(),Dp=requestAnimationFrame(YT)}function vse(e){Ci=e,zb=new vre(C("accueilFond")),$r=ux(C("accueilCanvas"),()=>{Me!=="parti"&&(QT(wn()),JT(wn()),zT(wn()),XM(),OT(wn()))}),C("home").addEventListener("click",Ip),C("home").addEventListener("pointerdown",bse),cr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(Ip(),!0),{section:"home"})}const Mse=new Set(["parfait"]),wse=8e3;let Kl=null,$0=0,ao=null;function XT(){return Kl?D(Kl.section):null}function KT(){return!!XT()?.querySelector(".g-over.show")}function Ase(){ao?.classList.remove("on")}function Cse(){if($0=0,!Kl||KT())return;const e=XT()?.querySelector(".g-cadre");e&&(ao||(ao=document.createElement("button"),ao.type="button",ao.className="link g-passe",ao.textContent="Je passe",ao.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),kse()})),ao.parentElement!==e&&e.appendChild(ao),ao.offsetWidth,ao.classList.add("on"))}function kse(){const e=Kl;!e||KT()||e.passer()}function Lse(e){ZM(),!Mse.has(e.key)&&(Kl=e,$0=setTimeout(Cse,wse))}function ZM(){$0&&clearTimeout($0),$0=0,Ase(),ao?.remove(),Kl=null}const qp=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Ese(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=ht.vie[0]+(ht.vie[1]-ht.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=ht.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(ht.monte[0]+(ht.monte[1]-ht.monte[0])*a),M=ht.frein,x=ht.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*ht.flotte*qp(f*2),k=t/u;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:k<.75?1:1-(k-.75)/.25}}const Sse=ht.effrite+ht.vie[1],Pse={cote:150,haut:140,bas:260};let Yh=null;function Xb(){Yh?.boucle.stop(),Yh?.cv.remove(),Yh=null}function Tse(){return n1.map(e=>Jx(e,1))}function Dse(e,t){return ht.effrite*qp(e+(t-.5)*.25)}function Bse(e,t){const n=qp(e/(t*ht.vert));return{vire:n*n*(3-2*n),installe:qp(e/ht.installe)}}const Rse=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Fse(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function $se(e){if(Xb(),Fse())return!1;const t=DL(e,Pse);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let P=0;P<i.length;P++)m.push(a[P]*r+i[P]);const{morceaux:g}=CS(s,r,t.ch,m,{forme:"papier",petite:ht.petit*o,grande:ht.grand*o,long:ht.long},Math.random),y=LS(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const P of g)b=Math.max(b,Math.hypot(P.cx/o-h,(P.cy/o-p)*2));const M=kS(g),x=Tse(),A=g.map((P,S)=>{const F=P.cx/o,B=P.cy/o,$=[0,0,0,0,0,0,0].map(()=>Math.random()),I=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:F,y:B,ox:h,oy:p,h:$},m:P,place:M.places[S]??{x:0,y:0},depart:Dse(Math.hypot(F-h,(B-p)*2)/b,Math.random()),teinte:I,papier:P.pixels.length>=o*o,parti:!1}}),w=Ry(s,r,g,M),k=Ry(s,r,g,M,P=>Rse(A[P]?.teinte??"#16160F"));if(!w||!k)return!1;let E=0;const L=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const P of A){const S=Ese(P.p,E-P.depart);if(!S)continue;const F=ht.vie[0]+(ht.vie[1]-ht.vie[0])*P.p.h[2],{vire:B,installe:$}=Bse(E-P.depart,F),I=P.m,R=I.x1-I.x0+1,O=I.y1-I.y0+1,U=R/o,V=O/o,W=I.x0/o-P.p.x,ee=I.y0/o-P.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(S.x,S.y),n.rotate(S.rot*$),n.scale(1,1-(1-Math.max(.12,Math.abs(S.bascule)))*$),B<1&&(n.globalAlpha=S.alpha*(1-B),n.drawImage(w,P.place.x,P.place.y,R,O,W,ee,U,V)),!(B<=0))if(P.papier){n.globalAlpha=S.alpha*B*(1-B),n.drawImage(k,P.place.x,P.place.y,R,O,W,ee,U,V),n.globalAlpha=S.alpha*B,n.fillStyle=P.teinte;const te=I.long?2:3,ke=I.long?4.5:3,N=U+(te-U)*B,Q=V+(ke-V)*B;n.fillRect(-N/2,-Q/2,N,Q)}else n.globalAlpha=S.alpha*B,n.drawImage(k,P.place.x,P.place.y,R,O,W,ee,U,V)}n.globalAlpha=1},T=Ni({step(){E+=1e3/ro;for(const P of A)P.parti||E<P.depart||(P.parti=!0,y.retirer(P.m));return E<Sse?!0:(Xb(),!1)},draw:L});return BL(t,"zconfettis"),L(),Yh={boucle:T,cv:t.cv},T.start(),!0}const Ise=420,I6=280,qse=50,Xm=380,e3=160,Lc=560,ZT=180,eD=e3+20+Xm,ig=eD+ZT,Hs=e3+20+Xm,Kb=Ise,_se=380,ag=170,_u=1900,tD="rgba(22,22,15,0.08)",nD="var(--slow)",oD="var(--bouclier)",ac=new Map,Zb=new Map;let ko=null,rD=null;function Ose(e,t){for(const n of e)ac.set(n.key,n);rD=t}function ex(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function t3(){D("defiBanner")?.classList.remove("on")}let ei=null,Zl=!1,I0=null,Ys=null,n3="0%",_p="0%",tx=0;function Use(){Zl&&Km();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),I0=e.parentElement,!I0))return;Ys=document.createElement("div"),Ys.dataset.zspacer="1",Ys.style.height=`${o.bottom-n.top}px`,Ys.style.width="100%",Ys.style.pointerEvents="none",I0.insertBefore(Ys,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=tD};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),tx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";n3=a(s),_p=a(i),s&&(s.style.height="100%",s.style.background=nD),i&&(i.style.height="100%",i.style.background=oD,i.style.marginLeft="auto"),document.body.append(e,t),ei=e,Zl=!0,jt.holdGauges(!0)}function Km(){if(Zl){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",n3],["tawWipeFill",_p]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??I0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Ys?.remove()}D("zTimebar")?.remove(),jt.holdGauges(!1),ei=null,Zl=!1,I0=null,Ys=null}let gt=null,Hn=null,c0=null,gl=null;function Nse(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(Zm(),gt=document.createElement("div"),gt.id="zHud",gt.style.left=`${o.left}px`,gt.style.top=`${o.top}px`,gt.style.width=`${o.width}px`,gt.style.height=`${o.height}px`,Hn=t.cloneNode(!0),Hn.removeAttribute("id"),Hn.removeAttribute("aria-live"),Hn.style.left=`${r.left+r.width/2-o.left}px`,c0=n.cloneNode(!0),c0.removeAttribute("id"),c0.style.left=`${s.left+s.width/2-o.left}px`,gt.append(Hn,c0),document.body.appendChild(gt),document.body.classList.add("zhud"),gl=e,e.style.visibility="hidden")}let o3=!1,q0=null;function Qse(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function _f(){if(!o3||!gt||!Hn)return;const e=parseFloat(gt.style.left)||0,t=parseFloat(gt.style.top)||0,n=e+(parseFloat(gt.style.width)||0)/2,o=Hn.getBoundingClientRect().width,r=lt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Qse():0,a=s+i+o;Hn.style.left=`${n+a/2-o/2-e}px`,r&&lt.placer(n-a/2+s/2,t)}function jse(){if(r3(),!(!gt||!Hn)){if(o3=!0,typeof ResizeObserver=="function"){q0=new ResizeObserver(()=>_f()),q0.observe(Hn);const e=lt.bloc();e&&q0.observe(e)}_f()}}function r3(){q0?.disconnect(),q0=null,o3=!1}function Gse(){const e=gl,t=gt;eie(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${ag}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${ag}ms ease`,t.style.opacity="0"),gl=null,window.setTimeout(()=>{Zm(),e&&(e.style.transition="",e.style.opacity="")},ag)}function Zm(){r3(),D("zHud")?.remove(),document.body.classList.remove("zhud"),gl&&(gl.style.visibility=""),gl=null,gt=null,Hn=null,c0=null}function s3(){return ko?ac.get(ko)??null:null}function i3(){const e=s3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function nx(e){if(!ei||!ko||i3())return;const t=s3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(ei.style.transition="top .30s cubic-bezier(.42,0,.18,1)",ei.offsetWidth):ei.style.transition="none",ei.style.top=`${r.top}px`)}function ox(e){if(!gt||!ko||i3())return;const t=s3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(gt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",gt.offsetWidth):gt.style.transition="none",gt.style.top=`${o.top}px`,_f())}function q6(){nx(!1),ox(!1)}function _6(e){return e.filter(t=>t==="plein").length}function O6(e,t){re(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function zse(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Vse(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Jse={diamonds(e){if(!Hn)return;const t=Hn;if(t.classList.contains("dia")){const n=_6(zse(t));O6(t,e),_6(e)>n&&Vse(t),_f();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),O6(t,e),t.style.opacity="1",_f()},170)},entame(e){lt.entamer(e)},time(e){const t=ei?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||Y.miseGardee)&&lt.acquire(),fie()}};function Wse(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Hse(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Yse(){const e=jt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),jt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Lc}ms ${s}`,`top ${Lc}ms ${s}`,`font-size ${Lc}ms ${s}`,`letter-spacing ${Lc}ms ${s}`,`text-indent ${Lc}ms ${s}`,`font-weight ${Lc}ms ${s}`].join(", "),r.style.left=`${Hse(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Xse(){const e=D("tawLives");e&&no(".heart",e).forEach((t,n)=>{const o=90+n*qse;t.style.transition=[`transform ${I6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${I6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Kse(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=e3+20+Xm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Zse(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=tx>0?tx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Hs}ms ease`,f.style.backgroundColor=tD;n.style.transition=`background-color ${Hs}ms ease, width ${Hs}ms ${r}`,n.style.backgroundColor=nD,n.style.width=n3,o.style.transition=[`background-color ${Hs*.6}ms ease`,`width ${Hs}ms ${r}`,`margin-left ${Hs}ms ${r}`].join(", "),o.style.backgroundColor=oD,o.style.width=_p,o.style.marginLeft=`calc(100% - ${_p})`}function eie(){const e=D("tawLives");if(e)for(const t of no(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function tie(){const e=D("tawLives");if(e)for(const t of no(".heart",e))t.style.transition=[`transform ${Kb}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Kb*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function nie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${Xm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function oie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Hs}ms ease`,t.style.opacity="1")}}function eu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of no(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Zl&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of no(".zmorph-title"))o.remove()}let rx=null;function sD(e="taw"){Of();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),rx=o}function Of(){rx?.remove(),rx=null}let sx=null;function rie(e,t,n){if(a3(),!e||!t||!(t.width>0))return;const o=sie(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),sx=o,n?$se(o):SS(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${_se}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function sie(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of no("[id]",t))n.removeAttribute("id");for(const n of no("button",t))n.remove();return t.className="zover",jI(t),t}function a3(){sx?.remove(),sx=null}function iie(){Km(),Zm(),Of(),a3(),eu(),document.body.classList.remove("zdefi")}let Kc=null;const aie="(orientation: landscape) and (max-height: 500px)";function cie(e){const t=ac.get(e);if(!t)return;if(c3(),gt){jse();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;Kc=document.createElement("div"),Kc.className="zscore-slot",n.insertAdjacentElement("afterend",Kc);const o=Kc,r=lt.origine();window.matchMedia(aie).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>lt.toEl(o))}function c3(){r3(),Kc?.remove(),Kc=null}function lie(e){if(Zb.has(e.key))return;const t=D(e.againButtonId);Zb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function iD(e){const t=ac.get(e),n=Zb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function uie(e,t=1){const n=ac.get(e),o=rD;if(!n||!o)return;ko=n.key,lie(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),u3()},r.style.display="none"),Oi("defi"),Y.begin(n.key,t),xt.ramasser(n.key,t),Y.setPresenter(Jse),document.body.classList.add("zdefi"),t3();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),Y.setInjecting(!0),o(n.key),Y.setInjecting(!1),n.begin(),Lse(n);const u=D(n.section);u&&!ex()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),cie(n.key),requestAnimationFrame(()=>{nx(!0),ox(!0)}),setTimeout(()=>{nx(!1),ox(!1)},430)};if(ex()){i();return}Uf(!0),setTimeout(()=>Uf(!1),ig+480),Use(),sD(),KV(),Wse();const a=Yse();Xse(),n.key==="parfait"?nie():Kse();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Nse(),s&&(s.style.transition=`opacity ${ZT}ms ease`,s.style.opacity="0")},eD),setTimeout(Of,ig+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(eu,320)):setTimeout(eu,120)},ig)}let _0=0;function l3(){_0&&window.clearTimeout(_0),_0=0}function fie(){l3(),_0=window.setTimeout(()=>{_0=0,u3()},UI)}function Uf(e){document.body.classList.toggle("zbascule",e)}let Op=!1,ix=[];function die(){for(const e of ix)clearTimeout(e);ix=[],Op=!1}function u3(){if(l3(),!ko||Op)return;const e=ko,t=ac.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;ZM(),t?.stop(),iD(e);const r=Y.erreurs,s=Y.miseGardee,i=Y.end();if(xt.clore(i&&r===0),Y.setPresenter(null),t3(),ex()||!Zl){Of(),U6(e,i,0,r,s),Km(),Zm(),eu();return}Op=!0,Uf(!0),sD(t?.section),rie(n,o,i),U6(e,i,_u,r,s),eu(),Gse(),ix=[window.setTimeout(()=>{e==="parfait"?oie():Zse()},_u-Hs),window.setTimeout(tie,_u-Kb),window.setTimeout(()=>hie(),_u),window.setTimeout(Of,_u+380)]}function U6(e,t,n,o=0,r=t){const s=ac.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(C("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-BS):0;a>0?window.setTimeout(()=>lt.evaporate(),a):lt.evaporate()}c3(),ko=null,jt.resumeFromInjection(t,n,o,r)}function hie(){Op=!1,Uf(!1),Km(),a3(),eu()}function pie(){die(),wV(),Xb(),jt.arreterSpectateur(),l3(),Uf(!1),ZM(),iie(),lt.kill(),c3(),ko&&(iD(ko),ko=null),Y.end(),xt.clore(!1),Y.setPresenter(null),t3()}let N6=!1;function mie(){N6||(N6=!0,gN(),window.addEventListener("resize",q6),window.addEventListener("scroll",q6,{passive:!0}),cr(e=>e.key!=="Enter"||!ko||!i3()?!1:(e.preventDefault(),e.stopPropagation(),u3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const e2=[LK,UK,CZ,qZ,Cee,moe,jne],f3=["home","taw",...e2.map(e=>e.section)],aD={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function gie(){for(const e of f3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function t2(){yie();for(const e of e2)e.stop();Y.injecting?jt.suspend():(jt.stop(),lt.kill())}function cD(e){gie(),e==="home"?C("home").style.display="":C(e).classList.add("show"),document.title=aD[e]??"Déclic"}function Xh(){pie(),t2(),cD("home"),xse()}let O0=0;function yie(){O0&&window.clearTimeout(O0),O0=0,er("main").classList.remove("cede")}function bie(){if(O0)return;const e=er("main");if(Y.injecting||document.body.classList.contains("zbascule"))return Xh();e.classList.remove("monte"),e.classList.add("cede");const t=lx(e);if(!(t>1))return Xh();O0=window.setTimeout(()=>{Xh(),e.classList.add("monte")},t)}function xie(e){t2();for(const t of f3)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),jt.preparer({garderTenue:e})}function vie(e){t2();for(const t of f3)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),jt.apercu(e)}function Mie(){jt.stop(),C("taw").classList.remove("show")}function wie(){C("home").style.display="none",document.title=aD.taw??"Déclic"}function Aie(e){const t=e2.find(n=>n.key===e);t&&(t2(),cD(t.section),t.begin())}function Cie(){vse({ouvrirVol:xie,ouvrirApercu:vie,fermerApercu:Mie,fermerAccueil:wie}),Ose(e2,Aie);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",bie);const e=er("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Vr=null,cg=null;function kie(e){if(!DG()||cU())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();j.origine.x=n.left+t.clientLeft-o.left,j.origine.y=n.top+t.clientTop-o.top}function Lie(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Eie(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const lD=30,Sie=3;let Q6=lD,j6="",G6=null;function Pie(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Sie)}function Tie(e){if(++Q6<lD)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...BG(),n,t.width,t.height];if(!Pie(G6,o)||lF())return;Q6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Eie(t.height,n,i);r=Lie(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(G6=o,r!==j6&&(j6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function lg(){if(Vr){kie(Vr.ctx.canvas);const e=Z6(),t=e?performance.now():0;_G(Vr.ctx,Vr.width,Vr.height),e?.("lavis",performance.now()-t),lU(),Tie(Vr.ctx)}ZI()}function Die(){if(cg)return;const e=C("lavisFond");Vr=ux(e,(t,n)=>{j.largeur=t,j.hauteur=n,lg()}),j.largeur=Vr.width,j.hauteur=Vr.height,Cy(),document.addEventListener("visibilitychange",()=>{document.hidden||Cy()}),cg=Ni({step:xG,draw:lg}),cg.start(),lg()}const Bie=8,Rie=90;function Fie(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Bie&&n<=Rie?n:0}function $ie(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function z6(e=$ie()){document.documentElement.classList.toggle("ampute",Fie(e)>0)}let V6=!1;function Iie(){V6||(V6=!0,z6(),window.addEventListener("resize",()=>z6()))}function qie(){mD(),jt.install(),AK(),qK(),MZ(),FZ(),Mee(),Qne(),doe(),KC({onLaunch:uie}),jt.features.relics=!0,mie(),Moe(),Die(),Iie(),Cie(),mre(Ip),Xh(),document.documentElement.classList.add("pret"),l7().catch(()=>{})}qie();ax(()=>import("./essai-ZhIQM6pG.js"),[],import.meta.url).then(e=>e.installEssai());export{l5 as A,d5 as B,Qe as C,KG as D,g$ as E,ZG as F,bl as G,$1 as H,_ie as I,kx as J,yc as K,Ti as L,ec as M,Jy as N,Lx as O,gP as P,Oie as Q,Yie as R,ro as S,Jie as T,Gie as U,mo as V,Qie as a,jie as b,h$ as c,m1 as d,Y as e,Wie as f,Zie as g,Hie as h,Vie as i,re as j,fj as k,zie as l,Uie as m,m$ as n,wC as o,Nie as p,e2 as q,Xie as r,Kie as s,_a as t,Ip as u,D as v,l as w,ej as x,eae as y,u3 as z};
