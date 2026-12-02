(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const eD="modulepreload",tD=function(e,t){return new URL(e,t).href},l3={},rx=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=tD(f,o),f in l3)return;l3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":eD,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Gu=[];function nD(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function oD(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function sr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&oD(i.target)?!1:e(i),priority:n};return Gu.push(s),Gu.sort((i,a)=>a.priority-i.priority),()=>{const i=Gu.indexOf(s);i>=0&&Gu.splice(i,1)}}let u3=!1;function rD(){u3||(u3=!0,document.addEventListener("keydown",e=>{for(const t of Gu)if(!(t.section!==null&&!nD(t.section))&&t.handler(e)===!0)return},!0))}function Vo(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function _p(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let vl=null,Kh=null;const Q0=new Map;function sx(e){vl=e,Q0.clear(),Kh=e===null?null:Vo(_p(`${e}:depart`))}function f3(){return vl!==null}function _i(e){if(vl===null)return;const t=Q0.get(e)??0;Q0.set(e,t+1),Kh=Vo(_p(`${vl}:${e}:${t}`))}function Zh(e){if(vl===null)return Math.random;const t=Q0.get(e)??0;return Q0.set(e,t+1),Vo(_p(`${vl}:${e}:${t}`))}function Ie(){return Kh?Kh():Math.random()}const J6="zephyr:",W6=new Map;function ou(e){try{return localStorage.getItem(J6+e)}catch{return W6.get(e)??null}}function ru(e,t){try{localStorage.setItem(J6+e,t)}catch{W6.set(e,t)}}function f0(e){const t=ou(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function Km(e,t){const n=Math.max(0,Math.floor(t));return n<=f0(e)?!1:(ru(`best:${e}`,String(n)),!0)}function H6(e){const t=ou(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function sD(){return H6("reussis")}function iD(e){ru("reussis",JSON.stringify(e))}function aD(){return ou("reussis")!==null}function cD(){return H6("bandes")}function lD(e){const t=ou(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function uD(e,t){ru(`vus:${e}`,JSON.stringify(t))}function fD(){const e=ou("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function dD(e){ru("carnet",JSON.stringify(e))}function hD(){const e=ou("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function d3(e){ru("jour",JSON.stringify(e))}function pD(e){ru("modeTube",e)}const Ml=["pixele","memoire","carte","code","compte","parfait","pansophie"];function jf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const mD=.2,It=3;function Y6(e,t){const n=Math.max(0,It-Math.max(0,Math.floor(t)));return Math.round(e*n/It)}const Oi=It;function Xa(e,t=Oi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Ka(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function ls(e){return e.length>=Oi}function su(e){return ls(e)&&e.every(t=>t)}const he={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Mu=null;const ig=new Set;function Zm(e,t=null){if(he.active)for(const n of ig)n({signal:e,cible:t})}const $c=new Map;function h3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Ml.includes(n)||o-t<1||$c.set(n,jf(o-t))}aD()?h3(sD(),0):h3(cD(),1);function p3(){iD(Object.fromEntries($c))}let e2=!1;const Y={get active(){return he.active},get injecting(){return he.injecting},get level(){return he.level},meilleur(e){return $c.get(e)??0},jour(e){e2=e},get duJour(){return e2},get game(){return he.game},get erreurs(){return he.erreurs},get ecoule(){return he.ecoule},get miseGardee(){return he.outcome!==null&&!he.ecoule&&he.erreurs<It},get outcome(){return he.outcome},begin(e,t=1){he.active=!0,he.game=e,he.outcome=null,he.level=t,he.chronoBas=!1,he.erreurs=0,he.ecoule=!1},setInjecting(e){he.injecting=e},report(e){he.outcome=e,he.active&&Mu?.verdict(e),Zm(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&he.active&&!he.ecoule&&he.outcome===null&&(he.erreurs=Math.min(It,he.erreurs+Math.max(1,Math.floor(n))),Mu?.entame(he.erreurs)),Zm(e,t)},ecouter(e){return ig.add(e),()=>ig.delete(e)},end(){const e=he.outcome===!0;return e&&he.erreurs===0&&he.game&&!e2&&he.level>($c.get(he.game)??0)&&($c.set(he.game,he.level),p3()),he.active=!1,he.injecting=!1,he.outcome=null,he.game=null,he.level=1,he.erreurs=0,he.ecoule=!1,e},oublierReussis(){$c.clear(),p3()},setPresenter(e){Mu=e},showDiamonds(e){he.active&&Mu?.diamonds(e)},showTime(e){if(!he.active)return;Mu?.time(e),e<=0&&(he.ecoule=!0);const t=e<=mD;t!==he.chronoBas&&(he.chronoBas=t,Zm(t?"chrono-bas":"chrono-repris"))}},X6=["pixele","carte"],gD=5,ag=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),cg=()=>Array.from({length:gD},ag),Or=new Map,Ic=new Map,ea={pixele:[],carte:[]};let es=null,ei={n:0,nuls:0},zi=null;function Nn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function m3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function yD(e){if(!Array.isArray(e))return ag();const t=Nn(e[0]);if(t===0)return ag();const n=Nn(e[2]),o=n>0?m3(e[3]):0;return{joues:t,gagnes:Math.min(t,Nn(e[1])),n,somme:o,meilleur:n>0?Math.min(m3(e[4]),o/n):0}}function bD(){const e=fD(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Ml.includes(i)||!Array.isArray(a))continue;const c=Nn(a[0]);c!==0&&Or.set(i,{ramassees:c,gagnees:Math.min(c,Nn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Ml.includes(i)||!Array.isArray(a))continue;const c=cg().map((u,f)=>yD(a[f]));c.some(u=>u.joues>0)&&Ic.set(i,c)}const o=e.vol;Array.isArray(o)&&(es={duree:Nn(o[0]),score:Nn(o[1]),distance:Nn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Nn(r[0]);ei={n:i,nuls:Math.min(i,Nn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of X6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");ea[i]=[...new Set(c)].slice(-600)}}bD();function fc(){dD({reliques:Object.fromEntries([...Or].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Ic].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...es?{vol:[es.duree,es.score,es.distance]}:{},...ei.n>0?{vols:[ei.n,ei.nuls]}:{},reconnus:ea})}const xt={ramasser(e,t=1){const n=Or.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Or.set(e,n);let o=null;if(!Y.duJour){const r=Ic.get(e)??cg();Ic.set(e,r),o=r[jf(t)-1]??null,o&&o.joues++}zi={jeu:e,cumul:o},fc()},clore(e){const t=zi;if(zi=null,!t||!e)return;const n=Or.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),fc()},mesurer(e,t){const n=zi?.jeu===e?zi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,fc())},reconnaitre(e,t){zi?.jeu!==e||ea[e].includes(t)||(ea[e]=[...ea[e],t].slice(-600),fc())},compte(e){return Or.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Ic.get(e)??cg()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Or.get(e)?.ramassees??0)>0},noterVol(e){es={duree:Nn(e.duree),score:Nn(e.score),distance:Nn(e.distance)},ei.n++,es.score===0&&ei.nuls++,fc()},get vols(){return{...ei}},get dernierVol(){return es},get ramassees(){let e=0;for(const t of Or.values())e+=t.ramassees;return e},reconnus(e){return ea[e]},oublier(){Or.clear(),Ic.clear(),es=null,ei={n:0,nuls:0};for(const e of X6)ea[e]=[];zi=null,fc()}};function C(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Ko(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function eo(e,t=document){return Array.from(t.querySelectorAll(e))}function Da(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function ix(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function re(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function g3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function xD(e){return _p(`zephyr:${e}`)}function y3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function t2(e){const t=hD();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:y3(t.meilleur),essais:y3(t.essais)}}let qr=null;const di={get actif(){return qr!==null},armer(e=new Date){qr=g3(e)},quitter(){qr=null},commencer(){if(qr===null)return null;const e=t2(qr);return d3({...e,essais:e.essais+1}),xD(qr)},finir(e){if(qr===null)return!1;const t=t2(qr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(d3({...t,meilleur:n}),!0)},resultat(e=new Date){return t2(qr??g3(e))}},vD=.5;function MD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*vD));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function wD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function e1(e,t,n,o=Ie){const r=lD(e),s=MD(t,n,f3()?b3(e):r,o);return f3()&&b3(e).push(n(s)),uD(e,wD(r,n(s))),s}const lg=new Map;function b3(e){let t=lg.get(e);return t||lg.set(e,t=[]),t}function AD(){lg.clear()}const CD=520,kD=460;function ax(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||CD,d=e.clientHeight||kD,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let K6=null;function xie(e){K6=e}function Z6(){return K6}const no=60,qc=1e3/no,x3=5,LD=600,v3=.01,ED=1e-6;function SD(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function PD(e){const t=SD(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=qc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<v3*i)return qc/i;const a=r/qc,c=Math.round(a);return c>=2&&Math.abs(a-c)<v3*c?qc*c:r}function Ui(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=LD;)s-=r.shift();const h=PD(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/qc+ED);g>x3?(g=x3,o=0):o=Math.max(0,o-g*qc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function TD(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const ug=new Set;let M3=!1;function w3(){for(const e of ug)e()}function cx(e){return ug.add(e),DD(),()=>ug.delete(e)}function DD(){M3||(M3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&w3()}),window.addEventListener("blur",w3))}const De=7,St=4,be=36,cn=0,hi=3,e8=.7,j0={largeur:655,hauteur:323,min:.85,max:1.5},ca={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},lx={reaction:12,allure:.8},fg={garde:40},Ze={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},t1={attente:300,descente:800,lecture:700},rt={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},t8=58,ux=460,ln={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},A3={pas:30,devant:40},C3=.35,BD=1.6,RD=6,dh=70,FD=55,$D=1.4,Rd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},n8=6,gn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},oe={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Wt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Vi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ee={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},dg=5,ID=1500,qD=2400,_D=1e3,OD=1300,UD=1.2,ND=.82,QD=1200,o8=1200,jD=60,GD=60,zD=8,VD=80,dn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},r8=26,n1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],s8={devant:.55,teinte:.87},Je={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},ht={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},i8="500",JD=46,WD=.78,a8="0.022em",W="#16160F",nt="#FBFBF9",HD="#0F6435",fx="#962F11",YD="#006467",Li="#9468BF",Ei="#12649A",iu="#008A8E",Ba="#44A766",Ra="#BB8D0C",Op=1.9,Fr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},vr={...Fr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},au="#AF484D",pi={large:.9,encre:.25,opacite:.6},Up={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},k3=14.4,XD=240,KD=2700,hg={jusqua:25,ecart:.15,voisins:2},ZD=25,an={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},dr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},o1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Wn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},ti={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Te={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},n2={bouffees:3,ecart:6},Ye={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Ot={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},dx=22,Gn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},Ke="#9A9A90",hx=360,d0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},eB=1800,tB=2700,Qt={dur:hx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Xe={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ee={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},at={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Yn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},nB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},oB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Tt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},xn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},jt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Dt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},mn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},os={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},pe={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},ne={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},dt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},c8={a:360,garde:40},wt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},L3={debut:1.85,echelon:.8,fondu:.3},ve={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:L3,cadre:{debut:L3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},wl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},us={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},rB={irregulier:.45,lent:1.6},Ne={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},h0={bouchee:.35,pouls:.012,poulsMax:1.2},Do={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Oe={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},_e={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Er={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},hh={braise:.25,fil:3,grainMin:1.5,grainMax:6},st={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Er.reforme*Er.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},q={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},nn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},sB=42,wo={evenements:3,pentes:.4,douceur:11,droit:sB,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},fo={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},Za={de:.2,allume:.8,premiere:.9,melange:1,tenue:1.2,disperse:1.6,ecart:.4,hauteur:.15,corps:.12,pas:.065,largeur:.85,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},fs={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},l8={fondu:.4,etiquette:{vient:.25,tient:2.2,part:2.8}},Sr={marche:1.6,gorge:.34,loge:.97,frein:1.4,contact:1.6,centre:1,ressort:{omega:38,zeta:.22},recul:.4,tenue:2.6,depart:{recul:{rayons:7,duree:1.5},efface:{de:.25,en:1.1}},secousse:{px:3.5,amorti:.08},onde:{vitesse:9,largeur:.55,duree:1.4,amorti:1.8,verre:.45,lignes:.5},tourne:.22,fond:{voile:.2,choc:.35},eclats:26,vie:[.35,.85],lueur:{duree:.9,force:.8,ouvre:.55},respire:{apres:1.1,duree:1.4,force:.22}},le={prime:240,parait:.95,ecrit:1.1,decale:.09,vient:.25,couche:.5,coucheEn:.6,couleurs:{trait:"#C4D4F0",juste:"#5FC98C",faux:"#E8795A"},ombre:.13,fils:.28,trainee:.18,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,droit:14.5,relief:{long:9,angle:40}},je={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function Gf(e,t=Ie){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Jt(e){return Gf(e.slice())}function iB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Ie()*e.length|0]}function Bo(e,t){return e+(Ie()*(t-e+1)|0)}function Xn(e,t){return e+Ie()*(t-e)}const aB=Math.PI*2,u8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],r1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function f8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function d8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return f8();const o=r1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function h8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function cB(e){const t=r1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=r1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=u8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function p8(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Np(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=u8(r,s);return[i[0]/q.boule,i[1]/q.boule,i[2]/q.boule]}function pg(e,t,n,o=0){h8(d8(t,n),e,e),o%60===0&&cB(e)}function lB(e,t,n){const o=new Float64Array(9);return h8(d8(t,-n),e,o),o}function E3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const o2=(()=>{const e=nn.couture.forme,t=1-e,n=[];for(let o=0;o<nn.points;o++){const r=o/nn.points*aB;n.push(r1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function uB(e){return e<.25?0:e<.55?1:2}function fB(e,t){const n=[[],[],[]],o=o2.length;let r=E3(e,o2[o-1]);for(let s=0;s<o;s++){const i=E3(e,o2[s]);i[2]>0&&r[2]>0&&n[uB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const to=Sr,px=1/60,ph=q.boule,G0=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function z0(e){return e+to.marche}function m8(e){const t=ph*to.loge;return z0(e)-Math.sqrt(ph*ph-t*t)}function mg(e,t){return t<=e?1:1+(to.gorge-1)*G0((t-e)/to.marche)}function dB(e,t){const n=Math.max(0,mg(e,t)-ph),o=m8(e);return n*(1-G0((t-(o-to.centre))/to.centre))}function g8(e,t,n){const o=m8(e),r=Math.max(.05,o-t),s=Math.max(.1,n),i=Math.min(to.contact,s),a=(s*s-i*i)/(2*r),c=a>1e-6?(s-i)/a:r/s;return{pas:0,s0:t,v0:s,a,contact:c,vHit:i,siege:o}}function cu(e){return e.pas*px-e.contact}function Qp(e,t){if(t<e.contact)return{s:e.s0+e.v0*t-.5*e.a*t*t,v:e.v0-e.a*t,enfonce:0};const n=t-e.contact,{omega:o,zeta:r}=to.ressort,s=o*Math.sqrt(1-r*r),i=Math.exp(-r*o*n),a=e.vHit/s*i*Math.sin(s*n),c=e.vHit*i*(Math.cos(s*n)-r*o/s*Math.sin(s*n));return{s:e.siege+a,v:c,enfonce:a}}function hB(e,t){return to.recul*G0(t/Math.max(1e-6,e.contact))}function mx(e){const t=e.pas*px,n=Qp(e,t),o=hB(e,t),r=t>=e.contact?e.siege:n.s;return{avance:r-q.profondeur-o,profondeur:q.profondeur+o+(n.s-r)}}function pB(e,t,n){const o=cu(e),r=to.onde;if(o<0||o>r.duree)return 0;const s=(n-(z0(t)-r.vitesse*o))/r.largeur;return Math.exp(-s*s)*Math.exp(-o*r.amorti)}function mB(e){const t=cu(e);if(t<0||t>.5)return{x:0,y:0};const n=to.secousse.px*Math.exp(-t/to.secousse.amorti);return{x:n*Math.sin(t*190)*.6,y:n*Math.sin(t*230+1)}}function gB(e){return 1-Math.max(-.04,Math.min(.07,e*2.2))}function gx(e,t=!1){if(e<0)return{recul:0,opacite:1};const n=e*px,{recul:o,efface:r}=to.depart,s=G0(n/o.duree);return{recul:t?0:o.rayons*s*s,opacite:1-G0((n-r.de)/r.en)}}const yB=Sr.depart.efface.de+Sr.depart.efface.en,S3=1,P3=5;function zn(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const bB=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],xB=(e,t)=>(e%t+t)%t;function vB(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[xB(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&bB.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,x=M=>f+(h-f)*M;for(let M=0;M<S3;M++){const b=(M+.25+.5*zn(e,c,g,M))/S3,A=.06+.05*zn(e,c,g,M+7),w=.12+.2*zn(e,c,g,M+3),L=y(b)+(c+.5-y(b))*w*2,E=x(b)+(.5-x(b))*w*2;s.push(y(b-A),x(b-A),L,E,y(b+A),x(b+A))}for(let M=0;M<P3;M++){const b=(M+zn(e,c,g+30,M))/P3,A=y(b),w=x(b),L=c+.5-A,E=.5-w,k=Math.hypot(L,E)||1,T=(zn(e,c,g+40,M)-.5)*1.1,P=Math.cos(T),S=Math.sin(T),R=(L*P-E*S)/k,B=(L*S+E*P)/k,F=.06+.12*zn(e,c,g+50,M);i.push(A,w,A+R*F,w+B*F);for(const I of[.4,.7]){const $=A+R*F*I,_=w+B*F*I;for(const O of[-.7,.7]){const V=Math.cos(O),J=Math.sin(O);i.push($,_,$+(R*V-B*J)*F*.35,_+(R*J+B*V)*F*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const yx=Math.PI/2,bx=Math.PI/4,y8=e=>wo.douceur*Math.abs(e)/yx;function MB(e){return e.k==="g"?y8(e.a):e.a>0?fo.bosseLong:fo.plongeLong}function b8(e){return(e.a>0?fo.bosse+fo.fond:-8)*Math.PI/180}const Fd=12;function x8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*le.droit/wo.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=y8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=le.relief,a=(t?i.long:MB(s))/Fd,c=t?Math.sign(s.a)*i.angle*Math.PI/180:b8(s);for(let u=0;u<Fd;u++){const f=c*(Math.sin(Math.PI*(u+1)/Fd)-Math.sin(Math.PI*u/Fd));n.push({len:a,dth:0,dps:f/a})}}}return n}function wB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of x8(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function xx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return wB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function v8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const AB=()=>[bx,yx];function M8(e){const t=AB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function w8(e){const t={k:"p",a:e()<fo.bosses?1:-1};return t.a=b8(t),t}const A8=e=>e()<wo.pentes?w8(e):M8(e);function CB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function T3(e,t,n){const o=t?.evenements??wo.evenements,r=i=>t&&i>0?t.droit:wo.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(A8(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=w8(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=M8(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!v8(xx(s,.5,!0)))return s}return CB(s),s}const gg=e=>e.k==="g"?`g${Math.round(e.a/bx)}`:e.a>0?"m":"d";function D3(e){return e.v.map(gg).join(",")}const wu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),mh=(e,t)=>e[Math.floor(t()*e.length)];function r2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function B3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const R3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function kB(e,t,n){switch(e){case"miroir":{const o=wu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>gg(t.v[s])!==gg(t.v[s+1]));if(!o.length)return null;const r=mh(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(r2(t,Math.floor(n()*t.v.length)),t);case"plus":return B3(t,Math.floor(n()*(t.v.length+1)),A8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=wu(t,"g");if(!o.length)return null;const r=t.v[mh(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?bx:yx),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=wu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=wu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())r2(t,r);return t}case"deplacee":{const o=wu(t,"p");if(!o.length||t.v.length<2)return null;const r=mh(o,n),s=t.v[r];r2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return B3(t,i,s),t}}}const LB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function EB(e,t){const n=new Set([D3(e)]),o=[],r=Gf([...R3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:mh(R3,t),a=kB(i,LB(e),t);if(!a)continue;const c=D3(a);n.has(c)||v8(xx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const $d=.05;function SB(e){const t=x8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/$d)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*$d<=a+f;i++){const p=Math.max(0,i*$d-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:$d,longueur:n}}function C8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function yg(e,t){return C8(e.caps,e.ds,t)}function s1(e,t){return C8(e.pentes,e.ds,t)}const k8=Math.PI/180,s2=.05;function PB(e,t){return s1(e,t)-fo.fond*k8}function TB(e,t){const n=q.vitesse,o=fo.allureFond*n,r=fo.gravite*Math.sin(fo.fond*k8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=fo.plancher*n,a=fo.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function DB(e,t,n){const o=t-q.profondeur,r=Math.max(2,Math.ceil(o/s2)+2),s=new Float64Array(r);let i=0,a=q.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+TB(a,PB(e,f+q.profondeur-q.entree))*n);for(;c+1<r&&(c+1)*s2<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:s2,pas:u}}function jp(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const U=1/60,i1=Math.PI*2,rs=(e,t)=>(e%t+t)%t,Gp=(e,t,n)=>Math.max(t,Math.min(n,e));function BB(e=q.vitesse){const t=e/q.longueur;return q.rotation*q.cases/t*q.marge}function F3(e,t=!1,n=0,o=null){const r=o?T3(e,wo.retenir,o):T3(e),s=EB(r,e).map(h=>h.chemin),i=Gf([r,...s],e),a=SB(r),c=q.entree+a.longueur,u=DB(a,c,U);let f=q.sansTrou;for(let h=Math.round(n/U);h>0;h--)f+=jp(u,f-q.sansTrou)*U;const d={avance:0,vitesse:q.vitesse,tour:0,vitesseTour:0,roulis:0,balle:f8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:u,traces:i,iVrai:i.indexOf(r),bouchon:null,sortie:-1,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(L8(d)),zf(d),d}function ya(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function dc(e,t,n){const o=ya(e,t);return!!o&&o.trous[rs(Math.floor(n),q.cases)]===1}function L8(e){return rs(-Math.PI/2+e.roulis-e.tour,i1)/(i1/q.cases)}function E8(e){return(e.avance+q.profondeur)/q.longueur}function S8(e){return e.avance+q.profondeur-q.entree}function RB(e,t){const n=q.densite,o=qB(n),r=IB(n),s=UB(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<q.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<q.parts.epars+q.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=$3(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),u=e.alea()*2-1,f=Math.max(q.ecart,Math.round(Math.abs(u)*c));a({type:"calme",n:o,cible:$3(e,u)*f});const d=$B(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const FB=.7;function $B(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function IB(e){return(.08+.22*e)*q.epars}function qB(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function _B(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||OB(n))return;const o=q.cases,r=Math.floor(o/2),s=1+q.ecart,i=Math.round(e.sure),a=rs(i-t+r,o)-r,c=rs(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const u=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+u*(s-Math.abs(a))}function $3(e,t){const n=e.ouvertes[0],o=q.cases,r=Math.floor(o/2),s=n?rs(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function OB(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function UB(e){return Gp(Math.round(1.6-1.2*(e-.5)),0,3)}function NB(e,t){const n=q.cases,o=new Uint8Array(n),r=t*q.longueur;if(e.sansTrous||r<Math.max(q.entree,e.sansTrou)||r>e.fin-wo.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=jp(e.allure,r-q.profondeur),i=BB(s);e.motifs.length||RB(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<q.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const u=e.ouvertes[0];u&&e.heure-u.depuis>=q.immobile-q.prevenance&&_B(e,u.c);const f=a.motif.type==="epars"?i*FB:i;if(e.sure+=Gp(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let x=0;x<n;x++)e.alea()<a.motif.p&&(o[x]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=rs(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const x of e.ouvertes)e.heure-x.depuis>=q.immobile&&(o[x.c]=1);for(let x=g;x<=y;x++)o[rs(c+x,n)]=0;e.ouvertes=e.ouvertes.filter(x=>o[x.c]!==1);for(let x=g;x<=y;x++){const M=rs(c+x,n);e.ouvertes.some(b=>b.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=q.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function P8(e,t){const n=ya(e,t);n&&(n.givre=vB(t,n.trous,ya(e,t-1)?.trous??null,ya(e,t+1)?.trous??null))}function zf(e){const t=q.longueur;for(;e.suivante*t<e.avance+q.loin+t;)e.rangees.push(NB(e,e.suivante)),e.suivante++,P8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+q.proche;)e.rangees.shift(),e.base++}function QB(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),vx(t,e.avance)}function T8(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function vx(e,t){t>e.avance&&(e.avance=t,zf(e))}function jB(e,t=q.roulis){return Math.max(-.5,Math.min(q.roulisMax,e*t))}const hr=1-q.boule,GB=Math.round(Er.duree/U),zB=e=>{const t=Gp(e,0,1);return t*t*(3-2*t)};function VB(e,t){const n=-Math.PI/2+t*U;e.elan={x:hr*Math.cos(n),y:hr*Math.sin(n),vx:t*hr*Math.sin(n),vy:-t*hr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function bg(e){const t=Er,n=zB((e.pas*U-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-hr-e.y)*n}}function JB(e,t){const n=Er;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<hr)return;const r=e.x/o,s=e.y/o;e.x=r*hr,e.y=s*hr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const WB=.03;function HB(e,t){const n=bg(t),o=Math.max(1,Math.round(U/Er.pas));for(let i=0;i<o;i++)JB(t,U/o);t.pas++;const r=bg(t),s=Math.hypot(r.x,r.y);if(e.roulis=rs(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,i1)-Math.PI,s>hr-WB){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/U;t.w=Np(e.vitesse,-i,e.roulis)}t.pas>=GB&&(e.elan=null,e.roulis=0)}function YB(e){if(e.bouchon&&e.fin!==void 0){const n=e.bouchon;return cu(n)>=0?0:dB(e.fin,Qp(n,n.pas*U).s)}if(!e.elan)return hr;const t=bg(e.elan);return Math.hypot(t.x,t.y)}function XB(e){return e.elan?e.elan.w:Np(e.vitesse,e.vitesseTour,e.roulis)}function KB(e,t){t.pas++;const n=Qp(t,t.pas*U);e.avance=Math.max(e.avance,mx(t).avance),zf(e),e.vitesse=n.v;const o=1-Math.exp(-U/.15);e.vitesseTour-=e.vitesseTour*o,e.tour+=e.vitesseTour*U,e.roulis-=e.roulis*o,e.peur-=e.peur*o,e.eclair>0&&e.eclair--,pg(e.balle,Np(n.v,e.vitesseTour,e.roulis),U,e.age),e.sortie>=0?e.sortie++:cu(t)>=Sr.tenue&&(e.sortie=0)}function ZB(e){if(e.sortie>=0)return;const t=e.fin-Sr.frein,n=e.bouchon??g8(e.fin,Math.max(t,e.avance+q.profondeur),jp(e.allure,t-q.profondeur));n.pas=Math.max(n.pas,Math.ceil((n.contact+Sr.tenue)/U)-1),e.bouchon=n,e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,mx(n).avance),zf(e)}const I3=Math.ceil(q.grace*q.vitesse*fo.plafond*U/q.longueur)+2;function eR(e,t){for(let n=t-1;n<=t+I3;n++)ya(e,n)?.trous.fill(0);for(let n=t-2;n<=t+I3+1;n++)P8(e,n)}function tR(e,t){const n=Gp(t,-1,1);if(e.age++,e.bouchon){KB(e,e.bouchon);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?fs.arret:fs.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-U/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=jp(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*U,zf(e),!e.elan&&e.avance+q.profondeur>=e.fin-Sr.frein){e.bouchon=g8(e.fin,e.avance+q.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*q.rotation*i1,i=1-Math.exp(-U/q.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*U,r?(pg(e.balle,r.w,U,e.age),HB(e,r)):(e.roulis+=(jB(e.vitesseTour)-e.roulis)*(1-Math.exp(-U/.15)),pg(e.balle,Np(e.vitesse,e.vitesseTour,e.roulis),U,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=E8(e),c=Math.floor(a),u=a-c,f=L8(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=q.peur;y++)if(dc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-U/.12)),e.elan)return;if(e.chute>=0){++e.chute>=q.chute&&(eR(e,c),e.chute=-1,e.grace=q.grace);return}if(e.grace>0||!dc(e,c,d))return;const m=q.tolerance;h<m&&!dc(e,c,d-1)||h>1-m&&!dc(e,c,d+1)||u<m&&!dc(e,c-1,d)||u>1-m&&!dc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=q.eclair,e.grace=q.graceImmortel):e.chute=0)}function Mx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:a1(Oe.fils.bleue),rouge:a1(Oe.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function a1(e){return Math.round(e*ne.montee/U)}const c1=a1(1)-1;function D8(e){return Math.min(c1,a1(e))}function nR(e){const t=Oe.eclats,n=[];for(let o=0;o<t.n;o++)n.push(D8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function oR(e,t,n,o,r){const s=Oe.bandeau,i=[],a=c=>{i.push({c,t:D8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function B8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const rR=["tn","dl","sv"];function wx(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function l1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-c8.garde*no}function Ax(e){return wx(e)||l1(e)}function sR(e,t){const n=rR.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function iR(e,t=!1){const[n,o]=t?[Rd.premierMin,Rd.premierMax]:[Rd.ecartMin,Rd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function Vf(e,t,n=Ie){_i("evenement");const o=sR(t,n),r=iR(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const Jf="(hover: none) and (pointer: coarse)";let i2=null;function lu(){return i2===null&&(i2=typeof matchMedia=="function"&&matchMedia(Jf).matches),i2}function xg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(j0.max,Math.max(j0.min,n)):1}function R8(e){return lu()?e8*xg(e,j0.largeur):1}function aR(e,t){return lu()?e8*xg(e,j0.largeur)*xg(t,j0.hauteur):1}function cR(){return lu()?OD:_D}function lR(e){return lu()?1+2*e/hi:1}const mo=3,Cx=4,l=F8();function F8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:mo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:QD,motesRejetees:[],ondes:[],braise:null,braiseTimer:ID,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:c8.a*no,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:Mx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return Vf(e,null),e}function zp(){l.birdX=l.width/3,l.birdY=l.height*.5}function uR(){const{width:e,height:t}=l;Object.assign(l,F8()),l.width=e,l.height=t,zp(),l.currentSpeed=l.targetSpeed=2.4*R8(e)}function z(e,t,n){return e<t?t:e>n?n:e}function u1(e,t,n,o,r,s,i){const a=z(e,o,o+s),c=z(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function vg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function kx(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??be)/2:e.x}function Lx(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function $8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function ba(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??be;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function Cs(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??be,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,cn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-cn]}),s}function Wf(e,t){return Cs(e,t).map(n=>n.rect)}function I8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const q8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function V0(){return l.flightFrames/no}function _8(e){return l.flightFrames>=q8[e]*no}const f1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},vie=Math.max(...Object.values(q8),...f1.paliers.map(e=>e.a+f1.montee))*no;function fR(e){let t=1;for(const n of f1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/f1.montee);t+=(n.vitesse-t)*o}return t}const So=e=>e*Math.PI/180,Mg=[[So(-60),0,So(60)],[0,So(120),So(240)],[So(90),So(180),So(270)],[0,So(75),So(165)],[0,So(100),So(195)]],dR=Math.PI*(3-Math.sqrt(5)),hR=7,q3=4;function d1(e){const t=l.fuseTurn++,n=Mg[t%Mg.length],o=t%hR*dR,r=_8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%q3===q3-1}}function wg(e){return e.dirs??Mg[0]}function pR(e,t){const n=t-e;return Math.abs(n)<d0.seuil?t:e+n*(n<0?d0.entree:d0.sortie)}function _3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const mR=1.4;function gR(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-mR*Math.max(-1,Math.min(1,n)),ouv:Math.min(_3(e%197),_3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function yR(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const Vp=.4;function O3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function bR(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(dg-2));return ti.premier+(ti.plafond-ti.premier)*t}function U3(e,t,n){const o=bR(n),r=o>=e?ti.montee:ti.retour;return(e+(o-e)*(r<=0?1:O3(t/r)))*(1-O3((t-ti.tenue)/ti.effacement))}function xR(){return l.mult!==l.traineeMult?(l.traineeDe=U3(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,U3(l.traineeDe,l.traineeAge,l.traineeMult)}const O8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),vR=O8(Ke),MR=O8(Li);function wR(e){return e<=0?Ke:`rgb(${Ex(e).join(",")})`}function Ex(e){const t=Math.max(0,Math.min(1,e));return vR.map((n,o)=>Math.round(n+((MR[o]??n)-n)*t))}function U8(e,t){return`rgba(${Ex(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function N8(e,t){return e*(1+(ti.encre/Vp-1)*Math.max(0,Math.min(1,t)))}function AR(e=0){return[-11,.75*e]}const CR={haut:[-3,-10],bas:[-3,10]};function Jp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function kR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Hf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=nt,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=nt,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function LR(e){e.strokeStyle=nt,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const Q8=800,ER=1.3,SR=8,PR=46,j8=54,G8=36;function N3(e){const t=z(e,0,1);return t*t*(3-2*t)}function a2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function te(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function TR(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=ee.dur-l.bouT-ee.ondeImplo,t=N3(e/ee.vitIn),n=N3((l.bouT-(ee.endWin-ee.vitOut))/ee.vitOut);return 1+(ee.vit-1)*t*n}function Sx(e,t){l.bouChocs.push({an:e,t:0,f:z(t,0,1)}),l.bouChocs.length>SR&&l.bouChocs.shift()}function DR(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=a2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=a2(e,i+u),h=a2(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function p0(e,t,n,o,r,s,i){l.bouParts.length>=Q8||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function J0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);p0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;p0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;p0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function Q3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;p0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function BR(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ee.r*(1+Math.random()*.15);p0("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function z8(){return ee.dur-l.bouT}function V8(){const e=z8(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return z(.5+.5*t,0,1)}function Px(){const e=z8(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ee.penteMin+(ee.penteMax-ee.penteMin)*z(.5+.5*t,0,1)}function RR(){if(l.bouOnde>=0&&l.bouOnde<ee.ondeImplo)return;const e=V8(),t=z((l.bouVit-1)/(ee.vit-1),0,1),n=ee.pluie*ER*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=Px(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=Q8)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function FR(){const e=l.currentSpeed*l.slowMul,t=Px();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function Tx(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=ee.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:ee.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:j8})}}function $R(){return l.bouTroph.filter(e=>!e.lache)}function Dx(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=j8}}function IR(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function qR(){const e=TR();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(BR(),RR()),FR(),IR();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<PR);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>ee.ondeImplo+ee.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>G8&&(l.bouPop=-1)}function _R(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const OR=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Al=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function mi(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Bx=e=>Math.max(0,Math.min(1,e)),h1=(e,t)=>(e%t+t)%t,p1=[228,233,246],UR=[174,185,224],NR=[185,166,204],ds=375,QR=[.05,.15],Ag={retard:30,duree:300},Fa={alea:Vo(Dt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function jR(e){return mi((e-.3)/.6)}function Yf(){return Fa.presence*Dt.charge}function GR(e,t){return e<0?0:e<t.monte?mi((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function gh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*GR(e.age-o.d,o));return n}function Wp(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function j3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),Wp(e)}function zR(e,t){const n=ds*.27,o=ds*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const x=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(x)*M,p+=Math.cos(x)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const b=e()<.5?-1:1,A=(u?25:45)+e()*(u?40:110);s(h,p,m+b*(.45+e()*.6),u+1,A,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function VR(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:ds*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=zR(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Dt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return Wp(s)}function JR(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:ds*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return Wp(o)}function WR(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Dt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return Wp({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:ds*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function HR(e,t,n,o=!1){const r=Fa;r.presence=jR(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<Ag.retard+Ag.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=te(),c=i(),u=i(),f=i();if(!o&&c<Dt.lointains/3600*s){const d=JR(i,t,n);r.eclairs.push(a?j3(d):d)}if(!o&&r.calme>Dt.ecart&&u<Dt.eclairs/3600*s*s*1.6){const d=VR(i,t,f<Dt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(j3(d));else{r.eclairs.push(d);const h=Math.round(Dt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(WR(i,d,t))}}}function YR(){let e=0;for(const t of Fa.traits){const n=(t-Ag.retard)/60;n>0&&(e+=.6*mi(n/.8)*(1-mi((n-1.5)/3.5)))}return Dt.pluie*(.8*Fa.presence+Math.min(1,e))}function XR(){return Fa.eclairs.length>0}function KR(e,t){const n=[];if(e<=0)return n;for(const o of Fa.eclairs){const r=gh(o)*Dt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*mi(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function ZR(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Rx=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function eF(e){return 1-Rx.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const _c=3;function tF(e,t,n){const o=Vo(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(ds/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Bx(d-p),y=m*m*(3-2*m),x=g*g*(3-2*g),M=h1(h,r),b=h1(h+1,r),A=a[p*r+M]+(a[p*r+b]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+b]-a[(p+1)*r+M])*y;return A+(w-A)*x}}function c2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([tF(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return Bx((u/i-.5)*2.4+.5)}}function nF(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=ds*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=mi(a)*Math.min(1,.45+.75*r),u=1-mi((i-o)/120),f=mi(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function oF(e){return{corps:c2(e.graine,e.periode,260,5),detail:c2(e.graine+7,e.periode,70,4),bord:c2(e.graine+13,e.periode,340,3)}}let Id=null,G3=!1;function rF(){if(Id||G3)return Id;const e=[];for(const t of Rx){const n=Math.ceil(ds*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/_c),r=Math.ceil(n/_c),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return G3=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=oF(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=nF(t,f,h*_c,d*_c),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return Id=e,Id}let hc=null;function J8(e,t){if(hc&&hc.W===e&&hc.H===t)return hc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/_c),a.height=Math.ceil(t/_c);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(hc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},hc)}function W8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function H8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let z3=[];function sF(e,t,n){const o=Al(n),r=z3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),X8(i,t.width,t.height,n),z3[e]={cle:o,toile:s},s):null}let V3=null,Au=null,qd=0;const iF=.5/255;function Cg(e,t,n,o,r,s){if(!o.length)return;const i=J8(t,n);if(i){if(V3!==o){V3=o,Au=null,qd=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?NR:UR;qd=Math.min(1,qd+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),x=g*(h?.5:.8);Au=W8(Au,{x0:f-g,y0:y-x,x1:f+g,y1:y+x}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let b=0;b<=6;b++)M.addColorStop(b/6,Al(m,p*Math.pow(1-b/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Au&&qd*s>=iF&&H8(e,i.c,t,n,Au,s)}}function aF(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),Y8(e,t,n,o,r,s,i,a)}function Y8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-h1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function X8(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Al(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function cF(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=rF(),u=J8(t,n);if(!c||!u)return;const f=n/ds,d=-(1-Fa.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:x,x:M,y:b}of o){if(y.sorte==="loin")continue;const A=x*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=b+d*.6,L=y.r*f;h=W8(h,{x0:M-L,y0:w-L,x1:M+L,y1:w+L});const E=p.createRadialGradient(M,w,0,M,w,L);for(let k=0;k<=6;k++)E.addColorStop(k/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-k/6,1.6))})`);p.fillStyle=E,p.fillRect(M-L,w-L,2*L,2*L)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),Rx.forEach((y,x)=>{const M=c[x],b=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=sF(x,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-h1(A,b);E<t;E+=b)e.drawImage(w,E,d,b,M.haut*f);e.restore()}if(!h)return;x>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,Y8(g,t,n,M.sombre,b,M.haut*f,A,d),g.globalAlpha=1),aF(u.bx,t,n,M.clair,b,M.haut*f,A,d);const L=u.bx;L.globalCompositeOperation="source-in",L.drawImage(u.a,0,0),X8(L,u.b.width,u.b.height,p1),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&H8(e,u.d,t,n,h)}function lF(e){const t=gh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*gh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*gh(e,n=>!!n.premier)+3*t),avance:e.age<0?Bx((e.age+5)/5):1}}const K8=[[9,.05],[4,.13],[1.5,.9]];function Z8(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of K8)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Al(r,0)),d.addColorStop(1,Al(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let x=g*m;x<=Math.min(h.length-1,(g+1)*m);x++){const[M,b]=h[x];if(b>i)break;y?e.lineTo(M,b):(e.moveTo(M,b),y=!0)}e.stroke()}}}let J3=new WeakMap;function W3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=K8[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),Z8(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function eC(e,t,n,o,r,s,i){const a=Math.min(1,Dt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=lF(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?OR(p1,r,.25):p1;if(e.save(),e.translate(f.x-(s-f.defile0)*QR[o],0),e.scale(n,n),d.avance<1||!(u>0)){const x=m.y0+(m.y1-m.y0)*d.avance;Z8(e,m,m.brins,M=>M.niveau===0?h:p,y,g,x)}else{const x=u*n,M=`${Al(y)}|${x}|${g}`;let b=J3.get(f);(!b||b.cle!==M)&&(b={cle:M,tronc:W3(m,m.brins.filter(w=>w.niveau===0),y,g,x),branches:W3(m,m.brins.filter(w=>w.niveau!==0),y,g,x)},J3.set(f,b));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,L]of[[b.branches,p],[b.tronc,h]])!w||L<.01||(e.globalAlpha=L,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const m1={actif:!1};function tC(){return m1.actif&&l.lives<=1}const Cu=.17,l2=.43,$s=.83,m0=e=>Math.max(0,Math.min(1,e)),yt=e=>{const t=m0(e);return t*t*(3-2*t)},H3=e=>{const t=m0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function uF(e){const t=yt(e/Cu),n=m0((e-Cu)/($s-Cu)),o=.8*yt((e-Cu)/(l2-Cu))+.2*yt((e-$s)/((1-$s)*.7)),r=1-yt((e-$s)/((1-$s)*.6)),s=m0((e-l2)/($s-l2)),i=m0((e-$s)/(1-$s)),c=-.3*t*(1-H3(n*3))+3*Math.PI*H3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function Fx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,x)=>[r(m,y),r(g,x)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function fF(e,t,n,o,r,s){if(r<=0||r>=1||te())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*yt(r);e.save(),e.strokeStyle=Ke,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const G=dr,Ro=26,Vt=Ro,ts=G.detache+G.elan,Oc=G.hisse+G.coups*G.coup,Si=Oc+G.pose,nC=Si+G.formation,Zo=nC+G.tient,oC=Zo+G.retrait,nl=oC,ta=nl+G.fane,ni={mue:Si,mueFin:nC,lache:Zo,retraitFin:oC,vol:Zo+G.reprise,feuille:ta,fin:ta+G.feuille},dF=(()=>{const e=Array.from({length:G.coups},(o,r)=>r===0?.55:r===G.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),xe=(e,t)=>e[t];function hF(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function rC(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*G.vaEtVient*n;return{dx:G.balance*Math.sin(r)*o,dy:G.chute*Math.pow(n,1.3),rot:G.incline*Math.cos(r)*o,a:n<.5?1:1-yt((n-.5)/.5),u:n}}const pF=e=>yt((e-Si)/G.efface);function mF(e){return e<Zo||e>=ni.vol?0:-3*Math.sin(Math.PI*(e-Zo)/G.reprise)}function Y3(e,t,n,o,r,s){return{t:G.detache-1,e:s/G.cadreRef,x0:e,y0:t,large0:n,xBille:z(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Vt),qy:new Float32Array(Vt),qxAvant:new Float32Array(Vt),qyAvant:new Float32Array(Vt),nee:!1,chute:null,glisse:0}}function sC(e,t){const n=G.queue*e,o=G.masse*G.pesanteur*e,r=o/G.raideur,s=t/2-n-G.pointe-o/G.raideurQueue-r;return{L:n,poids:o,bas0:t-G.tenue*e,haut:s}}function gF(e,t,n,o){const{poids:r,bas0:s,haut:i}=sC(e.e,o),a=r/G.raideur,c=L=>{const E=dF[L];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<G.hisse)return{x:e.xBille,y:s,k:G.raideur,ecrase:0,effort:0};if(t>=Oc){const L=t>=nl?i+G.descend*yt((t-nl)/G.fane):i;return{x:n/3,y:L,k:G.raideur,ecrase:0,effort:0}}const u=Math.min(G.coups-1,Math.floor((t-G.hisse)/G.coup)),f=(t-G.hisse-u*G.coup)/G.coup,d=c(u),h=c(u+1),p=L=>L>0&&L<G.coups?G.cede*e.e:0,m=d.y+p(u),g=G.creux*e.e,y=h.y-G.depasse*e.e;let x,M,b,A=0,w=0;if(f<.2)A=yt(f/.2),x=m+g*A,M=d.x,b=G.raideur*.85;else if(f<.74){const L=(f-.2)/.54;w=Math.sin(Math.PI*L),A=1-yt(L/.3);const E=yt(L);x=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,b=G.raideur*1.5}else x=y+(h.y+p(u+1)-y)*yt((f-.74)/.26),M=h.x,b=G.raideur*.8;return{x:M,y:x-r/b,k:b,ecrase:A,effort:w}}function yF(e,t,n,o){const{L:r,poids:s}=sC(e.e,n),i=t>=G.accroche&&t<Zo;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-G.freinCoeur*e.vx,f=o.k*(o.y-e.y)-G.freinCoeur*e.vy;if(i&&t<Si){const d=e.bx-(e.x-Math.sin(e.rot)*G.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*G.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,x=p>r?Math.max(0,G.raideurQueue*(p-r)+G.freinQueue*y):0;u+=x*m,f+=x*g,e.tension=x,e.bvx=(e.bvx-x*m/G.masse*.25)*G.freinBalance,e.bvy=(e.bvy+(-(x*g)/G.masse+G.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function bF(e,t){return e<G.arret?t*yt((e-ts)/(G.arret-ts)):e<Zo?t-7:Math.max(.01,(t-7)*(1-yt((e-Zo)/G.retrait)))}function xF(e,t,n,o,r,s){if(t<G.accroche||t>=Zo)return null;if(t<Si){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*yt((t-Si)/G.formation)]}function vF(e,t,n,o,r,s){if(t<ts)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=G.queue*e.e,d=bF(t,f)/(Vt-1),h=xF(e,t,n,o,r,s);for(let p=1;p<Vt;p++){const m=(xe(i,p)-xe(c,p))*.985,g=(xe(a,p)-xe(u,p))*.985;c[p]=xe(i,p),u[p]=xe(a,p),i[p]=xe(i,p)+m,a[p]=xe(a,p)+g+.12}if(t>=G.arret-4&&t<G.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Vt-7;g<Vt;g++){const y=(g-(Vt-8))/7;i[g]=xe(i,g)+z((p-xe(i,g))*.05,-3,3)*y,a[g]=xe(a,g)+z((m-xe(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Vt-1]=h[0],a[Vt-1]=h[1];else for(let p=1;p<Vt-1;p++)i[p]=xe(i,p)+(xe(i,p-1)+xe(i,p+1)-2*xe(i,p))*.3,a[p]=xe(a,p)+(xe(a,p-1)+xe(a,p+1)-2*xe(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Vt-1;m++){const g=xe(i,m+1)-xe(i,m),y=xe(a,m+1)-xe(a,m),x=Math.hypot(g,y)||1e-4,M=m===0?0:1,b=m+1===Vt-1&&h?0:1,A=M+b;if(!A)continue;const w=(x-d)/x/A;i[m]=xe(i,m)+g*w*M,a[m]=xe(a,m)+y*w*M,i[m+1]=xe(i,m+1)-g*w*b,a[m+1]=xe(a,m+1)-y*w*b}if(!(t<Zo))for(let p=1;p<Vt;p++){const m=xe(i,p)-xe(i,p-1),g=xe(a,p)-xe(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=xe(i,p-1)+m/y*d,a[p]=xe(a,p-1)+g/y*d)}}function X3(e,t,n){const o=z((t-ts)/(G.arret-ts),0,1),r=n-G.tenue*e.e;return hF([e.x0,e.y0-6*G.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function iC(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===G.accroche&&(e.bx=xe(e.qx,Vt-1),e.by=xe(e.qy,Vt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<ts){const g=yt((o-G.detache)/G.elan);e.y=e.y0-6*G.gonfle*g,e.largeur=e.large0*(1+G.gonfle*g)}else if(o<G.arret-6){const[g,y]=X3(e,o,n),[x,M]=X3(e,o-1,n);e.vx=g-x,e.vy=y-M,e.x=g,e.y=y,e.vise=z(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const b=e.large0*(1+G.gonfle);e.largeur=b+(G.largeur-b)*yt((o-ts)/(G.arret-ts))}else if(o<ta){const g=gF(e,o,t,n);r=g.ecrase,s=g.effort,yF(e,o,n,g),e.largeur=G.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=rC(o-ta,G.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=G.masse*G.pesanteur*e.e,c=o>=G.accroche&&o<Zo,u=c?z((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=yt((o-nl)/G.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=nl&&o<ta&&(e.largeur=G.largeur*(1-.12*f));const d=z((o-G.hisse)/(Oc-G.hisse),0,1)*G.coute;if(o<nl?e.terni=d:o<ta?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=G.arret-6&&o<ta){const g=-Math.atan2(xe(e.qx,4)-xe(e.qx,0),Math.max(1,xe(e.qy,4)-xe(e.qy,0)))*.7;e.vise+=(z(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+G.penche*f;const h=o>=Oc?yt((o-Oc)/(Si-Oc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/G.largeur;vF(e,o,t,n,e.x-Math.sin(e.rot)*G.pointe*e.sy*p,e.y+Math.cos(e.rot)*G.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=ts&&e.y>=G.largeur*.75&&(e.relais=o)}function MF(e,t,n){return e.t<Si?[e.vuX,e.vuY]:[t/3,n/2+mF(e.t)]}const pt=dr;function kg(e,t,n){return Math.max(t,Math.min(n,e))}function Lg(e){const t=kg(e,0,1);return t*t*(3-2*t)}function K3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const wF=pt.dessous-pt.detache-pt.elan;function u2(e,t,n,o){const r=kg((e-pt.elan)/wF,0,1),s=r*r,i=[0,-6*pt.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=K3(i,a,c,u,s),[h,p]=K3(i,a,c,u,Math.max(0,s-.03)),m=kg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+pt.gonfle+(o-1-pt.gonfle)*Lg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function AF(e,t,n,o){if(e<pt.elan){const m=Lg(e/pt.elan),g=1+pt.gonfle*m;return{dx:0,dy:-6*pt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=pt.flanche-pt.detache;if(e<r)return u2(e,t,n,o);const s=u2(r,t,n,o),i=u2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=pt.tombeDernier-pt.detache,u=Math.min(e,c)-r,f=Lg(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+pt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=rC(e-c,pt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function CF(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/pt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function kF(e,t){if(te())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=Y3(l.width-30,-20,pt.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+pt.sous-c,bas:i.bottom,porte:pt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=Y3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let Pc=null;function LF(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function aC(e){return e.dernier?AF(e.age,e.cx,e.cy,e.porte):CF(e)}function cC(){const e=l.sauveur,t=e?aC(e):null;if(!e||!t){Pc?.remove(),Pc=null;return}Pc??=LF(),Pc.style.height=`${e.bas}px`;const n=Pc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function EF(){const e=l.sauveur;e&&(e.age++,aC(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||iC(t,l.width,l.height),t.t>ni.feuille&&(t.glisse+=o1.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=ni.fin&&(l.porteur=null)),(Pc||l.sauveur)&&cC()}function SF(){l.sauveur=null,l.porteur=null,cC()}const W0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],Z3=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function PF(e){let t=Z3[0]?.parts??{};for(const n of Z3)e>=n.a&&(t=n.parts);return t}function TF(e,t){const n=W0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of W0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function e5(e,t){const n=W0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of W0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const f2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",t5=e=>e==="porte"||e==="serie";function Hp(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function lC(e){return Math.max(0,e-St)/2}function DF(e,t){return Math.max(0,e)*hi*lx.allure+lC(t)}function BF(e,t){return Math.max(0,e-lC(t))/(hi*lx.allure)}function RF(e){return e==="haut"?"bas":"haut"}function Eg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function FF(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<Ze.apres||n)return!1;l.dernierFendu=!0;const o=Ie()<.5?"haut":"bas",r=t===1?Xn(Ze.distMin,Ze.distMax):Xn(Ze.foncerMin,Ze.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function $F(e,t){if(e.x-t.dist<=l.birdX+St+Ze.gardeFonce)return!1;const n=e.x-t.dist-Ze.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??be;if(o.x<e.x&&o.x+r>n)return!1}return!0}function IF(e,t){const n=e.x+(e.w??be),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-Ze.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=BF(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*St-c*Hp())}return r}function n5(e,t){return t.sens===-1&&!$F(e,t)&&(t.sens=1,t.dist=Xn(Ze.distMin,Ze.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,IF(e,t)),t.dist>=Ze.reculMin)}function qF(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-Eg(t.t/Ze.recul))*t.dist}function o5(e){return e.x>l.birdX+St+Ze.garde}function r5(){return!l.injecting&&l.tnPhase==="none"}function _F(e,t){const n=e.w??be,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<Ze.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:Ze.eclatVie})}}function OF(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??be,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=RF(t.cote),t.etat="fini",_F(e,t.cote)}function UF(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??be,r=n.sens===-1?Ze.declicFonce:Ze.declic;if(t.x+o/2>l.width*r)continue;r5()&&o5(t)&&n5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<Ze.presage)continue;r5()&&o5(t)&&n5(t,n)?OF(t,n,e):n.etat="fini"}else{const o=Eg(n.t/Ze.recul);n.t=Math.min(Ze.recul,n.t+l.slowMul),t.x+=(Eg(n.t/Ze.recul)-o)*n.dist*(n.sens??1),n.t>=Ze.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const Sg=["dot","square","diamond","bar"];function uC(e,t){const n=Sg[Ie()*Sg.length|0];if(n==="bar"){const o=Xn(22,50),r=Xn(8,16);return Ie()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function NF(e=!1){const t=8+Math.min(8,l.progress*.015)+Ie()*12,n=22,o=uC(n+Ie()*(l.height-2*n),t);GF(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function QF(e,t){const{width:n,height:o}=l,r=Hp();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??be)<=l.birdX-St)continue;const y=qF(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+St))/r,c=s?Math.max(0,i+(s.w??be)-(l.birdX-St))/r:0,u=a-Math.max(lx.reaction,c),f=s?s.cy??o/2:l.birdY,d=DF(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=z(f,t,o-t);return[m,m]}function Pg(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function fC(e){return!e.dead&&!e.bouncy&&Sg.includes(e.t)}function jF(e,t,n){const o=fg.garde;return n>e.x-o&&t<e.x+(e.w??be)+o}function GF(e,t){const[n,o,r,s]=ba(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!jF(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-St,g+y/2+i+St])}const c=V0()<hg.jusqua?zF():[];if(!a.length&&!c.length)return;const u=l.height,f=hg.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=Pg(d,t,u-t,[...a,...h])??Pg(d,t,u-t,a);p!==null&&(e.y=p)}function zF(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<hg.voisins;t--){const n=l.obs[t];!n||!fC(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function Tg(e,t){const[n,o]=QF(e,t),r=Ie(),s=l.width,i=l.obs.filter(u=>{if(!fC(u))return!1;const[f,,d]=ba(u);return d>s-fg.garde&&f<s+be+fg.garde}),a=i.map(u=>{const[,f,,d]=ba(u);return[f-e-St,d+e+St]}),c=Pg(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=ba(u);if(d<=c-e-St||f>=c+e+St)continue;const h=c-e-St-d,p=c+e+St-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function VF(e=null){const t=z(l.currentGap+(Ie()-.5)*20,60,180),o=Tg(t/2,t/2+8),r={t:"couloir",x:l.width,w:be,cy:o,gap:t},s=FF(r,e);return l.obs.push(r),s}function JF(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Xn(50,100),m=h/2+20,g=f===null?Tg(h/2,m+o):z(f+(Ie()<.5?-1:1)*Xn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:be,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=XD,l.serieCD=KD;return}let r=130-Math.min(70,l.progress*.05)-Ie()*55;r=z(r,40,130);const i=r/2+20,a=Tg(r/2,i+o);l.obs.push({t:"gate",x:t,w:be,cy:a,gap:r,half:i,scored:!1,flash:0})}const dC=2;function hC(){const e=z(pC(40),50,110),t=Math.max(40,e-60);return Xn(t,e)}function pC(e){return(l.width-(l.birdX+e))/Hp()-dC}function s5(e,t){return Math.max(1,Math.min(Xn(45,90),mC(e,t)))}function mC(e,t){const n=Hp()+Math.max(0,-t);return(e-(l.birdX+40))/n-dC}function gC(e){const t=Math.max(1,mC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function yC(e,t){const n=e+Ie()*(l.height-2*e);return t?t.hauteur(n,e):n}function yh(e="simple",t){const{dirs:o}=d1("bomb");l.obs.push({t:"bomb",x:l.width,y:yC(22,t),life:0,fuse:t?t.meche():hC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function bh(e="simple",t){const{dirs:o}=d1("bombsq");l.obs.push({t:"bombsq",x:l.width,y:yC(30,t),life:0,fuse:t?t.meche():hC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function i5(e=!1){l.obs.push({t:"heart",x:l.width,y:22+Ie()*(l.height-44),s:e?k3*an.taille:k3,...e?{rare:!0,battu:0}:{}})}function WF(){const e=be+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const d2=.02,HF=.03*an.part;function YF(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=V0()+ZD),V0()<l.coeurApres}function XF(){_i("decor");const e=Ie(),t=YF();if(e<d2)return l.lives<mo&&!t?i5():l.lives===mo&&e<HF&&_8("coeurRare")?i5(!0):l5(c5(e/d2));l5(c5(bC(e,d2,1)))}function bC(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const a5=3;function c5(e){const t=PF(V0()),n=e5(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return f2(n)&&l.mursDus.length<a5&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=t5(n)&&!r(n)?n:null,u}const s=u=>f2(u)&&l.couloirCD>0||t5(u)&&l.porteCD>0||r(u);if(!s(n))return n;f2(n)?l.mursDus.length<a5&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of W0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=TF(n,t);return e5(bC(e,a,c),i)}function l5(e){switch(e){case"flottant":case"retour":return NF(e==="retour");case"porte":case"serie":return JF(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=VF(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return yh("simple");case"gigogne":return yh("gigogne");case"muette":return yh("muette");case"carree":return bh("simple");case"carreeGigogne":return bh("gigogne");case"carreeMuette":return bh("muette")}}function KF(e){const{tn:t}=l;if(!t)return;_i("afflux");const n=26,o=n+Ie()*(l.height-2*n),r=uC(o,e*Xn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Ie()<.5?-1:1)*Xn(.42,.84),c=Math.atan2(i,s)+a,u=Xn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function Dg(e){return e.trem!==void 0}function $x(e,t=Fr){const n=Dg(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function xC(e,t=Fr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function xh(e,t=Ra,n=Fr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(Ke.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function vC(e,t=Fr,n=Ra){for(const o of $x(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const ZF=Math.max(Fr.terniT,vr.terniT);function e$(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<ZF&&t.terni++}const t$=[1,1.5,2];let Yp=1;function Mie(){return Yp}function wie(e){t$.includes(e)&&(Yp=e)}function MC(e){return e*Yp}function n$(e){return e/Math.sqrt(Yp)}let wC=Ne.echos;function o$(){return wC}function Aie(e){wC=e}const r$={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Bg={...r$};function AC(){return Bg}function Cie(e){Bg={...Bg,...e}}function $e(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const CC=4,ol=512,co=96,kC=1.5,u5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],s$=7,i$=9.4,LC=.9,EC=1.6,f5=Math.PI*2,Xp=rB;function a$(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function c$(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const l$=1+Xp.irregulier*(LC+EC),d5=new Map;function u$(e){let t=d5.get(e);if(t)return t;t=new Float32Array(ol*co);const n=u5.map(([s,i],a)=>({m:s,a:i,p:$e(7,e,a,0)*f5,w:($e(7,e,a,1)-.5)*i$})),o=u5.reduce((s,[,i])=>s+i,0),r=Array.from({length:s$},(s,i)=>({th:$e(7,e,10+i,0)*f5,l:.12+$e(7,e,10+i,1)*.25,u0:$e(7,e,10+i,2),ul:.25+$e(7,e,10+i,3)*.4}));for(let s=0;s<ol;s++){const i=c$(s/ol*4);for(let a=0;a<co;a++){const c=a/(co-1)*kC;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*co+a]=1+Xp.irregulier*(LC*u/o+EC*f)}}return d5.set(e,t),t}function f$(e,t,n,o){const r=u$(e),s=a$(t,n)/4*ol,i=Math.min(co-1.001,Math.max(0,o/kC*(co-1))),a=Math.floor(s)%ol,c=(a+1)%ol,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*co+u]+(r[c*co+u]-r[a*co+u])*f,p=r[a*co+u+1]+(r[c*co+u+1]-r[a*co+u+1])*f;return h+(p-h)*d}function d$(e,t,n,o){return Math.min(1,SC(e,t,n,o))**(1/Xp.lent)}function SC(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(f$(o,e,t,r/n)*n)}function h$(e,t){return Math.min(1,Math.max(0,e)/(l$*t))**(1/Xp.lent)}const p$=32,H0=4,Ve=Math.round(Ne.de/U),m$=Math.round(Ne.fin/U)-Ve,oi=(()=>{const e=Ne.accelere,t=Math.max(U,e.fin-Ve*U),n=m$*U,o=Math.LN2/e.doublement,r=c=>Ne.elan.part*-Math.expm1(-c/Ne.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*U);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function PC(e){const t=Math.min(1,Math.max(0,e));let n=0,o=oi.length-1;for(;o-n>1;){const i=n+o>>1;oi[i]<=t?n=i:o=i}const r=oi[n],s=oi[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function g$(e){const t=e-Ve;if(t<=0)return 0;const n=oi.length-1;if(t>=n)return 1;const o=Math.floor(t);return oi[o]+(oi[o+1]-oi[o])*(t-o)}function TC(e){return Ve+Math.round(PC(e))}function y$(e){return Ve+Math.floor(PC(e)-1e-6)}function Mr(){return TC(1)}const DC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function BC(e){return Ne.pas*e/375}function RC(e,t,n,o,r){const s=e>0&&e<n?($e(H0,e,t,0)-.5)*Ne.bouge*r:0,i=t>0&&t<o?($e(H0,e,t,1)-.5)*Ne.bouge*r:0;return[e*r+s,t*r+i]}function b$(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const ku=new Map;function Ix(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=ku.get(o);if(r!==void 0)return r;let s=b$(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,SC(u-n.x,f-n.y,s,CC))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return ku.size>=4&&ku.delete(ku.keys().next().value),ku.set(o,s),s}function h5(e,t,n){const o=Math.min(1,e/Ne.elan.part),r=Ne.proche*e+(1-Ne.proche)*o*$e(H0,t,n,2);return TC(r)}function qx(e){return wt.point.coeur*e/ne.ecranRef}function p5(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,x=Math.hypot(g,y),M=x>a?(x-a)/x:0;return d$(g*M,y*M,i,CC)}function*FC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Ne.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=p5(e,t,u,f,c,n,o,r);if(d>=Ne.morceaux){const h=h5(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,h5(p5(e,t,h,p,1,n,o,r),h,p),1)}}}function x$(e){for(;;){const t=e.next();if(t.done)return t.value}}const Lu=new Map,v$=4;function M$(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Lu.get(o);if(r)return r;const s=BC(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Ix(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=RC(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);x$(FC({ny:a,sx:u,sy:f},i,n,c,qx(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Lu.size>=v$&&Lu.delete(Lu.keys().next().value),Lu.set(o,h),h}function w$(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function A$(e,t,n,o,r,s=!1){const i=M$(n,o,r),a=w$(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*C$(e,t,n,o,r,s=2e3){const i=BC(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let k=0;k<=a;k++){k&&k%h===0&&(yield);for(let T=0;T<=c;T++){const[P,S]=RC(k,T,a,c,i);f[k*(c+1)+T]=P,d[k*(c+1)+T]=S}}const p=Ve,m=Mr()-p,g=Ix(e,t,n),y=new Int32Array(u),x=new Uint8Array(u);yield*FC({ny:c,sx:f,sy:d},a,n,g,qx(t),(k,T,P,S)=>{y[k*c+T]=P,x[k*c+T]=S},Math.max(1,Math.floor(s/(Ne.bloc*c))));const M=new Uint8Array(u),b=Math.min(1,r);let A=p;for(let k=0;k<u;k++){k&&k%s===0&&(yield);const T=Math.floor(k/c),P=k-T*c,S=T*(c+1)+P,R=(T+1)*(c+1)+P,B=(f[S]+f[R]+f[R+1]+f[S+1])/4;(d[S]+d[R]+d[R+1]+d[S+1])/4;const F=y[k];if(x[k]){const I=x[k]===1?b*Ne.envolFin:b;M[k]=$e(H0,T,P,3)<I?1:0}P===c-1&&Math.abs(B-e/2)<p$+i&&(A=Math.max(A,F))}const w=new Int32Array(m+2);for(let k=0;k<u;k++)w[y[k]-p+1]++;for(let k=1;k<w.length;k++)w[k]+=w[k-1];const L=w.slice(0,m+1),E=new Uint32Array(u);for(let k=0;k<u;k++)E[L[y[k]-p]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:x,ordre:E,debut:w,basFini:A}}function $C(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function k$(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function L$(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ve+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function E$(e,t){const n=Math.floor(t/e.ny);return Math.floor($e(H0,n,t-n*e.ny,4)*4294967296)}function S$(e){if(e<Ve)return 0;const t=Math.max(Ne.lisere.min/U,Ne.lisere.part*(Mr()-Ve));return DC((e-Ve)/t)}function IC(e){return e<Ve?0:DC((e-Ve)/(Ne.zephyr/U))}function P$(e,t){return t>=e.basFini}function T$(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;$C(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const rl=(e,t,n)=>Math.max(t,Math.min(n,e)),Eu=(e,t,n)=>e+(t-e)*n,g1=e=>{const t=rl(e,0,1);return t*t*(3-2*t)},ks=Math.round(ne.montee/U),qC=Math.round((ne.montee+ne.effondrement)/U);function D$(e){const t=1-ne.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(ne.accel*o)-1)/(Math.exp(ne.accel)-1)}const m5=(()=>{const t=1-(1-(1-ne.douceur))/2;return ne.accel/(Math.expm1(ne.accel)*t)})(),B$=Math.round(Ne.de/U)*U/ne.montee,_C=1.3;function OC(e,t){const o=_C*(1-t)/((1-B$)*ne.montee)*$a/Math.max(1e-6,e);return rl((o-m5)/(1-m5),0,1)}function UC(e,t){return t*e+(1-t)*D$(e)}function R$(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;UC(s,t)<e?n=s:o=s}return(n+o)/2}const $a=ne.effondrement+ne.entree;function F$(){const e=ne.seuil,t=ne.ecranRef,n=Xf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/ne.rMontee),r=Math.log(e.r*n/ne.rMontee)/o,s=ne.montee+$a,i=OC(o,wt.point.coeur/ne.rMontee),a=Math.min(ne.montee+R$(r,i)*$a,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/U);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*U,ajout:c}}const Lt=F$(),$r=Math.round((ne.montee+$a)/U)+Lt.ajout;function vt(e){const t=e*U;if(t<=Lt.a)return e;const n=t-Lt.a;if(n>=Lt.horloge)return e-Lt.ajout;const o=Lt.duree/Lt.horloge,r=Math.PI*n/Lt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Lt.a+Lt.duree*i/Math.PI)/U}const pc={milieu:Lt.milieu,b:Lt.a+Lt.duree};function $$(e){const t=vt(e)*U-Lt.a;return t>0&&t<Lt.duree?Math.sin(Math.PI*t/Lt.duree)**2:0}const ec=Math.round((Lt.a+Lt.horloge/2)/U);function NC(e){const t=vt(e)*U;return 1-g1((t-(Lt.milieu-ne.seuil.eteint))/ne.seuil.eteint)}const Rg=Math.round(Ne.de/U);function QC(e){return g1((vt(e)*U-ne.montee)/$a)}function I$(e){const t=vt(e)*U;if(t<ne.montee)return{phase:"montee",part:Math.max(0,t/ne.montee)};const n=t-ne.montee;if(n<ne.effondrement)return{phase:"effondrement",part:n/ne.effondrement};const o=n-ne.effondrement;return o<ne.entree?{phase:"entree",part:o/ne.entree}:{phase:"tube",part:0}}function er(e){const t=vt(e)*U;return{montee:rl(t/ne.montee,0,1),effondrement:rl((t-ne.montee)/ne.effondrement,0,1),entree:rl((t-ne.montee-ne.effondrement)/ne.entree,0,1)}}function Xf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function q$(e,t,n){const o=er(e).montee,r=t.h/ne.ecranRef,s=ne.rMontee*r,i=Xf(t,n),a=er(Rg).montee;let c=e>=Rg?Eu(wt.point.coeur*r,s,((o-a)/(1-a))**_C):0;const u=rl((vt(e)*U-ne.montee)/$a,0,1);if(u>0){const g=Math.log(i/s);c=s*Math.exp(g*UC(u,OC(g,wt.point.coeur/ne.rMontee)))}const f=g1(g$(e))**2,d=Eu(t.x+t.w*ne.x,t.x+t.w/2,f),h=Eu(t.y+t.h*ne.y,t.y+t.h/2,f),p=Mr()*U,m=g1((vt(e)*U-p)/Math.max(U,ne.montee+$a-p));return{x:Eu(d,n.x,m),y:Eu(h,n.y,m),r:c}}const Fg=Oe.cadre,_$=(e,t,n)=>Math.max(t,Math.min(n,e)),_d=(e,t,n)=>e+(t-e)*n,sl=Ve,jC=$r-Math.round(Fg.avance/U),GC=$r-1,O$=1.5;function U$(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=_$(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:_d(d,p,y/g),y0:_d(h,m,y/g),x1:_d(d,p,(y+1)/g),y1:_d(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,x=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(x),y1:h+a*Math.sin(x),arc:{cx:d,cy:h,r:a,a0:y,a1:x}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function N$(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function Q$(e,t,n,o){return e.map((r,s)=>{const i=N$(r);return{...r,tb:Math.min(GC,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:$e(5,s,0,1)<Math.min(1,Fg.envol*MC(Fg.densite))}})}function j$(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(GC,Math.max(i.tb,n))}})}function G$(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Ni=(e,t,n)=>Math.max(t,Math.min(n,e)),z$=(e,t,n)=>e+(t-e)*n,Yt=e=>{const t=Ni(e,0,1);return t*t*(3-2*t)};function V$(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const J$=V$(.2,.7,.3,1),gi=ve.monts,Un=ve.zephyr,$g=gi.traversee+gi.descente,_x=[0,1,2,3].map(e=>gi.debut+e*gi.ecart),Ig=Un.naissanceDebut,qg=Ig+Un.naissanceDuree,_g=qg+Un.voyage,zC=_g+Un.deroule,uu=zC+Un.plane,W$=ve.ciel.debut+ve.ciel.duree,pr=Math.max(_x[3]+$g+gi.sechage,ve.bandeau.debut+ve.bandeau.echelon+ve.bandeau.fondu,ve.cadre.debut+ve.cadre.fondu,uu+.3,W$+ve.page.lavage+ve.page.retardVrai),H$=Ni(ve.reserve.extinction,uu,pr-.3),VC={main:uu},Y$=Math.round(pr*60);function y1(e,t){const n=ve.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Ni((e-n.debut)/n.duree,0,1),a=.7*i+.3*Yt(i);return{y:r+(s-r)*a,e:a}}function X$(e,t){const n=ve.ciel;let o=n.debut,r=n.debut+n.duree;if(y1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;y1(i,t).y<e?o=i:r=i}return r}function Ox(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const b1=Math.PI*2,K$=b1*Ox(5,1,2,3),Z$=b1*Ox(5,4,5,6);function eI(e,t){return ve.ciel.ondulation*t*(1/3*Math.sin(b1*e/(60*t)+K$)+2/3*Math.sin(b1*e/(220*t)+Z$))}function JC(e){return Yt((e-ve.ciel.debut)/ve.ciel.duree)}function WC(e){return 1-JC(e)}function tI(e,t,n,o,r){const s=_x[e];if(t<s)return null;const i=(t-s-$g)/gi.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Ni((t-s)/$g,0,1),u=a*gi.traversee/gi.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Yt(i),seche:!0}}function nI(e,t){return Ni((t-_x[e])/.5,0,1)}function oI(e,t,n,o){const r=X$(t,n)+(o?ve.page.retardVrai:0);return Ni((e-r)/ve.page.lavage,0,1)}function Og(e){return 1-Yt((e-.15)/.4)}const rI=10.5;function sI(e){if(e>=pr)return null;const t=H$,n=1-Yt((e-t)/(.6*(pr-t))),o=1-Yt((e-(t+.3*(pr-t)))/(.7*(pr-t))),r=ve.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function iI(e,t,n,o,r=1){if(e<Ig)return null;const s=Un.naissanceRayon/rI,i=sI(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Un.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),x=Math.hypot(g,y)||1;return[g/x,y/x]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<qg){const p=Yt((e-Ig)/Un.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Yt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Un.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<_g){const p=Yt((e-qg)/Un.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:z$(s,1,p),peur:Un.peur*(1-p),regard:f(g,y)}}if(e<zC){const p=(e-_g)/Un.deroule,m=Yt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Un.souffle*r*Math.sin(Math.PI*Ni(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<uu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function aI(e,t,n){const o=Yt((e-.6)/.4);if(o<=0)return null;const r=1-Yt((e-(pr-.3))/.3),s=ve.reserve,i=e<uu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=pr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function cI(e,t,n,o=!1){const r=ve.bandeau;return o?n>=r.debut?1:0:J$((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function HC(e,t=!1){const n=ve.cadre;return t?e>=n.debut?1:0:Yt((e-n.debut)/n.fondu)}function lI(e){return Ni((e-uu)/ve.stick,0,1)}function uI(e){return e<ve.rampe?0:Yt((e-ve.rampe)/(pr-ve.rampe))}function fI(e){return 1-Yt((e-(pr-ve.pluie))/ve.pluie)}function Qi(e=l){return e.gcPhase!=="none"}function la(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function dI(e=l){return e.gcPhase==="montee"&&e.gcT>=Rg||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Pr(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function Ls(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*U:0}function Ug(e=l){return e.gcPhase==="retour"&&Ls(e)>=VC.main}const h2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Y0(e){const t=er(e),n=_e.zephyr,o=Math.max(h2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,h2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*h2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function hI(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return uI(Ls(e));case"effondrement":return 1-er(e.gcT).effondrement;default:return 0}}function hs(e=l){return e.gcPhase==="retour"?JC(Ls(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-QC(e.gcT)}function pI(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=sl+Oe.relais;case"retour":return HC(Ls(e),t)<1;default:return!0}}function Cl(e,t=l){return la(t)||Qi(t)&&t.gcPremier.coupe[e]}function mI(e,t=l){const n=t.gcPremier.depart[e];if(!Qi(t)||n<0)return null;const o=(t.gcT-n)*U/Oe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function kl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(nt.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Kp(){return Math.min(l.width,l.height)}function Ht(){return Kp()*ln.coeur/ux}function gI(){return Kp()*.174}function Ux(){return Kp()*ln.portee/ux}function g5(){return Kp()*ln.rupture/ux}function yI(){return l.currentSpeed*(ln.vit/2.4)}function Ll(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=z((e-t.x)/gI(),0,1);return n+(1-n)*o}function ps(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function bI(e,t,n){$8(e,t,n)}function YC(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Ng(e,t){const n=e.w??be,o=Wf(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(YC(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function ms(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function y5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??be)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*Ll(e.x),y=(u-(e.pvy??u))/m;const x=7;g=Math.max(-x,Math.min(x,g)),y=Math.max(-x,Math.min(x,y));const M=1+Math.random()*.35,b={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(b.tnS=e.tnS),ms(b)}function xI(e,t){const n=e.x+(e.w??be)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(y5(e,n,(i+a)/2,e.w??be,a-i,1)),u-c>3&&t.push(y5(e,n,(c+u)/2,e.w??be,u-c,-1))}function Zp(){const{braise:e}=l;e&&(vr.tremble>0?e.trem=0:XC())}function XC(){const{braise:e}=l;if(!e)return;const t=vr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ms({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(ms({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}vC(e,t,Li),l.braise=null}function vI(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(ms({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function tc(){const{relic:e}=l;e&&(Fr.tremble>0?e.trem=0:KC())}function KC(){const{relic:e}=l;if(!e)return;const t=Fr,n=e.s*.6-Op/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ms({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(ms({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}vC(e),l.relic=null}function MI(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!Ax(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,tc(),Zp())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/dh),s=e+Ht()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=ln.fond*r*l.slowMul;l.birdX=Math.min(e-De,l.birdX+a/u*f),l.birdY=z(l.birdY+c/u*f,cn+De,t-cn-De);const d=Math.min(1,l.tnWarn/dh);l.tnScroll=1-(1-C3)*(1-(1-d)*(1-d)),l.tnWarn>=dh&&(l.tn={x:e+Ht()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=yI()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=z(o,-.5,ln.chase)*l.slowMul,n.y=z(n.y,Ht(),t-Ht()),n.ring+=.05*l.slowMul,n.x<-Ht()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/FD)),l.tnScroll=1-(1-C3)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",Vf(l,"tn"))}function wI(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Ux()),c=Math.max(0,ln.force-ln.fond),u=(ln.fond+c*Math.pow(a,ln.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=z(l.birdX,De,n-De),l.birdY=z(l.birdY,cn+De,o-cn-De),i<Ht()?l.invulnTimer>0||m1.actif?(l.birdX=z(l.birdX-r/i*(Ht()+6),De,n-De),l.birdY=z(l.birdY-s/i*(Ht()+6),cn+De,o-cn-De),!1):(e(),!0):!1}function b5(e,t,n){$8(e,t,n)}function AI(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||Pr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=ba(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||Pr(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of Wf(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],x=p[3]-a[1];let M,b,A,w;f>.001?(M=m,b=-1):f<-.001?(M=g,b=1):m<g?(M=m,b=-1):(M=g,b=1),h>.001?(A=y,w=-1):h<-.001?(A=x,w=1):y<x?(A=y,w=-1):(A=x,w=1),M<=A?(b5(n,b*M,0),o?((n.vx0??0)*b<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&gC(n)):(n.vx0=0,n.plaqX=b,n.plaqY=0,n.plaqT=3)):(b5(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=ba(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function CI(){const{tn:e}=l;if(!e)return;const t=Ux()*1.1,n=Ht(),o=[];for(const r of l.obs){if(r.dead||ps(r))continue;const s=e.x-kx(r),i=e.y-Lx(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){x5(r)&&(Ng(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*ln.frag*.06*l.slowMul,(a<g5()||r.fat>=1||x5(r))&&(Ng(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){vI(r,o),r.dead=!0;continue}}}else bI(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<g5()){xI(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function x5(e){const t=e.w??be;return e.x+t>l.width||e.x<l.birdX+A3.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=A3.pas)}function kI(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(KF(Ht()),l.tnAffluxT=RD):l.tnAffluxT=0}const Od=()=>{},nc={onDeath:Od,onLaunch:Od,onRelicCaptured:Od,onStake:Od};function ZC(e){Object.assign(nc,e)}const ek={relics:!1};function g0(e){return`Niveau ${e}`}const tk=[1,1.5,2,2.5,3];function X0(e){return tk[e-1]??1}function El(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const LI=120,nk=LI+350,EI=600,SI=1e3,PI=nk+EI+SI,Ud=new WeakMap;function TI(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function DI(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Ud.set(e,(Ud.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=g0(t),o.append(r),o.setAttribute("aria-label",n?`${g0(t)} réussi`:g0(t)),!(e instanceof HTMLElement))return;const s=e,i=Ud.get(s)??0,a=()=>Ud.get(s)===i&&s.isConnected;TI(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},nk)})}function BI(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Es(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function oc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=Y.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&DI(o,Y.active?Y.level:null,t)}let Qg=-1,x1=-1,K0=-1,jg=null,Uc=mo;const Se={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let go=null;const Ia=()=>D("taw")?.querySelector(".g-head h2")??null;function wr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Se.chiffres.get(e);if(r?.size){re(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function RI(){Qg=-1,x1=-1,K0=-1,jg=null,Uc=mo,Qx()}function em(){const e=Math.floor(l.score);e!==Qg&&(Qg=e,wr("tawScore",e));const t=Math.floor(l.souffle);t!==x1&&(x1=t,wr("tawSouffle",t));const n=l.avale.rougit>0;n!==jg&&(jg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==K0&&(K0=o,Pi())}function Pi(){const e=Math.max(0,l.lives);e>mo&&(Uc=Cx),Es("tawLives",e,Uc,Uc-mo),Nx(),Uc>mo&&e<=mo&&qI()}function Nx(){const e=D("tawLives");if(!e||!Se.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Se.coeurs.has(t.length-1-o)))}function ok(){const e=Ia();if(!e)return[];if(go===null){go=e.textContent??"",e.setAttribute("aria-label",go),re(e);for(const t of go){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Gg(e){switch(e.sorte){case"coeur":Se.coeurs.add(e.rang),Nx();return;case"lettre":{Se.lettres.add(e.rang),ok()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Se.chiffres.get(e.id)??new Set;t.add(e.rang),Se.chiffres.set(e.id,t);const n=D(e.id);n&&wr(e.id,n.textContent??"");return}case"case":Se.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Se.nom=!0,Ia()?.classList.add("parti");return}}function rk(){return[...go??Ia()?.textContent??""].length}function FI(e){switch(e.sorte){case"coeur":return Se.coeurs.has(e.rang);case"lettre":return Se.nom||Se.lettres.has(e.rang);case"chiffre":return Se.cases.has(e.id)||!!Se.chiffres.get(e.id)?.has(e.rang);case"case":return Se.cases.has(e.id);case"nom":return Se.nom}}function $I(){return Se.coeurs}function Kf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Zf(e){if(e.sorte==="lettre"){const t=Ia();if(!t||e.rang<0)return null;if(go!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Se.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function II(e,t=!0){if(!Se.coeurs.delete(e)||(K0=Math.max(0,l.lives),Pi(),!t))return;const n=Kf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function v5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function sk(){return Se.coeurs.size>0||Se.lettres.size>0||Se.chiffres.size>0||Se.cases.size>0||Se.nom}function Qx(){if(!sk())return;const e=Se.coeurs.size>0,t=[...Se.chiffres.keys()];if(Se.coeurs.clear(),Se.lettres.clear(),Se.chiffres.clear(),e&&Nx(),go!==null){const n=Ia();n&&(n.textContent=go,n.removeAttribute("aria-label")),go=null}for(const n of t){const o=D(n);o&&wr(n,o.textContent??"")}for(const n of Se.cases)v5(D(n));Se.cases.clear(),Se.nom&&v5(Ia()),Se.nom=!1}const p2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let m2=!1;function ik(e){if(e===null){if(!m2)return;m2=!1;for(const s of p2)D(s)?.style.removeProperty("opacity");const r=Ia();r&&go!==null&&!sk()&&(r.textContent=go,r.removeAttribute("aria-label"),go=null);return}m2=!0;const t=ok(),n=t.length+p2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),p2.forEach((r,s)=>o(D(r),t.length+s))}function qI(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Uc=mo,Pi()},{once:!0}))}function _I(){K0=Math.max(0,l.lives),Pi();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>mo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function zu(e){x1=e,wr("tawSouffle",e)}function OI(){const e=D("tawSouffle");e&&(Da(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function ed(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&Da(t,"bump"))}function ak(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||la(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!Cl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!Cl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const UI=60;function NI(){const e=Yf(),t=kE(Il(j.heure,{trou:0,defi:j.etats.defi},0,e),e);return{jour:xy(t,LE),gris:xy(t,Pj),nuit:t.nuit,teinte:EE(t.nuit)}}let Z0=1;function Ss(){return Z0}function jx(e,t=1){const n=e.canvas;Z0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-Z0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let M5=-1;function QI(e=document.documentElement){const t=NI(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*UI),r=t.nuit>0;if(o===M5&&r===e.classList.contains("nuit"))return;if(M5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);Z0=1;return}const s=Il(j.heure,{trou:0,defi:j.etats.defi},0,Yf()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),Z0=Number((t.teinte*100).toFixed(1))/100}const v1=new Map;function Gx(e,t=Ss()){const n=Math.min(1,s8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=v1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,v1.set(o,r)),r}function tm(e,t=Ss()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function yn(e,t=Ss()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=v1.get(n);return o||(o=`#${tm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,v1.set(n,o)),o}function zx(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!Cl("bleue")}function Vx(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!Cl("rouge")}function M1(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function Nd(e,t){return e+Math.random()*(t-e)}function jI(e){if(e<0||e>=at.duree)return 0;if(e<at.montee)return e/at.montee;const t=(e-at.montee)/(at.duree-at.montee);return 1-t*t*(3-2*t)}function GI(e){const t=Math.round(Nd(at.vieMin,at.vieMax)),n=Nd(at.elanMin,at.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:Nd(-.15,.15),vie:t,vieMax:t,r:Nd(at.rMin,at.rMax),cote:e}}function il(e){if(e<0)return 0;const t=Math.min(1,e/at.course);return(1-Math.cos(Math.PI*t))/2}function w5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=at.course&&(r=-1,o=0)):o>=0&&(o++,n=jI(o),o>=at.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-at.tombe)),{presence:n,t:o,pret:t,c:r}}function A5(e,t){if(!(t<0||t>=at.emission))for(let n=0;n<at.debit;n++)l.nueeGrains.push(GI(e))}function zI(){const e=lu(),t=w5({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(zx()||M1(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=w5({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(Vx()||M1(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,A5("bleue",l.nueeBleueT),A5("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=at.frein,s.vy=Math.max(-.35,Math.min(at.erranceMax,s.vy+(Math.random()-.5)*at.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const C5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],VI={bleue:C5(Ei),rouge:C5(iu)};function na(e,t=1){const[n,o,r]=tm(VI[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const zg=Xe.coudeTrait,Su=zg*.9;function g2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function k5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(qa(e,t+(n-t)*i/s,o));return r}function JI(e,t,n){const o=Jx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(g2(e,k5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),na(t.cote),zg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));g2(e,k5(t,t.sBas,i,o),na(t.cote),zg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Nc(t,i,n),u=Nc(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?qa(t,t.sBas,o):[a.x,a.y],h=u?qa(t,t.sHaut,o):[f.x,f.y];let p=na(t.cote),m=Su;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=na(t.cote,1-.75*Math.min(1,g)),m=Su+(.5-Su)*Math.min(1,g)}else{const g=hk(t,i,n);g>0&&(p=na(t.cote,1-.5*g),m=Su+(.6-Su)*g)}g2(e,[d,h],p,m)}}function WI(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)JI(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=na(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=na(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function it(e,t){return e+Math.random()*(t-e)}const et={w:Xe.ref,bord:0,r:Xe.coudeR,cote:Xe.coudeCote,rb:Xe.coinBas,bas:Xe.basLong};function HI(e){Object.assign(et,e)}function td(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function ck(e=et){const t=td(e);return t.total>0?t.droit/t.total:1}function YI(e=et){const t=td(e);return t.total>0?(t.droit+t.arc)/t.total:1}function XI(e,t=et){const n=td(t),o=n.droit+n.arc+n.cote*Xe.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function xa(e,t,n=et){const o=td(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function KI(e,t){return xa(e,il(t)).x/et.w}function ZI(e,t){return xa(e,il(t)).y}function nm(e){l.filetGrains.length<Xe.max&&l.filetGrains.push(e)}function eq(e,t){const n=KI(e,t),o=ZI(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Xe.traineeDebit;s++){const i=Math.round(it(22,46));nm({cote:e,u:n,y:o+it(-1,1),vx:r*it(0,.35),vy:it(-.25,.45),vie:i,vieMax:i,r:it(.6,1.5)})}}function tq(e){const t=xa(e,1),n=t.x/et.w,o=e==="bleue"?1:-1;for(let r=0;r<Xe.bris;r++){const s=Math.round(it(20,40));nm({cote:e,u:n,y:t.y,vx:o*it(.2,1.4),vy:it(-.8,1.4),vie:s,vieMax:s,r:it(.8,1.8)})}}function nq(e){if(rq(e),Math.random()>Xe.fumee)return;const t=Math.round(it(50,95)),n=it(.01,.49);nm({cote:e,u:e==="bleue"?n:1-n,y:it(-1,1),vx:it(-.12,.12),vy:it(-.22,.22),vie:t,vieMax:t,r:it(.6,1.7)})}function oq(e,t){const n=et.bord+t;return{u:(e==="bleue"?n:et.w-n)/et.w,y:et.r+Math.random()*et.cote}}function rq(e){if(et.cote<=0||Math.random()>Xe.fumeeCote)return;const t=Math.random()<.5,n=oq(e,t?-it(1,3):it(1,4)),o=Math.round(it(50,95)),r=e==="bleue"?1:-1;nm({cote:e,u:n.u,y:n.y,vx:r*(t?-it(.02,.1):it(.05,.3)),vy:it(-.15,.15),vie:o,vieMax:o,r:it(.6,1.7),pale:t?1:Xe.dedans})}function sq(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,il(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Xe.coudeTombe),r.a===0&&(r.e=0))}function iq(e){if(l.injecting)return null;const t=mI(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function aq(){const e=te();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(sq(n,o,r,iq(n)),e)continue;o>0&&eq(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&tq(n),r&&o<0&&nq(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Xe.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const L5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),cq={bleue:L5(Ei),rouge:L5(iu)};function ua(e,t){const[n,o,r]=tm(cq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let E5=null,lk=0,Jr=null,w1=!1;function lq(){if(!Jr)return null;const e=Jr.y0-Jr.oy;return{yF:e,r:et.r,haut:e+et.r,bas:e+et.r+et.cote,xG:et.bord-Jr.ox,xD:et.w-et.bord-Jr.ox}}let Qd=null;function uq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;lk=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Jr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return HI({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Xe.basLong,(t/2-m-f)/2))}),d}function fq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=uq(e,t,n);if(e!==E5&&(E5=e,Qd=e.getContext("2d"),w1=!1),!Qd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,w1=!1),Qd.setTransform(r,0,0,r,0,0),{c:Qd,w:t,h:n,y0:o}}function S5(e,t,n,o){const r=xa(t,il(n)),s=r.x,i=o+r.y,a=il(n),c=il(Math.max(0,n-Xe.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const x=xa(t,c+(a-c)*y/u),M=xa(t,c+(a-c)*(y+1)/u),b=(y+1)/u;e.strokeStyle=ua(t,b<.6?.45*b/.6:.45+(b-.6)/.4*.5),e.beginPath(),e.moveTo(x.x,o+x.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Tr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,ua(t,1)),h.addColorStop(.45,ua(t,.55)),h.addColorStop(1,ua(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function A1(e){const t=l.coudes[e];return t.a>0&&t.e>ck()}function dq(){return!A1("bleue")&&!A1("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function P5(e,t,n){const o=l.coudes[t],r=ck();if(!A1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=YI(),c=td(et),u=(c.droit+c.arc+c.cote*Xe.fonduDepuis)/c.total,f=(A,w,L)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/L)),k=[];for(let T=0;T<=E;T++){const P=xa(t,A+(w-A)*T/E);k.push({x:P.x,y:n+P.y})}return k},d=A=>{e.beginPath(),A.forEach((w,L)=>L===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Tr(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,u),x=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Xe.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=ua(t,s),e.lineWidth=Xe.coudeTrait,d(x.concat(M.slice(1))),e.stroke(),i<=u)return;const b=f(u,i,3);e.lineCap="butt";for(let A=0;A+1<b.length;A++){const w=u+(i-u)*(A+.5)/(b.length-1),L=1-XI(w),E=[b[A],b[A+1]];e.strokeStyle=g(o.a*L),e.lineWidth=Xe.coudeGomme,d(E),e.stroke(),e.strokeStyle=ua(t,s*L),e.lineWidth=Xe.coudeTrait,d(E),e.stroke()}}function T5(e,t){if(!e)return;const n=A1(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(et.bord+et.r-lk).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function D5(){const e=fq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");T5(s,"bleue"),T5(i,"rouge");const a=dq()||la();if(!(a&&!w1)&&(t.clearRect(0,0,n,o),w1=!a,!a)){P5(t,"bleue",r),P5(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Xe.grainAlpha*(c.pale??1);t.fillStyle=ua(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&S5(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&S5(t,"rouge",l.nueeRougeC,r),Jr&&WI(t,Jr.ox,Jr.oy),jx(t)}}function hq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Vg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let x=0;x<n;x++){const[M,b]=e[x],[A,w]=e[x+1],[L,E]=nd(M,b,A,w,s,i),k=Math.hypot(L-s,E-i);k<c&&(c=k,a=x)}const[u,f]=e[a],[d,h]=e[a+1],p=([x,M])=>(x-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let x=1;x<n;x++){const[M,b]=e[x],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(b-i)<Math.abs(w-i))&&(g=x)}const y=(x,M)=>{const b=[x];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const L=e[A],E=b[b.length-1];if((L[0]!==E[0]||L[1]!==E[1])&&b.push(L),A===g)break;A=(A+M+n)%n}return b};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function om(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Jg(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function ef(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function nd(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function y2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),x=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let b=x;b<=M;b++)for(let A=g;A<=y;A++)c[b*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const pq=[];function uk(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:pq}function y0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function mq(e,t,n){const o=e/2,r=t/2;let s=t*Wt.hauteur/2,i=s*Wt.rapport;i>e*Wt.largeur/2&&(i=e*Wt.largeur/2,s=i/Wt.rapport);const a=[];for(let p=2;p<=Wt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Wt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function gq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function yq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],x=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&x<=0)u.push(h),f.push(M);else if(p<=0){const b=p/(p-x);u.push(h,[h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M,r)}else if(x<=0){const b=p/(p-x);u.push([h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M)}h=y,p=x}return[u,f]}function B5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const R5=(e,t)=>(e+1048576)*2097152+(t+1048576);function bq(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function xq(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let x=0;x<c;x++){const M=y%2?.5:0;f.push([r+(x+.5+M+(n()-.5)*Wt.desordre)*t,i+(y+.5+(n()-.5)*Wt.desordre)*t])}const d=Wt.portee*t,h=()=>{let y=1/0,x=1/0,M=-1/0,b=-1/0;for(const[k,T]of f)y=Math.min(y,Math.floor(k/d)),x=Math.min(x,Math.floor(T/d)),M=Math.max(M,Math.floor(k/d)),b=Math.max(b,Math.floor(T/d));const A=M-y+1,w=b-x+1,L=Array.from({length:A*w},()=>[]);f.forEach(([k,T],P)=>{L[(Math.floor(T/d)-x)*A+Math.floor(k/d)-y].push(P)});const E=[];return f.map((k,T)=>{let P=[[r,i],[s,i],[s,a],[r,a]],S=[-1,-1,-1,-1];const R=Math.floor(k[0]/d),B=Math.floor(k[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let $=-1;$<=1;$++){const _=R+I-y,O=B+$-x;if(_<0||O<0||_>=A||O>=w)continue;const V=L[O*A+_];for(const J of V){const Z=f[J];J!==T&&Math.abs(Z[0]-k[0])<=d&&Math.abs(Z[1]-k[1])<=d&&E.push(J)}}E.sort((I,$)=>I-$);let F=B5(P,k);for(const I of E){const $=f[I];if(P.length<3||Math.hypot($[0]-k[0],$[1]-k[1])<1e-6)continue;const _=$[0]-k[0],O=$[1]-k[1];_*_+O*O>4*F*(1+1e-9)+1e-6||([P,S]=yq(P,S,k,$,I),F=B5(P,k))}return{x:k[0],y:k[1],poly:P,nb:S}})};let p=h();for(let y=0;y<Wt.detente;y++)f=p.map((x,M)=>x.poly.length>=3?bq(x.poly):f[M]),p=h();const m=new Map,g=([y,x])=>{const M=Math.round(y*100),b=Math.round(x*100);for(let w=-1;w<=1;w++)for(let L=-1;L<=1;L++){const E=m.get(R5(M+w,b+L));if(E&&Math.hypot(E[0]-y,E[1]-x)<.01)return E}const A=[y,x];return m.set(R5(M,b),A),A};for(const y of p){const x=[],M=[];for(y.poly.forEach((b,A)=>{const w=g(b);if(x.length&&x[x.length-1]===w){M[M.length-1]=y.nb[A];return}x.push(w),M.push(y.nb[A])});x.length>1&&x[0]===x[x.length-1];)x.pop(),M.pop();y.poly=x,y.nb=M}return p}function vq(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function fk(e,t){return Math.max(Wt.passage*e,2*t+1+2*Wt.ploieMin)}const dk=e=>e/2-1,jd=3;function F5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function Mq(e,t,n,o,r,s,i,a=Wt.voronoi){const c=mq(e,t,r),u=o==="voronoi"?xq(c,n*a,r):gq(c,e,t,n),f=u.map(N=>N.poly.length>=3&&c.dedans(N.x,N.y)),d=fk(o==="voronoi"?n*a:n,s),h=(N,Q)=>{const H=u[N],X=H.nb[Q];return X>=0&&!!f[X]&&vq(H,Q)>=d},p=(N,Q)=>{const H=u[N].nb[Q];return H<0||!f[H]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((N,Q)=>{if(!f[Q]||m[Q]>=0)return;const H=g.length;let X=0;m[Q]=H;for(const se=[Q];se.length;X++){const ye=se.pop();u[ye].nb.forEach((ke,ce)=>{h(ye,ce)&&m[ke]<0&&(m[ke]=H,se.push(ke))})}g.push(X)});const y=g.indexOf(Math.max(...g));let x=-1,M=-1,b=-1,A=1/0,w=[[0,0],[0,0]],L=0;if(u.forEach((N,Q)=>{if(!f[Q]||m[Q]!==y)return;const H=N.poly.length,X=se=>{const[ye,ke]=N.poly[se],[ce,fe]=N.poly[(se+1)%H];return p(Q,se)&&ke-fe>=Math.abs(ce-ye)&&ke>fe};for(let se=0;se<H;se++){if(!X(se)||X((se-1+H)%H))continue;let ye=se;for(;X((ye+1)%H)&&(ye+1)%H!==se;)ye=(ye+1)%H;const ke=N.poly[se],ce=N.poly[(ye+1)%H],fe=ke[1]-ce[1],ie=dk(n);if(ie<i+2||fe<2*ie+2||Math.abs(ce[0]-ke[0])>.6*fe)continue;const At=Math.min(Math.max(N.y,ce[1]+ie+1),ke[1]-ie-1),Kt=(ke[0]+ce[0])/2+Math.abs(At-t/2)*3;if(Kt>=A)continue;const Rs=_t=>[ke[0]+(ce[0]-ke[0])*(ke[1]-_t)/fe,_t],ir=Rs(At-ie),qt=Rs(At+ie),Zt=Math.max(ir[0],qt[0])+ie+1;S(N.poly,Zt,ir[1],qt[1])&&P(Q,se,ye,Math.min(ir[0],qt[0])-.5,At-ie-jd,At+ie+jd)&&(A=Kt,x=Q,M=se,b=ye,w=[ir,qt],L=Zt)}}),x<0)return null;{const N=u[x],Q=N.poly.length;if(b!==M){const H=[];for(let ye=0;ye<Q;ye++)(M<=b?ye>M&&ye<=b:ye>M||ye<=b)||H.push(ye);const X=H.map(ye=>N.poly[ye]),se=H.map(ye=>ye===M?-1:N.nb[ye]);M=H.indexOf(M),N.poly=X,N.nb=se}}const E=new Uint8Array(u.length);E[x]=1;for(const N=[x];N.length;){const Q=N.pop();u[Q].nb.forEach((X,se)=>{h(Q,se)&&!E[X]&&(E[X]=1,N.push(X))})}u.forEach((N,Q)=>{E[Q]||(f[Q]=!1)});const k=new Int32Array(u.length).fill(-1),T=[];u.forEach((N,Q)=>{f[Q]&&(k[Q]=T.length,T.push({x:N.x,y:N.y,poly:N.poly,nb:[]}))});function P(N,Q,H,X,se,ye){for(let ke=0;ke<u.length;ke++){if(!f[ke]||m[ke]!==y)continue;const ce=u[ke],fe=ce.poly.length;for(let ie=0;ie<fe;ie++)if(!h(ke,ie)&&!(ke===N&&(Q<=H?ie>=Q&&ie<=H:ie>=Q||ie<=H))&&F5(ce.poly[ie],ce.poly[(ie+1)%fe],X,se,ye))return!1}return!0}function S(N,Q,H,X){return[H+s,(H+X)/2,X-s].every(se=>ef(N,Q,se)&&Aq(N,Q,se)>=s)}const R=[];u.forEach((N,Q)=>{if(!f[Q])return;const H=k[Q];T[H].nb=N.nb.map((X,se)=>h(Q,se)?k[X]:(X>=0&&f[X]&&X>Q&&R.push({base:[N.poly[se],N.poly[(se+1)%N.poly.length]],cases:[H,k[X]]}),-1))});const B=[],F=u[x],I=F.poly[M],$=F.poly[(M+1)%F.poly.length];u.forEach((N,Q)=>{f[Q]&&N.poly.forEach((H,X)=>{!p(Q,X)||Q===x&&X===M||B.push({a:H,b:N.poly[(X+1)%N.poly.length],i:k[Q],pris:!1})})});const _=(N,Q)=>Math.abs(N[0]-Q[0])<.01&&Math.abs(N[1]-Q[1])<.01,O=[I,$];let V=$,J=[$[0]-I[0],$[1]-I[1]];for(let N=0;N<=B.length&&!_(V,I);N++){let Q=null,H=1/0;for(const X of B){if(X.pris||!_(X.a,V))continue;const se=[X.b[0]-X.a[0],X.b[1]-X.a[1]],ye=Math.atan2(J[0]*se[1]-J[1]*se[0],J[0]*se[0]+J[1]*se[1]);ye<H&&(H=ye,Q=X)}if(!Q)return null;Q.pris=!0,O.push(Q.b),V=Q.b,J=[Q.b[0]-Q.a[0],Q.b[1]-Q.a[1]]}if(!_(V,I))return null;O[O.length-1]=I;for(const N of B)N.pris||R.push({base:[N.a,N.b],cases:[N.i,N.i]});const{haut:Z,bas:K}=Vg(O,w),Me=[Z,K].map(N=>{const[Q,H,X]=N,se=Math.hypot(H[0]-Q[0],H[1]-Q[1])<Wt.recolle,[ye,ke]=se?[H,X]:[Q,H];return ke&&ke[0]-ye[0]<-.5*Math.abs(ke[1]-ye[1])?null:ye});if(!Me[0]||!Me[1]||(w=[Me[0],Me[1]],!S(F.poly,L,w[0][1],w[1][1])))return null;{const N=Math.min(w[0][0],w[1][0])-.5,Q=w[0][1]-jd,H=w[1][1]+jd;for(let X=1;X<O.length;X++)if(F5(O[X-1],O[X],N,Q,H))return null}return{cases:T,cote:n,entree:k[x],contour:Cq(O,r),bouche:w,xEntree:L,fixes:R,grille:null,creusage:{suite:Wt.suite,porte:Wt.porte}}}function wq(e,t,n,o,r,s){const i=n,a=dk(n);if(a<r+2)return null;const c=fk(n,o),u=Math.min(t*Vi.hauteur/2,e*Vi.largeur/2),f=Math.max(2,Math.floor(u/i-Vi.coeur)),d=$=>(Vi.coeur+$-1)*i,h=[1,Vi.premier];for(let $=2;$<=f;$++){const _=h[$-1],O=2*Math.PI*(d($)+i/2)/_,V=2*d($)*Math.sin(Math.PI/(2*_));h.push(O>Vi.dedouble*i&&V>=c?_*2:_)}const p=[0];for(let $=1;$<=f;$++)p.push(p[$-1]+h[$-1]);const m=h[f],g=($,_)=>{const O=h[$];return p[$]+(_%O+O)%O},y=$=>m/h[$],x=e/2,M=t/2,b=2*Math.PI/m,A=Math.PI-b/2,w=$=>A+($%m+m)%m*b,L=($,_)=>{const O=w(_);return[x+$*Math.cos(O),M+$*Math.sin(O)]},E=($,_)=>[x+$*Math.cos(_),M+$*Math.sin(_)],k=($,_,O)=>{const V=Math.max(2,Math.ceil((O-_)*b*$/4)),J=w(_),Z=[L($,_)];for(let K=1;K<V;K++)Z.push(E($,J+(O-_)*b*K/V));return Z.push(L($,O)),Z},T=d(f+1),P=Math.asin(a/T),S=E(T,Math.PI-P),R=E(T,Math.PI+P),B=()=>{const $=Math.max(1,Math.ceil((b/2-P)*T/4)),_=w(0),O=w(1),V=[L(T,0)];for(let J=1;J<$;J++)V.push(E(T,_+(Math.PI-P-_)*J/$));V.push(S,R);for(let J=1;J<$;J++)V.push(E(T,Math.PI+P+(O-Math.PI-P)*J/$));return V.push(L(T,1)),V},F=[];{const $=d(1),_=y(1),O=Array.from({length:Vi.premier},(V,J)=>k($,J*_,(J+1)*_));F.push({x,y:M,poly:O.map(V=>V[0]),nb:O.map((V,J)=>g(1,J)),arcs:O,fin:O.flatMap(V=>V.slice(0,-1))})}for(let $=1;$<=f;$++){const _=h[$],O=y($),V=d($),J=d($+1);for(let Z=0;Z<_;Z++){const K=Z*O,Me=K+O,N=[],Q=[],H=[];if($===f){const ce=$===f&&Z===0?B():k(J,K,Me);N.push(ce[0]),Q.push(-1),H.push(ce)}else{const ce=h[$+1]/_,fe=y($+1);for(let ie=0;ie<ce;ie++){const At=k(J,K+ie*fe,K+(ie+1)*fe);N.push(At[0]),Q.push(g($+1,Z*ce+ie)),H.push(At)}}N.push(L(J,Me)),Q.push(g($,Z+1)),H.push(null),N.push(L(V,Me)),Q.push($===1?0:g($-1,Math.floor(Z*h[$-1]/_))),H.push(k(V,K,Me).reverse()),N.push(L(V,K)),Q.push(g($,Z-1)),H.push(null);const X=[];N.forEach((ce,fe)=>{const ie=H[fe];ie?X.push(...ie.slice(0,-1)):X.push(ce)});const se=w(K)+O*b/2,[ye,ke]=E((V+J)/2,se);F.push({x:ye,y:ke,poly:N,nb:Q,arcs:H,fin:X})}}const I=[];for(let $=0;$<m;$++){const _=F[g(f,$)].arcs?.[0];I.push({base:_,graine:s(),chute:s(),rebours:!1})}return{cases:F,cote:n,entree:g(f,0),contour:I,bouche:[R,S],xEntree:Math.max(R[0],S[0])+a+1,fixes:[],grille:null}}function Aq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=nd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function Cq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function kq(){const e=lq();if(e)return e;const t=l.width,n=l.height,o=Xe.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-ze,xD:t+ze}}let C1=0;const Wg=(e,t,n)=>e+(t-e)*n,Lq=(e,t,n)=>{const o=z((n-e)/(t-e),0,1);return o*o*(3-2*o)},bt=(e,t)=>e+Math.random()*(t-e),ge=(e,t)=>e.pts[t],Sl=e=>e.cote==="bleue"?-1:1;function Eq(e){const t=z(e,0,1);return z(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function Sq(e){let t=Pl(e);const n=Yx(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Xx(t,n),o++;return Math.max(1,o)}function Jx(e){if(e.cote==="bleue")return e.bord0+l.dlXG+ze;const t=l.dlLab,n=l.width+ze;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function qa(e,t,n){if(t<e.arc){const o=-Math.PI/2+Sl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Nc(e,t,n){const o=ge(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function Pq(e,t){return Lq(e.necrose,e.cede,t)}function hk(e,t,n){return t>=Ee.jonction||n>=e.cede?0:Pq(e,n)*(1-t/Ee.jonction*.6)}function Tq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ee.points,c=l.dlFilD,u=Math.round((o<0?Ee.cedeBleue:Ee.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-Ee.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=qa(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=z(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(bt(Ee.boutMin,Ee.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ge(f,g-1).coupe=0),p=g-1}}return f}function Dq(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=Sq(e),l.dlRetrait={bleue:!1,rouge:!1},C1=l.dlS,te())return;const t=kq();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(Tq(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function Bq(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function rm(e){l.dlGrains.length<Ee.grains&&l.dlGrains.push(e)}function $5(e,t,n){rm({k:"fibre",cote:e.cote,x:t-Sl(e),y:n,vx:-Sl(e)*bt(15,65)/60,vy:bt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function pk(e,t,n,o,r){const s=Math.round(bt(30,42));rm({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:bt(.6,1.3)})}function Hg(e,t,n,o){rm({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(o?-30:-18,o?30:18)/60,vy:(bt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:bt(.45,1)})}function Rq(e,t,n,o){const r=Math.round(bt(Ee.poussiereTientMin,Ee.poussiereTientMax)),s=r+36;rm({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(-6,6)/60,vy:(bt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:bt(.5,1.1),tient:r,suit:o})}function Yg(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)mk(e,r,s,t);e.cote==="rouge"&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,t));const n=1/(60*Ee.sous),o=ge(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ge(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Sl(e):-Sl(e);s.px=s.x-a*Ee.fouet*i*n}}function mk(e,t,n,o){if(ge(e,t).chute===1/0){for(let r=t;r<=n;r++)ge(e,r).chute=o;for(let r=t;r<n;r++)ge(e,r).mort=o+bt(Ee.boutVieMin,Ee.boutVieMax);t-1===e.iM&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,o))}}function Fq(e,t,n){const o=l.height,r=l.dlS,s=Jx(e),i=t.xPente-sd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*z(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=z((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:Wg(od(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Wg(rd(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,z(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,z(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ge(e,h).s&&mk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ge(e,e.iM).s,Yg(e,n))}function $q(e,t){for(let s=0;s<=e.fin;s++)ge(e,s).chute=Math.min(ge(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(bt(3,e.fin-3));ge(e,i).coupe=Math.min(ge(e,i).coupe,t+Math.round(bt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ge(e,s).mort=t+Wg(Ee.defaitMin,Ee.defaitMax,z(i,0,1))*bt(.85,1)}}function Iq(e,t){const n=l.dlS,o=l.dlXG,r=l.width+ze,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-sd(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[od,rd]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function qq(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function _q(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=C1-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+ze;for(let f=3;c&&f<=e.fin;f++){const d=ge(e,f);if(d.x<u&&ef(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of Iq(t,c))for(let p=3;p<=e.fin;p++){const m=ge(e,p),g=n[p];if(qq([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ge(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ge(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ge(e,f),h=ge(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ee.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,x=d.y+(h.y-d.y)*g;p?Rq(e,y+bt(-1.2,1.2),x+bt(-1.2,1.2),a):Hg(e,y,x,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ge(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=bt(10,50)/60;pk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function Oq(e,t,n){const o=e.pts.length-1,r=Sl(e),s=1/(60*Ee.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<Ee.sous;f++){for(let d=0;d<=o;d++){if(Nc(e,d,t))continue;const h=ge(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ee.bombe:-r*Ee.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,L]=h.ph;g+=Ee.tord*(Math.sin(7.3*u+A)+.7*Math.sin(12.9*u+w)),y+=Ee.tordY*Math.sin(9.1*u+L)}const x=p?Ee.amortiChute:Ee.amorti,M=(h.x-h.px)*x,b=(h.y-h.py)*x;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=b+(Ee.g+y)*i}for(let d=0;d<Ee.iterations;d++){if(a){const h=ge(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ge(e,h);if(p.coupe<=t)continue;const m=ge(e,h+1),g=c*(1+.9*hk(e,h,t)),y=m.x-p.x,x=m.y-p.y,M=Math.hypot(y,x)||1e-6,b=(M-g)/M*Ee.raideur;h===0&&a?(m.x-=y*b,m.y-=x*b):(p.x+=y*b/2,p.y+=x*b/2,m.x-=y*b/2,m.y-=x*b/2)}for(let h=1;h<=o;h++){const p=ge(e,h);Nc(e,h,t)?[p.x,p.y]=qa(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Nc(e,f,t)||ge(e,f-1).coupe<=t||ge(e,f).coupe<=t)continue;const d=ge(e,f-1),h=ge(e,f),p=ge(e,f+1),m=((d.x+p.x)/2-h.x)*Ee.lisse,g=((d.y+p.y)/2-h.y)*Ee.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ge(e,f);Nc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ge(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function Uq(e,t,n){const o=Jx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*Eq(t/Math.max(1,Ee.decolle*l.dlFilD)),e.sHaut>=e.long&&Yg(e,t)):n?Fq(e,n,t):Yg(e,t),e.lache<0)){const[s,i]=qa(e,e.sHaut,o);if(e.sHaut>0&&$5(e,s,i),e.sBas<e.long){const[a,c]=qa(e,e.sBas,o);$5(e,a,c)}}t>=e.cede&&ge(e,0).chute===1/0&&$q(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(Oq(e,t,o),e.cote==="rouge"&&n&&_q(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ge(e,Math.floor(Math.random()*Ee.jonction));pk(e,s.x,s.y,bt(-18,18)/60,bt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ge(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ge(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Hg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Hg(e,c,u,!0)}}function Nq(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ge(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function Qq(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)Uq(r,e,t);l.dlFils=l.dlFils.filter(r=>!Nq(r,e));const n=l.dlS-C1;C1=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const sm=6,gk=Math.PI/6,I5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function vh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function q5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function _5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function yk(e,t,n,o,r){const s=q5(e,t,n),i=q5(e,t,o),a=_5(e,t,n),c=_5(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),x=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let b=0;b<=x;b++){const A=b/x,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function Wx(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const jq=Math.PI/9;function k1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=Wx(e[a-n],e[a],e[a+n]),s>jq))break}return r}function O5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Wx(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=vh(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(k1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(k1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),x=Math.min(t,g,y);for(;f<e.length&&a[f]<m-x;)u.push(e[f++]);for(u.push(...yk(e,a,m-x,m+x,e[h]));f<e.length&&a[f]<=m+x;)f++});f<e.length;)u.push(e[f++]);return u}function U5(e,t,n=sm){const o=vh(e),r=vh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,k1(a,c,-1,u),k1(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=vh(a),h=yk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,x)=>o[x]<s-f),g=t.filter((y,x)=>r[x]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const N5=()=>!1;function Gq(e,t=sm,n=!1,o=gk,r=N5,s=N5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!I5(c,a))&&i.push(a)}if(n){for(;i.length>2&&I5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,x]=i[(p+1)%i.length],M=Math.hypot(y-m,x-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return O5([d,...h,d],t,o,r,s)}return i.length<3?i:O5(i,t,o,r,s)}const zq=.12,Q5=.14;function j5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function bk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function Vq(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function Jq(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=Vq(bk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-Q5,Math.min(Q5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*zq}}}const ze=.75,tr=e=>{const t=z(e,0,1);return t*t*(3-2*t)};function _a(){return oe.boule+.75}function Wq(e){return Math.max(0,(e-2*_a()-1)/2)}function Hq(e,t,n){let o=Math.max(5,Math.floor(t*oe.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*oe.largeur,r*oe.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-oe.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+ze,xPente:Math.min(u-n,Math.max(n,e*oe.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function G5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=y0(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-oe.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+ze,xPente:Math.min(f-n.cote,Math.max(n.cote,e*oe.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const Yq=["rectangle","grille","voronoi","rond"];function Xq(e,t=Ie){const n=Yq.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*Kq(e,t,n,o,r){if(o==="rond"){const i=wq(e,t,n,_a(),De,r);if(i)return{plan:G5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=Mq(e,t,n,o,r,_a(),De);if(a)return{plan:G5(e,t,a),forme:a};yield}const s=Hq(e,t,n);return{plan:s,forme:hq(s)}}let xk=null;function kie(e){xk=e}function od(e,t,n){return n>=e.xBouche?null:vk(e,n,t/2-e.demi,e.milieu-e.g)}function rd(e,t,n){return n>=e.xBouche?null:vk(e,n,t/2+e.demi,e.milieu+e.g)}function sd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function vk(e,t,n,o){const r=sd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const al=e=>1<<e;function Hx(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function z5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Hx(e,s))e.ouvert[s]&al(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Oa(e,t){const n=e.cases[t];return[n.x,n.y]}function Zq(e,t){return Hx(e,t).filter(([,n])=>e.ouvert[t]&al(n)).length}function e_(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const k=t()<o?f.length-1:Math.floor(t()*f.length),T=f[k],P=Hx(e,T).filter(([B])=>!u[B]);if(!P.length){f.splice(k,1);continue}const[S,R]=P[Math.floor(t()*P.length)];c[T]=c[T]|al(R),c[S]=c[S]|al(s[S].nb.indexOf(T)),u[S]=1,f.push(S)}const d=z5({cases:s,ouvert:c},i),h=Array.from({length:a},(k,T)=>T).filter(k=>k!==i&&Zq({cases:s,ouvert:c},k)===1).sort((k,T)=>d[T]-d[k]),p=h[Math.floor(h.length*r)]??a-1,m=z5({cases:s,ouvert:c},p),g=Jg(e.contour.map(k=>k.base),e.contour.map(k=>k.rebours)),[y,x,M,b]=y0(g),A={x0:y,y0:x,x1:M,y1:b},w=Vg(g,e.bouche);let L=e.cote;s.forEach((k,T)=>{k.poly.forEach((P,S)=>{if(!(c[T]&al(S)))return;const R=k.poly[(S+1)%k.poly.length];L=Math.min(L,Math.hypot(R[0]-P[0],R[1]-P[1]))})});const E={cases:s,cote:e.cote,ploie:Wq(L),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:y2(s.map(k=>y0(k.fin??k.poly)),A,e.cote,0),seauxMurs:y2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=r_(E,e.fixes,t),E.joints=t_(E.murs,g),e.grille||(E.contour=o_(e.contour,E.joints),E.enroule=Vg(Jg(E.contour.map(k=>k.base),E.contour.map(k=>k.rebours)),e.bouche)),E.seauxMurs=y2(E.murs.map(k=>y0(k.base)),A,e.cote,2*_a()+E.ploie),E}function t_(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=nd(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function n_(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function Mk(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function o_(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function r_(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Oa(e,e.entree),[d,h]=Oa(e,e.sortie),p=[],m=(g,y,x)=>{const[M,b]=x[0],[A,w]=x[x.length-1],E=Math.hypot(M-u,b-f)<=Math.hypot(A-u,w-f)?x:[...x].reverse(),[k,T]=E[0],[P,S]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(k-d,T-h)<=Math.hypot(P-d,S-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((x,M)=>{if(x<=y||r[y]&al(M))return;const b=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[b,A];m(y,x,b[0]<A[0]||b[0]===A[0]&&b[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,x]}of t)m(y,x,[...g]);return p}function Ua(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,x=(a+u)/2,M=Math.sin(.018*y+.011*x+o*.006),b=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=T=>{const P=Math.pow(Math.sin(Math.PI*T),1.3),S=Math.sin(Math.PI*T+o*.03+t*6);return r*n*P*(.8*b+.2*S)},w=[];if(e.length===2){for(let T=0;T<=s;T++){const P=T/s,S=A(P);w.push([i+f*P+p*S,a+d*P+m*S])}return w}const L=[0];for(let T=1;T<e.length;T++){const[P,S]=e[T-1],[R,B]=e[T];L.push(L[T-1]+Math.hypot(R-P,B-S))}const E=L[L.length-1];let k=1;for(let T=0;T<=s;T++){const P=T/s,S=P*E;for(;k<e.length-1&&L[k]<S;)k++;const[R,B]=e[k-1],[F,I]=e[k],$=Math.hypot(F-R,I-B)||1,_=T===s?1:(S-L[k-1])/$,O=A(P);w.push([R+(F-R)*_-(I-B)/$*O,B+(I-B)*_+(F-R)/$*O])}return w}function id(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(z((e-oe.mouDebut)/(1-oe.mouDebut),0,1),1.2)}function wk(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=z(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const x=Math.hypot(i,a)||1;g=-a/x,y=i/x}return e.x=f+g*t,e.y=d+y*t,[g,y]}function V5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=wk(e,t,s,i,a,c);u&&o(u)}}function Ak(e){return Math.ceil(om(e)/4)}function s_(e,t,n,o,r){const s=_a(),i=e.ploie,a=uk(e.seauxMurs,t.x,t.y);for(const c of e.contour)V5(t,s,Ua(c.base,c.graine,n,o,i,Ak(c.base)),r);for(const c of a){const u=e.murs[c];V5(t,s,Ua(u.base,u.graine,n,o,i),r)}i_(e,t,s)}function i_(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=nd(h,p,m,g,t.x,t.y),x=Math.hypot(t.x-y[0],t.y-y[1]);if(x<i){i=x,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=ef(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function a_(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*oe.elan)*(1-oe.frottement),i.vy=(i.vy+o*oe.elan)*(1-oe.frottement);const a=Math.hypot(i.vx,i.vy);a>oe.vMax&&(i.vx*=oe.vMax/a,i.vy*=oe.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,s_(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+oe.rebond)*d*u,i.vy-=(1+oe.rebond)*d*f)});return i}function va(e){return e.cote*.42}function c_(e,t,n){const[o,r]=Oa(e,e.sortie);return Math.hypot(t-o,n-r)<va(e)}function L1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>Ua(u.base,u.graine,t,n,o,Ak(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(Mk(e,g[0],g[1])||Wx(p[p.length-2],g,m[1])<=gk)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=U5(s[f],s[u]);continue}const[y,x]=U5(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(x,h.rebours)}return s}function Ck(e,t,n){return Jg(L1(e,t,n),e.contour.map(o=>o.rebours))}function kk(e,t,n){const o=oe.sortie,r=va(e);if(n<o.effaceFin){const[a,c]=Oa(e,e.sortie),u=z((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=z((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*tr((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=z((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=z((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=z((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function im(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return l_(h)}function l_(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function u_(e,t,n){return t+n>=e.xGoulot}function f_(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return tr(Math.min(1,e/oe.paniqueMonte))}return 0}function d_(e){return e.xEntree-_a()+.5}function Lk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=od(e,t,f+m),y=rd(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=z(s,d+i,Math.max(d+i,h-i));return[u,p]}function Yx(e,t){const n=e/(oe.arriveeMax-oe.freinage/2);return Math.max(.5,t,n)}function Xx(e,t){const n=Math.max(.5,t),o=n*oe.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function ad(e){const t=1-l.dlS/Pl(e);return z((t-.45)/.5,0,1)}function Ek(e,t){return tr((e-.1-.6*t)/.3)}function h_(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,pn=null,tc(),Zp()}let pn=null;function p_(){const e=l.width,t=l.height;if(pn&&(pn.W!==e||pn.H!==t)&&(pn=null),!pn){const n=Zh("formeDedale"),o=xk??Xq(l.dlForme,n),r=Zh("dedale");pn={W:e,H:t,forme:o,rng:r,essais:Kq(e,t,Sk(oe.cases),o,r),trace:null}}if(!pn.trace){const n=pn.essais.next();return n.done&&(pn.trace=n.value),!1}return!0}function Sk(e){return e[Math.min(l.dlCompte,e.length-1)]}function m_(){const e=p_(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<oe.blanc||!e||!pn?.trace)return;const{plan:o,forme:r}=pn.trace;l.dlForme=pn.forme,l.dlPlan=o,l.dlLab=e_(r,pn.rng),pn=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=Pl(o),l.dlXG=-ze,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(Sk(oe.chrono)*60),l.dlChrono=l.dlChronoMax,Dq(o)}function Pl(e){return l.width+ze-e.xPente+sd(e)+10}function cd(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,Bq(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,Vf(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=t8,l.invulnTimer=90)}function g_(e){(l.dlBoule>0||y_(l.dlS,Yx(Pl(e),l.currentSpeed))<=oe.mue+oe.roulade||u_(e,l.birdX-l.dlS,De))&&Pk()}function y_(e,t){let n=0;for(;e>0&&n<1e4;)e=Xx(e,t),n++;return n}function Pk(){const e=l.dlBoule+1/oe.mue;l.dlBoule=e>1-1e-9?1:e}function b_(){return De+(_a()-De)*l.dlBoule}function x_(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:od(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:rd(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function v_(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*oe.elan)*(1-oe.frottement),c.vy=(c.vy+i*oe.elan)*(1-oe.frottement);const u=Math.hypot(c.vx,c.vy);u>oe.vMax&&(c.vx*=oe.vMax/u,c.vy*=oe.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+oe.rebond)*p*d,c.vy-=(1+oe.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[x,M,b,A]of x_(e,t,n,o,c.x,a)){const w=wk(c,a,x,M,b,A);w&&f(w)}const[h,p]=Lk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function M_(e,t,n,o){const r=l.birdX,s=l.birdY;g_(e);const i=b_();if(l.dlBoule>0){const a=o>1?1/o:1,c=v_(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=im(l.dlRot,c.x-r,c.y-s,oe.boule);return}if(o>.001){const a=hi*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=Lk(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function w_(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!Ax(l)&&(l.dlTimer--,l.dlTimer<=0&&h_());return}if(l.dlPeurT++,l.dlPhase==="calme"){m_();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){cd(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=Xx(l.dlS,Yx(Pl(o),l.currentSpeed));const i=1-l.dlS/Pl(o);l.dlXG=-ze+(d_(o)+ze)*i,M_(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/oe.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){Pk(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=a_(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,id(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=im(l.dlRot,u.x-a,u.y-c,oe.boule),c_(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*oe.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Oa(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-tr((s/oe.porte-.05)/.4),s>=oe.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,L_(r));return}if(l.dlPhase==="teleporte"){E_(r,s);return}A_(s)}function A_(e){const t=dr;if(e===t.detache&&(tC()||(l.lives--,l.lives>0&&l.coups++),kF(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){Kx(e),e>=t.finPartie&&(l.lives=0,Pi(),cd(!1),nc.onDeath());return}e>=t.detache&&!te()&&l.porteur?C_(e):k_(e)}function C_(e){const t=dr,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)iC(n,o,r);if(e<t.accroche){Kx(e);return}const[s,i]=MF(n,o,r);e>t.accroche&&(l.dlRot=im(l.dlRot,s-l.birdX,i-l.birdY,oe.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+oe.boule*3?0:1,e>=ni.mue&&(l.dlBoule=Math.max(0,1-(e-ni.mue)/t.formation)),e>=ni.mueFin&&(l.lookX=0,l.lookY=-1),e>=ni.vol&&cd(!0)}function k_(e){const t=dr.repli;if(e<t.remonte){Kx(e);return}l.dlEchelle=1,zp(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&cd(!0)}function Kx(e){e<=oe.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+oe.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function L_(e){const t=id(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...L1(e,t,n).map((r,s)=>j5(r,e.contour[s].chute)),...e.murs.map(r=>j5(Ua(r.base,r.graine,t,n,o,10),r.graine))]}function E_(e,t){const n=oe.sortie,o=kk(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+ze+.5}:null;for(const a of l.dlDebris)Jq(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=va(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=z((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=im(l.dlRot,c-l.birdX,0,oe.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-z(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&cd(!0)}const am=-1,Tk=-2,J5=new WeakMap;function Ti(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function S_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const Gd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function P_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=nd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function T_(e,t){const n=t[0],o=t[t.length-1],r=S_(t);for(const a of uk(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(Gd(u,n)&&Gd(f,o)||Gd(u,o)&&Gd(f,n))return a}let s=Tk,i=.05;return e.contour.forEach((a,c)=>{const u=P_(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function D_(e,t){const n=om(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function Dk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Ti(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function Bk(e,t,n,o){const r=Dk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function Rk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function Fk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function W5(e,t,n){const o=Ti(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const B_=.7;function H5(e,t,n){const o=Ti(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>B_*Math.abs(i-r)}function ld(e){const t=J5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(om(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let x=0;x<d;x++)h[x]=o[f]&1<<x?am:T_(e,Ti(u,x));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([x,M],b)=>{const[A,w]=p[(b+1)%p.length];m+=x*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=y0(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,x=u.rebours?p-g:g-p;Math.abs(x)<=Math.abs(y)?y>0&&a.couches.push(d):x>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=Bk(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:D_(Ti(u,h[1].k),1.5),yc:h[1].y})}),J5.set(e,a),a}function ud(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-oe.effondre):0}function Y5(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return ad(e)>0;case"jeu":case"porte":return!0;case"effondre":return ud()===0;default:return!1}}function cm(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return tr(ad(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-tr(ud()/(xn.retombee*60));default:return 0}}function R_(){const e=l.dlLab,t=cm();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=ld(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||ef(u,f-n,d)||ef(u,f-n,d-h))}}const zd=0,Xg=1,Vu=2,cl=3,cr=xn.gouttes*2,F_=169,X5=1.2,$_=.035;function $k(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Ik=(()=>{const e=$k(53);return Array.from({length:cr},()=>({l:4+e()*5,v:e()}))})();function I_(){return{lab:null,alea:$k(4321),x:new Float32Array(cr),y:new Float32Array(cr),al:new Float32Array(cr),mode:new Uint8Array(cr).fill(cl),dir:new Int8Array(cr),cible:new Float32Array(cr),ici:new Int16Array(cr),bord:new Int16Array(cr)}}function qk(e){return Math.min(cr,Math.round(xn.gouttes*e.cases.length/F_))}function _k(e,t,n,o){return Ua(e.base,e.graine,t,n,o,e.n)}function Ok(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=_k(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,x=Math.min(g-1,Math.floor(y)),M=h[x][1],b=h[x+1][1];return M+(b-M)*(y-x)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,x]=h[g-1],[M,b]=h[g];if(y<=t==M<=t)continue;const A=x+(b-x)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:Rk(h,t)}function Uk(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(W5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==am)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return W5(f,p,d)?{i:u,k:p,passe:!0}:null}function q_(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(H5(e.cases[n],o,g))return null;let y={i:n,k:o},x=0;for(let M=0;M<s;M++){const b=Uk(e,t,y.i,y.k,g);if(!b)return null;const A=e.cases[b.i];if(H5(A,b.k,g))return null;b.passe&&x++;const w=t.bords[b.i]?.[b.k];if(w===am)return{d:x,ligne:Ti(A,b.k)};if(w===Tk)return null;y=b}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=__(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const K5=1.5;function __(e,t){const[n,o]=Fk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-K5){a=d;continue}a=f===h?u:u+(d-u)*(i-K5-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function Z5(e){e.lab=null,e.mode.fill(cl),e.al.fill(0)}function O_(e){const t=l.dlLab;if(!t){e.lab&&Z5(e);return}e.lab!==t&&(Z5(e),e.lab=t);const n=cm(),o=ud()>0,r=ld(t),{cases:s}=t,i=qk(t),a=id(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>Ok(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+Ik[p].v*.8)*xn.chute;if(m===cl){if(n<=0||o||e.alea()>$_)continue;const M=Math.floor(e.alea()*s.length),b=r.gauche[M],A=r.droite[M]-b,w=Math.min(3,A/4),L=b+w+e.alea()*(A-2*w),E=Dk(s[M],L)[0];if(!E)continue;const k=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=L,e.y[p]=(k>=0?h(k,L,E.y):E.y)+2,e.mode[p]=zd,e.al[p]=0;continue}const x=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?cl:zd;continue}if(m===zd){const M=e.x[p];let b=e.y[p]+y;const A=Bk(s[x],M,e.y[p],f)?.[1];if(!A)e.mode[p]=Vu;else{const w=r.bords[x]?.[A.k];if(w>=0){const L=h(w,M,A.y)-X5;if(b>=L){b=L;const E=q_(t,r,x,A.k,e.alea);E?(e.mode[p]=Xg,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=Vu}}else b>=A.y&&(w===am?e.ici[p]=s[x].nb[A.k]:e.mode[p]=Vu)}e.y[p]=b,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Xg){const M=e.dir[p],b=e.x[p]+M*xn.glisse;let A=x,w=e.bord[p],L=!1;for(let E=0;E<32;E++){const[k,T]=Fk(Ti(s[A],w));if(M<0?b>=k:b<T)break;const P=Uk(t,r,A,w,M);if(!P){L=!0;break}A=P.i,w=P.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=b,L)e.mode[p]=Vu;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,b,Rk(Ti(s[A],w),b))-X5);const k=e.cible[p];(M>0?b>=k:b<=k)&&(e.mode[p]=zd)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=cl)}}}function U_(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?ad(e):1,s:t?l.dlS:0,tau:ud(),mol:id(),q:l.dlJeuT,reduit:te()}}const e4=14;function N_(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*om(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function Q_(e,t){const n=ld(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:Ek(t.f,a.rang);d>.001&&i.push(N_(a.base,d));continue}const c=_k(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=e4*(1-Math.exp(-u/e4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const Nk=5;function j_(e,t,n,o){const r=ld(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:Ok(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+xn.respire*.35*Math.sin(n*.021+i*1.7),p=xn.brumeHaut*e.cote*h*(1-o/Nk),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function G_(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[Ck(e,t.mol,t.q)]}const An=16,b2=8,x2=4;let Ur=null;function z_(e,t){if(!Ur){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Ur={c:n,x:o}}return(Ur.c.width!==e||Ur.c.height!==t)&&(Ur.c.width=e,Ur.c.height=t),Ur.x}function Pu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function V_(e,t){const n=l.dlLab,o=l.dlPlan,r=cm();if(!n||!o||r<=.001)return;const s=ld(n),i=U_(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?Ck(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:G_(n,i))Pu(e,[B],m,g),e.fill();e.globalAlpha=1;const x=c>0?tr(c/(xn.retombee*60)):0,M=u?1:1+(xn.resserre-1)*(1-r),b=xn.portee*n.cote*(a?M:1)*(1+1.2*x),A=a?.35+.65*r:1-x,w=2/xn.flou,L=Math.ceil((h+2*An)*w),E=Math.ceil((p+2*An)*w),k=z_(L,E);if(!k||!Ur)return;k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.globalAlpha=1,k.clearRect(0,0,L,E),k.setTransform(w,0,0,w,(An-f)*w,(An-d)*w);const T=s.droit||c>0?null:y??n.tour;T&&(k.save(),Pu(k,[T]),k.clip()),k.strokeStyle="#000",k.fillStyle="#000",k.lineCap="butt",k.lineJoin="round";const{couches:P,debout:S}=Q_(n,i);for(let B=0;B<b2;B++){const F=(B+1)*b/b2;k.globalAlpha=.04+.42*(1-B/b2),k.lineWidth=F,Pu(k,P,0,F/2),k.stroke()}for(let B=0;B<x2;B++){const F=(B+1)*b*.5/x2;k.globalAlpha=(.06+.5*(1-B/x2))*xn.debout,k.lineWidth=F,Pu(k,S,-F/2,0),k.stroke()}for(let B=0;B<Nk;B++)k.globalAlpha=xn.brume*.24*(a?r:1),Pu(k,j_(n,i,t.image,B)),k.fill();T&&k.restore();const R=k.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,F)=>R.addColorStop(F/Math.max(1,t.teintes.length-1),B)),k.globalCompositeOperation="source-in",k.globalAlpha=1,k.fillStyle=R,k.fillRect(f-An,d-An,h+2*An,p+2*An),e.globalAlpha=A,e.drawImage(Ur.c,0,0,(h+2*An)*w,(p+2*An)*w,m+f-An+i.s,g+d-An,h+2*An,p+2*An),e.globalAlpha=1}function J_(e,t,n,o,r){const s=t.lab;if(!s)return;const a=ud()>0?1:cm();if(a<=0)return;const c=qk(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===cl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,x=Ik[p].l;e.moveTo(g,y),t.mode[p]===Xg?e.lineTo(g-t.dir[p]*x*.8,y):t.mode[p]===Vu?e.lineTo(g+.5,y):e.lineTo(g,y-x),h=!1}h||(e.strokeStyle=r(xn.encreGouttes*a*d/f),e.stroke())}}const v2=2026,W_=7e3,H_=2200,Vd=1500,t4=10,ll=.4,Y_=2,X_=8e6;function K_(e,t,n){return n*ll+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function Z_(e,t,n){const o=e*2*t*(1+2*ll),r=Math.min(Y_,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(X_/o)):r}function*eO(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*ll),i=Z_(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=Vo(v2),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=je.fond,c.fillRect(0,0,r,s);const d=(x,M,b,A,w)=>{for(const L of[0,-s,s])if(!(L&&(M+L+b<=0||M+L-b>=s)))for(const E of[-r,0,r]){const k=c.createRadialGradient(x+E,M+L,0,x+E,M+L,b);k.addColorStop(0,`rgba(${A},${w})`),k.addColorStop(1,`rgba(${A},0)`),c.fillStyle=k,c.fillRect(x+E-b,M+L-b,2*b,2*b)}},h=x=>K_(x,r,n);for(let x=0;x<6;x++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?je.nebuleuses[0]:je.nebuleuses[1],.12);yield;for(let x=0;x<90;x++){const M=u()*r;d(M,h(M)+f()*n*.12,(.1+u()*.2)*n,u()<.7?je.lueurs[0]:je.lueurs[1],.07),x%t4===t4-1&&(yield)}for(let x=0;x<W_;x++){const M=u()*r,b=h(M)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?je.etoiles[0]:je.etoiles[1]},${.25+u()*.6})`,c.fillRect(M,b,u()<.94?.8:1.5,u()<.94?.8:1.5),x%Vd===Vd-1&&(yield)}for(let x=0;x<40;x++){const M=u()*r;d(M,h(M)+f()*n*.04,(.04+u()*.08)*n,je.poussiere,.5)}yield;for(let x=0;x<H_;x++){c.fillStyle=`rgba(${je.etoiles[0]},${.2+u()*.55})`;const M=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,M,M),x%Vd===Vd-1&&(yield)}const p=r*.3,m=n*ll+n*.22,g=n*.07;tO(c,r,s,{x:p,y:m,r:g},Vo(v2+1)),yield,nO(c,p,m,g,i,Vo(v2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*ll,densite:i}:null}function tO(e,t,n,o,r){const s=je.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const u=.55+r()*.45,f=r()<.7?je.etoiles[0]:je.etoiles[1],d=s.lueur*(.6+u*.6),h=u>.8?s.rais*u:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*u})`),g.addColorStop(.25,`rgba(${f},${.18*u})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,x]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-x*h,m+y*h,c+x*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*u})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-x*h),e.lineTo(m+y*h,c+x*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+u*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function nO(e,t,n,o,r,s){const i=je.lune,a=Math.PI*2,c=o*i.halo.r,u=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);u.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),u.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=u,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=je.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=je.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,L]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,L*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-L)*o,(w-L)*o,2*L*o,2*L*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,L=Math.sqrt(s())*.9,E=Math.cos(w)*L*o,k=Math.sin(w)*L*o,T=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,k,T,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,T*.35),h.beginPath(),h.arc(E,k,T*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,k,T*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const x=document.createElement("canvas");x.width=f,x.height=f;const M=x.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const b=10;M.fillStyle="#000",M.globalAlpha=1/b;for(let A=0;A<b;A++){const w=i.terminateur+i.flou*(A/(b-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(x,0,0),y(1)}const Nr=je.filantes;function oO(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Nr.periode),r=Math.max(0,Nr.periode-Nr.duree),s=o*Nr.periode+$e(8,o,0,0)*r,i=(e-s)/Nr.duree;if(i<0||i>1)return null;const a=$e(8,o,1,0)<.5?-1:1,c=.25+$e(8,o,2,0)*.45,u=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Nr.course*t,h=a>0?t*(.08+$e(8,o,3,0)*.55):t*(.37+$e(8,o,3,0)*.55),p=n*(.06+$e(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+u*d*m,y=p+f*d*m,x=Nr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-u*x,qy:y-f*x,eclat:Math.sin(Math.PI*i)}}function rO(e,t,n,o,r,s){const i=oO(t,r,s);if(!i||i.eclat<=.01)return;const a=je.etoiles[0],c=n+i.x,u=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,u);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Nr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,u),e.stroke();const d=Nr.largeur*3,h=e.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,u-d,2*d,2*d),e.restore()}const Kg=375,sO=(e,t,n)=>e+(t-e)*n,iO=(e,t)=>(e%t+t)%t,E1=4;function Qk(){return{debut:Ve,fin:Mr()}}const aO=Array.from({length:E1},Qk);function Zx(e){return aO[e]??Qk()}function cO(e,t){const{debut:n,fin:o}=Zx(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function lO(e,t){return t>=Zx(e).fin}function jk(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function uO(e,t,n,o,r){return r.vit[e]*(n.d0+jk(o,t))/n.s0}function fO(e,t,n){const o=e.cretes[t],r=iO(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return sO(o[s],o[s+1],r-s)}function dO(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function rc(e){const t=e.y+e.h*q.horizon,n=e.y+e.h*q.bas,o=q.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-q.boule),zb:o}}function Tc(e,t){const n=(t-e.za)/q.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function hO(e,t){const n=q.longueur,o=Math.floor((e+q.proche)/n-1)+1,r=Math.ceil((e+q.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:u}=t,f=e+q.profondeur,d=S8({avance:e}),h=yg(u,d),p=s1(u,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=b=>b*n+n/2-q.entree,y=b=>wo.courbe*(yg(u,g(b))-h),x=b=>wo.courbe*(s1(u,g(b))-p),M=b=>b-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-x(m)*(f-m*n);for(let b=m+1;b<=r+1;b++)s[M(b)]=s[M(b-1)]+y(b-1)*n,i[M(b)]=i[M(b-1)]+x(b-1)*n;for(let b=m-1;b>=o;b--)s[M(b)]=s[M(b+1)]-y(b)*n,i[M(b)]=i[M(b+1)]-x(b)*n}const a=t?z0(t.fin):1/0,c=[];for(let u=r;u>=o;u--){if(u*n>a)continue;const f=u*n-e,d=Math.max(q.proche,f),h=Math.min(q.loin,f+n,a-e);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/q.loin),1.2),m=u-o;c.push({k:u,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function ev(e,t){const n=S8(e),o=-(yg(e.table,n)/(Math.PI/2)*t.w*wo.glisse),r=s1(e.table,n)/(Math.PI/4)*t.h*wo.leve*wo.glisse,s=ll*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function Gk(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*U:0,r=YB(e)+2.4*o*o,s=(e.bouchon?mx(e.bouchon).profondeur:t.zb)+gx(e.sortie??-1,te()).recul;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*q.boule/s}}function pO(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*U):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Pe=(e,t)=>`rgba(${e.join(",")},${t})`,n4=4,o4=.03,Tu=3,mO=.012,Ju=(e,t)=>(e%t+t)%t,gs=10.5,tv=.4,zk=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],nv=zk(W),Wr=zk(nt),gO=nv.map((e,t)=>Math.round(e+(Wr[t]-e)*.42)),yO=nv.map((e,t)=>Math.round(e+(Wr[t]-e)*.21));function Vk(e,t,n,o,r){const s=te(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-nn.ecrase,1+nn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(W);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,Pe(gO,.85*nn.volume)),u.addColorStop(.45,Pe(yO,.5*nn.volume)),u.addColorStop(1,Pe(nv,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const x=y?lB(r.balle,r.w,U*nn.flou*y):r.balle,M=nn.couture.force*(y?.4:1)/(f>1?1.25:1);fB(x,o).forEach((b,A)=>{if(b.length){e.lineWidth=nn.couture.large*o*[.55,.8,1][A],e.strokeStyle=Pe(Wr,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<b.length;w+=4)e.moveTo(b[w],b[w+1]),e.lineTo(b[w+2],b[w+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,Pe(q.sombre,0)),u.addColorStop(1,Pe(q.sombre,.85*nn.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,Pe(q.lumiere,.55*nn.verre)),u.addColorStop(1,Pe(q.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,Pe(Wr,.35*nn.reflet)),u.addColorStop(1,Pe(Wr,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,Pe(Wr,.9*nn.reflet)),u.addColorStop(1,Pe(Wr,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=tv,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function bO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=p8(e.roulis),s=E8(e)%1*q.longueur/e.vitesse,i=Math.max(0,1-9*s),a=nn.cahots*t*Math.sin(Math.PI*i),c=nn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function xO(e,t,n){return new DOMMatrix().translateSelf(t.x+Ju(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function vO(e,t,n,o,r){const s=z0(t.fin)-t.avance,i=o[0];if(!i||s>q.loin||s<q.proche||i.z1<s-1e-6)return;const a=Sr,{cx:c,cy:u,f}=n,d=q.cases,h=Math.PI*2/d,[p,m]=Tc(i,s),g=Math.pow(Math.max(0,1-s/q.loin),1.2),y=t.bouchon?cu(t.bouchon):-1,x=y>0?Math.exp(-y*3):0,M=c+f*p/s,b=u-f*m/s,A=f*q.boule*a.loge/s,w=()=>{for(let k=0;k<d;k++){const T=k*h+t.tour,P=c+f*(a.gorge*Math.cos(T)+p)/s,S=u-f*(a.gorge*Math.sin(T)+m)/s;k?e.lineTo(P,S):e.moveTo(P,S)}e.closePath()},L=a.onde.verre*r(z0(t.fin));e.beginPath(),w(),e.moveTo(M+A,b),e.arc(M,b,A,0,Math.PI*2,!0),e.fillStyle=Pe(q.verre,Math.min(.9,a.fond.voile+a.fond.choc*x+L)*g),e.fill("evenodd"),e.beginPath(),w(),e.lineWidth=1,e.strokeStyle=Pe(q.clair,.45*g),e.stroke(),e.beginPath(),e.arc(M,b,A,0,Math.PI*2),e.fillStyle=Pe(q.sombre,.75*g),e.fill();const E=e.createRadialGradient(M,b,A*.7,M,b,A*1.25);E.addColorStop(0,Pe(q.lumiere,0)),E.addColorStop(.75,Pe(q.lumiere,.35*g)),E.addColorStop(1,Pe(q.lumiere,0)),e.beginPath(),e.arc(M,b,A*1.25,0,Math.PI*2),e.fillStyle=E,e.fill(),e.beginPath(),e.arc(M,b,A,0,Math.PI*2),e.strokeStyle=Pe(q.lumiere,.7*g),e.stroke()}function MO(e,t,n,o,r,s){const i=Sr,a=cu(t);if(a<=0)return;if(a<i.lueur.duree){const d=a/i.lueur.duree,h=Math.exp(-d*3.2)*i.lueur.force,p=r*(1.02+(s?0:i.lueur.ouvre*(1-Math.pow(1-d,3))));for(const[m,g]of[[.9,1.2],[.35,3],[.18,6],[.08,11]])e.beginPath(),e.arc(n,o,p,0,Math.PI*2),e.lineWidth=g,e.strokeStyle=Pe(Wr,h*m),e.stroke()}const c=a-i.respire.apres;if(c>0&&c<i.respire.duree&&(e.beginPath(),e.arc(n,o,r*1.04,0,Math.PI*2),e.lineWidth=2,e.strokeStyle=Pe(Wr,Math.sin(c/i.respire.duree*Math.PI)*i.respire.force),e.stroke()),s)return;const[u,f]=i.vie;for(let d=0;d<i.eclats;d++){const h=u+(f-u)*zn(d,0,31,0);if(a>h)continue;const p=a/h,m=zn(d,0,32,0)*Math.PI*2,g=r*(1.02+(.6+1.4*zn(d,0,33,0))*(1-Math.pow(1-p,2))*.9),y=.6+1.4*zn(d,0,34,0);e.save(),e.translate(n+Math.cos(m)*g,o+Math.sin(m)*g),e.rotate(m),e.fillStyle=Pe(q.lumiere,.9*(1-p)),e.fillRect(-y*1.6,-y*.35,y*3.2,y*.7),e.restore()}}function Zg(e,t,n,o){const r=gx(t.sortie,te());if(r.opacite<=0)return;const s=r.recul>0?{...t,avance:t.avance-r.recul}:t,i=rc(n),{cx:a,cy:c,f:u}=i,f=q.cases,d=q.longueur,h=Math.PI*2/f,p=o?.rogne??n,m=q.paroi,g=m.lignes;e.save(),e.globalAlpha*=r.opacite,e.beginPath(),e.rect(p.x,p.y,p.w,p.h),e.clip();const y=te(),x=s.bouchon;if(x&&!y){const S=mB(x);e.translate(S.x,S.y)}const M=Sr,b=S=>x&&!y?pB(x,s.fin,S):0,A=(S,R,B,F=1)=>a+u*(F*Math.cos(S)+B)/R,w=(S,R,B,F=1)=>c-u*(F*Math.sin(S)+B)/R,L=[],E=hO(s.avance,s);vO(e,s,i,E,b);for(const S of E){const{k:R,z0:B,z1:F,fondu:I}=S;if(o&&u/F>o.rayonMax)continue;const[$,_]=Tc(S,B),[O,V]=Tc(S,F),J=ya(s,R),Z=ya(s,R-1),K=ce=>!!J&&J.trous[Ju(ce,f)]===1,Me=ce=>!!Z&&Z.trous[Ju(ce,f)]===1,N=F+s.avance>s.fin,Q=N?4:1;for(let ce=0;ce<Q;ce++){const fe=B+(F-B)*ce/Q,ie=B+(F-B)*(ce+1)/Q,[At,Kt]=Q>1?Tc(S,fe):[$,_],[Rs,ir]=Q>1?Tc(S,ie):[O,V],qt=N?mg(s.fin,fe+s.avance):1,Zt=N?mg(s.fin,ie+s.avance):1,_t=wn=>{const Fs=wn*h+s.tour,uc=Fs+h;e.moveTo(A(Fs,fe,At,qt),w(Fs,fe,Kt,qt)),e.lineTo(A(uc,fe,At,qt),w(uc,fe,Kt,qt)),e.lineTo(A(uc,ie,Rs,Zt),w(uc,ie,ir,Zt)),e.lineTo(A(Fs,ie,Rs,Zt),w(Fs,ie,ir,Zt)),e.closePath()},ro=b((fe+ie)/2+s.avance),Le=N?Math.min(1,Math.abs(Zt-qt)/Math.max(1e-4,ie-fe)*1.4):0;e.beginPath();for(let wn=0;wn<f;wn++)K(wn)||_t(wn);e.fillStyle=Pe(q.verre,Math.min(.9,q.voile*m.voile+M.tourne*Le+M.onde.verre*ro)*I),e.fill();const Ir=Math.pow(Math.max(0,1-fe/q.loin),g.fuite)*I;if(Ir>.01){const wn=ZT=>{e.beginPath();for(let Xm=0;Xm<g.n;Xm++){const vu=s.tour+(Xm+.5)*Math.PI*2/g.n+ZT;K(Math.floor(Ju(vu-s.tour,Math.PI*2)/h))||(e.moveTo(A(vu,fe,At,qt),w(vu,fe,Kt,qt)),e.lineTo(A(vu,ie,Rs,Zt),w(vu,ie,ir,Zt)))}},Fs=Math.max(g.fine,Math.min(g.epaisse,g.largeur/fe)),uc=1+M.onde.lignes*ro/g.force;wn(0),e.lineWidth=Fs,e.strokeStyle=Pe(q.clair,Math.min(1,g.force*Ir*uc)),e.stroke(),wn(g.filet.ecart),e.lineWidth=Math.max(g.fine*.7,Fs*g.filet.largeur),e.strokeStyle=Pe(q.clair,g.filet.force*Ir),e.stroke()}}if(N)continue;const H=R*d-s.avance,X=(B+F)/2;if(J?.givre&&H>q.proche&&X<q.givre){const ce=Math.min(1,(q.givre-X)/2)*I,fe=1/H,ie=1/(H+d),At=(S.xb-S.xa)/d,Kt=(S.yb-S.ya)/d,Rs=S.xa-At*S.za,ir=S.ya-Kt*S.za,qt=(Le,Ir)=>a+u*At+u*(Math.cos(Le*h+s.tour)+Rs)*(fe+(ie-fe)*Ir),Zt=(Le,Ir)=>c-u*Kt-u*(Math.sin(Le*h+s.tour)+ir)*(fe+(ie-fe)*Ir),{pointes:_t,cristaux:ro}=J.givre;e.beginPath();for(let Le=0;Le+5<_t.length;Le+=6)e.moveTo(qt(_t[Le],_t[Le+1]),Zt(_t[Le],_t[Le+1])),e.lineTo(qt(_t[Le+2],_t[Le+3]),Zt(_t[Le+2],_t[Le+3])),e.lineTo(qt(_t[Le+4],_t[Le+5]),Zt(_t[Le+4],_t[Le+5])),e.closePath();e.fillStyle=Pe(q.pointe,.18*ce),e.fill(),e.lineWidth=.8,e.strokeStyle=Pe(q.pointeTrait,.6*ce),e.stroke(),e.beginPath();for(let Le=0;Le+3<ro.length;Le+=4)e.moveTo(qt(ro[Le],ro[Le+1]),Zt(ro[Le],ro[Le+1])),e.lineTo(qt(ro[Le+2],ro[Le+3]),Zt(ro[Le+2],ro[Le+3]));if(e.strokeStyle=Pe(q.cristal,.85*ce),e.stroke(),X>.5){const[Le,Ir]=Tc(S,X);for(let wn=0;wn<f;wn++)K(wn)&&L.push([R,wn,X,Le,Ir])}}const se=Ju(R,m.joint)===0,ye=ce=>{e.beginPath();for(let fe=0;fe<f;fe++){const ie=fe*h+s.tour;!ce&&K(fe)!==K(fe-1)&&(e.moveTo(A(ie,B,$),w(ie,B,_)),e.lineTo(A(ie,F,O),w(ie,F,V))),(ce?!(K(fe)&&Me(fe)):K(fe)!==Me(fe))&&(e.moveTo(A(ie,B,$),w(ie,B,_)),e.lineTo(A(ie+h,B,$),w(ie+h,B,_)))}},ke=Math.max(.3,Math.min(2.4,1.4/B));for(const ce of se?[!1,!0]:[!1]){const fe=ce?m.jointForce:1;ye(ce),e.lineWidth=(ce?ke*.6:ke)+1.4,e.strokeStyle=Pe(q.clair,q.lisere*fe*I),e.stroke(),e.lineWidth=ce?ke*.6:ke,e.strokeStyle=Pe(q.sombre,.95*fe*I),e.stroke()}}if(L.length&&!te()){const S=s.age*U,R=Array.from({length:n4*Tu},()=>[]);let B=0,F=0;const I=(_,O,V,J)=>{const Z=Math.max(q.proche,O);J.push(A(_,Z,B,V),w(_,Z,F,V))};for(const[_,O,V,J,Z]of L){B=J,F=Z;const K=(O+.5)*h+s.tour,Me=Math.pow(Math.max(0,1-V/q.loin),1.2)*.45*q.brume;for(let N=0;N<q.filets;N++){const Q=zn(_,O,20,N),H=zn(_,O,21,N),X=zn(_,O,22,N),se=(S*.42+N/q.filets+X)%1,ye=.42*Math.sin(Math.PI*se)*Me*Math.min(1,V/3);if(ye<mO)continue;const ke=Math.max(.8,Math.min(3.5,5/V))*(.6+H),ce=[];for(const At of[Math.max(0,se-.05),se])if(At<.72){const Kt=yt(At/.72);I(K+(Q-.5)*h*5*(1-Kt),V+(H*1.6-.3)*d*5*(1-Kt),.97,ce)}else{const Kt=(At-.72)/.28;I(K+(X-.5)*h*.8*Kt,V+(X-.5)*d*Kt,1+Kt*.9,ce)}if(Math.hypot(ce[2]-ce[0],ce[3]-ce[1])<1)continue;const fe=Math.min(n4-1,Math.floor(ye/o4)),ie=Math.min(Tu-1,Math.floor(ke/1.4));R[fe*Tu+ie].push(...ce)}}e.lineCap="round",e.strokeStyle=Pe(q.brumeTeinte,1);const $=e.globalAlpha;R.forEach((_,O)=>{if(_.length){e.globalAlpha=$*(Math.floor(O/Tu)+.5)*o4,e.lineWidth=(O%Tu+.5)*1.4,e.beginPath();for(let V=0;V+3<_.length;V+=4)e.moveTo(_[V],_[V+1]),e.lineTo(_[V+2],_[V+3]);e.stroke()}}),e.globalAlpha=$,e.lineCap="butt"}const k=Gk(s,i),T=pO(s,te()),P=e.globalAlpha;if(e.globalAlpha=P*T,T>0&&(o?.zephyr??!0)){const S=te(),R=bO(s,k.r,S||s.chute>=0||!!x),B=k.x+R.x,F=k.y+R.y,I=x&&!S?gB(Qp(x,x.pas*U).enfonce):1,$=k.r*I,_=()=>Vk(e,B,F,$,{balle:s.balle,w:s.sortie>=0?[0,0,0]:XB(s),contact:p8(s.roulis),lisere:s.eclair>0?fx:nt});o?.balle?o.balle(e,B,F,$,_):_(),x&&MO(e,x,B,F,k.r,S)}e.globalAlpha=P,e.restore()}const tf=Math.PI*2,Jk=(e,t,n)=>Math.max(t,Math.min(n,e)),ey=e=>{const t=Jk(e,0,1);return t*t*(3-2*t)};function wO(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function Wk(e,t,n,o=!1){const r=rc(n);return q$(o?Math.min(e,qC):e,t,{x:r.cx,y:r.cy})}function AO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=rc(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-$r)*U;return{...a,couvre:!0,decal:r4(e,n,o),ciel:c}}case"retour":return{...a,decal:r4(e,n,o)};default:{const c=er(e.gcT),u=Wk(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-ey((u.r-.85*d)/(.25*d)))*NC(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/Xf(t,i),couvre:f>=1||u.r>0&&wO(u,t),fondu:f,anneau:Math.min(1,wl.anneau*h*(1+r)),largeur:wt.point.contour*t.h/ne.ecranRef,fil:wl.fil*(1-ey(c.entree/.6))}}}}function r4(e,t,n){const o=e.gcTube,r=o?ev(o,t):{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-$r)*U*q.derive)+r.x,y:r.y}}function Hk(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=wl.pluie;return ey((e.gcT*U-t)/(n-t))}case"retour":return fI(Math.max(0,e.gcRetour)*U);default:return 1}}function ov(e=l){return e.gcPhase!=="none"}const Du=3;function CO(e=l,t=null){const n=o=>Math.round(Jk(o,0,1)*8)*Du;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Du]:lO(E1-1,e.gcT)?[3*Du]:[];case"tube":case"choix":return[Du];case"retour":return[2*Du,n(WC(Math.max(0,e.gcRetour)*U))];default:return[]}}const Yk=[1024,512,256,128,64];let Ar=null,Wu=null,S1="",Tl=[],Mh="",Dc=null;function rv(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(xO(e,{x:0,y:0},r)))}function*kO(e,t,n){const o=[];let r=null;for(const s of Yk){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);rv(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,tf),a.fill(),r=i,o.unshift(i),yield}Xk(Tl),Tl=o}function Xk(e){for(const t of e)t.width=0}function LO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==S1&&(S1=r,Mh="",Dc=null,Wu=eO(e,t.w,t.h,o)),Wu){const a=Wu.next();a.done&&(Ar=a.value,Wu=null);return}if(!Ar||!n.sphere)return;const s=Xf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Mh&&(Mh=i,Dc=kO(Ar,n.fond,s)),Dc&&Dc.next().done&&(Dc=null)}function EO(){Ar=null,Wu=null,S1="",Xk(Tl),Tl=[],Mh="",Dc=null}function SO(e,t,n,o,r=0){if(l.gcPhase==="none")return S1&&EO(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=AO(l,s,i,te(),r);return a&&LO(e,s,a),a}function sv(e,t,n,o,r,s,i,a){Ar?(rv(Ar,n,o,t.fond,t.decal),e.fillStyle=Ar.motif):e.fillStyle=je.fond,e.fillRect(r,s,i,a)}function PO(e,t,n){e.fillStyle=je.fond,e.fillRect(0,0,t,n)}function TO(e,t,n,o){const r=t.sphere;sv(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&rO(e,t.ciel,0,0,n,o)}function DO(e,t,n,o){sv(e,t,t.fond,1,0,0,n,o)}function BO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Tl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=Yk[0]&&!Tl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,tf),Ar&&!c?(rv(Ar,s,t.echelle,t.fond,t.decal),e.fillStyle=Ar.motif):e.fillStyle=je.fond,e.fill()}if(t.anneau>.004&&RO(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+wl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,tf),e.lineWidth=wl.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,sv(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function RO(e,t,n,o){const[r,s,i]=wl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,tf),e.arc(t.x,t.y,t.r,0,tf,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const s4=Math.PI*2,wh=(e,t,n)=>Math.max(t,Math.min(n,e)),i4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Ah=(e,t=1)=>`rgba(${Math.round(wh(e[0],0,255))},${Math.round(wh(e[1],0,255))},${Math.round(wh(e[2],0,255))},${t})`,rn=4,M2=3;function FO(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=s4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+s4*Ox(e,c,31,7))}),r*ve.monts.ondulation*o}function $O(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-rn;f<=t+rn;f+=rn){const d=f+o.dec;c.push(o.crete(d)+FO(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-rn,n+20),c.forEach((h,p)=>e.lineTo(-rn+p*rn,h+f)),d&&(e.lineTo(t+rn,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=ve.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<M2;h++){const p=1-(h+1)/M2;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(M2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=ve.monts.perleLarg*s,d=ve.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=Ah(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&ve.monts.granulation>0&&(e.globalAlpha=ve.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function IO(e,t,n,o,r,s,i,a,c){const u=e.globalAlpha;if(a){const L=WC(o);if(L<=0)return;e.globalAlpha=u*L,c(e),e.globalAlpha=u;return}const f=n/375,d=y1(o,n),h=ve.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=L=>{const E=[];for(let k=-rn;k<=t+rn;k+=rn)E.push(d.y+eI(k,f)+L);return E},y=(L,E)=>{if(e.beginPath(),L.forEach((k,T)=>e.lineTo(-rn+T*rn,k)),E)for(let k=E.length-1;k>=0;k--)e.lineTo(-rn+k*rn,E[k]);else e.lineTo(t+rn,n+2),e.lineTo(-rn,n+2);e.closePath()},x=i4(r,s,wh(d.y/n,0,1)),M=i4(x,i,-.6),b=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,Ah(M,0)),A.addColorStop(1,Ah(M,1)),e.fillStyle=A,y(g(-p-m),b),e.fill();const w=g(0);e.fillStyle=Ah(M),y(b,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const a4=Math.PI*2,qO=(e,t,n)=>Math.max(t,Math.min(n,e)),mc=e=>{const t=qO(e,0,1);return t*t*(3-2*t)},Jd=ne.montee+ne.effondrement+ne.entree;function _O(e,t=!1){const n=vt(e)*U,o=ne.montee,r=er(e).montee,s=$$(e),i=n>=0&&n<Jd,a=1-mc((n-pc.b)/Math.max(.05,Jd-pc.b)),c=mc((n-o)/Math.max(.1,pc.milieu-o)),u=(.25*mc((r-.3)/.7)+.75*c)*a,f=i?dt.noircit*(1-NC(e)):0,d=i?dt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,dt.ondule/3),p=Jd-dt.tourDuree,m=(n-p)/dt.tourDuree,g=m>0&&m<1&&dt.tours>0,y=ne.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:dt.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:dt.allonge*mc((n-(pc.milieu-y))/y)*(1-mc((n-pc.milieu)/Math.max(.1,Jd-pc.milieu))),angle:g?dt.tours*a4*mc(m):0,vit:g?dt.tours*a4*6*m*(1-m)/dt.tourDuree:0}}function OO(e,t,n,o,r=dt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function UO(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function NO(){return{x:0,y:0,w:j.largeur,h:j.hauteur}}function QO(){return{x:j.origine.x,y:j.origine.y,w:l.width,h:l.height}}function fu(e=l.gcT,t=te()){const n=j.origine,o=`${e}|${+t}|${j.largeur}|${j.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=Bu.get(o);if(r)return r;const s=Wk(e,NO(),QO(),t);return Bu.size>=jO&&Bu.delete(Bu.keys().next().value),Bu.set(o,s),s}const jO=8,Bu=new Map;function Dl(e=l.gcT,t=te()){const n=fu(e,t);return{x:n.x-j.origine.x,y:n.y-j.origine.y,r:n.r}}const GO=2;function nf(){return{x:-j.origine.x,y:-j.origine.y,w:j.largeur,h:j.hauteur}}function Kk(){const e=rc({x:0,y:0,w:l.width,h:l.height});return Xf(nf(),{x:e.cx,y:e.cy})}function iv(e=te()){return{sphere:t=>Dl(t,e),rFin:Kk(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function zO(){const e=j.origine;return`${j.largeur}|${j.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const VO=Math.PI*2,gc=je.fondRgb.join(","),JO=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function av(e=l,t=te()){if(!JO(e))return null;const n=_O(e.gcT,t),o=AC(),r=Math.max(0,Math.min(1,(n.t-ne.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const P1={copie:0,pose:0,appels:0};function lm(e,t,n){P1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),P1.appels++}const c4=new WeakMap;function Zk(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=c4.get(t);n||(n=document.createElement("canvas"),c4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),P1.copie+=n.width*n.height,n):null}function eL(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const tL=()=>(j.hauteur||375)/ne.ecranRef;function nL(e,t,n,o,r,s,i){const a=tL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=Zk(e);if(!c)return;const u=c.height/n,f=j.hauteur||n,d=s.ondule*a,h=OO(f,o.y+r,d,s.t,d<dt.onduleFine?dt.bandes/2:dt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),eL(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const x=g*u,M=Math.min(c.height-x,(y-g)*u+1);M<=0||(e.drawImage(c,0,x,c.width,M,h[m],g,t,M/u),lm(e.canvas,c.width,M))}e.restore()}const l4=new WeakMap;function oL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=l4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},l4.set(s,i));const a=Math.max(1,Math.round(s.width*dt.traineReduite)),c=Math.max(1,Math.round(s.height*dt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),eL(u,o.x,o.y,-r.vit*.025,1+r.allonge/dt.echos),u.globalAlpha=.24*(1-1/(dt.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=dt.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),P1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),lm(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function u4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function WO(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=tL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${gc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${gc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${gc},0)`),e.fillStyle=a,u4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${gc},${i})`),c.addColorStop(.6,`rgba(${gc},${.6*i})`),c.addColorStop(1,`rgba(${gc},0)`),e.fillStyle=c,u4(e,t,n,o,a)}}function HO(e,t,n,o,r){!o||!r||o.r<=0||(nL(e,t,n,o,0,r,!1),oL(e,t,n,o,r))}function YO(e,t,n){const o=av();if(!o||!AC().surLeVol)return;const r=fu();if(r.r<=0)return;const s=j.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,nL(e,t,n,i,s.y,o,!0),oL(e,t,n,i,o),e.restore()}let Hu=!1;function XO(){return Hu}function KO(e=document.body){const t=av(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-VO*dt.tours)<1e-4){Hu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),Hu=!1);return}const o=fu(),r=j.largeur,s=j.hauteur,i=UO(n,o.x,o.y,r,s);Hu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,Hu=!0}let ty=null,Ch=null;function f4(){ty=null,Ch=null}const ZO=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function eU(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Ch&&f4(),null;const s=l.gcDefile;Ch!==s&&(f4(),Ch=s);const i=l.gcT,a=n();ty??={d0:t-jk(s,i),s0:e/Kg};const c=ty,u=e/Kg,f=Array.from({length:E1},(h,p)=>uO(p,i,c,s,a)*u),d=i>=Zx(E1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-ZO(cO(p,i)):1)}}const tU="nom-juste",ys=1200,Bl=1e3,rL=Math.round(Ne.de*no),sL=Math.round(wt.duree*no)-rL,Ys=[0,1,2].map(e=>wt.calme+e*(wt.onde.fin+wt.entre)-(e===2?wt.point.monte:0));function iL(e){for(let t=0;t<Ys.length-1;t++)if(e<Ys[t]+wt.onde.fin)return Ys[t];return Ys[Ys.length-1]}function nU(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*U;return t-iL(t)}const d4=Math.atan(Math.PI)/Math.PI,oU=1/(Math.sin(Math.PI*d4)*Math.exp(-d4));function rU(e,t,n){const o=wt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function kh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=wt.onde.queue||t<=0)return 0;const o=e.creux*oU*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function sU(e,t,n=wt.onde.couture){const o=[],r=Math.max(0,e.R-wt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=kh(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),x=kh(e,y);if(Math.max(u,x)-Math.min(c,x)>n&&f>a){d(f),a=f;const M=kh(e,f);c=Math.min(M,x),u=Math.max(M,x)}else c=Math.min(c,x),u=Math.max(u,x);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const b0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};Ys[1]+wt.onde.fin;function iU(e,t=wt.point.coeurAcoup){const n=wt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*b0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*b0(e/n.monte):t+(1-t)*b0((e-n.monte)/n.retombe)}function aU(e,t,n=!1){const o=wt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<rL?sL+(e.gcT??0):-1;if(r<0)return null;const s=r*U,i=b0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*b0(s/o.grandit),c=iL(s),u=c===Ys[Ys.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*iU(s-c,u)}}function aL(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1}}function h4(e,t){return t(Vo(e.graine))}function cv(e){return 1+e.chutes+e.refaits}function cU(e,t){const n=cv(t);if(n<=1)return e;const o=Gf(e.traces.map((r,s)=>s),Vo((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function cL(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*U}function lU(e,t,n=!1){return!e||n?1:Math.min(1,cL(e,t)/l8.fondu)}function uU(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0};const o=cL(e,t),{vient:r,tient:s,part:i}=l8.etiquette,a=`Essai ${cv(e)}`;if(o>=i)return{texte:a,alpha:0};if(n)return{texte:a,alpha:1};const c=o<r?o/r:o<=s?1:1-(o-s)/(i-s);return{texte:a,alpha:Math.max(0,Math.min(1,c))}}const p4=e=>`${e} fois`;function fU(e){return e.chutes===0&&e.refaits===0?"Trouvé du premier coup.":`Tombé ${p4(e.chutes)} · Tube refait ${p4(e.refaits)}`}function dU(e){return`On recommence : essai ${cv(e)+1}.`}const hU=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],pU=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function lv(e){return e.etape==="meme"?pU:hU}function m4(e,t){const n=fs.couleurs;return e==="meme"&&t?n[t]:n[e]}function mU(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function lL(e){return e!=="retenir"}function uv(e){return e!=="esquiver"}const gU=1/60,yU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function bU(e,t,n,o=!1){const r=fs,s=((n-e.debut)*gU-t*r.entre)/r.allume;return o?s>=0?1:0:yU(s)}const um=(e,t,n)=>Math.max(t,Math.min(n,e)),oa=(e,t,n)=>e+(t-e)*n,of=e=>{const t=um(e,0,1);return t*t*(3-2*t)},w2=Math.PI*2,xU=(e,t)=>(e%t+t)%t,Na=ks+Math.round(_e.zephyr.spirale*ne.effondrement/U);function uL(e){return 1-(1-um((vt(e)-Na)/(vt($r)-Na),0,1))**2}function vU(e){const t=er(e).effondrement,n=_e.zephyr;return of((t-n.rouleDe)/n.rouleEn)}function A2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function fL(e){const t=rc(e);return{...Gk({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function MU(e,t){const n=t.sphere(e),o=fL(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/gs,s:n}}function wU(e,t,n){const o=_e.zephyr,r=fL(n.cadre).r/gs,s=of((vt(e)-Na)*U/o.retrecit),i=n.sphere(ks).r,a=i>0&&n.rFin>i&&t.r>0?um(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return oa(oa(1,o.fond,s),r,of((a-.25)/.75))}function dL(e,t){const n=_e.zephyr,o=t.sphere(Na),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=xU(Math.PI/2-i,w2)+w2*n.tours,u=AU,f=Math.min(n.prise,u),[d,h]=hL(f,u,u);let p=2*w2*Er.elan/Er.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const AU=Math.max(.1,(vt($r)-vt(Na))*U);function hL(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function CU(e,t){const n=um((vt(t)-vt(Na))*U,0,e.duree),[o,r]=hL(Math.min(_e.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function g4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function fv(e,t,n,o=!1){const r=er(e);if(e<ks||r.entree>=1)return null;const s=_e.zephyr,i=vU(e);if(o){const F=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:IC(e),regard:1,alpha:1-r.entree,croise:!0,sx:F.x,sy:F.y}}const a=uL(e),c=n.sphere(e),u=of((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=dL(t,n),d=MU(e,n),h=oa(s.plat,1,a),p=oa(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+CU(f,e),g=Math.cos(m),y=Math.sin(m)*h,x=wU(e,c,n),M=of(a/s.borneEn),b=s.marge*x+1,A=n.cadre,w=F=>oa(Math.min(Math.max(0,F),b),b,M),L=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),k=A.y+w(t.y-A.y),T=A.y+A.h-w(A.y+A.h-t.y);let P=p;if(c.x>L&&c.x<E&&c.y>k&&c.y<T){const F=g4(c,g,y,L,E,k,T),I=n.sphere(Na),$=Math.min(Math.max(0,t.x-A.x),b),_=Math.min(Math.max(0,A.x+A.w-t.x),b),O=Math.min(Math.max(0,t.y-A.y),b),V=Math.min(Math.max(0,A.y+A.h-t.y),b),J=g4(I,Math.cos(f.a0),Math.sin(f.a0),A.x+$,A.x+A.w-_,A.y+O,A.y+A.h-V),Z=oa(Math.max(1,f.d0/J),1,M);P=Math.max(0,A2(p,-1e9,F*Z,s.borneDouce*M))}const S=A2(c.x+g*P,L,E,s.borneDouce*M),R=A2(c.y+y*P,k,T,s.borneDouce*M),B=oa(1,s.regardTube,r.entree);return{x:S,y:R,echelle:x,roule:i,lisere:u,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const y4=new WeakMap,pL=()=>({beta:le.vue,el:le.regard}),bs=(e,t,n)=>Math.max(t,Math.min(n,e)),ny=e=>{const t=bs(e,0,1);return t*t*(3-2*t)};function kU(e,t=!1){const n=e.traces.map(o=>xx(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,vues:n.map(pL),zooms:n.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}const dv=e=>e.sortie<0?-1/0:e.sortie*U,hv=le.parait+le.couche+le.coucheEn;function LU(e,t=!1){const n=dv(e);return t?n>=hv?1:0:ny((n-le.parait-le.couche)/le.coucheEn)}function EU(e,t,n=!1){const o=dv(e);if(n)return o>=hv?{part:1,alpha:1}:{part:0,alpha:0};const r=o-le.parait-t*le.decale;return{part:ny(r/le.ecrit),alpha:ny(r/le.vient)}}function SU(e){return dv(e)>=hv}function b4(e,t,n,o){return mL(o)(e,t,n)}function mL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function x4(e,t,n,o){let r=0,s=0,i=0;const a=pL();for(const u of t){const f=e.pts[u],d=e.sols[u],h=b4(f[0],f[0].z,d,a);for(const p of f)for(const m of[p.z,d]){const g=b4(p,m,d,a),y=g[0]-h[0],x=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-x),s=Math.max(s,x)}}const c=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:c,ax:n/2,ay:6+r*c+(o-12-(r+s)*c)/2}}function PU(e,t){const n=(t.h-le.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+le.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function pv(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-le.haut-6,a=x4(e,[t],n.w-40,i-le.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+le.haut+2,boite:{x:n.x,y:n.y+le.haut+le.caseH,w:n.w,h:i-le.caseH},ax:n.x+n.w/2,ay:n.y+le.haut+le.caseH+a.ay,e:a.e*o}}const r=PU(t,n);let s=y4.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((c,u)=>u),a=x4(e,i,r.w-16,r.h-le.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+le.caseH},y4.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+le.caseH,w:r.w-4,h:r.h-le.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function gL(e,t,n){const o=e.pts[t],r=e.sols[t],s=mL(e.vues[t]),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function v4(e,t,n,o){if(o<t.y+le.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-le.haut-6)/2;return bs(Math.floor((o-t.y-le.haut)/r),0,1)*3+bs(Math.floor((n-t.x)/t.w*3),0,2)}function TU(e,t,n,o){if(e.grand>=0)return o<=t.y+le.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-le.haut-6)/2,s=bs(Math.floor((o-t.y-le.haut)/r),0,1),i=t.y+le.haut+s*r+2;return o>=i-8&&o<=i+24}const du=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function M4(e,t){du(e,t)&&(e.sel=t)}function mv(e,t){du(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function yL(e){return e.verdict<0&&e.coche>=0}function bL(e){return yL(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function hu(e){return e.choisi>=0&&e.choisi===e.iVrai}function DU(e,t,n,o){if(!du(e,t))return;const r=e.vues[t];r.beta=bs(r.beta+n*le.tourParLargeur,-180,180),r.el=bs(r.el+o*le.regardParHauteur,0,89)}function BU(e,t,n){du(e,t)&&(e.zooms[t]=bs(e.zooms[t]*n,le.zoomMin,le.zoomMax))}function RU(e,t,n){du(e,t)&&(e.zooms[t]=bs(n,le.zoomMin,le.zoomMax))}function xL(e,t){du(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function FU(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:bs(e.sel+t,0,n-1)}function $U(e){e.verdict>=0||(e.coche>=0?bL(e):e.sel>=0&&mv(e,e.sel))}function IU(e){e.verdict>=0&&e.verdict++}function qU(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*U/le.encre)}function vL(e){return e.verdict>=0&&(!e.cache||hu(e))}function _U(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&vL(e)?1:.25,faux:t===e.choisi&&!hu(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const Oo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function OU(e,t,n){const o=e-t<Oo.memoire,r=e-n<Oo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const UU=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Hr=[];let ar=null,w4=!1;function NU(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function QU(){ar||(ar=document.createElement("canvas"),ar.className="etincelles",ar.setAttribute("aria-hidden","true"),document.body.appendChild(ar));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(ar.width!==Math.round(t*e)||ar.height!==Math.round(n*e))&&(ar.width=Math.round(t*e),ar.height=Math.round(n*e));const o=ar.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function jU(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function on(e,t){return e+Math.random()*(t-e)}function bn(e,t){const[n,o,r]=ML(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function ML(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function GU(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Oo.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,bn(o,.85*r)),u.addColorStop(.35,bn(o,.35*r)),u.addColorStop(1,bn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Oo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,bn(o,.45*r)),h.addColorStop(1,bn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,bn(o,.9*r)),p.addColorStop(1,bn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function zU(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+on(-.4,.4),n+on(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function A4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function VU(e,t,n,o){const r=n?1:-1,s=Math.floor(Oo.debit*o+Math.random());for(let i=0;i<s&&Hr.length<Oo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?on(30,48):c==="gerbe"?on(16,26):on(Oo.vieMin,Oo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Hr.push({x:e,y:t,vx:d?on(-.4,.9)*r:on(1.2,3.4)*r*f,vy:d?h*on(1.1,2.3)*f:on(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Hr.length<Oo.max+8){const i=Math.round(on(34,56));Hr.push({x:e,y:t-1,vx:on(.15,.35)*r,vy:on(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function JU(e){e.lineCap="round";const t=[];for(let n=Hr.length-1;n>=0;n--){const o=Hr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=on(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Hr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=A4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(on(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+on(-.5,.5),vy:o.vy*.5+on(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=A4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Hr.length<Oo.max+12&&Hr.push(n);e.globalAlpha=1}function wL(e){requestAnimationFrame(wL);const t=QU();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of UU){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&jU(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Oo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=OU(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;GU(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(zU(t,u,f,o.meche),VU(u,f,o.bout==="droite",o.meche))}JU(t)}function WU(){w4||NU()||typeof requestAnimationFrame!="function"||(w4=!0,requestAnimationFrame(wL))}function HU(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function AL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function gv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function YU(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function CL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function XU(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:AL(r,i).trim(),boite:c,st:i})}return t}function fm(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:AL(n,i),boite:s,st:i}}function kL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=XU(e);if(!n.length)return null;const o=Math.min(...n.map(S=>S.boite.left)),r=Math.max(...n.map(S=>S.boite.right)),s=Math.min(...n.map(S=>S.boite.top)),i=Math.max(...n.map(S=>S.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),x=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!x||!M||typeof M.getImageData!="function")return null;for(const S of[y,M.canvas])S.width=f,S.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:S,boite:R,st:B}of n){M.font=gv(B),"letterSpacing"in M&&(M.letterSpacing=YU(B)),M.fillStyle=B.color;const F=M.measureText(S),I=parseFloat(B.fontSize)||16;M.fillText(S,R.left,CL(F,I,R.top,R.height))}const b=M.getImageData(0,0,f,d).data,A=[],w=[];let L=1/0,E=-1/0,k=1/0,T=-1/0;for(let S=0;S<d;S++)for(let R=0;R<f;R++)(b[(S*f+R)*4+3]??0)<=8||(A.push(R),w.push(S),S<L&&(L=S),S>E&&(E=S),R<k&&(k=R),R>T&&(T=R));if(!A.length)return null;const P=HU(n.map(({boite:S})=>({haut:(S.top-p)*a,bas:(S.bottom-p)*a})));return{cv:y,c:x,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:b,xs:A,ys:w,haut:L,bas:E,gauche:k,droite:T,lignes:P}}function LL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Rl=Oe.fil;function KU(e,t,n,o,r,s,i,a,c,u){const f=Rl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function ZU(e){const t=Rl.effrite;return t.de+e/Math.max(1,Rl.points-1)*t.duree}function eN(e,t){const n=(t-1-e.tb)*U;if(n<0)return[];const o=[];for(let r=0;r<Rl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<ZU(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function C4(e){return e.manges.every(Boolean)}function EL(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*U/Rl.minceEn));return e.larg*(1+(Rl.mince-1)*n)}const SL=Math.PI*2;function yv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function ji(e){return Math.abs(yv(e))}function sc(e){if(yv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function bv(e){return Math.max(_e.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function xv(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function tN(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),x=a(m,g);if(y>=0&&u.push(d,h),y>=0!=x>=0){const M=y/(y-x);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function PL(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function vv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*SL;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function T1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function nN(e){return n$(_e.pas)*e}function TL(e,t){return{parts:Math.max(_e.partsMin.rond,Math.round(SL*e/t)),anneaux:Math.max(_e.anneauxMin,Math.round(e/t))}}function oN(e,t,n,o){const{parts:r}=TL(n,o);return vv(e,t,n,Math.max(bv(n),3*r))}function DL(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*_e.bougeX*a:0,m=h%s?(i()-.5)*_e.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function BL(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function rN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const sN=1e-6;function iN(e,t){const n=t.length/2,o=yv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<sN)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,x=r[2*y],M=r[2*y+1],b=f(m,g),A=f(x,M);if(b>=0&&h.push(m,g),b>=0!=A>=0){const w=b/(b-A);h.push(m+(x-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const aN=1e-6,cN=64;function oy(e,t,n,o){const[r,s,i,a]=PL(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of DL(r,s,i,a,c,u,o)){const h=iN(d,e);h.length&&ji(h)>aN&&f.push(h)}if(f.length>=n||c*u>=cN)return f;c++,u++}}function lN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function k4(e,t,n,o){if(rN(e))return oy(e,t,n,o);const[r,s]=xv(e),i=Math.max(n,Math.round(lN(e)/t)),a=Math.max(_e.anneauxMin,Math.round(Math.sqrt(ji(e)/Math.PI)/t));return BL(r,s,e,i,a,o)}function L4(e,t,n,o,r){const{parts:s,anneaux:i}=TL(n,o);return BL(e,t,oN(e,t,n,o),s,i,r)}function dm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function uN(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||dm(e)&&!e.ar}function fN(e){return dm(e)&&!!e.ar||e.t==="heart"}const Mv=2;function D1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function fd(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function dd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function dN(e,t,n,o){return hN(e,t,nN(n),o).map(sc)}function hN(e,t,n,o){const r=e.y??0,s=_e.partsMin;if(e.t==="dot"&&!e.ar)return L4(e.x,r,(e.s??0)*.5,n,o);if(dm(e)&&!e.ar)return k4(RL(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Cs(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...DL(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??be,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...oy(f,n,s.forme,o),...oy(d,n,s.forme,o)]}case"bomb":return L4(e.x,r,fd(e),n,o);case"bombsq":{const i=dd(e),a=T1(e.x-i,r-i,2*i,2*i,3,_e.pointsCoin);return k4(a,n,s.carre,o)}default:return[]}}function RL(e){return sc(FL(e))}function FL(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return vv(e.x,t,n*.5,bv(n*.5));case"square":return T1(e.x-n/2,t-n/2,n,n,4,_e.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return T1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,_e.pointsCoin)}default:return[]}}function pN(e,t){const n=e.y??0;if(dm(e))return[FL(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Cs(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=$L(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??be;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=fd(e);return[vv(e.x,n,o,bv(o))]}case"bombsq":{const o=dd(e);return[T1(e.x-o,n-o,2*o,2*o,3,_e.pointsCoin)]}default:return[]}}function $L(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const E4=24,mN=22,ry=[12,21],IL=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${ry.join(" ")}${IL.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function qL(e,t,n,o){const r=o/E4,s=a=>t+(a[0]-E4/2)*r,i=a=>n+(a[1]-mN/2)*r;e.moveTo(s(ry),i(ry));for(const[a,c,u]of IL)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const wv=1.2;function rf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function hd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(W.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function _L(e,t,n,o,r,s,i=Up.lavis,a=pi.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,rf(r,i.centre)),f.addColorStop(.75,rf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),qL(e,t,n,o),e.fill(),e.globalAlpha=u*s*pi.opacite,e.strokeStyle=hd(r,pi.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const gN=(e,t,n)=>e+(t-e)*n,yN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Eo(e,t,n,o,r,s,i){const a=Do.duree/U*(.7+.6*r())*(o.sorte==="obstacle"?Do.obstacle:1),c=(r()-.5)*2*Do.ecart,u=Do.loin*s*(.4+.6*r()),f=(r()-.5)*2*Do.tourne,d=n*U/Do.grandit,h=i===void 0?1:Do.grain*gN(Do.petit,1,yN(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function OL(e){return!1}function UL(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**Do.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function bN(e,t){return 0}function S4(e,t){return 0}function oo(e){return e/ne.ecranRef}const ri=_e.obstacles;function yi(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function pu(e,t){if(e.t==="couloir")return Cs(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??be;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function NL(e,t,n){return pu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function xN(e,t){let n=1/0;for(const[o,r,s,i]of pu(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function P4(e,t,n){let o=n?1/0:-1/0;for(const r of pu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function vN(e,t,n){return pu(e,n).every(o=>o[2]<=t)}function Ps(){const e=Dl(Ve,!1),t=j.origine,n=j.largeur||l.width,o=j.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Ix(n,o,{x:e.x+t.x,y:e.y+t.y})}}function pd(e,t,n){return Qa(e,t+e.ox,n+e.oy)}function Qa(e,t,n){return A$(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const sy=3;let Wd=null;function MN(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Wd&&Wd.cle===o)return Wd.t;const r=Math.max(1,Math.ceil(n/sy)),s=[];for(let a=0;a<=r;a++)s.push(pd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(_e.bordNoir*s.length)-1)];return Wd={cle:o,t:i},i}function T4(){return l.gcPhase!=="montee"||l.gcT<Ve?!1:l.gcT>=MN(Ps())}function wN(e,t,n){const o=[];for(const[r,s,i,a]of pu(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/sy)),p=Math.max(1,Math.ceil((d-u)/sy));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function AN(e,t){let n=1/0;for(const[r,s,i,a]of pu(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=Ne.proche*h$(n-qx(t.H),t.dmax);return y$(o)}function CN(e,t,n=l.gcT,o=!1,r=0){const s=AN(e,t);if(s>n+r)return s;const i=wN(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=pd(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function Qc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:yi(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??yi(e):yi(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function QL(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),te()?Qc(e,"palit",o,o,n):uN(e)?Qc(e,"fendu",o,-1,n):fN(e)&&!(e.t==="heart"&&e.rare)?Qc(e,"entier",o,-1,n):Qc(e,"palit",o,o,n)}function jL(e){if((e.t==="bomb"||e.t==="bombsq")&&D1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function kN(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||jL(o),!o.gc)){if(!NL(o,e,t)){o.dead=!0;continue}o.gc=QL(o,n,!1)}}function LN(e,t,n){jL(e),t.x0=e.x,t.y0=yi(e);for(const o of dN(e,l.height,oo(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function GL(){return 1-(1-Ss())*hs()}function iy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function EN(e){return e.t==="gate"?(e.flash??0)>0?Ba:Ke:W}function ay(e,t){const n=Dl(l.gcT,!1);return n.r>ri.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-ri.margeSphere}function zL(e,t,n,o,r,s,i=0){const a=l.height,c=VL(t,-o,-r),u=i?c:tN(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=xv(u),h=GL();return l.gcPremier.pieces.push({sorte:"eclat",p:Eo(f+j.origine.x,d+j.origine.y,n,{sorte:"obstacle"},s,oo(a),ji(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:Oe.elan*o,encre:iy(EN(e),h),terne:iy(Ke,h),trait:i}),!0}function SN(e,t,n,o,r){const s=GL(),i=iy(au,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:Eo(n+j.origine.x,o+j.origine.y,t,{sorte:"obstacle"},r,oo(l.height)),rang:-1,larg:(e.s??0)*wv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:pi.large})}function PN(e){const[t,n,o,r]=PL(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function VL(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function TN(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=Ps();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Qc(c,"palit",t,t);else if(NL(c,n,o)&&vN(c,n,o))c.gc=QL(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-yi(c);if(u.px=c.x,u.py=yi(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!Pr(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=CN(c,a,t,!m,m?_e.fleches/U:0);m?g-t<=_e.fleches/U&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(_e.fleches/U)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=P4(c,o,u.sorte==="entier"),p=s&&(xN(c,o)<ri.pres||f>0&&h<ri.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*U>=Oe.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*U>=ri.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&LN(c,u,e);const m=c.x-u.x0,g=yi(c)-u.y0;let y=0;const x=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const A=VL(M.poly,m,g),[w,L]=xv(A);if(M.tb===1/0&&t>=u.tb&&(x||pd(a,w,L)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(ay(w,L))M.avale=t;else{const E=zL(c,A,t,f,d,e);M.cache=E?t+Oe.relais:t}}!(M.avale>=0&&(t-M.avale)*U>=ri.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!DN(c,u,t,f,d,e)&&f>0&&P4(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||Pr(c))&&(c.flash=(c.flash??0)-1)}function DN(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*wv/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(ay(e.x,i)?t.avale=n:(SN(e,n,e.x-o,i-r,s),t.cache=n+Oe.relais),!0)}const a=RL(e);return PN(a)?(ay(e.x,i)?t.avale=n:(zL(e,a,n,o,r,s,e.ar?Mv:0),t.cache=n+Oe.relais),!0):!1}function BN(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=Qc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function RN(){for(const e of l.obs)e.gc&&(Pr(e)?e.dead=!0:delete e.gc)}function FN(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function Av(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*U/ri.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*U/Oe.palit)):1}function $N(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*U/ri.avale))}function JL(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(_e.fleches/U,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const sf=(e,t,n)=>Math.max(t,Math.min(n,e)),jc=(e,t,n)=>e+(t-e)*n,Cv=e=>{const t=sf(e,0,1);return t*t*(3-2*t)},IN=Math.PI*2,Lh=6,Ma=.001,af=.999,qN=Ve,ul=vt(ec),WL=vt($r)+st.reforme/U,_N=Math.ceil($r+st.reforme/U);function cy(e,t=!1){return 0}function ON(e){const t=vt(e);return t<ul?t>=Mr()?1:0:(1-sf((t-ul)/(WL-ul),0,1))**2}function D4(e,t=!1){return t?0:e>=ec?1:0}function HL(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const YL=(()=>{const{x0:e,x1:t,y0:n,y1:o}=st.boite,r=st.pas,{queue:s,bec:i}=st.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=sf((d-s)/(i-s),0,1),m=sf(st.hasard*$e(Lh,u,f,0)+(1-st.hasard)*p,.001,.999),g=HL(qN,ec,x=>ON(x)>=m),y=ul+(1-Math.sqrt(m))*(WL-ul);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=gs,tr:y,an:IN*$e(Lh,u,f,1),loin:st.loin+st.plusLoin*$e(Lh,u,f,2)})}return a})();(()=>{const e=new Map;for(const t of YL){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function UN(e){return[]}const XL=[0,1].map(e=>{const t=st.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:st.oeilDe+st.oeilEn*$e(Lh,100+e,o,r)});return n});function kv(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const si=2/st.oeil;function NN(e,t=0){const n=(m,g)=>m+(g-m)*e,o=gs,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let x=1;x<=8;x++){const M=x/8,b=1-M;a.push([b*b*m[0]+2*b*M*g[0]+M*M*y[0],b*b*m[1]+2*b*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function QN(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function jN(e,t=!1){return[]}function Lv(e){const t=er(e).effondrement;return Cv((t-_e.zephyr.rouleDe-st.detacheApres)/st.detacheEn)}function GN(e){const t=st.rentre/U;return Cv((vt(e)-(ul-t))/t)}const ly=HL(ks,ec,e=>Lv(e)>0);function zN(e,t){const n=ec-ly+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=fv(ly+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function VN(e,t){const n=sf(t-ly,0,e.long.length-1);return e.long[Math.floor(n)]}function JN(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:jc(e.xs[r],e.xs[s],i),y:jc(e.ys[r],e.ys[s],i)}}const hm=e=>3.5*(1+.75*e);function WN(e,t,n,o){const r=Lv(e),s=GN(e);if(r<=.01||s>=af)return null;const i=VN(o,e),a=gs*t.echelle,c=hm(t.peur)*t.echelle,u=st.chevauche,f=1-Cv(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=JN(o,m),[y,x]=n[h];return{x:jc(jc(g.x,y,f),t.x,s),y:jc(jc(g.y,x,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function B4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const KL=2*Te.aller+Te.tenue,HN=Math.max(KL,Te.retard+1);function YN(e){return e<0||e>=KL?0:e<Te.aller?B4(e/Te.aller):e<Te.aller+Te.tenue?1:1-B4((e-Te.aller-Te.tenue)/Te.aller)}function XN(e){const t=Math.hypot(1,Te.haut);return[e*Te.portee/t,-.35*Te.portee/t]}function B1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=YN(s),[a,c]=XN(r);return[e+(a-e)*i,t+(c-t)*i]}function ZL(e){return e<0?Ei:iu}const KN=9;function ZN(e){l.smoke.push({x:l.birdX+e*KN,y:l.birdY-2,vx:e*Te.elan,vy:-1.6*Te.monte,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,pouvoir:e})}function R4(e,t){return e<0?-1:(e===Te.retard&&ZN(t),e+1>=HN?-1:e+1)}function eQ(){if(l.apercu)return;const e=zx()||M1(l.pretBleu,l.slowGauge,l.slowActive),t=Vx()||M1(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:R4(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:R4(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function Ev(){return l.gcPhase==="montee"&&l.gcT>=Ve}const cf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),uy=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function eE(){return 1-(1-Ss())*hs()}function tE(e,t,n,o,r,s,i,a){const c=o/2,u=sc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Eo(t+j.origine.x,n+j.origine.y,r,{sorte:"vol"},a,oo(l.height),ji(u)),poly:u,v:0,encre:s,terne:i})}function F4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const $4=new Map;function nE(e){const t=$4.get(e);if(t)return t;const n=hh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;F4(c,u,e,n*.75)&&r.push({x:c,y:u,encre:F4(c,u,e)})}const s={pas:n,c:r};return $4.set(e,s),s}function tQ(e,t,n=l.gcT,o=Ps(),r=Math.random){const{pas:s,c:i}=nE(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=te(),f=cf(Li),d=uy(cf(Ke),eE());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;pd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&tE(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function oE(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Oe.relais}function nQ(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!oE(e,n,t))return!1;return!0}function oQ(e){return e.porte?cf(Ba):e.pouvoir!==void 0?cf(ZL(e.pouvoir)):Ex(e.glycine??0)}function rQ(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%hh.fil!==0)return;const s=t.fil!==void 0?Uv(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=oQ(t),a=t.pouvoir!==void 0||!!t.porte;tE(e,t.x,t.y,Math.max(hh.grainMin,Math.min(hh.grainMax,s)),n,a?i:uy(i,o),uy(cf(Ke),o),r)}let Ru=new Uint8Array(64);function sQ(e,t=l.gcT,n=Ps(),o=Math.random){const r=l.smoke;if(!r.length)return;Ru.length<r.length&&(Ru=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=pd(n,d.x,d.y)<=t?1:0;Ru[f]=h,s+=h}if(!s)return;const i=te(),a=eE(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Ru[f]===1;if(h&&!i&&rQ(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>Ru[d]!==1)}const iQ=h0.bouchee/U;function aQ(e=Math.random){l.gcPremier=Mx(),l.gcPremier.heuresEclats=nR(e),l.gcPremier.bandeau=oR(rk(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,Cx,e),cQ(l.gcPremier)}function cQ(e){const t=Ps(),n=Ts(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Qa(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>c1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Zf(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(fm(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Kf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,Qa(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>c1?1/0:u}}function rE(){l.gcPremier=Mx()}function lQ(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?uQ(t,n,e):l.gcPhase==="effondrement"&&CQ(t,n,e),l.gcPhase==="montee"&&EQ(t),bQ(t,n),Ev()&&sQ(t,n),LQ(t,n),xQ(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of eN(s,n))gQ(t,s,a,i,n,e)}t.fils.some(C4)&&(t.fils=t.fils.filter(s=>!C4(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+iQ>=n&&(o[r++]=i)}o.length=r}function uQ(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=pQ(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Fl(e,s)||fy(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Fl(e,s)&&Zf(s)&&fy(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&I4(e,t,n,"tawFerveur")}else I4(e,t,n,"tawPauseBtn")}fQ(e,t,n),dQ(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&iE(e,t,o);for(const o of e.heuresEclats)o===t&&yQ(e,t,n)}function fQ(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=Zf(i),f=u?fm(u.n,u.i)?.boite:null,d=Ts();c=f&&f.width>0?Qa(Ps(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Fl(e,i)&&fy(e,t,n,i)}}}function dQ(e,t,n){if(e.heuresCoeurs.size)for(const o of B8(Math.max(0,l.lives),Sv(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Kf(o)?.getBoundingClientRect(),i=Ts();r=s&&s.width>0?Qa(Ps(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&sE(e,t,n,o)}}function I4(e,t,n,o){const r={sorte:"case",id:o};if(!Fl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of cE(r,Ts())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Eo(i,a,t,{sorte:"bandeau"},n,oo(l.height))})}}}function Ts(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function hQ(){return fu(l.gcT,!1)}function Sv(e){const t=new Set($I());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function pQ(e,t,n){const o=B8(Math.max(0,l.lives),Sv(e));return o.length?(sE(e,t,n,o[0]),!0):!1}function sE(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Kf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Ts();e.pieces.push({sorte:"coeur",p:Eo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,oo(l.height)),rang:o,larg:s.width,couleur:lE(getComputedStyle(r).color)??au})}function fy(e,t,n,o){const r=Zf(o);e.aCacher.push({piece:o,des:t});const s=r?fm(r.n,r.i):null;if(!s)return;const i=Ts(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Eo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,oo(l.height)),ch:s.ch,police:gv(s.st),couleur:lf(Di(s.st.color)??Kn(W)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function iE(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<Oe.fil.vide)return;const f=Ts(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(KU(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,hQ(),oo(j.hauteur),n==="bleue"?Ei:iu,j.largeur>0?mQ(Ps()):void 0))}const mQ=e=>(t,n)=>Math.min(c1,Qa(e,t,n));function gQ(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=EL(t,r)*Oe.fil.effrite.grain/2,x=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Eo(a,c,r,{sorte:"cadre"},s,t.s,ji(x)),poly:sc(x),v:0,encre:Di(t.couleur)??Kn(t.couleur),terne:Kn(Ke)})}function q4(e,t){return Pr(e)||!!e.gc&&t>=e.gc.tb}function yQ(e,t,n){const o=Oe.eclats,r=be/o.mur,s=o.bout*r,i=oo(l.height),a=[],c=b=>b>o.marge&&b<l.width-o.marge;for(const b of l.obs)if(!(b.t!=="couloir"||b.dead||ps(b)||q4(b,t)))for(const A of Cs(b,l.height)){const[w,L,E,k]=A.rect;(c(w)||c(E))&&k-L>=2*s&&a.push({sorte:"pan",o:b,r:A.rect})}for(const b of l.obs)b.t!=="bomb"&&b.t!=="bombsq"||b.dead||ps(b)||b.bouncy||b.libre||q4(b,t)||!c(b.x)||a.push({sorte:"bombe",o:b});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[b,A,w,L]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(b)&&(E||!c(w))?b:w)-m,h=A+s+n()*Math.max(1,L-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*Ll(f.x)-(f.vx0??0))*l.slowMul;const b=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=fd(f);d=f.x+Math.cos(A)*w-m,h=b+Math.sin(A)*w}else{const A=dd(f),w=Math.floor(n()*4),L=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:L),h=b+(w===2?-A:w===3?A:L)}p=(o.taille+o.tailleEnPlus*n())*i}const g=sc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,x=(g[1]+g[3]+g[5])/3,M=Ss();e.pieces.push({sorte:"eclat",p:Eo(y+j.origine.x,x+j.origine.y,t,{sorte:"bordDeMur"},n,i,ji(g)),poly:g.map((b,A)=>b-(A%2?x:y)),v:Oe.elan*m,encre:fl(Kn(W),M),terne:fl(Kn(Ke),M)})}function bQ(e,t){const n=UN();if(Ev()&&st.actif,!n.length||te())return;const o=l.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=l.birdX,s=l.birdY,i=1,a=0;if(o!=="montee"){const k=fv(t,{x:l.birdX,y:l.birdY},iv(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=mu(),u=1-a,f=Math.cos(c.rot*u),d=Math.sin(c.rot*u),h=(1+(c.sx-1)*u)*i,p=(1+(c.sy-1)*u)*i,m=NN(a,c.queue),g=hs(),y=1-(1-Ss())*g,x=fl(Kn(W),y),M=fl(Kn(Ke),y),b=Di(kl(Tr(),g))??Kn(W),A=lf(fl(b,y)),w=oo(l.height),L=(k,T)=>{const P=k*h,S=T*p;return[r+P*f-S*d,s+P*d+S*f]},E=k=>{if(!QN(k.x,k.y,m))return;const[T,P]=L(k.x,k.y),S=T+j.origine.x,R=P+j.origine.y,B=k.s*i/2,F=sc([-B,-B,B,-B,B,B,-B,B]);let I=0;const $=()=>$e(6,k.i,50,I++);e.pieces.push({sorte:"miette",p:Eo(S,R,t,{sorte:"zephyr"},$,w,ji(F)),poly:F,encre:x,terne:M,lisere:A})};for(const k of n)e.noirZephyr.has(k.i)||E(k)}function xQ(e,t,n){const o=aE(t);if(!(!o||te()))for(const r of o.segs)r.vole&&r.tb===t&&MQ(e,t,n,r,o)}function aE(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<sl-1)return null;const n=l.gcCadre,o=j.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=vQ(n,e)}function vQ(e,t){const n=j.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:O$),c=e?.encre??(s&&Di(s.borderTopColor))??Kn(W),u=fl(Kn(Ke),Ss()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Ts(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=U$(m,Math.max(0,p-a/2),Oe.cadre.pas),y=Ps();d=Q$(g,(x,M)=>Qa(y,x,M),sl,jC),e&&(d=j$(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function MQ(e,t,n,o,r){const s=sc(G$(o,r.largeur));e.pieces.push({sorte:"eclat",p:Eo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,oo(l.height),ji(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function wQ(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Fl(e,t){return FI(t)||e.aCacher.some(n=>wQ(n.piece,t))}function _4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function O4(e,t,n){const o=fm(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:gv(o.st),couleur:lf(Di(o.st.color)??Kn(W)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function cE(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Zf(e),o=n?O4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Kf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",..._4(o,t),rang:e.rang,larg:o.width,couleur:lE(getComputedStyle(n).color)??au}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=O4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",..._4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:lf(Di(r.borderTopColor)??Kn(W)),barres:lf(Di(r.color)??Kn(W))}]}default:return[]}}function AQ(e=Math.random){em();const t=l.gcPremier,n=Ts(),o=[],r=d=>{if(Fl(t,d))return;const h=cE(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=rk();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=_e.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:ks+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*ne.effondrement/U),fait:!1}))}function CQ(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||iE(e,t,r.cote);continue}if(!Fl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Eo(i,a,t,{sorte:"bandeau"},n,oo(l.height))})}}}}function kQ(){for(const e of l.gcPremier.restes)e.fait=!0}function LQ(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Oe.relais?!0:(Gg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function EQ(e){const t=Math.max(0,l.lives);for(const n of Sv(e))n>=t&&SQ(e,n,!1)}function SQ(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):II(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Di(e){return ML(e)}function lE(e){const t=Di(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Kn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function fl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function lf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const uE=["montee","effondrement","entree","tube","choix","retour"],wa=e=>uE.indexOf(e),PQ=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function TQ(){if(!Qi()){if(l.gcOuverture>=0){++l.gcOuverture>=sL&&BQ();return}!l.gcGarde&&l1(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&tc()),l.flightFrames>=l.gcA&&!wx(l)&&DQ()}}function DQ(){Qi()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&tc())}function BQ(){Qi()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcPhase="montee",l.gcT=0,l.gcEssais=aL(Math.floor(Zh("tube")()*2**32)),l.gcTube=pm(),l.gcTube.avance=pE(ks),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,aQ(),tc())}function pm(){const e=l.gcEssais??(l.gcEssais=aL(Math.floor(Zh("tube")()*4294967296)));let n=h4(e,o=>F3(o,m1.actif,Er.duree));if(uf()==="retenir"){const o=n.chemin;n=h4({graine:(e.graine^1540483477)>>>0},r=>F3(r,m1.actif,Er.duree,o))}return lL(uf())||T8(n),n}function uf(){return l.gcQuestion?.mode??null}function fE(e,t=!0){const n=l.gcTube,o=l.gcQuestion;if(l.gcPhase!=="tube"||!n||!o||o.mode)return;const r=mU(o,e,l.gcT);if(l.gcQuestion=r,!!r.mode)if(t&&pD(r.mode),n.attend=!1,r.mode==="retenir"){const s=pm();QB(n,s),s.attend=!1,l.gcTube=s}else lL(r.mode)||T8(n)}const RQ={effondrement:ks,entree:qC,tube:$r};function FQ(e){l.gcPhase=e;const t=RQ[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{kN(),AQ(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&Zp(),l.relic&&l.relic.trem===void 0&&tc(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,Dx(.4));break}case"entree":BN(),kQ();for(const n of PQ)Gg({sorte:"case",id:n});Gg({sorte:"nom"});break;case"tube":{rE(),FN();const n=l.gcTube??(l.gcTube=pm());if(vx(n,0),n.peur=_e.zephyr.peurTube,l.gcQuestion=null,!te()){const o={x:l.birdX,y:l.birdY};VB(n,dL(o,iv(!1)).we)}break}case"choix":l.gcTube&&l.gcEssais&&uv(uf())&&(l.gcChoix=kU(cU(l.gcTube,l.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,zp(),Qx(),D("tawStick")?.classList.add("on");break}}function dE(e){D("taw")?.classList.toggle("cadre-casse",e)}function hE(){return D("taw")?.querySelector(".g-cadre")??null}let Gc=-1;function $Q(e){const t=hE();if(e>=1){Gc>=0&&t?.style.removeProperty("border-color"),Gc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Gc&&(Gc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function dy(){const e=te();l.gcPhase==="retour"&&$Q(HC(Ls(),e)),dE(pI(l,e))}function IQ(){dE(!1),Gc>=0&&hE()?.style.removeProperty("border-color"),Gc=-1}function zc(e){for(;wa(l.gcPhase)<wa(e);)FQ(uE[wa(l.gcPhase)+1])}function qQ(){const e=l.gcChoix;return!e||e.verdict<0?!1:e.verdict*U>=le.encre+ys/1e3}function U4(e){const t=l.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=l.gcT,t.apresUnFaux=e,l.gcChoix=null,l.gcPhase="tube",l.gcTube=pm(),D("tawStick")?.classList.add("on"))}function _Q(){mm();const e=n8*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const OQ=ks;function pE(e){return(vt(e)+1-vt($r))*q.vitesse*U}function UQ(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>OQ||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function NQ(){const e=l.gcChoix;if(uv(uf())&&(!e||!hu(e)))return;const t=le.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function QQ(e){if(!Qi())return;l.gcT++,UQ(),wa(l.gcPhase)<wa("tube")&&(zc(I$(l.gcT).phase),lQ(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(vx(l.gcTube,pE(l.gcT)),l.gcTube.peur=Y0(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")&&(t.chute>=0&&t.chute+1>=q.chute?U4(!1):(tR(t,e),t.sortie>=0&&zc("choix"),!uv(uf())&&t.sortie*U>=yB&&zc("retour"),l.gcChoix&&IU(l.gcChoix),qQ()&&(hu(l.gcChoix)?zc("retour"):U4(!0)))),l.gcPhase==="retour"){const n=Ug();if(++l.gcRetour,!n&&Ug()&&NQ(),l.gcRetour>=Y$){_Q();return}}dy()}function Lie(e){if(!(!Qi()||wa(l.gcPhase)>=wa(e))){if(e==="choix"){zc("tube"),dy(),fE("deux",!1),ZB(l.gcTube);return}zc(e),aE(),dy()}}function mm(){RN(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcEssais=null,l.gcQuestion=null,l.gcDefile=[],l.gcCadre=null,rE(),Qx(),ik(null),D("tawStick")?.style.removeProperty("opacity"),IQ();for(const e of hy)e()}const hy=[];function md(e){hy.includes(e)||hy.push(e)}const py=Math.PI*2,Eh=()=>(j.hauteur||ne.ecranRef)/ne.ecranRef;function mE(e){const t=fu(0,e);return{x:t.x,y:t.y}}function jQ(e,t){const n=j.largeur,o=j.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function Pv(e){if(e)return null;const t=nU(l);if(t<0||!j.largeur||!j.hauteur)return null;const n=mE(e),o=jQ(n.x,n.y),r=rU(t,o,Eh());return r?{o:r,x:n.x,y:n.y,anneaux:sU(r,o)}:null}function C2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const N4=new WeakMap;function GQ(e){let t=N4.get(e);return t||(t=document.createElement("canvas"),N4.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function gE(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,py),o>0&&e.arc(t,n,o,0,py,!0)}function Q4(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,x=r+(n-r)*h,M=s+(o-s)*h;e.save(),gE(e,r,s,a,u),e.clip();for(const[b,A,w,L]of c){const E=Math.max(b,g),k=Math.max(A,y),T=Math.min(w,x),P=Math.min(L,M);if(T-E<.5||P-k<.5)continue;const S=r+(E-r)/h,R=s+(k-s)/h;e.drawImage(t,S*p,R*m,(T-E)/h*p,(P-k)/h*m,E,k,T-E,P-k),lm(e.canvas,(T-E)*p,(P-k)*m)}e.restore()}function yE(e,t,n,o,r,s,i){if(!s.length)return;const a=Zk(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];Q4(e,a,t,n,o,r,g,0,C2(o,r,g.a,g.b,t,n))}e.restore();return}const c=GQ(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=C2(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,x]of d)c.clearRect(m,g,y-m,x-g);c.globalCompositeOperation="lighter";for(const m of s)Q4(c,a,t,n,o,r,m,m.a,C2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",gE(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,x]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(x-g)*p,m,g,y-m,x-g),lm(e.canvas,(y-m)*h,(x-g)*p);e.restore()}function zQ(e,t,n,o){const r=wt.point,s=aU(l,Eh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,py);const i=Math.min(1,s.coeur/(r.coeur*Eh()));e.lineWidth=2*r.contour*Eh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function VQ(e,t,n,o=te()){if(l.gcOuverture<0)return;const r=Pv(o);r&&yE(e,t,n,r.x,r.y,r.anneaux,!1)}function JQ(e,t,n){if(l.gcOuverture<0)return;const o=Pv(te());if(!o)return;const r=j.origine;yE(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const WQ="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",x0=new Map;function j4(){for(const e of x0.keys())e.style.removeProperty("translate");x0.clear()}function HQ(){const e=l.gcOuverture>=0?Pv(te()):null,t=e?D("lavisFond"):null;if(!e||!t){x0.size&&j4();return}const n=t.getBoundingClientRect();for(const o of eo(WQ)){let r=x0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},x0.set(o,r),md(j4)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?kh(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function YQ(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=te(),n=mE(t);zQ(e,n.x-j.origine.x,n.y-j.origine.y,t)}const XQ=60,KQ=5e3;let Tv="",my=null,Bc=null,mr=null,tt=null,Dv=null,ff=null,Bv="",$l=-1/0,gy=-1/0,Aa=null,df=!1,G4=0,z4=0,V4=!1;const yo=[],Vc=[];function yy(){tt&&(tt.width=0),tt=null,Dv=null,ff=null,Bv="",mr=null,Bc=null,Tv="",my=null,$l=-1/0,gy=-1/0,Aa=null,yo.length=0,Vc.length=0}const ZQ=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function ej(){return ZQ()&&l.gcT>=Ve-XQ?!0:(Tv&&yy(),!1)}const tj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function bE(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function J4(e,t,n){tt||(tt=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);tt.width=Math.max(1,Math.ceil(e*o)),tt.height=Math.max(1,Math.ceil(t*o));const r=tt.getContext("2d");if(!r){tt=null;return}r.setTransform(o,0,0,o,0,0),Dv=n.peindre(r),ff=n.teinte,Bv=bE(ff(e/2,t/2)),mr&&T$(mr,n.astres),$l=Ve-1,yo.length=0,Vc.length=0}const en=new Float32Array(8),nj={};function oj(e,t){const n=mr,{i0:o,i1:r}=L$(n,$l,e);if($l=e,r<=o||!tt)return;const s=tt.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=oo(t);for(let a=o;a<r;a++){const c=n.ordre[a];$C(n,c,en),s.moveTo(en[0],en[1]);for(let y=2;y<8;y+=2)s.lineTo(en[y],en[y+1]);if(s.closePath(),!n.envol[c])continue;k$(n,c,en);const u=(en[0]+en[2]+en[4]+en[6])/4,f=(en[1]+en[3]+en[5]+en[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=en[y]-u,h[y+1]=en[y+1]-f;for(let y=0;y<8;y+=2){const x=(y+2)%8;p+=h[y]*h[x+1]-h[x]*h[y+1]}const m=Eo(u,f,d,{sorte:"ciel"},Vo(E$(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||yo.push({p:m,poly:h,couleur:bE(ff?ff(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function rj(e){let t=0;for(const r of yo)r.fin>e?yo[t++]=r:Vc.push(r.p);yo.length=t;const n=h0.bouchee/U;let o=0;for(const r of Vc)r.tb+r.T>e-n&&(Vc[o++]=r);Vc.length=o}function sj(e,t,n,o){V4||(md(yy),V4=!0);const r=l.gcT;if((my!==l.gcDefile||e!==G4||t!==z4)&&(yy(),my=l.gcDefile,G4=e,z4=t,Tv=`${e}x${t}`),!mr){if(Bc||(Bc=C$(e,t,fu(Ve),nj,MC(Ne.envol*Ne.densite),KQ)),r>=Ve){for(let i=Bc.next();;i=Bc.next())if(i.done){mr=i.value;break}}else if(r!==gy){gy=r;const i=Bc.next();i.done&&(mr=i.value)}}return Aa=r,df=o,r<Ve||!mr?{pouls:0,peint:!1}:r>Mr()&&!yo.length?(tt&&(tt.width=0),tt=null,{pouls:S4(),peint:!0}):((!tt&&r<=Mr()||tt&&r<$l)&&J4(e,t,n()),!o&&tt&&r>$l&&oj(Math.min(r,Mr()),t),rj(r),{pouls:S4(),peint:!0})}const ij=[...us.echos,[0,Do.opacite]],aj={x:0,y:0,e:0,rot:0,u:0,vers:0},yc=new Map;function cj(e,t,n,o,r){const s=o.e*(1+us.etire*o.u*o.u)*n,i=o.e*(1-us.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,x=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(x,M):e.moveTo(x,M)}e.closePath()}function W4(e,t,n,o){const r=Aa;let s=0;for(const i of t){if(o&&(r-i.p.tb<us.echoDes*i.p.T||!OL(i.p)))continue;const a=UL(i.p,r-o*i.p.T,n.x,n.y,aj);a&&(s||e.beginPath(),cj(e,i.poly,1,a,0),s++)}return s>0}function H4(){return!df&&tt?tt:null}function lj(e,t,n,o){const r=Aa??l.gcT;if(PO(e,t,n),tt){const s=e.globalAlpha;df&&(e.globalAlpha=s*(1-tj((r-Ve)/(Mr()-Ve)))),e.drawImage(tt,0,0,tt.width,tt.height,0,0,t,n),e.globalAlpha=s}return o&&!df&&yo.length&&uj(e,o),Dv}function uj(e,t){for(const s of yc.values())s.length=0;for(const s of yo){let i=yc.get(s.couleur);i||(i=[],yc.set(s.couleur,i)),i.push(s)}for(const[s,i]of yc)i.length||yc.delete(s);const n=Bv||yo[yo.length>>1].couleur,o=e.globalAlpha,r=o$();for(const[s,i]of ij)if(!(s&&!r)){if(e.globalAlpha=o*i,s){W4(e,yo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of yc)W4(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function fj(){return!mr||Aa===null?null:df?Aa>=Mr():P$(mr,Aa)}const dj={x:0,y:0,e:0,rot:0,u:0,vers:0},hf=[...us.echos,[0,Do.opacite]],Y4=new WeakMap;function hj(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(h0.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=bN(s.p))}return Math.min(h0.poulsMax,e+o*h0.pouls)}function pj(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)wj(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*U/Oe.palit;i<=0||(e.globalAlpha=i,k2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){gj();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Yt((r-s.p.tb)*U/Oe.efface);if(i<=0)continue;e.globalAlpha=i,k2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}OL(s.p);for(let i=0;i<hf.length;i++){const[a,c]=hf[i];if(a)continue;const u=UL(s.p,r-a*s.p.T,t.x,t.y,dj);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){yj(i,a>0,s,u,f);continue}e.globalAlpha=c,k2(e,s,u,f)}}bj(e)}e.restore()}function mj(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<sl||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Yt((o-sl)/(jC-sl)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Rv=hf.map(()=>[new Map,new Map,new Map]),xE=new WeakMap;function gj(){for(const e of Rv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function yj(e,t,n,o,r){const s=vj(n),i=Mj(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=Rv[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&xE.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+us.etire*o.u*o.u),d=o.e*(1-us.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let x=0;x<y.length;x+=2){const M=(y[x]*h-y[x+1]*p)*f,b=(y[x]*p+y[x+1]*h)*d;u.pts.push(M*m-b*g+o.x+r,M*g+b*m+o.y)}}function bj(e){for(let t=0;t<hf.length;t++){const n=hf[t][1],o=Rv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=Mv,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?xE.get(s):void 0;u&&(e.globalAlpha=n*st.lisereA,e.lineWidth=st.lisere,e.strokeStyle=u,e.stroke())}}}}function k2(e,t,n,o){const r=n.e*(1+us.etire*n.u*n.u),s=n.e*(1-us.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=Y4.get(t);i===void 0&&(i=CL(e.measureText(t.ch),t.corps,-t.h/2,t.h),Y4.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":_L(e,0,0,t.larg,t.couleur,1,Up.cueilli,t.bord??Oe.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const L2=8,X4=new WeakMap,Hd=new Map,xj=512;function vj(e){let t=X4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},X4.set(e,t)),t}function Mj(e,t,n){const o=Math.max(0,Math.min(L2-1,Math.floor(n*L2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Hd.get(s),r===void 0){const i=o/(L2-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Hd.size>=xj&&Hd.clear(),Hd.set(s,r)}t.crans[o]=r}return r}function wj(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*U/Oe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=EL(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Mt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],me=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Et=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Jo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Bi(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const dl=1-jt.part,K4=Math.min(jt.passage,jt.part/2),R1={midi:dl/2,crepuscule:dl,minuit:dl+jt.part/2},Yd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:R1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:R1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Mt(e.haut),bas:Mt(e.bas),encre:Mt(e.encre),soleil:Mt(e.soleil)}));function vE(e){let t=0;for(;t<Yd.length-2&&e>Yd[t+1].h;)t++;const n=Yd[t],o=Yd[t+1],r=Jo((e-n.h)/(o.h-n.h));return{haut:me(n.haut,o.haut,r),bas:me(n.bas,o.bas,r),encre:me(n.encre,o.encre,r),soleil:me(n.soleil,o.soleil,r)}}function gd(e){return e<=dl?0:Math.min(Jo((e-dl)/K4),Jo((1-e)/K4))}const ME=Mt("#EEF1F5"),wE=Mt("#1E2947"),Aj=me(ME,wE,jt.haut),Cj=me(ME,wE,jt.horizon),AE=Mt("#141A33");function Il(e,t,n,o=0){const r=Ej(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:by(r.haut,kj,Dt.fonceHaut*o,Dt.encreCiel),bas:by(r.bas,Lj,Dt.fonceBas*o,Dt.encreCiel),contraste:r.contraste*(1+.15*o)}}const kj=Mt("#0F1426"),Lj=Mt("#232B45"),Z4=Mt(W);function by(e,t,n,o){if(ew(Z4,me(e,t,n))>=o)return me(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;ew(Z4,me(e,t,a))>=o?r=a:s=a}return me(e,t,r)}function CE(e){return by(e,AE,Dt.nuee,Dt.encreMin)}function kE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:me(e.haut,CE(e.haut),eF(t))}}function Ej(e,t,n){const o=vE(e),{trou:r}=t;let s=me(o.haut,Mt("#F2D6CC"),n*os.force),i=me(o.bas,Mt("#F7E4DC"),n*os.force*.8),a=me(o.encre,Mt("#5C1A10"),n*os.encre);s=me(s,Mt("#D9D7CF"),r*.9),i=me(i,Mt("#E6E4DD"),r*.7),a=me(a,Mt("#0B0B07"),r);const c=gd(e),u=Tt.contraste*(1+.6*r)*(1-Fv(t))*(1+(jt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=me(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,Aj),bas:f(o.bas,i,Cj),encre:f(o.encre,a,AE),soleil:o.soleil,contraste:u,hautJour:s}}function F1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function ew(e,t){const n=F1(e),o=F1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const Sj=vE(R1.midi).haut;function xy(e,t){const n=(F1(e.haut)+.05)/(F1(Sj)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-jt.suit*(1-tw(o)/tw(t))}function tw(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const LE=.28,Pj=.163;function EE(e){return 1-jt.teinte*Math.min(1,Math.max(0,e))}function Tr(){const e=Yf(),t=kE(Il(j.heure,{trou:0,defi:j.etats.defi},0,e),e),n=xy(t,LE)/EE(t.nuit);return Mt(nt).map(o=>Math.min(255,Math.round(o*n)))}function Tj(e,t){const n=((e+t)/jt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const Ao=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function Dj(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function Fv(e){const{paliDefi:t,paliDedale:n}=Tt;return e.defi*(t+(n-t)*(e.dedale??0))}const $v=667,yd=375,SE=16,fa=Math.ceil(Math.max(SE,pe.trait.long)*pe.rouge.couchee*1.3)+4,PE=4,Bj=Math.max(SE,pe.trait.long*1.5)+4;function Rj(e){return 1+pe.profondeur*(e-.5)}const Fj=Math.ceil(pe.gouttes*2*(1+pe.rideaux.part)),vy=10,$1=31,lo=(()=>{const e=Bi($1),t=Bi($1+2);return Array.from({length:Fj},()=>{const n=pe.trait.court+e()*(pe.trait.long-pe.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(pe.plans-1,Math.floor(s*pe.plans)),kz:Rj(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function $j(){const e=lo.length,t=Bi($1+1),n=Bi($1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:TE(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function TE(e){return pe.coups.tous*60*(.5+e())}const j={defile:0,image:0,heure:Tt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Bi(Tt.graine+1),allure:Tt.allureCalme,largeur:$v,hauteur:yd,pouvoirs:{bleu:0,rouge:0},pluie:$j(),couloirs:I_(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function My(e=Date.now()){const t=e/1e3/Tt.duree;wy=Ay!==void 0?Ay:Ij()?R1.minuit:null,j.heure=wy??t%1,j.jours=Math.floor(t)%jt.lunaison}let wy=null,Ay;function Eie(e,t=Date.now()){Ay=e,My(t)}function Ij(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function DE(e){const{monte:t,tient:n,retombe:o}=os;return e<0?0:e<t?Jo(e/t):e<t+n?1:1-Jo((e-t-n)/o)}function qj(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:Y.active||Y.injecting||l.injecting||Y5()?1:0,dedale:Y5()?1:0}}function _j(){const e=j.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});j.vols.push({x:j.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function Oj(e,t){const n=j.hauteur,o=Ao[e],r=qv(n)[e].pts,s=_E(t+j.defile*o.vit,_v(e,n))/(n/yd);return r[Math.min(r.length-1,Math.round(s/2))].y}function Uj(){const e=j,t=Bi(Tt.graine+2+l.defisGagnes),n=mn.plan,o=[.7,1,1.4][n],r=e.largeur*mn.depuis,s=Math.ceil((mn.oiseaux-1)/2)*12*o,i=Array.from({length:mn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:Oj(n+1,r-m*mn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/($v*(1-mn.depuis)+40+s),u=Math.round(mn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*mn.cime,duree:u,oiseaux:i}}function Nj(e,t,n){const o=n-t.rang*mn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Jo(r*3),c=mn.serre+(1-mn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(mn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:Jo(o/14)*Jo((e.duree-o)/10)}}function Qj(){const e=j;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!te()&&(e.feteAttente=mn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!ov()?Uj():e.fete&&++e.fete.age>mn.etale+e.fete.duree&&(e.fete=null)}function jj(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Tt.allureCalme}function Gj(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function BE(e,t){return{lx:e+2*fa,ly:t+PE+Bj}}function RE(){const e=Math.min(2,j.largeur*j.hauteur/($v*yd));return Math.min(lo.length,Math.round(pe.gouttes*e*(1+YR())))}function zj(e){const t=e/pe.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return pe.penche+pe.sautes*n}function Cy(e,t){return Jo((e-t*pe.tour)/(1-pe.tour))}function Vj(){const e=j.pluie,t=pe.coups.largeur*(.7+.6*e.alea());e.coups.push({x:j.largeur+fa+t*.5,w:t,a:pe.coups.force*(.6+.4*e.alea()),v:pe.coups.vitesse*(.8+.4*e.alea())})}function FE(e){let t=0;for(const n of j.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function $E(e){const t=pe.rideaux.largeur,n=(e+j.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+j.image*7e-4)}function Jj(e,t){let o=0;for(let r=0;r<48;r++)o+=$E(e+(r+.5)/48*t);return o/48}function E2(e){const t=(e+.5)/pe.plans,n=pe.profondeur;return{encre:Math.min(.95,pe.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function IE(){return Math.min(lo.length,Math.ceil(RE()*(1+pe.rideaux.part))+vy)}function Wj(e){const t=j,n=t.pluie,o=1/(pe.fondu*60),r=Gj();for(const x of["bleu","rouge"])t.pouvoirs[x]+=Math.max(-o,Math.min(o,r[x]-t.pouvoirs[x]));const s=zj(t.image),i=.55+.45*V8(),a=(Px()-ee.penteMin)/(ee.penteMax-ee.penteMin),c=pe.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=BE(t.largeur,t.hauteur),d=te();!d&&--n.prochainCoup<=0&&(Vj(),n.prochainCoup=TE(n.alea));for(const x of n.coups)x.x-=x.v;n.coups.length&&(n.coups=n.coups.filter(x=>x.x+2.5*x.w>-fa)),d&&(n.coups=[]),n.rideau+=s*1.7+pe.emport*e;const h=RE(),p=Jj(-fa,u),m=d?0:pe.flotte.ampleur*.55,g=Math.PI*2/(pe.flotte.rythme*60),y=IE();for(let x=0;x<y;x++){const M=lo[x],b=Cy(t.pouvoirs.bleu,M.tour),A=Cy(t.pouvoirs.rouge,M.tour)*(1-b),w=1-b-A,L=n.x[x]*u-fa,E=n.coups.length?FE(L):0,k=1.7*(1+2*pe.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),T=s+pe.ecartPente*.3*M.dp+.9*E,P=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),S=1.2+M.v,R=w*k+A*i*S,B=w*(P-T*k)-A*i*c*S,F=w*(1+pe.profondeur*(1.2*M.z-.6))+A,I=B+(b*pe.bleu.remonte-F*pe.emport)*e,$=n.x[x]+I/u,_=n.y[x]+R/f;n.x[x]=$-Math.floor($),n.y[x]=_-Math.floor(_),n.bleu[x]=b,n.rouge[x]=A,n.couche[x]=R>.01?B/R:0;const O=pe.rideaux.part*($E(n.x[x]*u-fa)-p);n.vis[x]=Math.max(0,Math.min(1,(h*(1+O)+vy/2-x)/vy))}}function Hj(){const e=j;e.image++;const t=1/(Tt.passage*60),n=qj();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=os.monte+os.tient+os.retombe&&(e.coupAge=-1)),e.allure+=(jj()-e.allure)*Tt.lissage;const o=e.allure*(1-Tt.freinDefi*e.etats.defi);e.defile+=o,e.heure=wy??e.heure+1/(Tt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%jt.lunaison);const r=ov();HR(gd(e.heure),e.largeur,e.defile,r),!te()&&e.alea()<Tt.vols/3600&&!r&&_j();for(const s of e.vols)s.x-=.35+o*Ao[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),Qj(),Wj(o),O_(e.couloirs)}let _r=null;function Iv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function nw(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Xd=null;function qv(e){if(Xd&&Xd.H===e)return Xd.plans;const t=Bi(Tt.graine),n=Ao.map((o,r)=>{const s=Dj(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Xd={H:e,plans:n},n}const Yj=14,Xj=e=>(30+150*(1-Tt.brume))*(e/375),Kj=()=>.06+.3*(1-Tt.brume);function Zj(e){return 1+Tt.flou*e.flouMul*.5}function eG(e,t,n){const o=Zj(e),r=Iv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])nw(i,a,h,0,n),i.fill();const c=Yj,u=Xj(n),f=Kj(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])nw(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const x=i.createLinearGradient(p,0,p+m,0);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(.5,`rgba(0,0,0,${g})`),x.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=x,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function tG(e,t){if(_r&&_r.W===e&&_r.H===t)return _r;const n=Iv(e,t);if(!n)return null;let o=_r&&_r.H===t?_r.masques:null;if(!o){const r=qv(t);o=[];for(let s=0;s<Ao.length;s++){const i=eG(Ao[s],r[s],t);if(!i)return null;o.push(i)}}return _r={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},_r}let Kd=null;function qE(e){if(Kd&&Kd.H===e)return Kd.m;const t=e/yd,n=qv(e),o={vit:Ao.map(r=>r.vit),periode:Ao.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Kd={H:e,m:o},o}function _v(e,t){return Ao[e].periode*(t/yd)}const _E=(e,t)=>(e%t+t)%t;function hl(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=_v(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-_E(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Et(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let S2=null;const P2=new WeakMap;function OE(e){if(!P2.has(e)){if(!S2){const t=Iv(160,160);if(!t)return null;const n=Bi(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);S2=t[0]}P2.set(e,e.createPattern(S2,"repeat"))}return P2.get(e)??null}const nG=Mt(Ei),oG=Mt(iu);function UE(e,t,n,o){const r=j.pluie,s=IE(),{lx:i,ly:a}=BE(t,n),c=w=>r.x[w]*i-fa,u=w=>r.y[w]*a-PE,f=(w,L,E=1)=>{const k=c(w),T=u(w);e.moveTo(k,T),e.lineTo(k-r.couche[w]*L*E,T-L)},d=R_(),{x:h,y:p}=j.origine,m=w=>!!d?.dedans(c(w)-h,u(w)-p,lo[w].l*lo[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=Hk();if(y>=1)return;const x=y>0?w=>r.vis[w]*(1-Cy(y,lo[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<pe.plans;w++){const{encre:L,epaisseur:E}=E2(w);e.lineWidth=E,e.strokeStyle=Et(o,L),e.beginPath();for(let k=0;k<s;k++){const T=lo[k];T.plan===w&&x(k)===1&&g(k)&&!m(k)&&f(k,T.l*T.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Et(o,L*(1-d.k)),e.beginPath();for(let k=0;k<s;k++){const T=lo[k];T.plan===w&&x(k)===1&&g(k)&&m(k)&&f(k,T.l*T.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const L=x(w);if(L<=0||L>=1||!g(w))continue;const E=lo[w],{encre:k,epaisseur:T}=E2(E.plan),P=m(w)?1-(d?.k??0):1;P<=0||(e.lineWidth=T,e.strokeStyle=Et(o,k*L*P),e.beginPath(),f(w,E.l*E.kz,P),e.stroke())}if(j.pouvoirs.bleu<=0&&j.pouvoirs.rouge<=0)return;const M=me(o,nG,pe.pigment),b=me(o,oG,pe.pigment),A=pe.bleu.point;e.strokeStyle=Et(b,pe.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&x(w)===1&&f(w,lo[w].l);e.stroke(),e.fillStyle=Et(M,pe.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||x(w)!==1)continue;const L=c(w),E=u(w);e.moveTo(L+A,E),e.arc(L,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const L=r.bleu[w],E=r.rouge[w],k=x(w);if(k<=0||L===0&&E===0||(L===1||E===1)&&k===1)continue;const T=lo[w],P=E2(T.plan),S=1-L-E,R=me(me(o,M,L),b,L<1?E/(1-L):0),B=k*(S*P.encre+L*pe.bleu.encre+E*pe.rouge.encre),F=T.l*(S*T.kz+E);F>.3&&(e.strokeStyle=Et(R,B),e.lineWidth=S*P.epaisseur+L*.7+E*.9,e.beginPath(),f(w,F),e.stroke()),L>0&&(e.fillStyle=Et(R,B),e.beginPath(),e.arc(c(w),u(w),Math.max(.35,A*L),0,7),e.fill())}}function rG(e,t,n,o){const r=t.k;e.strokeStyle=Et(o),e.lineWidth=1.2*r,e.lineCap="round";const s=j.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function sG(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=Nj(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Et(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function NE(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/dl));return{sx:e*.72,sy:t*(.42-.22*o+.3*gd(n)),mx:e*.2,my:t*.2}}function iG(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function aG(){return!!l.dlLab||ov()||l.gcOuverture>=0}function cG(){const e=te()?0:DE(j.coupAge),t=Il(j.heure,j.etats,e,Yf());return[...t.bas,...t.encre,255*Fv(j.etats),...CO(l,fj())]}function lG(e){return e<.7?Jo(e/.7):Jo((1-e)/.3)}function QE(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function pl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=QE(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,Et(r,.55*Tt.brume*lG(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function uG(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),UE(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function fG(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=QE(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),pl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function dG(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=Ao[n],d=j.defile*f.vit,h=me(r,s,Math.min(1,i*f.prof));if(a){const A=nI(n,o);if(A<=0)return;hl(e,t,n,d,h,0,A),pl(e,f,c,u,r,A);return}const p=qE(u),m=u/Kg,g=tI(n,o,c,u,dO(p,n)*m);if(!g)return;if(g.sec){hl(e,t,n,d,h),pl(e,f,c,u,r);return}const y=ve.monts,x=me(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=me(r,s,Math.min(1,i*f.prof*(1+y.perle))),b={i:n,dec:d,per:_v(n,u),crete:A=>fO(p,n,A/m)*m,perle:M,grain:null};hl(e,t,n,d,x,0,1,A=>$O(A,c,u,{...b,grain:OE(A)},g)),pl(e,f,c,u,r,g.brume)}function jE(e,t,n,o,r,s,i,a){const c=j,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:x,soleil:M,contraste:b}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Et(g)),A.addColorStop(1,Et(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=gd(c.heure),{sx:L,sy:E,mx:k,my:T}=NE(n,o,c.heure);if(w<.99&&(e.fillStyle=Et(me(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(L,E,46*p,0,Math.PI*2),e.fill()),m>.01&&jt.lueur>0){const S=jt.lueurPortee*p,R=e.createRadialGradient(k,T,6*p,k,T,S);for(let B=0;B<=8;B++)R.addColorStop(B/8,Et(pf,.55*jt.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=R,e.fillRect(k-S,T-S,S*2,S*2)}const P=me(y,x,Math.min(1,b*1.7)*(1-d*.7));return e.fillStyle=Et(me(P,pf,m)),iG(e,k,T,16*p,Tj(c.jours,c.heure)),e.fill(),Cg(e,n,o,u,p,1),hl(e,t,1,c.defile*.04,me(y,x,Math.min(1,b*.35)),o*.7),cF(e,n,o,u,CE(g),a,c.defile,c.image),eC(e,u,p,0,y,c.defile,f),A}const T2=8;function hG(e,t,n,o,r,s,i){const a=j,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=gd(a.heure),{sx:y,sy:x,mx:M,my:b}=NE(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,L=me(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),k=me(me(f,d,Math.min(1,p*1.7)*(1-r*.7)),pf,c),T=jt.lueurPortee*m;return{peindre:P=>jE(P,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(P,S)=>{const R=(Math.min(T2-1,Math.floor(Math.max(0,S/n)*T2))+.5)/T2;let B=me(u,f,R);A>0&&Math.hypot(P-y,S-x)<A&&(B=me(B,L,E));const F=Math.hypot(P-M,S-b);return c>.01&&jt.lueur>0&&F<T&&(B=me(B,pf,.55*jt.lueur*c*Math.pow(1-F/T,2))),F<16*m&&(B=k),B},astres:{sx:y,sy:x,rs:A,mx:M,my:b,rl:w}}}function pG(e,t,n){if(t<1||n<1)return;const o=tG(t,n);if(!o)return;const r=j,s=te(),{trou:i}=r.etats,a=Fv(r.etats),c=a/Tt.paliDedale,u=s?0:DE(r.coupAge),f=Yf(),d=Il(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,x=eU(n,r.defile,()=>qE(n),s),M=ej()?sj(t,n,()=>hG(o,t,n,u?Il(r.heure,r.etats,0,f):d,c,i,f),s):null,b=SO(e,t,n,r.origine,hj(M?.pouls??0,s));if(b?.couvre){e.save(),TO(e,b,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-Dt.defi*r.etats.defi),L=KR(w,A),E=M?.peint?lj(e,t,n,b?.sphere??null)??e.createLinearGradient(0,0,0,n):jE(e,o,t,n,d,{lueurs:L,attenue:w},{ef:c,et:i},f),k=l.gcPhase==="retour"?Ls():null;for(let S=0;S<Ao.length;S++){const R=Ao[S];if(k!==null)dG(e,o,S,k,m,g,y,s);else if(!x)hl(e,o,S,r.defile*R.vit,me(m,g,Math.min(1,y*R.prof))),pl(e,R,t,n,m);else if(!x.parti[S]){const F=me(m,g,Math.min(1,y*R.prof)),{dec:I,opacite:$}=x,_=H4();hl(e,o,S,I[S],F,0,$[S],null,_),_?fG(e,o,R,m,$[S],_):pl(e,R,t,n,m,$[S])}const B=me(m,g,Math.min(1,y*(R.prof+.25)));for(const F of r.vols)F.plan===S&&rG(e,F,n,B);r.fete&&r.fete.plan===S&&sG(e,r.fete,me(m,g,Math.min(1,y*(R.prof+.25)*mn.encre))),S===0?(Cg(e,t,n,L,A,.35),eC(e,L,A,1,m,r.defile,w)):S===1&&Cg(e,t,n,L,A,.12)}const T=y/(1-a)*xn.encre;if(V_(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:Ao.map(S=>Et(me(m,g,Math.min(1,T*S.prof)))),image:r.image}),!s){const S=me(me(m,g,Math.min(1,y*1.8)),p1,.5*ZR(L)),R=x?H4():null;R?Hk()<1&&uG(e,o,S,R):UE(e,t,n,S);const B=me(m,g,Math.min(1,y/(1-a)*1.8));J_(e,r.couloirs,r.origine.x,r.origine.y,F=>Et(B,F))}const P=OE(e);if(P&&(e.fillStyle=P,e.fillRect(0,0,t,n)),b){mj(e,s),pj(e,b.sphere,s);const S=av(l,s);WO(e,t,n,b.sphere,S),BO(e,b,t,n,Et(g)),HO(e,t,n,b.sphere,S)}if(VQ(e,t,n,s),i>.01){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}if(u*os.bords>.005){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(150,30,20,0)"),S.addColorStop(1,`rgba(150,30,20,${(.18*u*os.bords).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}k!==null&&b&&IO(e,t,n,k,p,m,pf,s,S=>DO(S,b,t,n)),e.restore()}const pf=Mt(nt),Be={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function mu(){return gR(l.smokeTimer,l.agite,l.penche)}function mG(e){const t=Math.abs(e),{min:n}=Be.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function gG(e){const[t,n]=AR(e);return[t+Be.recul,n*(1-Be.recul/4)]}function yG(e){const t=mu(),[n,o]=e==="queue"?gG(t.queue):CR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function ow(e,t,n,o,r){const[s,i]=yG(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function bG(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),ow("queue",o.queue,Be.vie,Be.eventail,n);const r=mG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Be.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Be.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);ow(r.de,o.filPointe,i,a,n)}function ql(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Ov(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function GE(e){const t=Be.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function zE(e){return 1-Ov((ql(e)-GE(e))/Be.bascule.fondu)}function VE(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function xG(e){return Ov(VE(e))}function vG(){const e=Be.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=GE(n);if(ql(n)<o)continue;n.defait=!0;const r=n.large??Be.eventail,s=e.chance*(r/Be.eventail)*(n.dePointe?Be.pointe.bouffees:1);if(Math.random()>=s)continue;const i=Uv(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Be.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Be.eventail)*Math.max(e.col,JE(n))-i),a:Vp*(n.life/n.maxLife)*e.densite,fondu:Be.bascule.fondu*n.maxLife,avance:(ql(n)-o)/Be.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function MG(e){return Math.min(1,(e.debut??Be.bascule.debut)+(e.avance??0)*Be.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function wG(e){return j.pluie.coups.length?FE(e+(j.largeur-l.width)/2):0}function AG(){if(te())return;const e=Be.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?MG(n):ql(n),e.depart),r=wG(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Be.coup.agite*r)*i*o,n.x-=Be.coup.etire*r*o,n.bulle){const a=Ov(VE(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function Uv(e){const t=e.large??Be.eventail,n=e.dePointe?Be.pointe.trait:Be.trait;return(n+(t-n)*Math.pow(ql(e),Be.courbe))*JE(e)*(1-Be.bascule.amincit*(1-zE(e)))}function CG(e,t){const n=Be.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function JE(e){const t=Be.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(ql(e),t.depart)*(2*r-1)}function kG(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let x=y.x-g.x,M=y.y-g.y;const b=Math.hypot(x,M);b<1e-6?(x=-1,M=0):(x/=b,M/=b);const A=r[m],w=Uv(A)/2;s.push([A.x-M*w,A.y+x*w]),i.push([A.x+M*w,A.y-x*w])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Bt=St;function WE(e,t){const n=Bt;Bt=e;const o=t();return Bt=n,o}function lr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=kx(e),s=Lx(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Bt;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Bt=h/n;const p=t();return l.birdX=f,l.birdY=d,Bt=h,p}function HE(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return u1(l.birdX,l.birdY,Bt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return u1(l.birdX,l.birdY,Bt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Bt+n)*(Bt+n)}function YE(){const{birdX:e,birdY:t}=l,n=Bt*.7;return[[e,t],[e-Bt,t],[e+Bt,t],[e,t-Bt],[e,t+Bt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function Nv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??be,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of YE())if(vg(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||vg(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function LG(e){const t=I8(e);for(const[n,o]of YE())if(vg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function Qv(e){return Wf(e,l.height).some(([t,n,o,r])=>u1(l.birdX,l.birdY,Bt,t,n,o-t,r-n))}function rw(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Bt+t)*(Bt+t)}function EG(e,t){return u1(l.birdX,l.birdY,Bt,e.x-t,(e.y??0)-t,t*2,t*2)}function XE(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??be;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Ie()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+Ie()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function SG(){_i("ramassable");const e=l.width+22;l.relic={x:e,y:XE(e,13),s:13,bob:0,rot:0}}function PG(){_i("ramassable");const e=l.width+22;l.braise={x:e,y:XE(e,11),s:11,bob:0,rot:0}}const ky={taille:15,pousse:2.4};function TG(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<ky.taille}function DG(e){if(!lr(e,()=>HE(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=St+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||ms(e),e.vx0=r*ky.pousse,e.vy0=s*ky.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function BG(){if(l.svPhase==="none"){Ax(l)||(l.svTimer--,l.svTimer<=0&&RG());return}l.svT++,l.svPhase==="salve"&&l.svT>=gn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=gn.repit&&(l.svPhase="none",l.svT=0,Vf(l,"sv"))}function RG(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,tc(),Zp()}function FG(){return l.svPhase==="repit"}function $G(e){return Math.max(gn.intervalleMin,Math.round(e/gn.cadence))}function IG(){return Math.max(gn.mecheMin,pC(Xn(gn.pres,gn.loin)))}function qG(e){const t=e<gn.carrees,n=t?e/gn.carrees:(e-gn.carrees)/(1-gn.carrees),o=n<gn.gigognes?"gigogne":n<gn.gigognes+gn.muettes?"muette":"simple";return{carree:t,variante:o}}function _G(e,t,n,o,r=gn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function OG(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const sw={meche:IG,hauteur:(e,t)=>_G(e,OG(),t,l.height-t)};function UG(){_i("decor");const{carree:e,variante:t}=qG(Ie());e?bh(t,sw):yh(t,sw)}function NG(){l.bouOn=!1,l.bouT=0,l.bouPh=0,_R()}function QG(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=ee.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function KE(){Vx()&&QG()}function Ly(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function jG(e){return WE(ee.r,()=>lr(e,()=>e.t==="gate"?Nv(e):Qv(e)))}function ZE(e){const t=e.w??be,n=z(l.birdX,e.x,e.x+t),o=e.t==="couloir"?Wf(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=z(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function jv(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:YD})}function GG(e){const[t,n]=ZE(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},Sx(Math.atan2(n-l.birdY,t-l.birdX),.75),J0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function zG(e,t){const n=e.w??be,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(YC(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function eS(e,t){const[n,o]=ZE(e),r=t.length;e.t==="couloir"?Ng(e,t):zG(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ee.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),Q3(a.x,a.y??0),Q3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;J0(n,o,s,0,1),Sx(Math.atan2(o-l.birdY,n-l.birdX),1),Tx(n,o,ee.trophMur),jv(ee.ptsMur,n,o)}function VG(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||ms(e),e.tnTouche=1,e.vx0=t*ee.push,e.vy0=n*ee.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*ee.r,s=l.birdY+n*ee.r,i=!e.bouCompte&&e.bouLife===void 0;Sx(Math.atan2(n,t),i?.6:.25),J0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Tx(r,s,ee.trophObjet),jv(ee.ptsObjet,r,s))}function JG(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||ps(t)||Pr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&jG(t)&&GG(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=ee.r+Ly(t);r>=s||VG(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function WG(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function HG(){const e=$R().length,t=Math.min(ee.popRMax,ee.popR0+ee.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||ps(o)||Pr(o)||!WG(o))continue;if(o.t==="couloir"||o.t==="gate"){WE(t,()=>lr(o,()=>o.t==="gate"?Nv(o):Qv(o)))&&eS(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Ly(o))continue;if(i<t*ee.popDetruit){o.dead=!0,J0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Tx(o.x,o.y??0,ee.trophObjet),jv(ee.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||ms(o),o.tnTouche=1;const a=1-i/(t+Ly(o));o.vx0=r/i*ee.push*(.8+.9*a),o.vy0=s/i*ee.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,ee.popRepit),Dx(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;J0(l.birdX+Math.cos(r)*ee.r,l.birdY+Math.sin(r)*ee.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ee.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function YG(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,Dx(.4)):(l.bouPh+=ee.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/ee.dur),JG(),l.bouT<=0&&(l.bouOn=!1,HG())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=ee.fisDur&&eS(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));qR()}function XG(){l.slowWave=Qt.dur,l.slowGraine=Math.random()}function _l(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function I1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Qt,a=l.height,c=_l(e/i)*_l((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function tS(e){const{veines:t,veineL:n}=Qt,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function nS(){return Qt.dur-l.slowWave}const KG=new Set(["mote","dislo","bcercle","betoile","batt"]);function oS(e,t,n,o){return _l((l.width-e)/n)*_l(t/o)}function ZG(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||KG.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Cs(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??be),a=oS(o.x,i,Qt.ecluseAmont,Qt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??be,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=iw(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=ba(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:iw(r,i,c)})}return{ecluses:t,cailloux:n}}function iw(e,t,n){const o=n+Qt.caillouPad;return oS(e,t,o*Qt.caillouAmont,o*Qt.caillouAval)}function Ey(e,t,n,o,r){return e<t?_l(1-(t-e)/o):e>n?_l(1-(e-n)/r):1}function Sy(e,t,n){const o=Qt;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*Ey(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*Ey(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Gv(t,r,n)}}function ez(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Qt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Gv(e,t,n){const o=Qt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Ey(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function rS(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Qt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function tz(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Qt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function nz(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Qt,r=tz(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=nS();let p=f;for(let x=0;x<3;x++)p=f-I1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+I1(p,u,h),y=Sy(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:rS(tS(p),m,h)*Gv(u,f+y.y-g,e)})}}function oz(e,t){const{caillouPousse:n,caillouPousseR:o}=Qt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function rz(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=Qt,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=nS();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=tS(g.ligne),x=Sy(g.ligne+I1(g.ligne,g.hx,m),g.hx,t),M=ez(h*(u+(f-u)*y)*x.vite,p,x.serre),b=M.u;let A=g.hx+b,w=g.x+b;const L=A>l.width;L&&(A-=l.width,w-=l.width);const k=Sy(g.ligne+I1(g.ligne,A,m),A,t).y-g.hy,T=L?k:Math.max(-2,Math.min(Qt.glisse,k));g.y+=T,g.x=w,g.hx=A,g.hy+=T,g.lum=rS(y,g.ph,m)/M.tasse;const P=g.x-l.birdX,S=g.y-l.birdY,R=P*P+S*S;if(e&&R<d&&R>.01){const B=Math.sqrt(R),F=(1-B/r)*s;g.vx+=P/B*F,g.vy+=S/B*F}e&&oz(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=Gv(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function sz(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=ZG();e&&(nz(t),l.slowWave--),rz(e,t)}const sS=Math.PI/180;function Qo(e,t=0,n=1){return e<t?t:e>n?n:e}function aw(e){const t=Qo(e);return t*t*(3-2*t)}function gm(e=Ye.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Ht(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return Qo(1-(o-n)/Math.max(1,r-n))*t.fade}function iz(e){return Ye.loin*Math.pow(Ye.pres/Ye.loin,Qo(e))}function iS(){if(l.apercu)return 0;if(l.tnPhase==="warn")return Ye.pressent*Math.min(1,l.tnWarn/dh);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(Ye.pressent+(1-Ye.pressent)*gm())}function aS(e=!1){return e?iS():l.peur.effroi}function az(e,t,n=!1){const o=aS(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Ht()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return cS(e,t,a/u,c/u,o)}function cS(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const v0=["Non","!"],q1=.3,lS=5,uS=3.5,fS=dx,gr=3,cw=56,lw=20;function Py(e,t,n,o){return e*(t+n+o*q1)+Math.max(0,e-1)*2*o*q1}function cz(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*q1,i:1}),s+=t+n+3*o*q1;return r}function dS(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function uw(e){if(Math.cos(e)<-.9)return!1;const t=fS+dS(e,cw,lw)+Ye.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=gr+cw/2,s=gr+lw/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function lz(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Ye.eventail*sS;let c=a;if(!uw(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&uw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function uz(e=Math.random){const{peur:t}=l;t.effroi+=(iS()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=gm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/iz(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Ye.maxi&&lz(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Ye.duree)}}function fz(e,t,n,o){const r=Qo(e.age/Ye.duree),s=1+Ye.grossit*e.p,i=Ye.corps*s,a=t*s+2*lS,c=i+2*uS,u=1-Math.pow(1-r,3),f=aw(e.age/5),d=fS+dS(e.a,a,c)*f+Ye.elan*e.loin*u;return{x:Qo(e.x+Math.cos(e.a)*d,gr+a/2,n-gr-a/2),y:Qo(e.y+Math.sin(e.a)*d,gr+c/2,o-gr-c/2),l:a,h:c,corps:i,echelle:f*(1+Ye.rebond*Math.sin(Math.PI*Qo(e.age/11))),rot:e.penche*Ye.penche*sS*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-aw((r-.6)/.4))}}function dz(e){return e<=0?0:e<.34?1:e<.67?2:3}function hS(e,t,n,o){const r=Ye.corps+2*uS,s=t-18-r<gr,i=e+12+n>o-gr;return{x:Qo(i?e-12-n/2:e+12+n/2,gr+n/2,o-gr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const hz=lS;function pz(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=Qo(r-c-5,0,7);if(u<1.5)return null;const f=a?Qo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:Qo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function mf(e,t=0,n=1){return e<t?t:e>n?n:e}function D2(e){const t=mf(e);return t*t*(3-2*t)}function mz(){return l.injecting||l.dlLock?0:gm(Ot.portee)}function gz(e){return Ot.videLoin*Math.pow(Ot.videPres/Ot.videLoin,mf(e))}function yz(e){return Ot.cadLoin*Math.pow(Ot.cadPres/Ot.cadLoin,mf(e))}function bz(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Ht()*1.5,r-dx),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function xz(){return Math.floor(Ot.plafond*l.avale.entree)}function vz(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=mz();o>0&&n.entree===0&&(n.entree=l.souffle);const r=xz(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/gz(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=Ot.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/yz(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<Ot.maxi&&(n.charge=Math.max(0,n.charge-1),bz(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Ot.chute)}function Mz(e){const t=mf(e.age/Ot.chute),n=Ht()*ln.dessin*.7,o=Ot.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Ot.tours*2*Math.PI*Math.pow(r,1.2),a=D2(e.age/5)*(1+.3*Math.sin(Math.PI*mf(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=dx+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:Ot.corps*(1+Ot.grossit*e.q),echelle:a*(1-.85*D2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-D2((t-.82)/.18)}}function pS(e){return`−${e}`}function wz(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-Ot.corps,o),texte:pS(t.perdu)}}function zv(e,t=0,n=1){return e<t?t:e>n?n:e}function mS(){return Ht()*ln.dessin*1.3}function Az(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=mS()+Gn.plein,o=Math.max(n+1,Gn.portee*Ht());return Math.pow(zv(1-(t-n)/(o-n)),Gn.monte)*e.fade}function Cz(e){const t=l.happe;t.age++;const n=Az(),o=n>t.e,r=o?Gn.tension:Gn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Gn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=zv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const kz=-3;function Lz(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-kz,g=h,y=Math.hypot(m,g)||.001,x=p*Math.pow(Math.max(0,(m*t+g*n)/y),Gn.partie)*Math.min(1,y/8);let M=o*Gn.longueur*x;if(M>0){const w=Math.max(0,r-s-Gn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*u)*Gn.pince*f*x*(.4+.6*zv(M/10));return A-=Gn.courbe*M*M/28,a||(A+=Gn.onde*f*x*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+u*A]}}function Ez(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return Lz({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:mS(),age:o.age,reduit:t})}const Sz=9;function Pz(){l.serieAge=0,OI()}function Tz(){l.smoke.push({x:l.birdX-Sz,y:l.birdY,vx:-1.6,vy:0,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,porte:!0})}function Dz(){const e=l.serieAge;e<0||(e%n2.ecart===0&&Tz(),l.serieAge=e+1>(n2.bouffees-1)*n2.ecart?-1:e+1)}function Bz(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Rz(e){const t=(e%an.cadence+an.cadence)%an.cadence/an.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function Fz(e){return 1+an.ampleur*Rz(e)}const fw=8;function $z(e){const t=[];for(const n of[0,an.anneau*an.second]){const o=(e-n)/an.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:fw+(an.rayon-fw)*r,encre:an.encre*(1-Bz(o)),trait:an.trait*(1-.6*o)})}return t}const Iz=Math.ceil(an.anneau*(1+an.second));function gS(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const dw=8;function qz(e){const t=e/Wn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:dw+(Wn.rayon-dw)*n,encre:Wn.encre*(1-gS(t)),trait:Wn.trait*(1-.6*t)}}function _z(e){return e<0||e>=Wn.rentre?null:gS(e/Wn.rentre)}function Oz(e){return e>=Wn.yeuxApres&&e<Wn.yeuxApres+Wn.yeux}const Uz=Math.max(Wn.anneau,Iz,Wn.rentre,Wn.yeuxApres+Wn.yeux);function B2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function yS(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=o1;if(e<t){const g=B2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*B2(h),a:f*(h<d?1:1-B2((h-d)/(1-d)))}}function Nz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Qz(){if(Nz())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Rc=[];function jz(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function bS(){const e=l.coeursPerdus;for(;Rc.length>e.length;)Rc.shift()?.remove();for(;Rc.length<e.length;)Rc.push(jz());e.forEach((t,n)=>{const o=yS(t.age),r=Rc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function Gz(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>o1.elan&&(t.glisse+=o1.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>yS(t.age)!==null)}(Rc.length||l.coeursPerdus.length)&&bS()}function Vv(){l.coeursPerdus=[],bS(),SF()}const zz=8;function xS(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>zz,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,x=[];let M=!1;if(r.forme==="rond"){const b=p/2,A=b*b;for(let w=Math.max(0,Math.floor(g-b));w<=Math.min(n-1,Math.ceil(g+b));w++)for(let L=Math.max(0,Math.floor(m-b));L<=Math.min(t-1,Math.ceil(m+b));L++){const E=w*t+L;(L-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,x.push(E))}}else{M=s()<(r.long??.6);const b=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(b/2),L=g-Math.floor(A/2);for(let E=Math.max(0,L);E<Math.min(n,L+A);E++)for(let k=Math.max(0,w);k<Math.min(t,w+b);k++){const T=E*t+k;c(T)&&(a[T]=y,x.push(T))}}u.push(x),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,x=1/0,M=-1/0,b=-1/0;for(const k of h){const T=k%t,P=Math.floor(k/t);m+=T,g+=P,T<y&&(y=T),P<x&&(x=P),T>M&&(M=T),P>b&&(b=P)}const A=h.length||1,w=m/A+.5,L=g/A+.5;let E=0;for(const k of h){const T=Math.hypot(k%t+.5-w,Math.floor(k/t)+.5-L);T>E&&(E=T)}return{pixels:h,cx:w,cy:L,rayon:E+.5,x0:y,y0:x,x1:M,y1:b,long:f[p]??!1}});return{proprio:a,morceaux:d}}function Vz(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const Jz=2;function vS(e,t=1024){const n=Jz,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function Wz(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Ty(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(Wz(e,t,n,o,r)),i.putImageData(a,0,0),s}function MS(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Sh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Hz(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Je.lancer*(1-Math.exp(-r/Je.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=Sh(1-o/Je.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(Sh(o/.14),Sh((1-o)/.45))}}function wS(e){return e*Je.ecart}function Yz(e){return wS(Math.max(0,e-1))+Je.effrite+Je.vie[1]}const Xz={cote:40,haut:220,bas:20};function R2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const _1=new Set;function Kz(){for(const e of _1)e.boucle.stop(),e.cv.remove();_1.clear()}function Zz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function AS(e,t,n){if(Zz())return!1;const o=kL(e,Xz);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let P=0;P<c.length;P++)f.push(u[P]*i+c[P]);const{morceaux:d}=xS(a,i,o.ch,f,{forme:"rond",petite:Je.petite*s,grande:Je.grande*s},Math.random),h=MS(a,i,f,o);if(!h||!d.length)return!1;const p=vS(d),m=Ty(a,i,d,p);if(!m)return!1;const g=[];d.forEach((P,S)=>{const R=P.cx/s,B=P.cy/s,F=Vz(P.cy,o.lignes),I=o.lignes[F],$=I?(I.haut+I.bas)/2/s:B,_=(o.gauche+o.droite)/2/s,O=Math.atan2(B-$,R-_)+(Math.random()-.5)*.8,V=Je.eclat[0]+Math.random()*(Je.eclat[1]-Je.eclat[0]),J=Math.max(1.2,2*P.rayon/s),Z=Sh((J-Je.petite)/Math.max(.5,Je.grande-Je.petite));g.push({b:{x:R,y:B,d:J,depart:wS(F)+Math.random()*Je.effrite,vie:Je.vie[0]+Math.random()*(Je.vie[1]-Je.vie[0]),ex:Math.cos(O)*V,ey:Math.sin(O)*V,vitesse:Je.montee*(.7+.6*Z)*(.85+.3*Math.random()),balance:Je.balance*(.5+.5*Z)*(.7+.6*Math.random()),rythme:Je.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:P,place:p.places[S]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=P=>P.pixels.length<s*s,x=bn(R2("--muted"),Je.cerne.gris),M=bn(R2("--bad"),Je.cerne.faux),b=R2("--surface"),A=bn(b,Je.reflet),w=bn(b,0),L=Yz(o.lignes.length);let E=0;const k=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:P,m:S,place:R,faux:B}of g){const F=Hz(P,E);if(!F)continue;const I=P.d*F.s/2;if(F.encre>0){r.globalAlpha=F.encre;const V=S.x1-S.x0+1,J=S.y1-S.y0+1,Z=V/s*F.s,K=J/s*F.s;r.drawImage(m,R.x,R.y,V,J,F.x+(S.x0/s-P.x)*F.s,F.y+(S.y0/s-P.y)*F.s,Z,K)}if(y(S)||F.cerne<=0)continue;r.globalAlpha=.9*F.cerne;const $=F.x-.36*I,_=F.y-.4*I,O=r.createRadialGradient($,_,0,$,_,I*.6);O.addColorStop(0,A),O.addColorStop(.6,A),O.addColorStop(1,w),r.fillStyle=O,r.beginPath(),r.arc(F.x,F.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:x,r.lineWidth=.75,r.beginPath(),r.arc(F.x,F.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},T={boucle:null,cv:o.cv};return T.boucle=Ui({step(){E+=1e3/no;for(const P of g)P.parti||E<P.b.depart||(P.parti=!0,h.retirer(P.m));return E<L?!0:(T.boucle.stop(),T.cv.remove(),_1.delete(T),!1)},draw:k}),LL(o,n),k(),_1.add(T),T.boucle.start(),!0}let Ae=null,CS=null,ym=0,Xs=0,bm=!1,O1=1,Dy=[],Ph=0;const kS=560,LS=320,eV=kS+LS,ES=1e3;function gf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function tV(e,t){BS(),ym=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();CS=o,Ae=document.createElement("div"),Ae.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=El(t),s.style.setProperty("--mult-l",`${rV(t)}ch`),Ae.append(r,s),Ae.classList.add("descente"),t>1&&Ae.classList.add("withmult","porte");const i=Ae;setTimeout(()=>i.classList.remove("descente"),t1.descente+100),document.body.appendChild(Ae);const a=Ae.getBoundingClientRect().width;gf(Ae,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function nV(){return Ae}function SS(e,t){Ae&&(Ae.classList.add("en-paire"),gf(Ae,e,t))}function oV(e){if(!Ae)return;const t=e.getBoundingClientRect();t.width>0&&SS(t.left+t.width/2,t.top)}function rV(e){return Math.max(El(Math.max(1,e)).length,...tk.map(t=>El(t).length))}function sV(e){if(!Ae)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Ae.offsetWidth,gf(Ae,n.left+n.width/2,n.top)}function iV(){return CS}function aV(){Ae?.classList.add("withmult")}function PS(e){if(bm){O1=e;return}const t=Ae,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=El(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!xm()&&(n.offsetWidth,n.classList.add("saut"))}const TS=840;function xm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function cV(e){Jv(),Ae&&(bm=!0,Dy=[setTimeout(()=>Wv(e,!0),t1.descente+t1.lecture)])}function Jv(){for(const e of Dy)clearTimeout(e);Dy=[],bm=!1,O1=1}function lV(e){DS(e),Jv();const t=Ae,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(Wv(e),!0)}function Wv(e,t=!1){const n=Ae,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Ph,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Ae!==n||r!==Ph)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),bm=!1;const f=O1;O1=1,f>1&&PS(f)};if(xm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(Ae!==n||r!==Ph)return;const f=Math.min(1,(performance.now()-c)/TS),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function uV(){Ae?.classList.add("acquis")}function DS(e){ym=Math.max(0,Math.floor(e))}const fV=620;function dV(e){const t=Ae,n=t?.querySelector("b");if(!t||!n)return;const o=Y6(ym,e),r=parseInt(n.textContent??"",10)||0;if(Xs&&cancelAnimationFrame(Xs),Xs=0,xm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),hw(n,{nombre:5,retard:80,teinte:"faux"}),hw(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Ae!==t)return;const a=Math.min(1,(performance.now()-s)/fV),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Xs=a<1?requestAnimationFrame(i):0};Xs=requestAnimationFrame(i)}function hV(e){const t=Ae?.querySelector("b");t&&(t.textContent=String(e))}const qn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function hw(e,t={}){if(xm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??qn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=qn.min+Math.pow(Math.random(),1.6)*(qn.max-qn.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=qn.eclatMin+Math.random()*(qn.eclatMax-qn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(qn.monteeMin+Math.random()*(qn.monteeMax-qn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*qn.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*qn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+qn.etalement+50)}}function pV(){if(!Ae)return;const e=Ae;Ae=null,AS(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},ES)}function BS(){Xs&&cancelAnimationFrame(Xs),Xs=0,Jv(),Ph++,ym=0,Ae&&(Ae.remove(),Ae=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function mV(e){if(!Ae){e();return}const t=Ae;Ae=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,gf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,gf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},LS)},kS)}const lt={setMult:PS,start:tV,toEl:sV,origine:iV,showMult:aV,porterFerveur:cV,valider:lV,fondre:Wv,miser:DS,entamer:dV,acquire:uV,setValue:hV,bloc:nV,placer:SS,suivre:oV,evaporate:pV,kill:BS,home:mV};function RS(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function pw(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const FS=e=>Math.min(5,Math.max(1,e));function $S(e){return jf(Math.round(FS(e.p)))}function IS(e){return e.mode==="ressort"?e.cible:$S(e)}function gV(e,t,n){e.v=t,e.cible=jf(Math.round(FS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function yV(e,t){e.v=0,e.cible=t,e.mode="ressort"}function vm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const mw=4;function bV(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/mw;for(let i=0;i<mw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(vm(e,e.cible),!1):!0}function xV(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const vV=1/60;let Ge=RS(),By=null,M0=!1,yf=!1,Ry=1,Mm=0,Fy=[],qS=()=>{},Jc=null,F2=0,gw=0,bc=1,Is=[],yr=0;function Hv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const Yv=()=>Mm*rt.repere,w0=()=>rt.ecart;function MV(e){re(e),Fy=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Fy.push({el:n,u:t})}}function wV(){const e=D("tiLuCorps");e&&!Hv()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(rt.vibre)}catch{}}function _S(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=g0(e)),n&&(n.textContent=El(X0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${g0(e)}, mise ${El(X0(e))}`)}function bf(){const e=Yv();for(const n of Fy){const o=xV(n.u,Ge.p,rt.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/rt.fondu),i=e-o.y*w0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=$S(Ge);t!==Ry&&(Ry=t,_S(t),wV(),qS(t))}function Th(){By??=Ui({step:()=>bV(Ge,vV,rt.raideur,rt.amorti),draw:bf}),By.start()}function $y(e){if(gV(Ge,e,rt.elan),Hv()){vm(Ge,Ge.cible),bf();return}Th()}function AV(e,t){const n=e-t.getBoundingClientRect().top,o=rt.rayon,r=Math.max(-1,Math.min(1,(Yv()-n)/(o*w0())));return jf(Math.round(Math.min(5,Math.max(1,Ge.p+o*Math.asin(r)))))}function CV(e){e.addEventListener("pointerdown",n=>{if(!(!M0||yf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Jc=n.pointerId,Ge.mode="tire",Ge.v=0,bc=Ge.p,F2=gw=n.clientY,Is=[{t:n.timeStamp,y:n.clientY}],Th()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Jc||Ge.mode!=="tire")return;const o=n.clientY-F2;for(F2=n.clientY,bc+=o*rt.sensibilite/w0(),Ge.p=pw(bc,rt.elastique),Is.push({t:n.timeStamp,y:n.clientY});Is.length>2&&n.timeStamp-(Is[0]?.t??0)>100;)Is.shift()});const t=n=>{if(n.pointerId!==Jc||(Jc=null,Ge.mode!=="tire"))return;if(Math.abs(n.clientY-gw)<4){yV(Ge,AV(n.clientY,e)),Hv()?(vm(Ge,Ge.cible),bf()):Th();return}const o=Is[0],r=Is[Is.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),$y(s*rt.sensibilite/w0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{M0&&(Mm=e.clientHeight,OS(),bf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!M0||yf)return;Ge.mode!=="tire"&&(bc=Ge.p),Ge.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;bc-=o*rt.molette/w0(),Ge.p=pw(bc,rt.elastique),Th(),yr&&clearTimeout(yr),yr=setTimeout(()=>{yr=0,$y(0)},130)},{passive:!1})}let yw=!1;function OS(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${rt.largeur}px`),t("--repere",`${Yv()}px`),t("--lu-echelle",String(rt.badge)),t("--cran-echelle",String(rt.cranEchelle)),t("--cran-ms",`${rt.cranMs}ms`),t("--jouer-d",`${rt.bouton}px`),t("--jouer-y",`${Mm*rt.boutonHaut}px`),t("--jouer-bord",`${rt.boutonBord}px`)}function kV(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(yw||(yw=!0,CV(t)),qS=e,Mm=t.clientHeight,OS(),MV(n),Ge=RS(1),Ry=1,yf=!1,M0=!0,_S(1),bf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function LV(){yr&&(clearTimeout(yr),yr=0),Ge.mode==="tire"&&$y(0),yf=!0,Jc=null;const e=IS(Ge);return D("tiRoulette")?.classList.add("valide"),e}function EV(){return IS(Ge)}function SV(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function US(){M0=!1,yf=!1,Jc=null,yr&&clearTimeout(yr),yr=0,By?.stop(),vm(Ge,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const de=Yn.vitrail,qe=oB,Ri=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Fo=(e,[t,n])=>Ri((e-t)/(n-t)),Wo=e=>{const t=Ri(e);return t*t*(3-2*t)},U1=e=>{const t=Ri(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Iy=e=>1-(1-Ri(e))**3;function $2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function PV(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Ri(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const da=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function TV(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const bw=(1+Math.sqrt(5))/2,DV=(()=>{const e=[];for(const t of[-1,1])for(const n of[-bw,bw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),bi=e=>DV[e],Xv=(()=>{const e=(r,s)=>{const i=bi(r),a=bi(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function NS(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Fc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],_o=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Yr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],N1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],QS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],A0=e=>Yr(e,1/(Math.hypot(...e)||1));function xw(e,t,n,o){const r=Fc(e,t),s=Math.cos(o),i=Math.sin(o);return _o(t,_o(_o(Yr(r,s),Yr(QS(n,r),i)),Yr(n,N1(n,r)*(1-s))))}function qy(e,t){const[n,o,r]=Xv[e],s=[bi(n),bi(o),bi(r)].map(c=>NS(c,t.a)),i=A0(_o(_o(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function BV(e,t,n,o,r,s){const i=qe.petale,[a,c,u]=Xv[e],[f,d,h]=[bi(a),bi(c),bi(u)].map(O=>NS(O,t.a)),p=(O,V)=>{const J=Yr(_o(O,V),.5);return Yr(J,1+(1/Math.hypot(...J)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),x=O=>[t.cx+O[0]*t.r*t.sx,t.cy+O[1]*t.r*t.sy],M=(O,V,J)=>{const Z=A0(QS(Fc(V,O),Fc(J,O)));return N1(Z,_o(_o(O,V),J))<0?Yr(Z,-1):Z},b=Math.floor(da(e+.5)*3)%3,[A,w,L]=b===0?[f,d,h]:b===1?[d,h,f]:[h,f,d],E=A0(Fc(w,A)),k=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*da(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*da(e+.8)));let T=i.angle*o+k;Math.hypot(...xw(L,A,E,.1))<Math.hypot(...L)&&(T=-T);const P=O=>{const V=Fc(O,A),J=Fc(V,Yr(E,N1(V,E)));return xw(_o(O,Yr(J,i.pointe*s+i.effile*o)),A,E,T)},[S,R,B,F,I,$]=[f,d,h,m,g,y].map(P),_=(O,V,J)=>({pts:[x(O),x(V),x(J)],n:M(O,V,J)});return{faces:[_(S,F,$),_(F,R,I),_($,I,B),_(F,I,$)],bord:[S,F,R,I,B,$].map(x),bord0:[f,m,d,g,h,y].map(x),n:A0(_o(_o(f,d),h))}}function jS(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function vw(e){return 1-(1-Wo(Fo(Math.min(e,de.monte[1]),de.monte)))**1.65}function gu(e,t){const n=vw(t),o=1-n,r=Math.min(t,de.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:de.rayonLache+(e.rayon-de.rayonLache)*U1(Fo(t,de.serre)),sx:1,sy:1,a:.03*r+2.4*vw(r)}}function Mw(e,t){if(t<0||t>=de.casse)return null;const n=gu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function ww(e,t){const n=gu(e,t);return[n.cx,n.cy]}const wm=e=>e-de.pose[0];function _y(e){const t=wm(e);if(t<=0)return 0;const n=e-(de.casse-2*qe.souffle.periode);return Wo(t/qe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/qe.souffle.periode))}function RV(e,t){const n=wm(t),o=n<=0?0:Wo(n/qe.murmure.entree);let r=0,s=0,i=0;for(const a of qe.murmure.vagues){const c=a.tour*n+a.ph,u=A0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=N1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=qe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function FV(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function $V(e,t){const n=n1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function IV(e,t){const n=de.escortes,[o,r]=e.p0,s=$V(n,t),i={...gu(e,de.pose[1]),cx:o,cy:r,r:de.rayonLache},a=c=>{const u=qy(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return Xv.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:de.pose[0]+(de.pose[1]-de.pose[0])*u/(n-1),col:s[u]}))}function GS(e,t,n,o){const r=wm(o),s=Wo((o-t.arrivee)/12),i=.42+.58*U1(Fo(o,de.ferme)),a=Iy((o-t.arrivee)/qe.nait),c=(qe.petale.min+(1-qe.petale.min)*_y(o))*s,u=BV(t.f,n,s,c,r,s),f=u.bord0.reduce((y,x)=>[y[0]+x[0]/6,y[1]+x[1]/6],[0,0]),[d,h,p]=RV(u.n,o),m=1+(qe.souffle.ampl*_y(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*qe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*qe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Wo(r/qe.chaos.entree)*s;u.faces.forEach((x,M)=>{const b=x.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*da(A))+6.28*da(A+.3))+.4*Math.sin(r*(.11+.05*da(A+.7))+6.28*da(A+.9)),L=Math.max(0,w-qe.chaos.seuil)/(1-qe.chaos.seuil)*y*qe.chaos.ecart,E=[(x.pts[0][0]+x.pts[1][0]+x.pts[2][0])/3,(x.pts[0][1]+x.pts[1][1]+x.pts[2][1])/3];let k=E[0]-f[0],T=E[1]-f[1];(M===3||Math.hypot(k,T)<.5)&&(k=f[0]-n.cx,T=f[1]-n.cy);const P=Math.hypot(k,T)||1,S=k/P*L,R=T/P*L;(b?e.dos:e.devant).push({pts:x.pts.flatMap(B=>{const F=g(B);return[F[0]+S,F[1]+R]}),col:t.col,a:Ri(2*a),dos:b})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function qV(e,t,n){const o={dos:[],devant:[]};if(n>=de.casse||!e.escortes.length)return o;const r=gu(t,n);for(const s of e.escortes)n>=s.arrivee&&GS(o,s,r,n);return o}function _V(e,t,n){const o=de.casse-1,r=gu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=GS(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function OV(e){const t=qe.feuille;e.t++;const n=Wo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=qe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function zS(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function UV(e,t){const n=qe.rond;e.touche&&(e.x-=e.vent*Wo(e.t/45));const o=zS(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],L=o[(A+1)%r];o.push([(w[0]+L[0])/2,(w[1]+L[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,x=i[1]-e.y,M=d*c+g*h,b=d*u+g*p;e.spin+=n.rotation*n.spin*(y*b-x*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function NV(e,t,n,o){const r=wm(n);if(n>=de.casse||r<=10)return;const s=qe.miette,i=n-(de.casse-2*qe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%qe.souffle.periode===qe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=gu(t,n),u=1+qe.souffle.ampl*_y(n),f=e.escortes.filter(d=>n>=d.arrivee&&qy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=qy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function QV(e,t,n,o,r){Number.isFinite(o)&&NV(e,n,o,r),o===de.casse&&e.escortes.length&&_V(e,n,r);for(const i of e.feuilles)OV(i),e.rond&&UV(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=qe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function jV(e,t){const n=[];for(const o of e.feuilles){const r=zS(o).flat(),s=PV(o.teinte,o.col,Wo(o.t/20));n.push({pts:r,col:s,a:Ri((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:TV(o.x,o.y,o.s,o.rot),col:o.col,a:Ri((t.hauteur-6-o.y)/40)});return n}function GV(e,t,n,o){const r=jS(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<de.casse){if([s.cx,s.cy]=ww(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<de.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<de.monte[0]?[0,0]:[-.3,-.9],s.peur=t<de.monte[0]?.35*Fo(t,[0,de.ferme[1]]):0,t>=de.monte[0]&&t<de.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Fo(t,[de.monte[0],de.arret[0]]))),t>=de.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=de.elan[0]){const x=U1(Fo(t,de.elan));s.th=n.th+$2(n.th,r.thTouche)*x,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),b=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*b],w=[A[0]-M*4*x-b*6*x,A[1]-b*4*x+M*6*x];let L=w;if(t>=de.touche[0]){const E=Iy(Fo(t+1,de.touche));L=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=de.touche[1]&&(s.peur=.6*Wo(Fo(t,[de.touche[1],de.casse]))),s.q={libre:!0,K:L,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=ww(r,de.casse),f=de.lance[1]-de.casse,d=de.casse+f,h=[u[0],u[1]+qe.pese/2*f*f],p=x=>r.thTouche+$2(r.thTouche,Math.PI/2)*(1-.88**x),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const x=t-de.casse;m.cx=u[0],m.cy=u[1]+qe.pese/2*x*x,m.th=p(x),m.sx=1,m.sy=1}else{const x=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),b=Math.max(1,M-a),A=(M-a)*Math.cos(.45*x)*Math.exp(-x/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),L=Math.exp(-x/14);let E=c+L*((w-c)*Math.cos(.24*x)+.22*Math.sin(.24*x));const k=U1(Fo(t,de.raccord));E+=(c-E)*k;const T=a+A*(1-k);m.cx=i[0]+T*Math.sin(E),m.cy=i[1]+T*Math.cos(E);const P=Math.PI/2-E;m.th=P+$2(P,p(f))*.65**x;const S=A*(1-k)/b;m.sx=1+.1*Math.max(0,S)-.05*Math.max(0,-S),m.sy=1-.06*Math.max(0,S)+.04*Math.max(0,-S)}const g={...o.q};if(t<de.lance[1]){const x=Iy(Fo(t+1,de.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*x,r.touche[1]+(i[1]-r.touche[1])*x],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Wo(Fo(t,de.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Wo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const xf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ct=(e,t,n)=>e+(t-e)*n,mt=e=>{const t=xf(e);return t*t*(3-2*t)},kt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Wc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(mt(e/n),mt((t-e)/n)),Aw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,zV=e=>Math.min(Aw((e%197+197)%197),Aw((e%431+431)%431-14)),Am=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function VS(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function JS(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function Cw(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Fu=3,$u=20,Q1=3.5,VV=Yn.debut,JV=Yn.arrivee,xs=Yn.vitrail.debut,vf=xs+Yn.vitrail.duree,WV=128,WS=e=>e>=vf?e-(vf-WV):e,Kv=e=>e>=xs&&e<vf;function Cm(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function qo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:Q1,ext:1,extTours:1,ondule:0,ph:0,...t}}function Qs(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function Mf(e,t){if(Kv(t))return GV(e,t-xs,Mf(e,xs-1),Mf(e,vf));const n=WS(t),o=Cm(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=kt(f,0,10);return Qs(o,s,d,ct(24,i,mt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=qo(s,{tours:2.5,R:2.6-.5*kt(f,0,12)}),o.peur=.3*(1-mt(f/30)),o.reg=Am(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Wc(f,20,6);return Qs(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-mt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=qo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=mt(f/14);return Qs(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=qo(s,{tours:ct(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*mt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=mt((f-9)/5);return o.q={...qo([ct(h[0],s[0],p),ct(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Qs(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=qo(s,{tours:1.5,extTours:mt(f/6),R:2.4}),o.peur=ct(.9,.2,mt(f/22)),o.reg=[0,-1],o.oG=1-.95*kt(f,26,33),o.oD=1-.95*kt(f,29,36),o}if(n<266+Fu*$u){const f=n-266,d=Math.floor(f/$u),h=f%$u/$u,p=d%2?1:-1,m=c-4,g=(m-i)/Fu,y=(Q1-1.5)/Fu,x=mt(h/.6),M=m-g*(d+x);Qs(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const b=kt(h,.6,1);return o.sx=1-.06*b,o.sy=1+.04*b,o.q=qo(s,{tours:1.5+y*(d+x),R:ct(2.4,2.1,(d+x)/Fu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+Fu*$u);return Qs(o,s,0,i),o.sx=1+.04*kt(u,0,6)-.05*kt(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*kt(u,1,14),o.q=qo(s),o.reg=[0,0],o}function HV(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=Cw(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:VV,v:0,pose:Cm(),fumee:[],rnd:o,vitrail:FV(),chemin:null,rndVerre:Cw(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Hc(r),r}function YV(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Yn.suitGeste?e.geste:e.geo.centre}function XV(e){let t=0;for(const n of e.inclins)t+=n.a*Wc(e.v-n.v0,n.d,10);return t}function HS(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function KV(e){const t=Cm(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=zV(n),t.reg=e.regard,e.reduit)return Qs(t,r,0,o.tige),t.q=qo(r,{tours:Q1}),t.rieur=e.content||e.reactions.some(g=>ZV(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=XV(e),c=o.tige,u=2.1,f=Q1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=kt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const x=mt(y/6);c+=2.5*x,t.sx*=1+.06*x}else if(y<28){const x=(y-6)/22;c+=-12*Math.sin(Math.PI*x)+2.5*(1-mt(x*4)),t.sx*=1+.07*Math.sin(Math.PI*x)}else if(y<38){const x=kt(y,28,38);c+=3*x,t.sx*=1+.08*x,t.sy*=1-.05*x}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const x=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*x,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*xf(y/2)),c+=2*kt(y,0,8),t.peur=Math.max(t.peur,.75*xf(y/2)*(1-mt((y-4)/18))),u-=.3*kt(y,2,22);const x=Wc(y-22,66,14);a-=.26*x,t.oD=Math.min(t.oD,ct(1,.58,x));const M=y-26;M>=0&&M<50&&(t.doute=.55*Wc(M,50,8),t.douteY=2*mt(M/12))}else if(g.type==="penche"&&y<80){const x=Wc(y,76,16);a+=.22*x;const M=kt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const x=kt(y,34,42)+kt(y,68,76);c+=3*x,t.sx*=1+.08*x,t.sy*=1-.05*x,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Wc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const x=kt(y,0,26);c+=2*x,t.sy*=1-.04*x,t.oG=Math.min(t.oG,1-.35*x),t.oD=Math.min(t.oD,1-.35*x),a+=.12*(kt(y,34,52)+kt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=mt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=ct(u,1.8,m),f+=.8*m,t.sx=ct(t.sx,.965,m),t.sy=ct(t.sy,1.02,m),t.oG=ct(t.oG,.72,m),t.oD=ct(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<HS(g.type))&&(t.rieur=1),Qs(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=qo(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function ZV(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function eJ(e){const t=Cm(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=mt(n/8);return t.cx=ct(r.cx,i[0],a),t.cy=ct(r.cy,i[1],a),t.th=ct(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=qo(s)),t.reg=Am(o[0]-t.cx,o[1]-t.cy),t}if(n<Yn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=mt((n-8)/48),f=VS(i,a,c,o,u),d=JS(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=ct(ct(Math.PI/2,h,mt((n-8)/10)),0,mt((u-.75)/.25));const p=kt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-mt((n-10)/16);return s&&m>0&&(t.q=qo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Hc(e){if(e.mode==="arrivee"){const t=Mf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?eJ(e):KV(e)}function xi(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Oy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Ca(e,t=.3){return(e.rnd()-.5)*2*t}function Dh(e,t,n,o){xi(e,[t.cx+Ca(e,3),t.cy+12],n+Ca(e),o+Ca(e),{vie:20,r0:2.2,a:.32})}function kw(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();xi(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function tJ(e,t){if(e.t<xs&&e.t%3===0){const o=Oy(t);xi(e,[o[0],o[1]+Ca(e,1.5)],-.5,0)}if(Kv(e.t))return;const n=WS(e.t);n===150&&xi(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Dh(e,t,0,1.3),(n===328||n===332||n===336)&&xi(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function nJ(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Dh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?kw(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Dh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Dh(e,t,.2,1),o===76&&kw(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&xi(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function oJ(e,t){const n=e.retourU;if(n>=9&&n<13&&xi(e,Oy(t),-1.3*Math.cos(t.th)+Ca(e),-1.3*Math.sin(t.th)+Ca(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Oy(t);xi(e,[o[0],o[1]+Ca(e,1.5)],-.6,0)}}function Lw(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-xs:1/0;if(t===0&&!e.vitrail.choisi){const n=Mf(e.geo,xs-1),o=Mf(e.geo,vf);e.chemin=jS(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=IV(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||QV(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function rJ(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<HS(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=YV(e),o=e.pose,r=n==="joueur"?[0,0]:Am(n[0]-o.cx,n[1]-o.cy);e.regard=[ct(e.regard[0],r[0],.3),ct(e.regard[1],r[1],.3)]}function sJ(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-xs;if(t<Yn.vitrail.ferme[1])return null;const n=Mw(e.chemin,t);if(!n)return null;const o=Mw(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function iJ(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&Lw(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=JV?(e.mode="vie",e.regard=[0,0],e.pose=Hc(e)):(e.pose=Hc(e),tJ(e,e.pose)),Lw(e)):e.mode==="vie"?(rJ(e),e.pose=Hc(e),nJ(e,e.pose)):(e.retourU++,e.retourU>=Yn.retour&&(e.mode="fini"),e.pose=Hc(e),e.mode==="retour"&&oJ(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,YS(e)):e.attente--))}function YS(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Hc(e)}function aJ(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function XS(e,t){e.geste=t,e.gesteDepuis=e.v}function cJ(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Yn.retour-1;o<0?YS(e):e.attente=o}function lJ(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=nt,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=nt,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=nt,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function uJ(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=W,Jp(e,t.queue),e.fill(),lJ(e,t),e.restore()}function fJ(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const b=M/h,A=VS(i,u,f,a,b),w=JS(i,u,f,a,Math.min(.999,Math.max(.001,b))),L=Am(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*b)*Math.sin(b*7-o.ph);d.push({x:A[0]+L[0]*E,y:A[1]+L[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let b=1;b<=M;b++){const A=b/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=xf(1-(c-13)/60,.55,1),y=M=>d[M].helice?ct(1.3,2.4,xf((m-1-M)/10)):ct(3,2.4,M/h)*ct(1,g,Math.sin(Math.PI*M/h)),x=(M,b,A)=>{const w=d[M-1],L=d[M];e.strokeStyle=A,e.lineWidth=b,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(L.x,L.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const b=d[M];b.helice&&b.devant||x(M,y(M),W)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const b=`rgb(${Tr().join(",")})`;e.strokeStyle=b,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=W,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&x(A,y(A)+1,b);for(let A=h+1;A<p;A++)d[A].devant&&x(A,y(A),W)}}function dJ(e,t){e.fillStyle=Ke;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function hJ(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=W,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function I2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Gx(t.col),e.fill(),e.globalAlpha=1}}function pJ(e,t){const n=t.pose;dJ(e,t);const o=t.mode==="arrivee"&&Kv(t.t)&&t.chemin?qV(t.vitrail,t.chemin,t.t-xs):null;if(o)for(const r of o.dos)I2(e,r);if(fJ(e,n,t.geo.K0[1]),uJ(e,n),hJ(e,n),o)for(const r of o.devant)I2(e,r,s8.devant);for(const r of jV(t.vitrail,t.geo))I2(e,r)}const ii=16,mJ=30,KS=e=>Math.max(ii,Math.min(mJ,Math.floor(e)));let Xt=null,Ct=null,ai=null,Uy=null,Ny=[0,0];function gJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function bd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function ZS(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function yJ(){const e=bd();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function e9(e,t){const n=bd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function t9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?e9(t.left+t.width/2,t.top+t.height/2):null}function j1(e){if(!Xt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=e9(e.clientX,e.clientY);t&&XS(Xt,t)}function n9(){if(!Xt)return;const e=t9(document.activeElement);e&&XS(Xt,e)}function bJ(e){Xt&&aJ(Xt,e.signal,t9(e.cible))}function xJ(e){if(!Ct||!ai)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=KS(e.top),o=Math.round(e.width+2*ii),r=Math.round(e.height+ii+n),s=`${e.left-ii}px`,i=`${e.top-n}px`;Ct.style.left!==s&&(Ct.style.left=s),Ct.style.top!==i&&(Ct.style.top=i),(Ct.width!==Math.round(o*t)||Ct.height!==Math.round(r*t))&&(Ct.width=Math.round(o*t),Ct.height=Math.round(r*t),Ct.style.width=`${o}px`,Ct.style.height=`${r}px`),ai.setTransform(t,0,0,t,t*ii,t*n)}function vJ(){const e=Xt;if(!e)return;const t=bd();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){yu();return}if(ai&&Ct){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};xJ(n);const o=KS(n.top);ai.clearRect(-ii,-o,n.width+2*ii,n.height+ii+o),pJ(ai,e),jx(ai)}}function MJ(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=bd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const o9=Ui({step(){Xt&&(Xt.vitrail.rond=Xt.vitrail.feuilles.length?MJ():null,iJ(Xt))},draw:vJ});function wJ(){const e=Xt?sJ(Xt):null;return e?{...e,x:e.x-Ny[0],y:e.y-Ny[1]}:null}function AJ(e,t){yu();const[n,o]=ZS();Ny=[n,o];const{w:r,h:s}=yJ(),i=lu()?Yn.coinTel:Yn.coin,a=bd()?.r.top??125;Xt=HV({F:[e+n,t+o],K0:[i,.75],tige:Yn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:gJ()}),l.spectateur=!0,Ct=document.createElement("canvas"),Ct.className="zspectateur",Ct.setAttribute("aria-hidden","true"),document.body.appendChild(Ct),ai=Ct.getContext("2d"),Uy=Y.ecouter(bJ),document.addEventListener("pointerdown",j1,{capture:!0,passive:!0}),document.addEventListener("pointermove",j1,{capture:!0,passive:!0}),document.addEventListener("keydown",n9,{capture:!0}),o9.start()}function CJ(e,t,n){if(!Xt)return;if(!(n>0)){yu();return}const[o,r]=ZS();cJ(Xt,[e+o,t+r],n/1e3*60)}function yu(){o9.stop(),Uy?.(),Uy=null,document.removeEventListener("pointerdown",j1,{capture:!0}),document.removeEventListener("pointermove",j1,{capture:!0}),document.removeEventListener("keydown",n9,{capture:!0}),Ct?.remove(),Ct=null,ai=null,Xt=null,l.spectateur=!1}const sn=nB;function Ew(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const q2=e=>Math.abs(e)<.001?0:e;function _2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=q2(t.bx*sn.amorti),t.by=q2(t.by*sn.amorti),t.bs=q2(t.bs*sn.amorti))}function kJ(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=sn.amorti,n.by*=sn.amorti,n.bs*=sn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function LJ(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*sn.biais*Math.abs(m)*i,f+=h*g*sn.biais*Math.abs(m)*i,[u,f]}function EJ(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<sn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+sn.epaisseur+o.s*.5;if(a>=c+sn.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=LJ(d,h,u,f,a,c),g=Ew(o);g.bx+=p*sn.prise,g.by+=m*sn.prise,g.bs+=z((p*-f+m*u)*sn.prise*sn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(sn.sortieMax,c-a);if(r!==null){const m=Ew(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const wf=e=>{const t=z(e,0,1);return t*t*(3-2*t)},Qy=e=>1-(1-z(e,0,1))**3;function SJ(e,t){const n=z(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const r9=2.5*dn.depassement;function PJ(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(dn.etalement*z(o,0,1))}function TJ(e){const t=dn.elan*dn.trajet/(3+r9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function DJ(e,t,n){const o=e.arc;if(!o)return;const r=z(t/dn.trajet,0,1),s=SJ(r,r9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Qy(r);const u=o.r0+(e.spin??.08)*dn.trajet*.6*Qy(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*wf((r-.6)/.4)}function s9(e){return 1-wf(e/dn.trajet)}function jy(e){const t=(e+3)/dn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:dn.tache*Qy(t),pigment:dn.pigment*.32*(1-wf(t*.9-.1)),eclat:1-wf(t*1.5)}}const i9=e=>e+dn.diffusion;function BJ(e,t){const n=dn.diffusion*.35;return wf((e-(t-n))/n)}function RJ(e){const t=e/dn.bondPas;return t<=0||t>=1?1:1+dn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Ln=[],ra=null,C0=null;function FJ(){const e=new URLSearchParams(location.search).get("defi");return Ml.find(t=>t===e)??null}function Sie(e){C0=e}function a9(){Ln=[],ra=null,C0=FJ()}function $J(){_i("sac"),Ln=Jt(Ml);const e=Ln[Ln.length-1];if(Ln.length>1&&e===ra){const t=Ie()*(Ln.length-1)|0;Ln[Ln.length-1]=Ln[t],Ln[t]=e}}function IJ(){return Ln.length||$J(),C0?(ra=C0,C0=null,Ln=Ln.filter(e=>e!==ra),ra):(ra=Ln.pop(),ra)}const Gy={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let ao=null,Dn=null,Qn=null,On=null,Uo=null,tn=null;const c9=1.2,l9=1.4;let G1=2.4,zy=0,u9=0,Vy=!1,f9={x:0,y:0};function qJ(){Dn=null}function _J(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Bh(e,t){return`${i8} ${e}px ${t}`}function Jy(e){try{e.letterSpacing=a8}catch{}}function OJ(e,t,n,o){try{const r=_J(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,JD));Jy(i),i.font=Bh(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*WD);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=Bh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Jy(i),i.font=Bh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const x=[];for(let b=1;b<d;b+=y)for(let A=1;A<f;A+=y)h[(b*f+A)*4+3]>120&&x.push([A-f/2,b-d/2]);if(!x.length)continue;const M=Math.abs(x.length-o);M<g&&(g=M,p=x,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function d9(){return n1[Math.random()*n1.length|0]}function UJ(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,f9={x:e.x,y:e.y},l.shards=[])}function NJ(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Wf(o,e))t.push([r,a,c,o.w??be]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??be]),t.push([r,s+i/2,s+a,o.w??be])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:d9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function QJ(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:z(m,c,n-c),y:z(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??d9()})}}function jJ(){if(!ao)return;const e=z(l.shards.length,170,460),t=OJ(l.injName,ao.w,ao.h,e);if(!t||!t.points.length){l.shards=[];return}G1=Math.max(1.6,t.step*.68),Dn={cx:ao.cx,cy:ao.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{Qn=document.createElement("canvas"),Qn.width=Math.round(t.pw*c9*n),Qn.height=Math.round(t.ph*l9*n),On=Qn.getContext("2d"),Uo=document.createElement("canvas"),Uo.width=Qn.width,Uo.height=Qn.height,tn=Uo.getContext("2d")}catch{Qn=null,On=null,Uo=null,tn=null}QJ(l.shards,t.points.length,l.width,l.height,f9);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=ao.cx+m[0],p.ty=ao.cy+m[1],p.keep=!0,p.cf=p.col??W,p.depart=PJ(m[0],c,Math.random()),p.pose=p.depart+dn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-ao.cy,d.x-ao.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}zy=u.reduce((f,d)=>Math.max(f,d.pose??0),0),Vy=y9(),u9=i9(zy)+(Vy?0:dn.bondPas)}const O2=new Map;function Sw(e,t){const n=`${e}${t?"+":""}`;if(O2.has(n))return O2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return O2.set(n,o),o}function h9(e,t,n,o){Jy(e),e.font=Bh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=W,e.fillText(t.txt,n,o)}function GJ(e){if(Dn){if(l.injPhase==="mot"){zJ(e,Dn);return}l.injPhase==="tirage"&&(e.save(),h9(e,Dn,Dn.cx,Dn.cy),e.restore())}}function zJ(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=jy(n-h.pose);if(p.pigment<=.005)continue;const m=Sw(h.cf??W,!1);if(!m)continue;const g=G1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=Sw("#000000",!0);if(!tn||!Uo||!On||!Qn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*c9,i=t.ph*l9,a=t.cx-s/2,c=t.cy-i/2,u=i9(zy);On.setTransform(1,0,0,1,0,0),On.clearRect(0,0,Qn.width,Qn.height),On.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=G1*jy(n-h.pose).rayon;p<=0||On.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=BJ(n,u);f>0&&(On.globalAlpha=f,On.fillStyle="#000",On.fillRect(0,0,s,i),On.globalAlpha=1),tn.setTransform(1,0,0,1,0,0),tn.globalCompositeOperation="source-over",tn.clearRect(0,0,Uo.width,Uo.height),tn.setTransform(r,0,0,r,0,0);const d=Vy?1:RJ(n-u);tn.translate(s/2,i/2),tn.scale(d,d),h9(tn,t,0,0),tn.globalCompositeOperation="destination-in",tn.setTransform(1,0,0,1,0,0),tn.drawImage(Qn,0,0),tn.globalCompositeOperation="source-over",e.drawImage(Uo,a,c,s,i)}function p9(){D("tiScoreSlot")?.classList.remove("on"),US(),l.tapArm=!1}function VJ(){D("tawInject")?.classList.add("on")}function JJ(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function WJ(){p9();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}ao={cx:r,cy:s,w:n,h:o}}let ka=0,ml=0,Af=!1;const HJ=t1.attente;function m9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function YJ(e,t,n){return Math.floor(m9(e,t)*X0(n))}function g9(){ka&&clearTimeout(ka),ml&&clearTimeout(ml),ka=0,ml=0}function y9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function b9(){ka&&clearTimeout(ka),ka=0,!(Af||!l.injecting)&&(Af=!0,D("tiScoreSlot")?.classList.add("on"),nc.onStake(Math.floor(l.souffle),Math.max(1,l.mult),X0(EV())))}function XJ(e){Af&&lt.setMult(X0(e))}function KJ(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(kV(XJ),g9(),Af=!1,l.tapArm=!0,ka=setTimeout(b9,HJ))}function Pw(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function ZJ(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=z((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function Tw(e){const t=wJ();t&&EJ(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?s9(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function eW(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/zD);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=GD&&(l.relic=null,NJ(),AJ(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)Pw(n,.994,e,t),_2(n);if(Tw(null),l.injT>=VD){WJ();const n=IJ();l.chosenKey=n,l.injName=Gy[n].toUpperCase(),jJ(),p9(),VJ(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){ZJ(o,n),_2(o);continue}const r=o.depart??0;if(n<r){Pw(o,.95,e,t),_2(o);continue}o.arc||TJ(o),DJ(o,n-r,G1),kJ(o,s9(n-r)),o.a=jy(n-(o.pose??0)).eclat}Tw(n),n>=u9&&(l.shards=[],Qn=null,On=null,Uo=null,tn=null,ao=null,KJ())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<r8),l.injPhase!=="tirage"}function tW(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=LV();b9(),l.mise=YJ(l.souffle,l.mult,e);const t=lt.valider(l.mise),n=l.chosenKey,o=()=>{if(ml=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){ml=setTimeout(o,400);return}nc.onLaunch(n,e)}},r=y9()?0:rt.lancer+(t?TS:0);return r>0?ml=setTimeout(o,r):o(),!0}function x9(){g9(),US(),Af=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,ao=null,Dn=null,Qn=null,On=null,Uo=null,tn=null}function nW(){const e=D("tawCanvas");if(!Dn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Dn.txt,fs:Dn.fs,fam:Dn.fam,weight:i8,track:a8,x:t.left+Dn.cx,y:t.top+Dn.cy}}catch{return null}}const We={active:!1,dx:0,dy:0,cote:0},Cf=Math.PI/180;function v9(e,t){const n=e*Cf,o=t*Cf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function M9(e,t){const n=t*Cf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function w9(e){return{pitch:Math.atan2(e.y,e.z)/Cf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Cf}}function Wy(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Hy(e){const t=(Math.abs(e)-ca.mort)/ca.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),ca.courbe)}function oW(e,t){let n=Hy(Wy(e.roll,t.roll)),o=Hy(Wy(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function A9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function C9(){return(Math.round(A9())%360+360)%360}const Ol=new Map;let Dw=null,sa=[],Bw=0;function k9(){Ol.clear(),sa=[],We.dx=0,We.dy=0,We.cote=0}function rW(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function Rh(e){D("taw")?.classList.toggle("prise",e)}function sW(e,t,n=performance.now()){if(e===null||t===null)return;const o=C9(),r=w9(M9(v9(e,t),o));o!==Dw&&(Dw=o,sa=[],We.dx=0,We.dy=0,We.cote=0,Rh(!1));let s=Ol.get(o);if(!s){if(sa.length||(Bw=n,Rh(!0)),sa.push(r),n-Bw<ca.prise){Rw();return}s=rW(sa),Ol.set(o,s),sa=[],Rh(!1)}const i=oW(r,s);We.dx+=(i.dx-We.dx)*ca.lissage,We.dy+=(i.dy-We.dy)*ca.lissage,We.cote+=(Hy(Wy(r.roll,s.roll))-We.cote)*ca.lissage,Math.abs(We.dx)<.02&&(We.dx=0),Math.abs(We.dy)<.02&&(We.dy=0),Math.abs(We.cote)<.02&&(We.cote=0),Rw()}function Rw(){We.active||(We.active=!0,D("taw")?.classList.add("tilt"))}let Fw=!1,$w=!1,Ji=null;const z1=new Set;function Iw(){$w||($w=!0,window.addEventListener("deviceorientation",iW))}function iW(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(z1.size){const n=w9(M9(v9(e.beta,e.gamma),A9()));for(const o of z1)o(n,t)}sW(e.beta,e.gamma,t)}function V1(){if(Ji)return Ji;if(typeof matchMedia!="function"||!matchMedia(Jf).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(Iw(),Ji=Promise.resolve(!0),Ji):(Ji=t.call(e).then(n=>(n==="granted"&&Iw(),n==="granted")).catch(()=>(Ji=null,!1)),Ji)}function L9(e){return z1.add(e),()=>z1.delete(e)}function aW(e){Ol.clear(),Ol.set(C9(),{...e}),sa=[],Rh(!1)}function E9(){return Ol.size>0}function cW(){if(Fw||(Fw=!0,!matchMedia(Jf).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){V1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||V1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Sn={u:!1,d:!1,l:!1,r:!1},Pn={active:!1,dx:0,dy:0};function lW(){let e=0,t=0,n=0;const o=Sn.l||Sn.r||Sn.u||Sn.d;return Pn.active?(e=Pn.dx,t=Pn.dy,n=e):o||!We.active?(Sn.l&&(e-=1),Sn.r&&(e+=1),Sn.u&&(t-=1),Sn.d&&(t+=1),n=e):(e=We.dx,t=We.dy,n=We.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function km(){Sn.u=!1,Sn.d=!1,Sn.l=!1,Sn.r=!1,Pn.active=!1,Pn.dx=0,Pn.dy=0}function qw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let _w=!1;function uW(e){_w||(_w=!0,sr(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return KE(),t.preventDefault(),!0;const n=qw(t);return n?(Sn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=qw(t);n&&(Sn[n]=!1)}),cx(km),cW(),dW(),fW(e),hW(e))}function fW(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function dW(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(Pn.dx=0,Pn.dy=0):(Pn.dx=u/d,Pn.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}Pn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,Pn.active=!1,Pn.dx=0,Pn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function hW(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():KE()})}function xc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:tC()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(Qz(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,ed(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:fx})),l.lives<=0?(nc.onDeath(),!0):!1)}function pW(){const e=Math.floor(l.souffle);l.souffle=0,zu(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:fx}),l.mult>1&&(l.mult=1,ed(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,nc.onDeath()}function mW(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*fR(V0())*R8(l.width)*hI(),l.targetGap=z(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function gW(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*Ll(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function yW(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*Ll(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<cn+s?(a=2*(cn+s)-a,r<0&&(r=-r)):a>t-cn-s&&(a=2*(t-cn-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||ps(u)||Pr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??be;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=z(i,d[0],d[2]),p=z(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let x,M;if(y>1e-4){const A=Math.sqrt(y);x=m/A,M=g/A;const w=s-A;i+=x*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,L=a-d[1],E=d[3]-a,k=Math.min(A,w,L,E);k===A?(x=-1,M=0,i=d[0]-s):k===w?(x=1,M=0,i=d[2]+s):k===L?(x=0,M=-1,a=d[1]-s):(x=0,M=1,a=d[3]+s)}const b=o*x+r*M;b<0&&(o-=2*b*x,r-=2*b*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&gC(e)}const js={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function bW(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*js.ecart+0,y:l.birdY+t*js.ecart+o,vx:e*js.elan,vy:t*js.elan,life:js.vie,maxLife:js.vie,r0:2,a:.26,glycine:n})}function Ow(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=lW();w_(e,t,n);const r=!l.apercu&&!l.dlLock&&(!la()||Ug())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const b=e/n,A=t/n,w=hi*(l.injecting?.45:1)*Math.min(1,n),L=b<0?lR(l.currentSpeed*l.slowMul):1,E=l.birdX,k=l.birdY;l.birdX=z(l.birdX+b*w*L,De,l.width-De),l.birdY=z(l.birdY+A*w,cn+De,l.height-cn-De),s=(l.birdX-E)/(hi*L),i=(l.birdY-k)/hi}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=yR(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=xR();r&&l.smokeTimer%js.tous===0&&s<-.35&&bW(1,0,c),AG(),vG();for(const b of l.smoke)b.vx===void 0?b.x-=Be.derive:(b.x+=b.vx-(b.derive??js.derive),b.y+=b.vy??0,b.vx*=.9,b.vy=(b.vy??0)*.9),b.life--;l.smoke=l.smoke.filter(b=>b.life>0),bG(r,i,c),sz(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/hx),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!Cl("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/eB)),!l.injecting&&!l.dlLock&&!Cl("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/tB)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?d0.relique:l.slowActive?d0.ralenti:1;if(l.frein=pR(l.frein,u),l.slowMul=l.frein*l.bouVit,mW(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting){if(MI(),wI(pW))return!1;BG(),TQ(),QQ(o)}em(),ak();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const b=z((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(BD-1)*b*l.tn.fade}const d=f*l.bouVit*aR(l.width,l.height)*(l.apercu?ND:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),kI();const h=l.progress+cR(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*UD),g=!l.injecting&&!wx(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!T4());g&&!l1(l)&&ek.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=jD&&(SG(),l.relicTimer=o8)),y&&l.mult<dg&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(PG(),l.braiseTimer=qD)),l.spawnTimer<=0&&(!l.injecting&&WF()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!FG()&&!la()&&!T4()&&(l.svPhase==="salve"?UG():XF()),l.spawnTimer=l.svPhase==="salve"?$G(m):m));for(const b of l.obs)if(b.pvx=b.x,b.pvy=b.t==="couloir"||b.t==="gate"?b.cy??0:b.y??0,b.ar&&!b.tnFree)gW(b);else if(b.bouncy)yW(b);else if(b.libre){const A=(b.plaqT??0)>0?l.tnScroll:Ll(b.x);b.x+=((b.vx0??0)-l.currentSpeed*A)*l.slowMul,b.y=(b.y??0)+(b.vy0??0)*l.slowMul,b.vx0=(b.vx0??0)*.988,b.vy0=(b.vy0??0)*.988,b.tnR=(b.tnR??0)+(b.om??0)*l.slowMul,b.om=(b.om??0)*.995,b.t==="dislo"&&(b.rotA=(b.rotA??0)+(b.omA??0)*l.slowMul,b.rotB=(b.rotB??0)+(b.omB??0)*l.slowMul)}else{let A=-l.currentSpeed*(b.t==="couloir"?l.tnScroll:Ll(b.x)),w=0;b.vx0&&(A+=b.vx0,b.vx0*=.93,Math.abs(b.vx0)<.05&&(b.vx0=0)),b.vy0&&(w=b.vy0,b.vy0*=.93,Math.abs(b.vy0)<.05&&(b.vy0=0)),b.x+=A*l.slowMul,b.y=(b.y??0)+w*l.slowMul}if(UF(),CI(),AI(),YG(),dI()&&TN(),l.obs=l.obs.filter(b=>b.dead?!1:b.ar&&!b.tnFree?b.phase!=="done":b.x>-80&&b.x<l.width+80),!l.injecting&&!la()){for(const b of l.obs)if(!(b.dead||b.inerte||ps(b)||Pr(b))){if(b.t==="gate"){if(lr(b,()=>Nv(b))&&xc())return!1;const A=b.cy??0,w=b.gap??0,L=b.w??be;if((b.flash??0)>0&&(b.flash=(b.flash??0)-1),!b.scored&&b.x+L/2<=l.birdX)if(b.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>A-w/2&&l.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;l.progress+=E,l.souffle+=E,b.flash=16,l.floats.push({x:b.x+L/2,y:A,t:`+${E}`,life:42,col:Ba}),b.series&&(b.series.ok>=0&&b.series.ok++,b.sLast&&b.series.ok===b.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:b.x+L/2,y:A-22,t:"+50",life:60,col:Ba}),Pz()))}else b.series&&(b.series.ok=-1)}else if(b.t==="batt"){if(lr(b,()=>LG(b))&&xc())return!1}else if(b.t==="couloir"){if(lr(b,()=>Qv(b))&&xc())return!1;!b.passe&&b.x+(b.w??be)<=l.birdX&&(b.passe=!0,l.couloirsPassed++)}else if(b.t==="bomb"){if(b.life=(b.life??0)+1,lr(b,()=>rw(b,7))&&xc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const A=[4,3,4];wg(b).map((L,E)=>[(A[E]??4)*Math.cos(L),(A[E]??4)*Math.sin(L)]).forEach((L,E)=>{b.nested&&E===1?l.obs.push({t:"bomb",x:b.x,y:b.y??0,life:0,fuse:s5(b.x,L[0]),nested:!1,vx0:L[0],vy0:L[1],bouncy:!0,...d1("bomb")}):l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:L[0],vy0:L[1],bouncy:!0})})}}else if(b.t==="bombsq"){if(b.life=(b.life??0)+1,lr(b,()=>EG(b,8))&&xc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const A=[8.5,6,8.5];wg(b).map((L,E)=>[(A[E]??8.5)*Math.cos(L),(A[E]??8.5)*Math.sin(L)]).forEach((L,E)=>{if(b.nested&&E===1){l.obs.push({t:"bombsq",x:b.x,y:b.y??0,life:0,fuse:s5(b.x,L[0]),nested:!1,vx0:L[0],vy0:L[1],bouncy:!0,amort:.97,...d1("bombsq")});return}l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:L[0],vy0:L[1],bouncy:!0,amort:.97})})}}else if(b.t==="heart"){if(b.rare&&(b.battu=(b.battu??0)+1),lr(b,()=>rw(b,(b.s??0)*.5))){b.dead=!0;const A=l.lives<(b.rare?Cx:mo);A&&l.lives++,l.apercu||(l.cueillette={x:b.x,y:b.y??0,s:b.s??0,age:0,...b.rare?{rare:!0}:{}},A&&_I())}}else if(TG(b))DG(b);else if(lr(b,()=>HE(b))&&xc())return!1}}for(const b of l.floats)b.y-=.6,b.life--;l.floats=l.floats.filter(b=>b.life>0),Gz(),EF(),l.cueillette&&++l.cueillette.age>=Uz&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!la()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:x}=l;if(x&&!l.injecting){const b=l.currentSpeed*l.slowMul*l.tnScroll;if(x.x-=b,x.bob+=.11,x.rot+=.03,x.x<-30)l.braise=null;else if(Ev()&&tQ(x,b)||x.noir)nQ(x)&&(l.braise=null);else if(Dg(x))x.trem=(x.trem??0)+1,x.rot+=vr.vrille*x.trem/Math.max(1,vr.tremble),x.trem>=vr.tremble&&XC();else{const A=l.birdX-x.x,w=l.birdY-x.y,L=St+x.s*.7;A*A+w*w<L*L&&(l.braise=null,l.mult=Math.min(dg,l.mult+1),ed(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:Li}))}}else x&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(Dg(M))M.trem=(M.trem??0)+1,M.trem>=Fr.tremble&&KC();else{const b=l.birdX-M.x,A=l.birdY-M.y,w=St+M.s*.7;b*b+A*A<w*w&&l.dlPhase==="none"&&!Qi()&&!l1(l)&&nc.onRelicCaptured()}return e$(),zI(),eQ(),Dz(),uz(),vz(te()),Cz(te()),aq(),Qq(),eW()}let Uw=null,ia=null,Nw=!1;function Qw(e,t){t!==Nw&&(Nw=t,e?.classList.toggle("plie",t))}function xW(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==Uw&&(Uw=e,ia=e.getContext("2d")),!ia)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return ia.setTransform(s,0,0,s,0,0),ia.clearRect(0,0,o.width,o.height),ia.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Gs(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function Zv(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function jw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function Yy(e,t,n,o){if(o<=n||e.length<2)return[];const r=[jw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(jw(e,t,o)),r}function ur(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function vW(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=Zv(e);return Yy(e,r,0,r[r.length-1]*t)}function Gw(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function zw(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:ur([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function MW(e,t,n,o,r,s,i){const a=Math.min(o+ze,t.boite.x1+r),c=sd(e),u=[];for(let L=s;L<a;L+=3)u.push(L);for(const L of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])L+r>s&&L+r<a&&u.push(L+r);u.push(a),u.sort((L,E)=>L-E);const f=e.xBouche+r,d=z(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,x=-1;for(const L of u){const E=L-r;if(L>=f||E>=e.xBouche){y=m.length,x=g.length,m.push(...zw(h,r,d),...Gw(h,r,a).slice(1)),g.push(...zw(p,r,d),...Gw(p,r,a).slice(1));break}L>f-d||(m.push([L,od(e,n,E)]),g.push([L,rd(e,n,E)]))}const M=e.xPente-c+r,b=L=>L>=sm?L:0,A=b(z(M-s,0,i)),w=b(z(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:x<0?g.length:x}}function wW(e,t,n,o,r,s,i){const a=u=>Mk(t,u[0]-r,u[1]),c=t.grille?void 0:u=>n_(t,u[0]-r,u[1]);return Gq(AW(MW(e,t,n,o,r,s,i)),sm,!0,void 0,a,c)}function AW(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...ur(i,[0,-1],[1,0],o),...s(t,e.nH),...ur(a,[1,0],[0,1],r),...ur(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...ur(c,[-1,0],[0,-1],o),ur(i,[0,-1],[1,0],o)[0]]}function CW(e,t,n){const o=-ze,r=e+ze,s=-ze,i=t+ze,a=Math.max(0,n-ze),c=[[o,t/2],...ur([o,s],[0,-1],[1,0],a),...ur([r,s],[1,0],[0,1],a),[r,t/2]],u=Zv(c),f=u[u.length-1];return c.push(...ur([r,i],[0,1],[-1,0],a),...ur([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+ze-a+Math.PI*a/2}}function kW(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=CW(t,n,o),c=Zv(s),u=c[c.length-1],f=(1-r)*a,d=[Yy(s,c,f,i-f),Yy(s,c,i+f,u-f)];for(const h of d)Gs(e,h)}function LW(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),Qw(t,!1);return}e.style.display="block";const r=xW(e,t);if(!r||!ia)return;Qw(t,!0);const s=ia,{width:i,height:a}=l;s.strokeStyle=W,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=id(),h=o.ploie,p=Math.max(0,r.rayon-ze);if(c==="arrivee"){const m=te(),g=Math.min(l.dlXG,n.xBouche+l.dlS);Gs(s,wW(n,o,a,i,l.dlS,g,p));const y=m?1:ad(n);for(const x of o.murs){const M=Ek(y,x.rang);M<=.001||(s.globalAlpha=m?M:1,Gs(s,vW(x.base,m?1:M).map(([b,A])=>[b+l.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of L1(o,d,f))Gs(s,m);for(const m of o.murs)Gs(s,Ua(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)Gs(s,bk(g));const m=oe.sortie;Vw(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...L1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Ua(g.base,g.graine,d,f,h,10),g.graine])];if(u-oe.effondre<EW)for(const[g,y]of m)Gs(s,S9(g,y));l.lives>0&&u>=dr.recadre&&Vw(s,i,a,r.rayon,(u-dr.recadre)/(dr.recadreFin-dr.recadre));return}}const EW=120;function Vw(e,t,n,o,r){const s=tr(r/.45),i=tr((r-.4)/.45),a=Math.max(0,o-ze);if(i<=0&&s>0){const c=(t/2+ze-a)*s;for(const u of[-ze,n+ze])Gs(e,[[t/2-c,u],[t/2+c,u]])}i>0&&kW(e,t,n,o,i)}function S9(e,t){const n=Math.max(0,l.dlT-oe.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function SW(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){DW(e,t);return}let[o,r]=Oa(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=te()||!m?1:z(ad(m)*1.5,0,1)}else n==="porte"?i=tr((l.dlT/oe.porte-.35)/.65):n==="effondre"&&([o,r]=S9([[o,r]],.5)[0]);if(s<=.01)return;const a=va(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?W:nt,p=h===W?nt:W;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=nt,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=W,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const PW=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function TW(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=Ke,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function DW(e,t){const n=l.dlT,o=oe.sortie,r=te(),s=kk(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*tr(n/30):.7;TW(e,s.x,s.y,s.r,s.tourne,f,W,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...BW(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:va(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=z(i.k,0,1),e.fillStyle=W,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=va(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=va(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=Ke;for(const d of PW){const h=f+2+d.v*(1-(1-z(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=Ke,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function BW(e){const[t,n]=Oa(e,e.sortie);return{x:t,y:n}}const RW=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function FW(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=W,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=W,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=Ke;const i=a=>r[a];for(const[a,c,u]of RW){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Xy=dr,Ky=ni,Cn=(e,t)=>e[t];function $W(e,t){return pi.large*(1-t*(1-z((1-e)/.2,.35,1)))}const Zd=new Float32Array(Ro),eh=new Float32Array(Ro);function IW(e,t,n){const o=t.t;if(o>=Ky.retraitFin)return;const r=Cn(t.qx,0),s=Cn(t.qy,0),i=Cn(t.qx,Ro-1),a=Cn(t.qy,Ro-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<Xy.accroche?1:yt((o-Ky.lache)/8);for(let p=0;p<Ro;p++){const m=p/(Ro-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Zd[p]=Cn(t.qx,p)+u*g,eh[p]=Cn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Ro-1,p+1),x=Cn(Zd,y)-Cn(Zd,g),M=Cn(eh,y)-Cn(eh,g),b=Math.hypot(x,M)||1,A=m*$W(p/(Ro-1),d)/2;return[Cn(Zd,p)-M/b*A,Cn(eh,p)+x/b*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Ro;p++)e.lineTo(...h(p,1));for(let p=Ro-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function qW(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function P9(e,t,n,o){if(t.t<Xy.accroche||t.t>=Ky.mue+Xy.efface)return;e.save(),e.globalAlpha*=1-pF(t.t);const r=Cn(t.qx,0)-t.vuX,s=Cn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])qW(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,pi.large,o);e.restore()}function _W(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,IW(e,t,n),P9(e,t,!1,n),e.restore())}function OW(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,P9(e,t,!0,n),e.restore())}const UW="Esquive et retiens le chemin.",NW="Esquive et",Jw="retiens le chemin.";function Ww(e){return[...e.keys()].sort((t,n)=>e[t][0]-e[n][0]||e[t][1]-e[n][1])}function T9(e,t=e){const n=e.length,o=t.length,r=Math.max(n,o);if(!n||!o)return[];const s=Ww(e),i=Ww(t),a=[];for(let c=0;c<r;c++){const u=Math.floor(c*n/r),[f,d]=e[s[u]],[h,p]=t[i[Math.floor(c*o/r)]];a.push({tx:f,ty:d,tx2:h,ty2:p,enPlus:c>0&&u===Math.floor((c-1)*n/r),u:$e(11,c,1,0),v:$e(11,c,2,0),allume:$e(11,c,3,0),depart:$e(11,c,4,0),phase:$e(11,c,5,0)*Math.PI*2,taille:$e(11,c,6,0)})}return a}const th=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function eM(){const e=Za,t=e.de+e.allume,n=t+e.premiere,o=n+e.melange,r=o+e.tenue;return{allume:t,melange:n,forme:o,lu:r,fin:r+e.disperse}}function QW(e,t,n=!1){const o=Za,r=t*U,s=eM();if(r<o.de)return{mix:0,part:0,eclat:1,alpha:0};if(n){const d=r>=s.melange?1:0,h=r<s.lu?1:1-(r-s.lu)/o.disperse;return{mix:d,part:0,eclat:1,alpha:e.enPlus&&!d?0:Math.max(0,h)}}const i=e.enPlus?th((r-s.melange-e.allume*o.melange*.5)/(o.melange*.4)):th((r-o.de-e.allume*o.allume*.75)/(o.allume*.25)),a=th((r-s.melange-e.depart*o.melange*.3)/(o.melange*.7)),c=o.disperse*(1-o.ecart),u=s.lu+e.depart*o.disperse*o.ecart,f=th((r-u)/c);return{mix:a,part:f,eclat:1-f,alpha:i}}function U2(e,t,n,o,r,s,i=Za.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),u=1/(1+i*c);return{x:r+(e-r)*u,y:s+(t-s)*u,s:u}}function jW(e){const t=e*U,n=eM();return t>=Za.de&&t<n.lu}function GW(e){const t=document.createElement("p");t.className="sr-only tube-annonce",t.setAttribute("role","status"),t.textContent="",e.append(t);let n=null;return{poser(o){o!==n&&(n=o,t.textContent=o?UW:"")},retirer(){t.remove()}}}let Fh=null,Yu=null;function N2(e,t,n){const o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return{pts:[],demi:0};const s=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=s;const i=Math.ceil(r.measureText(e).width);o.width=i+4,o.height=Math.ceil(t*1.15+4),r.font=s,r.textAlign="center",r.textBaseline="middle",r.fillStyle="#000",r.fillText(e,o.width/2,o.height/2);const a=r.getImageData(0,0,o.width,o.height).data,c=[];for(let u=n/2;u<o.height;u+=n)for(let f=n/2;f<o.width;f+=n)a[(Math.floor(u)*o.width+Math.floor(f))*4+3]>128&&c.push([f-o.width/2,u-o.height/2]);return{pts:c,demi:o.width/2}}function zW(e){const t=Za,n=e.w*t.largeur,o=`${Math.round(e.h*t.corps)}|${Math.round(n)}`;if(Fh?.cle!==o){let r=Math.round(e.h*t.corps),s=N2(Jw,r,Math.max(2,r*t.pas));s.demi*2>n&&s.demi>0&&(r=Math.max(8,Math.floor(r*n/(s.demi*2))),s=N2(Jw,r,Math.max(2,r*t.pas)));const i=N2(NW,r,Math.max(2,r*t.pas));Fh={cle:o,etoiles:T9(i.pts,s.pts),demi:Math.max(i.demi,s.demi)}}return Fh}function VW(e,t,n){const o=ev(e,t);return{x:(te()?0:-n*U*q.derive)+o.x,y:o.y}}const Hw=(e,t)=>(e%t+t)%t,vc=8;function JW(e,t,n,o){const r=Za,s=t.age*U;if(s<r.de)return;const i=te(),a=eM();if(i&&s>=a.fin)return;const{etoiles:c}=zW(o);if(!c.length)return;const u=o.x+o.w/2,f=o.y+o.h*r.hauteur,d=VW(t,n,t.age),h=Math.round(a.lu/U);(t.age<h||Yu?.tube!==t)&&(Yu={tube:t,...d});const p=d.x-Yu.x,m=d.y-Yu.y,g=Array.from({length:vc},()=>new Path2D),y=Array.from({length:vc},()=>new Path2D);for(const M of c){const{mix:b,part:A,eclat:w,alpha:L}=QW(M,t.age,i);if(L<=.01)continue;const E=o.x+M.u*o.w,k=o.y+M.v*o.h,T={x:u+M.tx,y:f+M.ty,s:1},P={x:u+M.tx2,y:f+M.ty2,s:1},S=Math.sin(b*Math.PI),R={x:T.x+(P.x-T.x)*b+S*(M.u-.5)*30,y:T.y+(P.y-T.y)*b+S*(M.v-.5)*50,s:T.s+(P.s-T.s)*b},B=R.x,F=R.y,I=B+(E-B)*A+Math.sin(A*Math.PI)*(M.v-.5)*40,$=F+(k-F)*A,_=o.x+Hw(I+p*A-o.x,o.w),O=o.y+Hw($+m*A-o.y,o.h),V=.85+.15*Math.sin(s*5+M.phase),J=r.etoile.r*(.6+.8*M.taille)*(1-w)+r.eclat.r*R.s*w,Z=(r.etoile.force*(1-w)+V*w)*L,K=Math.min(vc-1,Math.floor(Z*vc));if(!(K<=0)&&(y[K].moveTo(_+J,O),y[K].arc(_,O,J,0,Math.PI*2),w>.05)){const Me=r.eclat.halo*R.s*w;g[K].moveTo(_+Me,O),g[K].arc(_,O,Me,0,Math.PI*2)}}const x=je.etoiles[0];for(let M=1;M<vc;M++){const b=(M+.5)/vc;e.fillStyle=`rgba(${x},${(b*r.eclat.force).toFixed(3)})`,e.fill(g[M]),e.fillStyle=`rgba(${x},${b.toFixed(3)})`,e.fill(y[M])}}function WW(){Fh=null,Yu=null}let $h=null;function HW(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=lv({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),u=t*fs.interligne;o.width=c+4,o.height=Math.ceil(u*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+u*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*fs.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/u))));return{etoiles:T9(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+u*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function YW(e,t){const n=Math.round(t.h*fs.corps),o=`${e}|${n}`;return $h?.cle!==o&&($h={cle:o,texte:HW(e,n)}),$h.texte}let J1=[],_n=null;function XW(){return J1}const Yw=(e,t)=>(e%t+t)%t,Iu=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Mc=8;function KW(e,t,n,o,r,s){if(J1=[],!n){_n=null;return}const i=Za,a=fs,c=te(),u=o*U,f=n.repondu>=0?n.repondu*U:1/0,d=ev(t,r),h={x:(c?0:-t.age*U*q.derive)+d.x,y:d.y};u<f||!_n?_n={tube:t,x:h.x,y:h.y,dx:0,dy:0}:_n.tube!==t?Object.assign(_n,{tube:t,x:h.x,y:h.y}):(_n.dx+=h.x-_n.x,_n.dy+=h.y-_n.y,_n.x=h.x,_n.y=h.y);const{dx:p,dy:m}=_n,g=YW(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:x}=g,M=lv(n),b=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=rc(r),L=M.map((S,R)=>bU(n,R,o,c)),E=Array.from({length:Mc},()=>new Path2D),k=Array.from({length:Mc},()=>new Path2D);g.etoiles.forEach((S,R)=>{const B=L[g.ligne[R]];if(B<=0)return;const F=c?B:Iu((B-S.allume*.75)/.25);let I=0;if(u>=f){const se=i.disperse*(1-i.ecart);I=c?1:Iu((u-f-S.depart*i.disperse*i.ecart)/se)}if(F<=.01)return;const $=1-I,_=U2(b+S.tx,A+S.ty,b,y,w.cx,w.cy,a.fuite),O=s.x+S.u*s.w,V=s.y+S.v*s.h,J=_.x+(O-_.x)*I+Math.sin(I*Math.PI)*(S.v-.5)*40,Z=_.y+(V-_.y)*I,K=I>0?s.x+Yw(J+p*I-s.x,s.w):J,Me=I>0?s.y+Yw(Z+m*I-s.y,s.h):Z,N=.85+.15*Math.sin(u*5+S.phase),Q=i.etoile.r*(.6+.8*S.taille)*I+i.eclat.r*_.s*$,H=(i.etoile.force*I+N*$)*F,X=Math.min(Mc-1,Math.floor(H*Mc));if(!(X<=0)&&(k[X].moveTo(K+Q,Me),k[X].arc(K,Me,Q,0,Math.PI*2),$>.05)){const se=i.eclat.halo*_.s*$;E[X].moveTo(K+se,Me),E[X].arc(K,Me,se,0,Math.PI*2)}});const T=eH(n),P=T&&u>=f?tH(je.etoiles[0],m4(T,n.precedent),Iu((u-f)/a.teinte)):je.etoiles[0];for(let S=1;S<Mc;S++){const R=(S+.5)/Mc;e.fillStyle=`rgba(${P},${(R*i.eclat.force).toFixed(3)})`,e.fill(E[S]),e.fillStyle=`rgba(${P},${R.toFixed(3)})`,e.fill(k[S])}u>=f+i.disperse||M.forEach((S,R)=>{if(!S.reponse)return;const B=L[R];if(B<=0)return;const F=g.lignes[R],I=U2(b+F.g-a.ecart*x,A+F.y,b,y,w.cx,w.cy,a.fuite),$=U2(b+F.d,A+F.y,b,y,w.cx,w.cy,a.fuite),_=S.reponse===T;let O=B,V=1;if(u>=f){const se=(u-f)/i.disperse;_?(V=1+1.2*Math.sin(Math.min(1,se*2)*Math.PI*.5),O*=1-Iu((se-.4)/.6)):O*=1-Iu(se*3)}const J=c?1:1+.12*Math.sin(u*Math.PI*2*a.etoile.bat+R),Z=Math.max(2.5,a.etoile.r*x*I.s)*J*V,K=Math.max(8,a.etoile.halo*x*I.s)*J*V,Me=m4(S.reponse,n.precedent);O>.01&&ZW(e,I.x,I.y,Z,K,Me,O);const N=x*a.interligne*Math.min(I.s,$.s),Q=a.cible,H=Math.min(I.x-K,$.x)-Q,X=Math.max($.x,I.x+K)+Q;J1.push({reponse:S.reponse,texte:S.texte,x:I.x,y:I.y,r:Z,boite:{x:H,y:(I.y+$.y)/2-N/2,w:X-H,h:N},ouverte:B>=1&&!n.mode})})}function ZW(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=fs.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const u=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-u,n),e.lineTo(t+u,n),e.moveTo(t,n-u),e.lineTo(t,n+u),e.stroke(),e.fillStyle=`rgba(${je.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function eH(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function tH(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function nH(){$h=null,J1=[],_n=null}const Xw=Math.PI*2,{trait:oH,juste:rH,faux:sH}=le.couleurs;function Kw(e,t,n,o,r,s,i,a=1,c=1,u=1,f=!0){const d=t.pts[n],h=t.sols[n],p=gL(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[L,E]=p(d[w],h);w?e.lineTo(L,E):e.moveTo(L,E)}e.globalAlpha=g*le.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=4){const L=d[w];if(L.z-h<.4)continue;const[E,k]=p(L,h),[T,P]=p(L,L.z);e.moveTo(E,k),e.lineTo(T,P)}e.globalAlpha=g*le.fils*c,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[L,E]=p(d[w],d[w].z);w?e.lineTo(L,E):e.moveTo(L,E)}e.globalAlpha=g*le.trainee*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*u,e.stroke();const[y,x]=p(d[0],d[0].z);e.globalAlpha=g*c,e.beginPath(),e.arc(y,x,r*1.6,0,Xw),e.fillStyle=je.fond,e.fill(),e.lineWidth=1.3,e.stroke();const M=d[m-1],[b,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(b,A,r*1.2,0,Xw),e.fillStyle=o,e.fill(),e.globalAlpha=g}function iH(e,t,n){const o=e.pts[t],r=o[o.length-1];return gL(e,t,n)(r,r.z)}function Zy(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=t.grand>=0?[t.grand]:t.pts.map((u,f)=>f),c=e.globalAlpha;for(const u of a){const f=pv(t,u,n),d=_U(t,u),h=s?s(u,f):0;if(h>=1)continue;const p=h>0?Math.pow(1-h,1.6):1,m=h>0?(1-h)*(1-h):1,g=h>0?1+(ve.page.bavure-1)*h:1;e.save(),e.beginPath(),e.rect(f.boite.x,f.boite.y,f.boite.w,f.boite.h),e.clip();const y=i?i(u):{part:1,alpha:1};if(y.alpha<=0){e.restore();continue}e.globalAlpha=c*o*y.alpha*d.alpha,Kw(e,t,u,d.faux?sH:oH,d.tenu?2.4:2,y.part,f,p,m,g),u===t.iVrai&&vL(t)&&(e.globalAlpha=c*o*y.alpha,Kw(e,t,u,rH,3,qU(t,r),f,p,m,g,!1)),e.restore()}e.globalAlpha=c}const aH=8,cH=350,lH=.0015,uH=16,Zw="Quel tunnel as-tu parcouru ?",eA="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",fH="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",dH="Juste, c’était celui-là.",hH="Non : c’était celui en vert.",pH="Non, ce n’était pas celui-là.";function qs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function mH(e){const t=qs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=qs("div","tc-tete"),o=qs("button","btn btn-retour tc-retour","Retour");o.type="button";const r=qs("div","tc-textes"),s=qs("p","tc-question",Zw),i=qs("p","tc-aide",eA);r.append(s,i);const a=qs("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const c=[];for(let p=0;p<6;p++){const m=qs("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),c.push(m),t.append(m)}e.append(t);let u=null;c.forEach((p,m)=>p.addEventListener("click",()=>{u&&mv(u,m)})),a.addEventListener("click",()=>{u&&bL(u)}),o.addEventListener("click",()=>{u&&u.grand>=0&&xL(u,u.grand)});const f=new WeakMap,d=(p,m,g)=>{f.get(p)!==m&&(f.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,x=""){u=p,d(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),d(n,String(y),()=>h(n,y));const M=p.verdict>=0,b=hu(p);d(s,M?String(b):"question",()=>{s.textContent=M?b?dH:p.cache?pH:hH:Zw,s.classList.toggle("juste",M&&b),s.classList.toggle("faux",M&&!b)});const A=M?x:p.grand>=0?fH:eA;d(i,A,()=>{i.textContent=A});const w=!M&&p.grand>=0;d(o,String(w),()=>h(o,w));const L=yL(p);d(a,`${M},${L}`,()=>{h(a,!M),a.disabled=!L}),c.forEach((E,k)=>{const P=k<p.pts.length&&(p.grand<0||p.grand===k)?pv(p,k,m):null,S=P?P.cx-m.x-uH/2:0,R=P?P.caseY-m.y:0,B=p.coche===k,F=M&&k===p.choisi&&!b,I=M&&k!==p.choisi;d(E,`${!!P},${S},${R},${B},${M},${F},${I}`,()=>{h(E,!!P),P&&(E.style.transform=`translate(${S}px, ${R}px)`),E.setAttribute("aria-checked",String(B)),E.disabled=M,E.classList.toggle("faux",F),E.classList.toggle("pale",I)})})},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,re(t),t.remove()}}}function gH(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},c=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},u=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:c(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[x,M]=a(p),b=v4(m,g,x,M),A=b>=0&&TU(m,g,x,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:b,surCase:A},b>=0&&M4(m,b)},f=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){RU(m,r.i,r.z0*c()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>aH&&(s.glisse=!0),s.glisse&&(DU(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},d=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){mv(g,m.i);return}const x=performance.now();i&&x-i.t<cH&&i.i===m.i?(xL(g,m.i),i=null):i={t:x,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[x,M]=a(p),b=v4(m,g,x,M);b<0||(M4(m,b),BU(m,b,Math.exp(-p.deltaY*lH)))};return e.addEventListener("pointerdown",u),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("wheel",h)}}const D9=.05;function W1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of YL){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+D9;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function B9(e,t,n,o,r=D9,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=XL[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-si/2)*o-r,c+(d.v-si/2)*o-r,si*o+2*r,si*o+2*r)}}e.clip()}function yH(e,t,n,o,r){if(t.echelle<=.01)return;const s=hm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>Ma){e.beginPath();for(const c of XL[n])c.h<=r||e.rect(t.x+(c.u-si/2)*s-.1,t.y+(c.v-si/2)*s-.1,si*s+.2,si*s+.2);e.clip()}e.fillStyle=nt,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=W,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=W,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function R9(e,t,n,o,r,s,i,a=!1){const c=jN(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=W,e.fill(),e.globalAlpha*=st.lisereA,e.lineWidth=st.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let Ih=null;function bH(e,t,n){const o=`${e.x}|${e.y}|${n}`;return Ih?.cle!==o&&(Ih={cle:o,ch:zN(e,t)}),Ih.ch}md(()=>{Ih=null});let ho=null,Yc=null,Xc=null,eb=null,Qr=null,k0=null;const ss=(e,t)=>({x:0,y:0,w:e,h:t});function F9(){const e={rogne:nf(),rayonMax:1/0,zephyr:!0,lueur:1};return l.gcT<_N&&!te()?{...e,balle:xH}:e}function xH(e,t,n,o,r){const s=l.gcT,i=o/gs;R9(e,s,t,n,i,l.height,nt);const a=cy(s);if(!(a>=af)){if(a<=Ma){r();return}e.save(),W1(e,a,t,n,i),r(),e.restore()}}let kn=null;function vH(){const e=D("cassureFond"),t=j.largeur,n=j.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!kn||kn.canvas!==e){const s=e.getContext("2d");if(!s)return null;kn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(kn.l!==t||kn.h!==n||kn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),kn.l=t,kn.h=n,kn.dpr=o);const{ctx:r}=kn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function $9(){kn&&(kn.canvas.width=0,kn.canvas.height=0,kn=null)}function MH(e,t){const n=l.gcTube,o=l.gcPhase,r=te(),s=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&gx(n.sortie,r).opacite>0;if(!n||!s){$9();return}const i=vH();if(!i)return;if(i.translate(j.origine.x,j.origine.y),o==="effondrement"||o==="entree"){wH(i,e,t);return}const a=i.globalAlpha;i.globalAlpha=a*lU(l.gcEssais,l.gcT,r),l.gcQuestion&&KW(i,n,l.gcQuestion,l.gcT,ss(e,t),nf()),Zg(i,n,ss(e,t),F9()),l.gcQuestion||JW(i,n,ss(e,t),nf()),i.globalAlpha=a}md($9);function wH(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=ss(t,n),i=e.globalAlpha;if(te()){const S=er(r).entree;if(S<=0)return;e.globalAlpha=i*S,Zg(e,o,s,F9()),e.globalAlpha=i;return}const a=QC(r);if(a<AH)return;const c=Dl(r,!1),u=Dl(Math.max(ks,r-GO),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=rc(s),d=c.r/Kk(),h=nf(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const x=(S,R)=>[f.cx+(S-c.x)/d,f.cy+(R-c.y)/d],[M,b]=x(p,m),[A,w]=x(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Zg(e,o,s,{rogne:{x:M,y:b,w:A-M,h:w-b},rayonMax:u.r/d*(1+CH),zephyr:!1,lueur:uL(r)}),e.restore();const L=h.x-u.x,E=h.x+h.w-u.x,k=h.y-u.y,T=h.y+h.h-u.y;Math.max(Math.hypot(L,k),Math.hypot(E,k),Math.hypot(L,T),Math.hypot(E,T))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const AH=.01,CH=.05;function kH(e){const t=D("lavisFond")?.clientHeight||l.height;return y1(e,t).y-j.origine.y}function LH(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=Ls();if(te()){Zy(e,o,ss(t,n),Og(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=j.origine.y;Zy(e,o,ss(t,n),1,!1,(c,u)=>oI(r,a+u.caseY,i,o.verdict>=0&&c===o.iVrai))}function EH(e,t){const n=l.gcChoix;if(!n)return null;const o=pv(n,n.iVrai,ss(e,t)),[r,s]=iH(n,n.iVrai,o);return{x:r,y:s}}let Yi={masque:"",stick:"",bandeau:""};function SH(e,t,n){if(l.gcPhase!=="retour")return;const o=Ls(),r=te(),s=l.gcChoix,i=D("tawCanvas");if(ho&&s&&i){const u=kH(o),f=ve.page.masque,d=r?Og(o)<=0:u-f>=n;ho.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},d?0:r?Math.round(Og(o)*100)/100:1,!1);const h=r||d||u<=0?"":`linear-gradient(to bottom, transparent ${(u-f).toFixed(1)}px, #000 ${u.toFixed(1)}px)`;h!==Yi.masque&&(Yi.masque=h,ho.racine.style.maskImage=h,ho.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==Yi.bandeau&&(Yi.bandeau=a,ik((u,f)=>cI(u,f,o,r)));const c=(r?o>=VC.main?1:0:lI(o)).toFixed(2);if(c!==Yi.stick){Yi.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function PH(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=ss(t,n),s=l.gcChoix,i=te();if(RH(),BH(!l.gcQuestion&&!s&&jW(o.age)),DH(uU(l.gcEssais,l.gcT,i)),!s)return ho?.cacher(),!0;const a=LU(o,i);Zy(e,s,r,1,i,null,u=>EU(o,u,i));const c=D("tawCanvas");return c&&FH(c).poser(s,{x:c.offsetLeft,y:c.offsetTop,w:t,h:n},a,qh(),TH(s)),!0}function TH(e){const t=l.gcEssais;return!t||e.verdict<0?"":hu(e)?fU(t):dU(t)}function DH(e){if(!Qr&&e.alpha<=0)return;if(!Qr){const o=D("tawStage");if(!o)return;const r=document.createElement("p");r.className="tube-essai",r.setAttribute("role","status"),o.append(r),Qr={p:r,ecrit:""}}const t=Math.round(e.alpha*100)/100,n=`${e.texte}|${t}`;n!==Qr.ecrit&&(Qr.ecrit=n,Qr.p.textContent=t>0?e.texte:"",Qr.p.style.opacity=String(t))}function BH(e){if(!(!Yc&&!e)){if(!Yc){const t=D("tawStage");if(!t)return;Yc=GW(t)}Yc.poser(e)}}function RH(){const e=l.gcQuestion,t=XW(),n=D("tawCanvas");if(!e||!n||!t.length&&!Xc)return;if(!Xc){const u=document.createElement("div");u.className="tube-question",u.setAttribute("role","group"),(n.parentElement??document.body).append(u),Xc={racine:u,boutons:new Map,ecrit:""}}const o=Xc,r=l.phase==="play"&&l.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(u=>`${u.reponse}:${Math.round(u.boite.x)},${Math.round(u.boite.y)},${Math.round(u.boite.w)},${Math.round(u.boite.h)},${u.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",lv(e)[0].texte);const c=new Set;for(const u of t){c.add(u.reponse);let f=o.boutons.get(u.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=u.reponse;f.addEventListener("click",h=>{h.stopPropagation(),fE(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",u.texte),f.disabled=!(r&&u.ouverte),Object.assign(f.style,{left:`${Math.round(s+u.boite.x)}px`,top:`${Math.round(i+u.boite.y)}px`,width:`${Math.round(u.boite.w)}px`,height:`${Math.round(u.boite.h)}px`})}for(const[u,f]of o.boutons)c.has(u)||(f.remove(),o.boutons.delete(u))}function FH(e){return ho||(ho=mH(e.parentElement??document.body),eb=gH(e,()=>({ch:l.gcChoix,b:ss(l.width,l.height),ouvert:qh()})),k0=t=>{const n=l.gcChoix;if(!(!n||!qh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")FU(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||$U(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",k0,!0),ho.racine.addEventListener("click",t=>{qh()||(t.preventDefault(),t.stopPropagation())},!0),ho)}function qh(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&SU(l.gcTube)}function $H(){ho?.retirer(),ho=null,Xc?.racine.remove(),Xc=null,Yc?.retirer(),Yc=null,WW(),Qr?.p.remove(),Qr=null,nH(),eb?.(),eb=null,k0&&window.removeEventListener("keydown",k0,!0),k0=null}function IH(){$H(),Yi={masque:"",stick:"",bandeau:""}}md(IH);let v,_h=null;function To(e){return _h??e}function qH(e){v=e}let tA=!1,nA=!1;function _H(e,t){if(e===tA&&t===nA)return;tA=e,nA=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function H1(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function OH(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;H1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;H1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function I9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function q9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);I9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function _9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);I9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function tb(e,t){v.fillStyle=e;for(let n=0;n<4;n++)q9(t,n);v.fillStyle=hd(e,.35);for(let n=0;n<4;n++)_9(t,n)}function UH(e,t,n){v.fillStyle=e,q9(t,n),v.fillStyle=hd(e,.35),_9(t,n)}function O9(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function NH(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function nb(e,t){if(e.muet)return;const n=wg(e),o=(.3+.7*z((e.life??0)/Math.max(1,e.fuse??1),0,1))*gl;v.save(),v.globalAlpha=o,v.strokeStyle=W,v.fillStyle=W,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*NH(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;v.beginPath(),v.moveTo(c,u),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function nh(e){return e==="mote"?Ra:Li}function QH(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Op/2)}function U9(e,t,n,o,r,s=Up.lavis){_L(v,e,t,n,o,r,s)}function N9(e){const{couleur:t,alpha:n}=xh(e*Fr.terniT,au);return{couleur:t,alpha:n,queue:hd(t,pi.encre),alphaQueue:n*pi.opacite}}function jH(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=N9(e.terni);_W(v,e,t,n)}function GH(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=N9(e.terni);OW(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,U9(0,0,e.largeur,t,e.a*n),v.restore())}function ob(e){const t=e.y??0;if(e.t==="bomb"){const o=fd(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=dd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function zH(e){const t=e.gc,n=Av(e),o=l.gcT,r=e.x-t.x0,s=yi(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Ba:To(Ke):To(W),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&oA(a.poly,r,s);v.fill();for(let a=i?La:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||Q9($N(u))!==a||(c||v.beginPath(),oA(u.poly,r,s),c++);c&&(v.globalAlpha=n*a/La,v.fill())}v.globalAlpha=n,gl=n*JL(e),(e.t==="bomb"||e.t==="bombsq")&&gl>0&&nb(e,ob(e)),gl=1,v.globalAlpha=1}const La=8;function Q9(e){return Math.max(0,Math.min(La,Math.round(e*La)))}function oA(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let gl=1,Xu=1;function rb(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Ba:To(Ke);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??be;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),tb(yn(nh("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:xh(e.terni,yn(Li),vr),o=n?n.couleur:yn(nh("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:xh(e.terni,yn(Li),vr),o=n?n.couleur:yn(nh("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?UH(o,s,e.branche):tb(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:yn(nh("mote")),alpha:1}:xh(e.terni,yn(Ra)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=Op,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=To(Ke);const n=I8(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=To(W);for(const{cote:n,rect:o}of Cs(e,l.height)){const[r,s,i,a]=o,c=$L(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=To(W),v.strokeStyle=To(W),v.lineWidth=2;const n=fd(e);v.beginPath(),v.arc(e.x,t,n,0,7),D1(e)?v.stroke():v.fill(),nb(e,ob(e));return}if(e.t==="bombsq"){v.fillStyle=To(W),v.strokeStyle=To(W),v.lineWidth=2;const n=dd(e);H1(e.x-n,t-n,n*2,n*2,3),D1(e)?v.stroke():v.fill(),nb(e,ob(e));return}if(e.t==="heart"){const n=e.rare?Ra:au,o=e.rare&&!te()?Fz(e.battu??0):1,r=(e.s??0)*wv*o;U9(e.x,t,r,n,1,Up.cueilli),e.rare&&(v.globalAlpha=.75*Xu,v.strokeStyle=hd(n,.35),v.lineWidth=.8,v.beginPath(),qL(v,e.x,t,r+an.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=To(W),v.strokeStyle=To(W),v.lineWidth=2,OH(e)}function VH(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function rA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*VH(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}v.closePath()}const sA=new WeakMap;function JH(e){const t=Ht()*ln.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*ln.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=W;const i=t*$D+Ux()*ln.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(sA.get(e)??0)+1;sA.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,rA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,rA(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function iA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=nt,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=W,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=W,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function j9(e,t,n=1){iA(2,-5,e,t,n),iA(2,5,e,t,n)}function WH(){v.strokeStyle=nt,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function aA(e,t,n,o,r,s,i,a,c,u,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=W,v.lineWidth=1,v.lineJoin="round",v.fillStyle=rf(nt,Ye.papier),H1(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=pz(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=nt,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=tM(r),v.fillStyle=W,v.textAlign="left",v.textBaseline="middle";const x=v.measureText(v0[0]).width,M=v.measureText(v0[1]).width,b=-Py(s,x,M,r)/2;for(const A of cz(s,x,M,r))v.fillText(v0[A.i],b+A.x,.5);v.restore()}function tM(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function HH(){if(l.apercu)return;const{bulles:e}=l.peur,t=te(),n=t?dz(gm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=tM(Ye.corps);const o=v.measureText(v0[0]).width,r=v.measureText(v0[1]).width;if(t){const s=Py(n,o,r,Ye.corps)+2*hz,i=hS(l.birdX,l.birdY,s,l.width);aA(i.x,i.y,s,i.h,Ye.corps,n,0,1,1,i.tx,i.ty)}else{const s=Py(1,o,r,Ye.corps);for(const i of e){const a=fz(i,s,l.width,l.height);aA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function cA(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=tM(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=nt,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=W,v.fillText(e,0,.5),v.restore()}function YH(){if(!l.apercu){if(te()){const e=wz(hS(l.birdX,l.birdY,0,l.width).h);e&&cA(e.texte,e.x,e.y,Ot.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=Mz(e);cA(pS(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function XH(){const e=l.cueillette;if(!e||te())return;const t=_z(e.age);t!==null&&rb({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ra:au,o=qz(e.age);for(const r of e.rare?$z(e.age):o?[o]:[])v.strokeStyle=rf(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(l.birdX,l.birdY,r.r,0,7),v.stroke()}const wc=[2,80,87],Oh=[40,171,186],KH=[74,145,159],kf=()=>tm(KH),sb=[1,99,111],lA=[24,102,113],G9=[15,109,122],ZH=[171,211,235],eY=[3,79,88],vn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,tY=18;function un(e,t){const n=1/(Ss()||1),o=Math.min(255,(wc[0]+(Oh[0]-wc[0])*e)*n),r=Math.min(255,(wc[1]+(Oh[1]-wc[1])*e)*n),s=Math.min(255,(wc[2]+(Oh[2]-wc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function nM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function ci(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?DR(u,r,s):[0,0],h=e*(1+t*(.5+.5*nM(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function Y1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function li(e,t=!0){const n=e.length,o=Y1(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=Y1(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function uA(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=z((.5+.5*nM(u-n*1.7,t*1.4))*o,0,1),d=Y1(e,a===0?i-1:a-1,a),h=Y1(e,a,c),p=e[a];v.strokeStyle=un(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let Q2=null;function nY(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function oY(){if(l.bouOn){const e=l.bouPh,t=ee.r,n=ee.dur-l.bouT-(te()?0:ee.ondeImplo),o=z(n/tY,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=ee.endWin){const b=l.bouT/ee.endWin,A=3+Math.round(b*15),w=.92-.62*(1-b)*(1-b);r*=Math.floor(l.bouT/A)%2===0?1:w,i=.18+.82*b*b,a=(1-b)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,u);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,vn(kf(),0)),h.addColorStop(.66,vn(kf(),(.06*r).toFixed(3))),h.addColorStop(.88,vn(sb,(.18*r).toFixed(3))),h.addColorStop(1,vn(sb,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=ci(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=un(.06,.2*r),li(y),li(ci(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const x=ci(t*p,.3+a,e*.85+.6,m,g,f),M=ci(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=un(.22,.42*r),li(x),li(M,!1),v.fill("evenodd"),uA(x,e*.85,m,i,r,1.1),uA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let b=0;b<22;b++){const A=b/22*6.2832+m*.8,w=.5+.5*nM(A,e*.7+b*.13),L=(.86+.04*Math.sin(e*.9+b))*t,E=L+(.1+.12*w)*t,k=.16*Math.sin(e*.6+b*1.7),T=z(w*i,0,1);v.strokeStyle=un(T,(.1+.3*T)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*L,Math.sin(A)*L);const P=A+k,S=(L+E)/2;v.quadraticCurveTo(Math.cos(P)*S,Math.sin(P)*S,Math.cos(A+k*.4)*E,Math.sin(A+k*.4)*E),v.stroke()}Q2??=nY();for(const b of Q2){b.a+=b.v*(1+.4*Math.sin(e*.5+b.ph));const A=b.r+.07*Math.sin(e*1.3+b.ph*2),w=z((A-.76)/.4,0,1)*i;v.fillStyle=un(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(b.a)*A*t,Math.sin(b.a)*A*t,b.s,0,7),v.fill()}v.restore()}else Q2=null;dY(),pY(),mY(),yY()}function rY(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!te()?.85+.15*Math.sin(l.bouPh*1.6):1;v.fillStyle=vn(kf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,vn(lA,0)),r.addColorStop(1,vn(lA,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const sY={bleue:Ei,rouge:iu};function iY(){if(!te())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=rf(yn(sY[e.cote]),Number((at.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function aY(){if(!l.bouOn||l.bouFond<.02)return null;const e=v.createRadialGradient(l.birdX,l.birdY,ee.r*.8,l.birdX,l.birdY,ee.chaleurR);return e.addColorStop(0,vn(Oh,.95)),e.addColorStop(.25,vn(kf(),.8)),e.addColorStop(.6,vn(sb,.35)),e.addColorStop(1,vn(G9,0)),e}function cY(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function lY(e){const t=ee.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??be;return Math.abs(z(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function uY(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function fY(e){const t=e.bouFis;if(!t)return;const n=z((t.t+1)/ee.fisDur,0,1),o=e.w??be,r=uY(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Cs(e,l.height)){const[i,a,c,u]=s;v.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=z(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=un(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function dY(){if(l.bouOnde<0||!l.bouOn||te())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=ee.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",l.bouOnde<ee.ondeImplo){const a=l.bouOnde/ee.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(li(ci(f,.08,s*.9,s*.3)),v.strokeStyle=un(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,vn(ZH,(.85*d).toFixed(3))),h.addColorStop(.5,vn(kf(),(.45*d).toFixed(3))),h.addColorStop(1,vn(G9,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(l.bouOnde-ee.ondeImplo)/ee.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;li(ci(u,.1,s*.9,s*.3)),v.fillStyle=un(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=un(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);li(ci(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=un(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function hY(e,t){if(e===0){O9(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function pY(){if(l.bouTroph.length){v.save();for(const e of l.bouTroph){const t=e.lache?z(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),hY(e.forme,e.s),v.globalAlpha=t,v.fillStyle=W,v.fill(),v.fillStyle=un(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function mY(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){const t=z(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=un(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=Ke):(v.globalAlpha=1,v.fillStyle=un(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function gY(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?vn(eY,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function yY(){if(l.bouPop<0)return;const e=l.bouPop/G8,t=1-(1-e)*(1-e)*(1-e),n=ee.r+(l.bouPopR*1.05-ee.r)*t;v.save(),v.translate(l.bouPopX,l.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=un(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),li(ci(n,.2,l.bouPop*.2,l.bouPop*.05)),v.strokeStyle=un(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function bY(){const{braise:e}=l;if(!e)return;v.save();const t=yn(Li);v.fillStyle=t;const n=e.noir?[]:$x(e,vr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!te()?xC(e.trem,vr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=nE(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{oE(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}tb(t,e.s),v.restore()}function xY(){const{relic:e}=l;if(!e)return;v.save();const t=yn(Ra);if(!l.injecting){v.fillStyle=t;for(const r of $x(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!te()?xC(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=QH(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=Op,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function vY(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=yn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=yn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function MY(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function wY(){if(l.shards.length){v.save();for(const e of l.shards){let t=z(e.s/6,.25,1);if(e.a!==void 0&&(t*=z(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of MY(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?Gx(e.col):W,v.fill(),v.restore()}}v.restore()}}function AY(){if(l.pulses.length){v.save(),v.strokeStyle=W,v.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/r8;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(l.width/2,l.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function CY(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=z(z(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let j2=!1;function kY(){v.globalAlpha=1;for(const e of kG(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>U8(i.glycine??0,i.life/i.maxLife*zE(i)*N8(Vp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function LY(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=S$(l.gcT);if(t<=.01)return;const n=kl(Tr(),hs()),o=Ne.lisere.largeur;for(let r=La;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||ps(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?Q9(Av(a)):La)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&D1(a))!==s)){for(const u of pN(a,l.height))if(!(u.length<6)){i||v.beginPath(),v.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)v.lineTo(u[f],u[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Ne.lisere.force*t*r/La,v.lineWidth=s?Mv+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function z9(e){if(l.apercu||l.spectateur)return;if(v.globalAlpha=l.injPhase==="blink"?e?1:.2:1,v.fillStyle=W,v.strokeStyle=W,v.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){v.globalAlpha=1;return}if(EY()||PY()){v.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!j2){j2=!0,v.save(),v.translate(l.birdX,l.birdY),v.scale(t,t),v.translate(-l.birdX,-l.birdY),z9(e),v.restore(),j2=!1;return}const n=f_();if(l.dlBoule>0||n>0){qY(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const b=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/b)%2===1}const r=l.rebuildT>0?1-l.rebuildT/t8:1;if(l.rebuildT>0){v.save(),v.fillStyle=W;for(let b=0;b<11;b++){const A=b*.5712+r*.9,w=(1-r)*(30+b*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const L=2.2+b*7%5*.5;v.save(),v.translate(l.birdX+Math.cos(A)*w,l.birdY+Math.sin(A)*w),v.rotate(A+r*3),O9(0,0,L),v.fill(),v.restore()}v.restore()}v.save(),v.translate(l.birdX,l.birdY);const s=mu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),l.rebuildT>0){const b=r-1,w=.55+.45*(1+2.70158*b*b*b+1.70158*b*b);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=te(),a=l.gcPhase==="montee"?V9(l.gcT,i):0,c=l.gcPhase==="montee"?oM(l.gcT,i):0,u=l.gcPremier,f=l.gcT-Oe.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?b=>(u.noirZephyr.get(b)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(b,A)=>(u.noirYeux.get(100*b+A)??1/0)<=f:void 0,g=a>Ma||d;g&&(v.save(),W1(v,a,0,0,1,h));const y=Ez(s.rot,i);y?(v.beginPath(),kR(s.queue).forEach((b,A)=>{const[w,L]=y(b);A?v.lineTo(w,L):v.moveTo(w,L)}),v.closePath()):Jp(v,s.queue),o?v.stroke():v.fill();const x=l.gcPhase==="montee"&&i?IC(l.gcT):0;if(x>.004&&!o){const b=v.globalAlpha;v.globalAlpha=b*x,v.lineWidth=tv,v.strokeStyle=kl(Tr(),hs()),v.stroke(),v.globalAlpha=b,v.strokeStyle=W,v.lineWidth=1.5}g&&v.restore();const M=c>Ma||p;if(M){v.save();const b=l.gcPhase==="montee"?Y0(l.gcT):0;B9(v,c,kv(b),hm(b),void 0,m)}if(l.stunTimer>0)v.strokeStyle=W,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{l.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const b=l.cueillette!==null&&Oz(l.cueillette.age),A=l.gcPhase==="montee",w=A?Y0(l.gcT):aS(i);if(b)WH();else if(w>.01){const L=A?J9(Dl(l.gcT,i),l.birdX,l.birdY,1,w):az(...B1(l.lookX,l.lookY),i),E=y?(k,T)=>{const[P,S]=y([k,T],Gn.yeux);return[P-k,S-T]}:void 0;Hf(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:Ye.yeux),L,E)}else{const[L,E]=B1(l.lookX,l.lookY);j9(L,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function V9(e,t){return e<ec?cy(Math.max(0,e-Oe.relais),t):cy(e,t)}function oM(e,t){return e<ec?D4(Math.max(0,e-Oe.relais),t):D4(e,t)}function EY(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=te(),t={x:l.birdX,y:l.birdY},n=iv(e),o=fv(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&G2(o,0,o.alpha*(1-o.roule)),o.roule>0&&G2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=kl(Tr(),hs());R9(v,r,o.x,o.y,o.echelle,l.height,s);const i=Lv(r)>.01;return G2(o,o.roule,o.alpha,V9(r,!1),i),i&&SY(o,t,n),!0}function SY(e,t,n){const o=l.gcT,r=Y0(o),s=mu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=kv(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=bH(t,n,zO()),p=WN(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=oM(o,!1);m>=af||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>yH(v,g,y,r,m)),v.restore())}function PY(){if(l.gcPhase!=="retour")return!1;const e=Ls(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=te()?aI(e,t,n):iI(e,EH(l.width,l.height)??t,t,n);return o&&TY(o),!0}function TY(e){const t=mu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),Jp(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,Fx(v,e.roule,gs,t.queue)}v.fillStyle=W,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*ve.reserve.filLarg)/n,v.strokeStyle=W,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Tr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=B1(l.lookX,l.lookY);j9(r,s,t.ouv)}else Hf(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function G2(e,t,n,o=0,r=!1){if(o>=af)return;const s=mu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>Ma;a&&(v.save(),W1(v,o)),v.fillStyle=W,Fx(v,t,gs,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=tv/e.echelle,v.strokeStyle=kl(Tr(),hs()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!l.gcTube?0:er(l.gcT).entree,u=Y0(l.gcT),f=e.croise?0:oM(l.gcT,!1);c<1&&!r&&f<af&&(v.globalAlpha=n*(1-c),f>Ma&&(v.save(),B9(v,f,kv(u),hm(u))),Hf(v,Math.max(s.ouv,Math.min(1,u*3)),u,J9({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>Ma&&v.restore()),v.restore(),c>0&&l.gcTube&&(v.save(),v.globalAlpha=n*c,a&&W1(v,o,e.x,e.y,e.echelle),Vk(v,e.x,e.y,gs*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:kl(Tr(),hs()),liseA:e.lisere}),v.restore())}function J9(e,t,n,o,r){const[s,i]=B1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return cS(s,i,a/u*o,c/u*o,r)}function oh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const DY=[-2.05,-1.35,-.7,-.05,.6,1.25],BY=[-1.75,-.85,.25],RY=10,FY=8,$Y=60;function IY(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;v.save(),v.strokeStyle=W,v.lineCap="round",v.lineWidth=1,DY.forEach((s,i)=>{if((Math.floor(o/FY)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,BY.forEach((s,i)=>{const a=$Y,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=nt,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function qY(e,t){const n=oe.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=uF(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(oh(p*1.3)-.5)*2.4*h,g=l.birdY-c+(oh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/RY),x=oh(y)*Math.PI*2,M=.55+.45*oh(y+71),b=[l.lookX+(Math.cos(x)*M-l.lookX)*h,l.lookY+(Math.sin(x)*M-l.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),L=d*(1-.18*A);if(fF(v,m,g,u,r,l.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,L),v.rotate(u),v.fillStyle=W,Fx(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),Hf(v,1-o,h,b),v.restore()}v.restore(),IY(m,g,h),a>0&&FW(v,l.birdX,l.birdY,n*(1+.1*A),l.dlRot,a)}function Lm(){const{width:e,height:t}=l;if(v.clearRect(0,0,e,t),MH(e,t),PH(v,e,t)){D5();return}LH(v,e,t),rY(e,t),gY(),iY(),HH();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(v.globalAlpha=.2),LY();const o=aY();for(const r of l.obs){if(r.dead||ps(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){zH(r);continue}r.gc&&(Xu=Av(r),gl=Xu*JL(r),v.globalAlpha=Xu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=kx(r),c=Lx(r),u=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(u,u),v.translate(-a,-c)}rb(r);const i=r.bouChaud??0;if(i>0||o&&cY(r)&&lY(r)){const a=v.globalAlpha;i>0?(_h=un(i,1),v.globalAlpha=a*i):(_h=o,v.globalAlpha=a*l.bouFond),rb(r),_h=null,v.globalAlpha=a}r.bouFis&&fY(r),s&&v.restore(),r.gc&&(Xu=1,gl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of l.eclatsFente)v.globalAlpha=z(r.life/Ze.eclatVie,0,1),v.fillStyle=W,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,l.tn&&JH(l.tn),l.slowActive&&(v.globalAlpha=.06,v.fillStyle=yn(Ei),v.fillRect(0,0,e,t),v.globalAlpha=1),l.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),_H(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),vY(),bY(),xY(),GJ(v),wY(),AY(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of l.floats)v.globalAlpha=z(r.life/42,0,1),v.fillStyle=r.col||HD,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",kY();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Ba:r.pouvoir===void 0?wR(i):yn(ZL(r.pouvoir));const a=r.bulle?xG(r):1,c=r.life/r.maxLife*a*N8(r.a??Vp,i);if(r.bulle){const u=CG(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,U8(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,u.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}CY(l.slowMotes,yn(Ei)),SW(v),jH(),XH(),YH(),YO(v,e,t),z9(n),GH(),oY(),D5(),JQ(v,e,t),HQ(),LW(),jx(v,hs()),YQ(v),SH(v,e,t)}const fA=24,dA=8;function _Y(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=De+fA,c=n-De-fA;for(let u=t*.2;u<=t*.4;u+=dA)for(let f=a;f<=c;f+=dA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,OY(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function OY(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Cs({...e,x:t},r))a=Math.min(a,UY(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-De,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/hi*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-De}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-De}function UY(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-De}let Wi=null,hA=null;function W9(){if(Wi)return Wi;const e=C("tawCanvas");return Wi=ax(e,(t,n)=>{l.width=t,l.height=n,l.birdX=z(l.birdX,De,t-De),l.birdY=z(l.birdY,cn+De,n-cn-De)}),qH(Wi.ctx),l.width=Wi.width,l.height=Wi.height,Wi}const H9=TD(()=>Y9());function NY(){const e=Z6(),t=e?performance.now():0;Lm(),e?.("vol",performance.now()-t)}function Lo(){return hA??=Ui({step:H9.pas,draw:NY}),hA}const pA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function Y9(){if(!l.apercu)return Ow();const e=pA.map(n=>l[n]),t=Ow();return pA.forEach((n,o)=>{l[n]=e[o]}),t}const QY=40;function jY(e){aM({garderTenue:!0},!0),Em(),l.apercu=!0,e&&GY(e(l.width,l.height)),Lo().start()}function GY({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+QY)/t),Lm()}function zY(e){if(!l.apercu)return;const t=_Y(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function VY({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,oP(),(di.actif||sM!==null)&&(Vf(l,null),a9()),(!e||!E9())&&k9(),iM(),em())}function rM(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function X9(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",Lo().stop(),km(),D("tawPauseOverlay")?.classList.add("on"),rM(!0))}function K9(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),rM(!1),Lo().start())}function ib(){l.injecting||l.apercu||(l.phase==="play"?X9():l.phase==="paused"&&K9())}function Pie(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",Lo().stop(),km(),!0)}function Tie(){l.phase==="paused"&&(l.phase="play",Lo().start())}function Die(){return l.phase!=="paused"||(l.phase="play",Y9(),Lm(),l.phase!=="play")?!1:l.injecting?(Lo().start(),!1):(l.phase="paused",!0)}function Bie(e){H9.regler(e)}let sM=null;function Rie(e){sM=e}function JY(){l.apercu||zx()&&(l.slowActive=!0,l.slowTimer=hx,XG())}let Uh=0;const WY=["left","top","width","height"];function Z9(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function eP(e){for(const t of WY)e.style.removeProperty(t)}function X1(){Uh&&window.clearTimeout(Uh),Uh=0;const e=C("tawStage");e.classList.remove("part","revient"),eP(e)}function HY(){X1();const e=C("tawStage"),t=()=>{X1(),e.classList.remove("show"),Em()};if(!Z9(e))return t();e.classList.add("part");const n=ix(e);if(!(n>1))return t();Uh=window.setTimeout(t,n)}let Nh=0;function L0(){Nh&&window.clearTimeout(Nh),Nh=0;const e=C("tawResult");e.classList.remove("part"),eP(e)}function YY(){L0();const e=C("tawResult"),t=e.classList.contains("show")&&Z9(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=ix(e);return n>1?(Nh=window.setTimeout(L0,n),!0):(L0(),!1)}const tP="distance",nP="duree",mA={libre:"Vol terminé",jour:"Vol du jour"};function XY(){l.phase="over",l.live=!1,Lo().stop(),Vv(),mm(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(C("tawScoreFinal").textContent=`Score ${e}`,di.actif){const n=di.finir(e);Ko("#tawResult .g-over-title").textContent=mA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${di.resultat().meilleur}`)}else{const n=Km("zephyr",e);Km(tP,l.progress);const o=Math.floor(l.dureePas/no);Km(nP,o),xt.noterVol({duree:o,score:e,distance:l.progress}),Ko("#tawResult .g-over-title").textContent=mA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${f0("zephyr")}`)}HY(),L0(),C("tawResult").classList.add("show")}function Em(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function iM(){D("tawStick")?.classList.add("on")}function KY(){Lo().stop(),yu(),Vv(),mm(),sx(null),Y.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,km(),X1(),L0(),C("tawStage").classList.remove("show"),C("tawResult").classList.remove("show"),Em()}function oP(){const e=di.commencer();sx(e??sM),Y.jour(e!==null),AD()}function ZY(){sx(null)}function aM({garderTenue:e=!1}={},t=!1){const n=YY();X1();const o=C("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=W9();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),yu(),Vv(),mm(),t?ZY():oP(),uR(),NG(),RI(),x9(),a9(),l.phase="play",l.live=!0,(!e||!E9())&&k9(),wr("tawScore",0),wr("tawSouffle",0),ed(!1),Pi(),ak(),iM(),D("tawPauseOverlay")?.classList.remove("on"),rM(!1)}function rP(){Lo().start()}function sP(e={}){aM(e),rP()}function eX(){const e=C("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function tX(){qJ(),Lm()}function nX(){Lo().stop(),l.phase="suspended"}function oX(e,t=0,n=0,o=e){JJ(),D("tiScoreSlot")?.classList.remove("on"),x9();const r=o?Y6(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,Pi(),l.relicTimer=o8,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,zp(),CJ(l.birdX,l.birdY,t);const i=Math.round(n8*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),C("tawStage").classList.add("show"),C("tawResult").classList.remove("show"),iM(),Lo().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,Lo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,ed(!1)),!o){zu(0),wr("tawScore",Math.floor(l.score)),Pi(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");zu(r),m&&lt.suivre(m);const g=t>0?Math.max(200,t-eV):1500,y=performance.now(),x=M=>{const b=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-b,3);wr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(lt.setValue(w),zu(w),m&&lt.suivre(m),b<1){requestAnimationFrame(x);return}wr("tawScore",p),lt.setValue(0),zu(0),lt.home(()=>{d=!0,h()})};requestAnimationFrame(x)}let gA=!1;function rX(){if(gA)return;gA=!0,W9(),ZC({onDeath:XY,onRelicCaptured:UJ,onStake:(t,n,o)=>{Em(),lt.start(t,n),requestAnimationFrame(()=>lt.toEl("tiScoreSlot")),n>1?lt.porterFerveur(m9(t,n)):lt.setMult(o)}}),uW({togglePause:ib,activateSlow:JY,fireTirage:tW}),C("tawAgainBtn").addEventListener("click",()=>sP());const e=C("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),ib()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),K9())}),cx(()=>{l.phase==="play"&&X9()}),em()}function sX(e){l.gaugesHeld=e}const Gt={install:rX,start:sP,preparer:aM,envol:rP,placeDeDepart:eX,apercu:jY,choisirDepart:zY,finApercu:VY,stop:KY,suspend:nX,togglePause:ib,resumeFromInjection:oX,arreterSpectateur:yu,holdGauges:sX,nameInfo:nW,hideName:tX,features:ek};function Rn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function ab(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function iX(e,t,n){return n?!!(Rn(e)===n||t.some(o=>Rn(o)===n)||n.length>=4&&(ab(n,Rn(e))<=2||t.some(o=>{const r=Rn(o);return r.length>=4&&ab(n,r)<=2}))):!1}function aX(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function iP(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const cX=5,lX=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Gi(e){return Math.max(1,Math.min(cX,e|0))}function uX(e,t){e&&(t!=null&&(e.textContent=String(t)),Da(e,"juice-pop"))}function fX(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function cM(e){return e?.querySelector(":scope > .juice-combo")??null}function xd(e,t,n=!1){if(!e)return;let o=cM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Gi(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Da(o,"bump"),n&&Da(o,"shake")}function aP(e,t){cM(e)?.classList.toggle("warn",t)}function ic(e){const t=cM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function dX(e){if(Y.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function ac(e){const t=e.combo??0,n=Gi(t);if(e.scoreEl&&e.scoreValue!=null&&uX(e.scoreEl,e.scoreValue),e.host&&xd(e.host,t,e.perfect??!1),Y.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&fX(o,r,s);const i=lX.find(a=>a.at===t);i&&dX(i.label)}let z2=null;function cP(){return z2??=rx(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw z2=null,e}),z2}const hX=`[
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
]`,pX=`{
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
}`,mX=`{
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
`,fr=JSON.parse(hX),gX=JSON.parse(pX),yX=JSON.parse(mX);function lP(e){return gX[e]??null}function bX(e){return yX[e]??null}function Ku(e){return e!==""&&e!=="—"}function xX(e){return Ku(e)?e.split(" et "):[]}const yA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function vX(e,t){return yA[e.kind]===yA[t.kind]}function bA(e,t){return Rn(e.title)===t||e.accepted.some(n=>Rn(n)===t)}function MX(e,t,n){return iX(e.title,e.accepted,t)?bA(e,t)?!0:!n.some(o=>o!==e&&bA(o,t)):!1}function cc(e,t){C(e).addEventListener("click",()=>{Y.active||t()})}const K1=new Set;function uP(e){return K1.add(e),()=>K1.delete(e)}function Fie(e){for(const t of K1)e?t.figer():t.rendre()}function $ie(){for(const e of[...K1])e.ecouler()}function vd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}Y.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return uP({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const V2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],wX=["1","2","3","4","5","6","7","8","9","0"],AX=["W","X","C","V","B","N","'","-"],lM="⌫",xA="123",CX="ABC";function kX(e,t){return t===lM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Ac(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===lM&&n.setAttribute("aria-label","Effacer"),n}function rh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function fP(e,t){const n=rh(V2[0].map(c=>Ac(c))),o=Ac(xA,"large");e.append(n,rh(V2[1].map(c=>Ac(c))),rh([...AX.map(c=>Ac(c)),Ac(lM,"large")]),rh([o,Ac(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?wX:V2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?CX:xA};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=kX(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(Jf),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const LX="(orientation: landscape) and (max-height: 500px)",Cr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},dP=42,EX=24,yl=e=>Math.min(1,Math.max(0,e)),cb=e=>e*e*(3-2*e),hP=e=>1-(1-e)**3;function ha(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function pP(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function mP(){return matchMedia(LX).matches}function SX(e,t,n,o=Cr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return yl((e-t*s)/r)}function PX(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,dP-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function gP(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function yP(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function uM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function TX(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function bP(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Cr.duree):Math.max(n,t-c/Cr.retour)},i=Ui({step(){return s(1e3/no),t!==n},draw:r}),a=c=>{n=c,pP()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){mP()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Cr.retour):0,pas(c){s(c),r()}}}function DX(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:ha(e,s,1)*t,y:ha(e,s,2)*n,rayon:n*.5+ha(e,s,4)*n*.45,retard:ha(e,s,3)*.32}))}function BX(e,t){const{style:n}=e.el;if(t<=0){xP(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-cb(yl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Cr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),uM(n);return}n.filter=`blur(${(cb(yl(t*1.7))*Cr.flou).toFixed(2)}px)`,yP(n,gP(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*hP(yl((t-o.retard)/.62))}))))}function xP(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),uM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function vP(e,t){let n=[];return bP({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=PX(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:DX(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>BX(r,SX(o,s,n.length)))},rendre(){for(const o of n)xP(o),o.eau.remove();n=[]}})}function RX(e,t,n=EX){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+ha(f,d,7)*.4)*a,p=r+(f+.3+ha(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function FX(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function $X(e,t){let n=null,o=[];return bP({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=RX(r,FX(s)).map(x=>({...x,px:(x.x-a)*d,py:(x.y-c)*d})),m=p.map(x=>Math.hypot(f-x.px,dP-x.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((x,M)=>({x:x.px,y:x.py,rayon:h*(.9+ha(x.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Cr.ecart);n.style.opacity=(1-cb(yl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Cr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),yP(n.style,gP(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*hP(yl((r-i.d*Cr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),uM(n.style),delete n.dataset.eau),n=null,o=[]}})}const Z1=new WeakMap;function MP(e){const t=Z1.get(e);t!==void 0&&clearTimeout(t),Z1.delete(e)}function wP(e){MP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Sm(e,t=!1){MP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!mP()||pP()){e.classList.remove("part"),re(e);return}e.classList.add("part"),Z1.set(e,setTimeout(()=>{Z1.delete(e),e.classList.remove("part"),re(e)},Cr.listePart))}const IX={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function qX(e,t,n,o=Math.random){const r=IX,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const x=c(g,y,u);x>d&&(d=x,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let x=r.marge;x<=n-u.h-r.marge;x+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,x,u.w,u.h,r.ecartMin)){f={x:M,y:x};break e}const b=a(M,x,u.w,u.h);b<y&&(y=b,f={x:M,y:x})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const sh=2e4,AP=45e3,vA=4e3,MA=.45,_X=2400,OX=2600,UX=3800,NX=2e3,QX=2400,jX=[0,.2,.4,.55,.7];let Pm=!1,Xi=[],nr=null,E0=0,ns=0,Zn=!1,S0=0,jr=0,P0=3,ep=0,jo=!1,br=0,tp=!0,fM=0,He=!1,ui=[],np=0,zs=0,lb=[],Tm=[],Lf=0,Vs=[];const op=new Set,ja=vP(()=>C("stage"),()=>Vs.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function GX(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function zX(){const e=He?jX[Math.min(4,Math.max(0,Y.level-1))]:Math.min(1,fM/8);return{cap:MA-(MA-.2)*e,start:vA+(8e3-vA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function VX(){if(He){const t=fr.filter(n=>n.tier===Y.level);return e1("pixele",t.length?t:fr,n=>n.title)}Xi.length||(Xi=Jt(fr.map((t,n)=>n)));let e=Xi.pop();return nr&&fr[e].title===nr.title&&Xi.length&&(Xi.unshift(e),e=Xi.pop()),fr[e]}function JX(e){const t=C("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=qX(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const WX=/[a-z0-9\u00c0-\u024f]/i;function CP(e){return WX.test(e)}function HX(e){const t=[...e].map(CP),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Jt(n.filter(i=>!o(i)));return r.concat(s)}function YX(e,t){return t>0&&e>=t?1:0}function XX(e){lb=[...e].map(n=>({ch:n,letter:CP(n)})),Tm=HX(e),Lf=0;const t=C("amask");t.style.setProperty("--mask-n",String(lb.length)),t.classList.remove("rate")}function ub(){const e=new Set(Tm.slice(0,Lf)),t=C("amask");re(t),lb.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function KX(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),op.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);op.add(a)})}function kP(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function dM(){for(const e of op)clearInterval(e);op.clear()}function ZX(e){const t=document.createElement("span");t.className="flag";const n=bX(e);return n?(t.innerHTML=n,t):(cP().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function eK(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=lP(e.val)??"";else if(e.kind==="pays")t.append(...xX(e.val).map(ZX),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?iP(n):n}return t}function T0(){nr=VX();const e=nr;cancelAnimationFrame(ns),Zn=!0,C("result").textContent="",C("result").className="result";const t=C("answer");t.value="",t.disabled=!1,C("go").disabled=!1,C("go").textContent="Valider",Ga(),ja.oublier(),t.focus(),XX(e.title),ub();const n=aX(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(Ku),r=[];n.forEach((y,x)=>{const M=n.length>1?_X*Math.pow(x/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:OX}),Ku(e.year)&&r.push({kind:"year",val:e.year,at:UX}),Ku(e.studio)&&r.push({kind:"studio",val:e.studio,at:NX}),lP(e.title)&&r.push({kind:"motif",val:e.title,at:QX}),Ku(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=sh-6e3,a=Jt(r);a.forEach((y,x)=>{y.at=Math.round(s+(i-s)*(a.length>1?x/(a.length-1):0))}),dM();const c=C("stage");re(c),Vs=[{kind:"categorie",val:iP(e.kind),at:0},...a].map(y=>{const x=eK(y);return c.appendChild(x),{...y,shown:!1,gone:!1,hideAt:0,el:x}}),JX(Vs);const f=zX(),d=He?0:Math.floor(Tm.length*f.cap);let h=!1;E0=performance.now();let p=0,m=E0;const g=y=>{if(zs){m=y,ns=requestAnimationFrame(g);return}const x=y-E0,M=Math.min(1,x/sh),b=ja.enCours();b||(p+=y-m),m=y;let A=0;He?A=LP(y):C("timebar").style.width=`${100-M*100}%`;const w=C("score").parentElement;if(aP(w,Zn&&(He?A:M)>.82&&jr>=2),!b)if(x>=sh-f.finalWin){if(!h){h=!0;for(const k of Vs)k.shown=!0,k.gone=!1,k.el.classList.add("in"),k.kind==="year"&&kP(k.el,k.val)}}else for(const k of Vs)!k.shown&&p>=k.at&&(k.shown=!0,k.el.classList.add("in"),k.hideAt=p+GX(k.kind)*f.flashMul,k.kind==="year"&&KX(k.el,k.val)),k.shown&&!k.gone&&p>=k.hideAt&&(k.gone=!0,k.el.classList.remove("in"));const L=p-f.start,E=He?YX(Vs.filter(k=>k.shown).length,Vs.length):L<=0?0:Math.min(d,Math.floor(d*Math.min(1,L/(sh-f.start))));if(E>Lf&&(Lf=E,ub()),He?A>=1:M>=1){Ul(!1);return}Zn&&(ns=requestAnimationFrame(g))};ns=requestAnimationFrame(g)}function LP(e){const t=Math.min(1,(e-np)/AP);return C("timebar").style.width=`${100-t*100}%`,Y.showTime(1-t),t}function EP(e){!zs&&LP(e)>=1||(ns=requestAnimationFrame(EP))}function wA(){if(br=0,He&&Y.ecoule){jo=!0,C("go").disabled=!0,hb();return}T0()}function Ul(e){if(!nr)return;const t=nr;Zn=!1,cancelAnimationFrame(ns);const n=e&&ja.enCours();Ga(e);const o=e?0:ja.retourRestant();Y.signaler(e?"manche-gagnee":"manche-ratee",e?null:C("answer")),e&&(xt.reconnaitre("pixele",t.title),xt.mesurer("pixele",Math.round(performance.now()-E0)));const r=C("score").parentElement;aP(r,!1);let s=!1;const i=C("answer");i.disabled=!0,e&&(i.value=""),C("go").disabled=e||He,e||(C("go").textContent="Suivant"),dM();for(const a of n?[]:Vs)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&kP(a.el,a.val);if(Lf=Tm.length,ub(),C("amask").classList.toggle("rate",!e),He||(C("timebar").style.width="0%"),e){jr++;const c=100*(He?1:Gi(jr));S0+=c,fM++,jr>ep&&(ep=jr),ac({scoreEl:C("score"),scoreValue:S0,gain:c,host:r,combo:jr,perfect:!0}),C("result").className="result bad",re(C("result")),He&&(ui.push(!0),db(),ls(ui)&&(jo=!0,C("go").disabled=!0,hb())),jo||(br=setTimeout(wA,o+Bl))}else jr=0,ic(r),P0--,Es("aLives",P0,He?It:3),C("result").className="result bad",re(C("result")),He?(ui.push(!1),db(),s=ls(ui)||Y.ecoule,s||(br=setTimeout(wA,o+ys))):s=P0<=0;C("score").textContent=String(S0),C("streak").textContent=String(jr),He&&!jo&&!s&&(ns=requestAnimationFrame(EP)),s&&(jo=!0,C("go").disabled=!0,br=setTimeout(()=>{br=0,hb()},o+ys))}function fb(e){if(!Zn||!nr)return;const t=Rn(e);if(t){if(MX(nr,t,fr)){Ul(!0);return}Ul(!1)}}let vi=[],$o=-1;function Ga(e=!1){Sm(C("sug")),vi=[],$o=-1,e||ja.fermer()}function SP(){const e=C("sug");re(e),vi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===$o&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function tK(){const e=Rn(C("answer").value),t=nr;if(!Zn||!t||e.length<1){Ga();return}if(vi=fr.filter(n=>vX(n,t)&&Rn(n.title).includes(e)).slice(0,6),!vi.length){Ga();return}$o=-1,SP(),wP(C("sug")),ja.ouvrir()}function AA(e){const t=vi[e];t&&(C("answer").value=t.title,Ga(!0),fb(t.title))}function db(){const e=D("aRemain");if(!e)return;if(!He){e.style.display="none";return}const t=Xa(ui);e.textContent=Ka(t),e.style.display="",Y.showDiamonds(t)}function hb(){jo=!0,Zn=!1,cancelAnimationFrame(ns),C("go").disabled=!0,C("answer").disabled=!0;const e=He&&!Y.ecoule&&su(ui);oc("aOver",e);const t=C("aOverSub");re(t),He?(Y.report(e),C("aOverScore").textContent=`${ui.filter(Boolean).length} / ${Oi}`,t.style.display="none"):(C("aOverScore").textContent=`Score ${S0}`,t.style.display="",t.append(`Série max ${ep}`)),He||C("aPlay").classList.add("aend"),C("aOver").classList.add("show")}function PP(){br&&clearTimeout(br),br=0}function TP(){PP(),He=Y.active,ui=[],S0=0,jr=0,fM=0,P0=He?It:3,ep=0,jo=!1,C("score").textContent="0",C("streak").textContent="0",xd(C("score").parentElement,0),Es("aLives",P0,He?It:3),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend"),C("go").disabled=!1,C("answer").disabled=!1,Xi=[],Zn=!1,C("result").textContent="",C("result").className="result",db()}function pb(){Pm=!0,TP(),tp=!1,C("aIntro").classList.remove("show"),C("aPlay").style.display="",np=performance.now(),T0()}function nK(){Pm=!0,tp=!0,TP(),C("aPlay").style.display="none",C("aIntro").classList.add("show")}function oK(){PP(),Pm=!1,Zn=!1,cancelAnimationFrame(ns),dM(),Ga(),Sm(C("sug"),!0),ja.oublier(),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend")}let CA=!1;function rK(){if(CA)return;CA=!0;const e=C("answer");e.addEventListener("input",tK),fP(C("aClavier"),e),C("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&AA(Number(n.dataset.i))}),C("go").addEventListener("click",()=>{jo||tp||br||(Zn?e.value.trim()?fb(e.value):Ul(!1):T0())}),C("aGoBtn").addEventListener("click",pb),cc("aOverAgain",pb),sr(t=>{if(!Pm)return!1;if(br)return t.key==="Enter";if(jo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(tp)return!1;const n=C("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),$o+=t.key==="ArrowDown"?1:-1,$o<0&&($o=vi.length-1),$o>=vi.length&&($o=0),e.value=vi[$o].title,SP(),!0):t.key==="Escape"?(Ga(),!0):t.key!=="Enter"?!1:n&&$o>=0?(t.preventDefault(),AA($o),!0):Zn?(e.value.trim()?fb(e.value):T0(),!0):(T0(),!0)},{section:"game",allowWhileTyping:!0})}function sK(){jo||!Zn||!nr||Ul(!1)}function iK(){jo||!Zn||!nr||Ul(!0)}uP({figer(){He&&!zs&&(zs=performance.now())},rendre(){if(!zs)return;const e=performance.now()-zs;zs=0,E0+=e,np+=e},ecouler(){if(!He)return;zs=0,np=performance.now()-AP-1}});const aK={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:nK,stop:oK,begin:pb,passer:sK,reussir:iK},Md=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],cK=Md.length,hM=3,DP=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],mb=DP.length,lK=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],kA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},uK=4e4;let Zu=0,pa=1,rp=hM,aa=0,ut=!1,fi=[],Ho=2,Ks=2,Ea=[],vs=[],Go=0,ft="idle",BP=0;const sp=new Set;function pM(e,t){const n=setTimeout(()=>{sp.delete(n),e()},t);sp.add(n)}function bu(){for(const e of sp)clearTimeout(e);sp.clear()}const Dm=vd({fillId:"mtimeFill",duration:uK,onExpire:()=>{!ut||ft==="over"||bb(!1)}}),RP=e=>DP[Math.min(e,mb)-1];function fK(e){const t=RP(e)[2];return e<=mb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-mb)))}const LA=e=>25*e;function dK(e){const t=Y.level,n=lK[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function hK(e){return Gf([...Array(Md.length).keys()]).slice(0,e)}const J2=e=>`var(${Md[e].jeton})`;function gb(){const e=C("mhud");re(e);const t=Xa(fi);if(ut){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Ka(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Es("mLives",rp,ut?It:hM),ut&&Y.showDiamonds(t)}function pK(){const e=C("mgrid");re(e),e.style.gridTemplateColumns=`repeat(${Ks},1fr)`,e.style.width=kA[Ks]??kA[4];for(let t=0;t<Ho;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{ft==="recall"&&(Go=t,Fi())}),e.appendChild(n)}}function Fi(){Array.from(C("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),ft==="observe"){t.style.backgroundColor=J2(Ea[n]);return}if(ft==="reveal"){t.style.backgroundColor=J2(Ea[n]),vs[n]===Ea[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=vs[n];t.style.backgroundColor=r>=0?J2(r):"transparent",ft==="recall"&&n===Go&&t.classList.add("m-cur")})}function mK(){const e=C("mswatches");re(e),Md.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>IP(n)),e.appendChild(o)})}function FP(e){for(const t of eo("#mswatches button"))t.disabled=e}function yb(){bu();const e=ut?dK(Math.min(fi.length,2)):RP(pa);Ho=Math.min(e[0],cK),Ks=e[1],Ea=hK(Ho),vs=new Array(Ho).fill(-1),Go=0,ft="idle",pK(),gb(),Fi(),C("mrecall").classList.add("hidden"),C("mresult").classList.remove("show"),C("mstartBtn").classList.add("hidden"),re(C("mbanner")),pM($P,950)}function $P(){if(C("mstartBtn").classList.add("hidden"),ft="observe",BP=performance.now(),Fi(),re(C("mbanner")),ut){const e=C("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}pM(Bm,fK(pa))}function EA(){ft==="observe"&&(C("mstartBtn").classList.add("hidden"),Bm())}function Bm(){ft="recall",vs=new Array(Ho).fill(-1),Go=0,C("mrecall").classList.remove("hidden"),C("mvalidBtn").disabled=!1,FP(!1),re(C("mbanner")),Fi()}function IP(e){ft==="recall"&&(vs[Go]=e,Go=Math.min(Ho-1,Go+1),Fi())}function ip(){if(ft!=="recall")return;ft="reveal",C("mvalidBtn").disabled=!0,FP(!0);let e=0;for(let r=0;r<Ho;r++)vs[r]===Ea[r]&&e++;Fi();const t=e===Ho;t&&xt.mesurer("memoire",Math.round(performance.now()-BP));const n=Ea.findIndex((r,s)=>vs[s]!==r);Y.signaler(t?"manche-gagnee":"manche-ratee",t?null:C("mgrid").children[n]??null);const o=C("mhud");if(t){Zu++;const r=LA(pa)*e*(ut?1:Gi(Zu));aa+=r,C("mtotal").textContent=String(aa),ac({scoreEl:C("mtotal"),scoreValue:aa,gain:r,host:o,combo:Zu,perfect:!0})}else Zu=0,aa+=LA(pa)*e,C("mtotal").textContent=String(aa),ic(o),rp--,gb();if(ut&&(fi.push(t),gb()),!t){const r=C("mbanner");re(r);const s=document.createElement("b");s.textContent=`${e}/${Ho}`,r.append(s," cases")}ut&&ls(fi)&&Dm.pause(),pM(()=>{if(ut){if(ls(fi)){bb(su(fi));return}pa++,yb();return}if(rp<=0){bb(!1);return}t&&pa++,yb()},t?Bl:ys)}function bb(e){bu(),Dm.stop(),ft="over",ut||(C("mrecall").classList.add("hidden"),C("mstartBtn").classList.add("hidden"),re(C("mbanner"))),oc("mresult",e),ut?(Y.report(e),C("mgain").textContent=`${fi.filter(Boolean).length} / ${Oi}`):C("mgain").textContent=`Total ${aa} points`,C("mroundName").textContent="",ut||C("mPlay").classList.add("mend"),C("mresult").classList.add("show")}function qP(){bu(),ut=Y.active,fi=[],pa=ut?5:1,rp=ut?It:hM,aa=0,Zu=0,xd(C("mhud"),0),C("mtotal").textContent="0",C("mPlay").classList.remove("mend"),C("mPlay").classList.toggle("mdefi",ut),C("mresult").classList.remove("show"),mK(),C("mswatches").classList.remove("hidden"),yb(),Dm.start(ut)}function gK(){C("mPlay").style.display="none",C("mTotalWrap").style.display="none",C("mIntro").classList.add("show")}function yK(){bu(),Dm.stop(),ft="idle",C("mrecall").classList.add("hidden");const e=C("mswatches");e.classList.add("hidden"),re(e),C("mresult").classList.remove("show"),C("mPlay").classList.remove("mend")}function _P(){C("mIntro").classList.remove("show"),C("mPlay").style.display="",qP()}let SA=!1;function bK(){SA||(SA=!0,C("mstartBtn").addEventListener("click",()=>{ut?EA():$P()}),C("mvalidBtn").addEventListener("click",ip),cc("mnextBtn",qP),C("mGoBtn").addEventListener("click",_P),sr(e=>{if(ut&&ft==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),EA(),!0;if(ft!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Ho/Ks);let o=Math.floor(Go/Ks),r=Go%Ks;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Ks-1,r+1));const s=o*Ks+r;return s<Ho&&(Go=s),Fi(),!0}if(t==="Enter")return e.preventDefault(),ip(),!0;if(t==="Backspace")return e.preventDefault(),vs[Go]=-1,Fi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Md.length&&(e.preventDefault(),IP(n-1)),!0}return!1},{section:"memoire"}))}function xK(){!ut||ft==="over"||ft==="reveal"||(bu(),C("mstartBtn").classList.add("hidden"),ft!=="recall"&&Bm(),ip())}function vK(){!ut||ft==="over"||ft==="reveal"||(bu(),C("mstartBtn").classList.add("hidden"),ft!=="recall"&&Bm(),vs=[...Ea],ip())}const MK={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:gK,stop:yK,begin:_P,passer:xK,reussir:vK};let W2=null;function OP(){return W2??=rx(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw W2=null,e}),W2}function wK(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const AK=1.5,CK=1.04;function kK(e){const[t,n,o,r]=e,s=mM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function mM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*AK,Math.max(t,n)*CK)}const LK=.1,EK=.1,PA=new WeakMap;function UP(e){let t=PA.get(e);return t||(t=SK(e.d),PA.set(e,t)),t}function SK(e){const t=PK(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*LK),r=TA(o.map(c=>c.boite)),s=BK(r),i=mM(r)*EK,a=t.filter(c=>o.includes(c)||RK(c.boite,s)||FK(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:TA(a.map(c=>c.boite))}}function PK(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:DK(f),aire:TK(f)})}return t}function TK(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function DK(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function TA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function BK(e){const[t,n,o,r]=e,s=mM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function RK(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function FK(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const NP=["contour","drapeau","capitale"],QP=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),$K=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function IK(e){return NP.filter(t=>!(t==="capitale"&&QP.has(e.fr))&&!(t==="drapeau"&&$K.has(e.fr)))}function qK(){const e=new URLSearchParams(location.search).get("forme");return NP.find(t=>t===e)??null}function _K(e,t=Ie){const n=IK(e),o=qK();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function OK(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return QP.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const DA=2,UK=4;function NK(e,t,n){const o=Rn(e);if(!o)return null;const r=t.find(c=>Rn(c.fr)===o);if(r)return r;if(o.length<UK)return null;const s=c=>ab(o,Rn(c.fr));if(n&&s(n)<=DA)return n;let i=null,a=DA+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const gM=[1e3,750,500,300,150],QK=45e3,BA="http://www.w3.org/2000/svg";let e0=0,fn=null,is=0,hn=!1,Nl=0,D0=0,yM=[],RA=null,Ql=3,ma=0,Co=!1,Fe=!1,za=[],Dr=!1,jP=0,bo=[],ap=new Map,GP={},xb=0;const cp=new Set;function lp(e,t){const n=setTimeout(()=>{cp.delete(n),e()},t);cp.add(n)}function zP(){for(const e of cp)clearTimeout(e);cp.clear()}const bM=vd({fillId:"ctimeFill",duration:QK,onExpire:()=>jK()});function jK(){!Fe||Co||!fn||(hn=!0,Co=!0,C("canswer").disabled=!0,C("cgo").disabled=!0,$i(),xM(fn.fr,!0,!0),ic(Ko("#carte .g-hud")),lp(()=>{Dr||Fm()},ys))}function vb(){return Ko("#carte .g-hud")}function Rm(){C("cHudTotal").textContent=String(Nl),C("ctotal").textContent=String(Nl),Es("cLives",Ql,Fe?It:3)}function VP(){const e=D("cRemain");if(!e)return;if(!Fe){e.style.display="none",e.textContent="";return}const t=Xa(za);e.textContent=Ka(t),e.style.display="block",Y.showDiamonds(t)}function GK(e){return NK(e,bo,fn)}function xM(e,t,n=!1){const o=C("cmask");re(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Xr=[],Io=-1,JP=null;const wd=$X(()=>C("cshape").querySelector("svg"),()=>JP),Ad=vP(()=>C("cshape"),()=>Array.from(C("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function $i(e=!1){Sm(C("csug")),Xr=[],Io=-1,!e&&(wd.fermer(),Ad.fermer())}function WP(){const e=C("csug");re(e),Xr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Io&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function zK(){const e=Rn(C("canswer").value);if(!Fe||hn||e.length<1){$i();return}if(Xr=bo.filter(t=>Rn(t.fr).includes(e)).slice(0,6),!Xr.length){$i();return}Io=-1,WP(),wP(C("csug")),wd.ouvrir(),Ad.ouvrir()}function qu(e){if(!Fe||hn)return;const t=GK(e);t&&vM(t===fn)}function vM(e){$i(e),hn=!0;const t=C("canswer");t.disabled=!0,e&&(t.value=""),C("cgo").disabled=!0,e?fp(!0,gM[is]):(Ql--,Rm(),fp(!1,0))}function VK(){const e=ap.get(Y.level)??[];return e1("carte",e.length?e:bo,t=>t.fr)}function HP(){const e=C("cstages");re(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=is&&(r.className="on"),e.appendChild(r)}const t=C("chint");re(t);const n=document.createElement("b");n.textContent=String(gM[is]),t.append(n," pts en jeu")}function JK(e){const t=yM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),C("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function FA(e){const t=C("cchoices");re(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>ZK(n,o)),t.appendChild(o)}}function WK(){if(!fn)return;const e=fn;if(Fe){const o=ap.get(e.tier)??[];let r=Jt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Jt(bo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}FA(Jt([e,...r]));return}const t=ma<=6?4:ma<=9?5:6;let n;if(ma<=3)n=Jt((ap.get(e.tier)??[]).filter(o=>o!==e));else{let o=Jt(bo.filter(r=>r!==e&&r.cont===e.cont));if(ma>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Jt(bo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Jt(bo.filter(o=>o!==e&&!n.includes(o))))),FA(Jt([e,...n.slice(0,t-1)]))}function HK(e){const t=UP(e),[n,o,r,s]=t.vb;JP=t.vb;let i;if(Fe)i=kK(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=C("cshape");re(a);const c=document.createElementNS(BA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(BA,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function YK(e){const t=C("cshape");re(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(GP[e.fr]??"")}`,t.appendChild(n)}function XK(e){const t=C("cshape");re(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function KK(e,t){wd.oublier(),Ad.oublier(),t==="drapeau"?YK(e):t==="capitale"?XK(e):HK(e)}function YP(){const e=C("cmoreBtn").parentElement;e&&(e.style.visibility=D0<yM.length?"":"hidden")}function up(){if(hn=!1,is=0,D0=0,ma++,Fe)fn=VK();else do fn=iB(bo);while(bo.length>1&&fn.fr===RA);const e=fn;RA=e.fr;const t=_K(e);if(yM=OK(e,t),KK(e,t),jP=performance.now(),re(C("cclues")),HP(),Fe){xM(e.fr,!1),$i(),re(C("cchoices"));const o=C("canswer");o.value="",o.disabled=!1,C("cgo").disabled=!1,lp(()=>{!Dr&&Fe&&!hn&&o.focus()},60)}else WK();C("cresult").classList.remove("show");const n=C("cmoreBtn").parentElement;n&&(n.style.display=""),YP(),C("cnextBtn").textContent="Suivant",Rm()}function XP(){if(!(is>=4)){for(is++,HP();D0<is;)JK(D0),D0++;YP()}}function ZK(e,t){if(!hn){if(e===fn){hn=!0,t.classList.add("right");for(const n of Array.from(C("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;fp(!0,gM[is]);return}t.classList.add("wrong"),t.disabled=!0,Ql--,Rm(),Ql<=0||is>=4?(hn=!0,fp(!1,0)):XP()}}function fp(e,t){if(!fn)return;const n=fn,o=e?0:Math.max(wd.retourRestant(),Ad.retourRestant());if(Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&(xt.reconnaitre("carte",n.fr),xt.mesurer("carte",Math.round(performance.now()-jP))),!Fe&&!e){const i=C("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Fe&&xM(n.fr,!0,!e),!e&&!Fe)for(const i of Array.from(C("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Fe||(e0++,r=t*Gi(e0)):e0=0,Nl+=r,Rm(),e?ac({scoreEl:C("cHudTotal"),scoreValue:Nl,gain:r,host:vb(),combo:Fe?0:e0,perfect:!0}):ic(vb()),Fe){za.push(e),VP(),Co=ls(za),lp(()=>{Dr||(Co?Fm():up())},o+(e?Bl:ys));return}if(e){lp(()=>{Dr||up()},o+Bl);return}C("cverdict").textContent="raté",C("canswerName").textContent=n.fr,C("canswerName").classList.add(tU);const s=C("cgain");re(s),s.className="pts",Ql<=0&&(Co=!0,C("cnextBtn").textContent="Voir le score"),C("cresult").classList.add("show")}function Fm(){bM.stop(),zP(),Fe||C("cresult").classList.remove("show");const e=Fe&&!Y.ecoule&&su(za);oc("cOver",e),Fe?(Y.report(e),C("cOverScore").textContent=`${za.filter(Boolean).length} / ${Oi}`,re(C("cOverSub"))):(C("cOverScore").textContent=`Total ${Nl} points`,C("cOverSub").textContent=`${ma} pays affrontés`),C("cOver").classList.add("show")}function Mb(){Fe=Y.active,za=[],Dr=!1,Ql=Fe?It:3,Nl=0,ma=0,Co=!1,e0=0,C("cOver").classList.remove("show"),C("cPlay").classList.toggle("cdefi",Fe),C("cTotalWrap").style.display=Fe?"none":"",$i();const e=C("canswer");e.value="",e.disabled=!1,C("cgo").disabled=!1,re(C("cmask")),VP(),xd(vb(),0),up(),bM.start(Fe)}function KP(){return Promise.all([OP(),cP()]).then(([e,t])=>{bo.length||(bo=e,ap=wK(e),GP=t)})}function ZP(){if(C("cIntro").classList.remove("show"),C("cPlay").style.display="",C("cTotalWrap").style.display="",bo.length){Mb();return}const e=++xb;Fe=Y.active,za=[],fn=null,Co=!1,Dr=!1,hn=!0,KP().then(()=>{e===xb&&!Dr&&!Co&&Mb()},()=>{})}function eZ(){C("cPlay").style.display="none",C("cTotalWrap").style.display="none",C("cIntro").classList.add("show")}function tZ(){hn=!0,Dr=!0,xb++,$i(),Sm(C("csug"),!0),wd.oublier(),Ad.oublier(),bM.stop(),zP(),C("cOver").classList.remove("show"),C("cresult").classList.remove("show")}let $A=!1;function nZ(){if($A)return;$A=!0;const e=C("canswer");e.addEventListener("input",zK),fP(C("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=C("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Io+=t.key==="ArrowDown"?1:-1,Io<0&&(Io=Xr.length-1),Io>=Xr.length&&(Io=0),e.value=Xr[Io].fr,WP();return}if(t.key==="Escape"){$i(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Fe||Dr||hn))){if(o&&Io>=0){const r=Xr[Io];e.value=r.fr,qu(r.fr);return}qu(e.value)}},!0),C("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Xr[Number(n.dataset.i)];o&&(e.value=o.fr,qu(o.fr))}),C("cgo").addEventListener("click",()=>{Fe&&qu(e.value)}),C("cmoreBtn").addEventListener("click",()=>{hn||XP()}),C("cnextBtn").addEventListener("click",()=>{Co?Fm():up()}),cc("cOverAgain",Mb),C("cGoBtn").addEventListener("click",ZP),sr(t=>t.key!=="Enter"?!1:C("cOver").classList.contains("show")?(t.preventDefault(),C("cOverAgain").click(),!0):!Fe||Dr||hn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),qu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function oZ(){if(!(!Fe||Co)){if(!fn){Co=!0,Fm();return}hn||vM(!1)}}function rZ(){!Fe||Co||!fn||hn||vM(!0)}const sZ={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:eZ,stop:tZ,begin:ZP,passer:oZ,reussir:rZ},B0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],e7=e=>`var(${e.jeton})`,t7=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];t7.map(e=>e.tries);const n7=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],iZ=75e3;let t0=0,dp=0,hp=0,Ft=3,Ii=5,Sa=6,wb=!1,pp=[],zo=[],Hn=[],In=!1,jl=0,$m=!1,Bn=0,mp=3,Ms=!1,Rt=!1,Pa=!1;const IA=e=>Ie()*e|0,Im=vd({fillId:"ktimeFill",duration:iZ,onExpire:()=>{!Rt||Ms||(In=!0,Pa=!1,Ms=!0,ic(Ko("#code .g-hud")),MM(),AM())}});function MM(){const e=D("kRemain");if(!e)return;if(!Rt){e.style.display="none",e.textContent="";return}const t=Xa(Ms?[Pa]:[],1);e.textContent=Ka(t),e.style.display="",Y.showDiamonds(t)}function Ab(){C("kHudTotal").textContent=String(jl),C("ktotal").textContent=String(jl);const e=D("kHudTotalWrap"),t=D("kLives");if(Rt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Es("kLives",mp,3)}function aZ(){if(wb)return Array.from({length:Ft},()=>IA(Ii));const e=Array.from({length:Ii},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=IA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Ft)}function cZ(e){let t=0;const n=new Array(B0.length).fill(0),o=new Array(B0.length).fill(0);for(let s=0;s<Ft;s++)e[s]===pp[s]?t++:(n[pp[s]]++,o[e[s]]++);let r=0;for(let s=0;s<B0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function Ef(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=B0[e];n.style.backgroundColor=e7(o),n.setAttribute("aria-label",o.name)}return n}function lZ(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Ft;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function uZ(){return Ft<=3?38:Ft===4?36:Ft===5?34:30}function fZ(){return Ft<=4?10:9}function qA(e){for(let t=0;t<Ft;t++){const n=Hn[t],o=n!=null?Ef(n):Ef(-1,"slot");t===Bn&&o.classList.add("sel"),o.addEventListener("click",()=>{In||(Bn=t,Cd())}),e.appendChild(o)}}function Cd(){const e=C("kboard");re(e),Rt?(e.style.setProperty("--kpeg",`${uZ()}px`),e.style.setProperty("--kgap",`${fZ()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=C("kPlayArea");t.style.setProperty("--k-rangs",String(Sa)),t.style.setProperty("--k-long",String(Ft)),t.style.setProperty("--k-couleurs",String(Ii));for(let o=0;o<Sa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<zo.length){const a=zo[o];r.classList.add("done");for(const c of a.g)i.appendChild(Ef(c));r.appendChild(i),r.appendChild(lZ(a.fb.ex,a.fb.co))}else if(o===zo.length&&!In)r.classList.add("active"),qA(i),r.appendChild(i);else{for(let a=0;a<Ft;a++)i.appendChild(Ef(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=C("kcur");if(re(n),!In&&zo.length<Sa){const o=document.createElement("div");o.className="k-pegs",qA(o),n.appendChild(o)}C("kokBtn").disabled=In||Hn.includes(null)||Hn.length!==Ft}function dZ(){const e=C("kpalette");re(e);for(let t=0;t<Ii;t++){const n=B0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=e7(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>o7(t)),e.appendChild(o)}}function _A(){for(let e=0;e<Ft;e++)if(Hn[e]==null)return e;return-1}function o7(e){if(In||e>=Ii||((Bn<0||Bn>=Ft)&&(Bn=_A()),Bn<0))return;Hn[Bn]=e;const t=_A();t>=0&&(Bn=t),Cd()}function OA(){if(!In){if(Hn[Bn]!=null)Hn[Bn]=null;else for(let e=Bn-1;e>=0;e--)if(Hn[e]!=null){Hn[e]=null,Bn=e;break}Cd()}}function UA(){if(In||Hn.includes(null))return;const e=Hn.map(o=>o),t=cZ(e);zo.push({g:e,fb:t});const n=t.ex===Ft;Hn=new Array(Ft).fill(null),Bn=0,(n||zo.length>=Sa)&&wM(n),Cd()}function r7(){const e=Rt?t7[Math.min(4,Math.max(0,Y.level-1))]:n7[dp];Ft=e.len,Ii=e.colors,Sa=e.tries,wb=e.repeats,!Rt&&hp>0&&(Sa=Math.max(7,Sa-hp)),pp=aZ(),zo=[],Hn=new Array(Ft).fill(null),Bn=0,In=!1,C("kresult").classList.remove("show"),C("kplay").style.display="",C("knextBtn").textContent="Suivant";const t=C("kbanner");if(re(t),!Rt){const n=document.createElement("b");n.textContent=String(Ft);const o=document.createElement("b");o.textContent=String(Ii),t.append(n," cases · ",o,wb?" couleurs · répétitions":" couleurs · sans répétition")}dZ(),Cd(),Im.start(Rt)}function wM(e){Im.stop(),In=!0,Y.signaler(e?"manche-gagnee":"manche-ratee",null,It),e&&xt.mesurer("code",zo.length),Rt||(C("kplay").style.display="none");let t=e?Math.max(100,1e3-(zo.length-1)*120):0;e?(t0++,t*=Rt?1:Gi(t0)):t0=0,jl+=t,Ab();const n=Ko("#code .g-hud");if(e?ac({scoreEl:C("kHudTotal"),scoreValue:jl,gain:t,host:n,combo:Rt?0:t0,perfect:!0}):ic(n),Rt){Pa=e,Ms=!0,MM(),AM();return}C("kverdict").textContent=e?`résolu en ${zo.length} essai${zo.length>1?"s":""}`:"perdu";const o=C("kcodeReveal");re(o);for(const s of pp)o.appendChild(Ef(s));const r=C("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(mp--,Ab()),e&&(dp<n7.length-1?dp++:hp++),mp<=0&&(Ms=!0,C("knextBtn").textContent="Voir le score"),C("kresult").classList.add("show")}function AM(){Im.stop(),Rt||C("kresult").classList.remove("show"),oc("kOver",Pa),Rt?(Y.report(Pa),C("kOverScore").textContent=`${Pa?1:0} / 1`,C("kOverSub").textContent=""):(C("kOverScore").textContent=`Total ${jl} points`,C("kOverSub").textContent=""),C("kOver").classList.add("show")}function s7(){Rt=Y.active,Pa=!1,dp=0,hp=0,jl=0,mp=3,Ms=!1,$m=!0,t0=0,C("kPlayArea").classList.toggle("kdefi",Rt),C("kOver").classList.remove("show"),xd(Ko("#code .g-hud"),0),MM(),Ab(),r7()}function i7(){C("kIntro").classList.remove("show"),C("kPlayArea").style.display="",s7(),C("kTotalWrap").style.display=Rt?"none":""}function hZ(){$m=!1;const e=C("kPlayArea");e.style.display="none",C("kTotalWrap").style.display="none",C("kIntro").classList.add("show")}function pZ(){$m=!1,In=!0,Im.stop(),C("kOver").classList.remove("show"),C("kresult").classList.remove("show")}let NA=!1;function mZ(){NA||(NA=!0,C("keraseBtn").addEventListener("click",OA),C("kokBtn").addEventListener("click",UA),C("knextBtn").addEventListener("click",()=>{Ms?AM():r7()}),cc("kOverAgain",s7),C("kGoBtn").addEventListener("click",i7),sr(e=>!$m||In?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Ii?(o7(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),OA(),!0):e.key==="Enter"?(UA(),!0):!1,{section:"code"}))}function gZ(){!Rt||In||Ms||wM(!1)}function yZ(){!Rt||In||Ms||wM(!0)}const bZ={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:hZ,stop:pZ,begin:i7,passer:gZ,reussir:yZ},xZ=["+","−","×","÷"],vZ=3,H2=["calcul","voles","symboles"],CM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],MZ=CM.length;function qm(e){return CM[a7(e)-1]}function a7(e){return Math.min(MZ,Math.max(1,Math.floor(e)||1))}function wZ(e,t="calcul"){const n=qm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function AZ(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const c7=Math.max(...CM.map(e=>String(AZ(e)).length));function _s(e,t){return Bo(Math.min(e,t),Math.max(e,t))}function Cb(e,t){const n=qm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=_s(o,n.addMax-o),s=_s(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=_s(Math.min(2*o,n.addMax),n.addMax),s=_s(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=_s(n.tableMin,n.tableMax),s=_s(n.multMin,n.multMax);return Bo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=_s(n.tableMin,n.tableMax),s=_s(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function l7(){let e=[];return()=>(e.length===0&&(e=Jt(xZ)),e.pop())}function CZ(e){return`${e.a} ${e.op} ${e.b}`}const kZ=400,LZ=200;function u7(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const Y2=e=>String(e).split("").map(Number);function EZ(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(u7(u,t,f)===d&&++o>1)return o}return o}function QA(e,t){const n=t.map((o,r)=>[e,r]);return Jt(n).slice(0,Math.max(1,t.length-1))}function jA(e,t){const n=[Y2(e.a),Y2(e.b),Y2(e.answer)],o=[QA(0,n[0]),QA(1,n[1])],r=Jt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),EZ(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function SZ(e,t){const n=qm(e).trous;for(let o=0;o<kZ;o++){const r=o<LZ?n:Bo(1,n),s=jA(Cb(e,t),r);if(s)return s}for(;;){const o=jA(Cb(e,t),1);if(o)return o}}function PZ(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const f7=["rond","triangle","carre","etoile"],GA=["+","−","×"],zA=999,TZ=400;function VA(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=u7(n,o,t[e.symboles[r+1]])}),n}function DZ(e,t,n){const o=Array.from({length:e},()=>Bo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Bo(0,2)]];for(let x=1;x<e;x++){const M=Bo(0,x-1),b=GA[Bo(0,2)],A=Bo(0,1)?[x,M]:[M,x],w=VA({symboles:A,ops:[b]},o);if(!(w>=1)||w>zA)return null;i.push({symboles:A,ops:[b],resultat:w})}const a=(x,M,b)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(x)&&A.symboles.includes(M)&&(!b||A.ops[0]===b)),c=[];for(let x=0;x<e;x++)for(let M=x+1;M<e;M++)(e===2||!a(x,M))&&c.push([x,M]);const u=c.filter(x=>x.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[Bo(0,f.length-1)],p=GA.filter(x=>!a(d,h,x)),m=p[Bo(0,p.length-1)],g={symboles:Bo(0,1)?[d,h]:[h,d],ops:[m]},y=VA(g,o);return!(y>=0)||y>zA?null:{valeurs:o,formes:Jt(f7).slice(0,e),indices:i,question:g,reponse:y}}function BZ(e){const t=qm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,f7.length);r>=2;r--)for(let s=0;s<TZ;s++){const i=DZ(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const RZ={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function FZ(e){const t=o=>o.symboles.map((r,s)=>RZ[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function $Z(e,t,n){switch(e){case"calcul":{const o=Cb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=SZ(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=BZ(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function IZ(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function kM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function qZ(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function _Z(e){switch(e.epreuve){case"calcul":return CZ(e.calcul);case"voles":return PZ(e.voles);case"symboles":return FZ(e.symboles)}}const OZ=" ";function kr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function Sf(e,t,n=!1){const o=kr(e||OZ,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function d7(e,t,n){const o=n?Sf(e.reponse,n,!0):Sf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(h7)),o}const h7=c7,_u="http://www.w3.org/2000/svg";function p7(e){const t=document.createElementNS(_u,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(_u,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(_u,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(_u,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(_u,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function m7(e){const t=kr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function UZ(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=m7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(Sf(String(a),n));else{const f=t[u];r.append(Sf(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(kr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(kr(" = ","co-op"))}),r}function JA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(p7(e.formes[o]));const s=t.ops[r];s&&n.append(kr(s,"co-op"))}),n}function NZ(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(JA(o,a),kr("=","co-op"),kr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(d7(e,t,n)),r.append(JA(o,o.question),kr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(p7(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function QZ(e,t,n,o){switch(re(e),t.epreuve){case"calcul":{const r=t.calcul,s=m7(`${r.a}${r.b}`.length+6+h7);s.append(String(r.a),kr(` ${r.op} `,"co-op"),String(r.b),kr(" = ","co-op"),d7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(UZ(t.voles,n,o));return;case"symboles":e.appendChild(NZ(t,n,o))}}function jZ(e,t,n){if(re(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(Sf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const GZ=120,WA=700,zZ=75e3;let n0=0,zt=!1,Va=1,_m=0,Pf=3,Ut=!1,Ja=[],kb=0,ot=null,or=!1,Om=null,Lb=0,g7=l7(),xr="",Eb=0,LM=0;const gp=new Set;function Um(e,t){const n=setTimeout(()=>{gp.delete(n),e()},t);return gp.add(n),n}function kd(){for(const e of gp)clearTimeout(e);gp.clear(),Mi=null,o0=null}const Nm=vd({duration:zZ,onExpire:()=>{zt&&Ld(!1)}});function Tf(){return C("co_frame")}function y7(){Tf().classList.remove("on")}function EM(){if(!ot)return;const e=Tf();QZ(e,ot,xr,Om),e.setAttribute("aria-label",_Z(ot)),e.classList.add("on")}function b7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function x7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Mi=null,o0=null,v7=0,M7=0,SM=0;function w7(e,t=e){Ut||(x7(e,!1,t>0?e/t:1),Mi&&clearTimeout(Mi),v7=t,M7=Date.now()+e,Mi=Um(()=>{zt&&Ld(!1)},e))}function VZ(){Mi&&(clearTimeout(Mi),SM=Math.max(0,M7-Date.now())),Mi=null}const JZ=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function WZ(){C("co_pad").classList.remove("hidden"),C("co_entry").classList.remove("hidden");const e=C("co_keys");re(e);for(const t of JZ){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Sb(t)),e.appendChild(n)}yp("")}function yp(e){xr=e,jZ(C("co_entry"),zt?ot:null,e),ot&&Tf().classList.contains("on")&&EM()}function Sb(e){if(!(!zt||or||!ot)){if(LM=performance.now(),e==="⏎"){kM(ot,xr)&&PM();return}if(e==="⌫")yp(xr.slice(0,-1));else if(xr.length<IZ(ot,c7))yp(xr+e);else return;HZ()}}function HZ(){if(o0&&clearTimeout(o0),o0=null,!ot||!kM(ot,xr)){!Mi&&!Ut&&zt&&!or&&w7(Math.max(SM,1),v7);return}VZ(),x7(WA,!0),o0=Um(PM,WA)}function PM(){!zt||or||!ot||Ld(qZ(ot,xr))}function TM(e){C("co_ask").textContent=e}function YZ(){const e=D("co_remain");if(!e)return;if(!Ut){e.style.display="none";return}const t=Xa(Ja);e.textContent=Ka(t),e.style.display="",Y.showDiamonds(t)}function DM(){Es("co_lives",Pf,Ut?It:3),YZ()}function A7(){if(!zt)return;kd();const e=H2[Ut?Math.min(Ja.length,H2.length-1):Lb%H2.length];Lb++;const t=$Z(e??"calcul",Va,g7);ot=null,or=!1,Om=null,y7(),TM(""),C("co_entry").classList.remove("right","wrong"),C("co_entry").classList.add("hidden"),C("co_pad").classList.add("hidden"),Ut||b7(),Um(()=>XZ(t),GZ)}function XZ(e){zt&&(ot=e,Eb=performance.now(),LM=Eb,SM=0,WZ(),EM(),w7(wZ(Va,e.epreuve)))}function KZ(e){const t=C("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&ot&&(t.textContent=`${xr||"—"} → ${ot.reponse}`)}function Ld(e){if(!(!zt||or)){or=!0,kd(),b7(),Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&xt.mesurer("compte",Math.round(LM-Eb)),ot&&(Om=e?"juste":"faux",KZ(e),EM());for(const t of eo("#co_keys .co-key"))t.style.pointerEvents="none";if(TM(""),e){n0++;const t=Va*(Ut?1:Gi(n0));_m+=t,Ut||kb++,ac({gain:t,anchor:C("co_stage"),combo:n0,perfect:!0})}else n0=0,Pf--;Ut&&Ja.push(e),DM(),Ut||(Va=a7(1+Math.floor(kb/vZ))),Um(()=>{if(!zt)return;(Ut?ls(Ja)||Y.ecoule:Pf<=0)?ZZ():A7()},e?Bl:ys)}}function ZZ(){zt=!1,Nm.stop(),kd(),Ut||C("co_zone").classList.remove("show");const e=Ut&&!Y.ecoule&&su(Ja);oc("co_result",e),Ut?(Y.report(e),C("co_finalScore").textContent=`${Ja.filter(Boolean).length} / ${Oi}`,C("co_finalLevel").textContent=""):(C("co_finalScore").textContent=`Score ${_m}`,C("co_finalLevel").textContent=`Niveau ${Va}`),C("co_result").classList.add("show")}function C7(){y7(),re(Tf()),Tf().removeAttribute("aria-label"),TM(""),yp(""),C("co_pad").classList.add("hidden"),C("co_entry").classList.add("hidden"),C("co_entry").classList.remove("right","wrong"),re(C("co_keys"))}function Pb(){Ut=Y.active,Ja=[],kb=0,Va=Ut?Y.level:1,_m=0,Pf=Ut?It:3,zt=!0,n0=0,ot=null,or=!1,Om=null,Lb=0,g7=l7(),C7(),C("co_intro").classList.remove("show"),C("co_play").style.display="",C("co_result").classList.remove("show"),C("co_zone").classList.add("show"),DM(),Nm.start(Ut),A7()}function eee(){zt=!1,Nm.stop(),kd(),C("co_play").style.display="none",C("co_intro").classList.add("show"),C("co_zone").classList.remove("show"),C("co_result").classList.remove("show"),C7(),Va=1,_m=0,Pf=3,DM()}function tee(){zt=!1,Nm.stop(),kd(),C("co_result").classList.remove("show")}let HA=!1;function nee(){HA||(HA=!0,C("co_goBtn").addEventListener("click",Pb),cc("co_againBtn",Pb),sr(e=>e.key==="Enter"||e.code==="NumpadEnter"?C("co_result").classList.contains("show")?(e.preventDefault(),C("co_againBtn").click(),!0):C("co_intro").classList.contains("show")?(e.preventDefault(),C("co_goBtn").click(),!0):zt&&!or&&ot&&kM(ot,xr)?(e.preventDefault(),PM(),!0):!1:!zt||or||!ot?!1:e.key==="Backspace"?(e.preventDefault(),Sb("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Sb(e.key),!0):!1,{section:"compte"}))}function oee(){!zt||or||!ot||Ld(!1)}function ree(){!zt||or||!ot||Ld(!0)}const see={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:eee,stop:tee,begin:Pb,passer:oee,reussir:ree},iee=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,aee=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,cee=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,lee=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,uee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",fee=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,dee=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,hee=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,pee=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,mee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",gee=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,yee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",bee=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,xee=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,vee=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,Mee=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,wee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",Aee=""+new URL("ori-rvMasorS.svg",import.meta.url).href,Cee=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,kee=""+new URL("per-C3XGuirF.svg",import.meta.url).href,Lee=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,Eee=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,See=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,Pee=""+new URL("uma-CazFfclM.svg",import.meta.url).href,Tee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Dee=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,Bee=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,Ree=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,Fee=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,$ee=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,Iee=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,qee=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,_ee=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,Oee=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,Uee=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,Nee=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,Qee=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,jee=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,Gee=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,zee=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,Vee=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,Jee=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,Wee=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,Hee=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,Yee=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Xee=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,Kee=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,Zee=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,ete=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,tte=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,nte=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,ote=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,rte=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,ste=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,ite=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,ate=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,cte=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,lte=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,ute=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,fte=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,dte=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,hte=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,pte=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,mte=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,gte=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,yte=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,bte=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,xte=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,vte=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,Mte=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,wte=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,Ate=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,Cte=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,kte=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,Lte=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,Ete=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,Ste=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,Pte=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,Tte=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,Dte=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,Bte=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Rte=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,Fte=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,$te=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,Ite=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,qte=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,_te=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Ote=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Ute=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,Nte=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,Qte=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,jte=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,Gte=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,zte=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,Vte=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Jte=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Wte=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Hte=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,Yte=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Xte=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Kte=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,Zte=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,ene=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,tne=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,nne=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,one=Object.assign({"../assets/constellations/and.svg":iee,"../assets/constellations/aql.svg":aee,"../assets/constellations/aur.svg":cee,"../assets/constellations/boo.svg":lee,"../assets/constellations/cas.svg":uee,"../assets/constellations/cep.svg":fee,"../assets/constellations/cma.svg":dee,"../assets/constellations/crb.svg":hee,"../assets/constellations/cru.svg":pee,"../assets/constellations/crv.svg":mee,"../assets/constellations/cyg.svg":gee,"../assets/constellations/del.svg":yee,"../assets/constellations/dra.svg":bee,"../assets/constellations/gem.svg":xee,"../assets/constellations/her.svg":vee,"../assets/constellations/leo.svg":Mee,"../assets/constellations/lyr.svg":wee,"../assets/constellations/ori.svg":Aee,"../assets/constellations/peg.svg":Cee,"../assets/constellations/per.svg":kee,"../assets/constellations/sco.svg":Lee,"../assets/constellations/sgr.svg":Eee,"../assets/constellations/tau.svg":See,"../assets/constellations/uma.svg":Pee,"../assets/constellations/umi.svg":Tee,"../assets/monuments/aboussimbel.webp":Dee,"../assets/monuments/alhambra.webp":Bee,"../assets/monuments/angkor.webp":Ree,"../assets/monuments/arc.webp":Fee,"../assets/monuments/basile.webp":$ee,"../assets/monuments/bigben.webp":Iee,"../assets/monuments/borobudur.webp":qee,"../assets/monuments/brandebourg.webp":_ee,"../assets/monuments/carcassonne.webp":Oee,"../assets/monuments/chambord.webp":Uee,"../assets/monuments/chichen.webp":Nee,"../assets/monuments/citeinterdite.webp":Qee,"../assets/monuments/colisee.webp":jee,"../assets/monuments/djenne.webp":Gee,"../assets/monuments/eiffel.webp":zee,"../assets/monuments/gizeh.webp":Vee,"../assets/monuments/goldengate.webp":Jee,"../assets/monuments/himeji.webp":Wee,"../assets/monuments/liberte.webp":Hee,"../assets/monuments/machupicchu.webp":Yee,"../assets/monuments/moais.webp":Xee,"../assets/monuments/msm.webp":Kee,"../assets/monuments/muraille.webp":Zee,"../assets/monuments/neuschwanstein.webp":ete,"../assets/monuments/notredame.webp":tte,"../assets/monuments/pantheon.webp":nte,"../assets/monuments/parthenon.webp":ote,"../assets/monuments/persepolis.webp":rte,"../assets/monuments/petra.webp":ste,"../assets/monuments/pise.webp":ite,"../assets/monuments/pontcharles.webp":ate,"../assets/monuments/pontdugard.webp":cte,"../assets/monuments/potala.webp":lte,"../assets/monuments/sagrada.webp":ute,"../assets/monuments/saintesophie.webp":fte,"../assets/monuments/shwedagon.webp":dte,"../assets/monuments/stonehenge.webp":hte,"../assets/monuments/tajmahal.webp":pte,"../assets/monuments/templeduciel.webp":mte,"../assets/monuments/towerbridge.webp":gte,"../assets/portraits/bach.webp":yte,"../assets/portraits/balzac.webp":bte,"../assets/portraits/baudelaire.webp":xte,"../assets/portraits/beethoven.webp":vte,"../assets/portraits/berlioz.webp":Mte,"../assets/portraits/bernhardt.webp":wte,"../assets/portraits/catherine2.webp":Ate,"../assets/portraits/chopin.webp":Cte,"../assets/portraits/curie.webp":kte,"../assets/portraits/darwin.webp":Lte,"../assets/portraits/dumas.webp":Ete,"../assets/portraits/eiffel.webp":Ste,"../assets/portraits/einstein.webp":Pte,"../assets/portraits/elisabeth1.webp":Tte,"../assets/portraits/freud.webp":Dte,"../assets/portraits/galilee.webp":Bte,"../assets/portraits/hugo.webp":Rte,"../assets/portraits/lavoisier.webp":Fte,"../assets/portraits/lincoln.webp":$te,"../assets/portraits/liszt.webp":Ite,"../assets/portraits/louis14.webp":qte,"../assets/portraits/lovelace.webp":_te,"../assets/portraits/marie-antoinette.webp":Ote,"../assets/portraits/marx.webp":Ute,"../assets/portraits/mendeleiev.webp":Nte,"../assets/portraits/mozart.webp":Qte,"../assets/portraits/napoleon.webp":jte,"../assets/portraits/newton.webp":Gte,"../assets/portraits/nightingale.webp":zte,"../assets/portraits/pasteur.webp":Vte,"../assets/portraits/rembrandt.webp":Jte,"../assets/portraits/rousseau.webp":Wte,"../assets/portraits/sand.webp":Hte,"../assets/portraits/shakespeare.webp":Yte,"../assets/portraits/sissi.webp":Xte,"../assets/portraits/tesla.webp":Kte,"../assets/portraits/tolstoi.webp":Zte,"../assets/portraits/van-gogh.webp":ene,"../assets/portraits/verne.webp":tne,"../assets/portraits/voltaire.webp":nne}),rne={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},sne=(()=>{const e={};for(const[t,n]of Object.entries(one)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function ine(e){const t=rne[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function ane(e){const t=ine(e);return t?sne[t]??null:null}function cne(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const k7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function lne(e,t,n=k7){const o=une(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return e1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return e1("pansophie",a.length?a:i,c=>c.id)}function une(){const e=new URLSearchParams(location.search).get("famille");return k7.find(t=>t.famille===e)?.famille??null}function fne(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Ie()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const dne=3,hne=5,pne=45e3;let Ds=!1,Fn=!1,Gl=1,Ed=3,BM=0,r0=0,zl=[],Tb=0,Vl=null,Wa=!1,Db=null,L7=0;const bp=new Set;function mne(e,t){const n=setTimeout(()=>{bp.delete(n),e()},t);bp.add(n)}function Sd(){for(const e of bp)clearTimeout(e);bp.clear()}const xu=vd({duration:pne,onExpire:()=>{Ds&&!Wa&&Pd(null)}});function gne(){const e=C("pa_remain");if(!Fn){e.style.display="none";return}const t=Xa(zl);e.textContent=Ka(t),e.style.display="",Y.showDiamonds(t)}function RM(){Es("pa_lives",Ed,Fn?It:3),gne()}function FM(){return eo("#pa_props .pa-prop")}function E7(e){const t=e?ane(e):null,n=t?.cadre===!0;C("pa_play").classList.toggle("avec-portrait",t!==null),C("pa_portrait").classList.toggle("encadre",n),C("pa_question").classList.toggle("sr-only",n);const o=C("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=cne(e.famille)}function S7(){if(!Ds)return;Sd();const e=lne(Gl,Db);Vl=e,Db=e.famille,Wa=!1,C("pa_question").textContent=e.question,E7(e);const t=C("pa_props");re(t),fne(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Pd(r)),t.append(r)}),L7=performance.now(),xu.resume()}function Pd(e){if(!Ds||Wa||!Vl)return;Wa=!0,xu.pause();const t=Vl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of FM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(Y.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&xt.mesurer("pansophie",Math.round(performance.now()-L7)),n){r0++;const r=Gl*(Fn?1:Gi(r0));BM+=r,Fn||Tb++,ac({gain:r,anchor:C("pa_lecture"),combo:r0,perfect:!0})}else r0=0,Ed--;Fn&&zl.push(n),RM(),Fn||(Gl=Math.min(hne,1+Math.floor(Tb/dne))),mne(yne,n?Bl:ys)}function yne(){if(!Ds||!Wa)return;(Fn?ls(zl)||Y.ecoule:Ed<=0)?bne():S7()}function bne(){Ds=!1,xu.stop(),Sd();const e=Fn&&!Y.ecoule&&su(zl);oc("pa_result",e),Fn?(Y.report(e),C("pa_finalScore").textContent=`${zl.filter(Boolean).length} / ${Oi}`,C("pa_finalLevel").textContent=""):(C("pa_finalScore").textContent=`Score ${BM}`,C("pa_finalLevel").textContent=`Niveau ${Gl}`),C("pa_result").classList.add("show")}function P7(){C("pa_question").textContent="",re(C("pa_props")),E7(null)}function Bb(){Sd(),Fn=Y.active,Gl=Fn?Y.level:1,Ed=Fn?It:3,BM=0,r0=0,zl=[],Tb=0,Vl=null,Wa=!1,Db=null,Ds=!0,P7(),C("pa_intro").classList.remove("show"),C("pa_play").style.display="",C("pa_result").classList.remove("show"),RM(),xu.start(Fn),S7()}function xne(){Ds=!1,xu.stop(),Sd(),C("pa_play").style.display="none",C("pa_intro").classList.add("show"),C("pa_result").classList.remove("show"),P7(),Gl=1,Ed=3,Fn=!1,RM()}function vne(){Ds=!1,xu.stop(),Sd(),C("pa_result").classList.remove("show")}function Mne(){Pd(null)}function wne(){if(!Vl)return;const e=FM().find(t=>t.textContent===Vl?.bonne)??null;e&&Pd(e)}let YA=!1;function Ane(){YA||(YA=!0,C("pa_goBtn").addEventListener("click",Bb),cc("pa_againBtn",Bb),sr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return C("pa_result").classList.contains("show")?(e.preventDefault(),C("pa_againBtn").click(),!0):C("pa_intro").classList.contains("show")?(e.preventDefault(),C("pa_goBtn").click(),!0):!1;if(!Ds||Wa||!/^[1-4]$/.test(e.key))return!1;const t=FM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Pd(t),!0):!1},{section:"pansophie"}))}const Cne={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:xne,stop:vne,begin:Bb,passer:Mne,reussir:wne},Ce={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},kne=-Math.SQRT1_2,Lne=-Math.SQRT1_2,s0=Ce.vitesse*Ce.duree+1;function Ene(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<s0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const x=s-e.cx,M=i-e.cy,b=x*a+M*c,A=x*x+M*M-e.R*e.R;if(b<0&&A>-.001){const w=b*b-A;if(w>0){const L=-b-Math.sqrt(w);L>1e-6&&L<g&&(g=L,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=s0){g=s0-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(s0);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const w=(s-e.cx)/e.R,L=(i-e.cy)/e.R,E=a*w+c*L;a-=2*E*w,c-=2*E*L,u.coups.push({s:f,ang:Math.atan2(L,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function T7(e,t=Ce.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=Ene(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Sne(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function D7(e){return e<0||e>=Ce.duree?0:Math.pow(1-e/Ce.duree,1.6)}function B7(e){const t=Ce.clapotis;return[{delai:0,nb:Ce.anneaux,ecart:Ce.ecart,amp0:1,k0:0},{delai:e.retour/Ce.vitesse,nb:t.anneaux,ecart:Ce.ecart*t.ecart,amp0:t.part*(1-Ce.amorti),k0:2}]}function R7(e,t){const n=D7(t);if(n<=0)return[];const o=[],r=Ce.vitesse;for(const s of B7(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>s0)continue;const u=Ce.encre*s.amp0*Math.pow(Ce.decroit,i)*n;if(u<.004)continue;const f=Math.max(Ce.traitMin,Ce.trait*(1-Ce.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function Pne(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ce.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of R7(e,t)){for(let m=0;m<r;m++)c[m]=Sne(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],x=a[g],M=Math.hypot(x.x-y.x,x.y-y.y);if(M>p)continue;let b=f*Math.pow(i,Math.min(y.b,x.b));b*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*kne+y.uy*Lne;if(b*=1-Ce.reflets*.5*A,A>.15){const w=Ce.filet;n(!0,d*.9,Math.min(1,Ce.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,x.x-x.ux*w,x.y-x.uy*w)}n(!1,d,b,y.x,y.y,x.x,x.y)}}}function Tne(e,t){const n=Ce.cases,o=Ce.tau,r=Ce.vitesse,s=1-Ce.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of R7(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,x=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[x]=i[x]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ce.encre*.3)))*Ce.flex;return i}function Dne(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function Bne(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/Ce.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,L,E,k,T)=>{h[w]=L-t/2,p[w]=E-t/2,m[w]=k,g[w]=T},x=(w,L,E,k)=>y(w,L+s*Math.cos(k),E+s*Math.sin(k),-Math.cos(k),-Math.sin(k)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let L=w*d,E=0;for(;E<7&&L>=M[E];)L-=M[E++];E===0?y(w,s+L,0,0,1):E===1?x(w,o-s,s,-Math.PI/2+L/s):E===2?y(w,o,s+L,-1,0):E===3?x(w,o-s,r-s,L/s):E===4?y(w,o-s-L,r,0,-1):E===5?x(w,s,r-s,Math.PI/2+L/s):E===6?y(w,0,r-s-L,1,0):x(w,s,s,Math.PI+L/s)}const b=(w,L,E)=>w<s?-c*(s-w)/s:w>L-s?E+c*(w-(L-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const L=w.x+t/2,E=w.y+t/2,k=w.cote===0?b(L,o,i):w.cote===1?i+c+b(E,r,a):w.cote===2?i+a+2*c+b(o-L,o,i):2*i+a+3*c+b(r-E,r,a);return(Math.round(k/u*f)%f+f)%f}}}const Ou=1e3/240;function Rne(e,t){const n=Ce.cadre,{n:o,pas:r}=t,s=Math.ceil(Ce.duree/Ou),i=new Float32Array((s+1)*o),a=1-Ce.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let w=-u;w<=u;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of B7(e))if(Number.isFinite(w.delai))for(let L=0;L<w.nb;L++){const E=w.amp0*Math.pow(Ce.decroit,L),k=w.delai+L*w.ecart;for(const T of e.rais)for(const P of T.bords){const S=k+P.s/Ce.vitesse;if(S>=Ce.duree)break;const R=Math.round(S/Ou)*o,B=t.indice(P),F=E*D7(S)*Math.pow(a,P.b);for(let I=-u;I<=u;I++){const $=R+(B+I+o)%o;i[$]=i[$]+F*f[I+u]}}}const d=Ou/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),x=new Float32Array(o);const M=Math.floor(s/2)+1,b=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let P=0;P<o;P++){const S=y[P],R=(y[(P+o-1)%o]-2*S+y[(P+1)%o])/(r*r);x[P]=(2*S-g[P]*(1-m)+d*d*(h*R-p*p*S))/(1+m)+i[(w-1)*o+P]*d}const L=Math.min(1,Math.max(0,(Ce.duree-w*Ou)/n.fin)),E=L*L*(3-2*L),k=w%2===0;for(let P=0;P<o;P++){const S=x[P]*E;Math.abs(S)>A&&(A=Math.abs(S)),k&&(b[w/2*o+P]=S)}const T=g;g=y,y=x,x=T}for(let w=0;w<b.length;w++)b[w]=b[w]/A*n.creux;return{n:o,pas:Ou*2,lignes:M,table:b}}function Fne(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let R0=0,Qh=!1;function F7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function $M(){Qh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function $7(){R0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(R0),R0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),$M()}function I7(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let ih=null;function q7(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(ih?.cle===i)return ih;const a=Bne(e,r,s);return ih={cle:i,contour:a,ondulation:Rne(n??T7(e),a)},ih}function $ne(){if(F7())return;const e=I7();e&&q7(e.scene,e.cadre)}function Ine(){if($7(),F7())return!1;const e=I7();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=T7(e.scene),{contour:p,ondulation:m}=q7(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),x=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,b=getComputedStyle(o),A=b.borderTopColor,w=parseFloat(b.borderTopWidth)||1.5,L=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Qh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const k=()=>{d.beginPath();for(let B=0;B<p.n;B++){const F=g[B],I=p.x[B]+p.nx[B]*F,$=p.y[B]+p.ny[B]*F;B===0?d.moveTo(I,$):d.lineTo(I,$)}d.closePath()},T=new Map,P=(B,F,I,$,_,O,V)=>{if(I<.004)return;const J=Math.min(1,Math.round(I*48)/48);if(J<=0)return;const Z=`${B?1:0}|${F.toFixed(2)}|${J}`;let K=T.get(Z);K||(K={papier:B,w:F,a:J,pts:[]},T.set(Z,K)),K.pts.push($,_,O,V)},S=performance.now(),R=()=>{const B=performance.now()-S;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),B>=Ce.duree){R0=0,n.classList.remove("sur-echo"),$M();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),Qh&&(Fne(m,B,g),k(),d.clip()),T.clear(),Pne(h,B,P),d.lineCap="butt",d.lineJoin="round";for(const Z of T.values()){d.strokeStyle=Z.papier?bn(L,Z.a):bn(x,Z.a),d.lineWidth=Z.w,d.beginPath();const K=Z.pts;let Me=NaN,N=NaN;for(let Q=0;Q<K.length;Q+=4)(K[Q]!==Me||K[Q+1]!==N)&&d.moveTo(K[Q],K[Q+1]),Me=K[Q+2],N=K[Q+3],d.lineTo(Me,N);d.stroke()}d.restore(),Qh&&(k(),d.strokeStyle=bn(A,1),d.lineWidth=w,d.stroke());const F=n.getBoundingClientRect(),I=F.width/s.width||1,$=(F.left+F.width/2-r.left)*c-u,_=(F.top+F.height/2-r.top)*c-f,O=(F.width-M*I)/2*c,V=Tne(h,B),J=Ce.contour;d.beginPath();for(let Z=0;Z<=J;Z++){const K=-Math.PI+2*Math.PI*Z/J,Me=O-Dne(V,K)*I;Z===0?d.moveTo($+Me*Math.cos(K),_+Me*Math.sin(K)):d.lineTo($+Me*Math.cos(K),_+Me*Math.sin(K))}d.closePath(),d.strokeStyle=bn(x,1),d.lineWidth=M*I*c,d.stroke(),R0=requestAnimationFrame(R)};return R(),!0}const qne=[[2e3,3200],[3400,5e3],[5200,6800]],XA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let xp="A",ws=0,Lr="idle";function Br(e){Lr=e,C("pstage").dataset.phase=e}let KA=0,Jl=3,as=0,Nt=!1,i0=1,Ki=0,jh=0,Ha=[],Rb=[];const vp=new Set;function IM(e,t){const n=setTimeout(()=>{vp.delete(n),e()},t);vp.add(n)}let Gh=null;function _7(e,t){qM(),Gh=setInterval(e,t)}function qM(){Gh!==null&&(clearInterval(Gh),Gh=null)}function Bs(){for(const e of vp)clearTimeout(e);vp.clear(),qM()}function _ne(){if(Nt){const e=XA[Y.level-1]??XA[0],t=Rb[Math.min(Rb.length-1,as)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return as<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:as<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function One(){const e=D("pRemain");if(!e)return;if(!Nt){e.style.display="none",e.textContent="";return}const t=Xa(Ha);e.textContent=Ka(t),e.style.display="",Y.showDiamonds(t)}function _M(){C("pHudRounds").textContent=String(as);const e=D("pHudRoundsWrap");e&&(e.style.display=Nt?"none":""),Es("pLives",Jl,Nt?It:3),One()}function O7(){Ine()||Da(C("pwave"),"go")}function Une(){Da(C("psquare"),"pulse")}function bl(e){return(e/1e3).toFixed(2).replace(".",",")}function OM(){Bs(),Br("countdown");const e=_ne();xp=e.blind?"B":"A",i0=e.mul,Ki=e.tol,ws=e.lo+Math.floor(Ie()*(e.hi-e.lo+1)),C("pstart").style.display="none",C("pHud").style.display="",C("presult").classList.remove("show"),C("pstage").classList.add("show"),C("psquare").classList.remove("pulse"),C("pinstr").textContent=Nt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;C("pnum").textContent=String(t),_7(()=>{t--,t>=1?(C("pnum").textContent=String(t),$ne()):(qM(),Nne())},Nt?1e3:760)}function Nne(){Br("target"),C("pinstr").textContent="",C("psquare").classList.remove("pulse"),C("pnum").textContent=xp==="A"?bl(0):"",O7();const e=Date.now();xp==="A"&&_7(()=>{const t=Date.now()-e;t<ws&&(C("pnum").textContent=bl(t))},40),IM(Qne,ws)}function Qne(){Bs(),Br("wait"),xp==="A"&&(C("pnum").textContent=bl(ws)),Une(),IM(()=>{C("pnum").textContent="",Br("ready")},600)}function ZA(){if(Lr==="ready")Br("running"),C("pnum").textContent="",O7(),KA=Date.now();else if(Lr==="running")Br("result"),UM(Date.now()-KA);else return!1;return!0}function jne(e,t){const n=C("prows");re(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function Gne(e,t,n,o){const r=C("prows");re(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${bl(ws)} s · toi ${bl(n)} s · écart ${i}${bl(Math.abs(o))} s${a}`,r.append(s,c)}function UM(e){Bs();const t=e-ws,n=Math.abs(t)/ws;let o,r="";if(Ki>0){const i=Math.abs(t);i<=Ki*.2?(o="Parfait",r="good"):i<=Ki*.4?(o="Excellent",r="good"):i<=Ki*.7?o="Bien":i<=Ki?o="Presque":o="Loin"}else n<=.04*i0?(o="Parfait",r="good"):n<=.08*i0?(o="Excellent",r="good"):n<=.15*i0?o="Bien":n<=.25*i0?o="Presque":o="Loin";as++;const s=o!=="Loin";if(Y.signaler(s?"manche-gagnee":"manche-ratee"),s&&xt.mesurer("parfait",Math.abs(t)),s?(jh++,ac({scoreEl:C("pHudRounds"),scoreValue:as,host:C("pHud"),combo:Nt?0:jh,anchor:C("psquare"),perfect:o==="Parfait",tone:"good"})):(jh=0,Jl--,ic(C("pHud"))),Nt&&Ha.push(s),_M(),Nt){const i=Ki*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));jne(s,a)}else Gne(o,r,e,t);if(C("pstage").classList.remove("show"),C("presult").classList.add("show"),C("pinstr").textContent="",Nt){IM(()=>{ls(Ha)?U7():OM()},ys);return}C("pnextBtn").textContent=Jl<=0?"Voir le score":"Suivant"}function U7(){Bs(),$M(),Nt||C("presult").classList.remove("show");const e=Nt&&su(Ha);oc("pOver",e),Nt?(Y.report(e),C("pOverScore").textContent=`${Ha.filter(Boolean).length} / ${Oi}`):C("pOverScore").textContent=`${as} instants saisis`,C("pOver").classList.add("show")}function zne(){Bs(),Br("idle"),Jl=3,as=0,Ha=[],_M(),C("pHud").style.display="none",C("pOver").classList.remove("show"),C("pstart").style.display="",C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pnum").textContent="",C("pinstr").textContent="",C("psquare").classList.remove("pulse")}function Vne(){Bs(),$7(),Br("idle"),C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pOver").classList.remove("show"),C("pHud").style.display="none",C("pstart").style.display="",C("pnum").textContent="",C("pinstr").textContent="",C("parfait").classList.remove("pdefi")}function Fb(){Nt=Y.active,Ha=[],Jl=Nt?It:3,as=0,jh=0,Rb=Jt(qne),C("parfait").classList.toggle("pdefi",Nt),_M(),OM()}let e6=!1;function Jne(){e6||(e6=!0,C("pgoBtn").addEventListener("click",Fb),C("pnextBtn").addEventListener("click",()=>{Jl<=0?U7():OM()}),cc("pOverAgain",()=>{C("pOver").classList.remove("show"),Fb()}),Ko("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||ZA()&&e.preventDefault()}),sr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Lr!=="ready"&&Lr!=="running"?!1:(e.preventDefault(),ZA(),!0),{section:"parfait",allowWhileTyping:!0}),cx(()=>{Lr!=="idle"&&Bs()}))}function Wne(){!Nt||Lr==="idle"||Lr==="result"||(Bs(),Br("result"),UM(ws*3))}function Hne(){!Nt||Lr==="idle"||Lr==="result"||(Bs(),Br("result"),UM(ws))}const Yne={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:zne,stop:Vne,begin:Fb,passer:Wne,reussir:Hne},Xne=.995,$b=e=>parseFloat(e)||0;function Mp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){Mp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&Mp(n,t))}return t}function Kne(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+$b(t.borderTopWidth),{bas:o}=Mp(e,{haut:1/0,bas:n});return o>n?o-n+$b(t.paddingBottom):0}function Zne(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?$b(getComputedStyle(n).paddingBottom):0)}function eoe(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=Mp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function toe(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=Zne(e),o=Kne(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Xne)return;const s=Math.round(eoe(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let t6=!1;function noe(){if(t6)return;t6=!0;const e=eo(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=toe(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||TX(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Tn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Hi=1/240,n6=.25,ooe=12;class N7{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Tn.longueur*o/Tn.segments;this.reprendre(Array.from({length:Tn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>n6&&(this.t=t-n6);this.t+Hi<=t;)this.t+=Hi,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Tn.segments,i=Tn.longueur*n/s,a=Math.max(0,1-Tn.air*Hi),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Tn.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Hi*Hi,f.y+=h+Tn.poids*n*Hi*Hi}for(let u=0;u<ooe;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Os=e=>Math.round(e*100)/100;function Q7(e){if(e.length<2)return"";const t=e;let n=`M${Os(t[0].x)} ${Os(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Os(t[r].x)} ${Os(t[r].y)} ${Os(s.x)} ${Os(s.y)}`}const o=t[t.length-1];return`${n}L${Os(o.x)} ${Os(o.y)}`}function roe(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Tn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(Q7(t))),e.beginPath(),e.arc(r.x,r.y,Tn.epais*Tn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Kc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},zh={tenu:0,souplesse:.5,suit:1.4},a0=[12,18.5],soe=12-2.6,uo={trait:1,tranche:.7,ecrit:.6},wp=new WeakSet,Ib=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return wp.add(n),n},ah=([e,t])=>[24-e,t],NM=e=>{const t=[ah(e[0]),ah(e[1]),ah(e[2]),ah(e[3])];return wp.has(e)&&wp.add(t),t},ioe=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],o6=[ioe,Ib([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Ib([12,20.8],[12,16.2])],r6=[Ib([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],Ap=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],s6=[NM(Ap[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],aoe=[[12,20.8],[12,22.4]],coe=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],j7=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},loe=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},G7=e=>e*e*(3-2*e),i6=e=>Math.max(0,Math.min(1,e));function X2(e,t){const n=[];for(const o of e){const r=wp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(j7(o,s/r))}return t&&n.pop(),n}function z7(e){const t=i6(Math.abs(e-a0[0])/soe);return G7(i6((t-zh.tenu)/(1-zh.tenu)))**zh.souplesse}function V7([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-a0[0],s=t-a0[1],i=Math.cos(o),a=Math.sin(o);return[a0[0]+r*i-s*a,a0[1]+r*a+s*i]}const K2=(e,t)=>V7(e,t*z7(e[0]));function uoe(){const e=Ap[0],t=e[3],n=loe(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Kc.descente];return[r,[r[0],r[1]+Kc.galbeCol],[t[0]+n[0]/o*Kc.galbeEcrit,t[1]+n[1]/o*Kc.galbeEcrit],t]}const J7=uoe(),foe=NM(J7);function a6(e,t){const n=t*z7(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(V7(j7(e,s),n*s**zh.suit))}return o}function W7(e,t){const n=(c,u,f=!1)=>({pts:X2(c,f).map(d=>K2(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:X2(c.map(NM),f).map(d=>K2(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:X2([c],!1).map(f=>K2(f,-t)),k:u,ferme:!1}),s=[n(o6,uo.trait,!0),o(o6,uo.trait,!0),...r6.map(c=>n([c],uo.tranche)),...r6.map(c=>o([c],uo.tranche)),...Ap.slice(1).map(c=>n([c],uo.ecrit)),...s6.slice(1).map(c=>r(c,uo.ecrit))],i=a6(J7,e),a=a6(foe,-t);return{pages:s,ecrits:[n([Ap[0]],uo.ecrit),r(s6[0],uo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function H7(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*G7(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const c6=e=>Math.round(e*1e3)/1e3;function Kr(e,t=!1){return"M"+e.map(n=>`${c6(n[0])} ${c6(n[1])}`).join("L")+(t?"Z":"")}const Gr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},l6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],u6=1.5*24/Gr.taille,f6=[12,22.4],doe=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,hoe=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function d6(e,t=!1){const n={dy:0,aile:0,reflets:l6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Gr.soufflePeriode)*hoe(0,.8,e);n.dy=-3*o,n.aile=Gr.pages*o;const r=e-Gr.premierReflet;if(r>=0){const s=r%Gr.periode;l6.forEach((i,a)=>{const c=(s-a*Gr.refletEcart)/Gr.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+doe(c)*(i.a-i.de),long:Gr.refletLong*i.l})})}return n}let qb=!1,h6=0,ch=!1;const lh=new N7;let Vh=null;function poe(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Gr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),moe(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let p6=0;function moe(e,t){if(t===p6)return;p6=t;const n=W7(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Kr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Kr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Kr(H7(i,u6,u6*uo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Kr(n.gomme,!0))}function goe(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:f6[0]+a.x*o,y:f6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",Q7(r)),s?.setAttribute("stroke-width",String(Tn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Tn.epais*Tn.noeud*o))}function yoe(e){Vh=e}function boe(e,t){if(e&&!qb&&(h6=t,ch=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Vh&&!ch?lh.reprendre(Vh,{x:0,y:0},0):lh.pendre({x:0,y:0},0),Vh=null),qb=e,!e)return;const n=(t-h6)/1e3;poe(d6(n,ch)),ch||lh.avancer(n,o=>({x:0,y:d6(o).dy})),goe(lh.points())}function xoe(){qb=!1}const Yo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},Y7="http://www.w3.org/2000/svg",voe="retour",Uu="RETOUR",Ya=11,m6=1.3,Moe=.2*11,woe=[3.7,13,22.1,32.1,42.5,52.5],Aoe=56.2,X7=e=>e*e*(3-2*e),g6=e=>1-(1-e)**3,Zc=e=>Math.max(0,Math.min(1,e)),_b=e=>e*Math.PI/180;function Coe(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function koe(){return Math.min(Yo.largeur,Yo.largeur*(1-Math.cos(_b(Yo.ouverture))))}function y6(e,t){const n=Yo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Ya+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*koe(),vy:a+n.fuiteY*n.hauteur}}function Loe(e,t){const n=Yo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Ya};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Ya};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Eoe(e,t,n,o){const r=Yo;if(o<0)return{x:e.lettres[t],y:Ya,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Zc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-X7(Zc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function c0(e){return{angle:Yo.ouverture,lettres:e.lettres.map(t=>({x:t,y:Ya,sx:1,sy:1,opacite:1,dedans:!1}))}}function K7(e){return Math.max(...e.map((t,n)=>n*Yo.decalage+t.duree))}function Soe(e){const t=Yo;return K7(e)+t.fermeture*1.9+t.tenue+t.reouverture}function Poe(e,t,n){const o=Yo,r=K7(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return c0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Eoe(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Ya,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Zc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Zc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=Zc((n-a)/o.reouverture);return{angle:o.ouverture*g6(u),lettres:e.lettres.map(f=>({x:f,y:Ya-o.revient*(1-g6(u)),sx:1,sy:1,opacite:X7(Zc(u*1.4-.25)),dedans:!1}))}}function Po(e,t){const n=document.createElementNS(Y7,e);return n.setAttribute("class",t),n}function Us(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Toe=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Doe(e){const t=Yo;re(e),e.setAttribute("aria-label",voe);const n=document.createElementNS(Y7,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Po("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Po("rect","");o.append(s);const i=Po("rect","porte-embrasure"),a=Po("g","porte-lettres"),c=Po("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...Uu].map(T=>{const P=Po("text","porte-lettre");return P.textContent=T,P}),f=Po("path","porte-trait"),d=Po("path","porte-trait"),h=Po("circle","porte-poignee"),p=Po("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=woe,g=Aoe;function y(){const T=Po("text","porte-lettre porte-mesure");n.append(T);const P=R=>(T.textContent=R,T.getComputedTextLength?.()??0),S=P(Uu);if(S>0){const R=Number.parseFloat(getComputedStyle(T).letterSpacing),B=Number.isFinite(R)?R:Moe;g=S-B,m=[...Uu].map((F,I)=>P(Uu.slice(0,I))+(P(Uu[I])-B)/2)}T.remove()}let x=y6(g,m),M=[],b=0;function A(){x=y6(g,m),M=x.lettres.map((S,R)=>Loe(x,R)),b=Soe(M);const T=t.perspective*t.largeur*Math.sin(_b(t.ouverture)),P=x.yB+T+t.trait;Us(n,{viewBox:`0 0 ${x.large} ${P}`,width:x.large*m6,height:P*m6})}function w(T){const{x0:P,xR:S,yT:R,yB:B}=x,F=_b(T.angle),I=S-t.largeur*Math.cos(F),$=t.perspective*t.largeur*Math.sin(F),_=Math.max(0,Math.min(I,S)-P);Us(i,{x:P,y:R,width:_,height:t.hauteur}),Us(s,{x:P-30,y:R-3,width:_+30,height:t.hauteur+6}),Us(d,{d:`M${S} ${R}L${S} ${B}L${I} ${B+$}L${I} ${R-$}Z`}),Us(f,{d:Coe(P,S,I,R,B)});const O=Math.abs(S-I)/t.largeur,V=.2,J=I+(S-I)*V,Z=R-$*(1-V),K=Z+(B+$*(1-V)-Z)*t.poigneeY,Me=O>=.2;Us(h,{cx:J,cy:K,r:t.poigneeEpais*.75,opacity:Me?1:0}),Us(p,{x1:J,y1:K,x2:J+(Math.sign(S-I)||1)*t.poignee*O,y2:K,"stroke-width":t.poigneeEpais,opacity:Me?1:0}),u.forEach((N,Q)=>{const H=T.lettres[Q],X=H.dedans?c:a;N.parentNode!==X&&X.append(N),Us(N,{transform:`translate(${H.x} ${H.y}) scale(${H.sx} ${H.sy})`,opacity:H.opacite})})}let L=0,E=!1;const k=Ui({step(){L+=1},draw(){const T=L*1e3/no-t.premier,P=T<0?-1:T%t.periode,S=P<0||P>=b;S&&E||(E=S,w(S?c0(x):Poe(x,M,P)))}});return A(),w(c0(x)),{demarrer(){y(),A(),w(c0(x)),L=0,E=!0,!Toe()&&!k.running&&k.start()},arreter(){k.stop(),w(c0(x))}}}const Cp="http://www.w3.org/2000/svg",Df=" ",cs={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Boe={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},l0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let wi=!1,Bf=null,Wl="pixele",Js=null,ga="",QM=null,Z7=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Nu(e,t,n){const o=document.createElementNS(Cp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const $n=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),qi=(e,t,n)=>`${$n(e)} ${e>1?n:t}`;function kp(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const Roe=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Foe(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const $oe=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Ioe(){const e=ue("div","carnet-vol"),t={duree:f0(nP),score:f0("zephyr"),distance:f0(tP)},n=xt.dernierVol;for(const[o,r]of Roe){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Foe(a,s):o==="distance"?a.append($n(s),ue("small","","m")):a.textContent=$n(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ue("div",u?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?$oe(c):o==="distance"?`${$n(c)} m`:$n(c);f.append(d,ue("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${Df}: ${p}`)),i.append(f)}e.append(i)}return e}function qoe(){const{n:e,nuls:t}=xt.vols;if(e===0)return null;const n=`sur${Df}${$n(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${$n(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function eT(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&ga&&(ga="",Lp()),jM(e),C("carnetFermer").focus({preventScroll:!0})}),o}function tT(){const e=new Map(fr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:xt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function _oe(e){if(e==="pixele"){const t=tT().titres.length;return["films",t>0?qi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=xt.reconnus("carte").length;return["pays",t>0?qi(t,"pays","pays"):"pays"]}return null}const Ooe=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Uoe(){const e=ue("div","carnet-liste");for(const t of Ml){const n=xt.niveaux(t),o=ue("div",t===Wl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",Gy[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Wl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${Gy[t]}, ${qi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=_oe(t);a&&i.append(eT(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ue("i",Ooe(u)));o.append(i,c),o.addEventListener("click",()=>joe(t)),e.append(o)}return e}function Noe(e,t){const{haut:n,rayon:o,bord:r}=l0,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*l0.pas],c=document.createElementNS(Cp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,x=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(Nu("line",x?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(Nu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/l0.grains-.1}`}));else{const m=u.gagnes>0;c.append(Nu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Nu("circle","carnet-coeur",{cx:d,cy:h,r:l0.coeur}))}const p=Nu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function nT(){const e=D("carnetMontee");e&&(re(e),e.append(Noe(xt.niveaux(Wl),e.clientWidth||l0.largeur)))}const Qu=e=>`moy. ${$n(e/1e3,1)}${Df}s`,Qoe={pixele:Qu,memoire:Qu,carte:Qu,compte:Qu,pansophie:Qu,code:e=>`${$n(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Df}${$n(e/1e3,2)}${Df}s`};function oT(){const e=C("carnetDetail");re(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of xt.niveaux(Wl)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",qi(o.joues,"joué","joués")),ue("span","",qi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",Qoe[Wl](o.moyenne)))),n.append(r)}e.append(t,n),nT()}function joe(e){Wl=e;for(const t of eo(".carnet-jeu",C(cs.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}oT()}function Goe(){const e=C(cs.stats);re(e);const t=ue("div","carnet-sous-vol"),n=qoe();n&&t.append(n),t.append(eT("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(Ioe(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(Uoe(),s),e.append(o,r),oT()}function zoe(){const e=C(cs.films);re(e);const{titres:t,annees:n}=tT();if(t.length===0){kp(e,"Aucun titre",` reconnu sur ${$n(fr.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}kp(e,qi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${$n(fr.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Voe(e){const t=UP(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(Cp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(Cp,"path");return c.setAttribute("d",t.d),a.append(c),a}function Lp(){const e=C(cs.pays);re(e);const t=new Set(xt.reconnus("carte")),n=Js?Js.filter(i=>t.has(i.fr)).length:t.size,o=Js?` sur ${$n(Js.length)}`:"",r=n>0?kp(e,qi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):kp(e,"Aucun pays",` reconnu${o}`);if(ga&&t.has(ga)&&r.append(` · ${ga}`),!Js)return;const s=ue("div","carnet-pays carnet-corps");for(const i of Js){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Voe(i)),a.addEventListener("click",()=>{ga=i.fr;const c=e.scrollTop;Lp(),e.scrollTop=c}),s.append(a)}e.append(s)}function Joe(){const e=C(cs.jour);re(e);const t=ue("div","carnet-jour"),n=di.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${$n(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${qi(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{Ep(),di.armer(),Z7()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function jM(e,t=!0){const n=cs[e??"stats"],o=cs[Bf??"stats"],r=C(n);if(!(n===o&&r.classList.contains("ouverte"))){C("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(cs)){const i=C(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Bf=e,C("carnetTitre").textContent=Boe[e??"stats"]}}function b6(){const e=Bf;e&&(jM(null),C(cs.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Woe(){return wi}function GM(e){boe(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Hoe(){const e=D("carnet");wi||!e||(wi=!0,ga="",Goe(),zoe(),Lp(),Joe(),Js||OP().then(t=>{Js=t,wi&&Lp()},()=>{}),jM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),QM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function Ep(e=!1){if(!wi)return;wi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),QM?.arreter(),xoe(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Yoe(e){Z7=e;const t=C("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Hoe()}),QM=Doe(C("carnetFermer")),C("carnetFermer").addEventListener("click",()=>{Bf?b6():Ep(!0)}),window.addEventListener("resize",()=>{wi&&nT()}),sr(n=>!wi||n.key!=="Escape"?!1:(Bf?b6():Ep(!0),!0),{section:"home",priority:1})}const uh={fenetre:450,appui:120,lent:400};function x6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Xoe{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>uh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/uh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-uh.fenetre&&r.t<=t-uh.appui);return o.length?x6(o):n.length?x6(n):null}}const Jh=3e3,rT=1.2,Ob=60,Ns=20,zr=.75,Rf=42*zr,sT=23*zr;function Koe(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Zoe=(()=>{const e=Koe(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<Jh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Rf/zr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*zr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*zr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*zr});else{const c=(25+e()*33)*zr,u=(9+e()*9)*zr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function ere(e,t){return((e.x-t)%Jh+Jh)%Jh-Ob}function iT(e,t){const n=[];for(const o of Zoe){const r=ere(o,e);r<-Ob||r>t+Ob||n.push({...o,x:r})}return n}function v6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function M6(e,t,n,o){for(const r of iT(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+sT;e.fillStyle=Ke;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Rf,i+c*a),e.lineTo(s+Rf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=W,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")v6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*zr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&v6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Cc=.5;class tre{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Ns)*Cc),u=Math.ceil((n+2*Ns)*Cc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(Cc,0,0,Cc,Ns*Cc,Ns*Cc),a.globalAlpha=1,a.clearRect(-Ns,-Ns,t+2*Ns,n+2*Ns),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),M6(a,n,t,o)):M6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Ue=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Hl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Yl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},nre=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function aT(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const xo={descente:56,remontee:38,pose:40},Td=(()=>{let e=0;const t={};for(const n of Object.keys(xo))t[n]=e,e+=xo[n];return t.fin=e,t})(),ore=Td.fin,w6=440,A6=22,rre=.82;function cT(e,t){const n=Td,o=-t*rre;if(e<n.remontee){const r=e/xo.descente;return w6+(o-w6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/xo.remontee;return o+(A6-o)*Yl(r)}if(e<n.fin){const r=(e-n.pose)/xo.pose;return A6*(1-Yl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function sre(e,t){const n=aT(),o=Td;if(n.saut=cT(e,t),e<o.remontee){const r=e/xo.descente,s=Ue((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/xo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Ue(r),n.sy=.96+.04*Ue(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/xo.pose,s=1-Ue(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function ire(e,t){const n=Td,o=[],r=cT(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Ue(e/xo.descente*1.6):1-Ue((e-n.remontee)/xo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(xo.remontee+xo.pose);o.push([0,1/(1+Math.max(0,r)/70),Ue((s-.4)/.6)])}return o}const kc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function are(e){const t=(e%400+400)%400;let n=0;for(;n+1<kc.length&&kc[n+1][0]<=t;)n++;const o=kc[(n+kc.length-1)%kc.length][1],[r,s]=kc[n],i=Ue((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function C6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Ub=170,lT=300,Wh=34;function cre(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(C6(e%197),C6(e%431-14)),peur:0,regard:are(e),rieur:!1};if(t&&e>=Ub){const r=(e-Ub)%lT;if(r<10){const s=Ue(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<Wh){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<Wh+10){const s=Math.sin(Math.PI*(r-Wh)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const En={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},zM=Math.PI/2;function lre(e){return-zM*nre((e-En.rotation)/En.rotationDuree)}const ure=!1;function uT(e,t){return 0}function fre(e){const t=(n,o)=>({k:Hl(n/En.flecheTrace),alpha:1-Ue((n-o)/14)});if(e>=En.fleche&&e<En.flecheFin+14)return t(e-En.fleche,En.flecheFin-En.fleche);if(e>=En.rappel){const n=(e-En.rappel)%En.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function fT(e){return e===270||e===-90?1:-1}const Zi={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function dT(e,t=Math.random){const n=()=>({tours:Math.min(Zi.toursMax,Math.floor(t()*(Zi.toursMax+1)))+.25,duree:Math.round(Zi.dureeMin+t()*(Zi.dureeMax-Zi.dureeMin))});return{oiseau:{...n(),tours:Zi.oiseau},lettres:Array.from({length:e},n)}}function dre(e){return 1-(1-Math.max(0,Math.min(1,e)))**Zi.freinage}function hT(e,t,n=.25){return t*n*4*zM*(1-dre(e))}const pT={ecart:5};function hre(e){return Math.max(0,...e.lettres.map((t,n)=>n*pT.ecart+t.duree))}function pre(e,t,n,o){return hT((t-e*pT.ecart)/o.duree,n,o.tours)}const Nb=34;function mre(e,t,n){return(e+t*zM)*(1-Yl(n/Nb))}const gre=34;function yre(e,t,n){if(!(n||!(t>=0&&t<gre))){if(t<7){const o=Hl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const Sp=60;function bre(e){return e===null||e<=0?1:1-2*Ue((e-10)/35)}function VM(e,t){return t.h>0?e.h/t.h:1}function xre(e,t,n,o){const r=VM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of iT(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Rf):d.x;f.push({t:"gate",x:i(p),w:Rf/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+sT)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function vre(e,t){return rT/VM(e,t)}function Mre(e,t,n){const o=VM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function wre(e){return Yl(e/Sp)}function Are(e){return Ue((e-Sp*.4)/(Sp*.6))}const Pt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function mT(){const e=Pt.touche-Pt.entre,t=Pt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Pt.entre,plane:Pt.entre+e*.38,freine:Pt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const gT=(22.4-12)/24,so=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function Z2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function fh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function k6(e){const t=Pt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Pt.ecart+n:e.oiseau.gauche-Pt.ecart-n,a={x:e.cible.x+8*Pt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function Cre(e){return[[e.entre,Pt.battements],[e.plane-.06,Pt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function kre(e){return[[e.entre,Pt.ailes],[e.plane-.06,Pt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Pt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function Lre(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Lc=1/240;class Ere{constructor(t){this.scene=t}horaire=mT();signature="";phases=[];parcours=[];longueurs=[];ficelle=new N7;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+gT*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=Cre(n),r=Math.ceil((n.fin-n.entre)/Lc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Lc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let x=0;g<n.plane?x=1+.55*y:g<n.freine?x=1-.25*so(n.plane,n.freine,g):g<n.touche&&(x=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=x*Lc,a+=2*Math.PI*Z2(o,g)*Lc}const u=i[Math.round((n.touche-n.entre)/Lc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=k6(this.scene),d=[0];let h=fh(f,0);for(let m=1;m<=400;m++){const g=fh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Lc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=k6(o),i=Pt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=fh(r,c);const d=fh(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=Z2(kre(n),t);t>n.freine+.08&&t<n.touche&&(p=Pt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=Z2(Lre(n),t)+p*Math.sin(h);const g=i*26*so(n.touche-.02,n.touche+.06,t)*(1-so(n.saut-.14,n.saut-.02,t));let y=m+g,x=0,M=1,b=1;if(a<1){const A=.18-.1*so(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),x=Math.max(-8,Math.min(8,d*2))*(1-so(n.freine-.1,n.freine+.1,t)),x+=-13*so(n.freine-.06,n.freine+.2,t)*(1-so(n.touche-.1,n.touche,t));const w=so(n.plane-.05,n.plane+.15,t)*(1-so(n.freine-.15,n.freine,t))*so(o.nom.bas+20,o.nom.bas+110,f),L=2*Math.PI*(t-n.plane)/1.4;u+=Pt.balance*Math.sin(L)*w,x+=7*Math.cos(L)*w,y+=5*Math.cos(L)*w,m-=5*Math.cos(L)*w}else{const A=(k,T)=>t>=k?T*Math.exp(-(t-k)/.08)*Math.cos((t-k)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);b=1-w,M=1+.6*w;const L=(k,T,P)=>t>=k?T*Math.exp(-(t-k)/.28)*Math.sin((t-k)*P):0;if(x=L(n.touche,-11*i,13)+L(n.reTouche,Pt.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const k=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*k*k*(3-2*k),f=o.cible.y-9*i*4*k*(1-k)}else u=o.cible.x,f=o.cible.y;const E=so(n.repos,n.fin,t);x*=1-E,M=1+(M-1)*(1-E),b=1+(b-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=so(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:u,y:f,rot:x,ex:M,ey:b,aG:y,aD:m,fini:t>=n.fin}}}let L6=null;function Sre(){return typeof Path2D>"u"?null:(L6??=coe.map(e=>new Path2D(e)),L6)}let Ec=null;function Pre(e){return Ec??=document.createElement("canvas"),(Ec.width!==e.width||Ec.height!==e.height)&&(Ec.width=e.width,Ec.height=e.height),Ec.getContext("2d")}function Tre(e,t,n,o,r){const s=Sre();if(!s||t.fini)return;const i=Pre(e.canvas);if(!i)return;const a=n/24,c=o/a,u=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+gT*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,x=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||x<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,x),i.setTransform(f),i.save(),u(i);const M=W7(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(Kr(A.pts,A.ferme)));i.lineWidth=c*uo.tranche,i.stroke(new Path2D(Kr(aoe))),i.globalCompositeOperation="destination-out";const b=new Path2D(Kr(M.gomme,!0));i.lineWidth=c+2*Kc.marge,i.fill(b),i.stroke(b),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,x,m,g,y,x),e.restore(),e.save(),u(e),e.lineWidth=c*uo.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(Kr(A.pts)));for(const A of M.bords)e.fill(new Path2D(Kr(H7(A,c,c*uo.ecrit),!0)));e.translate(0,Kc.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const po={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Dre='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Bre=44,yT=30,bT=34,xT=9;(po.texte.length-1)*xT+yT+bT;function Rre(e,t){return`${e.poids} ${t}px ${Dre}`}function vT(e,t,n){e.font=Rre(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function E6(e,t,n,o,r){const s=vT(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function S6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=vT(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*xT,p=Math.max(0,Math.min(1,h/Bre)),m=Math.max(0,Math.min(1,(h-yT)/bT)),g=m*m*(3-2*m),y=e.measureText(d).width,x=a?.(f)??0,M=u,b=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=W,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=W,e.fillText(d,M,n))};if(e.save(),x!==0){const A=r*.36;e.translate(u+y/2,n-A),e.rotate(x),e.translate(-(u+y/2),-(n-A))}b(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const Zr=3,Ff=20,P6=Ff+Td.remontee,Xl=Ff+ore,eg=mT().fin*60,MT=Xl-30,Fre=12,$re=72,wT=60,Ire=40,qre=90,Qe={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Ai=null,Rr=null,Qb=null,AT=0,ae=0,we="repos",Re=!1,Pp=0;const $t=1/0;let Kl=$t,Zl=$t,rr=$t,F0=-1,Tp=0,CT=Math.random,Ta=dT([...po.texte].length,CT),$f=0,Dp=0,tg=null,Xo=$t,Qm=$t,Dd=$t,Bd=$t,Bp=$t,jm=!1,Rp=null,jn=null,Ci=null,vo=null,No={x:0,y:0},If=!1,qf=!1,Vn=null,$0=!1,Mo=!1,JM=$t,Gm=0,Hh=1,jb=0,I0=null,_f=!1,ki=null,Of=!1;function As(){return typeof matchMedia=="function"&&matchMedia(Jf).matches}function _re(){if(!Mo)return null;if(ki)return ki.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Ore=56;function Mn(){const e=Rr?.width??0,t=Rr?.height??0,n=t>e,o=t/2,r=_re();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Ore:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function kT(e){return e.h/2-11*Zr-(e.port?56:22)}function LT(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Rr||!t)return null;const n=Rr.ctx,o=po.taille*e.titreEch,r=E6(n,e.cx,po,o,0),s=E6(n,e.cx,po,o,[...po.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*Zr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function T6(e,t){if(!Re&&e<Ff)return null;let n=t.cx,o=t.cy,r=Zr,s;Re?s=aT():e<Xl?s=sre(e-Ff,kT(t)):s=cre(e-Xl,we==="repos"),n+=s.dx,Re||yre(s,e-Kl,As());let i=0;if(e>=Zl&&e<rr){const h=e-Zl;i=uT();const p=(h-En.rotation)/En.rotationDuree;!Re&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-rr;if(a>=0&&!Re&&ure){i=mre(Tp,F0,a);const h=Math.abs(Tp+F0*(Math.PI/2));if(h>.1&&a<Nb){const p=a/Nb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Ue(p*1.4)))}}else if(a>=0&&!Re&&a<Ta.oiseau.duree){const h=a/Ta.oiseau.duree;i=hT(h,F0,Ta.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Ue((h-.75)/.25))}we==="calibre"&&e>=Xo&&(n+=No.x,o+=No.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(No.x,No.y)/12)));const c=e-Dd;!Re&&c>=0&&c<wT&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-Bd;if(f>=0&&jn)if(f<Qe.elan){const h=Ue(f/Qe.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Qe.elan)/(Qe.pose-Qe.elan)),p=Yl(h);n=jn.de.x+(jn.vers.x-jn.de.x)*p,o=jn.de.y+(jn.vers.y-jn.de.y)*p,r=Zr+(1-Zr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-Ue(h*2)}let d=o+s.dy*(r/Zr)-s.saut*(r/Zr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const x=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-x/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function Ure(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=W,Jp(e,t.o.queue),e.fill(),t.o.rieur?LR(e):Hf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Nre(e,t,n){if(t.ombre<=0)return;const o=ae-Ff;if(!Re&&o>=0&&ae<Xl){for(const[i,a,c]of ire(o,kT(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Zr),3.6*s*(t.s/Zr),0,0,7),e.fill(),e.restore()}function Qre(){const e=[],t=Math.min(Kl,ae);for(let n=Xl+Ub+Wh;n<t;n+=lT)e.push([n,.45]);return As()||e.push([Kl+24,.35]),e}function jre(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Qre()){const s=ae-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=Ke;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*Hl(i)*(.6+u*.3)),n-2-6*Hl(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function Gre(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function zre(e,t){if(ae<Zl)return;const n=(1-$f)*(1-Math.min(1,Math.max(0,ae-rr)/10));if(n<=0)return;const o=ae-Zl,r=Re?-Math.PI/2:lre(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=W,e.lineWidth=1,e.lineCap="round";const a=Re?1:Math.min(1,o/En.trace);if(e.setLineDash([a*640,9999]),Gre(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Re?1:Ue((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ae>=rr)return;const c=Re?{k:1,alpha:1}:fre(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=W,e.fillStyle=W,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*Ue((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function Vre(e,t){if(we==="calibre"&&ae>=Xo){const r=ae-Xo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=W,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Hl(a),0,7),e.stroke(),e.restore()}return}const o=ae-Dd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Ue(r),e.strokeStyle=W,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Hl(r),0,7),e.stroke(),e.restore()}}function Jre(e,t){const n=jn?.cadre;if(!n)return;const o=Ue(t/.5),r=Ue((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=W,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let el=0,D6=-1;function ET(e){Math.abs(e-D6)<.004||(D6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function B6(e,t,n){el=1-(1-el)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function WM(){if(!Rr)return;const e=Rr.ctx,t=Mn();e.clearRect(0,0,t.w,t.h),el=0;const n=ae-Bd;let o=n>=0?1-Ue((n-Qe.voile[0])/(Qe.voile[1]-Qe.voile[0])):1;if(Mo){o=Math.min(o,1-Ue((ae-Qm)/qre));const i=1-Ue((ae-JM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,el=1-(1-el)*(1-i*o),e.fillStyle=nt,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&B6(e,t,o),Qb?.cacher()}else{const i=Re?1:Ue(ae/50);_f=t.port&&As(),Qb?.dessiner(t.w,t.h,Gm,i*.85,o,_f?"couche":"droit"),o>0&&B6(e,t,o)}n>=0&&!Mo&&Jre(e,(n-Qe.cadre[0])/(Qe.cadre[1]-Qe.cadre[0]));const r=Vn&&n<0?Vn.etat(ae/60):null;if(Re||ae>=P6){const i=po.taille*t.titreEch;if(n<Qe.titre[0]||!jn?.titre)n<Qe.titre[0]&&S6(e,t.cx,t.titreY,po,i,Re?1/0:ae-P6,$0?0:1,Wre());else{const a=Yl((n-Qe.titre[0])/(Qe.titre[1]-Qe.titre[0])),c=jn.titre,u={...po,esp:po.esp+(c.esp-po.esp)*a};S6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,$0?0:1-Ue((a-.7)/.3))}}const s=T6(ae,t);if(s&&If===!1){if(Nre(e,s,t),n<0&&jre(e,s),zre(e,t),Vre(e,t),n>=Qe.elan&&n<Qe.pose+12){e.save(),e.fillStyle=Ke;for(let i=1;i<=5;i++){const a=T6(ae-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Ue((n-Qe.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Ure(e,s)}r&&Vn&&!r.fini&&!$0&&(roe(e,Vn.ficelle.points(),Vn.scene.taille/48,W),Tre(e,r,Vn.scene.taille,1.5,W)),ET(el)}function Wre(){const e=ae-rr;if(!(Re||!(e>=0)||e>hre(Ta)))return t=>pre(t,e,F0,Ta.lettres[t])}let Gb="";function ST(e){const t=D("accueilMot");if(!t)return;let n="",o="";we==="tourne"?n="Tourne ton téléphone":we==="calibre"&&ae>=Xo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):we==="note"&&(n="C’est noté"),t.classList.toggle("attend",we==="calibre"&&!Re&&ae-Xo<Ire);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Gb)return;Gb=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Hre(){if(Mn().port&&As()){PT();return}TT()}function PT(){we="tourne",Zl=ae,Qm=$t,rr=$t,$f=Dp=0,tg=null,I0=null,vo?.(),vo=jm?L9(e=>{if(we!=="tourne")return;tg??=e.roll,I0=e.roll-tg;const t=Math.abs(I0);Dp=Math.max(0,Math.min(1,(t-12)/30))}):null}function TT(){if(!jm||Of){Jb(F6());return}we="calibre",Xo=ae+F6(),Qm=Xo,Ci=new Xoe,Bp=$t,vo?.(),vo=L9((e,t)=>{we!=="calibre"||!Ci||ae<Xo||(Ci.ajouter(e,t),Bp=ae)})}function DT(e){if(!Ai||!Rr||we==="depart"||we==="parti")return;const t=!Re&&As()&&!e.port;if(t&&!Mo){const n=_f;_f=!1;const o=fT(qT());Ai.ouvrirApercu(n?(r,s)=>Yre(e,o,r,s):void 0),Mo=!0,JM=n?-$t:ae,D("taw")?.classList.add("apercu","entree-titre"),RT()}else!t&&Mo&&(zm(),D("taw")?.classList.remove("apercu","entree-titre"),Ai.fermerApercu(),Mo=!1)}function R6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Yre(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=R6("#tawCanvas",s,i),u=R6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return ki={t:ae,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:xre(Gm,a,f,t),allure:vre(a,f)}}const HM=()=>document.querySelector("#taw .g-cadre"),BT=()=>document.querySelector("#taw .g-bande");function RT(){if(!ki)return;const e=ae-ki.t,t=HM(),n=BT();if(e>=Sp||!t){zm();return}const{canevas:o,ecran:r,origine:s}=ki,i=wre(e),a=Mre(i,r,o),c=Are(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function zm(){ki=null,D("taw")?.classList.remove("liaison");const e=HM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=BT();t&&(t.style.opacity="")}function Xre(e){const t=HM();if(!ki||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Kre(){const e=Math.max(0,ae-jb);if(jb=ae,Re)return;const t=we==="tourne"&&jm?bre(I0):1;Hh+=(t-Hh)*.3,Gm+=rT*Hh*e}let zb=!1;function FT(e){const t=zb&&!e.port;zb=e.port,!(!t||!As())&&(we==="repos"||we==="demande"||we==="tourne")&&$T()}function $T(){Tp=we==="tourne"?uT():0,rr=ae,F0=fT(qT()),Ta=dT([...po.texte].length,CT)}function F6(){return rr===$t?0:Math.max(0,rr+Ta.oiseau.duree+Fre-ae)}function IT(e){$0=As()&&!e.port&&we!=="repos"&&we!=="demande"}function Vb(){Kre(),FT(Mn()),DT(Mn()),RT(),qf&&we==="repos"&&ae>=MT&&Fp();const e=Mn();if(we==="demande")Rp!==null&&(Re||As()||ae-Kl>=24)&&Hre();else if(we==="tourne")$f+=(Dp-$f)*.3,e.port||(rr===$t&&$T(),vo?.(),vo=null,TT());else if(we==="calibre"&&Ci){if(e.port&&As()){PT();return}const t=Ci.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};No={x:No.x+(n.x-No.x)*.3,y:No.y+(n.y-No.y)*.3},ae-Xo>$re&&Bp===$t&&(vo?.(),vo=null,Jb())}else if(we==="note")ae-Dd>=(Re?20:wT)&&Jb();else if(we==="depart"){const t=ae-Bd,n=D("taw");Mo&&t>=Qe.voile[0]&&n?.classList.remove("apercu"),t>=Qe.titreReel&&n?.classList.remove("entree-titre"),t>=Qe.bande&&n?.classList.remove("entree-bande"),t>=Qe.pose&&!If&&(If=!0,Mo?Gt.finApercu({garderTenue:Of}):Gt.envol()),t>=Qe.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Qe.fin&&_T()}}function qT(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Zre(){if(we!=="calibre"||!Ci||ae<Xo)return;const e=Ci.reference(performance.now());e&&aW(e),Of=!0,vo?.(),vo=null,we="note",Dd=ae,No={x:0,y:0}}function Jb(e=0){if(!Ai)return;if(we="depart",Bd=ae+e,Mo){Gt.choisirDepart(Qe.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),jn=Xre($6);return}if(Re){Ai.ouvrirVol(Of),Gt.envol(),If=!0,_T();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Ai.ouvrirVol(Of),jn=$6()}function $6(){const e=Mn(),t=Gt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function _T(){we="parti",ET(0),zm(),Mo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(Pp),vo?.(),vo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Ai?.fermerAccueil()}function OT(e){if(we==="parti"||(ae=Re?ae+1:(e-AT)/1e3*60,Vb(),we==="parti"))return;if(IT(Mn()),Vn&&ae<eg&&(Vn.scene=LT(Mn())??Vn.scene),Vn?.avancerFicelle(ae/60),Vn&&ae>=eg){const n=Vn.relaisFicelle();n&&yoe(n)}WM(),ST(Mn());const t=D("accueilJouer");t&&(t.disabled=we!=="repos"),GM(we==="repos"&&!qf&&(Re||ae>=Math.max(Xl,eg))),Pp=requestAnimationFrame(OT)}function Fp(){if(!(we!=="repos"||Woe())){if(GM(!1),!Re&&ae<MT){qf=!0,V1();return}qf=!1,Kl=ae,we="demande",Rp=null,V1().then(e=>{jm=e,Rp=e,Re&&Vb()}),Re&&Vb()}}function ese(){if(!Rr)return;Rr.measure(),zb=Mn().port,cancelAnimationFrame(Pp),Re=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,AT=performance.now(),ae=0,we="repos",Kl=Zl=rr=Xo=Qm=Dd=Bd=$t,$f=Dp=0,Tp=0,$0=!1,Bp=$t,Rp=null,jn=null,Ci=null,If=!1,qf=!1,Mo=!1,JM=$t,zm(),Gm=0,Hh=1,jb=0,I0=null,_f=!1,D("taw")?.classList.remove("apercu"),No={x:0,y:0},Gb="",D("accueilMot")?.classList.remove("on"),di.quitter(),Ep();const e=Re?null:LT(Mn());Vn=e?new Ere(e):null,GM(Re),WM(),Pp=requestAnimationFrame(OT)}function tse(e){Ai=e,Qb=new tre(C("accueilFond")),Rr=ax(C("accueilCanvas"),()=>{we!=="parti"&&(DT(Mn()),IT(Mn()),FT(Mn()),WM(),ST(Mn()))}),C("home").addEventListener("click",Fp),C("home").addEventListener("pointerdown",Zre),sr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(Fp(),!0),{section:"home"})}const nse=new Set(["parfait"]),ose=8e3;let eu=null,q0=0,io=null;function UT(){return eu?D(eu.section):null}function NT(){return!!UT()?.querySelector(".g-over.show")}function rse(){io?.classList.remove("on")}function sse(){if(q0=0,!eu||NT())return;const e=UT()?.querySelector(".g-cadre");e&&(io||(io=document.createElement("button"),io.type="button",io.className="link g-passe",io.textContent="Je passe",io.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),ise()})),io.parentElement!==e&&e.appendChild(io),io.offsetWidth,io.classList.add("on"))}function ise(){const e=eu;!e||NT()||e.passer()}function ase(e){YM(),!nse.has(e.key)&&(eu=e,q0=setTimeout(sse,ose))}function YM(){q0&&clearTimeout(q0),q0=0,rse(),io?.remove(),eu=null}const $p=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function cse(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=ht.vie[0]+(ht.vie[1]-ht.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=ht.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,x=Math.sin(g)*m-(ht.monte[0]+(ht.monte[1]-ht.monte[0])*a),M=ht.frein,b=ht.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*ht.flotte*$p(f*2),L=t/u;return{x:e.x+y*A/M+w,y:e.y+b*f+(x-b)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:L<.75?1:1-(L-.75)/.25}}const lse=ht.effrite+ht.vie[1],use={cote:150,haut:140,bas:260};let Yh=null;function Wb(){Yh?.boucle.stop(),Yh?.cv.remove(),Yh=null}function fse(){return n1.map(e=>Gx(e,1))}function dse(e,t){return ht.effrite*$p(e+(t-.5)*.25)}function hse(e,t){const n=$p(e/(t*ht.vert));return{vire:n*n*(3-2*n),installe:$p(e/ht.installe)}}const pse=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function mse(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function gse(e){if(Wb(),mse())return!1;const t=kL(e,use);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let P=0;P<i.length;P++)m.push(a[P]*r+i[P]);const{morceaux:g}=xS(s,r,t.ch,m,{forme:"papier",petite:ht.petit*o,grande:ht.grand*o,long:ht.long},Math.random),y=MS(s,r,m,t);if(!y||!g.length)return!1;let x=1;for(const P of g)x=Math.max(x,Math.hypot(P.cx/o-h,(P.cy/o-p)*2));const M=vS(g),b=fse(),A=g.map((P,S)=>{const R=P.cx/o,B=P.cy/o,F=[0,0,0,0,0,0,0].map(()=>Math.random()),I=b[Math.floor(Math.random()*b.length)]??"#16160F";return{p:{x:R,y:B,ox:h,oy:p,h:F},m:P,place:M.places[S]??{x:0,y:0},depart:dse(Math.hypot(R-h,(B-p)*2)/x,Math.random()),teinte:I,papier:P.pixels.length>=o*o,parti:!1}}),w=Ty(s,r,g,M),L=Ty(s,r,g,M,P=>pse(A[P]?.teinte??"#16160F"));if(!w||!L)return!1;let E=0;const k=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const P of A){const S=cse(P.p,E-P.depart);if(!S)continue;const R=ht.vie[0]+(ht.vie[1]-ht.vie[0])*P.p.h[2],{vire:B,installe:F}=hse(E-P.depart,R),I=P.m,$=I.x1-I.x0+1,_=I.y1-I.y0+1,O=$/o,V=_/o,J=I.x0/o-P.p.x,Z=I.y0/o-P.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(S.x,S.y),n.rotate(S.rot*F),n.scale(1,1-(1-Math.max(.12,Math.abs(S.bascule)))*F),B<1&&(n.globalAlpha=S.alpha*(1-B),n.drawImage(w,P.place.x,P.place.y,$,_,J,Z,O,V)),!(B<=0))if(P.papier){n.globalAlpha=S.alpha*B*(1-B),n.drawImage(L,P.place.x,P.place.y,$,_,J,Z,O,V),n.globalAlpha=S.alpha*B,n.fillStyle=P.teinte;const K=I.long?2:3,Me=I.long?4.5:3,N=O+(K-O)*B,Q=V+(Me-V)*B;n.fillRect(-N/2,-Q/2,N,Q)}else n.globalAlpha=S.alpha*B,n.drawImage(L,P.place.x,P.place.y,$,_,J,Z,O,V)}n.globalAlpha=1},T=Ui({step(){E+=1e3/no;for(const P of A)P.parti||E<P.depart||(P.parti=!0,y.retirer(P.m));return E<lse?!0:(Wb(),!1)},draw:k});return LL(t,"zconfettis"),k(),Yh={boucle:T,cv:t.cv},T.start(),!0}const yse=420,I6=280,bse=50,Vm=380,XM=160,Sc=560,QT=180,jT=XM+20+Vm,ng=jT+QT,Ws=XM+20+Vm,Hb=yse,xse=380,og=170,ju=1900,GT="rgba(22,22,15,0.08)",zT="var(--slow)",VT="var(--bouclier)",lc=new Map,Yb=new Map;let ko=null,JT=null;function vse(e,t){for(const n of e)lc.set(n.key,n);JT=t}function Xb(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function KM(){D("defiBanner")?.classList.remove("on")}let Zs=null,tu=!1,_0=null,Hs=null,ZM="0%",Ip="0%",Kb=0;function Mse(){tu&&Jm();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),_0=e.parentElement,!_0))return;Hs=document.createElement("div"),Hs.dataset.zspacer="1",Hs.style.height=`${o.bottom-n.top}px`,Hs.style.width="100%",Hs.style.pointerEvents="none",_0.insertBefore(Hs,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=GT};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Kb=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";ZM=a(s),Ip=a(i),s&&(s.style.height="100%",s.style.background=zT),i&&(i.style.height="100%",i.style.background=VT,i.style.marginLeft="auto"),document.body.append(e,t),Zs=e,tu=!0,Gt.holdGauges(!0)}function Jm(){if(tu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",ZM],["tawWipeFill",Ip]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??_0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Hs?.remove()}D("zTimebar")?.remove(),Gt.holdGauges(!1),Zs=null,tu=!1,_0=null,Hs=null}let gt=null,Jn=null,u0=null,xl=null;function wse(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(Wm(),gt=document.createElement("div"),gt.id="zHud",gt.style.left=`${o.left}px`,gt.style.top=`${o.top}px`,gt.style.width=`${o.width}px`,gt.style.height=`${o.height}px`,Jn=t.cloneNode(!0),Jn.removeAttribute("id"),Jn.removeAttribute("aria-live"),Jn.style.left=`${r.left+r.width/2-o.left}px`,u0=n.cloneNode(!0),u0.removeAttribute("id"),u0.style.left=`${s.left+s.width/2-o.left}px`,gt.append(Jn,u0),document.body.appendChild(gt),document.body.classList.add("zhud"),xl=e,e.style.visibility="hidden")}let e3=!1,O0=null;function Ase(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Uf(){if(!e3||!gt||!Jn)return;const e=parseFloat(gt.style.left)||0,t=parseFloat(gt.style.top)||0,n=e+(parseFloat(gt.style.width)||0)/2,o=Jn.getBoundingClientRect().width,r=lt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Ase():0,a=s+i+o;Jn.style.left=`${n+a/2-o/2-e}px`,r&&lt.placer(n-a/2+s/2,t)}function Cse(){if(t3(),!(!gt||!Jn)){if(e3=!0,typeof ResizeObserver=="function"){O0=new ResizeObserver(()=>Uf()),O0.observe(Jn);const e=lt.bloc();e&&O0.observe(e)}Uf()}}function t3(){O0?.disconnect(),O0=null,e3=!1}function kse(){const e=xl,t=gt;$se(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${og}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${og}ms ease`,t.style.opacity="0"),xl=null,window.setTimeout(()=>{Wm(),e&&(e.style.transition="",e.style.opacity="")},og)}function Wm(){t3(),D("zHud")?.remove(),document.body.classList.remove("zhud"),xl&&(xl.style.visibility=""),xl=null,gt=null,Jn=null,u0=null}function n3(){return ko?lc.get(ko)??null:null}function o3(){const e=n3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Zb(e){if(!Zs||!ko||o3())return;const t=n3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Zs.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Zs.offsetWidth):Zs.style.transition="none",Zs.style.top=`${r.top}px`)}function ex(e){if(!gt||!ko||o3())return;const t=n3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(gt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",gt.offsetWidth):gt.style.transition="none",gt.style.top=`${o.top}px`,Uf())}function q6(){Zb(!1),ex(!1)}function _6(e){return e.filter(t=>t==="plein").length}function O6(e,t){re(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function Lse(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Ese(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Sse={diamonds(e){if(!Jn)return;const t=Jn;if(t.classList.contains("dia")){const n=_6(Lse(t));O6(t,e),_6(e)>n&&Ese(t),Uf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),O6(t,e),t.style.opacity="1",Uf()},170)},entame(e){lt.entamer(e)},time(e){const t=Zs?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||Y.miseGardee)&&lt.acquire(),Vse()}};function Pse(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Tse(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Dse(){const e=Gt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Gt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Sc}ms ${s}`,`top ${Sc}ms ${s}`,`font-size ${Sc}ms ${s}`,`letter-spacing ${Sc}ms ${s}`,`text-indent ${Sc}ms ${s}`,`font-weight ${Sc}ms ${s}`].join(", "),r.style.left=`${Tse(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Bse(){const e=D("tawLives");e&&eo(".heart",e).forEach((t,n)=>{const o=90+n*bse;t.style.transition=[`transform ${I6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${I6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Rse(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=XM+20+Vm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Fse(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Kb>0?Kb:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Ws}ms ease`,f.style.backgroundColor=GT;n.style.transition=`background-color ${Ws}ms ease, width ${Ws}ms ${r}`,n.style.backgroundColor=zT,n.style.width=ZM,o.style.transition=[`background-color ${Ws*.6}ms ease`,`width ${Ws}ms ${r}`,`margin-left ${Ws}ms ${r}`].join(", "),o.style.backgroundColor=VT,o.style.width=Ip,o.style.marginLeft=`calc(100% - ${Ip})`}function $se(){const e=D("tawLives");if(e)for(const t of eo(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Ise(){const e=D("tawLives");if(e)for(const t of eo(".heart",e))t.style.transition=[`transform ${Hb}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Hb*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function qse(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${Vm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function _se(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Ws}ms ease`,t.style.opacity="1")}}function nu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of eo(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(tu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of eo(".zmorph-title"))o.remove()}let tx=null;function WT(e="taw"){Nf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),tx=o}function Nf(){tx?.remove(),tx=null}let nx=null;function Ose(e,t,n){if(r3(),!e||!t||!(t.width>0))return;const o=Use(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),nx=o,n?gse(o):AS(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${xse}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Use(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of eo("[id]",t))n.removeAttribute("id");for(const n of eo("button",t))n.remove();return t.className="zover",BI(t),t}function r3(){nx?.remove(),nx=null}function Nse(){Jm(),Wm(),Nf(),r3(),nu(),document.body.classList.remove("zdefi")}let tl=null;const Qse="(orientation: landscape) and (max-height: 500px)";function jse(e){const t=lc.get(e);if(!t)return;if(s3(),gt){Cse();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;tl=document.createElement("div"),tl.className="zscore-slot",n.insertAdjacentElement("afterend",tl);const o=tl,r=lt.origine();window.matchMedia(Qse).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>lt.toEl(o))}function s3(){t3(),tl?.remove(),tl=null}function Gse(e){if(Yb.has(e.key))return;const t=D(e.againButtonId);Yb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function HT(e){const t=lc.get(e),n=Yb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function zse(e,t=1){const n=lc.get(e),o=JT;if(!n||!o)return;ko=n.key,Gse(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),a3()},r.style.display="none"),_i("defi"),Y.begin(n.key,t),xt.ramasser(n.key,t),Y.setPresenter(Sse),document.body.classList.add("zdefi"),KM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),Y.setInjecting(!0),o(n.key),Y.setInjecting(!1),n.begin(),ase(n);const u=D(n.section);u&&!Xb()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),jse(n.key),requestAnimationFrame(()=>{Zb(!0),ex(!0)}),setTimeout(()=>{Zb(!1),ex(!1)},430)};if(Xb()){i();return}Qf(!0),setTimeout(()=>Qf(!1),ng+480),Mse(),WT(),SV(),Pse();const a=Dse();Bse(),n.key==="parfait"?qse():Rse();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{wse(),s&&(s.style.transition=`opacity ${QT}ms ease`,s.style.opacity="0")},jT),setTimeout(Nf,ng+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(nu,320)):setTimeout(nu,120)},ng)}let U0=0;function i3(){U0&&window.clearTimeout(U0),U0=0}function Vse(){i3(),U0=window.setTimeout(()=>{U0=0,a3()},PI)}function Qf(e){document.body.classList.toggle("zbascule",e)}let qp=!1,ox=[];function Jse(){for(const e of ox)clearTimeout(e);ox=[],qp=!1}function a3(){if(i3(),!ko||qp)return;const e=ko,t=lc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;YM(),t?.stop(),HT(e);const r=Y.erreurs,s=Y.miseGardee,i=Y.end();if(xt.clore(i&&r===0),Y.setPresenter(null),KM(),Xb()||!tu){Nf(),U6(e,i,0,r,s),Jm(),Wm(),nu();return}qp=!0,Qf(!0),WT(t?.section),Ose(n,o,i),U6(e,i,ju,r,s),nu(),kse(),ox=[window.setTimeout(()=>{e==="parfait"?_se():Fse()},ju-Ws),window.setTimeout(Ise,ju-Hb),window.setTimeout(()=>Wse(),ju),window.setTimeout(Nf,ju+380)]}function U6(e,t,n,o=0,r=t){const s=lc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(C("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-ES):0;a>0?window.setTimeout(()=>lt.evaporate(),a):lt.evaporate()}s3(),ko=null,Gt.resumeFromInjection(t,n,o,r)}function Wse(){qp=!1,Qf(!1),Jm(),r3(),nu()}function Hse(){Jse(),Kz(),Wb(),Gt.arreterSpectateur(),i3(),Qf(!1),YM(),Nse(),lt.kill(),s3(),ko&&(HT(ko),ko=null),Y.end(),xt.clore(!1),Y.setPresenter(null),KM()}let N6=!1;function Yse(){N6||(N6=!0,WU(),window.addEventListener("resize",q6),window.addEventListener("scroll",q6,{passive:!0}),sr(e=>e.key!=="Enter"||!ko||!o3()?!1:(e.preventDefault(),e.stopPropagation(),a3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const Hm=[aK,MK,sZ,bZ,see,Yne,Cne],c3=["home","taw",...Hm.map(e=>e.section)],YT={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Xse(){for(const e of c3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function Ym(){Kse();for(const e of Hm)e.stop();Y.injecting?Gt.suspend():(Gt.stop(),lt.kill())}function XT(e){Xse(),e==="home"?C("home").style.display="":C(e).classList.add("show"),document.title=YT[e]??"Déclic"}function Xh(){Hse(),Ym(),XT("home"),ese()}let N0=0;function Kse(){N0&&window.clearTimeout(N0),N0=0,Ko("main").classList.remove("cede")}function Zse(){if(N0)return;const e=Ko("main");if(Y.injecting||document.body.classList.contains("zbascule"))return Xh();e.classList.remove("monte"),e.classList.add("cede");const t=ix(e);if(!(t>1))return Xh();N0=window.setTimeout(()=>{Xh(),e.classList.add("monte")},t)}function eie(e){Ym();for(const t of c3)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),Gt.preparer({garderTenue:e})}function tie(e){Ym();for(const t of c3)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),Gt.apercu(e)}function nie(){Gt.stop(),C("taw").classList.remove("show")}function oie(){C("home").style.display="none",document.title=YT.taw??"Déclic"}function rie(e){const t=Hm.find(n=>n.key===e);t&&(Ym(),XT(t.section),t.begin())}function sie(){tse({ouvrirVol:eie,ouvrirApercu:tie,fermerApercu:nie,fermerAccueil:oie}),vse(Hm,rie);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Zse);const e=Ko("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Vr=null,rg=null;function iie(e){if(!aG()||XO())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();j.origine.x=n.left+t.clientLeft-o.left,j.origine.y=n.top+t.clientTop-o.top}function aie(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function cie(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const KT=30,lie=3;let Q6=KT,j6="",G6=null;function uie(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=lie)}function fie(e){if(++Q6<KT)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...cG(),n,t.width,t.height];if(!uie(G6,o)||XR())return;Q6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=cie(t.height,n,i);r=aie(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(G6=o,r!==j6&&(j6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function sg(){if(Vr){iie(Vr.ctx.canvas);const e=Z6(),t=e?performance.now():0;pG(Vr.ctx,Vr.width,Vr.height),e?.("lavis",performance.now()-t),KO(),fie(Vr.ctx)}QI()}function die(){if(rg)return;const e=C("lavisFond");Vr=ax(e,(t,n)=>{j.largeur=t,j.hauteur=n,sg()}),j.largeur=Vr.width,j.hauteur=Vr.height,My(),document.addEventListener("visibilitychange",()=>{document.hidden||My()}),rg=Ui({step:Hj,draw:sg}),rg.start(),sg()}const hie=8,pie=90;function mie(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=hie&&n<=pie?n:0}function gie(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function z6(e=gie()){document.documentElement.classList.toggle("ampute",mie(e)>0)}let V6=!1;function yie(){V6||(V6=!0,z6(),window.addEventListener("resize",()=>z6()))}function bie(){rD(),Gt.install(),rK(),bK(),nZ(),mZ(),nee(),Ane(),Jne(),ZC({onLaunch:zse}),Gt.features.relics=!0,Yse(),noe(),die(),yie(),sie(),Yoe(Fp),Xh(),document.documentElement.classList.add("pret"),KP().catch(()=>{})}bie();rx(()=>import("./essai-ChkPuBur.js"),[],import.meta.url).then(e=>e.installEssai());export{l5 as A,SG as B,Ne as C,PG as D,r$ as E,xie as F,Ml as G,R1 as H,wx as I,xc as J,Pi as K,nc as L,Ax as M,Gy as N,sP as O,vie as P,Die as Q,Sie as R,no as S,kie as T,mo as V,Aie as a,Cie as b,t$ as c,m1 as d,Y as e,Pie as f,Fie as g,Tie as h,Eie as i,re as j,Lie as k,Mie as l,o$ as m,AC as n,Hm as o,wie as p,Oa as q,Bie as r,Rie as s,Fp as t,D as u,BQ as v,l as w,$ie as x,a3 as y,i5 as z};
